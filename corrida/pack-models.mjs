// Emballe chaque models/*.glb dans un models/*.json ({ glb: base64 }), format accepté par l'hébergement des artifacts.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const f of readdirSync('models').filter(f => f.endsWith('.glb'))) {
  const b64 = readFileSync(`models/${f}`).toString('base64');
  writeFileSync(`models/${f.replace(/\.glb$/, '.json')}`, JSON.stringify({ glb: b64 }));
  console.log(f, '→', f.replace(/\.glb$/, '.json'));
}
