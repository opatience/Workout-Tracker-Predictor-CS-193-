# Workout Predictor and Planner

## The Problem
It is very easy to under or overlift at the gym, both of which have significant impact. By training this regression model, i hope to provide a reliable way to determine my sets
and weights going forward.

## How it works
Most of the project is just a frontend + db writes, where i store important info like users, sets, and templates, and then return it to the frontend when queried. But aside from being a functional workout tracker, it also predicts your future sets using a regression model from scikit-learn, which i train on past sets when there are more than 20 available.
Attatched below is the diagram of the main feature
<img width="578" height="562" alt="System_Diagram drawio (1)" src="https://github.com/user-attachments/assets/7a881b57-eab6-4adf-9125-7f3e78709bb5" />

## Tech Stack
- Languages:
  1. JavaScript(React)
  2. Python(Flask)
  3. SQL(PostgreSQL)
- Libraries/tools:
  1. React
  2. Flask
  3. Pandas
  4. Scikit-learn
  5. Matplotlib
  6. PostgreSQL
  7. Git/ Github
  8. Vercel
  9. Supabase
- Storage - Supabase DB storing exercises with dates, sets, weights, and reps.
- Data Source - My local Strong (workout planner I currently use) history, manually exported as a CSV and read with Pandas

## Easiest way to view the project
There is a fully functional demo live at https://workout-predictor.vercel.app/, and i have a demo account hooked up with mock data for easy inspection

## How to Clone Locally
NOTE: Setup here is very annoying since this project is configured with supabase, i can give you my secret_key and url for easy configuration if that is easier, but cant really commit either of those to a public repo
Prerequisites: Git, Node.js 24 with npm, Python 3.12 or newer, and a Supabase project.

1. Clone the repo and install the dependencies.
    git clone https://github.com/opatience/Workout-Tracker-Predictor-CS-193-.git
    cd Workout-Tracker-Predictor-CS-193-
    npm --prefix frontend ci
    python3 -m venv backend/.venv
    source backend/.venv/bin/activate
    python -m pip install -r backend/requirements.txt
2. In your Supabase project, create the `users`, `templates`, and `sets` tables in the `public` schema using table-schema.md.
3. Add these 2 lines to your backend/.env, replacing the placeholders with your real supabase creds
    SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
    SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
4. Run this script from the repo root
     set -a
    source backend/.env
    set +a
    npx vercel@latest dev --local --listen 3107
5. Make an account and template and then start a workout
EXAMPLE OF PROJECT RUNNING
1. Create an account named demo
2. Make a template called demo-curls, with 1 set of curls
3. Start workout with demo curls
4. Log sets and reps for demo curls
5. Repeat the same template to see the new prediction, and keep going to see how the suggestions evolve (note, the model will not make predictions until it has 20 datapoints)

## Roadmap

- [x] Scope the project and create the original system diagram and Eisenhower matrix.
- [x] Build the first non-interactive landing page.
- [x] Set up Flask, backend dependencies, and Docker, then build out the React interface.
- [x] Define the Supabase tables for users, templates, and completed sets.
- [x] Set up Vercel early so I could test the app while finishing the database writes.
- [x] Finish the workout page and connect account creation, templates, and completed sets to Supabase.
- [x] Parse my Strong CSV export and backfill my workout history in Supabase.
- [x] Fit a linear regression model on set history and save suggestions after each workout so the next workout can prefill reps and weight.
- [x] Add a HEVY CSV import script that writes completed sets to Supabase. Merge the feature branch into `main`.

## Demo
https://www.youtube.com/watch?v=SobPgmGGnSI

## Old Parts of Readme

### Goal
Build a regression model that can moderately accurately suggest future workout reps/weight based on predictive analysis.

### Scope
Make a functional regression model to perform predictions, as well as a basic frontend that can send data to my SQL db

### Future Plans
* Find a large dataset for workouts
* Train a neural network to predict future progress
* Add the ability to import data from other workout sites

### Milestone List
1. Make a non-interactive frontend
2. Establish SQL schema, and tables
3. Establish frontend writes to the tables, as well as input validation
4. Export and Parse Strong CSV data
5. Add Strong CSV data to the SQL table, backfilling progress
6. Prepare data for modeling and make the prediction input/output
7. Train a regression model and evaluate it's predictions against my daily workouts
8. Connect the model to flask and display suggested weight/reps on the frontend
9. Deploy to Vercel
10. Finish documentation and create demo
