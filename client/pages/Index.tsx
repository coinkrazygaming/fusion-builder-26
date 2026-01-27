export default function Index() {
  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: '#f5f5f5',
      color: '#333'
    }}>
      <nav style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid #ddd',
        background: '#fff'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>Fusion</h1>
          <a href="/builder" style={{ padding: '0.5rem 1rem', background: '#7c3aed', color: '#fff', borderRadius: '0.375rem', textDecoration: 'none' }}>
            Get Started
          </a>
        </div>
      </nav>
      
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '1280px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
          Build Web Apps in Minutes
        </h2>
        <p style={{ fontSize: '1.125rem', color: '#666', marginBottom: '2rem', maxWidth: '48rem', margin: '0 auto 2rem' }}>
          Describe what you want. Fusion generates a complete, production-ready app with frontend, backend, database, and deployment.
        </p>
        <a href="/builder" style={{ display: 'inline-block', padding: '0.75rem 1.5rem', background: '#7c3aed', color: '#fff', borderRadius: '0.375rem', textDecoration: 'none', fontSize: '1rem', fontWeight: '500' }}>
          Start Building
        </a>
      </main>
    </div>
  );
}
