import os

import pandas as pd
from supabase import create_client

db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

def parse_strong_csv(path):
    #read in the dataframe
    myDF = pd.read_csv(path, dtype={"Set Order": "Int64", "Reps": "Int64"})

    #grab only the rows i care abt
    myDF = myDF[[
        "Date", "Workout Name", "Exercise Name",
        "Set Order", "Reps", "Weight",
    ]]

    #gets my date row into datetime
    myDF["Date"] = pd.to_datetime(myDF["Date"], format="%Y-%m-%d %H:%M:%S")
    return myDF

#keeping write off by default so i dont accidentally spam my db
def write_relevant_rows(db, myDF, username, write=False):
    #making a rows array for batch inserting incase smth breaks while parsing datetimes
    rows = []
    for _, row in myDF.iterrows():
        #cleans up my dates
        date = row["Date"].tz_localize("America/Indiana/Indianapolis")
        date = date.tz_convert("UTC")

        #essentially appending SQL rows
        rows.append({
            "user": username,
            "exercise": row["Exercise Name"],
            "completion": date.isoformat(),
            "set": int(row["Set Order"]),
            "reps": int(row["Reps"]),
            "weight": float(row["Weight"]),
        })

    #add all the rows
    if write:
        db.table("sets").insert(rows).execute()



#had to clean my data a bit cause ive plateauded rlly hard and it made for bad modeling
myDF = parse_strong_csv("data/strong_workouts.csv")
model_rows = myDF[myDF["Date"] < "2026-08-01"]
model_rows = model_rows[model_rows["Reps"] > 0]
model_rows = model_rows.sort_values(["Date", "Exercise Name", "Set Order"])

#set write=True if i want to do more writes
write_relevant_rows(db, model_rows, "osiris")