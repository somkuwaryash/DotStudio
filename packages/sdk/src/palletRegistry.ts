export const palletRegistry: Record<string, { crate: string; runtimeEntry: string; cargoDeps: string[] }> = {
  balances: {
    crate: 'pallet-balances',
    runtimeEntry: 'Balances: pallet_balances::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-balances = { version = "...", default-features = false }']
  },
  assets: {
    crate: 'pallet-assets',
    runtimeEntry: 'Assets: pallet_assets::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-assets = { version = "...", default-features = false }']
  },
  collective: {
    crate: 'pallet-collective',
    runtimeEntry: 'Collective: pallet_collective::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-collective = { version = "...", default-features = false }']
  },
  democracy: {
    crate: 'pallet-democracy',
    runtimeEntry: 'Democracy: pallet_democracy::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-democracy = { version = "...", default-features = false }']
  },
  referenda: {
    crate: 'pallet-referenda',
    runtimeEntry: 'Referenda: pallet_referenda::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-referenda = { version = "...", default-features = false }']
  },
  'conviction-voting': {
    crate: 'pallet-conviction-voting',
    runtimeEntry: 'ConvictionVoting: pallet_conviction_voting::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-conviction-voting = { version = "...", default-features = false }']
  },
  whitelist: {
    crate: 'pallet-whitelist',
    runtimeEntry: 'Whitelist: pallet_whitelist::{Pallet, Call, Storage, Event<T>},',
    cargoDeps: ['pallet-whitelist = { version = "...", default-features = false }']
  }
}