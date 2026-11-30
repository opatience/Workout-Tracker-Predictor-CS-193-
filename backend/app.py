import os

from flask import Flask, jsonify, request
from supabase import create_client
from flask_cors import CORS
from datetime import datetime, timezone


app = Flask(__name__)
CORS(app, origins=[
    "http://localhost:5173", "http://127.0.0.1:5173",
])

db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

#adds an account to the db
@app.post("/api/create-account")
def create_account():
    body = request.get_json()
    username = body.get("username")
    try:
        db.table("users").insert({"user": username}).execute()
        return "", 201
    except Exception as exc:
        return jsonify(error=str(exc)), 409

#checks if the submitted account is in the db
@app.post("/api/check-account")
def check_account():
    body = request.get_json()
    username = body.get("username")
    try:
        result = db.table("users").select("user").eq("user", username).execute()
        if not result.data: 
            return "",404
        return "", 200
    except Exception as exc:
        print(exc)
        return "",500

#adds a template to the sql db
@app.post("/api/create-template")
def create_template():
    body = request.get_json();

    username = body.get("username");
    name = body.get("name");
    exercises = body.get("exercises");

    try:
        db.table("templates").insert({
            "account": username,
            "name":name,
            "exercises":exercises
        }).execute()
        return "", 201
    except:
        return "", 409

#fetches all templates, filtering if there arent any
@app.get("/api/templates")
def get_templates():
    acc = request.args.get("username")
    try:
        result = db.table("templates").select("name", "exercises").eq("account", acc).execute()
        return jsonify(result.data)
    except:
        return "", 500

@app.post("/api/save-workout")
def save_workout():
    completed_at = datetime.now(timezone.utc).isoformat()
    body = request.get_json()

    user = body['username']
    sets = body['sets']

    #walks through the reported saved sets, and writes them to the db
    try:
        for set in sets:
            db.table("sets").insert({
                "user": user,
                "completion": completed_at,
                "exercise": set['exercise'],
                "set": set["set"],
                "reps": set["reps"],
                "weight": set["weight"]
            }).execute()
        return "", 201
    except:
        return "", 500


    
    