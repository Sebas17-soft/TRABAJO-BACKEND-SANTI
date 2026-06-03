const express = require('express');
import type { Request, Response } from 'express';

const app = express();

const PORT = 3000;

app.get('/', (req: Request, res: Response) => {
res.send('Hola desde Express');
});

app.get('/api/hora', (req: Request, res: Response) => {
  res.json({
    hora: new Date().toISOString()
  });
});

app.get('/api/suma/:a/:b', (req: Request, res: Response) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);

  res.json({
    resultado: a + b
  });
});

app.listen(PORT, () => {
console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});