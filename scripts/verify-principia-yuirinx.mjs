// Usage: node scripts/verify-principia-yuirinx.mjs /path/to/node_modules/@blcklab/yuirinx
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const root=resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot=process.argv[2];
if (!packageRoot) throw new Error('Pass the extracted or installed @blcklab/yuirinx@0.1.4 package directory.');
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const meta=await read(resolve(packageRoot,'package.json'));
assert.equal(meta.name,'@blcklab/yuirinx');assert.equal(meta.version,'0.1.4');
const manifest=await read(resolve(root,'.principia/playground.json'));
const load=async asset=>{assert.equal(asset.version,meta.version);return import(pathToFileURL(resolve(packageRoot,asset.path)).href);};
let examples=0, checks=0;
for(const plugin of manifest.plugins){
  const module=await load(plugin.asset);
  const imports=Object.fromEntries(await Promise.all(plugin.imports.map(async i=>[i.id,await load(i.asset)])));
  const themes=['yuirinxNoir','yuirinxPearl','yuirinxAurora'].map(k=>imports.themes[k]);
  assert.ok(themes.every(t=>t?.id),'Missing theme export');
  const grammars=plugin.imports.filter(i=>i.id!=='themes').map(i=>{const g=Object.values(imports[i.id]).find(g=>g&&typeof g==='object'&&g.states&&typeof g.id==='string');assert.ok(g,'Missing grammar: '+i.id);return g;});
  const engine=module.createHighlighter({languages:grammars,themes});
  for(const item of plugin.examples){
    const dir=resolve(root,plugin.examplesRoot,item.id);
    const source=await readFile(resolve(dir,'main.js'),'utf8');
    const config=JSON.parse(source.match(/const config = (.+);\r?\n/)[1]);
    for(const [lang,code] of Object.entries(config.samples)){
      if(lang==='orbit-script')continue;
      if(lang!=='unknown-language')assert.ok(engine.hasLanguage(lang),'Unregistered sample: '+lang);
      assert.equal(engine.tokenize(code,lang).map(t=>t.value).join(''),code);
      for(const theme of themes){for(const mode of ['inline','classes']){assert.equal(typeof engine.highlight(code,{lang,theme,mode,fallback:'color-lines'}),'string');checks++;}assert.ok(module.themeToCss(theme).length>0);}
    }
    examples++;
  }
  console.log('Verified',plugin.id,grammars.map(g=>g.id).join(', '));
}
console.log(`Published package preflight passed: ${examples} examples, ${checks} render checks. Browser integration still needs live acceptance.`);
