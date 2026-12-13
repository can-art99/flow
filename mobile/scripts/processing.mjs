// Read-only check for the single build uploaded by this job. Do not log Apple responses.
import {sign} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
const {ASC_KEY_ID, ASC_ISSUER_ID, ASC_PRIVATE_KEY, GITHUB_RUN_NUMBER, GITHUB_RUN_ATTEMPT}=process.env;
const version=GITHUB_RUN_NUMBER+'.'+GITHUB_RUN_ATTEMPT;
const base='https://api.appstoreconnect.apple.com/v1/';
const encode=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
async function get(resource,query) {
  const now=Math.floor(Date.now()/1000);
  const body=encode({alg:'ES256',kid:ASC_KEY_ID,typ:'JWT'})+'.'+encode({
    iss:ASC_ISSUER_ID,iat:now-5,exp:now+120,aud:'appstoreconnect-v1'
  });
  const signature=sign('sha256',Buffer.from(body),{key:ASC_PRIVATE_KEY,dsaEncoding:'ieee-p1363'}).toString('base64url');
  const res=await fetch(base+resource+'?'+new URLSearchParams(query),{
    headers:{Authorization:'Bearer '+body+'.'+signature},
    redirect:'error',signal:AbortSignal.timeout(10000)
  });
  if(!res.ok)throw Error('Apple status unavailable');
  return (await res.json()).data;
}
async function check(){
  const apps=await get('apps',{'filter[bundleId]':'com.canart99.flow','fields[apps]':'bundleId'});
  const app=apps.find(a=>a.attributes.bundleId==='com.canart99.flow');
  if(!app)throw Error('Missing app');
  for(let attempt=0;attempt<24;attempt++){
    const builds=await get('builds',{'filter[app]':app.id,'filter[version]':version,
      'fields[builds]':'version,processingState,buildAudienceType'});
    const build=builds.find(b=>b.attributes.version===version)?.attributes;
    if(build?.processingState==='VALID'){
      console.log('Apple processing complete for Flowy build '+version);
      if(build.buildAudienceType==='INTERNAL_ONLY')console.log('Internal-only audience confirmed.');
      return;
    }
    if(['FAILED','INVALID'].includes(build?.processingState)){
      console.log('::error::Apple processing rejected this Flowy build. Review App Store Connect.');
      process.exitCode=1;
      return;
    }
    if(!attempt)console.log('Waiting for Apple processing.');
    await wait(20000);
  }
  console.log('::warning::Upload completed. Apple processing not yet confirmed.');
}
check().catch(()=>console.log('::warning::Upload completed. Verify build status in App Store Connect.'));
