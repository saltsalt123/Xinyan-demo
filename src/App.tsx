function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>ByteDance Demo</h1>
      <h2>Xinyan Jiang</h2>

      <div style={{
        marginTop: '20px',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '12px'
      }}>
        <p>This is my first deployed demo project.</p>

        <button
          onClick={() => alert('Wassup ByteDance!')}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Click Me
        </button>
      </div>
    </div>
  )
}

export default App