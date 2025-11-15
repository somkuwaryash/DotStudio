"use client"
import { Sidebar } from '@dotstudio/ui'
import { useStore } from '../../lib/store'
import { Canvas } from '../../components/Canvas'
import { GraphCanvas } from '../../components/GraphCanvas'
import { ApiConsole } from '../../components/ApiConsole'
import { ConfigPanel } from '../../components/ConfigPanel'

export default function Builder() {
  const addComponent = useStore(s => s.addComponent)
  const config = useStore(s => s.config)
  const update = useStore(s => s.updateConfig)
  const log = useStore(s => s.log)
  return (
    <main className="grid grid-cols-12 grid-rows-[1fr,8rem] h-screen">
      <aside className="col-span-2 row-start-1 border-r border-gray-800">
        <Sidebar
          items={[
            { id: 'consensus', label: 'Consensus' },
            { id: 'governance', label: 'Governance' },
            { id: 'token', label: 'Token Economics' },
            { id: 'pallets', label: 'Pallets' }
          ]}
          onItemDrop={id => {
            if (id === 'consensus') {
              const next = config.consensus === 'aura' ? 'babe' : 'aura'
              update({ consensus: next })
              log(`set consensus → ${next}`)
            } else if (id === 'governance') {
              const next = config.governance === 'gov1' ? 'gov2' : 'gov1'
              update({ governance: next })
              log(`set governance → ${next}`)
            } else if (id === 'token') {
              const supply = config.tokenEcon.supply ?? 100000
              const ed = config.tokenEcon.existentialDeposit ?? 1000
              update({ tokenEcon: { supply, existentialDeposit: ed } })
              log(`set token econ → supply=${supply}, ed=${ed}`)
            } else if (id === 'pallets') {
              const order = ['balances', 'assets', 'collective', 'democracy', 'referenda', 'conviction-voting', 'whitelist']
              const next = order.find(p => !config.pallets.includes(p)) || order[0]
              update({ pallets: [...new Set([...config.pallets, next])] })
              log(`add pallet → ${next}`)
            } else {
              addComponent(id)
            }
          }}
        />
      </aside>
      <section className="col-span-7 row-start-1 relative">
        <div className="absolute top-2 left-2 z-10 flex gap-2">
          <button className="px-3 py-2 bg-indigo-600 rounded" onClick={async () => {
            const url = process.env.NEXT_PUBLIC_GENERATOR_URL || 'http://localhost:4000'
            const payload = config
            useStore.getState().log('request /generate?dryrun=true')
            try {
              const res = await fetch(url + '/generate?dryrun=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
              const json = await res.json()
              useStore.getState().log(`response files: ${json.files?.length ?? 0}`)
            } catch (e: any) {
              useStore.getState().log(`error: ${String(e?.message || e)}`)
            }
          }}>Live Preview</button>
          <button className="px-3 py-2 bg-gray-700 rounded" onClick={() => {
            useStore.getState().log('config updated')
          }}>Log Config</button>
        </div>
        <GraphCanvas />
      </section>
      <aside className="col-span-3 row-start-1 border-l border-gray-800">
        <ConfigPanel />
      </aside>
      <div className="col-span-12 row-start-2">
        <ApiConsole />
      </div>
    </main>
  )
}