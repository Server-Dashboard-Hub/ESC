import{r as I,a as ua,R as ya}from"./react-nf7bT_Uh.js";(function(){const g=document.createElement("link").relList;if(g&&g.supports&&g.supports("modulepreload"))return;for(const P of document.querySelectorAll('link[rel="modulepreload"]'))T(P);new MutationObserver(P=>{for(const O of P)if(O.type==="childList")for(const J of O.addedNodes)J.tagName==="LINK"&&J.rel==="modulepreload"&&T(J)}).observe(document,{childList:!0,subtree:!0});function z(P){const O={};return P.integrity&&(O.integrity=P.integrity),P.referrerPolicy&&(O.referrerPolicy=P.referrerPolicy),P.crossOrigin==="use-credentials"?O.credentials="include":P.crossOrigin==="anonymous"?O.credentials="omit":O.credentials="same-origin",O}function T(P){if(P.ep)return;P.ep=!0;const O=z(P);fetch(P.href,O)}})();var kr={exports:{}},Xt={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wa=I,va=Symbol.for("react.element"),ka=Symbol.for("react.fragment"),ja=Object.prototype.hasOwnProperty,Sa=wa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,za={key:!0,ref:!0,__self:!0,__source:!0};function jr(r,g,z){var T,P={},O=null,J=null;z!==void 0&&(O=""+z),g.key!==void 0&&(O=""+g.key),g.ref!==void 0&&(J=g.ref);for(T in g)ja.call(g,T)&&!za.hasOwnProperty(T)&&(P[T]=g[T]);if(r&&r.defaultProps)for(T in g=r.defaultProps,g)P[T]===void 0&&(P[T]=g[T]);return{$$typeof:va,type:r,key:O,ref:J,props:P,_owner:Sa.current}}Xt.Fragment=ka;Xt.jsx=jr;Xt.jsxs=jr;kr.exports=Xt;var e=kr.exports,ar={},hr=ua;ar.createRoot=hr.createRoot,ar.hydrateRoot=hr.hydrateRoot;const Na=1900,Ca=()=>window.matchMedia("(pointer:fine)").matches;function ir(){const r=document.documentElement;if(r.style.zoom="",!Ca()){r.classList.remove("zl");return}r.classList.add("zl");const g=r.clientWidth;g<50||(r.style.zoom=(g/Na).toFixed(4))}ir();window.addEventListener("resize",ir);window.addEventListener("load",ir);const Ia={apiKey:"AIzaSyBH4kCFQRjnBbd4cJDDuGSxJbRQAnUQWHw",authDomain:"esc-connect-7bdfe.firebaseapp.com",databaseURL:"https://esc-connect-7bdfe-default-rtdb.europe-west1.firebasedatabase.app",projectId:"esc-connect-7bdfe",storageBucket:"esc-connect-7bdfe.firebasestorage.app",messagingSenderId:"432112365589",appId:"1:432112365589:web:9af0cdb510f2380935de1c"},Zt={"johnlp1350@gmail.com":{id:"j3",isAdmin:!0},"stahmeln05@gmail.com":{id:"j2",isAdmin:!1},"lucioosy@gmail.com":{id:"j4",isAdmin:!1},"br0k3n.f41ry@gmail.com":{id:"j1",isAdmin:!1}},Ut=[["af","Afghanistan"],["al","Albania"],["am","Armenia"],["au","Australia"],["at","Austria"],["az","Azerbaijan"],["bh","Bahrain"],["bd","Bangladesh"],["by","Belarus"],["be","Belgium"],["bt","Bhutan"],["ba","Bosnia and Herzegovina"],["bn","Brunei"],["bg","Bulgaria"],["kh","Cambodia"],["ca","Canada"],["cn","China"],["hr","Croatia"],["cy","Cyprus"],["cz","Czechia"],["dk","Denmark"],["ee","Estonia"],["fi","Finland"],["fr","France"],["ge","Georgia"],["de","Germany"],["gr","Greece"],["hk","Hong Kong"],["hu","Hungary"],["is","Iceland"],["in","India"],["id","Indonesia"],["ir","Iran"],["iq","Iraq"],["ie","Ireland"],["il","Israel"],["it","Italy"],["jp","Japan"],["jo","Jordan"],["kz","Kazakhstan"],["kw","Kuwait"],["kg","Kyrgyzstan"],["la","Laos"],["lb","Lebanon"],["lv","Latvia"],["lt","Lithuania"],["lu","Luxembourg"],["mo","Macau"],["my","Malaysia"],["mv","Maldives"],["mt","Malta"],["md","Moldova"],["mc","Monaco"],["mn","Mongolia"],["me","Montenegro"],["ma","Morocco"],["mm","Myanmar"],["np","Nepal"],["nl","Netherlands"],["nz","New Zealand"],["kp","North Korea"],["mk","North Macedonia"],["no","Norway"],["om","Oman"],["pk","Pakistan"],["ps","Palestine"],["ph","Philippines"],["pl","Poland"],["pt","Portugal"],["qa","Qatar"],["ro","Romania"],["ru","Russia"],["sa","Saudi Arabia"],["sm","San Marino"],["rs","Serbia"],["sg","Singapore"],["sk","Slovakia"],["si","Slovenia"],["kr","South Korea"],["es","Spain"],["lk","Sri Lanka"],["se","Sweden"],["ch","Switzerland"],["sy","Syria"],["tw","Taiwan"],["tj","Tajikistan"],["th","Thailand"],["tr","Türkiye"],["tm","Turkmenistan"],["ua","Ukraine"],["ae","United Arab Emirates"],["gb","United Kingdom"],["uz","Uzbekistan"],["vn","Vietnam"],["ye","Yemen"]],we={};for(let r=0;r<Ut.length;r++)we[Ut[r][0]]=Ut[r][1];const Ta={af:"AFG",al:"ALB",am:"ARM",au:"AUS",at:"AUT",az:"AZE",bh:"BHR",bd:"BGD",by:"BLR",be:"BEL",bt:"BTN",ba:"BIH",bn:"BRN",bg:"BGR",kh:"KHM",ca:"CAN",cn:"CHN",hr:"CRO",cy:"CYP",cz:"CZE",dk:"DNK",ee:"EST",fi:"FIN",fr:"FRA",ge:"GEO",de:"GER",gr:"GRE",hk:"HKG",hu:"HUN",is:"ISL",in:"IND",id:"IDN",ir:"IRN",iq:"IRQ",ie:"IRL",il:"ISR",it:"ITA",jp:"JPN",jo:"JOR",kz:"KAZ",kw:"KWT",kg:"KGZ",la:"LAO",lb:"LBN",lv:"LVA",lt:"LTU",lu:"LUX",mo:"MAC",my:"MYS",mv:"MDV",mt:"MLT",md:"MDA",mc:"MCO",mn:"MNG",me:"MNE",ma:"MAR",mm:"MMR",np:"NPL",nl:"NED",nz:"NZL",kp:"PRK",mk:"MKD",no:"NOR",om:"OMN",pk:"PAK",ps:"PSE",ph:"PHL",pl:"POL",pt:"POR",qa:"QAT",ro:"ROU",ru:"RUS",sa:"SAU",sm:"SMR",rs:"SRB",sg:"SGP",sk:"SVK",si:"SVN",kr:"KOR",es:"ESP",lk:"LKA",se:"SWE",ch:"SUI",sy:"SYR",tw:"TWN",tj:"TJK",th:"THA",tr:"TUR",tm:"TKM",ua:"UKR",ae:"ARE",gb:"GBR",uz:"UZB",vn:"VNM",ye:"YEM"},Tt={sf1:"Semi-final 1",sf2:"Semi-final 2",final:"Grand Final"},fr={sf1:15,sf2:15,final:26},xt="esc-scoreboard-v2",er="esc-me",zt=r=>r?Ta[r.toLowerCase()]||r.toUpperCase():"",wt=["255,45,149","34,211,238","74,222,128","168,85,247"],B=r=>String(r||""),Ht=r=>+String(r).split("-").pop(),Dt=r=>{if(!r)return"";const g=String(r).trim();return g?/^https?:\/\//i.test(g)?g:"./Bilder/"+g.replace(/^\.?\/+/,"").replace(/^Bilder\//,""):""},bt={key:null,t:0,val:null,nq:!1},st=r=>{if(Number(r)===12)return"background:linear-gradient(160deg, #d8b4fe 0%, #a855f7 30%, #6b21a8 80%, #3b0764 100%);color:rgba(255,255,255,0.8);text-shadow:0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);border:1.5px solid #f3e8ff;box-shadow:0 0 20px rgba(168,85,247,0.6), 0 4px 12px rgba(59,7,100,0.6), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -2px 5px rgba(0,0,0,0.5);";if(Number(r)===10)return"background:linear-gradient(160deg, #ffecb3 0%, #ffd166 50%, #f5b93a 100%);color:rgba(255,255,255,0.8);text-shadow:0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);border:1.5px solid #fff4c9;box-shadow:0 0 18px rgba(255,209,102,0.55), 0 3px 10px rgba(180,120,0,0.35), inset 0 1.5px 0 rgba(255,255,255,0.7), inset 0 -2px 5px rgba(150,90,0,0.35);";const g={1:"#e0233c",2:"#ec5a4a",3:"#f28d80",4:"#f8bfb5",5:"#f5f5f5",6:"#d0ebdc",7:"#a4dcb6",8:"#62c68a",9:"#1aa85e"},z={1:"#8f0f26",2:"#b8352a",3:"#c25f52",4:"#d4968b",5:"#c9c9c9",6:"#8dc0a1",7:"#66b283",8:"#3a9f60",9:"#0b7a40"},T={1:"#ff6a7e",2:"#ff9a8c",3:"#ffb5aa",4:"#ffd7d0",5:"#b0b0b0",6:"#e0f4e8",7:"#bbe9ca",8:"#8cdaa9",9:"#4fd48a"},P=g[r]||"#f5f5f5",O=z[r]||"#c9c9c9",J=T[r]||"#b0b0b0";return`background: linear-gradient(160deg, ${P} 0%, ${O} 100%);color: rgba(255,255,255,0.8);text-shadow: 0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55);border: 1.5px solid ${J};box-shadow: 0 4px 12px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.3);`},or=()=>({jury:[{id:"j1",name:"Livin"},{id:"j2",name:"Tabi"},{id:"j3",name:"Poki"},{id:"j4",name:"Kiri"}],songs:[],years:[],ratings:{},pred:{},qualPred:{},liveState:{},battleHidden:!1,autoHardReset:!1,livePredictionMode:!1,boycotted:{}}),Ea=()=>{try{const r=JSON.parse(localStorage.getItem(xt));if(r&&r.jury)return r.qualPred=r.qualPred||{},r.liveState=r.liveState||{},r}catch{}return or()},nr=r=>r.sort((g,z)=>{const T=g.customNo!==void 0&&g.customNo!==null&&g.customNo!==""?parseFloat(g.customNo):Ht(g.id),P=z.customNo!==void 0&&z.customNo!==null&&z.customNo!==""?parseFloat(z.customNo):Ht(z.id);return!isNaN(T)&&!isNaN(P)?T-P:String(T).localeCompare(String(P))}),mr=r=>{const g={jury:{},songs:{},years:{},ratings:r.ratings,pred:r.pred,qualPred:r.qualPred,liveState:r.liveState,battleHidden:r.battleHidden||!1,autoHardReset:r.autoHardReset||!1,livePredictionMode:r.livePredictionMode||!1,boycotted:r.boycotted||{}};for(let z=0;z<r.jury.length;z++)g.jury[r.jury[z].id]={name:r.jury[z].name};for(let z=0;z<r.songs.length;z++){const T=r.songs[z];g.songs[T.id]={cc:T.cc,artist:T.artist,title:T.title,year:T.year}}for(let z=0;z<r.years.length;z++){const T=r.years[z],P={year:T.year,suffix:T.suffix,city:T.city,hostCc:T.hostCc,venue:T.venue,capacity:T.capacity,splitAfter:T.splitAfter,showDates:T.showDates,bgImage:T.bgImage,shows:{}};for(const O in T.shows){P.shows[O]={};const J=T.shows[O];for(let re=0;re<J.length;re++){const W=J[re];P.shows[O][W.id]={e:1,n:W.customNo,songId:W.songId,place:W.place,dq:W.dq,autoFinal:W.autoFinal}}}g.years[T.id]=P}return g},$t=(r,g,z)=>{g=g||"",z=z||{};for(const T in r){const P=r[T],O=g?g+"/"+T:T;P&&typeof P=="object"?$t(P,O,z):P!=null&&P!==""&&(z[O]=P)}return z},Fa=r=>{const g=or(),z=r.jury||{};for(let O=0;O<g.jury.length;O++)z[g.jury[O].id]&&z[g.jury[O].id].name&&(g.jury[O].name=z[g.jury[O].id].name);g.songs=[];const T=r.songs||{};for(const O in T)T.hasOwnProperty(O)&&g.songs.push(Object.assign({id:O},T[O]));g.years=[];const P=r.years||{};for(const O in P)if(P.hasOwnProperty(O)){const J=P[O],re={};if(J.shows){for(const W in J.shows)if(J.shows.hasOwnProperty(W)){const de=J.shows[W]||{},ne=[];for(const ee in de)if(de.hasOwnProperty(ee)){const ue=de[ee];ne.push({id:ee,songId:ue.songId,place:ue.place,customNo:ue.n,dq:ue.dq,autoFinal:ue.autoFinal})}nr(ne),re[W]=ne}}g.years.push({id:O,year:+J.year||+O.split("_")[0],suffix:J.suffix||"",city:J.city,hostCc:J.hostCc,venue:J.venue,capacity:J.capacity,splitAfter:J.splitAfter,showDates:J.showDates||{},bgImage:J.bgImage,shows:re})}return g.years.sort((O,J)=>J.year-O.year||J.id.localeCompare(O.id)),g.ratings=r.ratings||{},g.pred=r.pred||{},g.qualPred=r.qualPred||{},g.liveState=r.liveState||{},g.battleHidden=!!r.battleHidden,g.autoHardReset=!!r.autoHardReset,g.livePredictionMode=!!r.livePredictionMode,g.boycotted=r.boycotted||{},g},La=r=>r>=20?"background: linear-gradient(135deg, #ff0000, #800000); color: #fff; border: 2.5px solid #ff6666; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 0 15px rgba(255,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.3);":r>=15?"background: linear-gradient(135deg, #d90000, #660000); color: #fff; border: 2.5px solid #ff4d4d; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(217,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3);":r>=11?"background: linear-gradient(135deg, #b45309, #78350f); color: #fff; border: 2.5px solid #f59e0b; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(180,83,9,0.4), inset 0 1px 0 rgba(255,255,255,0.2);":r>=8?"background: linear-gradient(135deg, #f97316, #c2410c); color: #fff; border: 2.5px solid #fdba74; text-shadow: 0 1px 3px rgba(0,0,0,0.8); box-shadow: 0 4px 12px rgba(249,115,22,0.4), inset 0 1px 0 rgba(255,255,255,0.3);":r>=5?"background: linear-gradient(135deg, #facc15, #ca8a04); color: #422006; border: 2.5px solid #fef08a; text-shadow: 0 1px 2px rgba(255,255,255,0.6); box-shadow: 0 4px 12px rgba(250,204,21,0.4), inset 0 1px 0 rgba(255,255,255,0.5);":r>=3?"background: linear-gradient(135deg, #86efac, #22c55e); color: #052e16; border: 2.5px solid #bbf7d0; text-shadow: 0 1px 2px rgba(255,255,255,0.6); box-shadow: 0 4px 12px rgba(34,197,94,0.4), inset 0 1px 0 rgba(255,255,255,0.5);":"background: linear-gradient(135deg, #4ade80, #16a34a); color: #fff; border: 2.5px solid #86efac; text-shadow: 0 1px 3px rgba(0,0,0,0.6); box-shadow: 0 4px 12px rgba(22,163,74,0.4), inset 0 1px 0 rgba(255,255,255,0.4);",Vt=r=>r>=9.95&&r<=10.1?"10":r.toFixed(1),Ra=r=>r.length>=4?"0.85rem":void 0,Et=r=>String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Je=r=>{const g=String(r&&r.suffix||"").toLowerCase();return g.indexOf("junior")!==-1||g.indexOf("jesc")!==-1?"junior":g.indexOf("asia")!==-1?"asia":"esc"},ur=[["esc","Eurovision"],["asia","Asia"],["junior","Junior"]],Sr=r=>r==="asia"?"Asia":r==="junior"?"Junior":"";function tt(r){if(!r)return{};const g={};return r.split(";").forEach(z=>{const[T,...P]=z.split(":");if(!T||!P.length)return;const O=T.trim().replace(/-([a-z])/g,(J,re)=>re.toUpperCase());g[O]=P.join(":").trim()}),g}const Lt=({cc:r})=>e.jsx("img",{className:"flag","data-cc":r,src:`https://flagcdn.com/w40/${r}.png`,srcSet:`https://flagcdn.com/w40/${r}.png 1x, https://flagcdn.com/w80/${r}.png 2x`,width:"22",height:"15",alt:r.toUpperCase(),loading:"lazy",decoding:"async",onError:g=>{const z=g.target;if(!z.dataset.s){z.dataset.s=1,z.removeAttribute("srcset"),z.src=`https://flagcdn.com/w40/${r}.png`;return}const T=document.createElement("span");T.textContent=r.toUpperCase().split("").map(P=>String.fromCodePoint(127397+P.charCodeAt(0))).join("")+" ",z.replaceWith(T)}}),Wt=({t:r,size:g=14})=>{const z={width:g,height:g,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return r==="other"?e.jsxs("svg",{...z,children:[e.jsx("rect",{x:"4",y:"4",width:"7",height:"7",rx:"2"}),e.jsx("rect",{x:"13",y:"4",width:"7",height:"7",rx:"2"}),e.jsx("rect",{x:"4",y:"13",width:"7",height:"7",rx:"2"}),e.jsx("rect",{x:"13",y:"13",width:"7",height:"7",rx:"2"})]}):r==="asia"?e.jsxs("svg",{...z,children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("path",{d:"M3 12h18"}),e.jsx("path",{d:"M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z"})]}):r==="junior"?e.jsx("svg",{...z,fill:"currentColor",children:e.jsx("path",{d:"M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z"})}):e.jsxs("svg",{...z,children:[e.jsx("rect",{x:"9",y:"3",width:"6",height:"11",rx:"3"}),e.jsx("path",{d:"M5 11a7 7 0 0 0 14 0"}),e.jsx("path",{d:"M12 18v3"})]})},Bt=r=>{if(!r)return null;const g=Je(r),z=String(r.suffix||"").trim();if(g==="esc"&&!z)return null;const T=g==="asia"?"ct-asia":g==="junior"?"ct-junior":"ct-custom",P=g==="asia"?"Asia":g==="junior"?"Junior":z;return e.jsxs("span",{className:"ct-badge "+T,children:[(g==="asia"||g==="junior")&&e.jsx(Wt,{t:g,size:12}),P]})},zr=({value:r,onChange:g})=>e.jsx("div",{className:"ct-pick",children:[["esc","Eurovision"],["asia","Asia"],["junior","Junior"]].map(z=>e.jsxs("button",{type:"button",className:"ct-opt ct-opt-"+z[0]+(r===z[0]?" on":""),onClick:()=>g(z[0]),children:[e.jsx("span",{children:e.jsx(Wt,{t:z[0],size:22})}),z[1]]},z[0]))});let yr=!1;const Ma=()=>{const[r,g]=I.useState(!yr);return I.useEffect(()=>{if(!r)return;yr=!0;const z=setTimeout(()=>g(!1),2250);return()=>clearTimeout(z)},[r]),r?e.jsxs("div",{className:"esc-intro",onClick:()=>g(!1),"aria-hidden":"true",children:[e.jsx("div",{className:"esc-intro-glow"}),e.jsx("img",{className:"esc-intro-logo",src:"./ESCLOGO.png",alt:""})]}):null},tr=({y:r,className:g=""})=>!r||!r.venue?null:e.jsxs("div",{className:"venue-info "+g,children:[e.jsxs("span",{className:"venue-name",children:[e.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M3 20h18"}),e.jsx("path",{d:"M5 20V10c0-3 3.1-5 7-5s7 2 7 5v10"}),e.jsx("path",{d:"M9 20v-5h6v5"})]}),e.jsx("span",{children:r.venue})]}),r.capacity?e.jsxs("span",{className:"venue-cap",children:[e.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"9",cy:"8",r:"3.2"}),e.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"}),e.jsx("path",{d:"M16 5a3.2 3.2 0 0 1 0 6"}),e.jsx("path",{d:"M18 14.3c1.8.8 3 2.6 3 4.7"})]}),r.capacity]}):null]}),sr=({value:r,onSelect:g})=>{const[z,T]=I.useState(r||""),[P,O]=I.useState(!1),[J,re]=I.useState(""),W=I.useRef(null),de=I.useRef(null);I.useEffect(()=>{T(r||"")},[r]),I.useEffect(()=>{const ee=ue=>{W.current&&!W.current.contains(ue.target)&&O(!1)};return document.addEventListener("mousedown",ee),()=>document.removeEventListener("mousedown",ee)},[]);const ne=Ut.filter(ee=>ee[1].toLowerCase().indexOf((z||"").toLowerCase())!==-1);return e.jsxs("div",{className:"search-dropdown-container",ref:W,children:[e.jsx("input",{ref:de,placeholder:"Land suchen...",value:z,autoComplete:"off",onChange:ee=>{T(ee.target.value),re(""),O(!0)},onFocus:()=>O(!0),onClick:()=>O(!0),style:{width:"100%"}}),e.jsx("div",{className:"search-dropdown-results"+(P?" active":""),children:ne.length?ne.map(ee=>e.jsxs("div",{className:"search-dropdown-item",onMouseDown:ue=>{ue.preventDefault(),T(ee[1]),re(ee[0]),O(!1),g&&g(ee[0],ee[1])},children:[e.jsx(Lt,{cc:ee[0]})," ",e.jsx("span",{children:B(ee[1])})]},ee[0])):e.jsx("div",{className:"search-dropdown-item",style:{color:"var(--muted)"},children:"Kein Land gefunden"})})]})},Pa=({onSave:r,onClose:g})=>{const[z,T]=I.useState(new Date().getFullYear()),[P,O]=I.useState("esc"),[J,re]=I.useState("");return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Add New Contest"}),e.jsxs("label",{children:["Year",e.jsx("input",{type:"number",value:z,onChange:W=>T(W.target.value)})]}),e.jsx("label",{style:{marginBottom:0},children:"Typ"}),e.jsx(zr,{value:P,onChange:O}),e.jsxs("label",{children:["Host City",e.jsx("input",{value:J,onChange:W=>re(W.target.value)})]}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:g,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:()=>r({year:z,suffix:Sr(P),city:J}),children:"Create"})]})]})},Aa=({S:r,year:g,onSaveAll:z,onAddShow:T,onRemoveShow:P,onSetSlots:O,onSetType:J,onDelYear:re,onClose:W})=>{const[de,ne]=I.useState(g.city||""),[ee,ue]=I.useState(g.hostCc||""),[b,Z]=I.useState(g.hostCc&&we[g.hostCc]||""),[ce,Te]=I.useState(g.venue||""),[qe,$]=I.useState(g.capacity||""),fe=Je(g),[le,De]=I.useState(fe),se=g.showDates||{},[ke,_e]=I.useState(se.sf1||""),[We,ae]=I.useState(se.sf2||""),[he,Ee]=I.useState(se.final||""),[Ae,ve]=I.useState(se.sf1Time||"21:00"),[Le,rt]=I.useState(se.sf2Time||"21:00"),[ut,vt]=I.useState(se.finalTime||"21:00"),[at,dt]=I.useState(g.bgImage||""),[Re,lt]=I.useState(!0),me=Array.from(new Set(r.years.map(Y=>Y.bgImage).filter(Boolean))),[Fe,ie]=I.useState(()=>{const Y=g.splitAfter||{};return{sf1:Y.sf1!==void 0?Y.sf1:"",sf2:Y.sf2!==void 0?Y.sf2:"",final:Y.final!==void 0?Y.final:""}}),[je,Nt]=I.useState(()=>({sf1:(g.shows.sf1||[]).length,sf2:(g.shows.sf2||[]).length,final:(g.shows.final||[]).length})),Xe=()=>{le!==fe&&J&&J(le),O(je),z(de,ee,{sf1:ke,sf2:We,final:he,sf1Time:ke?Ae:"",sf2Time:We?Le:"",finalTime:he?ut:""},at.trim(),ce.trim(),String(qe).trim()),typeof window<"u"&&window.__saveSplitAfter&&window.__saveSplitAfter(Fe)},ct=(Y,ye,nt,Ue,oe)=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[e.jsx("label",{style:{margin:0},children:Y}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:8},children:[e.jsx("input",{type:"date",value:ye,onChange:Ke=>nt(Ke.target.value)}),e.jsx("input",{type:"time",value:Ue,onChange:Ke=>oe(Ke.target.value),style:{width:100,textAlign:"center"}})]})]}),Ze=(Y,ye)=>{const nt=(g.shows[Y]||[]).length,Ue=je[Y],oe=(g.shows[Y]||[]).filter($e=>$e.songId).length,Ke={width:34,height:34,padding:0,display:"grid",placeItems:"center",fontSize:"1.1rem",lineHeight:1};return e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"8px 12px",background:"rgba(0,0,0,0.25)",borderRadius:10,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:1,minWidth:0},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:700,fontSize:"0.85rem",color:"var(--ink)"},children:ye}),e.jsx("span",{style:{fontSize:"0.7rem",color:Ue<oe?"#ffb3c1":"var(--muted)",fontWeight:500},children:Ue<oe?"Achtung: Songs auf entfernten Plätzen gehen verloren":Ue===nt?"Positionen":"vorher "+nt+" · wird beim Speichern geändert"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("button",{className:"ghost sm",style:Ke,disabled:Ue<=1,onClick:()=>Nt($e=>({...$e,[Y]:Math.max(1,$e[Y]-1)})),children:"−"}),e.jsx("span",{style:{minWidth:34,textAlign:"center",fontFamily:"var(--number-font)",fontSize:"1.2rem",color:"var(--gold)",textShadow:"0 0 8px rgba(255,209,102,0.35)"},children:Ue}),e.jsx("button",{className:"ghost sm",style:Ke,onClick:()=>Nt($e=>({...$e,[Y]:$e[Y]+1})),children:"＋"})]})]},Y)},He=(Y,ye)=>{const nt=g.shows[Y]||[];if(nt.length<2)return null;const Ue=nt.length-1,oe=Math.floor(nt.length/2),Ke=Fe[Y],$e=Ke===""||Ke===void 0?oe:Ke;return e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"8px 12px",background:"rgba(0,0,0,0.25)",borderRadius:10,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:1,minWidth:0},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:700,fontSize:"0.85rem",color:"var(--ink)"},children:ye}),e.jsxs("span",{style:{fontSize:"0.7rem",color:"var(--muted)",fontWeight:500},children:[nt.length," Songs · 1. Hälfte bis Nr."]})]}),e.jsx("input",{type:"number",min:"1",max:Ue,value:$e,onChange:yt=>{ie(kt=>({...kt,[Y]:yt.target.value}))},onBlur:yt=>{const kt=parseInt(yt.target.value);isNaN(kt)||kt<1?ie(Mt=>({...Mt,[Y]:"1"})):kt>Ue&&ie(Mt=>({...Mt,[Y]:String(Ue)}))},style:{width:56,height:34,textAlign:"center",padding:0,fontFamily:"var(--number-font)",fontSize:"1.05rem",fontWeight:400,color:"var(--gold)",background:"linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%)",border:"1.5px solid rgba(255,209,102,0.55)",borderRadius:8,boxShadow:"inset 0 1px 0 rgba(255,230,150,0.15), inset 0 -2px 4px rgba(0,0,0,0.7), 0 0 10px rgba(255,209,102,0.1)",textShadow:"0 0 8px rgba(255,209,102,0.35)"}})]},Y)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[e.jsx("h3",{style:{margin:0,fontSize:"1.4rem",textAlign:"center"},children:"Wettbewerb bearbeiten"}),e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 4px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Wettbewerb-Typ"}),e.jsx(zr,{value:le,onChange:De})]}),e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Austragungsort"}),e.jsxs("label",{style:{position:"relative",zIndex:20,marginBottom:12},children:["Land (Flagge)",e.jsx(sr,{value:b,onSelect:(Y,ye)=>{ue(Y),Z(ye)}})]}),e.jsxs("label",{style:{marginBottom:0},children:["Stadt",e.jsx("input",{value:de,onChange:Y=>ne(Y.target.value),placeholder:"z.B. Basel"})]}),e.jsxs("label",{style:{marginTop:12,marginBottom:0},children:["Halle",e.jsx("input",{value:ce,onChange:Y=>Te(Y.target.value),placeholder:"z.B. St. Jakobshalle"})]}),e.jsxs("label",{style:{marginTop:12,marginBottom:0},children:["Kapazität",e.jsx("input",{value:qe,onChange:Y=>$(Y.target.value),placeholder:"z.B. 12.400 Plätze"})]})]}),e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Hintergrundbild"}),e.jsx("input",{value:at,onChange:Y=>{dt(Y.target.value),lt(!0)},placeholder:"z.B. /Bilder/esc2026asia.png"}),e.jsx("p",{style:{margin:"8px 0 0",fontSize:"0.7rem",color:"var(--muted)",fontStyle:"italic"},children:"Dateiname aus dem Ordner Bilder (public/Bilder/). Name genügt, z.B. esc2026asia.png"}),at.trim()&&e.jsx("div",{style:{position:"relative",height:120,marginTop:12,borderRadius:12,overflow:"hidden",border:"1px solid rgba(148,94,255,0.35)",background:"#0a0516",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 12px rgba(0,0,0,0.4)"},children:Re?e.jsx("img",{src:Dt(at),alt:"Vorschau",onLoad:()=>lt(!0),onError:()=>lt(!1),style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}):e.jsx("div",{style:{height:"100%",display:"grid",placeItems:"center",color:"var(--muted)",fontSize:"0.8rem",fontWeight:600},children:"Bild nicht gefunden"})}),me.length>0&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("div",{style:{fontSize:"0.65rem",fontWeight:800,color:"var(--muted)",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:6},children:"Bereits verwendet"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:me.map(Y=>e.jsx("button",{onClick:()=>{dt(Y),lt(!0)},title:Y,style:{width:64,height:40,padding:0,borderRadius:8,overflow:"hidden",background:"#0a0516",border:at.trim()===Y?"2px solid var(--gold)":"1px solid rgba(148,94,255,0.35)"},children:e.jsx("img",{src:Dt(Y),alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},Y))})]}),at.trim()&&e.jsx("button",{className:"ghost sm danger",style:{marginTop:12},onClick:()=>{dt(""),lt(!0)},children:"Bild entfernen"})]}),e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Show-Daten"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[g.shows.sf1&&ct("Semi-final 1",ke,_e,Ae,ve),g.shows.sf2&&ct("Semi-final 2",We,ae,Le,rt),g.shows.final&&ct("Grand Final",he,Ee,ut,vt)]})]}),(g.shows.sf1||g.shows.sf2||g.shows.final)&&e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Positionen"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[g.shows.sf1&&Ze("sf1","Semi-final 1"),g.shows.sf2&&Ze("sf2","Semi-final 2"),g.shows.final&&Ze("final","Grand Final")]}),e.jsx("p",{style:{margin:"10px 0 0",fontSize:"0.7rem",color:"var(--muted)",fontStyle:"italic"},children:"Fügt Positionen am Ende hinzu bzw. entfernt die letzten. Wird mit „Speichern“ übernommen."})]}),(g.shows.sf1||g.shows.sf2||g.shows.final)&&e.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:16,borderRadius:16,border:"1px solid rgba(148,94,255,0.15)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"var(--gold)",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Hälften-Aufteilung"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[He("sf1","Semi-final 1"),He("sf2","Semi-final 2"),He("final","Grand Final")]}),e.jsx("p",{style:{margin:"10px 0 0",fontSize:"0.7rem",color:"var(--muted)",fontStyle:"italic"},children:"Bestimmt, nach wie vielen Songs die zweite Spalte beginnt (1st / 2nd Half)."})]}),e.jsxs("div",{style:{background:"rgba(255,77,109,0.05)",padding:16,borderRadius:16,border:"1px solid rgba(255,77,109,0.2)"},children:[e.jsx("h4",{style:{margin:"0 0 12px",color:"#ffb3c1",fontSize:"0.9rem",letterSpacing:"0.05em",textTransform:"uppercase"},children:"Shows & Aktionen"}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[g.shows.sf1?e.jsx("button",{className:"ghost sm danger",onClick:()=>P("sf1"),children:"− SF1"}):e.jsx("button",{className:"ghost sm",onClick:()=>T("sf1"),children:"＋ SF1"}),g.shows.sf2?e.jsx("button",{className:"ghost sm danger",onClick:()=>P("sf2"),children:"− SF2"}):e.jsx("button",{className:"ghost sm",onClick:()=>T("sf2"),children:"＋ SF2"}),g.shows.final?e.jsx("button",{className:"ghost sm danger",onClick:()=>P("final"),children:"− Final"}):e.jsx("button",{className:"ghost sm",onClick:()=>T("final"),children:"＋ Final"}),e.jsx("div",{style:{flexBasis:"100%",height:1,background:"rgba(255,255,255,0.1)",margin:"8px 0"}}),e.jsx("button",{className:"ghost sm danger",onClick:re,style:{width:"100%",justifyContent:"center"},children:"Kompletten Contest löschen"})]})]}),e.jsxs("div",{className:"actions",style:{marginTop:0,paddingTop:16},children:[e.jsx("button",{className:"ghost",onClick:W,style:{flex:1},children:"Schließen"}),e.jsx("button",{className:"primary",onClick:Xe,style:{flex:2,padding:"12px"},children:"Speichern"})]})]})},Ba=({year:r,onSave:g,onClose:z})=>{const[T,P]=I.useState(r.city||""),[O,J]=I.useState(r.hostCc||""),[re,W]=I.useState(r.hostCc&&we[r.hostCc]||"");return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Host City & Country"}),e.jsxs("label",{style:{position:"relative",zIndex:20},children:["Country (Flagge)",e.jsx(sr,{value:re,onSelect:(de,ne)=>{J(de),W(ne)}})]}),e.jsxs("label",{style:{position:"relative",zIndex:1},children:["City",e.jsx("input",{value:T,onChange:de=>P(de.target.value)})]}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:z,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:()=>g(T,O),children:"Save"})]})]})},Oa=({year:r,onSave:g,onClose:z})=>{const T=r.showDates||{},[P,O]=I.useState(T.sf1||""),[J,re]=I.useState(T.sf2||""),[W,de]=I.useState(T.final||""),[ne,ee]=I.useState(T.sf1Time||"21:00"),[ue,b]=I.useState(T.sf2Time||"21:00"),[Z,ce]=I.useState(T.finalTime||"21:00"),Te=(qe,$,fe,le,De)=>e.jsxs("label",{children:[qe,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:8},children:[e.jsx("input",{type:"date",value:$,onChange:se=>fe(se.target.value)}),e.jsx("input",{type:"time",value:le,onChange:se=>De(se.target.value),style:{width:110,textAlign:"center"},title:"Uhrzeit (Standard: 21:00)"})]})]});return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Show-Daten"}),e.jsx("p",{className:"hint",style:{marginBottom:16},children:"Trage ein, wann welche Show stattfindet. Standard-Uhrzeit: 21:00 Uhr. Der Countdown auf der Startseite nutzt diese Zeit."}),r.shows.sf1&&Te("Semi-final 1",P,O,ne,ee),r.shows.sf2&&Te("Semi-final 2",J,re,ue,b),r.shows.final&&Te("Grand Final",W,de,Z,ce),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:z,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:()=>g({sf1:P,sf2:J,final:W,sf1Time:P?ne:"",sf2Time:J?ue:"",finalTime:W?Z:""}),children:"Save"})]})]})},Da=({entry:r,songById:g,onSave:z,onClose:T})=>{const P=g(r.songId),O=r.customNo!==void 0&&r.customNo!==null&&r.customNo!==""?r.customNo:Ht(r.id),J=r.autoFinal!==void 0?r.autoFinal:P&&["de","fr","it","es","gb","kr"].indexOf(P.cc)!==-1,[re,W]=I.useState(O),[de,ne]=I.useState(J);return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Running Order & Status"}),e.jsxs("label",{children:["Custom Position / Number (z.B. 6 oder 6.5)",e.jsx("input",{value:re,onChange:ee=>W(ee.target.value)})]}),e.jsxs("label",{style:{flexDirection:"row",alignItems:"center",gap:12,marginTop:16,cursor:"pointer",background:"var(--panel2-solid)",padding:12,borderRadius:12,border:"1px solid var(--line)"},children:[e.jsx("input",{type:"checkbox",checked:de,onChange:ee=>ne(ee.target.checked)}),e.jsx("span",{style:{color:"var(--ink)",fontWeight:600},children:"Auto Qualifier (AQ)"})]}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:T,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:()=>z(r.id,re,de),children:"Save"})]})]})},Wa=({entryId:r,S:g,CN:z,songById:T,year:P,onPick:O,onNewSong:J,onEditSong:re,onDeleteSong:W,onClose:de})=>{const[ne,ee]=I.useState(""),ue=g.songs.filter(b=>(!P||Number(b.year)===Number(P))&&(z[b.cc]+" "+b.artist+" "+b.title).toLowerCase().indexOf(ne.toLowerCase())!==-1);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"pk-head",children:[e.jsx("h3",{children:"Song auswählen"}),P?e.jsx("span",{className:"pk-year",children:P}):null]}),e.jsxs("div",{className:"pk-search",children:[e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"11",cy:"11",r:"7"}),e.jsx("path",{d:"M20 20l-3.5-3.5"})]}),e.jsx("input",{placeholder:"Land, Interpret oder Titel suchen …",value:ne,onChange:b=>ee(b.target.value),autoFocus:!0})]}),e.jsx("div",{id:"plist",className:"pk-list",children:ue.length?ue.map(b=>e.jsxs("div",{className:"prow pk-row",children:[e.jsxs("button",{className:"sphere-btn pk-pick",onClick:()=>O(b.id),children:[e.jsx(Lt,{cc:b.cc}),e.jsxs("span",{className:"pk-txt",children:[e.jsx("b",{children:B(b.title)}),e.jsx("small",{children:B(b.artist)})]})]}),e.jsx("button",{className:"sphere-btn sm pk-del",title:"Song löschen","aria-label":"Song löschen",onClick:()=>W(b.id),children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"})})})]},b.id)):e.jsx("p",{className:"empty",children:"Keine Songs gefunden."})}),e.jsxs("div",{className:"actions pk-actions",children:[e.jsx("button",{className:"sphere-btn",onClick:de,children:"Schließen"}),e.jsxs("button",{className:"sphere-btn on",onClick:J,children:[e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M12 5v14M5 12h14"})}),"Neuer Song"]})]})]})},Ha=({song:r,defaultYear:g,editId:z,assign:T,onSave:P,onClose:O,onDelete:J,S:re,setS:W,save:de})=>{const[ne,ee]=I.useState(r?r.cc:""),[ue,b]=I.useState(r&&we[r.cc]||""),[Z,ce]=I.useState(r?r.artist:""),[Te,qe]=I.useState(r?r.title:""),[$,fe]=I.useState(r&&r.year?r.year:g),[le,De]=I.useState(()=>!!(z&&re.boycotted&&re.boycotted[z])),[se,ke]=I.useState(()=>!z||!re.ratings[z]?{}:{...re.ratings[z]}),_e=(ae,he)=>{const Ee=parseInt(he);ke(Ae=>{const ve={...Ae};return!Ee||Ee<1||Ee>10?delete ve[ae]:ve[ae]=Ee,ve})},We=()=>{P({artist:Z,title:Te,cc:ne,year:parseInt($)||new Date().getFullYear(),editId:z,assign:T,boycotted:le}),z&&!le&&W(ae=>{const he={...ae,ratings:{...ae.ratings}};return he.ratings[z]={...se},Object.keys(he.ratings[z]).length===0&&delete he.ratings[z],de(he),he})};return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:r?"Edit Song":"New Song"}),e.jsxs("label",{style:{position:"relative",zIndex:20},children:["Country",e.jsx(sr,{value:ue,onSelect:(ae,he)=>{ee(ae),b(he)}})]}),e.jsxs("label",{style:{position:"relative",zIndex:1},children:["Artist",e.jsx("input",{value:Z,onChange:ae=>ce(ae.target.value)})]}),e.jsxs("label",{style:{position:"relative",zIndex:1},children:["Song Title",e.jsx("input",{value:Te,onChange:ae=>qe(ae.target.value)})]}),e.jsxs("label",{style:{position:"relative",zIndex:1},children:["Year",e.jsx("input",{type:"number",value:$,onChange:ae=>fe(ae.target.value)})]}),z&&e.jsxs("label",{style:{flexDirection:"row",alignItems:"center",gap:12,marginTop:16,marginBottom:8,cursor:"pointer",background:le?"rgba(255,77,109,0.1)":"var(--panel2-solid)",padding:12,borderRadius:12,border:le?"1px solid rgba(255,77,109,0.6)":"1px solid var(--line)",transition:"all 0.2s ease"},children:[e.jsx("input",{type:"checkbox",checked:le,onChange:ae=>De(ae.target.checked)}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[e.jsx("span",{style:{color:le?"#ffb3c1":"var(--ink)",fontWeight:700},children:"🚫 Boykott – keine Punkte"}),e.jsx("span",{style:{fontSize:"0.75rem",color:"var(--muted)",fontWeight:500},children:"Dieser Song bekommt von uns keine Punkte und wird überall als boykottiert markiert."})]})]}),z&&!le&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{style:{border:0,borderTop:"1px solid var(--line)",margin:"20px 0 16px"}}),e.jsxs("div",{style:{marginBottom:14},children:[e.jsx("div",{style:{fontFamily:"var(--display)",fontWeight:700,fontSize:"0.9rem",color:"var(--ink)",marginBottom:8},children:"Punkte (global für diesen Song)"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:10},children:re.jury.map(ae=>{const he=se[ae.id];return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[e.jsx("label",{style:{fontSize:"0.75rem",fontWeight:700,color:"var(--muted)",letterSpacing:"0.05em",textTransform:"uppercase",margin:0},children:B(ae.name)}),e.jsx("input",{type:"number",min:"1",max:"10",placeholder:"–",value:he!==void 0?he:"",onChange:Ee=>_e(ae.id,Ee.target.value),style:{width:"100%",textAlign:"center",fontFamily:"var(--number-font)",fontSize:"1.4rem",color:"var(--gold)",background:"linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%)",border:"1.5px solid rgba(255, 209, 102, 0.55)",borderRadius:12,padding:"8px 0",boxShadow:"inset 0 1px 0 rgba(255, 230, 150, 0.15), inset 0 -2px 4px rgba(0, 0, 0, 0.7), 0 0 14px rgba(255, 209, 102, 0.08)"}})]},ae.id)})})]})]}),e.jsxs("div",{className:"actions",children:[J&&e.jsx("button",{className:"ghost danger",style:{marginRight:"auto"},onClick:J,children:"🗑 Löschen"}),e.jsx("button",{className:"ghost",onClick:O,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:We,children:"Save"})]})]})},qa=({isAdmin:r,entry:g,jurId:z,S:T,me:P,jname:O,songById:J,getRatings:re,onSave:W,onClose:de,currentYearId:ne})=>{const ee=J(g.songId),ue=re(g),b=r?z||"j3":P,Z=ue[b],ce=O(b),Te=!!(g.songId&&T.boycotted&&T.boycotted[g.songId]),qe=g.id+"|"+b,[$]=I.useState(()=>!(bt.key===qe&&Date.now()-bt.t<700)),[fe,le]=I.useState($?Z??null:bt.val);let De=null;for(const me of T.years)for(const Fe in me.shows)me.shows[Fe].some(ie=>ie.id===g.id)&&(De=Fe);const se=g.autoFinal!==void 0?g.autoFinal:!!(ee&&["de","fr","it","es","gb","kr"].indexOf(ee.cc)!==-1),ke=(De==="sf1"||De==="sf2")&&!se,[_e,We]=I.useState(!$);I.useEffect(()=>{const me=setTimeout(()=>We(!0),120);return()=>clearTimeout(me)},[]);const[ae,he]=I.useState($?!!(T.qualPred&&T.qualPred[g.id]&&T.qualPred[g.id][b]===!1):bt.nq);if(I.useEffect(()=>{bt.key=qe,bt.val=fe,bt.nq=ae,bt.t=Date.now()}),I.useEffect(()=>{const me=setInterval(()=>{bt.t=Date.now()},200);return()=>{clearInterval(me),bt.t=Date.now()}},[]),I.useEffect(()=>{if(!r)return;const me=Fe=>{if(Fe.target.tagName==="INPUT"||Fe.target.tagName==="TEXTAREA")return;let ie=Fe.key;ie==="0"&&(ie="10");const je=parseInt(ie);je>=1&&je<=10&&(le(je),setTimeout(()=>{W(g.id,b,je)},150))};return window.addEventListener("keydown",me),()=>window.removeEventListener("keydown",me)},[P,g.id,b,W]),!ee)return null;if(`${ee.cc}`,Te)return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"stretch"},children:[e.jsxs("div",{style:{position:"relative",overflow:"hidden",borderRadius:20,border:"1.5px solid rgba(255,77,109,0.5)",background:"linear-gradient(135deg, rgba(80,15,30,0.55) 0%, rgba(30,8,16,0.95) 100%)",padding:"28px 24px",textAlign:"center",marginBottom:18,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.1), 0 0 28px rgba(255,77,109,0.25)"},children:[e.jsx("div",{style:{fontSize:"3.6rem",marginBottom:8,filter:"drop-shadow(0 0 18px rgba(255,77,109,0.6))"},children:"🚫"}),e.jsx("div",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"1.3rem",color:"#ffb3c1",marginBottom:8,letterSpacing:"-0.01em"},children:"Dieser Song ist boykottiert"}),e.jsxs("div",{style:{fontSize:"0.92rem",color:"var(--muted)",lineHeight:1.5,maxWidth:360,margin:"0 auto"},children:["Für ",e.jsx("b",{style:{color:"#ffd6ea"},children:B(ee.title)})," werden von uns keine Punkte vergeben."]})]}),e.jsx("button",{className:"primary",onClick:de,style:{padding:"14px 32px",fontSize:"1rem",fontWeight:800,borderRadius:14},children:"Verstanden"})]});let Ee=null;for(const me of T.years)if(Object.keys(me.shows).some(Fe=>me.shows[Fe].some(ie=>ie.id===g.id)))for(const Fe in me.shows){for(const ie of me.shows[Fe])if(!(!ie.songId||ie.songId===g.songId)&&re(ie)[b]===12){Ee=J(ie.songId);break}if(Ee)break}const Ae=!!Ee&&fe!==12,ve=fe,Le=ve!=null,rt=ve===12,ut={position:"absolute",left:0,right:0,top:0,height:"46%",borderRadius:"inherit",background:"linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0) 100%)",pointerEvents:"none"},vt=me=>{const Fe=ve===me,ie=tt(st(me));return e.jsxs("button",{className:"rd-tile",onClick:()=>le(ve===me?null:me),style:{...ie,animationDelay:me*.025+"s",position:"relative",width:"100%",aspectRatio:"1 / 1.08",fontFamily:"var(--number-font)",fontSize:"1.95rem",borderRadius:16,overflow:"hidden",border:Fe?"2px solid #fff":"1px solid rgba(255,255,255,0.18)",cursor:"pointer",display:"grid",placeItems:"center",padding:0,opacity:Le&&!Fe?.42:1,filter:Le&&!Fe?"saturate(0.7)":"none",transition:"opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease",transform:Fe?"translateY(-3px) scale(1.04)":void 0,boxShadow:Fe?"0 0 0 2px rgba(255,255,255,0.85) inset, 0 12px 26px rgba(0,0,0,0.6), 0 0 28px rgba(255,255,255,0.35)":"inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -3px 6px rgba(0,0,0,0.22), 0 4px 10px rgba(0,0,0,0.45)",outline:"none",zIndex:Fe?2:1},onMouseEnter:je=>{Fe||(je.currentTarget.style.opacity="1",je.currentTarget.style.filter="none")},onMouseLeave:je=>{Fe||(je.currentTarget.style.opacity=Le?"0.42":"1",je.currentTarget.style.filter=Le?"saturate(0.7)":"none")},children:[e.jsx("span",{"aria-hidden":"true",style:ut}),e.jsx("span",{style:{position:"relative",zIndex:1,lineHeight:1,textShadow:"0 2px 6px rgba(0,0,0,0.35)"},children:me})]},me)},at=ve===12?"#d8b4fe":ve===10?"#ffd166":"#ff2d95",dt=Le?Math.round(ve/12*360):0,Re=ve===12?"#e9d5ff":ve===10?"var(--gold)":"#fff",lt=ve===12?"rgba(216,180,254,0.24)":ve===10?"rgba(255,209,102,0.22)":Le?"rgba(255,45,149,0.18)":"rgba(148,94,255,0.14)";return e.jsxs("div",{className:$?"":"rd-still",style:{display:"flex",flexDirection:"column",alignItems:"stretch"},children:[e.jsx("style",{children:`
        .rd-still .rd-in,.rd-still .rd-tile,.rd-still .rd-pop{animation:none}
        @property --rd-deg{syntax:"<angle>";inherits:false;initial-value:0deg}
        @property --rd-col{syntax:"<color>";inherits:false;initial-value:#ff2d95}
        @keyframes rdIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        @keyframes rdPop{0%{transform:scale(.6);opacity:.3}60%{transform:scale(1.14)}100%{transform:scale(1);opacity:1}}
        @keyframes rdShine{0%,55%{transform:translateX(-130%) skewX(-20deg)}100%{transform:translateX(420%) skewX(-20deg)}}
        .rd-in{animation:rdIn .34s ease-out backwards}
        .rd-d1{animation-delay:.06s}.rd-d2{animation-delay:.12s}.rd-d3{animation-delay:.18s}
        .rd-tile{animation:rdIn .3s ease-out backwards}
        .rd-tile:hover{transform:translateY(-2px)}
        .rd-tile:active{transform:scale(.96) !important}
        .rd-pop{display:inline-block;animation:rdPop .28s ease-out}
        .rd-shine{position:absolute;top:0;bottom:0;left:0;width:28%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:rdShine 5s ease-in-out infinite;pointer-events:none;will-change:transform}
        @media (prefers-reduced-motion:reduce){.rd-in,.rd-tile,.rd-pop,.rd-shine{animation:none}}
      `}),e.jsxs("div",{className:"rd-in",style:{position:"relative",overflow:"hidden",borderRadius:22,border:"1px solid rgba(255,255,255,0.1)",background:"radial-gradient(90% 140% at 100% 0%, rgba(148,94,255,0.24) 0%, transparent 60%), linear-gradient(135deg, #1a0d34 0%, #080413 100%)",padding:"24px 24px 22px",marginBottom:12,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.12), 0 18px 44px rgba(0,0,0,0.6)"},children:[e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",top:0,left:24,right:24,height:1,background:"linear-gradient(90deg, transparent, rgba(255,209,102,0.85), transparent)",pointerEvents:"none"}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",bottom:0,left:24,right:24,height:1,background:"linear-gradient(90deg, transparent, rgba(148,94,255,0.5), transparent)",pointerEvents:"none"}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",top:0,bottom:0,right:0,width:"70%",backgroundImage:`url('https://flagcdn.com/w320/${ee.cc}.png')`,backgroundSize:"cover",backgroundPosition:"center",opacity:.6,WebkitMaskImage:"linear-gradient(to left, #000 0%, transparent 100%)",maskImage:"linear-gradient(to left, #000 0%, transparent 100%)",pointerEvents:"none"}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(8,4,18,0.65) 0%, rgba(8,4,18,0) 78%)",pointerEvents:"none"}}),e.jsxs("div",{style:{position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:8},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8,padding:"3px 12px 3px 4px",borderRadius:999,background:"rgba(0,0,0,0.35)",border:"1px solid rgba(255,209,102,0.45)",fontFamily:"var(--display)",fontSize:"0.64rem",fontWeight:800,letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--gold)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)"},children:[e.jsx("span",{style:{width:20,height:20,borderRadius:"50%",display:"grid",placeItems:"center",background:"linear-gradient(135deg, #ffe08a, #e0a82e)",color:"#3a2400",fontSize:"0.68rem",fontWeight:900,letterSpacing:0},children:B(String(ce||"?").charAt(0).toUpperCase())}),B(ce)]})}),e.jsx("h2",{style:{margin:"4px 0 0",fontFamily:"var(--display)",fontSize:"clamp(1.6rem, calc(3.6 * var(--vw)), 2.1rem)",fontWeight:800,letterSpacing:"-0.03em",color:"#fff",lineHeight:1.08,textShadow:"0 2px 8px rgba(0,0,0,0.9)"},children:B(ee.title)}),e.jsxs("p",{style:{margin:0,fontFamily:"var(--display)",fontSize:"clamp(0.88rem, calc(1.6 * var(--vw)), 1.02rem)",fontWeight:500,color:"#eadffb",lineHeight:1.35,textShadow:"0 1px 4px rgba(0,0,0,0.9)"},children:[B(ee.artist),e.jsx("span",{style:{margin:"0 9px",color:"rgba(255,255,255,0.35)"},children:"·"}),e.jsx("span",{style:{color:"var(--gold)",fontWeight:700},children:B(we[ee.cc]||ee.cc.toUpperCase())})]})]})]}),e.jsxs("div",{className:"rd-in rd-d1",style:{borderRadius:22,position:"relative",border:"1px solid rgba(148,94,255,0.3)",background:`radial-gradient(110% 60% at 50% 0%, ${lt} 0%, transparent 65%), linear-gradient(160deg, rgba(28,16,56,0.94) 0%, rgba(9,5,20,0.98) 100%)`,padding:"18px 16px 18px",marginBottom:12,transition:"background 0.3s ease",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.09), 0 14px 36px rgba(0,0,0,0.55)"},children:[e.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:22,marginTop:4},children:e.jsx("div",{style:{width:150,height:150,borderRadius:"50%",flexShrink:0,padding:7,boxSizing:"border-box",background:"conic-gradient(from 0deg, var(--rd-col) 0deg var(--rd-deg), rgba(255,255,255,0.09) var(--rd-deg) 360deg)","--rd-deg":(_e?dt:0)+"deg","--rd-col":at,transition:"--rd-deg 0.5s cubic-bezier(0.4, 0, 0.2, 1), --rd-col 0.5s ease, box-shadow 0.4s ease",boxShadow:Le?`0 0 38px ${lt}, 0 0 0 1px rgba(255,255,255,0.06), 0 10px 26px rgba(0,0,0,0.55)`:"0 0 0 1px rgba(255,255,255,0.06), 0 10px 26px rgba(0,0,0,0.55)"},children:e.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:"radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 75%)",boxShadow:"inset 0 3px 14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px rgba(255,255,255,0.05)"},children:[e.jsx("span",{"aria-hidden":"true",style:{position:"absolute",top:7,left:"18%",right:"18%",height:"34%",borderRadius:"50%",background:"linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0))",pointerEvents:"none"}}),e.jsx("span",{className:"rd-pop",style:{position:"relative",fontFamily:"var(--number-font)",fontSize:"4.6rem",lineHeight:1,color:Le?Re:"var(--muted-dim)",textShadow:Le?`0 0 26px ${at}, 0 3px 8px rgba(0,0,0,0.7)`:"none"},children:Le?ve:"–"},String(ve))]})})}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:9,marginBottom:9},children:[1,2,3,4,5].map(vt)}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:9,marginBottom:16},children:[6,7,8,9,10].map(vt)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[e.jsx("div",{style:{flex:1,height:1,background:"linear-gradient(90deg, transparent, rgba(216,180,254,0.45))"}}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.6rem",fontWeight:800,letterSpacing:"0.24em",textTransform:"uppercase",color:"#d8b4fe"},children:"Höchste Wertung"}),e.jsx("div",{style:{flex:1,height:1,background:"linear-gradient(270deg, transparent, rgba(216,180,254,0.45))"}})]}),e.jsxs("button",{className:"rd-tile",disabled:Ae,onClick:()=>{Ae||le(ve===12?null:12)},style:{animationDelay:"0.3s",...tt(st(12)),position:"relative",width:"100%",height:70,fontFamily:"var(--number-font)",fontSize:"2.3rem",borderRadius:18,overflow:"hidden",border:rt?"2px solid #fff":"1px solid rgba(233,213,255,0.6)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:14,padding:"0 20px",opacity:Le&&!rt?.5:1,...Ae?{filter:"grayscale(1)",opacity:.35,cursor:"not-allowed"}:null,transition:"opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease",transform:rt?"translateY(-2px)":void 0,boxShadow:rt?"0 0 0 2px rgba(255,255,255,0.9) inset, 0 14px 30px rgba(0,0,0,0.6), 0 0 38px rgba(216,180,254,0.65)":"inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -3px 8px rgba(0,0,0,0.3), 0 5px 14px rgba(0,0,0,0.45)",outline:"none"},onMouseEnter:me=>{!rt&&!Ae&&(me.currentTarget.style.opacity="1")},onMouseLeave:me=>{!rt&&!Ae&&(me.currentTarget.style.opacity=Le?"0.5":"1")},children:[e.jsx("span",{"aria-hidden":"true",style:ut}),e.jsx("span",{"aria-hidden":"true",className:"rd-shine"}),e.jsx("span",{style:{lineHeight:1,position:"relative",textShadow:"0 2px 8px rgba(0,0,0,0.4)"},children:"12"}),e.jsx("span",{style:{position:"relative",fontFamily:"var(--display)",fontSize:"0.7rem",fontWeight:900,letterSpacing:"0.2em",textTransform:"uppercase",padding:"5px 12px",borderRadius:999,background:"rgba(0,0,0,0.38)",border:"1px solid rgba(255,255,255,0.45)",color:"#fff",lineHeight:1},children:"★ Douze Points"})]}),Ae&&e.jsxs("div",{style:{marginTop:12,textAlign:"center",fontSize:"0.8rem",lineHeight:1.4,color:"var(--muted)"},children:["Die 12 Punkte hast du schon an ",e.jsx("b",{style:{color:"#fff"},children:B(Ee.title)})," (",B(we[Ee.cc]||Ee.cc.toUpperCase()),") vergeben – du kannst keine 12 Punkte mehr geben."]}),Le&&e.jsx("div",{style:{display:"flex",justifyContent:"center",marginTop:14},children:e.jsx("button",{onClick:()=>le(null),style:{background:"transparent",border:"1px solid rgba(148,94,255,0.28)",borderRadius:999,padding:"5px 16px",color:"var(--muted)",fontFamily:"var(--display)",fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",cursor:"pointer"},children:"× Auswahl löschen"})})]}),ke&&e.jsxs("button",{type:"button",className:"rd-in rd-d2",onClick:()=>he(me=>!me),style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"12px 14px",marginBottom:12,borderRadius:16,cursor:"pointer",textAlign:"left",color:"inherit",border:ae?"1.5px solid rgba(255,77,109,0.7)":"1px solid rgba(255,255,255,0.12)",background:ae?"linear-gradient(135deg, rgba(255,77,109,0.2) 0%, rgba(60,10,22,0.6) 100%)":"linear-gradient(160deg, rgba(26,15,52,0.7) 0%, rgba(10,5,22,0.85) 100%)",boxShadow:ae?"0 0 24px rgba(255,77,109,0.18)":"inset 0 1px 0 rgba(255,255,255,0.06)"},children:[e.jsx("span",{style:{width:34,height:34,borderRadius:"50%",flexShrink:0,display:"grid",placeItems:"center",fontWeight:900,fontSize:"0.95rem",color:"#fff",background:ae?"linear-gradient(135deg, #ff4d6d, #dc2626)":"rgba(255,255,255,0.1)"},children:"✕"}),e.jsxs("span",{style:{flex:1,display:"flex",flexDirection:"column",gap:2,minWidth:0},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"0.92rem",color:ae?"#ffd1d9":"var(--ink)"},children:"Ausscheiden tippen"}),e.jsx("span",{style:{fontSize:"0.74rem",color:"var(--muted)"},children:"Ich glaube, der Song kommt nicht ins Finale"})]}),e.jsx("span",{style:{position:"relative",width:42,height:24,borderRadius:999,flexShrink:0,background:ae?"#dc2626":"rgba(255,255,255,0.15)",transition:"background 0.15s ease"},children:e.jsx("span",{style:{position:"absolute",top:2,left:ae?20:2,width:20,height:20,borderRadius:"50%",background:"#fff",boxShadow:"0 1px 3px rgba(0,0,0,0.5)",transition:"left 0.15s ease"}})})]}),e.jsxs("div",{className:"rd-in rd-d3",style:{display:"grid",gridTemplateColumns:"1fr 1.8fr",gap:12},children:[e.jsx("button",{className:"rd-cancel",onClick:de,children:"Abbrechen"}),e.jsxs("button",{className:"rd-save",onClick:()=>W(g.id,b,fe,ke?ae:void 0),children:[e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"4 12.5 9.5 18 20 6.5"})}),e.jsx("span",{children:"Speichern"})]})]})]})},_a=({S:r,currentUser:g,isRealAdmin:z,adminViewOff:T,setAdminViewOff:P,onSaveNames:O,onImport:J,onExport:re,onOpenJson:W,onClose:de,showToast:ne,autoHardReset:ee,updateS:ue})=>{const b=!!g,[Z,ce]=I.useState(()=>{const $={};return r.jury.forEach(fe=>$[fe.id]=fe.name),$}),Te=$=>{const fe=$.target.files[0];if(!fe)return;const le=new FileReader;le.onload=()=>{try{const De=JSON.parse(le.result);J(De)}catch{ne("Invalid file","error")}},le.readAsText(fe)},qe=()=>{const $=r.jury.map(fe=>({dataset:{jn:fe.id},value:Z[fe.id]||""}));O($)};return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Settings"}),!b&&e.jsx("p",{className:"hint",style:{color:"var(--red)",fontWeight:600,background:"rgba(255,77,109,0.1)",padding:"10px 14px",borderRadius:10,border:"1px solid rgba(255,77,109,0.3)",marginBottom:16},children:"⚠️ Logge dich mit Google ein, um Export/Import/JSON zu nutzen."}),r.jury.map($=>e.jsxs("label",{children:[$.id.toUpperCase()," Name",e.jsx("input",{value:Z[$.id]||"",onChange:fe=>ce(le=>({...le,[$.id]:fe.target.value}))})]},$.id)),z&&e.jsxs("label",{style:{flexDirection:"row",alignItems:"center",gap:12,marginTop:16,cursor:"pointer",background:"rgba(255,255,255,0.05)",padding:"12px",borderRadius:12,border:"1px solid var(--line)"},children:[e.jsx("input",{type:"checkbox",checked:!T,onChange:$=>{const fe=!$.target.checked;P(fe),localStorage.setItem("esc-admin-view-off",fe?"true":"false")}}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[e.jsx("span",{style:{color:"var(--ink)",fontWeight:600},children:"Admin-Modus"}),e.jsx("span",{style:{fontSize:"0.75rem",color:"var(--muted)",fontWeight:500},children:"Erlaubt das Bearbeiten von Tipps anderer Juroren."})]})]}),e.jsx("hr",{style:{border:0,borderTop:"1px solid var(--line)",margin:"20px 0"}}),e.jsxs("label",{style:{flexDirection:"row",alignItems:"center",gap:12,cursor:"pointer",background:"rgba(255,255,255,0.05)",padding:"12px",borderRadius:12,border:"1px solid var(--line)"},children:[e.jsx("input",{type:"checkbox",checked:ee,onChange:$=>{const fe=$.target.checked;ue(le=>({...le,autoHardReset:fe}))}}),e.jsx("span",{style:{color:"var(--ink)",fontWeight:600},children:"Auto-Hard-Reset beim Laden (Cache leeren)"})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:16},children:[e.jsxs("button",{onClick:re,disabled:!b,style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px 10px",borderRadius:10,background:"linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",border:"1px solid rgba(148,94,255,0.25)",color:b?"var(--ink)":"var(--muted)",fontWeight:600,fontSize:"0.8rem",whiteSpace:"nowrap",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",cursor:b?"pointer":"not-allowed",opacity:b?1:.4,transition:"all 0.15s ease"},onMouseEnter:$=>{b&&($.currentTarget.style.transform="translateY(-1px)",$.currentTarget.style.borderColor="rgba(148,94,255,0.5)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)")},onMouseLeave:$=>{b&&($.currentTarget.style.transform="translateY(0)",$.currentTarget.style.borderColor="rgba(148,94,255,0.25)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)")},children:[e.jsx("span",{style:{fontSize:"1rem"},children:"📤"})," Export"]}),e.jsxs("label",{style:{flex:1,display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"center",gap:6,padding:"8px 10px",borderRadius:10,background:"linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",border:"1px solid rgba(148,94,255,0.25)",color:b?"var(--ink)":"var(--muted)",fontWeight:600,fontSize:"0.8rem",whiteSpace:"nowrap",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",cursor:b?"pointer":"not-allowed",opacity:b?1:.4,transition:"all 0.15s ease",margin:0},onMouseEnter:$=>{b&&($.currentTarget.style.transform="translateY(-1px)",$.currentTarget.style.borderColor="rgba(148,94,255,0.5)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)")},onMouseLeave:$=>{b&&($.currentTarget.style.transform="translateY(0)",$.currentTarget.style.borderColor="rgba(148,94,255,0.25)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)")},children:[e.jsx("span",{style:{fontSize:"1rem"},children:"📥"})," Import",e.jsx("input",{type:"file",style:{display:"none"},disabled:!b,onChange:Te})]}),e.jsxs("button",{onClick:W,disabled:!b,style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px 10px",borderRadius:10,background:"linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%)",border:"1px solid rgba(148,94,255,0.25)",color:b?"var(--ink)":"var(--muted)",fontWeight:600,fontSize:"0.8rem",whiteSpace:"nowrap",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",cursor:b?"pointer":"not-allowed",opacity:b?1:.4,transition:"all 0.15s ease"},onMouseEnter:$=>{b&&($.currentTarget.style.transform="translateY(-1px)",$.currentTarget.style.borderColor="rgba(148,94,255,0.5)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.08), 0 6px 16px rgba(0,0,0,0.4)")},onMouseLeave:$=>{b&&($.currentTarget.style.transform="translateY(0)",$.currentTarget.style.borderColor="rgba(148,94,255,0.25)",$.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)")},children:[e.jsx("span",{style:{fontSize:"1rem"},children:"💻"})," JSON"]})]}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:de,children:"Close"}),e.jsx("button",{className:"primary",onClick:qe,children:"Save"})]})]})},Ya=({S:r,onSave:g,onBack:z,onClose:T})=>{const[P,O]=I.useState(JSON.stringify(r,null,2));return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"JSON Editor"}),e.jsx("p",{className:"hint",children:"Bearbeite den gesamten JSON-State direkt hier:"}),e.jsx("textarea",{value:P,onChange:J=>O(J.target.value),style:{width:"100%",height:320,fontFamily:"monospace",background:"var(--panel2-solid)",color:"var(--ink)",border:"1px solid var(--line)",borderRadius:12,padding:14,resize:"vertical",fontSize:"0.85rem",lineHeight:1.5}}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:z,children:"Zurück"}),e.jsx("button",{className:"primary",onClick:()=>g(P),children:"Speichern & Anwenden"})]})]})},Nr=`
/* ===== BATTLE TABLE — TRANSPARENT ===== */
.battle-table {
  background: linear-gradient(145deg, rgba(25,14,52,0.68) 0%, rgba(10,5,22,0.78) 100%) !important;
  table-layout: fixed !important;
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: 1px solid rgba(94,58,168,0.3) !important;
  border-radius: 18px !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4) !important;
  overflow: hidden !important;
}
.battle-table thead tr th {
  background: transparent !important;
  border-bottom: none !important;
  height: 40px !important;
  position: relative;
}
.battle-table tbody tr,
.battle-table tbody td {
  background: transparent !important;
  border-bottom: none !important;
  height: 54px !important; 
  padding: 0 4px !important; 
  vertical-align: middle !important;
  position: relative;
}

/* Sanfter Fade für die horizontalen Trennlinien in der Battle-Tabelle */
.battle-table thead tr th::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--line) 15%, var(--line) 85%, transparent);
  pointer-events: none;
}
.battle-table tbody tr td::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(94, 58, 168, 0.2) 15%, rgba(94, 58, 168, 0.2) 85%, transparent);
  pointer-events: none;
}
.battle-table tbody tr:hover td {
  background: rgba(255, 255, 255, 0.03) !important;
}

/* WICHTIG: Der Flaggen-Overlay im ersten <td> soll nicht die ganze Zelle füllen */
.battle-table tbody tr td:first-child > div:first-child {
  /* das ist der Flaggen-Gradient-Wrapper — bleibt, aber wir brauchen keinen BG-Div mehr */
}

.battle-input {
  width: 38px !important;
  height: 38px !important;
  text-align: center;
  background: var(--panel2-solid) !important;
  border: 1px solid var(--line) !important;
  border-radius: 8px;
  padding: 0;
  font-family: var(--number-font);
  font-size: 1.4rem !important;
  color: var(--ink);
  display: block;
  margin: 0 auto;
  transition: all 0.2s ease;
}
.battle-input.dup { border-color: var(--red); color: #ffb3c1; }
.battle-input:focus { outline: none; border-color: var(--gold); }

/* Edle Podiums-Farben für die Tipps (unabhängig davon, wem sie gehören) */
.battle-input.podium-1 {
  background: linear-gradient(180deg, rgba(255,209,102,0.15) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(255,209,102,0.8) !important;
  color: var(--gold) !important;
  box-shadow: 0 0 14px rgba(255,209,102,0.3), inset 0 1px 0 rgba(255,255,255,0.15) !important;
  text-shadow: 0 0 8px rgba(255,209,102,0.5);
}
.battle-input.podium-2 {
  background: linear-gradient(180deg, rgba(229,229,229,0.12) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(229,229,229,0.6) !important;
  color: #e5e5e5 !important;
  box-shadow: 0 0 12px rgba(229,229,229,0.2), inset 0 1px 0 rgba(255,255,255,0.1) !important;
  text-shadow: 0 0 6px rgba(255,255,255,0.4);
}
.battle-input.podium-3 {
  background: linear-gradient(180deg, rgba(205,127,50,0.15) 0%, rgba(40,24,82,0.9) 100%) !important;
  border: 1.5px solid rgba(205,127,50,0.7) !important;
  color: #e5a56b !important;
  box-shadow: 0 0 12px rgba(205,127,50,0.25), inset 0 1px 0 rgba(255,255,255,0.1) !important;
  text-shadow: 0 0 6px rgba(205,127,50,0.4);
}

/* ===== ECHTER PLATZ (rechts) — edler "Stempel"-Look, hebt sich von den Tipps ab ===== */
.actual-place-input {
  width: 46px !important;
  height: 42px !important;
  font-size: 1.3rem !important;
  font-weight: 800 !important;
  font-family: var(--number-font) !important;
  text-align: center !important;
  border-radius: 10px !important;
  padding: 0 !important;
  color: #ffecb3 !important;
  background: linear-gradient(180deg, #3a2a10 0%, #1a1106 50%, #0a0702 100%) !important;
  border: 2px solid rgba(255, 209, 102, 0.7) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.3),
    inset 0 -2px 6px rgba(0, 0, 0, 0.8),
    0 0 12px rgba(255, 209, 102, 0.15) !important;
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.5) !important;
  transition: all 0.2s ease !important;
}

.actual-place-input:focus {
  outline: none !important;
  border-color: #fff6cc !important;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.4),
    inset 0 -2px 6px rgba(0, 0, 0, 0.8),
    0 0 20px rgba(255, 209, 102, 0.6) !important;
}

.actual-place-input.actual-1 {
  background: linear-gradient(180deg, #ffecb3 0%, #ffd166 40%, #d4a017 100%) !important;
  color: #2a1a00 !important;
  border: 2px solid #fff6cc !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.7),
    inset 0 -3px 6px rgba(150,90,0,0.5),
    0 0 24px rgba(255, 209, 102, 0.7),
    0 4px 12px rgba(180, 120, 0, 0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.5) !important;
  font-size: 1.5rem !important;
}

.actual-place-input.actual-2 {
  background: linear-gradient(180deg, #ffffff 0%, #e5e5e5 40%, #a3a3a3 100%) !important;
  color: #1d1d1d !important;
  border: 2px solid #ffffff !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.9),
    inset 0 -3px 6px rgba(80,80,80,0.4),
    0 0 20px rgba(229, 229, 229, 0.5),
    0 4px 12px rgba(0,0,0,0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.6) !important;
  font-size: 1.5rem !important;
}

.actual-place-input.actual-3 {
  background: linear-gradient(180deg, #f5c896 0%, #e5a56b 40%, #a0522d 100%) !important;
  color: #2a1500 !important;
  border: 2px solid #f5c896 !important;
  box-shadow: 
    inset 0 2px 0 rgba(255,255,255,0.5),
    inset 0 -3px 6px rgba(100,50,10,0.5),
    0 0 20px rgba(205, 127, 50, 0.5),
    0 4px 12px rgba(0,0,0,0.4) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,0.4) !important;
  font-size: 1.5rem !important;
}

.battle-diff-cell {
  display: inline-block !important;
  width: 38px !important;
  height: 38px !important;
  line-height: 38px !important;
  text-align: center !important;
  border-radius: 8px !important;
  font-family: var(--number-font) !important;
  font-size: 1.4rem !important;
  padding: 0 !important;
  vertical-align: middle !important;
}
.battle-table th.col-tipp, .battle-table td.col-tipp { width: 50px !important; text-align: center; }
.battle-table th.col-abw, .battle-table td.col-abw { width: 50px !important; text-align: center; }
.battle-table th.col-place, .battle-table td.col-place { width: 50px !important; text-align: center; }

/* === Live Prediction Battle – Einblend-Animation === */
@keyframes livePredEnter {
  0%   { opacity: 0; transform: translateY(14px) scale(0.99); }
  60%  { opacity: 1; }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes livePredBubble {
  0%   { opacity: 0; transform: translateY(8px) scale(0.94); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes livePredTable {
  0%   { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.live-pred-enter {
  animation: livePredEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.live-pred-bubble {
  animation: livePredBubble 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.live-pred-table {
  animation: livePredTable 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.15s;
}

/* === Duplikat-Markierung für den Platz-Input === */
.actual-place-input.dup {
  border-color: var(--red) !important;
  color: #ffb3c1 !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 200, 200, 0.15),
    inset 0 -2px 6px rgba(0, 0, 0, 0.7),
    0 0 16px rgba(255, 77, 109, 0.5) !important;
}
.actual-place-input.dup:focus {
  border-color: #ff6b85 !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 200, 200, 0.2),
    inset 0 -2px 6px rgba(0, 0, 0, 0.7),
    0 0 22px rgba(255, 77, 109, 0.75) !important;
}

/* ===== PREDICTIONS & SCOREBOARD — NEUES DESIGN ===== */
.pd-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; margin-bottom: 22px; }

/* Podium / Rangliste */
.pd-podium { display: flex; gap: 12px; flex-wrap: wrap; max-width: 1250px; margin: 0 auto 26px; }
.pd-pod {
  flex: 1 1 170px; max-width: 300px; position: relative;
  display: flex; align-items: center; gap: 14px; padding: 14px 18px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(30,18,60,0.92) 0%, rgba(15,8,32,0.97) 100%);
  border: 1px solid rgba(94,58,168,0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 6px 18px rgba(0,0,0,0.4);
}
.pd-pod.p1 {
  flex: 1.4 1 240px;
  border: 1.5px solid rgba(255,209,102,0.75);
  background: linear-gradient(145deg, rgba(80,50,20,0.55) 0%, rgba(15,8,32,0.97) 100%);
  box-shadow: inset 0 1px 0 rgba(255,230,150,0.25), 0 0 28px rgba(255,209,102,0.25), 0 6px 18px rgba(0,0,0,0.5);
}
.pd-pod.p2 { border-color: rgba(229,229,229,0.55); }
.pd-pod.p3 { border-color: rgba(205,127,50,0.6); }
.pd-pod-medal { font-size: 1.7rem; line-height: 1; flex-shrink: 0; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.6)); }
.pd-pod-rank { font-family: var(--number-font); font-size: 1.5rem; color: var(--muted); width: 28px; text-align: center; flex-shrink: 0; }
.pd-pod-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.pd-pod-name { font-family: var(--display); font-weight: 800; font-size: 1rem; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pd-pod-sub { font-family: var(--display); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted-dim); white-space: nowrap; }
.pd-pod.p1 .pd-pod-sub { color: var(--gold); }
.pd-pod-score { font-family: var(--number-font); font-size: 2.1rem; line-height: 1; color: var(--cyan); text-shadow: 0 0 12px rgba(34,211,238,0.35); }
.pd-pod.p1 .pd-pod-score { font-size: 2.6rem; color: var(--gold); text-shadow: 0 0 16px rgba(255,209,102,0.5); }

/* Board + Zeilen */
.pd-scroll { overflow-x: auto; padding: 4px 4px 8px; }
.pd-board { display: flex; flex-direction: column; gap: 8px; min-width: 860px; max-width: 1250px; margin: 0 auto; }
.pd-grid {
  display: grid;
  grid-template-columns: minmax(230px, 1.7fr) repeat(var(--jc, 4), minmax(104px, 1fr)) 84px;
  column-gap: 8px; align-items: center;
}
.pd-head {
  padding: 0 14px;
  font-family: var(--display); font-size: 0.68rem; font-weight: 800;
  letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
}
.pd-head > div { text-align: center; }
.pd-head small { display: block; font-size: 0.52rem; letter-spacing: 0.1em; color: var(--muted-dim); margin-top: 1px; }

.pd-row {
  position: relative; overflow: hidden; padding: 7px 14px; border-radius: 16px;
  background: linear-gradient(180deg, rgba(38,21,74,0.94) 0%, rgba(19,10,39,0.95) 55%, rgba(10,5,20,0.97) 100%);
  border: 1px solid rgba(148,94,255,0.3);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.5), 0 4px 14px rgba(0,0,0,0.45);
  transition: border-color 0.2s ease-out, box-shadow 0.2s ease-out;
}
.pd-row::before {
  content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 300px;
  background-image: var(--flag-url); background-size: cover; background-position: center;
  opacity: 0.7;
  mask-image: linear-gradient(to right, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%);
  pointer-events: none; z-index: 0;
}
.pd-row > * { position: relative; z-index: 1; }
.pd-row:hover {
  border-color: rgba(168,85,247,0.65);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -2px 4px rgba(0,0,0,0.5), 0 8px 22px rgba(0,0,0,0.55), 0 0 18px rgba(168,85,247,0.12);
}
.pd-row.pd-gold {
  border-color: rgba(255,209,102,0.85);
  background: linear-gradient(160deg, rgba(58,42,16,0.96) 0%, rgba(26,17,6,0.97) 60%, rgba(13,8,3,0.98) 100%);
  box-shadow: inset 0 1px 0 rgba(255,230,150,0.3), 0 0 24px rgba(255,209,102,0.35), 0 4px 14px rgba(0,0,0,0.5);
}
.pd-row.pd-silver { border-color: rgba(229,229,229,0.6); }
.pd-row.pd-bronze { border-color: rgba(205,127,50,0.7); }

.pd-song { display: flex; align-items: center; gap: 12px; min-width: 0; }
.pd-cc {
  font-family: var(--display); font-size: 0.6rem; font-weight: 800;
  background: rgba(5,3,15,0.85); color: var(--ink);
  padding: 3px 6px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.18);
  letter-spacing: 0.1em; flex-shrink: 0;
}
.pd-song-text { display: flex; flex-direction: column; min-width: 0; line-height: 1.15; }
.pd-song-title {
  font-family: var(--display); font-weight: 700; font-size: 0.92rem; color: var(--ink);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  text-shadow: 0 1px 3px rgba(0,0,0,0.9);
}
.pd-gold .pd-song-title { color: #fff3d1; }
.pd-song-artist {
  font-size: 0.75rem; color: #cfc3ee; font-weight: 500;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  text-shadow: 0 1px 3px rgba(0,0,0,0.9);
}
.pd-cell { display: flex; align-items: center; justify-content: center; gap: 6px; }
.pd-cell .hidden-pred { width: 38px; text-align: center; }

/* Scoreboard */
.sc-toolbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; max-width: 1250px; margin: 0 auto 18px; }
.sc-jurors { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; max-width: 1250px; margin: 0 auto 22px; }
.sc-juror {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  min-width: 150px; padding: 10px 20px; border-radius: 16px;
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%);
  border: 1px solid rgba(94,58,168,0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3);
}
.sc-juror-name { font-family: var(--display); font-size: 0.68rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.sc-juror-pts { font-family: var(--number-font); font-size: 1.7rem; line-height: 1.1; }
.sc-juror-pts small { font-family: var(--display); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em; color: var(--muted-dim); margin-left: 4px; }
.sc-juror-nq { font-size: 0.68rem; font-weight: 700; }

.sc-grid {
  display: grid;
  grid-template-columns: 48px minmax(220px, 1.7fr) repeat(var(--jc, 4), 44px) 64px 64px 86px;
  column-gap: 10px; align-items: center;
}
.sc-rank {
  width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%;
  font-family: var(--number-font); font-size: 1.1rem; color: var(--muted);
  background: rgba(5,3,15,0.6); border: 1px solid rgba(255,255,255,0.1);
}
.pd-gold .sc-rank { color: #2a1a00; background: linear-gradient(160deg, #ffecb3, #ffd166 60%, #d4a017); border-color: #fff6cc; box-shadow: 0 0 14px rgba(255,209,102,0.5); }
.pd-silver .sc-rank { color: #1d1d1d; background: linear-gradient(160deg, #ffffff, #a3a3a3); border-color: #ffffff; }
.pd-bronze .sc-rank { color: #2a1500; background: linear-gradient(160deg, #f5c896, #a0522d); border-color: #f5c896; }

.sc-tile {
  position: relative; width: 44px; height: 44px; display: grid; place-items: center;
  border-radius: 12px; font-family: var(--number-font); font-size: 1.3rem; line-height: 1;
}
.sc-tile.empty {
  background: rgba(5,3,15,0.5); color: var(--muted-dim);
  border: 1px dashed rgba(255,255,255,0.12); font-family: var(--body); font-size: 0.9rem;
}
.sc-nq {
  position: absolute; bottom: -5px; right: -5px;
  font-family: var(--display); font-size: 0.5rem; font-weight: 900; letter-spacing: 0.06em;
  padding: 1px 5px; border-radius: 999px; line-height: 1.4;
  background: linear-gradient(135deg, #ff4d6d, #dc2626); color: #fff;
  border: 1px solid rgba(255,255,255,0.3); text-shadow: none;
  box-shadow: 0 1px 4px rgba(0,0,0,0.6);
}
.sc-num { text-align: center; font-family: var(--number-font); font-size: 1.35rem; color: var(--cyan); }
.sc-avg { color: var(--ink); }
.pd-gold .sc-num { color: var(--gold); text-shadow: 0 0 10px rgba(255,209,102,0.4); }
.sc-place { text-align: center; font-family: var(--display); font-weight: 700; color: var(--ink); }

/* ===== KOMPAKTE ZEILEN + PERSONEN-SPALTEN (überschreibt die Werte weiter oben) ===== */
.pd-board { gap: 5px; }
.pd-row { padding: 3px 12px; border-radius: 12px; }
.pd-song { gap: 10px; }
.pd-cc { font-size: 0.55rem; padding: 2px 5px; }
.pd-song-text { line-height: 1.1; }
.pd-song-title { font-size: 0.84rem; }
.pd-song-artist { font-size: 0.68rem; }

/* Predictions: jede Person = eigene farbige Spalte (Tipp + Abw. zusammen) */
.pd-grid {
  grid-template-columns: minmax(210px, 1.6fr) repeat(var(--jc, 4), minmax(92px, 1fr)) 60px;
  column-gap: 8px;
}
.pd-head { padding: 0 13px; }
.pd-head-j {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 4px 6px 3px; border-radius: 10px;
  background: rgba(var(--pc, 148,94,255), 0.16);
  border: 1px solid rgba(var(--pc, 148,94,255), 0.5);
}
.pd-head-j b {
  font-family: var(--display); font-size: 0.7rem; font-weight: 800;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: rgb(var(--pc, 148,94,255));
  max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pd-head-j span {
  display: grid; grid-template-columns: 36px 36px; column-gap: 4px; justify-content: center;
  font-size: 0.5rem; letter-spacing: 0.1em; color: var(--muted);
}
.pd-head-j i { font-style: normal; text-align: center; }
.pd-cell {
  display: grid; grid-template-columns: 36px 36px; column-gap: 4px;
  justify-content: center; align-items: center;
  padding: 2px 5px; border-radius: 10px;
  background: rgba(var(--pc, 148,94,255), 0.1);
  border: 1px solid rgba(var(--pc, 148,94,255), 0.38);
}
.pd-cell .battle-input { width: 36px !important; height: 28px !important; font-size: 1.05rem !important; border-radius: 7px; }
.pd-cell .battle-diff-cell { width: 36px !important; height: 28px !important; line-height: 24px !important; font-size: 1.05rem !important; border-radius: 7px !important; }
.pd-cell .hidden-pred { width: 36px; font-size: 0.9rem; }
.pd-place { display: flex; justify-content: center; align-items: center; }
.pd-row .pd-place .actual-place-input { width: 42px !important; height: 30px !important; font-size: 1.05rem !important; border-radius: 8px !important; }

/* Scoreboard: kompaktere Zeilen */
.sc-grid {
  grid-template-columns: 38px minmax(200px, 1.7fr) repeat(var(--jc, 4), 36px) 60px 56px 80px;
  column-gap: 8px;
}
.sc-rank { width: 26px; height: 26px; font-size: 0.95rem; }
.sc-tile { width: 36px; height: 30px; border-radius: 9px; font-size: 1.1rem; }
.sc-nq { font-size: 0.45rem; bottom: -4px; right: -4px; padding: 0 4px; }
.sc-num { font-size: 1.15rem; }

/* ===== PREDICTIONS: Tipp-Kachel vs. Abweichungs-Kachel ===== */
.pd-cell { grid-template-columns: 36px 28px; column-gap: 14px; position: relative; }
.pd-head-j span { grid-template-columns: 36px 28px; column-gap: 14px; }
.pd-cell::after {
  content: "›"; position: absolute; left: calc(50% + 4px); top: 50%;
  transform: translate(-50%, -52%);
  font-family: var(--display); font-size: 0.95rem; font-weight: 800; line-height: 1;
  color: rgba(var(--pc, 148,94,255), 0.9); pointer-events: none;
}
.pd-cell .battle-input {
  border-color: rgba(var(--pc, 148,94,255), 0.75) !important;
  background: rgba(8,4,20,0.78) !important;
  color: #fff;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 4px rgba(0,0,0,0.5), 0 0 8px rgba(var(--pc, 148,94,255), 0.18);
}
.pd-cell .battle-input.podium-1 { background: linear-gradient(180deg, rgba(255,209,102,0.2) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(255,209,102,0.85) !important; }
.pd-cell .battle-input.podium-2 { background: linear-gradient(180deg, rgba(229,229,229,0.16) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(229,229,229,0.7) !important; }
.pd-cell .battle-input.podium-3 { background: linear-gradient(180deg, rgba(205,127,50,0.2) 0%, rgba(40,24,82,0.9) 100%) !important; border-color: rgba(205,127,50,0.8) !important; }
.pd-cell .battle-input.dup { border-color: var(--red) !important; }
.pd-cell .battle-diff-cell {
  display: inline-grid !important; place-items: center;
  width: 28px !important; height: 28px !important; line-height: 1 !important;
  border-radius: 50% !important; font-size: 0.95rem !important;
  border: 1.5px dashed rgba(255,255,255,0.16);
}

/* ===== FESTE ZEILENHÖHE (kein Springen bei leeren/boykottierten Songs) ===== */
.pd-row.pd-grid { height: 44px; }
.pd-row.sc-grid { height: 40px; }
.sc-num, .sc-place, .sc-rank { line-height: 1; }
.pd-song-text { overflow: hidden; }
.pd-song-title, .pd-song-artist { line-height: 1.15; }
.pd-song-title span { font-size: 0.7rem; line-height: 1; margin-right: 5px; }

/* ===== ✕-SYMBOL (statt NQ) ===== */
.xmark {
  display: inline-grid; place-items: center; width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0;
  font-size: 0.5rem; font-weight: 900; line-height: 1; color: #fff;
  background: linear-gradient(135deg, #ff4d6d, #dc2626);
  box-shadow: 0 1px 4px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3);
}
.sc-juror-nq { display: inline-flex; align-items: center; gap: 6px; }
.sc-nq { width: 14px; height: 14px; padding: 0; display: grid; place-items: center; border-radius: 50%; font-size: 0.55rem; line-height: 1; }
`;function Ga(){if(typeof document<"u"&&!document.getElementById("battle-table-css")){const r=document.createElement("style");r.id="battle-table-css",r.textContent=Nr,document.head.appendChild(r)}}const Ja=`
:root{
  --bg:#05030d;
  --panel:rgba(22,13,46,0.92);
  --panel-solid:#160d2e;
  --panel2:rgba(34,19,66,0.85);
  --panel2-solid:#221342;
  --line:rgba(94,58,168,0.35);
  --line-strong:rgba(148,94,255,0.55);
  --ink:#f7f4ff;
  --muted:#a596d8;
  --muted-dim:#6f5fa3;
  --pink:#ff2d95;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --gold:#ffd166;
  --green:#4ade80;
  --red:#ff4d6d;
  --blue:#3b82f6;
  --display:"Sora","Segoe UI",system-ui,sans-serif;
  --body:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --number-font:"Protest Strike",sans-serif;
  --r-sm:10px; --r-md:16px; --r-lg:22px; --r-xl:28px;
  --shadow-panel:0 12px 32px rgba(0,0,0,0.5);
}
*{box-sizing:border-box}

::-webkit-scrollbar { width: 11px; height: 11px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--violet), var(--pink));
  border-radius: 12px; border: 3px solid var(--bg);
}
::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, var(--pink), var(--cyan)); }

html{background:var(--bg);scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar{display:none;width:0;height:0}
body{
  margin:0;font-family:var(--body);color:var(--ink);
  min-height:100vh;line-height:1.5;overflow-x:hidden;
  background:
    radial-gradient(1000px 500px at 50% -10%, rgba(255,45,149,.14), transparent 60%),
    radial-gradient(800px 450px at 90% 30%, rgba(168,85,247,.12), transparent 65%),
    var(--bg);
  
  /* NEU: Verhindert das blaue Markieren von Text beim Klicken/Ziehen */
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

/* Erlaubt die Textauswahl wieder in Eingabefeldern (Inputs, Textareas) */
input, textarea {
  user-select: auto;
  -webkit-user-select: auto;
  -moz-user-select: auto;
  -ms-user-select: auto;
}

#app { transition: opacity 0.25s ease-out; }
#app.enter { animation: yearEnterAnim 0.35s ease-out backwards; }
@keyframes yearEnterAnim {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: none; }
}

@keyframes fadeUp { from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }
@keyframes popIn { from{opacity:0; transform:scale(0.92);} to{opacity:1; transform:scale(1);} }
@keyframes pulse-dot {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,45,149,0.7); }
  50% { box-shadow: 0 0 0 8px rgba(255,45,149,0); }
}
@keyframes flashUpdate {
  0% { background-color: rgba(255,209,102,0.6); box-shadow: 0 0 20px rgba(255,209,102,0.9); transform: scale(1.06); }
  100% { background-color: transparent; box-shadow: none; transform: scale(1); }
}
@keyframes goldShine {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes liveBoxFlash {
  0% { border-color: var(--gold); box-shadow: 0 0 0 0 rgba(255,209,102,0.8), inset 0 0 20px rgba(255,209,102,0.4); transform: scale(1); }
  30% { border-color: #fff6cc; box-shadow: 0 0 32px 10px rgba(255,209,102,1), inset 0 0 30px rgba(255,209,102,0.6); transform: scale(1.06); }
  60% { border-color: var(--gold); box-shadow: 0 0 20px 4px rgba(255,209,102,0.6), inset 0 0 15px rgba(255,209,102,0.3); transform: scale(1.02); }
  100% { border-color: rgba(255,255,255,0.15); box-shadow: 0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); transform: scale(1); }
}
.live-box-flash { animation: liveBoxFlash 1.4s ease-out; }
.flash-update { animation: flashUpdate 1.4s ease-out; }
@keyframes goldGlowPulse {
  0%, 100% { box-shadow:0 0 12px rgba(255,209,102,0.55), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 4px rgba(180,120,0,0.25); }
  50%      { box-shadow:0 0 18px rgba(255,220,120,0.75), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -2px 4px rgba(180,120,0,0.3); }
}
.tile[data-flash-key] {
  box-shadow: 0 2px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -2px 6px rgba(0,0,0,0.15);
  background-image: linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.12) 100%);
  background-blend-mode: overlay;
}
.tile[data-flash-key]:hover { box-shadow: 0 4px 14px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.45); }

.wrap{max-width:1600px;margin:0 auto;padding:0 20px 100px;position:relative;z-index:1}

/* ===== HEADER — clean, ohne Kachel ===== */
header{
  display:flex;
  justify-content:flex-end;
  align-items:center;
  gap:12px;
  flex-wrap:wrap;
  padding: 8px 0; /* Kein seitliches Padding, damit es mit dem Content fluchtet */
  margin: 8px 0 0;
  position: relative;
  background: transparent;
  border: none;
  box-shadow: none;
}

/* Wenn im Jahr: Header bleibt auch rechtsbündig */
header.header-with-logo {
  justify-content: flex-end;
}

.who{
  display:flex;
  align-items:center;
  gap:10px;
  color:var(--muted);
  font-size:.9rem;
  flex-wrap:wrap;
}

select, input, textarea{
  font:inherit;color:var(--ink);
  background:var(--panel2-solid);
  border:1px solid var(--line);
  border-radius:12px;padding:10px 14px;max-width:100%;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
select:hover, input:hover, textarea:hover { border-color: var(--line-strong); }
select:focus, input:focus, textarea:focus {
  outline:none;border-color:var(--pink);
  box-shadow:0 0 0 3px rgba(255,45,149,0.15);
}
button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
input[type=number] { -moz-appearance: textfield; }

input[type="checkbox"] {
  appearance: none; -webkit-appearance: none; width: 22px; height: 22px;
  background: var(--panel2-solid);border: 1.5px solid var(--line-strong);
  border-radius: 7px; cursor: pointer;display: inline-grid; place-content: center;
  transition: all 0.15s ease; vertical-align: middle; margin: 0; flex-shrink:0;
}
input[type="checkbox"]:checked {
  background: linear-gradient(135deg, var(--pink), var(--violet));
  border-color: var(--pink);
}
input[type="checkbox"]::before {
  content: ""; width: 11px; height: 6px;
  border-left: 2.5px solid #fff; border-bottom: 2.5px solid #fff;
  transform: rotate(-45deg) scale(0);transition: transform 0.15s ease-in-out; margin-top: -3px;
}
input[type="checkbox"]:checked::before { transform: rotate(-45deg) scale(1); }

button{
  font:inherit;cursor:pointer;border-radius:999px;
  border:1px solid var(--line);
  background:var(--panel2-solid);color:var(--ink);
  padding:9px 20px;font-weight:600;
  transition: transform .15s ease-out, box-shadow .15s ease-out, background-color .15s ease-out, border-color .15s ease-out, opacity .15s ease-out;
}
button:hover:not(:disabled){
  border-color:var(--line-strong);
  box-shadow:0 4px 12px rgba(255,45,149,.15);
}
button:active:not(:disabled){transform:scale(.96)}
button.primary{
  background:linear-gradient(135deg, #ff2d95 0%, #a855f7 100%);
  border-color:transparent;color:#fff;font-weight:700;
}
button.primary:hover:not(:disabled){filter:brightness(1.1)}
button.ghost{background:transparent}
button.danger{color:#ffb3c1;border-color:rgba(255,77,109,0.35)}
button.danger:hover:not(:disabled){border-color:var(--red);background:rgba(255,77,109,0.1)}
button.sm { padding: 5px 13px; font-size: 0.82rem; }
button:disabled{opacity:.35;cursor:not-allowed;transform:none!important;box-shadow:none!important}

.hero{
  font-family:var(--display);font-weight:800;
  font-size:clamp(2.4rem,calc(7 * var(--vw)),5rem);line-height:1.08;
  margin:52px 0 28px;letter-spacing:-0.03em;text-align:center;
  background:linear-gradient(135deg, #ff2d95 0%, #ffd166 35%, #a855f7 65%, #22d3ee 100%);
  background-size:200% 200%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}

h2{font-family:var(--display);font-size:1.5rem;margin:0;letter-spacing:-0.015em;font-weight:800}
h3{font-family:var(--display);margin:0 0 12px;font-weight:700;letter-spacing:-0.01em}
.hint{color:var(--muted);margin:0 0 14px;font-size:.9rem;line-height:1.55}
.yeartitle{
  font-family:var(--display);font-weight:800;
  font-size:clamp(1.9rem,calc(4.8 * var(--vw)),3.2rem);
  margin:14px 0;letter-spacing:-0.025em;text-align:center;
  background:linear-gradient(135deg, #fff 0%, var(--gold) 60%, var(--pink) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}

/* === Host-Pill (Jahr / Stadt / Flagge) REWORKED === */
.host-pill {
  display: inline-flex;
  align-items: center;
  margin: 12px auto 32px;
  padding: 10px 24px 10px 12px;
  background: linear-gradient(145deg, rgba(20, 10, 45, 0.95) 0%, rgba(10, 5, 22, 0.98) 100%);
  border: 1px solid rgba(148, 94, 255, 0.3);
  border-radius: 999px;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.06),
    0 8px 24px rgba(0,0,0,0.5),
    0 0 20px rgba(168,85,247,0.1);
  position: relative;
}
.host-pill-flag {
  width: 46px; height: 46px;
  display: grid; place-items: center;
  background: rgba(0,0,0,0.4);
  border-radius: 50%;
  border: 1.5px solid rgba(148, 94, 255, 0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 0 16px rgba(168, 85, 247, 0.2);
  overflow: hidden;
  flex-shrink: 0;
}
.host-pill-flag img.flag {
  width: 32px !important; height: 22px !important;
  border-radius: 4px !important;
  box-shadow: 0 2px 6px rgba(0,0,0,0.6) !important;
}
.host-pill-divider {
  width: 1px;
  height: 28px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.3), transparent);
  margin: 0 16px;
}
.host-pill-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.15;
  gap: 2px;
}
.host-pill-cc {
  font-family: var(--display);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--violet);
  text-transform: uppercase;
  text-shadow: 0 0 8px rgba(168, 85, 247, 0.4);
}
.host-pill-city {
  font-family: var(--display);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

/* ===== JAHR + HOST BUBBLE (kombiniert, groß, zentriert) ===== */
.year-host-bubble {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 12px 34px 12px 26px;
  background:
    radial-gradient(circle at 20% 0%, rgba(168, 85, 247, 0.15) 0%, transparent 55%),
    radial-gradient(circle at 80% 100%, rgba(255, 45, 149, 0.08) 0%, transparent 55%),
    linear-gradient(145deg, rgba(25, 13, 52, 0.98) 0%, rgba(10, 5, 22, 1) 100%);
  border: 1px solid rgba(168, 85, 247, 0.4);
  border-radius: 999px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 16px 40px rgba(0,0,0,0.55),
    0 0 36px rgba(168,85,247,0.18);
  margin: 0 auto;
  max-width: 100%;
  flex-wrap: wrap;
  justify-content: center;
  transition: all 0.25s ease;
}
.year-host-bubble:hover {
  border-color: rgba(255, 209, 102, 0.65);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.14),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 20px 48px rgba(0,0,0,0.65),
    0 0 48px rgba(255, 209, 102, 0.28),
    0 0 64px rgba(168, 85, 247, 0.3);
  transform: translateY(-2px);
}

/* Flagge mittig als Hintergrund, links und rechts minimal ausgeblendet (beide Jahres-Bubbles) */
.year-host-bubble, .year-pin-bubble { isolation: isolate; position: relative; }
.year-host-bubble::before, .year-pin-bubble::before {
  content: "";
  position: absolute;
  top: 0; bottom: 0; right: 0;
  height: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 0 999px 999px 0;
  z-index: -1;
  pointer-events: none;
  background-image: linear-gradient(rgba(8, 4, 18, 0.4), rgba(8, 4, 18, 0.4)), var(--flag-url, none);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  -webkit-mask-image: linear-gradient(270deg, #000 0%, #000 40%, transparent 100%);
  mask-image: linear-gradient(270deg, #000 0%, #000 40%, transparent 100%);
}

/* Edles Hover-Popup über dem Jahr */
.year-host-hover-popup {
  position: absolute;
  top: -38px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: rgba(10, 5, 22, 0.95);
  border: 1px solid rgba(148, 94, 255, 0.4);
  padding: 6px 14px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 700;
  font-family: var(--display);
  letter-spacing: 0.05em;
  opacity: 0;
  pointer-events: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.6);
  white-space: nowrap;
}
.year-host-bubble:hover .year-host-hover-popup {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
.year-host-bubble-empty {
  gap: 14px;
  padding: 14px 28px;
}

/* Jahr als edler Präfix in der Bubble */
.year-host-year {
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(2rem, calc(4 * var(--vw)), 3rem);
  letter-spacing: -0.03em;
  line-height: 1;
  background: linear-gradient(135deg, #ffffff 0%, var(--gold) 55%, var(--pink) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2px 8px rgba(0,0,0,0.4);
  white-space: nowrap;
}

/* Eleganter Trenner zwischen Jahr und Host */
.year-host-divider {
  width: 1px;
  height: 42px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.5), transparent);
  flex-shrink: 0;
}

/* Flagge im Kreis — PRÄSENT, edler Farbverlauf, kräftiger Glow */
.year-host-flag {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18) 0%, transparent 55%),
    linear-gradient(145deg, rgba(60, 35, 110, 0.95) 0%, rgba(20, 10, 45, 1) 100%);
  border-radius: 50%;
  border: 2px solid rgba(168, 85, 247, 0.75);
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,0.18),
    inset 0 -3px 8px rgba(0,0,0,0.5),
    0 6px 18px rgba(0,0,0,0.6),
    0 0 24px rgba(168, 85, 247, 0.55),
    0 0 40px rgba(168, 85, 247, 0.25);
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.year-host-bubble:hover .year-host-flag {
  transform: scale(1.06);
  border-color: rgba(255, 209, 102, 0.9);
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,0.22),
    inset 0 -3px 8px rgba(0,0,0,0.5),
    0 8px 24px rgba(0,0,0,0.7),
    0 0 32px rgba(255, 209, 102, 0.55),
    0 0 56px rgba(168, 85, 247, 0.35);
}
.year-host-flag img.flag {
  width: 46px !important;
  height: 32px !important;
  border-radius: 6px !important;
  box-shadow:
    0 2px 8px rgba(0,0,0,0.75),
    0 0 0 1.5px rgba(255,255,255,0.28) !important;
  transition: transform 0.25s ease;
}
.year-host-bubble:hover .year-host-flag img.flag {
  transform: scale(1.05);
}

/* Land + Stadt rechts vom Trenner */
.year-host-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  line-height: 1.15;
  gap: 2px;
}
.year-host-cc {
  font-family: var(--display);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--violet);
  text-transform: uppercase;
  text-shadow: 0 0 8px rgba(168, 85, 247, 0.4);
}
.year-host-city {
  font-family: var(--display);
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

/* Halle + Kapazität */
.venue-info{display:flex !important;flex-direction:column !important;align-items:flex-start;flex-wrap:nowrap;gap:5px;font-family:var(--display);min-width:0}
.venue-name{display:inline-flex;align-items:center;gap:7px;font-size:.92rem;font-weight:700;letter-spacing:.01em;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.85);min-width:0}
.venue-name svg{flex-shrink:0;width:15px;height:15px;color:var(--gold,#ffd166)}
.venue-name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.venue-cap{display:inline-flex;align-self:inherit;width:fit-content;align-items:center;gap:6px;padding:3px 11px 3px 9px;border-radius:999px;font-size:.78rem;font-weight:700;letter-spacing:.02em;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);text-shadow:0 1px 2px rgba(0,0,0,.7);white-space:nowrap}
.venue-cap svg{width:14px;height:14px;opacity:.95}
.venue-yc{align-items:center;text-align:center;width:100%;gap:3px;margin-top:3px}
.venue-yc .venue-name{justify-content:center;max-width:100%;font-size:.78rem}
.venue-yc .venue-name svg{width:13px;height:13px}
.venue-yc .venue-cap{font-size:.66rem;padding:2px 9px 2px 7px}
.venue-up,.venue-hc{margin-top:7px}
.yc-hostcol{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;max-width:100%;grid-column:1}
.yc-hostcol .yc-h{max-width:100%}
/* Jahres-Header: links unter dem Ort */
.year-host-text .venue-in-bubble{flex-direction:column;align-items:flex-start;gap:5px;margin-top:6px}
.year-host-text .venue-name{font-size:.95rem}

/* ===== ANGEPINNTE JAHRES-PILLE (erscheint, sobald die große Bubble aus dem Bild ist) ===== */
.year-pinbar {
  position: fixed;
  top: 12px; left: 0; right: 0;
  z-index: 60;
  display: flex;
  justify-content: center;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-140%);
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.year-pinbar.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.year-pinbar.is-visible .year-pin-bubble {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 22px;
  background:
    radial-gradient(circle at 12% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 60%),
    linear-gradient(145deg, rgba(14, 7, 30, 0.82) 0%, rgba(5, 2, 12, 0.88) 100%);
  -webkit-backdrop-filter: blur(8px) saturate(1.4);
  backdrop-filter: blur(8px) saturate(1.4);
  border: 1px solid rgba(168, 85, 247, 0.38);
  border-radius: 999px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 8px 24px rgba(0,0,0,0.6),
    0 0 18px rgba(168, 85, 247, 0.12);
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.year-pin-bubble:hover {
  border-color: rgba(255, 209, 102, 0.5);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    0 8px 24px rgba(0,0,0,0.4),
    0 0 18px rgba(255, 209, 102, 0.14);
}
.year-pin-flag {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  background: linear-gradient(145deg, rgba(60, 35, 110, 0.9) 0%, rgba(20, 10, 45, 1) 100%);
  border: 1px solid rgba(168, 85, 247, 0.6);
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.25);
}
.year-pin-year {
  font-family: var(--display);
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: -0.02em;
  line-height: 1;
  background: linear-gradient(135deg, #ffffff 0%, var(--gold) 60%, var(--pink) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
}
.year-pin-divider {
  width: 1px; height: 16px;
  background: linear-gradient(to bottom, transparent, rgba(148, 94, 255, 0.55), transparent);
  flex-shrink: 0;
}
.year-pin-text {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 7px;
  line-height: 1;
  height: 100%;
}
.year-pin-cc {
  font-family: var(--display);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: rgba(255, 255, 255, 0.62);
  text-transform: uppercase;
  line-height: 1;
  display: block;
  margin: 0;
  padding: 0;
}
.year-pin-city {
  font-family: var(--display);
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: -0.005em;
  color: #fff;
  white-space: nowrap;
  line-height: 1;
  display: block;
  margin: 0;
  padding: 0;
}

.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px;margin-top:22px}
.card{
  background:var(--panel);border:1px solid var(--line);
  border-radius:var(--r-lg);padding:18px;
  box-shadow:var(--shadow-panel);
}

.yearcard{
  cursor:pointer;display:flex;flex-direction:column;gap:6px;
  padding:26px;min-height:140px;justify-content:center;
  transition:transform 0.2s ease-out, box-shadow 0.2s ease-out, border-color 0.2s ease-out;
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%) !important;
  border: 1px solid rgba(168,85,247,0.15) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4) !important;
}
.yearcard:hover {
  border-color: rgba(255,45,149,0.4) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 12px 32px rgba(0,0,0,0.6), 0 0 20px rgba(255,45,149,0.15) !important;
  transform:translateY(-4px);
}
.yearcard b{
  font-family:var(--display);font-size:2.3rem;font-weight:800;
  background:linear-gradient(135deg, #fff 0%, var(--gold) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  letter-spacing:-0.02em;
}
.yearcard span{color:var(--muted);font-size:.95rem;font-weight:500}

/* === Upcoming-Jahr: sanftes Gold-Glow === */
.yearcard.yearcard-upcoming {
  border: 1.5px solid rgba(255, 209, 102, 0.65) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08),
    0 10px 32px rgba(0,0,0,0.55),
    0 0 28px rgba(255, 209, 102, 0.28) !important;
  background: linear-gradient(145deg, rgba(45,28,80,0.98) 0%, rgba(20,10,40,1) 100%) !important;
  position: relative;
}
.yearcard.yearcard-upcoming:hover {
  border-color: rgba(255, 209, 102, 0.95) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12),
    0 14px 38px rgba(0,0,0,0.65),
    0 0 40px rgba(255, 209, 102, 0.45) !important;
}

.yearcard-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  font-family: var(--display);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #1d1d1d;
  background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%);
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid #fff6cc;
  box-shadow: 0 2px 8px rgba(255,209,102,0.5), inset 0 1px 0 rgba(255,255,255,0.5);
  text-transform: uppercase;
}

/* === Live-Jahr: roter Rahmen-Glow === */
.yearcard.yearcard-live {
  border: 2px solid var(--red) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 0 24px rgba(255,77,109,0.55),
    0 0 48px rgba(255,77,109,0.25) !important;
  background: linear-gradient(145deg, rgba(80,15,30,0.6) 0%, rgba(30,8,16,0.95) 100%) !important;
  position: relative;
}
.yearcard.yearcard-live:hover {
  border-color: #ff6b85 !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 0 36px rgba(255,77,109,0.85),
    0 0 72px rgba(255,77,109,0.4) !important;
}

.yearcard-live-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  font-family: var(--display);
  font-size: 0.66rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  color: #fff;
  background: linear-gradient(135deg, #ff4d6d 0%, #d90000 100%);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #ffb3c1;
  box-shadow: 0 0 14px rgba(255,77,109,0.9), inset 0 1px 0 rgba(255,255,255,0.3);
  text-transform: uppercase;
}

/* Wenn BEIDES (upcoming UND live) → live gewinnt */
.yearcard.yearcard-live.yearcard-upcoming {
  border-color: var(--red) !important;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 0 32px rgba(255,77,109,0.7),
    0 0 56px rgba(255,209,102,0.25) !important;
}
.yearcard.yearcard-live.yearcard-upcoming .yearcard-badge {
  display: none;
}

.fab{
  position:fixed;bottom:32px;right:32px;width:66px;height:66px;border-radius:50%;
  background:linear-gradient(135deg, var(--pink) 0%, var(--violet) 100%);
  color:#fff;font-size:2.3rem;display:grid;place-items:center;border:none;
  box-shadow:0 8px 24px rgba(255,45,149,0.5);z-index:100;cursor:pointer;padding:0;margin:0;font-weight:300;
  transition:transform 0.2s ease-out, box-shadow 0.2s ease-out;
}
.fab:hover{transform:scale(1.08) rotate(90deg);box-shadow:0 12px 32px rgba(255,45,149,0.7)}

`,Ka=`/* === WINNER (Platz 1) — edler dunkler Gold-Look === */
.row.winner{
  border: 1.5px solid rgba(255, 209, 102, 0.9);
  background:
    linear-gradient(160deg,
      #3a2a10 0%,
      #2b1e0a 35%,
      #1a1106 70%,
      #0d0803 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.35),
    inset 0 -2px 5px rgba(0,0,0,0.7),
    0 0 24px rgba(255, 209, 102, 0.5),
    0 0 56px rgba(255, 209, 102, 0.22),
    0 6px 20px rgba(0,0,0,0.6);
}
.row.winner:hover {
  border-color: #fff6cc;
  background:
    linear-gradient(160deg,
      #4a3618 0%,
      #352512 35%,
      #21170a 70%,
      #100a04 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.45),
    inset 0 -2px 5px rgba(0,0,0,0.7),
    0 0 32px rgba(255, 209, 102, 0.7),
    0 0 72px rgba(255, 209, 102, 0.3),
    0 8px 24px rgba(0,0,0,0.65);
}
.row.winner::before {
  /* Flagge im Originalfarben-Look (nur etwas satter) */
  opacity: 1;
  filter: saturate(1.15) brightness(1.05);
}
.row.winner .meta b{
  background:linear-gradient(135deg, #ffecb3 0%, #ffd166 40%, #ffae00 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  text-shadow: none;
}
.row.winner .meta > span:first-child {
  color: #fff3d1;
  text-shadow: 0 1px 3px rgba(0,0,0,0.95);
}
.row.winner .no {
  color: var(--gold);
  border-color: rgba(255, 209, 102, 0.7);
  background: linear-gradient(145deg, #3a2a10 0%, #1a1106 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 230, 150, 0.3),
    0 0 14px rgba(255, 209, 102, 0.45);
  opacity: 1;
}
.row.winner .cc-code {
  background: rgba(40, 26, 6, 0.95);
  border-color: rgba(255, 209, 102, 0.4);
  color: #fff3d1;
}
.row.out { 
  background: linear-gradient(180deg, #1a102e 0%, #0d0718 100%); 
  border-color: rgba(94, 58, 168, 0.2); 
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -2px 4px rgba(0,0,0,0.6);
  filter: saturate(0.7); /* leicht entsättigt, aber voll lesbar */
}
.row.out::before { filter: grayscale(1) !important; opacity: 0.45 !important; }
.row.out .meta span, .row.out .no, .row.out .cc-code { opacity: 1 !important; }
.row.out .meta > span:first-child { color: #d9d0f0; }
.row.out .row-content { opacity: 1; }
.row.out .pl { opacity: 1 !important; filter: none !important; }
.row.out .pl input {
  color: #8d8a99;
  background: linear-gradient(180deg, #1a1822 0%, #0f0d15 100%);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -2px 4px rgba(0,0,0,0.6);
  text-shadow: none;
}
.row.dq{ opacity:0.3;filter:grayscale(1); background:rgba(255,77,109,0.06); border-color:rgba(255,77,109,0.4); border-left-width:3px; }
.row.autofinal-row{border-color:rgba(52,211,153,0.7)}
.row.aq-row { 
  background: linear-gradient(180deg, rgba(6, 78, 59, 0.6) 0%, rgba(4, 44, 34, 0.75) 50%, rgba(5, 12, 12, 0.96) 100%) !important;
  border-color: rgba(52, 211, 153, 0.7) !important;
  box-shadow: 
    inset 4px 0 0 #34d399,
    inset 0 1px 0 rgba(110, 231, 183, 0.18),
    inset 0 -2px 4px rgba(0, 0, 0, 0.6),
    0 4px 14px rgba(16, 185, 129, 0.18);
}
.row.aq-row:hover {
  border-color: rgba(110, 231, 183, 0.95) !important;
  box-shadow: 
    inset 4px 0 0 #6ee7b7,
    inset 0 1px 0 rgba(110, 231, 183, 0.25),
    inset 0 -2px 4px rgba(0, 0, 0, 0.6),
    0 8px 20px rgba(0, 0, 0, 0.5),
    0 0 24px rgba(16, 185, 129, 0.35);
}

.live-mode-banner{ background:var(--panel); border-radius:var(--r-xl);padding:24px;margin-bottom:22px; box-shadow:var(--shadow-panel); display:flex;flex-direction:column;gap:16px; border:1px solid var(--line); }
.live-header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding-bottom:16px;flex-wrap:wrap;gap:12px}
.live-header h2{color:#fff;margin:0;font-size:1.3rem;display:flex;align-items:center;gap:12px}
.live-dot{ display:inline-block;width:12px;height:12px;border-radius:50%; background:var(--red); animation:pulse-dot 1.6s ease-in-out infinite; }
.live-current-card{ background: linear-gradient(135deg, rgba(255,209,102,0.1) 0%, rgba(255,45,149,0.05) 50%, rgba(34,211,238,0.05) 100%), rgba(22,13,46,0.6); border:1.5px solid rgba(255,209,102,0.4); border-radius:20px;padding:28px; display:flex;align-items:center;justify-content:space-between; flex-wrap:wrap;gap:18px; position:relative;overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15); }
.live-cc-badge { position: absolute; top: 50%; left: 24px; transform: translateY(-50%); font-family: var(--display); font-size: 0.9rem; font-weight: 800; background: rgba(5,3,15,0.85); color: var(--ink); padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); letter-spacing: 0.1em; z-index: 2; }
/* ===== LIVE SONG SLIDE — Richtung: vorwärts (▶) = raus links, rein von rechts ===== */
.live-song-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 26px;
  min-height: 280px;
}

.live-song-slide {
  width: 100%;
  /* will-change entfernt, um RAM/GPU zu sparen */
}

/* Vorwärts: neuer Song kommt von rechts rein */
.live-song-slide.from-right {
  animation: slideInFromRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes slideInFromRight {
  0%   { opacity: 0; transform: translateX(80px); }
  100% { opacity: 1; transform: translateX(0); }
}

/* Rückwärts: neuer Song kommt von links rein */
.live-song-slide.from-left {
  animation: slideInFromLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes slideInFromLeft {
  0%   { opacity: 0; transform: translateX(-80px); }
  100% { opacity: 1; transform: translateX(0); }
}

/* Jury-Boxen + Queue gleiten sanft nach (gestaffelt) */
.live-flow-jury {
  animation: liveFlowSoft 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.05s;
}
@keyframes liveFlowSoft {
  0%   { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.live-flow-queue {
  animation: liveFlowSoft 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.1s;
}
.live-current-card::before{ content:""; position:absolute;top:0;left:0;right:0;bottom:0;width:100%; background-image:var(--live-flag-url); background-size:cover;background-position:center; mask-image:radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%); -webkit-mask-image:radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%); opacity:0.35; pointer-events:none; z-index: 0; }
@keyframes liveFlagFade { 0% { opacity: 0.15; transform: scale(1); } 100% { opacity: 0.45; transform: scale(1.02); } }
.live-current-place { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; font-family: var(--display); font-size: 0.85rem; font-weight: 800; letter-spacing: 0.04em; margin-bottom: 10px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.25); color: #fff; }
.live-current-place.gold { background: linear-gradient(135deg,#ffd166,#ffae00); color:#1d1d1d; border-color:#fff6cc; }
.live-current-place.silver { background: linear-gradient(135deg,#e5e5e5,#a3a3a3); color:#1d1d1d; border-color:#fff; }
.live-current-place.bronze { background: linear-gradient(135deg,#e5a56b,#cd7f32); color:#1d1d1d; border-color:#f5c896; }
.live-jury-box { flex: 1; min-width: 110px; border-radius: 18px; padding: 16px 12px; text-align: center; border: 1.5px solid rgba(255,255,255,0.15); transition: transform 0.15s ease-out, box-shadow 0.15s ease-out, border-color 0.15s ease-out; position: relative; overflow: hidden; background: rgba(34,19,66,0.5); box-shadow: 0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
.live-jury-box .jury-name { font-size: 0.82rem; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 8px; text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
.live-jury-box .live-big-number { font-family: var(--number-font); font-size: 2.8rem; letter-spacing: 0.03em; display: inline-block; line-height: 1; padding: 2px 10px; border-radius: 10px; text-shadow: 0 2px 6px rgba(0,0,0,0.4); }
.live-jury-box.editable { cursor: pointer; }
.live-jury-box.editable:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.4); }
.live-jury-box.editable:active { transform: scale(0.97); }
.live-queue-grid{ display:flex;gap:10px;overflow-x:auto;padding-bottom:12px; }
.live-queue-item{ background: linear-gradient(135deg, rgba(25,14,52,0.95) 0%, rgba(12,6,28,0.98) 100%); border:1px solid rgba(94,58,168,0.3); border-radius:12px;padding:10px 14px; min-width:150px;cursor:pointer;flex-shrink:0; transition:all 0.15s ease; position:relative;overflow:hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.live-queue-item:hover{ border-color:var(--pink); background: linear-gradient(135deg, rgba(35,20,70,1) 0%, rgba(18,9,40,1) 100%); box-shadow: 0 6px 16px rgba(0,0,0,0.4); }
.live-queue-item.active{ border-color:var(--gold); background: linear-gradient(135deg, rgba(45,28,85,1) 0%, rgba(22,13,46,1) 100%); box-shadow: 0 0 16px rgba(255,209,102,0.15), inset 0 1px 0 rgba(255,255,255,0.1); }
.live-queue-item.active::before{ content:"";position:absolute;top:0;left:0;bottom:0;width:4px; background:var(--gold); }
.queue-pop { animation: queuePop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes queuePop { 0% { transform: scale(1); } 40% { transform: scale(1.08); box-shadow: 0 0 24px rgba(255,209,102,0.9); } 100% { transform: scale(1); box-shadow: none; } }
.live-big-number{ cursor:pointer;display:inline-block;line-height:1; transition:transform 0.15s ease-out, color 0.15s ease-out; font-family:var(--number-font);letter-spacing:0.03em; }
.live-big-number:hover{transform:scale(1.08)}
.live-big-number:active{transform:scale(0.95)}
.live-fallback { background:linear-gradient(135deg, rgba(255,45,149,0.1) 0%, var(--panel) 60%); border:2px solid var(--pink); border-radius:var(--r-xl);padding:36px 28px; text-align:center;max-width:600px;margin:40px auto; box-shadow:0 0 40px rgba(255,45,149,0.2); }
.live-fallback h2 { font-size:1.5rem;margin:0 0 8px; display:flex;align-items:center;justify-content:center;gap:12px; }
.live-fallback p { color:var(--muted);margin:0 0 24px; }
.live-fallback-shows { display:flex;gap:12px;justify-content:center;flex-wrap:wrap; }
.live-fallback-shows button { font-family:var(--display);font-weight:700;font-size:1.1rem; padding:16px 28px;min-width:180px; background:linear-gradient(135deg, var(--pink), var(--violet)); border:none;color:#fff; }
.live-fallback-shows button:hover { filter:brightness(1.1); transform:translateY(-2px); }

.battle-podium-winner { border-radius: var(--r-xl); padding: 36px 28px; display: flex; flex-direction: column; align-items: center; gap: 10px; position: relative; overflow: hidden; border: 2px solid var(--gold); background: linear-gradient(135deg, rgba(255,209,102,0.15) 0%, rgba(22,13,46,0.95) 70%); box-shadow: 0 0 48px rgba(255,209,102,0.35), 0 0 16px rgba(255,209,102,0.5); margin-bottom: 16px; }
.battle-podium-winner::before { content:""; position:absolute;top:0;left:-100%;right:0;bottom:0; background: linear-gradient(90deg, transparent, rgba(255,209,102,0.15), transparent); animation: goldShine 3s ease-in-out infinite; pointer-events:none; }
.battle-podium-winner .medal { font-size: 3.2rem; line-height: 1; filter: drop-shadow(0 0 16px rgba(255,209,102,0.9)); }
.battle-podium-winner .name { font-family: var(--display); font-weight: 800; font-size: 1.5rem; color: var(--ink); }
.battle-podium-winner .score { font-family: var(--number-font); font-size: 3rem; background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; letter-spacing: 0.03em; }
.battle-podium-winner .label { font-size: 0.78rem; color: var(--gold); text-transform: uppercase; letter-spacing: 0.12em; font-weight: 800; }
.battle-runner-ups { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.battle-runner-up { border-radius: var(--r-lg); padding: 18px 16px; display: flex; flex-direction: column; align-items: center; gap: 6px; background: var(--panel2-solid); border: 1px solid var(--line); }
.battle-runner-up .medal { font-size: 1.6rem; }
.battle-runner-up .name { font-family: var(--display); font-weight: 700; font-size: 1rem; color: var(--ink); }
.battle-runner-up .score { font-family: var(--number-font); font-size: 1.5rem; color: var(--cyan); }
.battle-runner-up .label { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; }
.hidden-pred { color: var(--muted-dim); font-family: var(--number-font); letter-spacing: 3px; user-select: none; font-size: 1.1rem; }
.battle-row { position: relative; background: rgba(22,13,46,0.6); }
.battle-row td { position: relative; z-index: 1; border-bottom: 3px solid rgba(30,18,60,0.9) !important; }
.battle-row::before { content: "";position: absolute;left: 0;top: 0;bottom: 0;width: 180px; background-image: var(--flag-url); background-size: cover;background-position: center; opacity: 0.85; mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%); -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%); pointer-events: none;z-index: 0; }
.battle-row:hover { background: rgba(255,45,149,0.05); }

.sb-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: linear-gradient(145deg, rgba(25,14,52,0.68) 0%, rgba(10,5,22,0.78) 100%);
  border: 1px solid rgba(94,58,168,0.3);
  border-radius: 18px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4);
}
.sb-table th, .sb-table td { padding: 6px 10px; border-bottom: none; vertical-align: middle; background: transparent !important; position: relative; }
.sb-table th { text-align: left; font-family: var(--display); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); padding: 10px; background: transparent !important; }

/* Sanfter Fade für die horizontalen Trennlinien */
.sb-table thead tr th::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--line) 15%, var(--line) 85%, transparent);
  pointer-events: none;
}
.sb-table tbody tr td::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(94,58,168,0.35) 15%, rgba(94,58,168,0.35) 85%, transparent);
  pointer-events: none;
}
.sb-table td.sb-rank-cell { font-family: var(--number-font); font-size: 1.2rem; color: var(--muted); text-align: center; width: 40px; }
.sb-table tr.sb-top1 td.sb-rank-cell { color: var(--gold); text-shadow: 0 0 12px rgba(255,209,102,0.5); }
.sb-table tr.sb-top2 td.sb-rank-cell { color: #e5e5e5; }
.sb-table tr.sb-top3 td.sb-rank-cell { color: #cd7f32; }
.sb-song-cell { display: flex; align-items: center; gap: 8px; }
.sb-song-cell .flag { width: 22px; height: 15px; border-radius: 3px; }
.sb-song-info { display: flex; flex-direction: row; align-items: baseline; gap: 6px; }
.sb-title { font-family: var(--display); font-weight: 700; font-size: 0.9rem; color: var(--ink); }
.sb-artist { font-size: 0.75rem; color: var(--muted); font-weight: 500; }
.sb-country { display: none; }
.sb-score-cell { text-align: center; width: 50px; }
.sb-score-cell b { font-family: var(--number-font); font-size: 1.3rem; color: var(--cyan); }
.sb-table tr.sb-top1 .sb-score-cell b { color: var(--gold); }

#toast-container{ position:fixed;bottom:24px;left:50%;transform:translateX(-50%); z-index:99999;display:flex;flex-direction:column;gap:10px; pointer-events:none; }
.toast{ background:var(--panel-solid); border:1px solid var(--line-strong); color:var(--ink); padding:14px 24px;border-radius:999px; font-weight:700;font-size:0.9rem; box-shadow:0 12px 32px rgba(0,0,0,0.6); animation:popIn 0.25s ease-out; display:flex;align-items:center;gap:10px; pointer-events:auto; }
.toast.success{border-color:rgba(74,222,128,0.6)}
.toast.error{border-color:rgba(255,77,109,0.6)}

@media (max-width:700px) and (pointer:coarse){
  .wrap{padding:0 14px 80px}
  .hero{margin:36px 0 24px}
  .main-actions button{min-width:0;flex:1 1 100%;max-width:none}
  .live-mode-banner{padding:18px}
  dialog{padding:22px}
}
`;let mt=null,_t=null;const Ua=()=>{if(mt)return Promise.resolve(mt);if(!_t){const r=["https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_50m_admin_0_countries.geojson","https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson"];_t=(async()=>{for(const g of r)try{const z=await fetch(g);if(!z.ok)continue;return mt=await z.json(),mt}catch{}return _t=null,null})()}return _t},$a={eu:{lon0:-25,lon1:50,lat0:30,lat1:71.5},world:{lon0:-170,lon1:180,lat0:-56,lat1:80}},Yt={mt:[14.4,35.9],sm:[12.46,43.94],ad:[1.52,42.55],mc:[7.42,43.73],li:[9.55,47.16]},Rt=r=>Math.log(Math.tan(Math.PI/4+r*Math.PI/180/2)),Gt={},Va=r=>{if(Gt[r])return Gt[r];if(!mt)return null;const g=$a[r],z=1e3,T=z/((g.lon1-g.lon0)*Math.PI/180),P=Rt(g.lat1),O=Rt(g.lat0),J=Math.round(T*(P-O)),re=ne=>(ne-g.lon0)*Math.PI/180*T,W=ne=>(P-Rt(Math.max(-84,Math.min(84,ne))))*T,de=[];return mt.features.forEach(ne=>{const ee=ne.properties||{},ue=String(ee.ISO_A2_EH&&ee.ISO_A2_EH!=="-99"?ee.ISO_A2_EH:ee.ISO_A2||"").toLowerCase(),b=ne.geometry.type==="Polygon"?[ne.geometry.coordinates]:ne.geometry.coordinates;let Z="";b.forEach(ce=>{let Te=999,qe=-999,$=999,fe=-999;ce[0].forEach(le=>{le[0]<Te&&(Te=le[0]),le[0]>qe&&(qe=le[0]),le[1]<$&&($=le[1]),le[1]>fe&&(fe=le[1])}),!(qe<g.lon0||Te>g.lon1||fe<g.lat0||$>g.lat1)&&(ue==="fr"&&(Te<-20||qe>30)||ce.forEach(le=>{let De="",se=-1e9,ke=-1e9,_e=0;le.forEach((We,ae)=>{const he=re(We[0]),Ee=W(We[1]);ae&&ae<le.length-1&&(he-se)*(he-se)+(Ee-ke)*(Ee-ke)<.3||(De+=(_e?"L":"M")+he.toFixed(1)+","+Ee.toFixed(1),se=he,ke=Ee,_e++)}),_e>2&&(Z+=De+"Z")}))}),Z&&de.push({cc:ue,name:ee.NAME||ue,d:Z})}),Gt[r]={W:z,H:J,feats:de,px:re,py:W},Gt[r]},Jt=[[0,[230,58,46]],[.5,[245,245,245]],[1,[71,178,101]]],Ft=r=>{r=Math.max(0,Math.min(1,r));for(let g=1;g<Jt.length;g++)if(r<=Jt[g][0]){const z=Jt[g-1],T=Jt[g],P=(r-z[0])/(T[0]-z[0]),O=z[1].map((J,re)=>Math.round(J+(T[1][re]-J)*P));return"rgb("+O[0]+","+O[1]+","+O[2]+")"}return"rgb(71,178,101)"},Ot=r=>Ft((r-1)/9),Kt={},Xa=r=>{if(Kt[r])return Kt[r];if(!mt)return null;const g=mt.features.find(se=>{const ke=se.properties||{};return String(ke.ISO_A2_EH&&ke.ISO_A2_EH!=="-99"?ke.ISO_A2_EH:ke.ISO_A2||"").toLowerCase()===r});if(!g)return null;const z=g.geometry.type==="Polygon"?[g.geometry.coordinates]:g.geometry.coordinates,T=se=>{let ke=999,_e=-999,We=999,ae=-999;return se[0].forEach(he=>{he[0]<ke&&(ke=he[0]),he[0]>_e&&(_e=he[0]),he[1]<We&&(We=he[1]),he[1]>ae&&(ae=he[1])}),{a:ke,b:_e,c:We,d:ae,area:(_e-ke)*(ae-We)}},P=z.map(T),O=Math.max(...P.map(se=>se.area)),J=z.filter((se,ke)=>P[ke].area>=O*.04),re=J.map(T),W=Math.min(...re.map(se=>se.a)),de=Math.max(...re.map(se=>se.b)),ne=Math.min(...re.map(se=>se.c)),ee=Math.max(...re.map(se=>se.d)),ue=Rt(ee),b=Rt(ne),Z=(de-W)*Math.PI/180,ce=ue-b,Te=150/Math.max(Z,ce*1.6),qe=Math.max(40,Math.round(Z*Te)),$=Math.max(30,Math.round(ce*Te)),fe=se=>(se-W)*Math.PI/180*Te,le=se=>(ue-Rt(Math.max(-84,Math.min(84,se))))*Te;let De="";return J.forEach(se=>{se.forEach(ke=>{let _e="",We=-1e9,ae=-1e9,he=0;ke.forEach((Ee,Ae)=>{const ve=fe(Ee[0]),Le=le(Ee[1]);Ae&&Ae<ke.length-1&&(ve-We)*(ve-We)+(Le-ae)*(Le-ae)<.3||(_e+=(he?"L":"M")+ve.toFixed(1)+","+Le.toFixed(1),We=ve,ae=Le,he++)}),he>2&&(De+=_e+"Z")})}),Kt[r]=De?{W:qe,H:$,d:De,name:(g.properties||{}).NAME||r}:null,Kt[r]},Qa=Ja+`/* ============ HOME PAGE REWORK ============ */

.home-hero {
  text-align: center;
  padding: 64px 0 36px;
  position: relative;
}
.home-hero-logo {
  display: block;
  margin: 0 auto;
  height: clamp(90px, calc(14 * var(--vw)), 170px);
  width: auto;
  max-width: 100%;
  object-fit: contain;
  filter:
    drop-shadow(0 4px 20px rgba(0,0,0,0.5))
    drop-shadow(0 0 24px rgba(255,45,149,0.15))
    drop-shadow(0 0 8px rgba(255,209,102,0.15));
  /* Kein Verzerren, keine harten Kanten */
}
.home-hero-sub {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-dim);
  margin: 14px 0 0;
}

.home-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0 auto 48px;
  max-width: 760px;
}
.home-action-btn {
  flex: 1;
  min-width: 220px;
  max-width: 360px;
  padding: 10px 18px; /* Flacher */
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(26,14,52,0.95) 0%, rgba(12,6,26,0.98) 100%);
  border: 1px solid rgba(148,94,255,0.2);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.05), 
    0 4px 12px rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  gap: 14px;
  text-align: left;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.home-action-btn:hover {
  transform: translateY(-2px);
  border-color: rgba(168,85,247,0.45);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08), 
    0 8px 20px rgba(0,0,0,0.5), 
    0 0 16px rgba(168,85,247,0.12);
}
.home-action-primary {
  background: linear-gradient(145deg, rgba(70,18,80,0.85) 0%, rgba(25,8,45,0.98) 100%);
  border-color: rgba(255,45,149,0.35);
}
.home-action-primary:hover {
  border-color: rgba(255,45,149,0.6);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1), 
    0 8px 20px rgba(0,0,0,0.5), 
    0 0 20px rgba(255,45,149,0.2);
}
.home-action-icon {
  font-size: 1.4rem;
  line-height: 1;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(255,255,255,0.08);
  display: grid;
  place-items: center;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);
}
.home-action-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.home-action-text b {
  font-family: var(--display);
  font-size: 0.98rem;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -0.01em;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
}
.home-action-text small {
  font-size: 0.75rem;
  color: var(--muted);
  font-weight: 500;
  opacity: 0.9;
}

.home-section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 1400px;
  margin: 0 auto 16px;
  padding: 0 4px;
  font-family: var(--display);
  font-weight: 800;
  font-size: 0.74rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
.home-section-count {
  font-size: 0.66rem;
  background: var(--panel2-solid);
  color: var(--gold);
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255,209,102,0.25);
  letter-spacing: 0.05em;
}

/* ===== UPCOMING HERO (großer Block oben) ===== */
.upcoming-hero {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  max-width: 1400px;
  margin: 0 auto 24px;
  border-radius: 22px;
  border: 1px solid rgba(255,209,102,0.6);
  background-color: #1a0f33; /* Fallback */
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.12),
    inset 0 -2px 10px rgba(0,0,0,0.4),
    0 14px 40px rgba(0,0,0,0.55),
    0 0 32px rgba(255,209,102,0.18);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}
.upcoming-hero:hover {
  transform: translateY(-3px);
  border-color: #ffd166;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.16),
    inset 0 -2px 10px rgba(0,0,0,0.4),
    0 18px 44px rgba(0,0,0,0.65),
    0 0 48px rgba(255,209,102,0.4);
}

/* Text-Bereich: KEIN eigener Hintergrund, nur Schatten für Lesbarkeit */
.upcoming-hero-inner {
  position: relative;
  z-index: 1;
  padding: 22px 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7);
}

/* === FLAGGE FÜR UPCOMING-HERO === */
.upcoming-hero-flag-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-size: contain !important;
  background-position: center center;
  background-repeat: no-repeat;
  opacity: 0.85;
  filter: saturate(1.15) contrast(1.05);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.3s ease;
  mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 12%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.35) 88%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 12%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.35) 88%, transparent 100%);
}
.upcoming-hero:hover .upcoming-hero-flag-bg {
  opacity: 1;
}
.upcoming-hero-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.upcoming-hero-badge {
  font-family: var(--display);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffd166 0%, #ffae00 100%);
  color: #1d1d1d;
  border: 1px solid #fff6cc;
  box-shadow: 0 2px 10px rgba(255,209,102,0.6), inset 0 1px 0 rgba(255,255,255,0.6);
}

.upcoming-hero-body {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.upcoming-hero-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.upcoming-hero-year {
  font-family: var(--display);
  font-size: 2.4rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6);
}
.upcoming-hero-host {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--ink);
  margin-top: 6px;
  text-shadow: 0 2px 6px rgba(0,0,0,0.5);
}
.upcoming-hero-bigflag {
  width: 52px !important;
  height: 36px !important;
  object-fit: cover;
  border-radius: 5px !important;
  box-shadow: 0 4px 14px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.25) !important;
}

.upcoming-hero-dates {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-left: auto;
}
.upcoming-date-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(0,0,0,0.35);
  border: 1px solid rgba(255,209,102,0.3);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
  min-width: 74px;
}
.upcoming-date-label {
  font-family: var(--display);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
  opacity: 0.9;
}
.upcoming-date-value {
  font-family: var(--display);
  font-size: 0.92rem;
  font-weight: 800;
  color: #fff3d1;
  letter-spacing: 0.01em;
}
.upcoming-date-empty {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--muted);
  font-style: italic;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(0,0,0,0.25);
  border: 1px dashed rgba(255,209,102,0.25);
}

.upcoming-hero-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 8px;
}

/* ===== ALL-CONTESTS GRID ===== */
.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 18px;
  max-width: 1400px;
  margin: 0 auto;
}

/* === Karte — CLEAN & ELEGANT (volle Flagge im BG) === */
.home-card {
  position: relative;
  cursor: pointer;
  overflow: hidden;
  border-radius: 16px;
  padding: 16px 16px 14px;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #2a1749 0%, #1a0f33 55%, #120a24 100%);
  border: 1px solid rgba(148,94,255,0.22);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.06),
    0 8px 24px rgba(0,0,0,0.45);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
  min-height: 128px;
}

.home-card:hover {
  transform: translateY(-3px);
  border-color: rgba(168,85,247,0.55);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 14px 32px rgba(0,0,0,0.6),
    0 0 22px rgba(168,85,247,0.15);
}

/* Flaggen-BG: volle Fläche, edler Fade, überall sichtbar */
.home-card-flag {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.95;
  filter: saturate(1.15) contrast(1.05);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.3s ease, transform 0.4s ease;
}
.home-card-flag::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(10,5,22,0.9) 0%, rgba(10,5,22,0.6) 45%, rgba(10,5,22,0.12) 100%);
}
.home-card:hover .home-card-flag {
  opacity: 1;
  transform: scale(1.04);
}

/* Body */
.home-card-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
  position: relative;
  z-index: 1;
}

.home-card-year {
  font-family: var(--display);
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #f7f4ff;
  background: linear-gradient(135deg, #ffffff 0%, #ffe9b8 50%, #ffd166 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.9)) drop-shadow(0 0 10px rgba(0,0,0,0.6));
}

.home-card-host {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 0.01em;
  margin-top: 2px;
  text-shadow: 0 1px 4px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.7);
}
.home-card-host img.flag { display: none; }

/* Top-Badge (Live) */
.home-card-top {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 3;
  display: flex;
  justify-content: flex-end;
  pointer-events: none;
}

.home-badge {
  font-family: var(--display);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: auto;
}
.home-badge-live {
  background: linear-gradient(135deg, #ff4d6d 0%, #d90000 100%);
  color: #fff;
  border: 1px solid #ffb3c1;
  box-shadow: 0 0 12px rgba(255,77,109,0.9), inset 0 1px 0 rgba(255,255,255,0.3);
}
.home-badge-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #fff; box-shadow: 0 0 6px #fff;
}

/* Footer: Stats */
.home-card-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  position: relative;
  z-index: 1;
}
.home-card-stat {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 3px 8px;
  height: 26px;
  box-sizing: border-box;
  background: linear-gradient(145deg, rgba(20,10,45,0.85) 0%, rgba(10,5,22,0.95) 100%);
  border: 1px solid rgba(255,209,102,0.25);
  border-radius: 6px;
  line-height: 1;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 6px rgba(0,0,0,0.4);
}
.home-card-stat-val {
  font-family: var(--number-font);
  font-size: 0.95rem;
  color: var(--gold);
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
  text-shadow: 0 0 10px rgba(255,209,102,0.4);
}
.home-card-stat-lbl {
  font-family: var(--display);
  font-size: 0.5rem;
  font-weight: 800;
  color: rgba(255,209,102,0.7);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}
.home-card-stat-divider { 
  display: block;
  width: 1px; 
  height: 14px; 
  background: linear-gradient(to bottom, transparent, rgba(148,94,255,0.4), transparent); 
  margin: 0 2px;
}

/* === UPCOMING — edler Gold-Glow === */
.home-card.is-upcoming {
  border: 1px solid rgba(255,209,102,0.55);
  background:
    linear-gradient(165deg, rgba(58,38,95,0.95) 0%, rgba(30,18,55,1) 55%, rgba(15,8,30,1) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 12px 34px rgba(0,0,0,0.55),
    0 0 28px rgba(255,209,102,0.18);
}
.home-card.is-upcoming::after {
  background: linear-gradient(90deg, transparent, rgba(255,209,102,0.4), transparent);
}
.home-card.is-upcoming:hover {
  border-color: #ffd166;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.15),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 16px 42px rgba(0,0,0,0.65),
    0 0 44px rgba(255,209,102,0.4);
  transform: translateY(-4px);
}
.home-card.is-upcoming .home-card-year {
  background: linear-gradient(135deg, #ffffff 0%, #ffd166 45%, #ffae00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.home-card.is-upcoming .home-card-flag {
  opacity: 0.16;
}
.home-card.is-upcoming:hover .home-card-flag {
  opacity: 0.24;
}

/* === LIVE — roter Rahmen-Glow (clean) === */
.home-card.is-live {
  border-color: var(--red);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08),
    0 0 24px rgba(255,77,109,0.45),
    0 0 48px rgba(255,77,109,0.2),
    0 8px 24px rgba(0,0,0,0.5);
}
.home-card.is-live:hover {
  border-color: #ff6b85;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.12),
    0 0 36px rgba(255,77,109,0.75),
    0 0 72px rgba(255,77,109,0.3),
    0 14px 32px rgba(0,0,0,0.6);
}

/* Live + Upcoming → Live dominiert */
.home-card.is-live.is-upcoming {
  border-color: var(--red);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    inset 0 -2px 8px rgba(0,0,0,0.4),
    0 0 36px rgba(255,77,109,0.6),
    0 0 60px rgba(255,209,102,0.2);
}
.home-card.is-live.is-upcoming .home-badge-upcoming { display: none; }

/* ===== HOME: Feinschliff & Animationen (nur transform/opacity) ===== */
@keyframes escLogoIn{0%{opacity:0;transform:scale(.8) translateY(8px)}100%{opacity:1;transform:none}}
@keyframes escFadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes escAura{0%,100%{opacity:.55;transform:translate(-50%,-50%) scale(1)}50%{opacity:.95;transform:translate(-50%,-50%) scale(1.08)}}
@keyframes escPop{0%{opacity:0;transform:scale(.35)}22%{opacity:1;transform:scale(1.08)}34%{transform:scale(.98)}42%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.12)}}
@keyframes escDim{0%{opacity:1}20%,70%{opacity:.08}100%{opacity:1}}

.home-hero::before{
  content:"";position:absolute;left:50%;top:50%;width:min(760px,92%);height:280px;
  transform:translate(-50%,-50%);
  background:radial-gradient(closest-side, rgba(255,45,149,.22), rgba(148,94,255,.11) 55%, transparent);
  animation:escAura 7s ease-in-out infinite;pointer-events:none;z-index:0;
}
.home-hero > *{position:relative;z-index:1}
.home-hero-logo{animation:escLogoIn .9s cubic-bezier(.2,.9,.3,1.15) backwards;transition:transform .45s ease}
.home-hero-logo:hover{transform:scale(1.035)}
.home-hero-sub{display:flex;align-items:center;justify-content:center;gap:14px;animation:escFadeUp .7s ease-out .35s backwards}
.home-hero-sub::before,.home-hero-sub::after{content:"";width:clamp(28px,calc(8 * var(--vw)),90px);height:1px;background:linear-gradient(90deg,transparent,rgba(255,209,102,.6))}
.home-hero-sub::after{transform:scaleX(-1)}

.home-action-btn{position:relative;overflow:hidden;animation:escFadeUp .5s ease-out backwards}
.home-actions .home-action-btn:nth-child(1){animation-delay:.45s}
.home-actions .home-action-btn:nth-child(2){animation-delay:.55s}
.home-actions .home-action-btn:nth-child(3){animation-delay:.65s}
.home-action-btn::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.14),transparent);transform:translateX(-150%) skewX(-20deg);transition:transform .7s ease;pointer-events:none}
.home-action-btn:hover::after{transform:translateX(420%) skewX(-20deg)}
.home-action-icon{transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
.home-action-btn:hover .home-action-icon{transform:scale(1.14) rotate(-6deg)}
.home-action-btn:active{transform:scale(.98)}

.home-section-label::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(148,94,255,.4),transparent)}

.home-card{animation:escFadeUp .55s ease-out backwards}
.home-card:nth-child(1){animation-delay:0.05s}
.home-card:nth-child(2){animation-delay:0.10s}
.home-card:nth-child(3){animation-delay:0.15s}
.home-card:nth-child(4){animation-delay:0.20s}
.home-card:nth-child(5){animation-delay:0.25s}
.home-card:nth-child(6){animation-delay:0.30s}
.home-card:nth-child(7){animation-delay:0.35s}
.home-card:nth-child(8){animation-delay:0.40s}
.home-card:nth-child(9){animation-delay:0.45s}
.home-card:nth-child(n+10){animation-delay:.5s}

/* ESC-Intro: Logo einmal bildschirmfüllend beim Laden */
@keyframes escIntroBg{0%{opacity:0}12%{opacity:1}78%{opacity:1}100%{opacity:0}}
@keyframes escIntroLogo{0%{opacity:0;transform:scale(.55)}22%{opacity:1;transform:scale(1.06)}32%{transform:scale(.98)}40%,80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.15)}}
.esc-intro{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;cursor:pointer;
  background:radial-gradient(80% 70% at 50% 50%, #1b0d38 0%, #05030f 75%);animation:escIntroBg 2.2s ease forwards}
.esc-intro-glow{position:absolute;left:50%;top:50%;width:min(900px,calc(95 * var(--vw)));height:min(520px,70vh);transform:translate(-50%,-50%);
  background:radial-gradient(closest-side, rgba(255,45,149,.3), rgba(148,94,255,.14) 55%, transparent);pointer-events:none}
.esc-intro-logo{position:relative;width:min(560px,calc(72 * var(--vw)));height:auto;max-height:60vh;object-fit:contain;
  filter:drop-shadow(0 6px 28px rgba(0,0,0,.6)) drop-shadow(0 0 30px rgba(255,45,149,.25));
  animation:escIntroLogo 2.2s cubic-bezier(.2,.9,.3,1) forwards}

@media (prefers-reduced-motion:reduce){
  .home-hero::before,.home-hero-logo,.home-hero-sub,.home-action-btn,.home-card{animation:none}
  .esc-intro{display:none}
}

/* ===== Medaillen-Sticker Platz 1-3 ===== */
@keyframes medalPop{0%{opacity:0;transform:scale(.3) rotate(-40deg)}100%{opacity:1;transform:scale(1) rotate(-12deg)}}
.pl{position:relative}
.pl.medal-1{--mc:#ffd166;--mg:rgba(255,209,102,.75)}
.pl.medal-2{--mc:#d5dbe6;--mg:rgba(200,210,230,.6)}
.pl.medal-3{--mc:#d9894a;--mg:rgba(217,137,74,.65)}
.row .pl.medal-1 input{background:linear-gradient(160deg,#fff3c4 0%,#ffd166 48%,#d9a024 100%);color:#3a2400;border-color:#fff4c9;text-shadow:0 1px 0 rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -3px 6px rgba(150,90,0,.35),0 3px 12px rgba(0,0,0,.5),0 0 18px var(--mg)}
.row .pl.medal-2 input{background:linear-gradient(160deg,#fbfcff 0%,#cfd6e2 48%,#8f9aab 100%);color:#1d2430;border-color:#f2f5fa;text-shadow:0 1px 0 rgba(255,255,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 -3px 6px rgba(70,80,100,.35),0 3px 12px rgba(0,0,0,.5),0 0 16px var(--mg)}
.row .pl.medal-3 input{background:linear-gradient(160deg,#fbd3ae 0%,#d9894a 50%,#9a5524 100%);color:#2d1400;border-color:#f7c9a0;text-shadow:0 1px 0 rgba(255,255,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(90,40,0,.4),0 3px 12px rgba(0,0,0,.5),0 0 16px var(--mg)}
.medal-sticker{position:absolute;left:-10px;top:-8px;width:24px;height:24px;border-radius:50%;background-size:cover;background-position:center;border:2px solid var(--mc);box-shadow:0 2px 6px rgba(0,0,0,.65),0 0 10px var(--mg);transform:rotate(-12deg);z-index:3;pointer-events:none;animation:medalPop .55s cubic-bezier(.34,1.56,.64,1) backwards}
.row.row-medal-2{border-color:rgba(205,213,228,.5)}
.row.row-medal-3{border-color:rgba(217,137,74,.5)}

/* ===== Weltkarte ===== */
@keyframes mapIn{from{opacity:0}to{opacity:1}}
.home-actions{max-width:1000px}
.home-actions .home-action-btn{min-width:200px}
.home-actions .home-action-btn:nth-child(4){animation-delay:.75s}
.map-segs{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--panel2);border:1px solid var(--line)}
.map-seg{border:none;background:transparent;color:var(--muted);font-family:var(--display);font-weight:700;font-size:.78rem;padding:6px 14px;border-radius:999px;cursor:pointer;transition:background .2s,color .2s,transform .15s}
.map-seg:hover{color:var(--ink)}
.map-seg:active{transform:scale(.95)}
.map-seg.on{background:linear-gradient(135deg,#a855f7,#ff2d95);color:#fff;box-shadow:0 2px 10px rgba(255,45,149,.35)}
.map-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;margin-top:14px;align-items:start;animation:escFadeUp .5s ease-out backwards}
@media (max-width:1000px) and (pointer:coarse){.map-layout{grid-template-columns:1fr}}
.map-panel{position:relative;border-radius:22px;overflow:hidden;padding:12px 12px 8px;border:1px solid rgba(94,58,168,.4);background:radial-gradient(80% 90% at 50% 35%,rgba(44,24,92,.92),rgba(8,4,20,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 14px 36px rgba(0,0,0,.5)}
.map-svg{display:block;width:100%;height:auto}
.map-c{fill:rgba(255,255,255,.05);stroke:rgba(255,255,255,.12);stroke-width:.6;stroke-linejoin:round;transition:filter .15s,stroke .15s;animation:mapIn .6s ease-out backwards}
.map-c.has{stroke:rgba(255,255,255,.4);cursor:pointer}
.map-c.has:hover,.map-c.hl{filter:brightness(1.3) drop-shadow(0 0 6px rgba(255,255,255,.4));stroke:#fff;stroke-width:1.3}
.map-micro{stroke-width:1.2}
.map-loading{display:grid;place-items:center;min-height:320px;color:var(--muted);font-family:var(--display);font-weight:600;letter-spacing:.04em}
.map-tip{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;z-index:5;width:230px;padding:10px 12px;border-radius:12px;background:rgba(10,5,22,.93);border:1px solid rgba(255,209,102,.4);box-shadow:0 10px 26px rgba(0,0,0,.6);font-size:.76rem;line-height:1.35}
.map-tip.on{opacity:1}
.map-tip .mt-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
.map-tip .mt-head img{width:22px;height:15px;object-fit:cover;border-radius:3px}
.map-tip .mt-head b{font-family:var(--display);font-size:.9rem}
.map-tip .mt-avg{font-family:var(--number-font);font-size:1.7rem;color:#fff;line-height:1.1}
.map-tip .mt-avg small{font-family:var(--display);font-size:.6rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase}
.map-tip .mt-row{color:var(--muted)}
.map-tip .mt-dim{color:var(--muted-dim)}
.map-tip .mt-best{margin-top:5px;font-weight:700;color:#fff}
.map-tip .mt-best span{font-weight:500;color:var(--muted)}
.map-tip .mt-hint{margin-top:6px;font-size:.66rem;color:var(--muted-dim);letter-spacing:.04em}
.map-legend{display:flex;align-items:center;gap:10px;margin-top:6px;padding:0 6px;font-family:var(--display);font-size:.7rem;font-weight:700;color:var(--muted)}
.map-legend i{flex:1;height:8px;border-radius:99px;background:linear-gradient(90deg,#e63a2e,#f5f5f5,#47b265)}
.map-side{border-radius:22px;padding:14px;border:1px solid rgba(94,58,168,.4);background:linear-gradient(160deg,rgba(28,16,56,.94),rgba(9,5,20,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 14px 36px rgba(0,0,0,.5)}
.map-side-title{font-family:var(--display);font-weight:800;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin:2px 4px 10px}
.map-rank{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:12px;cursor:pointer;animation:escFadeUp .4s ease-out backwards;transition:background .15s,transform .15s}
.map-rank:hover{background:rgba(148,94,255,.14);transform:translateX(3px)}
.map-rank-n{width:20px;text-align:center;font-family:var(--number-font);color:var(--muted-dim);font-size:.95rem}
.map-rank img{width:26px;height:18px;object-fit:cover;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.5)}
.map-rank-name{flex:1;min-width:0;font-weight:600;font-size:.85rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.map-rank b{font-family:var(--number-font);font-weight:400;font-size:1.05rem}
@media (prefers-reduced-motion:reduce){.map-c,.map-layout,.map-rank{animation:none}}

.map-svg{max-height:78vh}

/* ===== GOLD EDITION (nur Live-Modus beim Grand Final) ===== */
@keyframes goldIn{from{opacity:0}to{opacity:1}}
@keyframes goldSweep{0%,40%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
body.gold-edition{
  --pink:#ffb92e;--violet:#d9a441;--cyan:#ffe08a;
  --line:rgba(255,209,102,.28);--line-strong:rgba(255,209,102,.55);
  --muted:#d9c79a;--muted-dim:#9c8a5c;
  --panel:rgba(30,22,8,.86);--panel-solid:#1b1408;--panel2:rgba(46,34,10,.86);--panel2-solid:#2d2209;
  background:
    radial-gradient(1000px 520px at 50% -10%, rgba(255,209,102,.2), transparent 60%),
    radial-gradient(800px 450px at 90% 30%, rgba(255,174,0,.1), transparent 65%),
    radial-gradient(700px 400px at 5% 80%, rgba(255,209,102,.07), transparent 65%),
    #0a0703;
}
body.gold-edition::before{
  content:"";position:fixed;top:0;left:0;right:0;height:2px;z-index:9999;pointer-events:none;
  background:linear-gradient(90deg,transparent,#ffd166,#fff3c4,#ffd166,transparent);
  box-shadow:0 0 18px rgba(255,209,102,.7);animation:goldIn .8s ease-out backwards;
}
body.gold-edition::after{
  content:"★  GOLD EDITION  ★";position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:9999;pointer-events:none;
  padding:4px 16px;border-radius:999px;font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.3em;color:#ffd166;
  background:rgba(10,7,3,.88);border:1px solid rgba(255,209,102,.5);box-shadow:0 0 18px rgba(255,209,102,.25);
  animation:goldIn 1s ease-out .2s backwards;
}
body.gold-edition .row{
  background:linear-gradient(180deg,#32250a 0%,#18110a 50%,#0a0703 100%);
  border-color:rgba(255,209,102,.38);
  box-shadow:inset 0 1px 0 rgba(255,236,179,.16),inset 0 -2px 4px rgba(0,0,0,.6),0 6px 16px rgba(0,0,0,.5);
}
body.gold-edition .row:hover{border-color:rgba(255,209,102,.8);box-shadow:inset 0 1px 0 rgba(255,236,179,.2),inset 0 -2px 4px rgba(0,0,0,.6),0 10px 30px rgba(0,0,0,.6),0 0 26px rgba(255,209,102,.22)}
body.gold-edition .row-right{background:rgba(12,8,2,.55);border-color:rgba(255,209,102,.14)}
body.gold-edition .year-host-bubble,body.gold-edition .year-pin-bubble{
  border-color:rgba(255,209,102,.55);
  box-shadow:inset 0 1px 0 rgba(255,236,179,.15),0 16px 40px rgba(0,0,0,.55),0 0 38px rgba(255,209,102,.28);
}
body.gold-edition button.primary{background:linear-gradient(135deg,#ffe08a 0%,#e0a82e 100%);color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.4)}
body.gold-edition .tabs button.final-tab.on{box-shadow:0 0 22px rgba(255,209,102,.55)}
body.gold-edition dialog{
  border-color:rgba(255,209,102,.5);
  background:radial-gradient(circle at 20% 0%,rgba(255,209,102,.14),transparent 60%),linear-gradient(165deg,#2a1f0a 0%,#120c04 100%);
}
body.gold-edition .tw,body.gold-edition .panel{border-color:rgba(255,209,102,.3)}
@media (prefers-reduced-motion:reduce){body.gold-edition::before,body.gold-edition::after{animation:none}}

/* ===== GLOBALE FEINSCHLIFF-ANIMATIONEN (nur transform/opacity) ===== */
@keyframes rowSweep{0%,35%{transform:translateX(-130%) skewX(-20deg)}100%{transform:translateX(480%) skewX(-20deg)}}
.list .row{animation:escFadeUp .4s ease-out backwards}
.list .row:nth-child(1){animation-delay:0.00s}
.list .row:nth-child(2){animation-delay:0.04s}
.list .row:nth-child(3){animation-delay:0.08s}
.list .row:nth-child(4){animation-delay:0.12s}
.list .row:nth-child(5){animation-delay:0.16s}
.list .row:nth-child(6){animation-delay:0.20s}
.list .row:nth-child(7){animation-delay:0.24s}
.list .row:nth-child(8){animation-delay:0.28s}
.list .row:nth-child(9){animation-delay:0.32s}
.list .row:nth-child(10){animation-delay:0.36s}
.list .row:nth-child(n+11){animation-delay:.4s}
.row.winner::after{content:"";position:absolute;top:0;bottom:0;left:0;width:26%;background:linear-gradient(100deg,transparent,rgba(255,236,179,.13),transparent);transform:translateX(-130%) skewX(-20deg);animation:rowSweep 7s ease-in-out infinite;pointer-events:none;z-index:0}
button.primary{position:relative;overflow:hidden}
button.primary::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:translateX(-150%) skewX(-20deg);transition:transform .6s ease;pointer-events:none}
button.primary:hover:not(:disabled)::after{transform:translateX(420%) skewX(-20deg)}
button.primary:hover:not(:disabled),button.ghost:hover:not(:disabled){transform:translateY(-1px)}
button.primary:active:not(:disabled),button.ghost:active:not(:disabled){transform:scale(.96)}
.tw{animation:escFadeUp .45s ease-out backwards}
.tw tbody tr{animation:escFadeUp .4s ease-out backwards}
.tw tbody tr:nth-child(1){animation-delay:0.08s}
.tw tbody tr:nth-child(2){animation-delay:0.12s}
.tw tbody tr:nth-child(3){animation-delay:0.16s}
.tw tbody tr:nth-child(4){animation-delay:0.20s}
.tw tbody tr:nth-child(5){animation-delay:0.24s}
.tw tbody tr:nth-child(6){animation-delay:0.28s}
.tw tbody tr:nth-child(7){animation-delay:0.32s}
.tw tbody tr:nth-child(8){animation-delay:0.36s}
.tw tbody tr:nth-child(9){animation-delay:0.40s}
.tw tbody tr:nth-child(10){animation-delay:0.44s}
.tw tbody tr:nth-child(11){animation-delay:0.48s}
.tw tbody tr:nth-child(12){animation-delay:0.52s}
.tw tbody tr:nth-child(n+13){animation-delay:.56s}
.year-host-bubble{animation:escLogoIn .6s cubic-bezier(.2,.9,.3,1.15) backwards}
@media (prefers-reduced-motion:reduce){.list .row,.row.winner::after,.tw,.tw tbody tr,.year-host-bubble{animation:none}button.primary::after{transition:none}}

/* ===== Hauptmenü-Kacheln: neuer Inhalt ===== */
@property --hc-deg{syntax:"<angle>";inherits:true;initial-value:0deg}
@keyframes hcRing{from{--hc-deg:0deg}}
.home-card{min-height:168px}
.home-card-body{justify-content:center}
.hc-main{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%}
.hc-left{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1}
.hc-left .home-card-year{font-size:2.35rem !important}
.hc-line{width:38px;height:2px;margin:7px 0 9px;border-radius:2px;background:linear-gradient(90deg,#ffd166,rgba(255,209,102,0));transition:width .35s ease}
.home-card:hover .hc-line{width:84px}
.hc-host{display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:4px 13px 4px 5px;border-radius:999px;background:rgba(10,5,22,.58);border:1px solid rgba(255,255,255,.14);font-family:var(--display);font-size:.8rem;font-weight:700;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-host span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc-host-flag{width:24px;height:24px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1.5px rgba(255,255,255,.35);flex-shrink:0}
.hc-winner{display:flex;align-items:center;gap:10px;margin-top:10px;max-width:100%;padding:6px 14px 6px 6px;border-radius:16px;background:linear-gradient(135deg,rgba(255,209,102,.17),rgba(10,5,22,.72));border:1px solid rgba(255,209,102,.36);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 3px 10px rgba(0,0,0,.4);transition:border-color .25s,box-shadow .25s}
.home-card:hover .hc-winner{border-color:rgba(255,209,102,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 14px rgba(0,0,0,.5),0 0 18px rgba(255,209,102,.2)}
.hc-coin{position:relative;width:32px;height:32px;border-radius:50%;flex-shrink:0;background-size:cover;background-position:center;border:2px solid #ffd166;box-shadow:0 0 12px rgba(255,209,102,.5),0 2px 6px rgba(0,0,0,.6);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.hc-coin::after{content:"🏆";position:absolute;right:-7px;bottom:-7px;font-size:.78rem;filter:drop-shadow(0 1px 2px rgba(0,0,0,.8))}
.home-card:hover .hc-coin{transform:rotate(-10deg) scale(1.1)}
.hc-winner-text{display:flex;flex-direction:column;min-width:0;line-height:1.15}
.hc-winner-text small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,209,102,.85)}
.hc-winner-text b{font-family:var(--display);font-size:.82rem;font-weight:800;color:#fff3d1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-winner-text i{font-style:normal;font-size:.66rem;color:rgba(255,255,255,.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc-nowinner{margin-top:10px;font-size:.7rem;font-weight:600;font-style:italic;color:var(--muted);opacity:.75;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.hc-side{display:flex;flex-direction:column;align-items:center;gap:8px;flex-shrink:0}
.hc-ring{width:76px;height:76px;border-radius:50%;padding:5px;box-sizing:border-box;background:conic-gradient(from 0deg,var(--c) 0deg var(--hc-deg),rgba(255,255,255,.1) var(--hc-deg) 360deg);box-shadow:0 4px 14px rgba(0,0,0,.55),0 0 18px color-mix(in srgb,var(--c) 30%,transparent);animation:hcRing 1.1s cubic-bezier(.3,.8,.3,1) .25s backwards;transition:transform .3s ease}
.home-card:hover .hc-ring{transform:scale(1.07)}
.hc-ring-in{width:100%;height:100%;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#241346 0%,#09051a 80%);box-shadow:inset 0 2px 8px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.08)}
.hc-ring-in b{font-family:var(--number-font);font-weight:400;font-size:1.45rem;line-height:1}
.hc-ring-in small{font-family:var(--display);font-size:.46rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:2px}
.hc-count{font-family:var(--display);font-size:.66rem;font-weight:700;color:var(--muted);padding:3px 10px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.1);white-space:nowrap}
.hc-count span{color:var(--gold)}
@media (prefers-reduced-motion:reduce){.hc-ring{animation:none}}

/* ===== Upcoming-Kachel: Gold-Style ===== */
@keyframes upPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.upcoming-hero{animation:escFadeUp .6s ease-out backwards;min-height:200px}
.upcoming-hero::after{content:"";position:absolute;top:0;bottom:0;left:0;width:22%;background:linear-gradient(100deg,transparent,rgba(255,236,179,.13),transparent);transform:translateX(-130%) skewX(-20deg);animation:rowSweep 8s ease-in-out 1s infinite;pointer-events:none;z-index:2}
.upcoming-hero-badge{display:inline-block;animation:upPulse 2.6s ease-in-out infinite}
.up-inner{padding:24px 28px 22px !important;display:flex;flex-direction:column;gap:16px}
.up-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.up-main{display:flex;align-items:stretch;justify-content:space-between;gap:22px;flex-wrap:wrap}
.up-left{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1 1 320px}
.up-year{font-family:var(--display);font-size:clamp(3rem,calc(6 * var(--vw)),4.6rem);font-weight:800;letter-spacing:-.04em;line-height:.95;background:linear-gradient(135deg,#ffffff 0%,#ffe9b8 45%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 8px rgba(0,0,0,.85));text-shadow:none}
.up-line{width:64px;height:3px;margin:10px 0 12px;transition:width .35s ease}
.upcoming-hero:hover .up-line{width:140px}
.up-host{display:inline-flex;align-items:center;gap:12px;padding:6px 20px 6px 7px;border-radius:999px;background:rgba(10,5,22,.64);border:1px solid rgba(255,209,102,.42);font-family:var(--display);font-weight:800;font-size:1.25rem;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6)}
.up-host img{width:38px;height:38px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(255,209,102,.75),0 2px 10px rgba(0,0,0,.6)}
.up-shows{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.up-show{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 14px;border-radius:14px;background:rgba(10,5,22,.62);border:1px solid rgba(148,94,255,.35);color:var(--ink);cursor:pointer;text-align:left;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 2px 8px rgba(0,0,0,.35);transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
.up-show:hover{transform:translateY(-2px);border-color:rgba(255,209,102,.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 6px 18px rgba(0,0,0,.5),0 0 16px rgba(255,209,102,.22)}
.up-show.is-final{border-color:rgba(255,209,102,.55);background:linear-gradient(145deg,rgba(255,209,102,.2),rgba(10,5,22,.72))}
.up-show-label{font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.up-show-date{font-family:var(--display);font-size:.88rem;font-weight:700;color:#fff3d1}
.up-right{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:14px}
.up-countdown{padding:12px 16px;border-radius:18px;background:rgba(10,5,22,.68);border:1px solid rgba(255,209,102,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 8px 24px rgba(0,0,0,.5),0 0 22px rgba(255,209,102,.14)}
.up-cd-label{font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;text-align:center}
.up-cd-boxes{display:flex;gap:8px}
.up-cd-box{min-width:62px;padding:8px 6px 6px;border-radius:12px;text-align:center;background:linear-gradient(180deg,#2c1e08,#0e0903);border:1px solid rgba(255,209,102,.35);box-shadow:inset 0 1px 0 rgba(255,236,179,.18),inset 0 -2px 6px rgba(0,0,0,.6);animation:escLogoIn .55s cubic-bezier(.2,.9,.3,1.15) backwards}
.up-cd-box b{display:block;font-family:var(--number-font);font-weight:400;font-size:2rem;line-height:1;color:#ffd166;text-shadow:0 0 14px rgba(255,209,102,.5)}
.up-cd-box small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.up-stats{display:flex;align-items:center;gap:10px}
.up-stats .hc-ring{width:62px;height:62px;padding:4px}
.up-stats .hc-ring-in b{font-size:1.2rem}
.upcoming-hero:hover .hc-ring{transform:scale(1.07)}
@media (max-width:800px) and (pointer:coarse){.up-right{align-items:flex-start}}
@media (prefers-reduced-motion:reduce){.upcoming-hero,.upcoming-hero::after,.upcoming-hero-badge,.up-cd-box{animation:none}}

/* ===== Wettbewerb-Typ: Abzeichen & Auswahl ===== */
.ct-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:999px;font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;vertical-align:middle;white-space:nowrap;border:1px solid;-webkit-text-fill-color:currentColor;text-shadow:none;filter:none}
.ct-asia{color:#ffd9b0;background:linear-gradient(135deg,rgba(255,106,61,.3),rgba(60,14,10,.72));border-color:rgba(255,140,90,.65);box-shadow:0 0 14px rgba(255,106,61,.28)}
.ct-junior{color:#c9f4ff;background:linear-gradient(135deg,rgba(34,211,238,.28),rgba(8,30,50,.72));border-color:rgba(34,211,238,.65);box-shadow:0 0 14px rgba(34,211,238,.28)}
.ct-custom{color:var(--gold);background:rgba(255,209,102,.12);border-color:rgba(255,209,102,.45)}
.up-yearrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.up-yearrow .ct-badge{font-size:.78rem;padding:6px 15px}
.hc-yearrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.year-host-bubble .ct-badge{font-size:.62rem}
.year-pin-bubble .ct-badge{font-size:.5rem;padding:2px 8px}
h2 .ct-badge{font-size:.7rem;margin-left:12px}
.ct-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 14px}
.ct-opt{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(148,94,255,.25);color:var(--muted);font-family:var(--display);font-weight:800;font-size:.78rem;cursor:pointer;transition:transform .18s ease,border-color .18s ease,background .18s ease,box-shadow .18s ease,color .18s ease}
.ct-opt span{font-size:1.35rem;line-height:1}
.ct-opt:hover{transform:translateY(-2px);color:var(--ink)}
.ct-opt.on{color:#fff}
.ct-opt.on.ct-opt-esc{border-color:#ff2d95;background:linear-gradient(145deg,rgba(255,45,149,.28),rgba(40,16,70,.85));box-shadow:0 0 18px rgba(255,45,149,.32)}
.ct-opt.on.ct-opt-asia{border-color:#ff8a5c;background:linear-gradient(145deg,rgba(255,106,61,.3),rgba(60,14,10,.85));box-shadow:0 0 18px rgba(255,106,61,.32)}
.ct-opt.on.ct-opt-junior{border-color:#22d3ee;background:linear-gradient(145deg,rgba(34,211,238,.28),rgba(8,30,50,.85));box-shadow:0 0 18px rgba(34,211,238,.32)}

/* ===== Typ-Looks: Asia (Orange) & Junior (Cyan) klar unterscheidbar ===== */
.home-section-label{margin-top:6px}
.home-grid + .home-section-label{margin-top:38px}
.sec-ico{font-size:1rem;line-height:1}
.home-section-label.sec-esc{color:#ffb3d9}
.home-section-label.sec-esc::after{background:linear-gradient(90deg,rgba(255,45,149,.45),transparent)}
.home-section-label.sec-asia{color:#ffb089}
.home-section-label.sec-asia::after{background:linear-gradient(90deg,rgba(255,138,92,.55),transparent)}
.home-section-label.sec-junior{color:#8eeaff}
.home-section-label.sec-junior::after{background:linear-gradient(90deg,rgba(34,211,238,.55),transparent)}

.home-card.type-asia::after,.home-card.type-junior::after{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;z-index:3;pointer-events:none}
.home-card.type-asia::after{background:linear-gradient(180deg,#ff8a5c,#ffd166)}
.home-card.type-junior::after{background:linear-gradient(180deg,#22d3ee,#ffe14d)}
.home-card.type-asia::before,.home-card.type-junior::before{content:"";position:absolute;right:-6px;bottom:-22px;font-size:7rem;line-height:1;opacity:.1;z-index:1;pointer-events:none}
.home-card.type-asia::before{content:"";width:120px;height:120px;right:-14px;bottom:-26px;background:#ff8a5c;opacity:.1;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18'/%3E%3Cpath d='M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18'/%3E%3Cpath d='M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9z'/%3E%3C/svg%3E") center/contain no-repeat}
.home-card.type-junior::before{content:"";width:120px;height:120px;right:-14px;bottom:-26px;background:#22d3ee;opacity:.1;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6 6.8 19.4l1-5.9L3.5 9.4l5.9-.8z'/%3E%3C/svg%3E") center/contain no-repeat}

.home-card.type-asia{border-color:rgba(255,140,90,.5);background:linear-gradient(180deg,#3d1c12 0%,#24120c 55%,#140a07 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 8px 24px rgba(0,0,0,.45),0 0 20px rgba(255,106,61,.1)}
.home-card.type-asia:hover{border-color:rgba(255,165,115,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 32px rgba(0,0,0,.6),0 0 28px rgba(255,106,61,.3)}
.home-card.type-asia .home-card-year{background:linear-gradient(135deg,#ffffff 0%,#ffd9b0 45%,#ff8a5c 100%);-webkit-background-clip:text;background-clip:text}
.home-card.type-asia .hc-line{background:linear-gradient(90deg,#ff8a5c,rgba(255,138,92,0))}

.home-card.type-junior{border-color:rgba(34,211,238,.5);background:linear-gradient(180deg,#0f2d3b 0%,#0a1c28 55%,#060e16 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 8px 24px rgba(0,0,0,.45),0 0 20px rgba(34,211,238,.1)}
.home-card.type-junior:hover{border-color:rgba(90,230,250,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 32px rgba(0,0,0,.6),0 0 28px rgba(34,211,238,.3)}
.home-card.type-junior .home-card-year{background:linear-gradient(135deg,#ffffff 0%,#c9f4ff 45%,#22d3ee 100%);-webkit-background-clip:text;background-clip:text}
.home-card.type-junior .hc-line{background:linear-gradient(90deg,#22d3ee,rgba(34,211,238,0))}

.upcoming-hero.type-asia{border-color:rgba(255,140,90,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 40px rgba(0,0,0,.55),0 0 34px rgba(255,106,61,.24)}
.upcoming-hero.type-asia .up-year{background:linear-gradient(135deg,#ffffff 0%,#ffd9b0 45%,#ff8a5c 100%);-webkit-background-clip:text;background-clip:text}
.upcoming-hero.type-asia .up-line{background:linear-gradient(90deg,#ff8a5c,rgba(255,138,92,0))}
.upcoming-hero.type-asia .up-host,.upcoming-hero.type-asia .up-countdown{border-color:rgba(255,140,90,.5)}
.upcoming-hero.type-junior{border-color:rgba(34,211,238,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 40px rgba(0,0,0,.55),0 0 34px rgba(34,211,238,.24)}
.upcoming-hero.type-junior .up-year{background:linear-gradient(135deg,#ffffff 0%,#c9f4ff 45%,#22d3ee 100%);-webkit-background-clip:text;background-clip:text}
.upcoming-hero.type-junior .up-line{background:linear-gradient(90deg,#22d3ee,rgba(34,211,238,0))}
.upcoming-hero.type-junior .up-host,.upcoming-hero.type-junior .up-countdown{border-color:rgba(34,211,238,.5)}

.year-host-bubble.type-asia,.year-pin-bubble.type-asia{border-color:rgba(255,140,90,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 16px 40px rgba(0,0,0,.55),0 0 34px rgba(255,106,61,.24)}
.year-host-bubble.type-junior,.year-pin-bubble.type-junior{border-color:rgba(34,211,238,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 16px 40px rgba(0,0,0,.55),0 0 34px rgba(34,211,238,.24)}

/* ===== Hauptmenü: Typen nebeneinander (3 Spalten) ===== */
.home-types{display:grid;gap:26px;align-items:start;max-width:1400px;margin:0 auto}
.home-col{min-width:0}
.home-col .home-section-label{margin-top:0}
.home-col .home-grid{grid-template-columns:1fr;gap:16px}
@media (max-width:1100px) and (pointer:coarse){.home-types{grid-template-columns:1fr !important}}
.home-col .home-grid + .home-section-label{margin-top:38px}

/* ===== SONG LIBRARY (neu) ===== */
.lib-back{display:inline-flex;align-items:center;gap:8px;padding:9px 18px 9px 14px;border-radius:999px;background:linear-gradient(145deg,rgba(40,24,82,.95),rgba(20,10,45,1));border:1px solid rgba(148,94,255,.35);color:var(--ink);font-weight:700;font-size:.85rem;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 2px 8px rgba(0,0,0,.35);transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
.lib-back span{font-size:1rem;line-height:1}
.lib-back:hover{transform:translateX(-2px);border-color:rgba(168,85,247,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.4),0 0 18px rgba(168,85,247,.2)}
.lib-layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:24px;align-items:start;margin-top:18px}
.lib-panel{position:sticky;top:14px;display:flex;flex-direction:column;gap:16px;padding:20px;border-radius:24px;background:linear-gradient(160deg,rgba(40,24,82,.7),rgba(10,5,22,.92));border:1px solid rgba(148,94,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 12px 34px rgba(0,0,0,.5);animation:escFadeUp .5s ease-out backwards}
.lib-panel .lib-title-h{font-size:1.9rem}
.lib-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lib-stat{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;border-radius:14px;background:rgba(10,5,22,.6);border:1px solid rgba(255,209,102,.22)}
.lib-stat b{font-family:var(--number-font);font-weight:400;font-size:1.35rem;color:var(--gold);text-shadow:0 0 10px rgba(255,209,102,.35)}
.lib-stat small{font-family:var(--display);font-size:.55rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.lib-fl{display:flex;flex-direction:column;gap:7px}
.lib-fl label{font-family:var(--display);font-size:.6rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.lib-panel .lib-search{flex:none}
.lib-panel .lib-select{width:100%}
.lib-panel .map-segs{display:flex;flex-wrap:wrap;gap:6px}
.lib-panel .map-seg{flex:1 1 auto}
.lib-content{min-width:0}
.lib-group{margin-bottom:24px}
.lib-ghead{display:flex;align-items:center;gap:12px;margin:0 0 10px 4px}
.lib-ghead img{width:30px;height:21px;border-radius:5px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.lib-ghead h3{margin:0;font-family:var(--display);font-size:1.15rem;font-weight:800;letter-spacing:-.01em;color:#fff}
.lib-gcount{font-family:var(--number-font);font-size:.85rem;padding:2px 10px;border-radius:999px;color:var(--gold);background:rgba(255,209,102,.1);border:1px solid rgba(255,209,102,.25)}
.lib-ghead i{flex:1;height:1px;background:linear-gradient(90deg,rgba(255,209,102,.35),transparent)}
.lib-list{display:flex;flex-direction:column;gap:10px}
.row.lib-r{grid-template-columns:76px minmax(0,1fr) auto}
.lib-yr{display:flex;align-items:center;justify-content:center;height:34px;border-radius:10px;font-family:var(--number-font);font-size:1.2rem;letter-spacing:.02em;color:var(--gold);background:linear-gradient(145deg,rgba(255,209,102,.16),rgba(5,3,15,.75));border:1px solid rgba(255,209,102,.5);text-shadow:0 0 12px rgba(255,209,102,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 2px 8px rgba(0,0,0,.45)}
.row.lib-r .cc-code{left:100px}
.row.lib-r .meta,.row.lib-r .lib-chips{padding-left:56px}
.row.lib-r .lib-chips{padding-left:56px}
.lib-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding-left:96px;min-height:18px}
.lib-chips:empty{display:none}
.lib-stage{font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.06em;padding:2px 10px;border-radius:999px;color:#d9d3ea;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);white-space:nowrap}
.lib-stage[data-k="win"]{color:#3a2400;background:linear-gradient(135deg,#fff3c4,#ffd166);border-color:#fff4c9;box-shadow:0 0 12px rgba(255,209,102,.5)}
.lib-stage[data-k="final"]{color:#b9f5d4;background:rgba(52,211,153,.14);border-color:rgba(52,211,153,.55)}
.lib-stage[data-k="out"]{color:#ffb3c1;background:rgba(255,77,109,.14);border-color:rgba(255,77,109,.5)}
.lib-stage[data-k="open"]{color:#c9c2e6;background:rgba(148,94,255,.14);border-color:rgba(148,94,255,.45)}
.lib-stage[data-k="none"]{opacity:.6}
.lib-row-sp{display:none}
.row.type-asia{background:linear-gradient(180deg,#4a2315 0%,#241008 55%,#120804 100%);border-color:rgba(255,140,90,.55)}
.row.type-asia:hover{border-color:rgba(255,165,115,.95);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.6),0 0 24px rgba(255,106,43,.22)}
.row.type-junior{background:linear-gradient(180deg,#123a4d 0%,#0a1f2c 55%,#050f17 100%);border-color:rgba(34,211,238,.55)}
.row.type-junior:hover{border-color:rgba(90,230,250,.95);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 10px 30px rgba(0,0,0,.6),0 0 24px rgba(34,211,238,.22)}
.row.lib-r{padding:7px 12px;gap:12px}
.row.lib-r .row-content{min-height:34px;gap:2px}
.row.lib-r .row-right{padding:2px 8px}
.lib-pl{display:flex;flex-direction:column;align-items:center;justify-content:center;width:46px;height:44px;border-radius:11px;background:rgba(5,3,15,.6);border:1px solid rgba(255,255,255,.14);color:#d9d3ea}
.lib-pl small{font-family:var(--display);font-size:.42rem;font-weight:800;letter-spacing:.16em;opacity:.7}
.lib-pl b{font-family:var(--number-font);font-weight:400;font-size:1.25rem;line-height:1}
.lib-pl[data-p="1"]{background:linear-gradient(160deg,#fff3c4,#ffd166 48%,#d9a024);color:#3a2400;border-color:#fff4c9;box-shadow:0 0 14px rgba(255,209,102,.55),inset 0 1px 0 rgba(255,255,255,.7)}
.lib-pl[data-p="2"]{background:linear-gradient(160deg,#fbfcff,#cfd6e2 48%,#8f9aab);color:#1d2430;border-color:#f2f5fa;box-shadow:0 0 12px rgba(200,210,230,.45),inset 0 1px 0 rgba(255,255,255,.8)}
.lib-pl[data-p="3"]{background:linear-gradient(160deg,#fbd3ae,#d9894a 50%,#9a5524);color:#2d1400;border-color:#f7c9a0;box-shadow:0 0 12px rgba(217,137,74,.5),inset 0 1px 0 rgba(255,255,255,.6)}
.lib-pl[data-p="1"] small,.lib-pl[data-p="2"] small,.lib-pl[data-p="3"] small{opacity:.85}
/* ===== Ausgeschieden / Disqualifiziert: großes X ===== */
body .row.dq{opacity:1;filter:saturate(.7);background:linear-gradient(180deg,#1a102e 0%,#0d0718 100%);border-color:rgba(94,58,168,.2)}
body .row.dq::before{filter:grayscale(1)!important;opacity:.45!important}
/* ===== Ländercode ===== */
body .cc-code{font-family:var(--display);font-size:.7rem;font-weight:800;letter-spacing:.16em;padding:4px 0 4px 3px;border-radius:999px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.95),0 0 8px rgba(0,0,0,.6);background:rgba(5,3,15,.3);border:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6),0 2px 8px rgba(0,0,0,.4);-webkit-backdrop-filter:none;backdrop-filter:none}
body .row .no{width:34px;height:34px;border-radius:50%;font-family:var(--display);font-size:.74rem;font-weight:700;letter-spacing:.02em;color:rgba(255,255,255,.72);opacity:1;background:rgba(5,3,15,.38);border:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);-webkit-backdrop-filter:none;backdrop-filter:none}
body .row .no:hover{color:var(--gold);box-shadow:inset 0 0 0 1px rgba(255,209,102,.7);background:rgba(5,3,15,.55)}
.pl.flag-only{--mc:rgba(255,255,255,.55);--mg:rgba(0,0,0,.45)}
body .row{padding:10px 12px}
.ltpk{position:absolute;top:-8px;left:50%;right:auto;transform:translateX(-50%);z-index:10;width:22px;height:15px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.08em;line-height:1;padding-left:.08em;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);background:rgba(8,4,20,.62);border:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.38),0 2px 6px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);pointer-events:auto;transition:color .15s ease,box-shadow .15s ease}
.ltpk:hover{color:var(--gold);box-shadow:inset 0 0 0 1px rgba(255,209,102,.8),0 2px 8px rgba(0,0,0,.55)}
/* ===== Hauptleiste: Semi-final / Final / Predictions / Scoreboard / Statistics ===== */
body .tabs:not(.tabs-small){padding:5px;gap:5px;border-radius:999px;background:linear-gradient(145deg,rgba(26,14,56,.96),rgba(10,5,24,.98));border:1px solid rgba(148,94,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),inset 0 -6px 14px rgba(0,0,0,.25),0 10px 28px rgba(0,0,0,.45)}
body .tabs:not(.tabs-small) button{position:relative;border-radius:999px;padding:10px 18px;font-size:.88rem;font-weight:600;letter-spacing:.03em;text-transform:none;color:rgba(255,255,255,.5);border:1px solid transparent;background:transparent;transition:color .25s ease,background .25s ease,box-shadow .25s ease,border-color .25s ease}
body .tabs:not(.tabs-small) button:hover:not(.on){color:rgba(255,255,255,.9);background:rgba(255,255,255,.06)}
body .tabs:not(.tabs-small) button.on{color:#fff;font-weight:800;background:radial-gradient(120% 140% at 50% 0%,rgba(168,125,255,.5) 0%,rgba(98,56,200,.38) 55%,rgba(52,26,120,.5) 100%);border-color:rgba(190,160,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -4px 10px rgba(30,10,80,.45),0 6px 18px rgba(0,0,0,.45),0 0 22px rgba(139,92,246,.35);text-shadow:0 1px 3px rgba(0,0,0,.5)}
body .tabs:not(.tabs-small) button.final-tab{color:rgba(255,209,102,.75);background:transparent;border-color:transparent}
body .tabs:not(.tabs-small) button.final-tab:hover:not(.on){color:var(--gold);background:rgba(255,209,102,.08)}
body .tabs:not(.tabs-small) button.final-tab.on{color:#ffe29a;background:radial-gradient(120% 140% at 50% 0%,rgba(255,224,150,.5) 0%,rgba(214,150,40,.34) 55%,rgba(110,70,16,.5) 100%);border-color:rgba(255,221,140,.65);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -4px 10px rgba(90,50,0,.4),0 6px 18px rgba(0,0,0,.45),0 0 24px rgba(255,209,102,.32);text-shadow:0 1px 3px rgba(60,30,0,.55)}
/* ===== Predictions: NQ-Kachel links vom Tipp (Halbfinals ab 2027) ===== */
body .pd-board.tri .pd-grid{grid-template-columns:64px minmax(320px,2.2fr) repeat(var(--jc,4), minmax(166px,1fr))}
.pd-nq-tile{position:absolute;left:7px;top:50%;transform:translateY(-50%);width:36px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:7px;background:linear-gradient(180deg,rgba(255,46,87,.5),rgba(120,8,36,.75));border:1px solid rgba(255,90,120,.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -2px 4px rgba(0,0,0,.35),0 0 10px rgba(255,46,87,.4)}
.pd-nq-tile svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}
/* ===== Predictions: Tipps verbergen (Admin) ===== */
.pd-hide-btn{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 16px 0 13px;border-radius:999px;font-size:.8rem;font-weight:700;letter-spacing:.02em;color:rgba(255,255,255,.7);background:linear-gradient(145deg,rgba(30,18,60,.95),rgba(15,8,32,.98));border:1px solid rgba(148,94,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 4px 12px rgba(0,0,0,.3);transition:color .2s ease,box-shadow .2s ease,background .2s ease}
.pd-hide-btn:hover{color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 14px rgba(0,0,0,.35),0 0 14px rgba(139,92,246,.25)}
.pd-hide-btn.on{color:#fff;background:linear-gradient(135deg,rgba(255,45,149,.55),rgba(124,58,237,.6));border-color:rgba(255,140,200,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 4px 14px rgba(0,0,0,.4),0 0 18px rgba(255,45,149,.3)}
.pd-hide-btn svg{flex-shrink:0}
/* ===== Bewertungs-Dialog: Abbrechen / Speichern ===== */
body .rd-cancel,body .rd-save{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:999px;font-family:var(--display);font-size:.9rem;font-weight:800;letter-spacing:.06em;cursor:pointer;transition:transform .15s ease,box-shadow .2s ease,border-color .2s ease,color .2s ease}
body .rd-cancel{color:rgba(255,255,255,.65);background:linear-gradient(145deg,rgba(30,18,60,.9),rgba(12,6,26,.95));border:1px solid rgba(148,94,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
body .rd-cancel:hover{color:#fff;border-color:rgba(190,160,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 16px rgba(139,92,246,.25)}
body .rd-save{color:#fff;background:linear-gradient(135deg,#ff2d95 0%,#a855f7 100%);border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 8px rgba(80,10,90,.35),0 10px 26px rgba(255,45,149,.38)}
body .rd-save:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -3px 8px rgba(80,10,90,.35),0 14px 30px rgba(255,45,149,.5)}
body .rd-save:active,body .rd-cancel:active{transform:scale(.97)}
body .rd-save svg{filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
body .row-right .avg.avg-ring{width:48px;min-width:48px;padding:0;border-left:none;display:flex;align-items:center;justify-content:center}
/* ===== PREDICTIONS: Premium-Look ===== */
body .pd-top{margin-bottom:26px;padding-bottom:16px;border-bottom:1px solid transparent;border-image:linear-gradient(90deg,rgba(168,125,255,.55),rgba(255,209,102,.35) 40%,transparent) 1}
body .pd-top h2{font-family:var(--display);font-size:2rem;font-weight:800;letter-spacing:-.02em;background:linear-gradient(100deg,#fff 20%,#d8b4fe 60%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
body .pd-top .hint{color:rgba(255,255,255,.55)}
body .pd-podium{gap:14px;align-items:stretch}
body .pd-pod{padding:16px 20px;border-radius:22px;background:linear-gradient(160deg,rgba(40,24,82,.92),rgba(12,6,26,.98));border:1px solid rgba(148,94,255,.32);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 26px rgba(0,0,0,.45)}
body .pd-pod.p1{position:relative;overflow:hidden;background:linear-gradient(135deg,#f9e29a 0%,#e8b94a 38%,#c8922a 70%,#a8741c 100%);border-color:rgba(255,240,190,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 6px rgba(120,70,0,.35),0 0 34px rgba(255,209,102,.3),0 12px 28px rgba(0,0,0,.5)}
body .pd-pod.p1::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.38) 0%,rgba(255,255,255,0) 42%);pointer-events:none}
body .pd-pod.p1>*{position:relative;z-index:1}
body .pd-pod.p1 .pd-pod-name{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.35)}
body .pd-pod.p1 .pd-pod-sub{color:rgba(60,36,0,.75)}
body .pd-pod.p1 .pd-pod-score{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.4)}
body .pd-pod.p1 .pd-medal-n{color:#f9e29a;background:linear-gradient(145deg,#3a2406,#1c1002);box-shadow:inset 0 1px 0 rgba(255,236,179,.35),0 3px 8px rgba(60,30,0,.5)}
body .pd-pod.p2{background:linear-gradient(160deg,rgba(150,150,170,.2),rgba(12,6,26,.98) 70%);border-color:rgba(226,226,240,.6)}
body .pd-pod.p3{background:linear-gradient(160deg,rgba(176,106,40,.28),rgba(12,6,26,.98) 70%);border-color:rgba(205,127,50,.7)}
.pd-medal-n{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-family:var(--number-font);font-size:1.35rem;line-height:1;color:#2a1a00;background:linear-gradient(145deg,#fff1c2,#ffd166 55%,#c88a10);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 16px rgba(255,209,102,.45),0 3px 8px rgba(0,0,0,.5)}
.pd-pod.p2 .pd-medal-n{color:#1d1d26;background:linear-gradient(145deg,#ffffff,#d4d4e0 55%,#8d8da0);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 0 14px rgba(226,226,240,.3),0 3px 8px rgba(0,0,0,.5)}
.pd-pod.p3 .pd-medal-n{color:#2a1200;background:linear-gradient(145deg,#f7c79a,#cd7f32 55%,#7a4515);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 14px rgba(205,127,50,.35),0 3px 8px rgba(0,0,0,.5)}
body .pd-pod-score{font-size:2.3rem}
body .pd-board{gap:9px}
body .pd-head{font-size:.64rem;letter-spacing:.2em;color:rgba(255,255,255,.5)}
body .pd-row{padding:7px 16px;border-radius:20px;border-color:rgba(148,94,255,.26)}
body .pd-row.pd-grid{height:54px;padding-top:0;padding-bottom:0;align-items:center}
body .pd-row.pd-grid::before{width:170px;opacity:.5;-webkit-mask-image:linear-gradient(to right,rgba(0,0,0,.9) 0%,rgba(0,0,0,0) 100%);mask-image:linear-gradient(to right,rgba(0,0,0,.9) 0%,rgba(0,0,0,0) 100%)}
body .pd-row:hover{border-color:rgba(190,150,255,.6);transform:translateY(-1px)}
body .pd-row.pd-gold{box-shadow:inset 5px 0 0 #ffd166,inset 0 1px 0 rgba(255,230,150,.3),0 0 26px rgba(255,209,102,.28),0 4px 14px rgba(0,0,0,.5)}
body .pd-row.pd-silver{box-shadow:inset 5px 0 0 #dcdce8,inset 0 1px 0 rgba(255,255,255,.2),0 4px 14px rgba(0,0,0,.45)}
body .pd-row.pd-bronze{box-shadow:inset 5px 0 0 #cd7f32,inset 0 1px 0 rgba(255,220,180,.2),0 4px 14px rgba(0,0,0,.45)}
body .pd-song-title{font-size:.98rem;letter-spacing:.005em}
body .pd-cell{border-radius:14px}
body .pd-row .pd-place .actual-place-input{width:46px !important;height:34px !important;border-radius:10px !important;font-size:1.15rem !important}
/* Rahmen um Tipp + Abw.: eng um den Inhalt, zentriert in der Spalte */
body .pd-cell{width:fit-content;justify-self:center;padding:3px 10px}
body .pd-board.tri .pd-cell{padding-left:50px}
body .pd-board.tri .pd-head-j span{padding-left:40px}
/* ===== PREDICTIONS: durchgehende Spalten (Song | Juroren | Platz) mit Verlauf; Inhalt liegt darüber ===== */
body .pd-cols{gap:0;position:relative}
body .pd-cols.tri{min-width:1190px}
body .pd-cols .pd-colbg{position:absolute;inset:0;padding:0;column-gap:16px;align-items:stretch;pointer-events:none;z-index:0;background:none;border:none}
body .pd-cols .pd-colbg > span{display:block;border-radius:20px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-head.pd-grid{position:relative;z-index:1;margin-bottom:0;padding:0;column-gap:16px;align-items:stretch}
body .pd-cols .pd-head.pd-grid > *{background:none;border:none;box-shadow:none;border-radius:0;padding:12px 10px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
body .pd-cols .pd-grid{grid-template-columns:64px minmax(320px,2.6fr) repeat(var(--jc,4), minmax(100px,1fr))}
body .pd-cols.tri .pd-grid{grid-template-columns:64px minmax(320px,2.2fr) repeat(var(--jc,4), minmax(166px,1fr))}
body .pd-cols .pd-colbg > span:nth-child(2){background:none;border-color:transparent;box-shadow:none}
body .pd-cols .pd-head.pd-grid > :nth-child(2){align-self:stretch;height:auto;padding:12px 16px 8px;border-radius:16px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-row.pd-grid{position:relative;z-index:1;height:54px;padding:0;background:none;border:none;box-shadow:none;overflow:visible;column-gap:16px;align-items:stretch;transform:none}
body .pd-cols .pd-row.pd-grid::before{display:none}
body .pd-cols .pd-row.pd-grid:hover{transform:none;box-shadow:none;border:none}
body .pd-cols .pd-row.pd-grid > *{background:linear-gradient(90deg,transparent,rgba(255,255,255,.1) 50%,transparent) center bottom / calc(100% - 24px) 1px no-repeat;border:none;border-radius:0;box-shadow:none}
body .pd-cols .pd-row.pd-grid:last-child > :not(.pd-song){background:none}
body .pd-cols .pd-row > .pd-song{position:relative;overflow:hidden;align-self:center;height:50px;padding:0 16px;border-radius:16px;background:linear-gradient(180deg,#160b31 0%,#120a2a 55%,#0d0620 100%);border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.5)}
body .pd-cols .pd-row > .pd-song::before{content:"";position:absolute;top:0;bottom:0;left:0;width:60%;background-image:var(--flag-url);background-size:cover;background-position:center;opacity:.5;-webkit-mask-image:linear-gradient(to right,#000,transparent);mask-image:linear-gradient(to right,#000,transparent);pointer-events:none}
body .pd-cols .pd-row > .pd-song > *{position:relative;z-index:1}
body .pd-cols .pd-row > .pd-cell{width:auto;justify-self:stretch;height:auto;align-self:stretch;padding:0 10px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:50px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 24px)}
body .pd-cols .pd-row.pd-gold > .pd-song{box-shadow:inset 5px 0 0 #ffd166}
body .pd-cols .pd-row.pd-silver > .pd-song{box-shadow:inset 5px 0 0 #dcdce8}
body .pd-cols .pd-row.pd-bronze > .pd-song{box-shadow:inset 5px 0 0 #cd7f32}
/* Predictions: keine farbigen Juror-Rahmen mehr */
body .pd-cols .pd-head-j b{color:#fff}
body .pd-cols .pd-cell::after{color:rgba(255,255,255,.4)}
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip){border-color:rgba(255,255,255,.2) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),inset 0 -2px 4px rgba(0,0,0,.5) !important}
body .pd-cols .pd-cell .battle-input.nqtip{border-color:#ff2e57 !important}
/* Predictions: größere Tipp- und Abw.-Kacheln (40x40), Zeilenhöhe bleibt */
body .pd-cols .pd-cell{grid-template-columns:40px 40px;column-gap:14px}
body .pd-cols .pd-head-j span{grid-template-columns:40px 40px;column-gap:14px}
body .pd-cols .pd-cell::after{left:50%}
body .pd-cols .pd-cell .battle-input{width:40px !important;height:40px !important;border-radius:11px !important;font-size:1.2rem !important}
body .pd-cols .pd-cell .battle-diff-cell{width:40px !important;height:40px !important;line-height:1 !important;border-radius:11px !important;font-size:1.2rem !important;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}
body .pd-cols .pd-cell .pd-nq-tile{width:40px;height:40px;border-radius:11px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:58px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 24px)}
body .pd-cols.tri .pd-head-j span{padding-left:48px}
/* Predictions: Platz/Song-Header weg, Platz-Kacheln höher */
body .pd-cols .pd-head.pd-grid{min-height:56px}
body .pd-cols .pd-head.pd-grid > :nth-child(-n+2){visibility:hidden}
body .pd-cols .pd-colbg > span:first-child{margin-top:56px}
body .pd-cols .pd-row .pd-place .actual-place-input{width:44px !important;height:46px !important;border-radius:12px !important;font-size:1.25rem !important}
.pd-last-badge{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;color:#ffb3c1;background:linear-gradient(145deg,rgba(80,15,30,.7),rgba(20,8,16,.9));border:1px solid rgba(255,77,109,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 8px rgba(0,0,0,.5)}
/* ===== Asia / Junior: schönere Darstellung ===== */
body .ct-badge{gap:6px;padding:4px 12px 4px 9px;font-size:.58rem;letter-spacing:.18em;backdrop-filter:blur(2px)}
body .ct-badge svg{flex-shrink:0;filter:drop-shadow(0 0 4px currentColor)}
body .ct-badge.ct-asia{color:#ffe2c6;background:linear-gradient(135deg,rgba(255,138,92,.34),rgba(60,14,10,.78));border-color:rgba(255,160,115,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(255,106,61,.25)}
body .ct-badge.ct-junior{color:#d6f7ff;background:linear-gradient(135deg,rgba(34,211,238,.32),rgba(8,30,50,.78));border-color:rgba(90,230,250,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(34,211,238,.25)}
body .sec-ico{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:0;border:1px solid currentColor;background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
body .home-section-label.sec-asia .sec-ico{background:linear-gradient(145deg,rgba(255,138,92,.28),rgba(60,14,10,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(255,106,61,.28)}
body .home-section-label.sec-junior .sec-ico{background:linear-gradient(145deg,rgba(34,211,238,.26),rgba(8,30,50,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(34,211,238,.28)}
body .ct-opt span{display:grid;place-items:center;height:26px}
body .ct-opt.on.ct-opt-asia span{color:#ffb089}
body .ct-opt.on.ct-opt-junior span{color:#8eeaff}
body .ct-opt.on.ct-opt-esc span{color:#ffb3d9}

/* ===== Typ-Abzeichen im Jahr: sitzt auf dem oberen Rand, zwischen Jahr und Ort ===== */
body .year-host-divider{position:static}
body .year-host-divider .ct-badge{position:absolute;top:0;left:50%;transform:translate(-50%,-50%);z-index:5;font-size:.56rem;padding:4px 12px 4px 9px;background-color:#120a24;box-shadow:0 4px 12px rgba(0,0,0,.5)}
body .year-host-divider .ct-badge.ct-asia{background:linear-gradient(135deg,rgba(255,138,92,.34),rgba(60,14,10,.78)),#1a0d10}
body .year-host-divider .ct-badge.ct-junior{background:linear-gradient(135deg,rgba(34,211,238,.32),rgba(8,30,50,.78)),#08141c}
/* ===== Scoreboard-Zeilen: Titel & Interpret nebeneinander, enger ===== */
body .pd-board:not(.pd-cols){gap:4px}
body .pd-row.sc-grid{height:38px;padding-top:0;padding-bottom:0;align-items:center}
body .pd-row.sc-grid .pd-song{align-self:center;align-items:center}
body .pd-row.sc-grid .pd-song-text{flex-direction:row;align-items:baseline;gap:10px;overflow:hidden;white-space:nowrap}
body .pd-row.sc-grid .pd-song-title{line-height:1.2;font-size:.95rem;flex:0 1 auto;min-width:0}
body .pd-row.sc-grid .pd-song-artist{line-height:1.2;font-size:.72rem;flex:0 1 auto;min-width:0;opacity:.85}
/* ===== Scoreboard: Spalten weiter auseinander, Ø-Kreis, saubere Zentrierung (auch Boykott-Zeilen) ===== */
body .sc-grid{grid-template-columns:38px minmax(200px,1.7fr) repeat(var(--jc,4),52px) 64px 76px 84px;column-gap:14px}
body .pd-row.sc-grid > *{align-self:center;margin:0}
body .pd-row.sc-grid .sc-num,body .pd-row.sc-grid .sc-place{display:flex;align-items:center;justify-content:center;height:100%;line-height:1;padding:0}
body .pd-row.sc-grid{grid-template-rows:minmax(0,1fr);align-content:center}
body .pd-row.sc-grid .sc-avg{display:flex;align-items:center;justify-content:center;padding:0}
body .pd-row.sc-grid .sc-avg .avg,body .pd-row.sc-grid .sc-avg .avg-ring{min-width:0;width:100%;height:100%;margin:0;padding:0;display:flex;align-items:center;justify-content:center;transform:none}
body .pd-row.sc-grid .sc-avg .avg-ring > div{transform:scale(.8);margin:0 auto;flex-shrink:0}
/* ===== Predictions: schmale Zeilen wie im Scoreboard ===== */
body .pd-cols .pd-row.pd-grid{height:40px}
body .pd-cols .pd-row > .pd-song{height:36px;border-radius:12px;padding:0 12px}
body .pd-cols .pd-cell{grid-template-columns:32px 32px;column-gap:12px}
body .pd-cols .pd-head-j span{grid-template-columns:32px 32px;column-gap:12px}
body .pd-cols .pd-cell .battle-input{width:32px !important;height:32px !important;border-radius:9px !important;font-size:1.02rem !important}
body .pd-cols .pd-cell .battle-diff-cell{width:32px !important;height:32px !important;border-radius:9px !important;font-size:1.02rem !important}
body .pd-cols .pd-cell .pd-nq-tile{width:32px;height:32px;border-radius:9px}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:46px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 20px)}
body .pd-cols.tri .pd-head-j span{padding-left:36px}
body .pd-cols .pd-row .pd-place .actual-place-input{width:40px !important;height:34px !important;border-radius:10px !important;font-size:1.1rem !important}
body .pd-cols .pd-row .pd-song-title{font-size:.92rem}
/* ===== Predictions: Interpret neben dem Titel + eigene Bewertung (Ø) rechts ===== */
body .pd-cols .pd-row .pd-song-text{flex-direction:row;align-items:baseline;gap:10px;white-space:nowrap;overflow:hidden;min-width:0;flex:1 1 auto}
body .pd-cols .pd-row .pd-song-title{flex:0 1 auto;min-width:0}
body .pd-cols .pd-row .pd-song-artist{flex:0 1 auto;min-width:0;font-size:.72rem;opacity:.85}
body .pd-cols .pd-row .pd-song-avg{margin-left:auto;display:flex;align-items:center;justify-content:center;width:34px;height:34px;flex-shrink:0}
body .pd-cols .pd-row .pd-song-avg .avg,body .pd-cols .pd-row .pd-song-avg .avg-ring{min-width:0;padding:0;margin:0;display:flex;align-items:center;justify-content:center}
body .pd-cols .pd-row .pd-song-avg .avg-ring > div{transform:scale(.8);flex-shrink:0}
/* ===== Predictions: eigene Spalte "Bewertung" neben dem Song ===== */
body .pd-cols{--rw:calc(var(--jc,4)*32px + (var(--jc,4) - 1)*6px + 28px)}
body .pd-cols .pd-grid{grid-template-columns:64px minmax(300px,2.4fr) var(--rw) repeat(var(--jc,4), minmax(100px,1fr))}
body .pd-cols.tri .pd-grid{grid-template-columns:64px minmax(300px,2.2fr) var(--rw) repeat(var(--jc,4), minmax(166px,1fr))}
body .pd-cols .pd-head.pd-grid > :nth-child(3){visibility:visible;text-align:center;align-self:center}
body .pd-cols .pd-rates{display:flex;align-items:center;justify-content:center;gap:6px}
body .pd-cols .pd-rate{width:32px;height:32px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;font-family:var(--number-font);font-size:1.02rem;line-height:1}
body .pd-cols .pd-rate-empty{background:none;color:var(--muted-dim);opacity:.45;font-family:var(--body);font-size:.9rem}
/* ===== Predictions: edlere Spalten mit Tiefe, Platz ohne Hintergrund direkt am Song ===== */
body .pd-cols .pd-colbg{column-gap:14px}
body .pd-cols .pd-colbg > span:nth-child(n+3){border-radius:24px;border:1px solid rgba(170,130,255,.18);background:radial-gradient(120% 60px at 50% 0%,rgba(150,100,255,.16),transparent 70%),linear-gradient(180deg,#241548 0%,#150b30 38%,#0d0620 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -22px 34px rgba(0,0,0,.38),inset 0 0 0 1px rgba(0,0,0,.35),0 16px 36px rgba(0,0,0,.55),0 0 28px rgba(110,60,255,.1)}
body .pd-cols .pd-colbg > span:first-child{background:none;border-color:transparent;box-shadow:none}
body .pd-cols .pd-grid{column-gap:14px}
body .pd-cols .pd-row > .pd-place{justify-self:end;width:auto}
body .pd-cols .pd-row .pd-place .actual-place-input{width:38px !important;height:38px !important;border-radius:50% !important;font-size:1.1rem !important;text-align:center}
body .pd-cols .pd-row .pd-place .actual-place-input:not(.actual-1):not(.actual-2):not(.actual-3):not(.dup){background:linear-gradient(145deg,#2c1a58,#140a2c) !important;border:1px solid rgba(190,160,255,.35) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45) !important;color:#fff !important}
/* ===== Predictions: Tipp-Kachel im Look des Platz-Kreises ===== */
body .pd-cols .pd-cell{grid-template-columns:36px 36px;column-gap:12px}
body .pd-cols .pd-head-j span{grid-template-columns:36px 36px;column-gap:12px}
body .pd-cols .pd-cell .battle-input,body .pd-cols .pd-cell .battle-diff-cell,body .pd-cols .pd-cell .pd-nq-tile{width:36px !important;height:36px !important;border-radius:50% !important;font-size:1.08rem !important}
body .pd-cols .pd-cell .pd-nq-tile{width:36px;height:36px;border-radius:50%}
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip){background:linear-gradient(145deg,#2c1a58,#140a2c) !important;border:1px solid rgba(190,160,255,.35) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45) !important;color:#fff !important}
body .pd-cols .pd-cell .battle-input.podium-1,body .pd-cols .pd-cell .battle-input.podium-2,body .pd-cols .pd-cell .battle-input.podium-3{box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -2px 5px rgba(0,0,0,.45),0 3px 8px rgba(0,0,0,.45) !important}
body .pd-cols.tri .pd-row > .pd-cell{padding-left:52px}
body .pd-cols.tri .pd-row > .pd-cell::after{left:calc(50% + 22px)}
body .pd-cols.tri .pd-head-j span{padding-left:42px}
/* ===== Predictions: Kachel-Hintergrund als glänzende dunkle Kugel ===== */
body .pd-cols .pd-cell .battle-input:not(.podium-1):not(.podium-2):not(.podium-3):not(.dup):not(.nqtip),body .pd-cols .pd-row .pd-place .actual-place-input:not(.actual-1):not(.actual-2):not(.actual-3):not(.dup){background:radial-gradient(circle at 34% 22%,rgba(210,190,255,.34) 0%,rgba(120,90,220,.18) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(90,60,200,.45) 0%,transparent 60%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%) !important;border-color:rgba(200,175,255,.4) !important}
/* ===== Tab-Leiste oben: glänzende dunkle Kugel-Optik wie die Tipp-Kacheln ===== */
body .tabs:not(.tabs-small) button{color:rgba(255,255,255,.62);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4)}
body .tabs:not(.tabs-small) button:hover:not(.on){color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%)}
body .tabs:not(.tabs-small) button.on{color:#fff;border-color:rgba(215,190,255,.7);background:radial-gradient(110% 90% at 30% 0%,rgba(235,220,255,.5) 0%,rgba(150,115,245,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(120,85,235,.62) 0%,transparent 64%),linear-gradient(160deg,#35208a 0%,#150b42 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -3px 8px rgba(20,8,70,.55),0 5px 14px rgba(0,0,0,.45),0 0 20px rgba(139,92,246,.4)}
body .tabs:not(.tabs-small) button.final-tab{color:rgba(255,222,150,.85);border-color:rgba(255,215,130,.32);background:radial-gradient(110% 90% at 30% 0%,rgba(255,236,180,.26) 0%,rgba(214,150,40,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(200,130,20,.34) 0%,transparent 62%),linear-gradient(160deg,#2e1f08 0%,#120a02 100%)}
body .tabs:not(.tabs-small) button.final-tab:hover:not(.on){color:#ffe9b0;border-color:rgba(255,225,150,.55)}
body .tabs:not(.tabs-small) button.final-tab.on{color:#fff0c2;border-color:rgba(255,226,150,.8);background:radial-gradient(110% 90% at 30% 0%,rgba(255,244,205,.5) 0%,rgba(230,170,50,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(220,150,30,.55) 0%,transparent 64%),linear-gradient(160deg,#5c3f0c 0%,#241503 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset 0 -3px 8px rgba(70,40,0,.5),0 5px 14px rgba(0,0,0,.45),0 0 22px rgba(255,209,102,.36)}
/* ===== Header-Buttons, Online, Datum, Juror-Karten: glänzende Kugel-Optik ===== */
body header .who{width:100%}
body .who-left{display:flex;align-items:center;gap:10px;margin-right:auto;flex-wrap:wrap}
body .hd-btn,body .hd-pill,body .tb-date,body .sc-juror{background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.24) 0%,rgba(120,90,220,.11) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.36) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%) !important;border:1px solid rgba(200,175,255,.3) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45) !important}
body .hd-btn{border-radius:999px !important;color:#fff}
body .hd-btn:hover{border-color:rgba(215,190,255,.6) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.45),0 8px 20px rgba(0,0,0,.5),0 0 18px rgba(139,92,246,.3) !important}
body .tb-date{padding:9px 24px 9px 10px !important;gap:16px !important}
body .tb-date-ico{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;color:#e5d8ff;flex-shrink:0;background:radial-gradient(circle at 34% 22%,rgba(230,215,255,.4) 0%,rgba(130,100,230,.2) 30%,transparent 56%),linear-gradient(160deg,#2a1a63 0%,#0e0828 100%);border:1px solid rgba(200,175,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 5px rgba(0,0,0,.5),0 0 14px rgba(139,92,246,.3)}
body .sc-juror{border-radius:22px;padding:12px 26px;gap:3px}
/* ===== ANIMATIONEN: länger, weicher, mehrstufig (überall) ===== */
@keyframes escFadeUp{0%{opacity:0;transform:translateY(30px) scale(.985)}100%{opacity:1;transform:none}}
@keyframes escRise{0%{opacity:0;transform:translateY(22px) scale(.985)}100%{opacity:1;transform:none}}
@keyframes escPodIn{0%{opacity:0;transform:translateY(26px) scale(.94)}60%{opacity:1;transform:translateY(-3px) scale(1.012)}100%{opacity:1;transform:none}}
@keyframes tabReveal{0%{opacity:0;transform:perspective(1500px) rotateX(9deg) translateY(46px) scale(.97)}55%{opacity:1}100%{opacity:1;transform:none}}
@keyframes tabSweep{0%{opacity:0;transform:translateX(-70%) scaleX(.6)}20%{opacity:1}100%{opacity:0;transform:translateX(70%) scaleX(1.1)}}
@keyframes tabWash{0%{opacity:0}22%{opacity:1}100%{opacity:0}}
@keyframes escPageIn{0%{opacity:0;transform:perspective(1500px) rotateX(6deg) translateY(28px) scale(.985)}100%{opacity:1;transform:none}}
.tab-body{position:relative;transform-origin:50% 0;animation:tabReveal 1.1s cubic-bezier(.16,1,.3,1) backwards}
.tab-body::before{content:"";position:absolute;left:6%;right:6%;top:-6px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(190,160,255,.95),rgba(255,209,102,.8),transparent);box-shadow:0 0 18px rgba(160,120,255,.8),0 0 36px rgba(255,209,102,.25);pointer-events:none;opacity:0;animation:tabSweep 1.5s ease-out both}
.tab-body::after{content:"";position:absolute;left:0;right:0;top:-30px;height:230px;background:radial-gradient(60% 100% at 50% 0%,rgba(150,110,255,.2),transparent 72%);pointer-events:none;opacity:0;animation:tabWash 1.5s ease-out both}
body #app.enter{transform-origin:50% 0;animation:escPageIn 1s cubic-bezier(.16,1,.3,1) backwards}
/* Karten / Zeilen / Podium in Wellen einblenden */
.tab-body .pd-row,.tab-body .list .row,.tab-body .sc-juror,.tab-body .pd-pod,.tab-body .tw tbody tr{animation:escRise .9s cubic-bezier(.16,1,.3,1) backwards}
.tab-body .pd-pod{animation-name:escPodIn;animation-duration:1s}
.tab-body .sc-juror{animation-duration:.9s}
.tab-body .pd-row:nth-child(1){animation-delay:0.0s}
.tab-body .pd-row:nth-child(2){animation-delay:0.05s}
.tab-body .pd-row:nth-child(3){animation-delay:0.1s}
.tab-body .pd-row:nth-child(4){animation-delay:0.15s}
.tab-body .pd-row:nth-child(5){animation-delay:0.2s}
.tab-body .pd-row:nth-child(6){animation-delay:0.25s}
.tab-body .pd-row:nth-child(7){animation-delay:0.3s}
.tab-body .pd-row:nth-child(8){animation-delay:0.35s}
.tab-body .pd-row:nth-child(9){animation-delay:0.4s}
.tab-body .pd-row:nth-child(10){animation-delay:0.45s}
.tab-body .pd-row:nth-child(11){animation-delay:0.5s}
.tab-body .pd-row:nth-child(12){animation-delay:0.55s}
.tab-body .pd-row:nth-child(13){animation-delay:0.6s}
.tab-body .pd-row:nth-child(14){animation-delay:0.65s}
.tab-body .pd-row:nth-child(15){animation-delay:0.7s}
.tab-body .pd-row:nth-child(16){animation-delay:0.75s}
.tab-body .pd-row:nth-child(17){animation-delay:0.8s}
.tab-body .pd-row:nth-child(18){animation-delay:0.85s}
.tab-body .pd-row:nth-child(n+19){animation-delay:0.9s}
.tab-body .list .row:nth-child(1){animation-delay:0.0s}
.tab-body .list .row:nth-child(2){animation-delay:0.05s}
.tab-body .list .row:nth-child(3){animation-delay:0.1s}
.tab-body .list .row:nth-child(4){animation-delay:0.15s}
.tab-body .list .row:nth-child(5){animation-delay:0.2s}
.tab-body .list .row:nth-child(6){animation-delay:0.25s}
.tab-body .list .row:nth-child(7){animation-delay:0.3s}
.tab-body .list .row:nth-child(8){animation-delay:0.35s}
.tab-body .list .row:nth-child(9){animation-delay:0.4s}
.tab-body .list .row:nth-child(10){animation-delay:0.45s}
.tab-body .list .row:nth-child(11){animation-delay:0.5s}
.tab-body .list .row:nth-child(12){animation-delay:0.55s}
.tab-body .list .row:nth-child(13){animation-delay:0.6s}
.tab-body .list .row:nth-child(14){animation-delay:0.65s}
.tab-body .list .row:nth-child(15){animation-delay:0.7s}
.tab-body .list .row:nth-child(16){animation-delay:0.75s}
.tab-body .list .row:nth-child(17){animation-delay:0.8s}
.tab-body .list .row:nth-child(18){animation-delay:0.85s}
.tab-body .list .row:nth-child(n+19){animation-delay:0.9s}
.tab-body .pd-pod:nth-child(1){animation-delay:0.0s}
.tab-body .pd-pod:nth-child(2){animation-delay:0.12s}
.tab-body .pd-pod:nth-child(3){animation-delay:0.24s}
.tab-body .pd-pod:nth-child(4){animation-delay:0.36s}
.tab-body .pd-pod:nth-child(5){animation-delay:0.48s}
.tab-body .pd-pod:nth-child(6){animation-delay:0.6s}
.tab-body .pd-pod:nth-child(n+7){animation-delay:0.7s}
.tab-body .sc-juror:nth-child(1){animation-delay:0.0s}
.tab-body .sc-juror:nth-child(2){animation-delay:0.08s}
.tab-body .sc-juror:nth-child(3){animation-delay:0.16s}
.tab-body .sc-juror:nth-child(4){animation-delay:0.24s}
.tab-body .sc-juror:nth-child(5){animation-delay:0.32s}
.tab-body .sc-juror:nth-child(6){animation-delay:0.4s}
.tab-body .sc-juror:nth-child(n+7){animation-delay:0.5s}
.tab-body .tw tbody tr:nth-child(1){animation-delay:0.0s}
.tab-body .tw tbody tr:nth-child(2){animation-delay:0.04s}
.tab-body .tw tbody tr:nth-child(3){animation-delay:0.08s}
.tab-body .tw tbody tr:nth-child(4){animation-delay:0.12s}
.tab-body .tw tbody tr:nth-child(5){animation-delay:0.16s}
.tab-body .tw tbody tr:nth-child(6){animation-delay:0.2s}
.tab-body .tw tbody tr:nth-child(7){animation-delay:0.24s}
.tab-body .tw tbody tr:nth-child(8){animation-delay:0.28s}
.tab-body .tw tbody tr:nth-child(9){animation-delay:0.32s}
.tab-body .tw tbody tr:nth-child(10){animation-delay:0.36s}
.tab-body .tw tbody tr:nth-child(11){animation-delay:0.4s}
.tab-body .tw tbody tr:nth-child(12){animation-delay:0.44s}
.tab-body .tw tbody tr:nth-child(13){animation-delay:0.48s}
.tab-body .tw tbody tr:nth-child(14){animation-delay:0.52s}
.tab-body .tw tbody tr:nth-child(15){animation-delay:0.56s}
.tab-body .tw tbody tr:nth-child(16){animation-delay:0.6s}
.tab-body .tw tbody tr:nth-child(n+17){animation-delay:0.7s}
/* Startseite: längere Einblendungen */
body .home-hero-logo{animation-duration:1.4s}
body .home-hero-sub{animation-duration:1.1s;animation-delay:.5s}
body .home-action-btn{animation-duration:.95s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .home-card{animation-duration:1s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .upcoming-hero{animation-duration:1.1s;animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .map-layout,body .map-rank{animation-timing-function:cubic-bezier(.16,1,.3,1)}
body .home-card:nth-child(1){animation-delay:0.0s}
body .home-card:nth-child(2){animation-delay:0.07s}
body .home-card:nth-child(3){animation-delay:0.14s}
body .home-card:nth-child(4){animation-delay:0.21s}
body .home-card:nth-child(5){animation-delay:0.28s}
body .home-card:nth-child(6){animation-delay:0.35s}
body .home-card:nth-child(7){animation-delay:0.42s}
body .home-card:nth-child(8){animation-delay:0.49s}
body .home-card:nth-child(9){animation-delay:0.56s}
body .home-card:nth-child(n+10){animation-delay:0.7s}
@media (prefers-reduced-motion:reduce){.tab-body::before,.tab-body::after{display:none}.tab-body,body #app.enter,.tab-body .pd-row,.tab-body .list .row,.tab-body .sc-juror,.tab-body .pd-pod,.tab-body .tw tbody tr{animation:none}}
/* ===== Scroll-Performance: feste Hintergrundebene auf eigener GPU-Ebene ===== */
.page-bg{transform:translateZ(0);will-change:transform;backface-visibility:hidden}
.year-pinbar{will-change:transform,opacity}
.pd-scroll{contain:layout paint}
/* ===== Startseite: "Other" (Asia + Junior) und gleich hohe Jahreskacheln ===== */
.home-section-label.sec-other{color:#d9ccff}
.home-section-label.sec-other::after{background:linear-gradient(90deg,rgba(190,160,255,.55),transparent)}
body .home-section-label.sec-other .sec-ico{background:linear-gradient(145deg,rgba(150,115,245,.28),rgba(30,16,70,.6));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 14px rgba(139,92,246,.3)}
body .home-card{height:196px;min-height:196px}
/* ===== Scroll-Performance: teure Zeilen auf eigene Ebene (einmal zeichnen, dann nur verschieben) ===== */
.list .row,.pd-row,.pd-pod,.sc-juror,.home-card,.pd-colbg > span{will-change:transform}
/* ===== Startseite: Jahres-Zeilen, Other-Karten halbiert (zwei passen neben eine Hauptkarte) ===== */
.home-split{display:grid;gap:16px 26px;align-items:stretch;max-width:1400px;margin:0 auto}
.home-split .home-section-label{margin:0 0 -4px}
.home-cell{display:flex;flex-direction:column;gap:16px;min-width:0}
.home-split .home-card{width:100%;flex-shrink:0}
@media (max-width:1100px) and (pointer:coarse){.home-split{grid-template-columns:minmax(0,1fr) !important}}
/* ===== Startseite: Jahres-Kacheln mit allen Contests des Jahres ===== */
.yc-list{max-width:1640px;margin:0 auto}
.yc-list .home-section-label{margin:0 0 14px}
.yc{position:relative;display:grid;grid-template-columns:270px minmax(0,1fr);gap:0;margin-bottom:26px;background:none;border:none;box-shadow:none;border-radius:0;overflow:visible}
.upcoming-hero{max-width:1640px}
.yc::after{content:none}
.yc-year{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;background:none;border:none;box-shadow:none}
.yc-year::after{content:"";position:absolute;right:8px;top:18%;bottom:18%;width:1px;background:linear-gradient(180deg,transparent,rgba(255,209,102,.55),transparent)}
.yc-year small{padding:0;border:none;background:none}
.yc-year b{font-family:var(--number-font);font-weight:400;font-size:4.2rem;line-height:1;letter-spacing:.02em;background:linear-gradient(135deg,#fff 0%,#e2d4ff 45%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 4px 18px rgba(0,0,0,.4)}
.yc-year small{font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.yc-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:0 0 0 34px;min-width:0}
.yc-tile{position:relative;min-width:0;min-height:200px;border-radius:18px;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;overflow:hidden;border:1px solid rgba(148,94,255,.3);background:linear-gradient(180deg,#2a1749 0%,#1a0f33 55%,#120a24 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 8px 22px rgba(0,0,0,.5);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease}
.yc-tile>*:not(.home-card-flag){position:relative;z-index:1}
.yc-tile:hover .home-card-flag{opacity:1;transform:scale(1.04)}
.yc-tile .hc-winner{background:linear-gradient(135deg,rgba(255,209,102,.2),rgba(10,5,22,.75))}
.yc-foot .hc-ring{width:76px;height:76px;padding:5px}
.yc-tile:hover{transform:translateY(-2px);border-color:rgba(215,190,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(139,92,246,.25)}
.yc-tile.yc-asia{border-color:rgba(255,160,115,.55)}
.yc-tile.yc-asia:hover{border-color:rgba(255,175,130,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(255,106,61,.28)}
.yc-tile.yc-junior{border-color:rgba(90,230,250,.5)}
.yc-tile.yc-junior:hover{border-color:rgba(110,235,252,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 26px rgba(0,0,0,.55),0 0 22px rgba(34,211,238,.28)}
.yc-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.yc-type{display:inline-flex;align-items:center;gap:6px;font-family:var(--display);font-size:.62rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#e6dcff;white-space:nowrap}
.yc-asia .yc-type{color:#ffd9b8}.yc-junior .yc-type{color:#c9f4ff}
.yc-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.yc-foot .hc-winner{margin-top:0;min-width:0;flex:1 1 auto}
.yc-foot .hc-nowinner{margin-top:0}
.yc-foot .hc-ring-in b{font-size:1.45rem}
.yc-tile .hc-host{align-self:flex-start}
.yc-lock{position:absolute;inset:0;z-index:5;display:grid;place-items:center;color:#ffd166;background:linear-gradient(145deg,rgba(10,5,22,.85),rgba(20,10,45,.92));-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
@media (max-width:820px) and (pointer:coarse){.yc{grid-template-columns:1fr}.yc-year{flex-direction:row;gap:12px;padding:0 0 10px}.yc-year::after{display:none}.yc-tiles{padding:0;grid-template-columns:1fr}}
/* ===== Jahres-Kacheln: Premium-Feinschliff ===== */
.yc-tile{height:216px;min-height:0;padding:16px 18px;border-radius:22px;border:1px solid rgba(200,175,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 -30px 40px rgba(0,0,0,.25),0 10px 26px rgba(0,0,0,.55)}
.yc-tile::before{content:"";position:absolute;top:0;bottom:0;left:-45%;width:34%;z-index:2;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.1),transparent);transform:translateX(0) skewX(-20deg);transition:transform 1s cubic-bezier(.2,.8,.2,1)}
.yc-tile:hover::before{transform:translateX(480%) skewX(-20deg)}
.yc-tile::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;background:linear-gradient(180deg,rgba(255,255,255,.07),transparent 26%,transparent 72%,rgba(0,0,0,.28))}
.yc-tile.yc-asia{border-color:rgba(255,170,125,.5)}
.yc-tile.yc-junior{border-color:rgba(100,230,250,.5)}
.yc-tile:hover{transform:translateY(-3px)}
.yc-type{padding:5px 13px 5px 9px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);color:#d8c9ff}
.yc-type svg{color:#cdb8ff}
.yc-asia .yc-type svg{color:#ffb98a}.yc-junior .yc-type svg{color:#7fe7fb}
.yc-tile .hc-host{font-size:1rem;padding:5px 16px 5px 6px;gap:10px;background:rgba(10,5,22,.62);border-color:rgba(255,255,255,.18)}
.yc-tile .hc-host-flag{width:28px;height:28px}
.yc-foot{height:70px;align-items:center;flex:0 0 auto}
.yc-foot .hc-winner{height:62px;padding:6px 18px 6px 7px;border-radius:18px;gap:12px;background:linear-gradient(135deg,rgba(255,209,102,.26),rgba(10,5,22,.8));border-color:rgba(255,209,102,.45)}
.yc-foot .hc-coin{width:46px;height:46px}
.yc-foot .hc-coin::after{content:none}
.yc-foot .hc-winner-text b{font-size:.95rem}
.yc-foot .hc-winner-text i{font-size:.72rem}
.yc-foot .hc-winner-text small{font-size:.54rem}
.yc-nowin{display:flex;align-items:center;gap:10px;height:62px;padding:0 18px 0 14px;border-radius:18px;border:1px dashed rgba(255,255,255,.22);background:rgba(10,5,22,.5);color:rgba(255,255,255,.55);font-family:var(--display);font-size:.76rem;font-weight:700;letter-spacing:.04em}
.yc-foot .hc-ring{width:70px;height:70px;padding:5px}
.yc-foot .hc-ring-in b{font-size:1.35rem}
.yc-year b{font-size:4.6rem;filter:drop-shadow(0 6px 16px rgba(139,92,246,.35))}
.yc-year small{color:rgba(255,255,255,.5)}
/* ===== Jahres-Kacheln v3: Stadt als Titel, Sieger als Zeile ===== */
.yc-tile{height:180px;padding:16px 18px 15px;justify-content:space-between}
.yc-tile::after{background:linear-gradient(180deg,rgba(255,255,255,.06),transparent 24%,transparent 45%,rgba(6,3,16,.55))}
.yc-top{align-items:flex-start}
.yc-topl{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.yc-type{padding:0;border:none;background:none;box-shadow:none;font-size:.64rem;letter-spacing:.2em;color:rgba(255,255,255,.72);text-shadow:0 1px 4px rgba(0,0,0,.8)}
.yc-top .hc-ring{width:58px;height:58px;padding:4px;flex-shrink:0}
.yc-top .hc-ring-in b{font-size:1.15rem}
.yc-bottom{position:relative;z-index:3;display:flex;flex-direction:column;gap:9px;min-width:0}
.yc-host{display:flex;align-items:center;gap:11px;min-width:0}
.yc-host-flag{width:30px;height:30px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 1.5px rgba(255,255,255,.4),0 3px 10px rgba(0,0,0,.55)}
.yc-city{font-family:var(--display);font-size:1.55rem;font-weight:800;letter-spacing:-.02em;line-height:1.05;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-win{display:flex;align-items:center;gap:10px;min-width:0;padding-top:9px;border-top:1px solid rgba(255,255,255,.14)}
.yc-win-lbl{flex-shrink:0;font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#ffd166}
.yc-win-txt{display:flex;align-items:baseline;gap:8px;min-width:0;white-space:nowrap;overflow:hidden}
.yc-win-txt b{font-family:var(--display);font-size:.84rem;font-weight:700;color:#fff3d1;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 4px rgba(0,0,0,.85)}
.yc-win-txt i{font-style:normal;font-size:.72rem;color:rgba(255,255,255,.55);overflow:hidden;text-overflow:ellipsis}
.yc-win-none .yc-win-lbl{color:rgba(255,255,255,.4)}
.yc-win-none i{font-style:italic;color:rgba(255,255,255,.45)}
/* ===== Jahres-Kacheln v4: Sieger als goldene Karte ===== */
.yc-tile{height:208px}
.yc-city{font-size:1.4rem}
.yc-bottom{gap:10px}
.yc-win{position:relative;display:flex;align-items:center;gap:12px;padding:7px 16px 7px 8px;border-top:none;border-radius:16px;background:linear-gradient(120deg,rgba(255,209,102,.3) 0%,rgba(255,170,60,.12) 45%,rgba(10,5,22,.78) 100%);border:1px solid rgba(255,209,102,.5);box-shadow:inset 0 1px 0 rgba(255,244,214,.3),0 4px 14px rgba(0,0,0,.45),0 0 18px rgba(255,209,102,.12)}
.yc-win-coin{width:38px;height:38px;border-radius:50%;flex-shrink:0;background-size:cover;background-position:center;border:2px solid #ffd166;box-shadow:0 0 12px rgba(255,209,102,.55),0 2px 6px rgba(0,0,0,.6)}
.yc-win-txt{display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-width:0;line-height:1.15}
.yc-win-txt small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:#ffd166}
.yc-win-txt b{max-width:100%;font-family:var(--display);font-size:1rem;font-weight:800;color:#fff3d1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 5px rgba(0,0,0,.85)}
.yc-win-txt i{max-width:100%;font-style:normal;font-size:.72rem;color:rgba(255,255,255,.65);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-win-none{height:54px;background:rgba(10,5,22,.5);border:1px dashed rgba(255,255,255,.22);box-shadow:none;padding-left:16px}
.yc-win-none small{color:rgba(255,255,255,.4)}
.yc-win-none i{font-style:italic;font-size:.8rem;color:rgba(255,255,255,.5)}
/* Sieger-Zeile nebeneinander */
.yc-tile{height:190px}
.yc-win{padding:6px 16px 6px 7px}
.yc-win-txt{flex-direction:row;align-items:baseline;gap:10px;flex:1 1 auto;white-space:nowrap}
.yc-win-txt small{flex-shrink:0}
.yc-win-txt b{flex:0 1 auto;min-width:0}
.yc-win-txt i{flex:1 1 0;min-width:0}
.yc-win-none{height:50px}
/* ===== Jahres-Kacheln v5: Krone, Ort oben rechts, Ring unten ===== */
.yc-tile{height:176px}
.yc-type{font-size:.8rem;letter-spacing:.26em;color:#fff}
.yc-top{align-items:flex-start}
.yc-bottom{flex-direction:row;align-items:center;gap:12px}
.yc-bottom .hc-ring{width:60px;height:60px;padding:4px;flex-shrink:0}
.yc-bottom .hc-ring-in b{font-size:1.2rem}
.yc-win{flex:1 1 auto;min-width:0}
.yc-host{display:flex;align-items:center;gap:10px;padding:5px 16px 5px 5px;border-radius:999px;background:rgba(10,5,22,.62);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.45);max-width:62%}
.yc-host-flag{width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 2px rgba(255,255,255,.45),0 2px 8px rgba(0,0,0,.55)}
.yc-host-txt{display:flex;flex-direction:column;min-width:0;line-height:1.1}
.yc-host-txt b{font-family:var(--display);font-size:1rem;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-host-txt small{font-family:var(--display);font-size:.54rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.yc-crown{flex-shrink:0;align-self:center;color:#ffd166;filter:drop-shadow(0 0 6px rgba(255,209,102,.7)) drop-shadow(0 1px 2px rgba(0,0,0,.7))}
.yc-win-none .yc-crown{color:rgba(255,255,255,.35);filter:none}
/* ===== Jahres-Kacheln v6: kompakt, ruhig ===== */
.yc{grid-template-columns:200px minmax(0,1fr);margin-bottom:16px}
.yc-year b{font-size:3.8rem}
.yc-tiles{gap:12px;padding-left:26px}
.yc-tile{height:128px;min-height:0;padding:12px 18px;justify-content:center;border-radius:18px}
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.55),transparent 75%)}
.yc-main{display:flex;align-items:center;justify-content:space-between;gap:14px;min-width:0}
.yc-info{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}
.yc-topl{display:flex;align-items:center;gap:8px}
.yc-type{font-size:.62rem;letter-spacing:.24em;color:rgba(255,255,255,.7)}
.yc-h{display:flex;align-items:center;gap:9px;min-width:0}
.yc-h-flag{width:24px;height:24px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 0 0 1.5px rgba(255,255,255,.4),0 2px 8px rgba(0,0,0,.55)}
.yc-h b{font-family:var(--display);font-size:1.25rem;font-weight:800;letter-spacing:-.01em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 8px rgba(0,0,0,.8)}
.yc-h small{font-family:var(--display);font-size:.54rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.5);white-space:nowrap}
.yc-w{display:flex;align-items:center;gap:8px;min-width:0;white-space:nowrap}
.yc-w .yc-crown{align-self:center}
.yc-w b{font-family:var(--display);font-size:.9rem;font-weight:800;color:#ffe3a3;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 4px rgba(0,0,0,.85)}
.yc-w i{font-style:normal;font-size:.72rem;color:rgba(255,255,255,.55);overflow:hidden;text-overflow:ellipsis}
.yc-w-none i{font-style:italic;color:rgba(255,255,255,.4)}
.yc-main .hc-ring{width:56px;height:56px;padding:4px;flex-shrink:0}
.yc-main .hc-ring-in b{font-size:1.1rem}
@media (max-width:820px) and (pointer:coarse){.yc-tile{height:auto;min-height:116px}}
/* Asia/Junior Badge oben rechts */
.yc-badge{position:absolute;top:9px;left:12px;z-index:4;display:inline-flex;align-items:center;gap:5px;padding:2px 8px 2px 6px;border-radius:999px;font-family:var(--display);font-size:.54rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;background:rgba(10,5,22,.7);border:1px solid rgba(255,255,255,.2);box-shadow:0 2px 6px rgba(0,0,0,.45)}
.yc-badge svg{width:11px;height:11px}
.yc-topl{position:absolute;top:9px;right:14px;z-index:4}
.yc-asia .yc-badge{color:#ffd0aa;border-color:rgba(255,160,115,.6)}
.yc-asia .yc-badge svg{color:#ffa572}
.yc-junior .yc-badge{color:#c4f3ff;border-color:rgba(100,230,250,.6)}
.yc-junior .yc-badge svg{color:#5fe3fb}
/* Startseiten-Kacheln: hellere Texte */
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.55),transparent 75%)}
.yc-h b{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.9),0 2px 12px rgba(0,0,0,.7)}
.yc-h small{color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w b{color:#fff0c2;text-shadow:0 1px 2px rgba(0,0,0,.9),0 2px 10px rgba(0,0,0,.7)}
.yc-w i{color:rgba(255,255,255,.88);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w-none i{color:rgba(255,255,255,.75)}
.yc-w-none .yc-crown{color:rgba(255,255,255,.6)}
.yc-year small{color:rgba(255,255,255,.75)}
.yc-badge{color:#fff}
.yc-asia .yc-badge{color:#ffe2c8}.yc-junior .yc-badge{color:#dcf8ff}
/* Fix: Badge nicht über die ganze Breite, Text über dem Verlauf */
.yc-tile>.yc-badge{position:absolute;align-self:auto;width:auto;z-index:4}
.yc-tile>.yc-topl{position:absolute;width:auto;z-index:4}
.yc-tile::after{z-index:0}
/* Hellerer Hintergrund + Sieger-Land */
.yc-tile .home-card-flag::after{background:linear-gradient(90deg,rgba(10,5,22,.6) 0%,rgba(10,5,22,.34) 55%,rgba(10,5,22,.06) 100%)}
.yc-tile::after{background:linear-gradient(90deg,rgba(8,4,20,.18),transparent 70%)}
.yc-tile .home-card-flag{filter:saturate(1.15) brightness(1.05)}
.yc-w-cc{flex-shrink:0;display:inline-flex;align-items:center;gap:6px;padding:2px 9px 2px 3px;border-radius:999px;background:rgba(10,5,22,.55);border:1px solid rgba(255,209,102,.4);font-family:var(--display);font-size:.62rem;font-weight:700;letter-spacing:.06em;color:#fff0c2}
.yc-w-cc img{width:15px;height:15px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
/* ===== Jahres-Kacheln v7: goldene Sieger-Karte ===== */
.yc-tile{height:150px}
.yc-info{gap:9px}
.yc-w{display:flex;align-items:center;gap:12px;padding:7px 16px 7px 8px;border-radius:16px;white-space:normal;background:linear-gradient(120deg,rgba(255,209,102,.36) 0%,rgba(70,44,6,.74) 55%,rgba(16,9,4,.82) 100%);border:1px solid rgba(255,209,102,.62);box-shadow:inset 0 1px 0 rgba(255,244,214,.38),0 6px 18px rgba(0,0,0,.5),0 0 20px rgba(255,209,102,.14);max-width:100%}
.yc-w-crown{width:36px;height:36px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#fff0b8,#e5aa28 72%);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 14px rgba(255,209,102,.55),0 2px 6px rgba(0,0,0,.55)}
.yc-w-crown .yc-crown{color:#4a2f00;filter:none}
.yc-w-body{display:flex;flex-direction:column;gap:3px;min-width:0;line-height:1.15}
.yc-w b{font-size:1rem;color:#fff4d6}
.yc-w-sub{display:flex;align-items:center;gap:8px;min-width:0;white-space:nowrap}
.yc-w-sub i{overflow:hidden;text-overflow:ellipsis;color:rgba(255,255,255,.9)}
.yc-w-none{background:rgba(10,5,22,.62);border:1px dashed rgba(255,255,255,.3);box-shadow:none;padding:7px 16px 7px 8px}
.yc-w-none .yc-w-crown{background:rgba(255,255,255,.12);box-shadow:none}
.yc-w-none .yc-w-crown .yc-crown{color:rgba(255,255,255,.65)}
.yc-w-none i{color:rgba(255,255,255,.8)}
.yc-h b{font-size:1.3rem}
/* ===== Jahres-Kacheln v8: flach, alles nebeneinander ===== */
.yc-tile{height:98px;padding:10px 16px;border-radius:16px}
.yc-info{gap:8px}
.yc-h{gap:9px}
.yc-h-flag{width:22px;height:22px}
.yc-h b{font-size:1.12rem}
.yc-h small{font-size:.56rem;display:inline-flex;align-items:center;gap:8px}
.yc-h small::before{content:"";width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.55)}
.yc-w{gap:9px;padding:3px 12px 3px 3px;border-radius:999px;align-self:flex-start;max-width:100%}
.yc-w-crown{width:25px;height:25px}
.yc-w-crown .yc-crown{width:14px;height:14px}
.yc-w-body{flex-direction:row;align-items:center;gap:10px;flex:1 1 auto;min-width:0}
.yc-w b{font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0}
.yc-w-sub{flex:1 1 0;min-width:0;gap:9px}
.yc-w-sub i{font-size:.72rem;flex:1 1 0;min-width:0}
.yc-w-cc{padding:1px 8px 1px 2px;font-size:.58rem}
.yc-w-cc img{width:13px;height:13px}
.yc-w-none{padding:3px 12px 3px 3px}
.yc-main .hc-ring{width:48px;height:48px;padding:4px}
.yc-main .hc-ring-in b{font-size:.98rem}
.yc-tile>.yc-badge{top:6px;left:10px;padding:1px 7px 1px 5px}
.yc-tile>.yc-topl{top:6px;right:12px}
/* ===== Jahres-Block v9: Jahr oben mittig, Junior | Main | Asia ===== */
.yc{display:block;margin-bottom:26px}
.yc-year{flex-direction:row;justify-content:center;gap:22px;padding:0 0 12px}
.yc-year::before,.yc-year::after{content:"";position:static;inset:auto;display:block;width:auto;height:1px;flex:1;background:linear-gradient(90deg,transparent,rgba(255,209,102,.5))}
.yc-year::after{background:linear-gradient(270deg,transparent,rgba(255,209,102,.5))}
.yc-year b{font-size:3.4rem}
.yc-tiles{display:flex;gap:14px;padding:0;align-items:stretch}
.yc-tile{height:116px;min-width:0}
.yc-tile.yc-junior{order:1;flex:0 0 27%}
.yc-tile.yc-esc{order:2;flex:1 1 0}
.yc-tile.yc-asia{order:3;flex:0 0 27%}
.yc-noesc .yc-tile{flex:1 1 0}
.yc-esc .yc-h b{font-size:1.5rem}
.yc-esc .yc-h-flag{width:28px;height:28px}
.yc-esc .yc-h small{font-size:.62rem}
.yc-esc .yc-w b{font-size:1rem}
.yc-esc .yc-w-crown{width:28px;height:28px}
.yc-esc .yc-main .hc-ring{width:60px;height:60px}
.yc-esc .yc-main .hc-ring-in b{font-size:1.2rem}
@media (max-width:820px) and (pointer:coarse){.yc-tiles{flex-direction:column}.yc-tile.yc-junior,.yc-tile.yc-asia,.yc-tile.yc-esc{flex:0 0 auto}}
/* ===== Jahres-Kacheln v10: zentriert, Badge ragt oben heraus ===== */
.yc-tiles{margin-top:12px}
.yc-tile{height:150px;overflow:visible}
.yc-tile .home-card-flag{border-radius:inherit}
.yc-tile::before{display:none}
.yc-tile::after{border-radius:inherit}
.yc-lock{border-radius:inherit}
.yc-tile>.yc-main{position:static;justify-content:center;text-align:center}
.yc-info{flex:0 1 auto;align-items:center;gap:14px;max-width:100%}
.yc-h{justify-content:center}
.yc-w{align-self:center}
.yc-main .hc-ring{position:absolute;top:10px;right:12px;z-index:3}
.yc-tile>.yc-badge{top:0;left:50%;right:auto;transform:translate(-50%,-50%);padding:3px 12px 3px 9px;font-size:.58rem;background:#0d0721;box-shadow:0 3px 10px rgba(0,0,0,.55)}
.yc-tile>.yc-topl{top:10px;left:12px;right:auto}
/* Austragungsort: immer gut sichtbar (Glas-Pille) */
.yc-h{padding:5px 18px 5px 5px;border-radius:999px;background:linear-gradient(135deg,rgba(24,12,52,.82),rgba(8,4,20,.88));border:1px solid rgba(255,255,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 6px 18px rgba(0,0,0,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);max-width:100%}
.yc-h-flag{width:30px;height:30px;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 2px 8px rgba(0,0,0,.6)}
.yc-h b{font-size:1.2rem;color:#fff;text-shadow:none}
.yc-h small{color:rgba(255,255,255,.72);text-shadow:none;font-size:.6rem}
.yc-esc .yc-h b{font-size:1.45rem}
.yc-esc .yc-h-flag{width:36px;height:36px}
/* Main-Kachel immer gleich groß und mittig */
.yc-tiles{display:grid;grid-template-columns:27% minmax(0,1fr) 27%;grid-template-rows:auto;gap:14px}
.yc-tile.yc-junior{grid-column:1;grid-row:1}
.yc-tile.yc-esc{grid-column:2;grid-row:1}
.yc-tile.yc-asia{grid-column:3;grid-row:1}
.yc-tiles.yc-noesc{display:flex}
@media (max-width:820px) and (pointer:coarse){.yc-tiles,.yc-tiles.yc-noesc{display:flex;flex-direction:column}.yc-tile.yc-junior,.yc-tile.yc-esc,.yc-tile.yc-asia{grid-column:auto;grid-row:auto}}
/* ===== Jahres-Kacheln v11: Ort links, Sieger rechts, Ø-Kreis unten mittig ===== */
.yc{margin-bottom:46px}
.yc-tile{height:150px;padding:14px 14px 20px}
.yc-tile>.yc-main{width:100%;justify-content:stretch}
.yc-info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;width:100%;flex:1 1 auto;align-items:stretch;max-width:none}
.yc-h{grid-column:1;flex-direction:column;justify-content:center;align-items:center;gap:5px;padding:10px 12px;border-radius:16px;text-align:center;align-self:stretch;min-width:0}
.yc-h small::before{display:none}
.yc-h b{max-width:100%;font-size:1.1rem}
.yc-esc .yc-h b{font-size:1.3rem}
.yc-w{grid-column:2;flex-direction:column;justify-content:center;align-items:center;gap:6px;padding:10px 12px;border-radius:16px;text-align:center;align-self:stretch;min-width:0}
.yc-w-crown{width:28px;height:28px}
.yc-esc .yc-w-crown{width:30px;height:30px}
.yc-w-body{flex-direction:column;align-items:center;gap:3px;flex:0 0 auto;max-width:100%;min-width:0}
.yc-w b{max-width:100%;font-size:.95rem}
.yc-esc .yc-w b{font-size:1.05rem}
.yc-w-sub{flex-direction:column;align-items:center;gap:5px;flex:none;max-width:100%}
.yc-w-sub i{flex:none;max-width:100%;font-size:.72rem}
.yc-w-none{padding:10px 12px}
.yc-main .hc-ring{position:absolute;top:auto;right:auto;left:50%;bottom:0;transform:translate(-50%,50%);z-index:5;width:54px;height:54px;box-shadow:0 0 0 5px rgba(8,4,20,.96),0 4px 14px rgba(0,0,0,.6)}
.yc-esc .yc-main .hc-ring{width:62px;height:62px}
.yc-tile>.yc-topl{top:8px;left:12px;right:auto}
.yc-topl{top:8px;left:12px;right:auto}
/* ===== Jahres-Kacheln v12: leicht, Mitte frei ===== */
.yc-tile{height:128px;padding:12px 16px 18px}
.yc-tile .home-card-flag::after{background:linear-gradient(90deg,rgba(8,4,20,.74) 0%,rgba(8,4,20,.4) 28%,rgba(8,4,20,0) 48%,rgba(8,4,20,0) 52%,rgba(8,4,20,.4) 72%,rgba(8,4,20,.74) 100%)}
.yc-tile::after{background:none}
.yc-info{display:flex;justify-content:space-between;align-items:center;gap:16px;grid-template-columns:none}
.yc-h,.yc-w{background:none;border:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0;border-radius:0;align-self:center;max-width:46%;min-width:0}
.yc-h{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;row-gap:1px;align-items:center;text-align:left}
.yc-h-flag{grid-row:1/3;grid-column:1;width:32px;height:32px}
.yc-esc .yc-h-flag{width:38px;height:38px}
.yc-h b{grid-column:2;grid-row:1;font-size:1.05rem;text-shadow:0 1px 3px rgba(0,0,0,.9),0 2px 12px rgba(0,0,0,.7)}
.yc-esc .yc-h b{font-size:1.3rem}
.yc-h small{grid-column:2;grid-row:2;color:rgba(255,255,255,.82);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;align-items:center;text-align:right}
.yc-w-crown{grid-column:2;grid-row:1;width:30px;height:30px}
.yc-esc .yc-w-crown{width:36px;height:36px}
.yc-w-body{grid-column:1;grid-row:1;align-items:flex-end;gap:2px;min-width:0}
.yc-w b{font-size:.92rem;color:#ffe3a3;text-shadow:0 1px 3px rgba(0,0,0,.9),0 2px 10px rgba(0,0,0,.7)}
.yc-esc .yc-w b{font-size:1.08rem}
.yc-w-sub{flex-direction:column;align-items:flex-end;gap:3px}
.yc-w-sub i{color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-w-none .yc-w-crown{background:rgba(255,255,255,.14)}
.yc-w-none i{color:rgba(255,255,255,.8);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.yc-main .hc-ring{width:50px;height:50px}
.yc-esc .yc-main .hc-ring{width:58px;height:58px}
/* Fix v12: Zeilenrichtung */
.yc-tile>.yc-main{justify-content:flex-start}
.yc-tile .yc-info{flex-direction:row;flex-wrap:nowrap;justify-content:space-between;align-items:center;width:100%}
/* Sieger-Land aus, Junior/Asia breiter */
.yc-w-cc{display:none}
.yc-tiles{grid-template-columns:31% minmax(0,1fr) 31%}
/* ===== Startseiten-Buttons: zentriert, clean ===== */
.home-actions{gap:16px;max-width:980px;margin-bottom:44px}
.home-actions .home-action-btn{--ac:167,139,250;flex:1 1 0;min-width:200px;max-width:320px;flex-direction:column;justify-content:center;align-items:center;gap:9px;text-align:center;padding:16px 20px 14px;min-height:108px;border-radius:20px;border:1px solid rgba(var(--ac),.3);background:radial-gradient(110% 90% at 50% 0%,rgba(var(--ac),.17),transparent 66%),linear-gradient(160deg,#1a1040 0%,#0a0620 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 26px rgba(0,0,0,.5)}
.home-actions .home-action-btn.ha-lib{--ac:255,95,176}
.home-actions .home-action-btn.ha-stats{--ac:255,209,102}
.home-actions .home-action-btn.ha-map{--ac:52,217,195}
.home-actions .home-action-btn:hover{transform:translateY(-3px);border-color:rgba(var(--ac),.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 14px 32px rgba(0,0,0,.55),0 0 24px rgba(var(--ac),.2)}
.home-actions .home-action-icon{width:42px;height:42px;border-radius:50%;font-size:0;color:rgb(var(--ac));background:radial-gradient(circle at 50% 25%,rgba(var(--ac),.28),rgba(var(--ac),.08));border:1px solid rgba(var(--ac),.5);filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 16px rgba(var(--ac),.25)}
.home-actions .home-action-icon svg{width:21px;height:21px}
.home-actions .home-action-text{align-items:center;text-align:center;gap:2px}
.home-actions .home-action-text b{font-size:1.05rem;letter-spacing:.01em;color:#fff}
.home-actions .home-action-text small{font-size:.72rem;letter-spacing:.04em;color:rgba(255,255,255,.62)}
/* Startseiten-Buttons: schmale Kugel-Pillen wie Semi/Grand Final */
.home-actions{gap:12px;margin-bottom:40px}
.home-actions .home-action-btn{flex:0 1 auto;min-width:176px;max-width:none;min-height:0;flex-direction:row;justify-content:center;align-items:center;gap:10px;padding:10px 26px;border-radius:999px;color:rgba(255,255,255,.9);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4)}
.home-actions .home-action-btn:hover{transform:translateY(-2px);color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(139,92,246,.3)}
.home-actions .home-action-icon{width:auto;height:auto;border:none;background:none;box-shadow:none;border-radius:0;color:#cdb8ff}
.home-actions .home-action-icon svg{width:17px;height:17px}
.home-actions .home-action-text{flex-direction:row;align-items:center}
.home-actions .home-action-text b{font-size:.92rem;font-weight:700;letter-spacing:.03em;text-shadow:none}
.home-actions .home-action-text small{display:none}
.home-actions .home-action-btn>div{border-radius:999px !important}
/* ===== SPHERE-BTN: wiederverwendbarer Kugel-Pillen-Button =====
   Benutzung: <button className="sphere-btn">Text</button>
   Varianten:  sphere-btn on   (aktiv)   |   sphere-btn gold   (Gold)   |   sphere-btn sm   (kleiner)
   Optional ein <svg> vor dem Text (wird automatisch 17px und hell-violett). */
body .sphere-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:10px 26px;border-radius:999px;font-size:.92rem;font-weight:700;letter-spacing:.03em;text-transform:none;line-height:1.2;white-space:nowrap;cursor:pointer;color:rgba(255,255,255,.9);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.26) 0%,rgba(120,90,220,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(90,60,200,.38) 0%,transparent 62%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 7px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.4);transition:transform .18s ease,color .2s ease,border-color .2s ease,box-shadow .2s ease,background .2s ease}
body .sphere-btn svg{width:17px;height:17px;flex-shrink:0;color:#cdb8ff}
body .sphere-btn:hover:not(.on){transform:translateY(-2px);color:#fff;border-color:rgba(210,185,255,.5);background:radial-gradient(110% 90% at 30% 0%,rgba(220,200,255,.34) 0%,rgba(130,100,230,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(100,70,215,.46) 0%,transparent 62%),linear-gradient(160deg,#241656 0%,#0e0828 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 7px rgba(0,0,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(139,92,246,.3)}
body .sphere-btn.on{color:#fff;border-color:rgba(215,190,255,.7);background:radial-gradient(110% 90% at 30% 0%,rgba(235,220,255,.5) 0%,rgba(150,115,245,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(120,85,235,.62) 0%,transparent 64%),linear-gradient(160deg,#35208a 0%,#150b42 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -3px 8px rgba(20,8,70,.55),0 5px 14px rgba(0,0,0,.45),0 0 20px rgba(139,92,246,.4)}
body .sphere-btn.gold{color:rgba(255,222,150,.92);border-color:rgba(255,215,130,.34);background:radial-gradient(110% 90% at 30% 0%,rgba(255,236,180,.26) 0%,rgba(214,150,40,.12) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(200,130,20,.34) 0%,transparent 62%),linear-gradient(160deg,#2e1f08 0%,#120a02 100%)}
body .sphere-btn.gold svg{color:#ffd166}
body .sphere-btn.gold:hover:not(.on){color:#ffe9b0;border-color:rgba(255,225,150,.6);background:radial-gradient(110% 90% at 30% 0%,rgba(255,240,195,.34) 0%,rgba(224,160,45,.16) 32%,transparent 58%),radial-gradient(90% 120% at 50% 130%,rgba(210,140,25,.44) 0%,transparent 62%),linear-gradient(160deg,#3a280a 0%,#161003 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -3px 7px rgba(70,40,0,.5),0 6px 16px rgba(0,0,0,.45),0 0 18px rgba(255,209,102,.3)}
body .sphere-btn.gold.on{color:#fff0c2;border-color:rgba(255,226,150,.8);background:radial-gradient(110% 90% at 30% 0%,rgba(255,244,205,.5) 0%,rgba(230,170,50,.26) 34%,transparent 60%),radial-gradient(90% 120% at 50% 130%,rgba(220,150,30,.55) 0%,transparent 64%),linear-gradient(160deg,#5c3f0c 0%,#241503 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset 0 -3px 8px rgba(70,40,0,.5),0 5px 14px rgba(0,0,0,.45),0 0 22px rgba(255,209,102,.36)}
body .sphere-btn.sm{padding:7px 18px;font-size:.8rem;gap:8px}
body .sphere-btn.sm svg{width:14px;height:14px}
body .sphere-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
/* ===== Weltkarte: Kugel-Buttons, Mini-Karten ===== */
.map-tab .map-segs{background:none;border:none;padding:0;gap:8px;border-radius:0}
.map-tab .map-segs .sphere-btn{padding:7px 18px;font-size:.8rem}
.map-insets{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:10px 8px 6px}
.map-inset{width:176px;padding:10px 12px 9px;border-radius:18px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid rgba(200,175,255,.22);background:radial-gradient(110% 90% at 30% 0%,rgba(210,190,255,.16),transparent 58%),linear-gradient(160deg,#1a1040,#0a0620);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 4px 12px rgba(0,0,0,.4);transition:transform .18s ease,border-color .18s ease}
.map-inset:hover{transform:translateY(-2px);border-color:rgba(215,190,255,.55)}
.map-inset-svg{display:block;width:100%;height:74px}
.map-inset-lab{display:flex;align-items:center;gap:7px;max-width:100%;font-family:var(--display);font-size:.74rem;font-weight:700;color:#fff}
.map-inset-lab img{width:18px;height:12px;object-fit:cover;border-radius:2px;flex-shrink:0}
.map-inset-lab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.map-inset-lab b{font-family:var(--number-font);font-weight:400;font-size:.95rem}
/* Boykott-Song auf Platz 1: goldener Rahmen/Sticker wie bei jedem Sieger */
.pl.flag-only.medal-1{--mc:#ffd166;--mg:rgba(255,209,102,.75)}
/* ===== Platz-Kachel in der Hauptansicht: runder Kugel-Look wie im Predictions-Tab ===== */
body .row .pl input{width:48px;height:48px;border-radius:50%;font-size:1.4rem;text-align:center;color:#fff;text-shadow:none;background:radial-gradient(circle at 34% 22%,rgba(210,190,255,.34) 0%,rgba(120,90,220,.18) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(90,60,200,.45) 0%,transparent 60%),linear-gradient(160deg,#1d1245 0%,#0b0622 100%);border:1px solid rgba(200,175,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.5),0 3px 8px rgba(0,0,0,.45)}
body .row .pl input:hover:not(:disabled):not(:focus){border-color:rgba(215,190,255,.7)}
body .row .pl input:focus{border-color:#e4d4ff;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 5px rgba(0,0,0,.5),0 0 0 3px rgba(139,92,246,.3);transform:none}
body .row .pl.medal-1 input{background:linear-gradient(180deg,#ffecb3 0%,#ffd166 40%,#d4a017 100%);color:#2a1a00;border:2px solid #fff6cc;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),inset 0 -3px 6px rgba(150,90,0,.5),0 0 24px rgba(255,209,102,.7),0 4px 12px rgba(180,120,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.5)}
body .row .pl.medal-2 input{background:linear-gradient(180deg,#ffffff 0%,#e5e5e5 40%,#a3a3a3 100%);color:#1d1d1d;border:2px solid #fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.9),inset 0 -3px 6px rgba(80,80,80,.4),0 0 20px rgba(229,229,229,.5),0 4px 12px rgba(0,0,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.6)}
body .row .pl.medal-3 input{background:linear-gradient(180deg,#f5c896 0%,#e5a56b 40%,#a0522d 100%);color:#2a1500;border:2px solid #f5c896;box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 6px rgba(100,50,10,.5),0 0 20px rgba(205,127,50,.5),0 4px 12px rgba(0,0,0,.4);text-shadow:0 1px 0 rgba(255,255,255,.4)}
body .row .pl input.dup{border-color:var(--red);color:#ffb3c1;box-shadow:inset 0 1px 0 rgba(255,200,200,.15),inset 0 -2px 4px rgba(0,0,0,.7),0 0 16px rgba(255,77,109,.4)}
body .row .pl .medal-sticker{width:26px;height:26px;left:-12px;top:-9px}
/* Platz mit automatischem Punkt hinter der Zahl */
body .row .pl input:not(:focus):not(:placeholder-shown){color:transparent !important;text-shadow:none !important}
.pl .pl-val{position:absolute;top:0;left:0;right:0;height:48px;display:flex;align-items:center;justify-content:center;font-family:var(--number-font);font-size:1.4rem;line-height:1;color:#fff;pointer-events:none;z-index:2}
.pl.medal-1 .pl-val{color:#2a1a00;text-shadow:0 1px 0 rgba(255,255,255,.5)}
.pl.medal-2 .pl-val{color:#1d1d1d;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.pl.medal-3 .pl-val{color:#2a1500;text-shadow:0 1px 0 rgba(255,255,255,.4)}
.pl input:focus ~ .pl-val{display:none}
.pl .pl-val i{font-style:normal;display:block;width:0;overflow:visible;white-space:nowrap}
/* Zweistellig: "23." als Ganzes mittig; ausgeschiedene Songs: Zahl grau */
.pl .pl-val.two i{width:auto}
.pl .pl-val.two{font-size:1.3rem}
body .row.out .pl input{background:linear-gradient(180deg,#1a1822 0%,#0f0d15 100%);border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.04),inset 0 -2px 4px rgba(0,0,0,.6)}
body .row.out .pl .pl-val{color:#8d8a99;text-shadow:none}
/* ===== Letzter Platz: dunkelrote Kugel mit Warn-Marker ===== */
body .row .pl.last-pl input{background:radial-gradient(circle at 34% 22%,rgba(255,150,160,.32) 0%,rgba(220,60,80,.16) 26%,transparent 52%),radial-gradient(circle at 50% 120%,rgba(200,40,60,.5) 0%,transparent 60%),linear-gradient(160deg,#3a0f1a 0%,#16060b 100%);border:1px solid rgba(255,110,130,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 5px rgba(0,0,0,.55),0 0 14px rgba(255,77,109,.35),0 3px 8px rgba(0,0,0,.45)}
body .row .pl.last-pl .pl-val{color:#ffc2cc}
body .row .pl.last-pl::after{content:"";position:absolute;left:-6px;top:-5px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#ff8a9c 0%,#d6304a 55%,#7d1226 100%);border:1.5px solid #ffd0d6;box-shadow:0 2px 5px rgba(0,0,0,.6);z-index:4;pointer-events:none}
body .row .pl.last-pl::before{content:"";position:absolute;left:0;top:0;width:0;height:0;margin:-1px 0 0 0;border-left:3px solid transparent;border-right:3px solid transparent;border-top:5px solid #fff;transform:translate(0,0);left:-1px;top:2px;z-index:5;pointer-events:none}
/* ===== Jahres-Kacheln (Startseite): kein Rahmen ===== */
body .yc-tile,body .yc-tile:hover,body .yc-tile.yc-asia,body .yc-tile.yc-asia:hover,body .yc-tile.yc-junior,body .yc-tile.yc-junior:hover{border-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 -30px 40px rgba(0,0,0,.25),0 10px 26px rgba(0,0,0,.55)}
/* ===== Startseite: Ort-Schrift mit weichem Schatten (kein harter Rand) ===== */
body .yc-tile .yc-h b,body .yc-tile .yc-h small{text-shadow:none}
body .yc-tile .yc-h{filter:drop-shadow(0 0 7px rgba(0,0,0,.55))}
/* ===== 1st / 2nd Half Beschriftung ===== */
.half-lbl{display:flex;align-items:center;gap:10px;font-family:var(--display);font-size:.68rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.half-lbl b{font-size:.95rem;letter-spacing:0;color:var(--gold);font-weight:900;margin-right:-8px}
.half-lbl span{color:rgba(255,255,255,.55)}
.half-lbl::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.28),transparent)}
.half-lbl.half-r::after{display:none}
.half-lbl.half-r::before{content:"";flex:1;height:1px;background:linear-gradient(270deg,rgba(255,255,255,.28),transparent)}
/* ===== Scoreboard Placement: Auto-Qualifier-Block ===== */
.sc-sep{display:flex;align-items:center;gap:10px;margin:8px 4px 10px;font-family:var(--display);font-size:.64rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#6ee7b7}
.sc-sep small{font-size:.54rem;letter-spacing:.12em;font-weight:700;color:var(--muted)}
.sc-sep::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(52,211,153,.5),transparent)}
.sc-sep.sc-sep-open{color:var(--gold)}
.sc-sep.sc-sep-open::after{background:linear-gradient(90deg,rgba(255,209,102,.5),transparent)}
.sc-gap{height:34px}
.sc-aq-box{border:1px solid rgba(52,211,153,.4);border-radius:16px;padding:8px 8px 4px;background:linear-gradient(180deg,rgba(52,211,153,.07),rgba(52,211,153,.015));box-shadow:0 0 22px rgba(52,211,153,.08)}
.sc-aq-box .sc-sep{margin:2px 6px 8px}
/* ===== Platz-Kachel schmaler, AQ & Ausgeschieden klarer ===== */
.aq-pl{width:46px;height:50px;justify-content:center;gap:2px}
.aq-pl .aq-check{width:28px;height:28px;font-size:.95rem;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 2px rgba(5,40,30,.9),0 0 16px rgba(52,211,153,.8)}
.aq-pl .aq-cap{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.16em;line-height:1;color:#6ee7b7;margin:0}
body .row.aq-row{border-color:#6ee7b7 !important;box-shadow:inset 5px 0 0 #34d399,inset 0 1px 0 rgba(110,231,183,.3),inset 0 -2px 4px rgba(0,0,0,.6),0 4px 14px rgba(16,185,129,.35),0 0 20px rgba(52,211,153,.22) !important}
body .row.out{border-color:rgba(148,94,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 4px rgba(0,0,0,.6),0 6px 16px rgba(0,0,0,.5)}
body .row.out:hover{border-color:rgba(168,85,247,.7)}
.ltpk-wrap{border-radius:12px;transition:box-shadow .25s ease}
.ltpk-wrap[data-s="ok"]{border-radius:12px;box-shadow:0 0 0 2px #0a0514,0 0 0 4px #4ade80,0 0 16px 3px rgba(74,222,128,.65)}
.ltpk-wrap[data-s="bad"]{border-radius:12px;box-shadow:0 0 0 2px #0a0514,0 0 0 4px #ff2e57,0 0 16px 3px rgba(255,46,87,.7)}
.ltpk[data-s="ok"]{color:#04230f;text-shadow:0 1px 0 rgba(255,255,255,.35);background:linear-gradient(180deg,#8cf5b4 0%,#34d17a 55%,#169a52 100%);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -1px 2px rgba(0,60,25,.45),0 0 0 1px rgba(10,5,22,.85),0 2px 8px rgba(0,0,0,.55),0 0 12px rgba(74,222,128,.7)}
.ltpk[data-s="bad"]{color:#fff;text-shadow:0 1px 1px rgba(90,0,20,.6);background:linear-gradient(180deg,#ff8aa0 0%,#f03a5f 55%,#bb1a3b 100%);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 2px rgba(90,0,20,.5),0 0 0 1px rgba(10,5,22,.85),0 2px 8px rgba(0,0,0,.55),0 0 12px rgba(255,77,109,.7)}
.ltpk[data-s="pend"]{color:#b9c0cf;text-decoration:line-through;text-decoration-thickness:1.5px}
.lib-actions{display:flex;flex-direction:column;gap:4px;opacity:.55;transition:opacity .2s}
.row:hover .lib-actions{opacity:1}
.lib-actions button{padding:3px 9px;min-width:0}
.lib-row-dummy{display:none}
@media (max-width:700px) and (pointer:coarse){.row.lib-r{grid-template-columns:1fr}.row.lib-r .cc-code{position:static;transform:none}.row.lib-r .meta,.row.lib-r .lib-chips{padding-left:0}.lib-yr{width:76px}.lib-actions{flex-direction:row;opacity:1}}
.lib-year{font-family:var(--number-font);font-size:1rem;color:var(--gold);text-shadow:0 0 10px rgba(255,209,102,.4)}
.lib-boy{font-family:var(--display);font-size:.58rem;font-weight:800;letter-spacing:.1em;color:#ffb3c1;background:rgba(120,10,30,.55);border:1px solid rgba(255,90,120,.5);padding:3px 8px;border-radius:999px}
.lib-cc{padding:2px 10px;border-radius:999px;background:rgba(10,5,22,.6);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:.72rem;font-weight:700;cursor:pointer;transition:border-color .2s,background .2s}
.lib-cc:hover{border-color:rgba(255,209,102,.7);background:rgba(255,209,102,.1)}
.lib-place{font-family:var(--number-font);font-size:.82rem;padding:1px 9px;border-radius:999px;color:#d9d3ea;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
.lib-place[data-p="1"]{color:#2a1c00;background:linear-gradient(135deg,#ffe28a,#f2b21c);border-color:#ffd166}
.lib-place[data-p="2"]{color:#1d2430;background:linear-gradient(135deg,#f1f5fa,#aab4c2);border-color:#dfe6ee}
.lib-place[data-p="3"]{color:#2b1405;background:linear-gradient(135deg,#f0b27a,#b8692f);border-color:#e0954f}
.lib-banner{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:18px;padding:16px 20px;border-radius:20px;background:linear-gradient(135deg,rgba(40,24,82,.85),rgba(14,8,30,.95));border:1px solid rgba(255,209,102,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 28px rgba(0,0,0,.45);animation:escFadeUp .4s ease-out backwards}
.lib-banner img{width:76px;height:52px;border-radius:10px;object-fit:cover;box-shadow:0 0 0 1px rgba(255,255,255,.25),0 6px 16px rgba(0,0,0,.5)}
.lib-banner-main{flex:1 1 200px;min-width:0}
.lib-banner-main h3{margin:0;font-family:var(--display);font-size:1.5rem;font-weight:800;letter-spacing:-.02em}
.lib-banner-main p{margin:3px 0 0;font-size:.85rem;color:var(--muted)}
.lib-banner-kpi{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 16px;border-radius:14px;background:rgba(10,5,22,.55);border:1px solid rgba(255,255,255,.1)}
.lib-banner-kpi b{font-family:var(--number-font);font-weight:400;font-size:1.6rem;color:var(--gold)}
.lib-banner-kpi small{font-family:var(--display);font-size:.5rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.lib-more{display:flex;justify-content:center;margin:6px 0 24px}
@media (max-width:900px) and (pointer:coarse){.lib-layout{grid-template-columns:1fr}.lib-panel{position:static}}
@media (prefers-reduced-motion:reduce){.lib-panel,.lib-row{animation:none}}
.lib-search{flex:1 1 260px;display:flex;align-items:center;gap:10px;padding:0 16px;border-radius:14px;background:var(--panel2-solid);border:1px solid var(--line);transition:border-color .2s,box-shadow .2s}
.lib-search:focus-within{border-color:rgba(255,209,102,.6);box-shadow:0 0 0 3px rgba(255,209,102,.12)}
.lib-search input{flex:1;min-width:0;background:transparent;border:none;outline:none;padding:12px 0;box-shadow:none}
.lib-select{width:150px;background:var(--panel2-solid);border:1px solid var(--line);padding:12px 16px;border-radius:14px;font-weight:600}
.lib-empty{display:grid;place-items:center;gap:6px;padding:60px 20px;border-radius:22px;border:1px dashed rgba(148,94,255,.3);background:var(--panel);text-align:center;color:var(--muted);animation:escFadeUp .5s ease-out backwards}
.lib-empty p{margin:0}

@media (max-width:700px) and (pointer:coarse) {
  .home-hero { padding: 40px 0 24px; }
  .home-grid { grid-template-columns: 1fr; }
  .home-action-btn { max-width: none; }
}

/* ===== EDLE DUNKLE TABS ===== */
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 0 0 8px;
  padding: 6px;
  background: linear-gradient(145deg, rgba(20, 10, 45, 0.95) 0%, rgba(10, 5, 22, 0.98) 100%);
  border: 1px solid rgba(94, 58, 168, 0.3);
  border-radius: 999px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.4);
}

.tabs button {
  background: transparent;
  border: 1px solid transparent;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 8px 20px;
  border-radius: 999px;
  color: var(--muted);
  transition: all 0.2s ease;
  /* Einheitliche Breite für alle Tabs, breit genug für "Semi-final 1" */
  width: 130px; 
  text-align: center;
  white-space: nowrap;
  /* overflow: hidden und text-overflow: ellipsis entfernt */
}

.tabs button:hover:not(.on) {
  background: rgba(255, 255, 255, 0.04);
  color: var(--ink);
}

.tabs button.on {
  background: linear-gradient(145deg, rgba(40, 24, 82, 0.95) 0%, rgba(20, 10, 45, 1) 100%);
  border-color: rgba(148, 94, 255, 0.4);
  color: #fff;
  font-weight: 800;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 4px 12px rgba(0,0,0,0.5),
    0 0 16px rgba(168, 85, 247, 0.15);
  text-shadow: 0 1px 3px rgba(0,0,0,0.5);
}

/* Ausnahme für die kleinen Steuerungs-Pillen (Points/NQ, Order/Placement) */
.tabs.tabs-small {
  padding: 3px !important;
  gap: 4px !important;
  height: 34px !important; /* Kompakter */
  box-sizing: border-box !important;
}
.tabs.tabs-small button {
  width: auto !important;
  padding: 0 16px !important;
  font-size: 0.82rem !important;
  height: 26px !important; /* Macht die Buttons exakt so hoch wie den Text in den Bubbles */
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  line-height: 1 !important;
}

/* Goldener Glow für das Grand Final */
.tabs button.final-tab {
  color: rgba(255, 209, 102, 0.7);
}
.tabs button.final-tab:hover:not(.on) {
  color: var(--gold);
  background: rgba(255, 209, 102, 0.05);
}
.tabs button.final-tab.on {
  background: linear-gradient(145deg, rgba(80, 50, 20, 0.9) 0%, rgba(40, 24, 82, 0.95) 100%);
  border-color: rgba(255, 209, 102, 0.5);
  color: var(--gold);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 4px 12px rgba(0,0,0,0.5),
    0 0 20px rgba(255, 209, 102, 0.2);
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.4);
}

/* Der Live-Button in der Tab-Leiste (falls verwendet) */
.tabs button.live-active {
  border: 1.5px solid var(--red) !important;
  background: linear-gradient(145deg, rgba(80, 15, 30, 0.8) 0%, rgba(30, 8, 16, 0.95) 100%) !important;
  color: #fff !important;
  box-shadow: 0 0 16px rgba(255, 77, 109, 0.4), inset 0 0 10px rgba(255, 77, 109, 0.2) !important;
}
.edle-slider {
  background: linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%) !important;
  border: 1px solid rgba(94,58,168,0.4) !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3) !important;
}
.tabs button.live-active {
  border: 2px solid var(--red) !important;
  background: linear-gradient(135deg, rgba(255,77,109,0.2) 0%, rgba(255,45,149,0.1) 100%) !important;
  color: #fff !important;
  box-shadow: 0 0 16px rgba(255,77,109,0.8), inset 0 0 10px rgba(255,77,109,0.4) !important;
  /* Animationen entfernt für Performance */
  position: relative;
  overflow: hidden;
}
/* ::after (der shine-Effekt) und die keyframes werden nicht mehr gebraucht */
.tabs button.final-tab{border-color:rgba(255,209,102,0.4);color:var(--gold);font-weight:700}
.tabs button.final-tab.on{
  background:linear-gradient(135deg, var(--gold) 0%, #ffae00 100%);
  color:var(--bg);border-color:transparent;
}

.list{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:12px}
@media (max-width:1300px) and (pointer:coarse){.list{grid-template-columns:1fr}}

.row{
  position:relative;overflow:hidden;
  display:grid;grid-template-columns:38px 1fr auto;gap:14px;
  /* NEU: Hellerer Verlauf (oben Lila, unten tiefes Schwarz-Blau) */
  background: linear-gradient(180deg, #26154a 0%, #130a27 50%, #0a0514 100%);
  /* NEU: Feine violette Kante, die sich abhebt */
  border: 1px solid rgba(148, 94, 255, 0.35);
  border-radius:var(--r-md);padding:12px 14px;align-items:center;
  animation: fadeUp 0.25s ease-out backwards;
  transition: border-color 0.2s ease-out, box-shadow 0.2s ease-out, transform 0.2s ease-out;
  /* Stärkerer Glanz oben, tieferer Schatten unten */
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12), 
    inset 0 -2px 4px rgba(0,0,0,0.6),
    0 6px 16px rgba(0,0,0,0.5);
}
.row:hover{
  border-color: rgba(168, 85, 247, 0.7);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15), 
    inset 0 -2px 4px rgba(0,0,0,0.6),
    0 10px 30px rgba(0,0,0,0.6),
    0 0 24px rgba(168, 85, 247, 0.15); /* Glow beim Hovern */
  transform: translateY(-2px);
}
.row::before {
  content: "";position: absolute;left: 0;top: 0;bottom: 0;width: 240px;
  background-image: var(--flag-url);
  background-size: cover;background-position: center;
  opacity: 0.85;
  mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%);
  pointer-events: none;z-index: 0;
}
.row > * { position: relative; z-index: 1; }
.cc-code{
  position: absolute;top: 50%;left: 54px;transform: translateY(-50%);
  font-family: var(--display);font-size: 0.6rem;font-weight: 800;
  background: rgba(5,3,15,0.85);color: var(--ink);
  width: 42px;padding: 3px 0;text-align: center;border-radius: 5px;
  border: 1px solid rgba(255,255,255,0.18);
  letter-spacing: 0.1em;z-index: 2;
}
@media (max-width:700px) and (pointer:coarse){ .row{grid-template-columns:1fr;gap:10px} .pl{justify-self:start!important} }

.no{
  font-family:var(--display);font-weight:700;font-size:0.78rem;
  color:var(--muted);background: rgba(5,3,15,0.55);
  border-radius:9px;width:38px;height:38px;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;border:1px solid rgba(255,255,255,0.08);flex-shrink:0;
  opacity:0.7;
  transition: color 0.15s, border-color 0.15s, background-color 0.15s, opacity 0.15s;
}
.no:hover{border-color:var(--gold);color:var(--gold);background:rgba(5,3,15,0.9);opacity:1}

.row-content{
  display:flex;flex-direction:column;gap:6px;min-width:0;
  align-items:flex-end;text-align:right;
  min-height: 48px;justify-content: center;
}
.meta{
  display:flex;align-items:center;justify-content:flex-end;gap:8px;
  text-shadow: 0 1px 3px rgba(0,0,0,0.95);
  font-family: var(--display);
  min-width: 0;max-width: 100%;flex-wrap: nowrap;padding-left: 90px;
}
.meta > span:first-child {
  font-size: clamp(0.68rem, calc(calc(1.35 * var(--vw)) - 0.15rem), 1.02rem);
  font-weight: 700;letter-spacing: -0.01em;line-height: 1.2;
  min-width: 0;flex-shrink: 1;
  white-space: normal;overflow: hidden;
  display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;
}
.meta b{ font-size: 1em;font-weight: 800;letter-spacing: -0.01em; }

/* ===== SONG-KACHEL: übersichtlichere Anordnung ===== */
/* Titel + Interpret linksbündig, zweizeilig; Wertungen als eigene Gruppe rechts */
.row-content { align-items: flex-start; text-align: left; }
.row .meta { justify-content: flex-start; padding-left: 96px; }
.row .meta > span:first-child {
  display: flex; flex-direction: column; gap: 2px;
  -webkit-line-clamp: unset; overflow: visible;
}
.row .meta-title {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  font-size: clamp(0.8rem, calc(calc(1.2 * var(--vw)) - 0.05rem), 1.08rem);
  font-weight: 800; letter-spacing: -0.01em; line-height: 1.15;
}
.row .meta-artist {
  display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: clamp(0.68rem, calc(calc(0.95 * var(--vw)) - 0.05rem), 0.85rem);
  font-weight: 600; color: rgba(255,255,255,0.62); letter-spacing: 0.01em;
}
.row-right {
  padding: 6px 8px 6px 10px;
  background: rgba(5, 3, 15, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
}
.row-right .avg { box-sizing: border-box; flex: none; width: 42px; min-width: 42px; padding-left: 6px; border-left: 1px solid rgba(255,255,255,0.1); text-align: center; }
.row-right .avg b { font-size: 1.1rem; white-space: nowrap; font-variant-numeric: tabular-nums; }

/* Schmalere Song-Kacheln */
.row { padding: 7px 12px; gap: 12px; }
.row-content { min-height: 40px; }
.row .no { width: 34px; height: 34px; }
.row-right { padding: 4px 8px 4px 8px; gap: 8px !important; }
.aq-check {
  width: 30px; height: 30px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 1rem; font-weight: 900; line-height: 1; color: #03170f;
  background: linear-gradient(135deg, #6ee7b7 0%, #34d399 55%, #059669 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 0 14px rgba(52,211,153,0.55), 0 2px 6px rgba(0,0,0,0.4);
  text-shadow: 0 1px 0 rgba(255,255,255,0.35);
}
/* Ländercode: feste Breite 42px ab x=54 -> Chips ab x=99. Titel beginnt in der 2. Spalte (ab x=62): Abstand = Chip-Ende (99 + n*18 - 2) + 3 - 62 */
.row .meta-title { -webkit-line-clamp: 1; }
.nq-chip {
  width: 21px; height: 26px; border-radius: 999px;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--display); font-size: 0.6rem; font-weight: 900; line-height: 1;
  border: 1.5px solid rgba(255,255,255,0.4);
  box-shadow: 0 1px 4px rgba(0,0,0,0.7), 0 0 8px rgba(0,0,0,0.35);
  text-shadow: 0 1px 1px rgba(0,0,0,0.35);
  flex-shrink: 0;
}
.nq-chip-empty { visibility: hidden; }

.flag{
  width:22px;height:15px;object-fit:cover;border-radius:3px;
  box-shadow:0 0 0 1px rgba(255,255,255,.22);
  vertical-align:middle;display:inline-block;flex-shrink:0;
}
.stats{ display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
.tiles{display:flex;gap:4px}

.tile{
  width:46px;height:50px;border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  border:2.5px solid #4b5563;
  padding:0;line-height:1;font-family:inherit;
  overflow:hidden;cursor:pointer;
  transition: transform 0.15s ease-out, box-shadow 0.15s ease-out;
  flex-shrink: 0;position:relative;
}
.tile:not(.empty):not(.readonly):hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,0.35)}
.tile:not(.empty):not(.readonly):active{transform:scale(0.95)}
.tile.readonly{cursor:default;pointer-events:none}
.tile-header-letter {
  width: 46px;height: 30px;
  display: flex;align-items: center;justify-content: center;
  font-family: var(--display);font-weight: 800;font-size: 0.92rem;
  color: var(--ink);
  background: linear-gradient(145deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%);
  border: 1.5px solid rgba(148,94,255,0.45);
  border-radius: 8px;letter-spacing: 0.06em;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.08),
    inset 0 -2px 4px rgba(0,0,0,0.35),
    0 2px 6px rgba(0,0,0,0.35);
  position: relative;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  cursor: default;
}
.tile-header-letter::before {
  content: "";
  position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px;
  background: linear-gradient(90deg, transparent, var(--violet), transparent);
  border-radius: 2px; opacity: 0.7;
}
.tile-header-letter:hover {
  transform: translateY(-1px);
  border-color: var(--gold);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.12),
    inset 0 -2px 4px rgba(0,0,0,0.35),
    0 4px 12px rgba(255,209,102,0.25);
}
.tile-header-letter.tile-header-me {
  color: var(--gold);
  border-color: var(--gold);
  background: linear-gradient(145deg, rgba(255,209,102,0.18) 0%, rgba(30,18,60,0.95) 100%);
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 0 12px rgba(255,209,102,0.35),
    0 2px 6px rgba(0,0,0,0.35);
}
.tile-header-letter.tile-header-me::before {
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 1;
}
.tile-value {
  font-family: var(--number-font);font-size: 1.5rem;font-weight: 400;
  letter-spacing: 0.02em;line-height: 1;margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-style: normal;
}
.tile.nq-tip-tile .tile-value {
  font-family: var(--display);font-size: 0.95rem;font-weight: 800;letter-spacing: 0.04em;
}
.tile.empty{background:var(--panel2-solid);color:var(--muted)}
.tile.aq-tile{
  background: linear-gradient(180deg, #1e40af 0%, #1e3a8a 50%, #0f1c4a 100%) !important;
  color: #dbeafe !important;
  border: 1.5px solid rgba(96, 165, 250, 0.7) !important;
  cursor: default;
  pointer-events: none;
  box-shadow: 
    inset 0 1px 0 rgba(147, 197, 253, 0.35),
    inset 0 -2px 4px rgba(0, 0, 0, 0.5),
    0 3px 10px rgba(0, 0, 0, 0.4),
    0 0 14px rgba(59, 130, 246, 0.35);
  text-shadow: 0 0 8px rgba(147, 197, 253, 0.6);
}
.tile.aq-tile .tile-value {
  font-family: var(--display);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}
.tile.me{
  border-color: var(--gold);
  box-shadow: 
    0 0 14px rgba(255,209,102,0.55),
    0 3px 10px rgba(0,0,0,0.4),
    inset 0 1px 0 rgba(255,255,255,0.45),
    inset 0 -2px 5px rgba(0,0,0,0.2);
}
.tile.tip-hidden { opacity: 0; pointer-events: none; transform: scale(0.92); transition: opacity 0.15s ease, transform 0.15s ease; }
.row:hover .tile.tip-hidden { opacity: 1; pointer-events: auto; transform: scale(1); }
.tile.tip-permanently-hidden { opacity: 0; pointer-events: none; transform: scale(0.92); }

.avg{display:flex;flex-direction:column;align-items:center;gap:0;min-width:46px}
.avg b{font-family:var(--display);font-size:1.1rem;font-weight:800;color:var(--cyan)}
.avg small{font-size:0.55rem;color:var(--muted-dim);letter-spacing:.1em;font-weight:700;font-family:var(--display)}

.pl{ display:flex;flex-direction:column;align-items:center;gap:3px;justify-self:end; }
.pl input{
  width: 46px;height: 50px;text-align: center;
  font-family: var(--number-font);font-size: 1.5rem;font-weight: 400;
  color: var(--gold);
  /* Edler Verlauf: dunkles Gold-Braun oben → fast schwarz unten */
  background: linear-gradient(180deg, #2b1e0a 0%, #1a1106 50%, #0a0702 100%);
  /* Dünnere, edlere Gold-Border */
  border: 1.5px solid rgba(255, 209, 102, 0.55);
  border-radius: 12px;padding: 0;
  transition: box-shadow 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
  letter-spacing: 0.02em;
  /* Glas-Look: Highlight oben + Schatten unten */
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.15),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 3px 10px rgba(0, 0, 0, 0.5),
    0 0 14px rgba(255, 209, 102, 0.08);
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.35);
}

.pl input:hover:not(:disabled):not(:focus) {
  border-color: rgba(255, 209, 102, 0.85);
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.2),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 4px 12px rgba(0, 0, 0, 0.5),
    0 0 18px rgba(255, 209, 102, 0.18);
}

.pl input:focus {
  outline: none;
  border-color: #fff6cc;
  box-shadow: 
    inset 0 1px 0 rgba(255, 230, 150, 0.25),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 0 20px rgba(255, 209, 102, 0.55),
    0 0 40px rgba(255, 209, 102, 0.25);
  transform: scale(1.03);
}

.pl input.dup {
  border-color: var(--red);
  color: #ffb3c1;
  box-shadow: 
    inset 0 1px 0 rgba(255, 200, 200, 0.15),
    inset 0 -2px 4px rgba(0, 0, 0, 0.7),
    0 0 16px rgba(255, 77, 109, 0.4);
}
.pl small{
  font-size: 0.55rem;
  color: var(--gold);
  font-weight: 800;
  letter-spacing: .12em;
  font-family: var(--display);
  text-shadow: 0 0 6px rgba(255,209,102,0.35);
  opacity: 0.85;
}

.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}

table{width:100%;border-collapse:separate;border-spacing:0;}
th,td{padding:4px 4px;text-align:left;border-bottom:1px solid var(--line);vertical-align:middle}
.battle-table th:first-child {
  width: 180px !important;min-width: 180px !important;max-width: 180px !important;
  display: table-cell !important;
}
th{
  color:var(--muted);font-weight:600;font-size:.78rem;
  letter-spacing:0.05em;text-transform:uppercase;
  background:rgba(0,0,0,0.2);
  position: sticky;top: 0;z-index: 1;
}
tbody tr{transition:background 0.1s ease}
tbody tr:hover{background:rgba(255,45,149,0.05)}
tbody tr:last-child td{border-bottom:none}
.tw{
  overflow-x:auto;background:var(--panel);
  border:1px solid var(--line);border-radius:var(--r-lg);
  padding:8px 12px;box-shadow:var(--shadow-panel);
}
td.c,th.c{text-align:center}
.cell{
  display:inline-block;min-width:34px;padding:4px 8px;
  border-radius:9px;font-family:var(--number-font);
  font-size:1.05rem;text-align:center;font-weight:400;letter-spacing:0.02em;
}
td input[type=number]{width:70px}
.dup{border-color:var(--red);color:#ffb3c1}

.seg{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
.seg button{font-size:0.85rem}
.seg button.on{
  background:linear-gradient(135deg, var(--pink) 0%, var(--violet) 100%);
  border-color:transparent;font-weight:700;color:#fff;
}

.autofinal{
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: linear-gradient(135deg, #6ee7b7 0%, #34d399 55%, #059669 100%);
  color: #03170f;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 0.8rem;
  font-weight: 900;
  margin-left: 6px;
  white-space: nowrap;
  flex-shrink: 0;
  letter-spacing: 0.08em;
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    0 0 12px rgba(52, 211, 153, 0.6),
    0 2px 4px rgba(0, 0, 0, 0.4);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
}
.autofinal::before {
  content: none;
  font-size: 0.7rem;
  color: #0b1220;
  opacity: 0.9;
}

dialog{
  background: 
    radial-gradient(circle at 20% 0%, rgba(168, 85, 247, 0.15), transparent 60%),
    radial-gradient(circle at 80% 100%, rgba(255, 45, 149, 0.08), transparent 60%),
    linear-gradient(165deg, #1e1136 0%, #120a24 100%);
  color: var(--ink);
  border: 1px solid rgba(148, 94, 255, 0.45);
  border-radius: var(--r-xl);
  padding: 32px;
  width: min(480px, calc(94 * var(--vw)));
  animation: dialogEnter 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  box-shadow: 
    0 24px 60px rgba(0,0,0,0.8),
    0 0 0 1px rgba(255,209,102,0.08),
    0 0 40px rgba(168, 85, 247, 0.15),
    inset 0 1px 0 rgba(255,255,255,0.08);
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  max-height: 90vh;
  overflow-y: auto;
}

dialog::-webkit-scrollbar { width: 8px; }
dialog::-webkit-scrollbar-track { background: transparent; }
dialog::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--violet), var(--pink));
  border-radius: 12px;
  border: 2px solid transparent;
}

dialog.wide { width: min(560px, calc(94 * var(--vw))); }

dialog::backdrop {
  background: radial-gradient(circle at 50% 50%, rgba(22, 13, 46, 0.6), rgba(3, 1, 10, 0.92));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn { from{opacity:0} to{opacity:1} }

@keyframes dialogEnter {
  0% { 
    opacity: 0; 
    transform: translate(-50%, -45%) scale(0.95); 
  }
  100% { 
    opacity: 1; 
    transform: translate(-50%, -50%) scale(1); 
  }
}

dialog h2, dialog h3 {
  font-family: var(--display);
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #fff 0%, var(--gold) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}

dialog label{
  display:flex;flex-direction:column;gap:6px;
  margin-bottom:14px;color:var(--muted);
  font-size:.86rem;font-weight:600;letter-spacing:0.02em;
}
dialog input,dialog select{width:100%}

dialog .actions {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(148, 94, 255, 0.2);
}

.preset-grid{display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;margin:14px 0 18px}
.preset-btn{
  background:var(--panel2-solid);border:1px solid var(--line);
  border-radius:var(--r-md);padding:14px;
  font-family:var(--display);font-weight:700;color:var(--ink);
  cursor:pointer;text-align:center;font-size:1.05rem;
  transition:all 0.15s ease;
}
.preset-btn:hover{border-color:var(--pink);background:rgba(255,45,149,.1)}

.empty{color:var(--muted);padding:24px 0;text-align:center;font-style:italic}
.sm-group{display:flex;gap:4px;margin-left:auto;flex-shrink:0}
.prow{display:flex;gap:6px;align-items:center;border-bottom:1px solid var(--line)}
.prow:last-child{border-bottom:none}
.pbtn{
  flex:1;display:flex;gap:12px;align-items:center;text-align:left;
  background:transparent;border:0;padding:11px 6px;font-size:0.95rem;
  border-radius:0;transition:background 0.15s ease;
}
.pbtn:hover{background:rgba(255,45,149,0.08)}
.pbtn small{color:var(--muted)}
#plist{max-height:55vh;overflow:auto;margin:12px 0;padding-right:8px;}

.search-dropdown-container { position: relative; width: 100%; }
.search-dropdown-results {
  position: absolute;top: 100%;left: 0;right: 0;
  max-height: 220px;overflow-y: auto;
  background: var(--panel-solid);
  border: 1px solid var(--line-strong);
  border-radius: 14px;z-index: 9999;margin-top: 6px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.7);
  display: none;animation: popIn 0.15s ease;
}
.search-dropdown-results.active { display: block; }
.search-dropdown-item {
  padding: 10px 16px;display: flex;align-items: center;gap: 10px;
  cursor: pointer;font-size: 0.92rem;
  transition: background 0.1s ease;
  border-bottom:1px solid rgba(50,25,95,0.4);
}
.search-dropdown-item:last-child{border-bottom:none}
.search-dropdown-item:hover {
  background: linear-gradient(90deg, rgba(255,45,149,0.15) 0%, rgba(168,85,247,0.1) 100%);
  color: var(--gold);
}

.ov-grid-side{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:20px;margin-top:16px}
@media (max-width:1200px) and (pointer:coarse){.ov-grid-side{grid-template-columns:1fr}}
.ov-column{
  background: linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%);
  border:1px solid rgba(94,58,168,0.3);
  border-radius:var(--r-lg);padding:16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03);
}
.ov-col-title{
  font-family:var(--display);font-weight:800;font-size:1.05rem;
  background:linear-gradient(135deg, rgba(255,45,149,0.1) 0%, rgba(168,85,247,0.05) 100%);
  border:1px solid rgba(168,85,247,0.2);border-radius:12px;padding:10px;
  text-align:center;margin-bottom:16px;color:var(--ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
}
.ov-row-item{display:flex;align-items:center;gap:12px;margin-bottom:6px;}
.ov-pts{display:flex;gap:3px;flex-shrink:0;}
.ov-pt{
  width:30px;height:30px;display:grid;place-items:center;
  font-family:var(--number-font);font-size:0.95rem;
  border-radius:8px;background: rgba(5,3,15,0.6);
  border:1px solid rgba(94,58,168,0.2);
  letter-spacing:0.02em;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.4);
}
.ov-pill {
  background: linear-gradient(90deg, rgba(34,19,66,0.8) 0%, rgba(22,13,46,0.9) 100%) !important;
  border: 1px solid rgba(94,58,168,0.3) !important;
}
.ov-pt.none{color:var(--muted);opacity:0.4}
.ov-pill{
  flex:1;height:30px;border-radius:8px;
  background:var(--panel2-solid);border:1px solid var(--line);
  color:var(--ink);display:flex;align-items:center;
  padding:0 9px;font:700 0.75rem var(--display);
  overflow:hidden;min-width:0;gap:6px;max-width:340px;
}
.ov-pill .song-info{display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;min-width:0}
.ov-pill .song-info span{overflow:hidden;text-overflow:ellipsis;font-size:0.68rem;font-weight:500;color:var(--muted);font-family:var(--body)}
.ov-pill .song-info b{font-size:0.72rem;color:var(--ink);font-weight:700;font-family:var(--display)}
.ov-pill.out{opacity:1;filter:grayscale(0.7)}
.ov-pill .flag{width:16px;height:11px;object-fit:cover;border-radius:2px;flex-shrink:0;}
.ov-place{width:32px;text-align:center;font-weight:800;color:var(--gold);font-size:0.82rem;font-family:var(--display);flex-shrink:0;}

`+Ka;function Za(){const r=document.getElementById("esc-global-styles");r&&r.remove();const g=document.createElement("style");g.id="esc-global-styles",g.textContent=Qa,document.head.appendChild(g)}Za();Ga();const wr=["#e0233c","#e0233c","#ec5a4a","#f28d80","#f8bfb5","#f5f5f5","#d0ebdc","#a4dcb6","#62c68a","#1aa85e","#ffd166","#ffd166","#a855f7"],en=r=>{const g=de=>[1,3,5].map(ne=>parseInt(de.slice(ne,ne+2),16)),z=Math.max(1,Math.min(12,r)),T=Math.floor(z),P=Math.min(12,T+1),O=z-T,J=g(wr[T]),re=g(wr[P]);return{rgb:J.map((de,ne)=>Math.round(de+(re[ne]-de)*O)).join(","),deg:Math.round(Math.min(r/10,1)*360),over:r>10?Math.round(Math.min((r-10)/2,1)*360):0}},vr=({avg:r})=>{if(r==null)return e.jsx("div",{className:"avg avg-ring",title:"Noch kein Durchschnitt",children:e.jsx("div",{style:{width:40,height:40,borderRadius:"50%",boxSizing:"border-box",border:"2px dashed rgba(148,94,255,0.28)",display:"grid",placeItems:"center",color:"var(--muted-dim)",fontFamily:"var(--number-font)",fontSize:"0.95rem"},children:"–"})});const g=Vt(r),{rgb:z,deg:T,over:P}=en(r),O=e.jsx("div",{style:{width:40,height:40,borderRadius:"50%",padding:3,boxSizing:"border-box",flexShrink:0,"--hc-deg":T+"deg",background:`conic-gradient(from 0deg, rgb(${z}) 0deg var(--hc-deg), rgba(255,255,255,0.12) var(--hc-deg) 360deg)`,animation:"hcRing 1.1s cubic-bezier(.3,.8,.3,1) .15s backwards",boxShadow:`0 0 12px rgba(${z},0.35), 0 3px 8px rgba(0,0,0,0.5)`},children:e.jsx("div",{style:{width:"100%",height:"100%",borderRadius:"50%",display:"grid",placeItems:"center",background:"radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 80%)",boxShadow:"inset 0 2px 6px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)"},children:e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:g.length>=4?"0.74rem":"1.02rem",lineHeight:1,color:`rgb(${z})`,textShadow:`0 0 8px rgba(${z},0.5), 0 1px 3px rgba(0,0,0,0.7)`},children:g})})});return e.jsx("div",{className:"avg avg-ring",title:"Ø "+r.toFixed(2),children:P>0?e.jsx("div",{style:{width:46,height:46,borderRadius:"50%",padding:3,boxSizing:"border-box","--hc-deg":P+"deg",background:"conic-gradient(from 0deg, #c084fc 0deg var(--hc-deg), rgba(255,255,255,0.1) var(--hc-deg) 360deg)",animation:"hcRing 1.1s cubic-bezier(.3,.8,.3,1) .15s backwards",boxShadow:"0 0 14px rgba(168,85,247,0.55)"},children:O}):O})};function tn(){I.useEffect(()=>{const t=document.getElementById("battle-table-css");t&&t.remove();const a=document.createElement("style");a.id="battle-table-css-"+Date.now(),a.textContent=Nr,document.head.appendChild(a)},[]);const[r,g]=I.useState(Ea),[z,T]=I.useState(()=>localStorage.getItem(er)||null),[P,O]=I.useState(!1),[J,re]=I.useState(()=>localStorage.getItem("esc-admin-view-off")==="true"),[W,de]=I.useState(null),ne=!!W&&P&&!J,[ee,ue]=I.useState(1),[b,Z]=I.useState({view:"home",yearId:null,tab:"sf1",subTab:"points",sortMode:"order",ovSubTab:"semis",sbShow:"final",sbSort:"ratings",editMode:!1,q:"",libYear:"",compareCc:null,enter:!1}),[ce,Te]=I.useState({open:!1,mode:null,payload:null}),[qe,$]=I.useState([]),[fe,le]=I.useState(mt),[De,se]=I.useState(!1);I.useEffect(()=>{if(b.view!=="map"||fe)return;let t=!0;return Ua().then(a=>{t&&(a?(se(!1),le(a)):se(!0))}),()=>{t=!1}},[b.view,fe]);const ke=!1;I.useEffect(()=>(document.body.classList.toggle("gold-edition",ke),()=>{document.body.classList.remove("gold-edition")}),[ke]);const[_e,We]=I.useState(!1);I.useEffect(()=>{let t=!1;const a=()=>{t=!1;const l=document.querySelector(".year-host-bubble");We(!!l&&l.getBoundingClientRect().bottom<12)},n=()=>{t||(t=!0,requestAnimationFrame(a))};window.addEventListener("scroll",n,{passive:!0,capture:!0}),window.addEventListener("resize",n);const i=requestAnimationFrame(n);return()=>{cancelAnimationFrame(i),window.removeEventListener("scroll",n,{capture:!0}),window.removeEventListener("resize",n)}},[b.yearId,b.view,b.tab]);const[ae,he]=I.useState({}),Ee=!!r.autoHardReset,Ae=I.useRef({}),ve=I.useRef(null),Le=I.useRef(!1),rt=I.useRef(null),ut=I.useRef(null),vt=I.useRef(r.ratings),at=I.useRef(r.pred);I.useRef(null);const dt=I.useRef(null);dt.current=null,I.useEffect(()=>{const t=a=>{if(!dt.current||a.ctrlKey||a.metaKey||a.altKey)return;const n=a.target;n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable)||dt.current(a)};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[]);const Re=I.useCallback(t=>r.years.find(a=>a.id===t)||null,[r.years]),[lt,me]=I.useState(!1),Fe=I.useRef([]);Fe.current=r.years,I.useEffect(()=>{const t=["sf1","sf2","final","overview","battle","sb","stats"],a=()=>{const j=window.location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(m=>{try{return decodeURIComponent(m)}catch{return m}});return j.length?["library","stats","map"].includes(j[0])?{view:j[0]}:{view:"year",yearId:/_/.test(j[0])?j[0]:j[0]+"_main",tab:t.includes(j[1])?j[1]:null}:{view:"home"}},n=j=>{const m=j.view==="year"?Fe.current.find(u=>u.id===j.yearId):null;return j.view==="year"&&!m?!1:(Z(u=>{if(j.view!=="year")return u.view===j.view&&!u.yearId||u.view===j.view&&j.view!=="home"?u:{...u,view:j.view,yearId:null,enter:!1};const R=j.tab||(m.shows.sf1?"sf1":m.shows.sf2?"sf2":m.shows.final?"final":"overview");return u.view==="year"&&u.yearId===j.yearId?u.tab===R?u:{...u,tab:R}:{...u,view:"year",yearId:j.yearId,tab:R,subTab:"points",sortMode:"order",ovSubTab:"semis",enter:!1}}),!0)};let i=a();const l=()=>{i&&n(i)&&(i=null,me(!0))};l();const y=setTimeout(()=>{i=null,me(!0)},5e3),p=setInterval(()=>{i?l():clearInterval(p)},300),N=()=>{i=null,me(!0),n(a())};return window.addEventListener("popstate",N),()=>{clearTimeout(y),clearInterval(p),window.removeEventListener("popstate",N)}},[]),I.useEffect(()=>{if(!lt)return;let t="#/";b.view==="year"&&b.yearId?t="#/"+b.yearId.replace(/_main$/,"")+(b.tab?"/"+b.tab:""):["library","stats","map"].includes(b.view)&&(t="#/"+b.view);const a=window.location.hash;if(!(a===t||t==="#/"&&!a))try{const n=window.location.pathname+window.location.search+t;a&&t.startsWith(a+"/")?window.history.replaceState(null,"",n):window.history.pushState(null,"",n)}catch{}},[lt,b.view,b.yearId,b.tab]);const ie=I.useCallback(t=>r.songs.find(a=>a.id===t)||null,[r.songs]),je=I.useCallback(t=>{const a=r.jury.find(n=>n.id===t);return a?a.name:t},[r.jury]),Nt=I.useCallback(t=>{for(const a of r.years)for(const n in a.shows){const i=a.shows[n].find(l=>l.id===t);if(i)return i}return null},[r.years]),Xe=I.useCallback(t=>t?t.songId&&r.ratings[t.songId]?r.ratings[t.songId]:r.ratings[t.id]?r.ratings[t.id]:{}:{},[r.ratings]),ct=I.useCallback(t=>{if(!t)return{};const a=r.qualPred[t.id]||{};for(const n of r.years){if(+n.year<2027||!(n.shows.sf1&&n.shows.sf1.some(p=>p.id===t.id)||n.shows.sf2&&n.shows.sf2.some(p=>p.id===t.id)))continue;const l=r.pred[t.id];if(!l)return a;const y={...a};for(const p in l)l[p]>0&&(y[p]=l[p]<=10);return y}return a},[r.qualPred,r.years,r.pred]),Ze=I.useCallback(t=>t?!!(r.boycotted&&r.boycotted[t]):!1,[r.boycotted]),He=I.useCallback((t,a)=>{const n=Date.now()+Math.random();$(i=>[...i,{id:n,msg:t,type:a||""}]),setTimeout(()=>{$(i=>i.filter(l=>l.id!==n))},2600)},[]),Y=I.useCallback((t,a={})=>{Te({open:!0,mode:t,payload:a})},[]),ye=I.useCallback(()=>{Te({open:!1,mode:null,payload:null})},[]);I.useEffect(()=>{const t=ut.current;if(t){if(ce.open&&!t.open){const a=window.scrollY;try{t.showModal()}catch{}requestAnimationFrame(()=>{window.scrollTo({top:a,left:0,behavior:"instant"})}),document.body.style.overflow="hidden"}if(!ce.open&&t.open){try{t.close()}catch{}document.body.style.overflow=""}}},[ce.open]);const nt=I.useCallback(t=>{const a=ve.current;if(!a)return;const n=$t(mr(t)),i={};for(const l in n)n[l]!==Ae.current[l]&&(i[l]=n[l]);for(const l in Ae.current)l in n||(i[l]=null);Object.keys(i).length&&(Ae.current=n,window.__isPushing=!0,a.update(i).catch(l=>console.warn("Firebase push error:",l)).finally(()=>{setTimeout(()=>{window.__isPushing=!1},500)}))},[]);I.useCallback((t,a)=>{const n=ve.current;n&&(a==null?(n.child(t).remove().catch(()=>{}),delete Ae.current[t]):(n.child(t).set(a).catch(()=>{}),Ae.current[t]=a))},[]);const Ue=I.useCallback(t=>{if(W){try{localStorage.setItem(xt,JSON.stringify(t))}catch{}nt(t)}},[nt,W]),oe=I.useCallback(t=>{if(!W){He("Bitte einloggen, um Änderungen vorzunehmen!","error");return}g(a=>{const n=typeof t=="function"?t(a):{...a,...t};return Ue(n),n})},[Ue,W,He]),Ke=I.useRef({}),$e=I.useRef(null),yt=I.useCallback((t,a,n)=>{const i=a.key,l=n?null:a.val(),y=t==="ratings"?"ratings":t==="pred"?"pred":t==="qualPred"?"qualPred":null;y&&(window.__isPushing||(Ke.current[y]||(Ke.current[y]={}),Ke.current[y][i]={val:l,removed:n},$e.current&&clearTimeout($e.current),$e.current=setTimeout(()=>{const p=Ke.current;Ke.current={},g(N=>{let j=N,m=!1;for(const u in p){const F={...N[u]||{}};let X=!1;for(const _ in p[u]){const{val:L,removed:U}=p[u][_],K=F[_];if(!(U&&K===void 0)&&!(!U&&L==null&&K===void 0)){if(!U&&L&&typeof L=="object"&&K){let s=!1;for(const d in L)if(K[d]!==L[d]){s=!0;break}if(!s)continue}!U&&typeof L!="object"&&K===L||(U||L===null||L===void 0?delete F[_]:typeof L=="object"?F[_]=Object.assign({},K||{},L):F[_]=L,X=!0)}}X&&(m||(j={...N},m=!0),j[u]=F)}if(!m)return N;try{localStorage.setItem(xt,JSON.stringify(j))}catch{}return j})},30)))},[]);I.useEffect(()=>()=>{$e.current&&clearTimeout($e.current)},[]);const kt=I.useCallback(t=>{if(!window.firebase||ve.current)return;const a=window.firebase.database().ref();ve.current=a,a.once("value").then(n=>{const i=n.val();if(!i){if(t===!0){const p=or();Ae.current=$t(mr(p)),a.update(Ae.current).catch(()=>{})}return}const l=$t(i),y=Fa(i);g(y),Ae.current=l;try{localStorage.setItem(xt,JSON.stringify(y))}catch{}}).catch(n=>{console.warn("Firebase pull Fehler:",n)}),["ratings","pred","qualPred"].forEach(n=>{a.child(n).on("child_added",i=>yt(n,i,!1)),a.child(n).on("child_changed",i=>yt(n,i,!1)),a.child(n).on("child_removed",i=>yt(n,i,!0))}),a.child("years").on("value",n=>{if(window.__isPushing)return;const i=n.val();i&&g(l=>{const y=[];for(const N in i){const j=i[N],m={};if(j.shows)for(const u in j.shows){const R=j.shows[u]||{},F=[];for(const X in R){const _=R[X];F.push({id:X,songId:_.songId,place:_.place,customNo:_.n,dq:_.dq,autoFinal:_.autoFinal})}nr(F),m[u]=F}y.push({id:N,year:+j.year||+N.split("_")[0],suffix:j.suffix||"",city:j.city,hostCc:j.hostCc,venue:j.venue,capacity:j.capacity,splitAfter:j.splitAfter,showDates:j.showDates||{},bgImage:j.bgImage,shows:m})}if(y.sort((N,j)=>j.year-N.year||j.id.localeCompare(N.id)),JSON.stringify(l.years)===JSON.stringify(y))return l;const p={...l,years:y};try{localStorage.setItem(xt,JSON.stringify(p))}catch{}return p})}),a.child("liveState").on("value",n=>{const i=n.val()||{};g(l=>{const y=JSON.stringify(l.liveState),p=JSON.stringify(i);if(y===p)return l;const N={...l,liveState:i};try{localStorage.setItem(xt,JSON.stringify(N))}catch{}return N})}),a.child("battleHidden").on("value",n=>{const i=!!n.val();g(l=>{if(l.battleHidden===i)return l;const y={...l,battleHidden:i};try{localStorage.setItem(xt,JSON.stringify(y))}catch{}return y})}),a.child("autoHardReset").on("value",n=>{const i=!!n.val();g(l=>{if(l.autoHardReset===i)return l;const y={...l,autoHardReset:i};try{localStorage.setItem(xt,JSON.stringify(y))}catch{}return y})}),a.child("livePredictionMode").on("value",n=>{const i=!!n.val();g(l=>{if(l.livePredictionMode===i)return l;const y={...l,livePredictionMode:i};try{localStorage.setItem(xt,JSON.stringify(y))}catch{}return y})}),a.child("boycotted").on("value",n=>{const i=n.val()||{};g(l=>{const y=JSON.stringify(l.boycotted||{}),p=JSON.stringify(i);if(y===p)return l;const N={...l,boycotted:i};try{localStorage.setItem(xt,JSON.stringify(N))}catch{}return N})})},[yt]);I.useEffect(()=>{if(!Le.current){if(Le.current=!0,!window.firebase){console.warn("Firebase SDK not loaded yet");return}try{window.firebase.apps.length||window.firebase.initializeApp(Ia),window.firebase.auth().onAuthStateChanged(t=>{if(t){const a=(t.email||"").toLowerCase();if(Zt.hasOwnProperty(a)){de(t);const n=Zt[a],i=n.id,l=!!n.isAdmin;T(i),O(l),localStorage.setItem(er,i),localStorage.setItem("esc-is-admin",l?"true":"false"),localStorage.setItem("esc-joined","true"),kt(!0)}else{window.firebase.auth().signOut().then(()=>{de(null),Y("alert",{title:"Zugriff verweigert",text:"Das Google-Konto ("+a+") ist nicht freigeschaltet!"})});return}}else de(null)})}catch(t){console.warn("Firebase Init Fehler:",t)}}},[]);const Mt=I.useCallback(()=>{if(!window.firebase)return;const t=new window.firebase.auth.GoogleAuthProvider;window.firebase.auth().signInWithPopup(t).then(a=>{const n=(a.user.email||"").toLowerCase();Zt.hasOwnProperty(n)?He("Willkommen, "+(a.user.displayName||n)+"!","success"):(window.firebase.auth().signOut(),Y("alert",{title:"Zugriff verweigert",text:"Das Konto "+n+" ist nicht in der Whitelist."}))}).catch(a=>{Y("alert",{title:"Login Fehler",text:a.message})})},[Y,He]),Cr=I.useCallback(()=>{window.firebase&&window.firebase.auth().signOut().then(()=>{de(null)})},[]),Pt=I.useCallback(()=>{const t=r.jury.map(a=>(a.name.trim()[0]||"?").toUpperCase());return t.map((a,n)=>t.filter(l=>l===a).length>1?a+(n+1):a)},[r.jury]),Ir=I.useCallback(()=>{if(!b.yearId||!b.tab)return!1;const t=r.liveState[b.yearId];return t&&t.activeTab===b.tab},[b.yearId,b.tab,r.liveState]),qt=I.useCallback(()=>{if(!b.yearId)return 0;const t=r.liveState[b.yearId];return t&&t.index!==void 0?t.index:0},[b.yearId,r.liveState]);I.useEffect(()=>{if(!b.enter||!rt.current)return;const t=rt.current;t.classList.remove("enter"),t.offsetWidth,t.classList.add("enter"),Z(a=>({...a,enter:!1}))},[b.enter]),I.useEffect(()=>{const t=vt.current,a=at.current,n=[];for(const l in r.ratings)for(const y in r.ratings[l])(!t[l]||t[l][y]!==r.ratings[l][y])&&n.push("rating_"+l+"_"+y);for(const l in r.pred)for(const y in r.pred[l])(!a[l]||a[l][y]!==r.pred[l][y])&&n.push("pred_"+l+"_"+y);if(vt.current=r.ratings,at.current=r.pred,!n.length)return;const i=new Set(n);window.__flashTimer&&clearTimeout(window.__flashTimer),window.__flashTimer=setTimeout(()=>{document.querySelectorAll("[data-flash-key]").forEach(l=>{i.has(l.getAttribute("data-flash-key"))&&(l.classList.add("flash-update"),setTimeout(()=>l.classList.remove("flash-update"),1400))}),document.querySelectorAll("[data-live-flash-key]").forEach(l=>{i.has(l.getAttribute("data-live-flash-key"))&&(l.classList.add("live-box-flash"),setTimeout(()=>l.classList.remove("live-box-flash"),1400))})},100)},[r.ratings,r.pred]);const[,Tr]=I.useState(0);I.useEffect(()=>{const t=setInterval(()=>Tr(a=>a+1),6e4);return()=>clearInterval(t)},[]),I.useEffect(()=>{if(!window.firebase||!window.firebase.database||!W)return;const t=localStorage.getItem(er);if(!t)return;const a=window.firebase.database(),n=a.ref("presence"),i=n.child(t),l=a.ref(".info/connected");let y=null;const p=()=>{i.onDisconnect().remove().then(()=>{i.set({online:!0,time:Date.now(),photoURL:W.photoURL||null}).catch(()=>{})}).catch(()=>{})},N=_=>{_.val()===!0&&p()};l.on("value",N),y=setInterval(()=>{a.ref(".info/connected")&&l&&i.update({time:Date.now()}).catch(()=>{})},3e4);let j={};const m=()=>{const _=Date.now(),L={};Object.keys(j).forEach(U=>{const K=j[U];K&&(K.time&&_-K.time>=9e4||(L[U]={online:!0,photoURL:K.photoURL||null}))}),he(U=>JSON.stringify(U)===JSON.stringify(L)?U:L)},u=_=>{j=_.val()||{},m()};n.on("value",u);const R=setInterval(m,2e4),F=()=>{i.remove().catch(()=>{})};window.addEventListener("beforeunload",F),window.addEventListener("pagehide",F);const X=()=>{document.visibilityState==="visible"&&p()};return document.addEventListener("visibilitychange",X),()=>{l.off("value",N),n.off("value",u),document.removeEventListener("visibilitychange",X),window.removeEventListener("beforeunload",F),window.removeEventListener("pagehide",F),y&&clearInterval(y),clearInterval(R),i.remove().catch(()=>{})}},[W]);const Er=()=>{if(!W){He("Bitte einloggen!","error");return}oe(t=>({...t,battleHidden:!t.battleHidden}))},Fr=()=>{if(!b.yearId)return;if(!Re(b.yearId).shows[b.tab]){He("Live-Modus geht nur in einer Show!","error");return}oe(a=>{const n={...a,liveState:{...a.liveState}},i=n.liveState[b.yearId]||{activeTab:null,index:0};return i.activeTab===b.tab?n.liveState[b.yearId]={...i,activeTab:null}:(n.livePredictionMode=!1,n.liveState[b.yearId]={...i,activeTab:b.tab,index:0}),n})},Lr=t=>{if(!b.yearId)return;const a=qt();ue(t>a?1:-1),oe(n=>{const i={...n,liveState:{...n.liveState}};return i.liveState[b.yearId]={...i.liveState[b.yearId]||{activeTab:b.tab},index:parseInt(t)||0},i})},lr=()=>{if(!b.yearId)return;const t=Re(b.yearId),a=t.shows[b.tab]||[];if(!a.length)return;ue(1);const n=qt(),i=(n+1)%a.length;oe(l=>{const y={...l,liveState:{...l.liveState}};return y.liveState[b.yearId]={...y.liveState[b.yearId]||{activeTab:b.tab},index:i},y})},dr=()=>{if(!b.yearId)return;const t=Re(b.yearId),a=t.shows[b.tab]||[];if(!a.length)return;ue(-1);const n=qt(),i=(n-1+a.length)%a.length;oe(l=>{const y={...l,liveState:{...l.liveState}};return y.liveState[b.yearId]={...y.liveState[b.yearId]||{activeTab:b.tab},index:i},y})},Rr=(t,a)=>{oe(n=>{const i={...n,qualPred:{...n.qualPred}};return i.qualPred[t]={...i.qualPred[t]||{}},i.qualPred[t][a]===void 0?i.qualPred[t][a]=!1:delete i.qualPred[t][a],i})},jt=()=>Z(t=>({...t,yearId:null,view:"home",enter:!0})),Qt=t=>{const a=Re(t);window.scrollTo({top:0,left:0,behavior:"instant"}),Z(n=>({...n,yearId:t,view:"year",tab:a&&a.shows.sf1?"sf1":a&&a.shows.sf2?"sf2":a&&a.shows.final?"final":"overview",subTab:"points",sortMode:"order",ovSubTab:"semis",editMode:!1,enter:!0}))},Mr=()=>Z(t=>({...t,view:"library",enter:!0})),Pr=()=>Z(t=>({...t,view:"stats",enter:!0})),Ar=()=>Z(t=>({...t,view:"map",enter:!0})),Br=t=>{Y("confirm",{title:"Delete Song",text:"Delete from library?",onYes:()=>{oe(a=>({...a,songs:a.songs.filter(n=>n.id!==t)}))}})},ht=t=>Z(a=>({...a,tab:t,subTab:"points",sortMode:"order",ovSubTab:"semis",editMode:!1,enter:!1})),Or=()=>{const t=Re(b.yearId);Y("confirm",{title:"Contest löschen",text:"Willst du diesen kompletten Contest löschen?",onYes:()=>{oe(a=>({...a,years:a.years.filter(n=>n!==t)})),Z(a=>({...a,yearId:null,view:"home",enter:!0}))}})},Dr=t=>{const a=Re(b.yearId);a&&!a.shows[t]&&oe(n=>({...n,years:n.years.map(i=>{if(i.id!==b.yearId)return i;const l=fr[t]||25,y=[];for(let p=1;p<=l;p++)y.push({id:i.id+"-"+t+"-"+p});return{...i,shows:{...i.shows,[t]:y}}})}))},Wr=t=>{Y("confirm",{title:"Show entfernen",text:"Möchtest du "+Tt[t]+" wirklich entfernen? Alle Tipps und Einträge gehen verloren.",onYes:()=>{oe(a=>({...a,years:a.years.map(n=>{if(n.id!==b.yearId)return n;const i={...n.shows};return delete i[t],{...n,shows:i}})})),Z(a=>{const n=Re(b.yearId);if(!n)return a;const i=a.tab===t?n.shows.sf1?"sf1":n.shows.sf2?"sf2":n.shows.final?"final":"overview":a.tab,l=a.sbShow===t?n.shows.final?"final":Object.keys(n.shows).filter(y=>y!==t)[0]:a.sbShow;return{...a,tab:i,sbShow:l}})}})},Hr=(t,a)=>{a=+a,!(a<=0)&&oe(n=>({...n,years:n.years.map(i=>{if(i.id!==b.yearId)return i;const l=[...i.shows[t]||[]],y=l[a];return l[a]=l[a-1],l[a-1]=y,{...i,shows:{...i.shows,[t]:l}}})}))},qr=(t,a)=>{a=+a;const n=Re(b.yearId),i=n.shows[t]||[];a>=i.length-1||oe(l=>({...l,years:l.years.map(y=>{if(y.id!==b.yearId)return y;const p=[...y.shows[t]||[]],N=p[a];return p[a]=p[a+1],p[a+1]=N,{...y,shows:{...y.shows,[t]:p}}})}))},_r=t=>{oe(a=>({...a,years:a.years.map(n=>{if(n.id!==b.yearId)return n;const i=[...n.shows[t]||[]];return i.push({id:n.id+"-"+t+"-"+(i.length+1)}),{...n,shows:{...n.shows,[t]:i}}})}))},Yr=t=>{oe(a=>({...a,years:a.years.map(n=>{if(n.id!==b.yearId)return n;const i=[...n.shows[t]||[]];return i.length<=0?n:(i.pop(),{...n,shows:{...n.shows,[t]:i}})})}))},Gr=t=>{const a=Sr(t);oe(n=>({...n,years:n.years.map(i=>i.id===b.yearId?{...i,suffix:a}:i)}))},Jr=t=>{oe(a=>({...a,years:a.years.map(n=>{if(n.id!==b.yearId)return n;const i={...n.shows};for(const l of["sf1","sf2","final"]){if(!i[l]||t[l]===void 0)continue;const y=Math.max(1,parseInt(t[l])||1),p=[...i[l]];for(;p.length>y;)p.pop();for(;p.length<y;){let N=p.length+1;for(;p.some(j=>j.id===n.id+"-"+l+"-"+N);)N++;p.push({id:n.id+"-"+l+"-"+N})}i[l]=p}return{...n,shows:i}})}))},Kr=t=>{oe(a=>({...a,years:a.years.map(n=>{const i={};for(const l in n.shows)i[l]=n.shows[l].map(y=>y.id===t?{...y,dq:!y.dq}:y);return{...n,shows:i}})}))},Ur=(t,a,n)=>{oe(i=>({...i,years:i.years.map(l=>{const y={};for(const p in l.shows){const N=l.shows[p].map(j=>{if(j.id!==t)return j;const m={...j};return a===""||parseFloat(a)===Ht(j.id)?delete m.customNo:m.customNo=isNaN(parseFloat(a))?a:parseFloat(a),m.autoFinal=n,n&&delete m.place,m});nr(N),y[p]=N}return{...l,shows:y}})})),ye()},$r=t=>{const{artist:a,title:n,cc:i,year:l,editId:y,assign:p,boycotted:N}=t;!a||!n||!i||(oe(j=>{const m={...j,songs:[...j.songs],boycotted:{...j.boycotted||{}}};let u;if(y){const R=m.songs.findIndex(F=>F.id===y);R!==-1&&(m.songs[R]={...m.songs[R],artist:a,title:n,cc:i,year:l},u=y)}else u="s"+Date.now().toString(36),m.songs.push({id:u,cc:i,artist:a,title:n,year:l});return u&&(N?(m.boycotted[u]=!0,m.ratings[u]&&(m.ratings={...m.ratings},delete m.ratings[u])):delete m.boycotted[u]),p&&(m.years=m.years.map(R=>{const F={};for(const X in R.shows)F[X]=R.shows[X].map(_=>_.id===p?{..._,songId:u}:_);return{...R,shows:F}})),m}),p&&!N?(ye(),setTimeout(()=>Y("rating",{eId:p,jurId:z}),50)):ye())},Vr=t=>{const{year:a,suffix:n,city:i}=t,l=parseInt(a);if(!l)return;const y=l+(n?"_"+n.toLowerCase():"_main");if(Re(y))return;const p={};for(const N of["sf1","sf2","final"]){p[N]=[];for(let j=1;j<=fr[N];j++)p[N].push({id:y+"-"+N+"-"+j})}oe(N=>{const j={...N,years:[...N.years,{id:y,year:l,suffix:n,city:i||void 0,shows:p}]};return j.years.sort((m,u)=>u.year-m.year),j}),ye(),Z(N=>({...N,yearId:y,view:"year",tab:"sf1",subTab:"points",sortMode:"order",ovSubTab:"semis",enter:!0}))},Xr=(t,a)=>{oe(n=>({...n,years:n.years.map(i=>i.id===b.yearId?{...i,city:t||void 0,hostCc:a||void 0}:i)})),ye()},Qr=t=>{oe(a=>({...a,years:a.years.map(n=>n.id===b.yearId?{...n,showDates:t}:n)})),ye()},Zr=(t,a,n,i,l,y)=>{oe(p=>({...p,years:p.years.map(N=>{if(N.id!==b.yearId)return N;const j={...N};return j.city=t||void 0,j.hostCc=a||void 0,j.showDates=n,j.bgImage=i||void 0,j.venue=l||void 0,j.capacity=y||void 0,j})})),ye()};window.__saveSplitAfter=t=>{oe(a=>({...a,years:a.years.map(n=>{if(n.id!==b.yearId)return n;const i={...n.splitAfter||{}};for(const l of["sf1","sf2","final"]){const y=t[l];if(y===""||y===null||y===void 0){delete i[l];continue}const p=n.shows[l]||[],N=parseInt(y);if(isNaN(N)||p.length<2){delete i[l];continue}i[l]=Math.min(Math.max(N,1),p.length-1)}return{...n,splitAfter:i}})}))};const ea=t=>{const a={};t.forEach(n=>{const i=n.value.trim();i&&(a[n.dataset.jn]=i)}),oe(n=>({...n,jury:n.jury.map(i=>a[i.id]?{...i,name:a[i.id]}:i)})),ye()},ta=t=>{if(!W){He("Bitte einloggen!","error");return}try{const a=JSON.parse(t);oe(n=>{const i={...n};return a.jury&&(i.jury=a.jury),a.songs&&(i.songs=a.songs),a.years&&(i.years=a.years,i.years.sort((l,y)=>y.year-l.year||y.id.localeCompare(l.id))),a.ratings&&(i.ratings=a.ratings),a.pred&&(i.pred=a.pred),a.qualPred&&(i.qualPred=a.qualPred),a.liveState&&(i.liveState=a.liveState),i}),ye(),He("JSON aktualisiert!","success")}catch(a){Y("alert",{title:"Fehler",text:"Ungültiges JSON-Format: "+a.message})}},ra=t=>{oe(a=>{const n={...a},i={};n.jury.forEach(p=>i[p.id]=p),t.jury&&t.jury.forEach(p=>i[p.id]=p),n.jury=Object.values(i);const l={};n.songs.forEach(p=>l[p.id]=p),t.songs&&t.songs.forEach(p=>l[p.id]=p),n.songs=Object.values(l);const y={};return n.years.forEach(p=>y[p.id]=p),t.years&&t.years.forEach(p=>y[p.id]=p),n.years=Object.values(y).sort((p,N)=>N.year-p.year||N.id.localeCompare(p.id)),["ratings","pred","qualPred","liveState"].forEach(p=>{if(n[p]={...n[p]||{}},t[p])for(const N in t[p])t[p].hasOwnProperty(N)&&(n[p][N]=Object.assign({},n[p][N]||{},t[p][N]))}),n}),ye(),He("Daten erfolgreich importiert!","success")},aa=()=>{if(!W){He("Bitte einloggen!","error");return}const t=new Blob([JSON.stringify(r,null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(t),a.download="esc.json",a.click()},na=()=>{""+B(je(z));const t=Date.now(),a=Object.keys(ae).filter(p=>{const N=ae[p];return N?N.time?t-N.time<9e4:!0:!1}),n=a.length>0?e.jsxs("div",{className:"hd-pill",style:{display:"inline-flex",alignItems:"center",gap:10,background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",padding:"4px 12px 4px 8px",borderRadius:999,border:"1px solid rgba(148,94,255,0.35)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",marginRight:10,height:38},children:[e.jsx("span",{title:"Online",style:{display:"inline-block",width:8,height:8,borderRadius:"50%",background:"var(--green)",boxShadow:"0 0 8px var(--green), 0 0 14px rgba(74,222,128,0.5)",flexShrink:0}}),e.jsx("div",{style:{display:"inline-flex",alignItems:"center",paddingLeft:4},children:a.map((p,N)=>{const j=ae[p]&&ae[p].photoURL,m=je(p).charAt(0).toUpperCase();return e.jsxs("div",{title:je(p)+" · Online",style:{position:"relative",width:28,height:28,marginLeft:N===0?0:-8,zIndex:a.length-N,transition:"transform 0.15s ease"},onMouseEnter:u=>{u.currentTarget.style.transform="translateY(-2px)",u.currentTarget.style.zIndex=999},onMouseLeave:u=>{u.currentTarget.style.transform="translateY(0)",u.currentTarget.style.zIndex=a.length-N},children:[e.jsx("div",{style:{position:"absolute",inset:0,borderRadius:"50%",background:"linear-gradient(145deg, #ffd166 0%, #ffae00 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.78rem",fontWeight:900,fontFamily:"var(--display)",color:"#1d1d1d",border:"2px solid #0a0516",boxSizing:"border-box",boxShadow:"0 1px 4px rgba(0,0,0,0.5)"},children:m}),j&&e.jsx("img",{src:j,alt:je(p),style:{position:"absolute",inset:0,width:28,height:28,borderRadius:"50%",objectFit:"cover",border:"2px solid #0a0516",display:"block",zIndex:1,background:"var(--panel2-solid)",boxShadow:"0 1px 4px rgba(0,0,0,0.5)"},onError:u=>{u.target.style.display="none"}})]},p)})}),e.jsxs("span",{style:{fontFamily:"var(--display)",fontSize:"0.72rem",fontWeight:800,letterSpacing:"0.08em",color:"var(--violet)",textShadow:"0 0 8px rgba(168,85,247,0.4)",whiteSpace:"nowrap"},children:[a.length," online"]})]}):null,i={display:"inline-flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:999,fontWeight:700,fontSize:"0.78rem",letterSpacing:"0.01em",background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(148,94,255,0.35)",color:"var(--ink)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",cursor:"pointer",transition:"transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",height:38,boxSizing:"border-box"},l=W?e.jsxs("div",{className:"hd-pill",style:{display:"inline-flex",alignItems:"center",gap:10,background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",padding:"4px 6px 4px 14px",borderRadius:999,border:"1px solid rgba(148,94,255,0.35)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",height:38,boxSizing:"border-box"},children:[e.jsx("span",{style:{fontSize:"0.82rem",fontWeight:700,color:"#fff",textShadow:"0 1px 3px rgba(0,0,0,0.7)",whiteSpace:"nowrap"},children:B(W.displayName||W.email)}),e.jsx("button",{className:"ghost sm danger",onClick:Cr,style:{padding:"5px 12px",fontSize:"0.72rem",fontWeight:700,borderRadius:999,background:"rgba(255,77,109,0.1)",border:"1px solid rgba(255,77,109,0.35)",color:"#ffb3c1",cursor:"pointer",transition:"all 0.15s ease",margin:0},onMouseEnter:p=>{p.currentTarget.style.background="rgba(255,77,109,0.2)",p.currentTarget.style.borderColor="rgba(255,77,109,0.6)",p.currentTarget.style.color="#fff"},onMouseLeave:p=>{p.currentTarget.style.background="rgba(255,77,109,0.1)",p.currentTarget.style.borderColor="rgba(255,77,109,0.35)",p.currentTarget.style.color="#ffb3c1"},children:"Logout"})]}):e.jsxs("button",{onClick:Mt,style:{...i,background:"linear-gradient(145deg, rgba(66,133,244,0.25) 0%, rgba(20,10,45,0.98) 100%)",border:"1px solid rgba(66,133,244,0.55)",color:"#fff"},onMouseEnter:p=>{p.currentTarget.style.transform="translateY(-1px)",p.currentTarget.style.borderColor="rgba(66,133,244,0.9)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(66,133,244,0.35)"},onMouseLeave:p=>{p.currentTarget.style.transform="translateY(0)",p.currentTarget.style.borderColor="rgba(66,133,244,0.55)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"},children:[e.jsxs("svg",{style:{width:15,height:15,fill:"currentColor"},viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M21.35 11.1h-9.17v2.98h5.37c-.24 1.25-.97 2.31-2.07 3.03v2.49h3.33c1.95-1.8 3.08-4.45 3.08-7.5 0-.67-.06-1.33-.17-1.95z"}),e.jsx("path",{d:"M12.18 21c2.75 0 5.06-.91 6.75-2.49l-3.33-2.49c-.91.61-2.08.97-3.42.97-2.63 0-4.86-1.78-5.66-4.17H3.04v2.57C4.74 18.76 8.21 21 12.18 21z"}),e.jsx("path",{d:"M6.52 12.82c-.2-.61-.32-1.26-.32-1.93s.12-1.32.32-1.93V6.39H3.04C2.37 7.72 2 9.21 2 10.89s.37 3.17 1.04 4.5l3.48-2.57z"}),e.jsx("path",{d:"M12.18 4.78c1.5 0 2.85.52 3.91 1.52l2.93-2.93C17.23 1.67 14.92.78 12.18.78 8.21.78 4.74 3.02 3.04 6.39l3.48 2.57c.8-2.39 3.03-4.17 5.66-4.17z"})]})," Google Login"]}),y=!b.yearId&&b.view==="home";return e.jsx("header",{className:y?"":"header-with-logo",children:e.jsxs("div",{className:"who",children:[e.jsxs("div",{className:"who-left",children:[!y&&e.jsxs("button",{className:"hd-btn",onClick:jt,title:"Zur Startseite","aria-label":"Startseite",style:{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 14px 6px 12px",borderRadius:12,fontWeight:700,fontSize:"0.78rem",letterSpacing:"0.01em",background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(148,94,255,0.35)",color:"var(--ink)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",cursor:"pointer",transition:"transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",height:38,boxSizing:"border-box",marginRight:"auto"},onMouseEnter:p=>{p.currentTarget.style.transform="translateY(-1px)",p.currentTarget.style.borderColor="rgba(168,85,247,0.8)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 10px 28px rgba(0,0,0,0.6), 0 0 24px rgba(168,85,247,0.35)"},onMouseLeave:p=>{p.currentTarget.style.transform="translateY(0)",p.currentTarget.style.borderColor="rgba(148,94,255,0.35)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"},children:[e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",style:{filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.6))"},children:[e.jsx("path",{d:"M3 9.5L12 3l9 6.5"}),e.jsx("path",{d:"M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"})]}),e.jsx("span",{children:"Home"})]}),n]}),l,W&&e.jsx(e.Fragment,{children:e.jsxs("button",{className:"hd-btn",onClick:()=>Y("settings"),title:"Settings, Export, Import",style:i,onMouseEnter:p=>{p.currentTarget.style.transform="translateY(-1px)",p.currentTarget.style.borderColor="rgba(148,94,255,0.7)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 24px rgba(0,0,0,0.5), 0 0 24px rgba(168,85,247,0.3)"},onMouseLeave:p=>{p.currentTarget.style.transform="translateY(0)",p.currentTarget.style.borderColor="rgba(148,94,255,0.35)",p.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)"},children:[e.jsx("span",{style:{fontSize:"1rem"},children:"⚙️"})," Settings"]})})]})})},cr=()=>{const t=[...r.years].sort((m,u)=>u.year-m.year||u.id.localeCompare(m.id)),a=new Date;a.toISOString().slice(0,10);const n=m=>{const u=m.showDates||{},R=(_,L)=>{if(!_)return null;const U=L||"21:00",K=new Date(_+"T"+U+":00");return isNaN(K)?null:K},F=[R(u.sf1,u.sf1Time),R(u.sf2,u.sf2Time),R(u.final,u.finalTime)].filter(Boolean);if(!F.length)return null;const X=new Date(Math.max(...F.map(_=>_.getTime())));return new Date(X.getTime()+4*60*60*1e3)};let i=null;const l=[];for(const m of t){const u=n(m);u&&a.getTime()<=u.getTime()&&l.push({y:m,sortKey:u.getTime()})}l.length&&(l.sort((m,u)=>m.sortKey-u.sortKey),i=l[0].y.id);const y=m=>{const u=r.liveState[m.id];if(!(u&&u.activeTab))return!1;const R=n(m);return!(R&&a.getTime()>R.getTime())},p=m=>{const u=new Set;let R=0,F=0;for(const L in m.shows){const U=m.shows[L]||[];for(let K=0;K<U.length;K++){const s=U[K];if(!s.songId||u.has(s.songId))continue;u.add(s.songId);const d=Xe(s);for(const v of r.jury){const C=d[v.id];C!=null&&(R+=C,F++)}}}const X=u.size;return{avg:F>0?R/F:0,count:X}},N=m=>{if(!m)return"";const u=new Date(m+"T00:00:00");if(isNaN(u))return m;const R=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];return u.getDate()+". "+R[u.getMonth()]},j=i?t.find(m=>m.id===i):null;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"home-hero",children:[e.jsx("img",{src:"./ESCLOGO.png",alt:"Eurovision Song Contest",className:"home-hero-logo"}),e.jsx("p",{className:"home-hero-sub",children:"Scoreboard · Predictions · Live Mode"})]}),e.jsxs("div",{className:"home-actions",children:[e.jsxs("button",{onClick:()=>{if(!W){He("Bitte einloggen, um die Song Library zu öffnen!","error");return}Mr()},className:"home-action-btn home-action-primary ha-lib sphere-btn",style:{position:"relative",cursor:W?"pointer":"not-allowed"},children:[e.jsx("span",{className:"home-action-icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M9 18V5l11-2v13"}),e.jsx("circle",{cx:"6.5",cy:"18",r:"2.5"}),e.jsx("circle",{cx:"17.5",cy:"16",r:"2.5"})]})}),e.jsxs("span",{className:"home-action-text",children:[e.jsx("b",{children:"Song Library"}),e.jsx("small",{children:"Alle Songs"})]}),!W&&e.jsx("div",{style:{position:"absolute",inset:0,zIndex:5,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)",borderRadius:18,color:"#ffd166",filter:"drop-shadow(0 0 14px rgba(255,209,102,0.5))"},children:e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"4.5",y:"10.5",width:"15",height:"10",rx:"2.5"}),e.jsx("path",{d:"M8 10.5V8a4 4 0 0 1 8 0v2.5"})]})})]}),e.jsxs("button",{onClick:()=>{if(!W){He("Bitte einloggen, um die Statistiken zu öffnen!","error");return}Pr()},className:"home-action-btn ha-stats sphere-btn",style:{position:"relative",cursor:W?"pointer":"not-allowed"},children:[e.jsx("span",{className:"home-action-icon",children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})})}),e.jsxs("span",{className:"home-action-text",children:[e.jsx("b",{children:"Statistiken"}),e.jsx("small",{children:"Rekorde & Vergleiche"})]}),!W&&e.jsx("div",{style:{position:"absolute",inset:0,zIndex:5,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)",borderRadius:18,color:"#ffd166",filter:"drop-shadow(0 0 14px rgba(255,209,102,0.5))"},children:e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"4.5",y:"10.5",width:"15",height:"10",rx:"2.5"}),e.jsx("path",{d:"M8 10.5V8a4 4 0 0 1 8 0v2.5"})]})})]}),e.jsxs("button",{onClick:()=>{if(!W){He("Bitte einloggen, um die Weltkarte zu öffnen!","error");return}Ar()},className:"home-action-btn ha-map sphere-btn",style:{position:"relative",cursor:W?"pointer":"not-allowed"},children:[e.jsx("span",{className:"home-action-icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("path",{d:"M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"})]})}),e.jsxs("span",{className:"home-action-text",children:[e.jsx("b",{children:"Weltkarte"}),e.jsx("small",{children:"Ø-Punkte je Land"})]}),!W&&e.jsx("div",{style:{position:"absolute",inset:0,zIndex:5,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)",borderRadius:18,color:"#ffd166",filter:"drop-shadow(0 0 14px rgba(255,209,102,0.5))"},children:e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"4.5",y:"10.5",width:"15",height:"10",rx:"2.5"}),e.jsx("path",{d:"M8 10.5V8a4 4 0 0 1 8 0v2.5"})]})})]})]}),j&&(()=>{const m=j,u=p(m),R=y(m),F=m.showDates||{},X=Dt(m.bgImage)||(m.hostCc?`https://flagcdn.com/${m.hostCc}.svg`:""),_=String(m.year),L=(()=>{const d=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date),v=C=>Number(d.find(A=>A.type===C).value);return new Date(Date.UTC(v("year"),v("month")-1,v("day"),v("hour"),v("minute"),v("second")))})(),U=(d,v)=>{if(!d)return null;const[C,A,q]=d.split("-").map(Number),[H,o]=(v||"21:00").split(":").map(Number),f=new Date(Date.UTC(C,A-1,q,H||0,o||0));return isNaN(f)?null:f},K=[{d:U(F.sf1,F.sf1Time),label:"bis SF1"},{d:U(F.sf2,F.sf2Time),label:"bis SF2"},{d:U(F.final,F.finalTime),label:"bis zum Grand Final"}].filter(d=>d.d&&d.d.getTime()>L.getTime()).sort((d,v)=>d.d-v.d);let s=null;if(K.length){const d=K[0],v=d.d.getTime()-L.getTime(),C=Math.floor(v/(1e3*60*60*24)),A=Math.floor(v/(1e3*60*60)%24),q=Math.floor(v/(1e3*60)%60);s={days:C,hours:A,minutes:q,label:d.label}}return e.jsxs("div",{className:"upcoming-hero"+(Je(m)!=="esc"?" type-"+Je(m):""),onClick:()=>{if(!W){He("Bitte einloggen, um einen Contest zu öffnen!","error");return}Qt(m.id)},style:{position:"relative",minHeight:"160px",cursor:W?"pointer":"not-allowed"},children:[e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"linear-gradient(135deg, #1a0f33 0%, #2a1749 50%, #120a24 100%)",zIndex:0}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"radial-gradient(circle at 20% 50%, rgba(168,85,247,0.15) 0%, transparent 60%)",zIndex:0}}),X&&e.jsxs(e.Fragment,{children:[e.jsx("img",{src:X,alt:"","aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center",opacity:1,filter:"saturate(1.15) contrast(1.05)",pointerEvents:"none",zIndex:0}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"linear-gradient(90deg, rgba(10,5,22,0.88) 0%, rgba(10,5,22,0.55) 50%, rgba(10,5,22,0.18) 100%)",pointerEvents:"none",zIndex:0}})]}),e.jsxs("div",{className:"upcoming-hero-inner up-inner",style:{position:"relative",zIndex:1},children:[e.jsxs("div",{className:"up-top",children:[e.jsx("span",{className:"upcoming-hero-badge",children:"⚡ Upcoming"}),R&&e.jsxs("span",{className:"home-badge home-badge-live",children:[e.jsx("span",{className:"home-badge-dot"}),"LIVE"]})]}),e.jsxs("div",{className:"up-main",children:[e.jsxs("div",{className:"up-left",children:[e.jsxs("div",{className:"up-yearrow",children:[e.jsx("div",{className:"up-year",children:B(_)}),Bt(m)]}),e.jsx("div",{className:"hc-line up-line"}),(m.city||m.hostCc)&&e.jsxs("div",{className:"up-host",children:[m.hostCc&&e.jsx("img",{src:`https://flagcdn.com/w80/${m.hostCc}.png`,alt:m.hostCc.toUpperCase(),onError:d=>{d.currentTarget.style.display="none"}}),e.jsx("span",{children:B(m.city||we[m.hostCc]||"")})]}),e.jsx(tr,{y:m,className:"venue-up"}),e.jsx("div",{className:"up-shows",children:["sf1","sf2","final"].map(d=>{if(!m.shows[d])return null;const v=d==="final",C=F[d],A=F[d+"Time"];return e.jsxs("button",{className:"up-show"+(v?" is-final":""),onClick:q=>{if(q.stopPropagation(),!W){He("Bitte einloggen, um die Show zu öffnen!","error");return}Qt(m.id),setTimeout(()=>Z(H=>({...H,tab:d})),50)},children:[e.jsx("span",{className:"up-show-label",children:v?"Grand Final":d==="sf1"?"Semi-Final 1":"Semi-Final 2"}),e.jsx("span",{className:"up-show-date",children:C?N(C)+(A?" · "+A:""):"Datum offen"})]},d)})})]}),e.jsxs("div",{className:"up-right",children:[s&&e.jsxs("div",{className:"up-countdown",children:[e.jsxs("div",{className:"up-cd-label",children:["⏳ ",s.label]}),e.jsx("div",{className:"up-cd-boxes",children:[[s.days,"Tage"],[s.hours,"Std"],[s.minutes,"Min"]].map((d,v)=>e.jsxs("div",{className:"up-cd-box",style:{animationDelay:.2+v*.1+"s"},children:[e.jsx("b",{children:String(d[0]).padStart(2,"0")}),e.jsx("small",{children:d[1]})]},d[1]))})]}),e.jsxs("div",{className:"up-stats",children:[e.jsx("div",{className:"hc-ring",style:{"--c":u.count?Ot(u.avg):"rgba(255,255,255,0.25)","--hc-deg":(u.count?Math.round(Math.min(u.avg/12,1)*360):0)+"deg"},children:e.jsxs("div",{className:"hc-ring-in",children:[e.jsx("b",{style:{color:u.count?Ot(u.avg):"var(--muted-dim)"},children:u.count?u.avg.toFixed(1):"–"}),e.jsx("small",{children:"Ø Pts"})]})}),e.jsxs("div",{className:"hc-count",children:[e.jsx("span",{children:"♪"})," ",u.count," ",u.count===1?"Song":"Songs"]})]})]})]})]}),!W&&e.jsx("div",{style:{position:"absolute",inset:0,zIndex:5,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(145deg, rgba(10,5,22,0.85) 0%, rgba(20,10,45,0.92) 100%)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)",borderRadius:22,fontSize:"4rem",filter:"drop-shadow(0 0 24px rgba(255,209,102,0.6))"},children:"🔒"})]})})(),t.length?e.jsx(e.Fragment,{children:(()=>{const m=t.filter(L=>L.id!==i&&Je(L)==="esc"),u=t.filter(L=>L.id!==i&&Je(L)!=="esc"),R=[...new Set([...m,...u].map(L=>L.year))].sort((L,U)=>U-L),F=L=>L==="asia"?"Asia":L==="junior"?"Junior":"Main",X=L=>Je(L)==="esc"?0:Je(L)==="junior"?1:2,_=L=>{const U=Je(L),K=p(L),s=y(L),d=Dt(L.bgImage)||(L.hostCc?`https://flagcdn.com/${L.hostCc}.svg`:""),C=(L.shows.final||[]).find(q=>q.place===1&&q.songId),A=C?ie(C.songId):null;return e.jsxs("div",{className:"yc-tile yc-"+U+(s?" is-live":""),style:{cursor:W?"pointer":"not-allowed","--flag-url":d?`url('${d}')`:"none"},onClick:()=>{if(!W){He("Bitte einloggen, um einen Contest zu öffnen!","error");return}Qt(L.id)},children:[e.jsx("div",{className:"home-card-flag",style:{backgroundImage:d?`url('${d}')`:"linear-gradient(135deg, #3b2367, #1a1033)"}}),U!=="esc"&&e.jsxs("span",{className:"yc-badge",children:[e.jsx(Wt,{t:U,size:13}),F(U)]}),e.jsxs("div",{className:"yc-main",children:[e.jsxs("div",{className:"yc-info",children:[s&&e.jsx("div",{className:"yc-topl",children:e.jsxs("span",{className:"home-badge home-badge-live",children:[e.jsx("span",{className:"home-badge-dot"}),"LIVE"]})}),(L.city||L.hostCc)&&e.jsxs("div",{className:"yc-hostcol",children:[e.jsxs("div",{className:"yc-h",children:[L.hostCc&&e.jsx("img",{className:"yc-h-flag",src:`https://flagcdn.com/w80/${L.hostCc}.png`,alt:L.hostCc.toUpperCase(),onError:q=>{q.currentTarget.style.display="none"}}),e.jsx("b",{children:B(L.city||we[L.hostCc]||"")}),L.city&&L.hostCc&&we[L.hostCc]&&e.jsx("small",{children:B(we[L.hostCc])})]}),e.jsx(tr,{y:L,className:"venue-yc"})]}),A?e.jsxs("div",{className:"yc-w",children:[e.jsx("span",{className:"yc-w-crown",children:e.jsxs("svg",{className:"yc-crown",width:"19",height:"19",viewBox:"0 0 24 24",fill:"currentColor",children:[e.jsx("path",{d:"M2.5 7.5l4.8 4.2L12 4l4.7 7.7 4.8-4.2-1.9 11H4.4L2.5 7.5z"}),e.jsx("rect",{x:"4.4",y:"20",width:"15.2",height:"1.8",rx:".9"})]})}),e.jsxs("span",{className:"yc-w-body",children:[e.jsx("b",{children:B(A.title)}),e.jsxs("span",{className:"yc-w-sub",children:[e.jsx("i",{children:B(A.artist)}),we[A.cc]&&e.jsxs("span",{className:"yc-w-cc",children:[e.jsx("img",{src:`https://flagcdn.com/w40/${A.cc}.png`,alt:"",onError:q=>{q.currentTarget.style.display="none"}}),B(we[A.cc])]})]})]})]}):e.jsxs("div",{className:"yc-w yc-w-none",children:[e.jsx("span",{className:"yc-w-crown",children:e.jsxs("svg",{className:"yc-crown",width:"19",height:"19",viewBox:"0 0 24 24",fill:"currentColor",children:[e.jsx("path",{d:"M2.5 7.5l4.8 4.2L12 4l4.7 7.7 4.8-4.2-1.9 11H4.4L2.5 7.5z"}),e.jsx("rect",{x:"4.4",y:"20",width:"15.2",height:"1.8",rx:".9"})]})}),e.jsx("span",{className:"yc-w-body",children:e.jsx("i",{children:"noch kein Sieger"})})]})]}),e.jsx("div",{className:"hc-ring",style:{"--c":K.count?Ot(K.avg):"rgba(255,255,255,0.25)","--hc-deg":(K.count?Math.round(Math.min(K.avg/12,1)*360):0)+"deg"},children:e.jsx("div",{className:"hc-ring-in",children:e.jsx("b",{style:{color:K.count?Ot(K.avg):"var(--muted-dim)"},children:K.count?K.avg.toFixed(1):"–"})})})]}),!W&&e.jsx("div",{className:"yc-lock",children:e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"4.5",y:"10.5",width:"15",height:"10",rx:"2.5"}),e.jsx("path",{d:"M8 10.5V8a4 4 0 0 1 8 0v2.5"})]})})]},L.id)};return e.jsx("div",{className:"yc-list",children:R.map(L=>{const U=[...m,...u].filter(K=>K.year===L).sort((K,s)=>X(K)-X(s)||s.id.localeCompare(K.id));return e.jsxs("div",{className:"yc",children:[e.jsx("div",{className:"yc-year",children:e.jsx("b",{children:L})}),e.jsx("div",{className:"yc-tiles"+(U.some(K=>Je(K)==="esc")?"":" yc-noesc"),children:U.map(_)})]},L)})})})()}):e.jsx("p",{className:"empty",children:"No Eurovision contest added yet. Use the ＋ button in the bottom right corner."})]})},ia=t=>e.jsxs("div",{className:"live-fallback",children:[e.jsxs("h2",{children:[e.jsx("span",{className:"live-dot"})," Live Modus ist aktiv"]}),e.jsx("p",{children:"Wähle eine Show aus, um beizutreten:"}),e.jsxs("div",{className:"live-fallback-shows",children:[t.shows.sf1&&e.jsx("button",{onClick:()=>ht("sf1"),children:"Semi-final 1"}),t.shows.sf2&&e.jsx("button",{onClick:()=>ht("sf2"),children:"Semi-final 2"}),t.shows.final&&e.jsx("button",{onClick:()=>ht("final"),children:"Grand Final"})]})]}),oa=t=>{const a=Re(b.yearId),n=a.shows[t]||[];if(n.length===0)return ia(a);let i=qt();i>=n.length&&(i=0);const l=n[i],y=ie(l.songId),p=l.autoFinal!==void 0?l.autoFinal:y&&["de","fr","it","es","gb","kr"].indexOf(y.cc)!==-1;let N=0,j="➔";if(t==="final")j=i+1;else if(!p){for(let o=0;o<=i;o++){const f=ie(n[o].songId);(n[o].autoFinal!==void 0?n[o].autoFinal:f&&["de","fr","it","es","gb","kr"].indexOf(f.cc)!==-1)||N++}j=N}const m=ie(l.songId),u=Xe(l);let R=null,F=null;if(t==="sf1"||t==="sf2")l.place&&(R=l.place);else if(m){if(a.shows.sf1){const o=a.shows.sf1.find(f=>f.songId===m.id);o&&o.place&&(R=o.place)}if(!R&&a.shows.sf2){const o=a.shows.sf2.find(f=>f.songId===m.id);o&&o.place&&(R=o.place)}}if(m&&a.shows.final){const o=a.shows.final.find(f=>f.songId===m.id);o&&o.place&&(F=o.place)}if(r.livePredictionMode)return e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsxs("button",{className:"pd-hide-btn",onClick:()=>oe(o=>({...o,livePredictionMode:!1})),children:[e.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"15 18 9 12 15 6"})}),e.jsx("span",{children:"Zurück zum Live-Modus"})]})}),pr(t)]});if(r.livePredictionMode){const o=n.map(k=>{const M=ie(k.songId);if(!M||k.dq)return null;const ge=Ze(k.songId),Ce=ge?{}:Xe(k),pe=r.jury.map(Ie=>Ce[Ie.id]).filter(Ie=>Ie),Me=pe.reduce((Ie,pt)=>Ie+pt,0);return{e:k,songObj:M,rr:Ce,boy:ge,sum:Me,avg:pe.length?Me/pe.length:null}}).filter(Boolean);o.sort((k,M)=>(M.avg!==null?M.avg:-1)-(k.avg!==null?k.avg:-1)||M.sum-k.sum);let f=0,x;o.forEach((k,M)=>{(M===0||k.avg!==x)&&f++,k.rank=f,x=k.avg});const w=o.filter(k=>k.avg!==null).length,D=o.filter(k=>k.avg!==null).slice(0,3),G=["🥇","🥈","🥉"],h=Pt(),E={};return r.jury.forEach(k=>{E[k.id]=0}),o.forEach(k=>r.jury.forEach(M=>{k.rr[M.id]&&(E[M.id]+=k.rr[M.id])})),e.jsxs("div",{children:[e.jsxs("div",{className:"pd-top",children:[e.jsxs("div",{children:[e.jsxs("h2",{style:{margin:"0 0 4px"},children:["📊 Live-Auswertung · ",Tt[t]]}),e.jsxs("p",{className:"hint",style:{margin:0},children:[w," von ",n.length," Songs bewertet – unser Ranking dieser Show nach Ø-Punkten."]})]}),e.jsx("button",{onClick:()=>oe(k=>({...k,livePredictionMode:!1})),style:{padding:"7px 16px",fontSize:"0.85rem",fontWeight:700,background:"var(--panel2-solid)",borderColor:"var(--line)",color:"var(--muted)",borderRadius:999,cursor:"pointer"},onMouseEnter:k=>{k.currentTarget.style.color="#fff",k.currentTarget.style.borderColor="var(--pink)"},onMouseLeave:k=>{k.currentTarget.style.color="var(--muted)",k.currentTarget.style.borderColor="var(--line)"},children:"← Zurück zum Live-Modus"})]}),D.length>0&&e.jsx("div",{className:"pd-podium",children:D.map((k,M)=>e.jsxs("div",{className:"pd-pod"+(M===0?" p1":M===1?" p2":" p3"),children:[e.jsx("span",{className:"pd-pod-medal",children:G[M]}),e.jsxs("div",{className:"pd-pod-info",children:[e.jsx("span",{className:"pd-pod-name",children:B(k.songObj.title)}),e.jsxs("span",{className:"pd-pod-sub",children:[B(we[k.songObj.cc]||k.songObj.cc.toUpperCase())," · Ø ",k.avg.toFixed(1)]})]}),e.jsx("span",{className:"pd-pod-score",children:k.sum})]},k.e.id))}),e.jsx("div",{className:"sc-jurors",children:r.jury.map(k=>e.jsxs("div",{className:"sc-juror",children:[e.jsx("span",{className:"sc-juror-name",children:B(k.name)}),e.jsxs("span",{className:"sc-juror-pts",style:{color:"var(--cyan)"},children:[E[k.id],e.jsx("small",{children:"PTS"})]})]},k.id))}),e.jsx("div",{className:"pd-scroll",children:e.jsxs("div",{className:"pd-board",style:{"--jc":String(r.jury.length)},children:[e.jsxs("div",{className:"pd-head sc-grid",children:[e.jsx("div",{children:"#"}),e.jsx("div",{style:{textAlign:"left"},children:"Song"}),h.map((k,M)=>e.jsx("div",{title:r.jury[M]?r.jury[M].name:"",children:k},"rh-"+M)),e.jsx("div",{children:"Total"}),e.jsx("div",{children:"Ø"}),e.jsx("div",{children:"Place"})]}),o.map(k=>{const M=k.rank,ge="pd-row sc-grid"+(k.avg===null?"":M===1?" pd-gold":M===2?" pd-silver":M===3?" pd-bronze":"");return e.jsxs("div",{className:ge,style:{"--flag-url":`url('https://flagcdn.com/${k.songObj.cc}.svg')`},children:[e.jsx("div",{className:"sc-rank",children:k.avg===null?"–":M}),e.jsxs("div",{className:"pd-song",children:[e.jsx("span",{className:"pd-cc",children:B(zt(k.songObj.cc))}),e.jsxs("div",{className:"pd-song-text",children:[e.jsxs("span",{className:"pd-song-title",children:[k.boy&&e.jsx("span",{style:{marginRight:6},children:"🚫"}),B(k.songObj.title)]}),e.jsx("span",{className:"pd-song-artist",children:B(k.songObj.artist)})]})]}),r.jury.map(Ce=>{const pe=k.rr[Ce.id];return e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:e.jsx("span",{className:"sc-tile"+(pe?"":" empty"),style:pe?tt(st(pe)):void 0,children:pe||"–"})},Ce.id)}),e.jsx("div",{className:"sc-num",children:k.avg===null?"–":k.sum}),e.jsx("div",{className:"sc-num sc-avg",children:k.avg===null?"–":k.avg.toFixed(1)}),e.jsx("div",{className:"sc-place",children:k.e.place?k.e.place+".":"–"})]},k.e.id)})]})})]})}const X=Ze(l.songId),_=ct(l),L="0 0 2px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.9), 1px 0 0 rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.55), 0 0 6px rgba(0,0,0,0.55)",U=r.jury.map(o=>{const f=u[o.id],x=!X&&(o.id===z||ne&&o.id==="j3"),w=!X&&f!==void 0&&f!==null,D=l.songId?"rating_"+l.songId+"_"+o.id:"",G=t!=="final"&&!p&&!X&&_[o.id]===!1,h=w?tt(st(f)):{background:"linear-gradient(160deg, rgba(44,26,90,0.9) 0%, rgba(12,6,26,0.98) 100%)",border:"1.5px solid rgba(148,94,255,0.32)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 22px rgba(0,0,0,0.45)",color:"rgba(255,255,255,0.35)"};return e.jsxs("div",{className:"live-jury-box"+(x?" editable":""),"data-live-flash-key":D||void 0,style:{flex:1,minWidth:130,minHeight:168,borderRadius:26,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",padding:"18px 12px 20px",textAlign:"center",...h,...x?{boxShadow:(h.boxShadow?h.boxShadow+", ":"")+"0 0 0 2px #0a0514, 0 0 0 4px #ffd166, 0 0 22px 2px rgba(255,209,102,0.5)"}:null,cursor:x?"pointer":"default",transition:"transform 0.18s ease, box-shadow 0.18s ease"},onClick:x?()=>Y("rating",{eId:l.id,jurId:o.id}):void 0,onMouseEnter:E=>{x&&(E.currentTarget.style.transform="translateY(-4px)")},onMouseLeave:E=>{x&&(E.currentTarget.style.transform="translateY(0)")},title:X?"Boykott – keine Punkte":x?"Punkte ändern":void 0,children:[e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",left:0,right:0,top:0,height:"46%",background:"linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0))",pointerEvents:"none"}}),e.jsx("div",{style:{position:"relative",fontFamily:"var(--display)",fontSize:"0.7rem",fontWeight:800,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255,255,255,0.88)",textShadow:L},children:B(o.name)}),e.jsx("div",{style:{position:"relative",flex:1,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--number-font)",fontSize:"4rem",lineHeight:1,letterSpacing:"0.02em",color:w?"rgba(255,255,255,0.8)":"rgba(255,255,255,0.3)",textShadow:w?L:"none"},children:X?"–":w?f:"–"}),G&&e.jsx("div",{title:B(o.name)+" tippt: Not Qualified",style:{position:"absolute",top:9,right:9,width:26,height:26,borderRadius:"50%",display:"grid",placeItems:"center",background:"rgba(8,4,20,0.72)",border:"1.5px solid rgba(255,255,255,0.5)",boxShadow:"0 2px 8px rgba(0,0,0,0.5)",backdropFilter:"blur(6px)",zIndex:3},children:e.jsx("svg",{width:"11",height:"11",viewBox:"0 0 14 14",fill:"none",stroke:"#fff",strokeWidth:"2.8",strokeLinecap:"round",children:e.jsx("path",{d:"M2.5 2.5l9 9M11.5 2.5l-9 9"})})})]},o.id)});dt.current=o=>{if(!(ce.open||r.livePredictionMode)){if(o.key==="ArrowRight")o.preventDefault(),lr();else if(o.key==="ArrowLeft")o.preventDefault(),dr();else if((o.key===" "||o.code==="Space")&&!X&&y){const f=r.jury.find(x=>x.id===z)||(ne?r.jury.find(x=>x.id==="j3"):null);f&&(o.preventDefault(),Y("rating",{eId:l.id,jurId:f.id}))}}};const K=X?[]:r.jury.map(o=>u[o.id]).filter(o=>o),s=K.reduce((o,f)=>o+f,0),d=K.length?s/K.length:null,v=K.length>=2?Math.max(...K)-Math.min(...K):null,C=v===null?null:v<=1?"Einigkeit":v>=6?"Spaltung":null,A=[];if(R){const o=parseInt(R),f=o===1?"gold":o===2?"silver":o===3?"bronze":"",x=t==="sf1"?"SF1":"SF2";A.push(e.jsxs("div",{className:"live-current-place "+f,style:{marginRight:8,flexDirection:"column",padding:"6px 14px",lineHeight:1.1},children:[e.jsx("span",{style:{fontSize:"0.6rem",opacity:.8},children:x}),e.jsxs("span",{children:[R,"."]})]},"semi"))}if(F){const o=parseInt(F),f=o===1?"gold":o===2?"silver":o===3?"bronze":"";A.push(e.jsxs("div",{className:"live-current-place "+f,style:{flexDirection:"column",padding:"6px 14px",lineHeight:1.1},children:[e.jsx("span",{style:{fontSize:"0.6rem",opacity:.8},children:"GF"}),e.jsxs("span",{children:[F,"."]})]},"final"))}const q=n.map((o,f)=>{const x=ie(o.songId),w=f===i,D=(()=>{if(t==="final")return!1;const E=ie(n[f].songId);return n[f].autoFinal!==void 0?n[f].autoFinal:E&&["de","fr","it","es","gb","kr"].indexOf(E.cc)!==-1})(),G=(()=>{if(t==="final")return f+1;if(D)return"AQ";let E=0;for(let k=0;k<=f;k++){const M=ie(n[k].songId);(n[k].autoFinal!==void 0?n[k].autoFinal:M&&["de","fr","it","es","gb","kr"].indexOf(M.cc)!==-1)||E++}return E})(),h=w&&!!x;return e.jsxs("div",{onClick:()=>Lr(f),title:x?`${x.title} – ${x.artist}`:"Kein Song",className:w?"queue-pop":"",style:{position:"relative",width:h?280:100,height:100,borderRadius:22,cursor:"pointer",backgroundColor:"#0a0516",border:w?"2.5px solid var(--gold)":"1.5px solid rgba(148,94,255,0.35)",boxShadow:w?"inset 0 2px 0 rgba(255,255,255,0.25), inset 0 -2px 8px rgba(0,0,0,0.5), 0 0 28px rgba(255,209,102,0.7), 0 0 48px rgba(255,209,102,0.3), 0 6px 16px rgba(0,0,0,0.55)":"inset 0 1px 0 rgba(255,255,255,0.06), 0 3px 10px rgba(0,0,0,0.4)",transition:"all 0.2s ease",overflow:"hidden",flexShrink:0},onMouseEnter:E=>{w||(E.currentTarget.style.borderColor="rgba(168,85,247,0.75)",E.currentTarget.style.transform="translateY(-3px)",E.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 20px rgba(0,0,0,0.5), 0 0 18px rgba(168,85,247,0.25)")},onMouseLeave:E=>{w||(E.currentTarget.style.borderColor="rgba(148,94,255,0.3)",E.currentTarget.style.transform="translateY(0)",E.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.06), 0 3px 10px rgba(0,0,0,0.35)")},children:[x&&e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,backgroundImage:`url('https://flagcdn.com/w160/${x.cc}.png')`,backgroundSize:"cover",backgroundPosition:"center",filter:w?"saturate(1.25) contrast(1.1) brightness(1.05)":"saturate(1.1) contrast(1.05) brightness(0.85)",transition:"filter 0.2s ease",pointerEvents:"none",zIndex:0}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:w?"radial-gradient(circle at 50% 40%, rgba(255,209,102,0.15) 0%, rgba(20,10,45,0.55) 55%, rgba(10,5,22,0.95) 100%)":"radial-gradient(circle at 50% 40%, rgba(0,0,0,0.05) 0%, rgba(10,5,22,0.55) 60%, rgba(5,3,15,0.95) 100%)",pointerEvents:"none",zIndex:1,transition:"background 0.2s ease"}}),e.jsx("div",{style:{position:"absolute",top:4,left:4,fontSize:"0.6rem",fontWeight:900,fontFamily:"var(--display)",padding:"2px 6px",borderRadius:6,background:w?"linear-gradient(135deg, #ffd166, #ffae00)":"rgba(5,3,15,0.85)",color:w?"#1d1d1d":"var(--ink)",border:w?"1px solid #fff6cc":"1px solid rgba(255,255,255,0.2)",letterSpacing:"0.04em",lineHeight:1.2,zIndex:3,boxShadow:w?"0 0 10px rgba(255,209,102,0.6)":"0 1px 3px rgba(0,0,0,0.6)"},children:G}),h&&e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"absolute",top:6,right:8,zIndex:4,padding:"2px 9px",borderRadius:999,fontFamily:"var(--display)",fontSize:"0.52rem",fontWeight:800,letterSpacing:"0.18em",color:"#fff",background:"rgba(8,4,20,0.75)",border:"1px solid rgba(255,255,255,0.3)"},children:"AKTUELL"}),e.jsxs("div",{style:{position:"absolute",left:12,right:12,bottom:10,zIndex:4,textAlign:"left",minWidth:0},children:[e.jsx("div",{style:{fontWeight:800,fontSize:"1rem",lineHeight:1.15,color:"#fff",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",textShadow:"0 1px 3px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.8)"},children:B(x.title)}),e.jsx("div",{style:{fontSize:"0.76rem",lineHeight:1.2,color:"#e6dcf7",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",textShadow:"0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)"},children:B(x.artist)})]})]}),x&&!h&&e.jsx("div",{style:{position:"absolute",left:0,right:0,bottom:7,textAlign:"center",zIndex:3,fontFamily:"var(--display)",fontSize:"0.62rem",fontWeight:800,letterSpacing:"0.16em",color:w?"#fff6cc":"rgba(255,255,255,0.85)",textShadow:"0 1px 3px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)"},children:B(zt(x.cc))}),D&&!w&&e.jsx("div",{style:{position:"absolute",bottom:4,right:4,fontSize:"0.55rem",fontWeight:900,fontFamily:"var(--display)",padding:"1px 5px",borderRadius:4,background:"linear-gradient(135deg, #3b82f6, #1e40af)",color:"#dbeafe",border:"1px solid rgba(96,165,250,0.7)",letterSpacing:"0.08em",lineHeight:1.2,zIndex:3,boxShadow:"0 0 6px rgba(59,130,246,0.5)"},children:"AQ"}),w&&e.jsx("div",{style:{position:"absolute",bottom:0,right:0,width:0,height:0,borderStyle:"solid",borderWidth:"0 0 20px 20px",borderColor:"transparent transparent var(--gold) transparent",zIndex:4}})]},o.id)});m&&(B(zt(m.cc)),A.length>0,t==="final"?`${j}`:p||`${j}`,B(m.title),B(m.artist),B(we[m.cc]||m.cc.toUpperCase()));const H=m?"https://flagcdn.com/"+m.cc+".svg":"";return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"live-mode-banner",style:{padding:"0",background:"transparent",border:"none",boxShadow:"none"},children:[e.jsx("div",{style:{position:"relative"},children:e.jsxs("div",{className:"live-song-slide "+(ee>0?"from-right":"from-left"),style:{position:"relative",minHeight:"300px",borderRadius:28,overflow:"hidden",border:"1.5px solid rgba(255,209,102,0.55)",boxShadow:"inset 0 2px 0 rgba(255,255,255,0.12), inset 0 -4px 24px rgba(0,0,0,0.6), inset 0 0 60px rgba(255,209,102,0.08), 0 16px 40px rgba(0,0,0,0.6), 0 0 48px rgba(255,209,102,0.18)",backgroundColor:"#0a0516"},children:[m&&e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,backgroundImage:H?`url('${H}')`:"none",backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat",filter:"saturate(1.25) contrast(1.08) brightness(0.95)",pointerEvents:"none",zIndex:0}}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"radial-gradient(ellipse at center, rgba(5,3,15,0.35) 0%, rgba(5,3,15,0.7) 60%, rgba(5,3,15,0.92) 100%)",pointerEvents:"none",zIndex:1}}),e.jsxs("div",{style:{position:"absolute",top:16,left:18,zIndex:5,display:"inline-flex",alignItems:"center",gap:8,padding:"5px 12px 5px 10px",borderRadius:999,background:"rgba(5,3,15,0.7)",border:"1px solid rgba(255,45,149,0.35)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.4)",pointerEvents:"none"},children:[e.jsx("div",{className:"live-dot",style:{width:10,height:10,border:"2px solid var(--bg)",boxShadow:"0 0 10px rgba(255,45,149,0.9), 0 0 20px rgba(255,45,149,0.4)"},title:"Live"}),e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:900,fontSize:"0.7rem",letterSpacing:"0.16em",color:"var(--red)",textShadow:"0 0 8px rgba(255,45,149,0.8)"},children:"LIVE"})]}),e.jsxs("div",{style:{position:"absolute",top:16,right:16,display:"flex",gap:10,zIndex:5},children:[e.jsx("button",{onClick:dr,title:"Vorheriger Song",style:{width:46,height:46,borderRadius:"50%",background:"linear-gradient(145deg, rgba(40,24,82,0.85) 0%, rgba(10,5,22,0.95) 100%)",color:"#fff",fontWeight:800,fontSize:"1.05rem",border:"1.5px solid rgba(255,209,102,0.35)",cursor:"pointer",display:"grid",placeItems:"center",padding:0,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",transition:"transform 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease"},onMouseEnter:o=>{o.currentTarget.style.transform="translateY(-2px) scale(1.05)",o.currentTarget.style.borderColor="var(--gold)",o.currentTarget.style.background="linear-gradient(145deg, rgba(255,209,102,0.28) 0%, rgba(40,24,82,0.95) 100%)",o.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 22px rgba(0,0,0,0.6), 0 0 22px rgba(255,209,102,0.45)"},onMouseLeave:o=>{o.currentTarget.style.transform="translateY(0) scale(1)",o.currentTarget.style.borderColor="rgba(255,209,102,0.35)",o.currentTarget.style.background="linear-gradient(145deg, rgba(40,24,82,0.85) 0%, rgba(10,5,22,0.95) 100%)",o.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55)"},children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",style:{filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.6))"},children:e.jsx("polyline",{points:"15 18 9 12 15 6"})})}),e.jsx("button",{onClick:lr,title:"Nächster Song",style:{width:46,height:46,borderRadius:"50%",background:"linear-gradient(145deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.95) 100%)",color:"#fff",fontWeight:800,fontSize:"1.05rem",border:"1.5px solid rgba(255,209,102,0.55)",cursor:"pointer",display:"grid",placeItems:"center",padding:0,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 18px rgba(0,0,0,0.55), 0 0 16px rgba(255,209,102,0.15)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",transition:"transform 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease"},onMouseEnter:o=>{o.currentTarget.style.transform="translateY(-2px) scale(1.05)",o.currentTarget.style.borderColor="#fff6cc",o.currentTarget.style.background="linear-gradient(145deg, rgba(255,209,102,0.35) 0%, rgba(40,24,82,0.95) 100%)",o.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 22px rgba(0,0,0,0.6), 0 0 28px rgba(255,209,102,0.55)"},onMouseLeave:o=>{o.currentTarget.style.transform="translateY(0) scale(1)",o.currentTarget.style.borderColor="rgba(255,209,102,0.55)",o.currentTarget.style.background="linear-gradient(145deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.95) 100%)",o.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 18px rgba(0,0,0,0.55), 0 0 16px rgba(255,209,102,0.15)"},children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",style:{filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.6))"},children:e.jsx("polyline",{points:"9 18 15 12 9 6"})})})]}),e.jsxs("div",{style:{position:"relative",zIndex:2,padding:"64px 40px 44px",minHeight:"300px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center"},children:[m?e.jsx(e.Fragment,{children:e.jsxs("div",{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,width:"calc(100% - 80px)",maxWidth:"100%"},children:[e.jsx("h2",{style:{fontSize:"clamp(2rem, calc(4.5 * var(--vw)), 3rem)",margin:0,fontWeight:800,letterSpacing:"-0.025em",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"#fff",lineHeight:1.15,maxWidth:"100%",filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 2px 10px rgba(0,0,0,0.65)) drop-shadow(0 4px 24px rgba(0,0,0,0.5))"},children:B(m.title)}),e.jsxs("p",{style:{fontSize:"clamp(0.95rem, calc(1.6 * var(--vw)), 1.15rem)",color:"#e6dcf7",margin:0,fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",lineHeight:1.4,maxWidth:"100%",filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 2px 8px rgba(0,0,0,0.6)) drop-shadow(0 4px 18px rgba(0,0,0,0.45))"},children:[B(m.artist),e.jsx("span",{style:{color:"var(--muted)",margin:"0 8px"},children:"·"}),B(we[m.cc]||m.cc.toUpperCase())]})]})}):e.jsxs("div",{style:{textAlign:"center",padding:14},children:[e.jsxs("h3",{children:["Startnummer ",i+1]}),e.jsx("p",{className:"empty",style:{margin:"4px 0 14px"},children:"Kein Song zugewiesen."}),e.jsx("button",{className:"primary",onClick:()=>Y("picker",{entryId:l.id}),children:"＋ Song hinzufügen"})]}),m&&e.jsx("div",{style:{position:"absolute",left:24,bottom:22,zIndex:3},children:e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10,padding:"8px 16px",borderRadius:999,background:"linear-gradient(135deg, rgba(255,209,102,0.22) 0%, rgba(30,18,60,0.92) 100%)",border:"1.5px solid rgba(255,209,102,0.6)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.55), 0 0 22px rgba(255,209,102,0.2)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)"},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.62rem",fontWeight:800,letterSpacing:"0.14em",color:"var(--gold)",textTransform:"uppercase",opacity:.85,filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.7))"},children:t==="final"?"Startnr.":p?"Status":"Startnr."}),e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.5rem",fontWeight:400,letterSpacing:"0.04em",color:"#fff",lineHeight:1,filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.7)) drop-shadow(0 0 10px rgba(255,209,102,0.5))"},children:t==="final"?j:p?"AQ":j})]})}),m&&d!==null&&e.jsxs("div",{style:{position:"absolute",left:"50%",bottom:18,transform:"translateX(-50%)",zIndex:3,display:"flex",alignItems:"center",gap:10},children:[(()=>{const o=["#e0233c","#e0233c","#ec5a4a","#f28d80","#f8bfb5","#f5f5f5","#d0ebdc","#a4dcb6","#62c68a","#1aa85e","#ffd166","#ffd166","#a855f7"],f=Me=>[1,3,5].map(Ie=>parseInt(Me.slice(Ie,Ie+2),16)),x=Math.max(1,Math.min(12,d)),w=Math.floor(x),D=Math.min(12,w+1),G=x-w,h=f(o[w]),E=f(o[D]),k=h.map((Me,Ie)=>Math.round(Me+(E[Ie]-Me)*G)),M="rgb("+k.join(",")+")",ge=Math.round(Math.min(d/10,1)*360),Ce=d>10?Math.round(Math.min((d-10)/2,1)*360):0,pe=Vt(d);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{alignSelf:"center",display:"inline-flex",alignItems:"baseline",gap:8,padding:"7px 18px",borderRadius:999,background:"rgba(8,4,20,0.72)",border:"1px solid rgba(255,255,255,0.22)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.1), 0 6px 16px rgba(0,0,0,0.5)",backdropFilter:"blur(8px)"},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.58rem",fontWeight:800,letterSpacing:"0.16em",textTransform:"uppercase",color:"rgba(255,255,255,0.6)"},children:"Total"}),e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.45rem",lineHeight:1,color:"#fff"},children:s})]}),Ce>0?e.jsx("div",{title:"Durchschnitt – über 10 dank 12 Punkten",style:{width:74,height:74,borderRadius:"50%",padding:3,boxSizing:"border-box",flexShrink:0,background:`conic-gradient(from 0deg, #c084fc 0deg ${Ce}deg, rgba(255,255,255,0.1) ${Ce}deg 360deg)`,boxShadow:"0 0 22px rgba(168,85,247,0.55)"},children:e.jsx("div",{style:{width:"100%",height:"100%",borderRadius:"50%",padding:4,boxSizing:"border-box",flexShrink:0,background:`conic-gradient(from 0deg, ${M} 0deg ${ge}deg, rgba(255,255,255,0.12) ${ge}deg 360deg)`,boxShadow:`0 0 18px rgba(${k.join(",")},0.4), 0 8px 20px rgba(0,0,0,0.55)`},children:e.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",borderRadius:"50%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 78%)",boxShadow:"inset 0 3px 12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12)"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:pe.length>=4?"1.15rem":"1.5rem",lineHeight:1,color:M,textShadow:`0 0 14px rgba(${k.join(",")},0.55), 0 2px 5px rgba(0,0,0,0.75)`},children:pe}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.4rem",fontWeight:800,letterSpacing:"0.2em",color:"rgba(255,255,255,0.55)",marginTop:1},children:"Ø"})]})})}):e.jsx("div",{title:"Durchschnitt",style:{width:64,height:64,borderRadius:"50%",padding:4,boxSizing:"border-box",flexShrink:0,background:`conic-gradient(from 0deg, ${M} 0deg ${ge}deg, rgba(255,255,255,0.12) ${ge}deg 360deg)`,boxShadow:`0 0 18px rgba(${k.join(",")},0.4), 0 8px 20px rgba(0,0,0,0.55)`},children:e.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",borderRadius:"50%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"radial-gradient(circle at 50% 28%, #34205f 0%, #0c061c 78%)",boxShadow:"inset 0 3px 12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.12)"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:pe.length>=4?"1.15rem":"1.5rem",lineHeight:1,color:M,textShadow:`0 0 14px rgba(${k.join(",")},0.55), 0 2px 5px rgba(0,0,0,0.75)`},children:pe}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.4rem",fontWeight:800,letterSpacing:"0.2em",color:"rgba(255,255,255,0.55)",marginTop:1},children:"Ø"})]})})]})})(),C&&e.jsxs("div",{title:"Spanne: "+v+" Punkte",style:{display:"inline-flex",alignItems:"center",gap:7,padding:"7px 16px",borderRadius:999,fontFamily:"var(--display)",fontSize:"0.6rem",fontWeight:800,letterSpacing:"0.16em",textTransform:"uppercase",color:C==="Einigkeit"?"#bbf7d0":"#fecdd3",background:C==="Einigkeit"?"rgba(22,101,52,0.55)":"rgba(136,19,55,0.55)",border:"1px solid "+(C==="Einigkeit"?"rgba(134,239,172,0.6)":"rgba(253,164,175,0.6)"),boxShadow:"0 6px 16px rgba(0,0,0,0.5), 0 0 14px "+(C==="Einigkeit"?"rgba(74,222,128,0.25)":"rgba(255,77,109,0.25)"),backdropFilter:"blur(8px)"},children:[e.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:C==="Einigkeit"?"#4ade80":"#ff4d6d"}}),C]})]}),m&&A.length>0&&e.jsx("div",{style:{position:"absolute",right:24,bottom:22,zIndex:3,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",justifyContent:"flex-end"},children:A.map((o,f)=>{var M,ge,Ce,pe;const x=o.props.className||"",w=x.includes("gold"),D=x.includes("silver"),G=x.includes("bronze"),h=w?{grad:"linear-gradient(135deg, #ffd166 0%, #ffae00 100%)",fg:"#1d1d1d",br:"#fff6cc",glow:"rgba(255,209,102,0.55)"}:D?{grad:"linear-gradient(135deg, #ffffff 0%, #a3a3a3 100%)",fg:"#1d1d1d",br:"#ffffff",glow:"rgba(229,229,229,0.45)"}:G?{grad:"linear-gradient(135deg, #f5c896 0%, #cd7f32 100%)",fg:"#2a1500",br:"#f5c896",glow:"rgba(205,127,50,0.5)"}:{grad:"linear-gradient(135deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%)",fg:"#fff",br:"rgba(255,255,255,0.25)",glow:"rgba(0,0,0,0.4)"},E=((ge=(M=o.props.children[0])==null?void 0:M.props)==null?void 0:ge.children)||"",k=((pe=(Ce=o.props.children[1])==null?void 0:Ce.props)==null?void 0:pe.children)||"";return e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,padding:"8px 16px",borderRadius:999,background:h.grad,border:`1.5px solid ${h.br}`,boxShadow:`inset 0 1px 0 rgba(255,255,255,0.35), 0 6px 18px rgba(0,0,0,0.55), 0 0 20px ${h.glow}`},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.62rem",fontWeight:800,letterSpacing:"0.14em",textTransform:"uppercase",color:h.fg,opacity:.85},children:E}),e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.4rem",lineHeight:1,color:h.fg,letterSpacing:"0.02em"},children:k})]},f)})})]})]},i)}),e.jsx("div",{className:"live-flow-jury",style:{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"},children:U},"jury-"+i)]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginTop:40,marginBottom:18,paddingBottom:12,borderBottom:"1px solid rgba(148,94,255,0.2)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx("div",{style:{width:3,height:22,borderRadius:3,background:"linear-gradient(to bottom, var(--gold), var(--pink))",boxShadow:"0 0 10px rgba(255,209,102,0.5)"}}),e.jsx("h3",{style:{margin:0,fontSize:"1.25rem",letterSpacing:"-0.01em"},children:"Running Order"})]}),e.jsxs("span",{style:{fontSize:"0.7rem",fontWeight:800,color:"var(--gold)",background:"rgba(255,209,102,0.08)",padding:"4px 12px",borderRadius:999,border:"1px solid rgba(255,209,102,0.3)",letterSpacing:"0.08em",textShadow:"0 0 8px rgba(255,209,102,0.35)"},children:[n.length," Songs"]})]}),e.jsx("div",{className:"live-flow-queue",style:{display:"flex",flexWrap:"wrap",gap:12,paddingTop:8,paddingBottom:12,justifyContent:"flex-start",alignItems:"center"},children:q},"queue-"+i)]})},sa=()=>{const t=Re(b.yearId);if(!t)return cr();let a=b.tab;!t.shows[a]&&a!=="overview"&&a!=="battle"&&a!=="sb"&&a!=="stats"&&(a=t.shows.sf1?"sf1":t.shows.sf2?"sf2":t.shows.final?"final":"overview");const n=Ir();let i;t.shows[a]&&n?i=oa(a):t.shows[a]?i=ca(a):a==="overview"?i=da():a==="battle"?i=pr():a==="sb"?i=pa():a==="stats"&&(i=la(t));const l=String(t.year),y=!!t.shows.sf1,p=!!t.shows.sf2,N=!!t.shows.final,j=!!(t.city||t.hostCc),m=e.jsxs("div",{className:"year-host-bubble"+(Je(t)!=="esc"?" type-"+Je(t):""),onClick:()=>Y("editYear"),style:{cursor:"pointer",position:"relative","--flag-url":t.hostCc?`url('https://flagcdn.com/w320/${t.hostCc}.png')`:"none"},children:[e.jsx("span",{className:"year-host-year",children:B(l)}),!j&&Bt(t),j&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"year-host-divider",children:Bt(t)}),e.jsxs("div",{className:"year-host-text",children:[t.hostCc&&e.jsx("span",{className:"year-host-cc",children:B(we[t.hostCc]||t.hostCc.toUpperCase())}),t.city&&e.jsx("span",{className:"year-host-city",children:B(t.city)}),e.jsx(tr,{y:t,className:"venue-in-bubble"})]})]}),e.jsx("div",{className:"year-host-hover-popup",children:"✏️ Klicken zum Bearbeiten"})]}),u=[...r.years].sort((H,o)=>H.year-o.year||H.id.localeCompare(o.id)),R=u.findIndex(H=>H.id===t.id),F=R>0?u[R-1]:null,X=R>=0&&R<u.length-1?u[R+1]:null,_=(H,o,f=52)=>{const x=!o,w=H==="prev"?e.jsx("svg",{width:f<48?16:20,height:f<48?16:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",style:{filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.6))"},children:e.jsx("polyline",{points:"15 18 9 12 15 6"})}):e.jsx("svg",{width:f<48?16:20,height:f<48?16:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",style:{filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.6))"},children:e.jsx("polyline",{points:"9 18 15 12 9 6"})}),D=H==="prev"?o?"Vorheriges Jahr ("+o.year+")":"Kein früheres Jahr":o?"Nächstes Jahr ("+o.year+")":"Kein späteres Jahr";return e.jsx("button",{onClick:()=>{o&&Z(G=>({...G,yearId:o.id,view:"year",tab:o.shows.sf1?"sf1":o.shows.sf2?"sf2":o.shows.final?"final":"overview",subTab:"points",sortMode:"order",ovSubTab:"semis",editMode:!1,enter:!0}))},disabled:x,title:D,"aria-label":D,style:{display:"inline-grid",placeItems:"center",width:f,height:f,padding:0,borderRadius:"50%",background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(148,94,255,0.35)",color:"#fff",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",cursor:x?"not-allowed":"pointer",opacity:x?.3:1,transition:"transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, opacity 0.15s ease",flexShrink:0},onMouseEnter:G=>{x||(G.currentTarget.style.transform=H==="prev"?"translateX(-2px)":"translateX(2px)",G.currentTarget.style.borderColor="rgba(168,85,247,0.8)",G.currentTarget.style.background="linear-gradient(145deg, rgba(40,24,82,0.98) 0%, rgba(20,10,45,1) 100%)",G.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 10px 28px rgba(0,0,0,0.6), 0 0 28px rgba(168,85,247,0.35)")},onMouseLeave:G=>{x||(G.currentTarget.style.transform="translateX(0)",G.currentTarget.style.borderColor="rgba(148,94,255,0.35)",G.currentTarget.style.background="linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",G.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)")},children:w})},L=e.jsx("div",{className:"year-pinbar"+(_e?" is-visible":""),children:e.jsxs("div",{className:"year-pin-bubble"+(Je(t)!=="esc"?" type-"+Je(t):""),onClick:()=>Y("editYear"),title:"Klicken zum Bearbeiten",style:{"--flag-url":t.hostCc?`url('https://flagcdn.com/w320/${t.hostCc}.png')`:"none"},children:[e.jsx("span",{className:"year-pin-year",children:B(l)}),Bt(t),j&&e.jsx("div",{className:"year-pin-divider"}),j&&e.jsxs("div",{className:"year-pin-text",children:[t.hostCc&&e.jsx("span",{className:"year-pin-cc",children:B(we[t.hostCc]||t.hostCc.toUpperCase())}),t.city&&e.jsx("span",{className:"year-pin-city",children:B(t.city)})]})]})}),U=e.jsxs("div",{style:{textAlign:"center",marginBottom:24},children:[e.jsx("img",{src:"./ESCLOGO.png",alt:"Eurovision Song Contest",style:{display:"block",margin:"0 auto 16px",height:90,width:"auto",filter:"drop-shadow(0 4px 16px rgba(0,0,0,0.5)) drop-shadow(0 0 16px rgba(255,45,149,0.15)) drop-shadow(0 0 6px rgba(255,209,102,0.15))"}}),e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:14,paddingTop:18},children:[_("prev",F),m,_("next",X)]})]}),K=n?{background:"rgba(255,255,255,0.04)",color:"var(--muted)",borderColor:"rgba(148,94,255,0.25)",fontWeight:600,fontSize:"0.82rem",padding:"7px 14px",opacity:.75}:{background:"linear-gradient(135deg, rgba(255,45,149,0.14) 0%, rgba(168,85,247,0.1) 100%)",color:"#ffd6ea",borderColor:"rgba(255,45,149,0.35)",fontWeight:700,fontSize:"0.85rem",padding:"8px 18px",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(255,45,149,0.12)"},d=(r.liveState[b.yearId]||{}).activeTab,v=e.jsxs("div",{className:"tabs",children:[y&&e.jsx("button",{style:{width:130},className:(b.tab==="sf1"?"on":"")+(d==="sf1"?" live-active":""),onClick:()=>ht("sf1"),children:"Semi-final 1"}),p&&e.jsx("button",{style:{width:130},className:(b.tab==="sf2"?"on":"")+(d==="sf2"?" live-active":""),onClick:()=>ht("sf2"),children:"Semi-final 2"}),N&&e.jsx("button",{style:{width:130},className:(b.tab==="final"?"on":"")+(d==="final"?" live-active":"")+" final-tab",onClick:()=>ht("final"),children:"Grand Final"})]}),C=H=>{if(!H)return"";const o=new Date(H+"T00:00:00");if(isNaN(o))return"";const f=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];return o.getDate()+". "+f[o.getMonth()]+" "+o.getFullYear()},A=t.showDates||{};A[b.tab];const q=e.jsxs("div",{style:{marginBottom:20},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16,width:"100%"},children:[e.jsx("div",{style:{flex:1,display:"flex",justifyContent:"flex-start"},children:v}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:10,flexShrink:0},children:[t.shows[b.tab]&&n&&e.jsxs("button",{className:"pd-hide-btn"+(r.livePredictionMode?" on":""),onClick:()=>oe(H=>({...H,livePredictionMode:!H.livePredictionMode})),title:"Predictions dieser Show für alle anzeigen",style:{height:38},children:[e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("circle",{cx:"12",cy:"12",r:"5"}),e.jsx("circle",{cx:"12",cy:"12",r:"1.2",fill:"currentColor"})]}),e.jsx("span",{children:"Predictions"})]}),t.shows[b.tab]&&e.jsx("button",{onClick:Fr,style:K,onMouseEnter:H=>{n?(H.currentTarget.style.opacity="1",H.currentTarget.style.borderColor="rgba(255,77,109,0.6)",H.currentTarget.style.color="#ffb3c1"):(H.currentTarget.style.transform="translateY(-1px)",H.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 14px rgba(255,45,149,0.22)")},onMouseLeave:H=>{n?(H.currentTarget.style.opacity="0.75",H.currentTarget.style.borderColor="rgba(148,94,255,0.25)",H.currentTarget.style.color="var(--muted)"):(H.currentTarget.style.transform="translateY(0)",H.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(255,45,149,0.12)")},title:n?"Live-Modus verlassen":"Live-Modus starten",children:n?e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,opacity:.9},children:[e.jsx("span",{style:{fontSize:"0.7rem",letterSpacing:"0.1em"},children:"●"}),e.jsx("span",{style:{fontSize:"0.78rem",letterSpacing:"0.04em"},children:"Live verlassen"})]}):e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:7},children:[e.jsx("span",{style:{display:"inline-block",width:8,height:8,borderRadius:"50%",background:"var(--red)",boxShadow:"0 0 8px var(--red)"}}),e.jsx("span",{style:{letterSpacing:"0.03em"},children:"Live Mode"})]})})]}),e.jsx("div",{style:{flex:1,display:"flex",justifyContent:"flex-end"},children:e.jsxs("div",{className:"tabs",children:[e.jsx("button",{style:{width:130},className:b.tab==="battle"?"on":"",onClick:()=>ht("battle"),children:"Predictions"}),e.jsx("button",{style:{width:130},className:b.tab==="sb"?"on":"",onClick:()=>ht("sb"),children:"Scoreboard"}),e.jsx("button",{style:{width:130},className:b.tab==="stats"?"on":"",onClick:()=>ht("stats"),children:"Statistics"})]})})]}),(b.tab==="sf1"||b.tab==="sf2"||b.tab==="final")&&A[b.tab]&&e.jsx("div",{style:{textAlign:"center",margin:"14px 0 12px"},children:e.jsxs("div",{className:"tb-date",style:{display:"inline-flex",alignItems:"center",gap:14,padding:"8px 20px 8px 10px",borderRadius:999,background:"linear-gradient(145deg, rgba(20,10,45,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(148,94,255,0.35)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.5), 0 0 20px rgba(168,85,247,0.12)",transition:"all 0.2s ease"},children:[e.jsx("div",{className:"tb-date-ico",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3.5",y:"5",width:"17",height:"15.5",rx:"3"}),e.jsx("path",{d:"M3.5 10h17M8 3v4M16 3v4"})]})}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"1rem",fontWeight:800,letterSpacing:"-0.01em",color:"#ffffff",textShadow:"0 2px 4px rgba(0,0,0,0.8)",whiteSpace:"nowrap"},children:C(A[b.tab])}),e.jsx("div",{style:{width:1,height:22,background:"linear-gradient(to bottom, transparent, rgba(148,94,255,0.5), transparent)",flexShrink:0}}),e.jsxs("span",{style:{display:"inline-flex",alignItems:"baseline",gap:6,whiteSpace:"nowrap"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.05rem",color:"var(--violet)",letterSpacing:"0.03em",textShadow:"0 0 8px rgba(168,85,247,0.4)",lineHeight:1},children:A[b.tab+"Time"]||"21:00"}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.6rem",fontWeight:800,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--violet)",textShadow:"0 0 8px rgba(168,85,247,0.4)"},children:"Uhr"})]})]})}),e.jsx("div",{style:{borderBottom:"1px solid var(--line)",marginBottom:16}})]});return e.jsxs(e.Fragment,{children:[L,U,q,e.jsx("div",{className:"tab-body",children:i},b.tab)]})},la=t=>{const a=r.jury,n=c=>{const S=a.findIndex(V=>V.id===c);return wt[(S<0?0:S)%wt.length]},i=String(t.year),l=(c,S)=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,margin:"34px 0 16px"},children:[e.jsx("div",{style:{width:3,height:20,borderRadius:3,background:"linear-gradient(to bottom, var(--gold), var(--pink))",boxShadow:"0 0 10px rgba(255,209,102,0.5)"}}),e.jsx("h3",{style:{margin:0,fontSize:"1.1rem",letterSpacing:"-0.01em"},children:c})]}),y=(c,S)=>e.jsx("div",{style:{fontFamily:"var(--display)",fontSize:"0.72rem",fontWeight:800,letterSpacing:"0.14em",textTransform:"uppercase",color:S||"var(--muted)",margin:"0 0 8px 4px"},children:c}),p=({icon:c,title:S,value:V,subtitle:Q,accent:te})=>e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",border:`1px solid ${te||"rgba(94,58,168,0.4)"}`,borderRadius:18,padding:"16px 18px",display:"flex",flexDirection:"column",gap:6,boxShadow:te?`inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4), 0 0 16px ${te}22`:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontSize:"1.3rem",filter:"drop-shadow(0 2px 6px rgba(0,0,0,0.5))"},children:c}),e.jsx("span",{style:{fontSize:"0.68rem",fontWeight:800,color:"var(--muted)",letterSpacing:"0.12em",textTransform:"uppercase"},children:S})]}),e.jsx("div",{style:{fontFamily:"var(--display)",fontSize:"1.4rem",fontWeight:800,color:te||"var(--ink)",letterSpacing:"-0.01em",lineHeight:1.2,textShadow:te?`0 0 12px ${te}66`:"none"},children:V}),Q&&e.jsx("div",{style:{fontSize:"0.76rem",color:"var(--muted)",fontWeight:500,lineHeight:1.35},children:Q})]}),N=e.jsxs("div",{style:{textAlign:"center",margin:"8px 0 26px"},children:[e.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.9rem"},children:["📊 Statistiken ",i,Bt(t)]}),e.jsx("p",{className:"hint",style:{margin:0},children:"Rekorde, Profile und Vergleiche aus diesem Wettbewerb."})]}),j=new Set,m=[];for(const c in t.shows)for(const S of t.shows[c]||[]){if(!S.songId||S.dq||j.has(S.songId))continue;const V=ie(S.songId);if(!V)continue;j.add(S.songId);const Q=Ze(S.songId),te=Q?{}:Xe(S),be=[];a.forEach(Ne=>{te[Ne.id]&&be.push({jid:Ne.id,v:te[Ne.id]})});const ze=be.reduce((Ne,Ge)=>Ne+Ge.v,0);m.push({song:V,entry:S,boy:Q,pts:be,sum:ze,avg:be.length?ze/be.length:null})}const u=m.filter(c=>c.pts.length>0);if(!u.length)return e.jsxs(e.Fragment,{children:[N,e.jsx("div",{style:{padding:"26px 20px",borderRadius:18,textAlign:"center",color:"var(--muted)",fontSize:"0.95rem",background:"linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px dashed rgba(148,94,255,0.3)"},children:"Noch keine Bewertungen in diesem Jahr – sobald Punkte eingetragen sind, erscheinen hier die Statistiken."})]});const R=(c,S)=>S.avg-c.avg||S.sum-c.sum,F=u.slice().sort(R),X=[1,2,3,4,5,6,7,8,9,10,12],_=[];u.forEach(c=>c.pts.forEach(S=>_.push(S.v)));const L=_.length,U=_.reduce((c,S)=>c+S,0)/L,K=_.filter(c=>c===12).length,s={};X.forEach(c=>{s[c]=0}),_.forEach(c=>{s[c]!==void 0&&s[c]++});const d=Math.max(1,...X.map(c=>s[c])),v=F[0],C=F.length>1?F[F.length-1]:null;let A=null,q=null;u.forEach(c=>{const S=c.pts.filter(Q=>Q.v===12).length,V=c.pts.filter(Q=>Q.v===1).length;S>0&&(!A||S>A.c)&&(A={s:c,c:S}),V>0&&(!q||V>q.c)&&(q={s:c,c:V})});const H=c=>{const S=c.pts.reduce((Q,te)=>te.v>Q.v?te:Q,c.pts[0]),V=c.pts.reduce((Q,te)=>te.v<Q.v?te:Q,c.pts[0]);return{spread:S.v-V.v,hi:S,lo:V}};let o=null,f=null;u.filter(c=>c.pts.length>=2).forEach(c=>{const S=H(c);(!o||S.spread>o.sp.spread)&&(o={s:c,sp:S}),(!f||S.spread<f.sp.spread||S.spread===f.sp.spread&&c.pts.length>f.s.pts.length)&&(f={s:c,sp:S})});const x=F.filter(c=>c.sum>=40),w=F.filter(c=>c.sum>=35).length,D=F.filter(c=>c.sum<15).length,G=[];G.push({icon:"👑",title:"Höchste Wertung",value:"Ø "+v.avg.toFixed(1),subtitle:v.song.title+" – "+v.song.artist+" · "+v.sum+" Pts",accent:"var(--gold)"}),C&&G.push({icon:"📉",title:"Niedrigste Wertung",value:"Ø "+C.avg.toFixed(1),subtitle:C.song.title+" – "+C.song.artist+" · "+C.sum+" Pts",accent:"#ff6b9d"}),A&&G.push({icon:"💜",title:"Meiste 12er",value:A.c+" × 12",subtitle:A.s.song.title+" – "+A.s.song.artist,accent:"var(--violet)"}),q&&G.push({icon:"💔",title:"Meiste 1er",value:q.c+" × 1",subtitle:q.s.song.title+" – "+q.s.song.artist,accent:"#f97316"}),o&&G.push({icon:"⚡",title:"Polarisierendster Song",value:"±"+o.sp.spread,subtitle:o.s.song.title+" · "+je(o.sp.hi.jid)+" "+o.sp.hi.v+" vs. "+je(o.sp.lo.jid)+" "+o.sp.lo.v,accent:"var(--pink)"}),f&&o&&f.s.song.id!==o.s.song.id&&G.push({icon:"🤝",title:"Einigster Song",value:f.sp.spread===0?"Einstimmig":"±"+f.sp.spread,subtitle:f.s.song.title+" · "+f.s.pts.length+" Bewertungen",accent:"var(--green)"}),G.push({icon:"💯",title:"Punkte-Club",value:w+(w===1?" Song":" Songs"),subtitle:"ab 35 Pts · davon "+x.length+" ab 40",accent:"var(--cyan)"}),G.push({icon:"🧊",title:"Keller",value:D+(D===1?" Song":" Songs"),subtitle:"unter 15 Pts",accent:"#93c5fd"});const h=F.length>5?F.slice(Math.max(5,F.length-3)).reverse():[],E=(c,S,V)=>{const Q=V==="top"&&S===1;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"7px 12px",borderRadius:12,background:Q?"linear-gradient(135deg, rgba(255,209,102,0.16) 0%, rgba(15,8,32,0.95) 100%)":"rgba(10,5,22,0.55)",border:Q?"1px solid rgba(255,209,102,0.45)":"1px solid rgba(94,58,168,0.3)"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.1rem",width:24,textAlign:"center",color:Q?"var(--gold)":V==="top"?"var(--muted)":"#ffb3c1"},children:S}),e.jsx(Lt,{cc:c.song.cc}),e.jsxs("div",{style:{minWidth:0,flex:1,display:"flex",flexDirection:"column",lineHeight:1.2},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:700,fontSize:"0.86rem",color:"var(--ink)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:B(c.song.title)}),e.jsx("span",{style:{fontSize:"0.7rem",color:"var(--muted)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:B(c.song.artist)})]}),e.jsxs("div",{style:{textAlign:"right",lineHeight:1.1},children:[e.jsx("div",{style:{fontFamily:"var(--number-font)",fontSize:"1.15rem",color:Q?"var(--gold)":"var(--cyan)"},children:c.avg.toFixed(1)}),e.jsxs("div",{style:{fontSize:"0.58rem",fontWeight:700,color:"var(--muted-dim)",letterSpacing:"0.08em"},children:["Σ ",c.sum]})]})]},c.song.id)},k=a.map(c=>{const S=[];u.forEach(Oe=>{const xe=Oe.pts.find(Ye=>Ye.jid===c.id);xe&&S.push({s:Oe,v:xe.v})});const V=S.length,Q=V?S.reduce((Oe,xe)=>Oe+xe.v,0)/V:null,te={};X.forEach(Oe=>{te[Oe]=0}),S.forEach(Oe=>{te[Oe.v]!==void 0&&te[Oe.v]++});const be=V?S.reduce((Oe,xe)=>xe.v>Oe.v?xe:Oe,S[0]):null,ze=V?S.reduce((Oe,xe)=>xe.v<Oe.v?xe:Oe,S[0]):null;let Ne=0,Ge=0;return S.forEach(Oe=>{const xe=Oe.s.pts.filter(Ye=>Ye.jid!==c.id);xe.length&&(Ne+=Math.abs(Oe.v-xe.reduce((Ye,ma)=>Ye+ma.v,0)/xe.length),Ge++)}),{j:c,n:V,avg:Q,dist:te,hi:be,lo:ze,quirk:Ge?Ne/Ge:null}}),M=k.filter(c=>c.n>0),ge=M.length>1?M.reduce((c,S)=>S.avg<c.avg?S:c):null,Ce=M.length>1?M.reduce((c,S)=>S.avg>c.avg?S:c):null,pe=!!(ge&&Ce&&ge.avg!==Ce.avg),Me=M.filter(c=>c.quirk!==null),Ie=Me.length>1?Me.reduce((c,S)=>S.quirk>c.quirk?S:c):null,pt=c=>{const S=n(c.j.id),V=Math.max(1,...X.map(be=>c.dist[be])),Q=[];pe&&ge.j.id===c.j.id&&Q.push("🧊 Strengster"),pe&&Ce.j.id===c.j.id&&Q.push("🎁 Großzügigster"),Ie&&Ie.j.id===c.j.id&&Q.push("🦄 Eigensinnigster");const te=(be,ze)=>e.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 4px",borderRadius:10,background:"rgba(0,0,0,0.28)"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.25rem",lineHeight:1,color:`rgb(${S})`},children:ze}),e.jsx("span",{style:{fontSize:"0.52rem",fontWeight:800,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--muted)"},children:be})]});return e.jsxs("div",{style:{borderRadius:18,padding:"14px 16px 12px",background:`linear-gradient(145deg, rgba(${S},0.12) 0%, rgba(15,8,32,0.98) 70%)`,border:`1px solid rgba(${S},0.45)`,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)",display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"1rem",color:`rgb(${S})`},children:B(c.j.name)}),Q.map(be=>e.jsx("span",{style:{fontSize:"0.62rem",fontWeight:800,padding:"2px 8px",borderRadius:999,color:"var(--ink)",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.14)"},children:be},be))]}),c.n===0?e.jsx("div",{style:{fontSize:"0.8rem",color:"var(--muted)",fontStyle:"italic"},children:"Noch keine Bewertungen."}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:8},children:[te("Ø Punkte",c.avg.toFixed(1)),te("Bewertungen",c.n),te("Eigensinn",c.quirk===null?"–":"±"+c.quirk.toFixed(1))]}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:3,height:44},children:X.map(be=>{const ze=c.dist[be];return e.jsx("div",{title:ze+"× "+be,style:{flex:1,height:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"center"},children:e.jsx("div",{style:{width:"100%",height:ze?Math.max(14,ze/V*100)+"%":"3px",borderRadius:4,background:ze?tt(st(be)).background:"rgba(255,255,255,0.08)"}})},be)})}),e.jsx("div",{style:{display:"flex",gap:3,marginTop:3},children:X.map(be=>e.jsx("span",{style:{flex:1,textAlign:"center",fontSize:"0.5rem",fontWeight:700,color:"var(--muted-dim)"},children:be},be))})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:3,fontSize:"0.74rem",color:"var(--muted)",lineHeight:1.3},children:[e.jsxs("div",{children:["⬆ Höchste: ",e.jsx("b",{style:{color:"var(--ink)"},children:B(c.hi.s.song.title)})," (",c.hi.v,")"]}),c.lo.s.song.id!==c.hi.s.song.id&&e.jsxs("div",{children:["⬇ Tiefste: ",e.jsx("b",{style:{color:"var(--ink)"},children:B(c.lo.s.song.title)})," (",c.lo.v,")"]})]})]})]},c.j.id)},it=e.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:8,height:120,padding:"0 4px"},children:X.map(c=>{const S=s[c];return e.jsxs("div",{style:{flex:1,height:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"center",gap:4},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"0.9rem",lineHeight:1,color:S?"var(--ink)":"var(--muted-dim)"},children:S}),e.jsx("div",{style:{width:"100%",height:S?Math.max(8,S/d*62)+"%":"3px",borderRadius:6,background:S?tt(st(c)).background:"rgba(255,255,255,0.08)"}}),e.jsx("span",{style:{fontFamily:"var(--display)",fontSize:"0.7rem",fontWeight:800,color:"var(--muted)"},children:c})]},c)})}),Be=Object.keys(Tt).filter(c=>t.shows[c]).map(c=>{const S=new Set;let V=0,Q=0,te=0,be=null;return(t.shows[c]||[]).forEach(ze=>{if(!ze.songId||ze.dq||S.has(ze.songId))return;const Ne=m.find(Ge=>Ge.song.id===ze.songId);!Ne||Ne.pts.length===0||(S.add(ze.songId),te++,Ne.pts.forEach(Ge=>{V+=Ge.v,Q++}),(!be||Ne.avg>be.avg||Ne.avg===be.avg&&Ne.sum>be.sum)&&(be=Ne))}),{key:c,avg:Q?V/Q:null,count:Q,ratedS:te,total:(t.shows[c]||[]).length,bestS:be}}).filter(c=>c.avg!==null),Qe=[];for(let c=0;c<a.length;c++)for(let S=c+1;S<a.length;S++){let V=0,Q=0;u.forEach(te=>{const be=te.pts.find(Ne=>Ne.jid===a[c].id),ze=te.pts.find(Ne=>Ne.jid===a[S].id);be&&ze&&(V+=Math.abs(be.v-ze.v),Q++)}),Q>0&&Qe.push({a:a[c],b:a[S],diff:V/Q,n:Q})}Qe.sort((c,S)=>c.diff-S.diff);const Ve=c=>{let S;c.diff<1.5?S="74,222,128":c.diff<3?S="34,211,238":c.diff<4.5?S="255,209,102":c.diff<6?S="249,115,22":S="255,77,109";const V=Q=>e.jsx("span",{style:{width:9,height:9,borderRadius:"50%",background:`rgb(${n(Q)})`,boxShadow:`0 0 6px rgba(${n(Q)},0.7)`,flexShrink:0}});return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"9px 14px",borderRadius:12,background:`rgba(${S},0.08)`,border:`1px solid rgba(${S},0.35)`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,minWidth:170,fontSize:"0.84rem",fontWeight:700,color:"var(--ink)"},children:[V(c.a.id),B(c.a.name),e.jsx("span",{style:{color:"var(--muted-dim)"},children:"×"}),V(c.b.id),B(c.b.name)]}),e.jsx("div",{style:{flex:1,height:6,borderRadius:999,background:"rgba(255,255,255,0.08)",overflow:"hidden"},children:e.jsx("div",{style:{width:Math.max(6,100-c.diff*10)+"%",height:"100%",borderRadius:999,background:`rgb(${S})`}})}),e.jsx("div",{style:{fontFamily:"var(--number-font)",fontSize:"1.05rem",color:`rgb(${S})`,minWidth:48,textAlign:"right"},children:c.diff.toFixed(2)}),e.jsxs("div",{style:{fontSize:"0.62rem",fontWeight:700,color:"var(--muted-dim)",minWidth:54,textAlign:"right"},children:[c.n," Songs"]})]},c.a.id+"-"+c.b.id)},et=t.shows.final||[],gt=u.map(c=>{const S=et.find(V=>V.songId===c.song.id&&!V.dq);return S&&S.place?{...c,place:S.place}:null}).filter(Boolean);let Se=null;if(gt.length>=4){const c=gt.slice().sort(R),S=gt.slice().sort((xe,Ye)=>xe.place-Ye.place),V={},Q={};c.forEach((xe,Ye)=>{V[xe.song.id]=Ye+1}),S.forEach((xe,Ye)=>{Q[xe.song.id]=Ye+1});const te=gt.map(xe=>({s:xe,d:Q[xe.song.id]-V[xe.song.id],our:V[xe.song.id]})),be=te.reduce((xe,Ye)=>xe+Math.abs(Ye.d),0)/te.length,ze=te.reduce((xe,Ye)=>Ye.d>xe.d?Ye:xe,te[0]),Ne=te.reduce((xe,Ye)=>Ye.d<xe.d?Ye:xe,te[0]),Ge=c.slice(0,3).map(xe=>xe.song.id),Oe=S.slice(0,3).filter(xe=>Ge.indexOf(xe.song.id)!==-1).length;Se={n:gt.length,avgAbs:be,loved:ze,lessLoved:Ne,hits:Oe,ourWinner:c[0]}}const It=et.filter(c=>c.songId&&!c.dq&&c.place!==void 0&&c.place!==null),St=a.map(c=>{let S=0,V=0,Q=0,te=null;return It.forEach(be=>{const ze=(r.pred[be.id]||{})[c.id];if(ze==null)return;const Ne=Math.abs(ze-be.place);S+=Ne,V++,Ne===0&&Q++,(!te||Ne>te.d)&&(te={d:Ne,e:be,v:ze})}),{j:c,sum:S,n:V,exact:Q,bad:te,avg:V?S/V:null}}).filter(c=>c.n>0),Pe=St.length>1?St.reduce((c,S)=>S.avg<c.avg?S:c):null,ft=a.map(c=>{let S=0,V=0;return["sf1","sf2"].forEach(Q=>(t.shows[Q]||[]).forEach(te=>{te.place===void 0||te.place===null||ct(te)[c.id]===!1&&(V++,te.place>10&&S++)})),{j:c,correct:S,total:V}}).filter(c=>c.total>0),ot=[{icon:"🎵",label:"Songs bewertet",value:u.length+" / "+m.length},{icon:"🗳️",label:"Bewertungen",value:String(L)},{icon:"📈",label:"Gesamt-Ø",value:U.toFixed(2)},{icon:"💜",label:"12er vergeben",value:String(K)}];return e.jsxs(e.Fragment,{children:[N,e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(170px, 1fr))",gap:12},children:ot.map(c=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:16,background:"linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",border:"1px solid rgba(94,58,168,0.4)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"},children:[e.jsx("span",{style:{fontSize:"1.5rem"},children:c.icon}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",lineHeight:1.1},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.6rem",color:"var(--gold)"},children:c.value}),e.jsx("span",{style:{fontSize:"0.62rem",fontWeight:800,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--muted)"},children:c.label})]})]},c.label))}),l("🏆 Rekorde"),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))",gap:14},children:G.map(c=>e.jsx(p,{icon:c.icon,title:c.title,value:c.value,subtitle:c.subtitle,accent:c.accent},c.title))}),l("⭐ Unser Ranking"),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:18,alignItems:"start"},children:[e.jsxs("div",{children:[y("Top 5","var(--gold)"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:F.slice(0,5).map((c,S)=>E(c,S+1,"top"))})]}),h.length>0&&e.jsxs("div",{children:[y("Flop "+h.length,"#ffb3c1"),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:h.map(c=>E(c,F.indexOf(c)+1,"flop"))})]})]}),l("🧑‍⚖️ Jury-Profile"),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(270px, 1fr))",gap:14},children:k.map(c=>pt(c))}),e.jsx("p",{className:"hint",style:{margin:"10px 0 0 4px",fontSize:"0.74rem"},children:"Eigensinn = durchschnittlicher Abstand der eigenen Punkte zum Schnitt der anderen. Je höher, desto weiter weg vom Rest."}),l("📊 Punkteverteilung"),e.jsx("div",{style:{padding:"16px 18px 12px",borderRadius:18,background:"linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(94,58,168,0.3)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"},children:it}),Be.length>0&&e.jsxs(e.Fragment,{children:[l("🎬 Die Shows im Vergleich"),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:14},children:Be.map(c=>{const S=c.key==="final",V=S?"var(--gold)":"var(--cyan)",Q=Math.max(0,Math.min(100,c.avg/12*100));return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"16px 18px 14px",borderRadius:18,background:S?"linear-gradient(145deg, rgba(80,50,20,0.28) 0%, rgba(15,8,32,0.98) 100%)":"linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",border:S?"1px solid rgba(255,209,102,0.4)":"1px solid rgba(94,58,168,0.4)",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)"},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"0.7rem",letterSpacing:"0.14em",textTransform:"uppercase",color:S?"var(--gold)":"var(--muted)"},children:Tt[c.key]}),e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"2.4rem",lineHeight:1,color:V},children:c.avg.toFixed(2)}),e.jsx("div",{style:{width:"100%",height:5,borderRadius:999,background:"rgba(255,255,255,0.08)",overflow:"hidden"},children:e.jsx("div",{style:{width:Q+"%",height:"100%",borderRadius:999,background:S?"linear-gradient(90deg, #ffae00, #ffd166)":"linear-gradient(90deg, #3b82f6, #22d3ee)"}})}),e.jsxs("span",{style:{fontSize:"0.62rem",fontWeight:700,color:"var(--muted-dim)",letterSpacing:"0.1em",textTransform:"uppercase"},children:["Ø Pts · ",c.ratedS," / ",c.total," Songs"]}),c.bestS&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,maxWidth:"100%",fontSize:"0.76rem",color:"var(--muted)"},children:[e.jsx("span",{children:"⭐"}),e.jsx(Lt,{cc:c.bestS.song.cc}),e.jsx("b",{style:{color:"var(--ink)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:B(c.bestS.song.title)}),e.jsxs("span",{children:["Ø ",c.bestS.avg.toFixed(1)]})]})]},c.key)})})]}),Qe.length>0&&e.jsxs(e.Fragment,{children:[l("🔍 Geschmacks-Match"),e.jsx("p",{className:"hint",style:{margin:"-6px 0 12px 4px"},children:"Durchschnittlicher Punkte-Abstand pro Paar in diesem Jahr. Kürzerer Balken und höhere Zahl = unterschiedlicher Geschmack."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Qe.map(c=>Ve(c))})]}),Se&&e.jsxs(e.Fragment,{children:[l("🌍 Wir vs. Europa"),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))",gap:14},children:[e.jsx(p,{icon:"🧭",title:"Ø Abstand zum Ergebnis",value:"±"+Se.avgAbs.toFixed(1)+" Plätze",subtitle:Se.n+" Songs im Grand Final verglichen",accent:"var(--cyan)"}),e.jsx(p,{icon:"🏆",title:"Unser Favorit",value:"Platz "+Se.ourWinner.place,subtitle:Se.ourWinner.song.title+" – im Grand Final",accent:"var(--gold)"}),e.jsx(p,{icon:"🎯",title:"Podium-Treffer",value:Se.hits+" / 3",subtitle:"Überschneidung unserer Top 3 mit dem echten Podium",accent:"var(--green)"}),Se.loved.d>0&&e.jsx(p,{icon:"💎",title:"Unser Geheimtipp",value:"+"+Se.loved.d+" Plätze",subtitle:Se.loved.s.song.title+" · bei uns #"+Se.loved.our+", im Finale Platz "+Se.loved.s.place,accent:"var(--violet)"}),Se.lessLoved.d<0&&e.jsx(p,{icon:"🌐",title:"Europas Liebling",value:Math.abs(Se.lessLoved.d)+" Plätze höher",subtitle:Se.lessLoved.s.song.title+" · bei uns #"+Se.lessLoved.our+", im Finale Platz "+Se.lessLoved.s.place,accent:"var(--pink)"})]})]}),St.length>0&&e.jsxs(e.Fragment,{children:[l("🎯 Prediction-Check"),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:14},children:St.map(c=>{const S=n(c.j.id),V=Pe&&Pe.j.id===c.j.id,Q=c.bad?ie(c.bad.e.songId):null;return e.jsxs("div",{style:{borderRadius:18,padding:"14px 16px",background:`linear-gradient(145deg, rgba(${S},0.12) 0%, rgba(15,8,32,0.98) 70%)`,border:`1px solid rgba(${S},0.45)`,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)",display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"1rem",color:`rgb(${S})`},children:B(c.j.name)}),V&&e.jsx("span",{style:{fontSize:"0.62rem",fontWeight:800,padding:"2px 8px",borderRadius:999,color:"var(--ink)",background:"rgba(255,209,102,0.14)",border:"1px solid rgba(255,209,102,0.4)"},children:"👑 Beste Tipps"})]}),e.jsx("div",{style:{display:"flex",gap:8},children:[["Ø daneben",c.avg.toFixed(1)],["Gesamt",c.sum],["🎯 Treffer",c.exact]].map(te=>e.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 4px",borderRadius:10,background:"rgba(0,0,0,0.28)"},children:[e.jsx("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.25rem",lineHeight:1,color:`rgb(${S})`},children:te[1]}),e.jsx("span",{style:{fontSize:"0.52rem",fontWeight:800,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--muted)"},children:te[0]})]},te[0]))}),Q&&c.bad.d>0&&e.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--muted)",lineHeight:1.3},children:["Größter Fehltipp: ",e.jsx("b",{style:{color:"var(--ink)"},children:B(Q.title)})," (getippt ",c.bad.v,", geworden ",c.bad.e.place,")"]})]},c.j.id)})})]}),ft.length>0&&e.jsxs(e.Fragment,{children:[l("✕ X-Tipps in den Semis"),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))",gap:14},children:ft.map(c=>{const S=n(c.j.id),V=Math.round(c.correct/c.total*100);return e.jsxs("div",{style:{borderRadius:18,padding:"14px 16px",background:`linear-gradient(145deg, rgba(${S},0.12) 0%, rgba(15,8,32,0.98) 70%)`,border:`1px solid rgba(${S},0.45)`,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.4)",display:"flex",flexDirection:"column",gap:8},children:[e.jsx("span",{style:{fontFamily:"var(--display)",fontWeight:800,fontSize:"1rem",color:`rgb(${S})`},children:B(c.j.name)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{className:"xmark",style:{width:20,height:20,fontSize:"0.7rem"},children:"✕"}),e.jsxs("span",{style:{fontFamily:"var(--number-font)",fontSize:"1.7rem",lineHeight:1,color:c.correct===c.total?"var(--gold)":"var(--ink)"},children:[c.correct," / ",c.total]}),e.jsxs("span",{style:{fontSize:"0.7rem",fontWeight:800,color:"var(--muted)"},children:[V,"%"]})]}),e.jsx("div",{style:{height:5,borderRadius:999,background:"rgba(255,255,255,0.08)",overflow:"hidden"},children:e.jsx("div",{style:{width:V+"%",height:"100%",borderRadius:999,background:`rgb(${S})`}})}),e.jsx("span",{style:{fontSize:"0.7rem",color:"var(--muted)"},children:"X-Tipps, die wirklich ausgeschieden sind"})]},c.j.id)})})]})]})},da=()=>{const t=Re(b.yearId),a=Pt(),n=!!(t.shows.sf1||t.shows.sf2),i=n?e.jsxs("div",{className:"tabs",style:{border:"none",margin:"18px 0"},children:[e.jsx("button",{className:b.ovSubTab==="semis"?"on":"",onClick:()=>Z(j=>({...j,ovSubTab:"semis"})),children:"Semi-finals"}),e.jsx("button",{className:b.ovSubTab==="final"?"on":"",onClick:()=>Z(j=>({...j,ovSubTab:"final"})),children:"Grand Final"})]}):null,l=j=>e.jsx("div",{style:{display:"flex",gap:3,marginBottom:8,justifyContent:j?"flex-end":"flex-start",padding:"0 2px"},children:r.jury.map((m,u)=>e.jsx("div",{style:{width:30,textAlign:"center",fontSize:"0.68rem",fontWeight:700,color:"var(--muted)",letterSpacing:"0.05em"},title:B(m.name),children:B(a[u])},m.id))}),y=j=>{const m=Xe(j);return e.jsx("div",{className:"ov-pts",children:r.jury.map(u=>{const R=m[u.id],F=R?tt(st(R)):{};return e.jsx("span",{className:"ov-pt"+(R!=null?"":" none"),style:F,children:R??""},u.id)})})};if(b.ovSubTab==="final"||!n){const j=t.shows.final||[];return e.jsxs(e.Fragment,{children:[e.jsx("h2",{children:"Overview"}),e.jsx("p",{className:"hint",children:"Everyone's points side by side. Disqualified or non-qualifying countries are greyed out."}),i,e.jsxs("div",{className:"card",style:{marginTop:18},children:[e.jsx("h3",{style:{textAlign:"center",marginBottom:14,fontSize:"1.1rem"},children:"Grand Final"}),l(!1),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:5},children:j.map(m=>{const u=ie(m.songId),R=m.dq;return e.jsxs("div",{className:"ov-row-item",children:[y(m),u?e.jsx("span",{className:"ov-pill"+(R?" out":""),children:e.jsxs("div",{className:"song-info",children:[e.jsx(Lt,{cc:u.cc}),e.jsx("span",{children:e.jsx("b",{children:B(u.title)})})]})}):e.jsx("span",{className:"ov-pill out",children:e.jsx("div",{className:"song-info",children:e.jsx("span",{children:"–"})})}),e.jsx("div",{style:{flexGrow:1}}),e.jsx("span",{className:"ov-place",children:m.place?m.place+".":"–"})]},m.id)})})]})]})}const p=(j,m,u)=>{const R=t.shows[j]||[];return e.jsxs("div",{className:"ov-column",children:[e.jsx("div",{className:"ov-col-title",children:m}),l(u),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:R.map(F=>{const X=ie(F.songId),_=F.place&&F.place>10||F.dq,L=e.jsx("span",{className:"ov-place",children:F.place?F.place+".":"–"}),U=X?e.jsx("span",{className:"ov-pill"+(_?" out":""),children:e.jsxs("div",{className:"song-info",children:[e.jsx(Lt,{cc:X.cc}),e.jsx("span",{children:e.jsx("b",{children:B(X.title)})})]})}):e.jsx("span",{className:"ov-pill out",children:e.jsx("div",{className:"song-info",children:e.jsx("span",{children:"–"})})}),K=y(F);return e.jsx("div",{className:"ov-row-item",children:u?e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{flexGrow:1}}),L,U,K]}):e.jsxs(e.Fragment,{children:[K,U,e.jsx("div",{style:{flexGrow:1}}),L]})},F.id)})})]})};let N;return t.shows.sf1&&t.shows.sf2?N=e.jsxs(e.Fragment,{children:[p("sf1","Semi-final 1",!1),p("sf2","Semi-final 2",!0)]}):t.shows.sf1?N=p("sf1","Semi-final 1",!1):t.shows.sf2&&(N=p("sf2","Semi-final 2",!1)),e.jsxs(e.Fragment,{children:[e.jsx("h2",{children:"Overview"}),e.jsx("p",{className:"hint",children:"Everyone's points side by side. Disqualified or non-qualifying countries are greyed out."}),i,e.jsx("div",{className:"ov-grid-side",children:N})]})},ca=t=>{const a=Re(b.yearId),n=a.shows[t]||[],i=Pt(),l=n.reduce((o,f)=>f.songId&&!f.dq&&typeof f.place=="number"&&f.place>o?f.place:o,0),y={};r.jury.forEach(o=>{y[o.id]=0}),n.forEach(o=>{if(o.songId){const f=Xe(o);r.jury.forEach(x=>{f[x.id]&&(y[x.id]+=f[x.id])})}});let p=-1,N=99999;for(const o in y)y[o]>p&&(p=y[o]),y[o]<N&&(N=y[o]);(p===N||p===0)&&(p=-1,N=99999);const j={};r.jury.forEach(o=>{j[o.id]={correct:0,totalGuessed:0}}),t!=="final"&&n.forEach(o=>{const f=ct(o),x=o.place!==void 0&&o.place!==null?o.place>10:null;x!==null&&r.jury.forEach(w=>{f[w.id]===!1&&(j[w.id].totalGuessed++,x===!0&&j[w.id].correct++)})});const m=e.jsx("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",justifyContent:"center"},children:r.jury.map(o=>{const f=y[o.id];let x="var(--cyan)";f===p&&(x="var(--green)"),f===N&&(x="#ffb3c1");let w=null;if(t!=="final"){const D=j[o.id],G=D.totalGuessed>0&&D.correct===D.totalGuessed?"var(--gold)":"var(--muted)";w=e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:"0.7rem",fontWeight:700,borderLeft:"1px solid var(--line)",paddingLeft:8,color:G},children:[e.jsx("span",{className:"xmark",children:"✕"}),D.correct," / ",D.totalGuessed]})}return e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",border:"1px solid rgba(94,58,168,0.4)",padding:"7px 16px",borderRadius:999,fontSize:"0.83rem",fontWeight:700,display:"inline-flex",alignItems:"center",gap:8,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"},children:[e.jsx("span",{style:{color:"var(--ink)"},children:B(o.name)}),e.jsxs("span",{style:{color:x},children:[f," pts"]}),w]},o.id)})});let u=n.slice();b.sortMode==="place"&&u.sort((o,f)=>{const x=ie(o.songId),w=ie(f.songId);o.autoFinal!==void 0?o.autoFinal:x&&["de","fr","it","es","gb","kr"].indexOf(x.cc),f.autoFinal!==void 0?f.autoFinal:w&&["de","fr","it","es","gb","kr"].indexOf(w.cc);const D=o.place!==void 0&&o.place!==null?o.place:9999,G=f.place!==void 0&&f.place!==null?f.place:9999;return D!==G?D-G:n.indexOf(o)-n.indexOf(f)});let R=[];const F={};n.forEach(o=>{o.place&&(F[o.place]=(F[o.place]||0)+1)});const X=null,_=e.jsxs("div",{className:"tabs tabs-small edle-slider",style:{margin:0},children:[e.jsx("button",{className:b.sortMode==="order"?"on":"",onClick:()=>Z(o=>({...o,sortMode:"order"})),children:"Order"}),e.jsx("button",{className:b.sortMode==="place"?"on":"",onClick:()=>Z(o=>({...o,sortMode:"place"})),children:"Placement"})]}),L=null,U=a.showDates&&a.showDates[t]||null,K=a.showDates&&a.showDates[t+"Time"]||"21:00";U&&((o,f)=>{if(!o)return"";const x=new Date(o+"T00:00:00");if(isNaN(x))return"";const w=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];return x.getDate()+". "+w[x.getMonth()]+" "+x.getFullYear()+" · "+f+" Uhr"})(U,K);const d=e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"18px 0 16px",flexWrap:"wrap",gap:14},children:[e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",flex:1,justifyContent:"flex-start"},children:[X,L]}),e.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",flex:"auto"},children:m}),e.jsx("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",flex:1,justifyContent:"flex-end"},children:_})]}),v=[],C=[];a.splitAfter=a.splitAfter||{};const A=a.splitAfter[t]!==void 0?a.splitAfter[t]:Math.floor(u.length/2);for(let o=0;o<u.length;o++){const f=u[o],x=o+1,w=n.indexOf(f),D={item:f,index:w!==-1?w:o};x>A&&b.sortMode==="order"||b.sortMode==="place"&&o>=Math.ceil(u.length/2)?C.push(D):v.push(D)}const q=o=>{const f=o.item,x=o.index,w=ie(f.songId),D=Xe(f),G=ct(f),h=f.autoFinal!==void 0?f.autoFinal:w&&["de","fr","it","es","gb","kr"].indexOf(w.cc)!==-1;f.place!==void 0&&f.place!==null&&f.place<=10;let E;if(Ze(f.songId))E=e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"tiles",children:e.jsx("div",{className:"tile",style:{width:196,height:50,background:"linear-gradient(135deg, rgba(255,77,109,0.25) 0%, rgba(80,15,30,0.6) 100%)",border:"2.5px solid rgba(255,77,109,0.7)",borderRadius:12,color:"#ffb3c1",fontFamily:"var(--display)",fontSize:"0.85rem",fontWeight:800,letterSpacing:"0.12em",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 14px rgba(255,77,109,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",cursor:"default",pointerEvents:"none",flexShrink:0},title:"Boykott – keine Punkte",children:"🚫 BOYKOTT"})}),e.jsx("div",{className:"avg avg-ring",style:{visibility:"hidden"},children:e.jsx("div",{style:{width:40,height:40}})})]});else{const Se=r.jury.map(Pe=>D[Pe.id]).filter(Pe=>Pe),It=Se.reduce((Pe,ft)=>Pe+ft,0),At=Se.length?It/Se.length:null,St=r.jury.map((Pe,ft)=>{const ot=D[Pe.id],c=ne||Pe.id===z,S=G[Pe.id],V=Pe.id===z||ne,Q=f.place!==void 0&&f.place!==null?f.place<=10:null,te="tile"+(c?" me":"")+(ot!=null?"":" empty")+(c?"":" readonly"),be=ot?tt(st(ot)):{},ze=f.songId?"rating_"+f.songId+"_"+Pe.id:"",Ne=i[ft];let Ge="";t!=="final"&&!h&&S===!1&&(Ge=Q===null?"pend":Q===!1?"ok":"bad");const Oe=t!=="final"&&!h?B(Pe.name)+": "+(S===!1?"✕-Tipp":"Qualifiziert")+(Ge==="ok"?" – richtig geraten":Ge==="bad"?" – falsch geraten":Ge==="pend"?" – noch offen":"")+(V?" (klicken zum Ändern)":""):void 0;return e.jsxs("div",{className:"ltpk-wrap","data-s":Ge||void 0,style:{position:"relative",width:46,height:50},children:[e.jsx("button",{className:te,"data-flash-key":ze||void 0,style:{...be,position:"absolute",inset:0,width:"100%",height:"100%",zIndex:1},onClick:()=>c?Y("rating",{eId:f.id,jurId:Pe.id}):void 0,title:c?`Punkte: ${Pe.name}`:B(Pe.name),children:e.jsx("div",{className:"tile-value",style:{position:"relative",zIndex:1},children:ot??"–"})}),e.jsx("div",{onClick:t!=="final"&&!h?xe=>{xe.stopPropagation(),b.tab!=="battle"&&b.tab!=="sb"&&b.tab!=="stats"&&V&&Rr(f.id,Pe.id)}:void 0,className:"ltpk","data-s":Ge||void 0,style:{cursor:t!=="final"&&!h&&V?"pointer":"default"},title:Oe,children:Ne})]},Pe.id)});E=e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"tiles",style:{gap:4},children:St}),e.jsx(vr,{avg:At})]})}const k=f.place!==void 0&&f.place!==null?f.place:"",M=f.customNo!==void 0&&f.customNo!==null&&f.customNo!==""?parseFloat(f.customNo):Ht(f.id),ge=M%1!==0?"➔":M;let Ce=t!=="final"&&f.place!==void 0&&f.place!==null&&f.place>10;t==="final"&&(Ce=!1);const pe=Ze(f.songId);let Me=(f.place===1?" winner":"")+(Ce?" out":"")+(f.dq?" dq":"")+(t!=="final"&&h&&f.place!==1?" autofinal-row":"");t!=="final"&&h&&!Ce&&(Me+=" aq-row");const Ie=b.editMode?e.jsxs("div",{className:"sm-group",children:[e.jsx("button",{className:"ghost sm",onClick:()=>Hr(t,x),children:"▲"}),e.jsx("button",{className:"ghost sm",onClick:()=>qr(t,x),children:"▼"}),e.jsx("button",{className:"ghost sm",onClick:()=>Y("picker",{entryId:f.id}),children:"Change"}),e.jsx("button",{className:"ghost sm danger",onClick:()=>Kr(f.id),children:f.dq?"Undq":"DQ"})]}):null,pt=w?e.jsxs("div",{className:"meta",children:[e.jsxs("span",{children:[e.jsx("b",{className:"meta-title",style:w.title.length>27?{fontSize:Math.max(.7,29/w.title.length).toFixed(3)+"em"}:void 0,children:B(w.title)}),e.jsx("span",{className:"meta-artist",children:B(w.artist)})]}),Ie]}):e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("button",{className:"primary sm",onClick:()=>Y("picker",{entryId:f.id}),children:"＋ Song"}),Ie]}),it=w&&!f.dq&&(!pe||f.place===1)&&(f.place===1||f.place===2||f.place===3)?f.place:0,Be=!!(w&&pe),Qe=!!(w&&!f.dq&&!Be&&l>3&&f.place===l&&!(t!=="final"&&h)),Ve=t!=="final"&&h?e.jsxs("div",{className:"pl aq-pl",children:[e.jsx("div",{className:"aq-check",title:"Auto Qualifier – direkt im Finale",children:"✓"}),e.jsx("small",{className:"aq-cap",children:"AQ"})]}):e.jsxs("div",{className:"pl"+(it?" medal-"+it:"")+(Be?" flag-only":"")+(Qe?" last-pl":""),children:[(it>0||Be)&&e.jsx("span",{className:"medal-sticker",style:{backgroundImage:`url('https://flagcdn.com/w80/${w.cc}.png')`}}),e.jsx("input",{type:"number",min:"1",max:u.length,placeholder:"–",value:k,className:f.place&&F[f.place]>1?"dup":"",disabled:!w,onChange:Se=>{const It=parseInt(Se.target.value);oe(At=>({...At,years:At.years.map(Pe=>{const ft={};for(const ot in Pe.shows)ft[ot]=Pe.shows[ot].map(c=>{if(c.id!==f.id)return c;const S={...c};return It>0?S.place=It:delete S.place,S});return{...Pe,shows:ft}})}))},"aria-label":"Place"}),k!==""&&e.jsx("span",{className:"pl-val"+(String(k).length>1?" two":""),children:k})]}),et=w&&w.cc?{"--flag-url":`url('https://flagcdn.com/${w.cc}.svg')`}:{};pe&&f.place!==1&&(et.filter="grayscale(0.6)");const gt=w&&w.cc?e.jsx("div",{className:"cc-code",children:B(zt(w.cc))}):null;return e.jsxs("div",{className:"row "+Me+(it?" row-medal-"+it:""),style:et,children:[gt,e.jsx("div",{className:"no",onClick:()=>Y("editNo",{eId:f.id}),title:"Change order/status",children:B(ge)}),e.jsx("div",{className:"row-content",children:pt}),e.jsxs("div",{className:"row-right",style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx("div",{className:"stats",children:E}),Ve]})]},f.id)},H=b.editMode?e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:()=>_r(t),children:"＋ Running Order"}),e.jsx("button",{className:"ghost",onClick:()=>Yr(t),children:"− Remove Last"})]}):null;return e.jsxs(e.Fragment,{children:[d,R.length>0&&e.jsx("div",{className:"sc-sep sc-sep-open",children:"Platzierung"}),e.jsxs("div",{className:"list half-bar",style:{margin:"14px 0 10px"},children:[e.jsxs("div",{className:"half-lbl",children:[e.jsx("b",{children:"1"}),e.jsx("span",{children:"st Half"})]}),e.jsxs("div",{className:"half-lbl half-r",children:[e.jsx("b",{children:"2"}),e.jsx("span",{children:"nd Half"})]})]}),e.jsxs("div",{className:"list",style:{marginTop:0},children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:v.map(o=>q(o))}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:C.map(o=>q(o))})]}),R.length>0&&e.jsx("div",{className:"sc-gap",style:{height:40}}),R.length>0&&e.jsxs("div",{className:"sc-aq-box",style:{margin:"0"},children:[e.jsxs("div",{className:"sc-sep",children:["✓ Auto Qualifier",e.jsx("small",{children:"direkt im Finale"})]}),e.jsxs("div",{className:"list",style:{marginTop:0},children:[e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:R.slice(0,Math.ceil(R.length/2)).map(o=>q({item:o,index:n.indexOf(o)}))}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:R.slice(Math.ceil(R.length/2)).map(o=>q({item:o,index:n.indexOf(o)}))})]})]}),H]})},pr=t=>{const a=Re(b.yearId),n=+a.year>=2027,i=t||(n&&b.battleShow&&a.shows[b.battleShow]?b.battleShow:"final"),l=s=>{const d=ie(s.songId);return s.autoFinal!==void 0?s.autoFinal:!!(d&&["de","fr","it","es","gb","kr"].indexOf(d.cc)!==-1)},p=(i==="final"?a.shows.final||[]:(a.shows[i]||[]).filter(s=>!l(s))).filter(s=>ie(s.songId)&&!s.dq);p.sort((s,d)=>{const v=s.place!==void 0&&s.place!==null?s.place:9999,C=d.place!==void 0&&d.place!==null?d.place:9999;return v-C});const N=!!r.battleHidden,j=ne?"j3":z,m=[...r.jury].sort((s,d)=>s.id.localeCompare(d.id)),u={};r.jury.forEach(s=>{const d={};p.forEach(v=>{const C=(r.pred[v.id]||{})[s.id];C&&(d[C]=(d[C]||0)+1)}),u[s.id]=d});const R={};p.forEach(s=>{s.place!==void 0&&s.place!==null&&(R[s.place]=(R[s.place]||0)+1)});const F={};r.jury.forEach(s=>{F[s.id]={sum:0,count:0}}),p.forEach(s=>{const d=r.pred[s.id]||{},v=s.place;v!=null&&r.jury.forEach(C=>{const A=d[C.id];A!=null&&(F[C.id].sum+=Math.abs(A-v),F[C.id].count++)})});const X=p.map(s=>{const d=ie(s.songId),v=r.pred[s.id]||{},C=s.place,A=C!=null,q="pd-row pd-grid"+(C===1?" pd-gold":C===2?" pd-silver":C===3?" pd-bronze":""),H=d&&d.cc?{"--flag-url":`url('https://flagcdn.com/${d.cc}.svg')`}:{},o=m.map((x,w)=>{const D=v[x.id],G=x.id===j,h=N&&!G,E=ne||G,k=D??"";let M=e.jsx("span",{className:"battle-diff-cell",style:{color:"var(--muted-dim)",opacity:.6},children:"–"});if(D!=null&&A){const Me=Math.abs(D-C);M=Me===0?e.jsx("span",{className:"battle-diff-cell",style:tt(st(10)),children:e.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",style:{verticalAlign:"-2px"},children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("circle",{cx:"12",cy:"12",r:"4"})]})}):e.jsx("span",{className:"battle-diff-cell",style:tt(La(Me)),children:Me})}let ge;if(h)ge=e.jsx("span",{className:"hidden-pred",children:"•••"});else{const Me=D&&u[x.id][D]>1,Ie=parseInt(k),pt=Ie===1?" podium-1":Ie===2?" podium-2":Ie===3?" podium-3":"",it=!E,Be=it&&!pt?{background:"transparent",border:"1px solid transparent"}:{opacity:it?.8:1},Qe=i!=="final"&&Ie>10;Qe&&(Be.borderColor="#ff2e57",Be.color="#fff",Be.background="linear-gradient(160deg, rgba(255,46,87,0.55), rgba(120,10,35,0.7))",Be.boxShadow="0 0 12px rgba(255,46,87,0.55)"),ge=e.jsx("input",{type:"number",min:"1",max:p.length,defaultValue:k,className:"battle-input"+(Me?" dup":"")+pt+(Qe?" nqtip":""),readOnly:!E,disabled:!E,onBlur:Ve=>{const et=parseInt(Ve.target.value);oe(gt=>{const Se={...gt,pred:{...gt.pred}};return Se.pred[s.id]={...Se.pred[s.id]||{}},et>0?Se.pred[s.id][x.id]=et:delete Se.pred[s.id][x.id],Se})},onKeyDown:Ve=>{Ve.key==="Enter"&&Ve.currentTarget.blur()},style:Be},"pred-"+s.id+"-"+x.id+"-"+k)}const pe=i!=="final"&&!h&&parseInt(k)>10?e.jsx("span",{className:"pd-nq-tile",title:"Platz 11 oder schlechter = NQ",children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",stroke:"#fff",strokeWidth:"2.6",strokeLinecap:"round",children:e.jsx("path",{d:"M2.5 2.5l9 9M11.5 2.5l-9 9"})})}):null;return e.jsxs("div",{className:"pd-cell",style:{"--pc":wt[w%wt.length]},children:[pe,ge,M]},"cell-"+s.id+"-"+x.id)}),f=A?C:"";return e.jsxs("div",{className:q,style:H,children:[e.jsx("div",{className:"pd-place",children:e.jsx("input",{type:"number",min:"1",max:p.length,defaultValue:f,onBlur:x=>{const w=parseInt(x.target.value);oe(D=>({...D,years:D.years.map(h=>{if(h.id!==b.yearId)return h;const E={...h.shows};return E[i]=E[i].map(k=>{if(k.id!==s.id)return k;const M={...k};return w>0?M.place=w:delete M.place,M}),{...h,shows:E}})}))},onKeyDown:x=>{x.key==="Enter"&&x.currentTarget.blur()},className:"actual-place-input"+(C===1?" actual-1":C===2?" actual-2":C===3?" actual-3":"")+(A&&R[C]>1?" dup":"")},"place-"+s.id+"-"+(A?C:"none"))}),e.jsxs("div",{className:"pd-song",children:[d&&e.jsx("span",{className:"pd-cc",children:B(zt(d.cc))}),e.jsxs("div",{className:"pd-song-text",children:[e.jsx("span",{className:"pd-song-title",children:d?B(d.title):""}),e.jsx("span",{className:"pd-song-artist",children:d?B(d.artist):""})]})]}),e.jsx("div",{className:"pd-rates",children:(()=>{const x=Xe(s)||{};return m.map(w=>x[w.id]?e.jsx("span",{className:"pd-rate",title:"Bewertung "+w.name,style:tt(st(x[w.id])),children:x[w.id]},"rt-"+w.id):e.jsx("span",{className:"pd-rate pd-rate-empty",children:"–"},"rt-"+w.id))})()}),o]},s.id)}),_=[];r.jury.forEach(s=>{F[s.id].count>0&&_.push({name:s.name,sum:F[s.id].sum,count:F[s.id].count,id:s.id})}),_.sort((s,d)=>s.sum-d.sum),_.forEach(s=>{s.rank=1+_.filter(d=>d.sum<s.sum).length});const L=_.length?_[_.length-1].sum:0;_.forEach(s=>{s.isLast=s.rank>1&&s.sum===L});const U=_.length>0?e.jsx("div",{className:"pd-podium",children:_.map(s=>e.jsxs("div",{className:"pd-pod"+(s.isLast?"":s.rank===1?" p1":s.rank===2?" p2":s.rank===3?" p3":""),children:[s.isLast?e.jsx("span",{className:"pd-last-badge",title:"Letzter Platz",children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"6 9 12 15 18 9"})})}):s.rank<=3?e.jsx("span",{className:"pd-medal-n",children:s.rank}):e.jsx("span",{className:"pd-pod-rank",children:s.rank}),e.jsxs("div",{className:"pd-pod-info",children:[e.jsx("span",{className:"pd-pod-name",children:B(s.name)}),e.jsx("span",{className:"pd-pod-sub",children:s.isLast?"Letzter Platz":s.rank===1?"Winner":s.rank+". Platz"})]}),e.jsx("span",{className:"pd-pod-score",children:s.sum})]},s.id))}):e.jsx("p",{className:"empty",style:{padding:"10px 0 24px"},children:"Trage die Tipps und tatsächlichen Plätze ein, um das Leaderboard zu sehen."}),K=e.jsxs("button",{className:"pd-hide-btn"+(N?" on":""),onClick:Er,title:"Nur im Admin-Modus sichtbar",children:[N?e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M17.9 17.9A10.1 10.1 0 0112 19C5.6 19 2 12 2 12a18 18 0 015.1-5.9M9.9 5.2A9.7 9.7 0 0112 5c6.4 0 10 7 10 7a18 18 0 01-2.2 3.2"}),e.jsx("path",{d:"M1 1l22 22"})]}),e.jsx("span",{children:N?"Tipps anzeigen":"Tipps verbergen"})]});return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"pd-top",children:[e.jsxs("div",{children:[e.jsx("h2",{style:{margin:"0 0 4px"},children:"Predictions"}),e.jsx("p",{className:"hint",style:{margin:0},children:i==="final"?"Trage die Tipps ein — die Abweichung siehst du direkt daneben. Ziel-Symbol = Volltreffer.":"Tippe die Plätze – Platz 11 oder schlechter zählt automatisch als NQ. Ziel-Symbol = Volltreffer."})]}),e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[n&&!t&&e.jsxs("div",{className:"tabs tabs-small edle-slider",style:{margin:0},children:[a.shows.sf1&&e.jsx("button",{className:i==="sf1"?"on":"",onClick:()=>Z(s=>({...s,battleShow:"sf1"})),children:"Semi 1"}),a.shows.sf2&&e.jsx("button",{className:i==="sf2"?"on":"",onClick:()=>Z(s=>({...s,battleShow:"sf2"})),children:"Semi 2"}),e.jsx("button",{className:i==="final"?"on":"",onClick:()=>Z(s=>({...s,battleShow:"final"})),children:"Final"})]}),ne&&K]})]}),p.length?e.jsxs(e.Fragment,{children:[U,e.jsx("div",{className:"pd-scroll",children:e.jsxs("div",{className:"pd-board pd-cols"+(i!=="final"?" tri":""),style:{"--jc":String(m.length)},children:[e.jsxs("div",{className:"pd-colbg pd-grid","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),m.map(s=>e.jsx("span",{},"bg-"+s.id))]}),e.jsxs("div",{className:"pd-head pd-grid",children:[e.jsx("div",{children:"Platz"}),e.jsx("div",{children:"Song"}),e.jsx("div",{children:"Bewertung"}),m.map((s,d)=>e.jsxs("div",{className:"pd-head-j",style:{"--pc":wt[d%wt.length]},children:[e.jsx("b",{children:B(s.name)}),e.jsxs("span",{children:[e.jsx("i",{children:"Tipp"}),e.jsx("i",{children:"Abw."})]})]},"h-"+s.id))]}),X]})})]}):e.jsx("p",{className:"empty",children:"Bitte wähle zuerst Songs für diese Show aus."})]})},pa=()=>{const t=Re(b.yearId);let a=b.sbShow;a!=="all"&&!t.shows[a]&&(a=t.shows.final?"final":Object.keys(t.shows)[0]);let n=[];if(a==="all"){const d=new Set;for(const v in t.shows)(t.shows[v]||[]).forEach(C=>{C.songId&&!d.has(C.songId)&&(d.add(C.songId),n.push(C))})}else n=t.shows[a]||[];const i=n.map(d=>{const v=ie(d.songId);if(!v||d.dq)return null;const C=Xe(d),A=r.jury.map(H=>C[H.id]).filter(H=>H),q=A.reduce((H,o)=>H+o,0);return{e:d,s:v,r:C,avg:A.length?q/A.length:null,sum:q,place:d.place}}).filter(Boolean),l=[...i].sort((d,v)=>(v.avg!==null?v.avg:-1)-(d.avg!==null?d.avg:-1));let y=1;l.forEach((d,v)=>{v>0&&d.avg!==l[v-1].avg&&y++,d.ratingRank=y}),b.sbSort==="ratings"?i.sort((d,v)=>(v.avg!==null?v.avg:-1)-(d.avg!==null?d.avg:-1)):i.sort((d,v)=>{const C=H=>{if(a!=="all")return H.e.place||9999;let o=null,f=null;if(t.shows.final){const x=t.shows.final.find(w=>w.songId===H.s.id);x&&x.place&&(o=x.place)}if(t.shows.sf1){const x=t.shows.sf1.find(w=>w.songId===H.s.id);x&&x.place&&(f=x.place)}if(!f&&t.shows.sf2){const x=t.shows.sf2.find(w=>w.songId===H.s.id);x&&x.place&&(f=x.place)}return o||(f?f+1e3:9999)},A=C(d),q=C(v);return A!==q?A-q:(v.avg!==null?v.avg:-1)-(d.avg!==null?d.avg:-1)});const p=Pt(),N={},j={};r.jury.forEach(d=>{N[d.id]=0,j[d.id]={correct:0,totalGuessed:0}}),n.forEach(d=>{if(d.songId){const v=Xe(d);r.jury.forEach(C=>{v[C.id]&&(N[C.id]+=v[C.id])})}}),(a==="all"?["sf1","sf2"]:[a]).forEach(d=>{(t.shows[d]||[]).forEach(C=>{const A=ct(C),q=C.place!==void 0&&C.place!==null?C.place>10:null;q!==null&&r.jury.forEach(H=>{A[H.id]===!1&&(j[H.id].totalGuessed++,q===!0&&j[H.id].correct++)})})});let u=-1,R=99999;for(const d in N)N[d]>u&&(u=N[d]),N[d]<R&&(R=N[d]);(u===R||u===0)&&(u=-1,R=99999);const F=e.jsxs("div",{className:"tabs tabs-small edle-slider",style:{margin:0},children:[Object.keys(Tt).filter(d=>t.shows[d]).map(d=>e.jsx("button",{className:a===d?"on":"",onClick:()=>Z(v=>({...v,sbShow:d})),children:Tt[d]},d)),e.jsx("button",{className:a==="all"?"on":"",onClick:()=>Z(d=>({...d,sbShow:"all"})),children:"All Songs"})]}),X=e.jsxs("div",{className:"tabs tabs-small edle-slider",style:{margin:0},children:[e.jsx("button",{className:b.sbSort==="ratings"?"on":"",onClick:()=>Z(d=>({...d,sbSort:"ratings"})),children:"Ratings"}),e.jsx("button",{className:b.sbSort==="placement"?"on":"",onClick:()=>Z(d=>({...d,sbSort:"placement"})),children:"Placement"})]}),_=e.jsx("div",{className:"sc-jurors",children:r.jury.map(d=>{const v=N[d.id];let C="var(--cyan)";v===u&&(C="var(--green)"),v===R&&(C="#ffb3c1");let A=null;if(a!=="final"){const q=j[d.id],H=q.totalGuessed>0&&q.correct===q.totalGuessed?"var(--gold)":"var(--muted)";A=e.jsxs("span",{className:"sc-juror-nq",style:{color:H},children:[e.jsx("span",{className:"xmark",children:"✕"}),q.correct," / ",q.totalGuessed]})}return e.jsxs("div",{className:"sc-juror",children:[e.jsx("span",{className:"sc-juror-name",children:B(d.name)}),e.jsxs("span",{className:"sc-juror-pts",style:{color:C},children:[v,e.jsx("small",{children:"PTS"})]}),A]},d.id)})}),L=d=>{const v=d.ratingRank,C=Ze(d.s.id),A=ct(d.e),q=r.jury.map(o=>{const f=d.r[o.id],x=A[o.id]===!1;return C?e.jsx("div",{},o.id):e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:e.jsxs("span",{className:"sc-tile"+(f?"":" empty"),style:f?tt(st(f)):void 0,children:[f||"–",x&&e.jsx("span",{className:"sc-nq",children:"✕"})]})},o.id)});let H="–";if(d.e.place!==void 0&&d.e.place!==null)if(a==="all"){let o=null;if(t.shows.sf1){const w=t.shows.sf1.find(D=>D.songId===d.s.id);w&&w.place&&(o=w.place)}if(!o&&t.shows.sf2){const w=t.shows.sf2.find(D=>D.songId===d.s.id);w&&w.place&&(o=w.place)}let f=null;if(t.shows.final){const w=t.shows.final.find(D=>D.songId===d.s.id);w&&w.place&&(f=w.place)}const x=[];o&&x.push(e.jsxs("span",{style:{fontSize:"0.65rem",color:"var(--muted)"},children:["SF: ",o,"."]},"sf")),f&&x.push(e.jsxs("span",{style:{fontSize:"0.75rem",fontWeight:800,color:"var(--gold)"},children:["GF: ",f,"."]},"gf")),x.length?H=e.jsx("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2,lineHeight:1.1},children:x}):H=d.e.place+"."}else H=d.e.place+".";return e.jsxs("div",{className:"pd-row sc-grid"+(v===1?" pd-gold":v===2?" pd-silver":v===3?" pd-bronze":""),style:{"--flag-url":`url('https://flagcdn.com/${d.s.cc}.svg')`},children:[e.jsx("div",{className:"sc-rank",children:v}),e.jsxs("div",{className:"pd-song",children:[e.jsx("span",{className:"pd-cc",children:B(zt(d.s.cc))}),e.jsxs("div",{className:"pd-song-text",children:[e.jsxs("span",{className:"pd-song-title",children:[C&&e.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"#ff6b81",strokeWidth:"2.6",strokeLinecap:"round",style:{marginRight:6,verticalAlign:"-1px",flexShrink:0},children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]}),B(d.s.title)]}),e.jsx("span",{className:"pd-song-artist",children:B(d.s.artist)})]})]}),q,e.jsx("div",{className:"sc-num",children:d.avg==null?"–":d.sum}),e.jsx("div",{className:"sc-num sc-avg",children:d.avg==null?"–":e.jsx(vr,{avg:d.avg})}),e.jsx("div",{className:"sc-place",children:H})]},d.e.id)},U=d=>d.e.autoFinal!==void 0?d.e.autoFinal:["de","fr","it","es","gb","kr"].indexOf(d.s.cc)!==-1,K=[];let s;if(K.length){const d=i.filter(v=>!U(v));s=[e.jsxs("div",{className:"sc-aq-box",children:[e.jsxs("div",{className:"sc-sep",children:["✓ Auto Qualifier",e.jsx("small",{children:"direkt im Finale"})]}),K.map(L)]},"aq-box"),e.jsx("div",{className:"sc-gap"},"aq-gap"),e.jsx("div",{className:"sc-sep sc-sep-open",children:"Platz 1 – offen"},"rest-h"),...d.map(L)]}else s=i.map(L);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"sc-toolbar",children:[F,X]}),_,i.length?e.jsx("div",{className:"pd-scroll",children:e.jsxs("div",{className:"pd-board",style:{"--jc":String(r.jury.length)},children:[e.jsxs("div",{className:"pd-head sc-grid",children:[e.jsx("div",{children:"#"}),e.jsx("div",{style:{textAlign:"left"},children:"Song"}),p.map((d,v)=>e.jsx("div",{title:r.jury[v]?r.jury[v].name:"",children:d},"lh-"+v)),e.jsx("div",{children:"Total"}),e.jsx("div",{children:"Ø"}),e.jsx("div",{children:"Place"})]}),s]})}):e.jsx("p",{className:"empty",children:"Nothing to show yet."})]})},gr=t=>e.jsx("div",{className:"map-segs",children:ur.map(a=>e.jsx("button",{className:(t?"sphere-btn sm":"map-seg")+((b.cType||"esc")===a[0]?" on":""),onClick:()=>Z(n=>({...n,cType:a[0]})),children:a[1]},a[0]))}),ga=()=>{if(!W)return e.jsxs("div",{style:{paddingTop:18},children:[e.jsx("button",{className:"ghost",onClick:jt,children:"← Back"}),e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"60vh",fontSize:"6rem",filter:"drop-shadow(0 0 24px rgba(255,209,102,0.6))"},children:"🔒"})]});const t=b.cType||"esc",a=new Set;r.years.forEach(x=>{if(Je(x)===t)for(const w in x.shows)x.shows[w].forEach(D=>{D.songId&&a.add(D.songId)})});const n={},i=r.ratings||{};for(const x in i)a.has(x)&&(n[x]=i[x]);let l=null;const y={},p={},N={};r.jury.forEach(x=>{N[x.id]={sum:0,count:0}});const j={};for(const x in n){const w=ie(x);if(!w)continue;const D=n[x];for(const G in D){const h=D[G];h==null||h<1||((!l||h>l.value)&&(l={value:h,juryId:G,songId:x,songTitle:w.title,songCc:w.cc,year:w.year}),h===12&&(y[x]=(y[x]||0)+1,p[G]=(p[G]||0)+1),N[G]&&(N[G].sum+=h,N[G].count++),j[x]||(j[x]={sum:0,count:0}),j[x].sum+=h,j[x].count++)}}let m=null;for(const x in N){const w=N[x];if(w.count===0)continue;const D=w.sum/w.count;(!m||D>m.avg)&&(m={juryId:x,avg:D,count:w.count})}let u=null;for(const x in N){const w=N[x];if(w.count===0)continue;const D=w.sum/w.count;(!u||D<u.avg)&&(u={juryId:x,avg:D,count:w.count})}const R={};for(const x in n){const w=ie(x);if(!w||Ze(x))continue;const D=n[x],G=Object.values(D).filter(h=>h!=null&&h>=1);G.length&&(R[x]={sum:G.reduce((h,E)=>h+E,0),count:G.length,song:w})}const F=Object.values(R),X=F.filter(x=>x.sum>=40).sort((x,w)=>w.sum-x.sum),_=X.length,L=X[0]||null,U=F.filter(x=>x.sum>=35).length,K=F.filter(x=>x.sum<15).length;let s=null;for(const x in y){const w=y[x];if(!s||w>s.count){const D=ie(x);if(!D)continue;s={songId:x,count:w,song:D}}}let d=null;for(const x in p){const w=p[x];(!d||w>d.count)&&(d={juryId:x,count:w})}const v={},C=r.jury.map(x=>x.id);for(let x=0;x<C.length;x++)for(let w=x+1;w<C.length;w++){const D=C[x],G=C[w];let h=0,E=0;for(const k in n){const M=n[k],ge=M[D],Ce=M[G];ge!=null&&Ce!==void 0&&Ce!==null&&(h+=Math.abs(ge-Ce),E++)}v[D+"-"+G]={a:D,b:G,avgDiff:E>0?h/E:null,count:E}}const A=Object.values(v).filter(x=>x.avgDiff!==null);A.sort((x,w)=>x.avgDiff-w.avgDiff);const q=A[0]||null,H=A[A.length-1]||null,o=x=>x==null?"–":x.toFixed(2),f=({icon:x,title:w,value:D,subtitle:G,accent:h})=>e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(30,18,60,0.95) 0%, rgba(15,8,32,0.98) 100%)",border:`1px solid ${h||"rgba(94,58,168,0.4)"}`,borderRadius:18,padding:"18px 20px",display:"flex",flexDirection:"column",gap:6,boxShadow:h?`inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.4), 0 0 16px ${h}22`:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontSize:"1.4rem",filter:"drop-shadow(0 2px 6px rgba(0,0,0,0.5))"},children:x}),e.jsx("span",{style:{fontSize:"0.7rem",fontWeight:800,color:"var(--muted)",letterSpacing:"0.12em",textTransform:"uppercase"},children:w})]}),e.jsx("div",{style:{fontFamily:"var(--display)",fontSize:"1.4rem",fontWeight:800,color:h||"var(--ink)",letterSpacing:"-0.01em",lineHeight:1.2,textShadow:h?`0 0 12px ${h}66`:"none"},children:D}),G&&e.jsx("div",{style:{fontSize:"0.78rem",color:"var(--muted)",fontWeight:500,lineHeight:1.35},children:G})]});return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{paddingTop:18},children:e.jsxs("button",{onClick:jt,style:{display:"inline-flex",alignItems:"center",gap:8,padding:"9px 18px 9px 14px",borderRadius:999,background:"linear-gradient(145deg, rgba(40,24,82,0.95) 0%, rgba(20,10,45,1) 100%)",border:"1px solid rgba(148,94,255,0.35)",color:"var(--ink)",fontWeight:700,fontSize:"0.85rem",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.35)",cursor:"pointer",transition:"transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease"},onMouseEnter:x=>{x.currentTarget.style.transform="translateX(-2px)",x.currentTarget.style.borderColor="rgba(168,85,247,0.7)",x.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 14px rgba(0,0,0,0.4), 0 0 18px rgba(168,85,247,0.2)"},onMouseLeave:x=>{x.currentTarget.style.transform="translateX(0)",x.currentTarget.style.borderColor="rgba(148,94,255,0.35)",x.currentTarget.style.boxShadow="inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.35)"},children:[e.jsx("span",{style:{fontSize:"1rem",lineHeight:1},children:"←"})," Back"]})}),e.jsx("h2",{style:{margin:"24px 0 8px",fontSize:"2rem"},children:"📊 Statistiken"}),e.jsx("p",{className:"hint",style:{marginBottom:14},children:"Rekorde, Vergleiche und Kuriositäten aus allen bisherigen Bewertungen."}),e.jsx("div",{style:{marginBottom:24},children:gr()}),e.jsx("h3",{style:{marginBottom:14,fontSize:"1.1rem",color:"var(--gold)"},children:"🏆 Rekorde"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))",gap:14,marginBottom:32},children:[e.jsx(f,{icon:"💯",title:"Songs über 40 Pts",value:`${_} ${_===1?"Song":"Songs"}`,subtitle:_>0?`Höchster: ${L.song.title} (${L.sum})`:"Kein Song hat 40 Punkte erreicht",accent:"var(--gold)"}),e.jsx(f,{icon:"🎯",title:"Songs über 35 Pts",value:`${U} ${U===1?"Song":"Songs"}`,subtitle:`${K} ${K===1?"Song":"Songs"} unter 15 Punkten`,accent:"var(--cyan)"}),s&&e.jsx(f,{icon:"🎯",title:"Meiste 12er",value:`${s.count} × 12`,subtitle:`${s.song.title} – ${s.song.artist} (${s.song.cc.toUpperCase()}, ${s.song.year})`,accent:"var(--violet)"}),d&&e.jsx(f,{icon:"💜",title:"12er-König",value:`${d.count} × 12`,subtitle:`${je(d.juryId)} hat am häufigsten 12 Punkte vergeben`,accent:"var(--pink)"}),m&&e.jsx(f,{icon:"🎁",title:"Großzügigster Juror",value:`Ø ${o(m.avg)}`,subtitle:`${je(m.juryId)} · ${m.count} Bewertungen`,accent:"var(--green)"}),u&&e.jsx(f,{icon:"🧊",title:"Strengster Juror",value:`Ø ${o(u.avg)}`,subtitle:`${je(u.juryId)} · ${u.count} Bewertungen`,accent:"var(--cyan)"})]}),e.jsx("h3",{style:{marginBottom:14,fontSize:"1.1rem",color:"var(--cyan)"},children:"🔍 Jury-Vergleich"}),e.jsx("p",{className:"hint",style:{marginBottom:16},children:"Durchschnittliche Punkte-Differenz zwischen jedem Jury-Paar. Niedriger = ähnlicher Geschmack."}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:14,marginBottom:20},children:[q&&e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(74,222,128,0.12) 0%, rgba(15,8,32,0.98) 100%)",border:"1.5px solid rgba(74,222,128,0.5)",borderRadius:18,padding:"16px 20px",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px rgba(74,222,128,0.15)"},children:[e.jsx("div",{style:{fontSize:"0.7rem",fontWeight:800,color:"var(--green)",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4},children:"👯 Ähnlichster Geschmack"}),e.jsxs("div",{style:{fontFamily:"var(--display)",fontSize:"1.15rem",fontWeight:800,color:"#fff",marginBottom:4},children:[je(q.a)," & ",je(q.b)]}),e.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--muted)"},children:["Ø Differenz: ",e.jsx("b",{style:{color:"var(--green)"},children:o(q.avgDiff)})," · ",q.count," gemeinsame Songs"]})]}),H&&e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(255,77,109,0.12) 0%, rgba(15,8,32,0.98) 100%)",border:"1.5px solid rgba(255,77,109,0.5)",borderRadius:18,padding:"16px 20px",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.08), 0 0 20px rgba(255,77,109,0.15)"},children:[e.jsx("div",{style:{fontSize:"0.7rem",fontWeight:800,color:"#ffb3c1",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4},children:"⚡ Unterschiedlichster Geschmack"}),e.jsxs("div",{style:{fontFamily:"var(--display)",fontSize:"1.15rem",fontWeight:800,color:"#fff",marginBottom:4},children:[je(H.a)," & ",je(H.b)]}),e.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--muted)"},children:["Ø Differenz: ",e.jsx("b",{style:{color:"#ffb3c1"},children:o(H.avgDiff)})," · ",H.count," gemeinsame Songs"]})]})]}),e.jsxs("div",{style:{background:"linear-gradient(145deg, rgba(25,14,52,0.95) 0%, rgba(10,5,22,0.98) 100%)",border:"1px solid rgba(94,58,168,0.3)",borderRadius:18,padding:"16px 20px",boxShadow:"inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.3)",overflowX:"auto"},children:[e.jsx("div",{style:{fontFamily:"var(--display)",fontWeight:700,fontSize:"0.85rem",color:"var(--muted)",marginBottom:12,letterSpacing:"0.05em",textTransform:"uppercase"},children:"Alle Paare im Vergleich"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:10},children:A.map(x=>{let w,D,G;return x.avgDiff<1.5?(w="rgba(74,222,128,0.12)",D="rgba(74,222,128,0.4)",G="#4ade80"):x.avgDiff<3?(w="rgba(34,211,238,0.12)",D="rgba(34,211,238,0.4)",G="#22d3ee"):x.avgDiff<4.5?(w="rgba(255,209,102,0.12)",D="rgba(255,209,102,0.4)",G="#ffd166"):x.avgDiff<6?(w="rgba(249,115,22,0.12)",D="rgba(249,115,22,0.4)",G="#f97316"):(w="rgba(255,77,109,0.12)",D="rgba(255,77,109,0.4)",G="#ff4d6d"),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,padding:"8px 12px",background:w,border:`1px solid ${D}`,borderRadius:10},children:[e.jsxs("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"var(--ink)"},children:[je(x.a)," ",e.jsx("span",{style:{color:"var(--muted-dim)",margin:"0 3px"},children:"·"})," ",je(x.b)]}),e.jsx("div",{style:{fontFamily:"var(--number-font)",fontSize:"1rem",color:G,textShadow:`0 0 8px ${D}`},children:o(x.avgDiff)})]},x.a+"-"+x.b)})})]})]})},ba=()=>{if(!W)return e.jsxs("div",{style:{paddingTop:18},children:[e.jsx("button",{className:"ghost",onClick:jt,children:"← Back"}),e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"60vh",fontSize:"6rem",filter:"drop-shadow(0 0 24px rgba(255,209,102,0.6))"},children:"🔒"})]});const t=b.cType||"esc",a=b.mapZone?b.mapZone==="eu"?"eu":"world":t==="esc"?"eu":"world",n=b.mapJury||"all",i=b.cType||"esc",l={},y=new Set;for(const s of r.years)if(Je(s)===i)for(const d in s.shows)for(const v of s.shows[d]){const C=ie(v.songId);if(!C||!C.cc||y.has(v.songId)||Ze(v.songId))continue;y.add(v.songId);const A=Xe(v);let q=0,H=0;if(r.jury.forEach(x=>{if(n!=="all"&&x.id!==n)return;const w=A[x.id];w&&(q+=w,H++)}),!H)continue;const o=l[C.cc]||(l[C.cc]={cc:C.cc,tot:0,cnt:0,songs:0,best:null});o.tot+=q,o.cnt+=H,o.songs++;const f=q/H;(!o.best||f>o.best.avg)&&(o.best={avg:f,title:C.title,artist:C.artist,year:s.year})}const p=Object.keys(l).map(s=>({...l[s],avg:l[s].tot/l[s].cnt})).sort((s,d)=>d.avg-s.avg),N=p.length?p[p.length-1].avg:0,j=p.length?p[0].avg:1,m=s=>j-N<.05?.7:(s-N)/(j-N),u=Va(a),R=a==="eu"&&u?Object.keys(l).filter(s=>!Yt[s]&&!u.feats.some(d=>d.cc===s)).map(s=>({cc:s,g:Xa(s)})).filter(s=>s.g).sort((s,d)=>l[d.cc].tot/l[d.cc].cnt-l[s.cc].tot/l[s.cc].cnt):[],F=s=>{const d=document.getElementById("map-tip");if(!d||!d.parentElement)return;const v=d.parentElement.getBoundingClientRect(),C=parseFloat(document.documentElement.style.zoom)||1,A=v.width/C,q=v.height/C;let H=(s.clientX-v.left)/C+16,o=(s.clientY-v.top)/C+16;H>A-250&&(H=(s.clientX-v.left)/C-250),o>q-130&&(o=(s.clientY-v.top)/C-120),d.style.transform="translate("+Math.max(4,H)+"px,"+Math.max(4,o)+"px)"},X=(s,d,v)=>{const C=document.getElementById("map-tip");if(!C)return;const A=l[d],q=we[d]||v||d.toUpperCase();if(A){const H=A.tot/A.cnt;C.innerHTML='<div class="mt-head"><img src="https://flagcdn.com/w40/'+Et(d)+'.png" alt=""/><b>'+Et(q)+'</b></div><div class="mt-avg">'+H.toFixed(2)+'<small> Ø Punkte</small></div><div class="mt-row">'+A.songs+(A.songs===1?" Song":" Songs")+" bewertet</div>"+(A.best?'<div class="mt-best">★ '+Et(A.best.title)+" <span>· "+Et(A.best.artist)+" ("+Et(A.best.year)+") · "+A.best.avg.toFixed(1)+"</span></div>":"")+'<div class="mt-hint">Klick: Songs in der Library</div>'}else C.innerHTML='<div class="mt-head"><b>'+Et(q)+'</b></div><div class="mt-row mt-dim">Keine Wertungen</div>';C.classList.add("on"),F(s)},_=()=>{const s=document.getElementById("map-tip");s&&s.classList.remove("on")},L=s=>{l[s]&&(_(),Z(d=>({...d,view:"library",libCc:s,libType:i,libSort:"year",libYear:"",q:"",libReset:(d.libReset||0)+1,libLimit:60,enter:!0})))},U=(s,d)=>{document.querySelectorAll('.map-panel [data-cc="'+s+'"]').forEach(v=>v.classList.toggle("hl",d))},K=(s,d,v,C)=>e.jsx("button",{className:"sphere-btn sm"+(d?" on":""),onClick:v,children:s},C||s);return e.jsxs("div",{className:"map-tab",children:[e.jsx("div",{style:{paddingTop:18},children:e.jsxs("button",{className:"sphere-btn sm",onClick:jt,children:[e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M15 5l-7 7 7 7"})}),"Zurück"]})}),e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16,margin:"18px 0 6px"},children:[e.jsx("h2",{style:{margin:0,fontSize:"2rem"},children:"Weltkarte"}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[gr(!0),e.jsxs("div",{className:"map-segs",children:[K("Welt",a==="world",()=>Z(s=>({...s,mapZone:"world"}))),K("Europa",a==="eu",()=>Z(s=>({...s,mapZone:"eu"})))]}),e.jsxs("div",{className:"map-segs",children:[K("Alle",n==="all",()=>Z(s=>({...s,mapJury:"all"}))),r.jury.map(s=>K(s.name,n===s.id,()=>Z(d=>({...d,mapJury:s.id})),s.id))]})]})]}),e.jsxs("p",{className:"hint",style:{marginBottom:6},children:["Durchschnittliche Punkte pro Land über alle Jahre. ",p.length," Länder bewertet · Klick auf ein Land öffnet es in der Song Library."]}),e.jsxs("div",{className:"map-layout",children:[e.jsxs("div",{className:"map-panel",onMouseMove:F,children:[u?e.jsxs("svg",{className:"map-svg",viewBox:"0 0 "+u.W+" "+u.H,preserveAspectRatio:"xMidYMid meet",children:[e.jsx("g",{children:u.feats.map((s,d)=>{const v=l[s.cc],C={animationDelay:d%45*14+"ms"};return v&&(C.fill=Ft(m(v.tot/v.cnt))),e.jsx("path",{d:s.d,"data-cc":s.cc,className:"map-c"+(v?" has":""),style:C,onMouseEnter:A=>X(A,s.cc,s.name),onMouseLeave:_,onClick:()=>L(s.cc)},s.cc+"-"+d)})}),Object.keys(Yt).map(s=>{const d=l[s];if(!d)return null;const v=u.px(Yt[s][0]),C=u.py(Yt[s][1]);if(v<0||v>u.W||C<0||C>u.H)return null;const A=d?{fill:Ft(m(d.tot/d.cnt))}:void 0;return e.jsx("circle",{cx:v,cy:C,r:a==="eu"?4:2,"data-cc":s,className:"map-c map-micro"+(d?" has":""),style:A,onMouseEnter:q=>X(q,s,s.toUpperCase()),onMouseLeave:_,onClick:()=>L(s)},"m-"+s)})]}):e.jsx("div",{className:"map-loading",children:De?"Karte konnte nicht geladen werden (Internetverbindung?)":"Karte wird geladen …"}),R.length>0&&e.jsx("div",{className:"map-insets",children:R.map(({cc:s,g:d})=>{const v=l[s],C=v.tot/v.cnt;return e.jsxs("div",{className:"map-inset",onMouseEnter:A=>X(A,s,d.name),onMouseLeave:_,onClick:()=>L(s),children:[e.jsx("svg",{className:"map-inset-svg",viewBox:"0 0 "+d.W+" "+d.H,preserveAspectRatio:"xMidYMid meet",children:e.jsx("path",{d:d.d,"data-cc":s,className:"map-c has",style:{fill:Ft(m(C)),animation:"none"}})}),e.jsxs("div",{className:"map-inset-lab",children:[e.jsx("img",{src:"https://flagcdn.com/w40/"+s+".png",alt:""}),e.jsx("span",{children:we[s]||d.name}),e.jsx("b",{style:{color:Ft(m(C))},children:C.toFixed(1)})]})]},"in-"+s)})}),e.jsx("div",{id:"map-tip",className:"map-tip"}),e.jsxs("div",{className:"map-legend",children:[e.jsx("span",{children:p.length?N.toFixed(1):"–"}),e.jsx("i",{}),e.jsx("span",{children:p.length?j.toFixed(1):"–"})]})]}),e.jsxs("aside",{className:"map-side",children:[e.jsx("div",{className:"map-side-title",children:"Top Länder"}),p.length===0&&e.jsx("p",{className:"empty",style:{margin:0},children:"Noch keine Wertungen."}),p.slice(0,12).map((s,d)=>e.jsxs("div",{className:"map-rank",style:{animationDelay:d*35+"ms"},onMouseEnter:()=>U(s.cc,!0),onMouseLeave:()=>U(s.cc,!1),onClick:()=>L(s.cc),children:[e.jsx("span",{className:"map-rank-n",children:d+1}),e.jsx("img",{src:"https://flagcdn.com/w40/"+s.cc+".png",alt:""}),e.jsx("span",{className:"map-rank-name",children:we[s.cc]||s.cc.toUpperCase()}),e.jsx("b",{style:{color:Ft(m(s.avg))},children:s.avg.toFixed(2)})]},s.cc))]})]})]})},xa=()=>{if(!W)return e.jsxs("div",{style:{paddingTop:18},children:[e.jsx("button",{className:"ghost",onClick:jt,children:"← Back"}),e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"60vh",fontSize:"6rem",filter:"drop-shadow(0 0 24px rgba(255,209,102,0.6))"},children:"🔒"})]});const t=Pt(),a=[],n={};r.songs.forEach(h=>{h.year&&a.indexOf(h.year)===-1&&a.push(h.year),h.cc&&(n[h.cc]=1)}),a.sort((h,E)=>E-h);const i=Object.keys(n).sort((h,E)=>(we[h]||"").localeCompare(we[E]||"")),l={},y={},p={};r.years.forEach(h=>{const E=Je(h);for(const k in h.shows)h.shows[k].forEach(M=>{M.songId&&(l[M.songId]||(l[M.songId]=E),k==="final"&&!M.dq&&typeof M.place=="number"&&M.place>(p[h.id]||0)&&(p[h.id]=M.place),k==="final"&&M.place!=null&&(y[M.songId]==null||M.place<y[M.songId])&&(y[M.songId]=M.place))})});const N={};r.years.forEach(h=>{for(const E in h.shows)h.shows[E].forEach(k=>{if(!k.songId)return;const M=N[k.songId]||(N[k.songId]={});k.dq&&(M.dq=!0),E==="final"?(M.final=!0,k.place!=null&&(M.fp=k.place)):(M.semi=E==="sf1"?1:2,(k.autoFinal||k.autoFinal===void 0&&["de","fr","it","es","gb","kr"].indexOf((ie(k.songId)||{}).cc)!==-1)&&(M.af=!0),k.place!=null&&(M.sp=k.place))})});const j=h=>{const E=N[h];return E?E.dq?{k:"out",dq:!0,t:"⛔ Disqualifiziert"}:E.fp===1?{k:"win",t:"🏆 Sieger"}:E.final?{k:"final",t:E.fp!=null?"🎤 Finale · Platz "+E.fp:"🎤 Im Finale"}:E.semi&&E.sp!=null&&E.sp>10?{k:"out",t:"✕ Im Halbfinale "+E.semi+" ausgeschieden (Platz "+E.sp+")"}:E.semi&&E.sp!=null?{k:"final",q:!0,t:"✓ Fürs Finale qualifiziert (Semi "+E.semi+", Platz "+E.sp+")"}:E.semi&&E.af?{k:"final",t:"✓ Auto-Qualifier fürs Finale"}:E.semi?{k:"open",t:"⏳ Halbfinale "+E.semi+" · offen"}:{k:"none",t:"Nicht eingesetzt"}:{k:"none",t:"Nicht eingesetzt"}},m=h=>{const E=(r.ratings||{})[h];if(!E)return null;const k=r.jury.map(M=>E[M.id]).filter(M=>M!=null&&M>=1);return k.length?k.reduce((M,ge)=>M+ge,0)/k.length:null},u=b.libType||"all",R=b.libSort||"country",F=b.libCc||"",X=b.libLimit||60,_=(b.q||"").toLowerCase(),L=r.songs.filter(h=>!(F&&h.cc!==F||_&&(we[h.cc]+" "+h.artist+" "+h.title).toLowerCase().indexOf(_)===-1||b.libYear&&String(h.year)!==String(b.libYear)||u!=="all"&&l[h.id]!==u)),U={};L.forEach(h=>{U[h.id]=m(h.id)}),L.sort((h,E)=>R==="title"?String(h.title).localeCompare(String(E.title)):R==="year"?(E.year||0)-(h.year||0)||(we[h.cc]||"").localeCompare(we[E.cc]||""):R==="avg"?(U[E.id]==null?-1:U[E.id])-(U[h.id]==null?-1:U[h.id]):(we[h.cc]||"").localeCompare(we[E.cc]||"")||(E.year||0)-(h.year||0));const K=new Set(L.map(h=>h.cc)).size,s=L.slice(0,X),d=!!(F||_||b.libYear||u!=="all");let v=null;if(F){const h=L.map(M=>U[M.id]).filter(M=>M!=null);let E=null;L.forEach(M=>{U[M.id]!=null&&(!E||U[M.id]>U[E.id])&&(E=M)});let k=null;L.forEach(M=>{const ge=y[M.id];ge!=null&&(k===null||ge<k)&&(k=ge)}),v={n:L.length,avg:h.length?h.reduce((M,ge)=>M+ge,0)/h.length:null,best:E,bestPlace:k}}const C=h=>h==="asia"?e.jsxs("span",{className:"ct-badge ct-asia",children:[e.jsx(Wt,{t:"asia",size:12}),"Asia"]}):h==="junior"?e.jsxs("span",{className:"ct-badge ct-junior",children:[e.jsx(Wt,{t:"junior",size:12}),"Junior"]}):null,A=(h,E,k)=>e.jsx("button",{className:"map-seg"+(E?" on":""),"aria-pressed":E,onClick:k,children:h},h),q=h=>Z(E=>({...E,libLimit:60,...h})),H=h=>{const E=h.target.value;clearTimeout(window.__libT),window.__libT=setTimeout(()=>q({q:E}),160)},o=()=>Z(h=>({...h,q:"",libYear:"",libCc:"",libType:"all",libLimit:60,libReset:(h.libReset||0)+1})),f=[],x=F?R==="year"?h=>h.year||0:null:R==="country"?h=>h.cc:R==="year"?h=>h.year||0:null,w=F?"year":R;x?s.forEach(h=>{const E=x(h);let k=f[f.length-1];(!k||k.k!==E)&&(k={k:E,items:[]},f.push(k)),k.items.push(h)}):f.push({k:null,items:s});let D=0;const G=h=>{const E=l[h.id],k=Ze(h.id),M=r.jury.map(Be=>((r.ratings||{})[h.id]||{})[Be.id]).filter(Be=>Be),ge=M.length?M.reduce((Be,Qe)=>Be+Qe,0)/M.length:null,Ce=(r.ratings||{})[h.id]||{},pe=y[h.id],Me=j(h.id),Ie=(!k||pe===1)&&(pe===1||pe===2||pe===3)?pe:0,pt=D++,it=r.jury.map((Be,Qe)=>{const Ve=Ce[Be.id],et=Ve!=null&&Ve>=1;return e.jsxs("div",{style:{position:"relative",width:46,height:50},title:B(Be.name)+": "+(et?Ve:"–"),children:[e.jsx("div",{className:"tile readonly"+(et?"":" empty"),style:{...et?tt(st(Ve)):{},position:"absolute",inset:0,width:"100%",height:"100%",zIndex:1},children:e.jsx("div",{className:"tile-value",style:{position:"relative",zIndex:1},children:et?Ve:"–"})}),e.jsx("div",{className:"ltpk",style:{"--jc":wt[Qe%wt.length]},children:t[Qe]})]},Be.id)});return e.jsxs("div",{className:"row lib-r"+(Me.dq?" dq":Me.k==="out"?" out":"")+(E==="asia"||E==="junior"?" type-"+E:"")+(Ie?" row-medal-"+Ie:"")+(pe===1&&!k?" winner":""),style:{"--flag-url":`url('https://flagcdn.com/${h.cc}.svg')`,"--nq-max":0,animationDelay:Math.min(pt,14)*.03+"s",...k?{filter:"grayscale(0.6)"}:{}},children:[e.jsx("div",{className:"cc-code",title:B(we[h.cc])+(F?"":" – nur dieses Land zeigen"),style:F?void 0:{cursor:"pointer"},onClick:F?void 0:()=>q({libCc:h.cc}),children:B(zt(h.cc))}),e.jsx("div",{className:"lib-yr",title:"Jahr",children:h.year||"–"}),e.jsxs("div",{className:"row-content",children:[e.jsx("div",{className:"meta",children:e.jsxs("span",{children:[e.jsx("b",{className:"meta-title",style:h.title.length>27?{fontSize:Math.max(.7,29/h.title.length).toFixed(3)+"em"}:void 0,children:B(h.title)}),e.jsx("span",{className:"meta-artist",children:B(h.artist)})]})}),e.jsxs("div",{className:"lib-chips",children:[!k&&e.jsx("span",{className:"lib-stage","data-k":Me.k,children:Me.t}),C(E),k&&e.jsx("span",{className:"lib-boy",children:"🚫 BOYKOTT"})]})]}),e.jsxs("div",{className:"row-right",style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx("div",{className:"stats",children:k?e.jsx("div",{className:"tiles",children:e.jsx("div",{className:"tile",style:{width:196,height:50,background:"linear-gradient(135deg, rgba(255,77,109,0.25) 0%, rgba(80,15,30,0.6) 100%)",border:"2.5px solid rgba(255,77,109,0.7)",borderRadius:12,color:"#ffb3c1",fontFamily:"var(--display)",fontSize:"0.85rem",fontWeight:800,letterSpacing:"0.12em",display:"flex",alignItems:"center",justifyContent:"center",cursor:"default",pointerEvents:"none",flexShrink:0},children:"🚫 BOYKOTT"})}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"tiles",style:{gap:4},children:it}),e.jsxs("div",{className:"avg",children:[e.jsx("b",{style:{fontSize:ge==null?void 0:Ra(Vt(ge))},children:ge==null?"–":Vt(ge)}),e.jsx("small",{children:"AVG"})]})]})}),e.jsxs("div",{className:"pl"+(Ie?" medal-"+Ie:"")+(k?" flag-only":"")+(!k&&pe!=null&&pe>3&&p[h.year]===pe?" last-pl":""),title:"Platz im Finale",children:[(Ie>0||k)&&e.jsx("span",{className:"medal-sticker",style:{backgroundImage:`url('https://flagcdn.com/w80/${h.cc}.png')`}}),e.jsx("input",{type:"text",readOnly:!0,tabIndex:-1,value:pe??"",placeholder:"–","aria-label":"Finalplatz",style:{pointerEvents:"none"}}),pe!=null&&e.jsx("span",{className:"pl-val"+(String(pe).length>1?" two":""),children:pe})]}),e.jsx("div",{className:"lib-actions",children:e.jsx("button",{className:"ghost sm",title:"Bearbeiten / Löschen","aria-label":"Bearbeiten oder löschen",onClick:()=>Y("song",{id:h.id,assign:null}),children:"✎"})})]})]},h.id)};return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{paddingTop:18},children:e.jsxs("button",{className:"lib-back",onClick:jt,children:[e.jsx("span",{children:"←"})," Back"]})}),e.jsxs("div",{className:"lib-layout",children:[e.jsxs("aside",{className:"lib-panel",children:[e.jsx("h2",{className:"lib-title-h",children:"Song Library"}),e.jsx("p",{className:"hint",style:{margin:"-8px 0 0"},children:"Alle Songs mit Punkten und Länder-Vergleich."}),e.jsx("button",{className:"primary",onClick:()=>Y("song",{id:null,assign:null}),style:{width:"100%",padding:"12px 0"},children:"＋ New Song"}),e.jsxs("div",{className:"lib-stats",children:[e.jsxs("div",{className:"lib-stat",children:[e.jsx("b",{children:L.length}),e.jsx("small",{children:"Songs"})]}),e.jsxs("div",{className:"lib-stat",children:[e.jsx("b",{children:K}),e.jsx("small",{children:"Länder"})]}),e.jsxs("div",{className:"lib-stat",children:[e.jsx("b",{children:a.length}),e.jsx("small",{children:"Jahre"})]})]}),e.jsxs("div",{className:"lib-fl",children:[e.jsx("label",{htmlFor:"lib_search_input",children:"Suche"}),e.jsxs("div",{className:"lib-search",children:[e.jsx("span",{"aria-hidden":"true",children:"🔍"}),e.jsx("input",{id:"lib_search_input",placeholder:"Titel, Artist, Land...",defaultValue:b.q||"",autoComplete:"off",onChange:H},"q"+(b.libReset||0))]})]}),e.jsxs("div",{className:"lib-fl",children:[e.jsx("label",{htmlFor:"lib_cc_select",children:"Land"}),e.jsxs("select",{id:"lib_cc_select",className:"lib-select",value:F,onChange:h=>q({libCc:h.target.value}),children:[e.jsx("option",{value:"",children:"Alle Länder"}),i.map(h=>e.jsx("option",{value:h,children:we[h]},h))]})]}),e.jsxs("div",{className:"lib-fl",children:[e.jsx("label",{htmlFor:"lib_year_select",children:"Jahr"}),e.jsxs("select",{id:"lib_year_select",className:"lib-select",value:b.libYear||"",onChange:h=>q({libYear:h.target.value}),children:[e.jsx("option",{value:"",children:"Alle Jahre"}),a.map(h=>e.jsx("option",{value:h,children:h},h))]})]}),e.jsxs("div",{className:"lib-fl",children:[e.jsx("label",{children:"Wettbewerb"}),e.jsxs("div",{className:"map-segs",children:[A("Alle",u==="all",()=>q({libType:"all"})),ur.map(h=>A(h[1],u===h[0],()=>q({libType:h[0]})))]})]}),e.jsxs("div",{className:"lib-fl",children:[e.jsx("label",{children:"Sortieren / Gruppieren"}),e.jsxs("div",{className:"map-segs",children:[A("Land",R==="country",()=>q({libSort:"country"})),A("Jahr",R==="year",()=>q({libSort:"year"})),A("Titel",R==="title",()=>q({libSort:"title"})),A("Ø Punkte",R==="avg",()=>q({libSort:"avg"}))]})]}),d&&e.jsx("button",{className:"ghost sm",onClick:o,children:"✕ Filter zurücksetzen"})]}),e.jsxs("div",{className:"lib-content",children:[v&&e.jsxs("div",{className:"lib-banner",children:[e.jsx("img",{src:`https://flagcdn.com/w160/${F}.png`,alt:""}),e.jsxs("div",{className:"lib-banner-main",children:[e.jsx("h3",{children:B(we[F])}),e.jsxs("p",{children:[v.n," ",v.n===1?"Song":"Songs",v.best?" · Bester: "+B(v.best.title)+(v.best.year?" ("+v.best.year+")":""):""]})]}),e.jsxs("div",{className:"lib-banner-kpi",children:[e.jsx("b",{style:{color:v.avg!=null?Ot(v.avg):"var(--muted-dim)"},children:v.avg!=null?v.avg.toFixed(1):"–"}),e.jsx("small",{children:"Ø gesamt"})]}),e.jsxs("div",{className:"lib-banner-kpi",children:[e.jsx("b",{children:v.bestPlace!=null?"#"+v.bestPlace:"–"}),e.jsx("small",{children:"Beste Platz."})]}),e.jsx("button",{className:"ghost sm",onClick:()=>q({libCc:""}),children:"✕ Alle Länder"})]}),s.length?f.map((h,E)=>e.jsxs("section",{className:"lib-group",children:[h.k!==null&&e.jsxs("div",{className:"lib-ghead",children:[w==="country"&&e.jsx("img",{src:`https://flagcdn.com/w40/${h.k}.png`,alt:""}),e.jsx("h3",{children:w==="country"?B(we[h.k]):h.k||"Ohne Jahr"}),e.jsx("span",{className:"lib-gcount",children:h.items.length}),e.jsx("i",{})]}),e.jsx("div",{className:"lib-list",children:h.items.map(G)})]},E+"_"+h.k)):e.jsxs("div",{className:"lib-empty",children:[e.jsx("div",{style:{fontSize:"2.4rem"},children:"🎵"}),e.jsx("p",{children:"Keine Songs gefunden, die zu deiner Suche passen."})]}),L.length>s.length&&e.jsx("div",{className:"lib-more",children:e.jsxs("button",{className:"ghost",onClick:()=>Z(h=>({...h,libLimit:(h.libLimit||60)+60})),children:["Mehr anzeigen (",L.length-s.length," weitere)"]})})]})]})]})},ha=()=>{if(!ce.open)return null;switch(ce.mode){case"alert":return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:B(ce.payload.title)}),e.jsx("p",{className:"hint",children:B(ce.payload.text)}),e.jsx("div",{className:"actions",children:e.jsx("button",{className:"primary",onClick:ye,children:"OK"})})]});case"confirm":{const t=ce.payload.onYes;return e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:B(ce.payload.title)}),e.jsx("p",{className:"hint",children:B(ce.payload.text)}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{className:"ghost",onClick:ye,children:"Cancel"}),e.jsx("button",{className:"primary",onClick:()=>{ye(),t&&setTimeout(t,30)},children:"Confirm"})]})]})}case"newYear":return e.jsx(Pa,{onSave:Vr,onClose:ye});case"editYear":{const t=Re(b.yearId);return t?e.jsx(Aa,{S:r,year:t,onSaveAll:Zr,onAddShow:Dr,onRemoveShow:Wr,onSetSlots:Jr,onSetType:Gr,onDelYear:Or,onClose:ye}):null}case"editCity":{const t=Re(b.yearId);return t?e.jsx(Ba,{year:t,onSave:Xr,onClose:ye}):null}case"editDates":{const t=Re(b.yearId);return t?e.jsx(Oa,{year:t,onSave:Qr,onClose:ye}):null}case"editNo":{const t=Nt(ce.payload.eId);return t?e.jsx(Da,{entry:t,songById:ie,onSave:Ur,onClose:ye}):null}case"picker":return e.jsx(Wa,{entryId:ce.payload.entryId,S:r,CN:we,songById:ie,onPick:t=>{const a=ce.payload.entryId;oe(n=>({...n,years:n.years.map(i=>{const l={};for(const y in i.shows)l[y]=i.shows[y].map(p=>p.id===a?{...p,songId:t}:p);return{...i,shows:l}})})),ye(),setTimeout(()=>Y("rating",{eId:a,jurId:z}),50)},onNewSong:()=>Y("song",{id:null,assign:ce.payload.entryId}),onEditSong:t=>Y("song",{id:t,assign:null}),onDeleteSong:t=>{oe(a=>({...a,songs:a.songs.filter(n=>n.id!==t)}))},onClose:ye});case"song":{const t=ce.payload.id,a=ce.payload.assign,n=t?ie(t):null,i=b.yearId?Re(b.yearId):null,l=n&&n.year?n.year:i&&i.year?i.year:new Date().getFullYear();return e.jsx(Ha,{song:n,defaultYear:l,editId:t,assign:a,onSave:$r,onClose:ye,onDelete:t?()=>Br(t):null,S:r,setS:g,save:Ue})}case"rating":{const t=Nt(ce.payload.eId);if(!t)return null;let a=null;for(const n of r.years){for(const i in n.shows)if(n.shows[i].find(l=>l.id===t.id)){a=n.id;break}if(a)break}return e.jsx(qa,{isAdmin:ne,entry:t,jurId:ce.payload.jurId,S:r,me:z,jname:je,songById:ie,getRatings:Xe,currentYearId:a,onSave:(n,i,l,y)=>{const p=Nt(n),N=p&&p.songId?p.songId:n;oe(j=>{const m={...j,ratings:{...j.ratings}};if(y!==void 0){m.qualPred={...j.qualPred};const u={...m.qualPred[n]||{}};y?u[i]=!1:delete u[i],Object.keys(u).length?m.qualPred[n]=u:delete m.qualPred[n]}if(l===12&&a){const u=j.years.find(R=>R.id===a);if(u)for(const R in u.shows)for(const F of u.shows[R])F.songId&&F.songId!==N&&m.ratings[F.songId]&&m.ratings[F.songId][i]===12&&(m.ratings[F.songId]={...m.ratings[F.songId]},delete m.ratings[F.songId][i])}return m.ratings[N]={...m.ratings[N]||{}},l===null?delete m.ratings[N][i]:m.ratings[N][i]=l,m}),ye()},onClose:ye})}case"settings":return e.jsx(_a,{S:r,currentUser:W,isRealAdmin:P,adminViewOff:J,setAdminViewOff:re,onSaveNames:ea,onImport:ra,onExport:aa,onOpenJson:()=>Y("json"),onClose:ye,showToast:He,autoHardReset:Ee,updateS:oe});case"json":return e.jsx(Ya,{S:r,onSave:ta,onBack:()=>Y("settings"),onClose:ye});default:return null}};let Ct;b.view==="library"?Ct=xa():b.view==="stats"?Ct=ga():b.view==="map"?Ct=ba():b.yearId?Ct=sa():Ct=cr();const fa=b.view==="home"&&!b.yearId,br=b.yearId&&b.view!=="compare"&&b.view!=="library"&&b.view!=="stats"&&b.view!=="map"?Re(b.yearId):null,xr=br?Dt(br.bgImage):"";return e.jsxs(e.Fragment,{children:[xr&&e.jsx("div",{"aria-hidden":"true",className:"page-bg",style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",backgroundImage:`url('${xr}')`,backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"},children:e.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(5,3,15,0.55) 0%, rgba(5,3,15,0.8) 100%)"}})}),e.jsx(Ma,{}),e.jsx("div",{className:"wrap",children:e.jsxs("div",{id:"app",ref:rt,children:[na(),Ct]})}),e.jsx("div",{id:"fab_container",children:fa&&e.jsx("button",{className:"fab",onClick:()=>Y("newYear"),title:"Add new contest",children:"＋"})}),e.jsx("div",{id:"toast-container",children:qe.map(t=>e.jsx("div",{className:"toast "+(t.type||""),children:(t.type==="success"?"✓ ":t.type==="error"?"✗ ":"")+t.msg},t.id))}),e.jsx("dialog",{id:"dlg",ref:ut,tabIndex:-1,className:ce.mode==="song"||ce.mode==="picker"||ce.mode==="json"?"wide":"",children:ce.open&&ha()})]})}const rr=r=>new Promise((g,z)=>{const T=document.createElement("script");T.src=r,T.onload=g,T.onerror=z,document.head.appendChild(T)});(async()=>{try{window.firebase||(await rr("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"),await Promise.all([rr("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js"),rr("https://www.gstatic.com/firebasejs/10.12.0/firebase-database-compat.js")]))}catch(r){console.error("Firebase SDKs konnten nicht geladen werden:",r)}ar.createRoot(document.getElementById("root")).render(e.jsx(ya.StrictMode,{children:e.jsx(tn,{})}))})();
