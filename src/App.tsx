import './index.css'

function App() {
  return (
    <div className="app-root">
      {/* Top Bar */}
      <header className="kn-topbar">
        <div className="kn-topbar-left">KodNest Premium Build System</div>
        <div className="kn-topbar-center">Step 1 / 4</div>
        <div className="kn-topbar-right">
          <span className="kn-muted">Status</span>
          <span className="kn-status-badge">Not Started</span>
        </div>
      </header>

      {/* Context Header */}
      <section className="kn-context-header">
        <h1 className="kn-context-title">Define the build context for this workspace</h1>
        <p className="kn-context-subtitle">
          Capture what you are trying to ship, how it should behave, and what “done” looks like.
          This stays calm, structured, and repeatable for every build.
        </p>
      </section>

      {/* Primary Workspace + Secondary Panel */}
      <main className="kn-main">
        {/* Primary Workspace (70%) */}
        <section className="kn-primary">
          <div className="kn-card">
            <div className="kn-card-header">
              <div>
                <div className="kn-card-title">Primary workspace</div>
                <div className="kn-card-subtitle">
                  This is where the main interaction for this step will live.
                </div>
              </div>
            </div>
            <div className="kn-stack">
              <div>
                <label className="kn-field-label" htmlFor="build-goal">
                  Build goal
                </label>
                <textarea
                  id="build-goal"
                  className="kn-textarea"
                  placeholder="Describe the product outcome you are working toward in one clear paragraph."
                />
                <div className="kn-field-caption">
                  Keep this concise and outcome-focused. Avoid implementation details here.
                </div>
              </div>

              <div>
                <label className="kn-field-label" htmlFor="constraints">
                  Constraints and non-negotiables
                </label>
                <textarea
                  id="constraints"
                  className="kn-textarea"
                  placeholder="List technical, product, or delivery constraints that must be respected."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Panel (30%) */}
        <aside className="kn-secondary">
          <div className="kn-card">
            <div className="kn-card-header">
              <div>
                <div className="kn-card-title">Step guidance</div>
                <div className="kn-card-subtitle">
                  Brief, practical context for this step.
                </div>
              </div>
            </div>
            <div className="kn-stack">
              <p className="kn-muted">
                Stay specific and concrete. The goal is to make it obvious what you are building and
                how you will know it is complete.
              </p>
              <div>
                <label className="kn-field-label" htmlFor="prompt">
                  Copyable prompt
                </label>
                <textarea
                  id="prompt"
                  className="kn-textarea"
                  placeholder="Capture the exact instructions you want to reuse in Lovable or other build tools."
                />
              </div>
              <div className="kn-button-row">
                <button className="kn-button kn-button-primary">Copy</button>
                <button className="kn-button kn-button-secondary">Build in Lovable</button>
                <button className="kn-button kn-button-secondary">It Worked</button>
                <button className="kn-button kn-button-secondary">Error</button>
                <button className="kn-button kn-button-ghost">Add Screenshot</button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Proof Footer */}
      <footer className="kn-footer">
        <div className="kn-footer-checklist">
          <div className="kn-footer-item">
            <span className="kn-checkbox" aria-hidden="true">
              □
            </span>
            <span>UI Built</span>
          </div>
          <div className="kn-footer-item">
            <span className="kn-checkbox" aria-hidden="true">
              □
            </span>
            <span>Logic Working</span>
          </div>
          <div className="kn-footer-item">
            <span className="kn-checkbox" aria-hidden="true">
              □
            </span>
            <span>Test Passed</span>
          </div>
          <div className="kn-footer-item">
            <span className="kn-checkbox" aria-hidden="true">
              □
            </span>
            <span>Deployed</span>
          </div>
        </div>
        <div className="kn-footer-proof-input">
          <label className="kn-field-label" htmlFor="proof-notes">
            Proof notes
          </label>
          <input
            id="proof-notes"
            className="kn-input"
            placeholder="Link to screenshots, URLs, or a short description of proof for this step."
          />
        </div>
      </footer>
    </div>
  )
}

export default App
