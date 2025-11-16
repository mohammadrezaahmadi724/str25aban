import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import App2 from './App2.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div className="apps-container">
      <div className="app-wrapper">
        <div className="app-header">
          <h1>✅ نسخه پیشرفته</h1>
          <div className="version">(App اصلی)</div>
        </div>
        <div className="app-content">
          <App />
        </div>
      </div>
      
      <div className="app-wrapper">
        <div className="app-header">
          <h1>📝 نسخه ساده</h1>
          <div className="version">(App2 - آموزشی)</div>
        </div>
        <div className="app-content">
          <App2 />
        </div>
      </div>
    </div>
    
    <footer className="apps-footer">
      <p>ساخته شده با ❤️ توسط React + TypeScript + Vite</p>
      <div className="shortcuts">
        <span>💡 دو نسخه مختلف از Todo App برای مقایسه و یادگیری</span>
      </div>
    </footer>
  </React.StrictMode>,
)