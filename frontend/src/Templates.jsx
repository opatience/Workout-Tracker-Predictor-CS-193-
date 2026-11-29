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
                  <option>Dumbell Bench Press</option>
                  <option>Leg Press</option>
                  <option>Tricep Pulldown</option>
                  <option>Lat pulldown</option>
                  <option>Seated row</option>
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
