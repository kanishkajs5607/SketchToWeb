import React, { useState } from 'react';

export default function CodeEditor({ code, themeMode }) {
  const [activeLang, setActiveLang] = useState('html');
  const isLight = themeMode === 'light';

  const codeBlocks = {
    html: code?.html || `<div class="sketch-card">\n  <h2 class="title">Smart AI Canvas</h2>\n  <p class="desc">Wireframe converted to clean code.</p>\n  <button id="btn" class="cta-btn">Deploy Component</button>\n</div>`,
    css: code?.css || `.sketch-card {\n  background: #0f172a;\n  border: 1px solid #334155;\n  border-radius: 1rem;\n  padding: 2rem;\n  max-width: 400px;\n  margin: auto;\n  color: #f8fafc;\n}\n\n.title {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin-bottom: 0.5rem;\n}\n\n.cta-btn {\n  width: 100%;\n  padding: 0.75rem;\n  background: #4f46e5;\n  color: white;\n  border-radius: 0.75rem;\n  border: none;\n  cursor: pointer;\n}`,
    js: code?.js || `document.addEventListener('DOMContentLoaded', () => {\n  const btn = document.getElementById('btn');\n  if (btn) {\n    btn.addEventListener('click', () => {\n      alert('Component Deployed Successfully!');\n    });\n  }\n});`
  };

  return (
    <div className={`flex flex-col h-full rounded-xl overflow-hidden border font-mono text-xs ${
      isLight ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-950 border-slate-800 text-slate-300'
    }`}>
      <div className={`flex items-center justify-between px-4 py-2 border-b ${
        isLight ? 'bg-slate-100 border-slate-300' : 'bg-slate-900 border-slate-800'
      }`}>
        <div className="flex gap-2">
          {['html', 'css', 'js'].map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveLang(lang)}
              className={`px-3 py-1 rounded-md uppercase font-bold transition-all ${
                activeLang === lang
                  ? 'bg-indigo-600 text-white shadow'
                  : isLight ? 'text-slate-600 bg-slate-200' : 'text-slate-400 bg-slate-950'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
        <span className={`text-[10px] uppercase ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>{activeLang} output</span>
      </div>

      <pre className="flex-1 p-4 overflow-auto leading-relaxed">
        <code>{codeBlocks[activeLang]}</code>
      </pre>
    </div>
  );
}