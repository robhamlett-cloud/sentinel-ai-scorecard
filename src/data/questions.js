// AI Readiness Assessment Questions Database
// Categories: Strategy, Governance & Ethics, Data, Technology, Talent, Change Management

const assessmentQuestions = {
    full: [
        // Strategy Questions (5 questions)
        {
            id: 1,
            category: "Strategy",
            question: "Does your organization have a formal AI strategy that aligns with business objectives?",
            options: [
                { text: "We have a comprehensive AI strategy fully integrated with business goals", score: 5 },
                { text: "We have an AI strategy document but limited integration with business goals", score: 4 },
                { text: "We have informal AI plans but no formal strategy", score: 3 },
                { text: "We are in the early stages of developing an AI strategy", score: 2 },
                { text: "We have no AI strategy", score: 1 }
            ]
        },
        {
            id: 2,
            category: "Strategy",
            question: "How well defined are your AI use cases and expected business outcomes?",
            options: [
                { text: "We have clearly defined use cases with measurable ROI projections", score: 5 },
                { text: "We have identified use cases with some business outcome expectations", score: 4 },
                { text: "We have potential use cases but limited outcome definition", score: 3 },
                { text: "We are exploring possible use cases", score: 2 },
                { text: "We have not identified specific AI use cases", score: 1 }
            ]
        },
        {
            id: 3,
            category: "Strategy",
            question: "What is your organization's approach to AI investment and budgeting?",
            options: [
                { text: "We have dedicated AI budget with clear investment priorities", score: 5 },
                { text: "We have allocated budget for AI initiatives", score: 4 },
                { text: "We fund AI projects on a case-by-case basis", score: 3 },
                { text: "We are considering AI investment but no budget allocated", score: 2 },
                { text: "We have no specific AI investment plans", score: 1 }
            ]
        },
        {
            id: 4,
            category: "Strategy",
            question: "How does your organization view AI in relation to competitive advantage?",
            options: [
                { text: "AI is central to our competitive strategy and differentiation", score: 5 },
                { text: "AI is important for maintaining competitive position", score: 4 },
                { text: "AI is considered but not core to competitive strategy", score: 3 },
                { text: "AI is seen as a future consideration for competition", score: 2 },
                { text: "AI is not considered in competitive strategy", score: 1 }
            ]
        },
        {
            id: 5,
            category: "Strategy",
            question: "What is your organization's timeline for AI implementation?",
            options: [
                { text: "We are actively implementing AI solutions now", score: 5 },
                { text: "We plan to implement AI within the next 6 months", score: 4 },
                { text: "We plan to implement AI within the next year", score: 3 },
                { text: "We plan to implement AI within 2-3 years", score: 2 },
                { text: "We have no specific timeline for AI implementation", score: 1 }
            ]
        },

        // Governance & Ethics Questions (4 questions)
        {
            id: 6,
            category: "Governance & Ethics",
            question: "Does your organization have AI governance policies and ethical guidelines?",
            options: [
                { text: "We have comprehensive AI governance framework with ethical guidelines", score: 5 },
                { text: "We have basic AI governance policies in place", score: 4 },
                { text: "We have informal guidelines but no formal policies", score: 3 },
                { text: "We are developing AI governance policies", score: 2 },
                { text: "We have no AI governance or ethical guidelines", score: 1 }
            ]
        },
        {
            id: 7,
            category: "Governance & Ethics",
            question: "How does your organization address AI bias and fairness?",
            options: [
                { text: "We have established processes to detect and mitigate AI bias", score: 5 },
                { text: "We consider bias issues but have limited formal processes", score: 4 },
                { text: "We are aware of bias concerns but no formal approach", score: 3 },
                { text: "We are learning about AI bias and fairness issues", score: 2 },
                { text: "We have not considered AI bias and fairness", score: 1 }
            ]
        },
        {
            id: 8,
            category: "Governance & Ethics",
            question: "What is your approach to AI transparency and explainability?",
            options: [
                { text: "We require explainable AI for all critical business decisions", score: 5 },
                { text: "We consider explainability for important AI applications", score: 4 },
                { text: "We are aware of explainability needs but limited implementation", score: 3 },
                { text: "We are learning about AI transparency requirements", score: 2 },
                { text: "We have not considered AI explainability", score: 1 }
            ]
        },
        {
            id: 9,
            category: "Governance & Ethics",
            question: "How does your organization handle AI-related regulatory compliance?",
            options: [
                { text: "We have comprehensive compliance framework for AI regulations", score: 5 },
                { text: "We monitor and address relevant AI regulations", score: 4 },
                { text: "We are aware of AI regulations but limited formal approach", score: 3 },
                { text: "We are learning about AI regulatory requirements", score: 2 },
                { text: "We have not considered AI regulatory compliance", score: 1 }
            ]
        },

        // Data Questions (5 questions)
        {
            id: 10,
            category: "Data",
            question: "What is the quality and accessibility of your organization's data?",
            options: [
                { text: "We have high-quality, well-organized, and accessible data", score: 5 },
                { text: "We have good data quality with some accessibility challenges", score: 4 },
                { text: "We have adequate data but quality and access issues exist", score: 3 },
                { text: "We have data but significant quality and accessibility problems", score: 2 },
                { text: "Our data is poor quality or largely inaccessible", score: 1 }
            ]
        },
        {
            id: 11,
            category: "Data",
            question: "How mature is your data management and governance?",
            options: [
                { text: "We have comprehensive data governance with clear ownership", score: 5 },
                { text: "We have data governance policies with some implementation", score: 4 },
                { text: "We have basic data management practices", score: 3 },
                { text: "We have informal data management with limited governance", score: 2 },
                { text: "We have minimal data management or governance", score: 1 }
            ]
        },
        {
            id: 12,
            category: "Data",
            question: "What is your organization's data integration and interoperability status?",
            options: [
                { text: "Our data systems are fully integrated and interoperable", score: 5 },
                { text: "Most of our data systems are integrated", score: 4 },
                { text: "Some data integration exists but silos remain", score: 3 },
                { text: "Limited data integration with significant silos", score: 2 },
                { text: "Our data exists in disconnected silos", score: 1 }
            ]
        },
        {
            id: 13,
            category: "Data",
            question: "How does your organization handle data privacy and security?",
            options: [
                { text: "We have robust data privacy and security measures", score: 5 },
                { text: "We have good data privacy and security practices", score: 4 },
                { text: "We have basic data privacy and security measures", score: 3 },
                { text: "We have limited data privacy and security practices", score: 2 },
                { text: "We have minimal data privacy and security measures", score: 1 }
            ]
        },
        {
            id: 14,
            category: "Data",
            question: "What is the volume and variety of data available for AI initiatives?",
            options: [
                { text: "We have extensive, diverse, high-volume data suitable for AI", score: 5 },
                { text: "We have good data volume and variety for AI applications", score: 4 },
                { text: "We have adequate data but limited variety or volume", score: 3 },
                { text: "We have some data but insufficient for most AI applications", score: 2 },
                { text: "We have minimal data available for AI initiatives", score: 1 }
            ]
        },

        // Technology Questions (4 questions)
        {
            id: 15,
            category: "Technology",
            question: "What is your organization's current technology infrastructure readiness for AI?",
            options: [
                { text: "We have modern, scalable infrastructure optimized for AI workloads", score: 5 },
                { text: "We have good infrastructure that can support AI with minor upgrades", score: 4 },
                { text: "We have adequate infrastructure but need significant upgrades for AI", score: 3 },
                { text: "We have legacy infrastructure requiring major upgrades for AI", score: 2 },
                { text: "Our infrastructure is not suitable for AI applications", score: 1 }
            ]
        },
        {
            id: 16,
            category: "Technology",
            question: "What is your organization's cloud computing and AI platform strategy?",
            options: [
                { text: "We have comprehensive cloud strategy with AI-specific platforms", score: 5 },
                { text: "We use cloud services with some AI platform capabilities", score: 4 },
                { text: "We have basic cloud adoption but limited AI platforms", score: 3 },
                { text: "We are beginning cloud adoption with no AI platform strategy", score: 2 },
                { text: "We have minimal cloud adoption or AI platform considerations", score: 1 }
            ]
        },
        {
            id: 17,
            category: "Technology",
            question: "How does your organization approach AI tool selection and integration?",
            options: [
                { text: "We have systematic approach to AI tool evaluation and integration", score: 5 },
                { text: "We evaluate AI tools based on specific business needs", score: 4 },
                { text: "We consider AI tools but limited systematic approach", score: 3 },
                { text: "We are exploring AI tools but no formal selection process", score: 2 },
                { text: "We have not considered AI tool selection", score: 1 }
            ]
        },
        {
            id: 18,
            category: "Technology",
            question: "What is your organization's approach to AI security and risk management?",
            options: [
                { text: "We have comprehensive AI security framework with risk management", score: 5 },
                { text: "We consider AI security as part of overall security strategy", score: 4 },
                { text: "We have basic security measures but limited AI-specific approach", score: 3 },
                { text: "We are learning about AI security requirements", score: 2 },
                { text: "We have not considered AI-specific security measures", score: 1 }
            ]
        },

        // Talent Questions (4 questions)
        {
            id: 19,
            category: "Talent",
            question: "What is your organization's current AI talent and skills capacity?",
            options: [
                { text: "We have strong AI talent across multiple disciplines", score: 5 },
                { text: "We have some AI expertise but need additional talent", score: 4 },
                { text: "We have limited AI skills and significant talent gaps", score: 3 },
                { text: "We have minimal AI expertise and major skill shortages", score: 2 },
                { text: "We have no dedicated AI talent or expertise", score: 1 }
            ]
        },
        {
            id: 20,
            category: "Talent",
            question: "How does your organization approach AI training and skill development?",
            options: [
                { text: "We have comprehensive AI training programs for all relevant staff", score: 5 },
                { text: "We provide AI training for key personnel", score: 4 },
                { text: "We offer some AI training but limited scope", score: 3 },
                { text: "We are planning AI training programs", score: 2 },
                { text: "We have no AI training or skill development programs", score: 1 }
            ]
        },
        {
            id: 21,
            category: "Talent",
            question: "What is your strategy for AI talent acquisition and retention?",
            options: [
                { text: "We have successful AI talent acquisition and retention strategy", score: 5 },
                { text: "We actively recruit AI talent with good retention", score: 4 },
                { text: "We recruit AI talent but face retention challenges", score: 3 },
                { text: "We struggle to attract and retain AI talent", score: 2 },
                { text: "We have no specific AI talent acquisition strategy", score: 1 }
            ]
        },
        {
            id: 22,
            category: "Talent",
            question: "How does your organization foster AI innovation and experimentation?",
            options: [
                { text: "We have dedicated innovation programs and resources for AI", score: 5 },
                { text: "We encourage AI innovation with some dedicated resources", score: 4 },
                { text: "We support AI innovation but limited dedicated resources", score: 3 },
                { text: "We are open to AI innovation but no formal support", score: 2 },
                { text: "We do not actively promote AI innovation", score: 1 }
            ]
        },

        // Change Management Questions (3 questions)
        {
            id: 23,
            category: "Change Management",
            question: "How ready is your organization's culture for AI adoption?",
            options: [
                { text: "Our culture embraces innovation and technology adoption", score: 5 },
                { text: "Our culture is generally supportive of new technology", score: 4 },
                { text: "Our culture has mixed attitudes toward new technology", score: 3 },
                { text: "Our culture is resistant to technological change", score: 2 },
                { text: "Our culture strongly resists new technology adoption", score: 1 }
            ]
        },
        {
            id: 24,
            category: "Change Management",
            question: "What is your approach to stakeholder communication and buy-in for AI?",
            options: [
                { text: "We have comprehensive stakeholder engagement and communication", score: 5 },
                { text: "We actively communicate with key stakeholders about AI", score: 4 },
                { text: "We have some stakeholder communication but limited engagement", score: 3 },
                { text: "We have minimal stakeholder communication about AI", score: 2 },
                { text: "We have not engaged stakeholders about AI initiatives", score: 1 }
            ]
        },
        {
            id: 25,
            category: "Change Management",
            question: "How does your organization plan to manage the workforce impact of AI?",
            options: [
                { text: "We have comprehensive plans for workforce transition and reskilling", score: 5 },
                { text: "We are planning workforce impact management strategies", score: 4 },
                { text: "We are considering workforce impact but no formal plans", score: 3 },
                { text: "We are aware of workforce impact but no planning", score: 2 },
                { text: "We have not considered workforce impact of AI", score: 1 }
            ]
        }
    ],

    quick: [
        // Quick Assessment - 10 key questions covering all categories
        {
            id: 1,
            category: "Strategy",
            question: "Does your organization have a formal AI strategy that aligns with business objectives?",
            options: [
                { text: "We have a comprehensive AI strategy fully integrated with business goals", score: 5 },
                { text: "We have an AI strategy document but limited integration with business goals", score: 4 },
                { text: "We have informal AI plans but no formal strategy", score: 3 },
                { text: "We are in the early stages of developing an AI strategy", score: 2 },
                { text: "We have no AI strategy", score: 1 }
            ]
        },
        {
            id: 2,
            category: "Strategy",
            question: "How well defined are your AI use cases and expected business outcomes?",
            options: [
                { text: "We have clearly defined use cases with measurable ROI projections", score: 5 },
                { text: "We have identified use cases with some business outcome expectations", score: 4 },
                { text: "We have potential use cases but limited outcome definition", score: 3 },
                { text: "We are exploring possible use cases", score: 2 },
                { text: "We have not identified specific AI use cases", score: 1 }
            ]
        },
        {
            id: 3,
            category: "Governance & Ethics",
            question: "Does your organization have AI governance policies and ethical guidelines?",
            options: [
                { text: "We have comprehensive AI governance framework with ethical guidelines", score: 5 },
                { text: "We have basic AI governance policies in place", score: 4 },
                { text: "We have informal guidelines but no formal policies", score: 3 },
                { text: "We are developing AI governance policies", score: 2 },
                { text: "We have no AI governance or ethical guidelines", score: 1 }
            ]
        },
        {
            id: 4,
            category: "Data",
            question: "What is the quality and accessibility of your organization's data?",
            options: [
                { text: "We have high-quality, well-organized, and accessible data", score: 5 },
                { text: "We have good data quality with some accessibility challenges", score: 4 },
                { text: "We have adequate data but quality and access issues exist", score: 3 },
                { text: "We have data but significant quality and accessibility problems", score: 2 },
                { text: "Our data is poor quality or largely inaccessible", score: 1 }
            ]
        },
        {
            id: 5,
            category: "Data",
            question: "How mature is your data management and governance?",
            options: [
                { text: "We have comprehensive data governance with clear ownership", score: 5 },
                { text: "We have data governance policies with some implementation", score: 4 },
                { text: "We have basic data management practices", score: 3 },
                { text: "We have informal data management with limited governance", score: 2 },
                { text: "We have minimal data management or governance", score: 1 }
            ]
        },
        {
            id: 6,
            category: "Technology",
            question: "What is your organization's current technology infrastructure readiness for AI?",
            options: [
                { text: "We have modern, scalable infrastructure optimized for AI workloads", score: 5 },
                { text: "We have good infrastructure that can support AI with minor upgrades", score: 4 },
                { text: "We have adequate infrastructure but need significant upgrades for AI", score: 3 },
                { text: "We have legacy infrastructure requiring major upgrades for AI", score: 2 },
                { text: "Our infrastructure is not suitable for AI applications", score: 1 }
            ]
        },
        {
            id: 7,
            category: "Technology",
            question: "What is your organization's cloud computing and AI platform strategy?",
            options: [
                { text: "We have comprehensive cloud strategy with AI-specific platforms", score: 5 },
                { text: "We use cloud services with some AI platform capabilities", score: 4 },
                { text: "We have basic cloud adoption but limited AI platforms", score: 3 },
                { text: "We are beginning cloud adoption with no AI platform strategy", score: 2 },
                { text: "We have minimal cloud adoption or AI platform considerations", score: 1 }
            ]
        },
        {
            id: 8,
            category: "Talent",
            question: "What is your organization's current AI talent and skills capacity?",
            options: [
                { text: "We have strong AI talent across multiple disciplines", score: 5 },
                { text: "We have some AI expertise but need additional talent", score: 4 },
                { text: "We have limited AI skills and significant talent gaps", score: 3 },
                { text: "We have minimal AI expertise and major skill shortages", score: 2 },
                { text: "We have no dedicated AI talent or expertise", score: 1 }
            ]
        },
        {
            id: 9,
            category: "Talent",
            question: "How does your organization approach AI training and skill development?",
            options: [
                { text: "We have comprehensive AI training programs for all relevant staff", score: 5 },
                { text: "We provide AI training for key personnel", score: 4 },
                { text: "We offer some AI training but limited scope", score: 3 },
                { text: "We are planning AI training programs", score: 2 },
                { text: "We have no AI training or skill development programs", score: 1 }
            ]
        },
        {
            id: 10,
            category: "Change Management",
            question: "How ready is your organization's culture for AI adoption?",
            options: [
                { text: "Our culture embraces innovation and technology adoption", score: 5 },
                { text: "Our culture is generally supportive of new technology", score: 4 },
                { text: "Our culture has mixed attitudes toward new technology", score: 3 },
                { text: "Our culture is resistant to technological change", score: 2 },
                { text: "Our culture strongly resists new technology adoption", score: 1 }
            ]
        }
    ]
};

