import React from 'react';
import { createRoot } from 'react-dom/client';
import Homepage from './Homepage.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Homepage />
  </React.StrictMode>
);
