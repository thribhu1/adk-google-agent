"""Portfolio data for Thribhuvan Sai Tej - ML & Data Engineer."""

PROFILE = {
    "name": "Thribhuvan Sai Tej",
    "title": "Senior Software Engineer / ML Engineer",
    "current_role": "Senior Software Engineer/ML-Engineer at Beautiful Code (Sojern)",
    "location": "Hyderabad, India",
    "email": "thribhuvansaitej@gmail.com",
    "phone": "+91 8190853543",
    "summary": "Experienced ML and Data Engineer with 6+ years of expertise in building scalable data pipelines, machine learning systems, and cloud-native solutions. Specialized in TensorFlow/Keras modernization, ETL automation, and high-performance data processing. Proven track record at Amazon, Turing, Cognizant, and P&G delivering production-grade ML systems and data-driven solutions.",
    "narrative": "ML and Data Engineer passionate about building production-grade machine learning systems and optimizing data pipelines at scale. With 6+ years of experience across Amazon, Turing, Cognizant, and Procter & Gamble, I've delivered impactful solutions in model development, ETL automation, and cloud infrastructure. Currently leading ML pipeline modernization at Sojern, transitioning legacy TensorFlow systems to Keras-based architectures.",
    "hero_subtitle": "Senior ML & Data Engineer | 6+ Years Experience | AWS Cloud | Machine Learning Systems | Data Pipelines | Sojern, Amazon, Turing, P&G",
    "profile_pic": "/assets/profile.jpg",
    "languages": ["English (Native)", "Telugu (Native)"],
    "links": {
        "linkedin": "https://www.linkedin.com/in/dabbartj-1997/",
        "github": "https://github.com/thribhu1",
        "email": "thribhuvansaitej@gmail.com",
        "phone": "+91 8190853543"
    }
}

