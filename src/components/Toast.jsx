import React from 'react';

export default function Toast({ toast, onClose }) {
  if (!toast || !toast.show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#181824] border border-[#a855f7]/40 text-[#f1f1f1] px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 transform translate-y-0 opacity-100">
      <span className="text-[#a855f7] text-lg">
        <i className="fa-solid fa-circle-check"></i>
      </span>
      <span className="text-sm font-medium">{toast.message}</span>
      <button 
        onClick={onClose}
        className="ml-2 text-gray-400 hover:text-white transition-colors"
        aria-label="Close Toast"
      >
        <i className="fa-solid fa-xmark"></i>
      </button>
    </div>
  );
}
