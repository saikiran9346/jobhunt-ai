import re
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from app.config import config
import json

llm = ChatGroq(
    api_key=config.GROQ_API_KEY,
    model=config.GROQ_MODEL,
    temperature=0,
)

extract_prompt = PromptTemplate(
    input_variables=["query"],
    template="""
Extract information from this job search query.
Return ONLY a valid JSON object, no extra text.

Query: {query}

Return this exact format:
{{
  "role": "job role only, no company or location",
  "company": "company name if mentioned, else null",
  "location": "location if mentioned, else india",
  "job_type": "internship or fulltime or parttime or contract",
  "work_mode": "remote or hybrid or onsite or any",
  "experience": "fresher or junior or senior or any"
}}

Examples:
Query: "Google Python internship remote"
{{"role": "Python", "company": "Google", "location": "india", "job_type": "internship", "work_mode": "remote", "experience": "any"}}

Query: "React developer job Bangalore fresher"
{{"role": "React developer", "company": null, "location": "Bangalore", "job_type": "fulltime", "work_mode": "any", "experience": "fresher"}}

Query: "Microsoft data science internship"
{{"role": "data science", "company": "Microsoft", "location": "india", "job_type": "internship", "work_mode": "any", "experience": "any"}}
"""
)


def parse_query(query: str) -> dict:
    try:
        chain    = extract_prompt | llm
        response = chain.invoke({"query": query})
        content  = response.content.strip()

        start = content.find('{')
        end   = content.rfind('}') + 1
        if start != -1 and end != 0:
            content = content[start:end]

        parsed = json.loads(content)

        return {
            "original_query": query,
            "role":           parsed.get("role") or query,
            "company":        parsed.get("company"),
            "location":       parsed.get("location") or "india",
            "job_type":       parsed.get("job_type") or "fulltime",
            "work_mode":      parsed.get("work_mode") or "any",
            "experience":     parsed.get("experience") or "any",
        }

    except Exception as e:
        print(f"Parser error: {e}")
        return _fallback_parse(query)


def _fallback_parse(query: str) -> dict:
    query_lower = query.lower()

    job_type = "fulltime"
    if any(w in query_lower for w in ["intern", "internship", "trainee"]):
        job_type = "internship"
    elif any(w in query_lower for w in ["part time", "part-time"]):
        job_type = "parttime"
    elif any(w in query_lower for w in ["contract", "freelance"]):
        job_type = "contract"

    work_mode = "any"
    if any(w in query_lower for w in ["remote", "work from home", "wfh"]):
        work_mode = "remote"
    elif "hybrid" in query_lower:
        work_mode = "hybrid"

    experience = "any"
    if any(w in query_lower for w in ["fresher", "no experience", "entry level", "0 year"]):
        experience = "fresher"

    location = "india"
    locations = [
        "bangalore", "mumbai", "delhi", "hyderabad", "chennai",
        "pune", "kolkata", "remote", "usa", "uk", "london",
        "new york", "san francisco", "europe"
    ]
    for loc in locations:
        if loc in query_lower:
            location = loc
            break

    return {
        "original_query": query,
        "role":           query,
        "company":        None,
        "location":       location,
        "job_type":       job_type,
        "work_mode":      work_mode,
        "experience":     experience,
    }