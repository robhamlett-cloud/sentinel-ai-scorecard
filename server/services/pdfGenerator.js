const puppeteer = require('puppeteer');
const handlebars = require('handlebars');
const fs = require('fs').promises;
const path = require('path');

class PDFGenerator {
    constructor() {
        this.templateCache = new Map();
        this.browser = null;
    }

    async initBrowser() {
        if (!this.browser) {
            this.browser = await puppeteer.launch({
                headless: 'new',
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ]
            });
        }
        return this.browser;
    }

    async getTemplate(templateName) {
        if (this.templateCache.has(templateName)) {
            return this.templateCache.get(templateName);
        }

        const templatePath = path.join(__dirname, '../templates', `${templateName}.hbs`);
        const templateContent = await fs.readFile(templatePath, 'utf-8');
        const compiledTemplate = handlebars.compile(templateContent);

        this.templateCache.set(templateName, compiledTemplate);
        return compiledTemplate;
    }

    async generateReport(assessmentData) {
        try {
            const browser = await this.initBrowser();
            const page = await browser.newPage();

            // Prepare data for template
            const reportData = this.prepareReportData(assessmentData);

            // Get and compile template
            const template = await this.getTemplate('assessment-report');
            const html = template(reportData);

            // Set page content
            await page.setContent(html, { waitUntil: 'networkidle0' });

            // Configure PDF options
            const pdfOptions = {
                format: 'A4',
                printBackground: true,
                margin: {
                    top: '20mm',
                    right: '15mm',
                    bottom: '20mm',
                    left: '15mm'
                },
                displayHeaderFooter: true,
                headerTemplate: this.getHeaderTemplate(reportData),
                footerTemplate: this.getFooterTemplate(reportData)
            };

            // Generate PDF
            const pdfBuffer = await page.pdf(pdfOptions);

            await page.close();

            return pdfBuffer;

        } catch (error) {
            console.error('Error generating PDF:', error);
            throw new Error('Failed to generate PDF report');
        }
    }

    prepareReportData(assessmentData) {
        const { userData, scores, interpretation, timestamp, assessmentType } = assessmentData;

        // Format timestamp
        const reportDate = new Date(timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Prepare category data with colors and descriptions
        const categoryData = Object.entries(scores.categories).map(([name, data]) => ({
            name,
            score: Math.round(data.score || data),
            color: this.getCategoryColor(name),
            description: this.getCategoryDescription(name),
            recommendations: this.getCategoryRecommendations(name, data.score || data)
        }));

        // Calculate strengths and weaknesses
        const sortedCategories = [...categoryData].sort((a, b) => b.score - a.score);
        const strengths = sortedCategories.slice(0, 2);
        const weaknesses = sortedCategories.slice(-2).reverse();

        // Generate detailed recommendations
        const recommendations = this.generateDetailedRecommendations(assessmentData);

        return {
            userData,
            scores: {
                overall: scores.overall,
                categories: categoryData
            },
            interpretation,
            assessmentType: assessmentType === 'quick' ? 'Quick Assessment' : 'Full Assessment',
            reportDate,
            strengths,
            weaknesses,
            recommendations,
            chartData: this.prepareChartData(categoryData),
            company: userData.company,
            contactName: userData.fullName,
            generatedAt: new Date().toLocaleString()
        };
    }

    getCategoryColor(category) {
        const colors = {
            'Strategy': '#1e40af',
            'Governance & Ethics': '#7c3aed',
            'Data': '#059669',
            'Technology': '#dc2626',
            'Talent': '#ea580c',
            'Change Management': '#0891b2'
        };
        return colors[category] || '#6b7280';
    }

    getCategoryDescription(category) {
        const descriptions = {
            'Strategy': 'Strategic planning and alignment for AI initiatives',
            'Governance & Ethics': 'AI governance framework and ethical considerations',
            'Data': 'Data quality, management, and accessibility for AI',
            'Technology': 'Technology infrastructure and platform readiness',
            'Talent': 'AI skills, training, and human resources',
            'Change Management': 'Organizational change and cultural readiness'
        };
        return descriptions[category] || '';
    }

    getCategoryRecommendations(category, score) {
        if (score >= 80) {
            return ['Maintain excellence', 'Share best practices', 'Mentor other areas'];
        } else if (score >= 60) {
            return ['Continue improvement', 'Address specific gaps', 'Build on strengths'];
        } else {
            return ['Immediate attention needed', 'Develop action plan', 'Seek expert guidance'];
        }
    }

    generateDetailedRecommendations(assessmentData) {
        const { scores, userData } = assessmentData;
        const recommendations = [];

        // Overall score recommendations
        if (scores.overall < 50) {
            recommendations.push({
                title: 'Foundation Building',
                priority: 'High',
                description: 'Focus on establishing basic AI readiness across all categories',
                actions: [
                    'Develop AI awareness training program',
                    'Assess current data quality and governance',
                    'Establish AI steering committee',
                    'Create AI ethics guidelines',
                    'Identify quick wins and pilot projects'
                ]
            });
        } else if (scores.overall < 75) {
            recommendations.push({
                title: 'Capability Enhancement',
                priority: 'Medium',
                description: 'Strengthen existing capabilities and address specific gaps',
                actions: [
                    'Develop comprehensive AI strategy',
                    'Invest in talent development programs',
                    'Improve data infrastructure and governance',
                    'Create AI pilot projects with measurable outcomes',
                    'Establish cross-functional AI teams'
                ]
            });
        } else {
            recommendations.push({
                title: 'Optimization & Scale',
                priority: 'Medium',
                description: 'Optimize existing AI capabilities and scale successful initiatives',
                actions: [
                    'Scale successful AI initiatives',
                    'Establish AI center of excellence',
                    'Share best practices across organization',
                    'Explore advanced AI applications',
                    'Develop AI innovation culture'
                ]
            });
        }

        // Category-specific recommendations
        const sortedCategories = Object.entries(scores.categories)
            .sort((a, b) => (a[1].score || a[1]) - (b[1].score || b[1]))
            .slice(0, 3);

        sortedCategories.forEach(([category, data]) => {
            const score = data.score || data;
            recommendations.push({
                title: `${category} Improvement`,
                priority: score < 50 ? 'High' : 'Medium',
                description: `Targeted improvements for ${category.toLowerCase()} readiness`,
                actions: this.getDetailedCategoryActions(category, score)
            });
        });

        return recommendations;
    }

    getDetailedCategoryActions(category, score) {
        const actions = {
            'Strategy': {
                low: [
                    'Define clear AI vision and business objectives',
                    'Identify and prioritize high-value AI use cases',
                    'Create detailed AI implementation roadmap',
                    'Establish AI governance and decision-making structure',
                    'Develop business case and ROI framework'
                ],
                medium: [
                    'Align AI strategy with overall business strategy',
                    'Refine AI use case prioritization based on ROI',
                    'Develop comprehensive AI investment framework',
                    'Create success metrics and KPIs for AI initiatives',
                    'Establish regular strategy review and update process'
                ]
            },
            'Data': {
                low: [
                    'Conduct comprehensive data quality assessment',
                    'Implement data governance framework and policies',
                    'Establish data integration and architecture strategy',
                    'Enhance data security and privacy measures',
                    'Create data catalog and lineage documentation'
                ],
                medium: [
                    'Optimize data pipelines for AI workloads',
                    'Implement real-time data processing capabilities',
                    'Develop automated data quality monitoring',
                    'Create self-service data access for AI teams',
                    'Establish data lakes and analytical data stores'
                ]
            }
        };

        const categoryActions = actions[category];
        if (!categoryActions) return ['Develop category-specific improvement plan'];

        return score < 50 ? categoryActions.low : categoryActions.medium;
    }

    prepareChartData(categoryData) {
        return categoryData.map(category => ({
            name: category.name,
            score: category.score,
            color: category.color
        }));
    }

    getHeaderTemplate(reportData) {
        return `
            <div style="font-size: 10px; margin: 0 20px; display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div style="font-weight: bold; color: #1e40af;">Sentinel Technologies - AI Readiness Assessment</div>
                <div style="color: #6b7280;">${reportData.reportDate}</div>
            </div>
        `;
    }

    getFooterTemplate(reportData) {
        return `
            <div style="font-size: 10px; margin: 0 20px; display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div style="color: #6b7280;">Confidential - ${reportData.company}</div>
                <div style="color: #6b7280;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>
            </div>
        `;
    }

    async closeBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }
}

// Singleton instance
const pdfGenerator = new PDFGenerator();

// Graceful shutdown
process.on('SIGTERM', async () => {
    await pdfGenerator.closeBrowser();
});

process.on('SIGINT', async () => {
    await pdfGenerator.closeBrowser();
});

module.exports = {
    generateReport: (assessmentData) => pdfGenerator.generateReport(assessmentData)
};