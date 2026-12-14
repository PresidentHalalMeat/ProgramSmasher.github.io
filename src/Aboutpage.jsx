import { navigateTo } from './navigation.js';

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
          <button onClick={() => navigateTo('/')}>
            Go to Homepage
          </button>
          <button onClick={() => navigateTo('/projects')}>
            Go to Projects
          </button>
          <button onClick={() => navigateTo('/portfolio')}>
            Go to GitHub Portfolio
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
