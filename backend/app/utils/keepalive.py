import httpx
import asyncio

async def keep_alive(url: str):
    while True:
        try:
            async with httpx.AsyncClient() as client:
                await client.get(f"{url}/health")
        except:
            pass
        await asyncio.sleep(840) 