import { useState, useEffect } from "react";
import Workout from "./Workout.jsx";

export default function Templates() {
  const [exercises, setExercises] = useState([
    { exercise: "", sets: 1 },
  ]);

  function addExercise() {
    setExercises([...exercises, { exercise: "", sets: 1 }]);
  }

  function changeRow(i, changes) {
    const newExcercises = [...exercises];
    newExcercises[i] = { ...exercises[i], ...changes };
    setExercises(newExcercises);
  }

  //rebuilds my row display when i change stuff
  const rows = [];
  for (let i = 0; i < exercises.length; i++) {
    rows.push(<div className="exercise-row" key={i}>
      <label>
        Exercise
        <select
          required
          value={exercises[i].exercise}
          onChange={event => changeRow(i, { exercise: event.target.value })}
        >
          <option value="" >Select exercise</option>
          <option>Bench Press (Dumbbell)</option>
          <option>Bicep Curl (Dumbbell)</option>
          <option>Cable Tricep Crosses</option>
          <option>Incline Chest Press (Machine)</option>
          <option>Incline Curl (Dumbbell)</option>
          <option>Lat Pulldown (Cable)</option>
          <option>Lateral Raise (Cable)</option>
          <option>Leg Extension (Machine)</option>
          <option>Lying Leg Curl (Machine)</option>
          <option>Pec Fly</option>
          <option>Preacher Curl (Machine)</option>
          <option>Rear Deltoids</option>
          <option>Seated Leg Press (Machine)</option>
          <option>Seated Row (Machine)</option>
          <option>Shoulder Press (Machine)</option>
          <option>Standing Calf Raise (Machine)</option>
          <option>Triceps Extension (Machine)</option>
          <option>Triceps Pushdown (Cable)</option>
        </select>
      </label>
      <label>
        Sets
        <input
          type="number"
          min="1"
          required
          value={exercises[i].sets}
          onChange={event => {
            const input = event.currentTarget;
            changeRow(i, { sets: input.value === "" ? "" : input.valueAsNumber } )}  //looked up how to do this never had to store as number before, ternary operator there for blank input handling
          }
        />
      </label>
    </div>
    );
  }
  async function handleSubmit(event) {
    event.preventDefault();
    const formWrapper = event.currentTarget.closest("details");

    const form = new FormData(event.currentTarget);
    const name = form.get("name").trim();

    const template = {
      username: sessionStorage.getItem('username'),
      name,
      exercises
    }
    const response = await fetch("/api/create-template", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(template),
    });


    if (response.ok) {
      formWrapper.open = false;
      await loadTemplates();
      alert("Template Saved");

    } else {
      alert("A Template with this name already exists");
    }
    //this will either save or yell at you depending on response type
  }

  //func for loading templates so its reusable
  async function loadTemplates() {
      const username = sessionStorage.getItem("username");
      if (!username) return;

      const query = new URLSearchParams({ username });  //cleans up my username to be used in the flask route
      try {
        const response = await fetch(`/api/templates?${query}`);
        if (!response.ok) {
          throw new Error(`Couldn't load templates (${response.status})`);
        }
        const savedTemplates = await response.json();
        setTemplates(savedTemplates);

      } catch (error) {
        console.error(error)
      }
    }

  //loads templates on page load
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [workoutMessage, setWorkoutMessage] = useState("");

  useEffect(() => {
    loadTemplates();
  }, []);

  
  function startWorkout() {
    for (const template of templates) {
      if (template.name !== selectedTemplate) continue;

      if (!Array.isArray(template.exercises) || template.exercises.length === 0) {
        setWorkoutMessage("Could not load exercises for this template.");
        return;
      }

      for (const exercise of template.exercises) {
        const sets = Number(exercise.sets);
        if (!Number.isSafeInteger(sets) || sets < 1) {
          setWorkoutMessage("This template has an invalid set count.");
          return;
        }
      }

      setWorkoutMessage("");
      setActiveWorkout(template);
      return;
    }

    setWorkoutMessage("Select a template to start.");
  }

  if (activeWorkout) {
    return (
      <Workout
        template={activeWorkout}
        onBack={() => setActiveWorkout(null)}
        onSaved={async () => {
          await loadTemplates();
          setActiveWorkout(null);
        }}
      />
    );
  }

  //updates my template options w a list, react rerenders this on page load so it stays updated
  const templateOptions = [];

  for (const template of templates) {
    templateOptions.push(
      <option key={template.name} value={template.name}>
        {template.name}
      </option>
    );
  }

  return (
    <main className="templates">
      <h1>Your templates</h1>
      <details className="template-builder">
        <summary className="button">Create template</summary>
        <form onSubmit={handleSubmit}>
          <label>Template name<input type="text" name="name" required/></label>
          <div className="exercise-panel">
            {rows}
          </div>
          <div className="actions">
            <button className="secondary" type="button" onClick={addExercise}>Add exercise</button>
            <button className="button" type="submit">Save template</button>
          </div>
        </form>
      </details>
      <section className="template-picker">
        <label>Template
          <select
            value={selectedTemplate}
            onChange={event => setSelectedTemplate(event.target.value)}
            disabled={templates.length === 0}
          >
            <option value="" disabled>Select template</option>
            {templateOptions}
          </select>
        </label>
        <button
          className="button"
          type="button"
          onClick={startWorkout}
          disabled={!selectedTemplate}
        >
          Start workout
        </button>
        {workoutMessage && <p role="status">{workoutMessage}</p>}
      </section>
    </main>
  );
}