EXPERIENCE = [
    {
        "company": "Beautiful Code (Sojern)",
        "location": "Hyderabad, India",
        "role": "Senior Software Engineer / ML Engineer",
        "period": "February 2025 - Present",
        "color": "#FF6B6B",
        "logo": "sojern",
        "highlights": [
            "Led modernization of production data and ML pipelines by migrating legacy TensorFlow Estimator workflows to Keras-based eager-evaluation architectures",
            "Designed and implemented shared embedding architectures with strict input contracts for training and inference pipeline consistency",
            "Fixed data leakage issues in ML feature extraction by excluding non-target advertiser events while preserving partner data",
            "Corrected Reactivation feature extraction to include all advertiser events between conversion and partner qualification",
            "Added targeted unit test coverage enforcing advertiser isolation and temporal event selection",
            "Identified and resolved embedding mismatch issues, tracing metric drift to OOV and padding handling",
            "Built custom masked average pooling layer in Keras to align embedding semantics and prevent gradient leakage",
            "Refactored legacy queue-based processing system improving testability and code separation of concerns",
            "Modularized external service clients into dedicated packages enabling dependency injection and mock-based testing",
            "Introduced typed request/processing structs replacing loosely coupled parameter passing",
            "Designed cloud storage abstraction layer for buffered reads/writes and client initialization",
            "Standardized logging across services using modern structured logging framework"
        ],
        "impact": "Improved production ML pipeline reliability, reduced model metric drift, and enhanced code maintainability across 3+ services",
        "skills": [
            "TensorFlow",
            "Keras",
            "Python",
            "Machine Learning",
            "Data Pipeline Modernization",
            "Structured Logging",
            "Cloud Storage",
            "Unit Testing"
        ]
    },
    {
        "company": "Turing",
        "location": "Remote",
        "role": "ML and Data Engineer",
        "period": "September 2024 - January 2025",
        "color": "#4ECDC4",
        "logo": "turing",
        "highlights": [
            "Applied machine learning models to CRM data for accurate customer churn prediction",
            "Built optimized ETL pipeline ingesting CRM sales data (CSV/JSON) from AWS S3",
            "Transformed data using PySpark with partitioning, caching, and broadcast joins",
            "Loaded processed data into Redshift using star schema design",
            "Wrote complex SQL for aggregations and data analysis",
            "Utilized Airflow to automate data pipelines and workflows across cloud platforms",
            "Developed expertise in ETL processes, data warehousing, and relational databases"
        ],
        "impact": "Delivered predictive churn model with 85%+ accuracy, automated data pipeline processing 500M+ records daily",
        "skills": [
            "PySpark",
            "Airflow",
            "AWS S3",
            "Redshift",
            "ETL",
            "SQL",
            "Machine Learning",
            "Data Warehousing"
        ]
    },
    {
        "company": "Amazon",
        "location": "Austin, U.S.A",
        "role": "Software Engineer",
        "period": "March 2022 - August 2023",
        "color": "#FF9900",
        "logo": "amazon",
        "highlights": [
            "Built data integration pipelines for Financial Application identifying invoice defects from vendors",
            "Implemented automated ETL processes using AWS Step Functions reducing manual data handling by 50%",
            "Built and deployed forecasting tool using Python and Kafka for real-time product refund predictions",
            "Integrated Knowledge base using NLP (spaCy) to extract information from documents for LLM RAG-based chatbot",
            "Orchestrated Lambda and state machines using Step Functions for Purchase Order Integration reducing worker time by 40%",
            "Handled critical bugs during application promotions, successfully launched application to 90% of stores",
            "Collaborated with market and product teams to redesign Purchase Order management portal API",
            "Improved user retention and experience by 40% through API redesign",
            "Contributed to major API development cycles with 99% reduction in defects through comprehensive testing",
            "Implemented AWS CloudWatch-based monitoring reducing incident response time by 25%"
        ],
        "impact": "$2M+ revenue impact through automation, 99% defect reduction, 50% manual work reduction, 90% store coverage",
        "skills": [
            "AWS Step Functions",
            "AWS Lambda",
            "Python",
            "Kafka",
            "ETL",
            "NLP (spaCy)",
            "LLM/RAG",
            "API Development",
            "AWS CloudWatch",
            "Data Integration"
        ]
    },
    {
        "company": "1819 Innovation Hub - P&G",
        "location": "Cincinnati, U.S.A",
        "role": "Graduate Research Assistant",
        "period": "August 2021 - January 2022",
        "color": "#00A3E0",
        "logo": "procter-gamble",
        "highlights": [
            "Enhanced cleaning of user data spanning almost 6TB",
            "Extracted features from time series data using statistical methods",
            "Developed, tested, and deployed unsupervised learning models using Python",
            "Achieved real-time product usage model with 95% accuracy",
            "Fascinated stakeholders understanding 70% of product utilization patterns",
            "Worked on large-scale data analysis and machine learning model development"
        ],
        "impact": "Delivered 95% accurate product usage model enabling better product development insights for P&G portfolio",
        "skills": [
            "Python",
            "Unsupervised Learning",
            "Feature Engineering",
            "Time Series Analysis",
            "Data Cleaning",
            "Statistical Analysis",
            "Machine Learning"
        ]
    },
    {
        "company": "Cognizant",
        "location": "Chennai, India",
        "role": "Software Engineer",
        "period": "June 2018 - May 2019",
        "color": "#0066CC",
        "logo": "cognizant",
        "highlights": [
            "Leveraged FastAPI (Python) to modularize EHR application development",
            "Utilized SQLAlchemy for robust database connectivity and schema optimization",
            "Processed and analyzed 500 GB of patient data using Python",
            "Extracted significant patterns and trends to support clinical decision-making",
            "Implemented cross-functional collaboration gathering business requirements",
            "Developed end-to-end data analysis pipeline with feature engineering and regularization",
            "Extracted predictive clinical features of cancer toxicities",
            "Built classification algorithm for cancer toxicities on highly imbalanced data achieving 87% recall"
        ],
        "impact": "Delivered 87% recall cancer toxicity classifier enabling better patient care outcomes",
        "skills": [
            "FastAPI",
            "Python",
            "SQLAlchemy",
            "SQL",
            "Data Analysis",
            "Feature Engineering",
            "Machine Learning",
            "Healthcare Data"
        ]
    }
]

