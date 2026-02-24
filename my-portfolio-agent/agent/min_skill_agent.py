import json
import logging
import os
from typing import Any, Optional
from datetime import datetime
from dotenv import load_dotenv

from google import genai
from google.genai import types


load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
MY_PROFILE = {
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

MY_SKILLS = {
    "technical": [
        {"name": "Python", "level": "Expert", "years": 5},
        {"name": "JavaScript", "level": "Intermediate", "years": 3},
        {"name": "AWS", "level": "Intermediate", "years": 3},
        {"name": "Machine Learning", "level": "Expert", "years": 5},
        {"name": "Data Engineering", "level": "Expert", "years": 5},
        {"name": "TensorFlow", "level": "Advanced", "years": 3},
        {"name": "Keras", "level": "Advanced", "years": 3},
        {"name": "PySpark", "level": "Advanced", "years": 3},
        {"name": "SQL", "level": "Expert", "years": 6},
        {"name": "Airflow", "level": "Advanced", "years": 2},
    ],
    "soft": [
        {"name": "Communication", "level": "Expert"},
        {"name": "Leadership", "level": "Expert"},
        {"name": "Problem Solving", "level": "Expert"},
        {"name": "Team Collaboration", "level": "Expert"},
        {"name": "Mentoring", "level": "Expert"},
        {"name": "Adaptability", "level": "Expert"},
        {"name": "Continuous Learning", "level": "Expert"},
        {"name": "Time Management", "level": "Expert"},
        {"name": "Decision Making", "level": "Expert"},
    ]
}

MY_EXPERIENCE = [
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

# Agent Class

class SkillAnalyzerAgent:
    """
    A minimal agent that analyzes professional fit.

    Key Learning Points:
    - Lazy client initialization
    - Context aggregation
    - Template-based prompting
    - JSON parsing
    - Error handling
    """

    SUPPORTED_OPERATIONS = [
        "analyze_fit",      # Compare skills to job description
        "skill_summary",    # Generate skill overview
        "experience_match", # Match experience to requirements
        "achievement_list"  # List achievements in specific area
    ]

    def __init__(self, model_id: str = "gemini-1.5-flash"):
        """Initialize agent with lazy client loading."""
        self.model_id = model_id
        self.client = None
        logger.info(f"Agent initialized with model: {model_id}")

    def _get_client(self):
        """Lazy initialize Gemini client."""
        if self.client is None:
            logger.info("Initializing Gemini client...")
            self.client = genai.Client()
        return self.client

    def _get_context(self) -> str:
        """
        LEARNING POINT: Context Aggregation

        Combine all portfolio data into a single context string.
        This is similar to _get_combined_context() in agent.py
        """
        context = f"""
PROFILE:
  Name: {MY_PROFILE['name']}
  Title: {MY_PROFILE['title']}
  Location: {MY_PROFILE['location']}
  Summary: {MY_PROFILE['summary']}

TECHNICAL SKILLS:
{json.dumps(MY_SKILLS['technical'], indent=2)}

SOFT SKILLS:
{json.dumps(MY_SKILLS['soft'], indent=2)}

EXPERIENCE:
{json.dumps(MY_EXPERIENCE, indent=2)}


CURRENT_TIMESTAMP: {datetime.now().isoformat()}
"""
        return context

    def analyze_fit(self, job_description: str, job_title: str = "Unknown Role") -> dict:
        """
        LEARNING POINT: API Call & JSON Parsing

        Analyze how well your skills match a job description.
        Returns structured JSON with fit analysis.
        """
        logger.info(f"Analyzing fit for: {job_title}")

        context = self._get_context()

        prompt = f"""
You are a professional career analyst. Analyze how well this person's skills match this job.

JOB TITLE: {job_title}
JOB DESCRIPTION:
{job_description}

CANDIDATE PROFILE:
{context}

Provide a detailed analysis in JSON format with these fields:
- fit_score (0-100): Overall match percentage
- matched_skills (list): Skills from candidate that match job requirements
- missing_skills (list): Important job skills candidate doesn't have
- experience_match (0-100): How relevant is their experience
- growth_potential (text): How quickly could they learn missing skills
- recommendation (string): Hire / Consider / Need Training / Not a fit
- strengths (list): Top 3 strengths for this role
- development_areas (list): Top 3 areas to develop

Return ONLY valid JSON, no markdown or extra text.
"""

        client = self._get_client()

        try:
            response = client.models.generate_content(
                model=self.model_id,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )

            # Parse JSON response
            result = json.loads(response.text)
            result["job_title"] = job_title
            result["timestamp"] = datetime.now().isoformat()

            logger.info(f"Analysis complete. Fit score: {result.get('fit_score', 'N/A')}")
            return result

        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse response as JSON: {e}")
            return {
                "error": "Failed to parse response",
                "raw_response": response.text if response else "No response"
            }
        except Exception as e:
            logger.error(f"API call failed: {e}")
            return {"error": str(e)}

    def skill_summary(self) -> dict:
        """
        LEARNING POINT: Simple Data Aggregation

        Generate a summary of all skills with categorization.
        """
        logger.info("Generating skill summary")

        context = self._get_context()

        prompt = f"""
        Summarize the candidate's skills in a professional way.

{context}

Return JSON with:
- summary (string): 1-2 sentence overview
- skill_count (int): Total number of skills
- strongest_area (string): Best skill area
- skill_categories (dict): Skills grouped by category
- years_of_experience (int): Total years in tech

Return ONLY valid JSON.
"""

        client = self._get_client()

        try:
            response = client.models.generate_content(
                model=self.model_id,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )

            return json.loads(response.text)

        except Exception as e:
            logger.error(f"Skill summary failed: {e}")
            return {"error": str(e)}

    def experience_match(self, role_requirements: str) -> dict:
        """
        LEARNING POINT: Custom Data Retrieval

        Match experience to specific role requirements.
        """
        logger.info("Matching experience to requirements")

        context = self._get_context()

        prompt = f"""Match the candidate's experience to these role requirements:

        ROLE REQUIREMENTS: {role_requirements}

CANDIDATE PROFILE: {context}

Return JSON with:
- total_matching_years (int): Years of relevant experience
- matching_roles (list): Previous roles that are relevant
- gaps (list): Experience gaps
- recommendation (string): Ready / Need more experience / Perfect fit
- most_relevant_role (dict): The most relevant previous role

Return ONLY valid JSON.
"""

        client = self._get_client()

        try:
            response = client.models.generate_content(
                model=self.model_id,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )

            return json.loads(response.text)

        except Exception as e:
            logger.error(f"Experience match failed: {e}")
            return {"error": str(e)}


# ============================================================================
# STEP 3: Test Your Agent (Main Script)
# ============================================================================

def main():
    """Test the agent with sample data."""

    # Initialize agent
    agent = SkillAnalyzerAgent()

    # Test 1: Analyze fit for a job
    print("\n" + "="*60)
    print("TEST 1: JOB FIT ANALYSIS")
    print("="*60)

    job_desc = """
    We're looking for a Senior Full-Stack Engineer to join our team.

    Requirements:
    - 5+ years of software engineering experience
    - Expert level Python and JavaScript
    - Experience with AWS or GCP
    - Strong system design skills
    - Experience leading technical teams

    Nice to have:
    - Open source contributions
    - Published technical writing
    - Speaking experience
    """

    result = agent.analyze_fit(job_desc, "Senior Full-Stack Engineer at TechCorp")
    print(json.dumps(result, indent=2))

    # Test 2: Get skill summary
    print("\n" + "="*60)
    print("TEST 2: SKILL SUMMARY")
    print("="*60)

    summary = agent.skill_summary()
    print(json.dumps(summary, indent=2))

    # Test 3: Experience matching
    print("\n" + "="*60)
    print("TEST 3: EXPERIENCE MATCHING")
    print("="*60)

    requirements = """
    - 3+ years building microservices
    - Experience with containerization (Docker/Kubernetes)
    - Database optimization experience
    - API design experience
    """

    match = agent.experience_match(requirements)
    print(json.dumps(match, indent=2))


if __name__ == "__main__":
    main()