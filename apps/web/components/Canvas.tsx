"use client"
import { useStore } from '../lib/store'

export function Canvas() {
  const components = useStore(s => s.components)
  const remove = useStore(s => s.removeComponent)
  const select = useStore(s => s.select)
  return (
    <div className="h-full p-4">
      <div className="grid gap-4">
        {components.map(c => (
          <div key={c.id} className="border border-gray-800 rounded p-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{c.type}</span>
              <div className="flex gap-2">
                <button className="px-2 py-1 bg-gray-800 rounded" onClick={() => select(c.id)}>Config</button>
                <button className="px-2 py-1 bg-red-600 rounded" onClick={() => remove(c.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}