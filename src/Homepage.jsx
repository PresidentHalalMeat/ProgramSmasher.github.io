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
        backgroundColor: 'white',
        padding: '24px'
      }}
    >
      <h1 style={{ color: '#05102C', marginBottom: '40px' }}>
        Welcome to my website!
        <div style={{ fontSize: '24px', color: '#124cdf', marginTop: '20px' }}>
          <button onClick={goToAboutPage}>About</button>
          <button onClick={goToProjectsPage}>Projects</button>
        </div>
      </h1>

      <div style={{ height: '1500px' }}></div>
    </main>
  );
}
