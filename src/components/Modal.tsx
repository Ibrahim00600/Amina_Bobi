import React from 'react'

export default function Modal({ open, onClose, children, title }: { open: boolean; onClose: ()=>void; children: React.ReactNode; title?: string }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-slate-800 rounded-md shadow-lg max-w-lg w-full p-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  )
}
