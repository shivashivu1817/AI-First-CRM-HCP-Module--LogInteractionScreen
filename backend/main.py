from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Interaction(BaseModel):
    doctor: str
    notes: str

@app.get("/")
def home():
    return {"message": "Backend Running"}

@app.post("/log-interaction")
def log_interaction(data: Interaction):
    print(data)
    return {"status": "success", "data": data}