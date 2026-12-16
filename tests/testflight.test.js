import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../mobile/scripts/processing.mjs',import.meta.url),'utf8');
const check=new Function('request','wait','version','console','storeUpload',src.slice(src.indexOf('function status'),src.indexOf('check().catch'))+'return check()');
for(const scenario of ['manual','auto','wrongGroup','external','missing']){
 test('Flowy internal delivery '+scenario,async()=>{
   const writes=[];
   let ticks=0;
   const active=()=>scenario==='auto'||writes.length>0;
   async function api(path,query,body){
     if(body){writes.push([path,body]);return}
     if(path==='apps')return [{id:'a',attributes:{bundleId:'com.canart99.flow'}}];
     if(path==='builds'){
       const v=query['filter[version]'];
       return [{id:v,attributes:{version:v,processingState:'VALID',buildAudienceType:'INTERNAL_ONLY'}}]
     }
     if(path.endsWith('/buildBetaDetail'))return {attributes:{internalBuildState:scenario==='missing'?'MISSING_EXPORT_COMPLIANCE':active()?'IN_BETA_TESTING':'READY_FOR_BETA_TESTING'}};
     if(path.endsWith('/betaGroups'))return [{id:'g',attributes:{isInternalGroup:scenario!=='external'}}];
     if(path.endsWith('/relationships/builds'))return [{id:scenario==='wrongGroup'?'0':'5.1'},{id:active()?'8.1':'0'}];
     throw Error()
   }
   const result=check(api,async()=>{if(++ticks>6)throw Error()},'8.1',{log(){}},false);
   if(['manual','auto'].includes(scenario))await result;
   else await assert.rejects(result);
   assert.deepEqual(writes,scenario==='manual'?[['betaGroups/g/relationships/builds',{data:[{type:'builds',id:'8.1'}]}]]:[]);
 });
}

for(const [audience,marketing,valid] of [
  ['APP_STORE_ELIGIBLE','1.0',true],
  ['INTERNAL_ONLY','1.0',false],
  ['APP_STORE_ELIGIBLE','0.2.1',false]
]){
  test('Flowy store verification '+audience+' '+marketing,async()=>{
    const writes=[];
    async function api(path,query,body){
      if(body)writes.push(path);
      if(path==='apps')return [{id:'a',attributes:{bundleId:'com.canart99.flow'}}];
      if(path==='builds')return query['filter[version]']==='14.1'
        ? [{id:'b',attributes:{version:'14.1',processingState:'VALID',buildAudienceType:audience}}] : [];
      if(path==='builds/b/preReleaseVersion')return {attributes:{version:marketing}};
      throw Error();
    }
    const result=check(api,async()=>{throw Error()},'14.1',{log(){}},true);
    if(valid)await result;
    else await assert.rejects(result);
    assert.deepEqual(writes,[]);
  });
}
