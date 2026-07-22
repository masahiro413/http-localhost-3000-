import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React site</p>
        <h1>Welcome to your new React app</h1>
        <p className="description">
          This repository now includes a minimal Vite-powered React site that is ready
          for local development and future customization.
        </p>
      </section>

      <section className="details" aria-label="Project details">
        <article className="detail-card">
          <h2>Fast setup</h2>
          <p>Start developing right away with the built-in Vite development server.</p>
        </article>
        <article className="detail-card">
          <h2>Simple structure</h2>
          <p>The app uses a small component tree so it is easy to extend.</p>
        </article>
        <article className="detail-card">
          <h2>Production ready</h2>
          <p>Use the included build script to generate an optimized site bundle.</p>
        </article>
      </section>
    </main>
  )
}

export default App