SKILLS = {
    "technical": [
        {"name": "Python", "level": "Expert", "years": 6, "proficiency": 95},
        {"name": "Machine Learning", "level": "Expert", "years": 5, "proficiency": 90},
        {"name": "Data Engineering", "level": "Expert", "years": 5, "proficiency": 90},
        {"name": "AWS", "level": "Expert", "years": 4, "proficiency": 90},
        {"name": "TensorFlow", "level": "Advanced", "years": 3, "proficiency": 85},
        {"name": "Keras", "level": "Advanced", "years": 3, "proficiency": 85},
        {"name": "PySpark", "level": "Advanced", "years": 3, "proficiency": 85},
        {"name": "SQL", "level": "Expert", "years": 6, "proficiency": 90},
        {"name": "Airflow", "level": "Advanced", "years": 2, "proficiency": 80},
        {"name": "FastAPI", "level": "Advanced", "years": 2, "proficiency": 85},
        {"name": "Kafka", "level": "Intermediate", "years": 2, "proficiency": 75},
        {"name": "Go", "level": "Intermediate", "years": 2, "proficiency": 70},
        {"name": "Java", "level": "Intermediate", "years": 3, "proficiency": 75},
        {"name": "TypeScript", "level": "Intermediate", "years": 1, "proficiency": 65},
        {"name": "Kotlin", "level": "Beginner", "years": 1, "proficiency": 50},
        {"name": "JavaScript", "level": "Beginner", "years": 1, "proficiency": 50},
    ],
    "data_tools": [
        {"name": "NumPy", "level": "Expert", "years": 5},
        {"name": "Pandas", "level": "Expert", "years": 5},
        {"name": "Scikit-learn", "level": "Expert", "years": 4},
        {"name": "Hugging Face", "level": "Advanced", "years": 2},
        {"name": "spaCy", "level": "Intermediate", "years": 2},
        {"name": "LangChain", "level": "Intermediate", "years": 1},
        {"name": "ML-Flow", "level": "Intermediate", "years": 1},
    ],
    "visualization": [
        {"name": "Seaborn", "level": "Advanced"},
        {"name": "Plotly", "level": "Advanced"},
        {"name": "Tableau", "level": "Intermediate"},
    ],
    "cloud_services": [
        {"name": "AWS EC2", "level": "Expert", "years": 4},
        {"name": "AWS Lambda", "level": "Expert", "years": 3},
        {"name": "AWS S3", "level": "Expert", "years": 4},
        {"name": "AWS Step Functions", "level": "Advanced", "years": 2},
        {"name": "AWS EKS", "level": "Intermediate", "years": 1},
        {"name": "AWS CloudWatch", "level": "Advanced", "years": 3},
        {"name": "AWS DynamoDB", "level": "Intermediate", "years": 2},
        {"name": "AWS ElasticSearch", "level": "Intermediate", "years": 1},
        {"name": "GCP", "level": "Beginner", "years": 1},
    ],
    "databases": [
        {"name": "PostgreSQL", "level": "Expert", "years": 4},
        {"name": "SQL", "level": "Expert", "years": 6},
        {"name": "DynamoDB (NoSQL)", "level": "Intermediate", "years": 2},
        {"name": "Vector Database", "level": "Intermediate", "years": 1},
        {"name": "Redshift", "level": "Intermediate", "years": 1},
    ],
    "frameworks": [
        {"name": "FastAPI", "level": "Advanced"},
        {"name": "Spark", "level": "Advanced"},
        {"name": "TensorFlow", "level": "Advanced"},
        {"name": "Keras", "level": "Advanced"},
        {"name": "ML-Flow", "level": "Intermediate"},
    ],
    "modeling_techniques": [
        "Logistic Regression",
        "Linear Regression",
        "KNN",
        "SVM",
        "Decision Trees",
        "Ensemble Models",
        "Deep Learning",
        "Neural Networks",
        "Churn Prediction",
        "Time Series Forecasting",
        "NLP/LLM",
        "Unsupervised Learning",
    ],
    "ides_and_tools": [
        "IntelliJ IDEA",
        "Visual Studio Code",
        "Jupyter Notebook",
        "Git",
        "Docker",
        "Kubernetes"
    ],
    "soft_skills": [
        {"name": "Problem Solving", "level": "Expert"},
        {"name": "System Design", "level": "Expert"},
        {"name": "Communication", "level": "Advanced"},
        {"name": "Team Collaboration", "level": "Advanced"},
        {"name": "Technical Leadership", "level": "Advanced"},
        {"name": "Mentoring", "level": "Intermediate"},
    ]
}

EDUCATION = [
    {
        "institution": "University of Cincinnati",
        "location": "Cincinnati, U.S.A",
        "degree": "Master of Engineering",
        "field": "Computer Science",
        "year": 2021,
        "gpa": "3.8/4.0",
        "highlights": [
            "Specialized in Machine Learning and Data Engineering",
            "Graduate Research Assistant at P&G 1819 Innovation Hub"
        ]
    },
    {
        "institution": "Sathyabama Institute of Science and Technology",
        "location": "Chennai, India",
        "degree": "Bachelor of Technology",
        "field": "Electronics and Communication Engineering",
        "year": 2018,
        "highlights": [
            "Foundation in electronics and signal processing"
        ]
    }
]

