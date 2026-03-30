import re

def strip_html(text: str) -> str:
    if not text:
        return ""
    clean = re.sub(r'<[^>]+>', '', text)
    clean = re.sub(r'\s+', ' ', clean).strip()
    return clean


def deduplicate_jobs(jobs: list) -> list:
    seen   = set()
    unique = []

    for job in jobs:
        key = f"{job.get('title', '').lower().strip()}_{job.get('company', '').lower().strip()}"
        if key not in seen:
            seen.add(key)
            unique.append(job)

    return unique


def normalize_job(job: dict, source: str) -> dict:
    return {
        "id":           job.get("id", ""),
        "title":        job.get("title", ""),
        "company":      job.get("company", ""),
        "company_logo": job.get("company_logo", ""),
        "location":     job.get("location", ""),
        "salary":       job.get("salary", ""),
        "type":         job.get("type", ""),
        "description":  strip_html(job.get("description", "")),
        "skills":       job.get("skills", []),
        "apply_url":    job.get("apply_url", ""),
        "posted_date":  job.get("posted_date", ""),
        "source":       source,
        "match_score":  None,
    }