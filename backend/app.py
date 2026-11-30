import os
import math

from flask import Flask, jsonify, request
from supabase import create_client
from flask_cors import CORS
from datetime import datetime, timezone
from sklearn.linear_model import LinearRegression


app = Flask(__name__)
CORS(app, origins=[
    "http://localhost:5173", "http://127.0.0.1:5173",
])

db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

#defining this helper up here cause its rlly hard to read otherwise
def suggest_next(total_weight, last_reps, last_weight):
    #if we dont have enough data for the regression model to do its thing, js save old set
    if len(total_weight) < 20 or last_weight <= 0:
        return last_reps, last_weight

    inputs = []

    #creates my inputs in the format scikit wants, which is an array of arrays
    for set_total_weight in total_weight[:-1]:
        inputs.append([set_total_weight])

    targets = total_weight[1:]

    #the actual prediction my model does
    model = LinearRegression()
    model.fit(inputs, targets)
    predicted_total_weight = model.predict([[total_weight[-1]]])[0]

    #moves any rep amounts outside the range inside of it
    weight = last_weight
    if predicted_total_weight / weight > 15:
        weight += 5

    #adjusts reps down proportionally
    reps = max(1, math.floor(predicted_total_weight / weight))
    return reps, weight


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

@app.patch("/api/set-suggestions")
def set_suggestions():
    body = request.get_json()

    username = body["username"]
    name = body["name"]

    templates = (
        db.table("templates").select("exercises")
        .eq("account", username).eq("name", name).execute().data
    )
    if not templates:
        return jsonify(error="Template not found."), 404

    exercises = templates[0]["exercises"]

    #walking through my exercises
    for exercise in exercises:
        suggestions = []

        #walking through the sets
        for set_number in range(1, int(exercise["sets"]) + 1):
            #fetch up to the 100 newest sets for the set number
            history = (
                db.table("sets").select("reps, weight")
                .eq("user", username)
                .eq("exercise", exercise["exercise"])
                .eq("set", set_number)
                .order("completion", desc=True)
                .limit(100).execute().data
            )
            if not history:
                continue

            # The query gives us the newest rows first, so we flip.
            history.reverse()

            #turn this into total weight for my regression model
            total_weight = []
            for row in history:
                total_weight.append(row["reps"] * row["weight"])

            #get the last set reps and weight for some data stuff
            last_set = history[-1]
            reps, weight = suggest_next(
                total_weight, last_set["reps"], last_set["weight"]
            )
            #add the models suggestions to my predictions
            suggestions.append({"set": set_number, "reps": reps, "weight": weight})

        #set the excercise suggestions
        exercise["suggestions"] = suggestions

    #wrapped in parens so i can split it cause it nasty otherwise
    (
        #add the suggestion for next time
        db.table("templates").update({"exercises": exercises})
        .eq("account", username).eq("name", name).execute()
    )
    return "", 204


    
    