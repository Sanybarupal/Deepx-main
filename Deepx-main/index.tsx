import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const mountNode = document.getElementById('root');

if (mountNode) {
  try {
    const root = ReactDOM.createRoot(mountNode);
    root.render(<App />);
    
    // Smooth transition from HTML loader to React App
    const removeLoader = () => {
      const loader = document.getElementById('dx-loader');
      if (loader) {
        loader.style.transition = 'opacity 0.6s ease-out';
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 600);
      }
    };

    if (document.readyState === 'complete') {
      setTimeout(removeLoader, 200);
    } else {
      window.addEventListener('load', removeLoader);
    }

    console.log("DeepX Studio: System online. Versions synchronized.");
  } catch (error) {
    console.error("DeepX Studio Crash:", error);
    mountNode.innerHTML = `
      <div style="height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;text-align:center;padding:20px;">
        <h1 style="color:#2563eb;font-size:24px;">Studio Synchronization Error</h1>
        <p style="color:#64748b;margin-top:10px;">Please hard refresh (Ctrl+F5) to clear the library cache.</p>
        <button onclick="window.location.reload()" style="margin-top:20px;padding:10px 20px;background:#0f172a;color:white;border-radius:50px;border:none;cursor:pointer;">Refresh Studio</button>
      </div>
    `;
  }
}