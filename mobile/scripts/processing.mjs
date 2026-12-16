import {readFileSync} from 'node:fs';
const storeUpload=readFileSync('ios-request.txt','utf8').trim()==='store-1.0';
// Query both builds. Only the current internal build may join the existing Flowy group.
import {sign} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
const {ASC_KEY_ID, ASC_ISSUER_ID, ASC_PRIVATE_KEY, GITHUB_RUN_NUMBER, GITHUB_RUN_ATTEMPT}=process.env;
const version=GITHUB_RUN_NUMBER+'.'+GITHUB_RUN_ATTEMPT;
const base='https://api.appstoreconnect.apple.com/v1/';
const encode=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
async function request(resource,query={},bodyData) {
  const now=Math.floor(Date.now()/1000);
  const body=encode({alg:'ES256',kid:ASC_KEY_ID,typ:'JWT'})+'.'+encode({
    iss:ASC_ISSUER_ID,iat:now-5,exp:now+120,aud:'appstoreconnect-v1'
  });
  const signature=sign('sha256',Buffer.from(body),{key:ASC_PRIVATE_KEY,dsaEncoding:'ieee-p1363'}).toString('base64url');
  const res=await fetch(base+resource+'?'+new URLSearchParams(query),{
    method:bodyData?'POST':'GET',
    headers:{Authorization:'Bearer '+body+'.'+signature,'Content-Type':'application/json'},
    body:bodyData?JSON.stringify(bodyData):undefined,
    redirect:'error',signal:AbortSignal.timeout(10000)
  });
  if(!res.ok)throw Error('Apple HTTP '+res.status);
  if(res.status===204)return;
  return (await res.json()).data;
}

// Do not print identifiers, raw API responses or credentials.
function status(v){return /^[A-Z_]+$/.test(v||'')?v:'UNKNOWN'}
async function find(app,v){
  const list=await request('builds',{'filter[app]':app.id,'filter[version]':v,
    'fields[builds]':'version,processingState,buildAudienceType'});
  return list.find(b=>b.attributes.version===v);
}
async function beta(b){
  const detail=await request('builds/'+b.id+'/buildBetaDetail',{'fields[buildBetaDetails]':'internalBuildState'});
  return status(detail?.attributes?.internalBuildState);
}
async function memberships(app){
  const groups=await request('apps/'+app.id+'/betaGroups',{'fields[betaGroups]':'isInternalGroup',limit:'100'});
  const result=[];
  for(const g of groups.filter(x=>x.attributes.isInternalGroup===true)){
    const ids=await request('betaGroups/'+g.id+'/relationships/builds',{limit:'100'});
    result.push({id:g.id,has:b=>!!b&&ids.some(x=>x.id===b.id)});
  }
  return result;
}
async function check(){
  const apps=await request('apps',{'filter[bundleId]':'com.canart99.flow','fields[apps]':'bundleId'});
  const app=apps.find(a=>a.attributes.bundleId==='com.canart99.flow');
  if(!app||!/^\d+\.\d+$/.test(version))throw Error();
  try{
    const prev=await find(app,'7.1');
    const p=prev?status(prev.attributes.processingState):'NOT_LISTED';
    console.log('Flowy 7.1 processing '+p);
    if(p==='VALID'){
      console.log('Flowy 7.1 internal '+await beta(prev));
      console.log('Flowy 7.1 group '+(await memberships(app)).some(g=>g.has(prev)));
    }
  }catch{console.log('Prior build status incomplete')}
  let posted=false,ready=0,last='',failures=0;
  const deadline=Date.now()+16*60000;
  while(Date.now()<deadline){
    try{
      const b=await find(app,version);
      const p=b?status(b.attributes.processingState):'NOT_LISTED';
      if(storeUpload && b){
        const audience=status(b.attributes.buildAudienceType);
        const result='Flowy '+version+' processing '+p+' audience '+audience;
        if(last!==result){console.log(result);last=result}
        if(['FAILED','INVALID'].includes(p)||audience==='INTERNAL_ONLY')break;
        if(p==='VALID'&&audience==='APP_STORE_ELIGIBLE'){
          const train=await request('builds/'+b.id+'/preReleaseVersion');
          console.log('Verified marketing version '+train.attributes.version);
          if(train.attributes.version==='1.0')return;
          break;
        }
        await wait(20000);
        continue;
      }
      const state=p==='VALID'?await beta(b):'WAITING';
      const result='Flowy '+version+' processing '+p+' internal '+state;
      if(last!==result){console.log(result);last=result}
      if(['FAILED','INVALID'].includes(p)||['PROCESSING_EXCEPTION','EXPIRED','MISSING_EXPORT_COMPLIANCE'].includes(state))break;
      if(['IN_BETA_TESTING','READY_FOR_BETA_TESTING'].includes(state)){
        const groups=await memberships(app);
        if(groups.some(g=>g.has(b))){
          if(state==='IN_BETA_TESTING'){
            console.log('Internal group assignment confirmed for Flowy '+version);
            return;
          }
        }else if(!posted&&state==='READY_FOR_BETA_TESTING'&&++ready>=3&&b.attributes.buildAudienceType==='INTERNAL_ONLY'){
          const previous=await find(app,'5.1');
          if(groups.length===1&&groups[0].has(previous)){
            posted=true;
            await request('betaGroups/'+groups[0].id+'/relationships/builds',{},
              {data:[{type:'builds',id:b.id}]});
            console.log('Assigned current build to existing internal group. Checking availability.');
          }
        }
      }
      failures=0;
    }catch(e){
      console.log(/^Apple HTTP \d+$/.test(e.message)?e.message:'Apple status query unavailable');
      if(++failures>=4)break;
    }
    await wait(20000);
  }
  throw Error();
}
check().catch(()=>{
  console.log('::error::Upload succeeded but Apple status is unconfirmed. Check Apple before another upload.');
  process.exitCode=1;
});
