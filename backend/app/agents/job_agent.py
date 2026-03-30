import asyncio
from datetime import datetime
from app.tools.adzuna_tool    import fetch_adzuna_jobs
from app.tools.jsearch_tool   import fetch_jsearch_jobs
from app.tools.muse_tool      import fetch_muse_jobs
from app.tools.remoteok_tool  import fetch_remoteok_jobs
from app.tools.arbeitnow_tool import fetch_arbeitnow_jobs
from app.utils.parser         import parse_query
from app.utils.deduplicator   import deduplicate_jobs
from app.chains.match_chain   import get_match_score
from app.config               import config


def parse_date(job):
    date_str = job.get("posted_date", "")
    if not date_str:
        return datetime.max
    try:
        for fmt in [
            "%Y-%m-%dT%H:%M:%S.%fZ",
            "%Y-%m-%dT%H:%M:%SZ",
            "%Y-%m-%dT%H:%M:%S",
            "%Y-%m-%d",
            "%d/%m/%Y",
        ]:
            try:
                return datetime.strptime(date_str[:19], fmt[:len(date_str[:19])])
            except:
                continue
        return datetime.max
    except:
        return datetime.max


async def run_job_agent(query: str, resume_text: str = None) -> list:
    # step 1 — parse user query with LLM
    parsed   = parse_query(query)
    role     = parsed["role"]
    location = parsed["location"]
    job_type = parsed["job_type"]
    company  = parsed["company"]

    print(f"Searching: role={role} | type={job_type} | location={location} | company={company}")

    # step 2 — fetch from all APIs concurrently
    loop = asyncio.get_event_loop()

    adzuna_jobs, jsearch_jobs, muse_jobs, remoteok_jobs, arbeitnow_jobs = await asyncio.gather(
        loop.run_in_executor(None, fetch_adzuna_jobs,    role, location, 25, job_type, company),
        loop.run_in_executor(None, fetch_jsearch_jobs,   role, location, 20, job_type, company),
        loop.run_in_executor(None, fetch_muse_jobs,      role, 10),
        loop.run_in_executor(None, fetch_remoteok_jobs,  role, 10),
        loop.run_in_executor(None, fetch_arbeitnow_jobs, role, 10),
    )

    # step 3 — combine all results
    all_jobs = adzuna_jobs + jsearch_jobs + muse_jobs + remoteok_jobs + arbeitnow_jobs
    print(f"Total jobs fetched: {len(all_jobs)}")

    # step 4 — deduplicate
    unique_jobs = deduplicate_jobs(all_jobs)
    print(f"After deduplication: {len(unique_jobs)}")

    # step 4.5 — sort by date newest first
    unique_jobs.sort(key=parse_date, reverse=True)
    print(f"Sorted by date — newest first")

    # step 5 — if company mentioned filter all results by company
    if company:
        company_filtered = [
            j for j in unique_jobs
            if company.lower() in j.get("company", "").lower()
        ]
        if len(company_filtered) >= 1:
            unique_jobs = company_filtered
            print(f"After company filter ({company}): {len(unique_jobs)}")

    # step 6 — filter by job type strictly
    if job_type == "internship":
        strict = [
            j for j in unique_jobs
            if "intern" in j.get("title", "").lower()
            or "intern" in j.get("type", "").lower()
        ]
        medium = [
            j for j in unique_jobs
            if "intern" in j.get("title", "").lower()
            or "intern" in j.get("type", "").lower()
            or "intern" in j.get("description", "").lower()[:100]
            or "trainee" in j.get("title", "").lower()
            or "apprentice" in j.get("title", "").lower()
        ]
        if len(strict) >= 5:
            unique_jobs = strict
        elif len(medium) >= 3:
            unique_jobs = medium

    elif job_type == "fulltime":
        unique_jobs = [
            j for j in unique_jobs
            if "intern" not in j.get("title", "").lower()
            and "intern" not in j.get("type", "").lower()
            and "trainee" not in j.get("title", "").lower()
        ]

    # step 7 — add match score if resume provided
    if resume_text:
        for job in unique_jobs:
            try:
                result = get_match_score(
                    job.get("description", ""),
                    resume_text
                )
                job["match_score"] = result.get("match_score", None)
            except:
                job["match_score"] = None

    # step 8 — sort by match score if available
    # only sort by match score if resume provided
    # otherwise keep date sort
    if resume_text:
        unique_jobs.sort(
            key=lambda x: x.get("match_score") or 0,
            reverse=True
        )

    # step 9 — return max results
    return unique_jobs[:config.MAX_RESULTS]