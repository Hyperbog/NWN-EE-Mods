// Read native contact records and optional retention metadata.
export function analyzeContactLog(log, match=null) {
    const unknown=reason=>({status:"unknown",reason,scopes:[]});
    if(typeof log!=="string"||log.length>32*1024*1024) return unknown("input_budget");
    const fields=(s,keys)=>{
        const obj=Object.create(null);
        for(const token of s.trim().split(/\s+/)){
            const m=/^([a-z_]+)=(\S+)$/.exec(token);
            if(!m||!keys.includes(m[1])||Object.hasOwn(obj,m[1]))throw Error("invalid_fields");
            obj[m[1]]=m[2];
        }
        if(keys.some(k=>!Object.hasOwn(obj,k)))throw Error("missing_fields");
        return obj;
    };
    const integer=(v,min,max)=>{
        if(!/^-?\d+$/.test(v)||!Number.isSafeInteger(Number(v))||Number(v)<min||Number(v)>max)throw Error("invalid_integer");
        return Number(v);
    };
    const tick=v=>{if(!/^\d{1,19}$/.test(v)||BigInt(v)>9223372036854775807n)throw Error("invalid_tick");return BigInt(v);};
    const i32=v=>integer(v,-2147483648,2147483647);
    const u32=v=>integer(v,0,4294967295);
    const float=v=>{if(/^(NaN|-?Infinity)$/.test(v))return null;if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)||!Number.isFinite(Number(v)))throw Error("invalid_float");return Number(v);};
    const vec=v=>{const a=v.split(",");if(a.length!==3)throw Error("invalid_vector");return a.map(float);};
    const bool=v=>{if(!["True","False"].includes(v))throw Error("invalid_bool");return v==="True";};
    const states=["begin","prepared","native_return","after_restore","accepted","rollback"];
    const phases=["keyboard_preflight","walk_prepare","desired_step","actual_step"];
    const notes=["request","query","invalid_probe_no_query","preflight_allowed","preflight_refused","local_ground","other_path","identity_changed","server_takeover_no_query","no_post_step_query","state_unavailable"];
    const keys="seq tick scope phase event a b space radius height creatures result count cursor_at_start has_path driving server correction".split(" ");
    let header=null,footer=null,window=null,records=[];
    try {
        for(const line of log.split(/\r?\n/)){
            const windowMarker="[wcs-contact-window]", windowAt=line.indexOf(windowMarker);
            if(windowAt>=0){
                if(window||header||footer)throw Error("duplicate_or_late_window");
                const f=fields(line.slice(windowAt+windowMarker.length),
                    ["area","contact","release","escape","omitted","rejected","identity_changed"]);
                if(f.area!=="thepeninsula")throw Error("invalid_window_area");
                for(const name of ["contact","release","escape"])tick(f[name]);
                window={area:f.area,contact:f.contact,release:f.release,escape:f.escape,
                    omitted:integer(f.omitted,0,2147483647),rejected:integer(f.rejected,0,2147483647),
                    identityChanged:bool(f.identity_changed)};
                continue;
            }
            const marker=line.indexOf("[wcs-contact]");
            if(marker<0)continue;
            const text=line.slice(marker+13).trim();
            if(text.startsWith("BEGIN ")){
                if(header||footer||records.length)throw Error("multiple_or_misordered_capture");
                const f=fields(text.slice(6),"frequency start player area records dropped".split(" "));
                const frequency=tick(f.frequency),start=tick(f.start);
                if(frequency===0n||start===0n)throw Error("invalid_clock");
                header={frequency:f.frequency,start:f.start,player:u32(f.player),area:u32(f.area),records:integer(f.records,0,4096),dropped:integer(f.dropped,0,2147483647)};
            } else if(text.startsWith("END ")){
                if(!header||footer)throw Error("multiple_or_misordered_capture");
                const f=fields(text.slice(4),["records","dropped"]);
                footer={records:integer(f.records,0,4096),dropped:integer(f.dropped,0,2147483647)};
            } else {
                if(!header||footer||records.length>=4096)throw Error("orphan_or_excess_record");
                const hasFrame=/(?:^|\s)frame=/.test(text);
                if(hasFrame&&!window)throw Error("frame_without_window");
                const f=fields(text,hasFrame?[...keys,"frame"]:keys),t=tick(f.tick),start=BigInt(header.start);
                if(hasFrame)tick(f.frame);
                if(integer(f.seq,0,4095)!==records.length)throw Error("sequence_gap");
                if(t<start||t-start>=12n*BigInt(header.frequency))throw Error("outside_capture_window");
                if(!phases.includes(f.phase)||![...states,...notes].includes(f.event))throw Error("unknown_event_or_phase");
                records.push({seq:Number(f.seq),tick:f.tick,...(hasFrame?{frame:f.frame}:{}),scope:integer(f.scope,1,2147483647),phase:f.phase,event:f.event,
                    a:vec(f.a),b:vec(f.b),space:float(f.space),radius:float(f.radius),height:float(f.height),creatures:i32(f.creatures),
                    result:i32(f.result),count:integer(f.count,0,4294967295),cursorAtStart:bool(f.cursor_at_start),hasPath:bool(f.has_path),
                    driving:i32(f.driving),server:i32(f.server),correction:integer(f.correction,0,4294967295),raw:f});
            }
        }
    } catch(e){return unknown(e.message);}
    if(!header)return unknown("missing_begin");
    const framingValid=!!footer&&header.records===records.length&&footer.records===records.length&&header.dropped===footer.dropped;
    if(window){
        const start=BigInt(header.start),end=start+12n*BigInt(header.frequency);
        const contact=BigInt(window.contact),release=BigInt(window.release),escape=BigInt(window.escape);
        if(window.omitted+window.rejected!==header.dropped ||
           [contact,release,escape].some(t=>t!==0n&&(t<start||t>=end)) ||
           [release,escape].some(t=>t!==0n&&(contact===0n||t<contact)) ||
           records.some((row,i)=>i>0&&BigInt(row.tick)<BigInt(records[i-1].tick)))
            return unknown("inconsistent_window");
    }
    const frameComplete=framingValid&&header.dropped===0&&!window?.identityChanged;
    const selectedScopes=!!window&&framingValid&&!window.identityChanged;
    const matched=!window&&match?.schema===1&&match.source==="4660ddaff7765d5f91cd122daf5b96abcd883884"&&
        match.areaResref==="thepeninsula"&&match.area===header.area&&match.player===header.player&&match.start===header.start&&
        match.modelSha256==="02d6f622237b2bf591afb27c9eaa5f6110dd8c8b124597bdc6fa5bc9df39633d"&&
        match.saveSha256==="dec83f6261b4d9a11624116c493c02d25691e6713de6ad3397496e8653d4edb1"&&
        match.tile?.x===14&&match.tile?.y===4&&match.tile?.id===16&&match.tile?.orientation===3&&match.tile?.height===1&&
        match.effectivePlacementVerified===true&&typeof match.evidence==="string"&&match.evidence.trim().length>0;
    const clearance=p=>matched&&p.every(Number.isFinite)&&p[0]>=140&&p[0]<=143.22000003&&Math.abs(p[2]-4.19999981)<=.02
        ?p[1]-44:null;
    const direction=(p,q)=>{
        if(clearance(p)===null||clearance(q)===null)return "unknown";
        const dy=q[1]-p[1];return Math.abs(dy)<=1e-6?"tangent_or_stationary":dy<0?"toward_nonwalkable":"toward_walkable";
    };
    const groups=new Map();
    for(const rec of records){if(!groups.has(rec.scope))groups.set(rec.scope,[]);groups.get(rec.scope).push(rec);}
    const scopes=[];
    for(const [id,rs] of groups){
        const events=rs.map(x=>x.event),first=rs[0],last=rs.at(-1);
        const isPre=first.phase==="keyboard_preflight";
        const expectedTerminal=isPre?["preflight_allowed","preflight_refused"]:["accepted","rollback","identity_changed","server_takeover_no_query","no_post_step_query"];
        const take=(e,phase)=>rs.filter(x=>x.event===e&&(!phase||x.phase===phase));
        const queries=take("query");
        const post=queries.filter(x=>["desired_step","actual_step"].includes(x.phase));
        let shape=first.event==="begin"&&take("begin").length===1&&expectedTerminal.includes(last.event)&&
            rs.filter(x=>expectedTerminal.includes(x.event)).length===1&&rs.every((x,i)=>!i||BigInt(x.tick)>=BigInt(rs[i-1].tick));
        const probe=x=>["query","invalid_probe_no_query"].includes(x.event);
        if(isPre){
            shape=shape&&rs.every(x=>x.phase==="keyboard_preflight")&&events[1]==="request"&&rs.slice(2,-1).every(probe)&&rs.length>=4;
        }else{
            const prepared=events.indexOf("prepared"),native=events.indexOf("native_return"),restored=events.indexOf("after_restore");
            shape=shape&&first.phase==="walk_prepare"&&["local_ground","other_path"].includes(events[1])&&prepared>=2&&
                rs.slice(0,prepared+1).every(x=>x.phase==="walk_prepare")&&rs.slice(2,prepared).every(probe);
            if(last.event==="identity_changed")shape=shape&&prepared===rs.length-2&&last.phase==="walk_prepare";
            else {
                shape=shape&&native===prepared+1&&restored===native+1&&rs[native]?.phase==="walk_prepare"&&rs[restored]?.phase==="walk_prepare"&&
                    rs.slice(restored+1,-1).every(x=>x.event==="query"&&["desired_step","actual_step"].includes(x.phase))&&
                    post.length<=2&&take("query","desired_step").length<=1&&take("query","actual_step").length<=1;
                if(["server_takeover_no_query","no_post_step_query"].includes(last.event))shape=shape&&post.length===0&&last.phase==="walk_prepare";
                else shape=shape&&post.length>0&&last.phase===post.at(-1).phase&&
                    (post.length!==2||(post[0].phase==="desired_step"&&post[0].result===1&&post[1].phase==="actual_step"))&&
                    (last.event==="accepted" ? post.every(x=>x.result===1):post.at(-1).result!==1);
            }
        }
        const validQuery=q=>q.a.every(Number.isFinite)&&q.b.every(Number.isFinite)&&
            [q.space,q.radius,q.height].every(n=>Number.isFinite(n)&&n>=0)&&[0,1].includes(q.creatures)&&
            q.radius===(q.creatures===0?0:q.space);
        const validState=x=>x.a.every(Number.isFinite)&&x.b.every(Number.isFinite)&&(!x.cursorAtStart||x.hasPath);
        const invalid=events.includes("state_unavailable")||events.includes("invalid_probe_no_query")||
            queries.some(q=>!validQuery(q))||rs.some(x=>states.includes(x.event)&&!validState(x))||
            (isPre&&!rs[1]?.a.every(Number.isFinite));
        const usable=(frameComplete||selectedScopes)&&shape&&!invalid&&!events.includes("identity_changed");
        const request=take("request")[0],start=first.event==="begin"?first:null;
        const requestedDirection=usable&&request&&start?direction(start.a,start.a.map((n,i)=>n+request.a[i])):"unknown";
        scopes.push({id,kind:isPre?"keyboard_preflight":"walk",status:!usable?"unknown":last.event,
            reason:!(frameComplete||selectedScopes)?"incomplete_capture":!shape?"incomplete_or_invalid_scope":invalid?"invalid_or_unavailable_observation":events.includes("identity_changed")?"identity_changed":null,
            requestedDirection,queryCount:queries.length,postQueryCount:post.length,
            queryStatus:!usable?"unknown":!queries.length?"no_query":"observed",
            observations:rs.map(x=>({...x,guardVerdict:x.event==="query"&&usable?(x.result===1?"accepted_by_guard":"rejected_by_guard"):null,
                direction:x.event==="query"&&usable?direction(x.a,x.b):null,
                clearance:usable&&matched?(states.includes(x.event)?{actual:clearance(x.a),desired:clearance(x.b)}:x.event==="query"?{from:clearance(x.a),to:clearance(x.b)}:null):null}))});
    }
    return {status:frameComplete&&scopes.length&&scopes.every(x=>x.status!=="unknown")?"observed":"unknown",
        reason:!frameComplete?"incomplete_capture":!scopes.length?"empty_capture":scopes.some(x=>x.status==="unknown")?"unknown_scope":null,
        frameComplete,header,footer,...(window?{window}:{}),placement:matched?"operator_attested_candidate":"unmatched",scopes};
}
