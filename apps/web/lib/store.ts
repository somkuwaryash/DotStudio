"use client"
import { create } from 'zustand'

type ProjectConfig = {
  consensus?: 'aura' | 'babe'
  governance?: 'gov1' | 'gov2'
  tokenEcon: { supply?: number; existentialDeposit?: number }
  pallets: string[]
}

type ComponentInstance = { id: string; type: string }

type Store = {
  components: ComponentInstance[]
  selectedId?: string
  config: ProjectConfig
  addComponent: (type: string) => void
  removeComponent: (id: string) => void
  select: (id?: string) => void
  updateConfig: (partial: Partial<ProjectConfig>) => void
  logs: { t: number; msg: string }[]
  log: (msg: string) => void
}

export const useStore = create<Store>(set => ({
  components: [],
  config: { pallets: [], tokenEcon: {} },
  addComponent: type => set(s => ({ components: [...s.components, { id: Math.random().toString(36).slice(2), type }] })),
  removeComponent: id => set(s => ({ components: s.components.filter(c => c.id !== id) })),
  select: id => set({ selectedId: id }),
  updateConfig: partial => set(s => ({ config: { ...s.config, ...partial } })),
  logs: [],
  log: msg => set(s => ({ logs: [...s.logs.slice(-200), { t: Date.now(), msg }] }))
}))