(()=>{var sx=Object.defineProperty;var ri=(i,e)=>()=>(i&&(e=i(i=0)),e);var ax=(i,e)=>{for(var t in e)sx(i,t,{get:e[t],enumerable:!0})};function Th(i){if(i?.version===2&&i.penalties===void 0&&(i.penalties=[]),i?.version!==1)return i;Object.assign(i,Wc(),{version:2});for(let[e,t]of Object.entries(i.names))if(t){let n=ls(t,+e);i.students.push(n);let r=i.assignments.filter(s=>s.n===+e).sort((s,a)=>a.at-s.at)[0];if(r?.after===t){i.events.push({student:n.id,at:r.at,text:"Platz "+e+" zugeordnet"});for(let s of i.faults)s.n===n.seat&&s.name===t&&s.at>=r.at&&(s.student=n.id)}}return i}function $t(i,e,t={}){i.events.push({...t,at:Date.now(),text:e})}function Cr(i,e,t,n){if(e.seat===t)return;if(t&&ai(i,t))throw Error("Platz ist schon belegt.");let r=Date.now();e.seat&&(i.assignments.push({n:e.seat,before:e.name,after:"",day:n,at:r}),delete i.names[e.seat]),$t(i,t?"Platz "+t+" zugeordnet"+(e.seat?" (vorher "+e.seat+")":""):"Platz "+e.seat+" freigegeben",{student:e.id}),e.seat=t,t&&(i.names[t]=e.name,i.assignments.push({n:t,before:"",after:e.name,day:n,at:r}))}function Ah(i,e,t){let n=e.filter(a=>(i.names[a.n]||"")!==a.after),r=new Map;for(let a of n)r.set(a.after,(r.get(a.after)||0)+1);let s=n.map(a=>ai(i,a.n));for(let a of s)a&&(a.seat=0);for(let[a,{n:o,after:l}]of n.entries()){let c=i.names[o]||"",f=i.students.filter(u=>!u.archived&&!u.seat&&u.name===l);if(s[a]&&$t(i,"Platz "+o+" freigegeben",{student:s[a].id}),l){let u=f.length===1&&r.get(l)===1?f[0]:null;u||(u=ls(l),i.students.push(u)),u.seat=o,i.names[o]=l,$t(i,"Platz "+o+" zugeordnet",{student:u.id})}else delete i.names[o];i.assignments.push({n:o,before:c,after:l,at:Date.now(),day:t})}}function Mo(i,e){let t=i.tools.find(s=>s.id===e.id);e.status!==1&&(e.student="");let n=s=>"Nr. "+s.number+" \xB7 "+An[s.status]+(s.student?" \xB7 "+oi(st(i,s.student)):"");if(t&&JSON.stringify(t)===JSON.stringify(e))return;let r=(t?n(t)+" \u2192 ":"Winkelst\xFCck angelegt \xB7 ")+n(e)+((t?.notes||"")!==e.notes?" \xB7 "+(e.notes||"Notiz entfernt"):"");$t(i,r,{tool:e.id,student:e.student,previous:t?.student||""}),t?Object.assign(t,e):i.tools.push(e)}function Xc(i,e,t){let n=i.tasks.find(r=>r.id===e);for(let[r,s]of Object.entries(t)){let a=n.results[r];if(s&&a&&s.value===a.value&&s.note===a.note&&s.day===a.day||!s&&!a)continue;s?n.results[r]={...s,seat:a?.seat??st(i,r).seat}:delete n.results[r];let o=l=>l?cs(n,l.value)+" ("+l.day.split("-").reverse().join(".")+")"+(l.note?" \xB7 "+l.note:""):"Offen";$t(i,n.title+" \xB7 "+(a?o(a)+" \u2192 ":"")+o(s),{student:r,task:e})}}function xa(i,e){let t=e.map(l=>i.results[l.id]?.value).filter(l=>l!=null).sort((l,c)=>l-c),n=t.length,r=n?t.reduce((l,c)=>l+c,0)/n:null,s=t.filter(l=>So(i,l)).length,a=i.kind==="grade"?6:i.kind==="points"?10:2,o=Array(a).fill(0);for(let l of t)o[i.kind==="grade"?Math.floor(l)-1:i.kind==="pass"?l:Math.min(9,Math.floor(10*l/i.max))]++;return{n,missing:e.length-n,ok:s,failed:n-s,mean:r,counts:o,rate:n?100*s/n:null,min:t[0],max:t.at(-1),median:n?(t[Math.floor(n/2)]+t[Math.floor((n-1)/2)])/2:null,sd:n?Math.sqrt(t.reduce((l,c)=>l+(c-r)**2,0)/n):null}}function Eh(i,e){let t=h=>{if(!h)throw Error("Ung\xFCltige Argos-Daten")},n=(h,m=100)=>typeof h=="string"&&h.length<=m,r=h=>n(h)&&h.trim().length,s=new Set,a=h=>{let m=new Set;t(Array.isArray(h));for(let T of h)t(n(T.id)&&/^[a-z0-9-]+$/.test(T.id)&&!s.has(T.id)),s.add(T.id),m.add(T.id);return m},o=a(i.students),l=a(i.tools),c=a(i.tasks),f=h=>Number.isInteger(h)&&h>=0&&h<=63,u=new Set,d=new Set,p=new Set;for(let h of i.students)t(r(h.name)&&n(h.matric)&&n(h.notes,2e3)&&typeof h.archived=="boolean"&&f(h.seat)),t(h.photo===""||n(h.photo,2e5)&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(h.photo)),h.matric&&(t(!d.has(De(h.matric))),d.add(De(h.matric))),h.seat&&(t(!h.archived&&!u.has(h.seat)&&i.names[h.seat]===h.name),u.add(h.seat));t(Object.keys(i.names).filter(h=>i.names[h]).length===u.size);for(let h of i.tools)t(r(h.number)&&!p.has(De(h.number))&&[0,1,2].includes(h.status)&&n(h.notes,2e3)),p.add(De(h.number)),t(h.status===1?o.has(h.student)&&!st(i,h.student).archived:h.student==="");let g=h=>h&&typeof h=="object"&&!Array.isArray(h);t(g(i.serials));let x=new Set;for(let[h,m]of Object.entries(i.serials)){t(f(+h)&&+h>0&&String(+h)===h&&g(m)&&n(m[1])&&n(m[7]));for(let T of[1,7])if(m[T]){let y=T+De(m[T]);t(!x.has(y)),x.add(y)}}for(let h of i.tasks){t(r(h.title)&&Object.hasOwn(Er,h.kind)&&e(h.day)&&g(h.results)&&n(h.notes,2e3)),t(Number.isFinite(h.max)&&h.max>0&&h.max<=1e5&&os(h,h.pass)),t(h.kind==="points"||(h.kind==="grade"?h.max===6:h.max===1&&h.pass===1));for(let[m,T]of Object.entries(h.results))t(o.has(m)&&os(h,T.value)&&f(T.seat)&&e(T.day)&&n(T.note,1e3))}a(i.penalties);for(let h of i.penalties)t(o.has(h.student)&&f(h.seat)&&["yellow","red"].includes(h.color)&&e(h.day)&&n(h.note,1e3)&&h.note.trim());t(Array.isArray(i.events));for(let h of i.events)t(Number.isSafeInteger(h.at)&&h.at>0&&n(h.text,8e3)&&(!h.student||o.has(h.student))&&(!h.previous||o.has(h.previous))&&(!h.task||c.has(h.task))&&(!h.tool||l.has(h.tool))&&(!h.n||f(h.n)&&[1,7].includes(h.d)));for(let h of i.faults)t(!h.student||o.has(h.student))}function qc(i,e,t=!1){let n=i.penalties.findIndex(a=>a.id===e.id),r=i.penalties[n];if(r&&r.student!==e.student)throw Error("Profil stimmt nicht \xFCberein.");let s=a=>(a.color==="red"?"Rot":"Gelb")+" \xB7 "+a.day.split("-").reverse().join(".")+(a.seat?" \xB7 Platz "+a.seat:" \xB7 Ohne Platz")+" \xB7 "+a.note;if(t){if(!r)throw Error("Eintrag fehlt.");i.penalties.splice(n,1)}else r?i.penalties[n]=e:i.penalties.push(e);$t(i,"Straftestat "+(t?"zur\xFCckgenommen \xB7 "+s(r):r?"ge\xE4ndert \xB7 "+s(r)+" \u2192 "+s(e):"eingetragen \xB7 "+s(e)),{student:e.student})}function Ch(i,e,t="all"){let n=Array.from({length:64},()=>[]),r=Array(64).fill(null),s=[],a=0;for(let o of i.penalties){if(t!=="all"&&o.color!==t)continue;a++;let l=st(i,o.student),c=e?o.seat:l.seat;c&&n[c].push({s:l,p:o})}for(let o=1;o<=63;o++)if(n[o].length){let l=n[o].filter(f=>f.p.color==="red").length,c=n[o].length-l;r[o]=l?1:0,s[o]="Platz "+String(o).padStart(2,"0")+" \xB7 "+c+" gelb \xB7 "+l+" rot"}return{groups:n,weights:r,titles:s,total:a,mode:"penalties"}}var An,Er,Zi,De,Wc,ls,st,ai,oi,si,cs,So,wh,os,Ai=ri(()=>{An=["Im Lager","Ausgegeben","In Reparatur"],Er={points:"Punkte",grade:"Note",pass:"Testat"},Zi=()=>crypto.randomUUID(),De=i=>String(i??"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replaceAll("\xDF","ss"),Wc=()=>({students:[],tools:[],tasks:[],penalties:[],events:[],serials:{}}),ls=(i,e=0)=>({id:Zi(),name:i,seat:e,matric:"",photo:"",notes:"",archived:!1}),st=(i,e)=>i.students.find(t=>t.id===e),ai=(i,e)=>i.students.find(t=>t.seat===e),oi=i=>i.name+(i.matric?" \xB7 "+i.matric:""),si=i=>i==null?"\u2013":i.toLocaleString("de-DE",{maximumFractionDigits:2}),cs=(i,e)=>e==null?"Offen":i.kind==="pass"?e?"Bestanden":"Nicht bestanden":si(e)+(i.kind==="points"?" / "+si(i.max):""),So=(i,e)=>i.kind==="grade"?e<=i.pass:e>=i.pass,wh=(i,e)=>i.kind==="grade"?(6-e)/5:e/i.max,os=(i,e)=>Number.isFinite(e)&&(i.kind==="pass"?e===0||e===1:e>=(i.kind==="grade"?1:0)&&e<=i.max)});function Mt(){let i=new Date;return new Date(i.getTime()-i.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Yc(i){return typeof i=="string"&&/^\d{4}-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i}function wo(i){let e=(a,o=100)=>typeof a=="string"&&a.length<=o,t=a=>Number.isSafeInteger(a)&&a>0&&a<864e13,n=a=>Yc(a.day)&&t(a.at)&&e(a.text,1600),r=(a,o)=>a&&typeof a=="object"&&!Array.isArray(a)&&Object.entries(a).every(([l,c])=>jt.includes(+l)&&String(+l)===l&&o(c)),s=new Set;if(![1,2].includes(i?.version)||!r(i.names,a=>e(a))||!r(i.lamps,a=>typeof a=="boolean")||!Array.isArray(i.assignments)||!i.assignments.every(a=>jt.includes(a.n)&&e(a.before)&&e(a.after)&&t(a.at)&&Yc(a.day))||!Array.isArray(i.faults)||!i.faults.every(a=>!e(a.id)||!/^[a-z0-9-]+$/.test(a.id)||s.has(a.id)?!1:(s.add(a.id),jt.includes(a.n)&&Number.isInteger(a.d)&&a.d>=1&&a.d<=7&&n(a)&&!!a.text.trim()&&e(a.name)&&(!a.fix||n(a.fix)&&a.fix.day>=a.day))))throw Error("Ung\xFCltige Kursdaten");return Th(i),Eh(i,Yc),i}function To(i,e,t){let n=[];for(let r of i.faults){if(e&&r.n!==e||t&&r.d!==t)continue;let s={n:r.n,d:r.d};n.push({...s,...r,kind:"Defekt gemeldet",icon:"Wrench"}),r.fix&&n.push({...s,...r.fix,kind:"Repariert",icon:"CircleCheck"})}if(!t)for(let r of i.assignments)e&&r.n!==e||n.push({...r,kind:r.after?r.before?"Belegung ge\xE4ndert":"Platz belegt":"Platz freigegeben",text:[r.before,r.after].filter(Boolean).join(" \u2192 "),icon:"UserRound"});for(let r of i.events||[])if(r.n&&(!e||r.n===e)&&(!t||r.d===t)){let s=new Date(r.at);n.push({...r,kind:"Ger\xE4tenummer",icon:"Box",day:new Date(r.at-s.getTimezoneOffset()*6e4).toISOString().slice(0,10)})}return n.sort((r,s)=>s.day.localeCompare(r.day)||s.at-r.at)}function Ki(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}var Jt,jt,_t,Zc,lt,Rh,Kc,Un=ri(()=>{Ai();Jt=["Arbeitsplatz","Phantomeinheit","Arbeitslampe","Handst\xFCck","Bunsenbrenner","Glasplatte mit Absaugmaul","Luftpuster","Knieanlasser"],jt=Array.from({length:63},(i,e)=>e+1),_t=i=>"Platz "+String(i).padStart(2,"0"),Zc=i=>"Reihe "+Math.ceil(i/7)+" \xB7 Sitz "+((i-1)%7+1),lt=i=>i.split("-").reverse().join(".");Rh="kursboard.daten.v1",Kc=()=>({version:2,...Wc(),names:{},lamps:{},assignments:[],faults:[]})});function tp(i,e,t,n,r,s,a,o){let l=Math.max(0,Math.floor(n-4*s)),c=Math.min(e-1,Math.ceil(n+4*s)),f=Math.max(0,Math.floor(r-4*a)),u=Math.min(t-1,Math.ceil(r+4*a));for(let d=f;d<=u;d++){let p=o*Math.exp(-.5*((d-r)/a)**2);for(let g=l;g<=c;g++)i[d*e+g]+=p*Math.exp(-.5*((g-n)/s)**2)}}function xx(i,e){for(let t=0,n=0;t<i.length;t++,n+=4){let r=Math.min(3072,Math.round(i[t]*1024))*4;e[n]=Sa[r],e[n+1]=Sa[r+1],e[n+2]=Sa[r+2],e[n+3]=255}}function ko(i){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=e.getContext("2d"),r=t.getContext("2d");e.className="heatSurface",e.setAttribute("aria-hidden","true"),e.hidden=!0,i.prepend(e);let s,a,o;function l(c,f,u,d,p,g,x=!1){if(!c||!f)return;if(e.hidden=!1,g){s||(s=document.createElement("canvas"));let _=Math.min(2,devicePixelRatio,2400/Math.max(c,f)),A=Math.round(c*_),R=Math.round(f*_);(s.width!==A||s.height!==R)&&(e.width=s.width=A,e.height=s.height=R);let I=s.getContext("2d");I.globalCompositeOperation="copy",I.drawImage(g,0,0,A,R)}let h=Math.min(1,720/Math.max(c,f)),m=Math.ceil(c*h),T=Math.ceil(f*h);(!a||t.width!==m||t.height!==T)&&(t.width=m,t.height=T,a=new Float32Array(m*T),o=r.createImageData(m,T),s||(e.width=m,e.height=T));let y=x?new Float32Array(a.length):null;a.fill(0);for(let{x:_,y:A,weight:R}of u)x&&tp(y,m,T,_*m/c-.5,A*T/f-.5,d*m/c,p*T/f,1),tp(a,m,T,_*m/c-.5,A*T/f-.5,d*m/c,p*T/f,R);x==="penalties"?vx(y,a,o.data):x?_x(y,a,o.data):xx(a,o.data),r.putImageData(o,0,0),n.globalCompositeOperation="copy",n.drawImage(t,0,0,e.width,e.height),s&&(n.globalCompositeOperation="destination-in",n.drawImage(s,0,0))}return{draw:l,hide:()=>{e.hidden=!0}}}function _x(i,e,t){let n=[[205,48,69],[255,199,66],[0,157,122]];for(let r=0;r<i.length;r++){let s=i[r],a=s?Math.min(2,2*e[r]/s):0,o=a<1?0:1;for(let l=0;l<3;l++)t[r*4+l]=n[o][l]+(n[o+1][l]-n[o][l])*(a-o);t[r*4+3]=255*Math.min(1,s*2.7)}}function vx(i,e,t){for(let n=0;n<i.length;n++){let r=i[n],s=r?e[n]/r:0,a=Math.max(0,Math.min(1,(s-.25)*2));t[4*n]=255-31*a,t[4*n+1]=209-185*a,t[4*n+2]=13+44*a,t[4*n+3]=255*Math.min(1,r*1.65)}}var Uo,np,Sa,Oo=ri(()=>{Uo=[[0,480722],[.045,755967],[.14,2415354],[.29,16772928],[.52,16750602],[.92,16721172],[1.45,14417972],[3,9175096]],np=Uo.map(([i,e])=>"#"+e.toString(16).padStart(6,"0")+" "+100*i/(1+i)/.75+"%").join(","),Sa=new Uint8ClampedArray(3073*4);for(let i=0,e=1;i<=3072;i++){let t=i/1024;for(;Uo[e][0]<t;)e++;let[n,r]=Uo[e-1],[s,a]=Uo[e],o=(t-n)/(s-n);for(let l=0;l<3;l++){let c=16-8*l;Sa[i*4+l]=(r>>c&255)*(1-o)+(a>>c&255)*o}Sa[i*4+3]=255}});function jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function bx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Sx(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function Mx(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function wx(i,e=1){return e-Math.abs(qf(i,e*2)-e)}function Tx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ex(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cx(i,e){return i+Math.random()*(e-i)}function Rx(i){return i*(.5-Math.random())}function Px(i){i!==void 0&&(op=i);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(i){return i*Ia}function Dx(i){return i*zr}function Lx(i){return(i&i-1)===0&&i!==0}function Nx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ux(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Im(){let i=Fs("canvas");return i.style.display="block",i}function Us(i){i in cp||(cp[i]=!0,console.warn(i))}function Dm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function kx(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?La:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:La,toXYZ:up,fromXYZ:fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:up,fromXYZ:fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Zu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Dr.fromArray(i,s);let o=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),f=n.dot(Dr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function lf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function $x(i,e,t,n,r,s,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Jn,o),l===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,$o),i.getVertexPosition(l,jo),i.getVertexPosition(c,Jo);let f=$x(i,e,t,n,$o,jo,Jo,Sp);if(f){let u=new O;sr.getBarycoord(Sp,$o,jo,Jo,u),r&&(f.uv=sr.getInterpolatedAttribute(r,o,l,c,u,new Le)),s&&(f.uv1=sr.getInterpolatedAttribute(s,o,l,c,u,new Le)),a&&(f.normal=sr.getInterpolatedAttribute(a,o,l,c,u,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};sr.getNormal($o,jo,Jo,d.normal),f.face=d,f.barycoord=u}return f}function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let r in n)e[r]=n[r]}return e}function jx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function al(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(vl.fromBufferAttribute(o,r),yl.fromBufferAttribute(o,s),t.distanceSqToSegment(vl,yl,pf,Np)>n)return;pf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pf);if(!(c<e.near||c>e.far))return{distance:c,point:Np.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Op(i,e,t,n,r,s,a){let o=Mf.distanceSqToPoint(i);if(o<t){let l=new O;Mf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function cl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function l0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Bp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Fm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}function c0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return $a;case"quaternion":return xi;case"bool":case"boolean":return Ui;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(i.type);if(i.times===void 0){let t=[],n=[];Fm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Wp(i,e){return i.distance-e.distance}function Rf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Rf(s[a],e,t,!0)}}function jf(i,e,t,n){let r=v0(n);switch(t){case zf:return i*e;case ql:return i*e/r.components*r.byteLength;case Yl:return i*e/r.components*r.byteLength;case Vf:return i*e*2/r.components*r.byteLength;case Zl:return i*e*2/r.components*r.byteLength;case Hf:return i*e*3/r.components*r.byteLength;case Dn:return i*e*4/r.components*r.byteLength;case Kl:return i*e*4/r.components*r.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(i){switch(i){case ti:case Uf:return{byteLength:1,components:1};case Ks:case kf:case $s:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case hr:case Gl:case zn:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var fr,dr,Xp,Pf,qp,If,Pl,yi,Jn,rn,Bn,zi,Ur,Df,Lf,Nf,Yp,ar,Zp,Kp,$p,jp,Jp,Qp,em,tm,fl,dl,nm,im,rm,sm,am,om,lm,cm,um,Il,Dl,Ll,kr,Nl,Fl,Ul,kl,Ol,fm,dm,Hi,hm,pm,mm,gm,xm,_m,Bl,_f,vm,Ff,qr,Yr,zl,Hl,so,or,ui,Ls,tn,Vl,Zr,dn,Zs,ei,ti,Uf,kf,Ks,Gl,hr,zn,$s,Wl,Xl,js,Of,Bf,zf,Hf,Dn,Ns,Js,ql,Yl,Vf,Zl,Kl,ao,oo,lo,co,$l,jl,Jl,Ql,ec,tc,nc,ic,rc,sc,ac,oc,lc,cc,uc,fc,dc,hc,pc,mc,gc,xc,_c,vc,yc,bc,Sc,Mc,Or,Br,ul,vf,yf,bf,ym,Gf,uo,Qs,bm,Sm,wc,Mm,Vi,Nt,nn,La,ft,Fr,Sf,wm,Tm,Am,Wf,Em,Cm,Rm,Pm,hl,Xf,Kn,Na,di,an,op,Ia,zr,pr,Le,Ht,O,Wu,lp,Xe,Xu,cp,up,fp,nt,_s,pl,Ox,ks,Bx,Yu,Vt,ot,ml,hi,Fa,gl,hn,Ei,Xn,zo,vs,ys,bs,Qi,er,Ir,Ma,Ho,Vo,Dr,zx,wa,Ku,vn,Ci,$u,Go,tr,ju,Wo,Ju,pi,He,Ss,qn,Hx,Vx,nr,Xo,En,dp,hp,pn,Os,Gx,pp,Ms,Ri,qo,Ta,Wx,Xx,mp,gp,xp,_p,qx,ws,Qu,wt,Yn,Pi,ef,Ii,Ts,As,vp,tf,nf,rf,sf,af,of,sr,Lm,ir,Yo,Ne,on,Yx,mn,Pn,Ot,Zo,Zx,Bt,Ua,ka,Rn,Kx,kn,cf,Es,Cn,Aa,en,In,yp,Lr,Ko,bp,$o,jo,Jo,uf,Qo,Sp,el,yt,lr,Nm,Jx,Qx,Qn,Oa,rr,Mp,wp,Ft,Cs,Rs,xl,Ba,_l,$n,e0,Bs,Hr,zs,fn,Hs,Tp,Ap,Ep,t0,Cp,nl,ff,Rp,df,za,Vs,Ha,Pp,n0,Va,cr,Ps,Ip,il,Dp,i0,Ea,Ca,Ni,hf,r0,s0,On,Nr,a0,rl,Gs,Ws,vl,yl,Lp,Ra,sl,pf,Np,Vr,Fp,Up,Ga,Wa,Xs,kp,Mf,ol,ll,Xa,qa,Ya,Za,Gr,mi,yn,Ka,bl,Sl,Fi,Ml,wl,Tl,bn,Ui,$a,gi,Al,xi,ki,_i,ja,fi,El,Um,vi,Di,wf,qs,Is,Cl,Ja,Wr,Qa,mf,zp,Hp,eo,Tf,to,Vp,Pa,gf,Af,Xr,Oi,Ef,ur,Bi,xf,no,Rl,Kf,f0,$f,d0,h0,p0,m0,g0,x0,_0,Cf,vt,Vw,Gp,io,Ys,ro,Jf=ri(()=>{fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xp=0,Pf=1,qp=2,If=1,Pl=2,yi=3,Jn=0,rn=1,Bn=2,zi=0,Ur=1,Df=2,Lf=3,Nf=4,Yp=5,ar=100,Zp=101,Kp=102,$p=103,jp=104,Jp=200,Qp=201,em=202,tm=203,fl=204,dl=205,nm=206,im=207,rm=208,sm=209,am=210,om=211,lm=212,cm=213,um=214,Il=0,Dl=1,Ll=2,kr=3,Nl=4,Fl=5,Ul=6,kl=7,Ol=0,fm=1,dm=2,Hi=0,hm=1,pm=2,mm=3,gm=4,xm=5,_m=6,Bl=7,_f="attached",vm="detached",Ff=300,qr=301,Yr=302,zl=303,Hl=304,so=306,or=1e3,ui=1001,Ls=1002,tn=1003,Vl=1004,Zr=1005,dn=1006,Zs=1007,ei=1008,ti=1009,Uf=1010,kf=1011,Ks=1012,Gl=1013,hr=1014,zn=1015,$s=1016,Wl=1017,Xl=1018,js=1020,Of=35902,Bf=35899,zf=1021,Hf=1022,Dn=1023,Ns=1026,Js=1027,ql=1028,Yl=1029,Vf=1030,Zl=1031,Kl=1033,ao=33776,oo=33777,lo=33778,co=33779,$l=35840,jl=35841,Jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,rc=37809,sc=37810,ac=37811,oc=37812,lc=37813,cc=37814,uc=37815,fc=37816,dc=37817,hc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,bc=36284,Sc=36285,Mc=36286,Or=2300,Br=2301,ul=2302,vf=2400,yf=2401,bf=2402,ym=2500,Gf=0,uo=1,Qs=2,bm=3200,Sm=3201,wc=0,Mm=1,Vi="",Nt="srgb",nn="srgb-linear",La="linear",ft="srgb",Fr=7680,Sf=519,wm=512,Tm=513,Am=514,Wf=515,Em=516,Cm=517,Rm=518,Pm=519,hl=35044,Xf="300 es",Kn=2e3,Na=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,Ia=Math.PI/180,zr=180/Math.PI;pr={DEG2RAD:Ia,RAD2DEG:zr,generateUUID:jn,clamp:$e,euclideanModulo:qf,mapLinear:bx,inverseLerp:Sx,lerp:Da,damp:Mx,pingpong:wx,smoothstep:Tx,smootherstep:Ax,randInt:Ex,randFloat:Cx,randFloatSpread:Rx,seededRandom:Px,degToRad:Ix,radToDeg:Dx,isPowerOfTwo:Lx,ceilPowerOfTwo:Nx,floorPowerOfTwo:Fx,setQuaternionFromProperEuler:Ux,normalize:ut,denormalize:Zn},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||f!==g){let h=1-o,m=l*d+c*p+f*g+u*x,T=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),R=Math.atan2(A,m*T);h=Math.sin(h*R)/A,o=Math.sin(o*R)/A}let _=o*T;if(l=l*h+d*_,c=c*h+p*_,f=f*h+g*_,u=u*h+x*_,h===1-o){let A=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=A,c*=A,f*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*u+l*p-c*d,e[t+1]=l*g+f*d+c*u-o*p,e[t+2]=c*g+f*p+o*d-l*u,e[t+3]=f*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"YZX":this._x=d*f*u+c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u-d*p*g;break;case"XZY":this._x=d*f*u-c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new O,lp=new Ht,Xe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=r[0],h=r[3],m=r[6],T=r[1],y=r[4],_=r[7],A=r[2],R=r[5],I=r[8];return s[0]=a*x+o*T+l*A,s[3]=a*h+o*y+l*R,s[6]=a*m+o*_+l*I,s[1]=c*x+f*T+u*A,s[4]=c*h+f*y+u*R,s[7]=c*m+f*_+u*I,s[2]=d*x+p*T+g*A,s[5]=d*h+p*y+g*R,s[8]=d*m+p*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*s,p=c*s-a*l,g=t*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-f*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new Xe;cp={};up=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=kx();pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Fs("canvas")),_s.width=e.width,_s.height=e.height;let r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Li(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ox=0,ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qu(r[a].image)):s.push(qu(r[a]))}else s=qu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Bx=0,Yu=new O,Vt=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,r=ui,s=dn,a=ei,o=Dn,l=ti,c=i.DEFAULT_ANISOTROPY,f=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=jn(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Ff;Vt.DEFAULT_ANISOTROPY=1;ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],h=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+h)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,A=(m+1)/2,R=(f+d)/4,I=(u+x)/4,D=(g+h)/4;return y>_&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=R/n,s=I/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=R/r,s=D/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=I/s,r=D/s),this.set(n,r,s,t),this}let T=Math.sqrt((h-g)*(h-g)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(T)<.001&&(T=1),this.x=(h-g)/T,this.y=(u-x)/T,this.z=(d-f)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Vt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fa=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gl=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(s,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Ho.subVectors(this.max,Ma),vs.subVectors(e.a,Ma),ys.subVectors(e.b,Ma),bs.subVectors(e.c,Ma),Qi.subVectors(ys,vs),er.subVectors(bs,ys),Ir.subVectors(vs,bs);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Ir.z,Ir.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Ir.z,0,-Ir.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Ir.y,Ir.x,0];return!Zu(t,vs,ys,bs,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Zu(t,vs,ys,bs,Ho))?!1:(Vo.crossVectors(Qi,er),t=[Vo.x,Vo.y,Vo.z],Zu(t,vs,ys,bs,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new O,new O,new O,new O,new O,new O,new O,new O],Xn=new O,zo=new hn,vs=new O,ys=new O,bs=new O,Qi=new O,er=new O,Ir=new O,Ma=new O,Ho=new O,Vo=new O,Dr=new O;zx=new hn,wa=new O,Ku=new O,vn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(wa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ku)),this.expandByPoint(wa.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new O,$u=new O,Go=new O,tr=new O,ju=new O,Wo=new O,Ju=new O,pi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$u.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),tr.copy(this.origin).sub($u);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Go),o=tr.dot(this.direction),l=-tr.dot(Go),c=tr.lengthSq(),f=Math.abs(1-a*a),u,d,p,g;if(f>0)if(u=a*l-o,d=a*o-l,g=s*f,u>=0)if(d>=-g)if(d<=g){let x=1/f;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($u).addScaledVector(Go,d),p}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,s){ju.subVectors(t,e),Wo.subVectors(n,e),Ju.crossVectors(ju,Wo);let a=this.direction.dot(Ju),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tr.subVectors(this.origin,e);let l=o*this.direction.dot(Wo.crossVectors(tr,Wo));if(l<0)return null;let c=o*this.direction.dot(ju.cross(tr));if(c<0||l+c>a)return null;let f=-o*tr.dot(Ju);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(e,t,n,r,s,a,o,l,c,f,u,d,p,g,x,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,u,d,p,g,x,h)}set(e,t,n,r,s,a,o,l,c,f,u,d,p,g,x,h){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*f,p=a*u,g=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,p=l*u,g=c*f,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,p=l*u,g=c*f,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,p=a*u,g=o*f,x=o*u;t[0]=l*f,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=a*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hx,e,Vx)}lookAt(e,t,n){let r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),nr.crossVectors(n,En),nr.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),nr.crossVectors(n,En)),nr.normalize(),Xo.crossVectors(En,nr),r[0]=nr.x,r[4]=Xo.x,r[8]=En.x,r[1]=nr.y,r[5]=Xo.y,r[9]=En.y,r[2]=nr.z,r[6]=Xo.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],h=n[10],m=n[14],T=n[3],y=n[7],_=n[11],A=n[15],R=r[0],I=r[4],D=r[8],S=r[12],b=r[1],L=r[5],W=r[9],X=r[13],V=r[2],q=r[6],J=r[10],te=r[14],Y=r[3],ce=r[7],de=r[11],me=r[15];return s[0]=a*R+o*b+l*V+c*Y,s[4]=a*I+o*L+l*q+c*ce,s[8]=a*D+o*W+l*J+c*de,s[12]=a*S+o*X+l*te+c*me,s[1]=f*R+u*b+d*V+p*Y,s[5]=f*I+u*L+d*q+p*ce,s[9]=f*D+u*W+d*J+p*de,s[13]=f*S+u*X+d*te+p*me,s[2]=g*R+x*b+h*V+m*Y,s[6]=g*I+x*L+h*q+m*ce,s[10]=g*D+x*W+h*J+m*de,s[14]=g*S+x*X+h*te+m*me,s[3]=T*R+y*b+_*V+A*Y,s[7]=T*I+y*L+_*q+A*ce,s[11]=T*D+y*W+_*J+A*de,s[15]=T*S+y*X+_*te+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],h=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+x*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*f-s*l*f)+h*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*f-n*c*f)+m*(-r*o*f-t*l*u+t*o*d+r*a*u-n*a*d+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],h=e[14],m=e[15],T=u*h*c-x*d*c+x*l*p-o*h*p-u*l*m+o*d*m,y=g*d*c-f*h*c-g*l*p+a*h*p+f*l*m-a*d*m,_=f*x*c-g*u*c+g*o*p-a*x*p-f*o*m+a*u*m,A=g*u*l-f*x*l-g*o*d+a*x*d+f*o*h-a*u*h,R=t*T+n*y+r*_+s*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=T*I,e[1]=(x*d*s-u*h*s-x*r*p+n*h*p+u*r*m-n*d*m)*I,e[2]=(o*h*s-x*l*s+x*r*c-n*h*c-o*r*m+n*l*m)*I,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*I,e[4]=y*I,e[5]=(f*h*s-g*d*s+g*r*p-t*h*p-f*r*m+t*d*m)*I,e[6]=(g*l*s-a*h*s-g*r*c+t*h*c+a*r*m-t*l*m)*I,e[7]=(a*d*s-f*l*s+f*r*c-t*d*c-a*r*p+t*l*p)*I,e[8]=_*I,e[9]=(g*u*s-f*x*s-g*n*p+t*x*p+f*n*m-t*u*m)*I,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*m+t*o*m)*I,e[11]=(f*o*s-a*u*s-f*n*c+t*u*c+a*n*p-t*o*p)*I,e[12]=A*I,e[13]=(f*x*r-g*u*r+g*n*d-t*x*d-f*n*h+t*u*h)*I,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*h-t*o*h)*I,e[15]=(a*u*r-f*o*r+f*n*l-t*u*l-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,d=s*c,p=s*f,g=s*u,x=a*f,h=a*u,m=o*u,T=l*c,y=l*f,_=l*u,A=n.x,R=n.y,I=n.z;return r[0]=(1-(x+m))*A,r[1]=(p+_)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(d+m))*R,r[6]=(h+T)*R,r[7]=0,r[8]=(g+y)*I,r[9]=(h-T)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ss.set(r[0],r[1],r[2]).length(),a=Ss.set(r[4],r[5],r[6]).length(),o=Ss.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let c=1/s,f=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Kn,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Kn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Na)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Kn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Kn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Na)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new O,qn=new He,Hx=new O(0,0,0),Vx=new O(1,1,1),nr=new O,Xo=new O,En=new O,dp=new He,hp=new Ht,pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hp.setFromEuler(this),this.setFromQuaternion(hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gx=0,pp=new O,Ms=new Ht,Ri=new He,qo=new O,Ta=new O,Wx=new O,Xx=new Ht,mp=new O(1,0,0),gp=new O(0,1,0),xp=new O(0,0,1),_p={type:"added"},qx={type:"removed"},ws={type:"childadded",child:null},Qu={type:"childremoved",child:null},wt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new pn,n=new Ht,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new Xe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(mp,e)}rotateY(e){return this.rotateOnAxis(gp,e)}rotateZ(e){return this.rotateOnAxis(xp,e)}translateOnAxis(e,t){return pp.copy(e).applyQuaternion(this.quaternion),this.position.add(pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mp,e)}translateY(e){return this.translateOnAxis(gp,e)}translateZ(e){return this.translateOnAxis(xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ta,qo,this.up):Ri.lookAt(qo,Ta,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_p),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qx),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_p),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Xx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new O(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Yn=new O,Pi=new O,ef=new O,Ii=new O,Ts=new O,As=new O,vp=new O,tf=new O,nf=new O,rf=new O,sf=new ot,af=new ot,of=new ot,sr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Yn.subVectors(r,t),Pi.subVectors(n,t),ef.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Pi),l=Yn.dot(ef),c=Pi.dot(Pi),f=Pi.dot(ef),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*f)*d,g=(a*f-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return sf.setScalar(0),af.setScalar(0),of.setScalar(0),sf.fromBufferAttribute(e,t),af.fromBufferAttribute(e,n),of.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sf,s.x),a.addScaledVector(af,s.y),a.addScaledVector(of,s.z),a}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),Pi.subVectors(e,t),Yn.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Yn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ts.subVectors(r,n),As.subVectors(s,n),tf.subVectors(e,n);let l=Ts.dot(tf),c=As.dot(tf);if(l<=0&&c<=0)return t.copy(n);nf.subVectors(e,r);let f=Ts.dot(nf),u=As.dot(nf);if(f>=0&&u<=f)return t.copy(r);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Ts,a);rf.subVectors(e,s);let p=Ts.dot(rf),g=As.dot(rf);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(As,o);let h=f*g-p*u;if(h<=0&&u-f>=0&&p-g>=0)return vp.subVectors(s,r),o=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(vp,o);let m=1/(h+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Yo={h:0,s:0,l:0};Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=qf(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lf(a,s,e+1/3),this.g=lf(a,s,e),this.b=lf(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return nt.workingToColorSpace(on.copy(this),e),Math.round($e(on.r*255,0,255))*65536+Math.round($e(on.g*255,0,255))*256+Math.round($e(on.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Nt){nt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Yo);let n=Da(ir.h,Yo.h,t),r=Da(ir.s,Yo.s,t),s=Da(ir.l,Yo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ne;Ne.NAMES=Lm;Yx=0,mn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ur,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ot=new O,Zo=new Le,Zx=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}},Ua=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ka=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Rn=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kx=0,kn=new He,cf=new wt,Es=new O,Cn=new hn,Aa=new hn,en=new O,In=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?ka:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return cf.lookAt(e),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Cn.min,Aa.min),Cn.expandByPoint(en),en.addVectors(Cn.max,Aa.max),Cn.expandByPoint(en)):(Cn.expandByPoint(Aa.min),Cn.expandByPoint(Aa.max))}Cn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)en.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),en.add(Es)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let c=new O,f=new O,u=new O,d=new Le,p=new Le,g=new Le,x=new O,h=new O;function m(D,S,b){c.fromBufferAttribute(n,D),f.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),f.sub(c),u.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),h.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),o[D].add(x),o[S].add(x),o[b].add(x),l[D].add(h),l[S].add(h),l[b].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,S=T.length;D<S;++D){let b=T[D],L=b.start,W=b.count;for(let X=L,V=L+W;X<V;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new O,_=new O,A=new O,R=new O;function I(D){A.fromBufferAttribute(r,D),R.copy(A);let S=o[D];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(R,S);let L=_.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,S=T.length;D<S;++D){let b=T[D],L=b.start,W=b.count;for(let X=L,V=L+W;X<V;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,f=new O,u=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),h=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,h),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,h),o.add(f),l.add(f),c.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f),p=0,g=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let m=0;m<f;m++)d[g++]=c[p++]}return new Bt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yp=new He,Lr=new pi,Ko=new vn,bp=new O,$o=new O,jo=new O,Jo=new O,uf=new O,Qo=new O,Sp=new O,el=new O,yt=class extends wt{constructor(e=new In,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Qo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],u=s[l];f!==0&&(uf.fromBufferAttribute(u,e),a?Qo.addScaledVector(uf,f):Qo.addScaledVector(uf.sub(t),f))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Lr.copy(e.ray).recast(e.near),!(Ko.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ko,bp)===null||Lr.origin.distanceToSquared(bp)>(e.far-e.near)**2))&&(yp.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(yp),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let h=d[g],m=a[h.materialIndex],T=Math.max(h.start,p.start),y=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let _=T,A=y;_<A;_+=3){let R=o.getX(_),I=o.getX(_+1),D=o.getX(_+2);r=tl(this,m,e,n,c,f,u,R,I,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let h=g,m=x;h<m;h+=3){let T=o.getX(h),y=o.getX(h+1),_=o.getX(h+2);r=tl(this,a,e,n,c,f,u,T,y,_),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let h=d[g],m=a[h.materialIndex],T=Math.max(h.start,p.start),y=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let _=T,A=y;_<A;_+=3){let R=_,I=_+1,D=_+2;r=tl(this,m,e,n,c,f,u,R,I,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let h=g,m=x;h<m;h+=3){let T=h,y=h+1,_=h+2;r=tl(this,a,e,n,c,f,u,T,y,_),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}};lr=class i extends In{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(f,3)),this.setAttribute("uv",new Rn(u,2));function g(x,h,m,T,y,_,A,R,I,D,S){let b=_/I,L=A/D,W=_/2,X=A/2,V=R/2,q=I+1,J=D+1,te=0,Y=0,ce=new O;for(let de=0;de<J;de++){let me=de*L-X;for(let Fe=0;Fe<q;Fe++){let We=Fe*b-W;ce[x]=We*T,ce[h]=me*y,ce[m]=V,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[h]=0,ce[m]=R>0?1:-1,f.push(ce.x,ce.y,ce.z),u.push(Fe/I),u.push(1-de/D),te+=1}}for(let de=0;de<D;de++)for(let me=0;me<I;me++){let Fe=d+me+q*de,We=d+me+q*(de+1),it=d+(me+1)+q*(de+1),he=d+(me+1)+q*de;l.push(Fe,We,he),l.push(We,it,he),Y+=6}o.addGroup(p,Y,S),p+=Y,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Nm={clone:Kr,merge:ln},Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oa=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new O,Mp=new Le,wp=new Le,Ft=class extends Oa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,wp),t.subVectors(wp,Mp)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Rs=1,xl=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let s=new Ft(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let a=new Ft(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Cs,Rs,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Cs,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Vt{constructor(e=[],t=qr,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lr(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:zi});s.uniforms.tEquirect.value=t;let a=new yt(r,s),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=dn),new xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},$n=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,n),m=this._getHandJoint(c,x);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hr=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new O,Hs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tp=new O,Ap=new ot,Ep=new ot,t0=new O,Cp=new He,nl=new O,ff=new vn,Rp=new He,df=new pi,za=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ff.copy(this.boundingSphere),ff.applyMatrix4(r),e.ray.intersectsSphere(ff)!==!1&&(Rp.copy(r).invert(),df.copy(e.ray).applyMatrix4(Rp),!(this.boundingBox!==null&&df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ap.fromBufferAttribute(r.attributes.skinIndex,e),Ep.fromBufferAttribute(r.attributes.skinWeight,e),Tp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Ep.getComponent(s);if(a!==0){let o=Ap.getComponent(s);Cp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(t0.copy(Tp).applyMatrix4(Cp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vs=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ha=class extends Vt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=tn,f=tn,u,d){super(null,a,o,l,c,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pp=new He,n0=new He,Va=class i{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:n0;Pp.multiplyMatrices(o,t[s]),Pp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ha(t,e,e,Dn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Vs),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},cr=class extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new He,Ip=new He,il=[],Dp=new hn,i0=new He,Ea=new yt,Ca=new vn,Ni=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Dp.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Ca.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ps),Ip.multiplyMatrices(n,Ps),Ea.matrixWorld=Ip,Ea.raycast(e,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=s,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(r*this.count),r,this.count,ql,zn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hf=new O,r0=new O,s0=new Xe,On=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hf.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||s0.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nr=new vn,a0=new Le(.5,.5),rl=new O,Gs=class{constructor(e=new On,t=new On,n=new On,r=new On,s=new On,a=new On){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],p=s[7],g=s[8],x=s[9],h=s[10],m=s[11],T=s[12],y=s[13],_=s[14],A=s[15];if(r[0].setComponents(c-a,p-f,m-g,A-T).normalize(),r[1].setComponents(c+a,p+f,m+g,A+T).normalize(),r[2].setComponents(c+o,p+u,m+x,A+y).normalize(),r[3].setComponents(c-o,p-u,m-x,A-y).normalize(),n)r[4].setComponents(l,d,h,_).normalize(),r[5].setComponents(c-l,p-d,m-h,A-_).normalize();else if(r[4].setComponents(c-l,p-d,m-h,A-_).normalize(),t===Kn)r[5].setComponents(c+l,p+d,m+h,A+_).normalize();else if(t===Na)r[5].setComponents(l,d,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=a0.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ws=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new O,yl=new O,Lp=new He,Ra=new pi,sl=new vn,pf=new O,Np=new O,Vr=class extends wt{constructor(e=new In,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)vl.fromBufferAttribute(t,r-1),yl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=vl.distanceTo(yl);e.setAttribute("lineDistance",new Rn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),sl.radius+=s,e.ray.intersectsSphere(sl)===!1)return;Lp.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(Lp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,h=g-1;x<h;x+=c){let m=f.getX(x),T=f.getX(x+1),y=al(this,e,Ra,l,m,T,x);y&&t.push(y)}if(this.isLineLoop){let x=f.getX(g-1),h=f.getX(p),m=al(this,e,Ra,l,x,h,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,h=g-1;x<h;x+=c){let m=al(this,e,Ra,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=al(this,e,Ra,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};Fp=new O,Up=new O,Ga=class extends Vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fp.fromBufferAttribute(t,r),Up.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fp.distanceTo(Up);e.setAttribute("lineDistance",new Rn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kp=new He,Mf=new pi,ol=new vn,ll=new O,Xa=class extends wt{constructor(e=new In,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ol.radius+=s,e.ray.intersectsSphere(ol)===!1)return;kp.copy(r).invert(),Mf.copy(e.ray).applyMatrix4(kp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let h=c.getX(g);ll.fromBufferAttribute(u,h),Op(ll,h,l,r,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)ll.fromBufferAttribute(u,g),Op(ll,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};qa=class extends Vt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ya=class extends Vt{constructor(e,t,n=hr,r,s,a,o=tn,l=tn,c,f=Ns,u=1){if(f!==Ns&&f!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Za=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gr=class i extends In{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=e/o,d=t/l,p=[],g=[],x=[],h=[];for(let m=0;m<f;m++){let T=m*d-a;for(let y=0;y<c;y++){let _=y*u-s;g.push(_,-T,0),x.push(0,0,1),h.push(y/o),h.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let y=T+c*m,_=T+c*(m+1),A=T+1+c*(m+1),R=T+1+c*m;p.push(y,_,R),p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(x,3)),this.setAttribute("uv",new Rn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mi=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ka=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yf:s=e,o=2*t-n;break;case bf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:a=e,l=2*n-t;break;case bf:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,h=x*g,m=-d*h+2*d*x-d*g,T=(1+d)*h+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*h+(1.5+p)*x+.5*g,_=p*h-p*x;for(let A=0;A!==o;++A)s[A]=m*a[f+A]+T*a[c+A]+y*a[l+A]+_*a[u+A];return s}},wl=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(r-t),u=1-f;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*f;return s}},Tl=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cl(t,this.TimeBufferType),this.values=cl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cl(e.times,Array),values:cl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&o0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ul,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Br;Ui=class extends bn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Or;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;$a=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName="color";gi=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};gi.prototype.ValueTypeName="number";Al=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Ht.slerpFlat(s,0,a,c-o,a,c,l);return s}},xi=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;ki=class extends bn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Or;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;_i=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};_i.prototype.ValueTypeName="vector";ja=class{constructor(e="",t=-1,n=[],r=ym){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(u0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(bn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let f=l0(l);l=Bp(l,1,f),c=Bp(c,1,f),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],f=c.name.match(s);if(f&&f.length>1){let u=f[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let h=[],m=[];Fm(p,h,m,g),h.length!==0&&x.push(new u(d,h,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let h=[],m=[];for(let T=0;T!==d[g].morphTargets.length;++T){let y=d[g];h.push(y.time),m.push(y.morphTarget===x?1:0)}r.push(new gi(".morphTargetInfluence["+x+"]",h,m))}l=p.length*a}else{let p=".bones["+t[u].name+"]";n(_i,p+".position",d,"pos",r),n(xi,p+".quaternion",d,"rot",r),n(_i,p+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},El=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Um=new El,vi=class{constructor(e){this.manager=e!==void 0?e:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";Di={},wf=class extends Error{constructor(e,t){super(e),this.response=t}},qs=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=fi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:r});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=Di[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,h=new ReadableStream({start(m){T();function T(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let R=0,I=f.length;R<I;R++){let D=f[R];D.onProgress&&D.onProgress(A)}m.enqueue(_),T()}},y=>{m.error(y)})}}});return new Response(h)}else throw new wf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{fi.add(`file:${e}`,c);let f=Di[e];delete Di[e];for(let u=0,d=f.length;u<d;u++){let p=f[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let f=Di[e];if(f===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let u=0,d=f.length;u<d;u++){let p=f[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Is=new WeakMap,Cl=class extends vi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Is.get(a);u===void 0&&(u=[],Is.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Fs("img");function l(){f(),t&&t(this);let u=Is.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Is.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),fi.remove(`image:${e}`);let d=Is.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Is.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},Ja=class extends vi{constructor(e){super(e)}load(e,t,n,r){let s=new Vt,a=new Cl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Wr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qa=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mf=new He,zp=new O,Hp=new O,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zp.setFromMatrixPosition(e.matrixWorld),t.position.copy(zp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=class extends eo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},to=class extends Wr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vp=new He,Pa=new O,gf=new O,Af=class extends eo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pa),gf.copy(n.position),gf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gf),n.updateMatrixWorld(),r.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp,n.coordinateSystem,n.reversedDepth)}},Xr=class extends Wr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oi=class extends Oa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends eo{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xf=new WeakMap,no=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=fi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(xf.has(a)===!0)r&&r(xf.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return fi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),xf.set(l,c),fi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Rl=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Kf="\\[\\]\\.:\\/",f0=new RegExp("["+Kf+"]","g"),$f="[^"+Kf+"]",d0="[^"+Kf.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",$f),p0=/(WCOD+)?/.source.replace("WCOD",d0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),x0=new RegExp("^"+h0+p0+m0+g0+"$"),_0=["material","materials","bones","map"],Cf=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);_0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Cf;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Vw=new Float32Array(1),Gp=new He,io=class{constructor(e,t,n=0,r=1/0){this.ray=new pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gp),this}intersectObject(e,t=!0,n=[]){return Rf(e,this,n,t),n.sort(Wp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Rf(e[r],this,n,t);return n.sort(Wp),n}};Ys=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ro=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function ag(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function b0(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}function ny(i,e,t,n,r,s,a){let o=new Ne(0),l=s===!0?0:1,c,f,u=null,d=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,A=g(y);A===null?m(o,l):A&&A.isColor&&(m(A,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===so)?(f===void 0&&(f=new yt(new lr(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Kr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),$r.copy(_.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler($r)),f.material.toneMapped=nt.getTransfer(A.colorSpace)!==ft,(u!==A||d!==A.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new yt(new Gr(2,2),new Qn({name:"BackgroundMaterial",uniforms:Kr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Tc,Zf(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,_,a)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:x,addToRenderList:h,dispose:T}}function iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(b,L,W,X,V){let q=!1,J=u(X,W,L);s!==J&&(s=J,c(s.object)),q=p(b,X,W,V),q&&g(b,X,W,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(b,L,W,X),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,L,W){let X=W.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let q=V[L.id];q===void 0&&(q={},V[L.id]=q);let J=q[X];return J===void 0&&(J=d(l()),q[X]=J),J}function d(b){let L=[],W=[],X=[];for(let V=0;V<t;V++)L[V]=0,W[V]=0,X[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:X,object:b,attributes:{},index:null}}function p(b,L,W,X){let V=s.attributes,q=L.attributes,J=0,te=W.getAttributes();for(let Y in te)if(te[Y].location>=0){let de=V[Y],me=q[Y];if(me===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),de===void 0||de.attribute!==me||me&&de.data!==me.data)return!0;J++}return s.attributesNum!==J||s.index!==X}function g(b,L,W,X){let V={},q=L.attributes,J=0,te=W.getAttributes();for(let Y in te)if(te[Y].location>=0){let de=q[Y];de===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let me={};me.attribute=de,de&&de.data&&(me.data=de.data),V[Y]=me,J++}s.attributes=V,s.attributesNum=J,s.index=X}function x(){let b=s.newAttributes;for(let L=0,W=b.length;L<W;L++)b[L]=0}function h(b){m(b,0)}function m(b,L){let W=s.newAttributes,X=s.enabledAttributes,V=s.attributeDivisors;W[b]=1,X[b]===0&&(i.enableVertexAttribArray(b),X[b]=1),V[b]!==L&&(i.vertexAttribDivisor(b,L),V[b]=L)}function T(){let b=s.newAttributes,L=s.enabledAttributes;for(let W=0,X=L.length;W<X;W++)L[W]!==b[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function y(b,L,W,X,V,q,J){J===!0?i.vertexAttribIPointer(b,L,W,V,q):i.vertexAttribPointer(b,L,W,X,V,q)}function _(b,L,W,X){x();let V=X.attributes,q=W.getAttributes(),J=L.defaultAttributeValues;for(let te in q){let Y=q[te];if(Y.location>=0){let ce=V[te];if(ce===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){let de=ce.normalized,me=ce.itemSize,Fe=e.get(ce);if(Fe===void 0)continue;let We=Fe.buffer,it=Fe.type,he=Fe.bytesPerElement,re=it===i.INT||it===i.UNSIGNED_INT||ce.gpuType===Gl;if(ce.isInterleavedBufferAttribute){let oe=ce.data,ve=oe.stride,Pe=ce.offset;if(oe.isInstancedInterleavedBuffer){for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te,oe.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<Y.locationSize;Te++)h(Y.location+Te);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Te=0;Te<Y.locationSize;Te++)y(Y.location+Te,me/Y.locationSize,it,de,ve*he,(Pe+me/Y.locationSize*Te)*he,re)}else{if(ce.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe,ce.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let oe=0;oe<Y.locationSize;oe++)h(Y.location+oe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let oe=0;oe<Y.locationSize;oe++)y(Y.location+oe,me/Y.locationSize,it,de,me*he,me/Y.locationSize*oe*he,re)}}else if(J!==void 0){let de=J[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(Y.location,de);break;case 3:i.vertexAttrib3fv(Y.location,de);break;case 4:i.vertexAttrib4fv(Y.location,de);break;default:i.vertexAttrib1fv(Y.location,de)}}}}T()}function A(){D();for(let b in n){let L=n[b];for(let W in L){let X=L[W];for(let V in X)f(X[V].object),delete X[V];delete L[W]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let W in L){let X=L[W];for(let V in X)f(X[V].object),delete X[V];delete L[W]}delete n[b.id]}function I(b){for(let L in n){let W=n[L];if(W[b.id]===void 0)continue;let X=W[b.id];for(let V in X)f(X[V].object),delete X[V];delete W[b.id]}}function D(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:h,disableUnusedAttributes:T}}function ry(i,e,t){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),t.update(f,n,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];t.update(p,n,1)}function l(c,f,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==Dn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ti&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zn&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function ay(i){let e=this,t=null,n=0,r=!1,s=!1,a=new On,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,h=u.clipShadows,m=i.get(u);if(!r||g===null||g.length===0||s&&!h)s?f(null):c();else{let T=s?0:n,y=T*4,_=m.clippingState||null;l.value=_,_=f(g,d,y,p);for(let A=0;A!==y;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,p,g){let x=u!==null?u.length:0,h=null;if(x!==0){if(h=l.value,g!==!0||h===null){let m=p+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(h===null||h.length<m)&&(h=new Float32Array(m));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(T,o),a.normal.toArray(h,_),h[_+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}function oy(i){let e=new WeakMap;function t(a,o){return o===zl?a.mapping=qr:o===Hl&&(a.mapping=Yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zl||o===Hl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new _l(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function cy(i){let e=[],t=[],n=[],r=i,s=i-ta+1+km.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ta?l=km[a-i+ta-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,x=3,h=2,m=1,T=new Float32Array(x*g*p),y=new Float32Array(h*g*p),_=new Float32Array(m*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,D=R>2?0:-1,S=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];T.set(S,x*g*R),y.set(d,h*g*R);let b=[R,R,R,R,R,R];_.set(b,m*g*R)}let A=new In;A.setAttribute("position",new Bt(T,x)),A.setAttribute("uv",new Bt(y,h)),A.setAttribute("faceIndex",new Bt(_,m)),e.push(A),r>ta&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zm(i,e,t){let n=new hi(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ac(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function uy(i,e,t){let n=new Float32Array(Qr),r=new O(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hd(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Hm(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Vm(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function fy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===zl||l===Hl,f=l===qr||l===Yr;if(c||f){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ia(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new ia(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hy(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let y=0,_=T.length;y<_;y+=3){let A=T[y+0],R=T[y+1],I=T[y+2];d.push(A,R,R,I,I,A)}}else if(g!==void 0){let T=g.array;x=g.version;for(let y=0,_=T.length/3-1;y<_;y+=3){let A=y+0,R=y+1,I=y+2;d.push(A,R,R,I,I,A)}}else return;let h=new(Yf(d)?ka:Ua)(d,1);h.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,h)}function f(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function py(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*a,g),t.update(p,n,g))}function f(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let h=0;for(let m=0;m<g;m++)h+=p[m];t.update(h,n,1)}function u(d,p,g,x){if(g===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],x[m]);else{h.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,x,0,g);let m=0;for(let T=0;T<g;T++)m+=p[T]*x[T];t.update(m,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function gy(i,e,t){let n=new WeakMap,r=new ot;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*A*4*u),I=new Fa(R,_,A,u);I.type=zn,I.needsUpdate=!0;let D=y*4;for(let b=0;b<u;b++){let L=h[b],W=m[b],X=T[b],V=_*A*4*b;for(let q=0;q<L.count;q++){let J=q*D;p===!0&&(r.fromBufferAttribute(L,q),R[V+J+0]=r.x,R[V+J+1]=r.y,R[V+J+2]=r.z,R[V+J+3]=0),g===!0&&(r.fromBufferAttribute(W,q),R[V+J+4]=r.x,R[V+J+5]=r.y,R[V+J+6]=r.z,R[V+J+7]=0),x===!0&&(r.fromBufferAttribute(X,q),R[V+J+8]=r.x,R[V+J+9]=r.y,R[V+J+10]=r.z,R[V+J+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new Le(_,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function xy(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Wm[r];if(s===void 0&&(s=new Float32Array(r),Wm[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=Xm[e];t===void 0&&(t=new Int32Array(e),Xm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Zm.set(n),i.uniformMatrix2fv(this.addr,!1,Zm),Wt(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Ym.set(n),i.uniformMatrix3fv(this.addr,!1,Ym),Wt(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;qm.set(n),i.uniformMatrix4fv(this.addr,!1,qm),Wt(t,n)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Ly(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Gm.compareFunction=Wf,s=Gm):s=og,t.setTexture2D(e||s,r)}function Ny(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||cg,r)}function Fy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ug,r)}function Uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||lg,r)}function ky(i){switch(i){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return by;case 35674:return Sy;case 35675:return My;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ey;case 35669:case 35673:return Cy;case 5125:return Ry;case 36294:return Py;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Uy}}function Oy(i,e){i.uniform1fv(this.addr,e)}function By(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function zy(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gy(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function Zy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function $y(i,e){i.uniform2uiv(this.addr,e)}function jy(i,e){i.uniform3uiv(this.addr,e)}function Jy(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||og,s[a])}function eb(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||cg,s[a])}function tb(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ug,s[a])}function nb(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||lg,s[a])}function ib(i){switch(i){case 5126:return Oy;case 35664:return By;case 35665:return zy;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Ky;case 36294:return $y;case 36295:return jy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}function Km(i,e){i.seq.push(e),i.map[e.id]=e}function rb(i,e,t){let n=i.name,r=n.length;for(rd.lastIndex=0;;){let s=rd.exec(n),a=rd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Km(t,c===void 0?new sd(o,i,e):new ad(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new od(o),Km(t,u)),t=u}}}function $m(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function ob(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function lb(i){nt._getMatrix(jm,nt.workingColorSpace,i);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ob(i.getShaderSource(e),o)}else return s}function cb(i,e){let t=lb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ub(i,e){let t;switch(e){case hm:t="Linear";break;case pm:t="Reinhard";break;case mm:t="Cineon";break;case gm:t="ACESFilmic";break;case _m:t="AgX";break;case Bl:t="Neutral";break;case xm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fb(){nt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function hb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fo(i){return i!==""}function Qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ld(i){return i.replace(mb,xb)}function xb(i,e){let t=qe[e];if(t===void 0){let n=gb.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ld(t)}function tg(i){return i.replace(_b,vb)}function vb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ng(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function yb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===If?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function bb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Mb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ol:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case dm:e="ENVMAP_BLENDING_ADD";break}return e}function wb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yb(t),c=bb(t),f=Sb(t),u=Mb(t),d=wb(t),p=db(t),g=hb(s),x=r.createProgram(),h,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(h=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Hi?ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),a=ld(a),a=Qm(a,t),a=eg(a,t),o=ld(o),o=Qm(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",t.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=T+h+a,_=T+m+o,A=$m(r,r.VERTEX_SHADER,y),R=$m(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,R),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(L){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(x)||"",X=r.getShaderInfoLog(A)||"",V=r.getShaderInfoLog(R)||"",q=W.trim(),J=X.trim(),te=V.trim(),Y=!0,ce=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,R);else{let de=Jm(r,A,"vertex"),me=Jm(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+de+`
`+me)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(J===""||te==="")&&(ce=!1);ce&&(L.diagnostics={runnable:Y,programLog:q,vertexShader:{log:J,prefix:h},fragmentShader:{log:te,prefix:m}})}r.deleteShader(A),r.deleteShader(R),D=new na(r,x),S=pb(r,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,sb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}function Eb(i,e,t,n,r,s,a){let o=new Os,l=new cd,c=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function h(S,b,L,W,X){let V=W.fog,q=X.geometry,J=S.isMeshStandardMaterial?W.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||J),Y=te&&te.mapping===so?te.image.height:null,ce=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=de!==void 0?de.length:0,Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let We,it,he,re;if(ce){let Je=bi[ce];We=Je.vertexShader,it=Je.fragmentShader}else We=S.vertexShader,it=S.fragmentShader,l.update(S),he=l.getVertexShaderID(S),re=l.getFragmentShaderID(S);let oe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Pe=X.isInstancedMesh===!0,Te=X.isBatchedMesh===!0,Ke=!!S.map,Kt=!!S.matcap,N=!!te,gt=!!S.aoMap,ze=!!S.lightMap,Ie=!!S.bumpMap,ye=!!S.normalMap,St=!!S.displacementMap,be=!!S.emissiveMap,Ve=!!S.metalnessMap,kt=!!S.roughnessMap,Rt=S.anisotropy>0,P=S.clearcoat>0,v=S.dispersion>0,G=S.iridescence>0,ie=S.sheen>0,le=S.transmission>0,ne=Rt&&!!S.anisotropyMap,Ee=P&&!!S.clearcoatMap,fe=P&&!!S.clearcoatNormalMap,Se=P&&!!S.clearcoatRoughnessMap,Ae=G&&!!S.iridescenceMap,E=G&&!!S.iridescenceThicknessMap,C=ie&&!!S.sheenColorMap,U=ie&&!!S.sheenRoughnessMap,Z=!!S.specularMap,F=!!S.specularColorMap,z=!!S.specularIntensityMap,w=le&&!!S.transmissionMap,k=le&&!!S.thicknessMap,$=!!S.gradientMap,ae=!!S.alphaMap,se=S.alphaTest>0,ee=!!S.alphaHash,xe=!!S.extensions,we=Hi;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ge={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:it,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Te,batchingColor:Te&&X._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&X.instanceColor!==null,instancingMorph:Pe&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nn,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:Kt,envMap:N,envMapMode:N&&te.mapping,envMapCubeUVHeight:Y,aoMap:gt,lightMap:ze,bumpMap:Ie,normalMap:ye,displacementMap:d&&St,emissiveMap:be,normalMapObjectSpace:ye&&S.normalMapType===Mm,normalMapTangentSpace:ye&&S.normalMapType===wc,metalnessMap:Ve,roughnessMap:kt,anisotropy:Rt,anisotropyMap:ne,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:fe,clearcoatRoughnessMap:Se,dispersion:v,iridescence:G,iridescenceMap:Ae,iridescenceThicknessMap:E,sheen:ie,sheenColorMap:C,sheenRoughnessMap:U,specularMap:Z,specularColorMap:F,specularIntensityMap:z,transmission:le,transmissionMap:w,thicknessMap:k,gradientMap:$,opaque:S.transparent===!1&&S.blending===Ur&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:se,alphaHash:ee,combine:S.combine,mapUv:Ke&&x(S.map.channel),aoMapUv:gt&&x(S.aoMap.channel),lightMapUv:ze&&x(S.lightMap.channel),bumpMapUv:Ie&&x(S.bumpMap.channel),normalMapUv:ye&&x(S.normalMap.channel),displacementMapUv:St&&x(S.displacementMap.channel),emissiveMapUv:be&&x(S.emissiveMap.channel),metalnessMapUv:Ve&&x(S.metalnessMap.channel),roughnessMapUv:kt&&x(S.roughnessMap.channel),anisotropyMapUv:ne&&x(S.anisotropyMap.channel),clearcoatMapUv:Ee&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:C&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:U&&x(S.sheenRoughnessMap.channel),specularMapUv:Z&&x(S.specularMap.channel),specularColorMapUv:F&&x(S.specularColorMap.channel),specularIntensityMapUv:z&&x(S.specularIntensityMap.channel),transmissionMapUv:w&&x(S.transmissionMap.channel),thicknessMapUv:k&&x(S.thicknessMap.channel),alphaMapUv:ae&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ye||Rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!q.attributes.uv&&(Ke||ae),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:X.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:be&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(T(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function T(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let b=g[S.type],L;if(b){let W=bi[b];L=Nm.clone(W.uniforms)}else L=S.uniforms;return L}function A(S,b){let L;for(let W=0,X=f.length;W<X;W++){let V=f[W];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Tb(i,b,S,s),f.push(L)),L}function R(S){if(--S.usedTimes===0){let b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function I(S){l.remove(S)}function D(){l.dispose()}return{getParameters:h,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:D}}function Cb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Rb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rg(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,p,g,x,h){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:h},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=h),e++,m}function o(u,d,p,g,x,h){let m=a(u,d,p,g,x,h);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(u,d,p,g,x,h){let m=a(u,d,p,g,x,h);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Rb),n.length>1&&n.sort(d||ig),r.length>1&&r.sort(d||ig)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function Pb(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new rg,i.set(n,[a])):r>=s.length?(a=new rg,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ib(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ne};break;case"SpotLight":t={position:new O,direction:new O,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fb(i){let e=new Ib,t=Db(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new He,a=new He;function o(c){let f=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,h=0,m=0,T=0,y=0,_=0,A=0,R=0,I=0;c.sort(Nb);for(let S=0,b=c.length;S<b;S++){let L=c[S],W=L.color,X=L.intensity,V=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=W.r*X,u+=W.g*X,d+=W.b*X;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],X);I++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,Y=t.get(L);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=J,p++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(W).multiplyScalar(X),J.distance=V,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[x]=J;let te=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,te.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=te.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=q,_++}x++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(W).multiplyScalar(X),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[h]=J,h++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let te=L.shadow,Y=t.get(L);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,Y.shadowCameraNear=te.camera.near,Y.shadowCameraFar=te.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=J,g++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(X),J.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[m]=J,m++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==h||D.hemiLength!==m||D.numDirectionalShadows!==T||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=h,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=h,D.hemiLength=m,D.numDirectionalShadows=T,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=I,n.version=Lb++)}function l(c,f){let u=0,d=0,p=0,g=0,x=0,h=f.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let y=c[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(h),u++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(h),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:n}}function sg(i){let e=new Fb(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ub(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new sg(i),e.set(r,[o])):s>=a.length?(o=new sg(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Bb(i,e,t){let n=new Gs,r=new Le,s=new Le,a=new ot,o=new bl({depthPacking:Sm}),l=new Sl,c={},f=t.maxTextureSize,u={[Jn]:rn,[rn]:Jn,[Bn]:Bn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:kb,fragmentShader:Ob}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new In;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yt(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let m=this.type;this.render=function(R,I,D){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(zi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=m!==yi&&this.type===yi,V=m===yi&&this.type!==yi;for(let q=0,J=R.length;q<J;q++){let te=R[q],Y=te.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ce=Y.getFrameExtents();if(r.multiply(ce),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ce.x),r.x=s.x*ce.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ce.y),r.y=s.y*ce.y,Y.mapSize.y=s.y)),Y.map===null||X===!0||V===!0){let me=this.type!==yi?{minFilter:tn,magFilter:tn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new hi(r.x,r.y,me),Y.map.texture.name=te.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let de=Y.getViewportCount();for(let me=0;me<de;me++){let Fe=Y.getViewport(me);a.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),W.viewport(a),Y.updateMatrices(te,me),n=Y.getFrustum(),_(I,D,Y.camera,te,this.type)}Y.isPointLightShadow!==!0&&this.type===yi&&T(Y,D),Y.needsUpdate=!1}m=this.type,h.needsUpdate=!1,i.setRenderTarget(S,b,L)};function T(R,I){let D=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new hi(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,D,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,D,p,x,null)}function y(R,I,D,S){let b=null,L=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)b=L;else if(b=D.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let W=b.uuid,X=I.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let q=V[X];q===void 0&&(q=b.clone(),V[X]=q,I.addEventListener("dispose",A)),b=q}if(b.visible=I.visible,b.wireframe=I.wireframe,S===yi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let W=i.properties.get(b);W.light=D}return b}function _(R,I,D,S,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===yi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let X=e.update(R),V=R.material;if(Array.isArray(V)){let q=X.groups;for(let J=0,te=q.length;J<te;J++){let Y=q[J],ce=V[Y.materialIndex];if(ce&&ce.visible){let de=y(R,ce,S,b);R.onBeforeShadow(i,R,I,D,X,de,Y),i.renderBufferDirect(D,null,X,de,R,Y),R.onAfterShadow(i,R,I,D,X,de,Y)}}}else if(V.visible){let q=y(R,V,S,b);R.onBeforeShadow(i,R,I,D,X,q,null),i.renderBufferDirect(D,null,X,q,R,null),R.onAfterShadow(i,R,I,D,X,q,null)}}let W=R.children;for(let X=0,V=W.length;X<V;X++)_(W[X],I,D,S,b)}function A(R){R.target.removeEventListener("dispose",A);for(let D in c){let S=c[D],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function Hb(i,e){function t(){let w=!1,k=new ot,$=null,ae=new ot(0,0,0,0);return{setMask:function(se){$!==se&&!w&&(i.colorMask(se,se,se,se),$=se)},setLocked:function(se){w=se},setClear:function(se,ee,xe,we,Ge){Ge===!0&&(se*=we,ee*=we,xe*=we),k.set(se,ee,xe,we),ae.equals(k)===!1&&(i.clearColor(se,ee,xe,we),ae.copy(k))},reset:function(){w=!1,$=null,ae.set(-1,0,0,0)}}}function n(){let w=!1,k=!1,$=null,ae=null,se=null;return{setReversed:function(ee){if(k!==ee){let xe=e.get("EXT_clip_control");ee?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),k=ee;let we=se;se=null,this.setClear(we)}},getReversed:function(){return k},setTest:function(ee){ee?oe(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ee){$!==ee&&!w&&(i.depthMask(ee),$=ee)},setFunc:function(ee){if(k&&(ee=zb[ee]),ae!==ee){switch(ee){case Il:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ee}},setLocked:function(ee){w=ee},setClear:function(ee){se!==ee&&(k&&(ee=1-ee),i.clearDepth(ee),se=ee)},reset:function(){w=!1,$=null,ae=null,se=null,k=!1}}}function r(){let w=!1,k=null,$=null,ae=null,se=null,ee=null,xe=null,we=null,Ge=null;return{setTest:function(Je){w||(Je?oe(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Je){k!==Je&&!w&&(i.stencilMask(Je),k=Je)},setFunc:function(Je,Ti,ii){($!==Je||ae!==Ti||se!==ii)&&(i.stencilFunc(Je,Ti,ii),$=Je,ae=Ti,se=ii)},setOp:function(Je,Ti,ii){(ee!==Je||xe!==Ti||we!==ii)&&(i.stencilOp(Je,Ti,ii),ee=Je,xe=Ti,we=ii)},setLocked:function(Je){w=Je},setClear:function(Je){Ge!==Je&&(i.clearStencil(Je),Ge=Je)},reset:function(){w=!1,k=null,$=null,ae=null,se=null,ee=null,xe=null,we=null,Ge=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,p=[],g=null,x=!1,h=null,m=null,T=null,y=null,_=null,A=null,R=null,I=new Ne(0,0,0),D=0,S=!1,b=null,L=null,W=null,X=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,te=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=te>=2);let ce=null,de={},me=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),We=new ot().fromArray(me),it=new ot().fromArray(Fe);function he(w,k,$,ae){let se=new Uint8Array(4),ee=i.createTexture();i.bindTexture(w,ee),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<$;xe++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(k+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ee}let re={};re[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(kr),Ie(!1),ye(Pf),oe(i.CULL_FACE),gt(zi);function oe(w){f[w]!==!0&&(i.enable(w),f[w]=!0)}function ve(w){f[w]!==!1&&(i.disable(w),f[w]=!1)}function Pe(w,k){return u[w]!==k?(i.bindFramebuffer(w,k),u[w]=k,w===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=k),w===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=k),!0):!1}function Te(w,k){let $=p,ae=!1;if(w){$=d.get(k),$===void 0&&($=[],d.set(k,$));let se=w.textures;if($.length!==se.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,xe=se.length;ee<xe;ee++)$[ee]=i.COLOR_ATTACHMENT0+ee;$.length=se.length,ae=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ae=!0);ae&&i.drawBuffers($)}function Ke(w){return g!==w?(i.useProgram(w),g=w,!0):!1}let Kt={[ar]:i.FUNC_ADD,[Zp]:i.FUNC_SUBTRACT,[Kp]:i.FUNC_REVERSE_SUBTRACT};Kt[$p]=i.MIN,Kt[jp]=i.MAX;let N={[Jp]:i.ZERO,[Qp]:i.ONE,[em]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[am]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[nm]:i.DST_ALPHA,[tm]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[sm]:i.ONE_MINUS_DST_COLOR,[im]:i.ONE_MINUS_DST_ALPHA,[om]:i.CONSTANT_COLOR,[lm]:i.ONE_MINUS_CONSTANT_COLOR,[cm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(w,k,$,ae,se,ee,xe,we,Ge,Je){if(w===zi){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),w!==Yp){if(w!==h||Je!==S){if((m!==ar||_!==ar)&&(i.blendEquation(i.FUNC_ADD),m=ar,_=ar),Je)switch(w){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Df:i.blendFunc(i.ONE,i.ONE);break;case Lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Df:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}T=null,y=null,A=null,R=null,I.set(0,0,0),D=0,h=w,S=Je}return}se=se||k,ee=ee||$,xe=xe||ae,(k!==m||se!==_)&&(i.blendEquationSeparate(Kt[k],Kt[se]),m=k,_=se),($!==T||ae!==y||ee!==A||xe!==R)&&(i.blendFuncSeparate(N[$],N[ae],N[ee],N[xe]),T=$,y=ae,A=ee,R=xe),(we.equals(I)===!1||Ge!==D)&&(i.blendColor(we.r,we.g,we.b,Ge),I.copy(we),D=Ge),h=w,S=!1}function ze(w,k){w.side===Bn?ve(i.CULL_FACE):oe(i.CULL_FACE);let $=w.side===rn;k&&($=!$),Ie($),w.blending===Ur&&w.transparent===!1?gt(zi):gt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),s.setMask(w.colorWrite);let ae=w.stencilWrite;o.setTest(ae),ae&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),be(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(w){b!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),b=w)}function ye(w){w!==Xp?(oe(i.CULL_FACE),w!==L&&(w===Pf?i.cullFace(i.BACK):w===qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),L=w}function St(w){w!==W&&(J&&i.lineWidth(w),W=w)}function be(w,k,$){w?(oe(i.POLYGON_OFFSET_FILL),(X!==k||V!==$)&&(i.polygonOffset(k,$),X=k,V=$)):ve(i.POLYGON_OFFSET_FILL)}function Ve(w){w?oe(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function kt(w){w===void 0&&(w=i.TEXTURE0+q-1),ce!==w&&(i.activeTexture(w),ce=w)}function Rt(w,k,$){$===void 0&&(ce===null?$=i.TEXTURE0+q-1:$=ce);let ae=de[$];ae===void 0&&(ae={type:void 0,texture:void 0},de[$]=ae),(ae.type!==w||ae.texture!==k)&&(ce!==$&&(i.activeTexture($),ce=$),i.bindTexture(w,k||re[w]),ae.type=w,ae.texture=k)}function P(){let w=de[ce];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ie(){try{i.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function le(){try{i.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function fe(){try{i.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Se(){try{i.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ae(){try{i.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function E(){try{i.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function C(w){We.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),We.copy(w))}function U(w){it.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),it.copy(w))}function Z(w,k){let $=c.get(k);$===void 0&&($=new WeakMap,c.set(k,$));let ae=$.get(w);ae===void 0&&(ae=i.getUniformBlockIndex(k,w.name),$.set(w,ae))}function F(w,k){let ae=c.get(k).get(w);l.get(k)!==ae&&(i.uniformBlockBinding(k,ae,w.__bindingPointIndex),l.set(k,ae))}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ce=null,de={},u={},d=new WeakMap,p=[],g=null,x=!1,h=null,m=null,T=null,y=null,_=null,A=null,R=null,I=new Ne(0,0,0),D=0,S=!1,b=null,L=null,W=null,X=null,V=null,We.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:ve,bindFramebuffer:Pe,drawBuffers:Te,useProgram:Ke,setBlending:gt,setMaterial:ze,setFlipSided:Ie,setCullFace:ye,setLineWidth:St,setPolygonOffset:be,setScissorTest:Ve,activeTexture:kt,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:Ae,texImage3D:E,updateUBOMapping:Z,uniformBlockBinding:F,texStorage2D:fe,texStorage3D:Se,texSubImage2D:ie,texSubImage3D:le,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ee,scissor:C,viewport:U,reset:z}}function Vb(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return p?new OffscreenCanvas(P,v):Fs("canvas")}function x(P,v,G){let ie=1,le=Rt(P);if((le.width>G||le.height>G)&&(ie=G/Math.max(le.width,le.height)),ie<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ne=Math.floor(ie*le.width),Ee=Math.floor(ie*le.height);u===void 0&&(u=g(ne,Ee));let fe=v?g(ne,Ee):u;return fe.width=ne,fe.height=Ee,fe.getContext("2d").drawImage(P,0,0,ne,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ne+"x"+Ee+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function h(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,v,G,ie,le=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=v;if(v===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),v===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),v===i.RGBA){let Ee=le?La:nt.getTransfer(ie);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=Ee===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(P,v){let G;return P?v===null||v===hr||v===js?G=i.DEPTH24_STENCIL8:v===zn?G=i.DEPTH32F_STENCIL8:v===Ks&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hr||v===js?G=i.DEPTH_COMPONENT24:v===zn?G=i.DEPTH_COMPONENT32F:v===Ks&&(G=i.DEPTH_COMPONENT16),G}function A(P,v){return h(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function R(P){let v=P.target;v.removeEventListener("dispose",R),D(v),v.isVideoTexture&&f.delete(v)}function I(P){let v=P.target;v.removeEventListener("dispose",I),b(v)}function D(P){let v=n.get(P);if(v.__webglInit===void 0)return;let G=P.source,ie=d.get(G);if(ie){let le=ie[v.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(P),Object.keys(ie).length===0&&d.delete(G)}n.remove(P)}function S(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let G=P.source,ie=d.get(G);delete ie[v.__cacheKey],a.memory.textures--}function b(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let le=0;le<v.__webglFramebuffer[ie].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[ie][le]);else i.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[ie]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=P.textures;for(let ie=0,le=G.length;ie<le;ie++){let ne=n.get(G[ie]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(G[ie])}n.remove(P)}let L=0;function W(){L=0}function X(){let P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function V(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function q(P,v){let G=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ie=P.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(G,P,v);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function J(P,v){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){re(G,P,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function te(P,v){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){re(G,P,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function Y(P,v){let G=n.get(P);if(P.version>0&&G.__version!==P.version){oe(G,P,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let ce={[or]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ls]:i.MIRRORED_REPEAT},de={[tn]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Zs]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},me={[wm]:i.NEVER,[Pm]:i.ALWAYS,[Tm]:i.LESS,[Wf]:i.LEQUAL,[Am]:i.EQUAL,[Rm]:i.GEQUAL,[Em]:i.GREATER,[Cm]:i.NOTEQUAL};function Fe(P,v){if(v.type===zn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===Zs||v.magFilter===Zr||v.magFilter===ei||v.minFilter===dn||v.minFilter===Zs||v.minFilter===Zr||v.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ce[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ce[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ce[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==Zr&&v.minFilter!==ei||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function We(P,v){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",R));let ie=v.source,le=d.get(ie);le===void 0&&(le={},d.set(ie,le));let ne=V(v);if(ne!==P.__cacheKey){le[ne]===void 0&&(le[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),le[ne].usedTimes++;let Ee=le[P.__cacheKey];Ee!==void 0&&(le[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(v)),P.__cacheKey=ne,P.__webglTexture=le[ne].texture}return G}function it(P,v,G){return Math.floor(Math.floor(P/G)/v)}function he(P,v,G,ie){let ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ie,v.data);else{ne.sort((E,C)=>E.start-C.start);let Ee=0;for(let E=1;E<ne.length;E++){let C=ne[Ee],U=ne[E],Z=C.start+C.count,F=it(U.start,v.width,4),z=it(C.start,v.width,4);U.start<=Z+1&&F===z&&it(U.start+U.count-1,v.width,4)===F?C.count=Math.max(C.count,U.start+U.count-C.start):(++Ee,ne[Ee]=U)}ne.length=Ee+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let E=0,C=ne.length;E<C;E++){let U=ne[E],Z=Math.floor(U.start/4),F=Math.ceil(U.count/4),z=Z%v.width,w=Math.floor(Z/v.width),k=F,$=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,w),t.texSubImage2D(i.TEXTURE_2D,0,z,w,k,$,G,ie,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function re(P,v,G){let ie=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ie=i.TEXTURE_3D);let le=We(P,v),ne=v.source;t.bindTexture(ie,P.__webglTexture,i.TEXTURE0+G);let Ee=n.get(ne);if(ne.version!==Ee.__version||le===!0){t.activeTexture(i.TEXTURE0+G);let fe=nt.getPrimaries(nt.workingColorSpace),Se=v.colorSpace===Vi?null:nt.getPrimaries(v.colorSpace),Ae=v.colorSpace===Vi||fe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let E=x(v.image,!1,r.maxTextureSize);E=kt(v,E);let C=s.convert(v.format,v.colorSpace),U=s.convert(v.type),Z=y(v.internalFormat,C,U,v.colorSpace,v.isVideoTexture);Fe(ie,v);let F,z=v.mipmaps,w=v.isVideoTexture!==!0,k=Ee.__version===void 0||le===!0,$=ne.dataReady,ae=A(v,E);if(v.isDepthTexture)Z=_(v.format===Js,v.type),k&&(w?t.texStorage2D(i.TEXTURE_2D,1,Z,E.width,E.height):t.texImage2D(i.TEXTURE_2D,0,Z,E.width,E.height,0,C,U,null));else if(v.isDataTexture)if(z.length>0){w&&k&&t.texStorage2D(i.TEXTURE_2D,ae,Z,z[0].width,z[0].height);for(let se=0,ee=z.length;se<ee;se++)F=z[se],w?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,C,U,F.data):t.texImage2D(i.TEXTURE_2D,se,Z,F.width,F.height,0,C,U,F.data);v.generateMipmaps=!1}else w?(k&&t.texStorage2D(i.TEXTURE_2D,ae,Z,E.width,E.height),$&&he(v,E,C,U)):t.texImage2D(i.TEXTURE_2D,0,Z,E.width,E.height,0,C,U,E.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){w&&k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Z,z[0].width,z[0].height,E.depth);for(let se=0,ee=z.length;se<ee;se++)if(F=z[se],v.format!==Dn)if(C!==null)if(w){if($)if(v.layerUpdates.size>0){let xe=jf(F.width,F.height,v.format,v.type);for(let we of v.layerUpdates){let Ge=F.data.subarray(we*xe/F.data.BYTES_PER_ELEMENT,(we+1)*xe/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,we,F.width,F.height,1,C,Ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,F.width,F.height,E.depth,C,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Z,F.width,F.height,E.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,F.width,F.height,E.depth,C,U,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Z,F.width,F.height,E.depth,0,C,U,F.data)}else{w&&k&&t.texStorage2D(i.TEXTURE_2D,ae,Z,z[0].width,z[0].height);for(let se=0,ee=z.length;se<ee;se++)F=z[se],v.format!==Dn?C!==null?w?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,C,F.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Z,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,C,U,F.data):t.texImage2D(i.TEXTURE_2D,se,Z,F.width,F.height,0,C,U,F.data)}else if(v.isDataArrayTexture)if(w){if(k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Z,E.width,E.height,E.depth),$)if(v.layerUpdates.size>0){let se=jf(E.width,E.height,v.format,v.type);for(let ee of v.layerUpdates){let xe=E.data.subarray(ee*se/E.data.BYTES_PER_ELEMENT,(ee+1)*se/E.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,E.width,E.height,1,C,U,xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,C,U,E.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,E.width,E.height,E.depth,0,C,U,E.data);else if(v.isData3DTexture)w?(k&&t.texStorage3D(i.TEXTURE_3D,ae,Z,E.width,E.height,E.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,C,U,E.data)):t.texImage3D(i.TEXTURE_3D,0,Z,E.width,E.height,E.depth,0,C,U,E.data);else if(v.isFramebufferTexture){if(k)if(w)t.texStorage2D(i.TEXTURE_2D,ae,Z,E.width,E.height);else{let se=E.width,ee=E.height;for(let xe=0;xe<ae;xe++)t.texImage2D(i.TEXTURE_2D,xe,Z,se,ee,0,C,U,null),se>>=1,ee>>=1}}else if(z.length>0){if(w&&k){let se=Rt(z[0]);t.texStorage2D(i.TEXTURE_2D,ae,Z,se.width,se.height)}for(let se=0,ee=z.length;se<ee;se++)F=z[se],w?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,C,U,F):t.texImage2D(i.TEXTURE_2D,se,Z,C,U,F);v.generateMipmaps=!1}else if(w){if(k){let se=Rt(E);t.texStorage2D(i.TEXTURE_2D,ae,Z,se.width,se.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,C,U,E)}else t.texImage2D(i.TEXTURE_2D,0,Z,C,U,E);h(v)&&m(ie),Ee.__version=ne.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function oe(P,v,G){if(v.image.length!==6)return;let ie=We(P,v),le=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let ne=n.get(le);if(le.version!==ne.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let Ee=nt.getPrimaries(nt.workingColorSpace),fe=v.colorSpace===Vi?null:nt.getPrimaries(v.colorSpace),Se=v.colorSpace===Vi||Ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,E=v.image[0]&&v.image[0].isDataTexture,C=[];for(let ee=0;ee<6;ee++)!Ae&&!E?C[ee]=x(v.image[ee],!0,r.maxCubemapSize):C[ee]=E?v.image[ee].image:v.image[ee],C[ee]=kt(v,C[ee]);let U=C[0],Z=s.convert(v.format,v.colorSpace),F=s.convert(v.type),z=y(v.internalFormat,Z,F,v.colorSpace),w=v.isVideoTexture!==!0,k=ne.__version===void 0||ie===!0,$=le.dataReady,ae=A(v,U);Fe(i.TEXTURE_CUBE_MAP,v);let se;if(Ae){w&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,z,U.width,U.height);for(let ee=0;ee<6;ee++){se=C[ee].mipmaps;for(let xe=0;xe<se.length;xe++){let we=se[xe];v.format!==Dn?Z!==null?w?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,we.width,we.height,Z,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,z,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,we.width,we.height,Z,F,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,z,we.width,we.height,0,Z,F,we.data)}}}else{if(se=v.mipmaps,w&&k){se.length>0&&ae++;let ee=Rt(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,z,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(E){w?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,C[ee].width,C[ee].height,Z,F,C[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,z,C[ee].width,C[ee].height,0,Z,F,C[ee].data);for(let xe=0;xe<se.length;xe++){let Ge=se[xe].image[ee].image;w?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,Ge.width,Ge.height,Z,F,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,z,Ge.width,Ge.height,0,Z,F,Ge.data)}}else{w?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Z,F,C[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,z,Z,F,C[ee]);for(let xe=0;xe<se.length;xe++){let we=se[xe];w?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,Z,F,we.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,z,Z,F,we.image[ee])}}}h(v)&&m(i.TEXTURE_CUBE_MAP),ne.__version=le.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function ve(P,v,G,ie,le,ne){let Ee=s.convert(G.format,G.colorSpace),fe=s.convert(G.type),Se=y(G.internalFormat,Ee,fe,G.colorSpace),Ae=n.get(v),E=n.get(G);if(E.__renderTarget=v,!Ae.__hasExternalTextures){let C=Math.max(1,v.width>>ne),U=Math.max(1,v.height>>ne);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ne,Se,C,U,v.depth,0,Ee,fe,null):t.texImage2D(le,ne,Se,C,U,0,Ee,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,le,E.__webglTexture,0,St(v)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,le,E.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(P,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let ie=v.depthTexture,le=ie&&ie.isDepthTexture?ie.type:null,ne=_(v.stencilBuffer,le),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=St(v);be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,ne,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ne,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ne,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let ie=v.textures;for(let le=0;le<ie.length;le++){let ne=ie[le],Ee=s.convert(ne.format,ne.colorSpace),fe=s.convert(ne.type),Se=y(ne.internalFormat,Ee,fe,ne.colorSpace),Ae=St(v);G&&be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Se,v.width,v.height):be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(v.depthTexture);ie.__renderTarget=v,(!ie.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let le=ie.__webglTexture,ne=St(v);if(v.depthTexture.format===Ns)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(v.depthTexture.format===Js)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ke(P){let v=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let ie=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ie){let le=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",le)};ie.addEventListener("dispose",le),v.__depthDisposeCallback=le}v.__boundDepthTexture=ie}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ie=P.texture.mipmaps;ie&&ie.length>0?Te(v.__webglFramebuffer[0],P):Te(v.__webglFramebuffer,P)}else if(G){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=i.createRenderbuffer(),Pe(v.__webglDepthbuffer[ie],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ne)}}else{let ie=P.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Pe(v.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,v,G){let ie=n.get(P);v!==void 0&&ve(ie.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ke(P)}function N(P){let v=P.texture,G=n.get(P),ie=n.get(v);P.addEventListener("dispose",I);let le=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=v.version,a.memory.textures++),ne){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Se=0;Se<v.mipmaps.length;Se++)G.__webglFramebuffer[fe][Se]=i.createFramebuffer()}else G.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<v.mipmaps.length;fe++)G.__webglFramebuffer[fe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let fe=0,Se=le.length;fe<Se;fe++){let Ae=n.get(le[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&be(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<le.length;fe++){let Se=le[fe];G.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let Ae=s.convert(Se.format,Se.colorSpace),E=s.convert(Se.type),C=y(Se.internalFormat,Ae,E,Se.colorSpace,P.isXRRenderTarget===!0),U=St(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,C,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,v);for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ve(G.__webglFramebuffer[fe][Se],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else ve(G.__webglFramebuffer[fe],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);h(v)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let fe=0,Se=le.length;fe<Se;fe++){let Ae=le[fe],E=n.get(Ae),C=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(C=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,E.__webglTexture),Fe(C,Ae),ve(G.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+fe,C,0),h(Ae)&&m(C)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ie.__webglTexture),Fe(fe,v),v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ve(G.__webglFramebuffer[Se],P,v,i.COLOR_ATTACHMENT0,fe,Se);else ve(G.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,fe,0);h(v)&&m(fe),t.unbindTexture()}P.depthBuffer&&Ke(P)}function gt(P){let v=P.textures;for(let G=0,ie=v.length;G<ie;G++){let le=v[G];if(h(le)){let ne=T(P),Ee=n.get(le).__webglTexture;t.bindTexture(ne,Ee),m(ne),t.unbindTexture()}}}let ze=[],Ie=[];function ye(P){if(P.samples>0){if(be(P)===!1){let v=P.textures,G=P.width,ie=P.height,le=i.COLOR_BUFFER_BIT,ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),fe=v.length>1;if(fe)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Se=P.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let E=n.get(v[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,le,i.NEAREST),l===!0&&(ze.length=0,Ie.length=0,ze.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(ne),Ie.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let E=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function St(P){return Math.min(r.maxSamples,P.samples)}function be(P){let v=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ve(P){let v=a.render.frame;f.get(P)!==v&&(f.set(P,v),P.update())}function kt(P,v){let G=P.colorSpace,ie=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==nn&&G!==Vi&&(nt.getTransfer(G)===ft?(ie!==Dn||le!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=te,this.setTextureCube=Y,this.rebindTextures=Kt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=be}function Gb(i,e){function t(n,r=Vi){let s,a=nt.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===kf)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===zf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===Dn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===Vf)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===jl||n===Jl||n===Ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ec||n===tc)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===uc||n===fc||n===dc||n===hc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===bc||n===Sc||n===Mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Yb(i,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function n(h,m){m.color.getRGB(h.fogColor.value,Zf(i)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function r(h,m,T,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(h,m):m.isMeshToonMaterial?(s(h,m),u(h,m)):m.isMeshPhongMaterial?(s(h,m),f(h,m)):m.isMeshStandardMaterial?(s(h,m),d(h,m),m.isMeshPhysicalMaterial&&p(h,m,_)):m.isMeshMatcapMaterial?(s(h,m),g(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),x(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(a(h,m),m.isLineDashedMaterial&&o(h,m)):m.isPointsMaterial?l(h,m,T,y):m.isSpriteMaterial?c(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===rn&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===rn&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let T=e.get(m),y=T.envMap,_=T.envMapRotation;y&&(h.envMap.value=y,jr.copy(_),jr.x*=-1,jr.y*=-1,jr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),h.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(jr)),h.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function a(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function o(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function l(h,m,T,y){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*T,h.scale.value=y*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function c(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function f(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function u(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function d(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,T){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=T.texture,h.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,m){m.matcap&&(h.matcap.value=m.matcap)}function x(h,m){let T=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(T.matrixWorld),h.nearDistance.value=T.shadow.camera.near,h.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Zb(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let _=y.program;n.uniformBlockBinding(T,_)}function c(T,y){let _=r[T.id];_===void 0&&(g(T),_=f(T),r[T.id]=_,T.addEventListener("dispose",h));let A=y.program;n.updateUBOMapping(T,A);let R=e.render.frame;s[T.id]!==R&&(d(T),s[T.id]=R)}function f(T){let y=u();T.__bindingPointIndex=y;let _=i.createBuffer(),A=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let y=r[T.id],_=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,I=_.length;R<I;R++){let D=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,b=D.length;S<b;S++){let L=D[S];if(p(L,R,S,A)===!0){let W=L.__offset,X=Array.isArray(L.value)?L.value:[L.value],V=0;for(let q=0;q<X.length;q++){let J=X[q],te=x(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,W+V,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,V),V+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,y,_,A){let R=T.value,I=y+"_"+_;if(A[I]===void 0)return typeof R=="number"||typeof R=="boolean"?A[I]=R:A[I]=R.clone(),!0;{let D=A[I];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return A[I]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(T){let y=T.uniforms,_=0,A=16;for(let I=0,D=y.length;I<D;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,L=S.length;b<L;b++){let W=S[b],X=Array.isArray(W.value)?W.value:[W.value];for(let V=0,q=X.length;V<q;V++){let J=X[V],te=x(J),Y=_%A,ce=Y%te.boundary,de=Y+ce;_+=ce,de!==0&&A-de<te.storage&&(_+=A-de),W.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=te.storage}}}let R=_%A;return R>0&&(_+=A-R),T.__size=_,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function h(T){let y=T.target;y.removeEventListener("dispose",h);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(let T in r)i.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var S0,M0,w0,T0,A0,E0,C0,R0,P0,I0,D0,L0,N0,F0,U0,k0,O0,B0,z0,H0,V0,G0,W0,X0,q0,Y0,Z0,K0,$0,j0,J0,Q0,e_,t_,n_,i_,r_,s_,a_,o_,l_,c_,u_,f_,d_,h_,p_,m_,g_,x_,__,v_,y_,b_,S_,M_,w_,T_,A_,E_,C_,R_,P_,I_,D_,L_,N_,F_,U_,k_,O_,B_,z_,H_,V_,G_,W_,X_,q_,Y_,Z_,K_,$_,j_,J_,Q_,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,fv,dv,hv,pv,mv,gv,xv,_v,vv,yv,bv,Sv,Mv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Dv,Lv,Nv,Fv,Uv,kv,Ov,Bv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,Zv,Kv,$v,jv,Jv,Qv,ey,qe,pe,bi,Tc,$r,ty,ta,km,Qr,Qf,Om,ed,td,nd,id,Jr,ea,Bm,ly,ia,og,Gm,lg,cg,ug,Wm,Xm,qm,Ym,Zm,sd,ad,od,rd,na,sb,ab,jm,Ec,mb,gb,_b,Ab,cd,ud,Lb,kb,Ob,zb,Wb,Xb,fd,dd,jr,qb,Cc,sa=ri(()=>{Jf();Jf();S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,y_=`struct PhysicalMaterial {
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
}`,b_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:S0,alphahash_pars_fragment:M0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:E0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:D0,beginnormal_vertex:L0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:U0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:Z0,displacementmap_vertex:K0,emissivemap_fragment:$0,emissivemap_pars_fragment:j0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:r_,fog_vertex:s_,fog_pars_vertex:a_,fog_fragment:o_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:d_,lights_pars_begin:h_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:__,lights_physical_fragment:v_,lights_physical_pars_fragment:y_,lights_fragment_begin:b_,lights_fragment_maps:S_,lights_fragment_end:M_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:E_,map_fragment:C_,map_pars_fragment:R_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:L_,morphinstance_vertex:N_,morphcolor_vertex:F_,morphnormal_vertex:U_,morphtarget_pars_vertex:k_,morphtarget_vertex:O_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:H_,normal_pars_vertex:V_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:Z_,opaque_fragment:K_,packing:$_,premultiplied_alpha_fragment:j_,project_vertex:J_,dithering_fragment:Q_,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:rv,shadowmap_vertex:sv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:dv,tonemapping_fragment:hv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:_v,uv_vertex:vv,worldpos_vertex:yv,background_vert:bv,background_frag:Sv,backgroundCube_vert:Mv,backgroundCube_frag:wv,cube_vert:Tv,cube_frag:Av,depth_vert:Ev,depth_frag:Cv,distanceRGBA_vert:Rv,distanceRGBA_frag:Pv,equirect_vert:Iv,equirect_frag:Dv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Fv,meshbasic_frag:Uv,meshlambert_vert:kv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Zv,points_vert:Kv,points_frag:$v,shadow_vert:jv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:ey},pe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},bi={basic:{uniforms:ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ln([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ln([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ln([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ln([pe.points,pe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ln([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ln([pe.common,pe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ln([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ln([pe.sprite,pe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:ln([pe.common,pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:ln([pe.lights,pe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};bi.physical={uniforms:ln([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Tc={r:0,b:0,g:0},$r=new pn,ty=new He;ta=4,km=[.125,.215,.35,.446,.526,.582],Qr=20,Qf=new Oi,Om=new Ne,ed=null,td=0,nd=0,id=!1,Jr=(1+Math.sqrt(5))/2,ea=1/Jr,Bm=[new O(-Jr,ea,0),new O(Jr,ea,0),new O(-ea,0,Jr),new O(ea,0,Jr),new O(0,Jr,-ea),new O(0,Jr,ea),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ly=new O,ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=ly}=s;ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ed,td,nd),this._renderer.xr.enabled=id,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:$s,format:Dn,colorSpace:nn,depthBuffer:!1},r=zm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(s)),this._blurMaterial=uy(s,e,t)}return r}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Qf)}_sceneToCubeUV(e,t,n,r,s){let l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Om),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Pn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),h=new yt(new lr,x),m=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,m=!0):(x.color.copy(Om),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[y]));let A=this._cubeSize;Ac(r,_*A,y>2?A:0,A,A),u.setRenderTarget(r),m&&u.render(h,l),u.render(e,l)}h.geometry.dispose(),h.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===qr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hm());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ac(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bm[(r-s-1)%Bm.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new yt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),x=s/g,h=isFinite(s)?1+Math.floor(f*x):Qr;h>Qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Qr}`);let m=[],T=0;for(let I=0;I<Qr;++I){let D=I/x,S=Math.exp(-D*D/2);m.push(S),I===0?T+=S:I<h&&(T+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/T;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[r],A=3*_*(r>y-ta?r-y+ta:0),R=4*(this._cubeSize-_);Ac(t,A,R,3*_,2*_),l.setRenderTarget(t),l.render(u,Qf)}};og=new Vt,Gm=new Ya(1,1),lg=new Fa,cg=new gl,ug=new Ba,Wm=[],Xm=[],qm=new Float32Array(16),Ym=new Float32Array(9),Zm=new Float32Array(4);sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ib(t.type)}},od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);rb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};sb=37297,ab=0;jm=new Xe;Ec=new O;mb=/^[ \t]*#include +<([\w\d./]+)>/gm;gb=new Map;_b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ab=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=Ab++,this.code=e,this.usedTimes=0}};Lb=0;kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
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
}`;zb={[Il]:Dl,[Ll]:Ul,[Nl]:kl,[kr]:Fl,[Dl]:Il,[Ul]:Ll,[kl]:Nl,[Fl]:kr};Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",h=new fd,m={},T=t.getContextAttributes(),y=null,_=null,A=[],R=[],I=new Le,D=null,S=new Ft;S.viewport=new ot;let b=new Ft;b.viewport=new ot;let L=[S,b],W=new Rl,X=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let oe=A[re];return oe===void 0&&(oe=new Bs,A[re]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(re){let oe=A[re];return oe===void 0&&(oe=new Bs,A[re]=oe),oe.getGripSpace()},this.getHand=function(re){let oe=A[re];return oe===void 0&&(oe=new Bs,A[re]=oe),oe.getHandSpace()};function q(re){let oe=R.indexOf(re.inputSource);if(oe===-1)return;let ve=A[oe];ve!==void 0&&(ve.update(re.inputSource,re.frame,c||a),ve.dispatchEvent({type:re.type,data:re.inputSource}))}function J(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",te);for(let re=0;re<A.length;re++){let oe=R[re];oe!==null&&(R[re]=null,A[re].disconnect(oe))}X=null,V=null,h.reset();for(let re in m)delete m[re];e.setRenderTarget(y),p=null,d=null,u=null,r=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",J),r.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,Te=null;T.depth&&(Te=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=T.stencil?Js:Ns,Pe=T.stencil?js:hr);let Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ke),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new hi(d.textureWidth,d.textureHeight,{format:Dn,type:ti,depthTexture:new Ya(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hi(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(re){for(let oe=0;oe<re.removed.length;oe++){let ve=re.removed[oe],Pe=R.indexOf(ve);Pe>=0&&(R[Pe]=null,A[Pe].disconnect(ve))}for(let oe=0;oe<re.added.length;oe++){let ve=re.added[oe],Pe=R.indexOf(ve);if(Pe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=R.length){R.push(ve),Pe=Ke;break}else if(R[Ke]===null){R[Ke]=ve,Pe=Ke;break}if(Pe===-1)break}let Te=A[Pe];Te&&Te.connect(ve)}}let Y=new O,ce=new O;function de(re,oe,ve){Y.setFromMatrixPosition(oe.matrixWorld),ce.setFromMatrixPosition(ve.matrixWorld);let Pe=Y.distanceTo(ce),Te=oe.projectionMatrix.elements,Ke=ve.projectionMatrix.elements,Kt=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),gt=(Te[9]+1)/Te[5],ze=(Te[9]-1)/Te[5],Ie=(Te[8]-1)/Te[0],ye=(Ke[8]+1)/Ke[0],St=Kt*Ie,be=Kt*ye,Ve=Pe/(-Ie+ye),kt=Ve*-Ie;if(oe.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(kt),re.translateZ(Ve),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Te[10]===-1)re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Rt=Kt+Ve,P=N+Ve,v=St-kt,G=be+(Pe-kt),ie=gt*N/P*Rt,le=ze*N/P*Rt;re.projectionMatrix.makePerspective(v,G,ie,le,Rt,P),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function me(re,oe){oe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(oe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let oe=re.near,ve=re.far;h.texture!==null&&(h.depthNear>0&&(oe=h.depthNear),h.depthFar>0&&(ve=h.depthFar)),W.near=b.near=S.near=oe,W.far=b.far=S.far=ve,(X!==W.near||V!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),X=W.near,V=W.far),W.layers.mask=re.layers.mask|6,S.layers.mask=W.layers.mask&3,b.layers.mask=W.layers.mask&5;let Pe=re.parent,Te=W.cameras;me(W,Pe);for(let Ke=0;Ke<Te.length;Ke++)me(Te[Ke],Pe);Te.length===2?de(W,S,b):W.projectionMatrix.copy(S.projectionMatrix),Fe(re,W,Pe)};function Fe(re,oe,ve){ve===null?re.matrix.copy(oe.matrixWorld):(re.matrix.copy(ve.matrixWorld),re.matrix.invert(),re.matrix.multiply(oe.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=zr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(W)},this.getCameraTexture=function(re){return m[re]};let We=null;function it(re,oe){if(f=oe.getViewerPose(c||a),g=oe,f!==null){let ve=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Pe=!1;ve.length!==W.cameras.length&&(W.cameras.length=0,Pe=!0);for(let N=0;N<ve.length;N++){let gt=ve[N],ze=null;if(p!==null)ze=p.getViewport(gt);else{let ye=u.getViewSubImage(d,gt);ze=ye.viewport,N===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let Ie=L[N];Ie===void 0&&(Ie=new Ft,Ie.layers.enable(N),Ie.viewport=new ot,L[N]=Ie),Ie.matrix.fromArray(gt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(gt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ze.x,ze.y,ze.width,ze.height),N===0&&(W.matrix.copy(Ie.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Pe===!0&&W.cameras.push(Ie)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(ve[0]);N&&N.isValid&&N.texture&&h.init(N,r.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<ve.length;N++){let gt=ve[N].camera;if(gt){let ze=m[gt];ze||(ze=new Za,m[gt]=ze);let Ie=u.getCameraImage(gt);ze.sourceTexture=Ie}}}}for(let ve=0;ve<A.length;ve++){let Pe=R[ve],Te=A[ve];Pe!==null&&Te!==void 0&&Te.update(Pe,oe,c||a)}We&&We(re,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let he=new ag;he.setAnimationLoop(it),this.setAnimationLoop=function(re){We=re},this.dispose=function(){}}},jr=new pn,qb=new He;Cc=class{constructor(e={}){let{canvas:t=Im(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),h=null,m=null,T=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Nt;let R=0,I=0,D=null,S=-1,b=null,L=new ot,W=new ot,X=null,V=new Ne(0),q=0,J=t.width,te=t.height,Y=1,ce=null,de=null,me=new ot(0,0,J,te),Fe=new ot(0,0,J,te),We=!1,it=new Gs,he=!1,re=!1,oe=new He,ve=new O,Pe=new ot,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Kt(){return D===null?Y:1}let N=n;function gt(M,B){return t.getContext(M,B)}try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",se,!1),N===null){let B="webgl2";if(N=gt(B,M),N===null)throw gt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ze,Ie,ye,St,be,Ve,kt,Rt,P,v,G,ie,le,ne,Ee,fe,Se,Ae,E,C,U,Z,F,z;function w(){ze=new dy(N),ze.init(),Z=new Gb(N,ze),Ie=new sy(N,ze,e,Z),ye=new Hb(N,ze),Ie.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),St=new my(N),be=new Cb,Ve=new Vb(N,ze,ye,be,Ie,Z,St),kt=new oy(_),Rt=new fy(_),P=new b0(N),F=new iy(N,P),v=new hy(N,P,St,F),G=new xy(N,v,P,St),E=new gy(N,Ie,Ve),fe=new ay(be),ie=new Eb(_,kt,Rt,ze,Ie,F,fe),le=new Yb(_,be),ne=new Pb,Ee=new Ub(ze),Ae=new ny(_,kt,Rt,ye,G,p,l),Se=new Bb(_,G,Ie),z=new Zb(N,St,Ie,ye),C=new ry(N,ze,St),U=new py(N,ze,St),St.programs=ie.programs,_.capabilities=Ie,_.extensions=ze,_.properties=be,_.renderLists=ne,_.shadowMap=Se,_.state=ye,_.info=St}w();let k=new dd(_,N);this.xr=k,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=ze.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ze.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M!==void 0&&(Y=M,this.setSize(J,te,!1))},this.getSize=function(M){return M.set(J,te)},this.setSize=function(M,B,K=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=M,te=B,t.width=Math.floor(M*Y),t.height=Math.floor(B*Y),K===!0&&(t.style.width=M+"px",t.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(J*Y,te*Y).floor()},this.setDrawingBufferSize=function(M,B,K){J=M,te=B,Y=K,t.width=Math.floor(M*K),t.height=Math.floor(B*K),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,B,K,j){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,B,K,j),ye.viewport(L.copy(me).multiplyScalar(Y).round())},this.getScissor=function(M){return M.copy(Fe)},this.setScissor=function(M,B,K,j){M.isVector4?Fe.set(M.x,M.y,M.z,M.w):Fe.set(M,B,K,j),ye.scissor(W.copy(Fe).multiplyScalar(Y).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(M){ye.setScissorTest(We=M)},this.setOpaqueSort=function(M){ce=M},this.setTransparentSort=function(M){de=M},this.getClearColor=function(M){return M.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,K=!0){let j=0;if(M){let H=!1;if(D!==null){let ue=D.texture.format;H=ue===Kl||ue===Zl||ue===Yl}if(H){let ue=D.texture.type,ge=ue===ti||ue===hr||ue===Ks||ue===js||ue===Wl||ue===Xl,Me=Ae.getClearColor(),_e=Ae.getClearAlpha(),Ue=Me.r,Be=Me.g,Ce=Me.b;ge?(g[0]=Ue,g[1]=Be,g[2]=Ce,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ue,x[1]=Be,x[2]=Ce,x[3]=_e,N.clearBufferiv(N.COLOR,0,x))}else j|=N.COLOR_BUFFER_BIT}B&&(j|=N.DEPTH_BUFFER_BIT),K&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),ne.dispose(),Ee.dispose(),be.dispose(),kt.dispose(),Rt.dispose(),G.dispose(),F.dispose(),z.dispose(),ie.dispose(),k.dispose(),k.removeEventListener("sessionstart",ii),k.removeEventListener("sessionend",_h),Tr.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=St.autoReset,B=Se.enabled,K=Se.autoUpdate,j=Se.needsUpdate,H=Se.type;w(),St.autoReset=M,Se.enabled=B,Se.autoUpdate=K,Se.needsUpdate=j,Se.type=H}function se(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ee(M){let B=M.target;B.removeEventListener("dispose",ee),xe(B)}function xe(M){we(M),be.remove(M)}function we(M){let B=be.get(M).programs;B!==void 0&&(B.forEach(function(K){ie.releaseProgram(K)}),M.isShaderMaterial&&ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,K,j,H,ue){B===null&&(B=Te);let ge=H.isMesh&&H.matrixWorld.determinant()<0,Me=Qg(M,B,K,j,H);ye.setMaterial(j,ge);let _e=K.index,Ue=1;if(j.wireframe===!0){if(_e=v.getWireframeAttribute(K),_e===void 0)return;Ue=2}let Be=K.drawRange,Ce=K.attributes.position,tt=Be.start*Ue,ht=(Be.start+Be.count)*Ue;ue!==null&&(tt=Math.max(tt,ue.start*Ue),ht=Math.min(ht,(ue.start+ue.count)*Ue)),_e!==null?(tt=Math.max(tt,0),ht=Math.min(ht,_e.count)):Ce!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Ce.count));let Lt=ht-tt;if(Lt<0||Lt===1/0)return;F.setup(H,j,Me,K,_e);let Tt,xt=C;if(_e!==null&&(Tt=P.get(_e),xt=U,xt.setIndex(Tt)),H.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*Kt()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(H.isLine){let Re=j.linewidth;Re===void 0&&(Re=1),ye.setLineWidth(Re*Kt()),H.isLineSegments?xt.setMode(N.LINES):H.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else H.isPoints?xt.setMode(N.POINTS):H.isSprite&&xt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))xt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Re=H._multiDrawStarts,Pt=H._multiDrawCounts,rt=H._multiDrawCount,wn=_e?P.get(_e).bytesPerElement:1,as=be.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<rt;Tn++)as.setValue(N,"_gl_DrawID",Tn),xt.render(Re[Tn]/wn,Pt[Tn])}else if(H.isInstancedMesh)xt.renderInstances(tt,Lt,H.count);else if(K.isInstancedBufferGeometry){let Re=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,Re);xt.renderInstances(tt,Lt,Pt)}else xt.render(tt,Lt)};function Ge(M,B,K){M.transparent===!0&&M.side===Bn&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,bo(M,B,K),M.side=Jn,M.needsUpdate=!0,bo(M,B,K),M.side=Bn):bo(M,B,K)}this.compile=function(M,B,K=null){K===null&&(K=M),m=Ee.get(K),m.init(B),y.push(m),K.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),M!==K&&M.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let j=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ue=H.material;if(ue)if(Array.isArray(ue))for(let ge=0;ge<ue.length;ge++){let Me=ue[ge];Ge(Me,K,H),j.add(Me)}else Ge(ue,K,H),j.add(ue)}),m=y.pop(),j},this.compileAsync=function(M,B,K=null){let j=this.compile(M,B,K);return new Promise(H=>{function ue(){if(j.forEach(function(ge){be.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){H(M);return}setTimeout(ue,10)}ze.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Je=null;function Ti(M){Je&&Je(M)}function ii(){Tr.stop()}function _h(){Tr.start()}let Tr=new ag;Tr.setAnimationLoop(Ti),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(M){Je=M,k.setAnimationLoop(M),M===null?Tr.stop():Tr.start()},k.addEventListener("sessionstart",ii),k.addEventListener("sessionend",_h),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(B),B=k.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,B,D),m=Ee.get(M,y.length),m.init(B),y.push(m),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),it.setFromProjectionMatrix(oe,Kn,B.reversedDepth),re=this.localClippingEnabled,he=fe.init(this.clippingPlanes,re),h=ne.get(M,T.length),h.init(),T.push(h),k.enabled===!0&&k.isPresenting===!0){let ue=_.xr.getDepthSensingMesh();ue!==null&&Vc(ue,B,-1/0,_.sortObjects)}Vc(M,B,0,_.sortObjects),h.finish(),_.sortObjects===!0&&h.sort(ce,de),Ke=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ke&&Ae.addToRenderList(h,M),this.info.render.frame++,he===!0&&fe.beginShadows();let K=m.state.shadowsArray;Se.render(K,M,B),he===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=h.opaque,H=h.transmissive;if(m.setupLights(),B.isArrayCamera){let ue=B.cameras;if(H.length>0)for(let ge=0,Me=ue.length;ge<Me;ge++){let _e=ue[ge];yh(j,H,M,_e)}Ke&&Ae.render(M);for(let ge=0,Me=ue.length;ge<Me;ge++){let _e=ue[ge];vh(h,M,_e,_e.viewport)}}else H.length>0&&yh(j,H,M,B),Ke&&Ae.render(M),vh(h,M,B);D!==null&&I===0&&(Ve.updateMultisampleRenderTarget(D),Ve.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(_,M,B),F.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],he===!0&&fe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?h=T[T.length-1]:h=null};function Vc(M,B,K,j){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||it.intersectsSprite(M)){j&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(oe);let ge=G.update(M),Me=M.material;Me.visible&&h.push(M,ge,Me,K,Pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||it.intersectsObject(M))){let ge=G.update(M),Me=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Pe.copy(ge.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(oe)),Array.isArray(Me)){let _e=ge.groups;for(let Ue=0,Be=_e.length;Ue<Be;Ue++){let Ce=_e[Ue],tt=Me[Ce.materialIndex];tt&&tt.visible&&h.push(M,ge,tt,K,Pe.z,Ce)}}else Me.visible&&h.push(M,ge,Me,K,Pe.z,null)}}let ue=M.children;for(let ge=0,Me=ue.length;ge<Me;ge++)Vc(ue[ge],B,K,j)}function vh(M,B,K,j){let H=M.opaque,ue=M.transmissive,ge=M.transparent;m.setupLightsView(K),he===!0&&fe.setGlobalState(_.clippingPlanes,K),j&&ye.viewport(L.copy(j)),H.length>0&&yo(H,B,K),ue.length>0&&yo(ue,B,K),ge.length>0&&yo(ge,B,K),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function yh(M,B,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new hi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?$s:ti,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ue=m.state.transmissionRenderTarget[j.id],ge=j.viewport||L;ue.setSize(ge.z*_.transmissionResolutionScale,ge.w*_.transmissionResolutionScale);let Me=_.getRenderTarget(),_e=_.getActiveCubeFace(),Ue=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(V),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Ke&&Ae.render(K);let Be=_.toneMapping;_.toneMapping=Hi;let Ce=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),he===!0&&fe.setGlobalState(_.clippingPlanes,j),yo(M,K,j),Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue),ze.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ht=0,Lt=B.length;ht<Lt;ht++){let Tt=B[ht],xt=Tt.object,Re=Tt.geometry,Pt=Tt.material,rt=Tt.group;if(Pt.side===Bn&&xt.layers.test(j.layers)){let wn=Pt.side;Pt.side=rn,Pt.needsUpdate=!0,bh(xt,K,j,Re,Pt,rt),Pt.side=wn,Pt.needsUpdate=!0,tt=!0}}tt===!0&&(Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue))}_.setRenderTarget(Me,_e,Ue),_.setClearColor(V,q),Ce!==void 0&&(j.viewport=Ce),_.toneMapping=Be}function yo(M,B,K){let j=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ue=M.length;H<ue;H++){let ge=M[H],Me=ge.object,_e=ge.geometry,Ue=ge.group,Be=ge.material;Be.allowOverride===!0&&j!==null&&(Be=j),Me.layers.test(K.layers)&&bh(Me,B,K,_e,Be,Ue)}}function bh(M,B,K,j,H,ue){M.onBeforeRender(_,B,K,j,H,ue),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(_,B,K,j,M,ue),H.transparent===!0&&H.side===Bn&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,_.renderBufferDirect(K,B,j,H,M,ue),H.side=Jn,H.needsUpdate=!0,_.renderBufferDirect(K,B,j,H,M,ue),H.side=Bn):_.renderBufferDirect(K,B,j,H,M,ue),M.onAfterRender(_,B,K,j,H,ue)}function bo(M,B,K){B.isScene!==!0&&(B=Te);let j=be.get(M),H=m.state.lights,ue=m.state.shadowsArray,ge=H.state.version,Me=ie.getParameters(M,H.state,ue,B,K),_e=ie.getProgramCacheKey(Me),Ue=j.programs;j.environment=M.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(M.isMeshStandardMaterial?Rt:kt).get(M.envMap||j.environment),j.envMapRotation=j.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",ee),Ue=new Map,j.programs=Ue);let Be=Ue.get(_e);if(Be!==void 0){if(j.currentProgram===Be&&j.lightsStateVersion===ge)return Mh(M,Me),Be}else Me.uniforms=ie.getUniforms(M),M.onBeforeCompile(Me,_),Be=ie.acquireProgram(Me,_e),Ue.set(_e,Be),j.uniforms=Me.uniforms;let Ce=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ce.clippingPlanes=fe.uniform),Mh(M,Me),j.needsLights=tx(M),j.lightsStateVersion=ge,j.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.directionalShadowMap.value=H.state.directionalShadowMap,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotShadowMap.value=H.state.spotShadowMap,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMap.value=H.state.pointShadowMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Be,j.uniformsList=null,Be}function Sh(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=na.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Mh(M,B){let K=be.get(M);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Qg(M,B,K,j,H){B.isScene!==!0&&(B=Te),Ve.resetTextureUnits();let ue=B.fog,ge=j.isMeshStandardMaterial?B.environment:null,Me=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:nn,_e=(j.isMeshStandardMaterial?Rt:kt).get(j.envMap||ge),Ue=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Be=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ce=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,ht=!!K.morphAttributes.color,Lt=Hi;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Lt=_.toneMapping);let Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=Tt!==void 0?Tt.length:0,Re=be.get(j),Pt=m.state.lights;if(he===!0&&(re===!0||M!==b)){let un=M===b&&j.id===S;fe.setState(j,M,un)}let rt=!1;j.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Pt.state.version||Re.outputColorSpace!==Me||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==_e||j.fog===!0&&Re.fog!==ue||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==fe.numPlanes||Re.numIntersection!==fe.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Be||Re.morphTargets!==Ce||Re.morphNormals!==tt||Re.morphColors!==ht||Re.toneMapping!==Lt||Re.morphTargetsCount!==xt)&&(rt=!0):(rt=!0,Re.__version=j.version);let wn=Re.currentProgram;rt===!0&&(wn=bo(j,B,H));let as=!1,Tn=!1,ga=!1,It=wn.getUniforms(),Nn=Re.uniforms;if(ye.useProgram(wn.program)&&(as=!0,Tn=!0,ga=!0),j.id!==S&&(S=j.id,Tn=!0),as||b!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),It.setValue(N,"projectionMatrix",M.projectionMatrix),It.setValue(N,"viewMatrix",M.matrixWorldInverse);let _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(N,ve.setFromMatrixPosition(M.matrixWorld)),Ie.logarithmicDepthBuffer&&It.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&It.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Tn=!0,ga=!0)}if(H.isSkinnedMesh){It.setOptional(N,H,"bindMatrix"),It.setOptional(N,H,"bindMatrixInverse");let un=H.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),It.setValue(N,"boneTexture",un.boneTexture,Ve))}H.isBatchedMesh&&(It.setOptional(N,H,"batchingTexture"),It.setValue(N,"batchingTexture",H._matricesTexture,Ve),It.setOptional(N,H,"batchingIdTexture"),It.setValue(N,"batchingIdTexture",H._indirectTexture,Ve),It.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&It.setValue(N,"batchingColorTexture",H._colorsTexture,Ve));let Fn=K.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&E.update(H,K,wn),(Tn||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,It.setValue(N,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Nn.envMap.value=_e,Nn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Nn.envMapIntensity.value=B.environmentIntensity),Tn&&(It.setValue(N,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&ex(Nn,ga),ue&&j.fog===!0&&le.refreshFogUniforms(Nn,ue),le.refreshMaterialUniforms(Nn,j,Y,te,m.state.transmissionRenderTarget[M.id]),na.upload(N,Sh(Re),Nn,Ve)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(na.upload(N,Sh(Re),Nn,Ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&It.setValue(N,"center",H.center),It.setValue(N,"modelViewMatrix",H.modelViewMatrix),It.setValue(N,"normalMatrix",H.normalMatrix),It.setValue(N,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let un=j.uniformsGroups;for(let _n=0,Gc=un.length;_n<Gc;_n++){let Ar=un[_n];z.update(Ar,wn),z.bind(Ar,wn)}}return wn}function ex(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function tx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,B,K){let j=be.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),be.get(M.texture).__webglTexture=B,be.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let K=be.get(M);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let nx=N.createFramebuffer();this.setRenderTarget=function(M,B=0,K=0){D=M,R=B,I=K;let j=!0,H=null,ue=!1,ge=!1;if(M){let _e=be.get(M);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(M);else if(_e.__hasExternalTextures)Ve.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ce=M.depthTexture;if(_e.__boundDepthTexture!==Ce){if(Ce!==null&&be.has(Ce)&&(M.width!==Ce.image.width||M.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(M)}}let Ue=M.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ge=!0);let Be=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?H=Be[B][K]:H=Be[B],ue=!0):M.samples>0&&Ve.useMultisampledRTT(M)===!1?H=be.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[K]:H=Be,L.copy(M.viewport),W.copy(M.scissor),X=M.scissorTest}else L.copy(me).multiplyScalar(Y).floor(),W.copy(Fe).multiplyScalar(Y).floor(),X=We;if(K!==0&&(H=nx),ye.bindFramebuffer(N.FRAMEBUFFER,H)&&j&&ye.drawBuffers(M,H),ye.viewport(L),ye.scissor(W),ye.setScissorTest(X),ue){let _e=be.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,K)}else if(ge){let _e=B;for(let Ue=0;Ue<M.textures.length;Ue++){let Be=be.get(M.textures[Ue]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,K,_e)}}else if(M!==null&&K!==0){let _e=be.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(M,B,K,j,H,ue,ge,Me=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){ye.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Ue=M.textures[Me],Be=Ue.format,Ce=Ue.type;if(!Ie.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-j&&K>=0&&K<=M.height-H&&(M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(B,K,j,H,Z.convert(Be),Z.convert(Ce),ue))}finally{let Ue=D!==null?be.get(D).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,B,K,j,H,ue,ge,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(B>=0&&B<=M.width-j&&K>=0&&K<=M.height-H){ye.bindFramebuffer(N.FRAMEBUFFER,_e);let Ue=M.textures[Me],Be=Ue.format,Ce=Ue.type;if(!Ie.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(B,K,j,H,Z.convert(Be),Z.convert(Ce),0);let ht=D!==null?be.get(D).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,ht);let Lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Dm(N,Lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.deleteBuffer(tt),N.deleteSync(Lt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,K=0){let j=Math.pow(2,-K),H=Math.floor(M.image.width*j),ue=Math.floor(M.image.height*j),ge=B!==null?B.x:0,Me=B!==null?B.y:0;Ve.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ge,Me,H,ue),ye.unbindTexture()};let ix=N.createFramebuffer(),rx=N.createFramebuffer();this.copyTextureToTexture=function(M,B,K=null,j=null,H=0,ue=null){ue===null&&(H!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=H,H=0):ue=0);let ge,Me,_e,Ue,Be,Ce,tt,ht,Lt,Tt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(K!==null)ge=K.max.x-K.min.x,Me=K.max.y-K.min.y,_e=K.isBox3?K.max.z-K.min.z:1,Ue=K.min.x,Be=K.min.y,Ce=K.isBox3?K.min.z:0;else{let Fn=Math.pow(2,-H);ge=Math.floor(Tt.width*Fn),Me=Math.floor(Tt.height*Fn),M.isDataArrayTexture?_e=Tt.depth:M.isData3DTexture?_e=Math.floor(Tt.depth*Fn):_e=1,Ue=0,Be=0,Ce=0}j!==null?(tt=j.x,ht=j.y,Lt=j.z):(tt=0,ht=0,Lt=0);let xt=Z.convert(B.format),Re=Z.convert(B.type),Pt;B.isData3DTexture?(Ve.setTexture3D(B,0),Pt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Pt=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let rt=N.getParameter(N.UNPACK_ROW_LENGTH),wn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),as=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),ga=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ue),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ce);let It=M.isDataArrayTexture||M.isData3DTexture,Nn=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Fn=be.get(M),un=be.get(B),_n=be.get(Fn.__renderTarget),Gc=be.get(un.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let Ar=0;Ar<_e;Ar++)It&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(M).__webglTexture,H,Ce+Ar),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(B).__webglTexture,ue,Lt+Ar)),N.blitFramebuffer(Ue,Be,ge,Me,tt,ht,ge,Me,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||be.has(M)){let Fn=be.get(M),un=be.get(B);ye.bindFramebuffer(N.READ_FRAMEBUFFER,ix),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,rx);for(let _n=0;_n<_e;_n++)It?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fn.__webglTexture,H,Ce+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fn.__webglTexture,H),Nn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,ue,Lt+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,ue),H!==0?N.blitFramebuffer(Ue,Be,ge,Me,tt,ht,ge,Me,N.COLOR_BUFFER_BIT,N.NEAREST):Nn?N.copyTexSubImage3D(Pt,ue,tt,ht,Lt+_n,Ue,Be,ge,Me):N.copyTexSubImage2D(Pt,ue,tt,ht,Ue,Be,ge,Me);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Nn?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Pt,ue,tt,ht,Lt,ge,Me,_e,xt,Re,Tt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,ue,tt,ht,Lt,ge,Me,_e,xt,Tt.data):N.texSubImage3D(Pt,ue,tt,ht,Lt,ge,Me,_e,xt,Re,Tt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,tt,ht,ge,Me,xt,Re,Tt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,tt,ht,Tt.width,Tt.height,xt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,ue,tt,ht,ge,Me,xt,Re,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,as),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ga),ue===0&&B.generateMipmaps&&N.generateMipmap(Pt),ye.unbindTexture()},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&Ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ve.setTextureCube(M,0):M.isData3DTexture?Ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ve.setTexture2DArray(M,0):Ve.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){R=0,I=0,D=null,ye.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}});function aa(i){return new Ka({color:0,emissive:16777215,emissiveIntensity:i})}var Pc,fg=ri(()=>{sa();Pc=class extends Hr{constructor(){super();let e=new lr;e.deleteAttribute("uv");let t=new mi({side:rn}),n=new mi,r=new Xr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new yt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ni(e,n,6),o=new wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new yt(e,aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new yt(e,aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new yt(e,aa(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new yt(e,aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new yt(e,aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new yt(e,aa(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function jb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Jb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pg),this.state=pt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case fr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case fr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(md)}function tS(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nS(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(md),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pg))}function iS(i){this.enabled!==!1&&this._handleKeyDown(i)}function rS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case dr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case dr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(md)}function sS(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function aS(i){this.enabled!==!1&&i.preventDefault()}function oS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dg,md,pg,Ic,hg,$b,Xt,Sn,pt,pd,Dc,mg=ri(()=>{sa();dg={type:"change"},md={type:"start"},pg={type:"end"},Ic=new pi,hg=new On,$b=Math.cos(70*pr.DEG2RAD),Xt=new O,Sn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pd=1e-6,Dc=class extends ro{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fr.ROTATE,MIDDLE:fr.DOLLY,RIGHT:fr.PAN},this.touches={ONE:dr.ROTATE,TWO:dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Ht,this._lastTargetPosition=new O,this._quat=new Ht().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new O,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new O,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jb.bind(this),this._onPointerDown=jb.bind(this),this._onPointerUp=Qb.bind(this),this._onContextMenu=aS.bind(this),this._onMouseWheel=nS.bind(this),this._onKeyDown=iS.bind(this),this._onTouchStart=rS.bind(this),this._onTouchMove=sS.bind(this),this._onMouseDown=eS.bind(this),this._onMouseMove=tS.bind(this),this._interceptControlDown=oS.bind(this),this._interceptControlUp=lS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dg),this.update(),this.state=pt.NONE}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<$b?this.object.lookAt(this.target):(hg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(hg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>pd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pd||this._lastTargetPosition.distanceToSquared(this.target)>pd?(this.dispatchEvent(dg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Xt.copy(r).sub(this.target);let s=Xt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function gd(i,e){if(e===Gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Qs||e===uo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Qs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gg=ri(()=>{sa()});function cS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function dS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function es(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hS(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,f=e.length;c<f;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,f=e.length;c<f;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mS(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=i.indices+":"+vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+vd(i.targets[n]);return e}function vd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function _S(i,e,t){let n=e.attributes,r=new hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let f=Wd(oa[o.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new O,l=new O;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Wd(oa[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new vn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function yg(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Gd[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return nt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Si(i,e),_S(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?hS(i,e.targets,t):i})}var Lc,Qe,yd,bd,Sd,Md,wd,Td,Ad,Ed,Cd,Rd,Pd,Id,Dd,Ld,Nd,Fd,Ud,kd,bg,ho,xg,Od,Bd,zd,Hd,Nc,uS,Vd,Hn,oa,_g,vg,xd,Gd,mr,fS,_d,xS,Xd,Sg=ri(()=>{sa();gg();Lc=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new kd(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);a=Bi.resolveURL(c,this.path)}else a=Bi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(f){t(f),s.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bg){try{a[Qe.KHR_BINARY_GLTF]=new Od(e)}catch(u){r&&r(u);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],d=s.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new bd;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Bd(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new zd;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Hd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yd=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,f=new Ne(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ur(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xr(f),c.distance=u;break;case"spot":c=new to(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},bd=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Nt))}return Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(o,o)}return Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Nt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(o[0],o[1],o[2],nn),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Nt)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Nd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Fd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ud=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,f=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,d,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(p),f,u,d,r.mode,r.filter),p})})}else return null}},kd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(f=>(l[c]=f,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],d=c[0].count,p=[];for(let g of u){let x=new He,h=new O,m=new Ht,T=new O(1,1,1),y=new Ni(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&h.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&T.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(h,m,T));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];y.instanceColor=new cr(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);wt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}},bg="glTF",ho=12,xg={JSON:1313821514,BIN:5130562},Od=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ho,s=new DataView(e,ho),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===xg.JSON){let c=new Uint8Array(e,ho+a,o);this.content=n.decode(c)}else if(l===xg.BIN){let c=ho+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let f in a){let u=Gd[f]||f.toLowerCase();o[u]=a[f]}for(let f in e.attributes){let u=Gd[f]||f.toLowerCase();if(a[f]!==void 0){let d=n.accessors[e.attributes[f]],p=oa[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(u,d){r.decodeDracoFile(f,function(p){for(let g in p.attributes){let x=p.attributes[g],h=l[g];h!==void 0&&(x.normalized=h)}u(p)},o,c,nn,d)})})}},zd=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Nc=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,f=r-t,u=(n-t)/f,d=u*u,p=d*u,g=e*c,x=g-c,h=-2*p+3*d,m=p-d,T=1-h,y=m-d+u;for(let _=0;_!==o;_++){let A=a[x+_+o],R=a[x+_+l]*f,I=a[g+_+o],D=a[g+_]*f;s[_]=T*A+y*R+h*I+m*D}return s}},uS=new Ht,Vd=class extends Nc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return uS.fromArray(s).normalize().toArray(s),s}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_g={9728:tn,9729:dn,9984:Vl,9985:Zs,9986:Zr,9987:ei},vg={33071:ui,33648:Ls,10497:or},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:Br,STEP:Or},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};xS=new He,Xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Ja(this.options.manager):this.textureLoader=new no(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return es(s,o,r),Si(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,f]of a.children.entries())s(f,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Bi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=xd[r.type],o=oa[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Bt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=xd[r.type],c=oa[r.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,h;if(p&&p!==u){let m=Math.floor(d/p),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,y=t.cache.get(T);y||(x=new c(o,m*p,r.count*p/f),y=new zs(x,p/f),t.cache.add(T,y)),h=new Hs(y,l,d%p/f,g)}else o===null?x=new c(r.count*l):x=new c(o,d,r.count*l),h=new Bt(x,l,g);if(r.sparse!==void 0){let m=xd.SCALAR,T=oa[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,A=new T(a[1],y,r.sparse.count*m),R=new c(a[2],_,r.sparse.count*l);o!==null&&(h=new Bt(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let I=0,D=A.length;I<D;I++){let S=A[I];if(h.setX(S,R[I*l]),l>=2&&h.setY(S,R[I*l+1]),l>=3&&h.setZ(S,R[I*l+2]),l>=4&&h.setW(S,R[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return f.magFilter=_g[d.magFilter]||dn,f.minFilter=_g[d.minFilter]||ei,f.wrapS=vg[d.wrapS]||or,f.wrapT=vg[d.wrapT]||or,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==tn&&f.minFilter!==dn,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let h=new Vt(x);h.needsUpdate=!0,d(h)}),t.load(Bi.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Si(u,a),u.userData.mimeType=a.mimeType||gS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xs,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ws,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=r[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Bn);let f=s.alphaMode||_d.OPAQUE;if(f===_d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===_d.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Pn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Pn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Pn){let u=s.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],nn)}return s.emissiveTexture!==void 0&&a!==Pn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Nt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Si(u,s),t.associations.set(u,{materials:e}),s.extensions&&es(r,u,s),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return yg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],f=mS(c),u=r[f];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=yg(new In,c,t),r[f]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let f=a[l].material===void 0?dS(this.cache):this.getDependency("material",a[l].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let p=0,g=f.length;p<g;p++){let x=f[p],h=a[p],m,T=c[p];if(h.mode===Hn.TRIANGLES||h.mode===Hn.TRIANGLE_STRIP||h.mode===Hn.TRIANGLE_FAN||h.mode===void 0)m=s.isSkinnedMesh===!0?new za(x,T):new yt(x,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),h.mode===Hn.TRIANGLE_STRIP?m.geometry=gd(m.geometry,uo):h.mode===Hn.TRIANGLE_FAN&&(m.geometry=gd(m.geometry,Qs));else if(h.mode===Hn.LINES)m=new Ga(x,T);else if(h.mode===Hn.LINE_STRIP)m=new Vr(x,T);else if(h.mode===Hn.LINE_LOOP)m=new Wa(x,T);else if(h.mode===Hn.POINTS)m=new Xa(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(m.geometry.morphAttributes).length>0&&pS(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Si(m,s),h.extensions&&es(r,m,h),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&es(r,u[0],s),u[0];let d=new $n;s.extensions&&es(r,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(pr.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Oi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,f=a.length;c<f;c++){let u=a[c];if(u){o.push(u);let d=new He;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Va(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],f=[];for(let u=0,d=r.channels.length;u<d;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,h=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,T=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",h)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",T)),c.push(g),f.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],h=u[4],m=[];for(let y=0,_=d.length;y<_;y++){let A=d[y],R=p[y],I=g[y],D=x[y],S=h[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,R,I,D,S);if(b)for(let L=0;L<b.length;L++)m.push(b[L])}let T=new ja(s,void 0,m);return Si(T,r),T})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,f=o.length;c<f;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let f=c[0],u=c[1],d=c[2];d!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(d,xS)});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let f;if(s.isBone===!0?f=new Vs:c.length>1?f=new $n:c.length===1?f=c[0]:f=new wt,f!==c[0])for(let u=0,d=c.length;u<d;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=a),Si(f,s),s.extensions&&es(n,f,s),s.matrix!==void 0){let u=new He;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(f);r.associations.set(f,{...u})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new $n;n.name&&(s.name=r.createUniqueName(n.name)),Si(s,n),n.extensions&&es(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let f=0,u=l.length;f<u;f++)s.add(l[f]);let c=f=>{let u=new Map;for(let[d,p]of r.associations)(d instanceof mn||d instanceof Vt)&&u.set(d,p);return f.traverse(d=>{let p=r.associations.get(d);p!=null&&u.set(d,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];mr[s.path]===mr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(mr[s.path]){case mr.weights:c=gi;break;case mr.rotation:c=xi;break;case mr.translation:case mr.scale:c=_i;break;default:switch(n.itemSize){case 1:c=gi;break;case 2:case 3:default:c=_i;break}break}let f=r.interpolation!==void 0?fS[r.interpolation]:Br,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+mr[s.path],t.array,u,f);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof xi?Vd:Nc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var zg={};ax(zg,{focus:()=>AS,highlight:()=>kg,start:()=>CS,update:()=>Og,view:()=>wS,zoom:()=>Kd});function vS(i,e,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let r=n.getContext("2d");r.filter="blur("+t+"px)",r.fillStyle="#283e52",r.fillRect(128,128,768,768);let s=new qa(n);s.colorSpace=Nt;let a=new yt(new Gr(i*4/3,e*4/3),new Pn({map:s,transparent:!0,depthWrite:!1,opacity:.28}));return a.rotation.x=-Math.PI*.5,a}function go(){fa||(fa=requestAnimationFrame(Qd))}function Qd(){if(fa=0,!!Gn){if(Gn.visible){let i=Oe.getWorldDirection(new Mi);for(let[e,t,n]of Pg){let r=!sn&&!!ct||qt==="innen"||(qt!=="plan"||!!sn)&&i.x*t+i.z*n>-.09;e.visible!==r&&(e.visible=r,Mn.shadowMap.needsUpdate=!0)}}Mn.render(vr,Oe),!ct&&!sn&&(yS(),Fg(Vn))}}function Fg(i){let e=Ye.grades||Ye.frame;if(gr.hidden=!e||!!ct||!!sn,gr.hidden)return;let t=!!Ye.grades,n=e.mode!=="off",r=[],s=Ut*Oe.zoom/(gn.top-gn.bottom);gr.style.setProperty("--sz",Gi(s*.52,Gi(s,11,16),30)+"px"),gr.style.setProperty("--halo",Gi(s*1.95,31,190)+"px");for(let{n:a,anchor:o,button:l}of Ng){let c=e.weights[a],f=e.event?.n===a,u=f&&e.event.repair,d=o.clone().project(Oe),p=(d.x+1)*Yt/2,g=(1-d.y)*Ut/2;if(n&&c!=null&&(t||c>0)&&r.push({x:p,y:g,weight:c}),l.hidden=(t?c==null:n?c<=0:!e.counts[a]&&!f)||Math.abs(d.x)>1||Math.abs(d.y)>1,l.hidden)continue;if(l.style.transform="translate("+Math.round(p)+"px,"+Math.round(g)+"px) translate(-50%,-50%)",l.className="heatPin"+(f?" chosen":"")+(n?"":" flag"),n||l.style.setProperty("--hot",u?"#008575":"#d92f47"),t){l.title=e.titles[a],l.setAttribute("aria-label",l.title),l.textContent=String(a).padStart(2,"0");continue}let x=c.toLocaleString("de-DE",{maximumFractionDigits:2}),h=n?(e.mode==="sum"?x+" gemeldet":"Gewicht "+x)+" \xB7 ":"";l.title=_t(a)+" \xB7 "+h+e.counts[a]+" offen"+(u?" \xB7 Reparatur":""),l.setAttribute("aria-label",l.title),l.textContent=String(a).padStart(2,"0")}if(n){let a=.64*s,o=Math.max(.4,Math.abs(Oe.getWorldDirection(new Mi).y));Mg.draw(Yt,Ut,r,a,a*o,i,t&&e.mode)}else Mg.hide()}function yS(){let i=Ye.labels===1;if(po.hidden=!!Ye.grades||!!Ye.frame||!Ye.labels&&!Ye.faults,po.hidden)return;let e=[];Lg.forEach((n,r)=>{let s=Jd[r],a=Ye.names[r+1],o=n.clone().project(Oe),l=!Ye.labels||!i&&!a;if(s.hidden=l&&!(Ye.faults&&Ye.open[r+1].size)||Math.abs(o.z)>1||Math.abs(o.x)>1||Math.abs(o.y)>1,s.hidden)return;let c=(o.x+1)*Yt/2,f=(1-o.y)*Ut/2;e.push({label:s,name:a,x:c,y:f,z:o.z,dot:l})}),e.sort((n,r)=>n.z-r.z);let t=[];for(let n of e){let{x:r,y:s,label:a,name:o,dot:l}=n,c=400,f=1;if(qt==="innen"){if(t.some(u=>Math.abs(r-u.x)<(i?30:82)&&Math.abs(s-u.y)<25)){a.hidden=!0;continue}c=80,t.push(n)}else for(let u of e){if(u===n)continue;let d=Math.abs(u.y-s),p=Math.abs(u.x-r);d<25&&p<32&&(f=Math.min(f,Math.max(.66,p/32,d/25))),d<24&&(c=Math.min(c,Math.max(33,p-3)))}if(a.classList.toggle("dot",l),!l&&!i){let u=o.split(/\s+/),d=c>o.length*7+14,p=u.length>1&&c<60,g=d?o:p?u[0][0]+u.at(-1)[0]:u.length>1?u[0]+" "+u.at(-1)[0]+".":o;a.textContent!==g&&(a.textContent=g)}a.style.transform="translate("+Math.round(r)+"px,"+Math.round(s)+"px) translate(-50%,-50%) scale("+f+")",a.style.maxWidth=i?"none":c+"px"}}function Ug(){let i=Ye.brightness/100,e=qt==="innen"||!!ct;Eg.intensity=(e?1.46:1.21)*i,Wi.intensity=(e?.99:1.39)*(.09+.91*i),jd.intensity=.73*i,vr.environmentIntensity=.38*i,go()}function bS(i,e,t){let n=i.clone();return n.onBeforeCompile=r=>{r.uniforms.deskFlags={value:t},r.uniforms.unitOrigin={value:e},r.uniforms.grayMat={value:i.name==="Auflage"?1:0},r.vertexShader=`uniform vec2 deskFlags[63]; uniform vec3 unitOrigin; varying vec2 vFlags; varying vec3 deskP;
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
        #include <opaque_fragment>`)},n}function SS(){Gn.updateMatrixWorld(!0);for(let i of xn[0].children){let e=i.userData.bauteilNr,t=xn.map(r=>{let s=[];return r.children[e].traverse(a=>{a.isMesh&&s.push(a)}),s}),n=new Float32Array(126);Ig.push({id:e,flags:n}),t[0].forEach((r,s)=>{let a=r.geometry,o=new Ni(a,bS(r.material,i.position,n),63);o.castShadow=o.receiveShadow=!r.material.transparent,t.forEach((l,c)=>{if(l[s].geometry!==r.geometry)throw Error("Uneinheitliche Platzgeometrie");o.setMatrixAt(c,l[s].matrixWorld)}),e===8&&Dg.push({batch:o,meshes:t.map(l=>l[s])}),Gn.add(o)})}xn.forEach((i,e)=>{i.visible=!1,i.chairZ=i.children[8].position.z,i.hitBox=new hn().setFromObject(i),Lg.push(new Mi(.04,1.44,.09).applyMatrix4(i.matrixWorld));let t=document.createElement("button");t.onclick=()=>ua.open(e+1),po.append(t),Jd.push(t);let n=document.createElement("button");n.onclick=()=>ua.open(e+1),gr.appendChild(n),Ng.push({button:n,n:e+1,anchor:new Mi(0,.99,.02).applyMatrix4(i.matrixWorld)})})}function ha(i,e){if(!i)return;let t=xn[i-1],n=t.children[8],r=t.chairZ+.39*e;if(n.position.z!==r){n.position.z=r,n.updateWorldMatrix(!0,!0);for(let{batch:s,meshes:a}of Dg)s.setMatrixAt(i-1,a[i-1].matrixWorld),s.instanceMatrix.needsUpdate=!0}}function Oc(){for(let{id:i,flags:e}of Ig)for(let t=1;t<=63;t++){let n=ct!==0&&t!==ct,{frame:r}=Ye,s=0;n?s=-1-Ye.shade/100:ct?Ye.open[t].has(i)?s=2:da&&da===i&&(s=3):Ye.grades?s=0:r?r.mode==="off"&&(r.event?.repair&&r.event.n===t&&r.event.d===i?s=3:r.open[t].has(i)&&(s=2)):Ye.faults&&Ye.open[t].has(i)?s=2:Ye.occupied&&Ye.names[t]&&(s=1),e[2*t-2]=s,e[2*t-1]=+!!Ye.lamps[t]}go()}function kg(i){da!==i&&(da=i,ct&&Oc())}function Og(i){if(Ye=i,!Gn)return;let e=Yd&&Ye.frame&&Yd.mode!=="off"&&Ye.frame.mode!=="off"&&wg===Ye.brightness&&Tg===Ye.lamps&&!sn&&!ct;if(Yd=Ye.frame,wg=Ye.brightness,Tg=Ye.lamps,e){fa||Fg();return}(!Ye.frame||ct)&&(gr.hidden=!0),Oc(),Jd.forEach((t,n)=>{let r=n+1,s=Ye.names[r]||"";t.textContent=Ye.labels===1?String(r).padStart(2,"0"):s,t.title="Platz "+r+(s?" \xB7 "+s:"")+(Ye.open[r].size?" \xB7 Defekt":""),t.setAttribute("aria-label",t.title),t.dataset.full=s,t.className="tag "+(Ye.faults&&Ye.open[r].size?"red":Ye.occupied&&s?"blue":"")}),Ug()}function eh(i,e){return new Mi(Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e))}function th(){Yt=ca.clientWidth,Ut=ca.clientHeight,_r=Yt<Ut,Mn.setSize(Yt,Ut),xr.aspect=ni.aspect=Yt/Ut,xr.updateProjectionMatrix(),ni.updateProjectionMatrix()}function Zd(){let i=qt==="raum",e=i?_r?.29:1.06:0,t=i?_r?.86:.64:Math.PI/2,n=5.17*Math.cos(e)+8.91*Math.sin(e),r=(5.17*Math.sin(e)+8.91*Math.cos(e))*Math.sin(t)+1.75*Math.cos(t),s=Ye.frame&&Yt<=470&&Ut>=340?238:Yt<=720?Ut<480?100:194:qt==="plan"?164:105;return 2*Math.max(n/(Yt*.935),r/Math.max(100,Ut-s)*.985)*Ut}function Bg(i){gn.left=-(gn.right=i*Yt/Ut/2),gn.bottom=-(gn.top=i/2),gn.updateProjectionMatrix()}function MS(i){Dt?.dispose(),Dt=new Dc(Oe,Vn);let e=Oe===ni;if(Dt.maxPolarAngle=e?Math.PI-.02:Math.PI*.496,Dt.minZoom=.42,Dt.maxZoom=ct?5:14,Dt.enableRotate=!!ct||qt!=="plan",Dt.enablePan=Oe===gn,Dt.enableZoom=Oe===gn,ct){let t=xn[ct-1].getWorldQuaternion(new Ht).y===0?0:Math.PI,n=xn[ct-1].getWorldPosition(new Mi).x>4,r=n&&t?.27:1.1,s=n&&!t?.27:1.1;Dt.minAzimuthAngle=t-r,Dt.maxAzimuthAngle=t+s,t&&(Dt.maxAzimuthAngle-=2*Math.PI),Dt.minPolarAngle=.22,Dt.maxPolarAngle=1.53}e&&(Dt.rotateSpeed=-.4),Dt.target.copy(i),Dt.update(),Dt.addEventListener("change",go)}function nh(i){let e=xn[i-1],t=e.getWorldQuaternion(new Ht),n=new Mi(.015,.9,.1).applyMatrix4(e.matrixWorld),r=n.x>4&&t.y===0?-1:1,s=eh(r*.19,.4).applyQuaternion(t);return{target:n,pos:n.clone().addScaledVector(s,1.91),fov:66,zoom:1}}function mo(i){if(!Gn)return;cancelAnimationFrame(sn),sn=0,xn.forEach((t,n)=>{n+1!==ct&&ha(n+1,0)}),th(),yr.visible=!!ct||qt==="innen",kc.visible=!yr.visible,Object.assign(Wi.shadow.camera,{left:-12.5,right:12.5,bottom:-12.5,top:12.5,near:.1,far:36}),Wi.shadow.camera.updateProjectionMatrix(),Mn.shadowMap.needsUpdate=!0;for(let t of[gn,ni,xr])t.clearViewOffset();Oe=ct?xr:qt==="innen"?ni:gn,Oe.zoom=i?.zoom||1;let e=new Mi;if(ct){let t=nh(ct);ha(ct,1),e.copy(t.target),xr.position.copy(t.pos),xr.fov=t.fov}else if(i&&(qt!=="raum"||i.aspect<1===_r))Oe.position.copy(i.pos),e.copy(i.target),Oe===ni&&(ni.fov=i.fov);else if(qt==="innen")ni.position.set(-2.75,1.63,.55),ni.fov=73,e.copy(ni.position).add(new Mi(.08,-.012,-.041));else{if(e.set(0,qt==="plan"?0:1.08,0),Yt<=720&&Ut>480){let t=Zd()*(Yt<=470?17:36)/Ut;qt==="plan"?e.z+=t:e.y-=t}gn.position.copy(e).addScaledVector(qt==="plan"?new Mi(0,1,1e-5):eh(_r?-.29:-1.06,_r?.86:.64),36)}Bg(Zd()),Oe.updateProjectionMatrix(),MS(e),po.hidden=!!ct||!!Ye.frame,Ug()}function wS(i){qt=i,document.querySelectorAll("[data-view]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.view===qt))),mo()}function Kd(i){!Gn||sn||(Oe.isPerspectiveCamera?Oe.fov=Gi(Oe.fov/i,20,90):Oe.zoom=Gi(Oe.zoom*i,Dt.minZoom,Dt.maxZoom),Oe.updateProjectionMatrix(),go())}function TS(i,e){cancelAnimationFrame(sn);let t=nh(e),n=Oe.position.clone(),r=Oe.quaternion.clone(),s=Oe.fov,a=new Ht().setFromRotationMatrix(new He().lookAt(t.pos,t.target,Oe.up)),o=Math.ceil(i/7)!==Math.ceil(e/7),l=new pn().setFromQuaternion(r,"YXZ"),c=new pn().setFromQuaternion(a,"YXZ"),f=c.y-l.y,u=Math.atan2(Math.sin(f),Math.cos(f)),d=n.distanceTo(t.pos),p=Gi(460+d*55+(o?260:0),480,1370),g=xn.map(T=>(T.children[8].position.z-T.chairZ)/.39),x=o?Math.min(4,1.3+d*.21):Math.min(.6,d*.15);Dt.enabled=!1,ct=e,da=0,Uc=-1,Vn.style.cursor="",Oe=xr,Oe.clearViewOffset(),yr.visible=yr.visible&&!o&&n.y+x<3,Oc();let h=performance.now();function m(T){let y=Gi((T-h)/p,0,1);if(y>=1){g.forEach((I,D)=>{I&&ha(D+1,0)}),mo();return}let _=y*y*(3-2*y),A=Math.sin(Math.PI*_);Oe.position.lerpVectors(n,t.pos,_),Oe.position.y+=x*A;let R=la(l.x,c.x,_);Oe.rotation.set(o?la(R,-1.33,A):R,l.y+u*_,0,"YXZ"),Oe.fov=la(s,t.fov,_)+A*5,Oe.updateProjectionMatrix(),g.forEach((I,D)=>{(I||D+1===e)&&ha(D+1,la(I,D+1===e?1:0,_))}),Qd(),sn=requestAnimationFrame(m)}sn=requestAnimationFrame(m)}function AS(i){if(!Gn)return;let e=ct;if(!e&&!i)return;e||(qd={pos:Oe.position.clone(),target:Dt.target.clone(),zoom:Oe.zoom,fov:ni.fov,size:2*gn.top/gn.zoom,aspect:Yt/Ut});let t=Yt,n=Ut,r={pos:Oe.position.clone(),target:Dt.target.clone(),fov:Oe.fov};if(e&&i&&e!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){TS(e,i);return}if(e&&ha(e,0),ct=i,da=0,Uc=-1,Vn.style.cursor="",Oc(),i&&e||sn||matchMedia("(prefers-reduced-motion: reduce)").matches){mo(i?null:qd);return}Dt.enabled=!1,po.hidden=gr.hidden=!0,yr.visible=qt==="innen",kc.visible=!yr.visible,th();let s=qd,a=i?nh(i):r,o=s.pos.clone().sub(s.target).normalize(),l=a.pos.clone().sub(a.target).normalize(),c=Math.atan2(o.x,o.z),f=Math.atan2(l.x,l.z)-c,u=Math.atan2(Math.sin(f),Math.cos(f)),d=performance.now(),p=i?1050:780,g=h=>(h=Gi(h,0,1),h*h*(3-2*h));Oe=xr;function x(h){let m=Gi((h-d)/p,0,1);if(m===1){mo(i?null:s);return}let T=i?m:1-m,y=g(T*1.14),_=eh(c+u*y,la(Math.asin(o.y),Math.asin(l.y),y)),A=i?1-y:y,R=(Yt-t)*.5*A,I=(Ut-n)*.5*A;if(qt==="innen")Oe.position.lerpVectors(s.pos,a.pos,y),Oe.position.y+=Math.sin(Math.PI*y)*.73,Oe.fov=la(s.fov,a.fov,y);else{let D=1.91*Math.pow(16.75392670157068,1-y),S=3.82*Math.tan(a.fov*Math.PI/360),b=s.size*Math.pow(S/s.size,y);Oe.fov=360/Math.PI*Math.atan(b/(2*D)),Oe.position.lerpVectors(s.target,a.target,1-(1-y)**3).addScaledVector(_,D)}Oe.lookAt(Oe.position.clone().sub(_)),Oe.setViewOffset(Yt,Ut,R,I,Yt,Ut),ha(i||e,g((T-.58)/.42)),fa&&cancelAnimationFrame(fa),Qd(),sn=requestAnimationFrame(x)}sn=requestAnimationFrame(x)}function Ag(i,e){let t=Vn.getBoundingClientRect();if(Fc.setFromCamera({x:(i-t.left)/t.width*2-1,y:1-(e-t.top)/t.height*2},Oe),ct){let s=xn[ct-1],a=Fc.intersectObject(s,!0)[0]?.object;for(;a&&a.parent!==s;)a=a.parent;return a&&a.userData.bauteilNr<8?a.userData.bauteilNr:0}let n=0,r=1/0;for(let s of xn){if(!Fc.ray.intersectsBox(s.hitBox))continue;let a=Fc.intersectObject(s,!0)[0];a&&a.distance<r&&(r=a.distance,n=s.userData.platz)}return n}function ES(){let i,e;Vn.addEventListener("pointerdown",s=>{i=s.isPrimary?[s.clientX,s.clientY]:null}),Vn.addEventListener("pointerup",s=>{if(sn||!i||s.button!==0||Math.hypot(s.clientX-i[0],s.clientY-i[1])>5)return;let a=Ag(s.clientX,s.clientY);i=null,a&&(ct?ua.device:ua.open)(a)});function t(s){Uc!==s&&(Uc=s,Vn.style.cursor=s?"pointer":"",ct&&(kg(s),ua.hover(s)))}Vn.addEventListener("pointermove",s=>{s.buttons||sn||s.pointerType==="touch"||(cancelAnimationFrame(e),e=requestAnimationFrame(()=>t(Ag(s.clientX,s.clientY))))}),Vn.addEventListener("pointerleave",()=>{cancelAnimationFrame(e),t(0)});let n;function r(s){if(!Oe.isPerspectiveCamera||s.touches.length!==2){n=0;return}let[a,o]=s.touches,l=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY);n&&l&&Kd(l/n),n=l}for(let s of["touchstart","touchmove","touchend"])Vn.addEventListener(s,r,{passive:!0});Vn.addEventListener("wheel",s=>{Oe.isPerspectiveCamera&&(s.preventDefault(),Kd(Math.exp(-s.deltaY*.0015)))},{passive:!1})}async function CS(i){if(ua=i,[Gn,yr]=(await new Lc().loadAsync("saal.glb")).scenes,Gn.traverse(t=>{t.isMesh&&t.material.metalness>.45&&(t.material.envMap=vr.environment,t.material.envMapIntensity=.9),/^Platz_\d\d$/.test(t.name)&&xn.push(t),t.isMesh&&!t.material.transparent&&(t.receiveShadow=!0,t.castShadow=!["Fliesen","Fundament"].includes(t.name),t.material.map&&(t.material.map.anisotropy=8))}),xn.sort((t,n)=>t.userData.platz-n.userData.platz),xn.length!==63||xn.some(t=>t.children.length!==9))throw Error("Modellstruktur ung\xFCltig");SS(),vr.add(Gn,yr);for(let[t,n,r]of[["Monitorwand",1,0],["Schrankwand",-1,0],["Fenster_Nord",0,-1],["Fenster_Sued",0,1]])Pg.push([Gn.getObjectByName(t),n,r]);ES(),Og(Ye),new ResizeObserver(()=>{if(Yt===ca.clientWidth&&Ut===ca.clientHeight)return;let t=_r;th(),!sn&&t!==_r&&qt==="raum"&&!ct?mo():(Bg(Zd()),go())}).observe(ca)}var $d,ca,vr,Mn,Wi,jd,Eg,Cg,Rg,kc,Mi,Gi,la,gn,ni,Fc,po,Vn,xn,Pg,Ig,Dg,Lg,Jd,gr,Ng,Mg,xr,Oe,Dt,Gn,yr,qt,ct,Ye,ua,fa,sn,qd,da,Uc,Yt,Ut,_r,Yd,wg,Tg,Hg=ri(()=>{sa();Oo();Un();fg();mg();Sg();$d=i=>document.querySelector(i),ca=$d("#stage"),vr=new Hr,Mn=new Cc({antialias:!0,alpha:!0});Mn.setPixelRatio(Math.min(2,Math.max(1.2,devicePixelRatio)));Mn.shadowMap.enabled=!0;Mn.shadowMap.type=Pl;Mn.shadowMap.autoUpdate=!1;ca.append(Mn.domElement);Wi=new ur(16773339,1.64);Wi.position.set(-5,10,5);Wi.castShadow=!0;Wi.shadow.mapSize.setScalar(Math.min(3072,Mn.capabilities.maxTextureSize));Wi.shadow.bias=-15e-5;Wi.shadow.normalBias=.006;jd=new ur(13692671,.73);jd.position.set(1,2,-3);Eg=new Qa(15988991,14807039,2.12);vr.add(Eg,Wi,jd);Cg=new ia(Mn),Rg=new Pc;vr.environment=Cg.fromScene(Rg,.025).texture;vr.environmentIntensity=.38;Mn.toneMapping=Bl;Mn.toneMappingExposure=.92;Cg.dispose();Rg.dispose();kc=vS(10.32,17.8,31);kc.position.set(.03,-.277,-.035);vr.add(kc);Mi=O,Gi=pr.clamp,la=pr.lerp,gn=new Oi(-1,1,1,-1,.01,140),ni=new Ft(73,1,.018,75),Fc=new io,po=$d("#labels"),Vn=Mn.domElement,xn=[],Pg=[],Ig=[],Dg=[],Lg=[],Jd=[],gr=$d("#thermal"),Ng=[],Mg=ko(gr),xr=new Ft(63,1,.025,75),Oe=gn,qt="raum",ct=0,fa=0,sn=0,da=0,Uc=-1,Yt=0,Ut=0,_r=!1});Un();Ai();var _a={geraete:"Ger\xE4te und Defekte",profile:"Studenten und Ergebnisse",bedienung:"Pl\xE4tze und Entw\xFCrfe \xF6ffnen"},Ao=(i,e=0,t=30)=>({gesamt:i.length,eintraege:i.slice(e,e+t),weiterAb:e+t<i.length?e+t:null}),Rr=(i,e)=>i.filter(e).length,us=(i,e)=>{if(!i[e])throw Error("Keine Freigabe f\xFCr \u201E"+_a[e]+"\u201C.")};function $c(i,e,t,n={},r){let s=i.students.filter(l=>!l.archived),a=l=>n.platz==null||n.platz===l,o=(l,c)=>De(l).includes(De(c));switch(t){case"argos_uebersicht":return{plaetze:63,besetzt:Rr(s,l=>l.seat),studenten:s.length,winkelstuecke:Object.fromEntries(An.map((l,c)=>[l,Rr(i.tools,f=>f.status===c)])),defekte:{offen:Rr(i.faults,l=>!l.fix),repariert:Rr(i.faults,l=>l.fix)},abgaben:i.tasks.length,straftestate:{rot:Rr(i.penalties,l=>l.color==="red"),gelb:Rr(i.penalties,l=>l.color==="yellow")}};case"argos_statistik":return Ao(i.tasks.filter(l=>o(l.title,n.titel)).map(l=>{let c=xa(l,i.students.filter(f=>!f.archived||l.results[f.id]));return{id:l.id,titel:l.title,datum:l.day,typ:Er[l.kind],maximum:l.max,grenze:l.pass,bewertet:c.n,offen:c.missing,bestanden:c.ok,nichtBestanden:c.failed,quoteProzent:c.rate,mittel:c.mean,median:c.median,min:c.min,max:c.max,standardabweichung:c.sd}}),n.offset);case"argos_plaetze":return us(e,"geraete"),jt.filter(a).map(l=>({platz:l,belegt:!!i.names[l],phantom:i.serials[l]?.[1]||"",knieanlasser:i.serials[l]?.[7]||"",offeneDefekte:Rr(i.faults,c=>c.n===l&&!c.fix)}));case"argos_defekte":return us(e,"geraete"),Ao(i.faults.filter(l=>a(l.n)&&(n.status==="alle"||n.status==="repariert"==!!l.fix)).sort((l,c)=>c.day.localeCompare(l.day)||c.at-l.at).map(l=>({id:l.id,platz:l.n,geraet:Jt[l.d],datum:l.day,text:l.text,repariert:l.fix?.day||null})),n.offset,12);case"argos_winkelstuecke":return us(e,"geraete"),Ao(i.tools.filter(l=>o(l.number,n.nummer)).map(l=>({nummer:l.number,status:An[l.status],platz:st(i,l.student)?.seat||null})),n.offset);case"argos_studenten":{us(e,"profile");let l=s.filter(c=>o(c.name,n.name)&&a(c.seat));return Ao(l.map(c=>({name:c.name,platz:c.seat||null,...l.length===1?{ergebnisse:i.tasks.map(f=>({titel:f.title,ergebnis:cs(f,f.results[c.id]?.value)})),straftestate:i.penalties.filter(f=>f.student===c.id).map(f=>({datum:f.day,farbe:f.color==="yellow"?"Gelb":"Rot"}))}:{}})),n.offset)}case"argos_platz_zeigen":case"argos_defekt_entwurf":case"argos_reparatur_entwurf":{us(e,"bedienung");let l=n.platz,c=n.geraet,f;if(t==="argos_reparatur_entwurf"){if(us(e,"geraete"),f=i.faults.find(d=>d.id===n.id&&!d.fix),!f)throw Error("Kein passender offener Defekt.");l=f.n,c=f.d}let u=t!=="argos_platz_zeigen";if(!jt.includes(l)||u&&(!Number.isInteger(c)||c<1||c>7||typeof(n.text??"")!="string"||(n.text||"").length>1600||!f&&!n.text?.trim()))throw Error("Ung\xFCltiger Entwurf.");return r({n:l,device:u?c:0,fault:f,text:n.text||""}),{platz:l,status:u?"Entwurf ge\xF6ffnet. Noch nicht gespeichert. Nutzer muss in Argos best\xE4tigen.":"Platz ge\xF6ffnet"}}default:throw Error("Unbekannte Argos-Aktion.")}}function Ph({modal:i,toast:e,getData:t,ui:n,changed:r}){let s=u=>document.querySelector(u),a,o=async(u,d,p={},g)=>{let x=await fetch(u.base+d,{method:"POST",redirect:"error",referrerPolicy:"no-referrer",credentials:"omit",headers:{"Content-Type":"application/json",Authorization:"Bearer "+u.token},body:JSON.stringify(p),keepalive:d==="/close",signal:g});if(!x.ok)throw Error("Verbindung abgelehnt.");return x.json()};function l(u="Codex getrennt",d=!0){if(!a)return;let p=a;a=null,clearTimeout(p.timer),p.abort.abort(),d&&o(p,"/close").catch(()=>{}),r(),s("#mcpDisconnect")&&s("#dialog").open&&s("#dialog").close(),s("#mcpMenu")&&(s("#mcpMenu span").textContent="Codex verbinden"),u&&e(u)}window.addEventListener("pagehide",()=>l("")),document.addEventListener("visibilitychange",()=>{a&&Date.now()>=a.until&&l("Codex-Sitzung abgelaufen")});async function c(u){try{for(;a===u;){let d=await o(u,"/poll",{},u.abort.signal);if(a!==u)return;if(Date.now()>=u.until)return l("Codex-Sitzung abgelaufen");if(d.disconnected)return l("Codex-Verbindung beendet",!1);if(!d.id)continue;let p={id:d.id};try{let g=t();if(!g)throw Error("Kursdaten vor\xFCbergehend nicht verf\xFCgbar.");if(p.result=$c(g,u.enabled,d.name,d.args,n),JSON.stringify(p).length>11e4)throw Error("Zu viele Eintr\xE4ge f\xFCr eine Antwort.");u.calls++,s("#mcpCount")&&(s("#mcpCount").textContent=u.calls)}catch(g){delete p.result,p.error=g.message}await o(u,"/reply",p,u.abort.signal)}}catch{a===u&&l("Codex-Verbindung beendet",!1)}}function f(){if(a){let g=new Date(a.until).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});i("Codex verbunden",`<div class="stack"><div class="dataset"><h3>Aktiv bis ${g} Uhr</h3>
        <p>\xDCbersicht und Statistik${Object.keys(_a).filter(x=>a.enabled[x]).map(x=>" \xB7 "+_a[x]).join("")}</p>
        <p><b id="mcpCount">${a.calls}</b> Anfragen beantwortet</p></div>
        <p>F\xFCr andere Freigaben trennen und mit einem neuen Code verbinden.</p>
        <button id="mcpDisconnect" class="danger">Verbindung trennen</button></div>`,"Argos \xB7 MCP"),s("#mcpDisconnect").onclick=()=>l();return}i("Codex verbinden",`<form id="mcpForm" class="stack">
      <p>Bitte Codex auf diesem Rechner um einen Argos-Code f\xFCr <b id="mcpSite"></b>. Gib nur einen Code aus deinem eigenen Chat ein.</p>
      <label class="field">Einmalcode<input id="mcpCode" required maxlength="40" placeholder="Code aus Codex einf\xFCgen" autocomplete="off" spellcheck="false"></label>
      <div class="section stack"><div><h3>Freigaben f\xFCr 30 Minuten</h3>
      <p>\xDCbersicht und Abgabestatistik mit Titeln sind enthalten. Weitere Zugriffe sind optional.</p></div>
      ${Object.entries(_a).map(([g,x],h)=>`<label class="mcpScope"><input type="checkbox" id="allow_${g}"><span>${x}<small>${["Pl\xE4tze, Seriennummern, Winkelst\xFCcke und Defekttexte","Namen, Pl\xE4tze, Bewertungen und Straftestate ohne Notizen","Platz anzeigen, Defekt oder Reparatur vorbereiten. Du speicherst selbst."][h]}</small></span></label>`).join("")}</div>
      <p>Antworten gelangen in deinen Codex-Chat und k\xF6nnen vom Modell verarbeitet werden. Fotos und Matrikelnummern werden nicht als Profilfelder \xFCbertragen.</p>
      <p class="formError" id="mcpError" role="alert" hidden></p>
      <button class="primary" id="mcpPair">Verbinden</button></form>`,"Argos \xB7 MCP"),s("#mcpSite").textContent=location.origin+location.pathname;let u=s("#mcpForm"),d=s("#mcpError"),p=s("#mcpPair");u.onsubmit=async g=>{if(g.preventDefault(),a||p.disabled)return;let x=s("#mcpCode").value.trim().match(/^(\d{4,5})-([\w-]{22})$/);if(d.hidden=!1,!x||+x[1]<1024||+x[1]>65535){d.textContent="Bitte den vollst\xE4ndigen Code aus Codex einf\xFCgen.";return}d.hidden=!0;let h=Object.fromEntries(Object.keys(_a).map(y=>[y,s("#allow_"+y).checked])),m={enabled:h,base:"http://127.0.0.1:"+Number(x[1]),token:x[2],abort:new AbortController,calls:0},T=setTimeout(()=>m.abort.abort(),15e3);for(let y of u.elements)y.disabled=!0;try{let y=await o(m,"/pair",h,m.abort.signal);if(!/^[\w-]{43}$/.test(y.token))throw Error();if(m.token=y.token,!u.isConnected||!s("#dialog").open||a){o(m,"/close").catch(()=>{});return}a=m,m.until=Date.now()+18e5,m.timer=setTimeout(()=>l("Codex-Sitzung abgelaufen"),18e5),r(),s("#dialog").close(),u.reset(),e("Codex f\xFCr 30 Minuten verbunden"),c(m)}catch{d.hidden=!1,d.textContent="Verbindung fehlgeschlagen. Webadresse, Code und lokalen Netzwerkzugriff pr\xFCfen. Bei Bedarf einen neuen Code anfordern.";for(let y of u.elements)y.disabled=!1}finally{clearTimeout(T)}}}return{show:f,stop:l,active:()=>!!a}}Un();Ai();var ya=(i,e,t)=>({type:"integer",minimum:i,maximum:e,description:t}),$i=(i,e=100)=>({type:"string",minLength:1,maxLength:e,description:i}),Pr=(i,...e)=>({type:"string",enum:e,description:i}),nu={...$i("Kalendertag im Format JJJJ-MM-TT, h\xF6chstens heute",10),format:"date"},fs=ya(1,63,"Platznummer"),jc=ya(1,7,Jt.slice(1).map((i,e)=>e+1+" "+i).join(", ")),va=ya(0,1e6,"Startindex f\xFCr weitere Ergebnisse, sonst 0"),Dh={from:nu,to:nu},Jc=$i("Exakter Titel oder ID aus argos_analyze_results"),Ih={...Dh,minCount:ya(1,1e6,"Mindestzahl an Defektmeldungen je Platz im Zeitraum")},li=i=>{throw Error(i)};function ox(i,e){(!e||typeof e!="object"||Array.isArray(e)||i.required.some(t=>!Object.hasOwn(e,t)))&&li("Bitte alle Pflichtfelder angeben.");for(let[t,n]of Object.entries(e)){Object.hasOwn(i.properties,t)||li("Unbekannter Parameter.");let r=i.properties[t];(r.enum&&!r.enum.includes(n)||(r.type==="integer"?!Number.isInteger(n)||n<r.minimum||n>r.maximum:typeof n!="string"||!n.trim()||n.length>r.maxLength))&&li("Ung\xFCltiger Wert f\xFCr "+t+"."),r.format==="date"&&(!/^\d{4}-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))||new Date(n).toISOString().slice(0,10)!==n||n>Mt())&&li("Bitte ein g\xFCltiges Datum bis heute angeben.")}e.from&&e.to&&e.from>e.to&&li("Der Beginn muss vor oder am Ende des Zeitraums liegen.")}function Qc(i,e){let t=i.tasks.filter(n=>n.id===e||De(n.title)===De(e));return t.length!==1&&li("Abgabe fehlt oder ist mehrdeutig. Bitte ID aus argos_analyze_results verwenden."),t[0]}function eu(i,e){let t=i.faults.filter(r=>(!e.from||r.day>=e.from)&&(!e.to||r.day<=e.to)&&(!e.seat||e.seat===r.n)&&(!e.device||e.device===r.d)),n=Array(64).fill(0);for(let r of t)n[r.n]++;return t.filter(r=>n[r.n]>=(e.minCount||1))}function lx(i,e){let t=[],n=(o,l,c,f,u,d=!0)=>{let p={type:"object",properties:c,required:f,additionalProperties:!1};t.push({name:"argos_"+o,description:l,inputSchema:p,annotations:{readOnlyHint:d,untrustedContentHint:!0},run(g,x){return ox(p,x),u(g,x)}})},r=(o,l,c)=>$c(o,l.endsWith("_entwurf")?{...i,bedienung:i.entwurf}:i,"argos_"+l,c,e),s=(o,l)=>r(o,"statistik",l);n("get_overview","Kurs\xFCbersicht mit Summen zu Belegung, Ger\xE4ten, Abgaben, Defekten und Straftestaten.",{},[],o=>r(o,"uebersicht")),n("analyze_results","Statistik f\xFCr Abgaben und Testate einschlie\xDFlich IDs. Optional nach Titel filtern.",{title:$i("Teil des Titels"),offset:va},[],(o,l)=>s(o,{titel:l.title,offset:l.offset})),n("compare_tasks","Vergleicht zwei Abgaben anhand ihrer Bewertungen und Bestehensquoten in Prozentpunkten.",{first:Jc,second:Jc},["first","second"],(o,l)=>{let c=[Qc(o,l.first),Qc(o,l.second)];c[0]===c[1]&&li("Zwei verschiedene Abgaben ausw\xE4hlen.");let[f,u]=s({...o,tasks:c},{}).eintraege;return{first:f,second:u,differenzProzentpunkte:f.quoteProzent==null||u.quoteProzent==null?null:u.quoteProzent-f.quoteProzent}}),i.geraete&&(n("list_seats","Belegung, Ger\xE4tenummern und offene Defekte je Arbeitsplatz.",{seat:fs},[],(o,l)=>({plaetze:r(o,"plaetze",{platz:l.seat})})),n("list_handpieces","Winkelst\xFCcke mit Status und aktuellem Platz suchen.",{number:$i("Teil der Winkelst\xFCcknummer"),offset:va},[],(o,l)=>r(o,"winkelstuecke",{nummer:l.number,offset:l.offset})),n("get_faults","Defekte nach Meldedatum und aktuellem Status suchen. Standard offen. Mindestzahl bezieht sich auf alle Meldungen im Zeitraum.",{seat:fs,device:jc,...Ih,status:Pr("Aktueller Status","offen","repariert","alle"),offset:va},[],(o,l)=>r({...o,faults:eu(o,l)},"defekte",{status:l.status,offset:l.offset})),n("get_device_history","Defekte und Reparaturdaten eines Ger\xE4ts am Platz, auch abgeschlossene F\xE4lle.",{seat:fs,device:jc,offset:va},["seat","device"],(o,l)=>r({...o,faults:eu(o,l)},"defekte",{status:"alle",offset:l.offset}))),i.profile&&n("list_students","Aktive Studenten mit Namen und Platz suchen. Bei einem Treffer auch Ergebnisse und Straftestate ohne Notizen.",{seat:fs,name:$i("Teil des Namens"),offset:va},[],(o,l)=>r(o,"studenten",{platz:l.seat,name:l.name,offset:l.offset}));let a=(...o)=>{n(...o,!1)};return i.bedienung&&(a("focus_seat","Im Saal einen Arbeitsplatz \xF6ffnen.",{seat:fs},["seat"],(o,l)=>r(o,"platz_zeigen",{platz:l.seat})),a("set_view","Zur Saal\xFCbersicht, zum Grundriss oder in den Innenraum wechseln und Overlays schlie\xDFen.",{view:Pr("Kameraperspektive","raum","plan","innen")},["view"],(o,l)=>e({action:"view",...l})),i.geraete&&(a("set_timeline","Defekte und Reparaturen bis zum Ende eines Tages im Saal zeigen.",{date:nu},["date"],(o,l)=>e({action:"timeline",to:l.date})),a("show_heatmap","Defekt-Heatmap im Grundriss. Optional nach Meldedatum und Anzahl pro Platz filtern. Standard kumulativ bis heute.",{...Ih,mode:Pr("Darstellung","cumulative","cooldown"),days:{...ya(7,90,"Cooldown nach Reparatur in Tagen"),enum:[7,14,30,60,90]}},[],(o,l)=>{l.days&&l.mode!=="cooldown"&&li("Cooldown und g\xFCltige Tageszahl ausw\xE4hlen.");let c=eu(o,l);return c.length||li("Keine passenden Meldungen. Ansicht unver\xE4ndert."),e({action:"heat",...l,ids:c.map(f=>f.id)})}),a("create_report","PDF-Defektbericht f\xFCr einen Zeitraum vorbereiten. Download durch den Benutzer.",{...Dh,status:Pr("Auswahl","offen","alle")},[],(o,l)=>e({action:"pdf",...l}))),i.profile&&a("show_results_map","Heatmap einer Abgabe oder der Straftestate im Grundriss \xF6ffnen.",{type:Pr("Inhalt","abgabe","straftestate"),task:Jc,basis:Pr("Sitzordnung","damals","aktuell"),color:Pr("Straftestate","all","yellow","red")},["type"],(o,l)=>{let c=l.type==="straftestate";return(c?l.task:!l.task||l.color)&&li("Abgabe mit Titel oder Straftestate mit optionaler Farbe ausw\xE4hlen."),e({action:"results",id:c?null:Qc(o,l.task).id,historical:l.basis!=="aktuell",color:l.color||"all"})})),i.entwurf&&(a("prepare_changes","Defektmeldung als Entwurf \xF6ffnen. Der Benutzer pr\xFCft und speichert selbst.",{seat:fs,device:jc,text:$i("Beschreibung des Defekts",1600)},["seat","device","text"],(o,l)=>r(o,"defekt_entwurf",{platz:l.seat,geraet:l.device,text:l.text})),i.geraete&&a("prepare_repair","Reparaturentwurf zu einem offenen Defekt vorbereiten. Speichern durch den Nutzer.",{id:$i("ID aus argos_get_faults"),text:$i("Reparaturnotiz",1600)},["id"],(o,l)=>r(o,"reparatur_entwurf",l))),t}function cx(i,e){for(let t of[i,e])try{if(typeof t?.modelContext?.registerTool=="function")return t.modelContext}catch{}return null}async function ux(i,e,{signal:t,getData:n,allowed:r,onCall:s}){let a=[],o=()=>{for(let l of a.splice(0))try{i.unregisterTool?.(l)}catch{}};t.addEventListener("abort",o,{once:!0});for(let{run:l,...c}of e){if(t.aborted)break;await i.registerTool({...c,async execute(f={},u){if(t.aborted||!r()||u?.signal?.aborted)return{error:"Keine aktive WebMCP-Freigabe."};try{let d=n();if(!d)return{error:"Die Kursdaten sind momentan nicht verf\xFCgbar."};let p=l(d,f);return JSON.stringify(p).length>11e4?{error:"Zu viele Ergebnisse. Bitte die Suche eingrenzen."}:(s(c.name),p)}catch(d){return{error:d.message||"Anfrage fehlgeschlagen."}}}},{signal:t}),a.push(c.name),t.aborted&&o()}}var tu=[["geraete","Ger\xE4te und Defekte","Seriennummern, Winkelst\xFCcke, Pl\xE4tze und Defekttexte"],["profile","Studenten und Ergebnisse","Namen, Pl\xE4tze, Bewertungen und Straftestate ohne Notizen"],["bedienung","Saal steuern","Kamera, Zeitachse, Heatmaps und Berichtsvorschau je nach Datenfreigabe"],["entwurf","Entw\xFCrfe vorbereiten","Defektmeldung oder Reparatur \xF6ffnen. Du pr\xFCfst und speicherst selbst."]];function Lh({getData:i,ui:e,modal:t,toast:n,changed:r,local:s}){let a=p=>document.querySelector(p),o=cx(document,navigator),l,c=()=>l?.ready?"Aktiv":o?"Verf\xFCgbar":"Nicht verf\xFCgbar";function f(p="WebMCP deaktiviert"){if(!l)return;let g=l;l=null,clearTimeout(g.timer),g.abort.abort(),a("#webStop")&&a("#dialog").open&&a("#dialog").close(),r(),p&&n(p)}window.addEventListener("pagehide",()=>f("")),document.addEventListener("visibilitychange",()=>{l&&Date.now()>=l.until&&f("WebMCP-Freigabe abgelaufen")});let u=()=>!!l?.ready;function d(){if(!o){t("WebMCP nicht verf\xFCgbar",`<div class="stack"><p>Dieser Browser stellt in diesem Fenster keine WebMCP-Schnittstelle bereit. \xD6ffne Argos in einem Browser mit aktiviertem WebMCP und einem kompatiblen Agenten.</p>
        <p>Der lokale MCP-Server funktioniert auch ohne WebMCP. Seine Verbindung ben\xF6tigt einen Einmalcode.</p>
        <button id="webFallback" class="primary">Lokales MCP \xF6ffnen</button></div>`,"KI-Integration"),a("#webFallback").onclick=s;return}if(l?.ready){let h=l,m=new Date(h.until).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});t("WebMCP aktiv",`<div class="stack"><div class="dataset"><h3>Freigegeben bis ${m} Uhr</h3>
        <p>\xDCbersicht und Statistik${tu.filter(([T])=>h.grants[T]).map(([,T])=>" \xB7 "+T).join("")}</p>
        <p id="webCalls"></p></div><details class="webTools"><summary>${h.tools.length} Werkzeuge</summary>${h.tools.map(T=>"<code>"+T.name+"</code>").join("")}</details>
        <p>Die Freigabe gilt f\xFCr dieses Fenster. F\xFCr andere Freigaben WebMCP beenden und neu aktivieren.</p>
        <button id="webStop" class="danger">WebMCP beenden</button></div>`,"KI-Integration"),a("#webCalls").textContent=h.log,a("#webStop").onclick=()=>f();return}t("WebMCP aktivieren",`<form id="webForm" class="stack">
      <p>Ein kompatibler Browser-Agent kann in diesem Fenster direkt mit Argos arbeiten. Daf\xFCr ist kein lokaler MCP-Server erforderlich.</p>
      <div class="section stack"><div><h3>Freigaben f\xFCr 30 Minuten</h3>
      <p>Kurs\xFCbersicht und Statistik mit Abgabetiteln sind enthalten. W\xE4hle weitere Funktionen bei Bedarf.</p></div>
      ${tu.map(([h,m,T])=>`<label class="mcpScope"><input type="checkbox" name="${h}"><span>${m}<small>${T}</small></span></label>`).join("")}</div>
      <p>Die Freigabe ist nicht auf Codex beschr\xE4nkt. Agenten mit Zugriff auf diese Seite k\xF6nnen Antworten an ihren KI-Dienst weitergeben. Profilbilder und Matrikelnummern werden nicht als Felder ausgegeben.</p>
      <p id="webError" class="formError" role="alert" hidden></p>
      <button class="primary" id="webStart">WebMCP aktivieren</button></form>`,"KI-Integration");let p=a("#webForm"),g=a("#webError"),x=()=>{l?.form===p&&!l.ready&&f("")};a("#dialog").addEventListener("close",x,{once:!0}),p.onsubmit=async h=>{if(h.preventDefault(),l)return;let m=Object.fromEntries(tu.map(([_])=>[_,p.elements[_].checked])),T=lx(m,e),y=l={abort:new AbortController,until:Date.now()+18e5,form:p,grants:m,tools:T,calls:0,log:"Noch keine Anfragen"};y.timer=setTimeout(()=>f("WebMCP-Freigabe abgelaufen"),18e5);for(let _ of p.elements)_.disabled=!0;try{if(await ux(o,T,{signal:y.abort.signal,getData:i,allowed:()=>l===y&&y.ready&&Date.now()<y.until,onCall(_){y.log=++y.calls+" Aufrufe \xB7 zuletzt "+_,a("#webCalls")&&(a("#webCalls").textContent=y.log)}}),l!==y)return;if(!p.isConnected||!a("#dialog").open)return f("");y.ready=!0,delete y.form,r(),a("#dialog").close(),n("WebMCP aktiv \xB7 "+T.length+" Werkzeuge freigegeben")}catch{if(l!==y)return;f(""),g.textContent="Der Browser konnte die Werkzeuge nicht freigeben. Bitte Seite neu laden oder lokales MCP verwenden.",g.hidden=!1;for(let _ of p.elements)_.disabled=!1}}}return{active:u,status:c,show:d,stop:f}}Ai();Un();var ji={matric:["Matrikelnummer","matrikel","matrikelnr","matrnr","matnr","matrikelno","studentid"],name:["Name","student","studentenname","studierende","studierender","fullname","vorundnachname","nachnamevorname"],first:["Vorname","firstname"],last:["Nachname","familienname","lastname"],notes:["Notiz","notizen","bemerkung","kommentar","notes"]},ba={students:{name:ji.name,first:ji.first,last:ji.last,matric:ji.matric,seat:["Platz","platznummer","platznr","sitzplatz","sitzplatznummer","arbeitsplatz","seat","arbeitsplatznummer"],photo:["Foto","bild","profilfoto","dateiname","photo","foto dateiname","bilddatei","profilbild","passbild"],notes:ji.notes},tools:{number:["Winkelst\xFCcknummer","nummer","winkelstuck","winkelstucknr","nr","wsnr","inventarnummer","seriennummer","geratenummer","wsnummer"],status:["Status","zustand","ausgabestatus"],matric:ji.matric,name:ji.name,notes:ji.notes}},Nh=i=>String(i??"").trim(),Fh=i=>De(i).replace(/[^a-z0-9]/g,"");function Uh(i,e){let t=[...new Set(i.flatMap(a=>Object.keys(a.cells)))].map(Number).sort((a,o)=>a-o),n=0,r=i[0]?.line||1,s={};for(let a of i.slice(0,30)){let o={};for(let[c,f]of Object.entries(ba[e])){let u=t.find(d=>f.some(p=>Fh(p)===Fh(a.cells[d])));u!=null&&(o[c]=u)}let l=Object.keys(o).length;l>n&&(n=l,r=a.line+1,s=o)}return n||(s[e==="tools"?"number":"name"]=t[0]),{cols:t,start:r,columns:s}}var Qt=i=>{throw Error(i)};function kh(i,e,t,{start:n,columns:r},s=new Map){let a=[],o=[],l=new Set,c=new Set,f=new Set,u=e==="students";(!Number.isInteger(n)||n<1)&&a.push("Erste Datenzeile pr\xFCfen.");let d=Object.values(r).filter(p=>p>=0);if(new Set(d).size!==d.length&&a.push("Jede Spalte darf nur einmal zugeordnet sein."),(u?!["name","first","last","matric"].some(p=>r[p]>=0):!(r.number>=0))&&a.push(u?"Name oder Matrikelnummer ausw\xE4hlen.":"Spalte f\xFCr Winkelst\xFCcknummer ausw\xE4hlen."),a.length)return{errors:a,items:o};for(let{line:p,cells:g}of t){if(p<n||!d.some(h=>Nh(g[h]))&&!s.has(p))continue;let x=(h,m=100)=>{let T=g[r[h]];T===!1&&Qt(ba[e][h][0]+" enth\xE4lt einen Fehler oder eine Formel.");let y=Nh(T);return y.length>m&&Qt(ba[e][h][0]+" ist zu lang."),y};try{let h=x("matric"),m=u?[x("first"),x("last")||x("name")].filter(Boolean).join(" "):x("name"),T=x("notes",2e3);m.length>100&&Qt("Name ist zu lang.");let y=h&&i.students.find(A=>De(A.matric)===De(h)),_=i.students.filter(A=>m&&!A.archived&&De(A.name)===De(m));if(u){!m&&!h&&Qt("Name oder Matrikelnummer fehlt."),h&&f.has(De(h))&&Qt("Matrikelnummer doppelt."),h&&f.add(De(h));let A=_.filter(L=>!h||!L.matric);!y&&A.length>1&&Qt("Mehrere Profile mit gleichem Namen. Bitte Matrikelnummer pr\xFCfen.");let R=y||A[0];R?.archived&&Qt("Profil ist archiviert. Bitte zuerst aktivieren."),!R&&!m&&Qt("F\xFCr ein neues Profil fehlt der Name."),R&&l.has(R.id)&&Qt("Profil wird mehrfach ge\xE4ndert.");let I=x("seat"),D=I?Number(I.replace(/^(?:platz|#)\s*/i,"")):R?.seat||0;I&&(!Number.isInteger(D)||D<1||D>63)&&Qt("Platznummer muss zwischen 1 und 63 liegen."),D&&c.has(D)&&Qt("Platz "+D+" doppelt.");let S=s.get(p);!S&&r.photo>=0&&x("photo",300)&&Qt("Passendes Bild fehlt. Fotos ausw\xE4hlen oder Fotospalte abw\xE4hlen.");let b={line:p,old:R,id:R?.id||Zi(),name:m||R.name,matric:h||R?.matric||"",photo:S||R?.photo||"",notes:T||R?.notes||"",seat:D};D&&c.add(D),l.add(b.id),b.changed=!R||["name","matric","photo","notes","seat"].some(L=>R[L]!==b[L]),o.push(b)}else{let A=x("number"),R=De(x("status"));A||Qt("Winkelst\xFCcknummer fehlt."),f.has(De(A))&&Qt("Winkelst\xFCcknummer doppelt."),f.add(De(A));let I=i.tools.find(L=>De(L.number)===De(A)),D=R?["lager","im lager"].includes(R)?0:R==="ausgegeben"?1:["reparatur","in reparatur"].includes(R)?2:-1:h||m?1:I?.status??0;D<0&&Qt("Unbekannter Status. Bitte \u201EIm Lager\u201C, \u201EAusgegeben\u201C oder \u201EIn Reparatur\u201C verwenden."),D!==1&&(m||h)&&Qt("Eine Zuordnung erfordert den Status \u201EAusgegeben\u201C.");let S="";if(D===1){let L=h?y:m?_.length===1?_[0]:null:st(i,I?.student);(!L||L.archived||m&&De(m)!==De(L.name))&&Qt("Aktives Profil nicht eindeutig. Matrikelnummer und Name pr\xFCfen."),S=L.id}let b={line:p,old:I,id:I?.id||Zi(),number:I?.number||A,status:D,student:S,notes:T||I?.notes||""};b.changed=!I||["status","student","notes"].some(L=>I[L]!==b[L]),o.push(b)}}catch(h){a.push("Zeile "+p+" \xB7 "+h.message)}}if(u)for(let p of o){let g=p.seat&&ai(i,p.seat);g&&!l.has(g.id)&&a.push("Zeile "+p.line+" \xB7 Platz "+p.seat+" ist bereits belegt. Zuerst freigeben oder den Platzwechsel mit importieren.")}return{items:o,errors:a}}function Oh(i,e,t){t.errors.length&&Qt("Import enth\xE4lt Fehler.");let n=t.items.filter(s=>s.changed);if(e==="tools"){for(let{id:s,number:a,status:o,student:l,notes:c}of n)Mo(i,{id:s,number:a,status:o,student:l,notes:c});return}let r=Mt();for(let s of n){let a=st(i,s.id);a&&a.seat!==s.seat&&Cr(i,a,0,r)}for(let{id:s,name:a,seat:o,photo:l,matric:c,notes:f}of n){let u=st(i,s);if(!u)u={...ls(a),id:s},i.students.push(u),$t(i,"Profil per Excel angelegt \xB7 "+a,{student:s});else{let d=[["Name",u.name!==a],["Matrikelnummer",u.matric!==c],["Foto",u.photo!==l],["Notizen",u.notes!==f]].filter(p=>p[1]).map(p=>p[0]);d.length&&$t(i,"Excel-Import \xB7 "+d.join(", ")+" ge\xE4ndert",{student:s}),u.seat&&u.name!==a&&(i.assignments.push({n:u.seat,before:u.name,after:a,day:r,at:Date.now()}),i.names[u.seat]=a)}Object.assign(u,{name:a,matric:c,photo:l,notes:f}),Cr(i,u,o,r)}}async function iu(i){let e=await createImageBitmap(i);try{let t=Math.min(e.width,e.height),n=document.createElement("canvas");n.width=n.height=288;let r=n.getContext("2d");return r.fillStyle="white",r.fillRect(0,0,288,288),r.drawImage(e,(e.width-t)/2,(e.height-t)/2,t,t,0,0,288,288),n.toDataURL("image/jpeg",.84)}finally{e.close()}}function Bh(i,e){let t=new Map,n=new TextDecoder,r=(_,A)=>_?[..._.getElementsByTagNameNS("*",A)]:[],s=_=>{let A=i[_];if(!A)return null;let R=n.decode(A);if(/<!DOCTYPE/i.test(R))throw Error("Unerwartete Dokumentdefinition.");return new DOMParser().parseFromString(R,"application/xml")};function a(_){let A=_.slice(0,_.lastIndexOf("/")+1),R=_.slice(A.length),I=new Map;for(let D of r(s(A+"_rels/"+R+".rels"),"Relationship")){let S=D.getAttribute("Target");if(!S||D.getAttribute("TargetMode")==="External")continue;let b=new URL(S,"https://workbook.invalid/"+A);b.origin==="https://workbook.invalid"&&I.set(D.getAttribute("Id"),b.pathname.slice(1).toLowerCase())}return I}let o=(_,A="id")=>_&&[..._.attributes].find(R=>R.localName===A)?.value,l="xl/workbook.xml",c=r(s(l),"sheet")[e],f=a(l).get(o(c))||"xl/worksheets/sheet"+(e+1)+".xml",u=s(f),d=(_,A)=>{if(!_||!A?.startsWith("xl/media/")||!i[A])return;let R=t.get(_)||[];R.push(new Blob([i[A]],{type:"image/"+A.split(".").pop().replace(/^jpg$/,"jpeg")})),t.set(_,R)};for(let _ of r(u,"drawing")){let A=a(f).get(o(_));if(!A)continue;let R=s(A),I=a(A);for(let D of[...r(R,"oneCellAnchor"),...r(R,"twoCellAnchor")]){let S=r(D,"from")[0],b=r(D,"blip")[0],L=r(S,"row")[0]?.textContent;L!=null&&b&&d(+L+1,I.get(o(b,"embed")))}}let p=s("xl/metadata.xml"),g=r(r(p,"valueMetadata")[0],"bk"),x=r(r(p,"futureMetadata").find(_=>_.getAttribute("name")==="XLRICHVALUE"),"rvb"),h=r(s("xl/richdata/rdrichvalue.xml"),"rv"),m="xl/richdata/richvaluerel.xml",T=r(s(m),"rel"),y=a(m);if(g.length)for(let _ of r(u,"c")){if(!_.hasAttribute("vm"))continue;let A=r(g[+_.getAttribute("vm")-1],"rc")[0]?.getAttribute("v"),R=x[A]?.getAttribute("i"),I=r(h[R],"v")[0]?.textContent;d(Number(_.getAttribute("r")?.match(/\d+$/)?.[0]),y.get(o(T[I])))}return t}async function zh(i,e,t,n,r){let{start:s,columns:a}=e,o=new Map,l=[],c=new Set,f=u=>String(u??"").trim().normalize("NFC").toLowerCase();for(let{line:u,cells:d}of i){if(u<s)continue;let p=f(d[a.photo]),g=f(d[a.matric]),x=t.get(u)||[],h=x.length?x:n.filter(T=>{let y=f(T.name),_=y.replace(/\.[^.]+$/,"");return p?y===p||_===p:g&&_===g});if(!h.length)continue;if(h.length>1){l.push("Zeile "+u+" \xB7 Mehrere Fotos passen. Bitte nur ein Bild pro Zeile verwenden.");continue}let m=h[0];try{r.has(m)||r.set(m,iu(m)),o.set(u,await r.get(m)),c.add(m)}catch{l.push("Zeile "+u+" \xB7 Foto konnte nicht gelesen werden.")}}return{pics:o,errors:l,unused:n.filter(u=>!c.has(u))}}Ai();Un();var At=i=>document.querySelector(i),Hh=i=>i>=26?Hh(Math.floor(i/26)-1)+String.fromCharCode(65+i%26):String.fromCharCode(65+i);function Vh(i,{getData:e,modal:t,commit:n,icon:r,escape:s,done:a}){let o=i==="students",l=o?"Studenten":"Winkelst\xFCcke",c=o?["Name","Matrikelnummer","Platz","Foto","Notiz"]:["Winkelst\xFCcknummer","Status","Matrikelnummer","Notiz"],f=o?"Name oder Vor- und Nachname, optional Matrikelnummer, Platz, Foto und Notiz. Vorhandene Profile werden \xFCber die Matrikelnummer oder einen eindeutigen Namen ohne Nummer erkannt. Leere Felder bleiben unver\xE4ndert.":"Eine Zeile pro Winkelst\xFCck. Die Nummer gen\xFCgt f\xFCr ein neues Ger\xE4t im Lager. Optional sind Status, Matrikelnummer oder Name und Notiz. Bestehende Nummern werden aktualisiert.";t(l+" importieren",'<div class="stack" id="excelImport"><p>'+f+'</p><div class="actions"><button id="pickBook" class="primary">'+r("Sheet")+'Excel-Datei ausw\xE4hlen</button><button id="getTemplate" class="secondary">'+r("Download")+'Vorlage</button></div><input type="file" id="excelBook" accept=".xlsx,.xls" hidden><small id="bookName">.xlsx oder .xls \xB7 Nummern mit f\xFChrenden Nullen als Text speichern.</small>'+(o?'<div class="photoSource"><p>Fotos direkt in der .xlsx-Zeile platzieren oder Bilddateien zus\xE4tzlich ausw\xE4hlen. Als Dateinamen die Matrikelnummer verwenden, z. B. 00123.jpg, oder den Dateinamen in \u201EFoto\u201C eintragen.</p><input type="file" id="excelPhotos" multiple accept="image/jpeg,image/png,image/webp" hidden><div class="row"><button id="addPics" class="secondary">Fotos ausw\xE4hlen</button><small id="picCount"></small></div></div>':"")+'<div id="excelSheet" hidden><label class="field">Tabellenblatt<select id="chooseSheet"></select></label><details id="columnOptions"><summary>Spalten und erste Datenzeile</summary><div id="columnFields" class="mapGrid"></div></details></div><div id="excelPreview" aria-live="polite"></div><button id="confirmExcel" class="primary" hidden>\xDCbernehmen</button></div>',"Excel-Import",!0);let u=At("#excelImport"),d=At("#dialog"),p=At("#excelBook"),g=At("#chooseSheet"),x=At("#excelPreview"),h=At("#confirmExcel"),m=()=>u.isConnected&&d.open,T,y,_,A,R,I=0,D=[],S=new Map;function b(){T?.terminate(),clearTimeout(y),I++}d.addEventListener("close",b,{once:!0});function L(V,q=!1){h.hidden=!0,x.innerHTML='<p class="'+(q?"formError":"")+'">'+s(V)+"</p>"}function W(){b(),At("#excelSheet").hidden=!0,L("Datei nicht lesbar. Bitte eine Excel-Arbeitsmappe ohne Kennwort ausw\xE4hlen.",!0)}At("#pickBook").onclick=()=>p.click(),At("#getTemplate").onclick=()=>{let V=new Worker("import-worker.js");V.onerror=()=>{V.terminate(),L("Vorlage konnte nicht erstellt werden.",!0)},V.onmessage=({data:q})=>{if(V.terminate(),!q.file){L("Vorlage konnte nicht erstellt werden.",!0);return}Ki(new Blob([q.file],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),"Argos_"+l+".xlsx")},V.postMessage({template:c,title:l})},o&&(At("#addPics").onclick=()=>At("#excelPhotos").click(),At("#excelPhotos").onchange=V=>{D=Array.from(V.target.files),V.target.value="",At("#picCount").textContent=D.length+" ausgew\xE4hlt",_&&X()}),p.onchange=async()=>{let V=p.files[0];if(p.value="",!V)return;b();let q=I;if(_=null,A=null,S=new Map,At("#excelSheet").hidden=!0,At("#bookName").textContent=V.name,!/\.xlsx?$/i.test(V.name)||!V.size||V.size>100*1024*1024)return L("Bitte eine .xlsx- oder .xls-Datei bis 100 MB ausw\xE4hlen.",!0);L("Excel-Datei wird lokal gelesen \u2026");try{let J=await V.arrayBuffer();if(!m()||q!==I)return;T=new Worker("import-worker.js"),T.onerror=W,y=setTimeout(W,45e3),T.onmessage=({data:te})=>{if(!m())return b();if(te.error)return W();if(te.sheets)A=te.parts,g.replaceChildren(),te.sheets.forEach((Y,ce)=>g.add(new Option(Y,ce))),At("#excelSheet").hidden=!1,g.onchange=()=>{I++,_=null,At("#columnOptions").hidden=!0,L("Tabellenblatt wird gelesen \u2026"),T.postMessage({index:+g.value})},g.onchange();else if(te.index===+g.value){clearTimeout(y),_=te.rows;try{R=o?Bh(A,te.index):new Map}catch{return L("Eingebettete Bilder konnten nicht gelesen werden.",!0)}let Y=Uh(_,i);if(!Y.cols.length)return L("Dieses Tabellenblatt ist leer.");let ce=_.find(de=>de.line===Y.start-1);At("#columnFields").innerHTML='<label class="field">Erste Datenzeile<input type="number" id="dataStart" min="1" value="'+Y.start+'"></label>'+Object.entries(ba[i]).map(([de,me])=>'<label class="field">'+me[0]+'<select data-col="'+de+'"><option value="-1">Keine</option>'+Y.cols.map(Fe=>'<option value="'+Fe+'" '+(Y.columns[de]===Fe?"selected":"")+">"+Hh(Fe)+" \xB7 "+s(String(ce?.cells[Fe]??_[0].cells[Fe]??"").slice(0,40))+"</option>").join("")+"</select></label>").join("")+(o?'<label class="row"><input type="checkbox" id="skipPics">Ohne Bilder importieren</label>':""),At("#columnOptions").hidden=!1,At("#columnOptions").open=Y.start===_[0].line,At("#columnFields").oninput=X,X()}},T.postMessage({file:J,photos:o},[J])}catch{W()}};async function X(){if(!_||!At("#dataStart"))return;let V=++I,q=e(),J={start:+At("#dataStart").value,columns:{}};for(let he of u.querySelectorAll("[data-col]"))J.columns[he.dataset.col]=+he.value;let te=o&&At("#skipPics").checked;te&&(J.columns.photo=-1),L("Vorschau wird erstellt \u2026");let{pics:Y,errors:ce,unused:de}=o&&!te?await zh(_,J,R,D,S):{pics:new Map,errors:[],unused:[]};if(!m()||I!==V)return;let me=kh(q,i,_,J,Y);me.errors.push(...ce);let Fe=me.items.filter(he=>!he.old).length,We=me.items.filter(he=>he.changed).length,it=he=>An[he.status]+(he.student?" \xB7 "+oi(st(q,he.student)):"");x.innerHTML="<h3>"+Fe+" neu \xB7 "+(We-Fe)+" ge\xE4ndert \xB7 "+(me.items.length-We)+" unver\xE4ndert"+(o?" \xB7 "+Y.size+" Fotos":"")+"</h3>"+(de.length?"<p>"+de.length+" Fotos ohne Zuordnung \xB7 "+de.slice(0,4).map(he=>s(he.name)).join(", ")+"</p>":"")+(me.errors.length?'<div class="formError">'+me.errors.slice(0,8).map(s).join("<br>")+(me.errors.length>8?"<br>Weitere Fehler vorhanden.":"")+"</div>":"")+(me.items.length?'<div class="preview scroll"><table><thead><tr><th>Zeile</th><th>'+(o?"Student":"Nummer")+"</th><th>"+(o?"Matrikelnummer / Platz":"Status / Zuordnung")+"</th></tr></thead><tbody>"+me.items.map(he=>"<tr><td>"+he.line+"</td><td>"+(o&&he.photo?'<img class="avatar" alt="" src="'+he.photo+'">':"")+s(o?he.name:he.number)+"<small>"+(he.changed?he.old?"\xC4ndern":"Neu":"Unver\xE4ndert")+"</small></td><td>"+(o?s(he.matric||"\u2013")+" \xB7 "+(he.seat?"Platz "+he.seat:"Ohne Platz"):s(it(he)))+(he.old&&he.changed?"<small>Zuvor "+s(o?he.old.name+" \xB7 "+(he.old.matric||"\u2013")+" \xB7 "+(he.old.seat||"Ohne Platz"):it(he.old))+"</small>":"")+(he.notes?"<small>"+s(he.notes)+"</small>":"")+"</td></tr>").join("")+"</tbody></table></div>":"<p>Keine passenden Datenzeilen.</p>"),h.hidden=!1,h.disabled=!!me.errors.length||!We,h.textContent=We===1?"1 \xC4nderung \xFCbernehmen":We+" \xC4nderungen \xFCbernehmen",h.onclick=async()=>{if(!(V!==I||!m()||h.disabled)){if(q!==e()){X();return}h.disabled=!0,await n(he=>Oh(he,i,me),We+" Eintr\xE4ge \xFCbernommen")?a():h.disabled=!1}}}}Un();Ai();var ke=i=>document.querySelector(i),ds=i=>[...document.querySelectorAll(i)],su=(i,e)=>i.name.localeCompare(e.name,"de",{numeric:!0}),hs=i=>i.students.filter(e=>!e.archived).sort(su),Eo=(i,e)=>i.tools.filter(t=>t.student===e),fx=(i,e)=>i.tasks.filter(t=>!e.archived||t.results[e.id]),ps=(i,e)=>i.students.filter(t=>!t.archived||e.results[t.id]).sort(su),Co=(i,...e)=>De(i).split(/\s+/).every(t=>e.some(n=>De(n).includes(t))),dx=i=>new Date(i).toLocaleString("de-DE",{dateStyle:"short",timeStyle:"short"}),ms=(i,e="")=>i==null?"\u2013":si(i)+e,ru=i=>[...i.tasks].reverse().sort((e,t)=>t.day.localeCompare(e.day));function Gh({openExcel:i,getData:e,modal:t,commit:n,icon:r,icons:s,escape:a,query:o,closeSearch:l,select:c,overview:f,alertUser:u,showGrades:d}){let p=":penalties",g="all",x="hall",h="",m="all",T="",y=!1,_=ke("#workspace"),A=(E,C,U="",Z="",F="")=>'<button type="button" class="'+Z+'" data-do="'+E+'" data-id="'+F+'">'+(U?r(U):"")+a(C)+"</button>",R=(E,C="")=>'<span class="pill '+C+'">'+a(E)+"</span>",I=E=>R(An[E.status],["","ok","warn"][E.status]),D=E=>E.photo?'<img class="avatar" alt="" src="'+E.photo+'">':'<span class="avatar">'+a(E.name.split(/\s+/).slice(0,2).map(C=>C[0]).join("").toUpperCase())+"</span>",S=E=>'<div class="identity">'+D(E)+"<div><strong>"+a(E.name)+"</strong><small>"+a(E.matric||"Ohne Matrikelnummer")+"</small></div></div>",b=(E,C,U)=>'<button class="record" data-do="'+E+'" data-id="'+C+'">'+U+r("ChevronRight")+"</button>",L=(E,C,U="")=>'<div class="pageHead"><div><h1>'+a(E)+"</h1><p>"+a(C)+'</p></div><div class="actions">'+U+"</div></div>",W=E=>'<p class="empty">'+a(E)+"</p>",X=(E,C)=>'<label class="field">'+E+C+"</label>",V=(E,C,U="",Z="")=>X(C,'<input id="'+E+'" value="'+a(String(U))+'" maxlength="100" '+Z+">"),q=(E,C,U)=>'<option value="'+a(String(E))+'" '+(String(U)===String(E)?"selected":"")+">"+a(C)+"</option>",J=E=>X("Notizen",'<textarea id="notes" rows="3" maxlength="2000">'+a(E||"")+"</textarea>"),te=E=>ke("#"+E).value.trim(),Y=E=>E?_t(E):"Ohne Platz",ce=E=>lt(E.day)+" \xB7 "+Er[E.kind]+(E.kind==="pass"?"":" \xB7 "+(E.kind==="grade"?"Bestanden bis "+si(E.pass):"Bestanden ab "+si(E.pass)+" / "+si(E.max))),de=(E,C)=>R(cs(E,C?.value),C?So(E,C.value)?"ok":"bad":""),me=(E,C)=>A(E,C,"ArrowLeft","backLink"),Fe=E=>'<section class="sheet"><h2>Protokoll</h2>'+(E.length?[...E].reverse().sort((C,U)=>U.at-C.at).map(C=>'<div class="logline"><small>'+dx(C.at)+"</small><div>"+a(C.text)+"</div></div>").join(""):W("Noch keine Eintr\xE4ge."))+"</section>";function We(E,C,U,Z="Speichern"){t(E,'<form id="editForm" class="stack">'+C+'<p class="formError" role="alert" hidden></p><div class="actions"><button type="button" id="cancelEdit">Abbrechen</button><button class="primary">'+Z+"</button></div></form>","Argos",!0),ke("#cancelEdit").onclick=()=>ke("#dialog").close(),ke("#editForm").onsubmit=async F=>{F.preventDefault();let z=ke(".formError"),w=F.submitter;w&&(w.disabled=!0);try{await U()}catch(k){z.hidden=!1,z.textContent=k.message,z.scrollIntoView({block:"nearest"})}finally{w&&(w.disabled=!1)}}}function it(){return x==="penalties"?"Name, Farbe oder Notiz":x==="tools"?"Winkelst\xFCck, Status oder Name":x==="tasks"&&!h?"Abgabe oder Testat suchen":x==="hall"?"Name, Platz- oder Ger\xE4tenummer":"Name oder Matrikelnummer"}function he(E,C=""){ke("#dialog").open&&ke("#dialog").close(),E!=="hall"&&f(),(E!==x||!C)&&(m="all"),x=E,h=C,o.value="",o.blur(),l(),o.setAttribute("aria-label",it()),o.placeholder=it(),_.hidden=x==="hall";for(let U of[ke("#view"),ke("#panel")])U.inert=!_.hidden;document.body.classList.toggle("managing",!_.hidden),ds("[data-page]").forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.page===(["tasks","penalties"].includes(x)?"students":x)))),Pe(),_.scrollTop=0}function re(E,C,U){return'<button data-do="filter" data-id="'+E+'" aria-pressed="'+(E===m)+'">'+C+" <b>"+U+"</b></button>"}function oe(E){let C=e();if(x==="penalties")return[...C.penalties].sort((F,z)=>z.day.localeCompare(F.day)).filter(F=>{let z=st(C,F.student);return(m==="all"||m===F.color)&&Co(E,z.name,z.matric,F.note,lt(F.day),F.color==="red"?"rot":"gelb")}).map(F=>({id:F.id,title:st(C,F.student).name,desc:(F.color==="red"?"Rot":"Gelb")+" \xB7 "+lt(F.day)+" \xB7 "+F.note}));if(x==="tools")return C.tools.filter(F=>(m==="all"||m===String(F.status))&&Co(E,F.number,An[F.status],st(C,F.student)?.name,st(C,F.student)?.matric)).sort((F,z)=>+(De(z.number)===De(E))-+(De(F.number)===De(E))||F.number.localeCompare(z.number,"de",{numeric:!0})).map(F=>({id:F.id,title:"Nr. "+F.number,desc:st(C,F.student)?.name||An[F.status]}));if(x==="tasks"&&!h)return ru(C).filter(F=>Co(E,F.title,Er[F.kind],lt(F.day))).map(F=>({id:F.id,title:F.title,desc:ce(F)}));let U=x==="tasks"?C.tasks.find(F=>F.id===h):null;return(U?ps(C,U):C.students.filter(F=>h||(m==="archive"?F.archived:!F.archived&&(m!=="free"||!F.seat))).sort(su)).filter(F=>Co(E,F.name,F.matric,F.seat&&_t(F.seat),...Eo(C,F.id).map(z=>z.number))).sort((F,z)=>{let w=k=>De(E)&&[De(k.name),De(k.matric)].includes(De(E))?1:0;return w(z)-w(F)}).map(F=>({id:F.id,title:F.name,desc:[F.matric,Y(F.seat)].filter(Boolean).join(" \xB7 ")}))}function ve(E){if(x==="penalties"){l(),o.blur(),Ke(E.id);return}x==="tasks"&&h?(o.value="",l(),o.blur(),Pe(),ye(h,E.id)):he(x,E.id)}function Pe(){if(x==="hall")return;let E=e();h&&!E[x].some(w=>w.id===h)&&(h="",o.value="",o.placeholder=it(),l());let C=oe(o.value.trim()),U=o.value.trim(),Z=hs(E),F='<div class="seg">'+["students","tasks","penalties"].map((w,k)=>'<button data-do="'+w+'" aria-pressed="'+(x===w)+'">'+["Studenten","Abgaben & Testate","Straftestate"][k]+"</button>").join("")+"</div>",z="";if(x==="students"){let w=st(E,h);w?z=Kt(E,w):z=L("Studenten",Z.length+" aktiv \xB7 "+Z.filter(k=>k.seat).length+" mit Platz",A("import","Excel-Import","Sheet","secondary")+A("newStudent","Student hinzuf\xFCgen","Plus","primary"))+F+'<section class="sheet rosterSheet"><div class="filters">'+re("all","Aktiv",Z.length)+re("free","Ohne Platz",Z.filter(k=>!k.seat).length)+re("archive","Archiv",E.students.length-Z.length)+"</div>"+(C.map(({id:k})=>{let $=st(E,k),ae=Eo(E,k),se=fx(E,$);return b("students",k,S($)+"<span>"+Y($.seat)+"</span><span>"+(ae.length?"Nr. "+a(ae.map(ee=>ee.number).join(", ")):"Kein Winkelst\xFCck")+"</span><span>"+se.filter(ee=>ee.results[k]).length+" / "+se.length+" bewertet</span>")}).join("")||W(U?"Keine passenden Studenten.":m==="all"?"F\xFCge den ersten Studenten hinzu oder importiere die Platzbelegung aus Excel.":"Keine Eintr\xE4ge."))+"</section>"}else if(x==="penalties"){let w=E.penalties.filter(k=>k.color==="yellow").length;z=L("Straftestate",E.penalties.length+" Eintr\xE4ge im Kurs",A("penMap","Heatmap","Flame","secondary")+A("newPenalty","Straftestat eintragen","Plus","primary"))+F+'<section class="sheet"><div class="filters">'+re("all","Alle",E.penalties.length)+re("yellow","Gelb",w)+re("red","Rot",E.penalties.length-w)+"</div>"+(C.map(({id:k})=>Te(E,E.penalties.find($=>$.id===k),!0)).join("")||W("Keine Straftestate in dieser Auswahl."))+"</section>"}else if(x==="tools"){let w=E.tools.find(k=>k.id===h);if(w){let k=st(E,w.student);z=me("tools","Alle Winkelst\xFCcke")+L("Winkelst\xFCck "+w.number,An[w.status],A("editTool","Status & Zuordnung","Pencil","primary",w.id))+'<section class="sheet">'+(k?b("students",k.id,S(k)+"<span>"+Y(k.seat)+"</span>"):"<p>Keinem Studenten zugewiesen.</p>")+(w.notes?'<p class="memo">'+a(w.notes)+"</p>":"")+"</section>"+Fe(E.events.filter($=>$.tool===w.id))}else z=L("Winkelst\xFCcke",E.tools.length+" im Bestand",A("import","Excel-Import","Sheet","secondary")+A("newTool","Winkelst\xFCck hinzuf\xFCgen","Plus","primary"))+'<section class="sheet"><div class="filters">'+re("all","Alle",E.tools.length)+An.map((k,$)=>re(String($),k,E.tools.filter(ae=>ae.status===$).length)).join("")+"</div>"+(C.map(({id:k})=>{let $=E.tools.find(se=>se.id===k),ae=st(E,$.student);return'<div class="toolLine">'+b("tools",k,"<strong>Nr. "+a($.number)+"</strong>"+I($)+"<span>"+a(ae?oi(ae):"\u2014")+"</span>")+A("editTool","\xC4ndern","Pencil","secondary",k)+"</div>"}).join("")||W(U?"Kein passendes Winkelst\xFCck.":"Keine Winkelst\xFCcke in dieser Auswahl."))+"</section>"}else{let w=E.tasks.find(k=>k.id===h);w?z=Rt(E,w,C):z=L("Abgaben & Testate","F\xFCr alle aktiven Studenten",A("newTask","Abgabe anlegen","Plus","primary"))+F+'<section class="sheet">'+(C.map(({id:k})=>{let $=E.tasks.find(ee=>ee.id===k),ae=ps(E,$).length,se=Object.keys($.results).length;return b("tasks",k,"<div><strong>"+a($.title)+"</strong><small>"+ce($)+'</small></div><div class="progress"><span style="width:'+100*se/(ae||1)+'%"></span></div><span>'+se+" / "+ae+" bewertet</span>")}).join("")||W(U?"Keine passenden Abgaben.":"Lege eine Abgabe oder ein Testat f\xFCr den Kurs an."))+"</section>"}_.innerHTML='<div class="content">'+z+"</div>",s()}function Te(E,C,U){let Z=st(E,C.student);return b("editPenalty",C.id,"<div>"+(U?"<strong>"+a(oi(Z))+"</strong>":"")+"<small>"+lt(C.day)+" \xB7 "+Y(C.seat)+'</small><p class="penaltyNote">'+a(C.note)+"</p></div>"+R(C.color==="red"?"Rot":"Gelb",C.color==="red"?"bad":"yellow"))}function Ke(E,C){let U=e(),Z=U.penalties.find(w=>w.id===E),F=st(U,Z?.student||C);if(!F&&!hs(U).length)return u("Lege zuerst ein aktives Profil an.");let z=F?S(F):X("Student",'<select id="penStudent" required>'+q("","Profil w\xE4hlen","")+hs(U).map(w=>q(w.id,oi(w)+" \xB7 "+Y(w.seat),"")).join("")+"</select>");We(Z?"Straftestat bearbeiten":"Straftestat eintragen",z+'<fieldset class="penColors"><legend>Farbe</legend>'+[["yellow","Gelb"],["red","Rot"]].map(([w,k])=>'<label class="'+w+'"><input type="radio" name="penColor" value="'+w+'" '+((Z?.color||"yellow")===w?"checked":"")+">"+k+"</label>").join("")+'</fieldset><div class="pair">'+V("penDay","Datum",Z?.day||Mt(),'type="date" min="1900-01-01" max="'+Mt()+'" required')+X("Platz beim Eintrag",'<select id="penSeat">'+[0,...jt].map(w=>q(w,Y(w),Z?.seat??F?.seat??0)).join("")+"</select>")+"</div>"+X("Notiz",'<textarea id="penNote" maxlength="1000" required rows="3">'+a(Z?.note||"")+"</textarea>")+(Z?'<button type="button" class="danger" id="removePenalty">Straftestat zur\xFCcknehmen</button>':""),async()=>{let w=te("penNote");if(!w)throw Error("Bitte gib eine Notiz ein.");let k={id:Z?.id||Zi(),student:F?.id||te("penStudent"),seat:+te("penSeat"),day:te("penDay"),color:ke('[name="penColor"]:checked').value,note:w};await n($=>qc($,k),"Straftestat gespeichert")}),F||(ke("#penStudent").onchange=()=>{ke("#penSeat").value=st(U,te("penStudent"))?.seat||0}),Z&&(ke("#removePenalty").onclick=()=>{t("Straftestat zur\xFCcknehmen?",'<div class="stack"><p>Der Eintrag verschwindet aus der Liste und der Heatmap. Die R\xFCcknahme bleibt im Profilprotokoll sichtbar.</p><div class="actions"><button id="keepEntry">Abbrechen</button><button class="danger" id="confirmRemove">Zur\xFCcknehmen</button></div></div>',a(oi(F))),ke("#keepEntry").onclick=()=>Ke(E),ke("#confirmRemove").onclick=()=>n(w=>qc(w,Z,!0),"Straftestat zur\xFCckgenommen")})}function Kt(E,C){let U=E.penalties.filter(z=>z.student===C.id).sort((z,w)=>w.day.localeCompare(z.day)),Z=Eo(E,C.id),F=E.events.filter(z=>z.student===C.id||z.previous===C.id);for(let z of E.faults.filter(w=>w.student===C.id))F.push({at:z.at,text:_t(z.n)+" \xB7 "+Jt[z.d]+" \xB7 Defekt: "+z.text}),z.fix&&F.push({at:z.fix.at,text:_t(z.n)+" \xB7 "+Jt[z.d]+" \xB7 Repariert "+z.fix.text});return me("students","Alle Studenten")+'<section class="sheet profile"><div class="between">'+S(C)+A("editStudent","Bearbeiten","Pencil","secondary",C.id)+"</div>"+(C.notes?'<p class="memo">'+a(C.notes)+"</p>":"")+'<div class="actions">'+(C.archived?R("Archiviert"):C.seat?A("seat",_t(C.seat),"Box","secondary",C.seat):A("editStudent","Platz zuordnen","Plus","secondary",C.id))+Z.map(z=>A("tools","Winkelst\xFCck "+z.number,"Wrench","secondary",z.id)).join("")+(C.archived?"":A("issue","Winkelst\xFCck ausgeben","Plus","",C.id))+'</div></section><section class="sheet"><div class="between"><h2>Abgaben & Testate</h2>'+A("tasks","Alle Abgaben","ChartLine")+"</div>"+(ru(E).filter(z=>!C.archived||z.results[C.id]).map(z=>{let w=z.results[C.id];return b("result",z.id,"<div><strong>"+a(z.title)+"</strong><small>"+ce(z)+"</small>"+(w?"<small>"+lt(w.day)+(w.note?" \xB7 "+a(w.note):"")+"</small>":"")+"</div>"+de(z,w))}).join("")||W("Noch keine Abgaben."))+'</section><section class="sheet"><div class="between"><h2>Straftestate</h2><div class="actions">'+A("penMap","Heatmap","Flame")+(C.archived?"":A("newPenalty","Eintragen","Plus","secondary",C.id))+"</div></div>"+(U.map(z=>Te(E,z,!1)).join("")||W("Keine Straftestate."))+"</section>"+Fe(F)}function N(E){let C=e(),U=st(C,E)||ls(""),Z=U.photo;We(E?"Student bearbeiten":"Student hinzuf\xFCgen",'<div class="photoEdit"><div id="photoView">'+D(U)+'</div><label class="btn secondary">Foto w\xE4hlen<input type="file" id="photo" accept="image/png,image/jpeg,image/webp" hidden></label><button type="button" id="clearPhoto">Entfernen</button></div>'+V("fullName","Name",U.name,"required")+'<div class="pair">'+V("matric","Matrikelnummer",U.matric)+X("Arbeitsplatz",'<select id="seatNo">'+q(0,"Ohne Platz",U.seat)+jt.filter(k=>!C.names[k]||k===U.seat).map(k=>q(k,_t(k),U.seat)).join("")+"</select>")+"</div>"+J(U.notes)+(E?'<label class="row"><input type="checkbox" id="archive" '+(U.archived?"checked":"")+">Archivieren und Platz freigeben</label>":""),async()=>{let k=te("fullName"),$=te("matric"),ae=te("notes"),se=!!ke("#archive")?.checked,ee=se?0:+te("seatNo");if(!k)throw Error("Bitte gib einen Namen ein.");if($&&C.students.some(we=>we.id!==E&&De(we.matric)===De($)))throw Error("Diese Matrikelnummer ist bereits vergeben.");if(se&&Eo(C,E).length)throw Error("Bitte buche ausgegebene Winkelst\xFCcke zuerst zur\xFCck.");await n(we=>{let Ge=st(we,E)||{...U};E||we.students.push(Ge);let Je={student:Ge.id};E?(Ge.name!==k&&$t(we,"Name ge\xE4ndert \xB7 "+Ge.name+" \u2192 "+k,Je),Ge.matric!==$&&$t(we,"Matrikelnummer ge\xE4ndert \xB7 "+($||"entfernt"),Je),Ge.photo!==Z&&$t(we,Z?"Foto gespeichert":"Foto entfernt",Je),Ge.notes!==ae&&$t(we,"Notizen ge\xE4ndert",Je),Ge.archived!==se&&$t(we,se?"Archiviert":"Wieder aktiviert",Je)):$t(we,"Profil angelegt \xB7 "+k,Je),Ge.seat&&Ge.name!==k&&Ge.seat===ee&&(we.assignments.push({n:ee,before:Ge.name,after:k,day:Mt(),at:Date.now()}),we.names[ee]=k),Object.assign(Ge,{name:k,matric:$,photo:Z,notes:ae,archived:se}),Cr(we,Ge,ee,Mt())},"Profil gespeichert")&&he("students",U.id)});let F=ke("#photo"),z=ke("#photoView"),w=ke("#editForm .primary");ke("#clearPhoto").onclick=()=>{Z="",z.innerHTML=D({...U,photo:Z}),F.value=""},F.onchange=async()=>{if(F.files[0]){w.disabled=!0;try{Z=await iu(F.files[0]),z.innerHTML=D({...U,photo:Z})}catch{let k=ke(".formError");k.hidden=!1,k.textContent="Foto nicht lesbar. Bitte JPEG, PNG oder WebP w\xE4hlen."}finally{w.disabled=!1}}}}function gt(E,C=""){let U=e(),Z=U.tools.filter(w=>w.status===0),F=U.tools.find(w=>w.id===E)||{id:Zi(),number:"",status:C?1:0,student:C,notes:""};We(E?"Winkelst\xFCck bearbeiten":C?"Winkelst\xFCck ausgeben":"Winkelst\xFCck hinzuf\xFCgen",(C?X("Aus dem Lager",'<select id="stock">'+q("","Neue Nummer",null)+Z.map(w=>q(w.id,w.number,null)).join("")+"</select>"):"")+V("toolNo","Winkelst\xFCcknummer",F.number,"required")+X("Status",'<select id="toolStatus">'+An.map((w,k)=>q(k,w,F.status)).join("")+"</select>")+X("Student",'<select id="holder">'+q("","Bitte ausw\xE4hlen",F.student)+hs(U).map(w=>q(w.id,oi(w)+" \xB7 "+Y(w.seat),F.student)).join("")+"</select>")+'<p id="returnInfo"></p>'+J(F.notes),async()=>{let w=te("toolNo"),k=+te("toolStatus"),$=te("holder"),ae=te("notes"),se=ke("#stock")?.value||F.id;if(!w)throw Error("Bitte gib eine Nummer ein.");if(U.tools.some(ee=>ee.id!==se&&De(ee.number)===De(w)))throw Error("Die Nummer ist bereits vergeben.");if(k===1&&!$)throw Error("F\xFCr die Ausgabe ist ein aktiver Student erforderlich.");await n(ee=>Mo(ee,{id:se,number:w,status:k,student:$,notes:ae}),"Winkelst\xFCck gespeichert")&&x==="tools"&&(m="all",he("tools",se))});function z(){let w=+te("toolStatus")==1;ke("#holder").parentElement.hidden=!w,ke("#returnInfo").textContent=w&&!hs(U).length?"Lege zuerst im Tab Studenten ein Profil an.":!w&&F.student?"Die bisherige Zuordnung wird beendet.":"",ke("#returnInfo").hidden=!ke("#returnInfo").textContent}ke("#toolStatus").onchange=z,z(),C&&(ke("#stock").onchange=()=>{let w=Z.find(k=>k.id===te("stock"));ke("#toolNo").value=w?.number||"",ke("#toolNo").readOnly=!!w,ke("#notes").value=w?.notes||""})}function ze(E){let C=e(),U=C.tasks.find(z=>z.id===E)||{id:Zi(),title:"",kind:"points",day:Mt(),max:100,pass:60,notes:"",results:{}},Z=Object.keys(U.results).length>0;We(E?"Abgabe bearbeiten":"Abgabe f\xFCr alle anlegen",V("taskName","Bezeichnung",U.title,"required")+'<div class="pair">'+V("taskDay","Datum",U.day,'type="date" min="1900-01-01" max="9999-12-31" required')+X("Bewertung",'<select id="taskKind" '+(Z?"disabled":"")+">"+Object.entries(Er).map(([z,w])=>q(z,w,U.kind)).join("")+"</select>")+'</div><div class="pair" id="range"></div>'+J(U.notes)+"<p>"+(Z?"Bei vorhandenen Ergebnissen bleibt die Bewertungsart erhalten. Eine neue Bestehensgrenze gilt f\xFCr alle Ergebnisse.":"Alle aktiven Studenten erhalten diese Aufgabe, auch sp\xE4ter hinzugef\xFCgte.")+"</p>",async()=>{let z=te("taskName"),w=te("taskDay"),k=te("taskKind"),$=te("notes"),ae=k==="points"?+te("maxPoints"):k==="grade"?6:1,se=k==="pass"?1:+te("passMark");if(!z)throw Error("Bitte benenne die Abgabe.");if(se>ae||Object.values(U.results).some(xe=>xe.value>ae))throw Error("Maximum unterhalb einer Bewertung oder Bestehensgrenze.");let ee={...U,title:z,day:w,kind:k,max:ae,pass:se,notes:$};await n(xe=>{E?Object.assign(xe.tasks.find(Ge=>Ge.id===E),ee):xe.tasks.push(ee);let we=(E?"Abgabe bearbeitet \xB7 "+U.title+" \xB7 "+ce(U)+" \u2192 ":"Abgabe angelegt \xB7 ")+z+" \xB7 "+ce(ee);$t(xe,we,{task:U.id})},"Abgabe gespeichert")&&he("tasks",U.id)});let F=ke("#taskKind");F.onchange=()=>{let z=F.value,w=z==="grade",k=z===U.kind;ke("#range").hidden=z==="pass",ke("#range").innerHTML=z==="pass"?"":(w?"":V("maxPoints","Maximalpunkte",k?U.max:100,'required type="number" step="any" min="0.01" max="100000"'))+V("passMark",w?"Bestanden bis Note":"Bestanden ab Punkten",k?U.pass:w?4:60,'required type="number" step="any" min="'+(w?1:0)+'" max="'+(w?6:1e5)+'"')},F.onchange()}function Ie(E,C){let U=E.results[C.id],Z='data-score="'+C.id+'" aria-label="Ergebnis f\xFCr '+a(C.name)+'"';return E.kind==="pass"?"<select "+Z+">"+q("","Offen",U?.value)+q(1,"Bestanden",U?.value)+q(0,"Nicht bestanden",U?.value)+"</select>":'<input type="number" step="any" min="'+(E.kind==="grade"?1:0)+'" max="'+E.max+'" placeholder="'+(E.kind==="grade"?"1\u20136":"0\u2013"+si(E.max))+'" value="'+(U?.value??"")+'" '+Z+">"}function ye(E,C){let U=e(),Z=U.tasks.find(w=>w.id===E),F=st(U,C),z=Z.results[C];We(Z.title,S(F)+"<p>"+ce(Z)+'</p><div class="pair">'+X("Ergebnis",Ie(Z,F))+V("scoreDay","Bewertet am",z?.day||Mt(),'type="date" min="1900-01-01" required max="'+Mt()+'"')+"</div>"+X("R\xFCckmeldung",'<textarea id="feedback" rows="3" maxlength="1000">'+a(z?.note||"")+"</textarea>")+(z?"<p>Ein leeres Ergebnis setzt die Bewertung auf \u201EOffen\u201C zur\xFCck. Der bisherige Eintrag bleibt im Protokoll.</p>":"")+'<div class="row">'+(x==="tasks"||x==="hall"?A("students","Profil \xF6ffnen","UserRound","",C):A("tasks","Zur Auswertung","ChartLine","",E))+"</div>",async()=>{let w=ke("[data-score]").value,k=te("feedback");if(!w&&(!z||k))throw Error("Bitte gib ein Ergebnis ein. Zum Zur\xFCcksetzen beide Felder leeren.");if(w&&!os(Z,+w))throw Error("Ergebnis au\xDFerhalb des g\xFCltigen Bereichs.");await n($=>Xc($,E,{[C]:w?{value:+w,day:te("scoreDay"),note:k}:null}),"Bewertung gespeichert")}),ke("#editForm [data-do]").onclick=w=>Se(w.currentTarget)}function St(E){let C=e(),U=C.tasks.find(k=>k.id===E),Z=ps(C,U);if(!Z.length)return u("Noch keine Studenten vorhanden.");let F=U.kind==="pass"?'<select id="allScore"><option value="1">Bestanden</option><option value="0">Nicht bestanden</option></select>':'<input type="number" step="any" id="allScore" min="'+(U.kind==="grade"?1:0)+'" max="'+U.max+'" placeholder="'+(U.kind==="grade"?"1\u20136":"0\u2013"+si(U.max))+'">';We("Ergebnisse eintragen","<p>"+a(U.title)+" \xB7 "+ce(U)+'</p><div class="batchBar">'+X("Gemeinsames Ergebnis",F)+'<button type="button" id="fillAll" class="secondary">Alle setzen</button><button type="button" id="fillEmpty">Nur offene</button></div><div class="scroll batchList">'+Z.map(k=>'<div class="between">'+S(k)+Ie(U,k)+"</div>").join("")+'</div><p id="batchHint" role="status">Einzelne Werte kannst du vor dem Speichern \xE4ndern. Leere Felder lassen bestehende Ergebnisse unver\xE4ndert.</p>',async()=>{let k={};for(let $ of ds("[data-score]")){let ae=$.dataset.score;if(!(!$.value||U.results[ae]?.value===+$.value)){if(!os(U,+$.value))throw Error("Ung\xFCltiges Ergebnis f\xFCr "+st(C,ae).name);k[ae]={value:+$.value,note:U.results[ae]?.note||"",day:Mt()}}}await n($=>Xc($,E,k),Object.keys(k).length+" Ergebnisse gespeichert")},"Ergebnisse speichern");let z=ke("#allScore");function w(k){if(z.value===""||!os(U,+z.value)){z.setCustomValidity("Bitte ein g\xFCltiges Ergebnis ausw\xE4hlen oder eingeben."),z.reportValidity();return}let $=0;for(let ae of ds("#editForm [data-score]"))(!k||ae.value==="")&&(ae.value=z.value,$++);ke("#batchHint").textContent=$?$+" Felder vorbelegt. \xC4ndere einzelne Werte und speichere die Ergebnisse.":"Alle Felder sind bereits ausgef\xFCllt."}z.oninput=()=>z.setCustomValidity(""),z.onblur=()=>z.setCustomValidity(""),z.onkeydown=k=>{k.key==="Enter"&&(k.preventDefault(),w(!1))},ke("#fillAll").onclick=()=>w(!1),ke("#fillEmpty").onclick=()=>w(!0)}function be(E,C){return[["Bewertet",C.n+" / "+(C.n+C.missing)],["Offen",C.missing],["Bestanden",C.ok],["Nicht bestanden",C.failed],["Bestehensquote",ms(C.rate," %")],...E.kind==="pass"?[]:[["Mittelwert",ms(C.mean)],["Median",ms(C.median)],["Minimum",ms(C.min)],["Maximum",ms(C.max)],["Std.-Abweichung",ms(C.sd)]]]}function Ve(E,C){return E.kind==="pass"?["Nicht bestanden","Bestanden"][C]:E.kind==="grade"?C===5?"6":C+1+" bis <"+(C+2):C===9?"90\u2013100 %":C*10+"\u2013<"+(C+1)*10+" %"}function kt(E,C){let U=Math.max(1,...C.counts),Z=C.counts.map((F,z)=>Ve(E,z));return'<div class="bars">'+C.counts.map((F,z)=>'<div title="'+a(Z[z])+" \xB7 "+F+'"><b>'+F+'</b><i style="height:'+(F/U*78+2)+'px"></i><small>'+a(Z[z])+"</small></div>").join("")+"</div>"}function Rt(E,C,U){let Z=xa(C,ps(E,C));return me("tasks","Alle Abgaben")+L(C.title,ce(C),A("editTask","Bearbeiten","Pencil","secondary",C.id)+A("batch","Ergebnisse eintragen","Pencil","primary",C.id))+(C.notes?'<p class="memo">'+a(C.notes)+"</p>":"")+'<section class="sheet"><div class="between"><h2>Statistik</h2><div class="actions">'+A("csv","CSV","FileDown","",C.id)+A("map","Heatmap","Flame","secondary",C.id)+'</div></div><div class="metrics">'+be(C,Z).map(([F,z])=>"<div><small>"+F+"</small><strong>"+z+"</strong></div>").join("")+"</div><h3>Verteilung</h3>"+kt(C,Z)+'<small>Gesamter Kurs \xB7 Die Bestehensquote bezieht sich auf bewertete Ergebnisse.</small></section><section class="sheet scoresSheet"><h2>Einzelergebnisse</h2>'+(U.map(({id:F})=>{let z=st(E,F),w=C.results[F];return b("result",F,S(z)+"<span>"+Y(w?.seat??z.seat)+"</span><span>"+(w?lt(w.day):"\u2013")+"</span>"+de(C,w))}).join("")||W("Keine passenden Studenten."))+"</section>"}function P(E){let C=e(),U=C.tasks.find($=>$.id===E),Z=ps(C,U),F=xa(U,Z),z=F.counts.map(($,ae)=>[Ve(U,ae),$]),w=[["Argos",U.title,ce(U)],...be(U,F),[],["Verteilung","Anzahl"],...z,[],["Name","Matrikelnummer","Platz bei Bewertung","Ergebnis","Status","Datum","R\xFCckmeldung"]];for(let $ of Z){let ae=U.results[$.id];w.push([$.name,$.matric,ae?.seat||"",ae?si(ae.value):"",ae?So(U,ae.value)?"Bestanden":"Nicht bestanden":"Offen",ae?lt(ae.day):"",ae?.note||""])}let k=$=>'"'+String($).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"';Ki(new Blob(["\uFEFF"+w.map($=>$.map(k).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),"Argos_Ergebnisse_"+U.day+".csv")}function v(){if(T===p)return Ch(e(),y,g);let E=e(),C=E.tasks.find(z=>z.id===T);if(!C)return null;let U=Array.from({length:64},()=>[]),Z=Array(64).fill(null),F=[];for(let z of ps(E,C)){let w=C.results[z.id],k=y?w?.seat:z.seat;w&&k&&U[k].push({s:z,r:w})}for(let z of jt)U[z].length&&(Z[z]=U[z].reduce((w,{r:k})=>w+wh(C,k.value),0)/U[z].length,F[z]=_t(z)+" \xB7 "+U[z].map(({s:w,r:k})=>w.name+" \xB7 "+cs(C,k.value)).join(" / "));return{weights:Z,titles:F,groups:U,mode:"scores",task:C}}function G(E){he("hall"),f(),T=E;let C=ru(e()),U=E===p,Z=ke("#gradeBar");Z.innerHTML='<select id="gradeTask" aria-label="Heatmap ausw\xE4hlen">'+C.map(F=>q(F.id,F.title,E)).join("")+q(p,"Straftestate",E)+'</select><select aria-label="Sitzordnung" id="mapBasis">'+q(0,"Aktuelle Pl\xE4tze",+y)+q(1,U?"Beim Eintrag":"Bei Bewertung",+y)+"</select>"+(U?'<select id="penFilter" aria-label="Farbe">'+q("all","Gelb und Rot",g)+q("yellow","Nur Gelb",g)+q("red","Nur Rot",g)+"</select>":'<div class="legend"><span>Schwach</span><i></i><span>Stark</span></div>')+'<small id="scoreCount"></small>'+A("toStats",U?"Eintr\xE4ge":"Statistik",U?"List":"ChartLine")+A("closeMap","Schlie\xDFen","X"),Z.hidden=!1,s(),ke("#gradeTask").onchange=()=>G(te("gradeTask")),ke("#mapBasis").onchange=()=>{y=!!+te("mapBasis"),d()},U&&(ke("#penFilter").onchange=()=>{g=te("penFilter"),d()}),Z.onclick=F=>{let z=F.target.closest("[data-do]");z&&(ie(),d(),z.dataset.do==="toStats"&&(U?he("penalties"):he("tasks",E)))},d()}function ie(){T="",ke("#gradeBar").hidden=!0,document.body.classList.remove("scoring")}function le(){if(!T)return null;let E=v();if(!E)return ie(),null;document.body.classList.add("scoring");let C=E.groups.flat().length;return E.mode==="penalties"?(ke("#scoreCount").textContent=C+" von "+E.total+" Eintr\xE4gen mit Platz"+(g==="all"?" \xB7 Rot hat Vorrang":""),E):(ke("#scoreCount").textContent=C+" von "+Object.keys(E.task.results).length+" Ergebnissen mit Platz"+(y?" \xB7 Mittel je Platz":""),E)}function ne(E){let C=v(),U=C.groups[E];if(C.mode==="penalties"){t(_t(E),'<div class="stack">'+(U.map(({p:F})=>Te(e(),F,!0)).join("")||W("Keine Straftestate an diesem Platz."))+A("seat","Arbeitsplatz \xF6ffnen","Box","secondary",E)+"</div>","Straftestate");for(let F of ds("#dialog [data-do]"))F.onclick=()=>Se(F);return}let Z=ai(e(),E);t(_t(E),'<div class="stack">'+(U.map(({s:F,r:z})=>b("result",F.id,S(F)+de(C.task,z))).join("")||W("Kein Ergebnis an diesem Platz."))+(Z&&!y&&!U.length?A("result","Bewerten","Pencil","primary",Z.id):"")+A("seat","Arbeitsplatz \xF6ffnen","Box","secondary",E)+"</div>",a(C.task.title));for(let F of ds("#dialog [data-do]"))F.onclick=()=>F.dataset.do==="seat"?c(E):ye(T,F.dataset.id)}function Ee(E){let C=e().serials[E]||{};We(_t(E)+" \xB7 Ger\xE4tenummern",V("phantom","Phantomkopf",C[1])+V("knee","Knieanlasser",C[7]),async()=>{let U={1:te("phantom"),7:te("knee")};for(let Z of[1,7]){let F=Object.entries(e().serials).find(([z,w])=>+z!==E&&U[Z]&&De(U[Z])===De(w[Z]));if(F)throw Error(Jt[Z]+" \xB7 Nummer bereits an "+_t(+F[0])+" vergeben.")}await n(Z=>{for(let F of[1,7])U[F]!==(C[F]||"")&&$t(Z,(C[F]||"Ohne Nummer")+" \u2192 "+(U[F]||"Entfernt"),{n:E,d:F});Z.serials[E]=U},"Ger\xE4tenummern gespeichert")})}function fe(E,C){let U=e(),Z=ai(U,E);C===void 0&&(C=Z?.id),We(_t(E)+" \xB7 Profil zuordnen",X("Student",'<select id="linkPerson" required>'+q("","Profil w\xE4hlen",C)+hs(U).map(F=>q(F.id,oi(F)+" \xB7 "+Y(F.seat),C)).join("")+"</select>")+"<p>Das Profil wechselt an diesen Platz. Die bisherige Belegung des Zielplatzes wird aufgehoben. Ergebnisse und Ger\xE4tezuordnungen bleiben beim Profil.</p>",async()=>{let F=te("linkPerson");await n(z=>{Z&&Z.id!==F&&Cr(z,st(z,Z.id),0,Mt()),Cr(z,st(z,F),E,Mt())},"Profil zugeordnet")})}function Se(E){let{do:C,id:U}=E.dataset;if(["students","tools","tasks","penalties"].includes(C))return he(C,U);C==="filter"&&(m=U,Pe()),C==="import"&&i(x),C==="newPenalty"&&Ke("",U),C==="editPenalty"&&Ke(U),C==="penMap"&&(g=x==="penalties"?m:"all",y=!0,G(p)),(C==="newStudent"||C==="editStudent")&&N(U),(C==="newTool"||C==="editTool")&&gt(U),C==="issue"&&gt("",U),C==="seat"&&c(+U),(C==="newTask"||C==="editTask")&&ze(U),C==="result"&&ye(x==="students"?U:h,x==="students"?h:U),C==="batch"&&St(U),C==="csv"&&P(U),C==="map"&&G(U)}_.onclick=E=>{let C=E.target.closest("[data-do]");C&&Se(C)},ds("[data-page]").forEach(E=>E.onclick=()=>{he(E.dataset.page),x==="hall"&&f()});function Ae(E,C,U){y=C,g=U,G(E??p)}return{navigate:he,render:Pe,showMap:Ae,found:oe,openMatch:ve,placeholder:it,grades:le,clearMap:ie,mapSeat:ne,serials:Ee,linkStudent:fe,active:()=>x!=="hall",mapOpen:()=>!!T,back:()=>he(h?x:"hall")}}Ai();var Wh=new URL("./",location.href).pathname,au=typeof BroadcastChannel=="function"?new BroadcastChannel("argos:"+Wh):null,Ro,Po=0;function Xh(i){au&&(au.onmessage=i)}async function qh(i){Ro||(Ro=await new Promise((t,n)=>{let r=indexedDB.open("argos:"+Wh,1);r.onupgradeneeded=()=>r.result.createObjectStore("course"),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)}));let e=await new Promise((t,n)=>{let r=Ro.transaction("course").objectStore("course").get("current");r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)});return Po=e?.revision||0,e?e.raw:localStorage.getItem(i)}function Yh(i){return new Promise((e,t)=>{let n=Po,r=Ro.transaction("course","readwrite"),s=r.objectStore("course"),a=s.get("current"),o=!1;a.onsuccess=()=>{if((a.result?.revision||0)!==n){o=!0,r.abort();return}s.put({revision:n+1,raw:i},"current")},r.onabort=()=>t(o?Error("conflict"):r.error),r.oncomplete=()=>{Po=n+1,au?.postMessage(Po),e()}})}var Zh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Kh=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=Kh(r);n.appendChild(s)}),n},ou=(i,e={})=>{let n={...Zh,...e};return Kh(["svg",n,i])};var lu=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var cu=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Io=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];var uu=[["path",{d:"M20 6 9 17l-5-5"}]];var fu=[["path",{d:"m6 9 6 6 6-6"}]];var du=[["path",{d:"m15 18-6-6 6-6"}]];var hu=[["path",{d:"m9 18 6-6-6-6"}]];var Do=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];var pu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var mu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var gu=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];var xu=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];var _u=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var vu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var yu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var bu=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];var Su=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];var Mu=[["path",{d:"M5 12h14"}]];var wu=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var Tu=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];var Au=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Eu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Cu=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Ru=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Pu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21"}]];var Iu=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Du=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Lu=[["path",{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}],["path",{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}],["circle",{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}]];var Nu=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Fu=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Lo=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Uu=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var ku=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var Ou=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];Un();Un();async function $h(i,e,t,n=!1){let r=n?"Offene Defekte":"Defektprotokoll",s=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0,putOnlyUsedFonts:!0}),a=await fetch("Vera.ttf");if(!a.ok)throw Error("Schrift fehlt");let o=new Uint8Array(await a.arrayBuffer()),l="";for(let y=0;y<o.length;y+=8192)l+=String.fromCharCode(...o.subarray(y,y+8192));s.addFileToVFS("Vera.ttf",btoa(l)),s.addFont("Vera.ttf","Vera","normal"),s.setProperties({title:r+" \xB7 "+lt(e)+" bis "+lt(t)});let c="#192f3e",f="#536a78",u="#00726f",d="#bc2940";function p(y,_=!1,A=c){s.setFont(_?"helvetica":"Vera",_?"bold":"normal").setFontSize(y).setTextColor(A)}function g(y){s.setDrawColor("#d6e1e4").setLineWidth(.7).line(42,y,553,y)}let x=0,h=i.filter(y=>y.fix).length;function m(y=!1){y&&s.addPage(),p(12,!0,u),s.text("Argos",42,45),p(9,!1,f),s.text("Meldedatum   "+lt(e)+" \u2013 "+lt(t),553,45,{align:"right"}),p(23,!0),s.text(r,42,84),p(10),s.text(i.length+" gesamt     /     "+(i.length-h)+" offen     /     "+h+" repariert",42,107),g(124),x=148}m();for(let y of i){let R=function(D,S=c,b=10){p(b);for(let L of s.splitTextToSize(D,500))A.push({text:L,color:S,size:b})},I=function(D=""){p(12,!0),s.text(_+D,42,x),p(10,!0,y.fix?u:d),s.text(y.fix?"Repariert":"Offen",553,x,{align:"right"}),x+=20},_=_t(y.n)+"   /   "+Jt[y.d],A=[];R("Gemeldet am "+lt(y.day),f,9),R(y.text),y.fix&&(R("Repariert am "+lt(y.fix.day),u,9),y.fix.text&&R(y.fix.text,f)),x+Math.min(635,A.length*15+38)>788&&x>148&&m(!0),I();for(let D of A)x>772&&(m(!0),I(" (Fortsetzung)")),p(D.size,!1,D.color),s.text(D.text,42,x),x+=15;g(x+2),x+=26}let T=s.getNumberOfPages();for(let y=1;y<=T;y++)s.setPage(y),g(795),p(8.5,!1,f),s.text("Kurssaal   /   Stand "+lt(Mt()),42,813),s.text("Seite "+y+" von "+T,553,813,{align:"right"});Ki(s.output("blob"),r.replace(" ","_")+"_"+e+"_"+t+".pdf")}Ai();Un();var No=i=>String(i??"").trim().replace(/\s+/gu," "),jh=i=>No(i).toLowerCase().replace(/[^a-z0-9]/g,""),hx=["platznummer","platznr","platz","sitzplatz","sitzplatznummer","sitzplatznr","arbeitsplatz","arbeitsplatznr","arbeitsplatznummer","sitz","sitznummer","tisch","tischplatz","platzid","seat","seatnumber","nummer","nr"],px=["name","studentenname","studierendenname","student","studentin","studierende","fullname","studentname","vorundnachname","vornamenachname","nachnamevorname","teilnehmer","teilnehmerin"],mx=["nachname","familienname","surname","lastname"],gx=["vorname","vornamen","firstname"];function Bu(i){let e=No(i).match(/^(?:(?:sitz|arbeits)?platz\s*(?:nr\.?\s*)?|#)?0*(\d{1,2})$/i);return e&&jt.includes(+e[1])?+e[1]:null}function Jh(i){let e=[...new Set(i.flatMap(r=>Object.keys(r.cells)))].map(Number).sort((r,s)=>r-s);for(let{line:r,cells:s}of i){let a=u=>e.find(d=>u.includes(jh(s[d]))),o=a(hx),l=a(gx),c=a(px),f=a(mx);if(o!==void 0&&(c??f??l)!==void 0){let u=l!==void 0&&(f!==void 0||jh(s[c])==="name");return{cols:e,start:r+1,num:o,name:u?l:c??f??l,second:u?f??c:-1}}}let t=i.find(r=>e.some(s=>Bu(r.cells[s]))),n=e.find(r=>Bu(t?.cells[r]))??e[0];return{cols:e,start:t?.line??1,num:n,name:e.find(r=>r!==n),second:-1}}function Qh(i,{start:e,num:t,name:n,second:r},s){let a=[],o=[],l=new Map,c=0,f=0;if((!Number.isInteger(e)||e<1)&&a.push("W\xE4hle die erste Zeile mit Daten."),(t===n||r===n||r===t)&&a.push("Bitte verschiedene Spalten w\xE4hlen."),a.length)return{errors:a,changes:o,same:c,empty:f};for(let{line:u,cells:d}of i){if(u<e)continue;let p=[d[n],d[r]],g=p.map(No).filter(Boolean).join(" ");if(!g){No(d[t])&&f++;continue}let x=Bu(d[t]);if(!x){a.push("Zeile "+u+" ben\xF6tigt eine Platznummer von 1 bis 63.");continue}if(l.has(x)){a.push("Platz "+x+" kommt in den Zeilen "+l.get(x)+" und "+u+" doppelt vor.");continue}if(l.set(x,u),p.some(m=>m!=null&&typeof m!="string")||g.length>100){a.push("Zeile "+u+" ben\xF6tigt einen Namen als Text mit h\xF6chstens 100 Zeichen.");continue}let h=s[x]||"";h===g?c++:o.push({n:x,before:h,after:g})}return o.sort((u,d)=>u.n-d.n),{errors:a,changes:o,same:c,empty:f}}function Fo(i,e){Ah(i,e,Mt())}function ep(i){Fo(i,jt.map(e=>({n:e,after:""})))}Oo();Un();var gs=i=>Date.parse(i)/864e5,zu=i=>new Date(i*864e5).toISOString().slice(0,10);function Hu(i,e=Mt()){let t=[],n=Array(64).fill(0);for(let c of i){let f={n:c.n,d:c.d,id:c.id,description:c.text};n[c.n]++,t.push({...f,day:c.day,at:c.at,text:c.text,repair:!1}),c.fix&&t.push({...f,day:c.fix.day,at:Math.max(c.fix.at,c.at),text:c.fix.text,repair:!0})}t.sort((c,f)=>c.day.localeCompare(f.day)||c.at-f.at||Number(c.repair)-Number(f.repair));let r=Math.max(gs(e),gs(t.at(-1)?.day||e)),s=gs(t[0]?.day||e)-1,a=0;t.forEach((c,f)=>{c.day===t[f-1]?.day&&a++,c.step=gs(c.day)-s+a,c.extra=a});let o=r-s+a;function l(c){let f=0;for(let u of t){if(u.day>c)break;f=u.extra}return Math.max(0,Math.min(o,gs(c)-s+f))}return{events:t,firstDay:s,max:o,stepFor:l,start:zu(s),end:zu(r),peak:Math.max(1,...n)}}function ip(i,e,t="off",n=30){let{events:r,firstDay:s,max:a}=i;e=Math.min(a,Math.max(0,Math.round(e)));let o=new Map,l=[],c=[],f=null;for(let x of r){if(x.step>e)break;f=x,x.repair?(o.delete(x.id),c.push(x)):(o.set(x.id,x),l.push(x))}let u=s+e-(f?.extra||0),d=Array.from({length:64},()=>new Set),p=Array(64).fill(0),g=Array(64).fill(0);for(let x of o.values())d[x.n].add(x.d),g[x.n]++,p[x.n]++;for(let x of c)p[x.n]+=t==="sum"?1:Math.max(0,1-(u-gs(x.day))/Math.max(1,n));return{step:e,day:zu(u),event:f?.step===e?f:null,open:d,counts:g,weights:p,pending:[...o.values()],repairs:c,reports:l,mode:t,peak:i.peak}}Un();var at=i=>document.querySelector(i),yx=i=>Math.round(Number(i)),Vu=i=>_t(i.n)+" \xB7 "+Jt[i.d]+" \xB7 "+(i.repair?"Repariert":"Defekt gemeldet");function rp({modal:i,icons:e,icon:t,escape:n,refresh:r,getData:s,overview:a,save:o,openDesk:l}){let c=null,f=null,u=null,d=null,p=!1,g=at("#scrub"),x=at("#asOf"),h=at("#heatMode"),m=at("#duration");at("#heatKey .scale").style.background="linear-gradient(to right,"+np+")";function T(){let D=!u||u.step===f.max;d=s().faults,f=Hu(c?d.filter(S=>c.ids.has(S.id)):d),g.max=f.max,g.value=D?f.max:f.stepFor(u.day),x.min=f.start,x.max=f.end,at("#firstDay").textContent=lt(f.start),at("#lastDay").textContent=lt(f.end),at("#marks").innerHTML=f.events.map(S=>'<i class="'+(S.repair?"fixed":"")+'" style="left:'+100*S.step/f.max+'%"></i>').join(""),g.disabled=!d.length,x.disabled=!d.length}function y(){if(!f)return null;s().faults!==d&&T();let D=yx(g.value);u=ip(f,D,h.value,Number(m.value));let{day:S,event:b,repairs:L,pending:W}=u;x.value=S,g.setAttribute("aria-valuetext",lt(S)+(b?" \xB7 "+Vu(b):"")),g.style.setProperty("--pos",100*D/f.max+"%"),at("#pastOpen b").textContent=W.length,at("#pastFixed b").textContent=L.length,at("#earlier").disabled=!d.length||D===0,at("#later").disabled=!d.length||D===f.max,at("#today").disabled=D===f.max;let X=at("#eventInfo");X.classList.toggle("fixed",!!b?.repair);let V=b?Vu(b)+" \xB7 "+(b.text||b.description):d.length?D===0?"Vor der ersten Meldung":"Keine Meldung oder Reparatur an diesem Tag.":"Noch keine Defekte gemeldet.";return X.innerHTML=(b?t(b.repair?"CircleCheck":"Wrench"):"")+"<span>"+n(V)+"</span>",X.title=V,X.onclick=()=>A(b?"event":"all"),m.hidden=h.value!=="cool",at("#heatKey").hidden=h.value==="off",at("#heatNote").textContent=h.value==="cool"?"Nach der Reparatur sinkt der Beitrag in "+m.value+" Tagen auf null.":h.value==="sum"?"Alle Meldungen bis zum Stichtag addieren sich, auch nach der Reparatur.":"Rot zeigt offene Defekte, Gr\xFCn die ausgew\xE4hlte Reparatur.",c&&(at("#heatNote").textContent=c.label),e(),u}function _(D){f&&(g.value=D,r())}function A(D,S=0){if(!u)return;let b={all:"Alle Ereignisse",event:"Ereignis",pending:"Offene Defekte",repairs:"Reparaturen",seat:_t(S)}[D],L=D==="all"?f.events:D==="event"?[u.event]:D==="seat"?f.events.filter(V=>V.n===S&&V.step<=u.step):u[D],W=D==="all"?lt(f.start)+" \u2013 "+lt(f.end):"Stand "+lt(u.day);S&&(W+=" \xB7 "+u.counts[S]+" offen",u.mode==="cool"&&(W+=" \xB7 Gewicht "+u.weights[S].toLocaleString("de-DE",{maximumFractionDigits:2})),u.mode==="sum"&&(W+=" \xB7 "+u.weights[S]+" gemeldet")),i(b,`<div class="stack"><div id="times" class="scroll"></div>
      ${S?'<button class="primary" id="liveDesk">Aktuellen Arbeitsplatz \xF6ffnen</button>':""}
      </div>`,W,!0);let X=at("#times");L.length||(X.innerHTML='<p class="empty">Keine passenden Eintr\xE4ge.</p>');for(let V of[...L].reverse()){let q=document.createElement("button");q.className="entry historic"+(V.repair?" fixed":"");let J=V.repair?V.description+(V.text?" \xB7 "+V.text:""):V.text;q.innerHTML=t(V.repair?"CircleCheck":"Wrench")+"<div><small>"+lt(V.day)+"</small><h3>"+Vu(V)+"</h3><p>"+n(J)+"</p></div>"+t("ChevronRight"),q.title="Auf der Zeitachse anzeigen",q.onclick=()=>{at("#dialog").close(),_(V.step)},X.append(q)}S&&(at("#liveDesk").onclick=()=>l(S)),e()}function R({action:D,to:S,from:b,mode:L,days:W,minCount:X,ids:V}){let q=Hu(s().faults);if(D==="timeline"&&S<q.start)throw Error("Zeitachse beginnt am "+q.start+".");if(f&&I(!1),V&&(b||S||X>1)){let J=(b?"ab "+lt(b)+" ":"")+(S?"bis "+lt(S)+" ":"");c={ids:new Set(V),label:"Gefilterte Meldungen \xB7 "+J+(X>1?"ab "+X+" pro Platz":"")}}return h.value=D==="timeline"?"off":L==="cooldown"?"cool":"sum",W&&(m.value=String(W)),I(!0),_(S?f.stepFor(S):f.max),{stichtag:u.day,offen:u.pending.length,repariert:u.repairs.length,plaetze:[...new Set(u.reports.map(J=>J.n))]}}function I(D){!D&&!f||(D?(a(),T()):(f=null,d=null,u=null,c=null),document.body.classList.toggle("replay",D),at("#timeline").hidden=at("#heatOptions").hidden=!D,at("#heatKey").hidden=!D||h.value==="off",at("#analyze").setAttribute("aria-pressed",String(D)),r())}return at("#analyze").onclick=()=>I(!f),at("#endTime").onclick=()=>I(!1),g.oninput=()=>{p||(p=!0,requestAnimationFrame(()=>{p=!1,f&&r()}))},x.onchange=()=>{x.value&&x.validity.valid?_(f.stepFor(x.value)):x.value=u.day},at("#earlier").onclick=()=>_(f.events.findLast(D=>D.step<u.step)?.step??0),at("#later").onclick=()=>_(f.events.find(D=>D.step>u.step)?.step??f.max),at("#today").onclick=()=>_(f.max),at("#pastOpen").onclick=()=>A("pending"),at("#pastFixed").onclick=()=>A("repairs"),at("#allEvents").onclick=()=>A("all"),h.onchange=m.onchange=()=>o(),{toggle:I,draw:y,show:R,active:()=>!!f,seat:D=>A("seat",D)}}Oo();var Ji,sp,ci,Gu,xs;function ap(){let i=xs?.grades||xs?.frame,e=!!i&&i.mode!=="off";if(ci.classList.toggle("heated",e),ci.classList.toggle("scores",!!xs?.grades),!e){Gu.hide();return}let t=[];for(let n of ci.querySelectorAll("button")){let r=i.weights[+n.dataset.seat];r!=null&&(xs.grades||r)&&t.push({x:n.offsetLeft+n.offsetWidth/2,y:n.offsetTop+n.offsetHeight/2,weight:r})}Gu.draw(ci.clientWidth,ci.clientHeight,t,ci.clientWidth/12,ci.clientHeight/17,null,xs.grades&&i.mode)}var Bo={start(i){sp=i.open,Ji=document.querySelector("#stage"),document.body.classList.add("basic"),Ji.innerHTML='<div class="basicGrid"></div><p>Vereinfachter Grundriss \xB7 3D ist nicht verf\xFCgbar. Pr\xFCfe WebGL 2 und die Hardwarebeschleunigung im Browser.</p>';for(let e=0;e<9;e++){let t=document.createElement("div");for(let n=1;n<=7;n++){let r=e*7+(e%2?8-n:n),s=document.createElement("button");s.dataset.seat=r,s.onclick=()=>sp(r),t.append(s)}Ji.firstElementChild.append(t)}ci=Ji.firstElementChild,Gu=ko(ci),new ResizeObserver(ap).observe(ci)},update(i){if(Ji){xs=i,Ji.style.setProperty("--muted-light",100-i.shade*.8+"%");for(let e of Ji.querySelectorAll("button")){let t=+e.dataset.seat,n=i.names[t]||"",r=i.grades||i.frame;e.classList.toggle("blue",!r&&i.occupied&&!!n),e.classList.toggle("red",r?r.mode==="off"&&!!r.counts[t]:i.faults&&!!i.open[t].size),e.title=i.grades?.titles[t]||"Platz "+t+" \xB7 "+n,e.textContent=!r&&i.labels===2&&n?n:String(t).padStart(2,"0")}ap()}},focus(i){for(let e of Ji.querySelectorAll("button"))e.setAttribute("aria-pressed",String(+e.dataset.seat===i))},highlight(){},view(){},zoom(){}};var Et=Bo,Q=i=>document.querySelector(i),ss=i=>[...document.querySelectorAll(i)],zt=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),mt=i=>'<i data-icon="'+i+'"></i>',RS={Globe:vu,Plug:Tu,Pencil:wu,Search:Cu,History:yu,FileDown:gu,Settings:Ru,Flame:xu,ChartLine:Io,SlidersHorizontal:Iu,Users:Uu,Wrench:ku,Tags:Lu,ChevronDown:fu,ArrowLeft:lu,Sun:Du,LampDesk:bu,Box:cu,Scan:Eu,Eye:mu,Plus:Au,Minus:Mu,Focus:_u,X:Ou,ChevronLeft:du,ChevronRight:hu,Check:uu,CircleCheck:Do,UserRound:Lo,Download:pu,Upload:Fu,Trash2:Nu,Sheet:Pu,List:Su};function rs(){for(let i of ss("i[data-icon]"))i.replaceWith(ou(RS[i.dataset.icon],{"aria-hidden":"true"}))}var rh=Q("#panel"),dt=Q("#dialog"),Ct=Q("#search"),wi=Q("#results"),ts=Q("#light"),xo=(i,e,t)=>'<button type="button" class="icon" id="'+i+'" title="'+t+'" aria-label="'+t+'">'+mt(e)+"</button>",ns=(i,e)=>i.setAttribute("aria-pressed",String(!!e)),je={labels:0,occupied:!1,faults:!1,brightness:100,shade:58,hidden:[]},sh=0,et=Kc(),bt=0,fh="devices",Vg,dh=!1,_o=null,ma=!1;function Mr(i){let e=Q("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Vg),Vg=setTimeout(()=>e.hidden=!0,3200)}function Zt(i,e,t="",n=!1){dt.classList.toggle("wide",n),dt.innerHTML='<div class="hgroup"><div><span class="eyebrow">'+t+'</span><h2 id="modalTitle">'+zt(i)+"</h2></div>"+xo("close","X","Schlie\xDFen")+"</div>"+e,Q("#close").onclick=()=>dt.close(),rs(),dt.open||dt.showModal(),dt.scrollTop=0}dt.addEventListener("close",()=>Et.highlight(0));dt.addEventListener("click",i=>{if(i.target!==dt)return;let e=dt.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&dt.close()});async function hh(){try{_o=await qh(Rh),et=_o===null?Kc():wo(JSON.parse(_o)),ma=!1}catch{ma=!0,Zt("Speicher nicht lesbar","<p>Die gespeicherten Daten konnten nicht geladen werden. \xC4nderungen sind gesperrt. Du kannst im Men\xFC einen Datensatz importieren.</p>")}}var vo=!1;async function wr(i,e,t=!1){if(vo)return!1;vo=!0;let n=et.names[bt],r;try{if(ma&&!t)throw Error();let o=structuredClone(et);r=wo(i(o)||o);let l=JSON.stringify(r);await Yh(l),_o=l,et=r,ma=!1}catch(o){if(console.error(o),o?.message==="conflict")return await hh(),ah(),Zt("Daten wurden ge\xE4ndert","<p>Ein anderes Fenster hat \xC4nderungen gespeichert. Bitte pr\xFCfe den neuen Stand und wiederhole deine Eingabe.</p>"),!1;Zt("Speichern fehlgeschlagen","<p>Keine \xC4nderung gespeichert. Pr\xFCfe den lokalen Browserspeicher und sichere die bisherigen Daten \xFCber das Men\xFC.</p>");return}finally{vo=!1}let s=Q("#student")?.value,a=bt&&s!==void 0&&!t&&r.names[bt]===n;return dt.open&&dt.close(),ah(),a&&(Q("#student").value=s),e&&Mr(e),!0}Xh(async()=>{vo||(is.stop(""),dt.open&&dt.close(),await hh(),ah(),Mr("Daten aus einem anderen Fenster \xFCbernommen"))});var ph=[["searchBox","Suche"],["roster","Belegung"],["journal","Protokoll"],["pdf","PDF-Export"],["occupied","Besetzt"],["faults","Defekte"],["openFaults","Defektliste"],["caption","Beschriftung"],["brightness","Licht und Lampen"],["zoom","Zoom und Zentrieren"],["view","Kameraansichten"],["analyze","Zeitachse"]];function Bc(){for(let[i]of ph){let e=i==="view"?ss("[data-view]"):[Q("#"+i)];for(let t of e)t.hidden=je.hidden.includes(i)}Q("#searchBox").hidden&&Yi()}function Wg(){Zt("Steuerelemente",`<div class="stack"><div id="settingsGrid">
    ${ph.map(([i,e])=>'<button role="switch" aria-checked="'+!je.hidden.includes(i)+'" data-control="'+i+'">'+e+"</button>").join("")}
    </div>
    <div class="section"><label for="shade" class="between"><b>Nachbarpl\xE4tze abdunkeln</b><output id="shadeValue">${je.shade} %</output></label>
    <input type="range" min="0" max="90" value="${je.shade}" id="shade"><p>Bei ausgew\xE4hltem Platz bleiben die \xFCbrigen Arbeitspl\xE4tze grau. Der Regler bestimmt ihre Helligkeit.</p></div>
    <div class="between"><button id="defaults">Standardwerte</button><button class="primary" id="finished">Fertig</button></div></div>`,"Einstellungen");for(let i of ss("[data-control]"))i.onclick=()=>{let e=i.dataset.control,t=new Set(je.hidden);t.has(e)?t.delete(e):t.add(e),je.hidden=[...t],i.setAttribute("aria-checked",String(!t.has(e))),Bc(),Xi()};Q("#shade").oninput=i=>{je.shade=+i.target.value,Q("#shadeValue").textContent=je.shade+" %",Xi()},Q("#defaults").onclick=()=>{je.hidden=[],je.shade=58,Bc(),Xi(),Wg()},Q("#finished").onclick=()=>dt.close()}function Sr(){je.names=et.names,je.lamps=et.lamps,je.open=Array.from({length:64},()=>new Set);let i=0;for(let n of et.faults)n.fix||(je.open[n.n].add(n.d),i++);Q("#occupied b").textContent=jt.filter(n=>et.names[n]).length+" / 63",Q("#faults b").textContent=i,ns(Q("#occupied"),je.occupied),ns(Q("#faults"),je.faults);let e=Q("#lamps"),t=bt?et.lamps[bt]:jt.every(n=>et.lamps[n]);ns(e,t),e.title=(bt?"Arbeitslampe":"Alle Arbeitslampen")+(t?" ausschalten":" einschalten"),e.setAttribute("aria-label",e.title),je.frame=Ln.draw(),je.grades=Ze.grades(),Et.update(je)}function ah(){Sr(),bt&&Yg(),Ze.render()}function Xg(i){try{let e=i??JSON.parse(localStorage.getItem("kursboard.ansicht")||"{}");[0,1,2].includes(e.labels)&&(je.labels=e.labels),je.occupied=!!e.occupied,je.faults=!!e.faults,Number.isFinite(e.brightness)&&(je.brightness=Math.max(0,Math.min(140,e.brightness))),Number.isFinite(e.shade)&&(je.shade=Math.min(90,Math.max(0,e.shade))),Array.isArray(e.hidden)&&(je.hidden=ph.map(([t])=>t).filter(t=>e.hidden.includes(t))),["off","sum","cool"].includes(e.heat)&&(Q("#heatMode").value=e.heat),["7","14","30","60","90"].includes(e.duration)&&(Q("#duration").value=e.duration)}catch{}Q("#caption select").value=je.labels,ts.value=je.brightness,Bc(),Xi()}function Xi(){Q("#caption strong").textContent=innerWidth<380&&je.labels===1?"Nummer":Q("#caption select").selectedOptions[0].textContent,ts.style.setProperty("--level",ts.value/1.4+"%"),ts.title="Umgebungslicht "+ts.value+" %";try{localStorage.setItem("kursboard.ansicht",JSON.stringify(Kg()))}catch{}Sr()}for(let i of["occupied","faults"])Q("#"+i).onclick=()=>{je[i]=!je[i],Xi()};Q("#caption select").onchange=i=>{je.labels=+i.target.value,Xi()};ts.oninput=()=>{je.brightness=+ts.value,Xi()};function qg(){let i=bt?[bt]:jt,e=!i.every(t=>et.lamps[t]);wr(t=>{for(let n of i)t.lamps[n]=e},(bt?"Arbeitslampe":"Alle Arbeitslampen")+(e?" an":" aus"))}Q("#lamps").onclick=qg;Q("#plus").onclick=()=>Et.zoom(1.25);Q("#minus").onclick=()=>Et.zoom(.8);Q("#reset").onclick=()=>Et.view(qi);var qi="raum";for(let i of ss("[data-view]"))i.onclick=()=>{i.dataset.view==="innen"&&Ze.mapOpen()&&(Ze.clearMap(),Sr()),i.dataset.view==="innen"&&Ln.toggle(!1),Et.view(qi=i.dataset.view)};var Ln=rp({modal:Zt,icons:rs,icon:mt,escape:zt,refresh:Sr,getData:()=>et,save:Xi,openDesk:cn,overview(){Ze.clearMap(),Ze.active()&&Ze.navigate("hall"),bt&&cn(0),qi==="innen"&&Et.view(qi="raum")}});function oh(i){Vh(i,{getData:()=>et,modal:Zt,commit:wr,icon:mt,escape:zt,done:()=>Ze.navigate(i)})}var Ze=Gh({openExcel:oh,getData:()=>et,modal:Zt,commit:wr,icon:mt,icons:rs,escape:zt,query:Ct,closeSearch:Yi,select:cn,alertUser:Mr,showGrades:Sr,overview(){Ln.active()&&Ln.toggle(!1),Ze.mapOpen()&&(Ze.clearMap(),Sr()),bt&&cn(0),qi==="innen"&&Et.view(qi="raum")}});function PS(i){if(Ze.mapOpen()){Ze.mapSeat(i);return}Ln.active()?Ln.seat(i):cn(i)}function cn(i){if(Ze.active()&&Ze.navigate("hall"),Ze.clearMap(),!dh){sh=i,Mr("Der Platz \xF6ffnet sich, sobald das Modell geladen ist.");return}dt.open&&dt.close(),Yi(),Ct.value="",Ct.blur(),i&&Ln.toggle(!1),bt=i,fh="devices",Q("main").classList.toggle("focused",!!i),rh.hidden=!i,Q("#back").hidden=!i,i&&(Yg(),rh.scrollTop=0),Et.focus(i),Sr()}Q("#back").onclick=()=>cn(0);function IS(i){for(let e of ss(".device"))e.classList.toggle("active",+e.dataset.part===i)}function Yg(){let i=bt,e=et.names[i]||"";rh.innerHTML=`
    <div class="between"><div><span class="eyebrow">${Zc(i)}</span><h1>${_t(i)}</h1></div>
      <div class="row">${xo("prev","ChevronLeft","Voriger Platz")}${xo("next","ChevronRight","N\xE4chster Platz")}</div></div>
    <form class="field" id="assignment">
      <label for="student">Studentenname</label>
      <div class="row"><input id="student" autocomplete="off" placeholder="Name zuweisen" maxlength="100" value="${zt(e)}">
      <button class="primary icon" title="Name speichern" aria-label="Name speichern">${mt("Check")}</button>
      ${e?xo("release","Trash2","Platz freigeben"):""}</div></form>
    <div class="seatLinks">
      <button id="profileLink">${mt("UserRound")}${e?"Profil \xF6ffnen":"Profil zuordnen"}</button>
      ${e?xo("reassign","Users","Profil wechseln"):""}
      <button id="numbers">${mt("Pencil")}Ger\xE4tenummern</button>
    </div>
    <div class="tabs"><button id="devices">${mt("Box")}Ger\xE4te</button><button id="log">${mt("History")}Verlauf</button></div>
    <div id="tab"></div>`,Q("#profileLink").onclick=()=>e?Ze.navigate("students",ai(et,i).id):Ze.linkStudent(i),e&&(Q("#reassign").onclick=()=>Ze.linkStudent(i)),Q("#numbers").onclick=()=>Ze.serials(i),Q("#prev").onclick=()=>cn(i===1?63:i-1),Q("#next").onclick=()=>cn(i===63?1:i+1),Q("#assignment").onsubmit=n=>{n.preventDefault();let r=Q("#student").value.trim();if(r===e)return;if(!r)return t();let s=et.students.filter(a=>!a.archived&&De(a.name)===De(r));if(s.length>1||s[0]?.seat){Ze.linkStudent(i,s.length===1?s[0].id:"");return}Gg(i,s[0]?.name||r)},e&&(Q("#release").onclick=t);function t(){Zt("Platz freigeben?",`<div class="stack"><p>Die Zuordnung zu ${zt(e)} wird beendet. Der Verlauf und alle Defekte bleiben erhalten.</p><button id="confirm" class="primary">Freigeben</button></div>`,_t(i)),Q("#confirm").onclick=()=>Gg(i,"")}Q("#devices").onclick=()=>ih("devices"),Q("#log").onclick=()=>ih("log"),ih(fh)}function Gg(i,e){wr(t=>Fo(t,[{n:i,after:e}]),e?"Name gespeichert":"Platz freigegeben")}function ih(i){if(fh=i,ns(Q("#devices"),i==="devices"),ns(Q("#log"),i==="log"),i==="log"){mh(Q("#tab"),To(et,bt));return}Q("#tab").innerHTML=Jt.slice(1).map((e,t)=>{let n=t+1,r=je.open[bt].has(n);return`<button class="device" data-part="${n}"><span class="n">${n}</span><span>${e}${et.serials[bt]?.[n]?'<small class="serial">Nr. '+zt(et.serials[bt][n])+"</small>":""}</span>
      ${r?'<span class="badge">Defekt</span>':""}${mt("ChevronRight")}</button>`}).join("")+'<p class="hint" style="margin-top:14px">Ger\xE4t im Modell oder in der Liste ausw\xE4hlen, um einen Defekt zu melden oder den Verlauf zu \xF6ffnen.</p>';for(let e of ss(".device")){let t=+e.dataset.part;e.onclick=()=>zc(t),e.onpointerenter=()=>Et.highlight(t),e.onpointerleave=()=>Et.highlight(0),e.onfocus=()=>Et.highlight(t),e.onblur=()=>Et.highlight(0)}rs()}function mh(i,e,t=!1){if(!e.length){i.innerHTML='<p class="empty">Noch keine Eintr\xE4ge.</p>',rs();return}let n=t?"div":"button";i.innerHTML=e.map(r=>`<${n} class="entry">${mt(r.icon)}<div>
    <small>${lt(r.day)} \xB7 ${_t(r.n)}${r.d?" \xB7 "+Jt[r.d]:""}</small>
    <h3>${r.kind}</h3><p>${zt(r.text)}</p></div>${t?"":mt("ChevronRight")}</${n}>`).join(""),t||Array.from(i.children).forEach((r,s)=>{let a=e[s];r.onclick=()=>{(bt!==a.n||Ze.active())&&cn(a.n),a.d&&bt?zc(a.d):dt.open&&dt.close()}}),rs()}function zc(i){let e=bt;if(!e||!Jt[i])return;Et.highlight(i);let t=et.faults.filter(r=>r.n===e&&r.d===i&&!r.fix),n=To(et,e,i);Zt(Jt[i],`<div class="stack">
    <div class="between"><span class="badge ${t.length?"":"good"}">${t.length?t.length+" offen":"Kein offener Defekt"}</span>
    ${i===2?'<button id="lampOne" class="secondary">'+mt("LampDesk")+(et.lamps[e]?"Licht ausschalten":"Licht einschalten")+"</button>":""}</div>
    ${t.map((r,s)=>`<div class="section stack"><div><small>Gemeldet am ${lt(r.day)}</small><p>${zt(r.text)}</p></div>
      <button class="secondary repair" data-index="${s}">${mt("CircleCheck")}Als repariert markieren</button></div>`).join("")}
    <button id="report" class="primary">${mt("Plus")}Defekt melden</button>
    <div class="section"><h3>Ger\xE4teverlauf</h3><div id="deviceLog" class="scroll"></div></div>
    </div>`,_t(e)+" \xB7 "+(et.serials[e]?.[i]?"Nr. "+zt(et.serials[e][i]):"Ger\xE4t "+i)),i===2&&(Q("#lampOne").onclick=qg),Q("#report").onclick=()=>lh(e,i);for(let r of ss(".repair"))r.onclick=()=>lh(e,i,t[+r.dataset.index]);mh(Q("#deviceLog"),n,!0)}function lh(i,e,t){Zt(t?"Reparatur eintragen":"Defekt melden",`<form id="record" class="stack">
    ${t?"<p>"+zt(t.text)+"</p>":""}
    <label class="field">${t?"Reparaturdatum":"Meldedatum"}<input type="date" id="day" required min="${t?t.day:"1900-01-01"}" max="${Mt()}" value="${Mt()}"></label>
    <label class="field">${t?"Reparaturnotiz (optional)":"Beschreibung"}<textarea maxlength="1600" rows="4" id="description" ${t?"":"required"} placeholder="${t?"Was wurde repariert?":"Was funktioniert nicht?"}"></textarea></label>
    <div class="actions"><button type="button" id="cancel">Zur\xFCck</button><button class="primary">${t?"Reparatur speichern":"Defekt speichern"}</button></div>
    </form>`,_t(i)+" \xB7 "+Jt[e]),Q("#cancel").onclick=()=>zc(e),Q("#record").onsubmit=n=>{n.preventDefault();let r={day:Q("#day").value,text:Q("#description").value.trim(),at:Date.now()};if(!t&&!r.text){Q("#description").value="",Q("#description").reportValidity();return}wr(s=>{t?s.faults.find(a=>a.id===t.id).fix=r:s.faults.push({...r,n:i,d:e,id:crypto.randomUUID(),student:ai(s,i)?.id||"",name:s.names[i]||""})},t?"Reparatur eingetragen":"Defekt gespeichert")}}var Wn=[],br=0;function Yi(){wi.hidden=!0,Ct.setAttribute("aria-expanded","false"),Ct.removeAttribute("aria-activedescendant")}function ch(){Array.from(wi.querySelectorAll("button")).forEach((i,e)=>i.setAttribute("aria-selected",String(br===e))),Wn.length&&(Ct.setAttribute("aria-activedescendant","option"+br),wi.children[br].scrollIntoView({block:"nearest"}))}function uh(i){Ze.active()?Ze.openMatch(i):Ze.mapOpen()?(Yi(),Ct.blur(),Ct.value="",Ze.mapSeat(i)):cn(i)}function Zg(){if(Ze.active()){Ze.render(),Wn=Ze.found(Ct.value),br=0,wi.innerHTML=Wn.map((t,n)=>`<button role="option" tabindex="-1" id="option${n}"><b>${zt(t.title)}</b><span>${zt(t.desc)}</span></button>`).join("")||'<p class="empty">Keine Treffer</p>',Wn.forEach((t,n)=>wi.children[n].onclick=()=>uh(t)),wi.hidden=!1,Ct.setAttribute("aria-expanded","true"),ch();return}let i=De(Ct.value).replace(/^(platz\s*|#)0*/,"");Wn=jt.filter(t=>!i||+i===t||String(t).startsWith(i)||De(et.names[t]||"").includes(i)||Object.values(et.serials[t]||{}).some(n=>De(n).includes(i)));let e=t=>t===+i?0:Object.values(et.serials[t]||{}).some(n=>i&&De(n)===i)?1:2;Wn.sort((t,n)=>e(t)-e(n)),br=0,wi.innerHTML=Wn.map((t,n)=>`<button role="option" tabindex="-1" id="option${n}"><b>${_t(t)}</b><span>${zt(et.names[t]||Zc(t))}</span>${je.open[t].size?'<span class="badge">Defekt</span>':""}</button>`).join("")||'<p class="empty">Kein passender Platz</p>',Wn.forEach((t,n)=>wi.children[n].onclick=()=>uh(t)),wi.hidden=!1,Ct.setAttribute("aria-expanded","true"),ch()}Ct.onfocus=Ct.oninput=Zg;Ct.onclick=()=>{wi.hidden&&Zg()};Ct.onblur=()=>setTimeout(()=>{Q("#searchBox").contains(document.activeElement)||Yi()},100);Ct.onkeydown=i=>{if(i.key==="Escape"){i.preventDefault(),i.stopPropagation(),Yi(),Ct.blur();return}Wn.length&&(i.key==="Enter"&&(i.preventDefault(),uh(Wn[br])),(i.key==="ArrowDown"||i.key==="ArrowUp")&&(i.preventDefault(),br=(br+(i.key==="ArrowDown"?1:-1)+Wn.length)%Wn.length,ch()))};document.addEventListener("pointerdown",i=>{Q("#searchBox").contains(i.target)||Yi()});document.addEventListener("keydown",i=>{dt.open||(i.key==="Escape"&&(Ze.active()?Ze.back():Ze.mapOpen()?(Ze.clearMap(),Sr()):bt?cn(0):Ln.toggle(!1)),bt&&!Ze.active()&&!i.altKey&&!i.ctrlKey&&!i.metaKey&&!i.shiftKey&&!i.target.closest("input,textarea,select,[contenteditable]")&&["ArrowLeft","ArrowRight"].includes(i.key)&&(i.preventDefault(),cn((bt-1+(i.key==="ArrowRight"?1:62))%63+1)),(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"&&(i.preventDefault(),Q("#searchBox").hidden&&(je.hidden=je.hidden.filter(e=>e!=="searchBox"),Bc(),Xi()),Ct.focus(),Ct.select()))});function gh(i=!1){Zt("Protokoll",`<div class="tabs"><button id="allEntries">Alle Eintr\xE4ge</button><button id="unfixed">Offene Defekte</button></div><div class="scroll" id="records"></div><div class="actions"><button id="toPDF" class="primary">${mt("FileDown")}PDF-Export</button></div>`,"Alle 63 Pl\xE4tze",!0);function e(t){ns(Q("#allEntries"),!t),ns(Q("#unfixed"),t);let n=To(et),r=n.filter(s=>s.icon==="Wrench"&&!s.fix);Q("#unfixed").textContent="Offene Defekte ("+r.length+")",Q("#modalTitle").textContent=t?"Offene Defekte":"Protokoll",mh(Q("#records"),t?r:n),t&&!r.length&&(Q("#records").innerHTML='<p class="empty">Keine offenen Defekte im Kurssaal.</p>'),Q("#records").scrollTop=0,Q("#toPDF").onclick=()=>xh(t)}Q("#allEntries").onclick=()=>e(!1),Q("#unfixed").onclick=()=>e(!0),e(i)}function xh(i=!1,e={}){let t=i?et.faults.filter(u=>!u.fix):et.faults,n=Mt(),r=e.to||n,s=e.from||t.map(u=>u.day).filter(u=>u<=r).sort()[0]||r.slice(0,8)+"01";Zt(i?"Offene Defekte":"Defektprotokoll",`<form class="stack" id="period">
    <p>${i?"Nur noch offene Defekte mit Meldedatum im gew\xE4hlten Zeitraum.":"Alle im Zeitraum gemeldeten Defekte mit Beschreibung und aktuellem Reparaturstand."} Das PDF enth\xE4lt keine Namen aus der Platzbelegung.</p>
    <div class="row"><label class="field">Von<input required type="date" id="from" value="${s}" max="${n}"></label>
    <label class="field">Bis<input required type="date" id="to" value="${e.to||n}" max="${n}"></label></div>
    <p id="total" aria-live="polite"></p>
    <button class="primary" id="downloadPDF">${mt("Download")}PDF herunterladen</button>
    </form>`,"PDF-Export");let a=Q("#from"),o=Q("#to"),l=Q("#downloadPDF"),c;function f(){c=t.filter(p=>p.day>=a.value&&p.day<=o.value).sort((p,g)=>p.day.localeCompare(g.day)||p.n-g.n);let u=c.filter(p=>!p.fix).length,d=a.value&&o.value&&a.value<=o.value;l.disabled=!c.length||!d,Q("#total").textContent=d?c.length?c.length+" "+(c.length===1?"Meldung":"Meldungen")+" \xB7 "+u+" offen \xB7 "+(c.length-u)+" repariert":"Keine Meldungen im Zeitraum.":"Bitte einen g\xFCltigen Zeitraum w\xE4hlen."}f(),a.oninput=o.oninput=f,Q("#period").onsubmit=async u=>{u.preventDefault(),l.disabled=!0;try{await $h(c,a.value,o.value,i),dt.close(),Mr("PDF erstellt")}catch(d){console.error(d),Q("#total").textContent="PDF konnte nicht erstellt werden.",l.disabled=!1}}}function Kg(){let{labels:i,occupied:e,faults:t,brightness:n,shade:r,hidden:s}=je;return{labels:i,occupied:e,faults:t,brightness:n,shade:r,hidden:s,heat:Q("#heatMode").value,duration:Q("#duration").value}}function $g(i="Argos_Datensatz_"){let e=ma?_o:JSON.stringify({...et,view:Kg()},null,2);if(!e){Mr("Kein lesbarer Datensatz vorhanden.");return}Ki(new Blob([e],{type:"application/json"}),i+Mt()+".json")}function DS(i){return[[i.students.length,"Profile"],[i.students.filter(e=>e.photo).length,"Fotos"],[Object.keys(i.names).length,"Belegungen"],[i.tools.length,"Winkelst\xFCcke"],[i.tasks.length,"Abgaben & Testate"],[i.tasks.reduce((e,t)=>e+Object.keys(t.results).length,0),"Ergebnisse"],[i.penalties.length,"Straftestate"],[i.faults.length,"Defektmeldungen"]].map(([e,t])=>"<span><b>"+e+"</b> "+t+"</span>").join("")}function LS(){let i=pa.active(),e=is.active();Q("#more").classList.toggle("mcpOn",e||i),Q("#more").title=["Einstellungen",e?"WebMCP aktiv":"",i?"Codex verbunden":""].filter(Boolean).join(" \xB7 "),Q("#more").setAttribute("aria-label",Q("#more").title),Q("#mcpMenu")?.classList.toggle("connected",i),Q("#webStatus")&&(Q("#webStatus").textContent=is.status(),Q("#webMenu").classList.toggle("connected",e))}var jg={modal:Zt,toast:Mr,changed:LS,getData:()=>ma||vo?null:et,ui(i){let{action:e,n:t,device:n,fault:r,text:s}=i;if(!dh||dt.open||Ct.value||bt&&Q("#student")?.value!==(et.names[bt]||""))throw Error("Argos ist besch\xE4ftigt. Offene Eingabe zuerst abschlie\xDFen.");if(e==="pdf")return xh(i.status==="offen",i),{status:"Vorschau ge\xF6ffnet. Zeitraum pr\xFCfen und PDF selbst herunterladen."};if(e==="timeline"||e==="heat"||e==="results"){let a={status:"Heatmap ge\xF6ffnet"};return e==="results"?Ze.showMap(i.id,i.historical,i.color):a=Ln.show(i),Et.view(qi="plan"),a}if(e==="view"){if(Et===Bo&&i.view!=="plan")throw Error("Nur der Grundriss ist verf\xFCgbar.");return Ln.toggle(!1),cn(0),Et.view(qi=i.view),{ansicht:i.view}}cn(t),n&&(lh(t,n,r),Q("#description").value=s,Q("#dialog .eyebrow").textContent+=" \xB7 Codex-Entwurf")}},pa=Ph(jg),is=Lh({...jg,local:pa.show});function NS(){Zt("Einstellungen",`<div class="stack">
    <div class="dataset"><h3>Kompletter Datensatz</h3>
      <p>Alle Kursdaten mit Bildern, Ger\xE4tenummern, Protokollen und Anzeigeeinstellungen in einer JSON-Datei.</p>
      <div class="actions"><button class="primary" id="backup">${mt("Download")}Datensatz exportieren</button>
      <button class="secondary" id="import">${mt("Upload")}Datensatz importieren</button></div></div>
    <button id="webMenu" class="secondary ${is.active()?"connected":""}">${mt("Globe")}WebMCP<small id="webStatus">${is.status()}</small></button>
    <button id="mcpMenu"  class="secondary ${pa.active()?"connected":""}">${mt("Plug")}<span>${pa.active()?"Codex verbunden \xB7 Verwalten":"Codex verbinden"}</span></button>
    <button id="controlsMenu"   class="secondary">${mt("SlidersHorizontal")}Steuerelemente ein- und ausblenden</button>
    <button id="timeMenu" class="secondary">${mt("ChartLine")}Zeitachse und Heatmap</button>
    <button id="manageNames" class="secondary">${mt("Sheet")}Excel-Import und Belegung</button>
    <button id="listFaults" class="secondary">${mt("List")}Offene Defekte</button>
    <p id="offline">Offline-Status wird gepr\xFCft \u2026</p>
    <p>Argos speichert alle Eintr\xE4ge in diesem Browserprofil. Sichere sie vor einem Browserwechsel oder dem L\xF6schen von Websitedaten. Die Sicherung enth\xE4lt auch Fotos, Matrikelnummern und Bewertungen im Klartext. Bewahre sie gesch\xFCtzt auf.</p>
    <div class="section"><h3>Als App verwenden</h3><p>In Safari \xFCber \u201EAblage \u2192 Zum Dock hinzuf\xFCgen\u201C, in Chrome \xFCber das Installationssymbol in der Adressleiste. Nutze anschlie\xDFend immer dieselbe App f\xFCr deine Kursdaten.</p></div>
    <div class="section"><h3>3D-Steuerung</h3><p>Ziehen zum Drehen, mit zwei Fingern oder dem Mausrad zoomen. Mit Rechtsklick ziehen zum Verschieben. \u2318 K \xF6ffnet die Suche. Esc f\xFChrt zur\xFCck.</p></div></div>`,"Argos"),Q("#webMenu").onclick=is.show,Q("#mcpMenu").onclick=pa.show,Q("#controlsMenu").onclick=Wg,Q("#timeMenu").onclick=()=>{dt.close(),Ze.active()&&Ze.navigate("hall"),Ln.toggle(!0)},Q("#manageNames").onclick=Hc,Q("#listFaults").onclick=()=>gh(!0);let i=Q("#offline");i.textContent=navigator.serviceWorker?.controller?"Offline verf\xFCgbar \xB7 Daten lokal gespeichert":"Lokale App \xB7 Offline-Speicherung wird eingerichtet",navigator.serviceWorker?.ready.then(()=>i.textContent="Offline verf\xFCgbar \xB7 Daten lokal gespeichert"),Q("#backup").onclick=()=>{$g(),dt.close()},Q("#import").onclick=()=>Q("#restore").click()}Q("#restore").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!!e)try{let t=wo(JSON.parse(await e.text())),n=t.view;delete t.view;let r=n&&typeof n=="object"&&!Array.isArray(n);Zt("Datensatz importieren",`<div class="stack"><div class="summaryGrid">${DS(t)}</div>
      <p>Der Import ersetzt alle aktuellen Kursdaten samt Protokollen. Sichere bei Bedarf zuerst den bisherigen Bestand.</p>
      ${r?'<label class="row"><input id="includeView" type="checkbox" checked>Anzeigeeinstellungen \xFCbernehmen</label>':""}
      <button class="secondary" id="saveFirst">Aktuellen Datensatz exportieren</button><button class="danger" id="apply">Datensatz vollst\xE4ndig ersetzen</button></div>`,zt(e.name)),Q("#saveFirst").onclick=()=>$g("Argos_vor_Import_"),Q("#apply").onclick=async()=>{let s=Q("#includeView")?.checked;is.stop(""),pa.stop(),await wr(()=>t,"Datensatz importiert",!0)&&(Ze.active()&&Ze.navigate("hall"),Ln.active()&&Ln.toggle(!1),Ze.clearMap(),cn(0),s&&Xg(n))}}catch{Zt("Ung\xFCltige Sicherung","<p>Die Datei konnte nicht eingelesen werden. Deine Daten bleiben unver\xE4ndert.</p>")}};Q("#more").onclick=NS;Q("#journal").onclick=()=>gh();Q("#openFaults").onclick=()=>gh(!0);Q("#pdf").onclick=()=>xh();function Jg(){Ct.placeholder=innerWidth<390?"Suche":Ze.placeholder()}window.addEventListener("resize",Jg);Jg();rs();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(i=>{console.warn(i),Mr("Offline-Speicherung nicht verf\xFCgbar")});async function FS(){let i={open:PS,device:zc,hover:IS};try{Et=await Promise.resolve().then(()=>(Hg(),zg)),Et.update(je),await Et.start(i),Et.view(qi)}catch(e){console.warn("3D nicht verf\xFCgbar",e),Et=Bo,Et.start(i),Et.update(je)}dh=!0,Q("#loading").hidden=!0,document.body.classList.add("ready"),sh&&cn(sh)}hh().then(()=>{Xg(),FS()});function Hc(){let i=Object.keys(et.names).length;Zt("Belegung",`<div class="stack">
    <div><h3>Namen aus Excel importieren</h3>
      <p>W\xE4hle eine .xlsx- oder .xls-Datei mit Platznummer und Name. Vor- und Nachnamen k\xF6nnen in getrennten Spalten stehen. Bei einem Platztausch bleiben eindeutig zuordenbare Profile erhalten. Bei Namensgleichheit die Zuordnung im Profil pr\xFCfen.</p></div>
    <button class="primary" id="chooseExcel">${mt("Upload")}Excel-Datei ausw\xE4hlen</button>
    <a class="btn secondary template" href="Platzbelegung.xlsx" download>${mt("Download")}Excel-Vorlage f\xFCr 63 Pl\xE4tze</a>
    <div class="section stack"><h3>Weitere Excel-Importe</h3>
      <div class="actions"><button id="importPeople" class="secondary">Studenten mit Fotos</button><button id="importInventory" class="secondary">Winkelst\xFCcke</button></div></div>
    <div class="section stack"><div><h3>Alle Pl\xE4tze freigeben</h3><p>Die Pl\xE4tze werden frei. Profile, Ergebnisse und ausgegebene Winkelst\xFCcke bleiben erhalten.</p></div>
      <button class="danger" id="resetNames" ${i?"":"disabled"}>${mt("Trash2")}Alle Namen zur\xFCcksetzen</button>
    </div></div>`,i+" von 63 Pl\xE4tzen besetzt"),Q("#importPeople").onclick=()=>oh("students"),Q("#importInventory").onclick=()=>oh("tools"),Q("#chooseExcel").onclick=()=>Q("#workbook").click(),Q("#resetNames").onclick=()=>{Zt("Alle Namen zur\xFCcksetzen?",`<div class="stack">
      <p>Du gibst ${i===1?"einen Platz":i+" Pl\xE4tze"} frei. Alle Defekte, Reparaturen und bisherigen Belegungen bleiben im Protokoll erhalten.</p>
      <div class="actions"><button id="abortReset">Abbrechen</button><button class="danger" id="confirmReset">Jetzt zur\xFCcksetzen</button></div>
    </div>`,"Kurswechsel"),Q("#abortReset").onclick=Hc,Q("#confirmReset").onclick=async()=>{await wr(ep,"Alle Pl\xE4tze freigegeben")&&(bt&&(Q("#student").value=""),Ct.value="",Yi())}}}Q("#roster").onclick=Hc;function US(i){let e="";for(let t=i+1;t>0;t=Math.floor((t-1)/26))e=String.fromCharCode(65+(t-1)%26)+e;return e}function kS(i){let e=Q("#mapping");if(!e)return;let{cols:t,start:n,num:r,name:s,second:a}=Jh(i);if(t.length<2){e.innerHTML="<p>Das Blatt braucht mindestens zwei Spalten. W\xE4hle ein anderes Blatt oder verwende die Vorlage.</p>";return}let o=i.find(u=>u.line===n-1)?.cells||{};function l(u,d,p,g=!1){let x=t.map(h=>{let m=o[h]??i.find(T=>T.line>=n&&T.cells[h]!=null)?.cells[h]??"";return'<option value="'+h+'" '+(p===h?"selected":"")+">"+US(h)+" \xB7 "+zt(String(m).slice(0,42))+"</option>"}).join("");return`<label class="field">${d}<select id="${u}">${g?'<option value="-1">Keine</option>':""}${x}</select></label>`}e.innerHTML=`<div class="mapGrid">
    ${l("seatCol","Platznummer",r)}
    <label class="field">Erste Datenzeile<input id="startRow" type="number" min="1" value="${n}"></label>
    ${l("nameCol","Name oder Vorname",s)}
    ${l("lastCol","Zweite Namensspalte",a,!0)}
    </div><div id="validation" aria-live="polite"></div><div class="scroll preview"></div>
    <button class="primary" id="applyExcel" disabled>\xDCbernehmen</button>`;let c=u=>Number(Q("#"+u).value);function f(){let{changes:u,errors:d,empty:p,same:g}=Qh(i,{start:c("startRow"),num:c("seatCol"),name:c("nameCol"),second:c("lastCol")},et.names),x=u.filter(T=>T.before).length,h=Q("#validation"),m=Q("#applyExcel");m.disabled=!!d.length||!u.length,h.innerHTML=d.length?`<div class="errorList"><b>Bitte Zuordnung pr\xFCfen</b><p>${d.slice(0,5).map(zt).join("<br>")}</p>${d.length>5?"Weitere Fehler ("+(d.length-5)+")":""}</div>`:`<h3>${u.length?u.length-x+" neu belegt, "+x+" ersetzt":"Keine \xC4nderungen"}</h3>
      <p>${p?p+" leere Namen. ":""}${g?g+" unver\xE4nderte Namen. ":""}Leere und fehlende Eintr\xE4ge \xE4ndern die Belegung nicht.</p>`,Q(".preview").innerHTML=u.length?`<table><thead><tr><th>Platz</th><th>Bisher</th><th>Neu</th></tr></thead><tbody>${u.map(T=>"<tr><td>"+String(T.n).padStart(2,"0")+"</td><td>"+zt(T.before||"Frei")+"</td><td>"+zt(T.after)+"</td></tr>").join("")}</tbody></table>`:"",m.textContent=u.length===1?"1 Zuordnung \xFCbernehmen":u.length+" Zuordnungen \xFCbernehmen",m.onclick=async()=>{m.disabled||await wr(T=>Fo(T,u),"Belegung gespeichert")&&(Ct.value="",Yi())}}Q(".mapGrid").oninput=f,f()}Q("#workbook").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!e)return;Zt("Excel-Import",`<div class="stack"><div id="sheetSelect"></div>
    <div id="mapping" class="stack"><p>Datei wird lokal gelesen \u2026</p></div>
    <button id="pickAgain">Andere Datei ausw\xE4hlen</button></div>`,zt(e.name),!0);let t=Q("#mapping"),n,r;function s(){clearTimeout(r),n?.terminate(),dt.removeEventListener("close",s)}function a(o){s(),t.innerHTML="";let l=document.createElement("p");l.textContent=o,t.appendChild(l)}if(Q("#pickAgain").onclick=()=>{s(),Hc(),Q("#workbook").click()},!/\.xlsx?$/i.test(e.name)||!e.size||e.size>20*1024*1024)return a("W\xE4hle eine Excel-Datei im Format .xlsx oder .xls bis 20 MB.");dt.addEventListener("close",s);try{let o=await e.arrayBuffer();if(!t.isConnected||!dt.open)return;n=new Worker("import-worker.js"),n.onerror=()=>a("Der Import konnte nicht starten. Bitte lade die App neu."),n.onmessage=({data:l})=>{if(!t.isConnected||!dt.open){s();return}if(l.error)return a("Die Datei lie\xDF sich nicht lesen. Bitte als Excel-Arbeitsmappe ohne Kennwort speichern.");if(l.sheets){let c=document.createElement("label");c.className="field",c.textContent="Tabellenblatt";let f=document.createElement("select");f.id="sheet",l.sheets.forEach((u,d)=>f.add(new Option(u,d))),c.appendChild(f),Q("#sheetSelect").append(c),f.onchange=()=>{t.innerHTML="<p>Tabellenblatt wird gelesen \u2026</p>",n.postMessage({index:+f.value})},f.onchange()}else l.index===+Q("#sheet").value&&(clearTimeout(r),kS(l.rows))},r=setTimeout(()=>a("Die Verarbeitung dauert zu lange. Bitte die Namensliste in einer eigenen Arbeitsmappe speichern."),2e4),n.postMessage({file:o},[o])}catch{a("Datei konnte nicht ge\xF6ffnet werden. Bitte w\xE4hle sie erneut aus.")}};})();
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
