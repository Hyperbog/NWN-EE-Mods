import { compareWorldGeometry } from './compare.mjs';

function runFixtures(compare) {
    const results=[];
    const check=(name,fn)=>{if(!fn())throw Error("FAIL "+name);results.push(name);};
    const wall=(x,y0=0,y1=2,z0=0,z1=2)=>[
        {part:"facade",v:[[x,y0,z0],[x,y1,z0],[x,y1,z1]]},
        {part:"facade",v:[[x,y0,z0],[x,y1,z1],[x,y0,z1]]}];
    const fixture=(x=0)=>({schema:1,units:"m",scope:"synthetic:1",
        walkmesh:{scope:"synthetic:1",complete:true,source:"separate",
            vertices:[[0,0,0],[0,2,0],[-1,1,0],[1,1,0]],
            faces:[{v:[0,1,2],walkable:true},{v:[1,0,3],walkable:false}]},
        render:{scope:"synthetic:1",complete:true,triangles:wall(x)}});
    const survey=x=>compare(x);
    const obs=x=>survey(x).boundaries[0].observations;
    check("aligned",()=>obs(fixture()).every(x=>x.status==="aligned"));
    check("inset facade",()=>obs(fixture(-0.2)).every(x=>x.status==="render_inside_walkable"&&Math.abs(x.hits[0].offset+0.2)<1e-8));
    check("outset facade",()=>obs(fixture(0.25)).every(x=>x.status==="render_outside_boundary"&&Math.abs(x.hits[0].offset-0.25)<1e-8));
    check("finite wall outside edge",()=>{let x=fixture();x.render.triangles=wall(0,3,4);return obs(x).every(y=>y.status==="no_sampled_overlap");});
    check("doorway gap",()=>{let x=fixture();x.render.triangles=[...wall(0,0,0.6),...wall(0,1.4,2)];let s=survey(x).boundaries[0];return s.sampledCoverage>0&&s.sampledCoverage<1;});
    check("two surfaces ambiguous",()=>{let x=fixture();x.render.triangles=[...wall(-0.2),...wall(0.2)];return obs(x).every(y=>y.status==="multiple_surfaces");});
    check("shared triangle seam",()=>{let x=fixture();x.config={samples:1,heights:[1]};return obs(x)[0].status==="aligned"&&obs(x)[0].hits.length===2;});
    check("rotated translated world geometry",()=>{let x=fixture(-0.2),rot=([a,b,c])=>[140-b,40+a,4.2+c];x.walkmesh.vertices=x.walkmesh.vertices.map(rot);x.render.triangles=x.render.triangles.map(t=>({...t,v:t.v.map(rot)}));return obs(x).every(y=>Math.abs(y.hits[0].offset+0.2)<1e-8);});
    check("missing mesh",()=>{let x=fixture();x.walkmesh.source="missing";return survey(x).reason==="walkmesh_unavailable";});
    check("embedded mesh",()=>{let x=fixture();x.walkmesh.source="embedded";return survey(x).status==="surveyed";});
    check("empty mesh",()=>{let x=fixture();x.walkmesh.faces=[];return survey(x).reason==="empty_geometry";});
    check("unknown material",()=>{let x=fixture();x.walkmesh.faces[1].walkable=null;return survey(x).status==="unknown";});
    check("both walkable",()=>{let x=fixture();x.walkmesh.faces[1].walkable=true;return survey(x).status==="unknown";});
    check("stale scope",()=>{let x=fixture();x.render.scope="synthetic:2";return survey(x).reason==="scope_mismatch";});
    check("incomplete candidates",()=>{let x=fixture();x.render.complete=false;return survey(x).reason==="incomplete_geometry";});
    check("nonfinite geometry",()=>{let x=fixture();x.walkmesh.vertices[0][0]=Infinity;return survey(x).reason==="invalid_vertex";});
    check("degenerate triangle",()=>{let x=fixture();x.render.triangles[0].v[2]=x.render.triangles[0].v[0];return survey(x).reason==="degenerate_render_triangle";});
    check("floor not a wall",()=>{let x=fixture();x.render.triangles=[{part:"floor",v:[[0,0,0],[1,0,0],[0,2,0]]}];return obs(x).every(y=>y.status==="no_sampled_overlap");});
    check("sloped boundary",()=>{let x=fixture();x.walkmesh.vertices[1][2]=0.2;return obs(x).every(y=>y.status==="aligned");});
    check("outside search band",()=>obs(fixture(0.8)).every(x=>x.status==="no_sampled_overlap"));
    check("unknown exterior edges",()=>survey(fixture()).unresolvedEdges===4);
    check("same-side faces",()=>{let x=fixture();x.walkmesh.vertices[3]=[-0.5,1,0];return survey(x).status==="unknown";});
    check("invalid config",()=>{let x=fixture();x.config={samples:0};return survey(x).reason==="invalid_config";});
    const verticalFixture=(x=0)=>{const f=fixture(x);f.walkmesh.vertices[3]=[0,1,2];return f;};
    check("vertical adjacent wall",()=>{const x=verticalFixture();return survey(x).boundaries[0].kind==="vertical"&&obs(x).every(y=>y.status==="aligned");});
    check("vertical signed inset",()=>obs(verticalFixture(-0.2)).every(y=>y.status==="render_inside_walkable"&&Math.abs(y.hits[0].offset+0.2)<1e-8));
    check("vertical signed outset",()=>obs(verticalFixture(0.2)).every(y=>y.status==="render_outside_boundary"&&Math.abs(y.hits[0].offset-0.2)<1e-8));
    check("vertical reversed winding",()=>{const x=verticalFixture(-0.2);x.walkmesh.faces.forEach(f=>f.v.reverse());return obs(x).every(y=>Math.abs(y.hits[0].offset+0.2)<1e-8);});
    check("vertical sloped walk face",()=>{const x=verticalFixture();x.walkmesh.vertices[1][2]=0.2;x.walkmesh.vertices[2][2]=0.1;return obs(x).every(y=>y.status==="aligned");});
    check("degenerate adjacent face",()=>{const x=verticalFixture();x.walkmesh.vertices[3]=[0,1,0];return survey(x).reason==="degenerate_walk_face";});
    check("same-side nonvertical wall",()=>{const x=verticalFixture();x.walkmesh.vertices[3]=[-0.01,1,2];return survey(x).status==="unknown";});
    check("vertical projected edge undefined",()=>{const x=verticalFixture();x.walkmesh.vertices[1]=[0,0,1];x.walkmesh.vertices[3]=[0,1,2];return survey(x).status==="unknown";});
    check("vertical unknown material",()=>{const x=verticalFixture();x.walkmesh.faces[1].walkable=null;return survey(x).status==="unknown";});
    check("vertical finite gap",()=>{const x=verticalFixture();x.render.triangles=wall(0,3,4);return obs(x).every(y=>y.status==="no_sampled_overlap");});
    return results;
}

const results=runFixtures(compareWorldGeometry);
for (const name of results) console.log('PASS '+name);
console.log('WCS_FIXTURES_PASS '+results.length);
