const fs=require('fs'), vm=require('vm'),assert=require('assert');const root=require('path').resolve(__dirname,'..');const source=f=>fs.readFileSync(root+'/assets/js/'+f+'.js','utf8');let count=0;
for(const lang of ['en','pt','es','fr','ru']){
 const context=vm.createContext({window:{},document:{documentElement:{lang}},crypto:require('crypto').webcrypto,Intl,URL,console});
 vm.runInContext(source('catalog')+'\nconst CATALOG=window.CATALOG;\n'+source('locales')+'\n'+source('model'),context);
 const run=x=>vm.runInContext(x,context);
 assert.equal(run('CATALOG.roles.reduce((a,b)=>a+b.roles.length,0)'),256);
 assert.equal(run("ageYears('2000-02-03','2026-02-02')"),25);
 assert.equal(run("daysBetween('2020-01-01','2020-02-01')"),31);
 assert.equal(run("dateUTC('2020-02-31')"),null);
 assert.equal(run("safeURL('javascript:alert(1)')"),'');
 assert.equal(run("safeURL('data:image/svg+xml;base64,AAAA',true)"),'');
 assert.equal(run("normalizeProject({...project(),title:'שלום العربية'}).title"),'שלום العربية');
 assert.throws(()=>run('normalizeProject({schemaVersion:0})'));
 const d=run('JSON.stringify({strings,names})');fs.writeFileSync(root+'/locales/'+lang+'.json',JSON.stringify(JSON.parse(d),null,2));
 let app=source('app'),snippet=app.slice(app.indexOf('const demoRoles='),app.indexOf('function openProject'));
 run(snippet);for(let i=0;i<20;i++){let demo=JSON.parse(run('JSON.stringify(demo('+i+'))'));assert(demo.sections.length>=2);if(lang==='en')fs.writeFileSync(root+'/examples/'+String(i+1).padStart(2,'0')+'-'+demo.name.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.json',JSON.stringify(demo,null,2));}
 count+=8;
}console.log('PASS: '+count+' model assertions across five locales; 20 example projects generated.');
