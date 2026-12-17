import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, read, stringify } from './lib.mjs';
import { validateLocal } from './validate.mjs';
const stage = read('data/research/avp2010-skins-promotion-ready-2026-12-17.json');
const paths = ['data/sources.v1.json','data/entities.v1.json'];
const originals = paths.map(p => readFileSync(join(root,p),'utf8'));
const [sources, entities] = originals.map(JSON.parse);
const source = {...stage.source};
const records = stage.entries.map(e => ({
  ...e,
  summary: 'Apparence multijoueur recensée dans le guide AVP Galaxy; détails visuels à vérifier.',
  traits: e.traits.map(t => ({...t, verification:'to_verify'})),
  visual_notes: ['Galerie AVP Galaxy à contrôler; aucune capture certifiée.'],
  notes: e.notes + (e.id.endsWith('-stalker') ? ' Rang contradictoire: 7 ou 9.' : '')
}));
const insert = (list, item) => {
  const prior = list.find(e => e.id === item.id);
  if (prior) {
    if (JSON.stringify(prior) !== JSON.stringify(item)) throw new Error('Conflicting existing ID: '+item.id);
    return;
  }
  list.push(item);
};
insert(sources.entries,source);
for (const e of records) insert(entities.entries,e);
const {d,errors} = validateLocal();
if (errors.length) throw new Error('Baseline invalid:\n'+errors.join('\n'));
const {validateDataset} = await import('./validate.mjs');
const nextErrors = validateDataset({...d,sources:sources.entries,entities:entities.entries});
if(nextErrors.length) throw new Error(nextErrors.join('\n'));
console.log('Validated candidate records:', records.length);
if (!process.argv.includes('--apply')) { console.log('Dry run only. Use --apply to write sources and entities, then npm run build && npm run check.'); }
else {
  try {
    [sources,entities].forEach((obj,i)=>writeFileSync(join(root,paths[i]),stringify(obj)));
    const result=validateLocal();
    if(result.errors.length) throw new Error(result.errors.join('\n'));
  } catch(err) {
    originals.forEach((s,i)=>writeFileSync(join(root,paths[i]),s));
    throw err;
  }
  console.log('Source data updated; run npm run build && npm run check before committing.');
}
