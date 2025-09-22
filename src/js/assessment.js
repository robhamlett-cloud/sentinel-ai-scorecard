// Assessment-specific JavaScript functionality
class AssessmentEngine {
    constructor() {
        this.responses = new Map();
        this.analytics = {
            startTime: null,
            timePerQuestion: [],
            abandonmentPoints: []
        };
    }

    // Advanced scoring algorithms
    calculateWeightedScore(responses, questions, categories) {
        const categoryWeights = {
            "Strategy": 1.2,
            "Governance & Ethics": 1.0,
            "Data": 1.1,
            "Technology": 1.0,
            "Talent": 0.9,
            "Change Management": 0.8
        };

        const categoryScores = {};
        const categoryQuestionCounts = {};

        // Initialize
        Object.keys(categories).forEach(category => {
            categoryScores[category] = 0;
            categoryQuestionCounts[category] = 0;
        });

        // Calculate raw scores
        questions.forEach(question => {
            const response = responses[question.id];
            if (response !== undefined) {
                categoryScores[question.category] += response;
                categoryQuestionCounts[question.category]++;
            }
        });

        // Apply weights and calculate percentages
        let weightedTotal = 0;
        let totalWeight = 0;
        const categoryResults = {};

        Object.keys(categoryScores).forEach(category => {
            if (categoryQuestionCounts[category] > 0) {
                const average = categoryScores[category] / categoryQuestionCounts[category];
                const percentage = (average / 5) * 100;
                const weight = categoryWeights[category] || 1.0;

                categoryResults[category] = {
                    score: Math.round(percentage),
                    rawScore: average,
                    weight: weight,
                    questionCount: categoryQuestionCounts[category]
                };

                weightedTotal += percentage * weight;
                totalWeight += weight;
            }
        });

        const overallScore = totalWeight > 0 ? Math.round(weightedTotal / totalWeight) : 0;

        return {
            overall: overallScore,
            categories: categoryResults
        };
    }

    // Identify areas for improvement
    identifyImprovementAreas(categoryScores) {
        const sortedCategories = Object.entries(categoryScores.categories)
            .sort((a, b) => a[1].score - b[1].score)
            .slice(0, 3);

        return sortedCategories.map(([category, data]) => ({
            category,
            score: data.score,
            priority: this.getPriorityLevel(data.score)
        }));
    }

    getPriorityLevel(score) {
        if (score < 50) return 'High';
        if (score < 70) return 'Medium';
        return 'Low';
    }

    // Generate personalized recommendations
    generateRecommendations(scores, assessmentType, userData) {
        const recommendations = [];
        const improvementAreas = this.identifyImprovementAreas(scores);

        // Overall recommendations based on score
        if (scores.overall < 50) {
            recommendations.push({
                type: 'foundational',
                title: 'Build AI Foundation',
                description: 'Focus on establishing basic AI readiness across all categories',
                actions: [
                    'Develop AI awareness training program',
                    'Assess current data quality and governance',
                    'Establish AI steering committee',
                    'Create AI ethics guidelines'
                ]
            });
        } else if (scores.overall < 75) {
            recommendations.push({
                type: 'improvement',
                title: 'Strengthen AI Capabilities',
                description: 'Address specific gaps to accelerate AI adoption',
                actions: [
                    'Develop comprehensive AI strategy',
                    'Invest in talent development',
                    'Improve data infrastructure',
                    'Create AI pilot projects'
                ]
            });
        } else {
            recommendations.push({
                type: 'optimization',
                title: 'Optimize AI Implementation',
                description: 'Fine-tune existing capabilities for maximum impact',
                actions: [
                    'Scale successful AI initiatives',
                    'Establish center of excellence',
                    'Share best practices',
                    'Explore advanced AI applications'
                ]
            });
        }

        // Category-specific recommendations
        improvementAreas.forEach(area => {
            const categoryRecommendations = this.getCategoryRecommendations(area.category, area.score);
            recommendations.push(...categoryRecommendations);
        });

        // Industry-specific recommendations
        if (userData.industry) {
            const industryRecs = this.getIndustryRecommendations(userData.industry, scores);
            recommendations.push(...industryRecs);
        }

        // Company size-specific recommendations
        if (userData.companySize) {
            const sizeRecs = this.getCompanySizeRecommendations(userData.companySize, scores);
            recommendations.push(...sizeRecs);
        }

        return recommendations;
    }

