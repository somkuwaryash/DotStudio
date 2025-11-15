export const consensusOptions: Record<string, { crates: string[]; runtimeEntry: string }> = {
  aura: {
    crates: ['sc-consensus-aura', 'sp-consensus-aura'],
    runtimeEntry: 'Aura: pallet_aura::{Pallet, Storage},'
  },
  babe: {
    crates: ['sc-consensus-babe', 'sp-consensus-babe'],
    runtimeEntry: 'Babe: pallet_babe::{Pallet, Call, Storage, Event<T>},'
  }
}