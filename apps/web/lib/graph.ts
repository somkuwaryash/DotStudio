import dagre from 'dagre'
import type { Node, Edge } from 'reactflow'

type ProjectConfig = {
  consensus?: 'aura' | 'babe'
  governance?: 'gov1' | 'gov2'
  tokenEcon: { supply?: number; existentialDeposit?: number }
  pallets: string[]
}

const govBundles: Record<string, string[]> = {
  gov1: ['democracy', 'collective'],
  gov2: ['referenda', 'conviction-voting', 'whitelist']
}

export function buildGraph(config: ProjectConfig): { nodes: Node[]; edges: Edge[] } {
  const g = new dagre.graphlib.Graph()
  g.setGraph({ rankdir: 'TB', nodesep: 40, ranksep: 80 })
  g.setDefaultEdgeLabel(() => ({}))

  const nodes: Node[] = []
  const edges: Edge[] = []

  const addNode = (id: string, label: string, data: any, width = 220, height = 80) => {
    nodes.push({ id, data: { label }, position: { x: 0, y: 0 }, type: 'default', draggable: false, style: { background: '#0b1220', color: '#e5e7eb', border: '1px solid #374151', padding: 8 } })
    g.setNode(id, { label, width, height })
  }

  const addEdge = (from: string, to: string) => {
    edges.push({ id: `${from}->${to}`, source: from, target: to })
    g.setEdge(from, to)
  }

  addNode('chain', 'Your Parachain\n(Runtime + Node)', {}, 280, 100)
  addNode('runtime', 'Runtime Components', {}, 300, 160)
  addEdge('chain', 'runtime')

  if (config.consensus) {
    addNode('consensus', `Consensus: ${config.consensus.toUpperCase()}`, {})
    addEdge('consensus', 'chain')
  }

  addNode('token', `Token Economics\nSupply: ${config.tokenEcon?.supply || 0}\nED: ${config.tokenEcon?.existentialDeposit || 0}`, {})
  addEdge('token', 'runtime')

  const govs = config.governance ? govBundles[config.governance] || [] : []
  govs.forEach((gname, idx) => {
    const id = `gov-${gname}`
    addNode(id, `Governance: ${gname}`, {})
    addEdge(id, 'runtime')
  })

  for (const p of config.pallets || []) {
    const id = `pallet-${p}`
    addNode(id, `Pallet: ${p}`, {}, 160, 64)
    addEdge(id, 'runtime')
  }

  dagre.layout(g)

  nodes.forEach(n => {
    const pos = g.node(n.id)
    n.position = { x: pos.x - (pos.width || 0) / 2, y: pos.y - (pos.height || 0) / 2 }
  })

  const edgesStyled = edges.map(e => ({ ...e, animated: true, style: { stroke: '#475569' } }))
  return { nodes, edges: edgesStyled }
}