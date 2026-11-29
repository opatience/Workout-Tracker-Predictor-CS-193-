import os

from flask import Flask, jsonify, request
from supabase import create_client
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=[
    "http://localhost:5173", "http://127.0.0.1:5173",
])

db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

@app.post("/api/create-account")
def create_account():
    body = request.get_json()
    username = body.get("username")
    try:
        db.table("users").insert({"user": username}).execute()
        return "", 201
    except:
        return "", 409
