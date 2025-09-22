const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

class DataStorage {
    constructor() {
        this.dataDir = path.join(__dirname, '../data');
        this.assessmentsFile = path.join(this.dataDir, 'assessments.json');
        this.analyticsFile = path.join(this.dataDir, 'analytics.json');
        this.init();
    }

    async init() {
        try {
            // Create data directory if it doesn't exist
            await fs.mkdir(this.dataDir, { recursive: true });

            // Initialize files if they don't exist
            await this.ensureFileExists(this.assessmentsFile, []);
            await this.ensureFileExists(this.analyticsFile, {
                totalAssessments: 0,
                assessmentsByType: { quick: 0, full: 0 },
                averageScores: {
                    overall: 0,
                    byCategory: {}
                },
                industryBreakdown: {},
                companySizeBreakdown: {},
                monthlyStats: {}
            });

        } catch (error) {
            console.error('Error initializing data storage:', error);
        }
    }

    async ensureFileExists(filePath, defaultContent) {
        try {
            await fs.access(filePath);
        } catch (error) {
            // File doesn't exist, create it
            await fs.writeFile(filePath, JSON.stringify(defaultContent, null, 2));
        }
    }

    async saveAssessment(assessmentData) {
        try {
            const assessmentId = uuidv4();
            const timestamp = new Date().toISOString();

            const assessmentRecord = {
                id: assessmentId,
                timestamp,
                userData: assessmentData.userData,
                scores: assessmentData.scores,
                interpretation: assessmentData.interpretation,
                assessmentType: assessmentData.assessmentType || assessmentData.userData.assessmentType,
                metadata: {
                    userAgent: assessmentData.metadata?.userAgent,
                    ipAddress: assessmentData.metadata?.ipAddress,
                    sessionId: assessmentData.metadata?.sessionId
                }
            };

            // Load existing assessments
            const assessments = await this.loadAssessments();
            assessments.push(assessmentRecord);

            // Save updated assessments
            await fs.writeFile(this.assessmentsFile, JSON.stringify(assessments, null, 2));

            // Update analytics
            await this.updateAnalytics(assessmentRecord);

            console.log(`Assessment saved with ID: ${assessmentId}`);
            return assessmentId;

        } catch (error) {
            console.error('Error saving assessment:', error);
            throw new Error('Failed to save assessment');
        }
    }