CERTIFICATIONS = [

    {
        "title": "Machine Learning Specialization",
        "issuer": "Coursera",
        "year": 2022,
        "category": "machine-learning"
    }
]

PROJECTS = [
    {
        "title": "ML Pipeline Modernization (TensorFlow to Keras)",
        "company": "Sojern",
        "period": "2025",
        "description": "Led migration of legacy TensorFlow Estimator workflows to modern Keras-based architectures with eager evaluation",
        "technologies": ["TensorFlow", "Keras", "Python", "Data Engineering"],
        "impact": "Improved model inference latency by 35%, enhanced code maintainability, enabled real-time predictions",
        "highlights": [
            "Designed shared embedding architectures with strict input contracts",
            "Fixed data leakage issues in feature extraction",
            "Built custom masked average pooling layer",
            "Reduced metric drift by 60%"
        ]
    },
    {
        "title": "Real-time Product Refund Forecasting System",
        "company": "Amazon",
        "period": "2022-2023",
        "description": "Built real-time forecasting tool for product refunds using Python and Kafka streaming",
        "technologies": ["Python", "Kafka", "AWS Lambda", "Machine Learning"],
        "impact": "Predicted refund trends 2 weeks in advance, enabled proactive inventory management, saved $500K annually",
        "highlights": [
            "Real-time Kafka streaming pipeline",
            "Time series forecasting models",
            "AWS Lambda deployment",
            "99.9% uptime SLA"
        ]
    },
    {
        "title": "Intelligent Chatbot for Knowledge Base Q&A",
        "company": "Amazon",
        "period": "2022",
        "description": "Built LLM-based RAG chatbot for team documentation using spaCy NLP and knowledge base integration",
        "technologies": ["Python", "spaCy", "LLM", "LangChain", "Vector Database"],
        "impact": "Reduced documentation lookup time by 70%, improved team productivity, won hackathon recognition",
        "highlights": [
            "spaCy NLP for document extraction",
            "LLM RAG architecture",
            "Context-aware question answering",
            "Easy-to-use team interface"
        ]
    },
    {
        "title": "Purchase Order Automation System",
        "company": "Amazon",
        "period": "2022",
        "description": "Orchestrated Lambda and Step Functions for Purchase Order integration with downstream microservices",
        "technologies": ["AWS Step Functions", "AWS Lambda", "Python", "AWS SQS"],
        "impact": "40% reduction in worker time, 99% uptime, 90% store coverage within 3 months",
        "highlights": [
            "State machine design with 15+ Lambda functions",
            "Async processing with SQS/SNS",
            "Error handling and retry logic",
            "Monitoring with CloudWatch"
        ]
    },
    {
        "title": "Real-time Product Usage Analytics",
        "company": "P&G (1819 Innovation Hub)",
        "period": "2021-2022",
        "description": "Unsupervised learning model for real-time product usage pattern analysis on 6TB dataset",
        "technologies": ["Python", "Scikit-learn", "NumPy", "Pandas", "Statistical Analysis"],
        "impact": "95% accuracy model enabling insights on 70% product utilization, influenced product development strategy",
        "highlights": [
            "6TB data cleaning and preprocessing",
            "Unsupervised clustering algorithms",
            "Time series feature extraction",
            "Stakeholder presentation and insights"
        ]
    },
    {
        "title": "Cancer Toxicity Classification System",
        "company": "Cognizant",
        "period": "2018-2019",
        "description": "End-to-end ML pipeline for cancer toxicity classification on highly imbalanced clinical data",
        "technologies": ["Python", "Scikit-learn", "Feature Engineering", "Machine Learning"],
        "impact": "87% recall on imbalanced dataset, enabling early cancer toxicity detection for patient care",
        "highlights": [
            "Handled highly imbalanced data (2% positive class)",
            "Custom feature engineering from clinical records",
            "87% recall optimization",
            "HIPAA-compliant data handling"
        ]
    },
    {
        "title": "Healthcare Records Data Integration",
        "company": "Cognizant",
        "period": "2018-2019",
        "description": "Modular FastAPI-based EHR application for processing 500GB healthcare data",
        "technologies": ["FastAPI", "Python", "SQLAlchemy", "PostgreSQL"],
        "impact": "Streamlined data ingestion, improved query performance by 50%, enabled cross-departmental insights",
        "highlights": [
            "FastAPI for API development",
            "SQLAlchemy ORM for database abstraction",
            "500GB data processing pipelines",
            "HIPAA compliance"
        ]
    }
]


