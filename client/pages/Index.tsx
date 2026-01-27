export default function Index() {
  return (
    <div style={{ 
      padding: '2rem', 
      backgroundColor: '#f5f5f5', 
      color: '#000',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Hello World</h1>
      <p>Test page - if you see this, the app is rendering!</p>
      <button onClick={() => alert('Button works!')}>Test Button</button>
    </div>
  );
}
