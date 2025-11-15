"use client"
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="mt-2 text-sm text-gray-400">{error.message}</p>
      <button className="mt-4 px-3 py-2 bg-indigo-500 rounded" onClick={() => reset()}>Retry</button>
    </div>
  )
}