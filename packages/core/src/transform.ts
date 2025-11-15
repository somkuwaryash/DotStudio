import { ProjectConfig, GeneratorPlan } from './types'
import { palletRegistry } from '@dotstudio/sdk'
import { governanceModels } from '@dotstudio/sdk'
import { consensusOptions } from '@dotstudio/sdk'

export function transformConfig(config: ProjectConfig): GeneratorPlan {
  const palletsEntries = (config.pallets || []).map(p => palletRegistry[p]?.runtimeEntry).filter(Boolean) as string[]
  const governanceList = config.governance ? governanceModels[config.governance] || [] : []
  const governanceEntries = governanceList.map(p => palletRegistry[p]?.runtimeEntry).filter(Boolean) as string[]
  const consensusEntry = config.consensus ? consensusOptions[config.consensus]?.runtimeEntry || '' : ''
  const runtimeCrateDependencies: string[] = []
  for (const p of config.pallets || []) {
    const deps = palletRegistry[p]?.cargoDeps || []
    for (const d of deps) runtimeCrateDependencies.push(d)
  }
  for (const p of governanceList) {
    const deps = palletRegistry[p]?.cargoDeps || []
    for (const d of deps) runtimeCrateDependencies.push(d)
  }
  const consensusCrates = config.consensus ? consensusOptions[config.consensus]?.crates || [] : []
  for (const c of consensusCrates) runtimeCrateDependencies.push(`${c} = { version = "..." }`)
  return { palletsEntries, governanceEntries, consensusEntry, runtimeCrateDependencies }
}