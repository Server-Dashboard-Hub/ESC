import React from 'react';
import ReactDOM from 'react-dom/client';
import './zoomfix.css';
import './zoomlock';
import App from './App.jsx';

// ============================================================
// Firebase-SDKs VOR React laden (Compat-SDK, wie im Original)
// damit `window.firebase` bereits existiert, wenn App mountet.
// ============================================================
const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });

(async () => {
  try {
    if (!window.firebase) {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
      // Auth und Database parallel laden (beide brauchen nur firebase-app)
      await Promise.all([
        loadScript('https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js'),
        loadScript('https://www.gstatic.com/firebasejs/10.12.0/firebase-database-compat.js'),
      ]);
    }
  } catch (err) {
    console.error('Firebase SDKs konnten nicht geladen werden:', err);
  }

  // React mounten
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
})();