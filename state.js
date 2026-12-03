import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
});
const KEY = 'sprint-planner:v1';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const data = (await redis.get(KEY)) || { sprints: [] };
    if (!Array.isArray(data.sprints)) data.sprints = [];

    if (req.method === 'GET') return res.status(200).json(data);

    // Cada escrita troca apenas UMA sprint sobre o dado mais recente do servidor,
    // reduzindo conflitos entre devs que editam sprints diferentes.
    if (req.method === 'PUT') {
      const sprint = req.body && req.body.sprint;
      if (!sprint || typeof sprint.id !== 'string' || !Array.isArray(sprint.devs) || !Array.isArray(sprint.tasks))
        return res.status(400).json({ error: 'Sprint inválida' });
      const i = data.sprints.findIndex((s) => s.id === sprint.id);
      if (i >= 0) data.sprints[i] = sprint; else data.sprints.push(sprint);
      await redis.set(KEY, data);
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const id = req.query.id;
      data.sprints = data.sprints.filter((s) => s.id !== id);
      await redis.set(KEY, data);
      return res.status(200).json(data);
    }

    return res.status(405).json({ error: 'Método não permitido' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
