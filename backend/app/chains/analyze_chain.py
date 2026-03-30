from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from app.config import config
import json

llm = ChatGroq(
    api_key=config.GROQ_API_KEY,
    model=config.GROQ_MODEL,
    temperature=0.3,
)

analyze_prompt = PromptTemplate(
    input_variables=["resume_text"],
    template="""
You are an expert resume reviewer. Analyze the following resume.
Return ONLY a valid JSON object with no extra text.

Resume:
{resume_text}

Return this exact JSON format:
{{
  "score": <number between 0 and 100>,
  "experience_level": "Fresher / Junior / Mid-level / Senior",
  "skills": ["skill1", "skill2", "skill3"],
  "missing_skills": ["skill1", "skill2"],
  "suggestions": [
    "suggestion 1",
    "suggestion 2",
    "suggestion 3"
  ]
}}
"""
)

def analyze_resume(resume_text: str) -> dict:
    try:
        chain    = analyze_prompt | llm
        response = chain.invoke({
            "resume_text": resume_text[:3000]
        })
        content  = response.content.strip()

        start = content.find('{')
        end   = content.rfind('}') + 1
        if start != -1 and end != 0:
            content = content[start:end]

        return json.loads(content)

    except Exception as e:
        print(f"Analyze error: {e}")
        return {
            "score":            50,
            "experience_level": "Unknown",
            "skills":           [],
            "missing_skills":   [],
            "suggestions":      ["Could not analyze resume. Please try again."],
        }