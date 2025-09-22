// Main Application JavaScript
class AIAssessmentApp {
    constructor() {
        this.currentAssessment = null;
        this.userResponses = {};
        this.userData = {};
        this.currentQuestionIndex = 0;
        this.assessmentType = 'quick';

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadAssessmentData();
    }

    setupEventListeners() {
        // Mobile navigation toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');

        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Modal close functionality
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('assessmentModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    loadAssessmentData() {
        // Assessment data is loaded from questions.js
        if (typeof assessmentData !== 'undefined') {
            this.assessmentData = assessmentData;
        } else {
            console.error('Assessment data not loaded');
        }
    }

    startAssessment(type) {
        this.assessmentType = type;
        this.currentQuestionIndex = 0;
        this.userResponses = {};
        this.currentAssessment = this.assessmentData.assessmentQuestions[type];

        // Show lead capture form first
        this.showLeadCaptureForm();
    }

    showLeadCaptureForm() {
        const modal = document.getElementById('assessmentModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${this.assessmentType === 'quick' ? 'Quick' : 'Full'} AI Assessment`;

        modalBody.innerHTML = `
            <div class="lead-capture-form">
                <div class="form-header">
                    <h3>Get Started with Your AI Assessment</h3>
                    <p>Please provide your contact information to receive your personalized AI readiness report.</p>
                </div>

                <form id="leadCaptureForm" class="assessment-form">
                    <div class="form-group">
                        <label for="fullName" class="form-label">Full Name *</label>
                        <input type="text" id="fullName" name="fullName" class="form-input" required>
                        <div class="form-error" id="fullNameError"></div>
                    </div>

                    <div class="form-group">
                        <label for="email" class="form-label">Email Address *</label>
                        <input type="email" id="email" name="email" class="form-input" required>
                        <div class="form-error" id="emailError"></div>
                    </div>

                    <div class="form-group">
                        <label for="company" class="form-label">Company/Organization *</label>
                        <input type="text" id="company" name="company" class="form-input" required>
                        <div class="form-error" id="companyError"></div>
                    </div>

                    <div class="form-group">
                        <label for="jobTitle" class="form-label">Job Title</label>
                        <input type="text" id="jobTitle" name="jobTitle" class="form-input">
                    </div>

                    <div class="form-group">
                        <label for="industry" class="form-label">Industry</label>
                        <select id="industry" name="industry" class="form-input">
                            <option value="">Select your industry</option>
                            <option value="Technology">Technology</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Financial Services">Financial Services</option>
                            <option value="Manufacturing">Manufacturing</option>
                            <option value="Retail">Retail</option>
                            <option value="Education">Education</option>
                            <option value="Government">Government</option>
                            <option value="Consulting">Consulting</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="companySize" class="form-label">Company Size</label>
                        <select id="companySize" name="companySize" class="form-input">
                            <option value="">Select company size</option>
                            <option value="1-10">1-10 employees</option>
                            <option value="11-50">11-50 employees</option>
                            <option value="51-200">51-200 employees</option>
                            <option value="201-1000">201-1000 employees</option>
                            <option value="1000+">1000+ employees</option>
                        </select>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-arrow-right"></i>
                            Start Assessment
                        </button>
                    </div>
                </form>
            </div>
        `;

        // Setup form submission
        const form = document.getElementById('leadCaptureForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.processLeadCapture(form);
        });

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    processLeadCapture(form) {
        const formData = new FormData(form);
        const userData = {};

        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });

        // Validate required fields
        let isValid = true;

        if (!formData.get('fullName').trim()) {
            document.getElementById('fullNameError').textContent = 'Full name is required';
            isValid = false;
        }

        const email = formData.get('email').trim();
        if (!email) {
            document.getElementById('emailError').textContent = 'Email address is required';
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }

        if (!formData.get('company').trim()) {
            document.getElementById('companyError').textContent = 'Company/Organization is required';
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Store user data
        for (let [key, value] of formData.entries()) {
            userData[key] = value;
        }
        userData.timestamp = new Date().toISOString();
        userData.assessmentType = this.assessmentType;

        this.userData = userData;

        // Start the actual assessment
        this.showQuestion(0);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showQuestion(index) {
        if (index >= this.currentAssessment.length) {
            this.showResults();
            return;
        }

        this.currentQuestionIndex = index;
        const question = this.currentAssessment[index];
        const modal = document.getElementById('assessmentModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        const progress = ((index + 1) / this.currentAssessment.length) * 100;

        modalTitle.innerHTML = `
            AI Assessment - Question ${index + 1} of ${this.currentAssessment.length}
        `;

        modalBody.innerHTML = `
            <div class="assessment-question">
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <div class="progress-text">${Math.round(progress)}% Complete</div>
                </div>

                <div class="question-container">
                    <div class="question-header">
                        <div class="question-category">${question.category}</div>
                        <h3 class="question-title">${question.question}</h3>
                    </div>

                    <div class="question-options">
                        ${question.options.map((option, optionIndex) => `
                            <label class="option" for="option_${optionIndex}">
                                <input type="radio"
                                       id="option_${optionIndex}"
                                       name="question_${question.id}"
                                       value="${option.score}"
                                       ${this.userResponses[question.id] === option.score ? 'checked' : ''}>
                                <span class="option-text">${option.text}</span>
                                <span class="option-score">${option.score}/5</span>
                            </label>
                        `).join('')}
                    </div>
                </div>

                <div class="question-nav">
                    <div class="nav-buttons">
                        ${index > 0 ? `
                            <button type="button" class="btn btn-outline" onclick="app.showQuestion(${index - 1})">
                                <i class="fas fa-arrow-left"></i>
                                Previous
                            </button>
                        ` : ''}

                        <button type="button" class="btn btn-primary" onclick="app.nextQuestion()" id="nextButton" disabled>
                            ${index === this.currentAssessment.length - 1 ? 'Finish Assessment' : 'Next Question'}
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Setup option selection
        const options = modalBody.querySelectorAll('input[type="radio"]');
        options.forEach(option => {
            option.addEventListener('change', () => {
                const nextButton = document.getElementById('nextButton');
                if (option.checked) {
                    this.userResponses[question.id] = parseInt(option.value);
                    nextButton.disabled = false;

                    // Update visual selection
                    modalBody.querySelectorAll('.option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    option.closest('.option').classList.add('selected');
                }
            });
        });

        // Enable next button if question was already answered
        if (this.userResponses[question.id] !== undefined) {
            document.getElementById('nextButton').disabled = false;
        }

        modal.style.display = 'block';
    }

    nextQuestion() {
        const currentQuestion = this.currentAssessment[this.currentQuestionIndex];

        if (this.userResponses[currentQuestion.id] === undefined) {
            alert('Please select an answer before continuing.');
            return;
        }

        this.showQuestion(this.currentQuestionIndex + 1);
    }

    calculateScore() {
        const categoryScores = {};
        const categoryQuestionCounts = {};

        // Initialize category scores
        Object.keys(this.assessmentData.categories).forEach(category => {
            categoryScores[category] = 0;
            categoryQuestionCounts[category] = 0;
        });

        // Calculate category scores
        this.currentAssessment.forEach(question => {
            const response = this.userResponses[question.id];
            if (response !== undefined) {
                categoryScores[question.category] += response;
                categoryQuestionCounts[question.category]++;
            }
        });

        // Calculate average scores per category
        const categoryAverages = {};
        let totalScore = 0;
        let totalCategories = 0;

        Object.keys(categoryScores).forEach(category => {
            if (categoryQuestionCounts[category] > 0) {
                categoryAverages[category] = (categoryScores[category] / categoryQuestionCounts[category]) / 5 * 100;
                totalScore += categoryAverages[category];
                totalCategories++;
            }
        });

        const overallScore = totalCategories > 0 ? totalScore / totalCategories : 0;

        return {
            overall: Math.round(overallScore),
            categories: categoryAverages
        };
    }

    getScoreInterpretation(score) {
        const ranges = Object.keys(this.assessmentData.scoreInterpretation);

        for (const range of ranges) {
            const [min, max] = range.split('-').map(Number);
            if (score >= min && score <= max) {
                return this.assessmentData.scoreInterpretation[range];
            }
        }

        return this.assessmentData.scoreInterpretation['0-44'];
    }

    showResults() {
        const scores = this.calculateScore();
        const interpretation = this.getScoreInterpretation(scores.overall);
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = 'Your AI Readiness Results';

        modalBody.innerHTML = `
            <div class="results-container">
                <div class="results-header">
                    <div class="results-score">
                        <div class="score-display">${scores.overall}</div>
                        <div class="score-description">AI Readiness Score</div>
                    </div>

                    <div class="score-level">
                        <h3>${interpretation.level}</h3>
                        <p>${interpretation.description}</p>
                    </div>
                </div>

                <div class="category-results">
                    <h4>Category Breakdown</h4>
                    ${Object.entries(scores.categories).map(([category, score]) => `
                        <div class="category-result">
                            <div class="category-info">
                                <h5>${category}</h5>
                                <div class="category-bar">
                                    <div class="category-fill" style="width: ${score}%; background-color: ${this.assessmentData.categories[category].color}"></div>
                                </div>
                            </div>
                            <div class="category-score-display">${Math.round(score)}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="recommendations">
                    <h4>Key Recommendations</h4>
                    <ul>
                        ${interpretation.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>

                <div class="results-actions">
                    <button type="button" class="btn btn-secondary" onclick="app.restartAssessment()">
                        <i class="fas fa-redo"></i>
                        Take Another Assessment
                    </button>
                    <button type="button" class="btn btn-primary" onclick="app.generateReport()">
                        <i class="fas fa-download"></i>
                        Download PDF Report
                    </button>
                </div>
            </div>
        `;

        // Store results for report generation
        this.assessmentResults = {
            userData: this.userData,
            scores: scores,
            interpretation: interpretation,
            timestamp: new Date().toISOString(),
            assessmentType: this.assessmentType
        };
    }

    generateReport() {
        const button = event.target;
        const originalText = button.innerHTML;

        button.innerHTML = '<div class="loading"></div> Generating Report...';
        button.disabled = true;

        // Send results to backend for PDF generation
        fetch('/api/generate-report', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(this.assessmentResults)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to generate report');
            }
            return response.blob();
        })
        .then(blob => {
            // Create download link
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = `AI-Readiness-Report-${this.userData.company}-${new Date().toISOString().split('T')[0]}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);

            button.innerHTML = originalText;
            button.disabled = false;
        })
        .catch(error => {
            console.error('Error generating report:', error);
            alert('Error generating report. Please try again.');
            button.innerHTML = originalText;
            button.disabled = false;
        });
    }

    restartAssessment() {
        this.currentQuestionIndex = 0;
        this.userResponses = {};
        this.userData = {};
        this.closeModal();
    }

    closeModal() {
        const modal = document.getElementById('assessmentModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Global functions for onclick handlers
function startAssessment(type) {
    app.startAssessment(type);
}

function closeModal() {
    app.closeModal();
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AIAssessmentApp();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIAssessmentApp;
}