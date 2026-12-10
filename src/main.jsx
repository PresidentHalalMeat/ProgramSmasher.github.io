import React from 'react';
import { createRoot } from 'react-dom/client';
import Homepage from './Homepage.jsx';
import Aboutpage from './Aboutpage.jsx';
import Projectspage from './Projectspage.jsx';
import PortfolioPage from './PortfolioPage.jsx';
import { getCurrentRoute } from './navigation.js';

function App() {
  const [pathname, setPathname] = React.useState(getCurrentRoute);

  React.useEffect(() => {
    const handleRouteChange = () => {
      setPathname(getCurrentRoute());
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
  if (pathname === '/portfolio') {
    return <PortfolioPage />;
  }
  return <Homepage />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
