import React from 'react';

export default function DocViewer({ docs, themeMode }) {
  const isLight = themeMode === 'light';

  return (
    <div className={`h-full w-full p-6 font-mono text-sm overflow-y-auto rounded-lg transition-colors ${
      isLight ? 'bg-slate-50 text-slate-800' : 'bg-slate-950 text-slate-200'
    }`}>
      {docs ? (
        <div className="w-full whitespace-pre-wrap leading-relaxed block">
          {docs}
        </div>
      ) : (
        <div className={`flex flex-col items-center justify-center h-full w-full text-center ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          <p className="font-semibold text-base mb-1">No Documentation Generated Yet</p>
          <p className="text-xs max-w-sm">Upload a wireframe pencil sketch on the left panel to trigger CV bounding box & layout analysis.</p>
        </div>
      )}
    </div>
  );
}