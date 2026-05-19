from fastapi import FastAPI

app = FastAPI(title="AsianSklad API", version="1.0.0")

@app.get("/")
def root():
    return {"message": "AsianSklad API is running"}