export default function Home() {
  return (
    <main className="main-container">
      <div className="hero">
        <h1>Welcome to Smoke</h1>
        <p>A Vercel-deployable website</p>
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="cta-button">
          Powered by Vercel
        </a>
      </div>

      <section className="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>Built with Next.js for optimal performance</p>
          </div>
          <div className="feature-card">
            <h3>🚀 Easy Deploy</h3>
            <p>One-click deployment with Vercel</p>
          </div>
          <div className="feature-card">
            <h3>🔒 Secure</h3>
            <p>HTTPS and security headers by default</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2024 Smoke Vercel Website</p>
      </footer>
    </main>
  )
}
