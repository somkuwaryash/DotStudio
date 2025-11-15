import Link from 'next/link'

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-center h-screen px-6 text-center">
      <h1 className="text-4xl font-bold">Build a Polkadot SDK chain visually</h1>
      <p className="mt-4 text-gray-300">Drag, configure, export</p>
      <Link href="/builder" className="mt-8 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-md">Start Building</Link>
    </main>
  )
}