    getCategoryRecommendations(category, score) {
        const categoryGuidance = {
            "Strategy": {
                low: {
                    title: "Develop AI Strategy",
                    actions: [
                        "Define AI vision and business objectives",
                        "Identify high-value AI use cases",
                        "Create AI implementation roadmap",
                        "Establish AI governance structure"
                    ]
                },
                medium: {
                    title: "Refine AI Strategy",
                    actions: [
                        "Align AI strategy with business strategy",
                        "Prioritize AI initiatives by ROI",
                        "Develop AI investment framework",
                        "Create success metrics and KPIs"
                    ]
                }
            },
            "Governance & Ethics": {
                low: {
                    title: "Establish AI Governance",
                    actions: [
                        "Create AI ethics committee",
                        "Develop AI governance policies",
                        "Establish AI risk management framework",
                        "Define AI accountability structures"
                    ]
                },
                medium: {
                    title: "Strengthen AI Governance",
                    actions: [
                        "Implement bias detection and mitigation",
                        "Enhance AI transparency requirements",
                        "Improve regulatory compliance processes",
                        "Strengthen AI audit capabilities"
                    ]
                }
            },
            "Data": {
                low: {
                    title: "Improve Data Foundation",
                    actions: [
                        "Assess and improve data quality",
                        "Implement data governance framework",
                        "Establish data integration strategy",
                        "Enhance data security and privacy"
                    ]
                },
                medium: {
                    title: "Optimize Data for AI",
                    actions: [
                        "Create data lakes and warehouses",
                        "Implement real-time data processing",
                        "Develop data labeling capabilities",
                        "Establish data lineage tracking"
                    ]
                }
            },
            "Technology": {
                low: {
                    title: "Build Technology Infrastructure",
                    actions: [
                        "Assess infrastructure requirements for AI",
                        "Develop cloud adoption strategy",
                        "Invest in scalable computing resources",
                        "Implement AI development platforms"
                    ]
                },
                medium: {
                    title: "Enhance AI Technology Stack",
                    actions: [
                        "Optimize AI/ML platforms and tools",
                        "Implement MLOps capabilities",
                        "Enhance security for AI systems",
                        "Develop API and integration strategies"
                    ]
                }
            },
            "Talent": {
                low: {
                    title: "Build AI Talent Pipeline",
                    actions: [
                        "Develop AI skills assessment framework",
                        "Create AI training programs",
                        "Establish AI talent acquisition strategy",
                        "Partner with educational institutions"
                    ]
                },
                medium: {
                    title: "Develop AI Expertise",
                    actions: [
                        "Expand advanced AI training programs",
                        "Create AI career development paths",
                        "Establish internal AI communities",
                        "Implement AI mentorship programs"
                    ]
                }
            },
            "Change Management": {
                low: {
                    title: "Prepare for AI Transformation",
                    actions: [
                        "Develop change management strategy",
                        "Create AI awareness campaigns",
                        "Address workforce concerns about AI",
                        "Establish feedback and communication channels"
                    ]
                },
                medium: {
                    title: "Accelerate AI Adoption",
                    actions: [
                        "Implement change management best practices",
                        "Create AI champion networks",
                        "Develop reskilling programs",
                        "Measure and improve adoption rates"
                    ]
                }
            }
        };

        const guidance = categoryGuidance[category];
        if (!guidance) return [];

        const level = score < 50 ? 'low' : 'medium';
        const recommendation = guidance[level];

        return [{
            type: 'category',
            category: category,
            title: recommendation.title,
            description: `Improve your ${category} readiness`,
            actions: recommendation.actions,
            priority: score < 50 ? 'High' : 'Medium'
        }];
    }

    getIndustryRecommendations(industry, scores) {
        const industryGuidance = {
            "Healthcare": [
                {
                    title: "Healthcare AI Compliance",
                    description: "Address healthcare-specific AI requirements",
                    actions: [
                        "Ensure HIPAA compliance for AI systems",
                        "Implement clinical AI validation processes",
                        "Develop patient consent frameworks",
                        "Address medical device regulations"
                    ]
                }
            ],
            "Financial Services": [
                {
                    title: "Financial AI Governance",
                    description: "Meet financial industry AI requirements",
                    actions: [
                        "Implement model risk management",
                        "Ensure regulatory compliance (SOX, Basel III)",
                        "Develop explainable AI for lending decisions",
                        "Address algorithmic bias in financial decisions"
                    ]
                }
            ],
            "Manufacturing": [
                {
                    title: "Industrial AI Implementation",
                    description: "Leverage AI for manufacturing excellence",
                    actions: [
                        "Implement predictive maintenance AI",
                        "Develop quality control AI systems",
                        "Create supply chain optimization AI",
                        "Ensure operational technology security"
                    ]
                }
            ]
        };

        return industryGuidance[industry] || [];
    }

