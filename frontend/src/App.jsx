import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import LivePreview from './components/LivePreview';
import CodeEditor from './components/CodeEditor';
import DocViewer from './components/DocViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState('preview');
  const [framework, setFramework] = useState('vanilla');
  const [themeMode, setThemeMode] = useState('dark');
  const [generatedCode, setGeneratedCode] = useState(null);
  const [docs, setDocs] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDetectionOverlay, setShowDetectionOverlay] = useState(false);
  const [copied, setCopied] = useState(false);

  // Dynamic Theme Preset Configurations
  const themeStyles = {
    dark: {
      bg: 'bg-slate-950 text-slate-100',
      headerBg: 'bg-slate-900/60 border-slate-800/80',
      panelBg: 'bg-slate-900/80 border-slate-800/80',
      innerBoxBg: 'bg-slate-950/80 border-slate-800',
      badgeBg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
      accentGlow1: 'bg-indigo-600/10',
      accentGlow2: 'bg-purple-600/10',
      primaryBtn: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-500/20',
      secBtnActive: 'bg-indigo-600 text-white shadow-md',
      secBtnInactive: 'text-slate-400 hover:text-slate-200',
      tabContainer: 'bg-slate-950 border-slate-800',
      mutedText: 'text-slate-400',
    },
    light: {
      bg: 'bg-slate-100 text-slate-800',
      headerBg: 'bg-white/80 border-slate-200',
      panelBg: 'bg-white/90 border-slate-200 shadow-xl',
      innerBoxBg: 'bg-slate-50 border-slate-200',
      badgeBg: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
      accentGlow1: 'bg-blue-400/10',
      accentGlow2: 'bg-indigo-400/10',
      primaryBtn: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20',
      secBtnActive: 'bg-blue-600 text-white shadow-md',
      secBtnInactive: 'text-slate-600 hover:text-slate-900',
      tabContainer: 'bg-slate-200/60 border-slate-300',
      mutedText: 'text-slate-500',
    },
    cyberpunk: {
      bg: 'bg-black text-yellow-400',
      headerBg: 'bg-zinc-950 border-pink-500/40',
      panelBg: 'bg-zinc-950/90 border-cyan-500/40 shadow-cyan-500/10',
      innerBoxBg: 'bg-black border-yellow-500/30',
      badgeBg: 'bg-pink-500/20 text-pink-400 border-pink-500/40',
      accentGlow1: 'bg-cyan-500/20',
      accentGlow2: 'bg-pink-500/20',
      primaryBtn: 'bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 hover:brightness-125 text-black font-black uppercase tracking-wider shadow-pink-500/30',
      secBtnActive: 'bg-yellow-400 text-black font-bold shadow-md',
      secBtnInactive: 'text-cyan-400 hover:text-pink-400',
      tabContainer: 'bg-zinc-900 border-cyan-500/30',
      mutedText: 'text-cyan-300/80',
    }
  };

  const theme = themeStyles[themeMode] || themeStyles.dark;

  const handleUpload = async (file) => {
    setLoading(true);
    setTimeout(() => {
      setGeneratedCode({
        preview: `<div className="p-8 max-w-md mx-auto bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl text-slate-100 backdrop-blur-xl">
  <div className="flex items-center justify-between mb-4">
    <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">DETECTED: UI_CARD</span>
    <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
  </div>
  <h2 className="text-xl font-bold text-white mb-2">Smart AI Canvas</h2>
  <p className="text-slate-400 text-sm mb-6">Real-time object detection translated wireframe pencil paths to clean components.</p>
  <button className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all">
    Deploy Component
  </button>
</div>`,
        html: `<div class="sketch-card">\n  <h2 class="title">Smart AI Canvas</h2>\n  <p class="desc">Wireframe converted to clean code.</p>\n  <button id="btn" class="cta-btn">Deploy Component</button>\n</div>`,
        css: `.sketch-card {\n  background: #0f172a;\n  border: 1px solid #334155;\n  border-radius: 1rem;\n  padding: 2rem;\n  max-width: 400px;\n  margin: auto;\n  color: #f8fafc;\n}\n\n.title {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin-bottom: 0.5rem;\n}\n\n.cta-btn {\n  width: 100%;\n  padding: 0.75rem;\n  background: #4f46e5;\n  color: white;\n  border-radius: 0.75rem;\n  border: none;\n  cursor: pointer;\n}`,
        js: `document.addEventListener('DOMContentLoaded', () => {\n  const btn = document.getElementById('btn');\n  if (btn) {\n    btn.addEventListener('click', () => {\n      alert('Component Deployed Successfully!');\n    });\n  }\n});`
      });
      
      setDocs(`### CV + LLM Pipeline Insights\n- **Bounding Boxes Detected**: 4 Elements (1x Container, 1x Header, 1x Text, 1x CTA)\n- **Object Detection Model**: YOLOv8-Custom-UI (98.6% Confidence)\n- **Styling Architecture**: Atomic Tailwind + Vanilla CSS`);
      setLoading(false);
    }, 1600);
  };

  const handleCopy = () => {
    if (!generatedCode) return;
    navigator.clipboard.writeText(generatedCode.html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen ${theme.bg} flex flex-col font-sans antialiased relative overflow-x-hidden transition-colors duration-300`}>
      {/* Background Glows */}
      <div className={`absolute top-0 left-1/3 w-[500px] h-[500px] ${theme.accentGlow1} rounded-full blur-[140px] pointer-events-none transition-all duration-500`} />
      <div className={`absolute bottom-0 right-1/4 w-[400px] h-[400px] ${theme.accentGlow2} rounded-full blur-[140px] pointer-events-none transition-all duration-500`} />

      {/* Header Bar */}
      <header className={`border-b ${theme.headerBg} backdrop-blur-md px-6 py-3.5 flex items-center justify-between sticky top-0 z-50 transition-colors duration-300`}>
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-black text-white shadow-lg">
            S
          </div>
          <div>
            <h1 className="text-base font-bold flex items-center gap-2">
              SketchToWeb <span className={`text-xs px-2 py-0.5 rounded-full ${theme.badgeBg} border font-mono`}>Vision AI Studio</span>
            </h1>
          </div>
        </div>

        {/* Framework Switcher */}
        <div className="flex items-center gap-3">
          <div className={`hidden md:flex ${theme.tabContainer} p-1 rounded-xl border text-xs`}>
            {['vanilla', 'react', 'vue'].map((fw) => (
              <button
                key={fw}
                onClick={() => setFramework(fw)}
                className={`px-3 py-1 rounded-lg uppercase font-mono font-bold transition-all ${
                  framework === fw ? theme.secBtnActive : theme.secBtnInactive
                }`}
              >
                {fw}
              </button>
            ))}
          </div>

          <button className={`text-xs font-semibold px-4 py-2 rounded-xl ${theme.primaryBtn} transition-all shadow-lg`}>
            Export Suite
          </button>
        </div>
      </header>

      {/* Workspace Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-[1700px] w-full mx-auto z-10">
        
        {/* Left Panel */}
        <div className="lg:col-span-5 min-w-0 flex flex-col gap-4">
          <div className={`${theme.panelBg} backdrop-blur border rounded-2xl p-5 flex flex-col flex-1 transition-colors duration-300`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xs font-bold uppercase tracking-wider ${theme.mutedText} flex items-center gap-2`}>
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px]">1</span>
                Upload Wireframe / Sketch
              </h2>
              <button
                onClick={() => setShowDetectionOverlay(!showDetectionOverlay)}
                className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                  showDetectionOverlay
                    ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {showDetectionOverlay ? '✓ Detection Overlay Active' : 'Toggle CV Overlay'}
              </button>
            </div>

            <div className={`flex-1 min-h-[360px] flex flex-col justify-center ${theme.innerBoxBg} rounded-xl border border-dashed p-2 relative overflow-hidden transition-colors duration-300`}>
              <ImageUploader onUpload={handleUpload} loading={loading} />
              
              {showDetectionOverlay && generatedCode && (
                <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-around">
                  <div className="border-2 border-emerald-400/80 bg-emerald-500/10 rounded p-1 text-[10px] font-mono text-emerald-300 w-fit">
                    [Button_CTA: 99.2%]
                  </div>
                  <div className="border-2 border-indigo-400/80 bg-indigo-500/10 rounded p-1 text-[10px] font-mono text-indigo-300 w-fit self-end">
                    [Container_Card: 98.4%]
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={`${theme.panelBg} border rounded-2xl p-4 flex items-center justify-between text-xs transition-colors duration-300`}>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${loading ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
              <span className="font-medium">
                {loading ? 'YOLOv8 Processing Wireframe...' : 'Vision Pipeline Ready'}
              </span>
            </div>
            <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${theme.badgeBg}`}>
              Confidence: {generatedCode ? '98.6%' : '0.0%'}
            </span>
          </div>
        </div>

        {/* Right Panel */}
        <div className={`lg:col-span-7 min-w-0 ${theme.panelBg} backdrop-blur border rounded-2xl p-5 flex flex-col transition-colors duration-300`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
            <h2 className={`text-xs font-bold uppercase tracking-wider ${theme.mutedText} flex items-center gap-2`}>
              <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px]">2</span>
              Interactive Output
            </h2>

            <div className="flex items-center gap-3">
              {/* Theme Mode Selector */}
              <div className={`flex ${theme.tabContainer} p-1 rounded-xl border text-xs`}>
                {['dark', 'light', 'cyberpunk'].map((thm) => (
                  <button
                    key={thm}
                    onClick={() => setThemeMode(thm)}
                    className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                      themeMode === thm ? theme.secBtnActive : theme.secBtnInactive
                    }`}
                  >
                    {thm}
                  </button>
                ))}
              </div>

              {/* View Selector */}
              <div className={`flex ${theme.tabContainer} p-1 rounded-xl border text-xs`}>
                {['preview', 'code', 'docs'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                      activeTab === tab ? theme.secBtnActive : theme.secBtnInactive
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {generatedCode && (
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all"
                >
                  {copied ? '✓ Copied' : 'Copy Code'}
                </button>
              )}
            </div>
          </div>

          <div className={`flex-1 w-full min-h-[480px] rounded-xl border p-4 flex flex-col transition-all ${theme.innerBoxBg} overflow-hidden`}>
            {activeTab === 'preview' && <LivePreview code={generatedCode?.preview || ''} themeMode={themeMode} />}
            {activeTab === 'code' && <CodeEditor code={generatedCode} themeMode={themeMode} />}
            {activeTab === 'docs' && <DocViewer docs={docs} themeMode={themeMode} />}
          </div>
        </div>

      </main>
    </div>
  );
}