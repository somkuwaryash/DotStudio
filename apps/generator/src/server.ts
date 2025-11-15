import express from 'express'
import cors from 'cors'
import { validateConfig } from '@dotstudio/core'
import { transformConfig } from '@dotstudio/core'
import path from 'path'
import fs from 'fs-extra'
import Handlebars from 'handlebars'
import archiver from 'archiver'
import { v4 as uuidv4 } from 'uuid'

const app = express()
app.use(cors())
app.use(express.json())

app.post('/generate', async (req, res) => {
  try {
    const config = req.body
    const validation = validateConfig(config)
    if (!validation.ok) {
      res.status(400).json({ errors: validation.errors })
      return
    }
    const plan = transformConfig(config)
    const here = decodeURIComponent(path.dirname(new URL(import.meta.url).pathname))
    const templatesRoot = path.resolve(here, '../../../packages/templates/polkadot-sdk')
    const cargoTpl = await fs.readFile(path.join(templatesRoot, 'Cargo.toml.hbs'), 'utf8')
    const libTpl = await fs.readFile(path.join(templatesRoot, 'runtime/src/lib.rs.hbs'), 'utf8')
    const specTpl = await fs.readFile(path.join(templatesRoot, 'runtime/src/chain_spec.rs.hbs'), 'utf8')
    const cargoCompiled = Handlebars.compile(cargoTpl)
    const libCompiled = Handlebars.compile(libTpl)
    const specCompiled = Handlebars.compile(specTpl)
    const files = [
      { path: 'Cargo.toml', content: cargoCompiled({ runtime_crate_dependencies: plan.runtimeCrateDependencies }) },
      { path: 'runtime/src/lib.rs', content: libCompiled({ pallets: plan.palletsEntries, governance: plan.governanceEntries, consensus: plan.consensusEntry }) },
      { path: 'runtime/src/chain_spec.rs', content: specCompiled({ supply: config.tokenEcon?.supply || 0, existentialDeposit: config.tokenEcon?.existentialDeposit || 0 }) }
    ]
    const dryrun = (req.query.dryrun || '').toString() === 'true'
    if (dryrun) {
      res.json({ files })
      return
    }
    const workspace = path.join('/tmp', 'dotstudio', uuidv4())
    await Promise.all(files.map(async f => {
      const full = path.join(workspace, f.path)
      await fs.ensureDir(path.dirname(full))
      await fs.writeFile(full, f.content)
    }))
    const archive = archiver('zip')
    res.setHeader('Content-Type', 'application/zip')
    archive.directory(workspace, false)
    archive.finalize()
    archive.pipe(res)
  } catch (e: any) {
    res.status(500).json({ error: String(e && e.message || e) })
  }
})

const port = process.env.PORT || 4000
app.listen(port, () => { console.log('generator listening on ' + port) })