// Category information and weights
const categories = {
    "Strategy": {
        name: "Strategy",
        description: "Strategic planning and alignment for AI initiatives",
        color: "#1e40af",
        weight: 1.0
    },
    "Governance & Ethics": {
        name: "Governance & Ethics",
        description: "AI governance framework and ethical considerations",
        color: "#7c3aed",
        weight: 1.0
    },
    "Data": {
        name: "Data",
        description: "Data quality, management, and accessibility",
        color: "#059669",
        weight: 1.0
    },
    "Technology": {
        name: "Technology",
        description: "Technology infrastructure and platform readiness",
        color: "#dc2626",
        weight: 1.0
    },
    "Talent": {
        name: "Talent",
        description: "AI skills, training, and human resources",
        color: "#ea580c",
        weight: 1.0
    },
    "Change Management": {
        name: "Change Management",
        description: "Organizational change and cultural readiness",
        color: "#0891b2",
        weight: 1.0
    }
};

// Scoring interpretation
const scoreInterpretation = {
    "90-100": {
        level: "AI Leader",
        description: "Your organization demonstrates exceptional AI readiness with comprehensive strategies, robust governance, and strong execution capabilities.",
        recommendations: [
            "Continue to refine and optimize your AI initiatives",
            "Share best practices within your industry",
            "Explore advanced AI applications and emerging technologies",
            "Mentor other organizations in AI adoption"
        ]
    },
    "75-89": {
        level: "AI Ready",
        description: "Your organization is well-prepared for AI adoption with solid foundations and clear strategic direction.",
        recommendations: [
            "Address remaining gaps in your AI readiness",
            "Accelerate implementation of planned AI initiatives",
            "Strengthen areas with lower scores",
            "Develop center of excellence for AI"
        ]
    },
    "60-74": {
        level: "AI Developing",
        description: "Your organization has made good progress toward AI readiness but needs focused improvement in key areas.",
        recommendations: [
            "Develop comprehensive AI strategy and governance",
            "Invest in data quality and infrastructure improvements",
            "Expand AI talent and training programs",
            "Create pilot projects to build experience"
        ]
    },
    "45-59": {
        level: "AI Beginning",
        description: "Your organization is in the early stages of AI readiness with significant opportunities for improvement.",
        recommendations: [
            "Establish AI strategy and leadership",
            "Assess and improve data management capabilities",
            "Invest in foundational technology infrastructure",
            "Build AI awareness and basic skills"
        ]
    },
    "0-44": {
        level: "AI Unready",
        description: "Your organization needs substantial preparation before implementing AI initiatives successfully.",
        recommendations: [
            "Begin with AI education and awareness programs",
            "Establish data governance and quality initiatives",
            "Assess current technology infrastructure needs",
            "Develop change management and cultural readiness"
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { assessmentQuestions, categories, scoreInterpretation };
} else {
    window.assessmentData = { assessmentQuestions, categories, scoreInterpretation };
}