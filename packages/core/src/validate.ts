import { ProjectConfig } from './types'

export function validateConfig(config: ProjectConfig): { ok: boolean; errors: string[] } {
  const errors: string[] = []
  if (!config.tokenEcon) errors.push('tokenEcon missing')
  if (config.consensus && !['aura', 'babe'].includes(config.consensus)) errors.push('invalid consensus')
  if (config.governance && !['gov1', 'gov2'].includes(config.governance)) errors.push('invalid governance')
  if (config.tokenEcon?.supply !== undefined && config.tokenEcon.supply < 0) errors.push('supply must be >= 0')
  if (config.tokenEcon?.existentialDeposit !== undefined && config.tokenEcon.existentialDeposit < 0) errors.push('existentialDeposit must be >= 0')
  return { ok: errors.length === 0, errors }
}