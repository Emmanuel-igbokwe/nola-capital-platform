import { useState, useMemo, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   NOLA PUBLIC SCHOOLS
   CAPITAL IMPROVEMENTS & FACILITY MEP INTELLIGENCE PLATFORM
   65 Schools · Capital Projects · HVAC · Piping · Structural · DBE
═══════════════════════════════════════════════════════════════════════════ */

// ── RNG ───────────────────────────────────────────────────────────────────
function mkRng(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
}

// ── SCHOOLS ───────────────────────────────────────────────────────────────
const SCHOOLS = [
  { name:"Abramson Sci Academy",         cmo:"Sci Academy",       zone:"Gentilly",       built:1962 },
  { name:"Akili Academy",                cmo:"Akili",             zone:"Seventh Ward",   built:1958 },
  { name:"Alice M. Harte Charter",       cmo:"FirstLine",         zone:"Algiers",        built:1971 },
  { name:"Andrew H. Wilson Charter",     cmo:"Crescent City",     zone:"Broadmoor",      built:1955 },
  { name:"Arthur Ashe Charter",          cmo:"FirstLine",         zone:"Mid-City",       built:1968 },
  { name:"Audubon Charter",              cmo:"NOLA-PS Direct",    zone:"Uptown",         built:1948 },
  { name:"Benjamin Banneker Elem",       cmo:"NOLA-PS Direct",    zone:"Ninth Ward",     built:1961 },
  { name:"Bethune Elementary",           cmo:"NOLA-PS Direct",    zone:"Gentilly",       built:1953 },
  { name:"Bricolage Academy",            cmo:"Bricolage",         zone:"Mid-City",       built:2003 },
  { name:"Carver Collegiate Academy",    cmo:"Collegiate",        zone:"Ninth Ward",     built:1959 },
  { name:"Carver Prep",                  cmo:"Collegiate",        zone:"Ninth Ward",     built:1959 },
  { name:"Cohen College Prep",           cmo:"Collegiate",        zone:"New Aurora",     built:1957 },
  { name:"Crescent Leadership Academy",  cmo:"Crescent City",     zone:"Tremé",          built:1964 },
  { name:"Crocker Arts & Technology",    cmo:"NOLA-PS Direct",    zone:"Lakeview",       built:1972 },
  { name:"Dalton Elementary",            cmo:"ReNEW",             zone:"Hollygrove",     built:1960 },
  { name:"De La Salle North",            cmo:"NOLA-PS Direct",    zone:"Central City",   built:1966 },
  { name:"Drew Elementary",              cmo:"NOLA-PS Direct",    zone:"Gentilly",       built:1954 },
  { name:"Edna Karr High",               cmo:"Collegiate",        zone:"Algiers",        built:1956 },
  { name:"Eleanor McMain Secondary",     cmo:"NOLA-PS Direct",    zone:"Uptown",         built:1931 },
  { name:"Encore Academy",               cmo:"Encore",            zone:"Seventh Ward",   built:1967 },
  { name:"Fannie C. Williams Charter",   cmo:"Fannie C.",         zone:"Gentilly",       built:1958 },
  { name:"Franklin Elementary",          cmo:"NOLA-PS Direct",    zone:"Uptown",         built:1942 },
  { name:"Frederick Douglass High",      cmo:"NOLA-PS Direct",    zone:"Ninth Ward",     built:1951 },
  { name:"Gentilly Terrace Elem",        cmo:"NOLA-PS Direct",    zone:"Gentilly",       built:1963 },
  { name:"G.W. Carver High",             cmo:"NOLA-PS Direct",    zone:"Ninth Ward",     built:1958 },
  { name:"Harriet Tubman Charter",       cmo:"NOLA-PS Direct",    zone:"Central City",   built:1969 },
  { name:"Harry S Truman Middle",        cmo:"NOLA-PS Direct",    zone:"Lakeview",       built:1955 },
  { name:"Helen S. Edwards Elem",        cmo:"NOLA-PS Direct",    zone:"Algiers",        built:1970 },
  { name:"Homer A. Plessy Community",    cmo:"Plessy",            zone:"Seventh Ward",   built:1965 },
  { name:"International School of LA",   cmo:"ISL",               zone:"Garden District",built:2001 },
  { name:"James M. Singleton Charter",   cmo:"NOLA-PS Direct",    zone:"Hollygrove",     built:1960 },
  { name:"John Dibert Community",        cmo:"NOLA-PS Direct",    zone:"Mid-City",       built:1953 },
  { name:"John F. Kennedy High",         cmo:"NOLA-PS Direct",    zone:"Gentilly",       built:1957 },
  { name:"Joseph A. Craig Elem",         cmo:"NOLA-PS Direct",    zone:"Algiers",        built:1968 },
  { name:"KIPP Central City Primary",    cmo:"KIPP",              zone:"Central City",   built:2009 },
  { name:"KIPP Believe College Prep",    cmo:"KIPP",              zone:"Central City",   built:2007 },
  { name:"KIPP Booker T Washington",     cmo:"KIPP",              zone:"Tremé",          built:2010 },
  { name:"KIPP Central City Academy",    cmo:"KIPP",              zone:"Central City",   built:2008 },
  { name:"KIPP Leadership Primary",      cmo:"KIPP",              zone:"Algiers",        built:2012 },
  { name:"L.B. Landry High",             cmo:"Collegiate",        zone:"Algiers",        built:1954 },
  { name:"Lake Area New Tech",           cmo:"NOLA-PS Direct",    zone:"Lakeview",       built:1966 },
  { name:"Langston Hughes Academy",      cmo:"NOLA-PS Direct",    zone:"Ninth Ward",     built:1962 },
  { name:"Lagniappe Academy",            cmo:"Lagniappe",         zone:"Mid-City",       built:1998 },
  { name:"Lusher Charter School",        cmo:"Lusher",            zone:"Uptown",         built:1916 },
  { name:"McDonogh #35 High",            cmo:"NOLA-PS Direct",    zone:"Tremé",          built:1917 },
  { name:"McNair Elementary",            cmo:"NOLA-PS Direct",    zone:"New Aurora",     built:1971 },
  { name:"MLK Charter School",           cmo:"MLK",               zone:"Ninth Ward",     built:1964 },
  { name:"Milestone SABIS Academy",      cmo:"Milestone",         zone:"Algiers",        built:2005 },
  { name:"Morris Jeff Community",        cmo:"Morris Jeff",       zone:"Mid-City",       built:2012 },
  { name:"NO Charter Sci & Math",        cmo:"NOCSM",             zone:"Gentilly",       built:1968 },
  { name:"NO Military & Maritime",       cmo:"NOMMA",             zone:"Algiers",        built:1959 },
  { name:"O. Perry Walker High",         cmo:"Collegiate",        zone:"Algiers",        built:1956 },
  { name:"Paul Habans Charter",          cmo:"FirstLine",         zone:"Algiers",        built:1963 },
  { name:"Pierre A. Capdau Charter",     cmo:"NOLA-PS Direct",    zone:"Mid-City",       built:1957 },
  { name:"Phillis Wheatley Community",   cmo:"NOLA-PS Direct",    zone:"Tremé",          built:1954 },
  { name:"Rabouin Career & Technical",   cmo:"NOLA-PS Direct",    zone:"Central City",   built:1961 },
  { name:"ReNEW Accelerate",             cmo:"ReNEW",             zone:"Hollygrove",     built:1966 },
  { name:"ReNEW Dolores T. Aaron",       cmo:"ReNEW",             zone:"Ninth Ward",     built:1958 },
  { name:"ReNEW SciTech Academy",        cmo:"ReNEW",             zone:"Gentilly",       built:1964 },
  { name:"Robert Russa Moton Charter",   cmo:"NOLA-PS Direct",    zone:"Seventh Ward",   built:1955 },
  { name:"Sarah T. Reed High",           cmo:"NOLA-PS Direct",    zone:"Gentilly",       built:1958 },
  { name:"Sophie B. Wright Institute",   cmo:"NOLA-PS Direct",    zone:"Garden District",built:1936 },
  { name:"Sylvanie Williams College Prep",cmo:"NOLA-PS Direct",   zone:"Seventh Ward",   built:1962 },
  { name:"Thurgood Marshall Early College",cmo:"NOLA-PS Direct",  zone:"Algiers",        built:1969 },
  { name:"Warren Easton Charter",        cmo:"Warren Easton",     zone:"Mid-City",       built:1913 },
];

// ── LOOKUPS ───────────────────────────────────────────────────────────────
const CMO_LIST = [...new Set(SCHOOLS.map(s => s.cmo))];
const ZONES    = [...new Set(SCHOOLS.map(s => s.zone))].sort();

const PROJ_TYPES  = ["Roof Replacement","HVAC Upgrade","Electrical Systems","Plumbing Renovation",
  "ADA Compliance","Fire Safety Systems","Structural Repair","Gym Renovation",
  "Cafeteria Renovation","Classroom Addition","Security Upgrades","IT Infrastructure",
  "Asbestos Abatement","Foundation Repair","Window Replacement","Emergency Repair",
  "Parking & Grounds","Boiler Replacement"];
const PROJ_STATUS = ["Active","Planning","Completed","On Hold","Emergency"];
const MANAGERS    = ["T. Washington","D. Broussard","K. Jefferson","M. Tureaud",
                     "S. Melancon","J. Fontenot","R. Celestin","A. Duplessis"];

const HVAC_TYPES   = ["Chiller Plant","Split Systems","Rooftop Units (RTU)","Fan Coil Units",
  "VAV System","Boiler/Radiator","Mini-Split","Central Air Handler"];
const PIPE_TYPES   = ["Chilled Water Supply","Hot Water Return","Domestic Cold Water",
  "Domestic Hot Water","Storm Drainage","Sanitary Sewer","Fire Suppression","Steam Distribution"];
const STRUCT_TYPES = ["Roof Deck","Foundation","Load-Bearing Walls","Floor Slabs",
  "Exterior Envelope","Stairwells","Gym Structure","Canopy/Overhang"];

const ISSUE_HVAC   = ["Refrigerant leak","Compressor failure","Clogged coils","Belt wear",
  "Control board fault","Ductwork corrosion","Thermostat failure","Condenser damage"];
const ISSUE_PIPE   = ["Pinhole corrosion","Joint failure","Scale buildup","Insulation deterioration",
  "Pressure drop","Valve seizure","Expansion joint crack","Trap failure"];
const ISSUE_STRUCT = ["Spalling concrete","Roof membrane crack","Settlement crack","Water infiltration",
  "Rebar exposure","Mortar joint failure","Delamination","Deflection"];

const CONDITION  = ["Critical","Poor","Fair","Good","Excellent"];
const COND_HEX   = { Critical:"#ef4444", Poor:"#f97316", Fair:"#eab308", Good:"#22c55e", Excellent:"#06b6d4" };
const COND_BG    = { Critical:"#2d0a0a", Poor:"#2d1200", Fair:"#2d2600", Good:"#0a2d0a", Excellent:"#0a1e2d" };
const STAT_HEX   = { Active:"#4fc3f7", Planning:"#66bb6a", Completed:"#43a047", "On Hold":"#ffa726", Emergency:"#e53935" };
const STAT_BG    = { Active:"#0d2a40", Planning:"#0d2a12", Completed:"#0a2012", "On Hold":"#2a1e08", Emergency:"#2a0808" };

const condRank = c => ({ Critical:0,Poor:1,Fair:2,Good:3,Excellent:4 })[c]??2;
const fmt  = n => n>=1e6?`$${(n/1e6).toFixed(1)}M`:n>=1e3?`$${(n/1e3).toFixed(0)}K`:`$${n}`;
const fmtF = n => `$${n.toLocaleString()}`;
const pct  = (a,b) => b===0?0:Math.round(a/b*100);

// ── DATA GENERATION ───────────────────────────────────────────────────────
function buildData() {
  // Capital projects
  const projects = [];
  let pid = 1000;
  SCHOOLS.forEach((sch, si) => {
    const r = mkRng(si * 999 + 7);
    const count = Math.floor(r() * 3) + 1;
    for (let j = 0; j < count; j++) {
      const budget = Math.round((r() * 2800 + 200) * 1000);
      const spent  = Math.round(budget * (r() * 0.92 + 0.04));
      const status = PROJ_STATUS[Math.floor(r() * PROJ_STATUS.length)];
      const dbeGoal   = 25 + Math.floor(r() * 20);
      const dbeActual = Math.min(100, Math.round(dbeGoal * (0.7 + r() * 0.6)));
      projects.push({
        id:`CP-${pid++}`, school:sch.name, cmo:sch.cmo, zone:sch.zone,
        type: PROJ_TYPES[Math.floor(r()*PROJ_TYPES.length)],
        status, budget, spent,
        manager: MANAGERS[Math.floor(r()*MANAGERS.length)],
        startDate:`${2023+Math.floor(r()*2)}-${String(Math.floor(r()*12)+1).padStart(2,"0")}-01`,
        dbeGoal, dbeActual,
        managed: r()>0.4?"OPSB":"Operator",
        priority: r()>0.7?"High":r()>0.4?"Medium":"Low",
      });
    }
  });

  // Facility / MEP data
  const facilities = SCHOOLS.map((sch, si) => {
    const r   = mkRng(si * 777 + 13);
    const age = 2025 - sch.built;
    const af  = Math.min(1, age / 70);

    const hvac = HVAC_TYPES.slice(0, Math.floor(r()*3)+2).map((sys,i) => {
      const r2=mkRng(si*100+i*17); const ci=Math.min(4,Math.floor(af*3+r2()*2));
      const cond=CONDITION[ci];
      const rc=Math.round((r2()*180+40)*1000);
      return { sys, cond, installYear:sch.built+Math.floor(r2()*(age-5))+5,
        lastService:`${2022+Math.floor(r2()*3)}-${String(Math.floor(r2()*11)+1).padStart(2,"0")}`,
        tons:Math.floor(r2()*80+10), replaceCost:rc, repairCost:Math.round(rc*(0.08+r2()*0.15)),
        issues:cond==="Critical"||cond==="Poor"?[ISSUE_HVAC[Math.floor(r2()*ISSUE_HVAC.length)]]:
               cond==="Fair"?[ISSUE_HVAC[Math.floor(r2()*ISSUE_HVAC.length)]]:[] };
    });
    const piping = PIPE_TYPES.slice(0, Math.floor(r()*3)+2).map((sys,i) => {
      const r2=mkRng(si*200+i*23); const ci=Math.min(4,Math.floor(af*3.2+r2()*1.8));
      const cond=CONDITION[ci]; const lf=Math.floor(r2()*800+200);
      const rc=Math.round(lf*(r2()*60+30));
      return { sys, cond, material:["Galvanized Steel","Copper","Cast Iron","PVC","Black Iron"][Math.floor(r2()*5)],
        linealFt:lf, installYear:sch.built+Math.floor(r2()*(age-5))+5, replaceCost:rc,
        issues:cond==="Critical"||cond==="Poor"?[ISSUE_PIPE[Math.floor(r2()*ISSUE_PIPE.length)]]:
               cond==="Fair"?[ISSUE_PIPE[Math.floor(r2()*ISSUE_PIPE.length)]]:[] };
    });
    const struct = STRUCT_TYPES.slice(0, Math.floor(r()*3)+3).map((sys,i) => {
      const r2=mkRng(si*300+i*31); const ci=Math.min(4,Math.floor(af*2.8+r2()*2.2));
      const cond=CONDITION[ci]; const rc=Math.round((r2()*500+80)*1000);
      return { sys, cond, lastInspection:`${2021+Math.floor(r2()*4)}-${String(Math.floor(r2()*11)+1).padStart(2,"0")}`,
        replaceCost:rc,
        issues:cond==="Critical"||cond==="Poor"?[ISSUE_STRUCT[Math.floor(r2()*ISSUE_STRUCT.length)]]:
               cond==="Fair"?[ISSUE_STRUCT[Math.floor(r2()*ISSUE_STRUCT.length)]]:[] };
    });

    const allSys = [...hvac,...piping,...struct];
    const fci = allSys.filter(s=>s.cond==="Critical"||s.cond==="Poor").length / allSys.length;
    const deferred = allSys.filter(s=>s.cond==="Critical"||s.cond==="Poor"||s.cond==="Fair")
                           .reduce((s,x)=>s+(x.repairCost||x.replaceCost*0.3),0);
    return { ...sch, age, hvac, piping, struct, fci, deferred };
  });

  return { projects, facilities };
}

const { projects: ALL_PROJECTS, facilities: ALL_FACILITIES } = buildData();

// ── SMALL COMPONENTS ──────────────────────────────────────────────────────
function CondBadge({ cond }) {
  return (
    <span style={{ background:COND_BG[cond], color:COND_HEX[cond],
      border:`1px solid ${COND_HEX[cond]}44`, borderRadius:20,
      padding:"2px 9px", fontSize:10, fontWeight:700, letterSpacing:"0.06em",
      display:"inline-flex", alignItems:"center", gap:4 }}>
      <span style={{ width:5,height:5,borderRadius:"50%",background:COND_HEX[cond] }}/>
      {cond}
    </span>
  );
}

function StatBadge({ status }) {
  return (
    <span style={{ background:STAT_BG[status], color:STAT_HEX[status],
      border:`1px solid ${STAT_HEX[status]}44`, borderRadius:20,
      padding:"2px 9px", fontSize:10, fontWeight:700,
      display:"inline-flex", alignItems:"center", gap:4 }}>
      <span style={{ width:5,height:5,borderRadius:"50%",background:STAT_HEX[status] }}/>
      {status}
    </span>
  );
}

function Bar({ value, max, color="#4fc3f7", h=5 }) {
  return (
    <div style={{ height:h,background:"#0d1e30",borderRadius:3,overflow:"hidden" }}>
      <div style={{ height:"100%",width:`${Math.min(100,pct(value,max))}%`,
        background:color,borderRadius:3,transition:"width .5s ease" }}/>
    </div>
  );
}

function KPI({ label, value, sub, accent="#4fc3f7" }) {
  return (
    <div style={{ background:"linear-gradient(135deg,#0d1b2e,#0a1520)",
      border:"1px solid #1e3050",borderRadius:12,padding:"16px 18px",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:0,right:0,width:60,height:60,
        background:`radial-gradient(circle,${accent}20,transparent 70%)` }}/>
      <div style={{ fontSize:9,color:"#3a6a8a",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4 }}>{label}</div>
      <div style={{ fontSize:24,fontWeight:900,color:accent,fontFamily:"monospace",lineHeight:1 }}>{value}</div>
      {sub&&<div style={{ fontSize:11,color:"#5a7a9a",marginTop:3 }}>{sub}</div>}
    </div>
  );
}

function FCIRing({ value }) {
  const p=Math.round(value*100);
  const color=p>40?"#ef4444":p>20?"#f97316":p>10?"#eab308":"#22c55e";
  return (
    <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:2 }}>
      <div style={{ position:"relative",width:60,height:60 }}>
        <svg viewBox="0 0 60 60" width="60" height="60">
          <circle cx="30" cy="30" r="24" fill="none" stroke="#1a2e48" strokeWidth="6"/>
          <circle cx="30" cy="30" r="24" fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={`${Math.round(p*1.508)} 150.8`}
            strokeLinecap="round" transform="rotate(-90 30 30)"/>
        </svg>
        <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center" }}>
          <span style={{ fontSize:12,fontWeight:900,color,fontFamily:"monospace" }}>{p}%</span>
        </div>
      </div>
      <span style={{ fontSize:9,color,fontWeight:700 }}>{p>40?"CRITICAL":p>20?"POOR":p>10?"FAIR":"GOOD"}</span>
    </div>
  );
}

