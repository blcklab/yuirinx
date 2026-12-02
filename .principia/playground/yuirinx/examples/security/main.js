
// All highlighting, tokenization and CSS generation use the actual pinned Yuirinx module.
export function run({ module, imports }) {
  const config = {"title": "Escaping Lab", "kind": "security", "description": "Verify literal source remains text rather than executable HTML.", "languages": ["typescript", "javascript", "json", "html", "css", "python", "rust"], "defaultLanguage": "plaintext", "samples": {"typescript": "// A small orbit simulation\ninterface Orbit { radius: number; period: number }\n\nconst TAU = Math.PI * 2;\n\nexport function position(orbit: Orbit, time: number) {\n  const angle = TAU * time / orbit.period;\n  return {\n    x: Math.cos(angle) * orbit.radius,\n    y: Math.sin(angle) * orbit.radius,\n  };\n}\n\nconst earth: Orbit = { radius: 1, period: 365.25 };\nconsole.log(position(earth, 42));", "javascript": "// An isolated event stream\nconst listeners = new Set();\nexport const subscribe = (fn) => {\n  listeners.add(fn);\n  return () => listeners.delete(fn);\n};\n\nexport function emit(value) {\n  for (const listener of listeners) listener(value);\n}\nsubscribe(value => console.log(value));\nemit({ status: \"ready\", count: 42 });", "json": "{\n  \"name\": \"yuirinx\",\n  \"version\": \"0.1.4\",\n  \"features\": [\"syntax\", \"themes\", \"tokens\"],\n  \"dependencies\": {},\n  \"enabled\": true,\n  \"limit\": 1024,\n  \"fallback\": null\n}", "html": "<article class=\"observatory\">\n  <header><h1>Night sky</h1></header>\n  <p>Explore the visible universe.</p>\n  <button type=\"button\">Begin</button>\n</article>", "css": ".observatory {\n  display: grid;\n  gap: 1rem;\n  color: #e0e7ff;\n  background: #101820;\n  border-radius: 12px;\n}\n.observatory:hover {\n  transform: translateY(-2px);\n}", "python": "from math import sin, cos, tau\n\ndef orbit(radius: float, phase: float):\n    \"\"\"Return a two-dimensional position.\"\"\"\n    return (radius * cos(phase * tau),\n            radius * sin(phase * tau))\n\nfor step in range(8):\n    print(orbit(1.0, step / 8))", "rust": "#[derive(Debug)]\nstruct Point { x: f64, y: f64 }\n\nfn orbit(radius: f64, angle: f64) -> Point {\n    Point { x: radius * angle.cos(),\n            y: radius * angle.sin() }\n}\n\nfn main() {\n    println!(\"{:?}\", orbit(1.0, 0.5));\n}", "plaintext": "Not every document needs a grammar.\nSymbols remain literal: <tag> & \"quotes\".\nChoose an unsupported language to try color flow.", "unknown-language": "orbit Earth {\n  period = 365.25\n  radius = 1.0\n  emit position\n}\n\n# Unregistered syntax, deterministic color flow.", "orbit-script": "# A tiny custom grammar\nlet radius = 1.0\norbit Earth {\n  let period = 365.25\n  emit \"position\"\n  if true\n    emit radius * 2\n  end\n}"}, "source": "<script>console.log(\"not executed\")</script>\n<img src=x onerror=\"alert(1)\">\n<iframe src=\"https://example.test\"></iframe>\nconst text = \"<hello> & goodbye\";"};
  const $ = (id) => document.getElementById('yx-' + id);
  const { createHighlighter, themeToCss } = module;
  const themes = ['yuirinxNoir','yuirinxPearl','yuirinxAurora'].map(key => imports.themes[key]);
  if (themes.some(t => !t) || typeof createHighlighter !== 'function') throw new Error('Yuirinx 0.1.4 export contract unavailable.');
  const grammars = config.languages.filter(id => id !== 'plaintext').map(id => {
    const grammar = Object.values(imports[id]).find(g => g && typeof g === 'object' && g.states && typeof g.id === 'string');
    if (!grammar) throw new Error('Missing grammar export: ' + id);
    return grammar;
  });
  const orbitGrammar = {id:'orbit-script', aliases:['orbit'], states:{root:{rules:[
    {type:'comment',pattern:/#[^\r\n]*/}, {type:'string',pattern:/"(?:\\.|[^"\\])*"?/},
    {type:'keyword',pattern:/\b(?:orbit|let|emit|if|end)\b/}, {type:'number',pattern:/\b\d+(?:\.\d+)?\b/},
    {type:'boolean',pattern:/\b(?:true|false)\b/}, {type:'variable',pattern:/\b[A-Za-z_]\w*\b/},
    {type:'operator',pattern:/[=+*\/-]/}, {type:'punctuation',pattern:/[(),{}]/}, {type:'plain',pattern:/\s+/}
  ]}}};
  if (config.kind === 'grammar') grammars.push(orbitGrammar);
  const engine = createHighlighter({languages:grammars,themes});
  const languageIds = [...new Set([...grammars.map(g=>g.id),'plaintext','unknown-language'])];
  const samples = config.samples;
  const custom = {id:'studio-custom',name:'Studio Custom',type:'dark',foreground:'#dbe8ef',background:'#101820',fallbackPalette:['#7cddc8','#a9bdfb','#e6b980','#e9a5ba'],tokens:{comment:{color:'#93a5b5',fontStyle:'italic'},keyword:{color:'#e9a5ba'},string:{color:'#7cddc8'},number:{color:'#e6b980'},type:{color:'#a9bdfb'},function:{color:'#a9bdfb'},operator:{color:'#dbe8ef'},punctuation:{color:'#93a5b5'}}};
  const disposers=[]; let timer; let tab=config.kind==='tokens'?'tokens':config.kind==='render'?'html':'preview';
  const on=(node,event,fn)=>{node.addEventListener(event,fn);disposers.push(()=>node.removeEventListener(event,fn));};
  const style=document.createElement('style');document.head.append(style);
  const text=(id,value)=>{$(id).textContent=String(value);};
  const elem=(tag,content,cls)=>{const e=document.createElement(tag); if(content!==undefined)e.textContent=content;if(cls)e.className=cls;return e;};
  const option=(select,value,label)=>{const o=elem('option',label);o.value=value;select.append(o);};
  const sampleFor=id=>samples[id]??samples[config.defaultLanguage]??'';
  for(const id of languageIds)option($('language'),id,id==='unknown-language'?'Unregistered language':id);
  for(const t of themes)option($('theme'),t.id,t.name??t.id);
  if(config.kind==='custom')option($('theme'),custom.id,custom.name);
  text('title',config.title);text('description',config.description);
  if(config.kind==='themes') $('shell').classList.add('yx-gallery');
  const selectedTheme=()=>themes.find(t=>t.id===$('theme').value)??{...custom,tokens:Object.fromEntries(Object.entries(custom.tokens).map(([k,v])=>[k,{...v}]))};
  function reset(){ $('language').value=languageIds.includes(config.defaultLanguage)?config.defaultLanguage:languageIds[0];$('theme').value=config.kind==='custom'?custom.id:themes[2].id;$('mode').value=config.kind==='render'?'classes':'inline';$('fallback').value=config.kind==='fallback'?'color-lines':'plaintext';$('source').value=config.source??sampleFor($('language').value);render(); }
  function setTab(next){tab=next;for(const key of ['preview','token','html'])$(key+'-tab').setAttribute('aria-pressed',String((key==='token'?'tokens':key)===tab));render();}
  function render(){clearTimeout(timer);const result=$('result'),extra=$('extra');result.replaceChildren();extra.replaceChildren();try{
    const code=$('source').value,lang=$('language').value,theme=selectedTheme(),mode=$('mode').value,fallback=$('fallback').value;
    if(code.length>80000)throw new Error('Source limit: 80,000 UTF-16 units.');
    const t0=performance.now();const html=engine.highlight(code,{lang,theme,mode,fallback});const elapsed=performance.now()-t0;
    const tokens=engine.tokenize(code,lang); const counts=new Map();for(const token of tokens)counts.set(token.type,(counts.get(token.type)??0)+1);
    style.textContent=mode==='classes'?themeToCss(theme):'';
    text('lines',code.split('\n').length);text('count',tokens.length);text('time',elapsed.toFixed(2)+' ms');text('bytes',new TextEncoder().encode(code).length);text('filename',lang+' / '+mode);text('output-title',tab==='tokens'?'TOKEN STREAM':tab==='html'?'GENERATED HTML':'HIGHLIGHTED');
    if(tab==='html'){result.append(elem('pre',html));}
    else if(tab==='tokens'){const table=elem('table',undefined,'yx-table');const head=table.createTHead().insertRow();for(const label of ['TYPE','VALUE','START','END'])head.append(elem('th',label));const body=table.createTBody();for(const token of tokens.slice(0,300)){const row=body.insertRow();for(const value of [token.type,JSON.stringify(token.value),token.start,token.end])row.append(elem('td',String(value)));}result.append(table);if(tokens.length>300)result.append(elem('p','Showing first 300 tokens.'));}
    else if(config.kind==='themes'){const grid=elem('div',undefined,'yx-theme-grid');for(const t of themes){const panel=elem('section');panel.append(elem('h3',t.name??t.id));const preview=elem('div');preview.innerHTML=engine.highlight(code,{lang,theme:t,mode:'inline',fallback});panel.append(preview);grid.append(panel);}result.append(grid);}
    else {result.innerHTML=html;}
    const intact=tokens.map(t=>t.value).join('')===code; text('status',intact?'Source preserved · '+(lang==='unknown-language'?'Fallback active':'Token stream verified'):'Token reconstruction mismatch');
    if(config.kind==='security'){const probe=elem('div');probe.innerHTML=html;const safe=!probe.querySelector('script,img,iframe,object,embed')&&probe.textContent===code;extra.append(elem('span',safe?'PASS · Literal text preserved; no executable elements':'CHECK · Output differs from expected literal source','yx-chip'));}
    else if(config.kind==='performance'){const btn=elem('button','Run 20 iterations');btn.type='button';btn.addEventListener('click',()=>{const source=sampleFor(lang).repeat(20).slice(0,60000);const timings=[];for(let i=0;i<20;i++){const start=performance.now();engine.highlight(source,{lang,theme,mode,fallback});timings.push(performance.now()-start);}timings.sort((a,b)=>a-b);const out=elem('span',source.length+' units · median '+((timings[9]+timings[10])/2).toFixed(2)+' ms · max '+timings[19].toFixed(2)+' ms','yx-chip');extra.replaceChildren(btn,out);});extra.append(btn);}
    else if(config.kind==='custom'){for(const key of ['keyword','string','number','function']){const label=elem('label',key);const input=elem('input');input.type='color';input.value=custom.tokens[key].color;input.addEventListener('change',()=>{custom.tokens[key].color=input.value;$('theme').value=custom.id;render();});label.append(input);extra.append(label);}}
    else {for(const [type,count] of [...counts].sort((a,b)=>b[1]-a[1]).slice(0,7))extra.append(elem('span',type+' · '+count,'yx-chip'));}
  }catch(error){result.replaceChildren(elem('p',String(error.message??error),'yx-error'));text('status','Rendering failed');}}
  on($('source'),'input',()=>{clearTimeout(timer);timer=setTimeout(render,100);});on($('language'),'change',()=>{$('source').value=sampleFor($('language').value);render();});for(const id of ['theme','mode','fallback'])on($(id),'change',render);on($('reset'),'click',()=>{reset();setTab(config.kind==='tokens'?'tokens':config.kind==='render'?'html':'preview');});on($('preview-tab'),'click',()=>setTab('preview'));on($('token-tab'),'click',()=>setTab('tokens'));on($('html-tab'),'click',()=>setTab('html'));reset();setTab(tab);return()=>{clearTimeout(timer);for(const dispose of disposers)dispose();style.remove();$('extra').replaceChildren();};
}

