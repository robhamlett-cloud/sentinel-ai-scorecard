# AI Readiness Scorecard - Sentinel Technologies

A comprehensive web-based AI readiness assessment tool that helps organizations evaluate their AI maturity across six key categories: Strategy, Governance & Ethics, Data, Technology, Talent, and Change Management.

## Features

- **Two Assessment Modes**: Quick Assessment (10 questions, 10 minutes) and Full Assessment (25 questions, 25 minutes)
- **Professional Scoring System**: 1-5 scale with automatic calculation and interpretation
- **Comprehensive Categories**: Covers all aspects of AI readiness
- **Lead Capture**: Collects user information for follow-up
- **PDF Report Generation**: Professional, branded reports with detailed insights
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Production Ready**: Built for deployment on Google Cloud Platform

## Project Structure

```
sentinel-ai-scorecard/
├── public/
│   └── index.html              # Main landing page
├── src/
│   ├── css/
│   │   └── styles.css          # Responsive CSS styling
│   ├── js/
│   │   ├── app.js              # Main application logic
│   │   └── assessment.js       # Assessment engine
│   └── data/
│       └── questions.js        # Question database
├── server/
│   ├── services/
│   │   ├── pdfGenerator.js     # PDF report generation
│   │   ├── emailService.js     # Email notifications
│   │   └── dataStorage.js      # Data management
│   ├── templates/
│   │   └── assessment-report.hbs # PDF report template
│   ├── package.json            # Server dependencies
│   └── server.js               # Express server
├── config/
├── app.yaml                    # Google Cloud App Engine config
├── cloudbuild.yaml             # Google Cloud Build config
└── README.md
```

## Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sentinel-ai-scorecard
   ```

2. **Install dependencies**
   ```bash
   npm run setup
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Google Cloud Deployment

1. **Prerequisites**
   - Google Cloud SDK installed and configured
   - Google Cloud project created
   - App Engine enabled

2. **Configure deployment**
   ```bash
   # Edit app.yaml with your project settings
   # Set environment variables in Google Cloud Console
   ```

3. **Deploy to Google Cloud**
   ```bash
   npm run deploy
   ```

   Or with Cloud Build:
   ```bash
   npm run deploy-with-build
   ```

## Configuration

### Environment Variables

For local development, create a `.env` file in the `server` directory:

```env
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:3000

# Email configuration (optional for development)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@sentineltech.com
ADMIN_EMAIL=admin@sentineltech.com
```

For production deployment on Google Cloud, set these in the Google Cloud Console or update `app.yaml`.

### Email Setup

The application supports email notifications for assessment completion. To enable:

1. **Gmail Setup** (recommended for development):
   - Enable 2-factor authentication
   - Generate an app password
   - Use app password in SMTP_PASS

2. **Production Email**:
   - Use a professional email service (SendGrid, Mailgun, etc.)
   - Update SMTP settings accordingly

## Assessment Categories

The tool evaluates AI readiness across six key categories:

1. **Strategy** - Strategic planning and alignment for AI initiatives
2. **Governance & Ethics** - AI governance framework and ethical considerations
3. **Data** - Data quality, management, and accessibility
4. **Technology** - Technology infrastructure and platform readiness
5. **Talent** - AI skills, training, and human resources
6. **Change Management** - Organizational change and cultural readiness

## API Endpoints

- `GET /` - Main application page
- `GET /health` - Health check endpoint
- `POST /api/generate-report` - Generate PDF report
- `POST /api/submit-assessment` - Submit assessment without PDF
- `GET /api/analytics` - Assessment analytics (admin)

## Security Features

- Input validation and sanitization
- Rate limiting for API endpoints
- CORS protection
- Helmet.js security headers
- SQL injection prevention
- XSS protection

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

### Frontend
- Vanilla JavaScript (ES6+)
- CSS Grid and Flexbox
- Font Awesome icons
- Google Fonts

### Backend
- Node.js 16+
- Express.js
- Puppeteer (PDF generation)
- Handlebars (templating)
- Nodemailer (email)
- Various security and utility packages

## Customization

### Questions
Edit `src/data/questions.js` to modify assessment questions and categories.

### Styling
Update `src/css/styles.css` to customize the visual design.

### PDF Template
Modify `server/templates/assessment-report.hbs` to change the PDF report layout.

### Scoring Algorithm
Adjust scoring logic in `src/js/assessment.js`.

## Monitoring and Analytics

The application includes built-in analytics tracking:

- Assessment completion rates
- Score distributions
- Industry breakdown
- Company size analysis
- Monthly statistics

Access analytics via the `/api/analytics` endpoint (requires authentication in production).

## Performance Considerations

- PDF generation uses Puppeteer with optimized settings
- Static files are served with compression
- Rate limiting prevents abuse
- Responsive images and lazy loading
- Minimal JavaScript bundle size

## Deployment Checklist

Before deploying to production:

- [ ] Update environment variables in `app.yaml`
- [ ] Configure email service credentials
- [ ] Set up domain and SSL certificate
- [ ] Configure Google Cloud monitoring
- [ ] Test all assessment flows
- [ ] Verify PDF generation works
- [ ] Check email notifications
- [ ] Validate responsive design
- [ ] Test form submissions
- [ ] Verify security headers

## Support

For technical support or questions:

- Email: info@sentineltech.com
- Phone: (555) 123-4567

## License

Copyright © 2024 Sentinel Technologies. All rights reserved.

This software is proprietary and confidential. Unauthorized copying, modification, distribution, or use is strictly prohibited.