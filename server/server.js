const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const path = require('path');
require('dotenv').config();

const pdfGenerator = require('./services/pdfGenerator');
const emailService = require('./services/emailService');
const dataStorage = require('./services/dataStorage');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'"]
        }
    }
}));

app.use(cors({
    origin: process.env.FRONTEND_URL || '*',
    credentials: true
}));

app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

const assessmentLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // limit each IP to 5 assessments per hour
    message: 'Too many assessments from this IP, please try again later.'
});

app.use(limiter);

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));
app.use('/src', express.static(path.join(__dirname, '../src')));

// Validation middleware
const validateAssessmentData = [
    body('userData.fullName').notEmpty().trim().escape(),
    body('userData.email').isEmail().normalizeEmail(),
    body('userData.company').notEmpty().trim().escape(),
    body('userData.assessmentType').isIn(['quick', 'full']),
    body('scores.overall').isInt({ min: 0, max: 100 }),
    body('scores.categories').isObject()
];

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Generate PDF report
app.post('/api/generate-report', assessmentLimiter, validateAssessmentData, async (req, res) => {
    try {
        // Check validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed',
                details: errors.array()
            });
        }

        const assessmentData = req.body;

        // Store assessment data
        const assessmentId = await dataStorage.saveAssessment(assessmentData);

        // Generate PDF
        const pdfBuffer = await pdfGenerator.generateReport(assessmentData);

        // Set response headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="AI-Readiness-Report-${assessmentData.userData.company}-${new Date().toISOString().split('T')[0]}.pdf"`);
        res.setHeader('Content-Length', pdfBuffer.length);

        // Send PDF
        res.send(pdfBuffer);

        // Send email copy (don't wait for completion)
        emailService.sendReportEmail(assessmentData, pdfBuffer).catch(err => {
            console.error('Failed to send email:', err);
        });

    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({
            error: 'Failed to generate report',
            message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// Submit assessment without PDF generation
app.post('/api/submit-assessment', assessmentLimiter, validateAssessmentData, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed',
                details: errors.array()
            });
        }

        const assessmentData = req.body;
        const assessmentId = await dataStorage.saveAssessment(assessmentData);

        res.status(200).json({
            success: true,
            assessmentId: assessmentId,
            message: 'Assessment submitted successfully'
        });

        // Send notification email
        emailService.sendAssessmentNotification(assessmentData).catch(err => {
            console.error('Failed to send notification:', err);
        });

    } catch (error) {
        console.error('Error submitting assessment:', error);
        res.status(500).json({
            error: 'Failed to submit assessment',
            message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// Get assessment analytics (admin endpoint)
app.get('/api/analytics', async (req, res) => {
    try {
        // Add authentication check here for production
        const analytics = await dataStorage.getAnalytics();
        res.json(analytics);
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({
            error: 'Failed to fetch analytics'
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: 'The requested resource was not found'
    });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    server.close(() => {
        console.log('Process terminated');
    });
});

process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    server.close(() => {
        console.log('Process terminated');
    });
});

module.exports = app;