// ── PANEL: Project Detail ─────────────────────────────────────────────────
function ProjectDetail({ p, onClose }) {
  const spentP = pct(p.spent, p.budget);
  const dbeOk  = p.dbeActual >= p.dbeGoal;
  return (
    <div style={{ background:"#080e1a",border:"1px solid #1a3050",borderRadius:12,
      padding:20,position:"sticky",top:20,maxHeight:"calc(100vh - 120px)",overflowY:"auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:14 }}>
        <span style={{ fontSize:10,fontWeight:700,color:"#4fc3f7",letterSpacing:"0.1em" }}>PROJECT DETAIL</span>
        <button onClick={onClose} style={{ background:"none",border:"none",color:"#5a8090",cursor:"pointer",fontSize:18 }}>×</button>
      </div>
      <div style={{ fontFamily:"monospace",fontSize:11,color:"#4fc3f7",marginBottom:3 }}>{p.id}</div>
      <div style={{ fontSize:16,fontWeight:800,color:"#e0f0ff",marginBottom:6,lineHeight:1.3 }}>{p.school}</div>
      <StatBadge status={p.status}/>
      <div style={{ marginTop:14 }}>
        {[["CMO",p.cmo],["Type",p.type],["Managed By",p.managed==="OPSB"?"District (OPSB)":"School Operator"],
          ["Manager",p.manager],["Priority",p.priority],["Start",p.startDate]].map(([l,v])=>(
          <div key={l} style={{ marginBottom:10 }}>
            <div style={{ fontSize:9,color:"#3a6a8a",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:2 }}>{l}</div>
            <div style={{ fontSize:13,color:"#c8dff0",fontWeight:600 }}>{v}</div>
          </div>
        ))}
        <div style={{ marginBottom:10 }}>
          <div style={{ fontSize:9,color:"#3a6a8a",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4 }}>Budget</div>
          <div style={{ fontSize:20,fontWeight:900,color:"#4fc3f7",fontFamily:"monospace" }}>{fmtF(p.budget)}</div>
        </div>
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:9,color:"#3a6a8a",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4 }}>Spent</div>
          <div style={{ fontSize:16,fontWeight:700,color:"#81c784",fontFamily:"monospace",marginBottom:6 }}>{fmtF(p.spent)}</div>
          <Bar value={p.spent} max={p.budget} color={spentP>90?"#e53935":spentP>70?"#ffa726":"#43a047"}/>
          <div style={{ fontSize:10,color:"#5a8090",marginTop:4 }}>{spentP}% utilized · {fmtF(p.budget-p.spent)} remaining</div>
        </div>
        <div>
          <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4,fontSize:11 }}>
            <span style={{ color:"#5a7a9a" }}>DBE Spend</span>
            <span style={{ color:dbeOk?"#66bb6a":"#ffa726",fontWeight:700 }}>{p.dbeActual}% / {p.dbeGoal}% goal</span>
          </div>
          <Bar value={p.dbeActual} max={100} color={dbeOk?"#43a047":"#ffa726"}/>
          {!dbeOk&&<div style={{ marginTop:6,padding:"5px 9px",background:"#2a1a00",
            border:"1px solid #5a3a00",borderRadius:6,fontSize:10,color:"#ffcc80" }}>
            ⚠ Needs {p.dbeGoal-p.dbeActual}% more DBE spend to comply
          </div>}
        </div>
      </div>
    </div>
  );
}

