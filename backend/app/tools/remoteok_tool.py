import requests
import uuid
from app.utils.deduplicator import normalize_job


def fetch_remoteok_jobs(query: str, max_results: int = 8) -> list:
    try:
        headers = {"User-Agent": "jobhunt-ai/1.0"}

        response = requests.get(
            "https://remoteok.com/api",
            headers=headers,
            timeout=10
        )
        response.raise_for_status()
        data = response.json()

        # first item is a notice, skip it
        if isinstance(data[0], dict) and "legal" in data[0]:
            data = data[1:]

        query_words = query.lower().split()
        jobs = []

        for item in data:
            title = item.get("position", "").lower()
            tags  = " ".join(item.get("tags", [])).lower()

            if not any(w in title or w in tags for w in query_words):
                continue

            job = normalize_job({
                "id":           str(item.get("id", uuid.uuid4())),
                "title":        item.get("position", ""),
                "company":      item.get("company", ""),
                "company_logo": item.get("logo", ""),
                "location":     "Remote",
                "salary":       _format_salary(item),
                "type":         "Full Time",
                "description":  item.get("description", "")[:500],
                "skills":       item.get("tags", []),
                "apply_url":    item.get("url", ""),
                "posted_date":  item.get("date", ""),
            }, source="RemoteOK")

            jobs.append(job)
            if len(jobs) >= max_results:
                break

        return jobs

    except Exception as e:
        print(f"RemoteOK error: {e}")
        return []


def _format_salary(item):
    min_sal = item.get("salary_min")
    max_sal = item.get("salary_max")
    if not min_sal and not max_sal:
        return ""
    if min_sal and max_sal:
        return f"${int(min_sal):,} - ${int(max_sal):,}"
    return ""