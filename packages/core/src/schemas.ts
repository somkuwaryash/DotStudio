export const formSchemas = {
  consensus: {
    type: 'select',
    options: ['aura', 'babe']
  },
  governance: {
    type: 'select',
    options: ['gov1', 'gov2']
  },
  tokenEcon: {
    type: 'group',
    fields: {
      supply: { type: 'number', min: 0 },
      existentialDeposit: { type: 'number', min: 0 }
    }
  },
  pallets: {
    type: 'multiselect'
  }
} as const