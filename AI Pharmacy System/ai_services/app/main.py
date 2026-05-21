from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.databases import Base, engine, seed_database
from app.routers import medicines, orders, customers
from app.agents.orchestrator import run_agent
from app.models import ChatMessage
import uvicorn
from dotenv import load_dotenv

load_dotenv()

Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(title="Pharmacy AI Agent - FastAPI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(medicines.router)
app.include_router(orders.router)
app.include_router(customers.router)

@app.post("/chat")
async def chat(msg: ChatMessage):
    response = await run_agent(msg.message, msg.customer_name)
    return {"response": response}

@app.get("/health")
def health():
    return {"status": "ok", "service": "FastAPI"}

'''if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)'''