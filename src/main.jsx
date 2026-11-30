import React from 'react';
import { createRoot } from 'react-dom/client';
import Homepage from './Homepage.jsx';
import Aboutpage from './Aboutpage.jsx';

function App() {
  const [isAboutPage, setIsAboutPage] = React.useState(
    window.location.pathname === '/about'
  );

  React.useEffect(() => {
    const handleRouteChange = () => {
      setIsAboutPage(window.location.pathname === '/about');
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  return isAboutPage ? <Aboutpage /> : <Homepage />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
