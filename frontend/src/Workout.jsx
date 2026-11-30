import { useState } from "react";

export default function Workout({ template, onBack, onSaved }) {
  const [saving, setSaving] = useState(false);
  const sections = [];
  const plannedSets = [];

  for (let i = 0; i < template.exercises.length; i++) {
    const exercise = template.exercises[i];
    const suggestions = exercise.suggestions || [];
    const rows = [];
    const setCount = Number(exercise.sets);

    for (let set = 1; set <= setCount; set++) {
        const index = plannedSets.length;
        const label = `${exercise.exercise}, set ${set}`;
        plannedSets.push({ exercise: exercise.exercise, set });

        let suggestedReps = "";
        let suggestedWeight = "";

        for (const suggestion of suggestions) {
            if (suggestion.set === set) {
                suggestedReps = suggestion.reps;
                suggestedWeight = suggestion.weight;
                break;
            }
        }
        rows.push(
            <tr key={set}>
            <th scope="row">{set}</th>
            <td>
                <input
                aria-label={`Reps for ${label}`}
                name={`reps-${index}`}
                type="number"
                min="1"
                step="1"
                required
                disabled={saving}
                defaultValue={suggestedReps}
                />
            </td>
            <td>
                <input
                aria-label={`Weight for ${label}`}
                name={`weight-${index}`}
                type="number"
                min="0"
                step="any"
                required
                disabled={saving}
                defaultValue={suggestedWeight}
                />
            </td>
            <td>
                <input
                aria-label={`Mark ${label} done`}
                name="done"
                value={index}
                type="checkbox"
                disabled={saving}
                />
            </td>
            </tr>
        );
        }

        sections.push(
        <section key={i}>
            <h2>{exercise.exercise}</h2>
            <table aria-label={exercise.exercise}>
            <thead>
                <tr>
                <th scope="col">Set</th>
                <th scope="col">Reps</th>
                <th scope="col">Weight</th>
                <th scope="col">Done</th>
                </tr>
            </thead>
            <tbody>{rows}</tbody>
            </table>
        </section>
        );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    // Only checked boxes are included in FormData.
    const checkedSets = form.getAll("done");

    if (checkedSets.length === 0) {
      console.error("Workout validation error");
      alert("Mark at least one set done.");
      return;
    }

    const completedSets = [];
    for (const index of checkedSets) {
      const plannedSet = plannedSets[index];
      const repsInput = formElement.elements.namedItem(`reps-${index}`);
      const weightInput = formElement.elements.namedItem(`weight-${index}`);
      if (!repsInput.reportValidity() || !weightInput.reportValidity()) {
        console.error("Workout validation error");
        return;
      }

      completedSets.push({
        exercise: plannedSet.exercise,
        set: plannedSet.set,
        reps: repsInput.valueAsNumber,
        weight: weightInput.valueAsNumber,
      });
    }

    const username = sessionStorage.getItem("username");

    // Keep the save button disabled until the templates reload.
    setSaving(true);

    try {
      const response = await fetch("/api/save-workout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, sets: completedSets }),
      });

      if (response.status !== 201) {
        throw new Error(`Could not save workout (${response.status})`);
      }
    } catch (error) {
      console.error("Workout save error", error);
      alert("Could not save the workout. Try again.");
      setSaving(false);
      return;
    }

    let message = "Workout saved.";

    try {
      const response = await fetch("/api/set-suggestions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, name: template.name }),
      });

      if (!response.ok) {
        throw new Error(`Could not update suggestions (${response.status})`);
      }
    } catch (error) {
      console.error("Suggestion update error", error);
      message = "Workout saved, but suggestions could not be updated.";
    }

    await onSaved();
    alert(message);
  }

  return (
    <main className="workout">
      <h1>{template.name}</h1>
      <form onSubmit={handleSubmit} noValidate>
        {sections}
        <div className="actions">
          <button className="button" type="submit" disabled={saving}>
            Finish workout
          </button>
          <button className="button secondary" type="button" onClick={onBack} disabled={saving}>
            Back to templates
          </button>
        </div>
      </form>
    </main>
  );
}
