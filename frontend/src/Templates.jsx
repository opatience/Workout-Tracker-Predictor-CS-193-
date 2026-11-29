export default function Templates() {
  return (
    <main className="templates">
      <h1>Your templates</h1>
      <details className="template-builder">
        <summary className="button">Create template</summary>
        <form>
          <label>Template name<input type="text" /></label>
          <div className="exercise-panel">
            <div className="exercise-row">
              <label>Exercise
                <select defaultValue="">
                  <option value="" disabled>Select exercise</option>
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
              <label>Sets<input type="number" min="1" defaultValue="1" /></label>
            </div>
          </div>
          <div className="actions">
            <button className="secondary" type="button" disabled>Add exercise</button>
            <button type="button" disabled>Save template</button>
          </div>
        </form>
      </details>
      <section className="template-picker">
        <label>Template
          <select disabled><option>Select template</option></select>
        </label>
        <button type="button" disabled>Start workout</button>
      </section>
    </main>
  );
}
