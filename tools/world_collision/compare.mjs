// WCS-1B: offline-only finite wall / walkmesh boundary survey.
// No game dependencies or physical collision decisions.
export function compareWorldGeometry(input) {
    // Survey only. Metres, world coordinates, Z up. Never authorizes movement.
    const eps = 1e-8;
    const sub = (a,b) => a.map((x,i)=>x-b[i]);
    const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
    const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const norm = a => Math.hypot(...a);
    const point = a => Array.isArray(a)&&a.length===3&&a.every(x=>typeof x==="number"&&Number.isFinite(x)&&Math.abs(x)<=1e6);
    const unknown = reason => ({status:"unknown",reason,boundaries:[]});
    if (!input || input.schema!==1 || input.units!=="m" || !input.scope ||
        typeof input.scope!=="string" || !input.walkmesh || !input.render)
        return unknown("invalid_contract");
    const w=input.walkmesh, r=input.render;
    if (w.scope!==input.scope || r.scope!==input.scope) return unknown("scope_mismatch");
    if (w.complete!==true || r.complete!==true) return unknown("incomplete_geometry");
    if (!["embedded","separate"].includes(w.source)) return unknown("walkmesh_unavailable");
    if (!Array.isArray(w.vertices)||!Array.isArray(w.faces)||!Array.isArray(r.triangles)||
        !w.faces.length||!r.triangles.length) return unknown("empty_geometry");
    if (w.vertices.length>100000||w.faces.length>50000||r.triangles.length>50000)
        return unknown("geometry_budget");
    if (!w.vertices.every(point)) return unknown("invalid_vertex");
    const cfg=input.config??{};
    const range=cfg.range??0.5, tolerance=cfg.tolerance??0.02;
    const heights=cfg.heights??[0.4,1.0,1.6], samples=cfg.samples??5;
    if (!Number.isFinite(range)||range<=0||range>2||
        !Number.isFinite(tolerance)||tolerance<0||tolerance>=range||
        !Array.isArray(heights)||!heights.length||heights.length>8||
        !heights.every(h=>Number.isFinite(h)&&h>0&&h<=4)||
        !Number.isInteger(samples)||samples<1||samples>25)
        return unknown("invalid_config");
    const edges=new Map();
    for (let i=0;i<w.faces.length;i++) {
        const f=w.faces[i], ids=f?.v;
        if (!Array.isArray(ids)||ids.length!==3||new Set(ids).size!==3||
            !ids.every(v=>Number.isInteger(v)&&v>=0&&v<w.vertices.length)||
            ![true,false,null].includes(f.walkable))
            return unknown("invalid_walk_face");
        const [a,b,c]=ids.map(v=>w.vertices[v]);
        if (norm(cross(sub(b,a),sub(c,a)))<=eps) return unknown("degenerate_walk_face");
        for(let j=0;j<3;j++){
            const u=ids[j],v=ids[(j+1)%3],third=ids[(j+2)%3];
            const key=u<v?`${u}:${v}`:`${v}:${u}`;
            if(!edges.has(key)) edges.set(key,[]);
            edges.get(key).push({face:i,u,v,third,walkable:f.walkable});
        }
    }
    const triangles=[];
    for(let i=0;i<r.triangles.length;i++){
        const t=r.triangles[i];
        if(!t||typeof t.part!=="string"||!t.part||
            !Array.isArray(t.v)||t.v.length!==3||!t.v.every(point))
            return unknown("invalid_render_triangle");
        const [a,b,c]=t.v, ab=sub(b,a), ac=sub(c,a), n=cross(ab,ac), length=norm(n);
        if(length<=eps) return unknown("degenerate_render_triangle");
        // Restrict the first survey to wall-like triangles; exclude floor/roof slopes.
        if(Math.abs(n[2])/length<=0.25)
            triangles.push({i,part:t.part,a,ab,ac});
    }
    const boundaryEdges=[];
    let unresolved=0, interior=0;
    for(const list of edges.values()){
        if(list.length!==2||list.some(x=>x.walkable===null)){unresolved++;continue;}
        if(list[0].walkable===list[1].walkable){interior++;continue;}
        const walk=list.find(x=>x.walkable), blocked=list.find(x=>!x.walkable);
        const a=w.vertices[walk.u], b=w.vertices[walk.v], delta=sub(b,a);
        const length=Math.hypot(delta[0],delta[1]);
        if(length<=eps){unresolved++;continue;}
        const n=[-delta[1]/length,delta[0]/length,0];
        const side=dot(n,sub(w.vertices[walk.third],a));
        const blockedDelta=sub(w.vertices[blocked.third],a);
        const other=dot(n,blockedDelta);
        const blockedNormal=cross(delta,blockedDelta);
        // A vertical adjoining face projects onto the shared XY edge, not its far side.
        // Require both a vertical plane and near-collinear projection; winding is irrelevant.
        const vertical=Math.abs(blockedNormal[2])/norm(blockedNormal)<=1e-6 &&
            Math.abs(other)<=1e-6*Math.max(1,norm(blockedDelta));
        if(Math.abs(side)<=eps||(!vertical&&(Math.abs(other)<=eps||side*other>=0))){unresolved++;continue;}
        const outward=n.map(x=>side>0?-x:x);
        boundaryEdges.push({walk,blocked,a,delta,outward,kind:vertical?"vertical":"opposite_side"});
    }
    if(boundaryEdges.length*samples*heights.length*Math.max(1,triangles.length)>2e6)
        return unknown("comparison_budget");
    const boundaries=[];
    for(const {walk,blocked,a,delta,outward,kind} of boundaryEdges){
        const observations=[];
        for(let j=0;j<samples;j++) for(const height of heights){
            const fraction=(j+0.5)/samples;
            const p=a.map((x,i)=>x+delta[i]*fraction+(i===2?height:0));
            const hits=[];
            for(const t of triangles){
                // Two-sided finite triangle intersection on signed horizontal segment.
                const h=cross(outward,t.ac), det=dot(t.ab,h);
                if(Math.abs(det)<=eps) continue;
                const s=sub(p,t.a), u=dot(s,h)/det;
                if(u< -eps||u>1+eps) continue;
                const q=cross(s,t.ab), v=dot(outward,q)/det;
                if(v< -eps||u+v>1+eps) continue;
                const offset=dot(t.ac,q)/det;
                if(offset< -range-eps||offset>range+eps) continue;
                hits.push({part:t.part,triangle:t.i,offset});
            }
            hits.sort((x,y)=>Math.abs(x.offset)-Math.abs(y.offset)||x.triangle-y.triangle);
            const distinct=hits.filter((x,i)=>!hits.slice(0,i).some(y=>Math.abs(y.offset-x.offset)<=eps));
            const status=!hits.length?"no_sampled_overlap":distinct.length>1?"multiple_surfaces":
                Math.abs(hits[0].offset)<=tolerance?"aligned":hits[0].offset<0?"render_inside_walkable":"render_outside_boundary";
            observations.push({fraction,height,status,hits});
        }
        const matched=observations.filter(x=>x.hits.length>0).length;
        boundaries.push({edge:[walk.u,walk.v],walkFace:walk.face,nonwalkFace:blocked.face,kind,
            sampledCoverage:matched/observations.length,observations});
    }
    return {status:boundaries.length?"surveyed":"unknown",reason:boundaries.length?null:"no_classified_boundary",
        scope:input.scope,config:{range,tolerance,heights,samples},unresolvedEdges:unresolved,interiorEdges:interior,boundaries};
}
