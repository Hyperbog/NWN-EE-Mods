import { analyzeContactLog } from './contact.mjs';
function fixtures(analyze) {
    const out=[];const check=(name,f)=>{if(!f())throw Error("FAIL "+name);out.push(name);};
    const row=(event,phase="keyboard_preflight",extra={})=>({scope:1,phase,event,a:"141.74,44.1,4.2",b:"141.74,44.1,4.2",space:0,radius:0,height:0,creatures:0,result:0,count:1,cursor_at_start:"True",has_path:"True",driving:1,server:0,correction:0,...extra});
    const query=(result,phase="keyboard_preflight",extra={})=>row("query",phase,{a:"141.74,44.1,4.2",b:"141.74,44,4.2",space:.3,radius:.3,height:2,creatures:1,result,...extra});
    const pre=(result=1)=>[row("begin"),row("request","keyboard_preflight",{a:"0,-0.1,0"}),query(result),row(result===1?"preflight_allowed":"preflight_refused")];
    const walk=(result=0)=>[row("begin","walk_prepare",{count:2,cursor_at_start:"False"}),row("local_ground","walk_prepare"),row("prepared","walk_prepare"),row("native_return","walk_prepare",{count:2}),row("after_restore","walk_prepare"),query(result,"desired_step"),row(result===1?"accepted":"rollback","desired_step")];
    const log=(rs,drop=0)=>["noise","[wcs-contact] BEGIN frequency=1000 start=90071992547409930 player=7 area=8 records="+rs.length+" dropped="+drop,...rs.map((r,i)=>"[cx] [wcs-contact] seq="+i+" tick="+(90071992547409930n+BigInt(i))+" "+Object.entries(r).map(([k,v])=>k+"="+v).join(" ")),"[wcs-contact] END records="+rs.length+" dropped="+drop].join("\r\n");
    const match={schema:1,source:"4660ddaff7765d5f91cd122daf5b96abcd883884",areaResref:"thepeninsula",area:8,player:7,start:"90071992547409930",modelSha256:"02d6f622237b2bf591afb27c9eaa5f6110dd8c8b124597bdc6fa5bc9df39633d",saveSha256:"dec83f6261b4d9a11624116c493c02d25691e6713de6ad3397496e8653d4edb1",tile:{x:14,y:4,id:16,orientation:3,height:1},effectivePlacementVerified:true,evidence:"synthetic fixture only"};
    const run=(rs,m)=>analyze(log(rs),m),s=(rs,m)=>run(rs,m).scopes[0];
    check("accepted preflight",()=>s(pre()).status==="preflight_allowed");
    check("refused raw native result",()=>s(pre(-7)).observations[2].result===-7&&s(pre(-7)).observations[2].guardVerdict==="rejected_by_guard");
    check("rollback and pre/post waypoint counts",()=>s(walk()).status==="rollback"&&s(walk()).observations[0].count===2);
    check("accepted step",()=>s(walk(1)).status==="accepted");
    check("no post query with preparation query",()=>{let x=walk().slice(0,5);x.splice(2,0,query(1,"walk_prepare"));x.push(row("no_post_step_query","walk_prepare"));return s(x).status==="no_post_step_query"&&s(x).postQueryCount===0&&s(x).queryCount===1;});
    check("server takeover",()=>s([...walk().slice(0,5),row("server_takeover_no_query","walk_prepare")]).status==="server_takeover_no_query");
    check("identity changed unknown",()=>s([...walk().slice(0,3),row("identity_changed","walk_prepare")]).status==="unknown");
    check("cutoff scope unknown despite valid framing",()=>run(pre().slice(0,3)).reason==="unknown_scope");
    check("missing footer",()=>analyze(log(pre()).split("\r\n").slice(0,-1).join("\n")).reason==="incomplete_capture");
    check("dropped records",()=>analyze(log(pre(),1)).reason==="incomplete_capture");
    check("sequence gap",()=>analyze(log(pre()).replace("seq=2","seq=3")).reason==="sequence_gap");
    check("multiple captures",()=>analyze(log(pre())+"\n"+log(pre())).reason==="multiple_or_misordered_capture");
    check("malformed numeric",()=>analyze(log(pre()).replace("radius=0.3","radius=bad")).reason==="invalid_float");
    check("nonfinite raw preserved",()=>{let x=pre();x[2].radius="NaN";let q=s(x);return q.status==="unknown"&&q.observations[2].raw.radius==="NaN";});
    check("fail-open no query not clear",()=>{let x=pre();x[2]=row("invalid_probe_no_query");return s(x).status==="unknown"&&s(x).queryCount===0;});
    check("contradictory rollback",()=>{let x=walk(1);x.at(-1).event="rollback";return s(x).status==="unknown";});
    check("zero-radius distinct",()=>{let x=walk(1);x[5]={...x[5],radius:0,creatures:0};return s(x).observations[5].radius===0&&s(x).status==="accepted";});
    check("no default placement",()=>s(pre()).observations[2].clearance===null);
    check("matched finite clearance and direction",()=>{let q=s(pre(),match);return q.requestedDirection==="toward_nonwalkable"&&Math.abs(q.observations[2].clearance.from-.1)<1e-9;});
    check("outward requested",()=>{let x=pre(0);x[1].a="0,0.1,0";return s(x,match).requestedDirection==="toward_walkable";});
    check("mismatched capture identity",()=>run(pre(),{...match,area:9}).placement==="unmatched");
    check("outside finite edge",()=>{let x=pre();x[0].a="144,44.1,4.2";return s(x,match).requestedDirection==="unknown";});
    check("wrong height",()=>{let x=pre();x[2].a="141.74,44.1,5";return s(x,match).observations[2].clearance.from===null;});
    check("unverified effective placement",()=>run(pre(),{...match,effectivePlacementVerified:false}).placement==="unmatched");
    check("independent scopes not paired",()=>{let x=[...pre(),...walk().map(q=>({...q,scope:2}))];return run(x).scopes.length===2;});
    check("state result not query verdict",()=>s(walk()).observations[3].guardVerdict===null);
    check("no query explicit",()=>s([...walk().slice(0,5),row("no_post_step_query","walk_prepare")]).queryStatus==="no_query");
    check("outside window",()=>analyze(log(pre()).replace("tick=90071992547409933","tick=90071992547421930")).reason==="outside_capture_window");
    check("desired then actual refusal",()=>{let x=walk(1);x.splice(6,0,query(0,"actual_step"));x[7]=row("rollback","actual_step");return s(x).status==="rollback"&&s(x).postQueryCount===2;});
    check("missing native preflight query",()=>{let x=pre();x.splice(2,1);return s(x).status==="unknown"&&s(x).queryStatus==="unknown";});
    const selected=(rows,dropped=9)=>"[wcs-contact-window] area=thepeninsula contact=90071992547409930 release=0 escape=90071992547409932 omitted=8 rejected=1 identity_changed=False\n"+log(rows,dropped);
    check("selected scopes remain readable when the complete capture is unknown",()=>{
        const result=analyze(selected(pre()));
        return result.reason==="incomplete_capture"&&result.scopes[0].status==="preflight_allowed"&&
            result.window.omitted===8&&result.scopes[0].observations[2].guardVerdict==="accepted_by_guard";
    });
    check("selected window must account for every missing record",()=>analyze(selected(pre(),8)).reason==="inconsistent_window");
    check("selected scope quarantined after identity change",()=>analyze(selected(pre()).replace("identity_changed=False","identity_changed=True")).scopes[0].status==="unknown");
    check("selected scope still requires a terminal event",()=>analyze(selected(pre().slice(0,-1))).scopes[0].status==="unknown");
    check("selected window requires footer",()=>analyze(selected(pre()).split("\r\n").slice(0,-1).join("\r\n")).scopes[0].status==="unknown");
    check("selected escape requires an earlier contact",()=>analyze(selected(pre()).replace("contact=90071992547409930 ","contact=0 ")).reason==="inconsistent_window");
    check("legacy placement cannot attest a selected window",()=>analyze(selected(pre()),match).placement==="unmatched");
    check("render frame stays exact above JS numeric precision",()=>{
        const source=selected(pre()).replace("correction=0", "correction=0 frame=90071992547409939");
        return analyze(source).scopes[0].observations[0].frame==="90071992547409939";
    });
    check("render frame requires retention metadata",()=>{
        const source=log(pre()).replace("correction=0", "correction=0 frame=1");
        return analyze(source).reason==="frame_without_window";
    });
    return out;
}
const results=fixtures(analyzeContactLog);
for(const name of results) console.log('PASS '+name);
console.log('WCS_CONTACT_FIXTURES_PASS '+results.length);
