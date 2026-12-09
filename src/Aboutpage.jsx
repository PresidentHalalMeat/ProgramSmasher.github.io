export default function Aboutpage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'darkblue',
        padding: '24px'
      }}
    >
      <h1 style={{fontFamily: 'Arial, sans-serif', fontWeight: 'bold', color: '#ffffff', marginBottom: '40px' }}>
        <div>
          <button onClick={() => {
            window.history.pushState({}, '', '/');
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}>
            Go to Homepage
          </button>
        </div>
        About Me
      </h1>
      <p style={{ fontSize: '18px', color: '#ffffff' }}>
        I am a passionate developer with experience in building web applications.
      </p>
    </main>
  );
}
