import { navigateTo } from './navigation.js';

export default function Homepage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'darkblue',
        padding: '24px'
      }}
    >
      <h1 style={{fontFamily: 'Arial, sans-serif', fontSize: '40px', fontWeight: 'bold', color: '#ffffff', marginBottom: '10px' }}>
        Hello! I'm Tarun.
      </h1>
      <h2 style={{ fontSize: '20px', color: '#ffffff', marginTop: '10px' }}>
        Welcome to my personal website.
      </h2>
      <div style={{ fontSize: '24px', color: '#124cdf', marginTop: '20px' }}>
        <button onClick={() => navigateTo('/about')}>About</button>
        <button onClick={() => navigateTo('/projects')}>Projects</button>
        <button onClick={() => navigateTo('/portfolio')}>GitHub Portfolio</button>
      </div>

      <div style={{ height: '1500px' }}></div>
    </main>
  );
}