    getCompanySizeRecommendations(companySize, scores) {
        const sizeGuidance = {
            "1-10": [
                {
                    title: "Small Business AI Strategy",
                    description: "AI adoption for small organizations",
                    actions: [
                        "Start with cloud-based AI services",
                        "Focus on high-impact, low-cost AI solutions",
                        "Leverage AI-powered SaaS tools",
                        "Partner with AI service providers"
                    ]
                }
            ],
            "1000+": [
                {
                    title: "Enterprise AI Transformation",
                    description: "Large-scale AI implementation strategy",
                    actions: [
                        "Develop enterprise AI architecture",
                        "Create AI center of excellence",
                        "Implement enterprise-wide AI governance",
                        "Establish AI innovation labs"
                    ]
                }
            ]
        };

        return sizeGuidance[companySize] || [];
    }

    // Analytics and tracking
    trackQuestionTime(questionId, timeSpent) {
        this.analytics.timePerQuestion.push({
            questionId,
            timeSpent,
            timestamp: Date.now()
        });
    }

    trackAbandonment(questionIndex, totalQuestions) {
        this.analytics.abandonmentPoints.push({
            questionIndex,
            totalQuestions,
            completionRate: (questionIndex / totalQuestions) * 100,
            timestamp: Date.now()
        });
    }

    generateAnalyticsReport() {
        const totalTime = this.analytics.timePerQuestion.reduce((sum, q) => sum + q.timeSpent, 0);
        const avgTimePerQuestion = totalTime / this.analytics.timePerQuestion.length;

        return {
            totalAssessmentTime: totalTime,
            averageTimePerQuestion: avgTimePerQuestion,
            questionTimings: this.analytics.timePerQuestion,
            abandonmentPoints: this.analytics.abandonmentPoints,
            completionRate: this.analytics.abandonmentPoints.length === 0 ? 100 :
                Math.max(...this.analytics.abandonmentPoints.map(a => a.completionRate))
        };
    }
}

// Assessment validation and quality checks
class AssessmentValidator {
    static validateResponses(responses, questions) {
        const errors = [];
        const warnings = [];

        // Check for missing responses
        questions.forEach(question => {
            if (responses[question.id] === undefined) {
                errors.push(`Missing response for question ${question.id}`);
            }
        });

        // Check for response consistency
        const responsePattern = this.analyzeResponsePattern(responses, questions);
        if (responsePattern.isAllSame) {
            warnings.push('All responses are the same - results may not be accurate');
        }

        if (responsePattern.isAllExtreme) {
            warnings.push('All responses are extreme values (1 or 5) - consider more balanced assessment');
        }

        return { errors, warnings, isValid: errors.length === 0 };
    }

    static analyzeResponsePattern(responses, questions) {
        const values = Object.values(responses);
        const uniqueValues = [...new Set(values)];

        return {
            isAllSame: uniqueValues.length === 1,
            isAllExtreme: values.every(v => v === 1 || v === 5),
            distribution: this.calculateDistribution(values),
            variance: this.calculateVariance(values)
        };
    }

    static calculateDistribution(values) {
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        values.forEach(value => {
            if (distribution[value] !== undefined) {
                distribution[value]++;
            }
        });
        return distribution;
    }

    static calculateVariance(values) {
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
    }
}

// Progress tracking and state management
class AssessmentProgress {
    constructor() {
        this.state = {
            currentQuestion: 0,
            responses: {},
            startTime: null,
            lastSaved: null
        };
    }

    saveProgress() {
        const progressData = {
            ...this.state,
            lastSaved: Date.now()
        };

        localStorage.setItem('aiAssessmentProgress', JSON.stringify(progressData));
    }

    loadProgress() {
        const saved = localStorage.getItem('aiAssessmentProgress');
        if (saved) {
            try {
                this.state = JSON.parse(saved);
                return true;
            } catch (e) {
                console.error('Failed to load progress:', e);
            }
        }
        return false;
    }

    clearProgress() {
        localStorage.removeItem('aiAssessmentProgress');
        this.state = {
            currentQuestion: 0,
            responses: {},
            startTime: null,
            lastSaved: null
        };
    }

    updateResponse(questionId, value) {
        this.state.responses[questionId] = value;
        this.saveProgress();
    }

    setCurrentQuestion(index) {
        this.state.currentQuestion = index;
        this.saveProgress();
    }

    getCompletionPercentage(totalQuestions) {
        return (Object.keys(this.state.responses).length / totalQuestions) * 100;
    }
}

// Export for use in main app
if (typeof window !== 'undefined') {
    window.AssessmentEngine = AssessmentEngine;
    window.AssessmentValidator = AssessmentValidator;
    window.AssessmentProgress = AssessmentProgress;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AssessmentEngine, AssessmentValidator, AssessmentProgress };
}