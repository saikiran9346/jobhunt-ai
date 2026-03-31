import requests
import uuid
from app.utils.deduplicator import normalize_job
from app.config import config


def fetch_muse_jobs(query: str, max_results: int = 8) -> list:
    try:
        params = {
            "page":     1,
            "descending": "true",
        }

        response = requests.get(
            config.MUSE_BASE_URL,
            params=params,
            timeout=20
        )
        response.raise_for_status()
        data = response.json()

        jobs = []
        results = data.get("results", [])

        # filter by query keyword
        query_words = query.lower().split()
        for item in results:
            name = item.get("name", "").lower()
            if not any(w in name for w in query_words):
                continue

            locations = item.get("locations", [])
            location  = locations[0].get("name", "") if locations else ""

            levels    = item.get("levels", [])
            level     = levels[0].get("name", "") if levels else ""

            job = normalize_job({
                "id":          str(item.get("id", uuid.uuid4())),
                "title":       item.get("name", ""),
                "company":     item.get("company", {}).get("name", ""),
                "company_logo":item.get("company", {}).get("logo", ""),
                "location":    location,
                "type":        level,
                "description": item.get("contents", "")[:500],
                "apply_url":   item.get("refs", {}).get("landing_page", ""),
                "posted_date": item.get("publication_date", ""),
            }, source="TheMuse")

            jobs.append(job)
            if len(jobs) >= max_results:
                break

        return jobs

    except Exception as e:
        print(f"Muse error: {e}")
        return []