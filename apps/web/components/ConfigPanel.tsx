"use client"
import { useStore } from '../lib/store'
import { palletRegistry } from '@dotstudio/sdk'

export function ConfigPanel() {
  const config = useStore(s => s.config)
  const update = useStore(s => s.updateConfig)
  const selectedId = useStore(s => s.selectedId)
  return (
    <div className="h-full p-4">
      <h2 className="text-lg font-semibold mb-4">Config</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm">Consensus</label>
          <select className="mt-1 w-full bg-gray-900 border border-gray-700 rounded p-2" value={config.consensus || ''} onChange={e => update({ consensus: e.target.value as any })}>
            <option value="">Select</option>
            <option value="aura">Aura</option>
            <option value="babe">BABE</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Governance</label>
          <select className="mt-1 w-full bg-gray-900 border border-gray-700 rounded p-2" value={config.governance || ''} onChange={e => update({ governance: e.target.value as any })}>
            <option value="">Select</option>
            <option value="gov1">Gov1</option>
            <option value="gov2">Gov2</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Token Supply</label>
          <input type="number" className="mt-1 w-full bg-gray-900 border border-gray-700 rounded p-2" value={config.tokenEcon.supply || ''} onChange={e => update({ tokenEcon: { ...config.tokenEcon, supply: Number(e.target.value) } })} />
        </div>
        <div>
          <label className="block text-sm">Existential Deposit</label>
          <input type="number" className="mt-1 w-full bg-gray-900 border border-gray-700 rounded p-2" value={config.tokenEcon.existentialDeposit || ''} onChange={e => update({ tokenEcon: { ...config.tokenEcon, existentialDeposit: Number(e.target.value) } })} />
        </div>
        <div>
          <label className="block text-sm mb-1">Pallets</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(palletRegistry).map(p => (
              <label key={p} className="flex items-center gap-2">
                <input type="checkbox" checked={config.pallets.includes(p)} onChange={e => {
                  const next = e.target.checked ? [...config.pallets, p] : config.pallets.filter(x => x !== p)
                  update({ pallets: next })
                }} />
                <span>{p}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="text-xs text-gray-400">Selected: {selectedId || 'none'}</div>
      </div>
    </div>
  )
}