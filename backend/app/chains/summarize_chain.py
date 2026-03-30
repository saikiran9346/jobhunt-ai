from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from app.config import config
import json

llm = ChatGroq(
    api_key=config.GROQ_API_KEY,
    model=config.GROQ_MODEL,
    temperature=0.3,
)

summarize_prompt = PromptTemplate(
    input_variables=["job_description"],
    template="""
You are a helpful job assistant. Summarize the following job description.
Return ONLY a valid JSON object with no extra text.

Job Description:
{job_description}

Return this exact JSON format:
{{
  "role_summary": "one line summary of the role",
  "skills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
  "experience": "experience level required",
  "salary": "salary or perks if mentioned, else null",
  "red_flags": "any red flags or null"
}}
"""
)

def summarize_job(job_description: str) -> dict:
    try:
        if not job_description or len(job_description.strip()) < 20:
            return _default_summary()

        chain    = summarize_prompt | llm
        response = chain.invoke({"job_description": job_description[:2000]})
        content  = response.content.strip()

        # extract JSON from response
        start = content.find('{')
        end   = content.rfind('}') + 1
        if start != -1 and end != 0:
            content = content[start:end]

        return json.loads(content)

    except Exception as e:
        print(f"Summarize error: {e}")
        return _default_summary()


def _default_summary():
    return {
        "role_summary": "Could not generate summary",
        "skills":       [],
        "experience":   "Not specified",
        "salary":       None,
        "red_flags":    None,
    }