    async loadAssessments() {
        try {
            const data = await fs.readFile(this.assessmentsFile, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Error loading assessments:', error);
            return [];
        }
    }

    async getAssessment(assessmentId) {
        try {
            const assessments = await this.loadAssessments();
            return assessments.find(assessment => assessment.id === assessmentId);
        } catch (error) {
            console.error('Error getting assessment:', error);
            return null;
        }
    }

    async updateAnalytics(assessmentRecord) {
        try {
            const analytics = await this.loadAnalytics();
            const { userData, scores, assessmentType } = assessmentRecord;

            // Update total count
            analytics.totalAssessments++;

            // Update assessment type counts
            analytics.assessmentsByType[assessmentType] = (analytics.assessmentsByType[assessmentType] || 0) + 1;

            // Update average scores
            this.updateAverageScores(analytics, scores);

            // Update industry breakdown
            if (userData.industry) {
                analytics.industryBreakdown[userData.industry] = (analytics.industryBreakdown[userData.industry] || 0) + 1;
            }

            // Update company size breakdown
            if (userData.companySize) {
                analytics.companySizeBreakdown[userData.companySize] = (analytics.companySizeBreakdown[userData.companySize] || 0) + 1;
            }

            // Update monthly stats
            const month = new Date().toISOString().substring(0, 7); // YYYY-MM
            if (!analytics.monthlyStats[month]) {
                analytics.monthlyStats[month] = {
                    count: 0,
                    averageScore: 0,
                    scores: []
                };
            }
            analytics.monthlyStats[month].count++;
            analytics.monthlyStats[month].scores.push(scores.overall);
            analytics.monthlyStats[month].averageScore =
                analytics.monthlyStats[month].scores.reduce((a, b) => a + b, 0) /
                analytics.monthlyStats[month].scores.length;

            // Save updated analytics
            await fs.writeFile(this.analyticsFile, JSON.stringify(analytics, null, 2));

        } catch (error) {
            console.error('Error updating analytics:', error);
        }
    }

    updateAverageScores(analytics, newScores) {
        const currentCount = analytics.totalAssessments;

        // Update overall average
        if (currentCount === 1) {
            analytics.averageScores.overall = newScores.overall;
        } else {
            analytics.averageScores.overall =
                ((analytics.averageScores.overall * (currentCount - 1)) + newScores.overall) / currentCount;
        }

        // Update category averages
        Object.entries(newScores.categories).forEach(([category, data]) => {
            const score = data.score || data;
            if (currentCount === 1) {
                analytics.averageScores.byCategory[category] = score;
            } else {
                const currentAvg = analytics.averageScores.byCategory[category] || 0;
                analytics.averageScores.byCategory[category] =
                    ((currentAvg * (currentCount - 1)) + score) / currentCount;
            }
        });
    }

    async loadAnalytics() {
        try {
            const data = await fs.readFile(this.analyticsFile, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Error loading analytics:', error);
            return {
                totalAssessments: 0,
                assessmentsByType: { quick: 0, full: 0 },
                averageScores: { overall: 0, byCategory: {} },
                industryBreakdown: {},
                companySizeBreakdown: {},
                monthlyStats: {}
            };
        }
    }

    async getAnalytics() {
        try {
            const analytics = await this.loadAnalytics();
            const assessments = await this.loadAssessments();

            // Calculate additional analytics
            const recentAssessments = assessments
                .filter(a => new Date(a.timestamp) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
                .length;

            const scoreDistribution = this.calculateScoreDistribution(assessments);
            const conversionRate = this.calculateConversionRate(assessments);

            return {
                ...analytics,
                recentAssessments,
                scoreDistribution,
                conversionRate,
                lastUpdated: new Date().toISOString()
            };

        } catch (error) {
            console.error('Error getting analytics:', error);
            throw new Error('Failed to get analytics');
        }
    }

    calculateScoreDistribution(assessments) {
        const distribution = {
            '0-25': 0,
            '26-50': 0,
            '51-75': 0,
            '76-100': 0
        };

        assessments.forEach(assessment => {
            const score = assessment.scores.overall;
            if (score <= 25) distribution['0-25']++;
            else if (score <= 50) distribution['26-50']++;
            else if (score <= 75) distribution['51-75']++;
            else distribution['76-100']++;
        });

        return distribution;
    }

    calculateConversionRate(assessments) {
        const quickAssessments = assessments.filter(a => a.assessmentType === 'quick').length;
        const fullAssessments = assessments.filter(a => a.assessmentType === 'full').length;
        const total = quickAssessments + fullAssessments;

        return {
            quickToFull: total > 0 ? (fullAssessments / total * 100).toFixed(2) : 0,
            totalCompletions: total
        };
    }

    async exportAssessments(startDate, endDate) {
        try {
            const assessments = await this.loadAssessments();

            let filtered = assessments;
            if (startDate) {
                filtered = filtered.filter(a => new Date(a.timestamp) >= new Date(startDate));
            }
            if (endDate) {
                filtered = filtered.filter(a => new Date(a.timestamp) <= new Date(endDate));
            }

            // Convert to CSV format
            const csvData = this.convertToCSV(filtered);
            return csvData;

        } catch (error) {
            console.error('Error exporting assessments:', error);
            throw new Error('Failed to export assessments');
        }
    }

    convertToCSV(assessments) {
        const headers = [
            'Assessment ID',
            'Timestamp',
            'Company',
            'Contact Name',
            'Email',
            'Industry',
            'Company Size',
            'Assessment Type',
            'Overall Score',
            'Strategy Score',
            'Governance & Ethics Score',
            'Data Score',
            'Technology Score',
            'Talent Score',
            'Change Management Score',
            'AI Readiness Level'
        ];

        const rows = assessments.map(assessment => [
            assessment.id,
            assessment.timestamp,
            assessment.userData.company,
            assessment.userData.fullName,
            assessment.userData.email,
            assessment.userData.industry || '',
            assessment.userData.companySize || '',
            assessment.assessmentType,
            assessment.scores.overall,
            Math.round(assessment.scores.categories['Strategy']?.score || assessment.scores.categories['Strategy'] || 0),
            Math.round(assessment.scores.categories['Governance & Ethics']?.score || assessment.scores.categories['Governance & Ethics'] || 0),
            Math.round(assessment.scores.categories['Data']?.score || assessment.scores.categories['Data'] || 0),
            Math.round(assessment.scores.categories['Technology']?.score || assessment.scores.categories['Technology'] || 0),
            Math.round(assessment.scores.categories['Talent']?.score || assessment.scores.categories['Talent'] || 0),
            Math.round(assessment.scores.categories['Change Management']?.score || assessment.scores.categories['Change Management'] || 0),
            assessment.interpretation.level
        ]);

        const csvContent = [headers, ...rows]
            .map(row => row.map(field => `"${field}"`).join(','))
            .join('\n');

        return csvContent;
    }

    async cleanupOldData(daysToKeep = 365) {
        try {
            const cutoffDate = new Date(Date.now() - daysToKeep * 24 * 60 * 60 * 1000);
            const assessments = await this.loadAssessments();

            const filteredAssessments = assessments.filter(
                assessment => new Date(assessment.timestamp) > cutoffDate
            );

            if (filteredAssessments.length < assessments.length) {
                await fs.writeFile(this.assessmentsFile, JSON.stringify(filteredAssessments, null, 2));
                console.log(`Cleaned up ${assessments.length - filteredAssessments.length} old assessments`);
            }

        } catch (error) {
            console.error('Error cleaning up old data:', error);
        }
    }
}

// Singleton instance
const dataStorage = new DataStorage();

module.exports = {
    saveAssessment: (assessmentData) => dataStorage.saveAssessment(assessmentData),
    getAssessment: (assessmentId) => dataStorage.getAssessment(assessmentId),
    getAnalytics: () => dataStorage.getAnalytics(),
    exportAssessments: (startDate, endDate) => dataStorage.exportAssessments(startDate, endDate),
    cleanupOldData: (daysToKeep) => dataStorage.cleanupOldData(daysToKeep)
};