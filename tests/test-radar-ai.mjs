import assert from 'node:assert/strict';
import {draft,MODEL} from '../scripts/radar-ai.mjs';
import {editorialFor} from '../public/radar-editorial.mjs';
const item={title:'Magnetic materials',url:'https://doi.org/10.1234/test'};
let calls=0;const entry=await draft(item,async(m,p)=>{calls++;assert.equal(m,MODEL);assert.equal(p.max_tokens,256);assert.equal(JSON.parse(p.messages[1].content).title,item.title);return {response:'Materiales magnéticos'};});
assert.equal(calls,1);assert.equal(entry.titleEs,'Materiales magnéticos');assert.equal(entry.originalTitle,item.title);assert.equal(entry.reviewed,false);assert.equal(entry.translationAuthorized,false);assert.equal(entry.summaryEs,'');assert.equal(editorialFor(item,[entry]),null);
await assert.rejects(draft(item,async()=>({response:''})));await assert.rejects(draft(item,async()=>({response:'a'.repeat(501)})));await assert.rejects(draft(item,async()=>{throw Error('offline')}));await assert.rejects(draft(null,async()=>{throw Error('should not run')}));console.log('Radar AI: pruebas simuladas superadas');
