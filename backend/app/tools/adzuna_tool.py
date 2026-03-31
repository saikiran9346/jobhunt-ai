import requests
import uuid
from app.config import config
from app.utils.deduplicator import normalize_job


def fetch_adzuna_jobs(query: str, location: str = "india", max_results: int = 25, job_type: str = "any", company: str = None) -> list:
    try:
        country = "in"
        if any(w in location.lower() for w in ["usa", "us", "america"]):
            country = "us"
        elif any(w in location.lower() for w in ["uk", "london"]):
            country = "gb"

        url = f"{config.ADZUNA_BASE_URL}/{country}/search/1"

        # build search query
        search_query = query
        if job_type == "internship":
            search_query = f"{query} internship"
        if company:
            search_query = f"{company} {search_query}"

        params = {
            "app_id":           config.ADZUNA_APP_ID,
            "app_key":          config.ADZUNA_APP_KEY,
            "results_per_page": max_results,
            "what":             search_query,
            "where":            location if location != "india" else "",
            "content-type":     "application/json",
        }

        response = requests.get(url, params=params, timeout=20)
        response.raise_for_status()
        data = response.json()

        jobs = []
        for item in data.get("results", []):

            # if company specified — filter strictly
            if company:
                item_company = item.get("company", {}).get("display_name", "").lower()
                if company.lower() not in item_company:
                    continue

            job = normalize_job({
                "id":          str(item.get("id", uuid.uuid4())),
                "title":       item.get("title", ""),
                "company":     item.get("company", {}).get("display_name", ""),
                "location":    item.get("location", {}).get("display_name", ""),
                "salary":      _format_salary(
                                 item.get("salary_min"),
                                 item.get("salary_max")
                               ),
                "type":        _get_job_type(
                                 item.get("title", ""),
                                 item.get("contract_time", ""),
                                 job_type
                               ),
                "description": item.get("description", ""),
                "apply_url":   item.get("redirect_url", ""),
                "posted_date": item.get("created", ""),
            }, source="Adzuna")
            jobs.append(job)

        return jobs

    except Exception as e:
        print(f"Adzuna error: {e}")
        return []


def _get_job_type(title, contract_time, requested_type):
    title_lower    = title.lower()
    contract_lower = contract_time.lower()

    if "intern" in title_lower:
        return "Internship"
    if "trainee" in title_lower:
        return "Internship"
    if "apprentice" in title_lower:
        return "Internship"
    if "intern" in contract_lower:
        return "Internship"
    return contract_time if contract_time else "Full Time"


def _format_salary(min_sal, max_sal):
    if not min_sal and not max_sal:
        return ""
    if min_sal and max_sal:
        return f"₹{int(min_sal):,} - ₹{int(max_sal):,}"
    if min_sal:
        return f"₹{int(min_sal):,}+"
    return ""