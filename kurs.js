(()=>{var Gx=Object.defineProperty;var Kn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Wx=(i,e)=>{for(var t in e)Gx(i,t,{get:e[t],enumerable:!0})};function zo(i,e,t=""){let n=e.split(" "),r=[...n,...t.split(" ").filter(Boolean)];return i&&typeof i=="object"&&!Array.isArray(i)&&n.every(s=>Object.hasOwn(i,s))&&Object.keys(i).every(s=>r.includes(s))}function Fi(i){return zo(i,"id at by code detail")&&hu(i.id)&&zr(i.at)&&Cn(i.by)&&Number.isInteger(i.code)&&!!Zn[i.code]&&typeof i.detail=="string"&&i.detail.length<=240&&!/[<>\u0000-\u001f]|github_pat_/i.test(i.detail)}function sr(i){let e=new Set,t=new Set,n=new Set;function r(a){if(!a)throw Error("Ung\xFCltige Technikdatei. Keine Daten \xFCberschrieben.")}r(zo(i,"format devices tools")&&["argos-tech-v1","argos-tech-v2"].includes(i.format)&&Array.isArray(i.devices)&&Array.isArray(i.tools));let s=i.format==="argos-tech-v2";for(let a of i.devices)r(zo(a,"id n d day code reported done fixedDay",s?"source doneBy":"")&&(mu(a)||s&&a.reported===0&&Fi(a.source)&&a.id===a.source.id&&a.code===a.source.code)&&Qh(a.day)&&Number.isInteger(a.n)&&a.n>=1&&a.n<=63&&Number.isInteger(a.d)&&a.d>=1&&a.d<=7&&(a.done===0?a.fixedDay==="":zr(a.done)&&Qh(a.fixedDay)&&a.fixedDay>=a.day)),"source"in a&&r(Fi(a.source)&&a.source.id===a.id),"doneBy"in a&&r(a.done&&Cn(a.doneBy));for(let a of i.tools){if(r(zo(a,"id number opened sent back",s?"sources doneBy":"")&&Ss(a.number)&&pu(a)&&!t.has(a.number.toLowerCase())),"doneBy"in a&&r(a.back&&Cn(a.doneBy)),"sources"in a){r(Array.isArray(a.sources));for(let o of a.sources)r(Fi(o)&&!n.has(o.id)),n.add(o.id)}t.add(a.number.toLowerCase())}for(let a of[...i.devices,...i.tools])r(!e.has(a.id)),e.add(a.id);return i}function gu(i,e){let t=i.devices.find(r=>r.id===e);if(t)return t.reported&&!t.done?"fix":null;let n=i.tools.find(r=>r.id===e);return n?.sent&&!n.back?"stock":null}function Ho(i,e,t="tech"){let n=structuredClone(sr(i));for(let r of e)if(zr(r.at)){if(t==="assist"&&r.action==="capture"){let s={id:r.uid,at:r.at,by:r.by,code:r.code,detail:r.detail};if(!Fi(s))throw Error("Name, Kategorie oder Hinweis pr\xFCfen.");if(n.devices.some(a=>a.id===r.uid)||n.tools.some(a=>a.sources?.some(o=>o.id===r.uid)))continue;if(n.format="argos-tech-v2",r.kind==="device")n.devices.push({id:r.uid,n:r.n,d:r.d,day:rr(r.at),code:r.code,reported:0,done:0,fixedDay:"",source:s});else if(r.kind==="tool"&&Ss(r.number)){let a=n.tools.find(o=>o.number.toLowerCase()===r.number.toLowerCase());a&&(!a.back||a.back>=r.at)?(a.sources??=[]).push(s):(a&&n.tools.splice(n.tools.indexOf(a),1),n.tools.push({id:r.uid,number:r.number,opened:r.at,sent:0,back:0,sources:[s]}))}else throw Error("Ger\xE4t oder Nummer pr\xFCfen.");continue}if(!(t!=="tech"||!["fix","stock"].includes(r.action)||gu(n,r.id)!==r.action))if(n.format="argos-tech-v2",r.action==="fix"){let s=n.devices.find(a=>a.id===r.id);s.done=r.at,s.fixedDay=[s.day,rr(r.at)].sort()[1],r.by&&(s.doneBy=r.by)}else{let s=n.tools.find(a=>a.id===r.id);s.back=Math.max(r.at,s.sent),r.by&&(s.doneBy=r.by)}}return sr(n)}var Zn,Ss,hu,zr,rr,Qh,pu,mu,Cn,Hr,Da,ar=Kn(()=>{Zn=["Funktionsst\xF6rung","Ohne Funktion","Besch\xE4digt","Undicht","Wackelkontakt","Blockiert","Teil fehlt","Ungew\xF6hnliches Ger\xE4usch","Leistung zu gering","Halterung locker","Flackert","Schalter klemmt","Sonstiges"],Ss=i=>typeof i=="string"&&/^(?=.*\d)[A-Za-z0-9][A-Za-z0-9._/-]{0,47}$/.test(i),hu=i=>typeof i=="string"&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(i),zr=i=>Number.isSafeInteger(i)&&i>0&&i<864e13,rr=i=>{let e=new Date(i);return new Date(i-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},Qh=i=>typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i,pu=i=>hu(i?.id)&&zr(i.opened)&&(i.sent===0||zr(i.sent)&&i.sent>=i.opened)&&(i.back===0||!!i.sent&&zr(i.back)&&i.back>=i.sent),mu=i=>hu(i?.id)&&zr(i.reported)&&Number.isInteger(i.code)&&!!Zn[i.code],Cn=i=>typeof i=="string"&&i===i.trim()&&i.length>0&&i.length<=60&&/^[\p{L}\p{M}\d ._’'-]+$/u.test(i)&&!i.startsWith("github_pat_"),Hr=()=>({format:"argos-tech-v2",devices:[],tools:[]});Da=i=>Zn[i.code]+(i.detail?" \xB7 "+i.detail:"")});function tp(i){if(i?.version===2&&i.penalties===void 0&&(i.penalties=[]),i?.version!==1)return i;Object.assign(i,xu(),{version:2});for(let[e,t]of Object.entries(i.names))if(t){let n=ws(t,+e);i.students.push(n);let r=i.assignments.filter(s=>s.n===+e).sort((s,a)=>a.at-s.at)[0];if(r?.after===t){i.events.push({student:n.id,at:r.at,text:"Platz "+e+" zugeordnet"});for(let s of i.faults)s.n===n.seat&&s.name===t&&s.at>=r.at&&(s.student=n.id)}}return i}function At(i,e,t={}){i.events.push({at:Date.now(),...t,text:e})}function Gr(i,e,t,n){if(e.seat===t)return;if(t&&di(i,t))throw Error("Platz ist schon belegt.");let r=Date.now();e.seat&&(i.assignments.push({n:e.seat,before:e.name,after:"",day:n,at:r}),delete i.names[e.seat]),At(i,t?"Platz "+t+" zugeordnet"+(e.seat?" (vorher "+e.seat+")":""):"Platz "+e.seat+" freigegeben",{student:e.id}),e.seat=t,t&&(i.names[t]=e.name,i.assignments.push({n:t,before:"",after:e.name,day:n,at:r}))}function np(i,e,t){let n=e.filter(a=>(i.names[a.n]||"")!==a.after),r=new Map;for(let a of n)r.set(a.after,(r.get(a.after)||0)+1);let s=n.map(a=>di(i,a.n));for(let a of s)a&&(a.seat=0);for(let[a,{n:o,after:l}]of n.entries()){let c=i.names[o]||"",u=i.students.filter(f=>!f.archived&&!f.seat&&f.name===l);if(s[a]&&At(i,"Platz "+o+" freigegeben",{student:s[a].id}),l){let f=u.length===1&&r.get(l)===1?u[0]:null;f||(f=ws(l),i.students.push(f)),f.seat=o,i.names[o]=l,At(i,"Platz "+o+" zugeordnet",{student:f.id})}else delete i.names[o];i.assignments.push({n:o,before:c,after:l,at:Date.now(),day:t})}}function Wr(i,e){let t=i.tools.find(a=>a.id===e.id);if(e.status!==1&&(e.student=""),t&&t.status>=2&&(t.number!==e.number||![t.status,t.status===3?2:0].includes(e.status)))throw Error("Bitte zuerst den Reparaturablauf abschlie\xDFen.");if(t&&t.status===e.status&&t.number===e.number&&t.student===e.student&&t.notes===e.notes)return;let n=Date.now();if(e.status>=2){let a=t?.status>=2&&t.service?{...t.service}:{id:vn(),opened:n,sent:0,back:0};e.status===2&&!a.sent&&(a.sent=Math.max(a.opened,n)),e.service=a}else if(t?.status===2){let a=t.service||{id:vn(),opened:n,sent:n};e.service={...a,back:Math.max(a.sent,n)}}else t?.number!==e.number?delete e.service:t?.service&&(e.service=t.service);let r=a=>"Nr. "+a.number+" \xB7 "+Rn[a.status]+(a.student?" \xB7 "+hi(st(i,a.student)):"");if(t&&JSON.stringify(t)===JSON.stringify(e))return;let s=(t?r(t)+" \u2192 ":"Winkelst\xFCck angelegt \xB7 ")+r(e)+((t?.notes||"")!==e.notes?" \xB7 "+(e.notes||"Notiz entfernt"):"");At(i,s,{tool:e.id,student:e.student,previous:t?.student||""}),t?(e.service||delete t.service,Object.assign(t,e)):i.tools.push(e)}function _u(i,e,t){let n=i.tasks.find(r=>r.id===e);for(let[r,s]of Object.entries(t)){let a=n.results[r];if(s&&a&&s.value===a.value&&s.note===a.note&&s.day===a.day||!s&&!a)continue;s?n.results[r]={...s,seat:a?.seat??st(i,r).seat}:delete n.results[r];let o=l=>l?Ts(n,l.value)+" ("+l.day.split("-").reverse().join(".")+")"+(l.note?" \xB7 "+l.note:""):"Offen";At(i,n.title+" \xB7 "+(a?o(a)+" \u2192 ":"")+o(s),{student:r,task:e})}}function La(i,e){let t=e.map(l=>i.results[l.id]?.value).filter(l=>l!=null).sort((l,c)=>l-c),n=t.length,r=n?t.reduce((l,c)=>l+c,0)/n:null,s=t.filter(l=>Vo(i,l)).length,a=i.kind==="grade"?6:i.kind==="points"?10:2,o=Array(a).fill(0);for(let l of t)o[i.kind==="grade"?Math.floor(l)-1:i.kind==="pass"?l:Math.min(9,Math.floor(10*l/i.max))]++;return{n,missing:e.length-n,ok:s,failed:n-s,mean:r,counts:o,rate:n?100*s/n:null,min:t[0],max:t.at(-1),median:n?(t[Math.floor(n/2)]+t[Math.floor((n-1)/2)])/2:null,sd:n?Math.sqrt(t.reduce((l,c)=>l+(c-r)**2,0)/n):null}}function ip(i,e){let t=h=>{if(!h)throw Error("Ung\xFCltige Argos-Daten")},n=(h,S=100)=>typeof h=="string"&&h.length<=S,r=h=>n(h)&&h.trim().length,s=new Set,a=h=>{let S=new Set;t(Array.isArray(h));for(let y of h)t(n(y.id)&&/^[a-z0-9-]+$/.test(y.id)&&!s.has(y.id)),s.add(y.id),S.add(y.id);return S},o=a(i.students),l=a(i.tools),c=a(i.tasks),u=h=>Number.isInteger(h)&&h>=0&&h<=63,f=new Set,d=new Set,p=new Set;for(let h of i.students)t(r(h.name)&&n(h.matric)&&n(h.notes,2e3)&&typeof h.archived=="boolean"&&u(h.seat)),t(h.photo===""||n(h.photo,2e5)&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(h.photo)),h.matric&&(t(!d.has(Pe(h.matric))),d.add(Pe(h.matric))),h.seat&&(t(!h.archived&&!f.has(h.seat)&&i.names[h.seat]===h.name),f.add(h.seat));t(Object.keys(i.names).filter(h=>i.names[h]).length===f.size);for(let h of i.tools)t(r(h.number)&&!p.has(Pe(h.number))&&[0,1,2,3].includes(h.status)&&n(h.notes,2e3)),h.service?.sources&&t(Array.isArray(h.service.sources)&&h.service.sources.every(Fi)),h.service?.doneBy&&t(Cn(h.service.doneBy)),h.service&&t(pu(h.service)&&(h.service.back?h.status<2:h.service.sent?h.status===2:h.status===3)),p.add(Pe(h.number)),t(h.status===1?o.has(h.student)&&!st(i,h.student).archived:h.student==="");let g=h=>h&&typeof h=="object"&&!Array.isArray(h);t(g(i.serials));let x=new Set;for(let[h,S]of Object.entries(i.serials)){t(u(+h)&&+h>0&&String(+h)===h&&g(S)&&n(S[1])&&n(S[7]));for(let y of[1,7])if(S[y]){let _=y+Pe(S[y]);t(!x.has(_)),x.add(_)}}for(let h of i.tasks){t(r(h.title)&&Object.hasOwn(Vr,h.kind)&&e(h.day)&&g(h.results)&&n(h.notes,2e3)),t(Number.isFinite(h.max)&&h.max>0&&h.max<=1e5&&Ms(h,h.pass)),t(h.kind==="points"||(h.kind==="grade"?h.max===6:h.max===1&&h.pass===1));for(let[S,y]of Object.entries(h.results))t(o.has(S)&&Ms(h,y.value)&&u(y.seat)&&e(y.day)&&n(y.note,1e3))}a(i.penalties);for(let h of i.penalties)t(o.has(h.student)&&u(h.seat)&&["yellow","red"].includes(h.color)&&e(h.day)&&n(h.note,1e3)&&h.note.trim());t(Array.isArray(i.events));for(let h of i.events)t(Number.isSafeInteger(h.at)&&h.at>0&&n(h.text,8e3)&&(!h.student||o.has(h.student))&&(!h.previous||o.has(h.previous))&&(!h.task||c.has(h.task))&&(!h.tool||l.has(h.tool))&&(!h.n||u(h.n)&&[1,7].includes(h.d)));let m=new Set;for(let h of i.faults)t(!h.student||o.has(h.student)),h.source&&(t(Fi(h.source)&&(!h.release||h.source.id===h.release.id)&&!m.has(h.source.id)),h.release||m.add(h.source.id)),h.fix?.doneBy&&t(Cn(h.fix.doneBy)),h.release&&(t(mu(h.release)&&!m.has(h.release.id)),m.add(h.release.id))}function yu(i,e,t=!1){let n=i.penalties.findIndex(a=>a.id===e.id),r=i.penalties[n];if(r&&r.student!==e.student)throw Error("Profil stimmt nicht \xFCberein.");let s=a=>(a.color==="red"?"Rot":"Gelb")+" \xB7 "+a.day.split("-").reverse().join(".")+(a.seat?" \xB7 Platz "+a.seat:" \xB7 Ohne Platz")+" \xB7 "+a.note;if(t){if(!r)throw Error("Eintrag fehlt.");i.penalties.splice(n,1)}else r?i.penalties[n]=e:i.penalties.push(e);At(i,"Straftestat "+(t?"zur\xFCckgenommen \xB7 "+s(r):r?"ge\xE4ndert \xB7 "+s(r)+" \u2192 "+s(e):"eingetragen \xB7 "+s(e)),{student:e.student})}function rp(i,e,t="all"){let n=Array.from({length:64},()=>[]),r=Array(64).fill(null),s=[],a=0;for(let o of i.penalties){if(t!=="all"&&o.color!==t)continue;a++;let l=st(i,o.student),c=e?o.seat:l.seat;c&&n[c].push({s:l,p:o})}for(let o=1;o<=63;o++)if(n[o].length){let l=n[o].filter(u=>u.p.color==="red").length,c=n[o].length-l;r[o]=l?1:0,s[o]="Platz "+String(o).padStart(2,"0")+" \xB7 "+c+" gelb \xB7 "+l+" rot"}return{groups:n,weights:r,titles:s,total:a,mode:"penalties"}}var Rn,Vr,vn,Pe,xu,ws,st,di,hi,fi,Ts,Vo,ep,Ms,$n=Kn(()=>{ar();Rn=["Im Lager","Ausgegeben","In Reparatur","Defekt"],Vr={points:"Punkte",grade:"Note",pass:"Testat"},vn=()=>crypto.randomUUID(),Pe=i=>String(i??"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replaceAll("\xDF","ss"),xu=()=>({students:[],tools:[],tasks:[],penalties:[],events:[],serials:{}}),ws=(i,e=0)=>({id:vn(),name:i,seat:e,matric:"",photo:"",notes:"",archived:!1}),st=(i,e)=>i.students.find(t=>t.id===e),di=(i,e)=>i.students.find(t=>t.seat===e),hi=i=>i.name+(i.matric?" \xB7 "+i.matric:""),fi=i=>i==null?"\u2013":i.toLocaleString("de-DE",{maximumFractionDigits:2}),Ts=(i,e)=>e==null?"Offen":i.kind==="pass"?e?"Bestanden":"Nicht bestanden":fi(e)+(i.kind==="points"?" / "+fi(i.max):""),Vo=(i,e)=>i.kind==="grade"?e<=i.pass:e>=i.pass,ep=(i,e)=>i.kind==="grade"?(6-e)/5:e/i.max,Ms=(i,e)=>Number.isFinite(e)&&(i.kind==="pass"?e===0||e===1:e>=(i.kind==="grade"?1:0)&&e<=i.max)});function Mt(){let i=new Date;return new Date(i.getTime()-i.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Su(i){return typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i}function Fa(i){let e=(a,o=100)=>typeof a=="string"&&a.length<=o,t=a=>Number.isSafeInteger(a)&&a>0&&a<864e13,n=a=>Su(a.day)&&t(a.at)&&e(a.text,1600),r=(a,o)=>a&&typeof a=="object"&&!Array.isArray(a)&&Object.entries(a).every(([l,c])=>en.includes(+l)&&String(+l)===l&&o(c)),s=new Set;if(![1,2].includes(i?.version)||!r(i.names,a=>e(a))||!r(i.lamps,a=>typeof a=="boolean")||!Array.isArray(i.assignments)||!i.assignments.every(a=>en.includes(a.n)&&e(a.before)&&e(a.after)&&t(a.at)&&Su(a.day))||!Array.isArray(i.faults)||!i.faults.every(a=>!e(a.id)||!/^[a-z0-9-]+$/.test(a.id)||s.has(a.id)?!1:(s.add(a.id),en.includes(a.n)&&Number.isInteger(a.d)&&a.d>=1&&a.d<=7&&n(a)&&!!a.text.trim()&&e(a.name)&&(!a.fix||n(a.fix)&&a.fix.day>=a.day))))throw Error("Ung\xFCltige Kursdaten");return tp(i),ip(i,Su),i}function Xo(i,e,t){let n=[];for(let r of i.faults){if(e&&r.n!==e||t&&r.d!==t)continue;let s={n:r.n,d:r.d};n.push({...s,...r,text:r.text+(r.source?" \xB7 Erfasst von "+r.source.by:""),kind:r.captured||r.release?"Defekt erfasst":"Defekt gemeldet",icon:"Wrench"}),r.release&&n.push({...s,day:rr(r.release.reported),at:r.release.reported,kind:"Als gemeldet markiert",text:(r.external?"GitHub \xB7 ":"")+Zn[r.release.code],icon:"Check"}),r.fix&&n.push({...s,...r.fix,text:r.fix.text+(r.fix.doneBy?" \xB7 Repariert von "+r.fix.doneBy:""),kind:"Repariert",icon:"CircleCheck"})}if(!t)for(let r of i.assignments)e&&r.n!==e||n.push({...r,kind:r.after?r.before?"Belegung ge\xE4ndert":"Platz belegt":"Platz freigegeben",text:[r.before,r.after].filter(Boolean).join(" \u2192 "),icon:"UserRound"});for(let r of i.events||[])if(r.n&&(!e||r.n===e)&&(!t||r.d===t)){let s=new Date(r.at);n.push({...r,kind:"Ger\xE4tenummer",icon:"Box",day:new Date(r.at-s.getTimezoneOffset()*6e4).toISOString().slice(0,10)})}return n.sort((r,s)=>s.day.localeCompare(r.day)||s.at-r.at)}function or(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var Vt,en,ht,Mu,lt,hp,wu,Bn=Kn(()=>{ar();$n();Vt=["Arbeitsplatz","Phantomeinheit","Arbeitslampe","Handst\xFCck","Bunsenbrenner","Glasplatte mit Absaugmaul","Luftpuster","Knieanlasser"],en=Array.from({length:63},(i,e)=>e+1),ht=i=>"Platz "+String(i).padStart(2,"0"),Mu=i=>"Reihe "+Math.ceil(i/7)+" \xB7 Sitz "+((i-1)%7+1),lt=i=>i.split("-").reverse().join(".");hp="kursboard.daten.v1",wu=()=>({version:2,...xu(),names:{},lamps:{},assignments:[],faults:[]})});function Op(i,e,t,n,r,s,a,o){let l=Math.max(0,Math.floor(n-4*s)),c=Math.min(e-1,Math.ceil(n+4*s)),u=Math.max(0,Math.floor(r-4*a)),f=Math.min(t-1,Math.ceil(r+4*a));for(let d=u;d<=f;d++){let p=o*Math.exp(-.5*((d-r)/a)**2);for(let g=l;g<=c;g++)i[d*e+g]+=p*Math.exp(-.5*((g-n)/s)**2)}}function a0(i,e){for(let t=0,n=0;t<i.length;t++,n+=4){let r=Math.min(3072,Math.round(i[t]*1024))*4;e[n]=Ha[r],e[n+1]=Ha[r+1],e[n+2]=Ha[r+2],e[n+3]=255}}function il(i){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=e.getContext("2d"),r=t.getContext("2d");e.className="heatSurface",e.setAttribute("aria-hidden","true"),e.hidden=!0,i.prepend(e);let s,a,o;function l(c,u,f,d,p,g,x=!1){if(!c||!u)return;if(e.hidden=!1,g){s||(s=document.createElement("canvas"));let _=Math.min(2,devicePixelRatio,2400/Math.max(c,u)),A=Math.round(c*_),C=Math.round(u*_);(s.width!==A||s.height!==C)&&(e.width=s.width=A,e.height=s.height=C);let I=s.getContext("2d");I.globalCompositeOperation="copy",I.drawImage(g,0,0,A,C)}let m=Math.min(1,720/Math.max(c,u)),h=Math.ceil(c*m),S=Math.ceil(u*m);(!a||t.width!==h||t.height!==S)&&(t.width=h,t.height=S,a=new Float32Array(h*S),o=r.createImageData(h,S),s||(e.width=h,e.height=S));let y=x?new Float32Array(a.length):null;a.fill(0);for(let{x:_,y:A,weight:C}of f)x&&Op(y,h,S,_*h/c-.5,A*S/u-.5,d*h/c,p*S/u,1),Op(a,h,S,_*h/c-.5,A*S/u-.5,d*h/c,p*S/u,C);x==="penalties"?l0(y,a,o.data):x?o0(y,a,o.data):a0(a,o.data),r.putImageData(o,0,0),n.globalCompositeOperation="copy",n.drawImage(t,0,0,e.width,e.height),s&&(n.globalCompositeOperation="destination-in",n.drawImage(s,0,0))}return{draw:l,hide:()=>{e.hidden=!0}}}function o0(i,e,t){let n=[[205,48,69],[255,199,66],[0,157,122]];for(let r=0;r<i.length;r++){let s=i[r],a=s?Math.min(2,2*e[r]/s):0,o=a<1?0:1;for(let l=0;l<3;l++)t[r*4+l]=n[o][l]+(n[o+1][l]-n[o][l])*(a-o);t[r*4+3]=255*Math.min(1,s*2.7)}}function l0(i,e,t){for(let n=0;n<i.length;n++){let r=i[n],s=r?e[n]/r:0,a=Math.max(0,Math.min(1,(s-.25)*2));t[4*n]=255-31*a,t[4*n+1]=209-185*a,t[4*n+2]=13+44*a,t[4*n+3]=255*Math.min(1,r*1.65)}}var nl,Bp,Ha,rl=Kn(()=>{nl=[[0,480722],[.045,755967],[.14,2415354],[.29,16772928],[.52,16750602],[.92,16721172],[1.45,14417972],[3,9175096]],Bp=nl.map(([i,e])=>"#"+e.toString(16).padStart(6,"0")+" "+100*i/(1+i)/.75+"%").join(","),Ha=new Uint8ClampedArray(3073*4);for(let i=0,e=1;i<=3072;i++){let t=i/1024;for(;nl[e][0]<t;)e++;let[n,r]=nl[e-1],[s,a]=nl[e],o=(t-n)/(s-n);for(let l=0;l<3;l++){let c=16-8*l;Ha[i*4+l]=(r>>c&255)*(1-o)+(a>>c&255)*o}Ha[i*4+3]=255}});function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Md(i,e){return(i%e+e)%e}function u0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function f0(i,e,t){return i!==e?(t-i)/(e-i):0}function ja(i,e,t){return(1-t)*i+t*e}function d0(i,e,t,n){return ja(i,e,1-Math.exp(-t*n))}function h0(i,e=1){return e-Math.abs(Md(i,e*2)-e)}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function m0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function g0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x0(i,e){return i+Math.random()*(e-i)}function _0(i){return i*(.5-Math.random())}function y0(i){i!==void 0&&(Wp=i);let e=Wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(i){return i*$a}function b0(i){return i*ns}function S0(i){return(i&i-1)===0&&i!==0}function M0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function w0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function T0(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pg(){let i=js("canvas");return i.style.display="block",i}function Js(i){i in qp||(qp[i]=!0,console.warn(i))}function mg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function A0(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=Ks(r.r),r.g=Ks(r.g),r.b=Ks(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Ja:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:Ja,toXYZ:Yp,fromXYZ:Kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Yp,fromXYZ:Kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function wf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Af(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Kr.fromArray(i,s);let o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),l=e.dot(Kr),c=t.dot(Kr),u=n.dot(Kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Bf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function B0(i,e,t,n,r,s,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===si,o),l===null)return null;vl.copy(o),vl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:i}}function bl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,gl),i.getVertexPosition(l,xl),i.getVertexPosition(c,_l);let u=B0(i,e,t,n,gl,xl,_l,sm);if(u){let f=new O;xr.getBarycoord(sm,gl,xl,_l,f),r&&(u.uv=xr.getInterpolatedAttribute(r,o,l,c,f,new Fe)),s&&(u.uv1=xr.getInterpolatedAttribute(s,o,l,c,f,new Fe)),a&&(u.normal=xr.getInterpolatedAttribute(a,o,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};xr.getNormal(gl,xl,_l,d.normal),u.face=d,u.barycoord=f}return u}function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let r in n)e[r]=n[r]}return e}function z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function Al(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Bl.fromBufferAttribute(o,r),zl.fromBufferAttribute(o,s),t.distanceSqToSegment(Bl,zl,Xf,xm)>n)return;Xf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xf);if(!(c<e.near||c>e.far))return{distance:c,point:xm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function bm(i,e,t,n,r,s,a){let o=ed.distanceSqToPoint(i);if(o<t){let l=new O;ed.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Rl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function j0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Sm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function _g(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}function J0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return go;case"quaternion":return Mi;case"bool":case"boolean":return qi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Q0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=J0(i.type);if(i.times===void 0){let t=[],n=[];_g(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Em(i,e){return i.distance-e.distance}function ad(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)ad(s[a],e,t,!0)}}function Cd(i,e,t,n){let r=l_(n);switch(t){case xd:return i*e;case dc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case yd:return i*e*2/r.components*r.byteLength;case pc:return i*e*2/r.components*r.byteLength;case _d:return i*e*3/r.components*r.byteLength;case Nn:return i*e*4/r.components*r.byteLength;case mc:return i*e*4/r.components*r.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case gc:case _c:return Math.max(i,8)*Math.max(e,8)/2;case vc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(i){switch(i){case li:case hd:return{byteLength:1,components:1};case fa:case pd:case da:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case Tr:case cc:case Gn:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Mr,wr,Cm,od,Rm,ld,$l,Ai,si,sn,Vn,$i,Jr,cd,ud,fd,Pm,_r,Im,Dm,Lm,km,Nm,Fm,Um,Om,Il,Dl,Bm,zm,Hm,Vm,Gm,Wm,Xm,qm,Ym,jl,Jl,Ql,Qr,ec,tc,nc,ic,rc,Km,Zm,ji,$m,jm,Jm,Qm,eg,tg,sc,Zf,ng,dd,ls,cs,ac,oc,To,yr,gi,Zs,nn,lc,us,hn,ua,oi,li,hd,pd,fa,cc,Tr,Gn,da,uc,fc,ha,md,gd,xd,_d,Nn,$s,pa,dc,hc,yd,pc,mc,Ao,Eo,Co,Ro,gc,xc,_c,yc,vc,bc,Sc,Mc,wc,Tc,Ac,Ec,Cc,Rc,Pc,Ic,Dc,Lc,kc,Nc,Fc,Uc,Oc,Bc,zc,Hc,Vc,Gc,es,ts,Pl,$f,jf,Jf,ig,vd,Po,ma,rg,sg,Wc,ag,Ji,Ut,rn,Ja,mt,jr,Qf,og,lg,cg,bd,ug,fg,dg,hg,Ll,Sd,ni,Qa,_i,on,Wp,$a,ns,Ar,Fe,qt,O,Sf,Xp,Ye,Mf,qp,Yp,Kp,it,ks,kl,E0,Qs,C0,Tf,Yt,ot,Nl,yi,eo,Fl,pn,Ui,Jn,al,Ns,Fs,Us,fr,dr,Yr,Va,ol,ll,Kr,R0,Ga,Ef,bn,Oi,Cf,cl,hr,Rf,ul,Pf,vi,We,Os,Qn,P0,I0,pr,fl,Pn,Zp,$p,mn,ea,D0,jp,Bs,Bi,dl,Wa,L0,k0,Jp,Qp,em,tm,N0,zs,If,wt,ei,zi,Df,Hi,Hs,Vs,nm,Lf,kf,Nf,Ff,Uf,Of,xr,gg,mr,hl,Ue,ln,F0,gn,Ln,Gt,pl,U0,Wt,to,no,Dn,O0,zn,zf,Gs,In,Xa,tn,kn,im,Zr,ml,rm,gl,xl,_l,Hf,yl,sm,vl,bt,vr,xg,H0,V0,ai,io,gr,am,om,Ot,Ws,Xs,Ul,ro,Ol,ii,G0,ta,is,na,dn,ia,lm,cm,um,W0,fm,Sl,Vf,dm,Gf,so,ra,ao,hm,X0,oo,br,qs,pm,Ml,mm,q0,qa,Ya,Wi,Wf,Y0,K0,Hn,$r,Z0,wl,sa,aa,Bl,zl,gm,Ka,Tl,Xf,xm,rs,_m,ym,lo,co,oa,vm,ed,El,Cl,uo,fo,ho,po,ss,bi,Sn,mo,Hl,Vl,Xi,Gl,Wl,Xl,Mn,qi,go,Si,ql,Mi,Yi,wi,xo,xi,Yl,yg,Ti,Vi,td,la,Ys,Kl,_o,as,yo,qf,Mm,wm,vo,nd,bo,Tm,Za,Yf,id,os,Ki,rd,Sr,Zi,Kf,So,Zl,Ad,e_,Ed,t_,n_,i_,r_,s_,a_,o_,sd,vt,YT,Am,Mo,ca,wo,Rd=Kn(()=>{Mr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cm=0,od=1,Rm=2,ld=1,$l=2,Ai=3,si=0,sn=1,Vn=2,$i=0,Jr=1,cd=2,ud=3,fd=4,Pm=5,_r=100,Im=101,Dm=102,Lm=103,km=104,Nm=200,Fm=201,Um=202,Om=203,Il=204,Dl=205,Bm=206,zm=207,Hm=208,Vm=209,Gm=210,Wm=211,Xm=212,qm=213,Ym=214,jl=0,Jl=1,Ql=2,Qr=3,ec=4,tc=5,nc=6,ic=7,rc=0,Km=1,Zm=2,ji=0,$m=1,jm=2,Jm=3,Qm=4,eg=5,tg=6,sc=7,Zf="attached",ng="detached",dd=300,ls=301,cs=302,ac=303,oc=304,To=306,yr=1e3,gi=1001,Zs=1002,nn=1003,lc=1004,us=1005,hn=1006,ua=1007,oi=1008,li=1009,hd=1010,pd=1011,fa=1012,cc=1013,Tr=1014,Gn=1015,da=1016,uc=1017,fc=1018,ha=1020,md=35902,gd=35899,xd=1021,_d=1022,Nn=1023,$s=1026,pa=1027,dc=1028,hc=1029,yd=1030,pc=1031,mc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,gc=35840,xc=35841,_c=35842,yc=35843,vc=36196,bc=37492,Sc=37496,Mc=37808,wc=37809,Tc=37810,Ac=37811,Ec=37812,Cc=37813,Rc=37814,Pc=37815,Ic=37816,Dc=37817,Lc=37818,kc=37819,Nc=37820,Fc=37821,Uc=36492,Oc=36494,Bc=36495,zc=36283,Hc=36284,Vc=36285,Gc=36286,es=2300,ts=2301,Pl=2302,$f=2400,jf=2401,Jf=2402,ig=2500,vd=0,Po=1,ma=2,rg=3200,sg=3201,Wc=0,ag=1,Ji="",Ut="srgb",rn="srgb-linear",Ja="linear",mt="srgb",jr=7680,Qf=519,og=512,lg=513,cg=514,bd=515,ug=516,fg=517,dg=518,hg=519,Ll=35044,Sd="300 es",ni=2e3,Qa=2001,_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wp=1234567,$a=Math.PI/180,ns=180/Math.PI;Ar={DEG2RAD:$a,RAD2DEG:ns,generateUUID:ri,clamp:Je,euclideanModulo:Md,mapLinear:u0,inverseLerp:f0,lerp:ja,damp:d0,pingpong:h0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:_0,seededRandom:y0,degToRad:v0,radToDeg:b0,isPowerOfTwo:S0,ceilPowerOfTwo:M0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:T0,normalize:pt,denormalize:ti},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==p||u!==g){let m=1-o,h=l*d+c*p+u*g+f*x,S=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let A=Math.sqrt(y),C=Math.atan2(A,h*S);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}let _=o*S;if(l=l*m+d*_,c=c*m+p*_,u=u*m+g*_,f=f*m+x*_,m===1-o){let A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*p-c*d,e[t+1]=l*g+u*d+c*f-o*p,e[t+2]=c*g+u*p+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sf=new O,Xp=new qt,Ye=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],x=r[0],m=r[3],h=r[6],S=r[1],y=r[4],_=r[7],A=r[2],C=r[5],I=r[8];return s[0]=a*x+o*S+l*A,s[3]=a*m+o*y+l*C,s[6]=a*h+o*_+l*I,s[1]=c*x+u*S+f*A,s[4]=c*m+u*y+f*C,s[7]=c*h+u*_+f*I,s[2]=d*x+p*S+g*A,s[5]=d*m+p*y+g*C,s[8]=d*h+p*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,p=c*s-a*l,g=t*f+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mf=new Ye;qp={};Yp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=A0();kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=js("canvas")),ks.width=e.width,ks.height=e.height;let r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wf(r[a].image)):s.push(wf(r[a]))}else s=wf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};C0=0,Tf=new O,Yt=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,r=gi,s=hn,a=oi,o=Nn,l=li,c=i.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ri(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=dd;Yt.DEFAULT_ANISOTROPY=1;ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,A=(h+1)/2,C=(u+d)/4,I=(f+x)/4,D=(g+m)/4;return y>_&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=C/n,s=I/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=C/r,s=D/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=I/s,r=D/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-x)/S,this.z=(d-u)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Yt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fl=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(s,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),ol.subVectors(this.max,Va),Ns.subVectors(e.a,Va),Fs.subVectors(e.b,Va),Us.subVectors(e.c,Va),fr.subVectors(Fs,Ns),dr.subVectors(Us,Fs),Yr.subVectors(Ns,Us);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Yr.z,Yr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Yr.z,0,-Yr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Yr.y,Yr.x,0];return!Af(t,Ns,Fs,Us,ol)||(t=[1,0,0,0,1,0,0,0,1],!Af(t,Ns,Fs,Us,ol))?!1:(ll.crossVectors(fr,dr),t=[ll.x,ll.y,ll.z],Af(t,Ns,Fs,Us,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new O,new O,new O,new O,new O,new O,new O,new O],Jn=new O,al=new pn,Ns=new O,Fs=new O,Us=new O,fr=new O,dr=new O,Yr=new O,Va=new O,ol=new O,ll=new O,Kr=new O;R0=new pn,Ga=new O,Ef=new O,bn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ga,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Ef)),this.expandByPoint(Ga.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new O,Cf=new O,cl=new O,hr=new O,Rf=new O,ul=new O,Pf=new O,vi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cf.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(Cf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=hr.dot(this.direction),l=-hr.dot(cl),c=hr.lengthSq(),u=Math.abs(1-a*a),f,d,p,g;if(u>0)if(f=a*l-o,d=a*o-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Cf).addScaledVector(cl,d),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),r=Oi.dot(Oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,r,s){Rf.subVectors(t,e),ul.subVectors(n,e),Pf.crossVectors(Rf,ul);let a=this.direction.dot(Pf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hr.subVectors(this.origin,e);let l=o*this.direction.dot(ul.crossVectors(hr,ul));if(l<0)return null;let c=o*this.direction.dot(Rf.cross(hr));if(c<0||l+c>a)return null;let u=-o*hr.dot(Pf);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,r,s,a,o,l,c,u,f,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,d,p,g,x,m)}set(e,t,n,r,s,a,o,l,c,u,f,d,p,g,x,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*u,p=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,g=c*u,x=c*f;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,g=c*u,x=c*f;t[0]=d-x*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=a*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,I0)}lookAt(e,t,n){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),pr.crossVectors(n,Pn),pr.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),pr.crossVectors(n,Pn)),pr.normalize(),fl.crossVectors(Pn,pr),r[0]=pr.x,r[4]=fl.x,r[8]=Pn.x,r[1]=pr.y,r[5]=fl.y,r[9]=Pn.y,r[2]=pr.z,r[6]=fl.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],h=n[14],S=n[3],y=n[7],_=n[11],A=n[15],C=r[0],I=r[4],D=r[8],M=r[12],b=r[1],L=r[5],W=r[9],K=r[13],G=r[2],Z=r[6],ee=r[10],X=r[14],B=r[3],ae=r[7],ce=r[11],he=r[15];return s[0]=a*C+o*b+l*G+c*B,s[4]=a*I+o*L+l*Z+c*ae,s[8]=a*D+o*W+l*ee+c*ce,s[12]=a*M+o*K+l*X+c*he,s[1]=u*C+f*b+d*G+p*B,s[5]=u*I+f*L+d*Z+p*ae,s[9]=u*D+f*W+d*ee+p*ce,s[13]=u*M+f*K+d*X+p*he,s[2]=g*C+x*b+m*G+h*B,s[6]=g*I+x*L+m*Z+h*ae,s[10]=g*D+x*W+m*ee+h*ce,s[14]=g*M+x*K+m*X+h*he,s[3]=S*C+y*b+_*G+A*B,s[7]=S*I+y*L+_*Z+A*ae,s[11]=S*D+y*W+_*ee+A*ce,s[15]=S*M+y*K+_*X+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*o*d+n*c*d+r*o*p-n*l*p)+x*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*u-s*l*u)+m*(+t*c*f-t*o*p-s*a*f+n*a*p+s*o*u-n*c*u)+h*(-r*o*u-t*l*f+t*o*d+r*a*f-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],h=e[15],S=f*m*c-x*d*c+x*l*p-o*m*p-f*l*h+o*d*h,y=g*d*c-u*m*c-g*l*p+a*m*p+u*l*h-a*d*h,_=u*x*c-g*f*c+g*o*p-a*x*p-u*o*h+a*f*h,A=g*f*l-u*x*l-g*o*d+a*x*d+u*o*m-a*f*m,C=t*S+n*y+r*_+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=S*I,e[1]=(x*d*s-f*m*s-x*r*p+n*m*p+f*r*h-n*d*h)*I,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*h+n*l*h)*I,e[3]=(f*l*s-o*d*s-f*r*c+n*d*c+o*r*p-n*l*p)*I,e[4]=y*I,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*h+t*d*h)*I,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*h-t*l*h)*I,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*p+t*l*p)*I,e[8]=_*I,e[9]=(g*f*s-u*x*s-g*n*p+t*x*p+u*n*h-t*f*h)*I,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*h+t*o*h)*I,e[11]=(u*o*s-a*f*s-u*n*c+t*f*c+a*n*p-t*o*p)*I,e[12]=A*I,e[13]=(u*x*r-g*f*r+g*n*d-t*x*d-u*n*m+t*f*m)*I,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*I,e[15]=(a*f*r-u*o*r+u*n*l-t*f*l-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,p=s*u,g=s*f,x=a*u,m=a*f,h=o*f,S=l*c,y=l*u,_=l*f,A=n.x,C=n.y,I=n.z;return r[0]=(1-(x+h))*A,r[1]=(p+_)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(d+h))*C,r[6]=(m+S)*C,r[7]=0,r[8]=(g+y)*I,r[9]=(m-S)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),o=Os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let c=1/s,u=1/a,f=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,t.setFromRotationMatrix(Qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ni,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===ni)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Qa)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ni,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===ni)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Qa)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new O,Qn=new We,P0=new O(0,0,0),I0=new O(1,1,1),pr=new O,fl=new O,Pn=new O,Zp=new We,$p=new qt,mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $p.setFromEuler(this),this.setFromQuaternion($p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,jp=new O,Bs=new qt,Bi=new We,dl=new O,Wa=new O,L0=new O,k0=new qt,Jp=new O(1,0,0),Qp=new O(0,1,0),em=new O(0,0,1),tm={type:"added"},N0={type:"removed"},zs={type:"childadded",child:null},If={type:"childremoved",child:null},wt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new mn,n=new qt,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new Ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Jp,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jp,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dl.copy(e):dl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Wa,dl,this.up):Bi.lookAt(dl,Wa,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new O(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ei=new O,zi=new O,Df=new O,Hi=new O,Hs=new O,Vs=new O,nm=new O,Lf=new O,kf=new O,Nf=new O,Ff=new ot,Uf=new ot,Of=new ot,xr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),zi.subVectors(n,t),Df.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(zi),l=ei.dot(Df),c=zi.dot(zi),u=zi.dot(Df),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ff.setScalar(0),Uf.setScalar(0),Of.setScalar(0),Ff.fromBufferAttribute(e,t),Uf.fromBufferAttribute(e,n),Of.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ff,s.x),a.addScaledVector(Uf,s.y),a.addScaledVector(Of,s.z),a}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),zi.subVectors(e,t),ei.cross(zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ei.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Hs.subVectors(r,n),Vs.subVectors(s,n),Lf.subVectors(e,n);let l=Hs.dot(Lf),c=Vs.dot(Lf);if(l<=0&&c<=0)return t.copy(n);kf.subVectors(e,r);let u=Hs.dot(kf),f=Vs.dot(kf);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Hs,a);Nf.subVectors(e,s);let p=Hs.dot(Nf),g=Vs.dot(Nf);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return nm.subVectors(s,r),o=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(nm,o);let h=1/(m+x+d);return a=x*h,o=d*h,t.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},hl={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=Md(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Bf(a,s,e+1/3),this.g=Bf(a,s,e),this.b=Bf(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=gg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return it.workingToColorSpace(ln.copy(this),e),Math.round(Je(ln.r*255,0,255))*65536+Math.round(Je(ln.g*255,0,255))*256+Math.round(Je(ln.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(ln.copy(this),t);let n=ln.r,r=ln.g,s=ln.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ut){it.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,r=ln.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(hl);let n=ja(mr.h,hl.h,t),r=ja(mr.s,hl.s,t),s=ja(mr.l,hl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ue;Ue.NAMES=gg;F0=0,gn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Jr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Dl,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ln=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new O,pl=new Fe,U0=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}},to=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Dn=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},O0=0,zn=new We,zf=new wt,Gs=new O,In=new pn,Xa=new pn,tn=new O,kn=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?no:to)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(In.min,Xa.min),In.expandByPoint(tn),tn.addVectors(In.max,Xa.max),In.expandByPoint(tn)):(In.expandByPoint(Xa.min),In.expandByPoint(Xa.max))}In.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),tn.add(Gs)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let c=new O,u=new O,f=new O,d=new Fe,p=new Fe,g=new Fe,x=new O,m=new O;function h(D,M,b){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,b),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),u.sub(c),f.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),o[D].add(x),o[M].add(x),o[b].add(x),l[D].add(m),l[M].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,M=S.length;D<M;++D){let b=S[D],L=b.start,W=b.count;for(let K=L,G=L+W;K<G;K+=3)h(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let y=new O,_=new O,A=new O,C=new O;function I(D){A.fromBufferAttribute(r,D),C.copy(A);let M=o[D];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(C,M);let L=_.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,M=S.length;D<M;++D){let b=S[D],L=b.start,W=b.count;for(let K=L,G=L+W;K<G;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let h=0;h<u;h++)d[g++]=c[p++]}return new Wt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},im=new We,Zr=new vi,ml=new bn,rm=new O,gl=new O,xl=new O,_l=new O,Hf=new O,yl=new O,sm=new O,vl=new O,bt=class extends wt{constructor(e=new kn,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(Hf.fromBufferAttribute(f,e),a?yl.addScaledVector(Hf,u):yl.addScaledVector(Hf.sub(t),u))}t.add(yl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(ml.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(ml,rm)===null||Zr.origin.distanceToSquared(rm)>(e.far-e.near)**2))&&(im.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(im),!(n.boundingBox!==null&&Zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,A=y;_<A;_+=3){let C=o.getX(_),I=o.getX(_+1),D=o.getX(_+2);r=bl(this,h,e,n,c,u,f,C,I,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let S=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);r=bl(this,a,e,n,c,u,f,S,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,A=y;_<A;_+=3){let C=_,I=_+1,D=_+2;r=bl(this,h,e,n,c,u,f,C,I,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let S=m,y=m+1,_=m+2;r=bl(this,a,e,n,c,u,f,S,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};vr=class i extends kn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Dn(c,3)),this.setAttribute("normal",new Dn(u,3)),this.setAttribute("uv",new Dn(f,2));function g(x,m,h,S,y,_,A,C,I,D,M){let b=_/I,L=A/D,W=_/2,K=A/2,G=C/2,Z=I+1,ee=D+1,X=0,B=0,ae=new O;for(let ce=0;ce<ee;ce++){let he=ce*L-K;for(let Re=0;Re<Z;Re++){let Ce=Re*b-W;ae[x]=Ce*S,ae[m]=he*y,ae[h]=G,c.push(ae.x,ae.y,ae.z),ae[x]=0,ae[m]=0,ae[h]=C>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Re/I),f.push(1-ce/D),X+=1}}for(let ce=0;ce<D;ce++)for(let he=0;he<I;he++){let Re=d+he+Z*ce,Ce=d+he+Z*(ce+1),Ve=d+(he+1)+Z*(ce+1),pe=d+(he+1)+Z*ce;l.push(Re,Ce,pe),l.push(Ce,Ve,pe),B+=6}o.addGroup(p,B,M),p+=B,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};xg={clone:fs,merge:cn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},io=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new O,am=new Fe,om=new Fe,Ot=class extends io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,am,om),t.subVectors(om,am)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,Ul=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let s=new Ot(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let a=new Ot(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Yt{constructor(e=[],t=ls,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vr(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:$i});s.uniforms.tEquirect.value=t;let a=new bt(r,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=hn),new Ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ii=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},is=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new O,ia=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lm=new O,cm=new ot,um=new ot,W0=new O,fm=new We,Sl=new O,Vf=new bn,dm=new We,Gf=new vi,so=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vf.copy(this.boundingSphere),Vf.applyMatrix4(r),e.ray.intersectsSphere(Vf)!==!1&&(dm.copy(r).invert(),Gf.copy(e.ray).applyMatrix4(dm),!(this.boundingBox!==null&&Gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ng?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cm.fromBufferAttribute(r.attributes.skinIndex,e),um.fromBufferAttribute(r.attributes.skinWeight,e),lm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=um.getComponent(s);if(a!==0){let o=cm.getComponent(s);fm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(W0.copy(lm).applyMatrix4(fm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ra=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ao=class extends Yt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=nn,u=nn,f,d){super(null,a,o,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new We,X0=new We,oo=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:X0;hm.multiplyMatrices(o,t[s]),hm.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ao(t,e,e,Nn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ra),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},br=class extends Wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new We,pm=new We,Ml=[],mm=new pn,q0=new We,qa=new bt,Ya=new bn,Wi=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),mm.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Ya.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),pm.multiplyMatrices(n,qs),qa.matrixWorld=pm,qa.raycast(e,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=s,l.object=this,t.push(l)}Ml.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(r*this.count),r,this.count,dc,Gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wf=new O,Y0=new O,K0=new Ye,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Wf.subVectors(n,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||K0.getNormalMatrix(e),r=this.coplanarPoint(Wf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new bn,Z0=new Fe(.5,.5),wl=new O,sa=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],p=s[7],g=s[8],x=s[9],m=s[10],h=s[11],S=s[12],y=s[13],_=s[14],A=s[15];if(r[0].setComponents(c-a,p-u,h-g,A-S).normalize(),r[1].setComponents(c+a,p+u,h+g,A+S).normalize(),r[2].setComponents(c+o,p+f,h+x,A+y).normalize(),r[3].setComponents(c-o,p-f,h-x,A-y).normalize(),n)r[4].setComponents(l,d,m,_).normalize(),r[5].setComponents(c-l,p-d,h-m,A-_).normalize();else if(r[4].setComponents(c-l,p-d,h-m,A-_).normalize(),t===ni)r[5].setComponents(c+l,p+d,h+m,A+_).normalize();else if(t===Qa)r[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let t=Z0.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},aa=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bl=new O,zl=new O,gm=new We,Ka=new vi,Tl=new bn,Xf=new O,xm=new O,rs=class extends wt{constructor(e=new kn,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Bl.fromBufferAttribute(t,r-1),zl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Bl.distanceTo(zl);e.setAttribute("lineDistance",new Dn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=s,e.ray.intersectsSphere(Tl)===!1)return;gm.copy(r).invert(),Ka.copy(e.ray).applyMatrix4(gm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let h=u.getX(x),S=u.getX(x+1),y=Al(this,e,Ka,l,h,S,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),h=Al(this,e,Ka,l,x,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let h=Al(this,e,Ka,l,x,x+1,x);h&&t.push(h)}if(this.isLineLoop){let x=Al(this,e,Ka,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};_m=new O,ym=new O,lo=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_m.fromBufferAttribute(t,r),ym.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_m.distanceTo(ym);e.setAttribute("lineDistance",new Dn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oa=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new We,ed=new vi,El=new bn,Cl=new O,uo=class extends wt{constructor(e=new kn,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=s,e.ray.intersectsSphere(El)===!1)return;vm.copy(r).invert(),ed.copy(e.ray).applyMatrix4(vm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Cl.fromBufferAttribute(f,m),bm(Cl,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Cl.fromBufferAttribute(f,g),bm(Cl,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};fo=class extends Yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ho=class extends Yt{constructor(e,t,n=Tr,r,s,a,o=nn,l=nn,c,u=$s,f=1){if(u!==$s&&u!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},po=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class i extends kn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=t/l,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let S=h*d-a;for(let y=0;y<c;y++){let _=y*f-s;g.push(_,-S,0),x.push(0,0,1),m.push(y/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){let y=S+c*h,_=S+c*(h+1),A=S+1+c*(h+1),C=S+1+c*h;p.push(y,_,C),p.push(_,A,C)}this.setIndex(p),this.setAttribute("position",new Dn(g,3)),this.setAttribute("normal",new Dn(x,3)),this.setAttribute("uv",new Dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},mo=class extends gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Xi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case jf:s=e,o=2*t-n;break;case Jf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jf:a=e,l=2*n-t;break;case Jf:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,h=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let A=0;A!==o;++A)s[A]=h*a[u+A]+S*a[c+A]+y*a[l+A]+_*a[f+A];return s}},Wl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*f+a[l+d]*u;return s}},Xl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rl(t,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rl(e.times,Array),values:Rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&$0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ts;qi=class extends Mn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=es;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;go=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};go.prototype.ValueTypeName="color";Si=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};Si.prototype.ValueTypeName="number";ql=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)qt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Mi=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=es;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;wi=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};wi.prototype.ValueTypeName="vector";xo=class{constructor(e="",t=-1,n=[],r=ig){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Q0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Mn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=j0(l);l=Sm(l,1,u),c=Sm(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Si(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let f=u[1],d=r[f];d||(r[f]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,p,g,x){if(p.length!==0){let m=[],h=[];_g(p,m,h,g),m.length!==0&&x.push(new f(d,m,h))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],h=[];for(let S=0;S!==d[g].morphTargets.length;++S){let y=d[g];m.push(y.time),h.push(y.morphTarget===x?1:0)}r.push(new Si(".morphTargetInfluence["+x+"]",m,h))}l=p.length*a}else{let p=".bones["+t[f].name+"]";n(wi,p+".position",d,"pos",r),n(Mi,p+".quaternion",d,"rot",r),n(wi,p+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yg=new Yl,Ti=class{constructor(e){this.manager=e!==void 0?e:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";Vi={},td=class extends Error{constructor(e,t){super(e),this.response=t}},la=class extends Ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=xi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:r});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Vi[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(h){S();function S(){f.read().then(({done:y,value:_})=>{if(y)h.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let C=0,I=u.length;C<I;C++){let D=u[C];D.onProgress&&D.onProgress(A)}h.enqueue(_),S()}},y=>{h.error(y)})}}});return new Response(m)}else throw new td(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{xi.add(`file:${e}`,c);let u=Vi[e];delete Vi[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Vi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let f=0,d=u.length;f<d;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ys=new WeakMap,Kl=class extends Ti{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ys.get(a);f===void 0&&(f=[],Ys.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=js("img");function l(){u(),t&&t(this);let f=Ys.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Ys.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),xi.remove(`image:${e}`);let d=Ys.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Ys.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},_o=class extends Ti{constructor(e){super(e)}load(e,t,n,r){let s=new Yt,a=new Kl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},as=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yo=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qf=new We,Mm=new O,wm=new O,vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wm),t.updateMatrixWorld(),qf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nd=class extends vo{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bo=class extends as{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new nd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tm=new We,Za=new O,Yf=new O,id=class extends vo{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),n.position.copy(Za),Yf.copy(n.position),Yf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yf),n.updateMatrixWorld(),r.makeTranslation(-Za.x,-Za.y,-Za.z),Tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tm,n.coordinateSystem,n.reversedDepth)}},os=class extends as{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ki=class extends io{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rd=class extends vo{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new rd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Kf=new WeakMap,So=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Kf.has(a)===!0)r&&r(Kf.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Kf.set(l,c),xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ad="\\[\\]\\.:\\/",e_=new RegExp("["+Ad+"]","g"),Ed="[^"+Ad+"]",t_="[^"+Ad.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Ed),i_=/(WCOD+)?/.source.replace("WCOD",t_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),a_=new RegExp("^"+n_+i_+r_+s_+"$"),o_=["material","materials","bones","map"],sd=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);o_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=sd;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];YT=new Float32Array(1),Am=new We,Mo=class{constructor(e,t,n=0,r=1/0){this.ray=new vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Am),this}intersectObject(e,t=!0,n=[]){return ad(e,this,n,t),n.sort(Em),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ad(e[r],this,n,t);return n.sort(Em),n}};ca=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},wo=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Gg(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function u_(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}function Xv(i,e,t,n,r,s,a){let o=new Ue(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,A=g(y);A===null?h(o,l):A&&A.isColor&&(h(A,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===To)?(u===void 0&&(u=new bt(new vr(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:fs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ds.copy(_.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(ds)),u.material.toneMapped=it.getTransfer(A.colorSpace)!==mt,(f!==A||d!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new bt(new ss(2,2),new ai({name:"BackgroundMaterial",uniforms:fs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,_){y.getRGB(Xc,Td(i)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,_,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(o,l)},render:x,addToRenderList:m,dispose:S}}function qv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(b,L,W,K,G){let Z=!1,ee=f(K,W,L);s!==ee&&(s=ee,c(s.object)),Z=p(b,K,W,G),Z&&g(b,K,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(b,L,W,K),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,L,W){let K=W.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let Z=G[L.id];Z===void 0&&(Z={},G[L.id]=Z);let ee=Z[K];return ee===void 0&&(ee=d(l()),Z[K]=ee),ee}function d(b){let L=[],W=[],K=[];for(let G=0;G<t;G++)L[G]=0,W[G]=0,K[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:K,object:b,attributes:{},index:null}}function p(b,L,W,K){let G=s.attributes,Z=L.attributes,ee=0,X=W.getAttributes();for(let B in X)if(X[B].location>=0){let ce=G[B],he=Z[B];if(he===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;ee++}return s.attributesNum!==ee||s.index!==K}function g(b,L,W,K){let G={},Z=L.attributes,ee=0,X=W.getAttributes();for(let B in X)if(X[B].location>=0){let ce=Z[B];ce===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));let he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),G[B]=he,ee++}s.attributes=G,s.attributesNum=ee,s.index=K}function x(){let b=s.newAttributes;for(let L=0,W=b.length;L<W;L++)b[L]=0}function m(b){h(b,0)}function h(b,L){let W=s.newAttributes,K=s.enabledAttributes,G=s.attributeDivisors;W[b]=1,K[b]===0&&(i.enableVertexAttribArray(b),K[b]=1),G[b]!==L&&(i.vertexAttribDivisor(b,L),G[b]=L)}function S(){let b=s.newAttributes,L=s.enabledAttributes;for(let W=0,K=L.length;W<K;W++)L[W]!==b[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function y(b,L,W,K,G,Z,ee){ee===!0?i.vertexAttribIPointer(b,L,W,G,Z):i.vertexAttribPointer(b,L,W,K,G,Z)}function _(b,L,W,K){x();let G=K.attributes,Z=W.getAttributes(),ee=L.defaultAttributeValues;for(let X in Z){let B=Z[X];if(B.location>=0){let ae=G[X];if(ae===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),ae!==void 0){let ce=ae.normalized,he=ae.itemSize,Re=e.get(ae);if(Re===void 0)continue;let Ce=Re.buffer,Ve=Re.type,pe=Re.bytesPerElement,ie=Ve===i.INT||Ve===i.UNSIGNED_INT||ae.gpuType===cc;if(ae.isInterleavedBufferAttribute){let oe=ae.data,ye=oe.stride,ke=ae.offset;if(oe.isInstancedInterleavedBuffer){for(let Te=0;Te<B.locationSize;Te++)h(B.location+Te,oe.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<B.locationSize;Te++)m(B.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Te=0;Te<B.locationSize;Te++)y(B.location+Te,he/B.locationSize,Ve,ce,ye*pe,(ke+he/B.locationSize*Te)*pe,ie)}else{if(ae.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)h(B.location+oe,ae.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let oe=0;oe<B.locationSize;oe++)m(B.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let oe=0;oe<B.locationSize;oe++)y(B.location+oe,he/B.locationSize,Ve,ce,he*pe,he/B.locationSize*oe*pe,ie)}}else if(ee!==void 0){let ce=ee[X];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(B.location,ce);break;case 3:i.vertexAttrib3fv(B.location,ce);break;case 4:i.vertexAttrib4fv(B.location,ce);break;default:i.vertexAttrib1fv(B.location,ce)}}}}S()}function A(){D();for(let b in n){let L=n[b];for(let W in L){let K=L[W];for(let G in K)u(K[G].object),delete K[G];delete L[W]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let W in L){let K=L[W];for(let G in K)u(K[G].object),delete K[G];delete L[W]}delete n[b.id]}function I(b){for(let L in n){let W=n[L];if(W[b.id]===void 0)continue;let K=W[b.id];for(let G in K)u(K[G].object),delete K[G];delete W[b.id]}}function D(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Yv(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==Nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==li&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Gn&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:C}}function Zv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Hn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||r;return r=d,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let S=s?0:n,y=S*4,_=h.clippingState||null;l.value=_,_=u(g,d,y,p);for(let A=0;A!==y;++A)_[A]=t[A];h.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=p+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(f[y]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $v(i){let e=new WeakMap;function t(a,o){return o===ac?a.mapping=ls:o===oc&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ac||o===oc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ol(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Jv(i){let e=[],t=[],n=[],r=i,s=i-xa+1+vg.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-xa?l=vg[a-i+xa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,h=1,S=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(h*g*p);for(let C=0;C<p;C++){let I=C%3*2/3-1,D=C>2?0:-1,M=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];S.set(M,x*g*C),y.set(d,m*g*C);let b=[C,C,C,C,C,C];_.set(b,h*g*C)}let A=new kn;A.setAttribute("position",new Wt(S,x)),A.setAttribute("uv",new Wt(y,m)),A.setAttribute("faceIndex",new Wt(_,h)),e.push(A),r>xa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mg(i,e,t){let n=new yi(i,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Qv(i,e,t){let n=new Float32Array(ms),r=new O(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function wg(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Tg(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Wd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ac||l===oc,u=l===ls||l===cs;if(c||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ya(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new ya(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nb(i,e,t,n){let r={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let y=0,_=S.length;y<_;y+=3){let A=S[y+0],C=S[y+1],I=S[y+2];d.push(A,C,C,I,I,A)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let A=y+0,C=y+1,I=y+2;d.push(A,C,C,I,I,A)}}else return;let m=new(wd(d)?no:to)(d,1);m.version=x;let h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ib(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*a,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function f(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/a,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,x,0,g);let h=0;for(let S=0;S<g;S++)h+=p[S]*x[S];t.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function rb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sb(i,e,t){let n=new WeakMap,r=new ot;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*A*4*f),I=new eo(C,_,A,f);I.type=Gn,I.needsUpdate=!0;let D=y*4;for(let b=0;b<f;b++){let L=m[b],W=h[b],K=S[b],G=_*A*4*b;for(let Z=0;Z<L.count;Z++){let ee=Z*D;p===!0&&(r.fromBufferAttribute(L,Z),C[G+ee+0]=r.x,C[G+ee+1]=r.y,C[G+ee+2]=r.z,C[G+ee+3]=0),g===!0&&(r.fromBufferAttribute(W,Z),C[G+ee+4]=r.x,C[G+ee+5]=r.y,C[G+ee+6]=r.z,C[G+ee+7]=0),x===!0&&(r.fromBufferAttribute(K,Z),C[G+ee+8]=r.x,C[G+ee+9]=r.y,C[G+ee+10]=r.z,C[G+ee+11]=K.itemSize===4?r.w:1)}}d={count:f,texture:I,size:new Fe(_,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function ab(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}function va(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Eg[r];if(s===void 0&&(s=new Float32Array(r),Eg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Ig.set(n),i.uniformMatrix2fv(this.addr,!1,Ig),Zt(t,n)}}function db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Pg.set(n),i.uniformMatrix3fv(this.addr,!1,Pg),Zt(t,n)}}function hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Rg.set(n),i.uniformMatrix4fv(this.addr,!1,Rg),Zt(t,n)}}function pb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Sb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ag.compareFunction=bd,s=Ag):s=Wg,t.setTexture2D(e||s,r)}function Mb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qg,r)}function wb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Yg,r)}function Tb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xg,r)}function Ab(i){switch(i){case 5126:return ob;case 35664:return lb;case 35665:return cb;case 35666:return ub;case 35674:return fb;case 35675:return db;case 35676:return hb;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return yb;case 36295:return vb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return wb;case 36289:case 36303:case 36311:case 36292:return Tb}}function Eb(i,e){i.uniform1fv(this.addr,e)}function Cb(i,e){let t=va(e,this.size,2);i.uniform2fv(this.addr,t)}function Rb(i,e){let t=va(e,this.size,3);i.uniform3fv(this.addr,t)}function Pb(i,e){let t=va(e,this.size,4);i.uniform4fv(this.addr,t)}function Ib(i,e){let t=va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Db(i,e){let t=va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lb(i,e){let t=va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kb(i,e){i.uniform1iv(this.addr,e)}function Nb(i,e){i.uniform2iv(this.addr,e)}function Fb(i,e){i.uniform3iv(this.addr,e)}function Ub(i,e){i.uniform4iv(this.addr,e)}function Ob(i,e){i.uniform1uiv(this.addr,e)}function Bb(i,e){i.uniform2uiv(this.addr,e)}function zb(i,e){i.uniform3uiv(this.addr,e)}function Hb(i,e){i.uniform4uiv(this.addr,e)}function Vb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Wg,s[a])}function Gb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qg,s[a])}function Wb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yg,s[a])}function Xb(i,e,t){let n=this.cache,r=e.length,s=Zc(t,r);Kt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xg,s[a])}function qb(i){switch(i){case 5126:return Eb;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Ib;case 35675:return Db;case 35676:return Lb;case 5124:case 35670:return kb;case 35667:case 35671:return Nb;case 35668:case 35672:return Fb;case 35669:case 35673:return Ub;case 5125:return Ob;case 36294:return Bb;case 36295:return zb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Dg(i,e){i.seq.push(e),i.map[e.id]=e}function Yb(i,e,t){let n=i.name,r=n.length;for(Nd.lastIndex=0;;){let s=Nd.exec(n),a=Nd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Dg(t,c===void 0?new Fd(o,i,e):new Ud(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Od(o),Dg(t,f)),t=f}}}function Lg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function $b(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function jb(i){it._getMatrix(kg,it.workingColorSpace,i);let e=`mat3( ${kg.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ja:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ng(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$b(i.getShaderSource(e),o)}else return s}function Jb(i,e){let t=jb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qb(i,e){let t;switch(e){case $m:t="Linear";break;case jm:t="Reinhard";break;case Jm:t="Cineon";break;case Qm:t="ACESFilmic";break;case tg:t="AgX";break;case sc:t="Neutral";break;case eg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function eS(){it.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),e=Yc.y.toFixed(4),t=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function nS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Io(i){return i!==""}function Fg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ug(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bd(i){return i.replace(rS,aS)}function aS(i,e){let t=Ke[e];if(t===void 0){let n=sS.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bd(t)}function Og(i){return i.replace(oS,lS)}function lS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function uS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function dS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:e="ENVMAP_BLENDING_MULTIPLY";break;case Km:e="ENVMAP_BLENDING_MIX";break;case Zm:e="ENVMAP_BLENDING_ADD";break}return e}function hS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cS(t),c=uS(t),u=fS(t),f=dS(t),d=hS(t),p=tS(t),g=nS(s),x=r.createProgram(),m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),h.length>0&&(h+=`
`)):(m=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),h=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ji?Qb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Jb("linearToOutputTexel",t.outputColorSpace),eS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=Bd(a),a=Fg(a,t),a=Ug(a,t),o=Bd(o),o=Fg(o,t),o=Ug(o,t),a=Og(a),o=Og(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=S+m+a,_=S+h+o,A=Lg(r,r.VERTEX_SHADER,y),C=Lg(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(L){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(x)||"",K=r.getShaderInfoLog(A)||"",G=r.getShaderInfoLog(C)||"",Z=W.trim(),ee=K.trim(),X=G.trim(),B=!0,ae=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,C);else{let ce=Ng(r,A,"vertex"),he=Ng(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+ce+`
`+he)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(ee===""||X==="")&&(ae=!1);ae&&(L.diagnostics={runnable:B,programLog:Z,vertexShader:{log:ee,prefix:m},fragmentShader:{log:X,prefix:h}})}r.deleteShader(A),r.deleteShader(C),D=new _a(r,x),M=iS(r,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Kb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}function gS(i,e,t,n,r,s,a){let o=new ea,l=new zd,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,L,W,K){let G=W.fog,Z=K.geometry,ee=M.isMeshStandardMaterial?W.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||ee),B=X&&X.mapping===To?X.image.height:null,ae=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=ce!==void 0?ce.length:0,Re=0;Z.morphAttributes.position!==void 0&&(Re=1),Z.morphAttributes.normal!==void 0&&(Re=2),Z.morphAttributes.color!==void 0&&(Re=3);let Ce,Ve,pe,ie;if(ae){let et=Ei[ae];Ce=et.vertexShader,Ve=et.fragmentShader}else Ce=M.vertexShader,Ve=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),ie=l.getFragmentShaderID(M);let oe=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ke=K.isInstancedMesh===!0,Te=K.isBatchedMesh===!0,je=!!M.map,Qt=!!M.matcap,N=!!X,_t=!!M.aoMap,Ge=!!M.lightMap,Ne=!!M.bumpMap,ve=!!M.normalMap,St=!!M.displacementMap,be=!!M.emissiveMap,Xe=!!M.metalnessMap,Ht=!!M.roughnessMap,It=M.anisotropy>0,P=M.clearcoat>0,v=M.dispersion>0,q=M.iridescence>0,re=M.sheen>0,ue=M.transmission>0,ne=It&&!!M.anisotropyMap,Ee=P&&!!M.clearcoatMap,de=P&&!!M.clearcoatNormalMap,Se=P&&!!M.clearcoatRoughnessMap,Ae=q&&!!M.iridescenceMap,E=q&&!!M.iridescenceThicknessMap,R=re&&!!M.sheenColorMap,F=re&&!!M.sheenRoughnessMap,$=!!M.specularMap,k=!!M.specularColorMap,z=!!M.specularIntensityMap,w=ue&&!!M.transmissionMap,U=ue&&!!M.thicknessMap,J=!!M.gradientMap,le=!!M.alphaMap,se=M.alphaTest>0,te=!!M.alphaHash,xe=!!M.extensions,we=ji;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(we=i.toneMapping);let qe={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:Ve,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Te,batchingColor:Te&&K._colorsTexture!==null,instancing:ke,instancingColor:ke&&K.instanceColor!==null,instancingMorph:ke&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:Qt,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:B,aoMap:_t,lightMap:Ge,bumpMap:Ne,normalMap:ve,displacementMap:d&&St,emissiveMap:be,normalMapObjectSpace:ve&&M.normalMapType===ag,normalMapTangentSpace:ve&&M.normalMapType===Wc,metalnessMap:Xe,roughnessMap:Ht,anisotropy:It,anisotropyMap:ne,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:de,clearcoatRoughnessMap:Se,dispersion:v,iridescence:q,iridescenceMap:Ae,iridescenceThicknessMap:E,sheen:re,sheenColorMap:R,sheenRoughnessMap:F,specularMap:$,specularColorMap:k,specularIntensityMap:z,transmission:ue,transmissionMap:w,thicknessMap:U,gradientMap:J,opaque:M.transparent===!1&&M.blending===Jr&&M.alphaToCoverage===!1,alphaMap:le,alphaTest:se,alphaHash:te,combine:M.combine,mapUv:je&&x(M.map.channel),aoMapUv:_t&&x(M.aoMap.channel),lightMapUv:Ge&&x(M.lightMap.channel),bumpMapUv:Ne&&x(M.bumpMap.channel),normalMapUv:ve&&x(M.normalMap.channel),displacementMapUv:St&&x(M.displacementMap.channel),emissiveMapUv:be&&x(M.emissiveMap.channel),metalnessMapUv:Xe&&x(M.metalnessMap.channel),roughnessMapUv:Ht&&x(M.roughnessMap.channel),anisotropyMapUv:ne&&x(M.anisotropyMap.channel),clearcoatMapUv:Ee&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:R&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:F&&x(M.sheenRoughnessMap.channel),specularMapUv:$&&x(M.specularMap.channel),specularColorMapUv:k&&x(M.specularColorMap.channel),specularIntensityMapUv:z&&x(M.specularIntensityMap.channel),transmissionMapUv:w&&x(M.transmissionMap.channel),thicknessMapUv:U&&x(M.thicknessMap.channel),alphaMapUv:le&&x(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ve||It),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Z.attributes.uv&&(je||le),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:K.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Vn,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function h(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(S(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let b=g[M.type],L;if(b){let W=Ei[b];L=xg.clone(W.uniforms)}else L=M.uniforms;return L}function A(M,b){let L;for(let W=0,K=u.length;W<K;W++){let G=u[W];if(G.cacheKey===b){L=G,++L.usedTimes;break}}return L===void 0&&(L=new pS(i,b,M,s),u.push(L)),L}function C(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function I(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:A,releaseProgram:C,releaseShaderCache:I,programs:u,dispose:D}}function xS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _S(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hg(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,d,p,g,x,m){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=m),e++,h}function o(f,d,p,g,x,m){let h=a(f,d,p,g,x,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,g,x,m){let h=a(f,d,p,g,x,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||_S),n.length>1&&n.sort(d||zg),r.length>1&&r.sort(d||zg)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function yS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Hg,i.set(n,[a])):r>=s.length?(a=new Hg,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ue};break;case"SpotLight":t={position:new O,direction:new O,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function bS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function MS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wS(i){let e=new vS,t=bS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new We,a=new We;function o(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,S=0,y=0,_=0,A=0,C=0,I=0;c.sort(MS);for(let M=0,b=c.length;M<b;M++){let L=c[M],W=L.color,K=L.intensity,G=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=W.r*K,f+=W.g*K,d+=W.b*K;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(L.sh.coefficients[ee],K);I++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,B=t.get(L);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=ee,p++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(W).multiplyScalar(K),ee.distance=G,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[x]=ee;let X=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=X.matrix,L.castShadow){let B=t.get(L);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=Z,_++}x++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(W).multiplyScalar(K),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=ee,m++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let X=L.shadow,B=t.get(L);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=ee,g++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(K),ee.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[h]=ee,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==h||D.numDirectionalShadows!==S||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=h,D.numDirectionalShadows=S,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=I,n.version=SS++)}function l(c,u){let f=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,S=c.length;h<S;h++){let y=c[h];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Vg(i){let e=new wS(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function TS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Vg(i),e.set(r,[o])):s>=a.length?(o=new Vg(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function CS(i,e,t){let n=new sa,r=new Fe,s=new Fe,a=new ot,o=new Hl({depthPacking:sg}),l=new Vl,c={},u=t.maxTextureSize,f={[si]:sn,[sn]:si,[Vn]:Vn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:AS,fragmentShader:ES}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new kn;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let h=this.type;this.render=function(C,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending($i),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let K=h!==Ai&&this.type===Ai,G=h===Ai&&this.type!==Ai;for(let Z=0,ee=C.length;Z<ee;Z++){let X=C[Z],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let ae=B.getFrameExtents();if(r.multiply(ae),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,B.mapSize.y=s.y)),B.map===null||K===!0||G===!0){let he=this.type!==Ai?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new yi(r.x,r.y,he),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ce=B.getViewportCount();for(let he=0;he<ce;he++){let Re=B.getViewport(he);a.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),W.viewport(a),B.updateMatrices(X,he),n=B.getFrustum(),_(I,D,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ai&&S(B,D),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,L)};function S(C,I){let D=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new yi(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,D,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,D,p,x,null)}function y(C,I,D,M){let b=null,L=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)b=L;else if(b=D.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let W=b.uuid,K=I.uuid,G=c[W];G===void 0&&(G={},c[W]=G);let Z=G[K];Z===void 0&&(Z=b.clone(),G[K]=Z,I.addEventListener("dispose",A)),b=Z}if(b.visible=I.visible,b.wireframe=I.wireframe,M===Ai?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:f[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=i.properties.get(b);W.light=D}return b}function _(C,I,D,M,b){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ai)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let K=e.update(C),G=C.material;if(Array.isArray(G)){let Z=K.groups;for(let ee=0,X=Z.length;ee<X;ee++){let B=Z[ee],ae=G[B.materialIndex];if(ae&&ae.visible){let ce=y(C,ae,M,b);C.onBeforeShadow(i,C,I,D,K,ce,B),i.renderBufferDirect(D,null,K,ce,C,B),C.onAfterShadow(i,C,I,D,K,ce,B)}}}else if(G.visible){let Z=y(C,G,M,b);C.onBeforeShadow(i,C,I,D,K,Z,null),i.renderBufferDirect(D,null,K,Z,C,null),C.onAfterShadow(i,C,I,D,K,Z,null)}}let W=C.children;for(let K=0,G=W.length;K<G;K++)_(W[K],I,D,M,b)}function A(C){C.target.removeEventListener("dispose",A);for(let D in c){let M=c[D],b=C.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function PS(i,e){function t(){let w=!1,U=new ot,J=null,le=new ot(0,0,0,0);return{setMask:function(se){J!==se&&!w&&(i.colorMask(se,se,se,se),J=se)},setLocked:function(se){w=se},setClear:function(se,te,xe,we,qe){qe===!0&&(se*=we,te*=we,xe*=we),U.set(se,te,xe,we),le.equals(U)===!1&&(i.clearColor(se,te,xe,we),le.copy(U))},reset:function(){w=!1,J=null,le.set(-1,0,0,0)}}}function n(){let w=!1,U=!1,J=null,le=null,se=null;return{setReversed:function(te){if(U!==te){let xe=e.get("EXT_clip_control");te?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),U=te;let we=se;se=null,this.setClear(we)}},getReversed:function(){return U},setTest:function(te){te?oe(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(te){J!==te&&!w&&(i.depthMask(te),J=te)},setFunc:function(te){if(U&&(te=RS[te]),le!==te){switch(te){case jl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=te}},setLocked:function(te){w=te},setClear:function(te){se!==te&&(U&&(te=1-te),i.clearDepth(te),se=te)},reset:function(){w=!1,J=null,le=null,se=null,U=!1}}}function r(){let w=!1,U=null,J=null,le=null,se=null,te=null,xe=null,we=null,qe=null;return{setTest:function(et){w||(et?oe(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(et){U!==et&&!w&&(i.stencilMask(et),U=et)},setFunc:function(et,Ni,ui){(J!==et||le!==Ni||se!==ui)&&(i.stencilFunc(et,Ni,ui),J=et,le=Ni,se=ui)},setOp:function(et,Ni,ui){(te!==et||xe!==Ni||we!==ui)&&(i.stencilOp(et,Ni,ui),te=et,xe=Ni,we=ui)},setLocked:function(et){w=et},setClear:function(et){qe!==et&&(i.clearStencil(et),qe=et)},reset:function(){w=!1,U=null,J=null,le=null,se=null,te=null,xe=null,we=null,qe=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,S=null,y=null,_=null,A=null,C=null,I=new Ue(0,0,0),D=0,M=!1,b=null,L=null,W=null,K=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),ee=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),ee=X>=2);let ae=null,ce={},he=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Ce=new ot().fromArray(he),Ve=new ot().fromArray(Re);function pe(w,U,J,le){let se=new Uint8Array(4),te=i.createTexture();i.bindTexture(w,te),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<J;xe++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(U+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return te}let ie={};ie[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Qr),Ne(!1),ve(od),oe(i.CULL_FACE),_t($i);function oe(w){u[w]!==!0&&(i.enable(w),u[w]=!0)}function ye(w){u[w]!==!1&&(i.disable(w),u[w]=!1)}function ke(w,U){return f[w]!==U?(i.bindFramebuffer(w,U),f[w]=U,w===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=U),w===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=U),!0):!1}function Te(w,U){let J=p,le=!1;if(w){J=d.get(U),J===void 0&&(J=[],d.set(U,J));let se=w.textures;if(J.length!==se.length||J[0]!==i.COLOR_ATTACHMENT0){for(let te=0,xe=se.length;te<xe;te++)J[te]=i.COLOR_ATTACHMENT0+te;J.length=se.length,le=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,le=!0);le&&i.drawBuffers(J)}function je(w){return g!==w?(i.useProgram(w),g=w,!0):!1}let Qt={[_r]:i.FUNC_ADD,[Im]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};Qt[Lm]=i.MIN,Qt[km]=i.MAX;let N={[Nm]:i.ZERO,[Fm]:i.ONE,[Um]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[Gm]:i.SRC_ALPHA_SATURATE,[Hm]:i.DST_COLOR,[Bm]:i.DST_ALPHA,[Om]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Vm]:i.ONE_MINUS_DST_COLOR,[zm]:i.ONE_MINUS_DST_ALPHA,[Wm]:i.CONSTANT_COLOR,[Xm]:i.ONE_MINUS_CONSTANT_COLOR,[qm]:i.CONSTANT_ALPHA,[Ym]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(w,U,J,le,se,te,xe,we,qe,et){if(w===$i){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),w!==Pm){if(w!==m||et!==M){if((h!==_r||_!==_r)&&(i.blendEquation(i.FUNC_ADD),h=_r,_=_r),et)switch(w){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cd:i.blendFunc(i.ONE,i.ONE);break;case ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}S=null,y=null,A=null,C=null,I.set(0,0,0),D=0,m=w,M=et}return}se=se||U,te=te||J,xe=xe||le,(U!==h||se!==_)&&(i.blendEquationSeparate(Qt[U],Qt[se]),h=U,_=se),(J!==S||le!==y||te!==A||xe!==C)&&(i.blendFuncSeparate(N[J],N[le],N[te],N[xe]),S=J,y=le,A=te,C=xe),(we.equals(I)===!1||qe!==D)&&(i.blendColor(we.r,we.g,we.b,qe),I.copy(we),D=qe),m=w,M=!1}function Ge(w,U){w.side===Vn?ye(i.CULL_FACE):oe(i.CULL_FACE);let J=w.side===sn;U&&(J=!J),Ne(J),w.blending===Jr&&w.transparent===!1?_t($i):_t(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),s.setMask(w.colorWrite);let le=w.stencilWrite;o.setTest(le),le&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),be(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(w){b!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),b=w)}function ve(w){w!==Cm?(oe(i.CULL_FACE),w!==L&&(w===od?i.cullFace(i.BACK):w===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),L=w}function St(w){w!==W&&(ee&&i.lineWidth(w),W=w)}function be(w,U,J){w?(oe(i.POLYGON_OFFSET_FILL),(K!==U||G!==J)&&(i.polygonOffset(U,J),K=U,G=J)):ye(i.POLYGON_OFFSET_FILL)}function Xe(w){w?oe(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Ht(w){w===void 0&&(w=i.TEXTURE0+Z-1),ae!==w&&(i.activeTexture(w),ae=w)}function It(w,U,J){J===void 0&&(ae===null?J=i.TEXTURE0+Z-1:J=ae);let le=ce[J];le===void 0&&(le={type:void 0,texture:void 0},ce[J]=le),(le.type!==w||le.texture!==U)&&(ae!==J&&(i.activeTexture(J),ae=J),i.bindTexture(w,U||ie[w]),le.type=w,le.texture=U)}function P(){let w=ce[ae];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function re(){try{i.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ue(){try{i.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function de(){try{i.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Se(){try{i.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ae(){try{i.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function E(){try{i.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function R(w){Ce.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Ce.copy(w))}function F(w){Ve.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),Ve.copy(w))}function $(w,U){let J=c.get(U);J===void 0&&(J=new WeakMap,c.set(U,J));let le=J.get(w);le===void 0&&(le=i.getUniformBlockIndex(U,w.name),J.set(w,le))}function k(w,U){let le=c.get(U).get(w);l.get(U)!==le&&(i.uniformBlockBinding(U,le,w.__bindingPointIndex),l.set(U,le))}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,ce={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,S=null,y=null,_=null,A=null,C=null,I=new Ue(0,0,0),D=0,M=!1,b=null,L=null,W=null,K=null,G=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:ye,bindFramebuffer:ke,drawBuffers:Te,useProgram:je,setBlending:_t,setMaterial:Ge,setFlipSided:Ne,setCullFace:ve,setLineWidth:St,setPolygonOffset:be,setScissorTest:Xe,activeTexture:Ht,bindTexture:It,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:q,texImage2D:Ae,texImage3D:E,updateUBOMapping:$,uniformBlockBinding:k,texStorage2D:de,texStorage3D:Se,texSubImage2D:re,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ee,scissor:R,viewport:F,reset:z}}function IS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return p?new OffscreenCanvas(P,v):js("canvas")}function x(P,v,q){let re=1,ue=It(P);if((ue.width>q||ue.height>q)&&(re=q/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ne=Math.floor(re*ue.width),Ee=Math.floor(re*ue.height);f===void 0&&(f=g(ne,Ee));let de=v?g(ne,Ee):f;return de.width=ne,de.height=Ee,de.getContext("2d").drawImage(P,0,0,ne,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Ee+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,v,q,re,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=v;if(v===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8)),v===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),v===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8)),v===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),v===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),v===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),v===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),v===i.RGBA){let Ee=ue?Ja:it.getTransfer(re);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=Ee===mt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(P,v){let q;return P?v===null||v===Tr||v===ha?q=i.DEPTH24_STENCIL8:v===Gn?q=i.DEPTH32F_STENCIL8:v===fa&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Tr||v===ha?q=i.DEPTH_COMPONENT24:v===Gn?q=i.DEPTH_COMPONENT32F:v===fa&&(q=i.DEPTH_COMPONENT16),q}function A(P,v){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function C(P){let v=P.target;v.removeEventListener("dispose",C),D(v),v.isVideoTexture&&u.delete(v)}function I(P){let v=P.target;v.removeEventListener("dispose",I),b(v)}function D(P){let v=n.get(P);if(v.__webglInit===void 0)return;let q=P.source,re=d.get(q);if(re){let ue=re[v.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(P),Object.keys(re).length===0&&d.delete(q)}n.remove(P)}function M(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let q=P.source,re=d.get(q);delete re[v.__cacheKey],a.memory.textures--}function b(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(v.__webglFramebuffer[re]))for(let ue=0;ue<v.__webglFramebuffer[re].length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[re][ue]);else i.deleteFramebuffer(v.__webglFramebuffer[re]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[re])}else{if(Array.isArray(v.__webglFramebuffer))for(let re=0;re<v.__webglFramebuffer.length;re++)i.deleteFramebuffer(v.__webglFramebuffer[re]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let re=0;re<v.__webglColorRenderbuffer.length;re++)v.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[re]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let q=P.textures;for(let re=0,ue=q.length;re<ue;re++){let ne=n.get(q[re]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(q[re])}n.remove(P)}let L=0;function W(){L=0}function K(){let P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function G(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function Z(P,v){let q=n.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(q,P,v);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+v)}function ee(P,v){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ie(q,P,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+v)}function X(P,v){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ie(q,P,v);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+v)}function B(P,v){let q=n.get(P);if(P.version>0&&q.__version!==P.version){oe(q,P,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+v)}let ae={[yr]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Zs]:i.MIRRORED_REPEAT},ce={[nn]:i.NEAREST,[lc]:i.NEAREST_MIPMAP_NEAREST,[us]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},he={[og]:i.NEVER,[hg]:i.ALWAYS,[lg]:i.LESS,[bd]:i.LEQUAL,[cg]:i.EQUAL,[dg]:i.GEQUAL,[ug]:i.GREATER,[fg]:i.NOTEQUAL};function Re(P,v){if(v.type===Gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===ua||v.magFilter===us||v.magFilter===oi||v.minFilter===hn||v.minFilter===ua||v.minFilter===us||v.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ae[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ae[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ae[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ce[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ce[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==us&&v.minFilter!==oi||v.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ce(P,v){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",C));let re=v.source,ue=d.get(re);ue===void 0&&(ue={},d.set(re,ue));let ne=G(v);if(ne!==P.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ue[ne].usedTimes++;let Ee=ue[P.__cacheKey];Ee!==void 0&&(ue[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(v)),P.__cacheKey=ne,P.__webglTexture=ue[ne].texture}return q}function Ve(P,v,q){return Math.floor(Math.floor(P/q)/v)}function pe(P,v,q,re){let ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,q,re,v.data);else{ne.sort((E,R)=>E.start-R.start);let Ee=0;for(let E=1;E<ne.length;E++){let R=ne[Ee],F=ne[E],$=R.start+R.count,k=Ve(F.start,v.width,4),z=Ve(R.start,v.width,4);F.start<=$+1&&k===z&&Ve(F.start+F.count-1,v.width,4)===k?R.count=Math.max(R.count,F.start+F.count-R.start):(++Ee,ne[Ee]=F)}ne.length=Ee+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let E=0,R=ne.length;E<R;E++){let F=ne[E],$=Math.floor(F.start/4),k=Math.ceil(F.count/4),z=$%v.width,w=Math.floor($/v.width),U=k,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,w),t.texSubImage2D(i.TEXTURE_2D,0,z,w,U,J,q,re,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function ie(P,v,q){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let ue=Ce(P,v),ne=v.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+q);let Ee=n.get(ne);if(ne.version!==Ee.__version||ue===!0){t.activeTexture(i.TEXTURE0+q);let de=it.getPrimaries(it.workingColorSpace),Se=v.colorSpace===Ji?null:it.getPrimaries(v.colorSpace),Ae=v.colorSpace===Ji||de===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let E=x(v.image,!1,r.maxTextureSize);E=Ht(v,E);let R=s.convert(v.format,v.colorSpace),F=s.convert(v.type),$=y(v.internalFormat,R,F,v.colorSpace,v.isVideoTexture);Re(re,v);let k,z=v.mipmaps,w=v.isVideoTexture!==!0,U=Ee.__version===void 0||ue===!0,J=ne.dataReady,le=A(v,E);if(v.isDepthTexture)$=_(v.format===pa,v.type),U&&(w?t.texStorage2D(i.TEXTURE_2D,1,$,E.width,E.height):t.texImage2D(i.TEXTURE_2D,0,$,E.width,E.height,0,R,F,null));else if(v.isDataTexture)if(z.length>0){w&&U&&t.texStorage2D(i.TEXTURE_2D,le,$,z[0].width,z[0].height);for(let se=0,te=z.length;se<te;se++)k=z[se],w?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,k.width,k.height,R,F,k.data):t.texImage2D(i.TEXTURE_2D,se,$,k.width,k.height,0,R,F,k.data);v.generateMipmaps=!1}else w?(U&&t.texStorage2D(i.TEXTURE_2D,le,$,E.width,E.height),J&&pe(v,E,R,F)):t.texImage2D(i.TEXTURE_2D,0,$,E.width,E.height,0,R,F,E.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){w&&U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,$,z[0].width,z[0].height,E.depth);for(let se=0,te=z.length;se<te;se++)if(k=z[se],v.format!==Nn)if(R!==null)if(w){if(J)if(v.layerUpdates.size>0){let xe=Cd(k.width,k.height,v.format,v.type);for(let we of v.layerUpdates){let qe=k.data.subarray(we*xe/k.data.BYTES_PER_ELEMENT,(we+1)*xe/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,we,k.width,k.height,1,R,qe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,k.width,k.height,E.depth,R,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,$,k.width,k.height,E.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,k.width,k.height,E.depth,R,F,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,$,k.width,k.height,E.depth,0,R,F,k.data)}else{w&&U&&t.texStorage2D(i.TEXTURE_2D,le,$,z[0].width,z[0].height);for(let se=0,te=z.length;se<te;se++)k=z[se],v.format!==Nn?R!==null?w?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,k.width,k.height,R,k.data):t.compressedTexImage2D(i.TEXTURE_2D,se,$,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,k.width,k.height,R,F,k.data):t.texImage2D(i.TEXTURE_2D,se,$,k.width,k.height,0,R,F,k.data)}else if(v.isDataArrayTexture)if(w){if(U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,$,E.width,E.height,E.depth),J)if(v.layerUpdates.size>0){let se=Cd(E.width,E.height,v.format,v.type);for(let te of v.layerUpdates){let xe=E.data.subarray(te*se/E.data.BYTES_PER_ELEMENT,(te+1)*se/E.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,E.width,E.height,1,R,F,xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,R,F,E.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,E.width,E.height,E.depth,0,R,F,E.data);else if(v.isData3DTexture)w?(U&&t.texStorage3D(i.TEXTURE_3D,le,$,E.width,E.height,E.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,R,F,E.data)):t.texImage3D(i.TEXTURE_3D,0,$,E.width,E.height,E.depth,0,R,F,E.data);else if(v.isFramebufferTexture){if(U)if(w)t.texStorage2D(i.TEXTURE_2D,le,$,E.width,E.height);else{let se=E.width,te=E.height;for(let xe=0;xe<le;xe++)t.texImage2D(i.TEXTURE_2D,xe,$,se,te,0,R,F,null),se>>=1,te>>=1}}else if(z.length>0){if(w&&U){let se=It(z[0]);t.texStorage2D(i.TEXTURE_2D,le,$,se.width,se.height)}for(let se=0,te=z.length;se<te;se++)k=z[se],w?J&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,R,F,k):t.texImage2D(i.TEXTURE_2D,se,$,R,F,k);v.generateMipmaps=!1}else if(w){if(U){let se=It(E);t.texStorage2D(i.TEXTURE_2D,le,$,se.width,se.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,R,F,E)}else t.texImage2D(i.TEXTURE_2D,0,$,R,F,E);m(v)&&h(re),Ee.__version=ne.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function oe(P,v,q){if(v.image.length!==6)return;let re=Ce(P,v),ue=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let ne=n.get(ue);if(ue.version!==ne.__version||re===!0){t.activeTexture(i.TEXTURE0+q);let Ee=it.getPrimaries(it.workingColorSpace),de=v.colorSpace===Ji?null:it.getPrimaries(v.colorSpace),Se=v.colorSpace===Ji||Ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,E=v.image[0]&&v.image[0].isDataTexture,R=[];for(let te=0;te<6;te++)!Ae&&!E?R[te]=x(v.image[te],!0,r.maxCubemapSize):R[te]=E?v.image[te].image:v.image[te],R[te]=Ht(v,R[te]);let F=R[0],$=s.convert(v.format,v.colorSpace),k=s.convert(v.type),z=y(v.internalFormat,$,k,v.colorSpace),w=v.isVideoTexture!==!0,U=ne.__version===void 0||re===!0,J=ue.dataReady,le=A(v,F);Re(i.TEXTURE_CUBE_MAP,v);let se;if(Ae){w&&U&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,z,F.width,F.height);for(let te=0;te<6;te++){se=R[te].mipmaps;for(let xe=0;xe<se.length;xe++){let we=se[xe];v.format!==Nn?$!==null?w?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,we.width,we.height,$,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,z,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,we.width,we.height,$,k,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,z,we.width,we.height,0,$,k,we.data)}}}else{if(se=v.mipmaps,w&&U){se.length>0&&le++;let te=It(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,z,te.width,te.height)}for(let te=0;te<6;te++)if(E){w?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,R[te].width,R[te].height,$,k,R[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,z,R[te].width,R[te].height,0,$,k,R[te].data);for(let xe=0;xe<se.length;xe++){let qe=se[xe].image[te].image;w?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,qe.width,qe.height,$,k,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,z,qe.width,qe.height,0,$,k,qe.data)}}else{w?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,$,k,R[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,z,$,k,R[te]);for(let xe=0;xe<se.length;xe++){let we=se[xe];w?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,$,k,we.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,z,$,k,we.image[te])}}}m(v)&&h(i.TEXTURE_CUBE_MAP),ne.__version=ue.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function ye(P,v,q,re,ue,ne){let Ee=s.convert(q.format,q.colorSpace),de=s.convert(q.type),Se=y(q.internalFormat,Ee,de,q.colorSpace),Ae=n.get(v),E=n.get(q);if(E.__renderTarget=v,!Ae.__hasExternalTextures){let R=Math.max(1,v.width>>ne),F=Math.max(1,v.height>>ne);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,Se,R,F,v.depth,0,Ee,de,null):t.texImage2D(ue,ne,Se,R,F,0,Ee,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ue,E.__webglTexture,0,St(v)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ue,E.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(P,v,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let re=v.depthTexture,ue=re&&re.isDepthTexture?re.type:null,ne=_(v.stencilBuffer,ue),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=St(v);be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ne,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ne,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ne,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let re=v.textures;for(let ue=0;ue<re.length;ue++){let ne=re[ue],Ee=s.convert(ne.format,ne.colorSpace),de=s.convert(ne.type),Se=y(ne.internalFormat,Ee,de,ne.colorSpace),Ae=St(v);q&&be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Se,v.width,v.height):be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(v.depthTexture);re.__renderTarget=v,(!re.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let ue=re.__webglTexture,ne=St(v);if(v.depthTexture.format===$s)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(v.depthTexture.format===pa)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function je(P){let v=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let ue=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),v.__depthDisposeCallback=ue}v.__boundDepthTexture=re}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?Te(v.__webglFramebuffer[0],P):Te(v.__webglFramebuffer,P)}else if(q){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),ke(v.__webglDepthbuffer[re],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ke(v.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(P,v,q){let re=n.get(P);v!==void 0&&ye(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&je(P)}function N(P){let v=P.texture,q=n.get(P),re=n.get(v);P.addEventListener("dispose",I);let ue=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,a.memory.textures++),ne){q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer[de]=[];for(let Se=0;Se<v.mipmaps.length;Se++)q.__webglFramebuffer[de][Se]=i.createFramebuffer()}else q.__webglFramebuffer[de]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){q.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)q.__webglFramebuffer[de]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let de=0,Se=ue.length;de<Se;de++){let Ae=n.get(ue[de]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let Se=ue[de];q.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Ae=s.convert(Se.format,Se.colorSpace),E=s.convert(Se.type),R=y(Se.internalFormat,Ae,E,Se.colorSpace,P.isXRRenderTarget===!0),F=St(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,R,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,q.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Re(i.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ye(q.__webglFramebuffer[de][Se],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se);else ye(q.__webglFramebuffer[de],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(v)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,Se=ue.length;de<Se;de++){let Ae=ue[de],E=n.get(Ae),R=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(R=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,E.__webglTexture),Re(R,Ae),ye(q.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+de,R,0),m(Ae)&&h(R)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,re.__webglTexture),Re(de,v),v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ye(q.__webglFramebuffer[Se],P,v,i.COLOR_ATTACHMENT0,de,Se);else ye(q.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,de,0);m(v)&&h(de),t.unbindTexture()}P.depthBuffer&&je(P)}function _t(P){let v=P.textures;for(let q=0,re=v.length;q<re;q++){let ue=v[q];if(m(ue)){let ne=S(P),Ee=n.get(ue).__webglTexture;t.bindTexture(ne,Ee),h(ne),t.unbindTexture()}}}let Ge=[],Ne=[];function ve(P){if(P.samples>0){if(be(P)===!1){let v=P.textures,q=P.width,re=P.height,ue=i.COLOR_BUFFER_BIT,ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),de=v.length>1;if(de)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Se=P.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let E=n.get(v[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,q,re,0,0,q,re,ue,i.NEAREST),l===!0&&(Ge.length=0,Ne.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(ne),Ne.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let E=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function St(P){return Math.min(r.maxSamples,P.samples)}function be(P){let v=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(P){let v=a.render.frame;u.get(P)!==v&&(u.set(P,v),P.update())}function Ht(P,v){let q=P.colorSpace,re=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==rn&&q!==Ji&&(it.getTransfer(q)===mt?(re!==Nn||ue!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),v}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=ee,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Qt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=be}function DS(i,e){function t(n,r=Ji){let s,a=it.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===pd)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Tr)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===da)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===_d)return i.RGB;if(n===Nn)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===pa)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===_c||n===yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===bc||n===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vc||n===bc)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc||n===kc||n===Nc||n===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Oc||n===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Uc)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Hc||n===Vc||n===Gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function FS(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Td(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,_)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),x(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,S,y):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===sn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===sn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let S=e.get(h),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(NS.makeRotationFromEuler(hs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,S,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===sn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function US(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=r[S.id];_===void 0&&(g(S),_=u(S),r[S.id]=_,S.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(S,A);let C=e.render.frame;s[S.id]!==C&&(d(S),s[S.id]=C)}function u(S){let y=f();S.__bindingPointIndex=y;let _=i.createBuffer(),A=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=r[S.id],_=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,I=_.length;C<I;C++){let D=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,b=D.length;M<b;M++){let L=D[M];if(p(L,C,M,A)===!0){let W=L.__offset,K=Array.isArray(L.value)?L.value:[L.value],G=0;for(let Z=0;Z<K.length;Z++){let ee=K[Z],X=x(ee);typeof ee=="number"||typeof ee=="boolean"?(L.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,W+G,L.__data)):ee.isMatrix3?(L.__data[0]=ee.elements[0],L.__data[1]=ee.elements[1],L.__data[2]=ee.elements[2],L.__data[3]=0,L.__data[4]=ee.elements[3],L.__data[5]=ee.elements[4],L.__data[6]=ee.elements[5],L.__data[7]=0,L.__data[8]=ee.elements[6],L.__data[9]=ee.elements[7],L.__data[10]=ee.elements[8],L.__data[11]=0):(ee.toArray(L.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,y,_,A){let C=S.value,I=y+"_"+_;if(A[I]===void 0)return typeof C=="number"||typeof C=="boolean"?A[I]=C:A[I]=C.clone(),!0;{let D=A[I];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return A[I]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(S){let y=S.uniforms,_=0,A=16;for(let I=0,D=y.length;I<D;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,L=M.length;b<L;b++){let W=M[b],K=Array.isArray(W.value)?W.value:[W.value];for(let G=0,Z=K.length;G<Z;G++){let ee=K[G],X=x(ee),B=_%A,ae=B%X.boundary,ce=B+ae;_+=ae,ce!==0&&A-ce<X.storage&&(_+=A-ce),W.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=X.storage}}}let C=_%A;return C>0&&(_+=A-C),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}var f_,d_,h_,p_,m_,g_,x_,__,y_,v_,b_,S_,M_,w_,T_,A_,E_,C_,R_,P_,I_,D_,L_,k_,N_,F_,U_,O_,B_,z_,H_,V_,G_,W_,X_,q_,Y_,K_,Z_,$_,j_,J_,Q_,ey,ty,ny,iy,ry,sy,ay,oy,ly,cy,uy,fy,dy,hy,py,my,gy,xy,_y,yy,vy,by,Sy,My,wy,Ty,Ay,Ey,Cy,Ry,Py,Iy,Dy,Ly,ky,Ny,Fy,Uy,Oy,By,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,Ky,Zy,$y,jy,Jy,Qy,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,fv,dv,hv,pv,mv,gv,xv,_v,yv,vv,bv,Sv,Mv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Dv,Lv,kv,Nv,Fv,Uv,Ov,Bv,zv,Hv,Vv,Gv,Ke,me,Ei,Xc,ds,Wv,xa,vg,ms,Pd,bg,Id,Dd,Ld,kd,ps,ga,Sg,jv,ya,Wg,Ag,Xg,qg,Yg,Eg,Cg,Rg,Pg,Ig,Fd,Ud,Od,Nd,_a,Kb,Zb,kg,Yc,rS,sS,oS,mS,zd,Hd,SS,AS,ES,RS,LS,kS,Vd,Gd,hs,NS,Kc,ba=Kn(()=>{Rd();Rd();f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,v_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,T_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,k_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,iy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Iv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:f_,alphahash_pars_fragment:d_,alphamap_fragment:h_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:g_,aomap_fragment:x_,aomap_pars_fragment:__,batching_pars_vertex:y_,batching_vertex:v_,begin_vertex:b_,beginnormal_vertex:S_,bsdfs:M_,iridescence_fragment:w_,bumpmap_pars_fragment:T_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:R_,color_fragment:P_,color_pars_fragment:I_,color_pars_vertex:D_,color_vertex:L_,common:k_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:F_,displacementmap_pars_vertex:U_,displacementmap_vertex:O_,emissivemap_fragment:B_,emissivemap_pars_fragment:z_,colorspace_fragment:H_,colorspace_pars_fragment:V_,envmap_fragment:G_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:iy,envmap_vertex:Y_,fog_vertex:K_,fog_pars_vertex:Z_,fog_fragment:$_,fog_pars_fragment:j_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:Q_,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ty,lights_pars_begin:ny,lights_toon_fragment:ry,lights_toon_pars_fragment:sy,lights_phong_fragment:ay,lights_phong_pars_fragment:oy,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:uy,lights_fragment_maps:fy,lights_fragment_end:dy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:_y,map_particle_fragment:yy,map_particle_pars_fragment:vy,metalnessmap_fragment:by,metalnessmap_pars_fragment:Sy,morphinstance_vertex:My,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Cy,normal_fragment_maps:Ry,normal_pars_fragment:Py,normal_pars_vertex:Iy,normal_vertex:Dy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:Uy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:zy,project_vertex:Hy,dithering_fragment:Vy,dithering_pars_fragment:Gy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Ky,shadowmask_pars_fragment:Zy,skinbase_vertex:$y,skinning_pars_vertex:jy,skinning_vertex:Jy,skinnormal_vertex:Qy,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:rv,transmission_pars_fragment:sv,uv_pars_fragment:av,uv_pars_vertex:ov,uv_vertex:lv,worldpos_vertex:cv,background_vert:uv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:hv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:xv,distanceRGBA_vert:_v,distanceRGBA_frag:yv,equirect_vert:vv,equirect_frag:bv,linedashed_vert:Sv,linedashed_frag:Mv,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Ev,meshmatcap_vert:Cv,meshmatcap_frag:Rv,meshnormal_vert:Pv,meshnormal_frag:Iv,meshphong_vert:Dv,meshphong_frag:Lv,meshphysical_vert:kv,meshphysical_frag:Nv,meshtoon_vert:Fv,meshtoon_frag:Uv,points_vert:Ov,points_frag:Bv,shadow_vert:zv,shadow_frag:Hv,sprite_vert:Vv,sprite_frag:Gv},me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ei={basic:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:cn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:cn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:cn([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:cn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:cn([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:cn([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:cn([me.common,me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:cn([me.lights,me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ei.physical={uniforms:cn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};Xc={r:0,b:0,g:0},ds=new mn,Wv=new We;xa=4,vg=[.125,.215,.35,.446,.526,.582],ms=20,Pd=new Ki,bg=new Ue,Id=null,Dd=0,Ld=0,kd=!1,ps=(1+Math.sqrt(5))/2,ga=1/ps,Sg=[new O(-ps,ga,0),new O(ps,ga,0),new O(-ga,0,ps),new O(ga,0,ps),new O(0,ps,-ga),new O(0,ps,ga),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],jv=new O,ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=jv}=s;Id=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Dd,Ld),this._renderer.xr.enabled=kd,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:da,format:Nn,colorSpace:rn,depthBuffer:!1},r=Mg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mg(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(s)),this._blurMaterial=Qv(s,e,t)}return r}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Pd)}_sceneToCubeUV(e,t,n,r,s){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(bg),f.toneMapping=ji,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Ln({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new bt(new vr,x),h=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,h=!0):(x.color.copy(bg),h=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));let A=this._cubeSize;qc(r,_*A,y>2?A:0,A,A),f.setRenderTarget(r),h&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ls||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;qc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Pd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sg[(r-s-1)%Sg.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new bt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ms-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ms;m>ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);let h=[],S=0;for(let I=0;I<ms;++I){let D=I/x,M=Math.exp(-D*D/2);h.push(M),I===0?S+=M:I<m&&(S+=2*M)}for(let I=0;I<h.length;I++)h[I]=h[I]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[r],A=3*_*(r>y-xa?r-y+xa:0),C=4*(this._cubeSize-_);qc(t,A,C,3*_,2*_),l.setRenderTarget(t),l.render(f,Pd)}};Wg=new Yt,Ag=new ho(1,1),Xg=new eo,qg=new Fl,Yg=new ro,Eg=[],Cg=[],Rg=new Float32Array(16),Pg=new Float32Array(9),Ig=new Float32Array(4);Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ab(t.type)}},Ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nd=/(\w+)(\])?(\[|\.)?/g;_a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Yb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};Kb=37297,Zb=0;kg=new Ye;Yc=new O;rS=/^[ \t]*#include +<([\w\d./]+)>/gm;sS=new Map;oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;mS=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hd(e),t.set(e,n)),n}},Hd=class{constructor(e){this.id=mS++,this.code=e,this.usedTimes=0}};SS=0;AS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ES=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;RS={[jl]:Jl,[Ql]:nc,[ec]:ic,[Qr]:tc,[Jl]:jl,[nc]:Ql,[ic]:ec,[tc]:Qr};LS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:LS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends _i{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Vd,h={},S=t.getContextAttributes(),y=null,_=null,A=[],C=[],I=new Fe,D=null,M=new Ot;M.viewport=new ot;let b=new Ot;b.viewport=new ot;let L=[M,b],W=new Zl,K=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=A[ie];return oe===void 0&&(oe=new ta,A[ie]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=A[ie];return oe===void 0&&(oe=new ta,A[ie]=oe),oe.getGripSpace()},this.getHand=function(ie){let oe=A[ie];return oe===void 0&&(oe=new ta,A[ie]=oe),oe.getHandSpace()};function Z(ie){let oe=C.indexOf(ie.inputSource);if(oe===-1)return;let ye=A[oe];ye!==void 0&&(ye.update(ie.inputSource,ie.frame,c||a),ye.dispatchEvent({type:ie.type,data:ie.inputSource}))}function ee(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",X);for(let ie=0;ie<A.length;ie++){let oe=C[ie];oe!==null&&(C[ie]=null,A[ie].disconnect(oe))}K=null,G=null,m.reset();for(let ie in h)delete h[ie];e.setRenderTarget(y),p=null,d=null,f=null,r=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?pa:$s,ke=S.stencil?ha:Tr);let je={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new yi(d.textureWidth,d.textureHeight,{format:Nn,type:li,depthTexture:new ho(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new yi(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(ie){for(let oe=0;oe<ie.removed.length;oe++){let ye=ie.removed[oe],ke=C.indexOf(ye);ke>=0&&(C[ke]=null,A[ke].disconnect(ye))}for(let oe=0;oe<ie.added.length;oe++){let ye=ie.added[oe],ke=C.indexOf(ye);if(ke===-1){for(let je=0;je<A.length;je++)if(je>=C.length){C.push(ye),ke=je;break}else if(C[je]===null){C[je]=ye,ke=je;break}if(ke===-1)break}let Te=A[ke];Te&&Te.connect(ye)}}let B=new O,ae=new O;function ce(ie,oe,ye){B.setFromMatrixPosition(oe.matrixWorld),ae.setFromMatrixPosition(ye.matrixWorld);let ke=B.distanceTo(ae),Te=oe.projectionMatrix.elements,je=ye.projectionMatrix.elements,Qt=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),_t=(Te[9]+1)/Te[5],Ge=(Te[9]-1)/Te[5],Ne=(Te[8]-1)/Te[0],ve=(je[8]+1)/je[0],St=Qt*Ne,be=Qt*ve,Xe=ke/(-Ne+ve),Ht=Xe*-Ne;if(oe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ht),ie.translateZ(Xe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Te[10]===-1)ie.projectionMatrix.copy(oe.projectionMatrix),ie.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let It=Qt+Xe,P=N+Xe,v=St-Ht,q=be+(ke-Ht),re=_t*N/P*It,ue=Ge*N/P*It;ie.projectionMatrix.makePerspective(v,q,re,ue,It,P),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function he(ie,oe){oe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let oe=ie.near,ye=ie.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),W.near=b.near=M.near=oe,W.far=b.far=M.far=ye,(K!==W.near||G!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),K=W.near,G=W.far),W.layers.mask=ie.layers.mask|6,M.layers.mask=W.layers.mask&3,b.layers.mask=W.layers.mask&5;let ke=ie.parent,Te=W.cameras;he(W,ke);for(let je=0;je<Te.length;je++)he(Te[je],ke);Te.length===2?ce(W,M,b):W.projectionMatrix.copy(M.projectionMatrix),Re(ie,W,ke)};function Re(ie,oe,ye){ye===null?ie.matrix.copy(oe.matrixWorld):(ie.matrix.copy(ye.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(oe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(oe.projectionMatrix),ie.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ns*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(ie){return h[ie]};let Ce=null;function Ve(ie,oe){if(u=oe.getViewerPose(c||a),g=oe,u!==null){let ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ke=!1;ye.length!==W.cameras.length&&(W.cameras.length=0,ke=!0);for(let N=0;N<ye.length;N++){let _t=ye[N],Ge=null;if(p!==null)Ge=p.getViewport(_t);else{let ve=f.getViewSubImage(d,_t);Ge=ve.viewport,N===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Ne=L[N];Ne===void 0&&(Ne=new Ot,Ne.layers.enable(N),Ne.viewport=new ot,L[N]=Ne),Ne.matrix.fromArray(_t.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(_t.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),N===0&&(W.matrix.copy(Ne.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ke===!0&&W.cameras.push(Ne)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<ye.length;N++){let _t=ye[N].camera;if(_t){let Ge=h[_t];Ge||(Ge=new po,h[_t]=Ge);let Ne=f.getCameraImage(_t);Ge.sourceTexture=Ne}}}}for(let ye=0;ye<A.length;ye++){let ke=C[ye],Te=A[ye];ke!==null&&Te!==void 0&&Te.update(ke,oe,c||a)}Ce&&Ce(ie,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let pe=new Gg;pe.setAnimationLoop(Ve),this.setAnimationLoop=function(ie){Ce=ie},this.dispose=function(){}}},hs=new mn,NS=new We;Kc=class{constructor(e={}){let{canvas:t=pg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Ut;let C=0,I=0,D=null,M=-1,b=null,L=new ot,W=new ot,K=null,G=new Ue(0),Z=0,ee=t.width,X=t.height,B=1,ae=null,ce=null,he=new ot(0,0,ee,X),Re=new ot(0,0,ee,X),Ce=!1,Ve=new sa,pe=!1,ie=!1,oe=new We,ye=new O,ke=new ot,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Qt(){return D===null?B:1}let N=n;function _t(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",se,!1),N===null){let H="webgl2";if(N=_t(H,T),N===null)throw _t(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ge,Ne,ve,St,be,Xe,Ht,It,P,v,q,re,ue,ne,Ee,de,Se,Ae,E,R,F,$,k,z;function w(){Ge=new tb(N),Ge.init(),$=new DS(N,Ge),Ne=new Kv(N,Ge,e,$),ve=new PS(N,Ge),Ne.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),St=new rb(N),be=new xS,Xe=new IS(N,Ge,ve,be,Ne,$,St),Ht=new $v(_),It=new eb(_),P=new u_(N),k=new qv(N,P),v=new nb(N,P,St,k),q=new ab(N,v,P,St),E=new sb(N,Ne,Xe),de=new Zv(be),re=new gS(_,Ht,It,Ge,Ne,k,de),ue=new FS(_,be),ne=new yS,Ee=new TS(Ge),Ae=new Xv(_,Ht,It,ve,q,p,l),Se=new CS(_,q,Ne),z=new US(N,St,Ne,ve),R=new Yv(N,Ge,St),F=new ib(N,Ge,St),St.programs=re.programs,_.capabilities=Ne,_.extensions=Ge,_.properties=be,_.renderLists=ne,_.shadowMap=Se,_.state=ve,_.info=St}w();let U=new Gd(_,N);this.xr=U,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(ee,X,!1))},this.getSize=function(T){return T.set(ee,X)},this.setSize=function(T,H,j=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,X=H,t.width=Math.floor(T*B),t.height=Math.floor(H*B),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(ee*B,X*B).floor()},this.setDrawingBufferSize=function(T,H,j){ee=T,X=H,B=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,H,j,Q){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,H,j,Q),ve.viewport(L.copy(he).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,H,j,Q){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,H,j,Q),ve.scissor(W.copy(Re).multiplyScalar(B).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){ve.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,j=!0){let Q=0;if(T){let V=!1;if(D!==null){let fe=D.texture.format;V=fe===mc||fe===pc||fe===hc}if(V){let fe=D.texture.type,ge=fe===li||fe===Tr||fe===fa||fe===ha||fe===uc||fe===fc,Me=Ae.getClearColor(),_e=Ae.getClearAlpha(),Oe=Me.r,He=Me.g,Ie=Me.b;ge?(g[0]=Oe,g[1]=He,g[2]=Ie,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Oe,x[1]=He,x[2]=Ie,x[3]=_e,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}H&&(Q|=N.DEPTH_BUFFER_BIT),j&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),ne.dispose(),Ee.dispose(),be.dispose(),Ht.dispose(),It.dispose(),q.dispose(),k.dispose(),z.dispose(),re.dispose(),U.dispose(),U.removeEventListener("sessionstart",ui),U.removeEventListener("sessionend",Yh),Or.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=St.autoReset,H=Se.enabled,j=Se.autoUpdate,Q=Se.needsUpdate,V=Se.type;w(),St.autoReset=T,Se.enabled=H,Se.autoUpdate=j,Se.needsUpdate=Q,Se.type=V}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let H=T.target;H.removeEventListener("dispose",te),xe(H)}function xe(T){we(T),be.remove(T)}function we(T){let H=be.get(T).programs;H!==void 0&&(H.forEach(function(j){re.releaseProgram(j)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,Q,V,fe){H===null&&(H=Te);let ge=V.isMesh&&V.matrixWorld.determinant()<0,Me=Ux(T,H,j,Q,V);ve.setMaterial(Q,ge);let _e=j.index,Oe=1;if(Q.wireframe===!0){if(_e=v.getWireframeAttribute(j),_e===void 0)return;Oe=2}let He=j.drawRange,Ie=j.attributes.position,nt=He.start*Oe,gt=(He.start+He.count)*Oe;fe!==null&&(nt=Math.max(nt,fe.start*Oe),gt=Math.min(gt,(fe.start+fe.count)*Oe)),_e!==null?(nt=Math.max(nt,0),gt=Math.min(gt,_e.count)):Ie!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,Ie.count));let Nt=gt-nt;if(Nt<0||Nt===1/0)return;k.setup(V,Q,Me,j,_e);let Tt,yt=R;if(_e!==null&&(Tt=P.get(_e),yt=F,yt.setIndex(Tt)),V.isMesh)Q.wireframe===!0?(ve.setLineWidth(Q.wireframeLinewidth*Qt()),yt.setMode(N.LINES)):yt.setMode(N.TRIANGLES);else if(V.isLine){let Le=Q.linewidth;Le===void 0&&(Le=1),ve.setLineWidth(Le*Qt()),V.isLineSegments?yt.setMode(N.LINES):V.isLineLoop?yt.setMode(N.LINE_LOOP):yt.setMode(N.LINE_STRIP)}else V.isPoints?yt.setMode(N.POINTS):V.isSprite&&yt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))yt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Le=V._multiDrawStarts,Dt=V._multiDrawCounts,rt=V._multiDrawCount,An=_e?P.get(_e).bytesPerElement:1,bs=be.get(Q).currentProgram.getUniforms();for(let En=0;En<rt;En++)bs.setValue(N,"_gl_DrawID",En),yt.render(Le[En]/An,Dt[En])}else if(V.isInstancedMesh)yt.renderInstances(nt,Nt,V.count);else if(j.isInstancedBufferGeometry){let Le=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,Le);yt.renderInstances(nt,Nt,Dt)}else yt.render(nt,Nt)};function qe(T,H,j){T.transparent===!0&&T.side===Vn&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Bo(T,H,j),T.side=si,T.needsUpdate=!0,Bo(T,H,j),T.side=Vn):Bo(T,H,j)}this.compile=function(T,H,j=null){j===null&&(j=T),h=Ee.get(j),h.init(H),y.push(h),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),T!==j&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();let Q=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let ge=0;ge<fe.length;ge++){let Me=fe[ge];qe(Me,j,V),Q.add(Me)}else qe(fe,j,V),Q.add(fe)}),h=y.pop(),Q},this.compileAsync=function(T,H,j=null){let Q=this.compile(T,H,j);return new Promise(V=>{function fe(){if(Q.forEach(function(ge){be.get(ge).currentProgram.isReady()&&Q.delete(ge)}),Q.size===0){V(T);return}setTimeout(fe,10)}Ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let et=null;function Ni(T){et&&et(T)}function ui(){Or.stop()}function Yh(){Or.start()}let Or=new Gg;Or.setAnimationLoop(Ni),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(T){et=T,U.setAnimationLoop(T),T===null?Or.stop():Or.start()},U.addEventListener("sessionstart",ui),U.addEventListener("sessionend",Yh),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(H),H=U.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,H,D),h=Ee.get(T,y.length),h.init(H),y.push(h),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ve.setFromProjectionMatrix(oe,ni,H.reversedDepth),ie=this.localClippingEnabled,pe=de.init(this.clippingPlanes,ie),m=ne.get(T,S.length),m.init(),S.push(m),U.enabled===!0&&U.isPresenting===!0){let fe=_.xr.getDepthSensingMesh();fe!==null&&fu(fe,H,-1/0,_.sortObjects)}fu(T,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,ce),je=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,je&&Ae.addToRenderList(m,T),this.info.render.frame++,pe===!0&&de.beginShadows();let j=h.state.shadowsArray;Se.render(j,T,H),pe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,V=m.transmissive;if(h.setupLights(),H.isArrayCamera){let fe=H.cameras;if(V.length>0)for(let ge=0,Me=fe.length;ge<Me;ge++){let _e=fe[ge];Zh(Q,V,T,_e)}je&&Ae.render(T);for(let ge=0,Me=fe.length;ge<Me;ge++){let _e=fe[ge];Kh(m,T,_e,_e.viewport)}}else V.length>0&&Zh(Q,V,T,H),je&&Ae.render(T),Kh(m,T,H);D!==null&&I===0&&(Xe.updateMultisampleRenderTarget(D),Xe.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,H),k.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],pe===!0&&de.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function fu(T,H,j,Q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ve.intersectsSprite(T)){Q&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(oe);let ge=q.update(T),Me=T.material;Me.visible&&m.push(T,ge,Me,j,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ve.intersectsObject(T))){let ge=q.update(T),Me=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(oe)),Array.isArray(Me)){let _e=ge.groups;for(let Oe=0,He=_e.length;Oe<He;Oe++){let Ie=_e[Oe],nt=Me[Ie.materialIndex];nt&&nt.visible&&m.push(T,ge,nt,j,ke.z,Ie)}}else Me.visible&&m.push(T,ge,Me,j,ke.z,null)}}let fe=T.children;for(let ge=0,Me=fe.length;ge<Me;ge++)fu(fe[ge],H,j,Q)}function Kh(T,H,j,Q){let V=T.opaque,fe=T.transmissive,ge=T.transparent;h.setupLightsView(j),pe===!0&&de.setGlobalState(_.clippingPlanes,j),Q&&ve.viewport(L.copy(Q)),V.length>0&&Oo(V,H,j),fe.length>0&&Oo(fe,H,j),ge.length>0&&Oo(ge,H,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Zh(T,H,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new yi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?da:li,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let fe=h.state.transmissionRenderTarget[Q.id],ge=Q.viewport||L;fe.setSize(ge.z*_.transmissionResolutionScale,ge.w*_.transmissionResolutionScale);let Me=_.getRenderTarget(),_e=_.getActiveCubeFace(),Oe=_.getActiveMipmapLevel();_.setRenderTarget(fe),_.getClearColor(G),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),je&&Ae.render(j);let He=_.toneMapping;_.toneMapping=ji;let Ie=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),pe===!0&&de.setGlobalState(_.clippingPlanes,Q),Oo(T,j,Q),Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let gt=0,Nt=H.length;gt<Nt;gt++){let Tt=H[gt],yt=Tt.object,Le=Tt.geometry,Dt=Tt.material,rt=Tt.group;if(Dt.side===Vn&&yt.layers.test(Q.layers)){let An=Dt.side;Dt.side=sn,Dt.needsUpdate=!0,$h(yt,j,Q,Le,Dt,rt),Dt.side=An,Dt.needsUpdate=!0,nt=!0}}nt===!0&&(Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe))}_.setRenderTarget(Me,_e,Oe),_.setClearColor(G,Z),Ie!==void 0&&(Q.viewport=Ie),_.toneMapping=He}function Oo(T,H,j){let Q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,fe=T.length;V<fe;V++){let ge=T[V],Me=ge.object,_e=ge.geometry,Oe=ge.group,He=ge.material;He.allowOverride===!0&&Q!==null&&(He=Q),Me.layers.test(j.layers)&&$h(Me,H,j,_e,He,Oe)}}function $h(T,H,j,Q,V,fe){T.onBeforeRender(_,H,j,Q,V,fe),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(_,H,j,Q,T,fe),V.transparent===!0&&V.side===Vn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,_.renderBufferDirect(j,H,Q,V,T,fe),V.side=si,V.needsUpdate=!0,_.renderBufferDirect(j,H,Q,V,T,fe),V.side=Vn):_.renderBufferDirect(j,H,Q,V,T,fe),T.onAfterRender(_,H,j,Q,V,fe)}function Bo(T,H,j){H.isScene!==!0&&(H=Te);let Q=be.get(T),V=h.state.lights,fe=h.state.shadowsArray,ge=V.state.version,Me=re.getParameters(T,V.state,fe,H,j),_e=re.getProgramCacheKey(Me),Oe=Q.programs;Q.environment=T.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(T.isMeshStandardMaterial?It:Ht).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",te),Oe=new Map,Q.programs=Oe);let He=Oe.get(_e);if(He!==void 0){if(Q.currentProgram===He&&Q.lightsStateVersion===ge)return Jh(T,Me),He}else Me.uniforms=re.getUniforms(T),T.onBeforeCompile(Me,_),He=re.acquireProgram(Me,_e),Oe.set(_e,He),Q.uniforms=Me.uniforms;let Ie=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=de.uniform),Jh(T,Me),Q.needsLights=Bx(T),Q.lightsStateVersion=ge,Q.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.directionalShadowMap.value=V.state.directionalShadowMap,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotShadowMap.value=V.state.spotShadowMap,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMap.value=V.state.pointShadowMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=He,Q.uniformsList=null,He}function jh(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=_a.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Jh(T,H){let j=be.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Ux(T,H,j,Q,V){H.isScene!==!0&&(H=Te),Xe.resetTextureUnits();let fe=H.fog,ge=Q.isMeshStandardMaterial?H.environment:null,Me=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rn,_e=(Q.isMeshStandardMaterial?It:Ht).get(Q.envMap||ge),Oe=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ie=!!j.morphAttributes.position,nt=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color,Nt=ji;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=Tt!==void 0?Tt.length:0,Le=be.get(Q),Dt=h.state.lights;if(pe===!0&&(ie===!0||T!==b)){let fn=T===b&&Q.id===M;de.setState(Q,T,fn)}let rt=!1;Q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Dt.state.version||Le.outputColorSpace!==Me||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==_e||Q.fog===!0&&Le.fog!==fe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==de.numPlanes||Le.numIntersection!==de.numIntersection)||Le.vertexAlphas!==Oe||Le.vertexTangents!==He||Le.morphTargets!==Ie||Le.morphNormals!==nt||Le.morphColors!==gt||Le.toneMapping!==Nt||Le.morphTargetsCount!==yt)&&(rt=!0):(rt=!0,Le.__version=Q.version);let An=Le.currentProgram;rt===!0&&(An=Bo(Q,H,V));let bs=!1,En=!1,Ia=!1,Lt=An.getUniforms(),Un=Le.uniforms;if(ve.useProgram(An.program)&&(bs=!0,En=!0,Ia=!0),Q.id!==M&&(M=Q.id,En=!0),bs||b!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(N,"projectionMatrix",T.projectionMatrix),Lt.setValue(N,"viewMatrix",T.matrixWorldInverse);let yn=Lt.map.cameraPosition;yn!==void 0&&yn.setValue(N,ye.setFromMatrixPosition(T.matrixWorld)),Ne.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,En=!0,Ia=!0)}if(V.isSkinnedMesh){Lt.setOptional(N,V,"bindMatrix"),Lt.setOptional(N,V,"bindMatrixInverse");let fn=V.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Lt.setValue(N,"boneTexture",fn.boneTexture,Xe))}V.isBatchedMesh&&(Lt.setOptional(N,V,"batchingTexture"),Lt.setValue(N,"batchingTexture",V._matricesTexture,Xe),Lt.setOptional(N,V,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",V._indirectTexture,Xe),Lt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",V._colorsTexture,Xe));let On=j.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&E.update(V,j,An),(En||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,Lt.setValue(N,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Un.envMap.value=_e,Un.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Un.envMapIntensity.value=H.environmentIntensity),En&&(Lt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&Ox(Un,Ia),fe&&Q.fog===!0&&ue.refreshFogUniforms(Un,fe),ue.refreshMaterialUniforms(Un,Q,B,X,h.state.transmissionRenderTarget[T.id]),_a.upload(N,jh(Le),Un,Xe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(_a.upload(N,jh(Le),Un,Xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Lt.setValue(N,"center",V.center),Lt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Lt.setValue(N,"normalMatrix",V.normalMatrix),Lt.setValue(N,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let fn=Q.uniformsGroups;for(let yn=0,du=fn.length;yn<du;yn++){let Br=fn[yn];z.update(Br,An),z.bind(Br,An)}}return An}function Ox(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Bx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,H,j){let Q=be.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),be.get(T.texture).__webglTexture=H,be.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let j=be.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let zx=N.createFramebuffer();this.setRenderTarget=function(T,H=0,j=0){D=T,C=H,I=j;let Q=!0,V=null,fe=!1,ge=!1;if(T){let _e=be.get(T);if(_e.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(_e.__hasExternalTextures)Xe.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&be.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);let He=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[H])?V=He[H][j]:V=He[H],fe=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?V=be.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[j]:V=He,L.copy(T.viewport),W.copy(T.scissor),K=T.scissorTest}else L.copy(he).multiplyScalar(B).floor(),W.copy(Re).multiplyScalar(B).floor(),K=Ce;if(j!==0&&(V=zx),ve.bindFramebuffer(N.FRAMEBUFFER,V)&&Q&&ve.drawBuffers(T,V),ve.viewport(L),ve.scissor(W),ve.setScissorTest(K),fe){let _e=be.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,_e.__webglTexture,j)}else if(ge){let _e=H;for(let Oe=0;Oe<T.textures.length;Oe++){let He=be.get(T.textures[Oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Oe,He.__webglTexture,j,_e)}}else if(T!==null&&j!==0){let _e=be.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(T,H,j,Q,V,fe,ge,Me=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){ve.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Oe=T.textures[Me],He=Oe.format,Ie=Oe.type;if(!Ne.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Q&&j>=0&&j<=T.height-V&&(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(H,j,Q,V,$.convert(He),$.convert(Ie),fe))}finally{let Oe=D!==null?be.get(D).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,Q,V,fe,ge,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(H>=0&&H<=T.width-Q&&j>=0&&j<=T.height-V){ve.bindFramebuffer(N.FRAMEBUFFER,_e);let Oe=T.textures[Me],He=Oe.format,Ie=Oe.type;if(!Ne.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(H,j,Q,V,$.convert(He),$.convert(Ie),0);let gt=D!==null?be.get(D).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,gt);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mg(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(nt),N.deleteSync(Nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,j=0){let Q=Math.pow(2,-j),V=Math.floor(T.image.width*Q),fe=Math.floor(T.image.height*Q),ge=H!==null?H.x:0,Me=H!==null?H.y:0;Xe.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,ge,Me,V,fe),ve.unbindTexture()};let Hx=N.createFramebuffer(),Vx=N.createFramebuffer();this.copyTextureToTexture=function(T,H,j=null,Q=null,V=0,fe=null){fe===null&&(V!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=V,V=0):fe=0);let ge,Me,_e,Oe,He,Ie,nt,gt,Nt,Tt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(j!==null)ge=j.max.x-j.min.x,Me=j.max.y-j.min.y,_e=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,He=j.min.y,Ie=j.isBox3?j.min.z:0;else{let On=Math.pow(2,-V);ge=Math.floor(Tt.width*On),Me=Math.floor(Tt.height*On),T.isDataArrayTexture?_e=Tt.depth:T.isData3DTexture?_e=Math.floor(Tt.depth*On):_e=1,Oe=0,He=0,Ie=0}Q!==null?(nt=Q.x,gt=Q.y,Nt=Q.z):(nt=0,gt=0,Nt=0);let yt=$.convert(H.format),Le=$.convert(H.type),Dt;H.isData3DTexture?(Xe.setTexture3D(H,0),Dt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),Dt=N.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),Dt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let rt=N.getParameter(N.UNPACK_ROW_LENGTH),An=N.getParameter(N.UNPACK_IMAGE_HEIGHT),bs=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),Ia=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),N.pixelStorei(N.UNPACK_SKIP_ROWS,He),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie);let Lt=T.isDataArrayTexture||T.isData3DTexture,Un=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let On=be.get(T),fn=be.get(H),yn=be.get(On.__renderTarget),du=be.get(fn.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,yn.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,du.__webglFramebuffer);for(let Br=0;Br<_e;Br++)Lt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(T).__webglTexture,V,Ie+Br),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(H).__webglTexture,fe,Nt+Br)),N.blitFramebuffer(Oe,He,ge,Me,nt,gt,ge,Me,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||be.has(T)){let On=be.get(T),fn=be.get(H);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Hx),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vx);for(let yn=0;yn<_e;yn++)Lt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,V,Ie+yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,V),Un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,fe,Nt+yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,fe),V!==0?N.blitFramebuffer(Oe,He,ge,Me,nt,gt,ge,Me,N.COLOR_BUFFER_BIT,N.NEAREST):Un?N.copyTexSubImage3D(Dt,fe,nt,gt,Nt+yn,Oe,He,ge,Me):N.copyTexSubImage2D(Dt,fe,nt,gt,Oe,He,ge,Me);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Un?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Dt,fe,nt,gt,Nt,ge,Me,_e,yt,Le,Tt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,fe,nt,gt,Nt,ge,Me,_e,yt,Tt.data):N.texSubImage3D(Dt,fe,nt,gt,Nt,ge,Me,_e,yt,Le,Tt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,nt,gt,ge,Me,yt,Le,Tt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,nt,gt,Tt.width,Tt.height,yt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,fe,nt,gt,ge,Me,yt,Le,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,An),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bs),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ia),fe===0&&H.generateMipmaps&&N.generateMipmap(Dt),ve.unbindTexture()},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){C=0,I=0,D=null,ve.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function Sa(i){return new mo({color:0,emissive:16777215,emissiveIntensity:i})}var $c,Kg=Kn(()=>{ba();$c=class extends is{constructor(){super();let e=new vr;e.deleteAttribute("uv");let t=new bi({side:sn}),n=new bi,r=new os(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new bt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Wi(e,n,6),o=new wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new bt(e,Sa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new bt(e,Sa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new bt(e,Sa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new bt(e,Sa(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new bt(e,Sa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new bt(e,Sa(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function zS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function HS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function VS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jg),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function GS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Mr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case Mr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case Mr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(qd)}function WS(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function XS(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(qd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jg))}function qS(i){this.enabled!==!1&&this._handleKeyDown(i)}function YS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case wr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case wr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case wr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(qd)}function KS(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function ZS(i){this.enabled!==!1&&i.preventDefault()}function $S(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zg,qd,jg,jc,$g,BS,$t,wn,xt,Xd,Jc,Jg=Kn(()=>{ba();Zg={type:"change"},qd={type:"start"},jg={type:"end"},jc=new vi,$g=new Hn,BS=Math.cos(70*Ar.DEG2RAD),$t=new O,wn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xd=1e-6,Jc=class extends wo{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mr.ROTATE,MIDDLE:Mr.DOLLY,RIGHT:Mr.PAN},this.touches={ONE:wr.ROTATE,TWO:wr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new qt,this._lastTargetPosition=new O,this._quat=new qt().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new O,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new O,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HS.bind(this),this._onPointerDown=zS.bind(this),this._onPointerUp=VS.bind(this),this._onContextMenu=ZS.bind(this),this._onMouseWheel=XS.bind(this),this._onKeyDown=qS.bind(this),this._onTouchStart=YS.bind(this),this._onTouchMove=KS.bind(this),this._onMouseDown=GS.bind(this),this._onMouseMove=WS.bind(this),this._interceptControlDown=$S.bind(this),this._interceptControlUp=jS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zg),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=$t.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jc.origin.copy(this.object.position),jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jc.direction))<BS?this.object.lookAt(this.target):($g.setFromNormalAndCoplanarPoint(this.object.up,this.target),jc.intersectPlane($g,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xd||this._lastTargetPosition.distanceToSquared(this.target)>Xd?(this.dispatchEvent(Zg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$t.copy(r).sub(this.target);let s=$t.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Yd(i,e){if(e===vd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ma||e===Po){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ma)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Qg=Kn(()=>{ba()});function JS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(d)}if(r){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function iM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rM(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$d(t.attributes):e=i.indices+":"+$d(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+$d(i.targets[n]);return e}function $d(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function oM(i,e,t){let n=e.attributes,r=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let u=bh(Ma[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new O,l=new O;for(let c=0,u=s.length;c<u;c++){let f=s[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=bh(Ma[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new bn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function ix(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=vh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return it.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ci(i,e),oM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?nM(i,e.targets,t):i})}var Qc,tt,jd,Jd,Qd,eh,th,nh,ih,rh,sh,ah,oh,lh,ch,uh,fh,dh,hh,ph,rx,Do,ex,mh,gh,xh,_h,eu,QS,yh,Wn,Ma,tx,nx,Kd,vh,Er,eM,Zd,aM,Sh,sx=Kn(()=>{ba();Qg();Qc=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ph(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);a=Zi.resolveURL(c,this.path)}else a=Zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new la(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===rx){try{a[tt.KHR_BINARY_GLTF]=new mh(e)}catch(f){r&&r(f);return}s=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(f){case tt.KHR_MATERIALS_UNLIT:a[f]=new Jd;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[f]=new gh(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[f]=new xh;break;case tt.KHR_MESH_QUANTIZATION:a[f]=new _h;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},jd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],rn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Sr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new os(u),c.distance=f;break;case"spot":c=new bo(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Jd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ut))}return Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},eh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(o,o)}return Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ut)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(o[0],o[1],o[2],rn),Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},oh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(o[0],o[1],o[2],rn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ut)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},fh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},dh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},hh=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,f=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,d,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(p),u,f,d,r.mode,r.filter),p})})}else return null}},ph=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let g of f){let x=new We,m=new O,h=new qt,S=new O(1,1,1),y=new Wi(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&h.fromBufferAttribute(l.ROTATION,_),l.SCALE&&S.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,h,S));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];y.instanceColor=new br(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);wt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},rx="glTF",Do=12,ex={JSON:1313821514,BIN:5130562},mh=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Do,s=new DataView(e,Do),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===ex.JSON){let c=new Uint8Array(e,Do+a,o);this.content=n.decode(c)}else if(l===ex.BIN){let c=Do+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=vh[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=vh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=Ma[d.componentType];c[f]=p.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,d){r.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}f(p)},o,c,rn,d)})})}},xh=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_h=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},eu=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,f=(n-t)/u,d=f*f,p=d*f,g=e*c,x=g-c,m=-2*p+3*d,h=p-d,S=1-m,y=h-d+f;for(let _=0;_!==o;_++){let A=a[x+_+o],C=a[x+_+l]*u,I=a[g+_+o],D=a[g+_]*u;s[_]=S*A+y*C+m*I+h*D}return s}},QS=new qt,yh=class extends eu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return QS.fromArray(s).normalize().toArray(s),s}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tx={9728:nn,9729:hn,9984:lc,9985:ua,9986:us,9987:oi},nx={33071:gi,33648:Zs,10497:yr},Kd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eM={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},Zd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};aM=new We,Sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new _o(this.options.manager):this.textureLoader=new So(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new la(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return gs(s,o,r),Ci(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Zi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Kd[r.type],o=Ma[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Wt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Kd[r.type],c=Ma[r.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==f){let h=Math.floor(d/p),S="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+h+":"+r.count,y=t.cache.get(S);y||(x=new c(o,h*p,r.count*p/u),y=new na(x,p/u),t.cache.add(S,y)),m=new ia(y,l,d%p/u,g)}else o===null?x=new c(r.count*l):x=new c(o,d,r.count*l),m=new Wt(x,l,g);if(r.sparse!==void 0){let h=Kd.SCALAR,S=Ma[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,A=new S(a[1],y,r.sparse.count*h),C=new c(a[2],_,r.sparse.count*l);o!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,D=A.length;I<D;I++){let M=A[I];if(m.setX(M,C[I*l]),l>=2&&m.setY(M,C[I*l+1]),l>=3&&m.setZ(M,C[I*l+2]),l>=4&&m.setW(M,C[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=tx[d.magFilter]||hn,u.minFilter=tx[d.minFilter]||oi,u.wrapS=nx[d.wrapS]||yr,u.wrapT=nx[d.wrapT]||yr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==hn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Yt(x);m.needsUpdate=!0,d(m)}),t.load(Zi.resolveURL(f,s.path),g,void 0,p)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Ci(f,a),f.userData.mimeType=a.mimeType||sM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new oa,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new aa,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let f=r[tt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Ut)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Vn);let u=s.alphaMode||Zd.OPAQUE;if(u===Zd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ln&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Fe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Ln&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ln){let f=s.emissiveFactor;o.emissive=new Ue().setRGB(f[0],f[1],f[2],rn)}return s.emissiveTexture!==void 0&&a!==Ln&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ut)),Promise.all(c).then(function(){let f=new a(o);return s.name&&(f.name=s.name),Ci(f,s),t.associations.set(f,{materials:e}),s.extensions&&gs(r,f,s),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ix(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=rM(c),f=r[u];if(f)a.push(f.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=ix(new kn,c,t),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?tM(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[p],h,S=c[p];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)h=s.isSkinnedMesh===!0?new so(x,S):new bt(x,S),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?h.geometry=Yd(h.geometry,Po):m.mode===Wn.TRIANGLE_FAN&&(h.geometry=Yd(h.geometry,ma));else if(m.mode===Wn.LINES)h=new lo(x,S);else if(m.mode===Wn.LINE_STRIP)h=new rs(x,S);else if(m.mode===Wn.LINE_LOOP)h=new co(x,S);else if(m.mode===Wn.POINTS)h=new uo(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&iM(h,s),h.name=t.createUniqueName(s.name||"mesh_"+e),Ci(h,s),m.extensions&&gs(r,h,m),t.assignFinalMaterial(h),f.push(h)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return s.extensions&&gs(r,f[0],s),f[0];let d=new ii;s.extensions&&gs(r,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=f.length;p<g;p++)d.add(f[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Ar.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let d=new We;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,d=r.channels.length;f<d;f++){let p=r.channels[f],g=r.samplers[p.sampler],x=p.target,m=x.node,h=r.parameters!==void 0?r.parameters[g.input]:g.input,S=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",h)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let d=f[0],p=f[1],g=f[2],x=f[3],m=f[4],h=[];for(let y=0,_=d.length;y<_;y++){let A=d[y],C=p[y],I=g[y],D=x[y],M=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,C,I,D,M);if(b)for(let L=0;L<b.length;L++)h.push(b[L])}let S=new xo(s,void 0,h);return Ci(S,r),S})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,aM)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new ra:c.length>1?u=new ii:c.length===1?u=c[0]:u=new wt,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(s.name&&(u.userData.name=s.name,u.name=a),Ci(u,s),s.extensions&&gs(n,u,s),s.matrix!==void 0){let f=new We;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(u);r.associations.set(u,{...f})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new ii;n.name&&(s.name=r.createUniqueName(n.name)),Ci(s,n),n.extensions&&gs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++)s.add(l[u]);let c=u=>{let f=new Map;for(let[d,p]of r.associations)(d instanceof gn||d instanceof Yt)&&f.set(d,p);return u.traverse(d=>{let p=r.associations.get(d);p!=null&&f.set(d,p)}),f};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Er[s.path]===Er.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Er[s.path]){case Er.weights:c=Si;break;case Er.rotation:c=Mi;break;case Er.translation:case Er.scale:c=wi;break;default:switch(n.itemSize){case 1:c=Si;break;case 2:case 3:default:c=wi;break}break}let u=r.interpolation!==void 0?eM[r.interpolation]:ts,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Er[s.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Mi?yh:eu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Mx={};Wx(Mx,{focus:()=>mM,highlight:()=>vx,start:()=>xM,update:()=>bx,view:()=>hM,zoom:()=>Ah});function lM(i,e,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let r=n.getContext("2d");r.filter="blur("+t+"px)",r.fillStyle="#283e52",r.fillRect(128,128,768,768);let s=new fo(n);s.colorSpace=Ut;let a=new bt(new ss(i*4/3,e*4/3),new Ln({map:s,transparent:!0,depthWrite:!1,opacity:.28}));return a.rotation.x=-Math.PI*.5,a}function No(){Aa||(Aa=requestAnimationFrame(Ph))}function Ph(){if(Aa=0,!!qn){if(qn.visible){let i=ze.getWorldDirection(new Pi);for(let[e,t,n]of hx){let r=!an&&!!ut||jt==="innen"||(jt!=="plan"||!!an)&&i.x*t+i.z*n>-.09;e.visible!==r&&(e.visible=r,Tn.shadowMap.needsUpdate=!0)}}Tn.render(Ir,ze),!ut&&!an&&(cM(),_x(Xn))}}function _x(i){let e=Ze.grades||Ze.frame;if(Cr.hidden=!e||!!ut||!!an,Cr.hidden)return;let t=!!Ze.grades,n=e.mode!=="off",r=[],s=Bt*ze.zoom/(xn.top-xn.bottom);Cr.style.setProperty("--sz",Qi(s*.52,Qi(s,11,16),30)+"px"),Cr.style.setProperty("--halo",Qi(s*1.95,31,190)+"px");for(let{n:a,anchor:o,button:l}of xx){let c=e.weights[a],u=e.event?.n===a,f=u&&e.event.repair,d=o.clone().project(ze),p=(d.x+1)*Jt/2,g=(1-d.y)*Bt/2;if(n&&c!=null&&(t||c>0)&&r.push({x:p,y:g,weight:c}),l.hidden=(t?c==null:n?c<=0:!e.counts[a]&&!u)||Math.abs(d.x)>1||Math.abs(d.y)>1,l.hidden)continue;if(l.style.transform="translate("+Math.round(p)+"px,"+Math.round(g)+"px) translate(-50%,-50%)",l.className="heatPin"+(u?" chosen":"")+(n?"":" flag"),n||l.style.setProperty("--hot",f?"#008575":"#d92f47"),t){l.title=e.titles[a],l.setAttribute("aria-label",l.title),l.textContent=String(a).padStart(2,"0");continue}let x=c.toLocaleString("de-DE",{maximumFractionDigits:2}),m=n?(e.mode==="sum"?x+" erfasst":"Gewicht "+x)+" \xB7 ":"";l.title=ht(a)+" \xB7 "+m+e.counts[a]+" offen"+(f?" \xB7 Reparatur":""),l.setAttribute("aria-label",l.title),l.textContent=String(a).padStart(2,"0")}if(n){let a=.64*s,o=Math.max(.4,Math.abs(ze.getWorldDirection(new Pi).y));ax.draw(Jt,Bt,r,a,a*o,i,t&&e.mode)}else ax.hide()}function cM(){let i=Ze.labels===1;if(Lo.hidden=!!Ze.grades||!!Ze.frame||!Ze.labels&&!Ze.faults,Lo.hidden)return;let e=[];gx.forEach((n,r)=>{let s=Rh[r],a=Ze.names[r+1],o=n.clone().project(ze),l=!Ze.labels||!i&&!a;if(s.hidden=l&&!(Ze.faults&&Ze.open[r+1].size)||Math.abs(o.z)>1||Math.abs(o.x)>1||Math.abs(o.y)>1,s.hidden)return;let c=(o.x+1)*Jt/2,u=(1-o.y)*Bt/2;e.push({label:s,name:a,x:c,y:u,z:o.z,dot:l})}),e.sort((n,r)=>n.z-r.z);let t=[];for(let n of e){let{x:r,y:s,label:a,name:o,dot:l}=n,c=400,u=1;if(jt==="innen"){if(t.some(f=>Math.abs(r-f.x)<(i?30:82)&&Math.abs(s-f.y)<25)){a.hidden=!0;continue}c=80,t.push(n)}else for(let f of e){if(f===n)continue;let d=Math.abs(f.y-s),p=Math.abs(f.x-r);d<25&&p<32&&(u=Math.min(u,Math.max(.66,p/32,d/25))),d<24&&(c=Math.min(c,Math.max(33,p-3)))}if(a.classList.toggle("dot",l),!l&&!i){let f=o.split(/\s+/),d=c>o.length*7+14,p=f.length>1&&c<60,g=d?o:p?f[0][0]+f.at(-1)[0]:f.length>1?f[0]+" "+f.at(-1)[0]+".":o;a.textContent!==g&&(a.textContent=g)}a.style.transform="translate("+Math.round(r)+"px,"+Math.round(s)+"px) translate(-50%,-50%) scale("+u+")",a.style.maxWidth=i?"none":c+"px"}}function yx(){let i=Ze.brightness/100,e=jt==="innen"||!!ut;ux.intensity=(e?1.46:1.21)*i,er.intensity=(e?.99:1.39)*(.09+.91*i),Ch.intensity=.73*i,Ir.environmentIntensity=.38*i,No()}function uM(i,e,t){let n=i.clone();return n.onBeforeCompile=r=>{r.uniforms.deskFlags={value:t},r.uniforms.unitOrigin={value:e},r.uniforms.grayMat={value:i.name==="Auflage"?1:0},r.vertexShader=`uniform vec2 deskFlags[63]; uniform vec3 unitOrigin; varying vec2 vFlags; varying vec3 deskP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlags=deskFlags[gl_InstanceID]; deskP=position+unitOrigin;`),r.fragmentShader=`uniform float grayMat; varying vec2 vFlags; varying vec3 deskP;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 ray = deskP-vec3(.145,1.37,-.029);
        float beam = smoothstep(.77,.96,-ray.y/max(.0001,length(ray)));
        float lens = (1.-smoothstep(.068,.074,length(ray.xz)))*(1.-smoothstep(.004,.01,abs(ray.y-.007)));
        outgoingLight+=vFlags.y*vec3(1.,.79,.38)*(lens*2.7+
          beam*diffuseColor.rgb*(1.-smoothstep(.52,.75,-ray.y))*1.78);
        if(grayMat>.5){
          float level=dot(outgoingLight,vec3(.2126,.7152,.0722));
          outgoingLight=level*vec3(.94,.99,1.04);
        }
        if(vFlags.x<-.5){
          // Desaturate after lighting so reflections and lamps are muted too.
          float gray=dot(outgoingLight,vec3(.2126,.7152,.0722));
          // Limit extreme highlights, compress contrast and mute glass as well.
          float shade=clamp(-vFlags.x-1.,0.,.9);
          float neutral=.18+.54*gray/(.48+gray);
          outgoingLight=vec3(neutral*(1.-shade)*smoothstep(0.,.07,gray));
          diffuseColor.a=max(.55,diffuseColor.a);
        }else if(vFlags.x>.5){
          float tone=.27+.72*clamp(dot(outgoingLight,vec3(.29,.57,.14)),0.,1.);
          outgoingLight=tone*(vFlags.x>2.5?vec3(.02,1.16,.85):vFlags.x>1.5?vec3(1.35,.025,.038):vec3(.022,.24,1.2));
          diffuseColor.a=max(.53,diffuseColor.a);
        }
        #include <opaque_fragment>`)},n}function fM(){qn.updateMatrixWorld(!0);for(let i of _n[0].children){let e=i.userData.bauteilNr,t=_n.map(r=>{let s=[];return r.children[e].traverse(a=>{a.isMesh&&s.push(a)}),s}),n=new Float32Array(126);px.push({id:e,flags:n}),t[0].forEach((r,s)=>{let a=r.geometry,o=new Wi(a,uM(r.material,i.position,n),63);o.castShadow=o.receiveShadow=!r.material.transparent,t.forEach((l,c)=>{if(l[s].geometry!==r.geometry)throw Error("Uneinheitliche Platzgeometrie");o.setMatrixAt(c,l[s].matrixWorld)}),e===8&&mx.push({batch:o,meshes:t.map(l=>l[s])}),qn.add(o)})}_n.forEach((i,e)=>{i.visible=!1,i.chairZ=i.children[8].position.z,i.hitBox=new pn().setFromObject(i),gx.push(new Pi(.04,1.44,.09).applyMatrix4(i.matrixWorld));let t=document.createElement("button");t.onclick=()=>Ta.open(e+1),Lo.append(t),Rh.push(t);let n=document.createElement("button");n.onclick=()=>Ta.open(e+1),Cr.appendChild(n),xx.push({button:n,n:e+1,anchor:new Pi(0,.99,.02).applyMatrix4(i.matrixWorld)})})}function Ca(i,e){if(!i)return;let t=_n[i-1],n=t.children[8],r=t.chairZ+.39*e;if(n.position.z!==r){n.position.z=r,n.updateWorldMatrix(!0,!0);for(let{batch:s,meshes:a}of mx)s.setMatrixAt(i-1,a[i-1].matrixWorld),s.instanceMatrix.needsUpdate=!0}}function su(){for(let{id:i,flags:e}of px)for(let t=1;t<=63;t++){let n=ut!==0&&t!==ut,{frame:r}=Ze,s=0;n?s=-1-Ze.shade/100:ut?Ze.open[t].has(i)?s=2:Ea&&Ea===i&&(s=3):Ze.grades?s=0:r?r.mode==="off"&&(r.event?.repair&&r.event.n===t&&r.event.d===i?s=3:r.open[t].has(i)&&(s=2)):Ze.faults&&Ze.open[t].has(i)?s=2:Ze.occupied&&Ze.names[t]&&(s=1),e[2*t-2]=s,e[2*t-1]=+!!Ze.lamps[t]}No()}function vx(i){Ea!==i&&(Ea=i,ut&&su())}function bx(i){if(Ze=i,!qn)return;let e=wh&&Ze.frame&&wh.mode!=="off"&&Ze.frame.mode!=="off"&&ox===Ze.brightness&&lx===Ze.lamps&&!an&&!ut;if(wh=Ze.frame,ox=Ze.brightness,lx=Ze.lamps,e){Aa||_x();return}(!Ze.frame||ut)&&(Cr.hidden=!0),su(),Rh.forEach((t,n)=>{let r=n+1,s=Ze.names[r]||"";t.textContent=Ze.labels===1?String(r).padStart(2,"0"):s,t.title="Platz "+r+(s?" \xB7 "+s:"")+(Ze.open[r].size?" \xB7 Defekt":""),t.setAttribute("aria-label",t.title),t.dataset.full=s,t.className="tag "+(Ze.faults&&Ze.open[r].size?"red":Ze.occupied&&s?"blue":"")}),yx()}function Ih(i,e){return new Pi(Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e))}function Dh(){Jt=Ri.clientWidth,Bt=Ri.clientHeight,Pr=Jt<Bt,Tn.setSize(Jt,Bt),Rr.aspect=ci.aspect=Jt/Bt,Rr.updateProjectionMatrix(),ci.updateProjectionMatrix()}function Th(){let i=jt==="raum",e=i?Pr?.29:1.06:0,t=i?Pr?.86:.64:Math.PI/2,n=5.17*Math.cos(e)+8.91*Math.sin(e),r=(5.17*Math.sin(e)+8.91*Math.cos(e))*Math.sin(t)+1.75*Math.cos(t),s=iu?16:Ze.frame&&Jt<=470&&Bt>=340?238:Jt<=720?Bt<480?100:194:jt==="plan"?164:105;return 2*Math.max(n/(Jt*.935),r/Math.max(100,Bt-s)*.985)*Bt}function Sx(i){xn.left=-(xn.right=i*Jt/Bt/2),xn.bottom=-(xn.top=i/2),xn.updateProjectionMatrix()}function dM(i){kt?.dispose(),kt=new Jc(ze,Xn);let e=ze===ci;if(kt.maxPolarAngle=e?Math.PI-.02:Math.PI*.496,kt.minZoom=.42,kt.maxZoom=ut?5:14,kt.enableRotate=!!ut||jt!=="plan",kt.enablePan=ze===xn,kt.enableZoom=ze===xn,ut){let t=_n[ut-1].getWorldQuaternion(new qt).y===0?0:Math.PI,n=_n[ut-1].getWorldPosition(new Pi).x>4,r=n&&t?.27:1.1,s=n&&!t?.27:1.1;kt.minAzimuthAngle=t-r,kt.maxAzimuthAngle=t+s,t&&(kt.maxAzimuthAngle-=2*Math.PI),kt.minPolarAngle=.22,kt.maxPolarAngle=1.53}e&&(kt.rotateSpeed=-.4),kt.target.copy(i),kt.update(),kt.addEventListener("change",No)}function Lh(i){let e=_n[i-1],t=e.getWorldQuaternion(new qt),n=new Pi(.015,.9,.1).applyMatrix4(e.matrixWorld),r=n.x>4&&t.y===0?-1:1,s=Ih(r*.19,.4).applyQuaternion(t);return{target:n,pos:n.clone().addScaledVector(s,1.91),fov:66,zoom:1}}function ko(i){if(!qn)return;cancelAnimationFrame(an),an=0,_n.forEach((t,n)=>{n+1!==ut&&Ca(n+1,0)}),Dh(),Dr.visible=!!ut||jt==="innen",ru.visible=!Dr.visible,Object.assign(er.shadow.camera,{left:-12.5,right:12.5,bottom:-12.5,top:12.5,near:.1,far:36}),er.shadow.camera.updateProjectionMatrix(),Tn.shadowMap.needsUpdate=!0;for(let t of[xn,ci,Rr])t.clearViewOffset();ze=ut?Rr:jt==="innen"?ci:xn,ze.zoom=i?.zoom||1;let e=new Pi;if(ut){let t=Lh(ut);Ca(ut,1),e.copy(t.target),Rr.position.copy(t.pos),Rr.fov=t.fov}else if(i&&(jt!=="raum"||i.aspect<1===Pr))ze.position.copy(i.pos),e.copy(i.target),ze===ci&&(ci.fov=i.fov);else if(jt==="innen")ci.position.set(-2.75,1.63,.55),ci.fov=73,e.copy(ci.position).add(new Pi(.08,-.012,-.041));else{if(e.set(0,jt==="plan"?0:1.08,0),!iu&&Jt<=720&&Bt>480){let t=Th()*(Jt<=470?17:36)/Bt;jt==="plan"?e.z+=t:e.y-=t}xn.position.copy(e).addScaledVector(jt==="plan"?new Pi(0,1,1e-5):Ih(Pr?-.29:-1.06,Pr?.86:.64),36)}Sx(Th()),ze.updateProjectionMatrix(),dM(e),Lo.hidden=!!ut||!!Ze.frame,yx()}function hM(i){jt=i,document.querySelectorAll("[data-view]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.view===jt))),ko()}function Ah(i){!qn||an||(ze.isPerspectiveCamera?ze.fov=Qi(ze.fov/i,20,90):ze.zoom=Qi(ze.zoom*i,kt.minZoom,kt.maxZoom),ze.updateProjectionMatrix(),No())}function pM(i,e){cancelAnimationFrame(an);let t=Lh(e),n=ze.position.clone(),r=ze.quaternion.clone(),s=ze.fov,a=new qt().setFromRotationMatrix(new We().lookAt(t.pos,t.target,ze.up)),o=Math.ceil(i/7)!==Math.ceil(e/7),l=new mn().setFromQuaternion(r,"YXZ"),c=new mn().setFromQuaternion(a,"YXZ"),u=c.y-l.y,f=Math.atan2(Math.sin(u),Math.cos(u)),d=n.distanceTo(t.pos),p=Qi(460+d*55+(o?260:0),480,1370),g=_n.map(S=>(S.children[8].position.z-S.chairZ)/.39),x=o?Math.min(4,1.3+d*.21):Math.min(.6,d*.15);kt.enabled=!1,ut=e,Ea=0,nu=-1,Xn.style.cursor="",ze=Rr,ze.clearViewOffset(),Dr.visible=Dr.visible&&!o&&n.y+x<3,su();let m=performance.now();function h(S){let y=Qi((S-m)/p,0,1);if(y>=1){g.forEach((I,D)=>{I&&Ca(D+1,0)}),ko();return}let _=y*y*(3-2*y),A=Math.sin(Math.PI*_);ze.position.lerpVectors(n,t.pos,_),ze.position.y+=x*A;let C=wa(l.x,c.x,_);ze.rotation.set(o?wa(C,-1.33,A):C,l.y+f*_,0,"YXZ"),ze.fov=wa(s,t.fov,_)+A*5,ze.updateProjectionMatrix(),g.forEach((I,D)=>{(I||D+1===e)&&Ca(D+1,wa(I,D+1===e?1:0,_))}),Ph(),an=requestAnimationFrame(h)}an=requestAnimationFrame(h)}function mM(i){if(!qn)return;let e=ut;if(!e&&!i)return;e||(Mh={pos:ze.position.clone(),target:kt.target.clone(),zoom:ze.zoom,fov:ci.fov,size:2*xn.top/xn.zoom,aspect:Jt/Bt});let t=Jt,n=Bt,r={pos:ze.position.clone(),target:kt.target.clone(),fov:ze.fov};if(e&&i&&e!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){pM(e,i);return}if(e&&Ca(e,0),ut=i,Ea=0,nu=-1,Xn.style.cursor="",su(),i&&e||an||matchMedia("(prefers-reduced-motion: reduce)").matches){ko(i?null:Mh);return}kt.enabled=!1,Lo.hidden=Cr.hidden=!0,Dr.visible=jt==="innen",ru.visible=!Dr.visible,Dh();let s=Mh,a=i?Lh(i):r,o=s.pos.clone().sub(s.target).normalize(),l=a.pos.clone().sub(a.target).normalize(),c=Math.atan2(o.x,o.z),u=Math.atan2(l.x,l.z)-c,f=Math.atan2(Math.sin(u),Math.cos(u)),d=performance.now(),p=i?1050:780,g=m=>(m=Qi(m,0,1),m*m*(3-2*m));ze=Rr;function x(m){let h=Qi((m-d)/p,0,1);if(h===1){ko(i?null:s);return}let S=i?h:1-h,y=g(S*1.14),_=Ih(c+f*y,wa(Math.asin(o.y),Math.asin(l.y),y)),A=i?1-y:y,C=(Jt-t)*.5*A,I=(Bt-n)*.5*A;if(jt==="innen")ze.position.lerpVectors(s.pos,a.pos,y),ze.position.y+=Math.sin(Math.PI*y)*.73,ze.fov=wa(s.fov,a.fov,y);else{let D=1.91*Math.pow(16.75392670157068,1-y),M=3.82*Math.tan(a.fov*Math.PI/360),b=s.size*Math.pow(M/s.size,y);ze.fov=360/Math.PI*Math.atan(b/(2*D)),ze.position.lerpVectors(s.target,a.target,1-(1-y)**3).addScaledVector(_,D)}ze.lookAt(ze.position.clone().sub(_)),ze.setViewOffset(Jt,Bt,C,I,Jt,Bt),Ca(i||e,g((S-.58)/.42)),Aa&&cancelAnimationFrame(Aa),Ph(),an=requestAnimationFrame(x)}an=requestAnimationFrame(x)}function cx(i,e){let t=Xn.getBoundingClientRect();if(tu.setFromCamera({x:(i-t.left)/t.width*2-1,y:1-(e-t.top)/t.height*2},ze),ut){let s=_n[ut-1],a=tu.intersectObject(s,!0)[0]?.object;for(;a&&a.parent!==s;)a=a.parent;return a&&a.userData.bauteilNr<8?a.userData.bauteilNr:0}let n=0,r=1/0;for(let s of _n){if(!tu.ray.intersectsBox(s.hitBox))continue;let a=tu.intersectObject(s,!0)[0];a&&a.distance<r&&(r=a.distance,n=s.userData.platz)}return n}function gM(){let i,e;Xn.addEventListener("pointerdown",s=>{i=s.isPrimary?[s.clientX,s.clientY]:null}),Xn.addEventListener("pointerup",s=>{if(an||!i||s.button!==0||Math.hypot(s.clientX-i[0],s.clientY-i[1])>5)return;let a=cx(s.clientX,s.clientY);i=null,a&&(ut?Ta.device:Ta.open)(a)});function t(s){nu!==s&&(nu=s,Xn.style.cursor=s?"pointer":"",ut&&(vx(s),Ta.hover(s)))}Xn.addEventListener("pointermove",s=>{s.buttons||an||s.pointerType==="touch"||(cancelAnimationFrame(e),e=requestAnimationFrame(()=>t(cx(s.clientX,s.clientY))))}),Xn.addEventListener("pointerleave",()=>{cancelAnimationFrame(e),t(0)});let n;function r(s){if(!ze.isPerspectiveCamera||s.touches.length!==2){n=0;return}let[a,o]=s.touches,l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);n&&l&&Ah(l/n),n=l}for(let s of["touchstart","touchmove","touchend"])Xn.addEventListener(s,r,{passive:!0});Xn.addEventListener("wheel",s=>{ze.isPerspectiveCamera&&(s.preventDefault(),Ah(Math.exp(-s.deltaY*.0015)))},{passive:!1})}async function xM(i){if(Ta=i,[qn,Dr]=(await new Qc().loadAsync(Ri.dataset.model||"saal.glb")).scenes,qn.traverse(t=>{t.isMesh&&t.material.metalness>.45&&(t.material.envMap=Ir.environment,t.material.envMapIntensity=.9),/^Platz_\d\d$/.test(t.name)&&_n.push(t),t.isMesh&&!t.material.transparent&&(t.receiveShadow=!0,t.castShadow=!["Fliesen","Fundament"].includes(t.name),t.material.map&&(t.material.map.anisotropy=8))}),_n.sort((t,n)=>t.userData.platz-n.userData.platz),_n.length!==63||_n.some(t=>t.children.length!==9))throw Error("Modellstruktur ung\xFCltig");fM(),Ir.add(qn,Dr);for(let[t,n,r]of[["Monitorwand",1,0],["Schrankwand",-1,0],["Fenster_Nord",0,-1],["Fenster_Sued",0,1]])hx.push([qn.getObjectByName(t),n,r]);gM(),bx(Ze),new ResizeObserver(()=>{if(!Ri.clientWidth||!Ri.clientHeight||Jt===Ri.clientWidth&&Bt===Ri.clientHeight)return;let t=Pr;Dh(),!an&&t!==Pr&&jt==="raum"&&!ut?ko():(Sx(Th()),No())}).observe(Ri)}var Eh,Ri,iu,Ir,Tn,er,Ch,ux,fx,dx,ru,Pi,Qi,wa,xn,ci,tu,Lo,Xn,_n,hx,px,mx,gx,Rh,Cr,xx,ax,Rr,ze,kt,qn,Dr,jt,ut,Ze,Ta,Aa,an,Mh,Ea,nu,Jt,Bt,Pr,wh,ox,lx,wx=Kn(()=>{ba();rl();Bn();Kg();Jg();sx();Eh=i=>document.querySelector(i),Ri=Eh("#stage"),iu=!!Ri.dataset.model,Ir=new is,Tn=new Kc({antialias:!0,alpha:!0});Tn.setPixelRatio(Math.min(iu?1.4:2,Math.max(1.2,devicePixelRatio)));Tn.shadowMap.enabled=!0;Tn.shadowMap.type=$l;Tn.shadowMap.autoUpdate=!1;Ri.append(Tn.domElement);er=new Sr(16773339,1.64);er.position.set(-5,10,5);er.castShadow=!0;er.shadow.mapSize.setScalar(Math.min(iu?1024:3072,Tn.capabilities.maxTextureSize));er.shadow.bias=-15e-5;er.shadow.normalBias=.006;Ch=new Sr(13692671,.73);Ch.position.set(1,2,-3);ux=new yo(15988991,14807039,2.12);Ir.add(ux,er,Ch);fx=new ya(Tn),dx=new $c;Ir.environment=fx.fromScene(dx,.025).texture;Ir.environmentIntensity=.38;Tn.toneMapping=sc;Tn.toneMappingExposure=.92;fx.dispose();dx.dispose();ru=lM(10.32,17.8,31);ru.position.set(.03,-.277,-.035);Ir.add(ru);Pi=O,Qi=Ar.clamp,wa=Ar.lerp,xn=new Ki(-1,1,1,-1,.01,140),ci=new Ot(73,1,.018,75),tu=new Mo,Lo=Eh("#labels"),Xn=Tn.domElement,_n=[],hx=[],px=[],mx=[],gx=[],Rh=[],Cr=Eh("#thermal"),xx=[],ax=il(Cr),Rr=new Ot(63,1,.025,75),ze=xn,jt="raum",ut=0,Aa=0,an=0,Ea=0,nu=-1,Jt=0,Bt=0,Pr=!1});$n();ar();function ka(i){return[...i.faults.filter(e=>!e.fix&&!e.release).map(e=>({...e,kind:"device",number:i.serials[e.n]?.[e.d],code:e.source?.code??0,text:e.text+(e.source?" \xB7 "+e.source.by:"")})),...i.tools.filter(e=>e.status===3).map(e=>({id:e.id,number:e.number,kind:"tool",at:e.service?.opened||0,text:e.service?.sources?.map(t=>Da(t)+" \xB7 "+t.by).join(`
`)||e.notes||"Defekt"}))].sort((e,t)=>e.at-t.at)}function vu(i,e){for(let t of e)if(t.kind==="tool"){let n=i.tools.find(r=>r.id===t.id);n?.status===3&&Wr(i,{...n,status:2})}else{let n=i.faults.find(r=>r.id===t.id);n&&!n.fix&&!n.release&&(n.release={id:n.source?.id||crypto.randomUUID(),code:t.code,reported:Date.now()})}}ar();function Go(i,e){let t=l=>typeof l=="string"&&l.length<=200&&l.split("/").every(c=>/^[\w-][\w.-]*$/.test(c)&&!c.includes("..")&&!c.endsWith("."));if(!i||i.format!=="argos-key-v1"||!["main","tech","assist"].includes(i.role)||i.role!==e||typeof i.owner!="string"||!/^[a-zA-Z0-9-]{1,100}$/.test(i.owner)||!t(i.repo)||i.repo.includes("/")||!t(i.branch)||!t(i.path)||!i.path.endsWith(".json")||typeof i.token!="string"||!/^github_pat_[a-zA-Z0-9_]{20,250}$/.test(i.token))throw Error("Keydatei f\xFCr "+(e==="main"?"Argos Main":e==="tech"?"Argos Technik":"Argos Assistenz")+" pr\xFCfen. Erforderlich ist ein Fine-grained Token.");let{format:n,owner:r,repo:s,branch:a,token:o}=i;if(i.user!==void 0&&i.user!==""&&!Cn(i.user))throw Error("Bitte g\xFCltigen Namen oder K\xFCrzel eingeben.");return{format:n,role:e,owner:r,repo:s,branch:a,path:i.path,token:o,user:i.user||""}}function jn(i){return i.owner+"/"+i.repo+" \xB7 "+i.branch+" \xB7 "+i.path}async function op(i,e){if(!i||i.size>8192)throw Error("Bitte eine kleine Argos-Keydatei w\xE4hlen.");let t;try{t=JSON.parse(await i.text())}catch{throw Error("Keydatei ist kein g\xFCltiges JSON.")}return Go(t,e)}var Xx=new TextEncoder;function qx(i){let e=Xx.encode(i);if(e.length>98e4)throw Error("Technikdatei ist zu gro\xDF. Bitte Bestand pr\xFCfen.");let t="";for(let n=0;n<e.length;n+=16e3)t+=String.fromCharCode(...e.subarray(n,n+16e3));return btoa(t)}function Yx(i){let e;try{if(i.type!=="file"||i.encoding!=="base64"||!i.content||i.size>98e4||!i.sha)throw Error();e=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(i.content),t=>t.charCodeAt(0))))}catch{throw Error("GitHub-Datei unlesbar oder zu gro\xDF. Kein \xDCberschreiben.")}return sr(e)}var sp=i=>JSON.stringify({format:i.format,devices:[...i.devices].sort(ap),tools:[...i.tools].sort(ap)},(e,t)=>t&&typeof t=="object"&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(n=>[n,t[n]])):t),ap=(i,e)=>i.id.localeCompare(e.id);async function lp(i,e,t,n=fetch){let r=Go(i,i.role),s="https://api.github.com/repos/"+r.owner+"/"+r.repo,a="/contents/"+r.path.split("/").map(encodeURIComponent).join("/"),o={Accept:"application/vnd.github+json",Authorization:"Bearer "+r.token};async function l(u,f){let d=new AbortController,p=()=>d.abort(),g=setTimeout(p,2e4);t?.addEventListener("abort",p,{once:!0});try{if(t?.aborted)throw Error();let x=await n(s+u,{method:f?"PUT":"GET",headers:f?{...o,"Content-Type":"application/json"}:o,body:f?JSON.stringify(f):void 0,signal:d.signal,cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",credentials:"omit"});if(x.status===429||x.headers?.get("x-ratelimit-remaining")==="0"&&!x.ok){let m=Error("GitHub-Limit erreicht. Automatischer Neuversuch folgt.");throw m.wait=Math.max(6e4,1e3*Number(x.headers?.get("retry-after")||0),1e3*Number(x.headers?.get("x-ratelimit-reset")||0)-Date.now()),m}if(!x.ok){let m=Error({401:"Token ung\xFCltig oder abgelaufen.",403:"Keine Berechtigung. Contents und Branch-Regeln pr\xFCfen.",404:"Repository, Branch oder Datei nicht gefunden.",409:"Gleichzeitige \xC4nderung. Erneuter Abgleich folgt.",422:"GitHub hat die \xC4nderung abgelehnt. Branch und Pfad pr\xFCfen."}[x.status]||"GitHub ist momentan nicht verf\xFCgbar.");throw m.status=x.status,m}return await x.json()}catch(x){throw x.status||x.wait?x:Error("GitHub nicht erreichbar. Erneuter Versuch folgt.")}finally{clearTimeout(g),t?.removeEventListener("abort",p)}}if((await l("")).private!==!0)throw Error("Nur private Daten-Repositories sind zul\xE4ssig.");for(let u=0;u<4;u++){let f;try{f=await l(a+"?ref="+encodeURIComponent(r.branch))}catch(x){if(x.status!==404||r.role!=="main")throw x;await l("/branches/"+encodeURIComponent(r.branch))}let d=f?Yx(f):Hr();if(t?.aborted)throw Error("Abgebrochen");let p=sr(await e(structuredClone(d)));if(f&&sp(d)===sp(p))return p;if(!f&&r.role!=="main")throw Error("Datei zuerst mit Main anlegen.");let g={name:"Argos",email:"argos@example.invalid"};try{return await l(a,{branch:r.branch,message:"Argos \xB7 Technikstand",author:g,committer:g,content:qx(JSON.stringify(p)),...f?{sha:f.sha}:{}}),p}catch(x){if(u===3||![409,422].includes(x.status))throw x;await new Promise(m=>setTimeout(m,1100+u*400))}}}ar();var Na=()=>({key:null,paused:!1,pending:[],cache:Hr(),last:0}),Ft=i=>document.querySelector(i),Kx=i=>i?new Date(i).toLocaleString("de-DE",{dateStyle:"short",timeStyle:"short"}):"Noch kein Abgleich";function Zx(i){let e="argos-github:"+i+":"+new URL("./",location.href).pathname,t=typeof BroadcastChannel=="function"?new BroadcastChannel(e):null,n=new Promise((s,a)=>{let o=indexedDB.open(e,1);o.onupgradeneeded=()=>o.result.createObjectStore("sync"),o.onsuccess=()=>s(o.result),o.onerror=()=>a(Error("Lokaler Speicher nicht verf\xFCgbar."))});async function r(s){let a=await n;return new Promise((o,l)=>{let c=a.transaction("sync",s?"readwrite":"readonly"),u=c.objectStore("sync"),f=u.get("state"),d,p;f.onsuccess=()=>{try{d=f.result||Na(),s&&(d=s(d)||d,u.put(d,"state"))}catch(g){p=g,c.abort()}},c.oncomplete=()=>o(d),c.onabort=()=>l(p||Error("Lokaler Speicher konnte nicht aktualisiert werden."))})}return{change:r,channel:t}}function cp({role:i,prepare:e,apply:t,render:n,modal:r,toast:s}){let a=i==="tech",o=i==="assist",l=a||o,c=Zx(i),u=Na(),f,d=!1,p,g=!1,x=0,m="",h="",S=0,y=0,_=()=>u.key&&!u.paused,A=()=>a?Ho(u.cache,u.pending):null;function C(){let X=u.key?u.paused?"Pausiert":navigator.onLine?m?"Abgleich ausstehend":d?"Abgleich l\xE4uft \u2026":g||u.pending.length?"Vorgemerkt":u.last?"Aktiv":"Eingerichtet":"Offline":"Nicht eingerichtet",B=m||h||(navigator.onLine?"Automatisch bei \xC4nderungen und alle 60 Sekunden im ge\xF6ffneten Fenster.":"\xC4nderungen werden lokal vorgemerkt.");n({user:u.key?.user||"",connected:!!u.key,active:!!_(),label:X,note:B,error:m,busy:d,last:u.last,pending:u.pending.length,snapshot:A()}),Ft("#syncLabel")&&(Ft("#syncLabel").textContent=X,Ft("#syncNote").textContent=B,Ft("#syncLast").textContent=Kx(u.last),Ft("#syncNow").disabled=d||!_())}function I(X){clearTimeout(f),_()&&(f=setTimeout(M,Math.max(X,y-Date.now())))}function D(){_()&&(g=!0,C(),d||I(600))}async function M(){if(!_()||d)return;if(document.hidden||!navigator.onLine){C(),I(6e4);return}if(Date.now()<y){I(0);return}let X=S,B=u.key,ae=u.pending.slice();d=!0,g=!1,m="",p=new AbortController,C();let ce;try{let he=await lp(B,Ce=>l?Ho(Ce,ae,i):(ce=e(Ce),ce.snapshot),p.signal);if(S!==X)return;if(!l){if(await t(ce),S!==X)return;h=ce.skipped.length?ce.skipped.length+" Winkelst\xFCcknummer(n) nicht \xFCbertragen. Nur technische Nummern mit Ziffer, ohne Leerzeichen und bis 48 Zeichen.":""}let Re=await c.change(Ce=>{if(Ce.key?.token!==B.token||jn(Ce.key)!==jn(B)||Ce.paused)throw Error("Konfiguration ge\xE4ndert.");l&&(a&&(Ce.cache={...Hr(),devices:he.devices.filter(Ve=>Ve.reported&&!Ve.done),tools:he.tools.filter(Ve=>Ve.sent&&!Ve.back)}),Ce.pending=Ce.pending.filter(Ve=>!ae.some(pe=>pe.uid===Ve.uid))),Ce.last=Date.now()});if(S!==X)return;u=Re,x=0,l&&c.channel?.postMessage("cache")}catch(he){if(S!==X)return;m=he.message,he.wait&&(y=Date.now()+he.wait),he.defer||x++}finally{S===X&&(d=!1,C(),I(g?1e3:m?Math.min(3e5,3e3*2**Math.min(x,7)):6e4))}}function b(){S++,p?.abort(),d=!1,clearTimeout(f),y=0,x=0,m=h="",g=!1}async function L(X){b(),u=await c.change(X),c.channel?.postMessage("config"),C(),I(100)}async function W(){try{u=await c.change(),u.key&&Go(u.key,i),C(),I(100)}catch{u=Na(),m="Konfiguration nicht lesbar. Bitte Keydatei neu importieren.",C()}}c.channel&&(c.channel.onmessage=async X=>{if(X.data==="config"){b(),await W();return}u=await c.change(),C(),X.data==="queue"&&D()}),window.addEventListener("online",D),window.addEventListener("offline",C),document.addEventListener("visibilitychange",()=>{!document.hidden&&_()&&I(100)});async function K(X,B){if(!a||!_())throw Error("Bitte Verbindung aktivieren.");if(!Cn(u.key.user))throw Error("Bitte Namen im Zahnradmen\xFC eintragen.");let ae=u.key;u=await c.change(ce=>{if(!ce.key||jn(ce.key)!==jn(ae)||ce.paused||gu(Ho(ce.cache,ce.pending),X)!==B)throw Error("Auftrag ge\xE4ndert. Bitte neu laden.");ce.pending.push({uid:crypto.randomUUID(),id:X,action:B,by:ce.key.user,at:Date.now()})}),c.channel?.postMessage("queue"),D()}async function G({kind:X,n:B,d:ae,number:ce,code:he,detail:Re}){if(!o||!_())throw Error("Bitte Verbindung aktivieren.");let Ce=u.key,Ve=Ce.user,pe=Date.now(),ie=crypto.randomUUID();if(!Cn(Ve))throw Error("Bitte Namen in den Einstellungen eintragen.");if(!Fi({id:ie,at:pe,by:Ve,code:he,detail:Re}))throw Error("Hinweis pr\xFCfen. Keine spitzen Klammern oder Zugangsdaten eingeben.");if(X==="tool"?!Ss(ce):X!=="device"||!Number.isInteger(B)||B<1||B>63||!Number.isInteger(ae)||ae<1||ae>7)throw Error("Platz, Ger\xE4t oder Nummer pr\xFCfen.");u=await c.change(oe=>{if(!oe.key||jn(oe.key)!==jn(Ce)||oe.key.user!==Ve||oe.paused)throw Error("Einstellungen ge\xE4ndert. Bitte nochmals versuchen.");oe.pending.push({uid:ie,at:pe,by:Ve,action:"capture",kind:X,n:B,d:ae,number:ce,code:he,detail:Re})}),c.channel?.postMessage("queue"),D()}async function Z(X){try{let B=await op(X,i);if(l&&!B.user){let ce=prompt("Name oder K\xFCrzel f\xFCr das Protokoll. Wird bei Aktionen im privaten GitHub-Repository gespeichert.")?.trim();if(!Cn(ce))throw Error("Name oder K\xFCrzel erforderlich.");B.user=ce}let ae=u.key&&jn(B)===jn(u.key);if(!ae&&u.pending.length)throw Error("Zuerst ausstehende \xC4nderungen \xFCbertragen.");if(!confirm(`GitHub-Synchronisierung aktivieren?
`+jn(B)+`

`+(l?"Aktionen werden mit \u201E"+B.user+"\u201C im privaten Repository gespeichert.":"Technik- und Assistenzmeldungen werden mit den angegebenen Namen abgeglichen. Der lokale Datenbestand kann sich \xE4ndern.")))return;await L(ce=>({...ae?ce:Na(),key:B,paused:!1})),Ft("#dialog").close(),s("Keydatei gespeichert")}catch(B){let ae=Ft("#syncError");if(!ae||!Ft("#dialog").open){s(B.message);return}ae.hidden=!1,ae.textContent=B.message}}function ee(){r("GitHub-Synchronisierung",`<div class="stack" id="syncForm">
      ${u.key?`<div class="dataset"><h3 id="syncLabel"></h3><p id="syncTarget"></p><p>Letzter Abgleich \xB7 <span id="syncLast"></span></p><p id="syncNote" role="status"></p></div>
        <div class="actions"><button id="syncNow" class="primary">Jetzt abgleichen</button><button class="secondary" id="syncPause">${u.paused?"Fortsetzen":"Pausieren"}</button></div>`:"<p>Eine Keydatei verbindet dieses Ger\xE4t mit dem privaten Technik-Repository.</p>"}
      ${u.key&&l?'<form id="userForm" class="userForm"><label for="actor">Name oder K\xFCrzel im Protokoll</label><input id="actor" required maxlength="60" autocomplete="off"><small>Wird mit neuen Aktionen im privaten Repository gespeichert.</small><button class="secondary">Namen speichern</button></form>':""}
      <p>${o?"Nur neue Defekte erfassen. Die Kursleitung pr\xFCft und beauftragt die Reparatur.":a?"Nur gemeldete Ger\xE4te und abgegebene Winkelst\xFCcke sind sichtbar. \xC4nderungen werden bei fehlendem Netz vorgemerkt.":"Ohne Keydatei arbeitet Argos lokal. Die private GitHub-Datei enth\xE4lt Technikst\xE4nde, Assistenzhinweise und die Namen oder K\xFCrzel der Mitarbeiter. Studentendaten, Main-Notizen und Protokolle bleiben lokal."}</p>
      <button id="chooseKey" class="${u.key?"secondary":"primary"}">${u.key?"Keydatei ersetzen":"Keydatei importieren"}</button>
      <p id="syncError" role="alert" hidden></p>
      <input id="keyFile" type="file" accept=".json,application/json" hidden>
      <small>Der Token bleibt im Browserspeicher dieses Ger\xE4ts. Nur auf vertrauensw\xFCrdigen Ger\xE4ten verwenden.</small>
      ${u.key?'<button id="removeKey" class="danger">Zugang von diesem Ger\xE4t entfernen</button>':""}
    </div>`,"Argos \xB7 "+(a?"Technik":o?"Assistenz":"Main")),Ft("#chooseKey").onclick=()=>Ft("#keyFile").click(),Ft("#keyFile").onchange=X=>{let B=X.target.files[0];X.target.value="",B&&Z(B)},u.key&&(Ft("#syncTarget").textContent=jn(u.key),l&&(Ft("#actor").value=u.key.user||"",Ft("#userForm").onsubmit=async X=>{X.preventDefault();let B=Ft("#actor").value.trim();if(!Cn(B)){Ft("#syncError").hidden=!1,Ft("#syncError").textContent="Bitte einen Namen oder ein K\xFCrzel mit bis zu 60 Zeichen verwenden.";return}await L(ae=>{ae.key.user=B}),Ft("#dialog").close(),s("Name gespeichert")}),Ft("#syncNow").onclick=M,Ft("#syncPause").onclick=async()=>{await L(X=>{X.paused=!X.paused}),ee()},Ft("#removeKey").onclick=async()=>{confirm("Lokalen Zugang entfernen? "+(u.pending.length?"Auch "+u.pending.length+" noch nicht \xFCbertragene \xC4nderungen gehen verloren.":"Die GitHub-Datei bleibt erhalten."))&&(await L(Na),Ft("#dialog").close(),s("Zugang entfernt"))}),C()}return{start:W,show:ee,kick:D,run:M,queue:K,capture:G,active:_,pause:async()=>{_()&&await L(X=>{X.paused=!0})}}}ar();$n();var up=(i,e)=>i&&e-i>90*864e5;function fp(i){return i.back?0:i.sent?2:3}function bu(i){let{id:e,opened:t,sent:n,back:r}=i;return{id:e,opened:t,sent:n,back:r,...i.sources?.length?{sources:i.sources}:{},...i.doneBy?{doneBy:i.doneBy}:{}}}function Wo(i){return i.back?2:i.sent?1:0}function dp(i,e,t=Date.now()){sr(e);let n=Hr(),r=structuredClone(i),s=new Map(r.faults.filter(u=>u.release||u.source).map(u=>[u.source?.id||u.release.id,u])),a=new Map(e.devices.map(u=>[u.id,u])),o=[];for(let u of e.devices){let f=s.get(u.id);if(f&&(u.n!==f.n||u.d!==f.d||u.day!==f.day))throw Error("Widerspr\xFCchliche Ger\xE4temeldung. Bitte Daten pr\xFCfen.");f||(f={id:vn(),n:u.n,d:u.d,day:u.day,at:u.source?.at||u.reported,name:"",student:"",captured:!0,text:u.source?Da(u.source):Zn[u.code],external:!0},r.faults.push(f),s.set(u.id,f)),u.source&&!f.source&&(f.source=u.source),u.reported&&(!f.release||f.release.reported!==u.reported||f.release.code!==u.code)&&(f.release={id:u.id,reported:u.reported,code:u.code}),u.done&&!f.fix&&(f.fix={day:u.fixedDay,at:u.done,text:"Reparatur \xFCber GitHub best\xE4tigt",external:!0}),u.doneBy&&(f.fix.doneBy=u.doneBy)}for(let[u,f]of s){let d=a.get(u),p=d?.done||f.fix?.at||0;up(p,t)&&(!d||d.done)||n.devices.push({id:u,n:f.n,d:f.d,day:f.day,reported:f.release?.reported||0,code:f.release?.code??f.source.code,done:p,fixedDay:d?.fixedDay||f.fix?.day||"",...f.source?{source:f.source}:{},...f.fix?.doneBy?{doneBy:f.fix.doneBy}:{}})}let l=new Map(r.tools.map(u=>[Pe(u.number),u])),c=new Map(e.tools.map(u=>[Pe(u.number),u]));for(let[u,f]of c){let d=l.get(u);d||(d={id:vn(),number:f.number,status:0,student:"",notes:""},l.set(u,d),r.tools.push(d));let p=d.service,g=p?.id===f.id,x=d.student,m=new Set((p?.sources||[]).map(S=>S.id)),h=(f.sources||[]).filter(S=>!m.has(S.id));for(let S of h)At(r,"Defekt erfasst \xB7 "+S.by+" \xB7 Nr. "+d.number+" \xB7 "+Da(S),{tool:d.id,previous:x,at:S.at});if(p&&!g&&!p.back&&!f.back){let S=Wo(p)>Wo(f)?p:f;f.sent&&!p.sent&&At(r,"GitHub \xB7 Nr. "+d.number+" \xB7 Zur Reparatur abgegeben ("+rr(f.sent)+")",{tool:d.id,at:f.sent}),d.service={...bu(S),sources:[...p.sources||[],...h]},d.status=fp(d.service),d.student="";continue}if(!(p&&!g&&(p.opened>f.opened||p.opened===f.opened&&p.id>f.id))){if(g&&Wo(p)>=Wo(f)){h.length&&(p.sources??=[]).push(...h),f.doneBy&&!p.doneBy&&(p.doneBy=f.doneBy,At(r,"GitHub \xB7 Nr. "+d.number+" \xB7 Reparatur best\xE4tigt \xB7 "+f.doneBy,{tool:d.id,at:f.back}));continue}!g&&!f.sources?.length&&At(r,"GitHub \xB7 Nr. "+d.number+" \xB7 Defekt",{tool:d.id,previous:x,at:f.opened}),f.sent&&(!g||!p.sent)&&At(r,"GitHub \xB7 Nr. "+d.number+" \xB7 Zur Reparatur abgegeben ("+rr(f.sent)+")",{tool:d.id,at:f.sent}),f.back&&At(r,"GitHub \xB7 Nr. "+d.number+" \xB7 Zur\xFCck im Lager ("+rr(f.back)+")"+(f.doneBy?" \xB7 "+f.doneBy:""),{tool:d.id,at:f.back}),f.back&&d.status===1&&!g||(d.student="",d.status=fp(f)),d.service=bu(f),g&&m.size&&(d.service.sources=[...p.sources,...h])}}for(let u of r.tools){if(!u.service&&u.status>=2){let d=r.events.filter(p=>p.tool===u.id).at(-1)?.at||t;u.service={id:vn(),opened:d,sent:u.status===2?d:0,back:0}}if(!u.service)continue;if(!Ss(u.number)){o.push(u.number);continue}let f=c.get(Pe(u.number));up(u.service.back,t)&&(!f||f.back)||n.tools.push({number:u.number,...bu(u.service)})}for(let u of["devices","tools"])n[u].sort((f,d)=>f.id.localeCompare(d.id));return{course:r,snapshot:sr(n),skipped:o}}ar();Bn();$n();var Ua={geraete:"Ger\xE4te und Defekte",profile:"Studenten und Ergebnisse",bedienung:"Pl\xE4tze und Entw\xFCrfe \xF6ffnen"},qo=(i,e=0,t=30)=>({gesamt:i.length,eintraege:i.slice(e,e+t),weiterAb:e+t<i.length?e+t:null}),Xr=(i,e)=>i.filter(e).length,As=(i,e)=>{if(!i[e])throw Error("Keine Freigabe f\xFCr \u201E"+Ua[e]+"\u201C.")};function Tu(i,e,t,n={},r){let s=i.students.filter(l=>!l.archived),a=l=>n.platz==null||n.platz===l,o=(l,c)=>Pe(l).includes(Pe(c));switch(t){case"argos_uebersicht":return{plaetze:63,besetzt:Xr(s,l=>l.seat),studenten:s.length,winkelstuecke:Object.fromEntries(Rn.map((l,c)=>[l,Xr(i.tools,u=>u.status===c)])),defekte:{offen:Xr(i.faults,l=>!l.fix),repariert:Xr(i.faults,l=>l.fix)},abgaben:i.tasks.length,straftestate:{rot:Xr(i.penalties,l=>l.color==="red"),gelb:Xr(i.penalties,l=>l.color==="yellow")}};case"argos_statistik":return qo(i.tasks.filter(l=>o(l.title,n.titel)).map(l=>{let c=La(l,i.students.filter(u=>!u.archived||l.results[u.id]));return{id:l.id,titel:l.title,datum:l.day,typ:Vr[l.kind],maximum:l.max,grenze:l.pass,bewertet:c.n,offen:c.missing,bestanden:c.ok,nichtBestanden:c.failed,quoteProzent:c.rate,mittel:c.mean,median:c.median,min:c.min,max:c.max,standardabweichung:c.sd}}),n.offset);case"argos_plaetze":return As(e,"geraete"),en.filter(a).map(l=>({platz:l,belegt:!!i.names[l],phantom:i.serials[l]?.[1]||"",knieanlasser:i.serials[l]?.[7]||"",offeneDefekte:Xr(i.faults,c=>c.n===l&&!c.fix)}));case"argos_defekte":return As(e,"geraete"),qo(i.faults.filter(l=>a(l.n)&&(n.status==="alle"||n.status==="repariert"==!!l.fix)).sort((l,c)=>c.day.localeCompare(l.day)||c.at-l.at).map(l=>({id:l.id,platz:l.n,geraet:Vt[l.d],datum:l.day,text:l.text,repariert:l.fix?.day||null})),n.offset,12);case"argos_winkelstuecke":return As(e,"geraete"),qo(i.tools.filter(l=>o(l.number,n.nummer)).map(l=>({nummer:l.number,status:Rn[l.status],platz:st(i,l.student)?.seat||null})),n.offset);case"argos_studenten":{As(e,"profile");let l=s.filter(c=>o(c.name,n.name)&&a(c.seat));return qo(l.map(c=>({name:c.name,platz:c.seat||null,...l.length===1?{ergebnisse:i.tasks.map(u=>({titel:u.title,ergebnis:Ts(u,u.results[c.id]?.value)})),straftestate:i.penalties.filter(u=>u.student===c.id).map(u=>({datum:u.day,farbe:u.color==="yellow"?"Gelb":"Rot"}))}:{}})),n.offset)}case"argos_platz_zeigen":case"argos_defekt_entwurf":case"argos_reparatur_entwurf":{As(e,"bedienung");let l=n.platz,c=n.geraet,u;if(t==="argos_reparatur_entwurf"){if(As(e,"geraete"),u=i.faults.find(d=>d.id===n.id&&!d.fix),!u)throw Error("Kein passender offener Defekt.");l=u.n,c=u.d}let f=t!=="argos_platz_zeigen";if(!en.includes(l)||f&&(!Number.isInteger(c)||c<1||c>7||typeof(n.text??"")!="string"||(n.text||"").length>1600||!u&&!n.text?.trim()))throw Error("Ung\xFCltiger Entwurf.");return r({n:l,device:f?c:0,fault:u,text:n.text||""}),{platz:l,status:f?"Entwurf ge\xF6ffnet. Noch nicht gespeichert. Nutzer muss in Argos best\xE4tigen.":"Platz ge\xF6ffnet"}}default:throw Error("Unbekannte Argos-Aktion.")}}function pp({modal:i,toast:e,getData:t,ui:n,changed:r}){let s=f=>document.querySelector(f),a,o=async(f,d,p={},g)=>{let x=await fetch(f.base+d,{method:"POST",redirect:"error",referrerPolicy:"no-referrer",credentials:"omit",headers:{"Content-Type":"application/json",Authorization:"Bearer "+f.token},body:JSON.stringify(p),keepalive:d==="/close",signal:g});if(!x.ok)throw Error("Verbindung abgelehnt.");return x.json()};function l(f="Codex getrennt",d=!0){if(!a)return;let p=a;a=null,clearTimeout(p.timer),p.abort.abort(),d&&o(p,"/close").catch(()=>{}),r(),s("#mcpDisconnect")&&s("#dialog").open&&s("#dialog").close(),s("#mcpMenu")&&(s("#mcpMenu span").textContent="Codex verbinden"),f&&e(f)}window.addEventListener("pagehide",()=>l("")),document.addEventListener("visibilitychange",()=>{a&&Date.now()>=a.until&&l("Codex-Sitzung abgelaufen")});async function c(f){try{for(;a===f;){let d=await o(f,"/poll",{},f.abort.signal);if(a!==f)return;if(Date.now()>=f.until)return l("Codex-Sitzung abgelaufen");if(d.disconnected)return l("Codex-Verbindung beendet",!1);if(!d.id)continue;let p={id:d.id};try{let g=t();if(!g)throw Error("Kursdaten vor\xFCbergehend nicht verf\xFCgbar.");if(p.result=Tu(g,f.enabled,d.name,d.args,n),JSON.stringify(p).length>11e4)throw Error("Zu viele Eintr\xE4ge f\xFCr eine Antwort.");f.calls++,s("#mcpCount")&&(s("#mcpCount").textContent=f.calls)}catch(g){delete p.result,p.error=g.message}await o(f,"/reply",p,f.abort.signal)}}catch{a===f&&l("Codex-Verbindung beendet",!1)}}function u(){if(a){let g=new Date(a.until).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});i("Codex verbunden",`<div class="stack"><div class="dataset"><h3>Aktiv bis ${g} Uhr</h3>
        <p>\xDCbersicht und Statistik${Object.keys(Ua).filter(x=>a.enabled[x]).map(x=>" \xB7 "+Ua[x]).join("")}</p>
        <p><b id="mcpCount">${a.calls}</b> Anfragen beantwortet</p></div>
        <p>F\xFCr andere Freigaben trennen und mit einem neuen Code verbinden.</p>
        <button id="mcpDisconnect" class="danger">Verbindung trennen</button></div>`,"Argos \xB7 MCP"),s("#mcpDisconnect").onclick=()=>l();return}i("Codex verbinden",`<form id="mcpForm" class="stack">
      <p>Bitte Codex auf diesem Rechner um einen Argos-Code f\xFCr <b id="mcpSite"></b>. Gib nur einen Code aus deinem eigenen Chat ein.</p>
      <label class="field">Einmalcode<input id="mcpCode" required maxlength="40" placeholder="Code aus Codex einf\xFCgen" autocomplete="off" spellcheck="false"></label>
      <div class="section stack"><div><h3>Freigaben f\xFCr 30 Minuten</h3>
      <p>\xDCbersicht und Abgabestatistik mit Titeln sind enthalten. Weitere Zugriffe sind optional.</p></div>
      ${Object.entries(Ua).map(([g,x],m)=>`<label class="mcpScope"><input type="checkbox" id="allow_${g}"><span>${x}<small>${["Pl\xE4tze, Seriennummern, Winkelst\xFCcke und Defekttexte","Namen, Pl\xE4tze, Bewertungen und Straftestate ohne Notizen","Platz anzeigen, Defekt oder Reparatur vorbereiten. Du speicherst selbst."][m]}</small></span></label>`).join("")}</div>
      <p>Antworten gelangen in deinen Codex-Chat und k\xF6nnen vom Modell verarbeitet werden. Fotos und Matrikelnummern werden nicht als Profilfelder \xFCbertragen.</p>
      <p class="formError" id="mcpError" role="alert" hidden></p>
      <button class="primary" id="mcpPair">Verbinden</button></form>`,"Argos \xB7 MCP"),s("#mcpSite").textContent=location.origin+location.pathname;let f=s("#mcpForm"),d=s("#mcpError"),p=s("#mcpPair");f.onsubmit=async g=>{if(g.preventDefault(),a||p.disabled)return;let x=s("#mcpCode").value.trim().match(/^(\d{4,5})-([\w-]{22})$/);if(d.hidden=!1,!x||+x[1]<1024||+x[1]>65535){d.textContent="Bitte den vollst\xE4ndigen Code aus Codex einf\xFCgen.";return}d.hidden=!0;let m=Object.fromEntries(Object.keys(Ua).map(y=>[y,s("#allow_"+y).checked])),h={enabled:m,base:"http://127.0.0.1:"+Number(x[1]),token:x[2],abort:new AbortController,calls:0},S=setTimeout(()=>h.abort.abort(),15e3);for(let y of f.elements)y.disabled=!0;try{let y=await o(h,"/pair",m,h.abort.signal);if(!/^[\w-]{43}$/.test(y.token))throw Error();if(h.token=y.token,!f.isConnected||!s("#dialog").open||a){o(h,"/close").catch(()=>{});return}a=h,h.until=Date.now()+18e5,h.timer=setTimeout(()=>l("Codex-Sitzung abgelaufen"),18e5),r(),s("#dialog").close(),f.reset(),e("Codex f\xFCr 30 Minuten verbunden"),c(h)}catch{d.hidden=!1,d.textContent="Verbindung fehlgeschlagen. Webadresse, Code und lokalen Netzwerkzugriff pr\xFCfen. Bei Bedarf einen neuen Code anfordern.";for(let y of f.elements)y.disabled=!1}finally{clearTimeout(S)}}}return{show:u,stop:l,active:()=>!!a}}Bn();$n();var Ba=(i,e,t)=>({type:"integer",minimum:i,maximum:e,description:t}),lr=(i,e=100)=>({type:"string",minLength:1,maxLength:e,description:i}),qr=(i,...e)=>({type:"string",enum:e,description:i}),Iu={...lr("Kalendertag im Format JJJJ-MM-TT, h\xF6chstens heute",10),format:"date"},Es=Ba(1,63,"Platznummer"),Au=Ba(1,7,Vt.slice(1).map((i,e)=>e+1+" "+i).join(", ")),Oa=Ba(0,1e6,"Startindex f\xFCr weitere Ergebnisse, sonst 0"),gp={from:Iu,to:Iu},Eu=lr("Exakter Titel oder ID aus argos_analyze_results"),mp={...gp,minCount:Ba(1,1e6,"Mindestzahl an Defektmeldungen je Platz im Zeitraum")},pi=i=>{throw Error(i)};function $x(i,e){(!e||typeof e!="object"||Array.isArray(e)||i.required.some(t=>!Object.hasOwn(e,t)))&&pi("Bitte alle Pflichtfelder angeben.");for(let[t,n]of Object.entries(e)){Object.hasOwn(i.properties,t)||pi("Unbekannter Parameter.");let r=i.properties[t];(r.enum&&!r.enum.includes(n)||(r.type==="integer"?!Number.isInteger(n)||n<r.minimum||n>r.maximum:typeof n!="string"||!n.trim()||n.length>r.maxLength))&&pi("Ung\xFCltiger Wert f\xFCr "+t+"."),r.format==="date"&&(!/^\d{4}-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))||new Date(n).toISOString().slice(0,10)!==n||n>Mt())&&pi("Bitte ein g\xFCltiges Datum bis heute angeben.")}e.from&&e.to&&e.from>e.to&&pi("Der Beginn muss vor oder am Ende des Zeitraums liegen.")}function Cu(i,e){let t=i.tasks.filter(n=>n.id===e||Pe(n.title)===Pe(e));return t.length!==1&&pi("Abgabe fehlt oder ist mehrdeutig. Bitte ID aus argos_analyze_results verwenden."),t[0]}function Ru(i,e){let t=i.faults.filter(r=>(!e.from||r.day>=e.from)&&(!e.to||r.day<=e.to)&&(!e.seat||e.seat===r.n)&&(!e.device||e.device===r.d)),n=Array(64).fill(0);for(let r of t)n[r.n]++;return t.filter(r=>n[r.n]>=(e.minCount||1))}function jx(i,e){let t=[],n=(o,l,c,u,f,d=!0)=>{let p={type:"object",properties:c,required:u,additionalProperties:!1};t.push({name:"argos_"+o,description:l,inputSchema:p,annotations:{readOnlyHint:d,untrustedContentHint:!0},run(g,x){return $x(p,x),f(g,x)}})},r=(o,l,c)=>Tu(o,l.endsWith("_entwurf")?{...i,bedienung:i.entwurf}:i,"argos_"+l,c,e),s=(o,l)=>r(o,"statistik",l);n("get_overview","Kurs\xFCbersicht mit Summen zu Belegung, Ger\xE4ten, Abgaben, Defekten und Straftestaten.",{},[],o=>r(o,"uebersicht")),n("analyze_results","Statistik f\xFCr Abgaben und Testate einschlie\xDFlich IDs. Optional nach Titel filtern.",{title:lr("Teil des Titels"),offset:Oa},[],(o,l)=>s(o,{titel:l.title,offset:l.offset})),n("compare_tasks","Vergleicht zwei Abgaben anhand ihrer Bewertungen und Bestehensquoten in Prozentpunkten.",{first:Eu,second:Eu},["first","second"],(o,l)=>{let c=[Cu(o,l.first),Cu(o,l.second)];c[0]===c[1]&&pi("Zwei verschiedene Abgaben ausw\xE4hlen.");let[u,f]=s({...o,tasks:c},{}).eintraege;return{first:u,second:f,differenzProzentpunkte:u.quoteProzent==null||f.quoteProzent==null?null:f.quoteProzent-u.quoteProzent}}),i.geraete&&(n("list_seats","Belegung, Ger\xE4tenummern und offene Defekte je Arbeitsplatz.",{seat:Es},[],(o,l)=>({plaetze:r(o,"plaetze",{platz:l.seat})})),n("list_handpieces","Winkelst\xFCcke mit Status und aktuellem Platz suchen.",{number:lr("Teil der Winkelst\xFCcknummer"),offset:Oa},[],(o,l)=>r(o,"winkelstuecke",{nummer:l.number,offset:l.offset})),n("get_faults","Defekte nach Meldedatum und aktuellem Status suchen. Standard offen. Mindestzahl bezieht sich auf alle Meldungen im Zeitraum.",{seat:Es,device:Au,...mp,status:qr("Aktueller Status","offen","repariert","alle"),offset:Oa},[],(o,l)=>r({...o,faults:Ru(o,l)},"defekte",{status:l.status,offset:l.offset})),n("get_device_history","Defekte und Reparaturdaten eines Ger\xE4ts am Platz, auch abgeschlossene F\xE4lle.",{seat:Es,device:Au,offset:Oa},["seat","device"],(o,l)=>r({...o,faults:Ru(o,l)},"defekte",{status:"alle",offset:l.offset}))),i.profile&&n("list_students","Aktive Studenten mit Namen und Platz suchen. Bei einem Treffer auch Ergebnisse und Straftestate ohne Notizen.",{seat:Es,name:lr("Teil des Namens"),offset:Oa},[],(o,l)=>r(o,"studenten",{platz:l.seat,name:l.name,offset:l.offset}));let a=(...o)=>{n(...o,!1)};return i.bedienung&&(a("focus_seat","Im Saal einen Arbeitsplatz \xF6ffnen.",{seat:Es},["seat"],(o,l)=>r(o,"platz_zeigen",{platz:l.seat})),a("set_view","Zur Saal\xFCbersicht, zum Grundriss oder in den Innenraum wechseln und Overlays schlie\xDFen.",{view:qr("Kameraperspektive","raum","plan","innen")},["view"],(o,l)=>e({action:"view",...l})),i.geraete&&(a("set_timeline","Defekte und Reparaturen bis zum Ende eines Tages im Saal zeigen.",{date:Iu},["date"],(o,l)=>e({action:"timeline",to:l.date})),a("show_heatmap","Defekt-Heatmap im Grundriss. Optional nach Meldedatum und Anzahl pro Platz filtern. Standard kumulativ bis heute.",{...mp,mode:qr("Darstellung","cumulative","cooldown"),days:{...Ba(7,90,"Cooldown nach Reparatur in Tagen"),enum:[7,14,30,60,90]}},[],(o,l)=>{l.days&&l.mode!=="cooldown"&&pi("Cooldown und g\xFCltige Tageszahl ausw\xE4hlen.");let c=Ru(o,l);return c.length||pi("Keine passenden Meldungen. Ansicht unver\xE4ndert."),e({action:"heat",...l,ids:c.map(u=>u.id)})}),a("create_report","PDF-Defektbericht f\xFCr einen Zeitraum vorbereiten. Download durch den Benutzer.",{...gp,status:qr("Auswahl","offen","alle")},[],(o,l)=>e({action:"pdf",...l}))),i.profile&&a("show_results_map","Heatmap einer Abgabe oder der Straftestate im Grundriss \xF6ffnen.",{type:qr("Inhalt","abgabe","straftestate"),task:Eu,basis:qr("Sitzordnung","damals","aktuell"),color:qr("Straftestate","all","yellow","red")},["type"],(o,l)=>{let c=l.type==="straftestate";return(c?l.task:!l.task||l.color)&&pi("Abgabe mit Titel oder Straftestate mit optionaler Farbe ausw\xE4hlen."),e({action:"results",id:c?null:Cu(o,l.task).id,historical:l.basis!=="aktuell",color:l.color||"all"})})),i.entwurf&&(a("prepare_changes","Defektmeldung als Entwurf \xF6ffnen. Der Benutzer pr\xFCft und speichert selbst.",{seat:Es,device:Au,text:lr("Beschreibung des Defekts",1600)},["seat","device","text"],(o,l)=>r(o,"defekt_entwurf",{platz:l.seat,geraet:l.device,text:l.text})),i.geraete&&a("prepare_repair","Reparaturentwurf zu einem offenen Defekt vorbereiten. Speichern durch den Nutzer.",{id:lr("ID aus argos_get_faults"),text:lr("Reparaturnotiz",1600)},["id"],(o,l)=>r(o,"reparatur_entwurf",l))),t}function Jx(i,e){for(let t of[i,e])try{if(typeof t?.modelContext?.registerTool=="function")return t.modelContext}catch{}return null}async function Qx(i,e,{signal:t,getData:n,allowed:r,onCall:s}){let a=[],o=()=>{for(let l of a.splice(0))try{i.unregisterTool?.(l)}catch{}};t.addEventListener("abort",o,{once:!0});for(let{run:l,...c}of e){if(t.aborted)break;await i.registerTool({...c,async execute(u={},f){if(t.aborted||!r()||f?.signal?.aborted)return{error:"Keine aktive WebMCP-Freigabe."};try{let d=n();if(!d)return{error:"Die Kursdaten sind momentan nicht verf\xFCgbar."};let p=l(d,u);return JSON.stringify(p).length>11e4?{error:"Zu viele Ergebnisse. Bitte die Suche eingrenzen."}:(s(c.name),p)}catch(d){return{error:d.message||"Anfrage fehlgeschlagen."}}}},{signal:t}),a.push(c.name),t.aborted&&o()}}var Pu=[["geraete","Ger\xE4te und Defekte","Seriennummern, Winkelst\xFCcke, Pl\xE4tze und Defekttexte"],["profile","Studenten und Ergebnisse","Namen, Pl\xE4tze, Bewertungen und Straftestate ohne Notizen"],["bedienung","Saal steuern","Kamera, Zeitachse, Heatmaps und Berichtsvorschau je nach Datenfreigabe"],["entwurf","Entw\xFCrfe vorbereiten","Defektmeldung oder Reparatur \xF6ffnen. Du pr\xFCfst und speicherst selbst."]];function xp({getData:i,ui:e,modal:t,toast:n,changed:r,local:s}){let a=p=>document.querySelector(p),o=Jx(document,navigator),l,c=()=>l?.ready?"Aktiv":o?"Verf\xFCgbar":"Nicht verf\xFCgbar";function u(p="WebMCP deaktiviert"){if(!l)return;let g=l;l=null,clearTimeout(g.timer),g.abort.abort(),a("#webStop")&&a("#dialog").open&&a("#dialog").close(),r(),p&&n(p)}window.addEventListener("pagehide",()=>u("")),document.addEventListener("visibilitychange",()=>{l&&Date.now()>=l.until&&u("WebMCP-Freigabe abgelaufen")});let f=()=>!!l?.ready;function d(){if(!o){t("WebMCP nicht verf\xFCgbar",`<div class="stack"><p>Dieser Browser stellt in diesem Fenster keine WebMCP-Schnittstelle bereit. \xD6ffne Argos in einem Browser mit aktiviertem WebMCP und einem kompatiblen Agenten.</p>
        <p>Der lokale MCP-Server funktioniert auch ohne WebMCP. Seine Verbindung ben\xF6tigt einen Einmalcode.</p>
        <button id="webFallback" class="primary">Lokales MCP \xF6ffnen</button></div>`,"KI-Integration"),a("#webFallback").onclick=s;return}if(l?.ready){let m=l,h=new Date(m.until).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});t("WebMCP aktiv",`<div class="stack"><div class="dataset"><h3>Freigegeben bis ${h} Uhr</h3>
        <p>\xDCbersicht und Statistik${Pu.filter(([S])=>m.grants[S]).map(([,S])=>" \xB7 "+S).join("")}</p>
        <p id="webCalls"></p></div><details class="webTools"><summary>${m.tools.length} Werkzeuge</summary>${m.tools.map(S=>"<code>"+S.name+"</code>").join("")}</details>
        <p>Die Freigabe gilt f\xFCr dieses Fenster. F\xFCr andere Freigaben WebMCP beenden und neu aktivieren.</p>
        <button id="webStop" class="danger">WebMCP beenden</button></div>`,"KI-Integration"),a("#webCalls").textContent=m.log,a("#webStop").onclick=()=>u();return}t("WebMCP aktivieren",`<form id="webForm" class="stack">
      <p>Ein kompatibler Browser-Agent kann in diesem Fenster direkt mit Argos arbeiten. Daf\xFCr ist kein lokaler MCP-Server erforderlich.</p>
      <div class="section stack"><div><h3>Freigaben f\xFCr 30 Minuten</h3>
      <p>Kurs\xFCbersicht und Statistik mit Abgabetiteln sind enthalten. W\xE4hle weitere Funktionen bei Bedarf.</p></div>
      ${Pu.map(([m,h,S])=>`<label class="mcpScope"><input type="checkbox" name="${m}"><span>${h}<small>${S}</small></span></label>`).join("")}</div>
      <p>Die Freigabe ist nicht auf Codex beschr\xE4nkt. Agenten mit Zugriff auf diese Seite k\xF6nnen Antworten an ihren KI-Dienst weitergeben. Profilbilder und Matrikelnummern werden nicht als Felder ausgegeben.</p>
      <p id="webError" class="formError" role="alert" hidden></p>
      <button class="primary" id="webStart">WebMCP aktivieren</button></form>`,"KI-Integration");let p=a("#webForm"),g=a("#webError"),x=()=>{l?.form===p&&!l.ready&&u("")};a("#dialog").addEventListener("close",x,{once:!0}),p.onsubmit=async m=>{if(m.preventDefault(),l)return;let h=Object.fromEntries(Pu.map(([_])=>[_,p.elements[_].checked])),S=jx(h,e),y=l={abort:new AbortController,until:Date.now()+18e5,form:p,grants:h,tools:S,calls:0,log:"Noch keine Anfragen"};y.timer=setTimeout(()=>u("WebMCP-Freigabe abgelaufen"),18e5);for(let _ of p.elements)_.disabled=!0;try{if(await Qx(o,S,{signal:y.abort.signal,getData:i,allowed:()=>l===y&&y.ready&&Date.now()<y.until,onCall(_){y.log=++y.calls+" Aufrufe \xB7 zuletzt "+_,a("#webCalls")&&(a("#webCalls").textContent=y.log)}}),l!==y)return;if(!p.isConnected||!a("#dialog").open)return u("");y.ready=!0,delete y.form,r(),a("#dialog").close(),n("WebMCP aktiv \xB7 "+S.length+" Werkzeuge freigegeben")}catch{if(l!==y)return;u(""),g.textContent="Der Browser konnte die Werkzeuge nicht freigeben. Bitte Seite neu laden oder lokales MCP verwenden.",g.hidden=!1;for(let _ of p.elements)_.disabled=!1}}}return{active:f,status:c,show:d,stop:u}}$n();Bn();var cr={matric:["Matrikelnummer","matrikel","matrikelnr","matrnr","matnr","matrikelno","studentid"],name:["Name","student","studentenname","studierende","studierender","fullname","vorundnachname","nachnamevorname"],first:["Vorname","firstname"],last:["Nachname","familienname","lastname"],notes:["Notiz","notizen","bemerkung","kommentar","notes"]},za={students:{name:cr.name,first:cr.first,last:cr.last,matric:cr.matric,seat:["Platz","platznummer","platznr","sitzplatz","sitzplatznummer","arbeitsplatz","seat","arbeitsplatznummer"],photo:["Foto","bild","profilfoto","dateiname","photo","foto dateiname","bilddatei","profilbild","passbild"],notes:cr.notes},tools:{number:["Winkelst\xFCcknummer","nummer","winkelstuck","winkelstucknr","nr","wsnr","inventarnummer","seriennummer","geratenummer","wsnummer"],status:["Status","zustand","ausgabestatus"],matric:cr.matric,name:cr.name,notes:cr.notes}},_p=i=>String(i??"").trim(),yp=i=>Pe(i).replace(/[^a-z0-9]/g,"");function vp(i,e){let t=[...new Set(i.flatMap(a=>Object.keys(a.cells)))].map(Number).sort((a,o)=>a-o),n=0,r=i[0]?.line||1,s={};for(let a of i.slice(0,30)){let o={};for(let[c,u]of Object.entries(za[e])){let f=t.find(d=>u.some(p=>yp(p)===yp(a.cells[d])));f!=null&&(o[c]=f)}let l=Object.keys(o).length;l>n&&(n=l,r=a.line+1,s=o)}return n||(s[e==="tools"?"number":"name"]=t[0]),{cols:t,start:r,columns:s}}var Xt=i=>{throw Error(i)};function bp(i,e,t,{start:n,columns:r},s=new Map){let a=[],o=[],l=new Set,c=new Set,u=new Set,f=e==="students";(!Number.isInteger(n)||n<1)&&a.push("Erste Datenzeile pr\xFCfen.");let d=Object.values(r).filter(p=>p>=0);if(new Set(d).size!==d.length&&a.push("Jede Spalte darf nur einmal zugeordnet sein."),(f?!["name","first","last","matric"].some(p=>r[p]>=0):!(r.number>=0))&&a.push(f?"Name oder Matrikelnummer ausw\xE4hlen.":"Spalte f\xFCr Winkelst\xFCcknummer ausw\xE4hlen."),a.length)return{errors:a,items:o};for(let{line:p,cells:g}of t){if(p<n||!d.some(m=>_p(g[m]))&&!s.has(p))continue;let x=(m,h=100)=>{let S=g[r[m]];S===!1&&Xt(za[e][m][0]+" enth\xE4lt einen Fehler oder eine Formel.");let y=_p(S);return y.length>h&&Xt(za[e][m][0]+" ist zu lang."),y};try{let m=x("matric"),h=f?[x("first"),x("last")||x("name")].filter(Boolean).join(" "):x("name"),S=x("notes",2e3);h.length>100&&Xt("Name ist zu lang.");let y=m&&i.students.find(A=>Pe(A.matric)===Pe(m)),_=i.students.filter(A=>h&&!A.archived&&Pe(A.name)===Pe(h));if(f){!h&&!m&&Xt("Name oder Matrikelnummer fehlt."),m&&u.has(Pe(m))&&Xt("Matrikelnummer doppelt."),m&&u.add(Pe(m));let A=_.filter(L=>!m||!L.matric);!y&&A.length>1&&Xt("Mehrere Profile mit gleichem Namen. Bitte Matrikelnummer pr\xFCfen.");let C=y||A[0];C?.archived&&Xt("Profil ist archiviert. Bitte zuerst aktivieren."),!C&&!h&&Xt("F\xFCr ein neues Profil fehlt der Name."),C&&l.has(C.id)&&Xt("Profil wird mehrfach ge\xE4ndert.");let I=x("seat"),D=I?Number(I.replace(/^(?:platz|#)\s*/i,"")):C?.seat||0;I&&(!Number.isInteger(D)||D<1||D>63)&&Xt("Platznummer muss zwischen 1 und 63 liegen."),D&&c.has(D)&&Xt("Platz "+D+" doppelt.");let M=s.get(p);!M&&r.photo>=0&&x("photo",300)&&Xt("Passendes Bild fehlt. Fotos ausw\xE4hlen oder Fotospalte abw\xE4hlen.");let b={line:p,old:C,id:C?.id||vn(),name:h||C.name,matric:m||C?.matric||"",photo:M||C?.photo||"",notes:S||C?.notes||"",seat:D};D&&c.add(D),l.add(b.id),b.changed=!C||["name","matric","photo","notes","seat"].some(L=>C[L]!==b[L]),o.push(b)}else{let A=x("number"),C=Pe(x("status"));A||Xt("Winkelst\xFCcknummer fehlt."),u.has(Pe(A))&&Xt("Winkelst\xFCcknummer doppelt."),u.add(Pe(A));let I=i.tools.find(L=>Pe(L.number)===Pe(A)),D=C?["lager","im lager"].includes(C)?0:C==="ausgegeben"?1:["reparatur","in reparatur","zur reparatur abgegeben"].includes(C)?2:C==="defekt"?3:-1:m||h?1:I?.status??0;D<0&&Xt("Unbekannter Status. Bitte \u201EIm Lager\u201C, \u201EAusgegeben\u201C, \u201EDefekt\u201C oder \u201EIn Reparatur\u201C verwenden."),I?.status>=2&&![I.status,I.status===3?2:0].includes(D)&&Xt("Reparaturablauf zuerst abschlie\xDFen."),D!==1&&(h||m)&&Xt("Eine Zuordnung erfordert den Status \u201EAusgegeben\u201C.");let M="";if(D===1){let L=m?y:h?_.length===1?_[0]:null:st(i,I?.student);(!L||L.archived||h&&Pe(h)!==Pe(L.name))&&Xt("Aktives Profil nicht eindeutig. Matrikelnummer und Name pr\xFCfen."),M=L.id}let b={line:p,old:I,id:I?.id||vn(),number:I?.number||A,status:D,student:M,notes:S||I?.notes||""};b.changed=!I||["status","student","notes"].some(L=>I[L]!==b[L]),o.push(b)}}catch(m){a.push("Zeile "+p+" \xB7 "+m.message)}}if(f)for(let p of o){let g=p.seat&&di(i,p.seat);g&&!l.has(g.id)&&a.push("Zeile "+p.line+" \xB7 Platz "+p.seat+" ist bereits belegt. Zuerst freigeben oder den Platzwechsel mit importieren.")}return{items:o,errors:a}}function Sp(i,e,t){t.errors.length&&Xt("Import enth\xE4lt Fehler.");let n=t.items.filter(s=>s.changed);if(e==="tools"){for(let{id:s,number:a,status:o,student:l,notes:c}of n)Wr(i,{id:s,number:a,status:o,student:l,notes:c});return}let r=Mt();for(let s of n){let a=st(i,s.id);a&&a.seat!==s.seat&&Gr(i,a,0,r)}for(let{id:s,name:a,seat:o,photo:l,matric:c,notes:u}of n){let f=st(i,s);if(!f)f={...ws(a),id:s},i.students.push(f),At(i,"Profil per Excel angelegt \xB7 "+a,{student:s});else{let d=[["Name",f.name!==a],["Matrikelnummer",f.matric!==c],["Foto",f.photo!==l],["Notizen",f.notes!==u]].filter(p=>p[1]).map(p=>p[0]);d.length&&At(i,"Excel-Import \xB7 "+d.join(", ")+" ge\xE4ndert",{student:s}),f.seat&&f.name!==a&&(i.assignments.push({n:f.seat,before:f.name,after:a,day:r,at:Date.now()}),i.names[f.seat]=a)}Object.assign(f,{name:a,matric:c,photo:l,notes:u}),Gr(i,f,o,r)}}async function Du(i){let e=await createImageBitmap(i);try{let t=Math.min(e.width,e.height),n=document.createElement("canvas");n.width=n.height=288;let r=n.getContext("2d");return r.fillStyle="white",r.fillRect(0,0,288,288),r.drawImage(e,(e.width-t)/2,(e.height-t)/2,t,t,0,0,288,288),n.toDataURL("image/jpeg",.84)}finally{e.close()}}function Mp(i,e){let t=new Map,n=new TextDecoder,r=(_,A)=>_?[..._.getElementsByTagNameNS("*",A)]:[],s=_=>{let A=i[_];if(!A)return null;let C=n.decode(A);if(/<!DOCTYPE/i.test(C))throw Error("Unerwartete Dokumentdefinition.");return new DOMParser().parseFromString(C,"application/xml")};function a(_){let A=_.slice(0,_.lastIndexOf("/")+1),C=_.slice(A.length),I=new Map;for(let D of r(s(A+"_rels/"+C+".rels"),"Relationship")){let M=D.getAttribute("Target");if(!M||D.getAttribute("TargetMode")==="External")continue;let b=new URL(M,"https://workbook.invalid/"+A);b.origin==="https://workbook.invalid"&&I.set(D.getAttribute("Id"),b.pathname.slice(1).toLowerCase())}return I}let o=(_,A="id")=>_&&[..._.attributes].find(C=>C.localName===A)?.value,l="xl/workbook.xml",c=r(s(l),"sheet")[e],u=a(l).get(o(c))||"xl/worksheets/sheet"+(e+1)+".xml",f=s(u),d=(_,A)=>{if(!_||!A?.startsWith("xl/media/")||!i[A])return;let C=t.get(_)||[];C.push(new Blob([i[A]],{type:"image/"+A.split(".").pop().replace(/^jpg$/,"jpeg")})),t.set(_,C)};for(let _ of r(f,"drawing")){let A=a(u).get(o(_));if(!A)continue;let C=s(A),I=a(A);for(let D of[...r(C,"oneCellAnchor"),...r(C,"twoCellAnchor")]){let M=r(D,"from")[0],b=r(D,"blip")[0],L=r(M,"row")[0]?.textContent;L!=null&&b&&d(+L+1,I.get(o(b,"embed")))}}let p=s("xl/metadata.xml"),g=r(r(p,"valueMetadata")[0],"bk"),x=r(r(p,"futureMetadata").find(_=>_.getAttribute("name")==="XLRICHVALUE"),"rvb"),m=r(s("xl/richdata/rdrichvalue.xml"),"rv"),h="xl/richdata/richvaluerel.xml",S=r(s(h),"rel"),y=a(h);if(g.length)for(let _ of r(f,"c")){if(!_.hasAttribute("vm"))continue;let A=r(g[+_.getAttribute("vm")-1],"rc")[0]?.getAttribute("v"),C=x[A]?.getAttribute("i"),I=r(m[C],"v")[0]?.textContent;d(Number(_.getAttribute("r")?.match(/\d+$/)?.[0]),y.get(o(S[I])))}return t}async function wp(i,e,t,n,r){let{start:s,columns:a}=e,o=new Map,l=[],c=new Set,u=f=>String(f??"").trim().normalize("NFC").toLowerCase();for(let{line:f,cells:d}of i){if(f<s)continue;let p=u(d[a.photo]),g=u(d[a.matric]),x=t.get(f)||[],m=x.length?x:n.filter(S=>{let y=u(S.name),_=y.replace(/\.[^.]+$/,"");return p?y===p||_===p:g&&_===g});if(!m.length)continue;if(m.length>1){l.push("Zeile "+f+" \xB7 Mehrere Fotos passen. Bitte nur ein Bild pro Zeile verwenden.");continue}let h=m[0];try{r.has(h)||r.set(h,Du(h)),o.set(f,await r.get(h)),c.add(h)}catch{l.push("Zeile "+f+" \xB7 Foto konnte nicht gelesen werden.")}}return{pics:o,errors:l,unused:n.filter(f=>!c.has(f))}}$n();Bn();var Et=i=>document.querySelector(i),Tp=i=>i>=26?Tp(Math.floor(i/26)-1)+String.fromCharCode(65+i%26):String.fromCharCode(65+i);function Ap(i,{getData:e,modal:t,commit:n,icon:r,escape:s,done:a}){let o=i==="students",l=o?"Studenten":"Winkelst\xFCcke",c=o?["Name","Matrikelnummer","Platz","Foto","Notiz"]:["Winkelst\xFCcknummer","Status","Matrikelnummer","Notiz"],u=o?"Name oder Vor- und Nachname, optional Matrikelnummer, Platz, Foto und Notiz. Vorhandene Profile werden \xFCber die Matrikelnummer oder einen eindeutigen Namen ohne Nummer erkannt. Leere Felder bleiben unver\xE4ndert.":"Eine Zeile pro Winkelst\xFCck. Die Nummer gen\xFCgt f\xFCr ein neues Ger\xE4t im Lager. Optional sind Status, Matrikelnummer oder Name und Notiz. Bestehende Nummern werden aktualisiert.";t(l+" importieren",'<div class="stack" id="excelImport"><p>'+u+'</p><div class="actions"><button id="pickBook" class="primary">'+r("Sheet")+'Excel-Datei ausw\xE4hlen</button><button id="getTemplate" class="secondary">'+r("Download")+'Vorlage</button></div><input type="file" id="excelBook" accept=".xlsx,.xls" hidden><small id="bookName">.xlsx oder .xls \xB7 Nummern mit f\xFChrenden Nullen als Text speichern.</small>'+(o?'<div class="photoSource"><p>Fotos direkt in der .xlsx-Zeile platzieren oder Bilddateien zus\xE4tzlich ausw\xE4hlen. Als Dateinamen die Matrikelnummer verwenden, z. B. 00123.jpg, oder den Dateinamen in \u201EFoto\u201C eintragen.</p><input type="file" id="excelPhotos" multiple accept="image/jpeg,image/png,image/webp" hidden><div class="row"><button id="addPics" class="secondary">Fotos ausw\xE4hlen</button><small id="picCount"></small></div></div>':"")+'<div id="excelSheet" hidden><label class="field">Tabellenblatt<select id="chooseSheet"></select></label><details id="columnOptions"><summary>Spalten und erste Datenzeile</summary><div id="columnFields" class="mapGrid"></div></details></div><div id="excelPreview" aria-live="polite"></div><button id="confirmExcel" class="primary" hidden>\xDCbernehmen</button></div>',"Excel-Import",!0);let f=Et("#excelImport"),d=Et("#dialog"),p=Et("#excelBook"),g=Et("#chooseSheet"),x=Et("#excelPreview"),m=Et("#confirmExcel"),h=()=>f.isConnected&&d.open,S,y,_,A,C,I=0,D=[],M=new Map;function b(){S?.terminate(),clearTimeout(y),I++}d.addEventListener("close",b,{once:!0});function L(G,Z=!1){m.hidden=!0,x.innerHTML='<p class="'+(Z?"formError":"")+'">'+s(G)+"</p>"}function W(){b(),Et("#excelSheet").hidden=!0,L("Datei nicht lesbar. Bitte eine Excel-Arbeitsmappe ohne Kennwort ausw\xE4hlen.",!0)}Et("#pickBook").onclick=()=>p.click(),Et("#getTemplate").onclick=()=>{let G=new Worker("import-worker.js");G.onerror=()=>{G.terminate(),L("Vorlage konnte nicht erstellt werden.",!0)},G.onmessage=({data:Z})=>{if(G.terminate(),!Z.file){L("Vorlage konnte nicht erstellt werden.",!0);return}or(new Blob([Z.file],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),"Argos_"+l+".xlsx")},G.postMessage({template:c,title:l})},o&&(Et("#addPics").onclick=()=>Et("#excelPhotos").click(),Et("#excelPhotos").onchange=G=>{D=Array.from(G.target.files),G.target.value="",Et("#picCount").textContent=D.length+" ausgew\xE4hlt",_&&K()}),p.onchange=async()=>{let G=p.files[0];if(p.value="",!G)return;b();let Z=I;if(_=null,A=null,M=new Map,Et("#excelSheet").hidden=!0,Et("#bookName").textContent=G.name,!/\.xlsx?$/i.test(G.name)||!G.size||G.size>100*1024*1024)return L("Bitte eine .xlsx- oder .xls-Datei bis 100 MB ausw\xE4hlen.",!0);L("Excel-Datei wird lokal gelesen \u2026");try{let ee=await G.arrayBuffer();if(!h()||Z!==I)return;S=new Worker("import-worker.js"),S.onerror=W,y=setTimeout(W,45e3),S.onmessage=({data:X})=>{if(!h())return b();if(X.error)return W();if(X.sheets)A=X.parts,g.replaceChildren(),X.sheets.forEach((B,ae)=>g.add(new Option(B,ae))),Et("#excelSheet").hidden=!1,g.onchange=()=>{I++,_=null,Et("#columnOptions").hidden=!0,L("Tabellenblatt wird gelesen \u2026"),S.postMessage({index:+g.value})},g.onchange();else if(X.index===+g.value){clearTimeout(y),_=X.rows;try{C=o?Mp(A,X.index):new Map}catch{return L("Eingebettete Bilder konnten nicht gelesen werden.",!0)}let B=vp(_,i);if(!B.cols.length)return L("Dieses Tabellenblatt ist leer.");let ae=_.find(ce=>ce.line===B.start-1);Et("#columnFields").innerHTML='<label class="field">Erste Datenzeile<input type="number" id="dataStart" min="1" value="'+B.start+'"></label>'+Object.entries(za[i]).map(([ce,he])=>'<label class="field">'+he[0]+'<select data-col="'+ce+'"><option value="-1">Keine</option>'+B.cols.map(Re=>'<option value="'+Re+'" '+(B.columns[ce]===Re?"selected":"")+">"+Tp(Re)+" \xB7 "+s(String(ae?.cells[Re]??_[0].cells[Re]??"").slice(0,40))+"</option>").join("")+"</select></label>").join("")+(o?'<label class="row"><input type="checkbox" id="skipPics">Ohne Bilder importieren</label>':""),Et("#columnOptions").hidden=!1,Et("#columnOptions").open=B.start===_[0].line,Et("#columnFields").oninput=K,K()}},S.postMessage({file:ee,photos:o},[ee])}catch{W()}};async function K(){if(!_||!Et("#dataStart"))return;let G=++I,Z=e(),ee={start:+Et("#dataStart").value,columns:{}};for(let pe of f.querySelectorAll("[data-col]"))ee.columns[pe.dataset.col]=+pe.value;let X=o&&Et("#skipPics").checked;X&&(ee.columns.photo=-1),L("Vorschau wird erstellt \u2026");let{pics:B,errors:ae,unused:ce}=o&&!X?await wp(_,ee,C,D,M):{pics:new Map,errors:[],unused:[]};if(!h()||I!==G)return;let he=bp(Z,i,_,ee,B);he.errors.push(...ae);let Re=he.items.filter(pe=>!pe.old).length,Ce=he.items.filter(pe=>pe.changed).length,Ve=pe=>Rn[pe.status]+(pe.student?" \xB7 "+hi(st(Z,pe.student)):"");x.innerHTML="<h3>"+Re+" neu \xB7 "+(Ce-Re)+" ge\xE4ndert \xB7 "+(he.items.length-Ce)+" unver\xE4ndert"+(o?" \xB7 "+B.size+" Fotos":"")+"</h3>"+(ce.length?"<p>"+ce.length+" Fotos ohne Zuordnung \xB7 "+ce.slice(0,4).map(pe=>s(pe.name)).join(", ")+"</p>":"")+(he.errors.length?'<div class="formError">'+he.errors.slice(0,8).map(s).join("<br>")+(he.errors.length>8?"<br>Weitere Fehler vorhanden.":"")+"</div>":"")+(he.items.length?'<div class="preview scroll"><table><thead><tr><th>Zeile</th><th>'+(o?"Student":"Nummer")+"</th><th>"+(o?"Matrikelnummer / Platz":"Status / Zuordnung")+"</th></tr></thead><tbody>"+he.items.map(pe=>"<tr><td>"+pe.line+"</td><td>"+(o&&pe.photo?'<img class="avatar" alt="" src="'+pe.photo+'">':"")+s(o?pe.name:pe.number)+"<small>"+(pe.changed?pe.old?"\xC4ndern":"Neu":"Unver\xE4ndert")+"</small></td><td>"+(o?s(pe.matric||"\u2013")+" \xB7 "+(pe.seat?"Platz "+pe.seat:"Ohne Platz"):s(Ve(pe)))+(pe.old&&pe.changed?"<small>Zuvor "+s(o?pe.old.name+" \xB7 "+(pe.old.matric||"\u2013")+" \xB7 "+(pe.old.seat||"Ohne Platz"):Ve(pe.old))+"</small>":"")+(pe.notes?"<small>"+s(pe.notes)+"</small>":"")+"</td></tr>").join("")+"</tbody></table></div>":"<p>Keine passenden Datenzeilen.</p>"),m.hidden=!1,m.disabled=!!he.errors.length||!Ce,m.textContent=Ce===1?"1 \xC4nderung \xFCbernehmen":Ce+" \xC4nderungen \xFCbernehmen",m.onclick=async()=>{if(!(G!==I||!h()||m.disabled)){if(Z!==e()){K();return}m.disabled=!0,await n(pe=>Sp(pe,i,he),Ce+" Eintr\xE4ge \xFCbernommen")?a():m.disabled=!1}}}}Bn();$n();var Be=i=>document.querySelector(i),Cs=i=>[...document.querySelectorAll(i)],ku=(i,e)=>i.name.localeCompare(e.name,"de",{numeric:!0}),Rs=i=>i.students.filter(e=>!e.archived).sort(ku),Yo=(i,e)=>i.tools.filter(t=>t.student===e),e0=(i,e)=>i.tasks.filter(t=>!e.archived||t.results[e.id]),Ps=(i,e)=>i.students.filter(t=>!t.archived||e.results[t.id]).sort(ku),Ko=(i,...e)=>Pe(i).split(/\s+/).every(t=>e.some(n=>Pe(n).includes(t))),t0=i=>new Date(i).toLocaleString("de-DE",{dateStyle:"short",timeStyle:"short"}),Is=(i,e="")=>i==null?"\u2013":fi(i)+e,Lu=i=>[...i.tasks].reverse().sort((e,t)=>t.day.localeCompare(e.day));function Ep({openExcel:i,getData:e,modal:t,commit:n,icon:r,icons:s,escape:a,query:o,closeSearch:l,select:c,overview:u,alertUser:f,showGrades:d}){let p=":penalties",g="all",x="hall",m="",h="all",S="",y=!1,_=Be("#workspace"),A=(E,R,F="",$="",k="")=>'<button type="button" class="'+$+'" data-do="'+E+'" data-id="'+k+'">'+(F?r(F):"")+a(R)+"</button>",C=(E,R="")=>'<span class="pill '+R+'">'+a(E)+"</span>",I=E=>C(Rn[E.status],["","ok","warn","bad"][E.status]),D=E=>E.photo?'<img class="avatar" alt="" src="'+E.photo+'">':'<span class="avatar">'+a(E.name.split(/\s+/).slice(0,2).map(R=>R[0]).join("").toUpperCase())+"</span>",M=E=>'<div class="identity">'+D(E)+"<div><strong>"+a(E.name)+"</strong><small>"+a(E.matric||"Ohne Matrikelnummer")+"</small></div></div>",b=(E,R,F)=>'<button class="record" data-do="'+E+'" data-id="'+R+'">'+F+r("ChevronRight")+"</button>",L=(E,R,F="")=>'<div class="pageHead"><div><h1>'+a(E)+"</h1><p>"+a(R)+'</p></div><div class="actions">'+F+"</div></div>",W=E=>'<p class="empty">'+a(E)+"</p>",K=(E,R)=>'<label class="field">'+E+R+"</label>",G=(E,R,F="",$="")=>K(R,'<input id="'+E+'" value="'+a(String(F))+'" maxlength="100" '+$+">"),Z=(E,R,F)=>'<option value="'+a(String(E))+'" '+(String(F)===String(E)?"selected":"")+">"+a(R)+"</option>",ee=E=>K("Notizen",'<textarea id="notes" rows="3" maxlength="2000">'+a(E||"")+"</textarea>"),X=E=>Be("#"+E).value.trim(),B=E=>E?ht(E):"Ohne Platz",ae=E=>lt(E.day)+" \xB7 "+Vr[E.kind]+(E.kind==="pass"?"":" \xB7 "+(E.kind==="grade"?"Bestanden bis "+fi(E.pass):"Bestanden ab "+fi(E.pass)+" / "+fi(E.max))),ce=(E,R)=>C(Ts(E,R?.value),R?Vo(E,R.value)?"ok":"bad":""),he=(E,R)=>A(E,R,"ArrowLeft","backLink"),Re=E=>'<section class="sheet"><h2>Protokoll</h2>'+(E.length?[...E].reverse().sort((R,F)=>F.at-R.at).map(R=>'<div class="logline"><small>'+t0(R.at)+"</small><div>"+a(R.text)+"</div></div>").join(""):W("Noch keine Eintr\xE4ge."))+"</section>";function Ce(E,R,F,$="Speichern"){t(E,'<form id="editForm" class="stack">'+R+'<p class="formError" role="alert" hidden></p><div class="actions"><button type="button" id="cancelEdit">Abbrechen</button><button class="primary">'+$+"</button></div></form>","Argos",!0),Be("#cancelEdit").onclick=()=>Be("#dialog").close(),Be("#editForm").onsubmit=async k=>{k.preventDefault();let z=Be(".formError"),w=k.submitter;w&&(w.disabled=!0);try{await F()}catch(U){z.hidden=!1,z.textContent=U.message,z.scrollIntoView({block:"nearest"})}finally{w&&(w.disabled=!1)}}}function Ve(){return x==="penalties"?"Name, Farbe oder Notiz":x==="tools"?"Winkelst\xFCck, Status oder Name":x==="tasks"&&!m?"Abgabe oder Testat suchen":x==="hall"?"Name, Platz- oder Ger\xE4tenummer":"Name oder Matrikelnummer"}function pe(E,R=""){Be("#dialog").open&&Be("#dialog").close(),E!=="hall"&&u(),(E!==x||!R)&&(h="all"),x=E,m=R,o.value="",o.blur(),l(),o.setAttribute("aria-label",Ve()),o.placeholder=Ve(),_.hidden=x==="hall";for(let F of[Be("#view"),Be("#panel")])F.inert=!_.hidden;document.body.classList.toggle("managing",!_.hidden),Cs("[data-page]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.page===(["tasks","penalties"].includes(x)?"students":x)))),ke(),_.scrollTop=0}function ie(E,R,F){return'<button data-do="filter" data-id="'+E+'" aria-pressed="'+(E===h)+'">'+R+" <b>"+F+"</b></button>"}function oe(E){let R=e();if(x==="penalties")return[...R.penalties].sort((k,z)=>z.day.localeCompare(k.day)).filter(k=>{let z=st(R,k.student);return(h==="all"||h===k.color)&&Ko(E,z.name,z.matric,k.note,lt(k.day),k.color==="red"?"rot":"gelb")}).map(k=>({id:k.id,title:st(R,k.student).name,desc:(k.color==="red"?"Rot":"Gelb")+" \xB7 "+lt(k.day)+" \xB7 "+k.note}));if(x==="tools")return R.tools.filter(k=>(h==="all"||h===String(k.status))&&Ko(E,k.number,Rn[k.status],st(R,k.student)?.name,st(R,k.student)?.matric)).sort((k,z)=>+(Pe(z.number)===Pe(E))-+(Pe(k.number)===Pe(E))||k.number.localeCompare(z.number,"de",{numeric:!0})).map(k=>({id:k.id,title:"Nr. "+k.number,desc:st(R,k.student)?.name||Rn[k.status]}));if(x==="tasks"&&!m)return Lu(R).filter(k=>Ko(E,k.title,Vr[k.kind],lt(k.day))).map(k=>({id:k.id,title:k.title,desc:ae(k)}));let F=x==="tasks"?R.tasks.find(k=>k.id===m):null;return(F?Ps(R,F):R.students.filter(k=>m||(h==="archive"?k.archived:!k.archived&&(h!=="free"||!k.seat))).sort(ku)).filter(k=>Ko(E,k.name,k.matric,k.seat&&ht(k.seat),...Yo(R,k.id).map(z=>z.number))).sort((k,z)=>{let w=U=>Pe(E)&&[Pe(U.name),Pe(U.matric)].includes(Pe(E))?1:0;return w(z)-w(k)}).map(k=>({id:k.id,title:k.name,desc:[k.matric,B(k.seat)].filter(Boolean).join(" \xB7 ")}))}function ye(E){if(x==="penalties"){l(),o.blur(),je(E.id);return}x==="tasks"&&m?(o.value="",l(),o.blur(),ke(),ve(m,E.id)):pe(x,E.id)}function ke(){if(x==="hall")return;let E=e();m&&!E[x].some(w=>w.id===m)&&(m="",o.value="",o.placeholder=Ve(),l());let R=oe(o.value.trim()),F=o.value.trim(),$=Rs(E),k='<div class="seg">'+["students","tasks","penalties"].map((w,U)=>'<button data-do="'+w+'" aria-pressed="'+(x===w)+'">'+["Studenten","Abgaben & Testate","Straftestate"][U]+"</button>").join("")+"</div>",z="";if(x==="students"){let w=st(E,m);w?z=Qt(E,w):z=L("Studenten",$.length+" aktiv \xB7 "+$.filter(U=>U.seat).length+" mit Platz",A("import","Excel-Import","Sheet","secondary")+A("newStudent","Student hinzuf\xFCgen","Plus","primary"))+k+'<section class="sheet rosterSheet"><div class="filters">'+ie("all","Aktiv",$.length)+ie("free","Ohne Platz",$.filter(U=>!U.seat).length)+ie("archive","Archiv",E.students.length-$.length)+"</div>"+(R.map(({id:U})=>{let J=st(E,U),le=Yo(E,U),se=e0(E,J);return b("students",U,M(J)+"<span>"+B(J.seat)+"</span><span>"+(le.length?"Nr. "+a(le.map(te=>te.number).join(", ")):"Kein Winkelst\xFCck")+"</span><span>"+se.filter(te=>te.results[U]).length+" / "+se.length+" bewertet</span>")}).join("")||W(F?"Keine passenden Studenten.":h==="all"?"F\xFCge den ersten Studenten hinzu oder importiere die Platzbelegung aus Excel.":"Keine Eintr\xE4ge."))+"</section>"}else if(x==="penalties"){let w=E.penalties.filter(U=>U.color==="yellow").length;z=L("Straftestate",E.penalties.length+" Eintr\xE4ge im Kurs",A("penMap","Heatmap","Flame","secondary")+A("newPenalty","Straftestat eintragen","Plus","primary"))+k+'<section class="sheet"><div class="filters">'+ie("all","Alle",E.penalties.length)+ie("yellow","Gelb",w)+ie("red","Rot",E.penalties.length-w)+"</div>"+(R.map(({id:U})=>Te(E,E.penalties.find(J=>J.id===U),!0)).join("")||W("Keine Straftestate in dieser Auswahl."))+"</section>"}else if(x==="tools"){let w=E.tools.find(U=>U.id===m);if(w){let U=st(E,w.student);z=he("tools","Alle Winkelst\xFCcke")+L("Winkelst\xFCck "+w.number,Rn[w.status],A("editTool","Status & Zuordnung","Pencil","primary",w.id))+'<section class="sheet">'+(w.status>=2?'<div class="repairFlow"><div><b>'+(w.status===3?"1 \xB7 Defekt":"2 \xB7 Zur Reparatur abgegeben")+"</b><p>Defekt \u2192 Reparatur \u2192 Lager</p></div>"+A("serviceStep",w.status===3?"Zur Reparatur abgeben":"Ins Lager legen","Check","primary",w.id)+"</div>":"")+(U?b("students",U.id,M(U)+"<span>"+B(U.seat)+"</span>"):"<p>Keinem Studenten zugewiesen.</p>")+(w.notes?'<p class="memo">'+a(w.notes)+"</p>":"")+"</section>"+Re(E.events.filter(J=>J.tool===w.id))}else z=L("Winkelst\xFCcke",E.tools.length+" im Bestand",A("import","Excel-Import","Sheet","secondary")+A("newTool","Winkelst\xFCck hinzuf\xFCgen","Plus","primary"))+'<section class="sheet"><div class="filters">'+ie("all","Alle",E.tools.length)+Rn.map((U,J)=>ie(String(J),U,E.tools.filter(le=>le.status===J).length)).join("")+"</div>"+(R.map(({id:U})=>{let J=E.tools.find(se=>se.id===U),le=st(E,J.student);return'<div class="toolLine">'+b("tools",U,"<strong>Nr. "+a(J.number)+"</strong>"+I(J)+"<span>"+a(le?hi(le):"\u2014")+"</span>")+A("editTool","\xC4ndern","Pencil","secondary",U)+"</div>"}).join("")||W(F?"Kein passendes Winkelst\xFCck.":"Keine Winkelst\xFCcke in dieser Auswahl."))+"</section>"}else{let w=E.tasks.find(U=>U.id===m);w?z=It(E,w,R):z=L("Abgaben & Testate","F\xFCr alle aktiven Studenten",A("newTask","Abgabe anlegen","Plus","primary"))+k+'<section class="sheet">'+(R.map(({id:U})=>{let J=E.tasks.find(te=>te.id===U),le=Ps(E,J).length,se=Object.keys(J.results).length;return b("tasks",U,"<div><strong>"+a(J.title)+"</strong><small>"+ae(J)+'</small></div><div class="progress"><span style="width:'+100*se/(le||1)+'%"></span></div><span>'+se+" / "+le+" bewertet</span>")}).join("")||W(F?"Keine passenden Abgaben.":"Lege eine Abgabe oder ein Testat f\xFCr den Kurs an."))+"</section>"}_.innerHTML='<div class="content">'+z+"</div>",s()}function Te(E,R,F){let $=st(E,R.student);return b("editPenalty",R.id,"<div>"+(F?"<strong>"+a(hi($))+"</strong>":"")+"<small>"+lt(R.day)+" \xB7 "+B(R.seat)+'</small><p class="penaltyNote">'+a(R.note)+"</p></div>"+C(R.color==="red"?"Rot":"Gelb",R.color==="red"?"bad":"yellow"))}function je(E,R){let F=e(),$=F.penalties.find(w=>w.id===E),k=st(F,$?.student||R);if(!k&&!Rs(F).length)return f("Lege zuerst ein aktives Profil an.");let z=k?M(k):K("Student",'<select id="penStudent" required>'+Z("","Profil w\xE4hlen","")+Rs(F).map(w=>Z(w.id,hi(w)+" \xB7 "+B(w.seat),"")).join("")+"</select>");Ce($?"Straftestat bearbeiten":"Straftestat eintragen",z+'<fieldset class="penColors"><legend>Farbe</legend>'+[["yellow","Gelb"],["red","Rot"]].map(([w,U])=>'<label class="'+w+'"><input type="radio" name="penColor" value="'+w+'" '+(($?.color||"yellow")===w?"checked":"")+">"+U+"</label>").join("")+'</fieldset><div class="pair">'+G("penDay","Datum",$?.day||Mt(),'type="date" min="1900-01-01" max="'+Mt()+'" required')+K("Platz beim Eintrag",'<select id="penSeat">'+[0,...en].map(w=>Z(w,B(w),$?.seat??k?.seat??0)).join("")+"</select>")+"</div>"+K("Notiz",'<textarea id="penNote" maxlength="1000" required rows="3">'+a($?.note||"")+"</textarea>")+($?'<button type="button" class="danger" id="removePenalty">Straftestat zur\xFCcknehmen</button>':""),async()=>{let w=X("penNote");if(!w)throw Error("Bitte gib eine Notiz ein.");let U={id:$?.id||vn(),student:k?.id||X("penStudent"),seat:+X("penSeat"),day:X("penDay"),color:Be('[name="penColor"]:checked').value,note:w};await n(J=>yu(J,U),"Straftestat gespeichert")}),k||(Be("#penStudent").onchange=()=>{Be("#penSeat").value=st(F,X("penStudent"))?.seat||0}),$&&(Be("#removePenalty").onclick=()=>{t("Straftestat zur\xFCcknehmen?",'<div class="stack"><p>Der Eintrag verschwindet aus der Liste und der Heatmap. Die R\xFCcknahme bleibt im Profilprotokoll sichtbar.</p><div class="actions"><button id="keepEntry">Abbrechen</button><button class="danger" id="confirmRemove">Zur\xFCcknehmen</button></div></div>',a(hi(k))),Be("#keepEntry").onclick=()=>je(E),Be("#confirmRemove").onclick=()=>n(w=>yu(w,$,!0),"Straftestat zur\xFCckgenommen")})}function Qt(E,R){let F=E.penalties.filter(z=>z.student===R.id).sort((z,w)=>w.day.localeCompare(z.day)),$=Yo(E,R.id),k=E.events.filter(z=>z.student===R.id||z.previous===R.id);for(let z of E.faults.filter(w=>w.student===R.id))k.push({at:z.at,text:ht(z.n)+" \xB7 "+Vt[z.d]+" \xB7 Defekt erfasst \xB7 "+z.text+(z.source?" \xB7 "+z.source.by:"")}),z.fix&&k.push({at:z.fix.at,text:ht(z.n)+" \xB7 "+Vt[z.d]+" \xB7 Repariert "+z.fix.text+(z.fix.doneBy?" \xB7 "+z.fix.doneBy:"")});return he("students","Alle Studenten")+'<section class="sheet profile"><div class="between">'+M(R)+A("editStudent","Bearbeiten","Pencil","secondary",R.id)+"</div>"+(R.notes?'<p class="memo">'+a(R.notes)+"</p>":"")+'<div class="actions">'+(R.archived?C("Archiviert"):R.seat?A("seat",ht(R.seat),"Box","secondary",R.seat):A("editStudent","Platz zuordnen","Plus","secondary",R.id))+$.map(z=>A("tools","Winkelst\xFCck "+z.number,"Wrench","secondary",z.id)).join("")+(R.archived?"":A("issue","Winkelst\xFCck ausgeben","Plus","",R.id))+'</div></section><section class="sheet"><div class="between"><h2>Abgaben & Testate</h2>'+A("tasks","Alle Abgaben","ChartLine")+"</div>"+(Lu(E).filter(z=>!R.archived||z.results[R.id]).map(z=>{let w=z.results[R.id];return b("result",z.id,"<div><strong>"+a(z.title)+"</strong><small>"+ae(z)+"</small>"+(w?"<small>"+lt(w.day)+(w.note?" \xB7 "+a(w.note):"")+"</small>":"")+"</div>"+ce(z,w))}).join("")||W("Noch keine Abgaben."))+'</section><section class="sheet"><div class="between"><h2>Straftestate</h2><div class="actions">'+A("penMap","Heatmap","Flame")+(R.archived?"":A("newPenalty","Eintragen","Plus","secondary",R.id))+"</div></div>"+(F.map(z=>Te(E,z,!1)).join("")||W("Keine Straftestate."))+"</section>"+Re(k)}function N(E){let R=e(),F=st(R,E)||ws(""),$=F.photo;Ce(E?"Student bearbeiten":"Student hinzuf\xFCgen",'<div class="photoEdit"><div id="photoView">'+D(F)+'</div><label class="btn secondary">Foto w\xE4hlen<input type="file" id="photo" accept="image/png,image/jpeg,image/webp" hidden></label><button type="button" id="clearPhoto">Entfernen</button></div>'+G("fullName","Name",F.name,"required")+'<div class="pair">'+G("matric","Matrikelnummer",F.matric)+K("Arbeitsplatz",'<select id="seatNo">'+Z(0,"Ohne Platz",F.seat)+en.filter(U=>!R.names[U]||U===F.seat).map(U=>Z(U,ht(U),F.seat)).join("")+"</select>")+"</div>"+ee(F.notes)+(E?'<label class="row"><input type="checkbox" id="archive" '+(F.archived?"checked":"")+">Archivieren und Platz freigeben</label>":""),async()=>{let U=X("fullName"),J=X("matric"),le=X("notes"),se=!!Be("#archive")?.checked,te=se?0:+X("seatNo");if(!U)throw Error("Bitte gib einen Namen ein.");if(J&&R.students.some(we=>we.id!==E&&Pe(we.matric)===Pe(J)))throw Error("Diese Matrikelnummer ist bereits vergeben.");if(se&&Yo(R,E).length)throw Error("Bitte buche ausgegebene Winkelst\xFCcke zuerst zur\xFCck.");await n(we=>{let qe=st(we,E)||{...F};E||we.students.push(qe);let et={student:qe.id};E?(qe.name!==U&&At(we,"Name ge\xE4ndert \xB7 "+qe.name+" \u2192 "+U,et),qe.matric!==J&&At(we,"Matrikelnummer ge\xE4ndert \xB7 "+(J||"entfernt"),et),qe.photo!==$&&At(we,$?"Foto gespeichert":"Foto entfernt",et),qe.notes!==le&&At(we,"Notizen ge\xE4ndert",et),qe.archived!==se&&At(we,se?"Archiviert":"Wieder aktiviert",et)):At(we,"Profil angelegt \xB7 "+U,et),qe.seat&&qe.name!==U&&qe.seat===te&&(we.assignments.push({n:te,before:qe.name,after:U,day:Mt(),at:Date.now()}),we.names[te]=U),Object.assign(qe,{name:U,matric:J,photo:$,notes:le,archived:se}),Gr(we,qe,te,Mt())},"Profil gespeichert")&&pe("students",F.id)});let k=Be("#photo"),z=Be("#photoView"),w=Be("#editForm .primary");Be("#clearPhoto").onclick=()=>{$="",z.innerHTML=D({...F,photo:$}),k.value=""},k.onchange=async()=>{if(k.files[0]){w.disabled=!0;try{$=await Du(k.files[0]),z.innerHTML=D({...F,photo:$})}catch{let U=Be(".formError");U.hidden=!1,U.textContent="Foto nicht lesbar. Bitte JPEG, PNG oder WebP w\xE4hlen."}finally{w.disabled=!1}}}}function _t(E,R=""){let F=e(),$=F.tools.filter(w=>w.status===0),k=F.tools.find(w=>w.id===E)||{id:vn(),number:"",status:R?1:0,student:R,notes:""};Ce(E?"Winkelst\xFCck bearbeiten":R?"Winkelst\xFCck ausgeben":"Winkelst\xFCck hinzuf\xFCgen",(R?K("Aus dem Lager",'<select id="stock">'+Z("","Neue Nummer",null)+$.map(w=>Z(w.id,w.number,null)).join("")+"</select>"):"")+G("toolNo","Winkelst\xFCcknummer",k.number,k.status>=2?"required readonly":"required")+K("Status",'<select id="toolStatus">'+Rn.map((w,U)=>(k.status===3?[3,2]:k.status===2?[2,0]:[0,1,3]).includes(U)?Z(U,U===2?"Zur Reparatur abgegeben":w,k.status):"").join("")+"</select>")+K("Student",'<select id="holder">'+Z("","Bitte ausw\xE4hlen",k.student)+Rs(F).map(w=>Z(w.id,hi(w)+" \xB7 "+B(w.seat),k.student)).join("")+"</select>")+'<p id="returnInfo"></p>'+ee(k.notes),async()=>{let w=X("toolNo"),U=+X("toolStatus"),J=X("holder"),le=X("notes"),se=Be("#stock")?.value||k.id;if(!w)throw Error("Bitte gib eine Nummer ein.");if(F.tools.some(te=>te.id!==se&&Pe(te.number)===Pe(w)))throw Error("Die Nummer ist bereits vergeben.");if(U===1&&!J)throw Error("F\xFCr die Ausgabe ist ein aktiver Student erforderlich.");await n(te=>Wr(te,{id:se,number:w,status:U,student:J,notes:le}),"Winkelst\xFCck gespeichert")&&x==="tools"&&(h="all",pe("tools",se))});function z(){let w=+X("toolStatus")==1;Be("#holder").parentElement.hidden=!w,Be("#returnInfo").textContent=w&&!Rs(F).length?"Lege zuerst im Tab Studenten ein Profil an.":!w&&k.student?"Die bisherige Zuordnung wird beendet.":"",Be("#returnInfo").hidden=!Be("#returnInfo").textContent}Be("#toolStatus").onchange=z,z(),R&&(Be("#stock").onchange=()=>{let w=$.find(U=>U.id===X("stock"));Be("#toolNo").value=w?.number||"",Be("#toolNo").readOnly=!!w,Be("#notes").value=w?.notes||""})}function Ge(E){let R=e(),F=R.tasks.find(z=>z.id===E)||{id:vn(),title:"",kind:"points",day:Mt(),max:100,pass:60,notes:"",results:{}},$=Object.keys(F.results).length>0;Ce(E?"Abgabe bearbeiten":"Abgabe f\xFCr alle anlegen",G("taskName","Bezeichnung",F.title,"required")+'<div class="pair">'+G("taskDay","Datum",F.day,'type="date" min="1900-01-01" max="9999-12-31" required')+K("Bewertung",'<select id="taskKind" '+($?"disabled":"")+">"+Object.entries(Vr).map(([z,w])=>Z(z,w,F.kind)).join("")+"</select>")+'</div><div class="pair" id="range"></div>'+ee(F.notes)+"<p>"+($?"Bei vorhandenen Ergebnissen bleibt die Bewertungsart erhalten. Eine neue Bestehensgrenze gilt f\xFCr alle Ergebnisse.":"Alle aktiven Studenten erhalten diese Aufgabe, auch sp\xE4ter hinzugef\xFCgte.")+"</p>",async()=>{let z=X("taskName"),w=X("taskDay"),U=X("taskKind"),J=X("notes"),le=U==="points"?+X("maxPoints"):U==="grade"?6:1,se=U==="pass"?1:+X("passMark");if(!z)throw Error("Bitte benenne die Abgabe.");if(se>le||Object.values(F.results).some(xe=>xe.value>le))throw Error("Maximum unterhalb einer Bewertung oder Bestehensgrenze.");let te={...F,title:z,day:w,kind:U,max:le,pass:se,notes:J};await n(xe=>{E?Object.assign(xe.tasks.find(qe=>qe.id===E),te):xe.tasks.push(te);let we=(E?"Abgabe bearbeitet \xB7 "+F.title+" \xB7 "+ae(F)+" \u2192 ":"Abgabe angelegt \xB7 ")+z+" \xB7 "+ae(te);At(xe,we,{task:F.id})},"Abgabe gespeichert")&&pe("tasks",F.id)});let k=Be("#taskKind");k.onchange=()=>{let z=k.value,w=z==="grade",U=z===F.kind;Be("#range").hidden=z==="pass",Be("#range").innerHTML=z==="pass"?"":(w?"":G("maxPoints","Maximalpunkte",U?F.max:100,'required type="number" step="any" min="0.01" max="100000"'))+G("passMark",w?"Bestanden bis Note":"Bestanden ab Punkten",U?F.pass:w?4:60,'required type="number" step="any" min="'+(w?1:0)+'" max="'+(w?6:1e5)+'"')},k.onchange()}function Ne(E,R){let F=E.results[R.id],$='data-score="'+R.id+'" aria-label="Ergebnis f\xFCr '+a(R.name)+'"';return E.kind==="pass"?"<select "+$+">"+Z("","Offen",F?.value)+Z(1,"Bestanden",F?.value)+Z(0,"Nicht bestanden",F?.value)+"</select>":'<input type="number" step="any" min="'+(E.kind==="grade"?1:0)+'" max="'+E.max+'" placeholder="'+(E.kind==="grade"?"1\u20136":"0\u2013"+fi(E.max))+'" value="'+(F?.value??"")+'" '+$+">"}function ve(E,R){let F=e(),$=F.tasks.find(w=>w.id===E),k=st(F,R),z=$.results[R];Ce($.title,M(k)+"<p>"+ae($)+'</p><div class="pair">'+K("Ergebnis",Ne($,k))+G("scoreDay","Bewertet am",z?.day||Mt(),'type="date" min="1900-01-01" required max="'+Mt()+'"')+"</div>"+K("R\xFCckmeldung",'<textarea id="feedback" rows="3" maxlength="1000">'+a(z?.note||"")+"</textarea>")+(z?"<p>Ein leeres Ergebnis setzt die Bewertung auf \u201EOffen\u201C zur\xFCck. Der bisherige Eintrag bleibt im Protokoll.</p>":"")+'<div class="row">'+(x==="tasks"||x==="hall"?A("students","Profil \xF6ffnen","UserRound","",R):A("tasks","Zur Auswertung","ChartLine","",E))+"</div>",async()=>{let w=Be("[data-score]").value,U=X("feedback");if(!w&&(!z||U))throw Error("Bitte gib ein Ergebnis ein. Zum Zur\xFCcksetzen beide Felder leeren.");if(w&&!Ms($,+w))throw Error("Ergebnis au\xDFerhalb des g\xFCltigen Bereichs.");await n(J=>_u(J,E,{[R]:w?{value:+w,day:X("scoreDay"),note:U}:null}),"Bewertung gespeichert")}),Be("#editForm [data-do]").onclick=w=>Se(w.currentTarget)}function St(E){let R=e(),F=R.tasks.find(U=>U.id===E),$=Ps(R,F);if(!$.length)return f("Noch keine Studenten vorhanden.");let k=F.kind==="pass"?'<select id="allScore"><option value="1">Bestanden</option><option value="0">Nicht bestanden</option></select>':'<input type="number" step="any" id="allScore" min="'+(F.kind==="grade"?1:0)+'" max="'+F.max+'" placeholder="'+(F.kind==="grade"?"1\u20136":"0\u2013"+fi(F.max))+'">';Ce("Ergebnisse eintragen","<p>"+a(F.title)+" \xB7 "+ae(F)+'</p><div class="batchBar">'+K("Gemeinsames Ergebnis",k)+'<button type="button" id="fillAll" class="secondary">Alle setzen</button><button type="button" id="fillEmpty">Nur offene</button></div><div class="scroll batchList">'+$.map(U=>'<div class="between">'+M(U)+Ne(F,U)+"</div>").join("")+'</div><p id="batchHint" role="status">Einzelne Werte kannst du vor dem Speichern \xE4ndern. Leere Felder lassen bestehende Ergebnisse unver\xE4ndert.</p>',async()=>{let U={};for(let J of Cs("[data-score]")){let le=J.dataset.score;if(!(!J.value||F.results[le]?.value===+J.value)){if(!Ms(F,+J.value))throw Error("Ung\xFCltiges Ergebnis f\xFCr "+st(R,le).name);U[le]={value:+J.value,note:F.results[le]?.note||"",day:Mt()}}}await n(J=>_u(J,E,U),Object.keys(U).length+" Ergebnisse gespeichert")},"Ergebnisse speichern");let z=Be("#allScore");function w(U){if(z.value===""||!Ms(F,+z.value)){z.setCustomValidity("Bitte ein g\xFCltiges Ergebnis ausw\xE4hlen oder eingeben."),z.reportValidity();return}let J=0;for(let le of Cs("#editForm [data-score]"))(!U||le.value==="")&&(le.value=z.value,J++);Be("#batchHint").textContent=J?J+" Felder vorbelegt. \xC4ndere einzelne Werte und speichere die Ergebnisse.":"Alle Felder sind bereits ausgef\xFCllt."}z.oninput=()=>z.setCustomValidity(""),z.onblur=()=>z.setCustomValidity(""),z.onkeydown=U=>{U.key==="Enter"&&(U.preventDefault(),w(!1))},Be("#fillAll").onclick=()=>w(!1),Be("#fillEmpty").onclick=()=>w(!0)}function be(E,R){return[["Bewertet",R.n+" / "+(R.n+R.missing)],["Offen",R.missing],["Bestanden",R.ok],["Nicht bestanden",R.failed],["Bestehensquote",Is(R.rate," %")],...E.kind==="pass"?[]:[["Mittelwert",Is(R.mean)],["Median",Is(R.median)],["Minimum",Is(R.min)],["Maximum",Is(R.max)],["Std.-Abweichung",Is(R.sd)]]]}function Xe(E,R){return E.kind==="pass"?["Nicht bestanden","Bestanden"][R]:E.kind==="grade"?R===5?"6":R+1+" bis <"+(R+2):R===9?"90\u2013100 %":R*10+"\u2013<"+(R+1)*10+" %"}function Ht(E,R){let F=Math.max(1,...R.counts),$=R.counts.map((k,z)=>Xe(E,z));return'<div class="bars">'+R.counts.map((k,z)=>'<div title="'+a($[z])+" \xB7 "+k+'"><b>'+k+'</b><i style="height:'+(k/F*78+2)+'px"></i><small>'+a($[z])+"</small></div>").join("")+"</div>"}function It(E,R,F){let $=La(R,Ps(E,R));return he("tasks","Alle Abgaben")+L(R.title,ae(R),A("editTask","Bearbeiten","Pencil","secondary",R.id)+A("batch","Ergebnisse eintragen","Pencil","primary",R.id))+(R.notes?'<p class="memo">'+a(R.notes)+"</p>":"")+'<section class="sheet"><div class="between"><h2>Statistik</h2><div class="actions">'+A("csv","CSV","FileDown","",R.id)+A("map","Heatmap","Flame","secondary",R.id)+'</div></div><div class="metrics">'+be(R,$).map(([k,z])=>"<div><small>"+k+"</small><strong>"+z+"</strong></div>").join("")+"</div><h3>Verteilung</h3>"+Ht(R,$)+'<small>Gesamter Kurs \xB7 Die Bestehensquote bezieht sich auf bewertete Ergebnisse.</small></section><section class="sheet scoresSheet"><h2>Einzelergebnisse</h2>'+(F.map(({id:k})=>{let z=st(E,k),w=R.results[k];return b("result",k,M(z)+"<span>"+B(w?.seat??z.seat)+"</span><span>"+(w?lt(w.day):"\u2013")+"</span>"+ce(R,w))}).join("")||W("Keine passenden Studenten."))+"</section>"}function P(E){let R=e(),F=R.tasks.find(J=>J.id===E),$=Ps(R,F),k=La(F,$),z=k.counts.map((J,le)=>[Xe(F,le),J]),w=[["Argos",F.title,ae(F)],...be(F,k),[],["Verteilung","Anzahl"],...z,[],["Name","Matrikelnummer","Platz bei Bewertung","Ergebnis","Status","Datum","R\xFCckmeldung"]];for(let J of $){let le=F.results[J.id];w.push([J.name,J.matric,le?.seat||"",le?fi(le.value):"",le?Vo(F,le.value)?"Bestanden":"Nicht bestanden":"Offen",le?lt(le.day):"",le?.note||""])}let U=J=>'"'+String(J).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"';or(new Blob(["\uFEFF"+w.map(J=>J.map(U).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),"Argos_Ergebnisse_"+F.day+".csv")}function v(){if(S===p)return rp(e(),y,g);let E=e(),R=E.tasks.find(z=>z.id===S);if(!R)return null;let F=Array.from({length:64},()=>[]),$=Array(64).fill(null),k=[];for(let z of Ps(E,R)){let w=R.results[z.id],U=y?w?.seat:z.seat;w&&U&&F[U].push({s:z,r:w})}for(let z of en)F[z].length&&($[z]=F[z].reduce((w,{r:U})=>w+ep(R,U.value),0)/F[z].length,k[z]=ht(z)+" \xB7 "+F[z].map(({s:w,r:U})=>w.name+" \xB7 "+Ts(R,U.value)).join(" / "));return{weights:$,titles:k,groups:F,mode:"scores",task:R}}function q(E){pe("hall"),u(),S=E;let R=Lu(e()),F=E===p,$=Be("#gradeBar");$.innerHTML='<select id="gradeTask" aria-label="Heatmap ausw\xE4hlen">'+R.map(k=>Z(k.id,k.title,E)).join("")+Z(p,"Straftestate",E)+'</select><select aria-label="Sitzordnung" id="mapBasis">'+Z(0,"Aktuelle Pl\xE4tze",+y)+Z(1,F?"Beim Eintrag":"Bei Bewertung",+y)+"</select>"+(F?'<select id="penFilter" aria-label="Farbe">'+Z("all","Gelb und Rot",g)+Z("yellow","Nur Gelb",g)+Z("red","Nur Rot",g)+"</select>":'<div class="legend"><span>Schwach</span><i></i><span>Stark</span></div>')+'<small id="scoreCount"></small>'+A("toStats",F?"Eintr\xE4ge":"Statistik",F?"List":"ChartLine")+A("closeMap","Schlie\xDFen","X"),$.hidden=!1,s(),Be("#gradeTask").onchange=()=>q(X("gradeTask")),Be("#mapBasis").onchange=()=>{y=!!+X("mapBasis"),d()},F&&(Be("#penFilter").onchange=()=>{g=X("penFilter"),d()}),$.onclick=k=>{let z=k.target.closest("[data-do]");z&&(re(),d(),z.dataset.do==="toStats"&&(F?pe("penalties"):pe("tasks",E)))},d()}function re(){S="",Be("#gradeBar").hidden=!0,document.body.classList.remove("scoring")}function ue(){if(!S)return null;let E=v();if(!E)return re(),null;document.body.classList.add("scoring");let R=E.groups.flat().length;return E.mode==="penalties"?(Be("#scoreCount").textContent=R+" von "+E.total+" Eintr\xE4gen mit Platz"+(g==="all"?" \xB7 Rot hat Vorrang":""),E):(Be("#scoreCount").textContent=R+" von "+Object.keys(E.task.results).length+" Ergebnissen mit Platz"+(y?" \xB7 Mittel je Platz":""),E)}function ne(E){let R=v(),F=R.groups[E];if(R.mode==="penalties"){t(ht(E),'<div class="stack">'+(F.map(({p:k})=>Te(e(),k,!0)).join("")||W("Keine Straftestate an diesem Platz."))+A("seat","Arbeitsplatz \xF6ffnen","Box","secondary",E)+"</div>","Straftestate");for(let k of Cs("#dialog [data-do]"))k.onclick=()=>Se(k);return}let $=di(e(),E);t(ht(E),'<div class="stack">'+(F.map(({s:k,r:z})=>b("result",k.id,M(k)+ce(R.task,z))).join("")||W("Kein Ergebnis an diesem Platz."))+($&&!y&&!F.length?A("result","Bewerten","Pencil","primary",$.id):"")+A("seat","Arbeitsplatz \xF6ffnen","Box","secondary",E)+"</div>",a(R.task.title));for(let k of Cs("#dialog [data-do]"))k.onclick=()=>k.dataset.do==="seat"?c(E):ve(S,k.dataset.id)}function Ee(E){let R=e().serials[E]||{};Ce(ht(E)+" \xB7 Ger\xE4tenummern",G("phantom","Phantomkopf",R[1])+G("knee","Knieanlasser",R[7]),async()=>{let F={1:X("phantom"),7:X("knee")};for(let $ of[1,7]){let k=Object.entries(e().serials).find(([z,w])=>+z!==E&&F[$]&&Pe(F[$])===Pe(w[$]));if(k)throw Error(Vt[$]+" \xB7 Nummer bereits an "+ht(+k[0])+" vergeben.")}await n($=>{for(let k of[1,7])F[k]!==(R[k]||"")&&At($,(R[k]||"Ohne Nummer")+" \u2192 "+(F[k]||"Entfernt"),{n:E,d:k});$.serials[E]=F},"Ger\xE4tenummern gespeichert")})}function de(E,R){let F=e(),$=di(F,E);R===void 0&&(R=$?.id),Ce(ht(E)+" \xB7 Profil zuordnen",K("Student",'<select id="linkPerson" required>'+Z("","Profil w\xE4hlen",R)+Rs(F).map(k=>Z(k.id,hi(k)+" \xB7 "+B(k.seat),R)).join("")+"</select>")+"<p>Das Profil wechselt an diesen Platz. Die bisherige Belegung des Zielplatzes wird aufgehoben. Ergebnisse und Ger\xE4tezuordnungen bleiben beim Profil.</p>",async()=>{let k=X("linkPerson");await n(z=>{$&&$.id!==k&&Gr(z,st(z,$.id),0,Mt()),Gr(z,st(z,k),E,Mt())},"Profil zugeordnet")})}function Se(E){let{do:R,id:F}=E.dataset;if(["students","tools","tasks","penalties"].includes(R))return pe(R,F);if(R==="filter"&&(h=F,ke()),R==="import"&&i(x),R==="newPenalty"&&je("",F),R==="editPenalty"&&je(F),R==="penMap"&&(g=x==="penalties"?h:"all",y=!0,q(p)),(R==="newStudent"||R==="editStudent")&&N(F),R==="serviceStep"){let $=e().tools.find(z=>z.id===F);if(!$||$.status<2)return;let k=$.status===3?"Zur Reparatur abgeben":"Ins Lager legen";t(k+"?",'<div class="stack"><p>Winkelst\xFCck '+a($.number)+'</p><button class="primary" id="stepConfirm">'+k+"</button></div>","Winkelst\xFCcke"),Be("#stepConfirm").onclick=()=>n(z=>Wr(z,{...$,status:$.status===3?2:0}),k+" \xB7 gespeichert");return}(R==="newTool"||R==="editTool")&&_t(F),R==="issue"&&_t("",F),R==="seat"&&c(+F),(R==="newTask"||R==="editTask")&&Ge(F),R==="result"&&ve(x==="students"?F:m,x==="students"?m:F),R==="batch"&&St(F),R==="csv"&&P(F),R==="map"&&q(F)}_.onclick=E=>{let R=E.target.closest("[data-do]");R&&Se(R)},Cs("[data-page]").forEach(E=>E.onclick=()=>{pe(E.dataset.page),x==="hall"&&u()});function Ae(E,R,F){y=R,g=F,q(E??p)}return{navigate:pe,render:ke,showMap:Ae,found:oe,openMatch:ye,placeholder:Ve,grades:ue,clearMap:re,mapSeat:ne,serials:Ee,linkStudent:de,active:()=>x!=="hall",mapOpen:()=>!!S,back:()=>pe(m?x:"hall")}}$n();var Cp=new URL("./",location.href).pathname,Nu=typeof BroadcastChannel=="function"?new BroadcastChannel("argos:"+Cp):null,Zo,$o=0;function Rp(i){Nu&&(Nu.onmessage=i)}async function Pp(i){Zo||(Zo=await new Promise((t,n)=>{let r=indexedDB.open("argos:"+Cp,1);r.onupgradeneeded=()=>r.result.createObjectStore("course"),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)}));let e=await new Promise((t,n)=>{let r=Zo.transaction("course").objectStore("course").get("current");r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)});return $o=e?.revision||0,e?e.raw:localStorage.getItem(i)}function Fu(i){return new Promise((e,t)=>{let n=$o,r=Zo.transaction("course","readwrite"),s=r.objectStore("course"),a=s.get("current"),o=!1;a.onsuccess=()=>{if((a.result?.revision||0)!==n){o=!0,r.abort();return}s.put({revision:n+1,raw:i},"current")},r.onabort=()=>t(o?Error("conflict"):r.error),r.oncomplete=()=>{$o=n+1,Nu?.postMessage($o),e()}})}var Ip={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Dp=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=Dp(r);n.appendChild(s)}),n},Uu=(i,e={})=>{let n={...Ip,...e};return Dp(["svg",n,i])};var Ou=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Bu=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var jo=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];var zu=[["path",{d:"M20 6 9 17l-5-5"}]];var Hu=[["path",{d:"m6 9 6 6 6-6"}]];var Vu=[["path",{d:"m15 18-6-6 6-6"}]];var Gu=[["path",{d:"m9 18 6-6-6-6"}]];var Jo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];var Wu=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];var Xu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var qu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Yu=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];var Ku=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];var Zu=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var $u=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var ju=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var Ju=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];var Qu=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];var ef=[["path",{d:"M5 12h14"}]];var tf=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var nf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];var rf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var sf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var af=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var of=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var lf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21"}]];var cf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var uf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var ff=[["path",{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}],["path",{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}],["circle",{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}]];var df=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var hf=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Qo=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var pf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var mf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var gf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];Bn();Bn();async function Lp(i,e,t,n=!1){let r=n?"Offene Defekte":"Defektprotokoll",s=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0,putOnlyUsedFonts:!0}),a=await fetch("Vera.ttf");if(!a.ok)throw Error("Schrift fehlt");let o=new Uint8Array(await a.arrayBuffer()),l="";for(let y=0;y<o.length;y+=8192)l+=String.fromCharCode(...o.subarray(y,y+8192));s.addFileToVFS("Vera.ttf",btoa(l)),s.addFont("Vera.ttf","Vera","normal"),s.setProperties({title:r+" \xB7 "+lt(e)+" bis "+lt(t)});let c="#192f3e",u="#536a78",f="#00726f",d="#bc2940";function p(y,_=!1,A=c){s.setFont(_?"helvetica":"Vera",_?"bold":"normal").setFontSize(y).setTextColor(A)}function g(y){s.setDrawColor("#d6e1e4").setLineWidth(.7).line(42,y,553,y)}let x=0,m=i.filter(y=>y.fix).length;function h(y=!1){y&&s.addPage(),p(12,!0,f),s.text("Argos",42,45),p(9,!1,u),s.text("Meldedatum   "+lt(e)+" \u2013 "+lt(t),553,45,{align:"right"}),p(23,!0),s.text(r,42,84),p(10),s.text(i.length+" gesamt     /     "+(i.length-m)+" offen     /     "+m+" repariert",42,107),g(124),x=148}h();for(let y of i){let C=function(D,M=c,b=10){p(b);for(let L of s.splitTextToSize(D,500))A.push({text:L,color:M,size:b})},I=function(D=""){p(12,!0),s.text(_+D,42,x),p(10,!0,y.fix?f:d),s.text(y.fix?"Repariert":y.release?"Gemeldet":"Nicht gemeldet",553,x,{align:"right"}),x+=20},_=ht(y.n)+"   /   "+Vt[y.d],A=[];C("Erfasst am "+lt(y.day)+(y.source?" \xB7 "+y.source.by:""),u,9),y.release&&C("Gemeldet am "+new Date(y.release.reported).toLocaleDateString("de-DE"),u,9),C(y.text),y.fix&&(C("Repariert am "+lt(y.fix.day)+(y.fix.doneBy?" \xB7 "+y.fix.doneBy:""),f,9),y.fix.text&&C(y.fix.text,u)),x+Math.min(635,A.length*15+38)>788&&x>148&&h(!0),I();for(let D of A)x>772&&(h(!0),I(" (Fortsetzung)")),p(D.size,!1,D.color),s.text(D.text,42,x),x+=15;g(x+2),x+=26}let S=s.getNumberOfPages();for(let y=1;y<=S;y++)s.setPage(y),g(795),p(8.5,!1,u),s.text("Kurssaal   /   Stand "+lt(Mt()),42,813),s.text("Seite "+y+" von "+S,553,813,{align:"right"});or(s.output("blob"),r.replace(" ","_")+"_"+e+"_"+t+".pdf")}$n();Bn();var el=i=>String(i??"").trim().replace(/\s+/gu," "),kp=i=>el(i).toLowerCase().replace(/[^a-z0-9]/g,""),n0=["platznummer","platznr","platz","sitzplatz","sitzplatznummer","sitzplatznr","arbeitsplatz","arbeitsplatznr","arbeitsplatznummer","sitz","sitznummer","tisch","tischplatz","platzid","seat","seatnumber","nummer","nr"],i0=["name","studentenname","studierendenname","student","studentin","studierende","fullname","studentname","vorundnachname","vornamenachname","nachnamevorname","teilnehmer","teilnehmerin"],r0=["nachname","familienname","surname","lastname"],s0=["vorname","vornamen","firstname"];function xf(i){let e=el(i).match(/^(?:(?:sitz|arbeits)?platz\s*(?:nr\.?\s*)?|#)?0*(\d{1,2})$/i);return e&&en.includes(+e[1])?+e[1]:null}function Np(i){let e=[...new Set(i.flatMap(r=>Object.keys(r.cells)))].map(Number).sort((r,s)=>r-s);for(let{line:r,cells:s}of i){let a=f=>e.find(d=>f.includes(kp(s[d]))),o=a(n0),l=a(s0),c=a(i0),u=a(r0);if(o!==void 0&&(c??u??l)!==void 0){let f=l!==void 0&&(u!==void 0||kp(s[c])==="name");return{cols:e,start:r+1,num:o,name:f?l:c??u??l,second:f?u??c:-1}}}let t=i.find(r=>e.some(s=>xf(r.cells[s]))),n=e.find(r=>xf(t?.cells[r]))??e[0];return{cols:e,start:t?.line??1,num:n,name:e.find(r=>r!==n),second:-1}}function Fp(i,{start:e,num:t,name:n,second:r},s){let a=[],o=[],l=new Map,c=0,u=0;if((!Number.isInteger(e)||e<1)&&a.push("W\xE4hle die erste Zeile mit Daten."),(t===n||r===n||r===t)&&a.push("Bitte verschiedene Spalten w\xE4hlen."),a.length)return{errors:a,changes:o,same:c,empty:u};for(let{line:f,cells:d}of i){if(f<e)continue;let p=[d[n],d[r]],g=p.map(el).filter(Boolean).join(" ");if(!g){el(d[t])&&u++;continue}let x=xf(d[t]);if(!x){a.push("Zeile "+f+" ben\xF6tigt eine Platznummer von 1 bis 63.");continue}if(l.has(x)){a.push("Platz "+x+" kommt in den Zeilen "+l.get(x)+" und "+f+" doppelt vor.");continue}if(l.set(x,f),p.some(h=>h!=null&&typeof h!="string")||g.length>100){a.push("Zeile "+f+" ben\xF6tigt einen Namen als Text mit h\xF6chstens 100 Zeichen.");continue}let m=s[x]||"";m===g?c++:o.push({n:x,before:m,after:g})}return o.sort((f,d)=>f.n-d.n),{errors:a,changes:o,same:c,empty:u}}function tl(i,e){np(i,e,Mt())}function Up(i){tl(i,en.map(e=>({n:e,after:""})))}rl();Bn();var Ds=i=>Date.parse(i)/864e5,_f=i=>new Date(i*864e5).toISOString().slice(0,10);function yf(i,e=Mt()){let t=[],n=Array(64).fill(0);for(let c of i){let u={n:c.n,d:c.d,id:c.id,description:c.text};n[c.n]++,t.push({...u,day:c.day,at:c.at,text:c.text+(c.source?" \xB7 "+c.source.by:""),repair:!1}),c.fix&&t.push({...u,day:c.fix.day,at:Math.max(c.fix.at,c.at),text:c.fix.text+(c.fix.doneBy?" \xB7 "+c.fix.doneBy:""),repair:!0})}t.sort((c,u)=>c.day.localeCompare(u.day)||c.at-u.at||Number(c.repair)-Number(u.repair));let r=Math.max(Ds(e),Ds(t.at(-1)?.day||e)),s=Ds(t[0]?.day||e)-1,a=0;t.forEach((c,u)=>{c.day===t[u-1]?.day&&a++,c.step=Ds(c.day)-s+a,c.extra=a});let o=r-s+a;function l(c){let u=0;for(let f of t){if(f.day>c)break;u=f.extra}return Math.max(0,Math.min(o,Ds(c)-s+u))}return{events:t,firstDay:s,max:o,stepFor:l,start:_f(s),end:_f(r),peak:Math.max(1,...n)}}function zp(i,e,t="off",n=30){let{events:r,firstDay:s,max:a}=i;e=Math.min(a,Math.max(0,Math.round(e)));let o=new Map,l=[],c=[],u=null;for(let x of r){if(x.step>e)break;u=x,x.repair?(o.delete(x.id),c.push(x)):(o.set(x.id,x),l.push(x))}let f=s+e-(u?.extra||0),d=Array.from({length:64},()=>new Set),p=Array(64).fill(0),g=Array(64).fill(0);for(let x of o.values())d[x.n].add(x.d),g[x.n]++,p[x.n]++;for(let x of c)p[x.n]+=t==="sum"?1:Math.max(0,1-(f-Ds(x.day))/Math.max(1,n));return{step:e,day:_f(f),event:u?.step===e?u:null,open:d,counts:g,weights:p,pending:[...o.values()],repairs:c,reports:l,mode:t,peak:i.peak}}Bn();var at=i=>document.querySelector(i),c0=i=>Math.round(Number(i)),vf=i=>ht(i.n)+" \xB7 "+Vt[i.d]+" \xB7 "+(i.repair?"Repariert":"Defekt erfasst");function Hp({modal:i,icons:e,icon:t,escape:n,refresh:r,getData:s,overview:a,save:o,openDesk:l}){let c=null,u=null,f=null,d=null,p=!1,g=at("#scrub"),x=at("#asOf"),m=at("#heatMode"),h=at("#duration");at("#heatKey .scale").style.background="linear-gradient(to right,"+Bp+")";function S(){let D=!f||f.step===u.max;d=s().faults,u=yf(c?d.filter(M=>c.ids.has(M.id)):d),g.max=u.max,g.value=D?u.max:u.stepFor(f.day),x.min=u.start,x.max=u.end,at("#firstDay").textContent=lt(u.start),at("#lastDay").textContent=lt(u.end),at("#marks").innerHTML=u.events.map(M=>'<i class="'+(M.repair?"fixed":"")+'" style="left:'+100*M.step/u.max+'%"></i>').join(""),g.disabled=!d.length,x.disabled=!d.length}function y(){if(!u)return null;s().faults!==d&&S();let D=c0(g.value);f=zp(u,D,m.value,Number(h.value));let{day:M,event:b,repairs:L,pending:W}=f;x.value=M,g.setAttribute("aria-valuetext",lt(M)+(b?" \xB7 "+vf(b):"")),g.style.setProperty("--pos",100*D/u.max+"%"),at("#pastOpen b").textContent=W.length,at("#pastFixed b").textContent=L.length,at("#earlier").disabled=!d.length||D===0,at("#later").disabled=!d.length||D===u.max,at("#today").disabled=D===u.max;let K=at("#eventInfo");K.classList.toggle("fixed",!!b?.repair);let G=b?vf(b)+" \xB7 "+(b.text||b.description):d.length?D===0?"Vor der ersten Erfassung":"Keine Erfassung oder Reparatur an diesem Tag.":"Noch keine Defekte erfasst.";return K.innerHTML=(b?t(b.repair?"CircleCheck":"Wrench"):"")+"<span>"+n(G)+"</span>",K.title=G,K.onclick=()=>A(b?"event":"all"),h.hidden=m.value!=="cool",at("#heatKey").hidden=m.value==="off",at("#heatNote").textContent=m.value==="cool"?"Nach der Reparatur sinkt der Beitrag in "+h.value+" Tagen auf null.":m.value==="sum"?"Alle Defekte bis zum Stichtag addieren sich, auch nach der Reparatur.":"Rot zeigt offene Defekte, Gr\xFCn die ausgew\xE4hlte Reparatur.",c&&(at("#heatNote").textContent=c.label),e(),f}function _(D){u&&(g.value=D,r())}function A(D,M=0){if(!f)return;let b={all:"Alle Ereignisse",event:"Ereignis",pending:"Offene Defekte",repairs:"Reparaturen",seat:ht(M)}[D],L=D==="all"?u.events:D==="event"?[f.event]:D==="seat"?u.events.filter(G=>G.n===M&&G.step<=f.step):f[D],W=D==="all"?lt(u.start)+" \u2013 "+lt(u.end):"Stand "+lt(f.day);M&&(W+=" \xB7 "+f.counts[M]+" offen",f.mode==="cool"&&(W+=" \xB7 Gewicht "+f.weights[M].toLocaleString("de-DE",{maximumFractionDigits:2})),f.mode==="sum"&&(W+=" \xB7 "+f.weights[M]+" erfasst")),i(b,`<div class="stack"><div id="times" class="scroll"></div>
      ${M?'<button class="primary" id="liveDesk">Aktuellen Arbeitsplatz \xF6ffnen</button>':""}
      </div>`,W,!0);let K=at("#times");L.length||(K.innerHTML='<p class="empty">Keine passenden Eintr\xE4ge.</p>');for(let G of[...L].reverse()){let Z=document.createElement("button");Z.className="entry historic"+(G.repair?" fixed":"");let ee=G.repair?G.description+(G.text?" \xB7 "+G.text:""):G.text;Z.innerHTML=t(G.repair?"CircleCheck":"Wrench")+"<div><small>"+lt(G.day)+"</small><h3>"+vf(G)+"</h3><p>"+n(ee)+"</p></div>"+t("ChevronRight"),Z.title="Auf der Zeitachse anzeigen",Z.onclick=()=>{at("#dialog").close(),_(G.step)},K.append(Z)}M&&(at("#liveDesk").onclick=()=>l(M)),e()}function C({action:D,to:M,from:b,mode:L,days:W,minCount:K,ids:G}){let Z=yf(s().faults);if(D==="timeline"&&M<Z.start)throw Error("Zeitachse beginnt am "+Z.start+".");if(u&&I(!1),G&&(b||M||K>1)){let ee=(b?"ab "+lt(b)+" ":"")+(M?"bis "+lt(M)+" ":"");c={ids:new Set(G),label:"Gefilterte Meldungen \xB7 "+ee+(K>1?"ab "+K+" pro Platz":"")}}return m.value=D==="timeline"?"off":L==="cooldown"?"cool":"sum",W&&(h.value=String(W)),I(!0),_(M?u.stepFor(M):u.max),{stichtag:f.day,offen:f.pending.length,repariert:f.repairs.length,plaetze:[...new Set(f.reports.map(ee=>ee.n))]}}function I(D){!D&&!u||(D?(a(),S()):(u=null,d=null,f=null,c=null),document.body.classList.toggle("replay",D),at("#timeline").hidden=at("#heatOptions").hidden=!D,at("#heatKey").hidden=!D||m.value==="off",at("#analyze").setAttribute("aria-pressed",String(D)),r())}return at("#analyze").onclick=()=>I(!u),at("#endTime").onclick=()=>I(!1),g.oninput=()=>{p||(p=!0,requestAnimationFrame(()=>{p=!1,u&&r()}))},x.onchange=()=>{x.value&&x.validity.valid?_(u.stepFor(x.value)):x.value=f.day},at("#earlier").onclick=()=>_(u.events.findLast(D=>D.step<f.step)?.step??0),at("#later").onclick=()=>_(u.events.find(D=>D.step>f.step)?.step??u.max),at("#today").onclick=()=>_(u.max),at("#pastOpen").onclick=()=>A("pending"),at("#pastFixed").onclick=()=>A("repairs"),at("#allEvents").onclick=()=>A("all"),m.onchange=h.onchange=()=>o(),{toggle:I,draw:y,show:C,active:()=>!!u,seat:D=>A("seat",D)}}rl();var ur,Vp,mi,bf,Ls;function Gp(){let i=Ls?.grades||Ls?.frame,e=!!i&&i.mode!=="off";if(mi.classList.toggle("heated",e),mi.classList.toggle("scores",!!Ls?.grades),!e){bf.hide();return}let t=[];for(let n of mi.querySelectorAll("button")){let r=i.weights[+n.dataset.seat];r!=null&&(Ls.grades||r)&&t.push({x:n.offsetLeft+n.offsetWidth/2,y:n.offsetTop+n.offsetHeight/2,weight:r})}bf.draw(mi.clientWidth,mi.clientHeight,t,mi.clientWidth/12,mi.clientHeight/17,null,Ls.grades&&i.mode)}var sl={start(i){Vp=i.open,ur=document.querySelector("#stage"),document.body.classList.add("basic"),ur.innerHTML='<div class="basicGrid"></div><p>Vereinfachter Grundriss \xB7 3D ist nicht verf\xFCgbar. Pr\xFCfe WebGL 2 und die Hardwarebeschleunigung im Browser.</p>';for(let e=0;e<9;e++){let t=document.createElement("div");for(let n=1;n<=7;n++){let r=e*7+(e%2?8-n:n),s=document.createElement("button");s.dataset.seat=r,s.onclick=()=>Vp(r),t.append(s)}ur.firstElementChild.append(t)}mi=ur.firstElementChild,bf=il(mi),new ResizeObserver(Gp).observe(mi)},update(i){if(ur){Ls=i,ur.style.setProperty("--muted-light",100-i.shade*.8+"%");for(let e of ur.querySelectorAll("button")){let t=+e.dataset.seat,n=i.names[t]||"",r=i.grades||i.frame;e.classList.toggle("blue",!r&&i.occupied&&!!n),e.classList.toggle("red",r?r.mode==="off"&&!!r.counts[t]:i.faults&&!!i.open[t].size),e.title=i.grades?.titles[t]||"Platz "+t+" \xB7 "+n,e.textContent=!r&&i.labels===2&&n?n:String(t).padStart(2,"0")}Gp()}},focus(i){for(let e of ur.querySelectorAll("button"))e.setAttribute("aria-pressed",String(+e.dataset.seat===i))},highlight(){},view(){},zoom(){}};var Ct=sl,Y=i=>document.querySelector(i),Di=i=>[...document.querySelectorAll(i)],Rt=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ct=i=>'<i data-icon="'+i+'"></i>',_M={Cloud:Wu,Globe:$u,Plug:nf,Pencil:tf,Search:af,History:ju,FileDown:Yu,Settings:of,Flame:Ku,ChartLine:jo,SlidersHorizontal:cf,Users:pf,Wrench:mf,Tags:ff,ChevronDown:Hu,ArrowLeft:Ou,Sun:uf,LampDesk:Ju,Box:Bu,Scan:sf,Eye:qu,Plus:rf,Minus:ef,Focus:Zu,X:gf,ChevronLeft:Vu,ChevronRight:Gu,Check:zu,CircleCheck:Jo,UserRound:Qo,Download:Xu,Upload:hf,Trash2:df,Sheet:lf,List:Qu};function ys(){for(let i of Di("i[data-icon]"))i.replaceWith(Uu(_M[i.dataset.icon],{"aria-hidden":"true"}))}var Nh=Y("#panel"),ft=Y("#dialog"),Pt=Y("#search"),Ii=Y("#results"),xs=Y("#light"),Fo=(i,e,t)=>'<button type="button" class="icon" id="'+i+'" title="'+t+'" aria-label="'+t+'">'+ct(e)+"</button>",Lr=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),Qe={labels:0,occupied:!1,faults:!1,brightness:100,shade:58,hidden:[]},Fh=0,De=wu(),dt=0,Vh="devices",Tx,Gh=!1,Ra=null,Fr=!1;function Li(i){let e=Y("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Tx),Tx=setTimeout(()=>e.hidden=!0,3200)}function zt(i,e,t="",n=!1){ft.classList.toggle("wide",n),ft.innerHTML='<div class="hgroup"><div><span class="eyebrow">'+t+'</span><h2 id="modalTitle">'+Rt(i)+"</h2></div>"+Fo("close","X","Schlie\xDFen")+"</div>"+e,Y("#close").onclick=()=>ft.close(),ys(),ft.open||ft.showModal(),ft.scrollTop=0}ft.addEventListener("close",()=>Ct.highlight(0));ft.addEventListener("click",i=>{if(i.target!==ft)return;let e=ft.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&ft.close()});async function lu(){try{Ra=await Pp(hp),De=Ra===null?wu():Fa(JSON.parse(Ra)),Fr=!1}catch{Fr=!0,zt("Speicher nicht lesbar","<p>Die gespeicherten Daten konnten nicht geladen werden. \xC4nderungen sind gesperrt. Du kannst im Men\xFC einen Datensatz importieren.</p>")}}var kr=!1;async function ki(i,e,t=!1,n=!1){if(kr)return!1;kr=!0;let r=De.names[dt],s=De,a;try{if(Fr&&!t)throw Error();let c=structuredClone(De);a=Fa(i(c)||c);let u=JSON.stringify(a);await Fu(u),Ra=u,De=a,Fr=!1}catch(c){if(console.error(c),c?.message==="conflict")return await lu(),Uo(),zt("Daten wurden ge\xE4ndert","<p>Ein anderes Fenster hat \xC4nderungen gespeichert. Bitte pr\xFCfe den neuen Stand und wiederhole deine Eingabe.</p>"),!1;zt("Speichern fehlgeschlagen","<p>Keine \xC4nderung gespeichert. Pr\xFCfe den lokalen Browserspeicher und sichere die bisherigen Daten \xFCber das Men\xFC.</p>");return}finally{kr=!1}let o=Y("#student")?.value,l=dt&&o!==void 0&&!t&&a.names[dt]===r;return ft.open&&!n&&ft.close(),Uo(),l&&(Y("#student").value=o),!t&&vs.active()&&(JSON.stringify(s.faults)!==JSON.stringify(De.faults)||JSON.stringify(s.tools)!==JSON.stringify(De.tools))&&vs.kick(),e&&Li(e),!0}Rp(async()=>{kr||(_s.stop(""),ft.open&&ft.close(),await lu(),Uo(),Li("Daten aus einem anderen Fenster \xFCbernommen"))});var Wh=[["searchBox","Suche"],["roster","Belegung"],["journal","Protokoll"],["pdf","PDF-Export"],["occupied","Besetzt"],["faults","Defekte"],["openFaults","Defektliste"],["caption","Beschriftung"],["brightness","Licht und Lampen"],["zoom","Zoom und Zentrieren"],["view","Kameraansichten"],["analyze","Zeitachse"]];function au(){for(let[i]of Wh){let e=i==="view"?Di("[data-view]"):[Y("#"+i)];for(let t of e)t.hidden=Qe.hidden.includes(i)}Y("#searchBox").hidden&&ir()}function Ex(){zt("Steuerelemente",`<div class="stack"><div id="settingsGrid">
    ${Wh.map(([i,e])=>'<button role="switch" aria-checked="'+!Qe.hidden.includes(i)+'" data-control="'+i+'">'+e+"</button>").join("")}
    </div>
    <div class="section"><label for="shade" class="between"><b>Nachbarpl\xE4tze abdunkeln</b><output id="shadeValue">${Qe.shade} %</output></label>
    <input type="range" min="0" max="90" value="${Qe.shade}" id="shade"><p>Bei ausgew\xE4hltem Platz bleiben die \xFCbrigen Arbeitspl\xE4tze grau. Der Regler bestimmt ihre Helligkeit.</p></div>
    <div class="between"><button id="defaults">Standardwerte</button><button class="primary" id="finished">Fertig</button></div></div>`,"Einstellungen");for(let i of Di("[data-control]"))i.onclick=()=>{let e=i.dataset.control,t=new Set(Qe.hidden);t.has(e)?t.delete(e):t.add(e),Qe.hidden=[...t],i.setAttribute("aria-checked",String(!t.has(e))),au(),tr()};Y("#shade").oninput=i=>{Qe.shade=+i.target.value,Y("#shadeValue").textContent=Qe.shade+" %",tr()},Y("#defaults").onclick=()=>{Qe.hidden=[],Qe.shade=58,au(),tr(),Ex()},Y("#finished").onclick=()=>ft.close()}function Ur(){Qe.names=De.names,Qe.lamps=De.lamps,Qe.open=Array.from({length:64},()=>new Set);let i=0;for(let r of De.faults)r.fix||(Qe.open[r.n].add(r.d),i++);Y("#occupied b").textContent=en.filter(r=>De.names[r]).length+" / 63",Y("#faults b").textContent=i;let e=De.faults.filter(r=>!r.fix&&!r.release).length+De.tools.filter(r=>r.status===3).length;Y("#openFaults").classList.toggle("waiting",e>0),Y("#openFaults").title="Offene Defekte auflisten \xB7 "+e+" nicht gemeldet",Lr(Y("#occupied"),Qe.occupied),Lr(Y("#faults"),Qe.faults);let t=Y("#lamps"),n=dt?De.lamps[dt]:en.every(r=>De.lamps[r]);Lr(t,n),t.title=(dt?"Arbeitslampe":"Alle Arbeitslampen")+(n?" ausschalten":" einschalten"),t.setAttribute("aria-label",t.title),Qe.frame=Fn.draw(),Qe.grades=$e.grades(),Ct.update(Qe)}function Uo(){Ur(),dt&&Px(),$e.render()}function Cx(i){try{let e=i??JSON.parse(localStorage.getItem("kursboard.ansicht")||"{}");[0,1,2].includes(e.labels)&&(Qe.labels=e.labels),Qe.occupied=!!e.occupied,Qe.faults=!!e.faults,Number.isFinite(e.brightness)&&(Qe.brightness=Math.max(0,Math.min(140,e.brightness))),Number.isFinite(e.shade)&&(Qe.shade=Math.min(90,Math.max(0,e.shade))),Array.isArray(e.hidden)&&(Qe.hidden=Wh.map(([t])=>t).filter(t=>e.hidden.includes(t))),["off","sum","cool"].includes(e.heat)&&(Y("#heatMode").value=e.heat),["7","14","30","60","90"].includes(e.duration)&&(Y("#duration").value=e.duration)}catch{}Y("#caption select").value=Qe.labels,xs.value=Qe.brightness,au(),tr()}function tr(){Y("#caption strong").textContent=innerWidth<380&&Qe.labels===1?"Nummer":Y("#caption select").selectedOptions[0].textContent,xs.style.setProperty("--level",xs.value/1.4+"%"),xs.title="Umgebungslicht "+xs.value+" %";try{localStorage.setItem("kursboard.ansicht",JSON.stringify(Lx()))}catch{}Ur()}for(let i of["occupied","faults"])Y("#"+i).onclick=()=>{Qe[i]=!Qe[i],tr()};Y("#caption select").onchange=i=>{Qe.labels=+i.target.value,tr()};xs.oninput=()=>{Qe.brightness=+xs.value,tr()};function Rx(){let i=dt?[dt]:en,e=!i.every(t=>De.lamps[t]);ki(t=>{for(let n of i)t.lamps[n]=e},(dt?"Arbeitslampe":"Alle Arbeitslampen")+(e?" an":" aus"))}Y("#lamps").onclick=Rx;Y("#plus").onclick=()=>Ct.zoom(1.25);Y("#minus").onclick=()=>Ct.zoom(.8);Y("#reset").onclick=()=>Ct.view(nr);var nr="raum";for(let i of Di("[data-view]"))i.onclick=()=>{i.dataset.view==="innen"&&$e.mapOpen()&&($e.clearMap(),Ur()),i.dataset.view==="innen"&&Fn.toggle(!1),Ct.view(nr=i.dataset.view)};var Fn=Hp({modal:zt,icons:ys,icon:ct,escape:Rt,refresh:Ur,getData:()=>De,save:tr,openDesk:un,overview(){$e.clearMap(),$e.active()&&$e.navigate("hall"),dt&&un(0),nr==="innen"&&Ct.view(nr="raum")}});function Uh(i){Ap(i,{getData:()=>De,modal:zt,commit:ki,icon:ct,escape:Rt,done:()=>$e.navigate(i)})}var $e=Ep({openExcel:Uh,getData:()=>De,modal:zt,commit:ki,icon:ct,icons:ys,escape:Rt,query:Pt,closeSearch:ir,select:un,alertUser:Li,showGrades:Ur,overview(){Fn.active()&&Fn.toggle(!1),$e.mapOpen()&&($e.clearMap(),Ur()),dt&&un(0),nr==="innen"&&Ct.view(nr="raum")}});function yM(i){if($e.mapOpen()){$e.mapSeat(i);return}Fn.active()?Fn.seat(i):un(i)}function un(i){if($e.active()&&$e.navigate("hall"),$e.clearMap(),!Gh){Fh=i,Li("Der Platz \xF6ffnet sich, sobald das Modell geladen ist.");return}ft.open&&ft.close(),ir(),Pt.value="",Pt.blur(),i&&Fn.toggle(!1),dt=i,Vh="devices",Y("main").classList.toggle("focused",!!i),Nh.hidden=!i,Y("#back").hidden=!i,i&&(Px(),Nh.scrollTop=0),Ct.focus(i),Ur()}Y("#back").onclick=()=>un(0);function vM(i){for(let e of Di(".device"))e.classList.toggle("active",+e.dataset.part===i)}function Px(){let i=dt,e=De.names[i]||"";Nh.innerHTML=`
    <div class="between"><div><span class="eyebrow">${Mu(i)}</span><h1>${ht(i)}</h1></div>
      <div class="row">${Fo("prev","ChevronLeft","Voriger Platz")}${Fo("next","ChevronRight","N\xE4chster Platz")}</div></div>
    <form class="field" id="assignment">
      <label for="student">Studentenname</label>
      <div class="row"><input id="student" autocomplete="off" placeholder="Name zuweisen" maxlength="100" value="${Rt(e)}">
      <button class="primary icon" title="Name speichern" aria-label="Name speichern">${ct("Check")}</button>
      ${e?Fo("release","Trash2","Platz freigeben"):""}</div></form>
    <div class="seatLinks">
      <button id="profileLink">${ct("UserRound")}${e?"Profil \xF6ffnen":"Profil zuordnen"}</button>
      ${e?Fo("reassign","Users","Profil wechseln"):""}
      <button id="numbers">${ct("Pencil")}Ger\xE4tenummern</button>
    </div>
    <div class="tabs"><button id="devices">${ct("Box")}Ger\xE4te</button><button id="log">${ct("History")}Verlauf</button></div>
    <div id="tab"></div>`,Y("#profileLink").onclick=()=>e?$e.navigate("students",di(De,i).id):$e.linkStudent(i),e&&(Y("#reassign").onclick=()=>$e.linkStudent(i)),Y("#numbers").onclick=()=>$e.serials(i),Y("#prev").onclick=()=>un(i===1?63:i-1),Y("#next").onclick=()=>un(i===63?1:i+1),Y("#assignment").onsubmit=n=>{n.preventDefault();let r=Y("#student").value.trim();if(r===e)return;if(!r)return t();let s=De.students.filter(a=>!a.archived&&Pe(a.name)===Pe(r));if(s.length>1||s[0]?.seat){$e.linkStudent(i,s.length===1?s[0].id:"");return}Ax(i,s[0]?.name||r)},e&&(Y("#release").onclick=t);function t(){zt("Platz freigeben?",`<div class="stack"><p>Die Zuordnung zu ${Rt(e)} wird beendet. Der Verlauf und alle Defekte bleiben erhalten.</p><button id="confirm" class="primary">Freigeben</button></div>`,ht(i)),Y("#confirm").onclick=()=>Ax(i,"")}Y("#devices").onclick=()=>kh("devices"),Y("#log").onclick=()=>kh("log"),kh(Vh)}function Ax(i,e){ki(t=>tl(t,[{n:i,after:e}]),e?"Name gespeichert":"Platz freigegeben")}function kh(i){if(Vh=i,Lr(Y("#devices"),i==="devices"),Lr(Y("#log"),i==="log"),i==="log"){Xh(Y("#tab"),Xo(De,dt));return}Y("#tab").innerHTML=Vt.slice(1).map((e,t)=>{let n=t+1,r=Qe.open[dt].has(n),s=r&&De.faults.some(a=>a.n===dt&&a.d===n&&!a.fix&&!a.release);return`<button class="device" data-part="${n}"><span class="n">${n}</span><span>${e}${De.serials[dt]?.[n]?'<small class="serial">Nr. '+Rt(De.serials[dt][n])+"</small>":""}</span>
      ${r?'<span class="badge">'+(s?"Nicht gemeldet":"Gemeldet")+"</span>":""}${ct("ChevronRight")}</button>`}).join("")+'<p class="hint" style="margin-top:14px">Ger\xE4t im Modell oder in der Liste ausw\xE4hlen, um einen Defekt zu melden oder den Verlauf zu \xF6ffnen.</p>';for(let e of Di(".device")){let t=+e.dataset.part;e.onclick=()=>cu(t),e.onpointerenter=()=>Ct.highlight(t),e.onpointerleave=()=>Ct.highlight(0),e.onfocus=()=>Ct.highlight(t),e.onblur=()=>Ct.highlight(0)}ys()}function Xh(i,e,t=!1){if(!e.length){i.innerHTML='<p class="empty">Noch keine Eintr\xE4ge.</p>',ys();return}let n=t?"div":"button";i.innerHTML=e.map(r=>`<${n} class="entry">${ct(r.icon)}<div>
    <small>${lt(r.day)} \xB7 ${ht(r.n)}${r.d?" \xB7 "+Vt[r.d]:""}</small>
    <h3>${r.icon==="Wrench"?'Defekt erfasst <span class="flag '+(r.fix||r.release?"sent":"")+'">'+(r.fix?"Repariert":r.release?"Gemeldet":"Nicht gemeldet")+"</span>":r.kind}</h3><p>${Rt(r.text)}</p></div>${t?"":ct("ChevronRight")}</${n}>`).join(""),t||Array.from(i.children).forEach((r,s)=>{let a=e[s];r.onclick=()=>{(dt!==a.n||$e.active())&&un(a.n),a.d&&dt?cu(a.d):ft.open&&ft.close()}}),ys()}function cu(i){let e=dt;if(!e||!Vt[i])return;Ct.highlight(i);let t=De.faults.filter(r=>r.n===e&&r.d===i&&!r.fix),n=Xo(De,e,i);zt(Vt[i],`<div class="stack">
    <div class="between"><span class="badge ${t.length?"":"good"}">${t.length?t.length+" offen":"Kein offener Defekt"}</span>
    ${i===2?'<button id="lampOne" class="secondary">'+ct("LampDesk")+(De.lamps[e]?"Licht ausschalten":"Licht einschalten")+"</button>":""}</div>
    ${t.map((r,s)=>`<div class="section stack"><div><small>${r.release?"Gemeldet \xB7 "+Zn[r.release.code]:"Erfasst \xB7 noch nicht gemeldet"} \xB7 ${lt(r.day)}${r.source?" \xB7 "+Rt(r.source.by):""}</small><p>${Rt(r.text)}</p></div>
      ${r.release?"":'<button class="primary releaseFault" data-index="'+s+'">'+ct("Check")+"Als gemeldet markieren</button>"}
      <button class="secondary repair" data-index="${s}">${ct("CircleCheck")}Als repariert markieren</button></div>`).join("")}
    <button id="report" class="primary">${ct("Plus")}Defekt erfassen</button>
    <div class="section"><h3>Ger\xE4teverlauf</h3><div id="deviceLog" class="scroll"></div></div>
    </div>`,ht(e)+" \xB7 "+(De.serials[e]?.[i]?"Nr. "+Rt(De.serials[e][i]):"Ger\xE4t "+i)),i===2&&(Y("#lampOne").onclick=Rx),Y("#report").onclick=()=>Oh(e,i);for(let r of Di(".releaseFault"))r.onclick=()=>{let s=t[+r.dataset.index];zt("Defekt weitergeben",`<div class="stack">
      <div class="dataset"><h3>${ht(e)} \xB7 ${Vt[i]}</h3><p>${Rt(s.text)}</p></div>
      <label class="field">Fehlerkategorie f\xFCr die Technik<select id="reason">${Zn.map((a,o)=>'<option value="'+o+'">'+a+"</option>").join("")}</select></label>
      <p>Die Technik erh\xE4lt Kategorie, Platz, Ger\xE4t, Datum und ggf. den Hinweis der Assistenz. Main-Notizen bleiben lokal.</p>
      <button class="primary" id="releaseConfirm">Als gemeldet markieren</button></div>`,"Technik"),Y("#reason").value=s.source?.code??0,Y("#releaseConfirm").onclick=()=>{let a=+Y("#reason").value;ki(o=>vu(o,[{kind:"device",id:s.id,code:a}]),"Als gemeldet markiert")}};for(let r of Di(".repair"))r.onclick=()=>Oh(e,i,t[+r.dataset.index]);Xh(Y("#deviceLog"),n,!0)}function Oh(i,e,t){zt(t?"Reparatur eintragen":"Defekt erfassen",`<form id="record" class="stack">
    ${t?"<p>"+Rt(t.text)+"</p>":""}
    <label class="field">${t?"Reparaturdatum":"Erfassungsdatum"}<input type="date" id="day" required min="${t?t.day:"1900-01-01"}" max="${Mt()}" value="${Mt()}"></label>
    <label class="field">${t?"Reparaturnotiz (optional)":"Beschreibung"}<textarea maxlength="1600" rows="4" id="description" ${t?"":"required"} placeholder="${t?"Was wurde repariert?":"Was funktioniert nicht?"}"></textarea></label>
    ${t?"":"<p>Speichern erfasst den Defekt lokal. Zur Weitergabe das Ger\xE4t \xF6ffnen und \u201EAls gemeldet markieren\u201C w\xE4hlen.</p>"}
    <div class="actions"><button type="button" id="cancel">Zur\xFCck</button><button class="primary">${t?"Reparatur speichern":"Defekt speichern"}</button></div>
    </form>`,ht(i)+" \xB7 "+Vt[e]),Y("#cancel").onclick=()=>cu(e),Y("#record").onsubmit=n=>{n.preventDefault();let r={day:Y("#day").value,text:Y("#description").value.trim(),at:Date.now()};if(!t&&!r.text){Y("#description").value="",Y("#description").reportValidity();return}ki(s=>{t?s.faults.find(a=>a.id===t.id).fix=r:s.faults.push({...r,n:i,d:e,captured:!0,id:crypto.randomUUID(),student:di(s,i)?.id||"",name:s.names[i]||""})},t?"Reparatur eingetragen":"Defekt gespeichert")}}var Yn=[],Nr=0;function ir(){Ii.hidden=!0,Pt.setAttribute("aria-expanded","false"),Pt.removeAttribute("aria-activedescendant")}function Bh(){Array.from(Ii.querySelectorAll("button")).forEach((i,e)=>i.setAttribute("aria-selected",String(Nr===e))),Yn.length&&(Pt.setAttribute("aria-activedescendant","option"+Nr),Ii.children[Nr].scrollIntoView({block:"nearest"}))}function zh(i){$e.active()?$e.openMatch(i):$e.mapOpen()?(ir(),Pt.blur(),Pt.value="",$e.mapSeat(i)):un(i)}function Ix(){if($e.active()){$e.render(),Yn=$e.found(Pt.value),Nr=0,Ii.innerHTML=Yn.map((t,n)=>`<button role="option" tabindex="-1" id="option${n}"><b>${Rt(t.title)}</b><span>${Rt(t.desc)}</span></button>`).join("")||'<p class="empty">Keine Treffer</p>',Yn.forEach((t,n)=>Ii.children[n].onclick=()=>zh(t)),Ii.hidden=!1,Pt.setAttribute("aria-expanded","true"),Bh();return}let i=Pe(Pt.value).replace(/^(platz\s*|#)0*/,"");Yn=en.filter(t=>!i||+i===t||String(t).startsWith(i)||Pe(De.names[t]||"").includes(i)||Object.values(De.serials[t]||{}).some(n=>Pe(n).includes(i)));let e=t=>t===+i?0:Object.values(De.serials[t]||{}).some(n=>i&&Pe(n)===i)?1:2;Yn.sort((t,n)=>e(t)-e(n)),Nr=0,Ii.innerHTML=Yn.map((t,n)=>`<button role="option" tabindex="-1" id="option${n}"><b>${ht(t)}</b><span>${Rt(De.names[t]||Mu(t))}</span>${Qe.open[t].size?'<span class="badge">Defekt</span>':""}</button>`).join("")||'<p class="empty">Kein passender Platz</p>',Yn.forEach((t,n)=>Ii.children[n].onclick=()=>zh(t)),Ii.hidden=!1,Pt.setAttribute("aria-expanded","true"),Bh()}Pt.onfocus=Pt.oninput=Ix;Pt.onclick=()=>{Ii.hidden&&Ix()};Pt.onblur=()=>setTimeout(()=>{Y("#searchBox").contains(document.activeElement)||ir()},100);Pt.onkeydown=i=>{if(i.key==="Escape"){i.preventDefault(),i.stopPropagation(),ir(),Pt.blur();return}Yn.length&&(i.key==="Enter"&&(i.preventDefault(),zh(Yn[Nr])),(i.key==="ArrowDown"||i.key==="ArrowUp")&&(i.preventDefault(),Nr=(Nr+(i.key==="ArrowDown"?1:-1)+Yn.length)%Yn.length,Bh()))};document.addEventListener("pointerdown",i=>{Y("#searchBox").contains(i.target)||ir()});document.addEventListener("keydown",i=>{ft.open||(i.key==="Escape"&&($e.active()?$e.back():$e.mapOpen()?($e.clearMap(),Ur()):dt?un(0):Fn.toggle(!1)),dt&&!$e.active()&&!i.altKey&&!i.ctrlKey&&!i.metaKey&&!i.shiftKey&&!i.target.closest("input,textarea,select,[contenteditable]")&&["ArrowLeft","ArrowRight"].includes(i.key)&&(i.preventDefault(),un((dt-1+(i.key==="ArrowRight"?1:62))%63+1)),(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"&&(i.preventDefault(),Y("#searchBox").hidden&&(Qe.hidden=Qe.hidden.filter(e=>e!=="searchBox"),au(),tr()),Pt.focus(),Pt.select()))});function Dx(){let i=ka(De),e=Y("#records");if(e.innerHTML=i.length?`<div class="dispatchHeader"><label><input id="allPending" type="checkbox"> Alle ausw\xE4hlen</label><button id="submitBatch" class="primary" disabled>Auswahl weitergeben</button></div>
    <p class="hint">Ger\xE4te als gemeldet markieren, Winkelst\xFCcke als abgegeben buchen. Main-Notizen bleiben lokal.</p>`+i.map((l,c)=>{let u=l.kind==="tool";return`<section class="dispatchItem"><label><input type="checkbox" class="choose">
      <strong>${u?"Winkelst\xFCck":ht(l.n)+" \xB7 "+Vt[l.d]}</strong>${l.number?"<b>Nr. "+Rt(l.number)+"</b>":""}</label>
      <small>${l.day?lt(l.day):l.at?new Date(l.at).toLocaleDateString("de-DE"):""} \xB7 ${u?"Noch nicht abgegeben":"Nicht gemeldet"}</small>
      <p>${Rt(l.text)}</p><div>
      ${u?"":`<select aria-label="Kategorie f\xFCr die Technik">${Zn.map((d,p)=>'<option value="'+p+'" '+(l.code===p?"selected":"")+">"+d+"</option>").join("")}</select>`}
      <button class="secondary forward">${u?"Zur Reparatur abgeben":"Als gemeldet markieren"}</button></div></section>`}).join(""):'<p class="empty">Keine Defekte zur Weitergabe.</p>',!i.length)return;let t=Di(".dispatchItem"),n=Y("#allPending"),r=Y("#submitBatch"),s=()=>t.flatMap((l,c)=>l.querySelector(".choose").checked?[c]:[]);function a(){let l=s().length;n.checked=l===i.length,n.indeterminate=!!l&&!n.checked,r.disabled=!l,r.textContent=l?l+" weitergeben":"Auswahl weitergeben"}n.onchange=()=>{for(let l of Di(".choose"))l.checked=n.checked;a()};async function o(l){let c=l.map(f=>i[f]),u=e.scrollTop;if(!(c.length>1&&!confirm(c.length+" Defekte weitergeben? Ger\xE4te werden als gemeldet und Winkelst\xFCcke als zur Reparatur abgegeben markiert."))&&!(!await ki(f=>vu(f,c),"",!1,!0)||!e.isConnected)){for(let f of l)t[f].remove();if(Y("#unreported").textContent="Nicht gemeldet ("+ka(De).length+")",!e.querySelector(".dispatchItem"))Dx(),e.querySelector(".empty").textContent="Weitergabe gespeichert. Keine weiteren Defekte ausstehend.";else{for(let f of[...l].sort((d,p)=>p-d))t.splice(f,1),i.splice(f,1);a(),e.scrollTop=u,e.querySelector(".hint").textContent="Weitergabe gespeichert. Noch "+i.length+" ausstehend."}}}t.forEach(l=>{l.querySelector(".choose").onchange=a;let c=l.querySelector("select");c&&(c.onchange=()=>i[t.indexOf(l)].code=+c.value),l.querySelector(".forward").onclick=()=>o([t.indexOf(l)])}),r.onclick=()=>o(s())}function ou(i=!1){zt("Protokoll",`<div class="tabs"><button id="allEntries">Alle Eintr\xE4ge</button><button id="unfixed">Offene Defekte</button><button id="unreported"></button></div><div class="scroll" id="records"></div><div class="actions"><button id="toPDF" class="primary">${ct("FileDown")}PDF-Export</button></div>`,"Alle 63 Pl\xE4tze",!0);function e(t){let n=t==="pending";Y("#unreported").textContent="Nicht gemeldet ("+ka(De).length+")",Lr(Y("#unreported"),n),Y("#toPDF").parentElement.hidden=n,Lr(Y("#allEntries"),!t),Lr(Y("#unfixed"),t===!0);let r=Xo(De),s=r.filter(a=>a.icon==="Wrench"&&!a.fix);if(Y("#unfixed").textContent="Offene Platzdefekte ("+s.length+")",Y("#dialog .eyebrow").textContent=n?"Pl\xE4tze und Winkelst\xFCcke":"Alle 63 Pl\xE4tze",n){Y("#modalTitle").textContent="Weitergabe an die Technik",Dx(),Y("#records").scrollTop=0;return}Y("#modalTitle").textContent=t?"Offene Defekte":"Protokoll",Xh(Y("#records"),t?s:r),t&&!s.length&&(Y("#records").innerHTML='<p class="empty">Keine offenen Defekte im Kurssaal.</p>'),Y("#records").scrollTop=0,Y("#toPDF").onclick=()=>qh(t)}Y("#unreported").onclick=()=>e("pending"),Y("#allEntries").onclick=()=>e(!1),Y("#unfixed").onclick=()=>e(!0),e(i)}function qh(i=!1,e={}){let t=i?De.faults.filter(f=>!f.fix):De.faults,n=Mt(),r=e.to||n,s=e.from||t.map(f=>f.day).filter(f=>f<=r).sort()[0]||r.slice(0,8)+"01";zt(i?"Offene Defekte":"Defektprotokoll",`<form class="stack" id="period">
    <p>${i?"Nur noch offene Defekte mit Erfassungsdatum im gew\xE4hlten Zeitraum.":"Alle im Zeitraum erfassten Defekte mit Beschreibung und aktuellem Reparaturstand."} Das PDF enth\xE4lt ggf. die Namen aus Assistenz und Technik. Namen aus der Platzbelegung werden ausgelassen.</p>
    <div class="row"><label class="field">Von<input required type="date" id="from" value="${s}" max="${n}"></label>
    <label class="field">Bis<input required type="date" id="to" value="${e.to||n}" max="${n}"></label></div>
    <p id="total" aria-live="polite"></p>
    <button class="primary" id="downloadPDF">${ct("Download")}PDF herunterladen</button>
    </form>`,"PDF-Export");let a=Y("#from"),o=Y("#to"),l=Y("#downloadPDF"),c;function u(){c=t.filter(p=>p.day>=a.value&&p.day<=o.value).sort((p,g)=>p.day.localeCompare(g.day)||p.n-g.n);let f=c.filter(p=>!p.fix).length,d=a.value&&o.value&&a.value<=o.value;l.disabled=!c.length||!d,Y("#total").textContent=d?c.length?c.length+" "+(c.length===1?"Meldung":"Meldungen")+" \xB7 "+f+" offen \xB7 "+(c.length-f)+" repariert":"Keine Meldungen im Zeitraum.":"Bitte einen g\xFCltigen Zeitraum w\xE4hlen."}u(),a.oninput=o.oninput=u,Y("#period").onsubmit=async f=>{f.preventDefault(),l.disabled=!0;try{await Lp(c,a.value,o.value,i),ft.close(),Li("PDF erstellt")}catch(d){console.error(d),Y("#total").textContent="PDF konnte nicht erstellt werden.",l.disabled=!1}}}function Lx(){let{labels:i,occupied:e,faults:t,brightness:n,shade:r,hidden:s}=Qe;return{labels:i,occupied:e,faults:t,brightness:n,shade:r,hidden:s,heat:Y("#heatMode").value,duration:Y("#duration").value}}function kx(i="Argos_Datensatz_"){let e=Fr?Ra:JSON.stringify({...De,view:Lx()},null,2);if(!e){Li("Kein lesbarer Datensatz vorhanden.");return}or(new Blob([e],{type:"application/json"}),i+Mt()+".json")}function bM(i){return[[i.students.length,"Profile"],[i.students.filter(e=>e.photo).length,"Fotos"],[Object.keys(i.names).length,"Belegungen"],[i.tools.length,"Winkelst\xFCcke"],[i.tasks.length,"Abgaben & Testate"],[i.tasks.reduce((e,t)=>e+Object.keys(t.results).length,0),"Ergebnisse"],[i.penalties.length,"Straftestate"],[i.faults.length,"Defektmeldungen"]].map(([e,t])=>"<span><b>"+e+"</b> "+t+"</span>").join("")}function SM(){let i=Pa.active(),e=_s.active();Y("#more").classList.toggle("mcpOn",e||i),Y("#more").title=["Einstellungen",e?"WebMCP aktiv":"",i?"Codex verbunden":""].filter(Boolean).join(" \xB7 "),Y("#more").setAttribute("aria-label",Y("#more").title),Y("#mcpMenu")?.classList.toggle("connected",i),Y("#webStatus")&&(Y("#webStatus").textContent=_s.status(),Y("#webMenu").classList.toggle("connected",e))}var Nx={modal:zt,toast:Li,changed:SM,getData:()=>Fr||kr?null:De,ui(i){let{action:e,n:t,device:n,fault:r,text:s}=i;if(!Gh||ft.open||Pt.value||dt&&Y("#student")?.value!==(De.names[dt]||""))throw Error("Argos ist besch\xE4ftigt. Offene Eingabe zuerst abschlie\xDFen.");if(e==="pdf")return qh(i.status==="offen",i),{status:"Vorschau ge\xF6ffnet. Zeitraum pr\xFCfen und PDF selbst herunterladen."};if(e==="timeline"||e==="heat"||e==="results"){let a={status:"Heatmap ge\xF6ffnet"};return e==="results"?$e.showMap(i.id,i.historical,i.color):a=Fn.show(i),Ct.view(nr="plan"),a}if(e==="view"){if(Ct===sl&&i.view!=="plan")throw Error("Nur der Grundriss ist verf\xFCgbar.");return Fn.toggle(!1),un(0),Ct.view(nr=i.view),{ansicht:i.view}}un(t),n&&(Oh(t,n,r),Y("#description").value=s,Y("#dialog .eyebrow").textContent+=" \xB7 Codex-Entwurf")}},Pa=pp(Nx),_s=xp({...Nx,local:Pa.show});function MM(){zt("Einstellungen",`<div class="stack">
    <div class="dataset"><h3>Kompletter Datensatz</h3>
      <p>Alle Kursdaten mit Bildern, Ger\xE4tenummern, Protokollen und Anzeigeeinstellungen in einer JSON-Datei.</p>
      <div class="actions"><button class="primary" id="backup">${ct("Download")}Datensatz exportieren</button>
      <button class="secondary" id="import">${ct("Upload")}Datensatz importieren</button></div></div>
    <button class="secondary" id="githubMenu">${ct("Cloud")}GitHub-Synchronisierung<small id="githubLabel"></small></button>
    <button id="webMenu"  class="secondary ${_s.active()?"connected":""}">${ct("Globe")}WebMCP<small id="webStatus">${_s.status()}</small></button>
    <button id="mcpMenu"  class="secondary ${Pa.active()?"connected":""}">${ct("Plug")}<span>${Pa.active()?"Codex verbunden \xB7 Verwalten":"Codex verbinden"}</span></button>
    <button id="controlsMenu"   class="secondary">${ct("SlidersHorizontal")}Steuerelemente ein- und ausblenden</button>
    <button id="timeMenu" class="secondary">${ct("ChartLine")}Zeitachse und Heatmap</button>
    <button id="manageNames" class="secondary">${ct("Sheet")}Excel-Import und Belegung</button>
    <button id="pendingFaults" class="secondary">${ct("Wrench")}Nicht gemeldete Defekte (${ka(De).length})</button>
    <button id="listFaults" class="secondary">${ct("List")}Offene Defekte</button>
    <p id="offline">Offline-Status wird gepr\xFCft \u2026</p>
    <p>Argos speichert alle Eintr\xE4ge in diesem Browserprofil. Sichere sie vor einem Browserwechsel oder dem L\xF6schen von Websitedaten. Die Sicherung enth\xE4lt auch Fotos, Matrikelnummern und Bewertungen im Klartext. Bewahre sie gesch\xFCtzt auf.</p>
    <div class="section"><h3>Als App verwenden</h3><p>In Safari \xFCber \u201EAblage \u2192 Zum Dock hinzuf\xFCgen\u201C, in Chrome \xFCber das Installationssymbol in der Adressleiste. Nutze anschlie\xDFend immer dieselbe App f\xFCr deine Kursdaten.</p></div>
    <div class="section"><h3>3D-Steuerung</h3><p>Ziehen zum Drehen, mit zwei Fingern oder dem Mausrad zoomen. Mit Rechtsklick ziehen zum Verschieben. \u2318 K \xF6ffnet die Suche. Esc f\xFChrt zur\xFCck.</p></div></div>`,"Argos"),Y("#githubMenu").onclick=vs.show,Y("#githubLabel").textContent=Hh,Y("#webMenu").onclick=_s.show,Y("#mcpMenu").onclick=Pa.show,Y("#controlsMenu").onclick=Ex,Y("#timeMenu").onclick=()=>{ft.close(),$e.active()&&$e.navigate("hall"),Fn.toggle(!0)},Y("#manageNames").onclick=uu,Y("#pendingFaults").onclick=()=>ou("pending"),Y("#listFaults").onclick=()=>ou(!0);let i=Y("#offline");i.textContent=navigator.serviceWorker?.controller?"Offline verf\xFCgbar \xB7 Daten lokal gespeichert":"Lokale App \xB7 Offline-Speicherung wird eingerichtet",navigator.serviceWorker?.ready.then(()=>i.textContent="Offline verf\xFCgbar \xB7 Daten lokal gespeichert"),Y("#backup").onclick=()=>{kx(),ft.close()},Y("#import").onclick=()=>Y("#restore").click()}Y("#restore").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!!e)try{let t=Fa(JSON.parse(await e.text())),n=t.view;delete t.view;let r=n&&typeof n=="object"&&!Array.isArray(n);zt("Datensatz importieren",`<div class="stack"><div class="summaryGrid">${bM(t)}</div>
      <p>${vs.active()?"Die GitHub-Synchronisierung wird beim Import pausiert. ":""}Der Import ersetzt alle aktuellen Kursdaten samt Protokollen. Sichere bei Bedarf zuerst den bisherigen Bestand.</p>
      ${r?'<label class="row"><input id="includeView" type="checkbox" checked>Anzeigeeinstellungen \xFCbernehmen</label>':""}
      <button class="secondary" id="saveFirst">Aktuellen Datensatz exportieren</button><button class="danger" id="apply">Datensatz vollst\xE4ndig ersetzen</button></div>`,Rt(e.name)),Y("#saveFirst").onclick=()=>kx("Argos_vor_Import_"),Y("#apply").onclick=async()=>{let s=Y("#includeView")?.checked;_s.stop(""),Pa.stop(),await vs.pause(),await ki(()=>t,"Datensatz importiert",!0)&&($e.active()&&$e.navigate("hall"),Fn.active()&&Fn.toggle(!1),$e.clearMap(),un(0),s&&Cx(n))}}catch{zt("Ung\xFCltige Sicherung","<p>Die Datei konnte nicht eingelesen werden. Deine Daten bleiben unver\xE4ndert.</p>")}};Y("#more").onclick=MM;Y("#journal").onclick=()=>ou();Y("#openFaults").onclick=()=>ou(!0);Y("#pdf").onclick=()=>qh();function Fx(){Pt.placeholder=innerWidth<390?"Suche":$e.placeholder()}window.addEventListener("resize",Fx);Fx();ys();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(i=>{console.warn(i),Li("Offline-Speicherung nicht verf\xFCgbar")});async function wM(){let i={open:yM,device:cu,hover:vM};try{Ct=await Promise.resolve().then(()=>(wx(),Mx)),Ct.update(Qe),await Ct.start(i),Ct.view(nr)}catch(e){console.warn("3D nicht verf\xFCgbar",e),Ct=sl,Ct.start(i),Ct.update(Qe)}Gh=!0,Y("#loading").hidden=!0,document.body.classList.add("ready"),Fh&&un(Fh)}var Hh="Lokal",vs=cp({role:"main",modal:zt,toast:Li,prepare(i){if(Fr)throw Error("Kursdaten vor\xFCbergehend gesperrt.");return{base:De,...dp(De,i)}},async apply({course:i,base:e}){if(De!==e||kr||Fr)throw Object.assign(Error("Lokale \xC4nderung. N\xE4chster Abgleich folgt."),{defer:!0});let t=JSON.stringify(Fa(i));if(t!==JSON.stringify(De)){if(ft.open&&!Y("#syncForm")||dt&&Y("#student")?.value!==(De.names[dt]||""))throw Object.assign(Error("Offene Eingabe zuerst abschlie\xDFen."),{defer:!0});kr=!0;try{await Fu(t),Ra=t,De=i,Uo(),Li("Technikstand aktualisiert \xB7 Protokolle erg\xE4nzt")}catch(n){throw n.message==="conflict"&&(await lu(),Uo()),Error("Lokaler Abgleich wird wiederholt.")}finally{kr=!1}}},render({connected:i,label:e,error:t,last:n}){Hh=i?e:"Lokal",Y("#githubLabel")&&(Y("#githubLabel").textContent=Hh);let r=Y("#syncBadge");r.hidden=!i,r.title="GitHub \xB7 "+e+(n?" \xB7 "+new Date(n).toLocaleTimeString("de-DE"):""),r.classList.toggle("delayed",!!t||!navigator.onLine||e==="Pausiert")}});Y("#syncBadge").onclick=vs.show;lu().then(()=>{Cx(),wM(),vs.start()});function uu(){let i=Object.keys(De.names).length;zt("Belegung",`<div class="stack">
    <div><h3>Namen aus Excel importieren</h3>
      <p>W\xE4hle eine .xlsx- oder .xls-Datei mit Platznummer und Name. Vor- und Nachnamen k\xF6nnen in getrennten Spalten stehen. Bei einem Platztausch bleiben eindeutig zuordenbare Profile erhalten. Bei Namensgleichheit die Zuordnung im Profil pr\xFCfen.</p></div>
    <button class="primary" id="chooseExcel">${ct("Upload")}Excel-Datei ausw\xE4hlen</button>
    <a class="btn secondary template" href="Platzbelegung.xlsx" download>${ct("Download")}Excel-Vorlage f\xFCr 63 Pl\xE4tze</a>
    <div class="section stack"><h3>Weitere Excel-Importe</h3>
      <div class="actions"><button id="importPeople" class="secondary">Studenten mit Fotos</button><button id="importInventory" class="secondary">Winkelst\xFCcke</button></div></div>
    <div class="section stack"><div><h3>Alle Pl\xE4tze freigeben</h3><p>Die Pl\xE4tze werden frei. Profile, Ergebnisse und ausgegebene Winkelst\xFCcke bleiben erhalten.</p></div>
      <button class="danger" id="resetNames" ${i?"":"disabled"}>${ct("Trash2")}Alle Namen zur\xFCcksetzen</button>
    </div></div>`,i+" von 63 Pl\xE4tzen besetzt"),Y("#importPeople").onclick=()=>Uh("students"),Y("#importInventory").onclick=()=>Uh("tools"),Y("#chooseExcel").onclick=()=>Y("#workbook").click(),Y("#resetNames").onclick=()=>{zt("Alle Namen zur\xFCcksetzen?",`<div class="stack">
      <p>Du gibst ${i===1?"einen Platz":i+" Pl\xE4tze"} frei. Alle Defekte, Reparaturen und bisherigen Belegungen bleiben im Protokoll erhalten.</p>
      <div class="actions"><button id="abortReset">Abbrechen</button><button class="danger" id="confirmReset">Jetzt zur\xFCcksetzen</button></div>
    </div>`,"Kurswechsel"),Y("#abortReset").onclick=uu,Y("#confirmReset").onclick=async()=>{await ki(Up,"Alle Pl\xE4tze freigegeben")&&(dt&&(Y("#student").value=""),Pt.value="",ir())}}}Y("#roster").onclick=uu;function TM(i){let e="";for(let t=i+1;t>0;t=Math.floor((t-1)/26))e=String.fromCharCode(65+(t-1)%26)+e;return e}function AM(i){let e=Y("#mapping");if(!e)return;let{cols:t,start:n,num:r,name:s,second:a}=Np(i);if(t.length<2){e.innerHTML="<p>Das Blatt braucht mindestens zwei Spalten. W\xE4hle ein anderes Blatt oder verwende die Vorlage.</p>";return}let o=i.find(f=>f.line===n-1)?.cells||{};function l(f,d,p,g=!1){let x=t.map(m=>{let h=o[m]??i.find(S=>S.line>=n&&S.cells[m]!=null)?.cells[m]??"";return'<option value="'+m+'" '+(p===m?"selected":"")+">"+TM(m)+" \xB7 "+Rt(String(h).slice(0,42))+"</option>"}).join("");return`<label class="field">${d}<select id="${f}">${g?'<option value="-1">Keine</option>':""}${x}</select></label>`}e.innerHTML=`<div class="mapGrid">
    ${l("seatCol","Platznummer",r)}
    <label class="field">Erste Datenzeile<input id="startRow" type="number" min="1" value="${n}"></label>
    ${l("nameCol","Name oder Vorname",s)}
    ${l("lastCol","Zweite Namensspalte",a,!0)}
    </div><div id="validation" aria-live="polite"></div><div class="scroll preview"></div>
    <button class="primary" id="applyExcel" disabled>\xDCbernehmen</button>`;let c=f=>Number(Y("#"+f).value);function u(){let{changes:f,errors:d,empty:p,same:g}=Fp(i,{start:c("startRow"),num:c("seatCol"),name:c("nameCol"),second:c("lastCol")},De.names),x=f.filter(S=>S.before).length,m=Y("#validation"),h=Y("#applyExcel");h.disabled=!!d.length||!f.length,m.innerHTML=d.length?`<div class="errorList"><b>Bitte Zuordnung pr\xFCfen</b><p>${d.slice(0,5).map(Rt).join("<br>")}</p>${d.length>5?"Weitere Fehler ("+(d.length-5)+")":""}</div>`:`<h3>${f.length?f.length-x+" neu belegt, "+x+" ersetzt":"Keine \xC4nderungen"}</h3>
      <p>${p?p+" leere Namen. ":""}${g?g+" unver\xE4nderte Namen. ":""}Leere und fehlende Eintr\xE4ge \xE4ndern die Belegung nicht.</p>`,Y(".preview").innerHTML=f.length?`<table><thead><tr><th>Platz</th><th>Bisher</th><th>Neu</th></tr></thead><tbody>${f.map(S=>"<tr><td>"+String(S.n).padStart(2,"0")+"</td><td>"+Rt(S.before||"Frei")+"</td><td>"+Rt(S.after)+"</td></tr>").join("")}</tbody></table>`:"",h.textContent=f.length===1?"1 Zuordnung \xFCbernehmen":f.length+" Zuordnungen \xFCbernehmen",h.onclick=async()=>{h.disabled||await ki(S=>tl(S,f),"Belegung gespeichert")&&(Pt.value="",ir())}}Y(".mapGrid").oninput=u,u()}Y("#workbook").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!e)return;zt("Excel-Import",`<div class="stack"><div id="sheetSelect"></div>
    <div id="mapping" class="stack"><p>Datei wird lokal gelesen \u2026</p></div>
    <button id="pickAgain">Andere Datei ausw\xE4hlen</button></div>`,Rt(e.name),!0);let t=Y("#mapping"),n,r;function s(){clearTimeout(r),n?.terminate(),ft.removeEventListener("close",s)}function a(o){s(),t.innerHTML="";let l=document.createElement("p");l.textContent=o,t.appendChild(l)}if(Y("#pickAgain").onclick=()=>{s(),uu(),Y("#workbook").click()},!/\.xlsx?$/i.test(e.name)||!e.size||e.size>20*1024*1024)return a("W\xE4hle eine Excel-Datei im Format .xlsx oder .xls bis 20 MB.");ft.addEventListener("close",s);try{let o=await e.arrayBuffer();if(!t.isConnected||!ft.open)return;n=new Worker("import-worker.js"),n.onerror=()=>a("Der Import konnte nicht starten. Bitte lade die App neu."),n.onmessage=({data:l})=>{if(!t.isConnected||!ft.open){s();return}if(l.error)return a("Die Datei lie\xDF sich nicht lesen. Bitte als Excel-Arbeitsmappe ohne Kennwort speichern.");if(l.sheets){let c=document.createElement("label");c.className="field",c.textContent="Tabellenblatt";let u=document.createElement("select");u.id="sheet",l.sheets.forEach((f,d)=>u.add(new Option(f,d))),c.appendChild(u),Y("#sheetSelect").append(c),u.onchange=()=>{t.innerHTML="<p>Tabellenblatt wird gelesen \u2026</p>",n.postMessage({index:+u.value})},u.onchange()}else l.index===+Y("#sheet").value&&(clearTimeout(r),AM(l.rows))},r=setTimeout(()=>a("Die Verarbeitung dauert zu lange. Bitte die Namensliste in einer eigenen Arbeitsmappe speichern."),2e4),n.postMessage({file:o},[o])}catch{a("Datei konnte nicht ge\xF6ffnet werden. Bitte w\xE4hle sie erneut aus.")}};})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/**
 * @license lucide v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
