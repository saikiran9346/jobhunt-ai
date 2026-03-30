from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from app.config import config
import json

llm = ChatGroq(
    api_key=config.GROQ_API_KEY,
    model=config.GROQ_MODEL,
    temperature=0.1,
)

match_prompt = PromptTemplate(
    input_variables=["job_description", "resume_text"],
    template="""
You are an expert recruiter. Compare the resume with the job description.
Return ONLY a valid JSON object with no extra text.

Job Description:
{job_description}

Resume:
{resume_text}

Return this exact JSON format:
{{
  "match_score": <number between 0 and 100>,
  "matched_skills": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"],
  "recommendation": "short recommendation in one line"
}}
"""
)

def get_match_score(job_description: str, resume_text: str) -> dict:
    try:
        chain    = match_prompt | llm
        response = chain.invoke({
            "job_description": job_description[:1500],
            "resume_text":     resume_text[:1500],
        })
        content  = response.content.strip()

        start = content.find('{')
        end   = content.rfind('}') + 1
        if start != -1 and end != 0:
            content = content[start:end]

        return json.loads(content)

    except Exception as e:
        print(f"Match error: {e}")
        return {
            "match_score":     0,
            "matched_skills":  [],
            "missing_skills":  [],
            "recommendation":  "Could not analyze match",
        }