import { ReactNode } from 'react'

export function Card({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border border-gray-800 rounded p-3">
      <div className="font-semibold mb-2">{title}</div>
      {children}
    </div>
  )
}