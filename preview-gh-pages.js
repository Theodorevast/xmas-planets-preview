(() => {
  'use strict';
  const prefix = '/xmas-planets-preview';
  const api = '/mock/api/v1/campaigns/christmas-2026';
  const key = 'xmas_gh_preview_v7_state';
  const native = window.fetch.bind(window);
  const snapshot = native(prefix+'/mock/preview-seed.json').then(r=>r.json());
  const uid = () => crypto.randomUUID();
  const json = (body,status=200) => Response.json(body,{status});
  function asset(value) {
    if(typeof value !== 'string')return value;
    return /^\/(?:models|brand|thumbs|boot|badges|mock\/assets)\//.test(value) ? prefix+value : value;
  }
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
  Object.defineProperty(HTMLImageElement.prototype,'src',{...src,set(v){
    if(typeof v==='string' && /\/mock\/p\/[^/]+\/poster$/.test(v)) v=prefix+'/mock/assets/postcard.jpg';
    src.set.call(this,asset(v));
  }});
  function serve(seed,path,q,method,b){
    let s=JSON.parse(localStorage.getItem(key) || 'null');
    if(!s) s={...structuredClone(seed.state),myWorks:[],imports:{},social:{}};
    s.catalog=seed.state.catalog.length ? seed.state.catalog : seed.fallback.catalog;
    const world = b.world || q.get('world');
    const worlds = Object.keys(seed.works);
    const manifest={...seed.arrival.manifest,open:true,turnstile:null,promotions:{...seed.arrival.manifest.promotions,rewards:true,postBonus:true,replay:true,social:true,official:true}};
    const cycle = s.cycles[world] || 1;
    const exposed=()=>Object.fromEntries(Object.entries(s).filter(([k])=>!['myWorks','imports','social','bonusUsed'].includes(k)));
    const save=(result)=>{localStorage.setItem(key,JSON.stringify(s));return json(result);};
    const work=(r)=>({id:r.id,world:r.world,title:r.asset.title,author:r.asset.author,provider:r.asset.provider,
      mode:r.asset.preview.model?'model':'easel',modelUrl:r.asset.preview.model,image:r.asset.preview.poster,url:r.asset.url,
      answer:r.answer,nickname:r.nickname,note:r.note,featured:false,publishedAt:r.publishedAt});
    const works=w=>[...s.myWorks.filter(r=>r.world===w && r.state==='published' && r.kind!=='social').map(work),...(seed.works[w].items.length?seed.works[w].items:seed.fallback[w] || [])];
    const atlas=()=>{
      const out=structuredClone(seed.arrival.atlas);
      for(const w of worlds){
        const rows=works(w);
        if(seed.fallback[w]?.length && !out[w].stops.some(e=>!e.kind))out[w].stops[0]=seed.fallback[w][0];
        if(!out[w].count && rows.length)Object.assign(out[w],{items:rows,count:rows.length,latest:rows.map(r=>r.id),ranked:rows.map(r=>r.id),display:rows.slice(0,4).map(r=>r.id),bubbles:rows.map(r=>r.image).filter(Boolean)});
      }
      return out;
    };
    const progress=()=>Object.keys(s.cycles).map(w=>({world:w,cycle:s.cycles[w],beacons:s.trails[w]||[],last:s.rounds[w]?.last ?? null}));
    const card=token=>{const r=s.myWorks.find(x=>x.share_token===token && x.state==='published');return r?{...work(r),audience:'author'}:null;};
    if(method==='GET'){
      switch(path){
        case '/fable/arrival': return json({...seed.arrival,manifest,atlas:atlas(),invited:card(q.get('answer')),progress:progress()});
        case '/fable/atlas': return json(atlas());
        case '/fable/session': return json(manifest);
        case '/fable/state': return json(exposed());
        case '/fable/progress': return json(progress());
        case '/fable/counts': return json(Object.fromEntries(worlds.map(w=>[w,works(w).length])));
        case '/fable/community':return json(seed.community.posts?seed.community:{posts:[],next:null});
        case '/fable/results': return json(seed.results);
        case '/my-works':return json(s.myWorks.filter(r=>!world||r.world===world));
        case '/fable/social-ticket':return json({...seed.tickets[world || worlds[0]],...(s.social[world]||{}),used:!!s.bonusUsed,eligible:Object.values(s.social).some(t=>t.eligible)});
        case '/fable/roam': {
          const rows=seed.roam[world]?.items || [];
          return json({items:(rows.length?rows:works(world)).filter(r=>!q.getAll('exclude').includes(r.id))});
        }
        case '/works':case '/fable/works':{
          let rows=(world?[world]:worlds).flatMap(works);
          if(q.get('sort')==='featured')rows=rows.filter(r=>r.featured);
          if(q.get('sort')==='random')rows=rows.map(r=>[Math.random(),r]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
          if(q.get('sort')==='newest')rows.sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
          const limit=Number(q.get('limit'))||10,start=((Number(q.get('page'))||1)-1)*limit;
          return json({items:rows.slice(start,start+limit),hasMore:start+limit<rows.length});
        }
      }
      if(path.startsWith('/receipts/'))return json(s.myWorks.find(r=>r.id===path.split('/').pop())||{});
      if(path.startsWith('/fable/card/'))return json(card(path.split('/').pop()));
    }
    if(method==='POST'){
      if(path.startsWith('/diagnostics'))return new Response(null,{status:204});
      if(['/fable/visit','/fable/round','/fable/restart','/fable/beacon'].includes(path)){
        if(!worlds.includes(world) || (b.cycle && b.cycle!==cycle))return json({message:'Reopen your current trail.'},409);
        s.cycles[world]=cycle;
        s.trails[world]??=[];
      }
      switch(path){
        case '/fable/beacon':case '/fable/visit':
          if(![0,1,2,3].includes(b.beacon))return json({message:'Unknown gift'},422);
          if(!s.trails[world].includes(b.beacon))s.trails[world].push(b.beacon);
          s.firstWorld??=world;
          return save({ok:true,recorded:true});
        case '/fable/restart':
          s.cycles[world]++;s.trails[world]=[];return save(exposed());
        case '/fable/social-spin':case '/fable/round':{
          const bonus=path.endsWith('social-spin');
          if(bonus?s.bonusUsed:s.rounds[world]?.last===cycle)return json(exposed());
          if(bonus?!Object.values(s.social).some(t=>t.eligible):s.trails[world].length!==4)return json({message:'Finish the trail or bonus entry first.'},409);
          const gift=s.catalog[Math.floor(Math.random()*s.catalog.length)];
          const award={...gift,resultId:uid(),heldUntil:new Date(Date.now()+1800000).toISOString(),claimed:false,expired:false,deliveryStatus:null,emailHint:null,canEditContact:true};
          s.gifts.push(award);
          if(bonus){s.socialOutcome=award;s.bonusUsed=true;}
          else {s.rounds[world]={last:cycle,stamp:world,outcome:award};if(!s.stamps.includes(world))s.stamps.push(world);s.spun=true;}
          return save(exposed());
        }
        case '/fable/register':{
          const award=s.gifts.find(g=>b.resultId?g.resultId===b.resultId:g.brand===b.brand);
          if(award)award.claimed=true;
          return save(exposed());
        }
        case '/imports':case '/uploads':{
          const row=seed.fallback[world || 'lost']?.[0] || works('lost')[0], id=uid();
          const item={importId:id,title:'Preview model',author:'Local preview',provider:b.provider||'tripo',url:/^https?:\/\//i.test(b.url||'')?b.url:'',preview:{model:row?.modelUrl||null,poster:row?.image||null}};
          s.imports[id]=item;return save(item);
        }
        case '/submissions':{
          const prior=s.myWorks.find(r=>r.id===b.editId || r.key===b.key);
          const row={...prior,id:prior?.id||uid(),key:b.key,world,answer:b.answer,note:b.note,nickname:b.nickname,share_token:prior?.share_token||uid(),
            edit_version:(prior?.edit_version||0)+1,state:'published',asset:s.imports[b.importId]||prior?.asset,entries:[],contacts:{},publishedAt:new Date().toISOString()};
          s.myWorks=[row,...s.myWorks.filter(r=>r.id!==row.id)];return save({id:row.id,state:row.state,share:row,entered:false});
        }
        case '/withdraw':{const row=s.myWorks.find(r=>r.id===b.id);if(row)row.state='withdrawn';return save({ok:true});}
        case '/fable/social-intent':case '/fable/social-link':{
          const t=s.social[world]??={submitted:false,eligible:false,draft:{id:uid(),url:'',email:'',share:null,locked:false}};
          if(b.url){t.draft.url=b.url;t.eligible=t.submitted=true;}
          const row={world,id:t.draft.id,kind:'social',answer:'Holiday moment',state:'pending',linked:!!t.draft.url,share_blocked:false};
          s.myWorks=[row,...s.myWorks.filter(r=>r.id!==row.id)];
          return save({id:row.id,share:null,entered:t.submitted,manual:t.submitted});
        }
        case '/fable/model-social-link': return json({ok:true});
      }
    }
    return json({message:'Unsupported preview endpoint '+path},501);
  }
  window.fetch=async(input,init)=>{
    const req=input instanceof Request?input:null;
    const url=new URL(req?.url || input, location.href);
    if(url.origin!==location.origin)return native(input,init);
    const path=url.pathname.replace(/^\/xmas-planets-preview(?=\/|$)/,'');
    if(path.startsWith(api+'/')){
      const request=new Request(req || url,init);
      const body=request.method==='POST' && request.headers.get('content-type')?.includes('application/json')?await request.json():{};
      const seed=await snapshot;
      const run=()=>serve(seed,path.slice(api.length),url.searchParams,request.method,body);
      return request.method==='POST' && navigator.locks ? navigator.locks.request(key,run) : run();
    }
    if(/^\/mock\/p\/[^/]+\/poster$/.test(path))return native(prefix+'/mock/assets/postcard.jpg',init);
    const adjusted=asset(url.pathname);
    if(adjusted!==url.pathname){url.pathname=adjusted;return native(req?new Request(url,req):url,init);}
    return native(input,init);
  };
})();
