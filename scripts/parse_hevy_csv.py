import os

import pandas as pd
from supabase import create_client

db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

def parse_hevy_csv(path):
    myDF = pd.read_csv(path, dtype={"set_index": "Int64", "reps": "Int64"})
    myDF = myDF[[
        "start_time", "title", "exercise_title",
        "set_index", "reps", "weight_lbs",
    ]]
    myDF["start_time"] = pd.to_datetime(
        myDF["start_time"], format="%d %b %Y, %H:%M"
    )
    myDF["set_index"] += 1
    return myDF


#copying this code for the hevy parsing
def write_relevant_rows(db, myDF, username, write=False):
    #making a rows array for batch inserting incase smth breaks while parsing datetimes
    rows = []
    complete_rows = myDF.dropna(subset=["reps", "weight_lbs"])
    for _, row in complete_rows.iterrows():
        #cleans up my dates
        date = row["start_time"].tz_localize("America/Indiana/Indianapolis")
        date = date.tz_convert("UTC")

        #essentially appending SQL rows
        rows.append({
            "user": username,
            "exercise": row["exercise_title"],
            "completion": date.isoformat(),
            "set": int(row["set_index"]),
            "reps": int(row["reps"]),
            "weight": float(row["weight_lbs"]),
        })

    #add all the rows
    if write and rows:
        db.table("sets").insert(rows).execute()


myDF = parse_hevy_csv("data/hevy_workouts.csv")

write_relevant_rows(db, myDF, "demo", write=True)
