export default function Homepage() {
  const goToAboutPage = () => {
    window.history.pushState({}, '', '/about');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const goToProjectsPage = () => {
    window.history.pushState({}, '', '/projects');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'darkblue',
        padding: '24px'
      }}
    >
      <h1 style={{fontFamily: 'Arial, sans-serif', fontWeight: 'bold', color: '#ffffff', marginBottom: '40px' }}>
        Hello! I'm Tarun, and this is my website!
        <div style={{ fontSize: '24px', color: '#124cdf', marginTop: '20px' }}>
          <button onClick={goToAboutPage}>About</button>
          <button onClick={goToProjectsPage}>Projects</button>
        </div>
      </h1>

      <div style={{ height: '1500px' }}></div>
    </main>
  );
}
