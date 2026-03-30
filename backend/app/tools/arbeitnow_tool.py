import requests
import uuid
from app.utils.deduplicator import normalize_job

def fetch_arbeitnow_jobs(query: str, max_results: int = 10) -> list:
    try:
        response = requests.get(
            "https://www.arbeitnow.com/api/job-board-api",
            timeout=10
        )
        response.raise_for_status()
        data = response.json()

        query_words = query.lower().split()
        jobs = []

        for item in data.get("data", []):
            title = item.get("title", "").lower()
            tags  = " ".join(item.get("tags", [])).lower()

            if not any(w in title or w in tags for w in query_words):
                continue

            job = normalize_job({
                "id":          str(item.get("slug", uuid.uuid4())),
                "title":       item.get("title", ""),
                "company":     item.get("company_name", ""),
                "location":    item.get("location", ""),
                "type":        "Remote" if item.get("remote") else "Full Time",
                "description": item.get("description", "")[:500],
                "skills":      item.get("tags", []),
                "apply_url":   item.get("url", ""),
                "posted_date": item.get("created_at", ""),
            }, source="Arbeitnow")

            jobs.append(job)
            if len(jobs) >= max_results:
                break

        return jobs

    except Exception as e:
        print(f"Arbeitnow error: {e}")
        return []