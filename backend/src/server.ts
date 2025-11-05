import express from 'express'
import dotenv from 'dotenv'
import { runAgentSession } from './agent'

dotenv.config()
const app = express()
app.use(express.json())

app.post('/api/run', async (req, res) => {
  const { corpusSource, maxHypotheses } = req.body
  try {
    const result = await runAgentSession({
      corpusSource,
      maxHypotheses: maxHypotheses || 3,
    })
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'agent failure', details: String(err) })
  }
})

app.listen(3000, () => console.log('backend listening on :3000'))
