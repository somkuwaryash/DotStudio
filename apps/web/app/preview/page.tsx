"use client"
import { useEffect, useState } from 'react'
import Editor from '@monaco-editor/react'

type File = { path: string; content: string }

export default function Preview() {
  const [files, setFiles] = useState<File[]>([])
  const [active, setActive] = useState<string>('Cargo.toml')
  useEffect(() => {
    const load = async () => {
      const url = process.env.NEXT_PUBLIC_GENERATOR_URL || 'http://localhost:4000'
      const payload = { pallets: [], tokenEcon: {}, governance: 'gov1', consensus: 'aura' }
      try {
        const res = await fetch(url + '/generate?dryrun=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        const json = await res.json()
        setFiles(json.files)
        setActive(json.files[0]?.path || 'Cargo.toml')
      } catch (e) {
        console.error('preview load error', e)
      }
    }
    load()
  }, [])
  const activeContent = files.find(f => f.path.endsWith(active))?.content || ''
  return (
    <main className="grid grid-cols-12 h-screen">
      <aside className="col-span-3 border-r border-gray-800 overflow-auto">
        <ul>
          {files.map(f => (
            <li key={f.path} className={`px-3 py-2 cursor-pointer ${active === f.path.split('/').pop() ? 'bg-gray-800' : ''}`} onClick={() => setActive(f.path.split('/').pop()!)}>
              {f.path.split('/').pop()}
            </li>
          ))}
        </ul>
      </aside>
      <section className="col-span-9">
        <Editor height="100%" language={active.endsWith('.rs') ? 'rust' : 'toml'} theme="vs-dark" value={activeContent} options={{ readOnly: true }} />
      </section>
    </main>
  )
}