import React from 'react';

export default function LivePreview({ code, themeMode }) {
  const isLight = themeMode === 'light';

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-6 text-center">
      {code ? (
        <div 
          className="w-full max-w-md mx-auto"
          dangerouslySetInnerHTML={{ __html: code }} 
        />
      ) : (
        <div className={`flex flex-col items-center justify-center w-full max-w-md mx-auto ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-3 text-indigo-500 text-xl shrink-0">
            🎨
          </div>
          <p className="font-bold text-sm mb-1 whitespace-nowrap">Upload a sketch to render UI preview</p>
          <p className="text-xs opacity-75 leading-relaxed">
            Your pencil wireframe will be rendered as an interactive modern component here.
          </p>
        </div>
      )}
    </div>
  );
}