"use client"
import { useStore } from '../lib/store'

export function ApiConsole() {
  const logs = useStore(s => s.logs)
  return (
    <div className="h-full border-t border-gray-800 bg-black/40 overflow-auto text-xs font-mono p-2">
      {logs.map((l, i) => (
        <div key={i} className="text-gray-300">
          {new Date(l.t).toLocaleTimeString()} — {l.msg}
        </div>
      ))}
    </div>
  )}