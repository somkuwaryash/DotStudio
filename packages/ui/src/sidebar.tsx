"use client"

type Item = { id: string; label: string }

export function Sidebar({ items, onItemDrop }: { items: Item[]; onItemDrop: (id: string) => void }) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Library</h2>
      <ul className="space-y-2">
        {items.map(i => (
          <li key={i.id}>
            <button className="w-full text-left px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded" onClick={() => onItemDrop(i.id)}>{i.label}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}