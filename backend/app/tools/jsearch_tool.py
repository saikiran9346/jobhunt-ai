import requests
import uuid
from app.config import config
from app.utils.deduplicator import normalize_job


def fetch_jsearch_jobs(query: str, location: str = "india", max_results: int = 20, job_type: str = "any", company: str = None) -> list:
    try:
        headers = {
            "X-RapidAPI-Key":  config.JSEARCH_API_KEY,
            "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
        }

        # build smart search query
        search_query = query
        if job_type == "internship":
            search_query = f"{query} internship"
        if company:
            search_query = f"{company} {search_query}"

        params = {
            "query":       f"{search_query} in {location}",
            "page":        "1",
            "num_pages":   "2",
            "date_posted": "all",
        }

        response = requests.get(
            config.JSEARCH_BASE_URL,
            headers=headers,
            params=params,
            timeout=20
        )
        response.raise_for_status()

        try:
            data = response.json()
        except:
            print("JSearch: Failed to parse JSON")
            return []

        if not data or not isinstance(data, dict):
            print("JSearch: Invalid response format")
            return []

        data_list = data.get("data") or []

        if not data_list:
            print(f"JSearch: No data returned")
            return []

        jobs = []
        for item in data_list[:max_results]:
            if not item or not isinstance(item, dict):
                continue

            if company:
                employer = (item.get("employer_name") or "").lower()
                if company.lower() not in employer:
                    continue

            job = normalize_job({
                "id":           str(item.get("job_id") or uuid.uuid4()),
                "title":        item.get("job_title") or "",
                "company":      item.get("employer_name") or "",
                "company_logo": item.get("employer_logo") or "",
                "location":     _format_location(item),
                "salary":       _format_salary(item),
                "type":         _get_job_type(item, job_type),
                "description":  (item.get("job_description") or "")[:500],
                "apply_url":    item.get("job_apply_link") or "",
                "posted_date":  item.get("job_posted_at_datetime_utc") or "",
            }, source="JSearch")
            jobs.append(job)

        return jobs

    except Exception as e:
        print(f"JSearch error: {e}")
        return []


def _get_job_type(item, requested_type):
    title       = (item.get("job_title") or "").lower()
    actual_type = (item.get("job_employment_type") or "").lower()

    if "intern" in title:
        return "Internship"
    if "trainee" in title:
        return "Internship"
    if "apprentice" in title:
        return "Internship"
    if "intern" in actual_type:
        return "Internship"
    return item.get("job_employment_type") or "Full Time"


def _format_location(item):
    city      = item.get("job_city") or ""
    country   = item.get("job_country") or ""
    is_remote = item.get("job_is_remote", False)
    if is_remote:
        return "Remote"
    parts = [p for p in [city, country] if p]
    return ", ".join(parts)


def _format_salary(item):
    min_sal = item.get("job_min_salary")
    max_sal = item.get("job_max_salary")
    period  = item.get("job_salary_period") or ""
    if not min_sal and not max_sal:
        return ""
    if min_sal and max_sal:
        return f"${int(min_sal):,} - ${int(max_sal):,} {period}"
    return ""