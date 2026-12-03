import React from 'react';
import { createRoot } from 'react-dom/client';
import Homepage from './Homepage.jsx';
import Aboutpage from './Aboutpage.jsx';
import Projectspage from './Projectspage.jsx';

function App() {
  const [pathname, setPathname] = React.useState(window.location.pathname);

  React.useEffect(() => {
    const handleRouteChange = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  if (pathname === '/about') {
    return <Aboutpage />;
  }
  if (pathname === '/projects') {
    return <Projectspage />;
  }
  return <Homepage />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
