import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    GROQ_API_KEY      = os.getenv("GROQ_API_KEY")
    GROQ_MODEL        = "llama-3.3-70b-versatile"
    ADZUNA_APP_ID     = os.getenv("ADZUNA_APP_ID")
    ADZUNA_APP_KEY    = os.getenv("ADZUNA_APP_KEY")
    ADZUNA_BASE_URL   = "https://api.adzuna.com/v1/api/jobs"
    JSEARCH_API_KEY   = os.getenv("JSEARCH_API_KEY")
    JSEARCH_BASE_URL  = "https://jsearch.p.rapidapi.com/search"
    MUSE_BASE_URL     = "https://www.themuse.com/api/public/jobs"
    REMOTEOK_BASE_URL = "https://remoteok.com/api"
    MAX_RESULTS       = 60

config = Config()