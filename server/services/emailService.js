const nodemailer = require('nodemailer');

class EmailService {
    constructor() {
        this.transporter = null;
        this.initTransporter();
    }

    initTransporter() {
        // Configure email transporter based on environment
        const emailConfig = {
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        };

        // For development, use console output instead of actual email
        if (process.env.NODE_ENV === 'development' || !process.env.SMTP_USER) {
            this.transporter = nodemailer.createTransporter({
                streamTransport: true,
                newline: 'unix',
                buffer: true
            });
        } else {
            this.transporter = nodemailer.createTransporter(emailConfig);
        }
    }

    async sendReportEmail(assessmentData, pdfBuffer) {
        try {
            const { userData } = assessmentData;

            const mailOptions = {
                from: process.env.FROM_EMAIL || 'noreply@sentineltech.com',
                to: userData.email,
                subject: `Your AI Readiness Assessment Report - ${userData.company}`,
                html: this.generateReportEmailHTML(assessmentData),
                attachments: [
                    {
                        filename: `AI-Readiness-Report-${userData.company}-${new Date().toISOString().split('T')[0]}.pdf`,
                        content: pdfBuffer,
                        contentType: 'application/pdf'
                    }
                ]
            };

            const info = await this.transporter.sendMail(mailOptions);

            if (process.env.NODE_ENV === 'development') {
                console.log('Email would be sent to:', userData.email);
                console.log('Email content preview:', info.message.toString());
            } else {
                console.log('Report email sent:', info.messageId);
            }

            return info;

        } catch (error) {
            console.error('Error sending report email:', error);
            throw error;
        }
    }

    async sendAssessmentNotification(assessmentData) {
        try {
            const { userData, scores } = assessmentData;

            const mailOptions = {
                from: process.env.FROM_EMAIL || 'noreply@sentineltech.com',
                to: process.env.ADMIN_EMAIL || 'admin@sentineltech.com',
                subject: `New AI Assessment Completed - ${userData.company}`,
                html: this.generateNotificationEmailHTML(assessmentData)
            };

            const info = await this.transporter.sendMail(mailOptions);

            if (process.env.NODE_ENV === 'development') {
                console.log('Notification email would be sent to admin');
                console.log('Content preview:', info.message.toString());
            } else {
                console.log('Notification email sent:', info.messageId);
            }

            return info;

        } catch (error) {
            console.error('Error sending notification email:', error);
            throw error;
        }
    }