// ── PANEL: Facility Detail ────────────────────────────────────────────────
function FacilityDetail({ f, onClose }) {
  const [sysTab, setSysTab] = useState("hvac");
  const systems = sysTab==="hvac"?f.hvac:sysTab==="piping"?f.piping:f.struct;
  return (
    <div style={{ background:"#080e1a",border:"1px solid #1a3050",borderRadius:12,
      padding:20,position:"sticky",top:20,maxHeight:"calc(100vh - 120px)",overflowY:"auto" }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:14 }}>
        <span style={{ fontSize:10,fontWeight:700,color:"#0ea5e9",letterSpacing:"0.1em" }}>FACILITY DETAIL</span>
        <button onClick={onClose} style={{ background:"none",border:"none",color:"#5a8090",cursor:"pointer",fontSize:18 }}>×</button>
      </div>
      <div style={{ fontSize:15,fontWeight:800,color:"#e0f2fe",lineHeight:1.3,marginBottom:3 }}>{f.name}</div>
      <div style={{ fontSize:11,color:"#3a6080",marginBottom:14 }}>{f.zone} · Built {f.built} · {f.age}yr · {f.cmo}</div>
      <div style={{ display:"flex",gap:16,marginBottom:20 }}>
        <FCIRing value={f.fci}/>
        <div>
          <div style={{ fontSize:9,color:"#3a6080",fontWeight:700,letterSpacing:"0.08em",marginBottom:4,textTransform:"uppercase" }}>Deferred Maintenance</div>
          <div style={{ fontSize:20,fontWeight:900,color:"#f97316",fontFamily:"monospace" }}>{fmt(f.deferred)}</div>
          <div style={{ fontSize:10,color:"#3a6080",marginTop:3 }}>
            {f.hvac.length+f.piping.length+f.struct.length} systems tracked
          </div>
        </div>
      </div>
      <div style={{ display:"flex",gap:3,marginBottom:12 }}>
        {[{k:"hvac",l:"HVAC"},{k:"piping",l:"Piping"},{k:"struct",l:"Structural"}].map(t=>(
          <button key={t.k} onClick={()=>setSysTab(t.k)} style={{
            flex:1,padding:"5px 0",borderRadius:6,border:"none",cursor:"pointer",fontSize:10,fontWeight:700,
            background:sysTab===t.k?"#0c3a5a":"#0a1825",
            color:sysTab===t.k?"#0ea5e9":"#3a6080",
            borderBottom:sysTab===t.k?"2px solid #0ea5e9":"2px solid transparent" }}>{t.l}</button>
        ))}
      </div>
      {systems.map((sys,i)=>(
        <div key={i} style={{ padding:"9px 0",borderBottom:"1px solid #0d1e30" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4 }}>
            <span style={{ fontSize:12,fontWeight:700,color:"#c8dff0" }}>{sys.sys}</span>
            <CondBadge cond={sys.cond}/>
          </div>
          <div style={{ fontSize:10,color:"#3a6080",marginBottom:4 }}>
            {sys.tons?`${sys.tons} tons · `:""}{sys.material?`${sys.material} · `:""}{sys.linealFt?`${sys.linealFt} LF · `:""}
            Installed {sys.installYear}{sys.lastService?` · Svc ${sys.lastService}`:""}
            {sys.lastInspection?` · Insp ${sys.lastInspection}`:""}
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
            <div style={{ display:"flex",flexWrap:"wrap",gap:3 }}>
              {sys.issues.map((iss,j)=>(
                <span key={j} style={{ fontSize:9,color:"#fca5a5",background:"#2d0808",
                  border:"1px solid #5a1010",borderRadius:4,padding:"1px 6px" }}>{iss}</span>
              ))}
            </div>
            <span style={{ fontSize:11,color:"#7ab0cc",fontFamily:"monospace",whiteSpace:"nowrap",marginLeft:8 }}>
              {fmt(sys.repairCost||sys.replaceCost*0.25)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── CFM / AIR QUALITY ─────────────────────────────────────────────────────
const ROOM_TYPES    = ["Classroom","Science Lab","Gymnasium","Cafeteria","Library","Computer Lab","Art Room","Music Room","Admin Office"];
const ROOM_SQ_FT    = { Classroom:900,"Science Lab":1100,Gymnasium:6000,Cafeteria:3200,Library:2000,"Computer Lab":950,"Art Room":1000,"Music Room":1000,"Admin Office":400 };
const ROOM_OCC      = { Classroom:30,"Science Lab":24,Gymnasium:80,Cafeteria:120,Library:40,"Computer Lab":30,"Art Room":24,"Music Room":24,"Admin Office":8 };
const HVAC_UNITS    = ["RTU-1","RTU-2","AHU-1","AHU-2","FCU-Zone A","FCU-Zone B","Split-1","Chiller Loop A"];
const FILTER_STATUS = ["Clean","Due Soon","Overdue","Critical"];
const FILTER_CLR    = { Clean:"#22c55e","Due Soon":"#eab308",Overdue:"#f97316",Critical:"#ef4444" };
const RISK_CLR      = { High:"#ef4444",Moderate:"#f97316",Low:"#22c55e" };
const RISK_BG       = { High:"#2d0808",Moderate:"#2d1200",Low:"#0a2d0a" };
const compClr = c => c < 60 ? "#ef4444" : c < 80 ? "#f97316" : c < 95 ? "#eab308" : "#22c55e";

function ashraeReq(occ, sqft) { return Math.round(occ * 15 + sqft * 0.06); }

function buildCFM() {
  return SCHOOLS.map((sch, si) => {
    const r   = mkRng(si * 555 + 42);
    const age = 2025 - sch.built;
    const deg = Math.min(0.42, age / 120);
    const floors = sch.built < 1960 ? Math.floor(r() * 2) + 2 : Math.floor(r() * 2) + 1;
    const rooms = [];
    for (let fl = 1; fl <= floors; fl++) {
      const n = Math.floor(r() * 8) + 6;
      for (let rm = 1; rm <= n; rm++) {
        const type    = ROOM_TYPES[Math.floor(r() * ROOM_TYPES.length)];
        const sqft    = ROOM_SQ_FT[type]  + Math.floor(r() * 200 - 100);
        const occ     = ROOM_OCC[type]    + Math.floor(r() * 6 - 3);
        const req     = ashraeReq(occ, sqft);
        const actual  = Math.round(req * Math.max(0.45, 1 - deg - r() * 0.25));
        const design  = Math.round(req * (1.05 + r() * 0.15));
        const deficit = req - actual;
        const comp    = Math.round((actual / req) * 100);
        rooms.push({
          id:`${sch.name.substring(0,3).toUpperCase()}-F${fl}-R${String(rm).padStart(2,"0")}`,
          floor:fl, type, sqft, occupancy:occ, required:req, actual, design,
          deficit, compliance:comp,
          hvacUnit: HVAC_UNITS[Math.floor(r() * HVAC_UNITS.length)],
          filterStatus: FILTER_STATUS[Math.min(3, Math.floor(deg * 3 + r() * 2))],
          lastTest:`${2022+Math.floor(r()*3)}-${String(Math.floor(r()*11)+1).padStart(2,"0")}`,
          co2Risk: comp < 60 ? "High" : comp < 80 ? "Moderate" : "Low",
        });
      }
    }
    const avgComp   = Math.round(rooms.reduce((s,r)=>s+r.compliance,0)/rooms.length);
    const critRooms = rooms.filter(r=>r.compliance<60).length;
    const totDeficit= rooms.filter(r=>r.deficit>0).reduce((s,r)=>s+r.deficit,0);
    return { ...sch, age, floors, rooms, avgComp, critRooms, totDeficit };
  });
}
const CFM_DATA = buildCFM();

function CFMModule() {
  const [selSchool, setSelSchool] = useState(null);
  const [selFloor,  setSelFloor]  = useState(1);
  const [fType,  setFType]  = useState("All");
  const [fRisk,  setFRisk]  = useState("All");
  const [srch,   setSrch]   = useState("");
  const [srt,    setSrt]    = useState("compliance");

  const school = selSchool ? CFM_DATA.find(s=>s.name===selSchool) : null;
  const floors = school ? [...new Set(school.rooms.map(r=>r.floor))].sort() : [];

  const rooms = useMemo(()=>{
    if(!school) return [];
    return school.rooms.filter(r=>{
      if(r.floor!==selFloor) return false;
      if(fType!=="All"&&r.type!==fType) return false;
      if(fRisk!=="All"&&r.co2Risk!==fRisk) return false;
      if(srch&&!r.id.toLowerCase().includes(srch.toLowerCase())&&
         !r.type.toLowerCase().includes(srch.toLowerCase())) return false;
      return true;
    }).sort((a,b)=>srt==="compliance"?a.compliance-b.compliance:srt==="deficit"?b.deficit-a.deficit:a.id.localeCompare(b.id));
  },[school,selFloor,fType,fRisk,srch,srt]);

  const C   = { panel:"#080e1a",border:"#132030",muted:"#3a6080",text:"#c0d8ef" };
  const card= (ex={})=>({background:C.panel,border:`1px solid ${C.border}`,borderRadius:12,...ex});
  const sel = ()=>({background:"#0a1825",border:`1px solid ${C.border}`,borderRadius:7,color:C.text,padding:"6px 10px",fontSize:11,outline:"none",fontFamily:"inherit",cursor:"pointer"});
  const TH  = {padding:"8px 12px",textAlign:"left",fontSize:9,fontWeight:700,color:C.muted,letterSpacing:"0.1em",textTransform:"uppercase",borderBottom:`1px solid ${C.border}`,background:"#060c14",whiteSpace:"nowrap"};
  const TD  = (ex={})=>({padding:"8px 12px",borderBottom:`1px solid #0a1520`,fontSize:11,verticalAlign:"middle",...ex});

  const distAvg  = Math.round(CFM_DATA.reduce((s,f)=>s+f.avgComp,0)/CFM_DATA.length);
  const distCrit = CFM_DATA.reduce((s,f)=>s+f.critRooms,0);
  const totRooms = CFM_DATA.reduce((s,f)=>s+f.rooms.length,0);
  const worst5   = [...CFM_DATA].sort((a,b)=>a.avgComp-b.avgComp).slice(0,5);

  return (
    <div>
      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10,marginBottom:16}}>
        {[
          {l:"District Avg CFM Compliance",v:`${distAvg}%`,       c:distAvg<80?"#f97316":"#22c55e"},
          {l:"Rooms Below 60% Compliance", v:distCrit,             c:"#ef4444"},
          {l:"Total Rooms Tracked",        v:totRooms,             c:"#4fc3f7"},
          {l:"Schools Below 75% Avg",      v:CFM_DATA.filter(f=>f.avgComp<75).length, c:"#f97316"},
          {l:"ASHRAE 62.1 Standard",       v:"15 CFM/person",      c:"#a78bfa"},
        ].map(k=>(
          <div key={k.l} style={{...card(),padding:"14px 16px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,right:0,width:50,height:50,background:`radial-gradient(circle,${k.c}20,transparent 70%)`}}/>
            <div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4}}>{k.l}</div>
            <div style={{fontSize:22,fontWeight:900,color:k.c,fontFamily:"monospace",lineHeight:1}}>{k.v}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"260px 1fr",gap:16}}>
        {/* School list */}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={card()}>
            <div style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,fontSize:10,fontWeight:700,color:"#3a8aaa",letterSpacing:"0.08em"}}>SELECT SCHOOL</div>
            <div style={{maxHeight:400,overflowY:"auto"}}>
              {[...CFM_DATA].sort((a,b)=>a.avgComp-b.avgComp).map(f=>(
                <div key={f.name} onClick={()=>{setSelSchool(f.name);setSelFloor(1);}}
                  style={{padding:"9px 14px",borderBottom:`1px solid #060c14`,cursor:"pointer",
                    background:selSchool===f.name?"#0c2040":"transparent",
                    borderLeft:selSchool===f.name?"3px solid #0284c7":"3px solid transparent",transition:"all 0.15s"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:11,fontWeight:700,color:"#c8e4f8",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:160}}>{f.name}</span>
                    <span style={{fontSize:12,fontWeight:900,color:compClr(f.avgComp),fontFamily:"monospace"}}>{f.avgComp}%</span>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:2}}>
                    <span style={{fontSize:9,color:C.muted}}>{f.rooms.length} rooms · {f.floors}F</span>
                    {f.critRooms>0&&<span style={{fontSize:9,color:"#ef4444",fontWeight:700}}>⚠ {f.critRooms} critical</span>}
                  </div>
                  <div style={{height:2,background:"#0d1e30",borderRadius:1,marginTop:4,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${f.avgComp}%`,background:compClr(f.avgComp),borderRadius:1}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={card({padding:16})}>
            <div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10}}>5 WORST CFM SCHOOLS</div>
            {worst5.map((f,i)=>(
              <div key={f.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid #0a1520",cursor:"pointer"}}
                onClick={()=>{setSelSchool(f.name);setSelFloor(1);}}>
                <div><span style={{fontSize:10,fontWeight:700,color:C.muted,marginRight:6}}>#{i+1}</span><span style={{fontSize:11,color:"#c8e4f8"}}>{f.name}</span></div>
                <span style={{fontSize:13,fontWeight:900,color:compClr(f.avgComp),fontFamily:"monospace"}}>{f.avgComp}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main panel */}
        {!school ? (
          <div style={card({display:"flex",alignItems:"center",justifyContent:"center",minHeight:400})}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:36,marginBottom:12}}>🌬️</div>
              <div style={{fontSize:14,fontWeight:700,color:"#2a5a7a",marginBottom:6}}>Select a school to view CFM analysis</div>
              <div style={{fontSize:11,color:C.muted}}>ASHRAE 62.1 ventilation compliance per classroom</div>
            </div>
          </div>
        ):(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {/* School summary */}
            <div style={card({padding:"14px 20px"})}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
                <div>
                  <div style={{fontSize:16,fontWeight:800,color:"#e0f2fe"}}>{school.name}</div>
                  <div style={{fontSize:11,color:C.muted,marginTop:2}}>{school.zone} · Built {school.built} · {school.age}yr · {school.floors} floors · {school.rooms.length} rooms</div>
                </div>
                <div style={{display:"flex",gap:24}}>
                  {[
                    {l:"Avg Compliance",  v:`${school.avgComp}%`,                           c:compClr(school.avgComp)},
                    {l:"Critical Rooms",  v:school.critRooms,                                c:"#ef4444"},
                    {l:"Total CFM Deficit",v:`${school.totDeficit.toLocaleString()} CFM`,   c:"#f97316"},
                  ].map(m=>(
                    <div key={m.l} style={{textAlign:"center"}}>
                      <div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:3}}>{m.l}</div>
                      <div style={{fontSize:20,fontWeight:900,color:m.c,fontFamily:"monospace"}}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Floor + filters */}
            <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
              <div style={{display:"flex",gap:4}}>
                {floors.map(fl=>(
                  <button key={fl} onClick={()=>setSelFloor(fl)} style={{padding:"5px 14px",borderRadius:6,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,background:selFloor===fl?"#0284c7":"#0a1825",color:selFloor===fl?"#fff":C.muted}}>Floor {fl}</button>
                ))}
              </div>
              <select style={sel()} value={fType} onChange={e=>setFType(e.target.value)}>
                <option value="All">All Room Types</option>
                {ROOM_TYPES.map(t=><option key={t}>{t}</option>)}
              </select>
              <select style={sel()} value={fRisk} onChange={e=>setFRisk(e.target.value)}>
                <option value="All">All Risk Levels</option>
                <option>High</option><option>Moderate</option><option>Low</option>
              </select>
              <select style={sel()} value={srt} onChange={e=>setSrt(e.target.value)}>
                <option value="compliance">Sort: Compliance</option>
                <option value="deficit">Sort: Deficit</option>
                <option value="id">Sort: Room ID</option>
              </select>
              <input value={srch} onChange={e=>setSrch(e.target.value)} placeholder="Search room…"
                style={{background:"#0a1825",border:`1px solid ${C.border}`,borderRadius:7,color:C.text,padding:"6px 12px",fontSize:11,outline:"none",fontFamily:"inherit",width:160}}/>
              <span style={{marginLeft:"auto",fontSize:11,color:C.muted}}>{rooms.length} rooms</span>
            </div>
            {/* Table */}
            <div style={card()}>
              <div style={{overflowX:"auto",maxHeight:"calc(100vh - 420px)",overflowY:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead><tr>
                    {["Room ID","Type","Sq Ft","Occupancy","Required CFM","Actual CFM","Design CFM","Deficit","Compliance","CO₂ Risk","HVAC Unit","Filter","Last Test"].map(h=>(
                      <th key={h} style={TH}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {rooms.map((rm,i)=>{
                      const cc=compClr(rm.compliance);
                      return(
                        <tr key={rm.id} style={{background:i%2===0?"#080e1a":"#060a10"}}>
                          <td style={TD({fontFamily:"monospace",color:"#4fc3f7",fontSize:10,fontWeight:700})}>{rm.id}</td>
                          <td style={TD({color:C.text,fontWeight:600})}>{rm.type}</td>
                          <td style={TD({fontFamily:"monospace",color:C.muted})}>{rm.sqft.toLocaleString()}</td>
                          <td style={TD({fontFamily:"monospace",color:C.muted,textAlign:"center"})}>{rm.occupancy}</td>
                          <td style={TD({fontFamily:"monospace",color:"#a78bfa",fontWeight:700})}>{rm.required.toLocaleString()}</td>
                          <td style={TD({fontFamily:"monospace",color:cc,fontWeight:700})}>{rm.actual.toLocaleString()}</td>
                          <td style={TD({fontFamily:"monospace",color:C.muted})}>{rm.design.toLocaleString()}</td>
                          <td style={TD({fontFamily:"monospace",color:rm.deficit>0?"#ef4444":"#22c55e",fontWeight:700})}>
                            {rm.deficit>0?`-${rm.deficit.toLocaleString()}`:"✓ OK"}
                          </td>
                          <td style={TD({minWidth:90})}>
                            <div style={{fontSize:13,fontWeight:900,color:cc,fontFamily:"monospace",marginBottom:3}}>{rm.compliance}%</div>
                            <div style={{height:4,background:"#0d1e30",borderRadius:2,overflow:"hidden"}}>
                              <div style={{height:"100%",width:`${rm.compliance}%`,background:cc,borderRadius:2}}/>
                            </div>
                          </td>
                          <td style={TD()}>
                            <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:10,
                              background:RISK_BG[rm.co2Risk],color:RISK_CLR[rm.co2Risk],
                              border:`1px solid ${RISK_CLR[rm.co2Risk]}44`}}>{rm.co2Risk}</span>
                          </td>
                          <td style={TD({fontSize:10,color:C.muted,fontFamily:"monospace"})}>{rm.hvacUnit}</td>
                          <td style={TD()}>
                            <span style={{fontSize:10,fontWeight:700,color:FILTER_CLR[rm.filterStatus]}}>{rm.filterStatus}</span>
                          </td>
                          <td style={TD({fontSize:10,color:C.muted,fontFamily:"monospace"})}>{rm.lastTest}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            {/* ASHRAE note */}
            <div style={{padding:"10px 16px",background:"#0a1825",border:"1px solid #1a3040",borderRadius:8,fontSize:10,color:C.muted}}>
              <span style={{color:"#a78bfa",fontWeight:700}}>ASHRAE 62.1: </span>
              Required CFM = (Occupants × 15 CFM/person) + (Floor Area × 0.06 CFM/ft²) &nbsp;·&nbsp;
              <span style={{color:"#ef4444"}}>Below 60%</span> = Critical &nbsp;·&nbsp;
              <span style={{color:"#f97316"}}>60–80%</span> = Poor &nbsp;·&nbsp;
              <span style={{color:"#eab308"}}>80–95%</span> = Fair &nbsp;·&nbsp;
              <span style={{color:"#22c55e"}}>95%+</span> = Compliant &nbsp;·&nbsp;
              Built by <span style={{color:"#0ea5e9",fontWeight:700}}>Engr Emmanuel Igbokwe</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [module, setModule] = useState("overview");   // overview | capital | facility | dbe | priorities
  const [pulse, setPulse] = useState(false);
  useEffect(()=>{ const t=setInterval(()=>setPulse(p=>!p),1800); return ()=>clearInterval(t); },[]);

  // Capital state
  const [capSearch,  setCapSearch]  = useState("");
  const [capStatus,  setCapStatus]  = useState("All");
  const [capManaged, setCapManaged] = useState("All");
  const [capCMO,     setCapCMO]     = useState("All");
  const [capSort,    setCapSort]    = useState("budget");
  const [capSel,     setCapSel]     = useState(null);

  // Facility state
  const [facZone,    setFacZone]    = useState("All");
  const [facSearch,  setFacSearch]  = useState("");
  const [facSort,    setFacSort]    = useState("fci");
  const [facSel,     setFacSel]     = useState(null);
  const [facView,    setFacView]    = useState("heatmap"); // heatmap | list | systems

  // ── Derived ─────────────────────────────────────────────────────────────
  const filteredCap = useMemo(()=>ALL_PROJECTS.filter(p=>{
    if(capStatus!=="All"&&p.status!==capStatus) return false;
    if(capManaged!=="All"&&p.managed!==capManaged) return false;
    if(capCMO!=="All"&&p.cmo!==capCMO) return false;
    if(capSearch&&!p.school.toLowerCase().includes(capSearch.toLowerCase())&&
       !p.type.toLowerCase().includes(capSearch.toLowerCase())&&
       !p.id.toLowerCase().includes(capSearch.toLowerCase())) return false;
    return true;
  }).sort((a,b)=>capSort==="budget"?b.budget-a.budget:capSort==="spent"?b.spent-a.spent:
    capSort==="school"?a.school.localeCompare(b.school):b.dbeActual-a.dbeActual),[capSearch,capStatus,capManaged,capCMO,capSort]);

  const filteredFac = useMemo(()=>ALL_FACILITIES.filter(f=>{
    if(facZone!=="All"&&f.zone!==facZone) return false;
    if(facSearch&&!f.name.toLowerCase().includes(facSearch.toLowerCase())) return false;
    return true;
  }).sort((a,b)=>facSort==="fci"?b.fci-a.fci:facSort==="cost"?b.deferred-a.deferred:
    facSort==="age"?b.age-a.age:a.name.localeCompare(b.name)),[facZone,facSearch,facSort]);

  // Portfolio metrics
  const totBudget    = ALL_PROJECTS.reduce((s,p)=>s+p.budget,0);
  const totSpent     = ALL_PROJECTS.reduce((s,p)=>s+p.spent,0);
  const totDeferred  = ALL_FACILITIES.reduce((s,f)=>s+f.deferred,0);
  const emergencies  = ALL_PROJECTS.filter(p=>p.status==="Emergency").length;
  const activeProj   = ALL_PROJECTS.filter(p=>p.status==="Active").length;
  const dbeAtRisk    = ALL_PROJECTS.filter(p=>p.dbeActual<p.dbeGoal).length;
  const critSchools  = ALL_FACILITIES.filter(f=>f.fci>0.35).length;
  const hvacCrit     = ALL_FACILITIES.flatMap(f=>f.hvac).filter(s=>s.cond==="Critical").length;
  const pipeCrit     = ALL_FACILITIES.flatMap(f=>f.piping).filter(s=>s.cond==="Critical").length;
  const structCrit   = ALL_FACILITIES.flatMap(f=>f.struct).filter(s=>s.cond==="Critical").length;
  const avgAge       = Math.round(ALL_FACILITIES.reduce((s,f)=>s+f.age,0)/ALL_FACILITIES.length);

  // ── STYLES ───────────────────────────────────────────────────────────────
  const C = { bg:"#05080f",panel:"#080e1a",border:"#132030",accent:"#0ea5e9",text:"#c0d8ef",muted:"#3a6080" };
  const card = (ex={})=>({background:C.panel,border:`1px solid ${C.border}`,borderRadius:12,...ex});
  const th = { padding:"9px 14px",textAlign:"left",fontSize:9,fontWeight:700,color:C.muted,
    letterSpacing:"0.1em",textTransform:"uppercase",borderBottom:`1px solid ${C.border}`,
    background:"#060c14",whiteSpace:"nowrap" };
  const td = (extra={})=>({padding:"9px 14px",borderBottom:`1px solid #0a1520`,
    fontSize:12,verticalAlign:"middle",...extra});
  const sel = (extra={})=>({background:"#0a1825",border:`1px solid ${C.border}`,borderRadius:7,
    color:C.text,padding:"6px 10px",fontSize:11,outline:"none",fontFamily:"inherit",cursor:"pointer",...extra});
  const inp = {background:"#0a1825",border:`1px solid ${C.border}`,borderRadius:7,
    color:C.text,padding:"7px 12px",fontSize:11,outline:"none",fontFamily:"inherit",width:200};

  const NAV = [
    { k:"overview",   l:"Portfolio Overview" },
    { k:"capital",    l:`Capital Projects (${ALL_PROJECTS.length})` },
    { k:"facility",   l:"Facility & MEP" },
    { k:"dbe",        l:"DBE Compliance" },
    { k:"priorities", l:"Repair Priorities" },
    { k:"airquality", l:"CFM Air Quality" },
  ];

  // ════════════════════════════════════════════════════════════════════════
  return (
    <div style={{ minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'IBM Plex Sans','Segoe UI',sans-serif",fontSize:13 }}>

      {/* ── TOP HEADER ── */}
      <div style={{ background:"linear-gradient(90deg,#030810,#060f1e,#030810)",
        borderBottom:`1px solid #0f2035`,padding:"0 28px",
        display:"flex",alignItems:"center",gap:16,height:56 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <div style={{ width:34,height:34,background:"linear-gradient(135deg,#0284c7,#0c4a6e)",
            borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:14,fontWeight:900,color:"#fff",letterSpacing:"-1px" }}>NP</div>
          <div>
            <div style={{ fontWeight:800,fontSize:14,color:"#e0f2fe",letterSpacing:"0.02em" }}>NOLA Public Schools</div>
            <div style={{ fontSize:9,color:"#1a4060",letterSpacing:"0.1em" }}>
              CAPITAL IMPROVEMENTS & FACILITY MEP INTELLIGENCE PLATFORM · 65 SCHOOLS · FY 2025–26
            </div>
          </div>
        </div>

        {/* Alert ticker */}
        <div style={{ display:"flex",alignItems:"center",gap:8,background:"#0a1825",
          border:"1px solid #1a3040",borderRadius:8,padding:"4px 12px",fontSize:10,marginLeft:16 }}>
          <span style={{ width:6,height:6,borderRadius:"50%",background:"#ef4444",
            boxShadow:pulse?"0 0 8px #ef4444":"none",transition:"box-shadow 0.4s" }}/>
          <span style={{ color:"#fca5a5" }}>
            {emergencies} Emergencies &nbsp;·&nbsp; {hvacCrit} HVAC Critical &nbsp;·&nbsp;
            {pipeCrit} Pipe Critical &nbsp;·&nbsp; {structCrit} Structural Critical
          </span>
        </div>

        {/* Nav */}
        <div style={{ display:"flex",gap:3,marginLeft:"auto" }}>
          {NAV.map(n=>(
            <button key={n.k} onClick={()=>setModule(n.k)} style={{
              padding:"5px 13px",borderRadius:6,border:"none",cursor:"pointer",
              fontSize:11,fontWeight:700,letterSpacing:"0.04em",
              background:module===n.k?"#0284c7":"transparent",
              color:module===n.k?"#fff":"#3a7090",
              transition:"all 0.2s" }}>{n.l}</button>
          ))}
        </div>
        <div style={{ marginLeft:16, textAlign:"right", flexShrink:0 }}>
          <div style={{ fontSize:9, color:"#1a4060", letterSpacing:"0.06em" }}>FY 2025–26</div>
          <div style={{ fontSize:9, color:"#0ea5e9", fontWeight:700, letterSpacing:"0.05em", marginTop:2 }}>Built by Engr Emmanuel Igbokwe</div>
        </div>
      </div>

      <div style={{ padding:"18px 28px",maxWidth:1500,margin:"0 auto" }}>

        {/* ── KPI STRIP (always visible) ── */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:10,marginBottom:18 }}>
          <KPI label="Capital Portfolio"   value={fmt(totBudget)}    sub={`${ALL_PROJECTS.length} projects`} accent="#4fc3f7"/>
          <KPI label="Total Spent"         value={fmt(totSpent)}     sub={`${pct(totSpent,totBudget)}% utilized`} accent="#66bb6a"/>
          <KPI label="Active Projects"     value={activeProj}        sub="In progress"     accent="#4fc3f7"/>
          <KPI label="Emergencies"         value={emergencies}       sub="Immediate action" accent="#ef4444"/>
          <KPI label="Deferred Maintenance" value={fmt(totDeferred)} sub="MEP + Structural" accent="#f97316"/>
          <KPI label="Critical Schools"    value={critSchools}       sub="FCI > 35%"        accent="#ef4444"/>
          <KPI label="DBE At Risk"         value={dbeAtRisk}         sub="Below goal"       accent="#fbbf24"/>
          <KPI label="Avg Building Age"    value={`${avgAge}yr`}     sub="Portfolio-wide"   accent="#a78bfa"/>
        </div>

        {/* ══ OVERVIEW ══ */}
        {module==="overview" && (
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
            {/* Status breakdown */}
            <div style={card()}>
              <div style={{ padding:"13px 18px",borderBottom:`1px solid ${C.border}`,
                fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>PROJECT STATUS BREAKDOWN</div>
              <div style={{ padding:"16px 18px" }}>
                {PROJ_STATUS.map(st=>{
                  const ps=ALL_PROJECTS.filter(p=>p.status===st);
                  return(
                    <div key={st} style={{ marginBottom:14 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                        <StatBadge status={st}/>
                        <span style={{ color:"#6a9ab0",fontSize:12 }}>{ps.length} · {fmt(ps.reduce((s,p)=>s+p.budget,0))}</span>
                      </div>
                      <Bar value={ps.length} max={ALL_PROJECTS.length} color={STAT_HEX[st]}/>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MEP Condition summary */}
            <div style={card()}>
              <div style={{ padding:"13px 18px",borderBottom:`1px solid ${C.border}`,
                fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>MEP & STRUCTURAL CONDITION OVERVIEW</div>
              <div style={{ padding:"16px 18px" }}>
                {[
                  { label:"HVAC Systems",  systems:ALL_FACILITIES.flatMap(f=>f.hvac),  color:"#0ea5e9" },
                  { label:"Piping Systems",systems:ALL_FACILITIES.flatMap(f=>f.piping),color:"#a78bfa" },
                  { label:"Structural",    systems:ALL_FACILITIES.flatMap(f=>f.struct), color:"#f97316" },
                ].map(cat=>(
                  <div key={cat.label} style={{ marginBottom:16 }}>
                    <div style={{ fontSize:11,fontWeight:700,color:cat.color,marginBottom:8 }}>{cat.label} — {cat.systems.length} total systems</div>
                    <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
                      {CONDITION.map(c=>{
                        const cnt=cat.systems.filter(s=>s.cond===c).length;
                        return(
                          <div key={c} style={{ flex:1,background:COND_BG[c],border:`1px solid ${COND_HEX[c]}33`,
                            borderRadius:8,padding:"6px 8px",textAlign:"center" }}>
                            <div style={{ fontSize:14,fontWeight:900,color:COND_HEX[c],fontFamily:"monospace" }}>{cnt}</div>
                            <div style={{ fontSize:9,color:C.muted,marginTop:2 }}>{c}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Management split */}
            <div style={card()}>
              <div style={{ padding:"13px 18px",borderBottom:`1px solid ${C.border}`,
                fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>OPSB vs OPERATOR MANAGED</div>
              <div style={{ padding:"16px 18px" }}>
                {["OPSB","Operator"].map(m=>{
                  const ps=ALL_PROJECTS.filter(p=>p.managed===m);
                  const mb=ps.reduce((s,p)=>s+p.budget,0);
                  return(
                    <div key={m} style={{ marginBottom:18 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                        <span style={{ fontWeight:700,color:C.text }}>{m==="OPSB"?"District-Managed (OPSB)":"School Operator-Managed"}</span>
                        <span style={{ color:"#4fc3f7",fontWeight:700 }}>{fmt(mb)}</span>
                      </div>
                      <div style={{ fontSize:11,color:C.muted,marginBottom:5 }}>{ps.length} projects · {new Set(ps.map(p=>p.school)).size} schools</div>
                      <Bar value={mb} max={totBudget} color={m==="OPSB"?"#4fc3f7":"#66bb6a"}/>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top deferred schools */}
            <div style={card()}>
              <div style={{ padding:"13px 18px",borderBottom:`1px solid ${C.border}`,
                fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>TOP 8 SCHOOLS — DEFERRED MAINTENANCE</div>
              <div style={{ padding:"8px 0" }}>
                {[...ALL_FACILITIES].sort((a,b)=>b.deferred-a.deferred).slice(0,8).map((f,i)=>(
                  <div key={f.name} style={{ display:"grid",gridTemplateColumns:"20px 1fr 80px 70px",
                    gap:10,alignItems:"center",padding:"8px 18px",
                    borderBottom:`1px solid #060c14`,cursor:"pointer" }}
                    onClick={()=>{setModule("facility");setFacSel(f.name);}}>
                    <span style={{ fontSize:11,fontWeight:900,color:C.muted,fontFamily:"monospace" }}>#{i+1}</span>
                    <div>
                      <div style={{ fontSize:12,fontWeight:700,color:"#c8e4f8" }}>{f.name}</div>
                      <div style={{ fontSize:10,color:C.muted }}>{f.zone} · {f.age}yr</div>
                    </div>
                    <FCIRing value={f.fci}/>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:13,fontWeight:900,color:"#f97316",fontFamily:"monospace" }}>{fmt(f.deferred)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ CAPITAL PROJECTS ══ */}
        {module==="capital" && (
          <div style={{ display:"grid",gridTemplateColumns:capSel?"1fr 340px":"1fr",gap:16 }}>
            <div style={card()}>
              <div style={{ padding:"12px 16px",borderBottom:`1px solid ${C.border}` }}>
                <div style={{ display:"flex",gap:8,flexWrap:"wrap",alignItems:"center" }}>
                  <input style={inp} placeholder="Search school, type, ID…" value={capSearch} onChange={e=>setCapSearch(e.target.value)}/>
                  <select style={sel()} value={capStatus} onChange={e=>setCapStatus(e.target.value)}>
                    <option value="All">All Statuses</option>
                    {PROJ_STATUS.map(s=><option key={s}>{s}</option>)}
                  </select>
                  <select style={sel()} value={capManaged} onChange={e=>setCapManaged(e.target.value)}>
                    <option value="All">All Types</option>
                    <option value="OPSB">OPSB-Managed</option>
                    <option value="Operator">Operator-Managed</option>
                  </select>
                  <select style={sel()} value={capCMO} onChange={e=>setCapCMO(e.target.value)}>
                    <option value="All">All CMOs</option>
                    {CMO_LIST.map(c=><option key={c}>{c}</option>)}
                  </select>
                  <select style={sel()} value={capSort} onChange={e=>setCapSort(e.target.value)}>
                    <option value="budget">Sort: Budget</option>
                    <option value="spent">Sort: Spent</option>
                    <option value="school">Sort: School</option>
                    <option value="dbe">Sort: DBE</option>
                  </select>
                  <span style={{ marginLeft:"auto",color:C.muted,fontSize:11 }}>{filteredCap.length} projects</span>
                </div>
              </div>
              <div style={{ overflowX:"auto",maxHeight:"calc(100vh - 310px)",overflowY:"auto" }}>
                <table style={{ width:"100%",borderCollapse:"collapse" }}>
                  <thead><tr>
                    {["ID","School","CMO","Type","Managed","Status","Budget","Spent%","DBE","Mgr"].map(h=>(
                      <th key={h} style={th}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {filteredCap.map((p,i)=>{
                      const sp=pct(p.spent,p.budget);
                      return(
                        <tr key={p.id}
                          style={{ background:capSel?.id===p.id?"#0d2040":i%2===0?"#080e1a":"#060a10",cursor:"pointer" }}
                          onClick={()=>setCapSel(capSel?.id===p.id?null:p)}>
                          <td style={td({fontFamily:"monospace",color:"#4fc3f7",fontSize:11})}>{p.id}</td>
                          <td style={td({fontWeight:700,color:"#d0e8ff",maxWidth:170})}>
                            <div style={{ overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{p.school}</div>
                          </td>
                          <td style={td({color:C.muted,fontSize:11})}>{p.cmo}</td>
                          <td style={td({color:"#a0c8e0"})}>{p.type}</td>
                          <td style={td()}>
                            <span style={{ fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:10,
                              background:p.managed==="OPSB"?"#0d2a4a":"#1a2d0a",
                              color:p.managed==="OPSB"?"#4fc3f7":"#81c784",
                              border:`1px solid ${p.managed==="OPSB"?"#1a5070":"#2a5020"}` }}>{p.managed}</span>
                          </td>
                          <td style={td()}><StatBadge status={p.status}/></td>
                          <td style={td({fontWeight:700,color:C.text,fontFamily:"monospace"})}>{fmt(p.budget)}</td>
                          <td style={td({minWidth:80})}>
                            <div style={{ fontSize:11,color:sp>90?"#ef9a9a":sp>70?"#ffcc80":"#81c784",marginBottom:3,fontWeight:700 }}>{sp}%</div>
                            <Bar value={p.spent} max={p.budget} color={sp>90?"#e53935":sp>70?"#ffa726":"#43a047"}/>
                          </td>
                          <td style={td()}>
                            <span style={{ fontSize:11,fontWeight:700,color:p.dbeActual>=p.dbeGoal?"#66bb6a":"#ffa726" }}>{p.dbeActual}%</span>
                            <span style={{ fontSize:10,color:C.muted }}>/{p.dbeGoal}%</span>
                          </td>
                          <td style={td({color:C.muted,fontSize:11})}>{p.manager}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            {capSel&&<ProjectDetail p={capSel} onClose={()=>setCapSel(null)}/>}
          </div>
        )}

        {/* ══ FACILITY & MEP ══ */}
        {module==="facility" && (
          <div>
            <div style={{ display:"flex",gap:8,marginBottom:14,alignItems:"center",flexWrap:"wrap" }}>
              <input style={inp} placeholder="Search school…" value={facSearch} onChange={e=>setFacSearch(e.target.value)}/>
              <select style={sel()} value={facZone} onChange={e=>setFacZone(e.target.value)}>
                <option value="All">All Zones</option>
                {ZONES.map(z=><option key={z}>{z}</option>)}
              </select>
              <select style={sel()} value={facSort} onChange={e=>setFacSort(e.target.value)}>
                <option value="fci">Sort: Risk Index</option>
                <option value="cost">Sort: Deferred Cost</option>
                <option value="age">Sort: Age</option>
                <option value="name">Sort: Name</option>
              </select>
              <div style={{ marginLeft:"auto",display:"flex",gap:4 }}>
                {[{k:"heatmap",l:"Heatmap"},{k:"list",l:"List"},{k:"systems",l:"Systems"}].map(t=>(
                  <button key={t.k} onClick={()=>setFacView(t.k)} style={{
                    padding:"5px 14px",borderRadius:6,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,
                    background:facView===t.k?"#0c3a5a":"#0a1825",color:facView===t.k?"#0ea5e9":C.muted }}>
                    {t.l}
                  </button>
                ))}
              </div>
            </div>

            {/* Heatmap */}
            {facView==="heatmap"&&(
              <div style={{ display:"grid",gridTemplateColumns:facSel?"1fr 360px":"1fr",gap:16 }}>
                <div style={card()}>
                  <div style={{ padding:"11px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:12,alignItems:"center",flexWrap:"wrap" }}>
                    <span style={{ fontSize:11,fontWeight:700,color:"#3a8aaa",letterSpacing:"0.07em" }}>FACILITY CONDITION INDEX — 65 SCHOOLS</span>
                    <div style={{ marginLeft:"auto",display:"flex",gap:8 }}>
                      {CONDITION.map(c=>(
                        <span key={c} style={{ display:"flex",alignItems:"center",gap:3,fontSize:10 }}>
                          <span style={{ width:7,height:7,borderRadius:2,background:COND_HEX[c] }}/>
                          <span style={{ color:C.muted }}>{c}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ padding:14,display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:8 }}>
                    {filteredFac.map(f=>{
                      const fp=Math.round(f.fci*100);
                      const fc=fp>40?"#ef4444":fp>25?"#f97316":fp>12?"#eab308":"#22c55e";
                      const fb=fp>40?"#180505":fp>25?"#180900":fp>12?"#181400":"#051805";
                      const isSel=facSel===f.name;
                      return(
                        <div key={f.name} onClick={()=>setFacSel(isSel?null:f.name)}
                          style={{ background:isSel?"#0c2040":fb,
                            border:`1px solid ${isSel?"#0284c7":fc+"44"}`,
                            borderRadius:8,padding:"10px 11px",cursor:"pointer",
                            boxShadow:isSel?"0 0 0 2px #0284c7":"none",transition:"all 0.2s" }}>
                          <div style={{ fontSize:10,fontWeight:700,color:fc,marginBottom:3,lineHeight:1.3 }}>{f.name}</div>
                          <div style={{ fontSize:9,color:C.muted,marginBottom:6 }}>{f.zone} · {f.age}yr</div>
                          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                            <div style={{ fontSize:15,fontWeight:900,color:fc,fontFamily:"monospace" }}>{fp}%</div>
                            <div style={{ fontSize:9,color:C.muted }}>FCI</div>
                          </div>
                          <Bar value={fp} max={100} color={fc} h={3}/>
                          <div style={{ marginTop:5,display:"flex",gap:2 }}>
                            {["hvac","piping","struct"].map((k,si)=>{
                              const worst=f[k].sort((a,b)=>condRank(a.cond)-condRank(b.cond))[0];
                              return <div key={si} style={{ flex:1,height:3,borderRadius:2,background:worst?COND_HEX[worst.cond]:"#22c55e" }}/>;
                            })}
                          </div>
                          <div style={{ display:"flex",justifyContent:"space-between",marginTop:2,fontSize:8,color:"#1a4060" }}>
                            <span>HVAC</span><span>PIPE</span><span>STR</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {facSel&&<FacilityDetail f={ALL_FACILITIES.find(f=>f.name===facSel)} onClose={()=>setFacSel(null)}/>}
              </div>
            )}

            {/* List */}
            {facView==="list"&&(
              <div style={card()}>
                <div style={{ overflowX:"auto",maxHeight:"calc(100vh - 280px)",overflowY:"auto" }}>
                  <table style={{ width:"100%",borderCollapse:"collapse" }}>
                    <thead><tr>
                      {["School","Zone","CMO","Built/Age","HVAC","Piping","Structural","FCI","Deferred $"].map(h=>(
                        <th key={h} style={th}>{h}</th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {filteredFac.map((f,i)=>{
                        const hw=f.hvac.sort((a,b)=>condRank(a.cond)-condRank(b.cond))[0];
                        const pw=f.piping.sort((a,b)=>condRank(a.cond)-condRank(b.cond))[0];
                        const sw=f.struct.sort((a,b)=>condRank(a.cond)-condRank(b.cond))[0];
                        const fp=Math.round(f.fci*100);
                        const fc=fp>40?"#ef4444":fp>25?"#f97316":fp>12?"#eab308":"#22c55e";
                        return(
                          <tr key={f.name} style={{ background:i%2===0?"#080e1a":"#060a10",cursor:"pointer" }}
                            onClick={()=>{setFacView("heatmap");setFacSel(f.name);}}>
                            <td style={td({fontWeight:700,color:"#d0e8f8"})}>{f.name}</td>
                            <td style={td({color:C.muted,fontSize:11})}>{f.zone}</td>
                            <td style={td({color:C.muted,fontSize:11})}>{f.cmo}</td>
                            <td style={td({fontFamily:"monospace",color:"#7ab0cc",fontSize:11})}>{f.built}/{f.age}yr</td>
                            <td style={td()}>{hw&&<CondBadge cond={hw.cond}/>}</td>
                            <td style={td()}>{pw&&<CondBadge cond={pw.cond}/>}</td>
                            <td style={td()}>{sw&&<CondBadge cond={sw.cond}/>}</td>
                            <td style={td()}><span style={{ fontSize:14,fontWeight:900,color:fc,fontFamily:"monospace" }}>{fp}%</span></td>
                            <td style={td({fontFamily:"monospace",fontSize:12,fontWeight:700,color:"#f97316"})}>{fmt(f.deferred)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Systems analysis */}
            {facView==="systems"&&(
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16 }}>
                {[
                  { title:"HVAC SYSTEMS",    key:"hvac",   color:"#0ea5e9", issues:ISSUE_HVAC },
                  { title:"PIPING SYSTEMS",  key:"piping", color:"#a78bfa", issues:ISSUE_PIPE },
                  { title:"STRUCTURAL",      key:"struct", color:"#f97316", issues:ISSUE_STRUCT },
                ].map(col=>{
                  const allSys=ALL_FACILITIES.flatMap(f=>f[col.key]);
                  const byCond={}; CONDITION.forEach(c=>byCond[c]=allSys.filter(s=>s.cond===c).length);
                  const topIss={}; allSys.flatMap(s=>s.issues).forEach(i=>topIss[i]=(topIss[i]||0)+1);
                  const sorted=Object.entries(topIss).sort((a,b)=>b[1]-a[1]).slice(0,6);
                  return(
                    <div key={col.key} style={card()}>
                      <div style={{ padding:"13px 18px",borderBottom:`1px solid ${C.border}` }}>
                        <div style={{ fontSize:11,fontWeight:700,color:col.color,letterSpacing:"0.08em" }}>{col.title}</div>
                        <div style={{ fontSize:10,color:C.muted,marginTop:2 }}>
                          {allSys.length} systems · {fmt(allSys.reduce((s,x)=>s+(x.replaceCost||0),0))} replacement value
                        </div>
                      </div>
                      <div style={{ padding:"14px 18px" }}>
                        {CONDITION.map(c=>(
                          <div key={c} style={{ marginBottom:9 }}>
                            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:3 }}>
                              <CondBadge cond={c}/><span style={{ fontSize:11,color:C.muted }}>{byCond[c]}</span>
                            </div>
                            <Bar value={byCond[c]} max={allSys.length} color={COND_HEX[c]}/>
                          </div>
                        ))}
                        <div style={{ fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.1em",
                          marginTop:16,marginBottom:8,textTransform:"uppercase" }}>Top Active Issues</div>
                        {sorted.length===0?<div style={{ color:C.muted,fontSize:11 }}>None logged</div>
                          :sorted.map(([iss,cnt])=>(
                          <div key={iss} style={{ display:"flex",justifyContent:"space-between",
                            padding:"5px 0",borderBottom:"1px solid #0a1825" }}>
                            <span style={{ fontSize:11,color:"#d0a060" }}>{iss}</span>
                            <span style={{ fontSize:12,fontWeight:700,color:"#f97316",fontFamily:"monospace" }}>{cnt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ══ DBE COMPLIANCE ══ */}
        {module==="dbe"&&(
          <div style={{ display:"grid",gridTemplateColumns:"280px 1fr",gap:16 }}>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              <div style={card({padding:20})}>
                <div style={{ fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:12 }}>DBE SUMMARY</div>
                {[
                  { l:"Projects Meeting Goal", v:ALL_PROJECTS.filter(p=>p.dbeActual>=p.dbeGoal).length, c:"#22c55e" },
                  { l:"Projects At Risk",       v:dbeAtRisk,    c:"#f97316" },
                  { l:"Compliance Rate",         v:`${pct(ALL_PROJECTS.filter(p=>p.dbeActual>=p.dbeGoal).length,ALL_PROJECTS.length)}%`, c:"#4fc3f7" },
                  { l:"Avg DBE Actual",          v:`${Math.round(ALL_PROJECTS.reduce((s,p)=>s+p.dbeActual,0)/ALL_PROJECTS.length)}%`, c:"#a78bfa" },
                ].map(item=>(
                  <div key={item.l} style={{ display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid #0d1e30` }}>
                    <span style={{ color:C.muted,fontSize:12 }}>{item.l}</span>
                    <span style={{ color:item.c,fontWeight:900,fontSize:18,fontFamily:"monospace" }}>{item.v}</span>
                  </div>
                ))}
              </div>
              <div style={card({padding:20})}>
                <div style={{ fontSize:9,color:C.muted,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>DBE BY CMO</div>
                {CMO_LIST.slice(0,8).map(cmo=>{
                  const ps=ALL_PROJECTS.filter(p=>p.cmo===cmo);
                  if(!ps.length) return null;
                  const avg=Math.round(ps.reduce((s,p)=>s+p.dbeActual,0)/ps.length);
                  const goal=Math.round(ps.reduce((s,p)=>s+p.dbeGoal,0)/ps.length);
                  return(
                    <div key={cmo} style={{ marginBottom:10 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:3 }}>
                        <span style={{ fontSize:11,color:"#a0c8e0" }}>{cmo}</span>
                        <span style={{ fontSize:11,fontWeight:700,color:avg>=goal?"#22c55e":"#f97316" }}>{avg}% / {goal}%</span>
                      </div>
                      <Bar value={avg} max={100} color={avg>=goal?"#22c55e":"#f97316"}/>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={card()}>
              <div style={{ padding:"12px 18px",borderBottom:`1px solid ${C.border}`,fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>
                DBE COMPLIANCE — ALL PROJECTS (SORTED BY GAP)
              </div>
              <div style={{ overflowY:"auto",maxHeight:"calc(100vh - 280px)" }}>
                <table style={{ width:"100%",borderCollapse:"collapse" }}>
                  <thead><tr>
                    {["ID","School","Type","DBE Goal","DBE Actual","Gap","Status"].map(h=><th key={h} style={th}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {[...ALL_PROJECTS].sort((a,b)=>(a.dbeActual-a.dbeGoal)-(b.dbeActual-b.dbeGoal)).map((p,i)=>{
                      const gap=p.dbeActual-p.dbeGoal;
                      return(
                        <tr key={p.id} style={{ background:i%2===0?"#080e1a":"#060a10" }}>
                          <td style={td({fontFamily:"monospace",color:"#4fc3f7",fontSize:11})}>{p.id}</td>
                          <td style={td({fontWeight:700,color:"#c8dff0",maxWidth:160})}>
                            <div style={{ overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{p.school}</div>
                          </td>
                          <td style={td({color:"#a0c8e0",fontSize:11})}>{p.type}</td>
                          <td style={td({color:C.muted})}>{p.dbeGoal}%</td>
                          <td style={td({fontWeight:700,color:gap>=0?"#22c55e":"#f97316"})}>{p.dbeActual}%</td>
                          <td style={td({fontWeight:700,color:gap>=0?"#22c55e":"#ef4444"})}>{gap>=0?`+${gap}%`:`${gap}%`}</td>
                          <td style={td()}>{gap>=0
                            ?<span style={{ fontSize:10,color:"#22c55e",fontWeight:700 }}>✓ Compliant</span>
                            :<span style={{ fontSize:10,color:"#ef4444",fontWeight:700 }}>⚠ At Risk</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ══ REPAIR PRIORITIES ══ */}
        {module==="priorities"&&(
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
            {[
              { title:"CRITICAL HVAC — IMMEDIATE ACTION",  key:"hvac",   color:"#ef4444", glow:"#ef4444", tagC:"#fca5a5", tagBg:"#2d0808", tagBorder:"#5a1010" },
              { title:"CRITICAL PIPING — WATER DAMAGE RISK", key:"piping", color:"#a78bfa", glow:"#a78bfa", tagC:"#c4b5fd", tagBg:"#1e0d3a", tagBorder:"#4a2a7a" },
              { title:"CRITICAL STRUCTURAL — SAFETY RISK", key:"struct", color:"#f97316", glow:"#f97316", tagC:"#fdba74", tagBg:"#2d1200", tagBorder:"#5a3000" },
            ].map(col=>(
              <div key={col.key} style={card()}>
                <div style={{ padding:"12px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:8,alignItems:"center" }}>
                  <span style={{ width:7,height:7,borderRadius:"50%",background:col.color,
                    boxShadow:pulse?`0 0 8px ${col.glow}`:"none",transition:"box-shadow 0.4s" }}/>
                  <span style={{ fontSize:11,fontWeight:700,color:col.color,letterSpacing:"0.07em" }}>{col.title}</span>
                </div>
                <div style={{ maxHeight:340,overflowY:"auto" }}>
                  {ALL_FACILITIES.filter(f=>f[col.key].some(s=>s.cond==="Critical")).flatMap(f=>
                    f[col.key].filter(s=>s.cond==="Critical").map((sys,i)=>(
                      <div key={`${f.name}-${i}`} style={{ padding:"10px 18px",borderBottom:`1px solid ${C.border}`,cursor:"pointer" }}
                        onClick={()=>{setModule("facility");setFacSel(f.name);}}>
                        <div style={{ display:"flex",justifyContent:"space-between",marginBottom:3 }}>
                          <span style={{ fontSize:12,fontWeight:700,color:"#d0e8f8" }}>{f.name}</span>
                          <span style={{ fontSize:12,fontWeight:700,color:col.color,fontFamily:"monospace" }}>{fmt(sys.replaceCost)}</span>
                        </div>
                        <div style={{ fontSize:10,color:C.muted,marginBottom:4 }}>
                          {sys.sys}{sys.tons?` · ${sys.tons} tons`:""}
                          {sys.material?` · ${sys.material}`:""}
                          {sys.linealFt?` · ${sys.linealFt} LF`:""} · {f.zone} · {f.age}yr old
                        </div>
                        {sys.issues.map((iss,j)=>(
                          <span key={j} style={{ fontSize:9,color:col.tagC,background:col.tagBg,
                            border:`1px solid ${col.tagBorder}`,borderRadius:4,padding:"1px 6px",marginRight:4 }}>{iss}</span>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}

            {/* Top 10 Total Exposure */}
            <div style={card()}>
              <div style={{ padding:"12px 18px",borderBottom:`1px solid ${C.border}`,fontSize:11,fontWeight:700,color:"#4a8aaa",letterSpacing:"0.07em" }}>
                TOP 10 — COMBINED CAPITAL + DEFERRED EXPOSURE
              </div>
              <div style={{ padding:"6px 0" }}>
                {[...SCHOOLS.map(sch=>{
                  const capTotal=ALL_PROJECTS.filter(p=>p.school===sch.name).reduce((s,p)=>s+p.budget,0);
                  const fac=ALL_FACILITIES.find(f=>f.name===sch.name);
                  const total=capTotal+(fac?.deferred||0);
                  return { name:sch.name, zone:sch.zone, capTotal, deferred:fac?.deferred||0, fci:fac?.fci||0, total };
                })].sort((a,b)=>b.total-a.total).slice(0,10).map((sch,i)=>(
                  <div key={sch.name} style={{ display:"grid",gridTemplateColumns:"22px 1fr 90px 90px 80px",
                    gap:10,alignItems:"center",padding:"9px 18px",borderBottom:`1px solid #060c14`,cursor:"pointer" }}
                    onClick={()=>{setModule("facility");setFacSel(sch.name);}}>
                    <span style={{ fontSize:11,fontWeight:900,color:C.muted,fontFamily:"monospace" }}>#{i+1}</span>
                    <div>
                      <div style={{ fontSize:12,fontWeight:700,color:"#c8e4f8" }}>{sch.name}</div>
                      <div style={{ fontSize:10,color:C.muted }}>{sch.zone}</div>
                    </div>
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:11,color:"#4fc3f7",fontFamily:"monospace",fontWeight:700 }}>{fmt(sch.capTotal)}</div>
                      <div style={{ fontSize:9,color:C.muted }}>Capital</div>
                    </div>
                    <div style={{ textAlign:"center" }}>
                      <div style={{ fontSize:11,color:"#f97316",fontFamily:"monospace",fontWeight:700 }}>{fmt(sch.deferred)}</div>
                      <div style={{ fontSize:9,color:C.muted }}>Deferred</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:13,fontWeight:900,color:"#fbbf24",fontFamily:"monospace" }}>{fmt(sch.total)}</div>
                      <div style={{ fontSize:9,color:C.muted }}>Total</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ CFM AIR QUALITY ══ */}
        {module==="airquality"&&(
          <CFMModule onSchoolClick={(name)=>{setModule("facility");setFacSel(name);}}/>
        )}


      </div>
    </div>
  );
}
