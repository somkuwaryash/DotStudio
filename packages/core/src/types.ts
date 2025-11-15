export interface ProjectConfig {
  consensus?: 'aura' | 'babe'
  governance?: 'gov1' | 'gov2'
  tokenEcon: {
    supply?: number
    existentialDeposit?: number
  }
  pallets: string[]
}

export type GeneratorPlan = {
  palletsEntries: string[]
  governanceEntries: string[]
  consensusEntry: string
  runtimeCrateDependencies: string[]
}