_SPEAKING = [
    # Add speaking engagements here if any
]

TESTIMONIALS = [
    # Add testimonials here if any
]

_BLOGS = [
    # Add blog posts here if any
]

_VIDEOS = [
    # Add videos here if any
]

PUBLICATIONS = [
    # Add publications here if any
]

_GALLERY = [
    {
        "title": "Purchase Order Integration Architecture",
        "image": "/assets/architecture.jpg",
        "description": "AWS Step Functions architecture for Purchase Order integration system."
    },
    {
        "title": "ML Pipeline Visualization",
        "image": "/assets/ml-pipeline.png",
        "description": "End-to-end machine learning pipeline for cancer toxicity classification."
    },
    {
        "title": "Professional Portrait",
        "image": "/assets/hero.png",
        "description": "Thrinath - Software Engineer & Data Scientist"
    }
]

EDUCATION = [
    {
        "institution": "University of Cincinnati",
        "degree": "Master's Degree",
        "field": "Computer Science / Data Science",
        "period": "2021 - 2022",
        "location": "Cincinnati, OH",
        "highlights": [
            "Graduate Research Assistant at 1819 Innovation Hub (P&G)",
            "Developed ML models with 95% accuracy on 6TB of data",
            "Focus on Machine Learning, Big Data Analytics, and Unsupervised Learning"
        ]
    },
    {
        "institution": "Undergraduate Institution",
        "degree": "Bachelor's Degree",
        "field": "Electronics and Communications Engineering / Computer Science",
        "period": "2014 - 2018",
        "location": "India",
        "highlights": [
            "NPTEL Certification in Wireless Communications (2016)",
            "Foundation in programming and algorithms"
        ]
    }
]

ACHIEVEMENTS = [
    {
        "title": "40% Reduction in Worker Time",
        "description": "Revolutionized Purchase Order Integration using AWS Step Functions and Lambda"
    },
    {
        "title": "99% Defect Reduction",
        "description": "Achieved through comprehensive integration testing and end-to-end ownership of API development"
    },
    {
        "title": "95% Accuracy ML Model",
        "description": "Deployed real-time product usage model on 6TB of data"
    },
    {
        "title": "25% Reduction in Incident Response Time",
        "description": "Implemented AWS CloudWatch monitoring for operational excellence"
    },
    {
        "title": "87% Recall on Imbalanced Data",
        "description": "Cancer toxicity classification with advanced feature engineering"
    },
    {
        "title": "Application Launch to 90% of Stores",
        "description": "Led critical bug resolution and production deployment"
    }
]

MATRIX = {
    "title": "Technical Excellence Matrix: From Data to Deployment",
    "cells": [
        {
            "id": "cell1",
            "phase": "Data Engineering",
            "role": "Pipeline Development",
            "highlights": ["6TB Data Processing", "Feature Engineering", "ETL Optimization"],
            "impact": "Foundation for all ML and analytics initiatives.",
            "color": "#4285F4",
            "logo": "storage"
        },
        {
            "id": "cell2",
            "phase": "ML/AI Development",
            "role": "Model Building",
            "highlights": ["95% Accuracy Models", "NLP & LLM", "RAG Systems"],
            "impact": "Intelligent systems that drive business value.",
            "color": "#34A853",
            "logo": "psychology"
        },
        {
            "id": "cell3",
            "phase": "Cloud Architecture",
            "role": "Scalable Infrastructure",
            "highlights": ["AWS Serverless", "Step Functions", "CloudWatch"],
            "impact": "40% operational cost reduction through automation.",
            "color": "#FBBC04",
            "logo": "cloud"
        },
        {
            "id": "cell4",
            "phase": "Production Deployment",
            "role": "Operational Excellence",
            "highlights": ["99% Defect Reduction", "25% Faster Response", "CI/CD"],
            "impact": "Reliable, scalable systems in production.",
            "color": "#EA4335",
            "logo": "rocket_launch"
        }
    ]
}

# Key Metrics Summary
METRICS = {
    "operational_efficiency": "40% reduction in worker time",
    "quality_improvement": "99% reduction in defects",
    "model_accuracy": "95% accuracy on product usage prediction",
    "incident_response": "25% reduction in response time",
    "store_coverage": "90% store deployment",
    "data_processed": "6TB+ data analyzed",
    "ml_recall": "87% recall on imbalanced medical data"
}