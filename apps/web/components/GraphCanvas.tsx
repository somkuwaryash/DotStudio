"use client"
import React, { useMemo } from 'react'
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow'
import 'reactflow/dist/style.css'
import { useStore } from '../lib/store'
import { buildGraph } from '../lib/graph'

export function GraphCanvas() {
  const config = useStore(s => s.config)
  const select = useStore(s => s.select)
  const { nodes, edges } = useMemo(() => buildGraph(config), [config])
  return (
    <div className="h-full">
      <ReactFlow nodes={nodes} edges={edges} fitView onNodeClick={(_, node) => select(node.id)}>
        <MiniMap pannable zoomable />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  )
}