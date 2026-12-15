/* Regression: append() must receive individual DOM nodes, not a field array. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const source = fs.readFileSync(path.join(__dirname,'../assets/js/app.js'),'utf8');
const extract = source.slice(source.indexOf('function sectionEditor('),source.indexOf('function identityEditor('));
function run(fields,search){
  class Node {
    constructor(type){this.type=type;this.children=[];}
    append(...items){for(const item of items)this.children.push(item instanceof Node?item:String(item));}
  }
  const node=(type)=>new Node(type);
  const s={title:'Personal details',kind:'identity',fields,images:[]};
  const p={sections:[s],style:{}};
  const CATALOG={sections:{identity:[]},statuses:[]};
  const t=x=>x, loc=x=>x;
  const el=(tag)=>node(tag), tools=()=>node('tools'), title=()=>node('title'), btn=()=>node('button'), group=()=>node('group'), inp=()=>node('input'), text=()=>node('input'), chk=()=>node('check'), sel=()=>node('select'), colorInput=()=>node('color'), imageList=()=>node('images'), select=()=>node('select');
  const fieldEditor=(f,s,i)=>Object.assign(node('field'),{label:f.label,index:i});
  const result=eval(extract+';sectionEditor(s)');
  return result.children;
}
const fields=[{label:'Name',value:'Samira'},{label:'Nationality',value:'Carbombya'},{label:'Rank',value:'Marshal'}];
test('all fields are rendered as separate elements, not object text',()=>{
  const out=run(fields,'');
  assert.deepEqual(out.filter(x=>x.type==='field').map(x=>x.index),[0,1,2]);
  assert.ok(out.every(x=>typeof x!=='string'));
});
test('search preserves the original field index',()=>{
  const out=run(fields,'carbombya');
  assert.deepEqual(out.filter(x=>x.type==='field').map(x=>x.index),[1]);
  assert.ok(out.every(x=>typeof x!=='string'));
});
test('empty and unmatched fields do not append null or array text',()=>{
  for(const out of [run([],''),run(fields,'no match')]){
    assert.equal(out.filter(x=>x.type==='field').length,0);
    assert.ok(out.every(x=>typeof x!=='string'));
  }
});