    generateReportEmailHTML(assessmentData) {
        const { userData, scores, interpretation } = assessmentData;

        return `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>AI Readiness Assessment Report</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        max-width: 600px;
                        margin: 0 auto;
                        padding: 20px;
                    }
                    .header {
                        background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
                        color: white;
                        padding: 30px 20px;
                        border-radius: 8px;
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .logo {
                        font-size: 24px;
                        font-weight: bold;
                        margin-bottom: 10px;
                    }
                    .score-container {
                        background: #f8fafc;
                        border: 2px solid #e2e8f0;
                        border-radius: 8px;
                        padding: 25px;
                        text-align: center;
                        margin: 20px 0;
                    }
                    .score-number {
                        font-size: 48px;
                        font-weight: bold;
                        color: #1e40af;
                        margin-bottom: 10px;
                    }
                    .score-level {
                        background: #1e40af;
                        color: white;
                        padding: 8px 16px;
                        border-radius: 20px;
                        display: inline-block;
                        font-weight: 600;
                    }
                    .category-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 15px;
                        margin: 20px 0;
                    }
                    .category {
                        background: #f1f5f9;
                        padding: 15px;
                        border-radius: 6px;
                        border-left: 4px solid #3b82f6;
                    }
                    .category-name {
                        font-weight: 600;
                        color: #1e293b;
                        margin-bottom: 5px;
                    }
                    .category-score {
                        font-size: 18px;
                        font-weight: bold;
                        color: #3b82f6;
                    }
                    .recommendations {
                        background: #fefce8;
                        border: 1px solid #facc15;
                        border-radius: 8px;
                        padding: 20px;
                        margin: 20px 0;
                    }
                    .recommendations h3 {
                        color: #a16207;
                        margin-bottom: 15px;
                    }
                    .recommendations ul {
                        margin: 0;
                        padding-left: 20px;
                    }
                    .recommendations li {
                        margin-bottom: 8px;
                        color: #92400e;
                    }
                    .footer {
                        border-top: 2px solid #e2e8f0;
                        padding-top: 20px;
                        margin-top: 30px;
                        text-align: center;
                        color: #64748b;
                        font-size: 14px;
                    }
                    .cta-button {
                        background: #1e40af;
                        color: white;
                        padding: 12px 24px;
                        text-decoration: none;
                        border-radius: 6px;
                        display: inline-block;
                        margin: 20px 0;
                        font-weight: 600;
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">Sentinel Technologies</div>
                    <h1>Your AI Readiness Assessment Results</h1>
                    <p>Thank you for completing our AI assessment</p>
                </div>

                <div class="content">
                    <p>Hello ${userData.fullName},</p>

                    <p>Thank you for completing the AI Readiness Assessment for <strong>${userData.company}</strong>. Your detailed report is attached as a PDF document.</p>

                    <div class="score-container">
                        <div class="score-number">${scores.overall}</div>
                        <p>Overall AI Readiness Score</p>
                        <div class="score-level">${interpretation.level}</div>
                    </div>

                    <h3>Category Breakdown:</h3>
                    <div class="category-grid">
                        ${Object.entries(scores.categories).map(([name, data]) => `
                            <div class="category">
                                <div class="category-name">${name}</div>
                                <div class="category-score">${Math.round(data.score || data)}/100</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="recommendations">
                        <h3>Key Recommendations:</h3>
                        <ul>
                            ${interpretation.recommendations.slice(0, 4).map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>

                    <p>The attached PDF report contains detailed analysis, category-specific insights, and actionable recommendations tailored to your organization's AI readiness level.</p>

                    <p><strong>Next Steps:</strong></p>
                    <ul>
                        <li>Review the detailed recommendations in the attached report</li>
                        <li>Share the results with your leadership team</li>
                        <li>Consider scheduling a consultation to discuss implementation strategies</li>
                    </ul>

                    <div style="text-align: center;">
                        <a href="mailto:info@sentineltech.com?subject=AI Assessment Follow-up - ${userData.company}" class="cta-button">
                            Schedule a Consultation
                        </a>
                    </div>
                </div>

                <div class="footer">
                    <p><strong>Sentinel Technologies</strong><br>
                    Email: info@sentineltech.com | Phone: (555) 123-4567<br>
                    Visit: www.sentineltech.com</p>

                    <p style="margin-top: 15px; font-size: 12px;">
                        This assessment was completed on ${new Date().toLocaleDateString()}.<br>
                        If you have any questions about your results, please don't hesitate to contact us.
                    </p>
                </div>
            </body>
            </html>
        `;
    }

    generateNotificationEmailHTML(assessmentData) {
        const { userData, scores } = assessmentData;

        return `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>New AI Assessment Completed</title>
            </head>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #1e40af;">New AI Assessment Completed</h2>

                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Company Information:</h3>
                    <ul>
                        <li><strong>Company:</strong> ${userData.company}</li>
                        <li><strong>Contact:</strong> ${userData.fullName}</li>
                        <li><strong>Email:</strong> ${userData.email}</li>
                        <li><strong>Industry:</strong> ${userData.industry || 'Not specified'}</li>
                        <li><strong>Company Size:</strong> ${userData.companySize || 'Not specified'}</li>
                        <li><strong>Assessment Type:</strong> ${userData.assessmentType}</li>
                    </ul>
                </div>

                <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Assessment Results:</h3>
                    <p><strong>Overall Score:</strong> ${scores.overall}/100</p>

                    <h4>Category Scores:</h4>
                    <ul>
                        ${Object.entries(scores.categories).map(([name, data]) =>
                            `<li><strong>${name}:</strong> ${Math.round(data.score || data)}/100</li>`
                        ).join('')}
                    </ul>
                </div>

                <p><strong>Completed:</strong> ${new Date().toLocaleString()}</p>

                <p>The assessment results have been automatically generated and sent to the user.</p>
            </body>
            </html>
        `;
    }

    async verifyTransporter() {
        try {
            if (process.env.NODE_ENV !== 'development' && process.env.SMTP_USER) {
                await this.transporter.verify();
                console.log('Email transporter verified successfully');
            }
            return true;
        } catch (error) {
            console.error('Email transporter verification failed:', error);
            return false;
        }
    }
}

// Singleton instance
const emailService = new EmailService();

module.exports = {
    sendReportEmail: (assessmentData, pdfBuffer) => emailService.sendReportEmail(assessmentData, pdfBuffer),
    sendAssessmentNotification: (assessmentData) => emailService.sendAssessmentNotification(assessmentData),
    verifyTransporter: () => emailService.verifyTransporter()
};