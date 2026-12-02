import{t as v$1}from"./chunk-BHIACor4.js";import{n as ht$2,r as rt,t as V}from"./chunk-0z5u0k7l.js";import{n as n$1,r as s$2,t as e$2}from"./chunk-CV1Igp55.js";import{d as xn$1,i as J,n as Cn$1,r as E,s as _e$2,u as vn}from"./chunk-Pcli0FC9.js";import{A as ln,V as vi$1,W as yi$1,c as Or,g as _e$3,n as Ar,s as Mi$1,y as an}from"./chunk-Xs0YH_Si.js";import{$ as nr,A as Yd,G as fl,H as dt$1,J as js,K as il,L as cl,N as Zi$1,O as Xe,V as dn,W as er,Y as ll,a as Bn$2,at as tr,b as Pt,c as Fn$2,f as Hn$2,g as Jr,k as Xs,l as Fs,m as Jd,n as An$1,o as Bs,p as Hs,q as jn$2,s as Et,t as $i$1,tt as on,v as Ki$1,x as Qd,y as Ln$2,z as ct}from"./chunk-CVrnVlZ5.js";import{$ as Fz,$r as dd,A as DM,Ar as Zs,At as KT,Bo as ye$3,Ci as hd,Co as vr,Cr as Xn$2,Ct as J$1,D as Cb,Di as hk,Do as we$2,Dt as Jy,Ea as q9,Eo as wd,Et as Jn$2,Fa as rJ,Fn as R_,Ga as sJ,Gn as Si,Go as z9,Gt as MA,H as Eb,Ia as rR,Ii as jA,Ir as aD,J as FA,Ja as sr,Ji as kk,Ko as zA,Ln as Rk,Lo as xt$1,Lr as aZ,Mi as iO,Mo as xh,Mt as Kg,Na as qw,Nt as Kk,O as Ct,Or as Ze,P as Db,Po as xo,Pr as _r,Pt as Ko,Qn as UA,Qt as NA,Rn as Rt,Ro as yA,Rr as ae$2,Rt as L9,S as Bz,Sn as Pw,So as vp,Ti as hg,To as wb,Tr as Ye,Tt as Jh,U as Ek,Un as SM,Uo as yk,Ur as bk,Ut as La$1,Vn as SA,Wa as rx,Wr as bl,Wt as Lz,Xi as kr,Xn as U,Ya as tD,Yi as ko,Yo as zn$2,Zn as U9,Zt as N9,_o as vd,a as $d,aa as md,at as Gr,b as Br,br as Wt,ci as es,cn as OD,ct as H,di as fe$2,ea as ld,ei as de$3,en as NK,er as Uk,et as G$1,fa as nd,fn as Od,fr as Vr,ft as HA,ga as ok,gi as gd,go as vb,gr as W,gt as HT,h as BR,hi as gb,hn as P9,hr as Vz,ia as lt$1,it as Gk,j as DN,jo as xb,jt as Ke,kn as R$3,ko as wo,kr as Zo,lo as ui$1,m as B9,ma as oD,mt as HK,no as to$2,on as O9,pa as nr$1,pr as Vw,qa as sO,rt as Gd,sa as ml,sn as OA,so as ud,sr as VT,st as Gy,ta as le$3,ui as fd,v as Bh,va as or,wa as pd,wi as he$2,wt as Je,xo as vo$1,xt as Ia$1,y as Bm,yt as IA,z as ET,zi as jU,zr as b,zt as LK}from"./chunk-DMbKGKSa.js";import{n as s$3,t as r}from"./chunk-C9yOwMO6.js";var t=[`npm`,`pnpm`,`yarn`,`bun`];var o$2={npm:`npm install @filip.mazev/blocks`,pnpm:`pnpm add @filip.mazev/blocks`,yarn:`yarn add @filip.mazev/blocks`,bun:`bun add @filip.mazev/blocks`};var p={npm:`npx ng add @filip.mazev/blocks`,pnpm:`pnpm exec ng add @filip.mazev/blocks`,yarn:`yarn ng add @filip.mazev/blocks`,bun:`bun run ng add @filip.mazev/blocks`};var i$2=[`configure`,`install`,`apply`];var l$1=[{id:`configure`,label:`Configure`},{id:`install`,label:`Install`},{id:`apply`,label:`Apply theme`}];var a$1={configure:{text:`Choose theme setup`,icon:{name:`sliders-horizontal`}},install:{text:`Install Blocks`,icon:{name:`terminal`}},apply:{text:`Apply your theme`,icon:{name:`palette`}}};function s$1(n){return`${n===`pnpm`?`pnpm dlx`:n===`yarn`?`yarn dlx`:n===`bun`?`bunx`:`npx`} @angular/cli@22 new my-blocks-app --style=scss --package-manager=${n}`}var D$1=class n extends ln{static ɵfac=(()=>{let e;return function(i){return(e||(e=xo(n)))(i||n)}})();static ɵcmp=Br({type:n,selectors:[[`app-copy-feedback`]],hostAttrs:[`role`,`status`],features:[Ct],decls:3,vars:0,consts:[[`name`,`check`,`size`,`18`]],template:function(t,i){t&1&&(pd(0,`bx-icon`,0),vo$1(1,`span`),yA(2,`Copied to clipboard`),Ko())},dependencies:[aD],styles:[`
[_nghost-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding: var(--%NS%bx-space-4, 1rem);
  color: var(--%NS%bx-text-primary);
  font-size: 0.875rem;
  line-height: 1.5;
}
span[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}`]})};var O$1=class n{clipboard=b(v$1);modalRef=b(E,{optional:!0});toastrService=b(Mi$1);toast;copy(e){return this.clipboard.copy(e)?(this.toast?.state()===`open`||this.toast?.state()===`queued`?this.toast.patch({durationInMs:2400}):this.toast=this.toastrService.queueToast(D$1,{position:`bottom-right`,modal:this.modalRef??void 0,durationInMs:2400,showCloseButton:!1,showProgressBar:!1,hasDefaultBackground:!0}),!0):!1}static ɵfac=function(t){return new(t||n)};static ɵprov=H({token:n,factory:n.ɵfac,providedIn:`root`})};var re$1={typescript:{printWidth:160,tabWidth:2,useTabs:!1,semi:!0,singleQuote:!0,trailingComma:`none`,bracketSpacing:!0,arrowParens:`always`,bracketSameLine:!0,endOfLine:`lf`,parser:`typescript`},html:{printWidth:160,tabWidth:4,useTabs:!1,semi:!0,singleQuote:!0,trailingComma:`none`,bracketSpacing:!0,arrowParens:`always`,bracketSameLine:!0,endOfLine:`lf`,parser:`angular`},scss:{printWidth:160,tabWidth:4,useTabs:!1,semi:!0,singleQuote:!0,trailingComma:`none`,bracketSpacing:!0,arrowParens:`always`,bracketSameLine:!0,endOfLine:`lf`,parser:`scss`}};var R$2=class n{cache=/* @__PURE__ */ new Map;formatter;async format(e){let t=`${e.language}\0${e.content}`,i=this.cache.get(t);if(i!==void 0)return i;this.formatter??=this.loadFormatter();try{let o=await(await this.formatter)(e);return this.cache.size>=64&&this.cache.clear(),this.cache.set(t,o),o}catch(o){throw this.formatter=void 0,o}}async loadFormatter(){let[e,t,i,o,m,se]=await Promise.all([import(`./chunk-BH6mbP-a.js`),import(`./chunk-Bo_8aKZ8.js`),import(`./chunk-B48eDobg.js`),import(`./chunk-CBMu617C.js`),import(`./chunk-DupFlgZI.js`),import(`./chunk-BepoAw1N.js`)]);return h=>e.format(h.content??``,s$3(r({},re$1[h.language===`typescript`||h.language===`scss`?h.language:`html`]),{plugins:[t,i,o,m,se]}))}static ɵfac=function(t){return new(t||n)};static ɵprov=H({token:n,factory:n.ɵfac,providedIn:`root`})};var de$2=[`copyButton`];var pe$2=[`retryButton`];var me$2=(n,e)=>e.path;function ue$1(n,e){if(n&1){let t=wb();vo$1(0,`bx-menu-item`,15),vr(`action`,function(){let o=ml(t).$implicit,m=Zo(4);return bl(m.select(o))}),Ko()}if(n&2){let t=e.$implicit;wo(`label`,t.title)}}function fe$1(n,e){if(n&1&&(vo$1(0,`bx-menu`),gb(1,ue$1,1,1,`bx-menu-item`,14,me$2),Ko()),n&2){let t=Zo(3);nd(),vb(t.files())}}function ye$2(n,e){if(n&1&&(vo$1(0,`button`,11),pd(1,`bx-icon`,12),yA(2),pd(3,`bx-icon`,13),Ko(),ld(4,fe$1,3,0,`ng-template`,null,1,zA)),n&2){let t=KT(5),i=Zo();wo(`bxDropdown`,t),ko(`aria-label`,`Choose code file: `+i.title),nd(2),bk(i.title)}}function ge$1(n,e){if(n&1&&(vo$1(0,`span`,5),pd(1,`bx-icon`,12),yA(2),Ko()),n&2){let t=Zo();nd(2),bk(t.title)}}function be$1(n,e){if(n&1){let t=wb();vo$1(0,`div`,8)(1,`span`),yA(2),Ko(),vo$1(3,`button`,16,2),vr(`click`,function(){ml(t);let o=Zo(2);return bl(o.retryFormatting())}),pd(5,`bx-icon`,17),yA(6,`Retry formatting `),Ko()()}if(n&2){let t=Zo(2);nd(2),bk(t.formattedContent.isLoading()?`Formatting code…`:`Code formatting failed.`),nd(),ko(`aria-disabled`,t.formattedContent.isLoading())}}function he$1(n,e){if(n&1){let t=wb();vo$1(0,`div`,4),dd(1,ye$2,6,3)(2,ge$1,3,1,`span`,5),vo$1(3,`button`,6,0),vr(`click`,function(){let o=ml(t),m=Zo();return bl(m.copy(o))}),pd(5,`bx-icon`,7),yA(6,`Copy `),Ko()(),dd(7,be$1,7,2,`div`,8),vo$1(8,`pre`,9),pd(9,`code`,10),Ko()}if(n&2){let t=e,i=Zo();nd(),ud(i.files().length>1?1:2),nd(2),wo(`disabled`,i.formatSource()&&!i.formattedContent.hasValue()),ko(`aria-label`,`Copy `+t.title),nd(4),ud(i.formatSource()&&(i.formattedContent.error()||i.retryRequested())?7:-1),nd(),Ia$1(`max-block-size`,i.maxHeight()),ko(`aria-busy`,i.formatSource()&&i.formattedContent.isLoading())(`aria-label`,t.title),nd(),wo(`highlight`,i.codeContent(t))(`language`,t.language)}}var le$2=class n{clipboardFeedbackService=b(O$1);demoSourceFormatterService=b(R$2);copyButton=Fz(`copyButton`,{read:we$2});retryButton=Fz(`retryButton`,{read:we$2});retryRequested=G$1(!1);selectedPath=G$1(void 0);copyStatus=G$1(``);selectedFile=W(()=>this.files().find(e=>e.path===this.selectedPath())??this.files()[0]);formatRequest=W(()=>{let e=this.selectedFile();return this.formatSource()&&e?s$3(r({},e),{content:this.sourceContent(e)}):void 0},{equal:(e,t)=>e?.path===t?.path&&e?.content===t?.content&&e?.language===t?.language});formattedContent=Rk({params:()=>this.formatRequest(),loader:({params:e})=>this.demoSourceFormatterService.format(e)});files=J$1.required();maxHeight=J$1(`45rem`);fillHeight=J$1(!1);formatSource=J$1(!1);constructor(){Kk(()=>{if(!this.retryRequested()||!this.formattedContent.hasValue())return;let e=this.retryButton()?.nativeElement;e&&e.ownerDocument.activeElement===e&&this.copyButton()?.nativeElement.focus(),this.retryRequested.set(!1)})}copy(e){this.formatSource()&&!this.formattedContent.hasValue()||this.copyStatus.set(this.clipboardFeedbackService.copy(this.codeContent(e))?``:`Copy failed. Select the code and copy it manually.`)}select(e){this.selectedPath.set(e.path),this.copyStatus.set(``)}retryFormatting(){this.formattedContent.isLoading()||(this.retryRequested.set(!0),this.formattedContent.reload())}codeContent(e){return this.formatSource()?this.formattedContent.hasValue()?this.formattedContent.value():``:this.sourceContent(e)}sourceContent(e){return e.content??s$2[e.path.replace(/^\/+/,``)]??`This snippet is unavailable: ${e.title}`}static ɵfac=function(t){return new(t||n)};static ɵcmp=Br({type:n,selectors:[[`app-code`]],viewQuery:function(t,i){t&1&&ok(i.copyButton,de$2,5,we$2)(i.retryButton,pe$2,5,we$2),t&2&&Eb(2)},hostVars:2,hostBindings:function(t,i){t&2&&nr$1(`fill-height`,i.fillHeight())},inputs:{files:[1,`files`],maxHeight:[1,`maxHeight`],fillHeight:[1,`fillHeight`],formatSource:[1,`formatSource`]},decls:3,vars:2,consts:[[`copyButton`,``],[`fileMenu`,``],[`retryButton`,``],[`role`,`status`,1,`copy-status`],[1,`code-toolbar`],[1,`code-title`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`copy`,`size`,`16`],[`role`,`status`,1,`code-error`],[`tabindex`,`0`,1,`playground-code-block`],[3,`highlight`,`language`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`bxDropdown`],[`name`,`file-code`,`size`,`16`],[`name`,`chevron-down`,`size`,`16`],[3,`label`],[3,`action`,`label`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`rotate-cw`,`size`,`16`]],template:function(t,i){if(t&1&&(dd(0,he$1,10,10),vo$1(1,`span`,3),yA(2),Ko()),t&2){let o;ud((o=i.selectedFile())?0:-1,o),nd(2),bk(i.copyStatus())}},dependencies:[_e$3,aD,Fs,Zi$1,Ki$1,ht$2],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  overflow: clip;
  background: var(--%NS%bx-bg-surface);
}
.code-toolbar[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border-block-end: 1px solid var(--%NS%bx-border-default);
}
.code-toolbar[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]:first-child {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.playground-code-block[_ngcontent-%COMP%] {
  margin: 0;
  padding: var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: 0;
  overflow: auto;
}
.copy-status[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.code-title[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.code-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-2, 0.5rem);
}
.fill-height[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  block-size: 100%;
  min-block-size: 0;
  box-sizing: border-box;
}
.fill-height[_nghost-%COMP%]   .code-toolbar[_ngcontent-%COMP%] {
  flex: none;
}
.fill-height[_nghost-%COMP%]   .playground-code-block[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-block-size: 0;
}`]})};function v(o,e){e.fillStyle=`#010203`,e.fillStyle=o;let t=e.fillStyle;if(e.fillStyle=`#030201`,e.fillStyle=o,e.fillStyle!==t)return;e.clearRect(0,0,1,1),e.fillRect(0,0,1,1);let i=e.getImageData(0,0,1,1).data,r=String(e.fillStyle),s=r.startsWith(`rgba(`)?r.match(/[\d.]+/g)?.map(Number):void 0,n=r.match(/\/\s*([\d.]+)(%)?\s*\)$/),a=s?.[3]??(n?Number(n[1])/(n[2]?100:1):i[3]/255),l=Math.round(a*1e4)/1e4,d=s?s.slice(0,3).map(Math.round):[i[0],i[1],i[2]];return{hex:`#${[...d,...l<1?[Math.round(l*255)]:[]].map(S=>S.toString(16).padStart(2,`0`)).join(``)}`,rgb:l<1?`rgba(${d.join(`, `)}, ${l})`:`rgb(${d.join(`, `)})`,rgba:`rgba(${d.join(`, `)}, ${l})`}}var ye$1=`blocks-theme-studio`;var K=`themes`;var G=`blocks-selected-saved-theme`;var Te$1=[`solid`,`dashed`,`dotted`,`double`,`none`];var D=Vw.map(o=>{let e=HK.find(i=>i.name===o),t=o.startsWith(`--bx-space-`)?`Spacing`:o.startsWith(`--bx-rounded-`)?`Corners`:o.startsWith(`--bx-shadow-`)?`Shadows`:o===`--bx-border-width`||o===`--bx-border-style`?`Borders`:`Colors`;return{name:o,label:o.slice(5).split(`-`).join(` `),family:t,group:e?.group??t,advanced:/-(hover|active|disabled)$/.test(o),hint:t===`Colors`?`Hex, rgb(), hsl(), black, white or transparent.`:t===`Shadows`?`Up to 4 shadows: 2–4 px/rem/em lengths and a literal color. “none” removes resting elevation.`:o===`--bx-border-style`?`solid, dashed, dotted, double or none.`:t===`Borders`?`0–8px or 0–0.5rem/em.`:`0–128px or 0–8rem/em. Zero is allowed.`}});function xe$1(o,e,t){let i=v(o,t)?.hex,r=v(e,t)?.hex;return!i||!r||r.length===9&&!r.endsWith(`ff`)?0:Y(i,r)}function Y(o,e){let t=o.length===9?parseInt(o.slice(7),16)/255:1,i=d=>[1,3,5].map(h=>parseInt(d.slice(h,h+2),16)/255),r=i(e),s=i(o).map((d,h)=>d*t+r[h]*(1-t)),n=d=>d.map(h=>h<=.04045?h/12.92:((h+.055)/1.055)**2.4).reduce((h,S,b)=>h+S*[.2126,.7152,.0722][b],0),a=n(s),l=n(r);return(Math.max(a,l)+.05)/(Math.min(a,l)+.05)}function Ce(o){if(/^#[\da-f]{3,4}$|^#[\da-f]{6}$|^#[\da-f]{8}$/i.test(o)||/^(black|white|transparent)$/i.test(o))return!0;let e=/^(rgb|rgba|hsl|hsla)\(([^()]+)\)$/i.exec(o);if(!e)return!1;let t=e[2].trim(),i=t.includes(`,`),r=t.split(`/`),s=i?t.split(/\s*,\s*/):[...r[0].trim().split(/\s+/),...r.length===2?[r[1].trim()]:[]];return i&&t.includes(`/`)||r.length>2||!i&&r[0].trim().split(/\s+/).length!==3||e[1].startsWith(`hsl`)&&s[0].endsWith(`%`)||i&&e[1].startsWith(`rgb`)&&s.slice(0,3).some(n=>n.endsWith(`%`)!==s[0].endsWith(`%`))||s.length<3||s.length>4||s.some(n=>!/^\d*\.?\d+%?$/.test(n))?!1:s.every((n,a)=>{let l=parseFloat(n),d=n.endsWith(`%`),h=a===3?d?100:1:e[1].startsWith(`hsl`)?a===0?360:100:d?100:255;return Number.isFinite(l)&&l<=h&&(!e[1].startsWith(`hsl`)||a===0||a===3||d)})}function Ie(o,e,t,i=!1){let r=/^(-?\d*\.?\d+)(px|rem|em)?$/.exec(o);if(!r)return!1;let s=Number(r[1]);return Number.isFinite(s)&&(i||s>=0)&&(r[2]!==void 0||s===0)&&Math.abs(s)<=(r[2]===`px`?e:t)}function A(o,e){let t=D.find(r=>r.name===o),i=e.trim().toLowerCase().replace(/\s+/g,` `);if(!t||!i||i.length>600||/[;{}\\]|\/\*|var\(|calc\(|url\(/.test(i))return null;if(t.family===`Colors`)return Ce(i)?i:null;if(o===`--bx-border-style`)return Te$1.includes(i)?i:null;if(t.family===`Shadows`){if(i===`none`)return`0 0 0 0 transparent`;let r=i.split(/,(?![^()]*\))/);return r.length>4?null:r.every(n=>{let a=/^(inset\s+)?(.+?)\s+(#[\da-f]+|rgba?\([^()]+\)|hsla?\([^()]+\)|black|white|transparent)$/.exec(n.trim());if(!a||!Ce(a[3]))return!1;let l=a[2].split(/\s+/);return l.length>=2&&l.length<=4&&l.every((d,h)=>Ie(d,128,8,h!==2))})?i:null}return Ie(i,t.family===`Borders`?8:128,t.family===`Borders`?.5:8)?i:null}function R$1(o){if(!o||typeof o!=`object`)return!1;let e=o;return e.version!==1||!B9.some(t=>t===e.palette)?!1:[`shared`,`light`,`dark`].every(t=>{let i=e[t];return!i||typeof i!=`object`||Array.isArray(i)?!1:Object.entries(i).every(([r,s])=>{let n=D.find(a=>a.name===r);return!!n&&(t===`shared`?n.family!==`Colors`:n.family===`Colors`)&&typeof s==`string`&&A(r,s)!==null})})}function De$1(o){if(!R$1(o))throw new Error(`The theme document contains unsupported values.`);let e=i=>Vw.filter(r=>i[r]!==void 0).map(r=>`        ${r}: ${A(r,i[r]??``)};`),t=(i,r,s)=>[`    ${i} {`,...s===void 0?[]:[`        @include bx.bx-theme(bx.make-palette-theme('${o.palette}'${s?`, true`:``}));`,``],...e(r),`    }`];return[`@use '@filip.mazev/blocks' as bx;`,``,`// Merge this @use with your existing Blocks import; load global styles only once.`,`// Place after existing palette rules. Keep your normal high-contrast theme installed.`,`// Set data-theme="light" or "dark" and .high-contrast on the root element.`,`@media (forced-colors: none) {`,...t(`:root:not(.high-contrast)`,o.shared),``,...t(`:root:not([data-theme='dark']):not(.high-contrast)`,o.light,!1),``,...t(`:root[data-theme='dark']:not(.high-contrast)`,o.dark,!0),`}`,``].join(`
`)}function Ee$1(o,e){let t=[...o],i=[...e],r=n=>JSON.stringify(n).length*2,s=[...t,...i].reduce((n,a)=>n+r(a),0);for(;t.length+i.length>30||s>2097152;){let n=t.length?t.shift():i.shift();if(!n)break;s-=r(n)}return{past:t,future:i}}function ne$1(o,e,t,i,r,s){let n=v(e,s)?.hex,a=v(t[o]??``,s)?.hex,l=v(i[o]??``,s)?.hex;if(!n||!a||!l)return;let[d,h,S,b]=oe$1(n),E=oe$1(a)[2],y=oe$1(l)[2],j=E<.5!=y<.5?-1:1,$=Math.max(0,Math.min(1,y+(S-E)*j)),P=[`--bx-bg-canvas`,`--bx-bg-surface`,`--bx-bg-surface-alt`,`--bx-bg-element`,`--bx-bg-element-hover`,`--bx-bg-element-active`,`--bx-bg-neutral`,`--bx-bg-neutral-hover`,`--bx-bg-neutral-active`],k=P.includes(o)||o.endsWith(`-subtle`)||o===`--bx-scroll-bg`,c=/^--bx-(primary|accent)(-hover|-active)?$/.test(o),g=/^--bx-bg-(info|success|warn|danger)(-hover|-active)?$/.test(o),f=o.startsWith(`--bx-text-`)||o.startsWith(`--bx-on-`),T=o.startsWith(`--bx-border-`)||o.startsWith(`--bx-scroll-thumb`),x=o.startsWith(`--bx-on-`)?o.replace(`--bx-on-`,`--bx-`):`--bx-on-${o.slice(5)}`,M=k?[`--bx-text-primary`,`--bx-text-secondary`]:c?[x]:g?[`--bx-text-inverse`]:o.startsWith(`--bx-on-`)?[x]:o===`--bx-text-inverse`?[`--bx-primary`,`--bx-accent`,`--bx-bg-info`,`--bx-bg-success`,`--bx-bg-warn`,`--bx-bg-danger`]:f||T?P:[],de=v(r[`--bx-bg-canvas`]??``,s)?.hex??`#ffffff`,je=M.map(O=>v(r[O]??``,s)?.hex).filter(O=>O!==void 0),Z=T?3:4.5,ee=O=>Math.min(...je.map(_=>k||c||g?Y(_,Oe(O,de)):Y(O,Oe(_,de)))),W=Me$1([d,h,$,b]);if(ee(W)>=Z||!f&&!T&&!k&&!c&&!g)return W;let ue=W,he=ee(W),te=1/0;for(let O=0;O<=100;O++){let _=O/100,ce=Me$1([d,h,_,b]),B=ee(ce),me=Math.abs(_-$);(B>=Z&&me<te||te===1/0&&B>he)&&(ue=ce,he=B,B>=Z&&(te=me))}return ue}function oe$1(o){let[e,t,i]=[1,3,5].map(d=>parseInt(o.slice(d,d+2),16)/255),r=Math.max(e,t,i),s=Math.min(e,t,i),n=r-s,a=(r+s)/2;return[(n===0?0:r===e?((t-i)/n+6)%6:r===t?(i-e)/n+2:(e-t)/n+4)/6,n===0?0:n/(1-Math.abs(2*a-1)),a,o.length===9?parseInt(o.slice(7),16)/255:1]}function Me$1(o){let[e,t,i,r]=o,s=t*Math.min(i,1-i);return`#${[...[0,8,4].map(a=>{let l=(a+e*12)%12;return Math.round((i-s*Math.max(-1,Math.min(l-3,9-l,1)))*255)}),...r<1?[Math.round(r*255)]:[]].map(a=>a.toString(16).padStart(2,`0`)).join(``)}`}function Oe(o,e){let t=o.length===9?parseInt(o.slice(7),16)/255:1;return`#${[1,3,5].map(i=>Math.round(parseInt(o.slice(i,i+2),16)*t+parseInt(e.slice(i,i+2),16)*(1-t))).map(i=>i.toString(16).padStart(2,`0`)).join(``)}`}var we$1=[{base:`carbon`,menu:`default`,accent:`primary`,corners:1,elevation:.875},{base:`carbon`,menu:`neutral`,accent:`accent`,corners:1.5,elevation:.75},{base:`cyber-slate`,menu:`default`,accent:`accent`,corners:.5,elevation:.75},{base:`cyber-slate`,menu:`neutral`,accent:`primary`,corners:1,elevation:1}];var ot$1=[`Default`,`None`,`Small`,`Medium`,`Large`].map(o=>({label:o,value:o.toLowerCase()}));var nt=[{label:`Default neutral`,value:`default`},{label:`Carbon`,value:`carbon`},{label:`Slate`,value:`cyber-slate`}];var at$1=[{label:`Default`,value:`default`},{label:`Neutral`,value:`neutral`},{label:`Primary tint`,value:`primary`},{label:`Accent tint`,value:`accent`}];var lt=[{label:`Default`,value:`default`},{label:`Compact`,value:`compact`},{label:`Comfortable`,value:`comfortable`},{label:`Spacious`,value:`spacious`}];var dt=[{label:`All resting shadows`,value:`all`},{label:`Controls`,value:`control`},{label:`Surfaces`,value:`surface`},{label:`Cards`,value:`cards`},{label:`Modals`,value:`modal`},{label:`Toasts`,value:`toast`}];var ut=[{key:`opacity`,label:`Shadow opacity`,min:0,max:100,unit:`%`},{key:`blur`,label:`Blur radius`,min:0,max:64,unit:`px`},{key:`spread`,label:`Spread`,min:-32,max:32,unit:`px`},{key:`x`,label:`Offset X`,min:-64,max:64,unit:`px`},{key:`y`,label:`Offset Y`,min:-64,max:64,unit:`px`}];var Re$1={"--bx-bg-canvas":[50,1e3],"--bx-bg-surface":[50,1e3],"--bx-bg-surface-alt":[50,900],"--bx-bg-element":[100,800],"--bx-bg-element-hover":[200,700],"--bx-bg-element-active":[300,600],"--bx-bg-neutral":[100,900],"--bx-bg-neutral-hover":[50,800],"--bx-bg-neutral-active":[200,600],"--bx-text-heading":[900,50],"--bx-text-primary":[700,200],"--bx-text-secondary":[600,400],"--bx-text-inverse":[100,900],"--bx-border-subtle":[200,900],"--bx-border-default":[300,800],"--bx-border-strong":[400,700],"--bx-scroll-bg":[100,900]};var ht$1=[`--bx-bg-canvas`,`--bx-bg-surface`,`--bx-text-primary`,`--bx-text-secondary`,`--bx-primary`,`--bx-on-primary`,`--bx-accent`,`--bx-on-accent`,`--bx-border-default`,`--bx-text-success`,`--bx-text-info`,`--bx-text-warn`,`--bx-text-danger`];function ke$1(o,e,t){return o==="default"?{}:Object.fromEntries(Object.entries(Re$1).map(([i,r])=>[i,t(o,r[e===`light`?0:1])]).filter(([,i])=>!!i))}function ae$1(o,e,t){let i=o===`color`?[`--bx-bg-surface`,`--bx-bg-surface-alt`]:[`--bx-bg-element-hover`,`--bx-bg-element-active`],r=e===`primary`?t[`--bx-primary-subtle`]:e===`accent`?t[`--bx-accent-subtle`]:e===`neutral`?t[`--bx-bg-neutral`]:void 0;return r?Object.fromEntries(i.map(s=>[s,r])):{}}function Ae(o,e=Math.random){let t=B9.filter(c=>c!==o.current.palette),i=t[Math.min(t.length-1,Math.floor(e()*t.length))],r$4=(c,g)=>o.hex(o.color(c,g))??``,s={light:o.sample(i,`light`),dark:o.sample(i,`dark`)},n=/* @__PURE__ */ new Map,a=(c,g)=>{let f=`${c}:${g}`;return n.has(f)||n.set(f,o.contrast(c,g)),n.get(f)??0},l=(c,g)=>r(r({},ke$1(c,g,r$4)),g===`dark`?{"--bx-text-secondary":r$4(c,300)}:{}),d=r(r({},o.sample(o.current.palette,`light`)),o.current.light),h=(c,g)=>{let f=l(c.base,g),T=r(r({},s[g]),f);return Object.fromEntries(Object.entries(r(r(r({},f),ae$1(`color`,c.menu,T)),ae$1(`accent`,c.accent,T))).map(([x,M])=>[x,o.hex(M)??``]))},S=we$1.filter(c=>[`light`,`dark`].every(g=>{let f=h(c,g),T=r(r({},s[g]),f);return Object.values(f).every(x=>/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(x))?[`--bx-bg-canvas`,`--bx-bg-surface`,`--bx-bg-surface-alt`,`--bx-bg-element-hover`,`--bx-bg-element-active`].every(x=>[`--bx-text-primary`,`--bx-text-secondary`].every(M=>a(T[M]??``,T[x]??``)>=4.5)):!1})),b=S.filter(c=>r$4(c.base,700)!==o.hex(d[`--bx-text-primary`]??``)),E=b.length?b:S,y=E[Math.floor(e()*E.length)],j=Object.fromEntries(Object.entries(o.current.shared).filter(([c])=>c.startsWith(`--bx-space-`)));if(!y)return{version:1,palette:i,shared:j,light:{},dark:{}};let{corners:$,elevation:P}=y,k=s$3(r({},j),{"--bx-border-width":`1px`,"--bx-border-style":`solid`});for(let[c,g]of Object.entries(O9))c!==`none`&&c!==`pill`&&(k[`--bx-rounded-${c}`]=`${Number((parseFloat(g)*$).toFixed(4))}rem`);for(let[c,g]of Object.entries(P9)){let f=!0,T=g.replace(/(-?\d*\.?\d+)px/g,(x,M)=>`${Number((Number(M)*P).toFixed(4))}px`).replace(/rgba?\([^()]+\)/g,x=>{let M=o.hex(x);return M||(f=!1),M??``});f&&(k[`--bx-shadow-${c}`]=T)}return{version:1,palette:i,shared:k,light:h(y,`light`),dark:h(y,`dark`)}}function N(o){return o.trim().replace(/\s+/g,` `)}function le$1(o){let e=N(o);return e.length>0&&e.length<=25}function Tt(o){return N(o).replace(/[^a-z0-9._-]+/gi,`-`).replace(/^-+|-+$/g,``)||`theme`}var X=class o{indexedDbService=b(Pw);themes=G$1([]);available=G$1(this.indexedDbService.supported);loading=G$1(!1);error=G$1(``);canCreate=W(()=>this.available()&&this.themes().length<5);remainingSlots=W(()=>Math.max(0,5-this.themes().length));initialization;mutations=0;initialize(){return this.initialization??=this.load()}get(e){return this.themes().find(t=>t.id===e)}async create(e,t){this.validate(e,t);let i=Date.now(),r={id:aZ(),name:N(e),document:structuredClone(t),createdAt:i,updatedAt:i,schemaVersion:1};return await this.withStore(`readwrite`,s=>this.request(s.getAll()).then(n=>{if(n.length>=5)throw new Error(`You can save at most 5 themes.`);return this.assertUniqueName(e,n),this.request(s.put(r))})),this.themes.update(s=>[r,...s]),this.error.set(``),r}async update(e,t){let i=this.require(e);this.validate(i.name,t);let r$5=s$3(r({},i),{document:structuredClone(t),updatedAt:Date.now()});return await this.withStore(`readwrite`,s=>this.request(s.put(r$5))),this.themes.update(s=>s.map(n=>n.id===e?r$5:n)),this.error.set(``),r$5}async rename(e,t){let i=this.require(e);this.validate(t,i.document);let r$6=s$3(r({},i),{name:N(t),updatedAt:Date.now()});return await this.withStore(`readwrite`,async s=>{let n=await this.request(s.getAll());return this.assertUniqueName(t,n.filter(a=>a.id!==e)),this.request(s.put(r$6))}),this.themes.update(s=>s.map(n=>n.id===e?r$6:n)),this.error.set(``),r$6}async remove(e){await this.withStore(`readwrite`,t=>this.request(t.delete(e))),this.themes.update(t=>t.filter(i=>i.id!==e)),this.error.set(``)}async load(){if(!this.indexedDbService.supported){this.available.set(!1),this.error.set(`IndexedDB storage is unavailable in this browser.`);return}this.loading.set(!0);try{let t=(await this.readAll()).filter(i=>this.isValidTheme(i)).sort((i,r)=>r.createdAt-i.createdAt);this.themes.set(t),this.available.set(!0),this.error.set(``)}catch(e){this.available.set(!1),this.error.set(this.describe(e,`Saved themes could not be loaded. Storage is unavailable.`))}finally{this.loading.set(this.mutations>0)}}async database(){return this.indexedDbService.open(ye$1,1,[{name:K,keyPath:`id`}])}async readAll(){let e=await this.database();return this.indexedDbService.getAll(e,K)}async withStore(e,t){++this.mutations,this.loading.set(!0);try{await this.initialize();let i=await this.database();return await this.indexedDbService.transaction(i,K,e,t)}catch(i){throw this.error.set(this.describe(i,`The theme could not be stored.`)),i}finally{--this.mutations,this.loading.set(this.mutations>0)}}request(e){return this.indexedDbService.request(e)}require(e){let t=this.get(e);if(!t)throw new Error(`The saved theme no longer exists.`);return t}isValidTheme(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.id==`string`&&t.id.length>0&&typeof t.name==`string`&&le$1(t.name)&&R$1(t.document)&&Number.isFinite(t.createdAt)&&Number.isFinite(t.updatedAt)&&t.schemaVersion===1}validate(e,t){if(!le$1(e))throw new Error(`Enter a valid theme name.`);if(!R$1(t))throw new Error(`The theme contains unsupported tokens or values.`)}assertUniqueName(e,t){if(t.some(i=>N(i.name).toLowerCase()===N(e).toLowerCase()))throw new Error(`A saved theme already uses this name.`)}describe(e,t){return e instanceof Error&&e.message?e.message:t}static ɵfac=function(t){return new(t||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var Q=class o{document=b(U);platformId=b(Ye);owned=/* @__PURE__ */ new Map;released=/* @__PURE__ */ new Set;changeRevision=G$1(0);revision=this.changeRevision.asReadonly();observer;constructor(){let e=xt$1(this.platformId)?this.document.defaultView:null;e&&(this.observer=new e.MutationObserver(()=>{this.releaseExternalChanges()&&this.changeRevision.update(t=>t+1)}),this.observer.observe(this.document.documentElement,{attributes:!0,attributeFilter:[`style`]}))}ngOnDestroy(){this.observer?.disconnect(),this.apply({})}apply(e){if(!xt$1(this.platformId)||!this.document.defaultView)return;let t=this.document.documentElement.style,i=this.releaseExternalChanges();for(let[r,s]of this.owned)e[r]===void 0&&(s.previous?t.setProperty(r,s.previous,s.priority):t.removeProperty(r),this.owned.delete(r),i=!0);for(let[r,s]of Object.entries(e)){let n=A(r,s),a=r;if(!n||this.released.has(a))continue;let l=this.owned.get(a);if(l?.applied===n)continue;let d=l?.previous??t.getPropertyValue(a),h=l?.priority??t.getPropertyPriority(a);t.setProperty(a,n),this.owned.set(a,{previous:d,priority:h,applied:t.getPropertyValue(a)}),i=!0}for(let r of this.released)e[r]===void 0&&this.released.delete(r);i&&this.changeRevision.update(r=>r+1)}releaseExternalChanges(){let e=this.document.documentElement.style,t=!1;for(let[i,r]of this.owned)e.getPropertyValue(i)===r.applied&&!e.getPropertyPriority(i)||(this.owned.delete(i),this.released.add(i),t=!0);return t}static ɵfac=function(t){return new(t||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var _e$1=class o{document=b(U);platformId=b(Ye);themeStudioPreviewService=b(Q);savedThemesStorageService=b(X);themingService=b(ui$1);modeBaselines=G$1({light:{},dark:{}});manualColors=G$1([]);shared=G$1({});light=G$1({});dark=G$1({});past=G$1([]);future=G$1([]);transaction=G$1(null);autoResolveEnabled=G$1(!0);undoLimited=G$1(!1);forcedColors=G$1(!1);editedText=G$1({});errors=G$1({});referenceDocument=G$1(null);onForcedColors=e=>this.forcedColors.set(e.matches);open=G$1(!1);preview=G$1(!0);autoResolve=W(()=>this.autoResolveEnabled());baseline=W(()=>this.modeBaselines()[this.themingService.activeTheme()]);status=G$1(``);selectedSavedThemeId=G$1(null);revision=this.themeStudioPreviewService.revision;suspended=W(()=>this.themingService.highContrast()||this.forcedColors());themeDocument=W(()=>({version:1,palette:this.themingService.palette(),shared:this.shared(),light:this.light(),dark:this.dark()}));scss=W(()=>De$1(this.themeDocument()));overrideCount=W(()=>Object.keys(this.shared()).length+Object.keys(this.light()).length+Object.keys(this.dark()).length);invalidCount=W(()=>Object.keys(this.errors()).length);canUndo=W(()=>this.past().length>0||this.transaction()!==null&&!this.sameSnapshot(this.transaction(),this.snapshot()));canRedo=W(()=>this.future().length>0&&(this.transaction()===null||this.sameSnapshot(this.transaction(),this.snapshot())));undoHint=W(()=>this.canUndo()?``:this.undoLimited()?`Undo limit reached. History retains at most 30 changes within 2 MiB; older changes were discarded.`:`No earlier theme changes to undo.`);redoHint=W(()=>this.canRedo()?``:`Redo limit reached: this is the latest retained theme. A new edit clears the redo branch.`);savedThemes=W(()=>this.savedThemesStorageService.themes());storageAvailable=W(()=>this.savedThemesStorageService.available());storageLoading=W(()=>this.savedThemesStorageService.loading());storageError=W(()=>this.savedThemesStorageService.error());hasSaveableCustomization=W(()=>this.selectedSavedThemeId()!==null?this.dirty():this.overrideCount()>0);canSaveNew=W(()=>this.hasSaveableCustomization()&&this.invalidCount()===0&&!this.storageLoading()&&this.savedThemesStorageService.canCreate());remainingThemeSlots=W(()=>this.savedThemesStorageService.remainingSlots());selectedSavedTheme=W(()=>{let e=this.selectedSavedThemeId();return e?this.savedThemesStorageService.get(e)??null:null});dirty=W(()=>{let e=this.referenceDocument(),t=this.themeDocument();return e!==null&&(this.selectedSavedThemeId()!==null&&e.palette!==t.palette||!this.sameValues(e.shared,t.shared)||!this.sameValues(e.light,t.light)||!this.sameValues(e.dark,t.dark))});canSaveChanges=W(()=>this.selectedSavedThemeId()!==null&&this.dirty()&&this.invalidCount()===0&&!this.storageLoading());initialization;selectionRevision=0;media;colorContext=null;constructor(){this.referenceDocument.set(structuredClone(this.themeDocument())),this.initializeSavedThemes();let e=xt$1(this.platformId)?this.document.defaultView:null;e&&(this.media=e.matchMedia(`(forced-colors: active)`),this.forcedColors.set(this.media.matches),this.media.addEventListener(`change`,this.onForcedColors)),Kk(()=>{let t=this.themingService.palette();this.modeBaselines.set({light:this.measureBaseline(t,`light`),dark:this.measureBaseline(t,`dark`)}),de$3(()=>this.syncAutomaticColors())}),Kk(()=>{let t=r(r({},this.shared()),this.themingService.activeTheme()===`dark`?this.dark():this.light()),i=this.preview()&&!this.suspended();de$3(()=>this.themeStudioPreviewService.apply(i?t:{}))})}ngOnDestroy(){this.media?.removeEventListener(`change`,this.onForcedColors),this.themeStudioPreviewService.apply({})}edit(e,t,i=this.themingService.activeTheme()){let r$7=this.editKey(e,i),s=A(e,t),n=D.find(d=>d.name===e),a=n?.family===`Colors`?`color`:n?.family===`Shadows`?`box-shadow`:e===`--bx-border-style`?`border-style`:e===`--bx-border-width`?`border-width`:n?.family===`Spacing`?`padding`:`border-radius`,l=s!==null&&(this.document.defaultView?.CSS.supports(a,s)??!0);if(this.editedText()[r$7]!==t&&(this.recordChange(),this.editedText.update(d=>s$3(r({},d),{[r$7]:t})),this.errors.update(d=>{let h=r({},d);return l?Reflect.deleteProperty(h,r$7):h[r$7]=`Enter a supported value. ${n?.hint??``} Last valid preview is retained.`,h}),l&&(this.valuesFor(e,i).update(d=>s$3(r({},d),{[e]:s})),n?.family===`Colors`))){let d=this.editKey(e),h=i!==this.themingService.activeTheme()&&this.colorMatchesAuto(e,i);this.manualColors.update(S=>{let b=[.../* @__PURE__ */ new Set([...S,d,r$7])];return h?b.filter(E=>E!==r$7):b}),h&&this.editedText.update(S=>Object.fromEntries(Object.entries(S).filter(([b])=>b!==r$7))),this.syncAutomaticColors()}}value(e,t=this.themingService.activeTheme()){return this.editedText()[this.editKey(e,t)]??this.valuesFor(e,t)()[e]??this.modeBaselines()[t][e]??``}base(e){return this.baseline()[e]??``}error(e,t=this.themingService.activeTheme()){return this.errors()[this.editKey(e,t)]??``}overridden(e,t=this.themingService.activeTheme()){return this.valuesFor(e,t)()[e]!==void 0||this.editedText()[this.editKey(e,t)]!==void 0}effective(e,t=this.themingService.activeTheme()){return this.valuesFor(e,t)()[e]??this.modeBaselines()[t][e]??``}reset(e,t=this.themingService.activeTheme()){this.finishEdit(),this.recordChange();let i=D.find(n=>n.name===e)?.family===`Colors`,r$8=t===`light`?`dark`:`light`,s=i?[this.editKey(e,t),this.editKey(e,r$8)]:[this.editKey(e,t)];for(let n of i?[t,r$8]:[t])this.valuesFor(e,n).update(a=>{let l=r({},a);return Reflect.deleteProperty(l,e),l});this.editedText.update(n=>Object.fromEntries(Object.entries(n).filter(([a])=>!s.includes(a)))),this.errors.update(n=>Object.fromEntries(Object.entries(n).filter(([a])=>!s.includes(a)))),this.manualColors.update(n=>n.filter(a=>!s.includes(a))),i&&this.resumeAutomaticColor(e,r$8),this.syncAutomaticColors(),this.status.set(`Reset ${e} to its original ${t} value${i?` and automatically resolved its opposite mode`:``}.`)}differsFromAuto(e,t){if(!this.manualColors().includes(this.editKey(e,t)))return!1;let i=this.resolveAutomaticColor(e,t),r=this.colorContext?v(this.effective(e,t),this.colorContext)?.hex:void 0;return i!==void 0&&r!==i}useAutoColor(e,t){this.finishEdit(),this.recordChange(),this.resumeAutomaticColor(e,t),this.syncAutomaticColors(),this.status.set(`Restored automatic ${t} color for ${e}.`)}resetAll(){let e=this.selectedSavedTheme(),t=e?structuredClone(e.document):{version:1,palette:this.themingService.palette(),shared:{},light:{},dark:{}};++this.selectionRevision,this.applyDocument(t,e?`Restored saved theme "${e.name}" and its original palette.`:`Cleared Studio overrides and kept the current palette.`),this.referenceDocument.set(structuredClone(t))}applyDocument(e,t){return R$1(e)?(this.finishEdit(),this.recordChange(),this.restore({document:structuredClone(e),mode:this.themingService.applicationTheme(),text:{},errors:{}}),this.status.set(t),!0):(this.status.set(`The theme contains unsupported tokens or values. Your draft is unchanged.`),!1)}updateShared(e,t=[]){this.updateMaps(s$3(r({},this.themeDocument()),{shared:r(r({},Object.fromEntries(Object.entries(this.shared()).filter(([i])=>!t.includes(i)))),e)}),[...t,...Object.keys(e)])}updateColors(e,t,i=[]){let r$9=s=>Object.fromEntries(Object.entries(s).filter(([n])=>!i.includes(n)));this.updateMaps(s$3(r({},this.themeDocument()),{light:r(r({},r$9(this.light())),e),dark:r(r({},r$9(this.dark())),t)}),[...i,...Object.keys(e),...Object.keys(t)]),this.syncAutomaticColors()}setAutoResolve(e){e!==this.autoResolve()&&(this.finishEdit(),this.recordChange(),this.autoResolveEnabled.set(e),e&&this.syncAutomaticColors())}automatic(e,t){return this.autoResolve()&&!this.manualColors().includes(this.editKey(e,t))}oppositeMode(){return this.themingService.activeTheme()===`dark`?`light`:`dark`}sample(e,t){return this.measureBaseline(e,t)}beginEdit(){this.transaction()||this.transaction.set(this.snapshot())}finishEdit(){let e=this.transaction();this.transaction.set(null),e&&!this.sameSnapshot(e,this.snapshot())&&this.setHistory([...this.past(),e],[])}cancelEdit(){let e=this.transaction();this.transaction.set(null),e&&this.restore(e)}setPalette(e){e!==this.themingService.palette()&&(this.finishEdit(),this.recordChange(),this.themingService.setPalette(e))}randomize(){this.finishEdit(),this.recordChange();let e=this.document.defaultView?.getComputedStyle(this.document.documentElement),t=this.document.createElement(`canvas`);t.width=1,t.height=1;let i=t.getContext(`2d`,{willReadFrequently:!0}),r=Ae({current:this.themeDocument(),hex:s=>i?v(s,i)?.hex:void 0,contrast:(s,n)=>i?xe$1(s,n,i):0,sample:(s,n)=>this.sample(s,n),color:(s,n)=>e?.getPropertyValue(`--bx-color-${s}-${n}`).trim()??``});this.restore({document:r,mode:this.themingService.applicationTheme(),text:{},errors:{},manualColors:[]}),this.status.set(`Randomized palette, neutral base, menu colors, corners and shadows. Spacing is unchanged. Undo restores your previous draft.`)}undo(){this.finishEdit();let e=this.past().at(-1);e&&(this.setHistory(this.past().slice(0,-1),[...this.future(),this.snapshot()]),this.restore(e),this.status.set(`Theme change undone.`))}redo(){this.finishEdit();let e=this.future().at(-1);e&&(this.setHistory([...this.past(),this.snapshot()],this.future().slice(0,-1)),this.restore(e),this.status.set(`Theme change redone.`))}resolveAutomaticColor(e,t){if(!xt$1(this.platformId)||(this.colorContext??=this.document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),!this.colorContext))return;let i=t===`light`?`dark`:`light`,r$10=this.modeBaselines();return ne$1(e,this.effective(e,i),r$10[i],r$10[t],r(r({},r$10[t]),this.valuesFor(e,t)()),this.colorContext)}initializeSavedThemes(){if(this.initialization)return;let e=this.selectionRevision,t=structuredClone(this.themeDocument()),i=this.storedSelection();this.initialization=this.savedThemesStorageService.initialize().then(()=>{!i||!this.storageAvailable()||e!==this.selectionRevision||!this.sameDocument(t,this.themeDocument())||(this.getSavedTheme(i)?(this.selectSavedTheme(i),this.setHistory([],[])):this.persistSelection(null))})}getSavedTheme(e){return this.savedThemesStorageService.get(e)}selectBuiltIn(e){let t=this.selectedSavedTheme(),i=t?.document.palette===e?t.document:null,r=new Set(D.filter(n=>n.family===`Colors`).map(n=>n.name)),s=n=>Object.fromEntries(Object.entries(n).filter(([a])=>!r.has(a.slice(a.indexOf(`:`)+1))));++this.selectionRevision,this.finishEdit(),this.recordChange(),this.restore({document:{version:1,palette:e,shared:this.shared(),light:structuredClone(i?.light??{}),dark:structuredClone(i?.dark??{})},mode:this.themingService.applicationTheme(),text:s(this.editedText()),errors:s(this.errors()),autoResolve:this.autoResolve()}),t||(this.selectedSavedThemeId.set(null),this.persistSelection(null),this.referenceDocument.set({version:1,palette:e,shared:{},light:{},dark:{}})),this.status.set(t?`Previewing palette ${e} for "${t.name}". Save Changes commits it; Reset restores the saved theme.`:`Applied palette ${e}; geometry and other custom settings retained.`)}selectSavedTheme(e){let t=this.savedThemesStorageService.get(e);t&&this.applyDocument(t.document,`Applied saved theme "${t.name}".`)&&(++this.selectionRevision,this.selectedSavedThemeId.set(e),this.persistSelection(e),this.referenceDocument.set(structuredClone(t.document)))}async saveAsNew(e){if(!this.canSaveNew())return null;this.finishEdit();let t=structuredClone(this.themeDocument()),i=this.selectionRevision;try{let r=await this.savedThemesStorageService.create(e,t);return i===this.selectionRevision&&(++this.selectionRevision,this.selectedSavedThemeId.set(r.id),this.persistSelection(r.id),this.referenceDocument.set(structuredClone(r.document))),this.status.set(`Saved theme "${r.name}".`),r}catch(r){return this.status.set(this.failureMessage(r,`The theme could not be saved.`)),null}}async saveChanges(){let e=this.selectedSavedThemeId();if(!e||!this.canSaveChanges())return null;this.finishEdit();let t=structuredClone(this.themeDocument()),i=this.selectionRevision;try{let r=await this.savedThemesStorageService.update(e,t);return i===this.selectionRevision&&this.referenceDocument.set(structuredClone(r.document)),this.status.set(`Updated saved theme "${r.name}".`),r}catch(r){return this.status.set(this.failureMessage(r,`The theme changes could not be saved.`)),null}}async renameSavedTheme(e,t){try{let i=await this.savedThemesStorageService.rename(e,t);return this.status.set(`Renamed theme to "${i.name}".`),i}catch(i){return this.status.set(this.failureMessage(i,`The theme could not be renamed.`)),null}}async deleteSavedTheme(e){try{await this.savedThemesStorageService.remove(e),this.selectedSavedThemeId()===e?this.fallbackToBuiltIn():this.status.set(`Deleted saved theme.`)}catch(t){throw this.status.set(this.failureMessage(t,`The theme could not be deleted.`)),t}}colorMatchesAuto(e,t){let i=this.resolveAutomaticColor(e,t),r=this.colorContext?v(this.effective(e,t),this.colorContext)?.hex:void 0;return i!==void 0&&r===i}resumeAutomaticColor(e,t){let i=this.resolveAutomaticColor(e,t);if(!i)return;let r$11=this.editKey(e,t),s=t===`light`?`dark`:`light`,n=this.editKey(e,s);this.manualColors.update(a=>[.../* @__PURE__ */ new Set([...a.filter(l=>l!==r$11),n])]),this.valuesFor(e,t).update(a=>s$3(r({},a),{[e]:i})),this.editedText.update(a=>Object.fromEntries(Object.entries(a).filter(([l])=>l!==r$11))),this.errors.update(a=>Object.fromEntries(Object.entries(a).filter(([l])=>l!==r$11)))}syncAutomaticColors(){if(!this.autoResolve()||!xt$1(this.platformId)||(this.colorContext??=this.document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),!this.colorContext))return;let e=this.modeBaselines(),t=this.manualColors(),i=s=>s.startsWith(`--bx-on-`)||s.startsWith(`--bx-text-`)||s.startsWith(`--bx-border-`)?1:0,r$12=D.filter(s=>s.family===`Colors`).sort((s,n)=>i(s.name)-i(n.name));for(let s of[`light`,`dark`]){let n=s===`light`?`dark`:`light`,a=s===`light`?this.light():this.dark(),l=n===`light`?this.light:this.dark,d=r({},l()),h=r(r({},e[n]),d);for(let S of r$12){let b=S.name,E=a[b]??e[s][b];if(!E||!t.includes(`${s}:${b}`)||t.includes(`${n}:${b}`))continue;let y=ne$1(b,E,e[s],e[n],h,this.colorContext);y&&(d[b]=y,h[b]=y)}l.set(d)}}setHistory(e,t){let i=Ee$1(e,t);i.past.length<e.length&&this.undoLimited.set(!0),this.past.set(i.past),this.future.set(i.future)}updateMaps(e,t){R$1(e)&&(this.recordChange(),this.shared.set(e.shared),this.light.set(e.light),this.dark.set(e.dark),this.manualColors.update(i=>i.filter(r=>!t.some(s=>r.endsWith(`:${s}`)))),this.editedText.update(i=>Object.fromEntries(Object.entries(i).filter(([r])=>!t.some(s=>r.endsWith(`:${s}`))))),this.errors.update(i=>Object.fromEntries(Object.entries(i).filter(([r])=>!t.some(s=>r.endsWith(`:${s}`))))))}snapshot(){return{document:this.themeDocument(),mode:this.themingService.applicationTheme(),text:this.editedText(),errors:this.errors(),manualColors:this.manualColors(),autoResolve:this.autoResolve()}}sameSnapshot(e,t){return!!e&&JSON.stringify([e.document,e.text,e.errors,e.manualColors,e.autoResolve])===JSON.stringify([t.document,t.text,t.errors,t.manualColors,t.autoResolve])}recordChange(){this.transaction()||this.setHistory([...this.past(),this.snapshot()],[])}restore(e){this.shared.set(e.document.shared),this.light.set(e.document.light),this.dark.set(e.document.dark),this.editedText.set(e.text),this.errors.set(e.errors),this.manualColors.set(e.manualColors??[`light`,`dark`].flatMap(t=>Object.keys(e.document[t]).map(i=>`${t}:${i}`))),this.autoResolveEnabled.set(e.autoResolve??this.autoResolve()),this.themingService.setPalette(e.document.palette),this.themingService.setApplicationTheme(e.mode)}valuesFor(e,t=this.themingService.activeTheme()){return D.find(i=>i.name===e)?.family===`Colors`?t===`dark`?this.dark:this.light:this.shared}editKey(e,t=this.themingService.activeTheme()){return`${D.find(i=>i.name===e)?.family===`Colors`?t:`shared`}:${e}`}fallbackToBuiltIn(){this.finishEdit(),this.recordChange(),this.shared.set({}),this.light.set({}),this.dark.set({}),this.editedText.set({}),this.errors.set({}),this.manualColors.set([]),this.themingService.setPalette(`carbon-cobalt`),++this.selectionRevision,this.selectedSavedThemeId.set(null),this.persistSelection(null),this.referenceDocument.set(this.themeDocument()),this.status.set(`Deleted the active theme and returned to Carbon / Cobalt.`)}storedSelection(){if(!xt$1(this.platformId))return null;try{return this.document.defaultView?.localStorage.getItem(G)??null}catch{return null}}persistSelection(e){if(xt$1(this.platformId))try{let t=this.document.defaultView?.localStorage;e?t?.setItem(G,e):t?.removeItem(G)}catch{}}failureMessage(e,t){return e instanceof Error&&e.message?e.message:t}sameDocument(e,t){return e.palette===t.palette&&this.sameValues(e.shared,t.shared)&&this.sameValues(e.light,t.light)&&this.sameValues(e.dark,t.dark)}sameValues(e,t){let i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(r=>e[r]===t[r])}measureBaseline(e,t){let i=xt$1(this.platformId)?this.document.defaultView:null;if(!i||!this.document.body)return{};let r$13=this.document.createElement(`div`),s=r(r(r(r({},Object.fromEntries(Object.entries(N9).map(([n,a])=>[`--bx-space-${n}`,a]))),Object.fromEntries(Object.entries(O9).map(([n,a])=>[`--bx-rounded-${n}`,a]))),Object.fromEntries(Object.entries(P9).map(([n,a])=>[`--bx-shadow-${n}`,a]))),Object.fromEntries(Object.entries(L9).map(([n,a])=>[`--bx-border-${n}`,a])));r$13.className=`theme-${e}`,r$13.dataset.theme=t,r$13.hidden=!0;for(let[n,a]of Object.entries(s))r$13.style.setProperty(n,a);this.document.body.append(r$13);try{let n=i.getComputedStyle(r$13),a=this.document.createElement(`canvas`);a.width=1,a.height=1;let l=a.getContext(`2d`,{willReadFrequently:!0});return Object.fromEntries(D.map(({name:d,family:h})=>{let S=n.getPropertyValue(d).trim();return[d,h===`Colors`&&l?v(S,l)?.hex??S:S]}))}finally{r$13.remove()}}static ɵfac=function(t){return new(t||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var In$1=new R$3(`NAVIGATION_ACCESS_ADAPTER`);var Le=new R$3(`NAVIGATION_CONFIG`);var be=class i{router=b(dt$1);config=b(Le,{optional:!0});i18n=b(sJ,{optional:!0});accessAdapter=b(In$1,{optional:!0});navEnd=jU(this.router.events.pipe(_r(t=>t instanceof Xe)));current=W(()=>(this.navEnd(),this.i18n?.version?.(),this.resolveCurrent(this.router.routerState.snapshot.root)));page=W(()=>(this.navEnd(),this.i18n?.version?.(),this.resolvePage(this.router.routerState.snapshot.root)));routeBase=W(()=>this.accessAdapter?.resolveBaseRoute());routes=W(()=>(this.navEnd(),this.i18n?.version?.(),this.extractRoutes(this.router.config)));baseRoute=W(()=>{let t=this.routes(),e=this.routeBase(),n,a=r=>{for(let c of r){if(c.data?.root&&(n||(n=c.route),e&&c.route.startsWith(e)))return c.route;if(c.children?.length){let d=a(c.children);if(d)return d}}};return a(t)??n??e});menu=W(()=>this.buildMenu(this.routes()));menuGroups=W(()=>{let t=[...this.config?.sections??[]].sort((n,a)=>(n.order??Number.POSITIVE_INFINITY)-(a.order??Number.POSITIVE_INFINITY)),e=new Map(t.map(n=>[n.id,{id:n.id,title:rJ(n.title??n.id,this.i18n),items:[]}]));for(let n of this.flattenRoutes(this.menu())){if(!n.visible||n.data?.menu===!1)continue;let a=n.section??``,o=e.get(a);o||(o={id:a,title:a,items:[]},e.set(a,o)),o.items.push(s$3(r({},n),{children:void 0}))}return[...e.values()].filter(n=>n.items.length>0)});menuTreeGroups=W(()=>{this.i18n?.version?.();let t=[...this.config?.sections??[]].sort((n,a)=>(n.order??1/0)-(a.order??1/0)),e=new Map(t.map(n=>[n.id,s$3(r({},n),{title:rJ(n.title??n.id,this.i18n),items:[]})]));return this.groupTree(this.menu(),e),[...e.values()].filter(n=>n.items.length>0)});navigateBack(){let t=this.current().breadcrumbs;if(t.length>1){let e=t[t.length-2];this.router.navigateByUrl(e.route)}else this.router.navigateByUrl(this.routeBase()??`/`)}resolvePage(t){let e=t,n,a;for(;e;){let r=e.routeConfig?.data?.nav;r&&!r.hidden&&(n=r.section??n,a=this.resolveNavText(r.breadcrumb,{snapshot:e})??this.resolveNavText(r.label,{snapshot:e})??a),e=e.children.find(c=>c.outlet===`primary`)}let o=this.config?.sections?.find(r=>r.id===n)?.title??n;return{sectionTitle:rJ(o,this.i18n),pageTitle:a,breadcrumbs:this.current().breadcrumbs}}groupTree(t,e,n=``,a){for(let o of t){let r$1=o.section??n,c=e.get(r$1);if(c||(c={id:r$1,title:r$1,items:[]},e.set(r$1,c)),!o.visible||o.data?.hidden)continue;if(o.data?.menu===!1){this.groupTree(o.children??[],e,r$1,r$1===n?a:void 0);continue}let d=s$3(r({},o),{section:r$1,children:[]});(a&&r$1===n?a.children??=[]:c.items).push(d),this.groupTree(o.children??[],e,r$1,d)}}includeBreadcrumb(t){if(t.data?.hidden&&!this.config?.includeHiddenInBreadcrumbs)return!1;let e=this.config?.sections?.find(n=>n.id===t.section);return t.showInBreadcrumbs??t.data?.showInBreadcrumbs??e?.showInBreadcrumbs??!0}extractRoutes(t,e=[],n){let a=[];for(let o of t){if(o.redirectTo||this.accessAdapter&&!this.accessAdapter.canAccessMenu(o.data??{}))continue;let r=o.path??``,c=r?[...e,r]:[...e],d=`/`+c.filter(Boolean).join(`/`),u=o.data?.nav,x=o.children?.length?this.extractRoutes(o.children,c,u?.section??n):[];if(!u){a.push(...x);continue}let _={id:d,route:d,label:this.resolveNavText(u.label,{snapshot:void 0})??``,icon:u.icon,showInBreadcrumbs:u.showInBreadcrumbs,section:u.section??n,visible:u.visible?u.visible():!0,data:u,children:x};a.push(_)}return this.sortNavigationItems(a)}resolveCurrent(t){let e=t,n;for(;e;){let _=e.children.find(w=>w.outlet===`primary`)??null;if(!_){n=e;break}e=_}if(!n)return{breadcrumbs:[]};let a=n.pathFromRoot.flatMap(_=>_.url.map(w=>w.path)).filter(Boolean),o=[],r=this.flattenRoutes(this.routes()),c=``;for(let _ of a){c+=`/`+_;let w=this.matchRouteToUrl(r,c);if(w?.data&&this.includeBreadcrumb(w)){let M={snapshot:n},N=this.resolveNavText(w.data.breadcrumb,M)??this.resolveNavText(w.data.label,M);N&&o[o.length-1]?.label!==N&&o.push({label:N,route:c})}}let d=n.routeConfig?.data?.nav,u=`/`+a.join(`/`),x;return d&&!d.hidden&&(x={id:u,route:u,label:this.resolveNavText(d.label,{snapshot:n})??``,icon:d.icon,showInBreadcrumbs:d.showInBreadcrumbs,section:d.section,visible:d.visible?d.visible():!0,data:d}),{current:x,breadcrumbs:o}}buildMenu(t){return t.map(e=>{if(!e.visible||e.data?.hidden)return null;let n=this.buildMenu(e.children??[]);return!(e.visible&&e.data?.menu!==!1)&&!n.length?null:s$3(r({},e),{children:n})}).filter(e=>e!==null)}sortNavigationItems(t){let e=this.config?.sortItems;return[...t].sort((n,a)=>{if(e)return e(n,a);let o=n.data?.order??Number.POSITIVE_INFINITY,r=a.data?.order??Number.POSITIVE_INFINITY;return o!==r?o-r:n.label.localeCompare(a.label)})}matchRouteToUrl(t,e){return t.find(a=>a.route===e)||t.find(a=>a.route.includes(`:`)?new RegExp(`^`+a.route.replace(/:[^\s/]+/g,`([^/]+)`)+`$`).test(e):!1)}flattenRoutes(t){return t.reduce((e,n)=>(e.push(n),n.children&&e.push(...this.flattenRoutes(n.children)),e),[])}resolveNavText(t,e){if(!t)return;let n=typeof t==`function`?t(e):t;return tD(n)?this.i18n?.translate(n.key,{route:e.snapshot})??n.key:n}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};function Xn$1(i,t){if(i&1&&pd(0,`bx-breadcrumb-trail`,0),i&2){let e=Zo();wo(`items`,e.resolvedItems())(`config`,e.breadcrumbConfig())(`divider`,e.divider())(`ariaLabel`,e.ariaLabel())}}var Tn$1=class i{navigationService=b(be);i18n=b(sJ,{optional:!0});showBreadcumbs=W(()=>{let t=Math.max(1,this.minimumBreadcrumbs());return this.resolvedItems().length>=t});ariaLabel=W(()=>{let t=this.resolvedItems().map(e=>e.label).join(` > `);return`${rJ(this.label(),this.i18n)}: ${t}`});resolvedItems=W(()=>this.items()??this.navigationService.current().breadcrumbs);minimumBreadcrumbs=J$1(2);divider=J$1(`chevron-right`);items=J$1(void 0);breadcrumbConfig=J$1({});label=J$1(`Breadcrumbs`);static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-breadcrumbs`]],inputs:{minimumBreadcrumbs:[1,`minimumBreadcrumbs`],divider:[1,`divider`],items:[1,`items`],breadcrumbConfig:[1,`breadcrumbConfig`],label:[1,`label`]},decls:1,vars:1,consts:[[3,`items`,`config`,`divider`,`ariaLabel`]],template:function(e,n){e&1&&dd(0,Xn$1,1,4,`bx-breadcrumb-trail`,0),e&2&&ud(n.showBreadcumbs()?0:-1)},dependencies:[nr],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}`]})};var $={side:`left`,searchable:!0,showItemIcons:!0,showSectionIcons:!0,backLabel:`Back`,pathLabel:`Navigation path`,ariaLabel:`Main navigation`,searchPlaceholder:`Search navigation…`,searchLabel:`Search navigation`,clearSearchLabel:`Clear search`,emptyText:`No matching pages.`,openLabel:`Open navigation`,closeLabel:`Close navigation`,collapseLabel:`Collapse navigation`,expandLabel:`Expand navigation`,submenuLabel:`Open submenu`,resultLabel:`Search result`};var Kt={paths:`subset`,queryParams:`ignored`,matrixParams:`ignored`,fragment:`ignored`};var wn$1=s$3(r({},Kt),{paths:`exact`});function On$1(i){return i.normalize(`NFD`).replace(new RegExp(`\\p{M}`,`gu`),``).toLocaleLowerCase().trim()}function Ut(i,t){let e=On$1(i),n=On$1(t);if(!n)return 0;if(e===n)return 1e3;if(e.includes(n))return Math.max(600,800-e.indexOf(n)-(e.length-n.length));let a=0,o=0;for(let r of e)r===n[a]?a++:a&&o++;if(a===n.length)return Math.max(1,500-o-e.length);if(n.length<4)return-1;for(let r of e.split(/\s+/)){if(Math.abs(r.length-n.length)>1)continue;let c=Array.from({length:n.length+1},(d,u)=>u);for(let d=1;d<=r.length;d++){let u=c[0];c[0]=d;for(let x=1;x<=n.length;x++){let _=c[x];c[x]=Math.min(c[x]+1,c[x-1]+1,u+(r[d-1]===n[x-1]?0:1)),u=_}}if(c[n.length]<=1)return 250}return-1}function Pn$1(i,t){if(!t.trim())return{entries:[]};let e=[],n=(o,r,c)=>{for(let d of o){let u=d.data?.keywords?.filter(_=>typeof _==`string`)??[],x=Math.max(Ut(d.label,t),...u.map(_=>Ut(_,t)),Ut(c,t)-100);x>=0&&e.push({item:d,path:[...r.map(_=>_.id),d.id],context:[c,...r.map(_=>_.label)].filter(Boolean).join(` › `),breadcrumbs:[...c?[{label:c}]:[],...r.map(_=>({label:_.label,route:_.route,disabled:_.data?.disabled}))],score:x}),d.data?.disabled||n(d.children??[],[...r,d],c)}};for(let o of i)n(o.items,[],o.title);e.sort((o,r)=>r.score-o.score);return{entries:e,label:e.find(o=>!o.item.data?.disabled)?.item.label}}function At(i,t){let e=(n,a)=>{for(let o of n){let r=[...a,o.id];if(o.id===t)return r;let c=e(o.children??[],r);if(c)return c}};for(let n of i){let a=e(n.items,[]);if(a)return a}return[]}var ne=class i{router=b(dt$1);i18n=b(sJ,{optional:!0});activeRoute=jU(this.router.events.pipe(_r(t=>t instanceof Xe)));levelId=`bx-navigation-level-${aZ()}`;path=G$1([]);section=G$1(void 0);backward=G$1(!1);inlineLevels=G$1(!0);submenuVisible=G$1(!1);expansionRequested=new ye$3;config=G$1({});sourceGroups=G$1([]);query=G$1(``);itemTemplate=G$1(void 0);activated=new ye$3;revealItemId=G$1(void 0);groups=W(()=>{this.i18n?.version?.();let t=e=>e.filter(n=>n.visible&&!n.data?.hidden).map(n=>s$3(r({},n),{label:n.data?.label===void 0?n.label:this.resolveNav(n.data.label),data:s$3(r({},n.data),{keywords:n.data?.keywords?.map(a=>this.resolveNav(a))}),children:t(n.children??[])}));return this.sourceGroups().map(e=>s$3(r({},e),{items:t(e.items)}))});activeItem=W(()=>(this.activeRoute(),this.findActiveItem(this.groups().flatMap(t=>t.items))));activeIds=W(()=>{let t=this.activeItem();return new Set(t?At(this.groups(),t.id):[])});searchResult=W(()=>Pn$1(this.groups(),this.query()));currentGroup=W(()=>{let t=this.path()[0];return this.groups().find(e=>e.id===this.section()||e.items.some(n=>n.id===t))});trail=W(()=>{let t=[],e=this.currentGroup()?.items??[];for(let n of this.path()){let a=e.find(o=>o.id===n&&!o.data?.disabled);if(!a)break;t.push(a),e=a.children??[]}return t});parent=W(()=>this.trail().at(-1));hasLevel=W(()=>!!this.parent()||!!(this.section()&&this.currentGroup()));levelItems=W(()=>this.parent()?.children??(this.section()?this.currentGroup()?.items:[])??[]);levelKey=W(()=>JSON.stringify([this.section(),this.trail().map(t=>t.id)]));breadcrumbs=W(()=>{if(!this.parent())return[];let t=this.currentGroup(),e=this.trail(),n=this.section(),a=e.slice(0,-1).map((o,r)=>({label:o.label,path:e.slice(0,r+1).map(c=>c.id),section:n}));return t?.title?[{label:t.title,path:[],section:n},...a]:a});text=W(()=>{this.i18n?.version?.();let t=this.config();return{ariaLabel:rJ(t.ariaLabel??$.ariaLabel,this.i18n),searchPlaceholder:rJ(t.searchPlaceholder??$.searchPlaceholder,this.i18n),searchLabel:rJ(t.searchLabel??$.searchLabel,this.i18n),clearSearchLabel:rJ(t.clearSearchLabel??$.clearSearchLabel,this.i18n),emptyText:rJ(t.emptyText??$.emptyText,this.i18n),openLabel:rJ(t.openLabel??$.openLabel,this.i18n),closeLabel:rJ(t.closeLabel??$.closeLabel,this.i18n),collapseLabel:rJ(t.collapseLabel??$.collapseLabel,this.i18n),expandLabel:rJ(t.expandLabel??$.expandLabel,this.i18n),submenuLabel:rJ(t.submenuLabel??$.submenuLabel,this.i18n),backLabel:rJ(t.backLabel??$.backLabel,this.i18n),pathLabel:rJ(t.pathLabel??$.pathLabel,this.i18n),resultLabel:rJ(t.resultLabel??$.resultLabel,this.i18n)}});searchSelectionId;constructor(){b(he$2).onDestroy(()=>{this.activated.complete(),this.expansionRequested.complete()})}isCurrent(t){return this.activeRoute(),!t.data?.disabled&&this.router.isActive(t.route,wn$1)}search(t){let e=!!this.query().trim(),n=!!t.trim();e&&!n&&this.revealSearchSelection(),(!e||!n)&&(this.searchSelectionId=void 0),n&&this.revealItemId.set(void 0),this.query.set(t)}enter(t){if(t.data?.disabled||!t.children?.length)return;this.backward.set(!1),this.revealItemId.set(void 0),this.searchSelectionId=void 0,this.query.set(``);let e=At(this.groups(),t.id);this.groups().find(a=>a.items.some(o=>o.id===e[0]))?.id!==this.section()&&this.section.set(void 0),this.path.set(e)}enterSection(t){this.backward.set(!1),this.revealItemId.set(void 0),this.section.set(t.id),this.path.set([])}back(){this.backward.set(!0),this.revealItemId.set(void 0);let t=this.trail().map(e=>e.id);t.length?this.path.set(t.slice(0,-1)):this.section.set(void 0)}navigateLevel(t){let e=this.trail()[t.path.length]?.id;this.backward.set(!0),this.revealItemId.set(e),this.section.set(t.section),this.path.set(t.path)}select(t){t.data?.disabled||(this.query().trim()&&(this.searchSelectionId=t.id),this.activated.next(t))}revealSearchSelection(){let t=this.searchSelectionId;if(!t||!this.activeIds().has(t))return;let e=At(this.groups(),t);e.length&&(this.backward.set(!1),this.section.set(void 0),this.path.set(e.slice(0,-1)),this.revealItemId.set(t))}findActiveItem(t){let e;for(let n of t){let a=this.findActiveItem(n.children??[]),o=!n.data?.disabled&&this.router.isActive(n.route,Kt)?n:void 0,r=a&&(!o||this.routeSpecificity(a)>=this.routeSpecificity(o))?a:o;r&&(!e||this.routeSpecificity(r)>this.routeSpecificity(e))&&(e=r)}return e}routeSpecificity(t){return t.route.split(/[?#]/)[0].length}resolveNav(t){return rJ(typeof t==`function`?t({snapshot:void 0}):t,this.i18n)}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac})};var Yn$1=(i,t,e)=>({$implicit:i,active:t,collapsed:e});var kn$1=()=>({});function Zn$1(i,t){if(i&1&&Zs(0,7),i&2){let e=Zo(2);wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,jA(2,Yn$1,e.item(),e.active(),e.compact()))}}function Jn$1(i,t){if(i&1&&Zs(0,8),i&2){Zo(2);let e=KT(4);wo(`ngTemplateOutlet`,e)}}function ei(i,t){if(i&1&&pd(0,`bx-breadcrumb-trail`,9),i&2){let e=Zo(2);wo(`items`,e.contextItems())(`config`,e.navigationStateService.config().breadcrumbConfig??NA(5,kn$1))(`currentLast`,!1)(`interactive`,!1)(`ariaLabel`,e.navigationStateService.text().pathLabel)}}function ti(i,t){if(i&1&&(vo$1(0,`small`,10),yA(1),Ko()),i&2){let e=Zo(2);nd(),bk(e.context())}}function ni(i,t){if(i&1){let e=wb();vo$1(0,`div`,4)(1,`a`,5),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.select(a))})(`keydown`,function(a){ml(e);let o=Zo();return bl(o.openOnArrow(a))}),vo$1(2,`span`,6),dd(3,Zn$1,1,6,`ng-container`,7)(4,Jn$1,1,1,`ng-container`,8),Ko(),dd(5,ei,1,6,`bx-breadcrumb-trail`,9)(6,ti,2,1,`small`,10),Ko()()}if(i&2){let e,n=Zo();nr$1(`is-disabled`,n.item().data?.disabled),nd(),nr$1(`is-active`,n.active())(`has-context`,n.hasContext())(`is-ancestor`,n.ancestor()),wo(`routerLink`,n.item().data?.disabled?null:n.item().route)(`bxTooltip`,n.compact()?n.item().label:``)(`placement`,n.side()),ko(`aria-current`,n.current()?`page`:null)(`aria-disabled`,n.item().data?.disabled||null)(`tabindex`,n.item().data?.disabled?-1:0)(`aria-label`,n.compact()?n.item().label:null),nd(2),ud((e=n.navigationStateService.itemTemplate())?3:4,e),nd(2),ud(n.contextItems().length?5:n.context()?6:-1)}}function ii(i,t){if(i&1&&Zs(0,8),i&2){Zo(2);let e=KT(4);wo(`ngTemplateOutlet`,e)}}function ai(i,t){if(i&1&&pd(0,`bx-icon`,12),i&2){let e=Zo(2);wo(`name`,e.horizontal()?e.expanded()?`chevron-up`:`chevron-down`:e.side()===`right`?`chevron-right`:`chevron-left`)}}function oi(i,t){if(i&1){let e=wb();vo$1(0,`button`,11),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.expand(a))})(`keydown`,function(a){ml(e);let o=Zo();return bl(o.openOnArrow(a))}),dd(1,ii,1,1,`ng-container`,8)(2,ai,1,1,`bx-icon`,12),Ko()}if(i&2){let e=Zo();nr$1(`bx-nav-link`,e.compact())(`is-active`,e.compact()&&e.active()),wo(`disabled`,e.item().data?.disabled)(`bxTooltip`,e.compact()?e.item().label:``)(`placement`,e.side()),ko(`aria-label`,e.navigationStateService.text().submenuLabel+`: `+e.item().label)(`aria-expanded`,e.expanded())(`aria-haspopup`,e.horizontal()?`dialog`:null)(`aria-controls`,e.expanded()?e.navigationStateService.levelId:null),nd(),ud(e.compact()?1:2)}}function ri(i,t){if(i&1&&pd(0,`bx-icon`,13),i&2){let e=Zo(2);wo(`name`,e.item().icon?.name??e.item().data?.icon?.name??`circle`)(`contentTemplate`,e.item().icon?.template??e.item().data?.icon?.template)(`size`,e.item().icon?.size??e.item().data?.icon?.size??`20`)(`color`,e.item().icon?.color??e.item().data?.icon?.color)(`bgColor`,e.item().icon?.bgColor??e.item().data?.icon?.bgColor)(`strokeWidth`,e.item().icon?.strokeWidth??e.item().data?.icon?.strokeWidth)}}function si(i,t){if(i&1&&pd(0,`bx-tag`,15),i&2){let e=t.$implicit;wo(`opaque`,!0)(`text`,e.text)(`config`,e.config??NA(4,kn$1))(`focusable`,!1)}}function li(i,t){if(i&1&&pd(0,`bx-icon`,16),i&2){let e=t;wo(`name`,e.name)(`contentTemplate`,e.template)(`size`,e.size??`16`)(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function ci(i,t){if(i&1&&(vo$1(0,`span`,14),yA(1),Ko(),gb(2,si,1,5,`bx-tag`,15,VT),dd(4,li,1,6,`bx-icon`,16)),i&2){let e,n=Zo(2);nd(),bk(n.item().label),nd(),vb(n.item().data?.tags),nd(2),ud((e=n.item().data?.endIcon)?4:-1,e)}}function di(i,t){if(i&1&&(dd(0,ri,1,6,`bx-icon`,13),dd(1,ci,5,2)),i&2){let e=Zo();ud(e.compact()||e.navigationStateService.config().showItemIcons!==!1?0:-1),nd(),ud(e.compact()?-1:1)}}var Re=class i{navigationStateService=b(ne);active=W(()=>{if(this.compact()){let t=this.navigationStateService.trail()[0];return t?t.id===this.item().id:!this.navigationStateService.hasLevel()&&this.navigationStateService.activeIds().has(this.item().id)}return this.navigationStateService.activeItem()?.id===this.item().id});ancestor=W(()=>this.horizontal()&&!this.active()&&this.navigationStateService.activeIds().has(this.item().id));current=W(()=>this.navigationStateService.isCurrent(this.item()));leadingIconSize=W(()=>Number(this.item().icon?.size??this.item().data?.icon?.size??20));hasContext=W(()=>!!this.context()||this.contextItems().length>0);side=W(()=>this.navigationStateService.config().side===`right`?`left`:`right`);expanded=W(()=>!this.compact()&&(this.navigationStateService.inlineLevels()||this.navigationStateService.submenuVisible())&&this.navigationStateService.trail().some(t=>t.id===this.item().id));item=J$1.required();compact=J$1(!1);horizontal=J$1(!1);inLevel=J$1(!1);searchResult=J$1(!1);context=J$1(``);contextItems=J$1([]);select(t){t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||this.navigationStateService.select(this.item())}expand(t){t.preventDefault(),t.stopPropagation(),!this.item().data?.disabled&&this.navigationStateService.expansionRequested.next({item:this.item(),origin:t.currentTarget,keyboard:t instanceof KeyboardEvent||t.detail===0,inLevel:this.inLevel()})}openOnArrow(t){t.key===(this.horizontal()?`ArrowDown`:this.side()===`right`?`ArrowRight`:`ArrowLeft`)&&this.item().children?.length&&this.expand(t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-navigation-item`]],hostAttrs:[`role`,`none`],hostVars:2,hostBindings:function(e,n){e&2&&Ia$1(`--%NS%bx-nav-item-icon-size`,n.leadingIconSize(),`px`)},inputs:{item:[1,`item`],compact:[1,`compact`],horizontal:[1,`horizontal`],inLevel:[1,`inLevel`],searchResult:[1,`searchResult`],context:[1,`context`],contextItems:[1,`contextItems`]},decls:5,vars:11,consts:[[`label`,``],[`role`,`none`,1,`bx-nav-row`],[1,`bx-nav-item-body`,3,`is-disabled`],[`type`,`button`,`role`,`menuitem`,1,`bx-nav-disclosure`,3,`bx-nav-link`,`is-active`,`disabled`,`bxTooltip`,`placement`],[1,`bx-nav-item-body`],[`role`,`menuitem`,1,`bx-nav-link`,3,`click`,`keydown`,`routerLink`,`bxTooltip`,`placement`],[1,`bx-nav-presentation`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`ngTemplateOutlet`],[1,`bx-nav-result-path`,3,`items`,`config`,`currentLast`,`interactive`,`ariaLabel`],[1,`bx-nav-result-path`],[`type`,`button`,`role`,`menuitem`,1,`bx-nav-disclosure`,3,`click`,`keydown`,`disabled`,`bxTooltip`,`placement`],[`size`,`16`,1,`bx-nav-disclosure-icon`,3,`name`],[1,`bx-nav-icon`,3,`name`,`contentTemplate`,`size`,`color`,`bgColor`,`strokeWidth`],[1,`bx-nav-label`],[`size`,`small`,3,`opaque`,`text`,`config`,`focusable`],[3,`name`,`contentTemplate`,`size`,`color`,`bgColor`,`strokeWidth`]],template:function(e,n){e&1&&(vo$1(0,`div`,1),dd(1,ni,7,17,`div`,2),dd(2,oi,3,12,`button`,3),Ko(),ld(3,di,2,2,`ng-template`,null,0,zA)),e&2&&(nr$1(`is-compact`,n.compact())(`is-horizontal`,n.horizontal())(`is-search-result`,n.searchResult())(`is-disabled`,n.item().data?.disabled),ko(`data-nav-id`,n.item().id),nd(),ud(n.compact()&&n.item().children?.length?-1:1),nd(),ud(n.item().children?.length?2:-1))},dependencies:[La$1,$i$1,aD,js,Pt,nr],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-width: 0;
}
.bx-nav-row[_ngcontent-%COMP%] {
  display: flex;
  position: relative;
  align-items: stretch;
  gap: var(--%NS%bx-space-1, 0.25rem);
  color: var(--%NS%bx-text-primary);
}
.bx-nav-row.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.5;
}
.bx-nav-link[_ngcontent-%COMP%], 
.bx-nav-disclosure[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-nav-item-radius, var(--%NS%bx-side-nav-item-radius, var(--%NS%bx-rounded-md, 0.5rem)));
  background: var(--%NS%bx-nav-item-background, var(--%NS%bx-side-nav-item-background, transparent));
  color: var(--%NS%bx-text-primary);
}
.bx-nav-link[_ngcontent-%COMP%]:not(.is-disabled, :disabled, [aria-disabled=true]):is(:hover, :focus-visible), 
.bx-nav-disclosure[_ngcontent-%COMP%]:not(.is-disabled, :disabled, [aria-disabled=true]):is(:hover, :focus-visible) {
  background: var(--%NS%bx-nav-item-hover-background, var(--%NS%bx-side-nav-item-hover-background, var(--%NS%bx-accent-subtle)));
  color: var(--%NS%bx-text-accent);
}
.bx-nav-link.is-active[_ngcontent-%COMP%]:not(.is-disabled), 
.bx-nav-disclosure.is-active[_ngcontent-%COMP%]:not(.is-disabled) {
  background: var(--%NS%bx-nav-item-active-background, var(--%NS%bx-side-nav-item-active-background, var(--%NS%bx-accent-subtle)));
  border-color: var(--%NS%bx-border-accent);
  color: var(--%NS%bx-text-accent);
}
.bx-nav-link[_ngcontent-%COMP%]:has(:focus-visible), 
.bx-nav-link[_ngcontent-%COMP%]:focus-visible, 
.bx-nav-disclosure[_ngcontent-%COMP%]:has(:focus-visible), 
.bx-nav-disclosure[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
@media (forced-colors: active) {
  .bx-nav-link.is-active[_ngcontent-%COMP%], 
   .bx-nav-disclosure.is-active[_ngcontent-%COMP%] {
    border-color: Highlight;
  }
}
.bx-nav-link[_ngcontent-%COMP%], 
.bx-nav-disclosure[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-height: 2.75rem;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-nav-item-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  font: inherit;
  font-size: 0.875rem;
  text-align: start;
  text-decoration: none;
  cursor: pointer;
  box-sizing: border-box;
}
.bx-nav-link[aria-disabled=true][_ngcontent-%COMP%], 
.bx-nav-link[_ngcontent-%COMP%]:disabled, 
.bx-nav-disclosure[aria-disabled=true][_ngcontent-%COMP%], 
.bx-nav-disclosure[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-nav-link[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  padding-inline-end: var(--%NS%bx-nav-item-padding-inline-end, max(var(--%NS%bx-nav-item-padding-inline, var(--%NS%bx-space-3, 0.75rem)), var(--%NS%bx-space-3, 0.75rem)));
}
.bx-nav-link.is-ancestor[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
}
.bx-nav-row[_ngcontent-%COMP%]:not(.is-compact)   .bx-nav-link[_ngcontent-%COMP%]:has(.bx-nav-presentation > bx-icon:first-child) {
  padding-inline-end: var(--%NS%bx-nav-item-padding-inline-end, max(var(--%NS%bx-nav-item-padding-inline, var(--%NS%bx-space-3, 0.75rem)), (var(--%NS%bx-nav-icon-column-size, 0px) - var(--%NS%bx-nav-item-icon-size, 20px)) / 2));
}
.bx-nav-presentation[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}
.bx-nav-presentation[_ngcontent-%COMP%]:not(:has(> bx-icon:first-child)) {
  padding-inline-start: var(--%NS%bx-nav-iconless-padding-inline, 0);
}
.bx-nav-item-body[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  min-inline-size: 0;
}
.bx-nav-link.has-context[_ngcontent-%COMP%] {
  flex-direction: column;
  align-items: stretch;
  gap: var(--%NS%bx-space-1, 0.25rem);
}
.bx-nav-label[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.bx-nav-label[_ngcontent-%COMP%], 
.bx-nav-disclosure-icon[_ngcontent-%COMP%] {
  opacity: var(--%NS%bx-side-nav-label-opacity, 1);
  transition-property: opacity;
  transition-duration: calc(var(--%NS%bx-side-nav-label-transition-duration, 0ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease-out;
}
.bx-nav-icon[_ngcontent-%COMP%] {
  flex: none;
  justify-content: center;
  inline-size: var(--%NS%bx-nav-icon-column-size, auto);
}
.bx-nav-disclosure[_ngcontent-%COMP%] {
  flex: none;
  min-width: 2.75rem;
  justify-content: center;
  padding-inline: var(--%NS%bx-space-2, 0.5rem);
}
.is-compact[_ngcontent-%COMP%] {
  justify-content: var(--%NS%bx-nav-compact-justify, center);
}
.is-compact[_ngcontent-%COMP%]   .bx-nav-presentation[_ngcontent-%COMP%] {
  justify-content: var(--%NS%bx-nav-compact-justify, center);
}
.is-compact[_ngcontent-%COMP%]   .bx-nav-link[_ngcontent-%COMP%] {
  flex: 1;
  justify-content: var(--%NS%bx-nav-compact-justify, center);
  min-width: 0;
  padding-inline: 0;
}
.bx-nav-result-path[_ngcontent-%COMP%] {
  --%NS%bx-breadcrumb-gap: var(--%NS%bx-space-1, 0.25rem);
  --%NS%bx-breadcrumb-action-padding: 0;
  display: block;
  min-inline-size: 0;
  max-inline-size: 100%;
  box-sizing: border-box;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  line-height: 1.4;
  font-weight: normal;
}
.is-search-result[_ngcontent-%COMP%]   .bx-nav-presentation[_ngcontent-%COMP%] {
  padding-inline-start: 0;
}
.is-search-result[_ngcontent-%COMP%]   .bx-nav-item-body[_ngcontent-%COMP%]:not(:has(.bx-nav-presentation > bx-icon:first-child)) {
  --%NS%bx-nav-iconless-padding-inline: 0;
  --%NS%bx-nav-item-padding-inline: var(--%NS%bx-space-3, 0.75rem);
}
.is-search-result[_ngcontent-%COMP%]   .bx-nav-item-body[_ngcontent-%COMP%]:has(.bx-nav-presentation > bx-icon:first-child)   .bx-nav-result-path[_ngcontent-%COMP%] {
  padding-inline-start: calc(var(--%NS%bx-nav-icon-column-size, 20px) + var(--%NS%bx-space-2, 0.5rem));
}
@media (forced-colors: active) {
  .bx-nav-link.is-active[_ngcontent-%COMP%] {
    text-decoration: underline;
  }
}
.is-horizontal[_ngcontent-%COMP%]   .bx-nav-link[_ngcontent-%COMP%], 
.is-horizontal[_ngcontent-%COMP%]   .bx-nav-disclosure[_ngcontent-%COMP%] {
  min-height: 2.5rem;
}
.is-horizontal[_ngcontent-%COMP%]   .bx-nav-label[_ngcontent-%COMP%] {
  white-space: nowrap;
}`]})};var pi=[`scroll`];var mi=()=>({});var ui=(i,t)=>t.id;function vi(i,t){if(i&1){let e=wb();vo$1(0,`bx-breadcrumb-trail`,13),vr(`selected`,function(a){ml(e);let o=Zo();return bl(o.requestLevel(o.navigationStateService.breadcrumbs()[a.index],a.event))}),Ko()}if(i&2){let e=Zo();wo(`items`,e.breadcrumbItems())(`config`,e.navigationStateService.config().breadcrumbConfig??NA(6,mi))(`currentLast`,!1)(`compact`,!0)(`menuParent`,e.menuParent())(`ariaLabel`,e.navigationStateService.text().pathLabel)}}function gi(i,t){if(i&1){let e=wb();vo$1(0,`a`,14,1),FA(2,`bxTruncatedText`),vr(`click`,function(){let a=ml(e),o=Zo();return bl(o.navigationStateService.select(a))}),yA(3),Ko()}if(i&2){let e=t,n=KT(1),a=Zo();wo(`bxTooltip`,HA(2,4,e.label,n.truncated()))(`routerLink`,e.route),ko(`aria-current`,a.navigationStateService.isCurrent(e)?`page`:null),nd(3),bk(e.label)}}function bi(i,t){if(i&1&&(vo$1(0,`strong`,10,2),FA(2,`bxTruncatedText`),yA(3),Ko()),i&2){let e=KT(1),n=Zo();wo(`bxTooltip`,HA(2,2,n.navigationStateService.currentGroup()?.title,e.truncated())),nd(3),bk(n.navigationStateService.currentGroup()?.title)}}function fi(i,t){if(i&1&&pd(0,`bx-navigation-item`,16),i&2){let e=t.$implicit;wo(`item`,e)(`inLevel`,!0)}}function xi(i,t){if(i&1&&(vo$1(0,`p`,17),yA(1),Ko()),i&2){let e=Zo(2);nd(),bk(e.navigationStateService.text().emptyText)}}function hi(i,t){if(i&1){let e=wb();vo$1(0,`div`,15),vr(`keydown`,function(a){ml(e);let o=Zo();return bl(o.menuKey(a))}),gb(1,fi,1,2,`bx-navigation-item`,16,ui,!1,xi,2,1,`p`,17),Ko()}if(i&2){let e=t.$implicit,n=Zo();nr$1(`is-animated`,n.animated())(`is-backward`,n.navigationStateService.backward()),wo(`id`,n.navigationStateService.levelId),ko(`aria-label`,n.navigationStateService.parent()?.label??n.navigationStateService.currentGroup()?.title)(`data-nav-level-key`,e),nd(),vb(n.navigationStateService.levelItems())}}var De=class i{bxA11yService=b(Vr);navigationStateService=b(ne);frames=W(()=>[this.navigationStateService.levelKey()]);animated=W(()=>!this.bxA11yService.isReducedMotion());breadcrumbItems=W(()=>this.navigationStateService.breadcrumbs().map(t=>({label:t.label,action:!0})));menuParent=J$1(void 0);back=Uk();navigate=Uk();scrollElement=Fz(`scroll`,{read:we$2});requestBack(t){this.back.emit(t)}requestLevel(t,e){this.navigate.emit({breadcrumb:t,keyboard:e.detail===0})}levelKey(t){if(t.defaultPrevented)return;let e=this.navigationStateService.config().side===`right`?`ArrowRight`:`ArrowLeft`;(t.key===`Escape`||t.key===e)&&this.back.emit(t)}menuKey(t){let e=t.target?.closest(`[role="menu"]`);e&&il(t,e)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-navigation-level`]],viewQuery:function(e,n){e&1&&ok(n.scrollElement,pi,5,we$2),e&2&&Eb()},inputs:{menuParent:[1,`menuParent`]},outputs:{back:`back`,navigate:`navigate`},decls:12,vars:5,consts:[[`scroll`,``],[`parentText`,`bxTruncate`],[`sectionText`,`bxTruncate`],[`tabindex`,`-1`,1,`bx-nav-level`,3,`keydown`],[1,`bx-nav-level-header`],[`bx-button`,``,`variant`,`icon`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-back`,3,`click`],[`size`,`16`,3,`name`],[1,`bx-nav-level-heading`],[1,`bx-nav-path`,3,`items`,`config`,`currentLast`,`compact`,`menuParent`,`ariaLabel`],[`bxTruncate`,``,`bxTooltipTouch`,`longpress`,1,`bx-nav-parent-link`,3,`bxTooltip`,`routerLink`],[`bxTruncate`,``,`bxTooltipTouch`,`longpress`,1,`bx-nav-parent-link`,3,`bxTooltip`],[`data-bx-nav-scroll`,``,1,`bx-nav-scroll`,3,`id`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-nav-items`,`bx-nav-level-items`,3,`id`,`is-animated`,`is-backward`],[1,`bx-nav-path`,3,`selected`,`items`,`config`,`currentLast`,`compact`,`menuParent`,`ariaLabel`],[`bxTruncate`,``,`bxTooltipTouch`,`longpress`,1,`bx-nav-parent-link`,3,`click`,`bxTooltip`,`routerLink`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-nav-items`,`bx-nav-level-items`,3,`keydown`,`id`],[3,`item`,`inLevel`],[`role`,`status`,1,`bx-nav-empty`]],template:function(e,n){if(e&1&&(vo$1(0,`div`,3),vr(`keydown`,function(o){return n.levelKey(o)}),vo$1(1,`div`,4)(2,`button`,5),vr(`click`,function(o){return n.requestBack(o)}),pd(3,`bx-icon`,6),Ko(),vo$1(4,`div`,7),dd(5,vi,1,7,`bx-breadcrumb-trail`,8),dd(6,gi,4,7,`a`,9)(7,bi,4,5,`strong`,10),Ko()(),vo$1(8,`div`,11,0),gb(10,hi,4,8,`div`,12,HT),Ko()()),e&2){let a;nd(2),ko(`aria-label`,n.navigationStateService.text().backLabel),nd(),wo(`name`,n.navigationStateService.config().side===`right`?`arrow-right`:`arrow-left`),nd(2),ud(n.navigationStateService.breadcrumbs().length?5:-1),nd(),ud((a=n.navigationStateService.parent())?6:7,a),nd(2),wo(`id`,n.navigationStateService.levelId+`-scroll`),nd(2),vb(n.frames())}},dependencies:[$i$1,_e$3,aD,Re,nr,Pt,ct,on],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  max-height: inherit;
}
.bx-nav-scroll[_ngcontent-%COMP%] {
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden auto;
  scrollbar-gutter: var(--%NS%bx-nav-scrollbar-gutter, stable);
  overscroll-behavior: contain;
  padding: var(--%NS%bx-space-2, 0.5rem);
  scroll-behavior: auto;
}
.bx-nav-items[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-nav-item-gap, var(--%NS%bx-side-nav-item-gap, var(--%NS%bx-space-2, 0.5rem)));
}
.bx-nav-empty[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  padding: var(--%NS%bx-space-3, 0.75rem);
}
.bx-nav-level[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  max-height: inherit;
}
.bx-nav-level-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex: none;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding-block: var(--%NS%bx-nav-level-header-padding-block, var(--%NS%bx-space-2, 0.5rem));
  padding-inline: var(--%NS%bx-nav-level-header-padding-inline, var(--%NS%bx-space-2, 0.5rem));
  border-block-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
}
.bx-nav-level-heading[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--%NS%bx-nav-level-heading-gap, var(--%NS%bx-space-1, 0.25rem));
  flex: 1;
  min-width: 0;
  block-size: calc(var(--%NS%bx-nav-level-line-size, var(--%NS%bx-space-6, 1.5rem)) * 2 + var(--%NS%bx-nav-level-heading-gap, var(--%NS%bx-space-1, 0.25rem)));
}
.bx-nav-path[_ngcontent-%COMP%] {
  --%NS%bx-breadcrumb-gap: var(--%NS%bx-space-1, 0.25rem);
  flex: none;
  block-size: var(--%NS%bx-nav-level-line-size, var(--%NS%bx-space-6, 1.5rem));
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  line-height: var(--%NS%bx-nav-level-line-size, var(--%NS%bx-space-6, 1.5rem));
}
.bx-nav-parent-link[_ngcontent-%COMP%] {
  flex: none;
  min-inline-size: 0;
  color: var(--%NS%bx-text-primary);
  font-weight: 600;
  font-size: 0.875rem;
  line-height: var(--%NS%bx-nav-level-line-size, var(--%NS%bx-space-6, 1.5rem));
  text-decoration: none;
}
.bx-nav-parent-link[_ngcontent-%COMP%]:any-link:hover {
  text-decoration: underline;
}
.bx-nav-parent-link[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.bx-nav-back[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
  flex: none;
  inline-size: var(--%NS%bx-space-10, 2.5rem);
  block-size: var(--%NS%bx-space-10, 2.5rem);
  padding: 0;
}
.bx-nav-level-items.is-animated[_ngcontent-%COMP%] {
  --%NS%bx-nav-level-offset: var(--%NS%bx-space-4, 1rem);
  animation: _ngcontent-%COMP%_bx-nav-level-enter 120ms linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.bx-nav-level-items.is-animated.is-backward[_ngcontent-%COMP%] {
  --%NS%bx-nav-level-offset: -var(--%NS%bx-space-4, 1rem);
}
.bx-nav-level-items.is-animated[_ngcontent-%COMP%]:dir(rtl) {
  --%NS%bx-nav-level-offset: -var(--%NS%bx-space-4, 1rem);
}
.bx-nav-level-items.is-animated[_ngcontent-%COMP%]:dir(rtl).is-backward {
  --%NS%bx-nav-level-offset: var(--%NS%bx-space-4, 1rem);
}
@keyframes _ngcontent-%COMP%_bx-nav-level-enter {
  from {
    transform: translateX(var(--%NS%bx-nav-level-offset));
  }
  to {
    transform: translateX(0);
  }
}`]})};var En$1=s$3(r({},$),{position:`fixed`,width:`17rem`,collapsedWidth:`4.5rem`,collapsible:!0,collapsed:!1,mobileBreakpoint:`lg`,showMobileTrigger:!0});function fe(i){return Object.fromEntries(Object.entries(i??{}).filter(([,t])=>t!==void 0))}var ze$1=class i{document=b(U);focusMonitor=b(hg);navigationStateService=b(ne);positions=/* @__PURE__ */ new Map;rootScrollId=`bx-navigation-root-${aZ()}`;remember(t){let e=t?.closest(`[data-bx-nav-scroll]`)??this.activeScroller();if(!e)return;let n=t??this.document.activeElement,a=n?.closest(`[data-nav-id]`),o=n?.closest(`[data-section-id]`);this.positions.set(this.positionKey(e),{scrollTop:e.scrollTop,itemId:a?.getAttribute(`data-nav-id`)??void 0,sectionId:o?.getAttribute(`data-section-id`)??void 0,disclosure:!!n?.closest(`.bx-nav-disclosure`)||!!a&&!n?.closest(`.bx-nav-link`)})}restore(t,e,n){let a=this.activeScroller();if(!a)return;let o=t?this.positions.get(this.positionKey(a)):void 0;a.scrollTop=o?.scrollTop??0;let r=this.navigationStateService.activeItem()?.id,c=this.navigationStateService.query().trim()?void 0:this.navigationStateService.revealItemId()??(n&&!o?r:void 0),d=Array.from(a.querySelectorAll(`[data-nav-id]`)),u=c?d.find(M=>M.getAttribute(`data-nav-id`)===c):void 0;if(u){let M=a.getBoundingClientRect(),N=u.getBoundingClientRect(),I=M.top+a.clientTop,X=I+a.clientHeight;N.top<I?a.scrollTop+=N.top-I:N.bottom>X&&(a.scrollTop+=Math.min(N.top-I,N.bottom-X)),a.clientHeight>0&&(this.positions.set(this.positionKey(a),{scrollTop:a.scrollTop,itemId:c,disclosure:!1}),this.navigationStateService.revealItemId.set(void 0))}if(!n)return;let x=u??d.find(M=>M.getAttribute(`data-nav-id`)===o?.itemId),_=Array.from(a.querySelectorAll(`[data-section-id]`)).find(M=>M.getAttribute(`data-section-id`)===o?.sectionId),w=x?.querySelector(!u&&o?.disclosure?`.bx-nav-disclosure`:`.bx-nav-link`)??_??a.querySelector(`[role="menuitem"]:not(:disabled, [aria-disabled="true"])`)??a.closest(`.bx-nav-level`)?.querySelector(`.bx-nav-back`);w&&this.focusMonitor.focusVia(w,e?`keyboard`:`program`,{preventScroll:!0})}activeScroller(){return(!this.navigationStateService.query().trim()&&this.navigationStateService.hasLevel()?this.document.getElementById(`${this.navigationStateService.levelId}-scroll`):null)??this.document.getElementById(this.rootScrollId)??void 0}positionKey(t){return this.navigationStateService.query().trim()?`search:${this.navigationStateService.query()}`:t.id===this.rootScrollId?JSON.stringify([void 0,[]]):t.querySelector(`[data-nav-level-key]`)?.getAttribute(`data-nav-level-key`)??this.navigationStateService.levelKey()}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac})};var yi=[`mobileToggle`];var _i=[`panel`];var Ni=[`headerContent`];var Ci=[`footerContent`];var Mi=[`rootScroll`];var Ii=()=>[];var Ti=(i,t)=>t.item.id;var Ln$1=(i,t)=>t.id;function wi(i,t){if(i&1){let e=wb();vo$1(0,`button`,17,1),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.toggle(a))}),pd(2,`bx-icon`,18),Ko()}if(i&2){let e=Zo();nr$1(`is-open`,e.mobileOpen()),ko(`aria-label`,e.navigationStateService.text().openLabel)(`aria-hidden`,e.mobileOpen()?!0:null)(`inert`,e.mobileOpen()?``:null)(`aria-expanded`,e.mobileOpen())(`aria-controls`,e.id)}}function Oi(i,t){if(i&1){let e=wb();vo$1(0,`bx-modal-backdrop`,19),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.closeFromControl(a))}),Ko()}if(i&2){let e=Zo();wo(`isOpen`,!0)(`label`,e.navigationStateService.text().closeLabel)(`tabIndex`,-1)}}function Pi(i,t){if(i&1&&(vo$1(0,`div`,10,2),Zs(2,20),Ko()),i&2){let e=Zo();nd(2),wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.slotContext())}}function ki(i,t){if(i&1&&(vo$1(0,`strong`),yA(1),Ko()),i&2){let e=Zo();Ia$1(`visibility`,e.isCollapsed()?`hidden`:null),nd(),bk(e.navigationStateService.text().ariaLabel)}}function Ei(i,t){if(i&1){let e=wb();vo$1(0,`button`,21),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.closeFromControl(a))}),pd(1,`bx-icon`,22),Ko()}if(i&2){let e=Zo();ko(`aria-label`,e.navigationStateService.text().closeLabel)}}function Li(i,t){if(i&1){let e=wb();vo$1(0,`div`,13)(1,`button`,23),vr(`click`,function(){ml(e);let a=Zo();return bl(a.expandSearch())}),pd(2,`bx-icon`,24),Ko(),vo$1(3,`bx-search-input`,25),DM(),vr(`ngModelChange`,function(a){ml(e);let o=Zo();return bl(o.search(a))}),Ko()()}if(i&2){let e=Zo();nd(),Ia$1(`visibility`,e.isCollapsed()?null:`hidden`),ko(`inert`,e.isCollapsed()?null:``)(`aria-hidden`,e.isCollapsed()?null:!0)(`aria-label`,e.navigationStateService.text().searchLabel),nd(2),Ia$1(`visibility`,e.isCollapsed()?`hidden`:null),wo(`compact`,!0)(`placeholder`,e.navigationStateService.text().searchPlaceholder)(`ariaLabel`,e.navigationStateService.text().searchLabel)(`clearLabel`,e.navigationStateService.text().clearSearchLabel)(`ngModel`,e.query()),ko(`inert`,e.isCollapsed()?``:null)(`aria-hidden`,e.isCollapsed()?!0:null),SM()}}function Ri(i,t){if(i&1){let e=wb();vo$1(0,`bx-navigation-level`,26),vr(`back`,function(a){ml(e);let o=Zo();return bl(o.back(a))})(`navigate`,function(a){ml(e);let o=Zo();return bl(o.navigateLevel(a))}),Ko()}}function Di(i,t){if(i&1&&pd(0,`bx-navigation-item`,29),i&2){let e=t.$implicit;wo(`item`,e.item)(`context`,e.context)(`contextItems`,e.breadcrumbs??NA(4,Ii))(`searchResult`,!0)}}function zi(i,t){if(i&1&&(vo$1(0,`p`,30),yA(1),Ko()),i&2){let e=Zo(3);nd(),bk(e.navigationStateService.text().emptyText)}}function Ai(i,t){if(i&1){let e=wb();vo$1(0,`div`,28),vr(`keydown`,function(a){ml(e);let o=Zo(2);return bl(o.menuKey(a))}),gb(1,Di,1,5,`bx-navigation-item`,29,Ti,!1,zi,2,1,`p`,30),Ko()}if(i&2){let e=Zo(2);ko(`aria-label`,e.navigationStateService.text().resultLabel),nd(),vb(e.navigationStateService.searchResult().entries)}}function Vi(i,t){if(i&1){let e=wb();vo$1(0,`button`,37),vr(`click`,function(a){ml(e);let o=Zo(2).$implicit,r=Zo(3);return bl(r.openSection(o,a))}),pd(1,`bx-icon`,38),Ko()}if(i&2){let e=Zo(2).$implicit,n=Zo(3);nr$1(`is-active`,n.sectionActive(e)),ko(`aria-label`,e.title)(`data-section-id`,e.id)(`aria-expanded`,!1),nd(),wo(`name`,e.icon?.name??`folder`)(`contentTemplate`,e.icon?.template)}}function Fi(i,t){if(i&1&&pd(0,`bx-icon`,38),i&2){let e=Zo(3).$implicit;wo(`name`,e.icon?.name??`folder`)(`contentTemplate`,e.icon?.template)}}function Bi(i,t){if(i&1){let e=wb();vo$1(0,`button`,39),vr(`click`,function(){ml(e);let a=Zo(2).$implicit,o=Zo(3);return bl(o.toggleSection(a))}),dd(1,Fi,1,2,`bx-icon`,38),vo$1(2,`span`),yA(3),Ko(),pd(4,`bx-icon`,40),Ko()}if(i&2){let e=Zo(2),n=e.$implicit,a=e.$index,o=Zo(3);nr$1(`is-active`,o.sectionActive(n)),ko(`aria-expanded`,!o.sectionCollapsed(n))(`aria-controls`,o.id+`-section-`+a),nd(),ud(o.resolvedConfig().showSectionIcons?1:-1),nd(2),bk(n.title),nd(),wo(`name`,o.sectionCollapsed(n)?`chevron-down`:`chevron-up`)}}function Hi(i,t){if(i&1&&pd(0,`bx-icon`,38),i&2){let e=Zo(3).$implicit;wo(`name`,e.icon?.name??`folder`)(`contentTemplate`,e.icon?.template)}}function Gi(i,t){if(i&1&&(vo$1(0,`h2`,41),dd(1,Hi,1,2,`bx-icon`,38),vo$1(2,`span`),yA(3),Ko()()),i&2){let e=Zo(2).$implicit,n=Zo(3);nr$1(`is-active`,n.sectionActive(e)),nd(),ud(n.resolvedConfig().showSectionIcons?1:-1),nd(2),bk(e.title)}}function ji(i,t){if(i&1&&dd(0,Vi,2,7,`button`,34)(1,Bi,5,7,`button`,35)(2,Gi,4,4,`h2`,36),i&2){let e=Zo().$implicit,n=Zo(3);ud(n.isCollapsed()?0:e.collapsible?1:2)}}function Wi(i,t){if(i&1&&pd(0,`bx-navigation-item`,33),i&2){let e=t.$implicit,n=Zo(4);wo(`item`,e)(`compact`,n.isCollapsed())}}function $i(i,t){if(i&1){let e=wb();vo$1(0,`section`,31),dd(1,ji,3,1),vo$1(2,`div`,32),vr(`keydown`,function(a){ml(e);let o=Zo(3);return bl(o.menuKey(a))}),gb(3,Wi,1,2,`bx-navigation-item`,33,Ln$1),Ko()()}if(i&2){let e=t.$implicit,n=t.$index,a=Zo(3);ko(`aria-label`,e.title||a.navigationStateService.text().ariaLabel),nd(),ud(e.title?1:-1),nd(),wo(`id`,a.id+`-section-`+n)(`hidden`,a.sectionCollapsed(e)),ko(`aria-label`,e.title||a.navigationStateService.text().ariaLabel),nd(),vb(e.items)}}function qi(i,t){if(i&1&&(vo$1(0,`p`,30),yA(1),Ko()),i&2){let e=Zo(3);nd(),bk(e.navigationStateService.text().emptyText)}}function Ki(i,t){if(i&1&&gb(0,$i,5,5,`section`,31,Ln$1,!1,qi,2,1,`p`,30),i&2){let e=Zo(2);vb(e.visibleGroups())}}function Ui(i,t){if(i&1&&(vo$1(0,`div`,14,3)(2,`nav`),dd(3,Ai,4,2,`div`,27)(4,Ki,3,1),Ko()()),i&2){let e=Zo();wo(`id`,e.navigationFocusService.rootScrollId),nd(2),ko(`aria-label`,e.navigationStateService.text().ariaLabel),nd(),ud(e.query().trim()?3:4)}}function Qi(i,t){if(i&1&&(vo$1(0,`div`,42,4),Zs(2,20),Ko()),i&2){let e=Zo(2);nd(2),wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.slotContext())}}function Xi(i,t){if(i&1){let e=wb();vo$1(0,`div`,43)(1,`button`,21),vr(`click`,function(){ml(e);let a=Zo(2);return bl(a.toggleCollapsed())}),pd(2,`bx-icon`,44),Ko()()}if(i&2){let e=Zo(2);nd(),ko(`aria-label`,e.isCollapsed()?e.navigationStateService.text().expandLabel:e.navigationStateService.text().collapseLabel)(`aria-expanded`,!e.isCollapsed()),nd(),wo(`name`,e.resolvedConfig().side===`left`!==e.isCollapsed()?`panel-left-close`:`panel-right-close`)}}function Yi(i,t){if(i&1&&(vo$1(0,`footer`,15),dd(1,Qi,3,2,`div`,42),dd(2,Xi,3,3,`div`,43),Ko()),i&2){let e,n=Zo();nd(),ud((e=n.footerTemplate())?1:-1,e),nd(),ud(!n.isMobile()&&n.resolvedConfig().collapsible?2:-1)}}function Zi(i,t){if(i&1&&yA(0),i&2){let e=Zo();hk(` `,e.navigationStateService.text().resultLabel,`: `,e.navigationStateService.searchResult().label,` `)}}var it=class i{document=b(U);router=b(dt$1);destroyRef=b(he$2);windowDimensionsService=b($d);navigationService=b(be);defaults=b(Le,{optional:!0});scrollLockService=b(qw);menuCascadeService=b(tr);bxA11yService=b(Vr);injector=b(ae$2);focusMonitor=b(hg);ngZone=b(le$3);navigationStateService=b(ne);navigationFocusService=b(ze$1);saved=G$1({sections:{}});temporarilyExpanded=wd(()=>(this.collapsedPreference(),!1));loadedKey=G$1(void 0);lockId=aZ();presentation=W(()=>`${this.isMobile()}:${this.resolvedConfig().position}:${this.resolvedConfig().side}`);collapsedPreference=W(()=>this.collapsed()??this.saved().collapsed??this.resolvedConfig().collapsed);toggleElement=Fz(`mobileToggle`,{read:we$2});panelElement=Fz(`panel`,{read:we$2});headerContent=Fz(`headerContent`,{read:we$2});footerContent=Fz(`footerContent`,{read:we$2});searchInput=Fz(an);rootScroll=Fz(`rootScroll`,{read:we$2});navigationLevel=Fz(De);focusTrap=Fz(sO);drawerAnimated=G$1(!1);expanding=G$1(!1);scrollbarGutter=G$1(0);id=`bx-side-nav-${this.lockId}`;headerTemplate=G$1(null);footerTemplate=G$1(null);reducedMotion=this.bxA11yService.isReducedMotion;visibleGroups=this.navigationStateService.groups;slotContext=W(()=>({$implicit:this.isCollapsed(),collapsed:this.isCollapsed(),mobile:this.isMobile()}));panelId=this.id;resolvedConfig=W(()=>s$3(r(r(r({},En$1),fe(this.defaults?.sideNav)),fe(this.config())),{breadcrumbConfig:r(r({},fe(this.defaults?.sideNav?.breadcrumbConfig)),fe(this.config().breadcrumbConfig))}));isMobile=W(()=>this.resolvedConfig().mobile??this.windowDimensionsService.dimensions().width<=this.windowDimensionsService.breakpoints[this.resolvedConfig().mobileBreakpoint]);isCollapsed=W(()=>!this.isMobile()&&!this.navigationStateService.query().trim()&&!(this.navigationStateService.hasLevel()&&this.temporarilyExpanded())&&this.collapsedPreference());query=this.navigationStateService.query.asReadonly();layout=W(()=>({side:this.resolvedConfig().side,offset:this.isMobile()?`0px`:this.isCollapsed()?this.resolvedConfig().collapsedWidth:this.resolvedConfig().width,collapsed:this.isCollapsed(),mobile:this.isMobile(),open:!this.isMobile()||this.mobileOpen()}));config=J$1({});groups=J$1(void 0);itemTemplate=J$1(void 0);collapsed=J$1(void 0);mobileOpen=Lz(!1);collapsedChange=Uk();itemSelected=Uk();layoutChange=Uk();restoreFocus;focusReturnOrigin=`program`;focusRevision=0;renderRevision=0;constructor(){Kk(n=>{let a=this.rootScroll()?.nativeElement??this.navigationLevel()?.scrollElement()?.nativeElement;a&&n(this.observeScrollbar(a))}),Kk(n=>{this.slotContext();let a=this.headerContent()?.nativeElement,o=this.footerContent()?.nativeElement;a?.parentElement&&n(this.observeSlotAlignment(a,a.parentElement)),o&&n(this.observeSlotAlignment(o,o))});let t,e;Ke(()=>{this.navigationStateService.config.set(this.resolvedConfig()),this.navigationStateService.sourceGroups.set(this.groups()??this.navigationService.menuTreeGroups()),this.navigationStateService.itemTemplate.set(this.itemTemplate())}),Ke(()=>{let n=this.resolvedConfig().persistenceKey;de$3(()=>{this.saved.set(this.readSavedState(n)),this.loadedKey.set(n)})}),Ke(()=>{let n=this.resolvedConfig().persistenceKey,a=this.loadedKey(),o=this.saved(),r=this.collapsed()??o.collapsed??this.resolvedConfig().collapsed;if(!(!n||a!==n||!this.document.defaultView))try{this.document.defaultView.localStorage.setItem(n,JSON.stringify({collapsed:r,sections:o.sections}))}catch{}}),Ke(n=>{let a=this.isCollapsed(),o=this.isMobile(),r=this.reducedMotion(),c=this.presentation(),d=t===!0&&e===c&&!a&&!o&&!r,u=this.document.defaultView;if(t=a,e=c,this.expanding.set(d&&!!u),!d||!u)return;let x,_=or(()=>{let w=this.resolveExpansionDelay();if(w===0){this.expanding.set(!1);return}x=u.setTimeout(()=>{this.destroyRef.destroyed||this.expanding.set(!1)},w)},{injector:this.injector});n(()=>{_.destroy(),x!==void 0&&u.clearTimeout(x)})}),Ke(n=>{!this.isMobile()||!this.mobileOpen()||this.resolvedConfig().position===`inline`||(de$3(()=>this.scrollLockService.disableScroll(this.lockId,{handleTouchInput:!1})),n(()=>this.scrollLockService.enableScroll(this.lockId)))}),Ke(n=>{let a=this.panelElement()?.nativeElement,o=this.document.defaultView;if(!a||!o||!this.isMobile()||!this.mobileOpen()||this.resolvedConfig().position===`inline`)return;let r=a.style.top,c=a.style.height;this.ngZone.runOutsideAngular(()=>{let d=()=>{a.style.top=`0px`,a.style.height=`${o.innerHeight}px`};d(),o.addEventListener(`resize`,d),o.addEventListener(`pageshow`,d),n(()=>{o.removeEventListener(`resize`,d),o.removeEventListener(`pageshow`,d),a.style.top=r,a.style.height=c})})}),Ke(n=>{if(!this.isMobile()||!this.mobileOpen())return;let a=or(()=>{if(!(this.destroyRef.destroyed||!this.isMobile()||!this.mobileOpen())){if(!this.query().trim()&&this.navigationStateService.hasLevel()){this.navigationFocusService.restore(!0,!1,!0);return}this.navigationStateService.revealItemId()&&this.navigationFocusService.restore(!0,!1,!1),this.focusTrap()?.focusTrap.focusInitialElement({preventScroll:!0})}},{injector:this.injector});n(()=>a.destroy())}),Ke(()=>{this.presentation(),de$3(()=>{this.drawerAnimated.set(!1),this.menuCascadeService.closeAll(),this.mobileOpen()&&this.close()})}),Ke(()=>this.layoutChange.emit(this.layout())),this.navigationStateService.expansionRequested.pipe(Od()).subscribe(n=>this.openChildren(n)),this.navigationStateService.activated.pipe(Od()).subscribe(n=>{++this.renderRevision,this.isCollapsed()&&(this.navigationStateService.path.set([]),this.navigationStateService.section.set(void 0),this.temporarilyExpanded.set(!1)),this.itemSelected.emit(n),this.menuCascadeService.closeAll(),this.isMobile()&&this.close()}),this.router.events.pipe(Od()).subscribe(n=>{n instanceof Xe&&(++this.renderRevision,this.menuCascadeService.closeAll(),this.mobileOpen()&&this.close())}),this.destroyRef.onDestroy(()=>{this.scrollLockService.enableScroll(this.lockId)})}setHeaderTemplate(t){this.headerTemplate.set(t)}setFooterTemplate(t){this.footerTemplate.set(t)}toggle(t){this.mobileOpen()?this.close():this.open(t)}open(t){let e=this.document.defaultView;if(!e||!this.isMobile()||this.mobileOpen())return;let n=t&&`currentTarget`in t?t.currentTarget:t,a=n instanceof e.HTMLElement?n:void 0,o=this.document.activeElement,r=o&&o!==this.document.body&&o!==this.document.documentElement?o:void 0;this.restoreFocus=a??r??this.toggleElement()?.nativeElement,this.focusReturnOrigin=this.restoreFocus?.matches(`:focus-visible`)?`keyboard`:`program`,++this.focusRevision,this.restoreFocus&&this.focusMonitor.focusVia(this.restoreFocus,this.focusReturnOrigin,{preventScroll:!0}),this.drawerAnimated.set(!0),this.mobileOpen.set(!0)}close(){if(!this.mobileOpen())return;this.menuCascadeService.closeAll();let t=this.restoreFocus?.isConnected?this.restoreFocus:this.toggleElement()?.nativeElement,e=this.focusReturnOrigin,n=++this.focusRevision;this.restoreFocus=void 0,this.mobileOpen.set(!1),this.scrollLockService.enableScroll(this.lockId),or(()=>{!this.destroyRef.destroyed&&n===this.focusRevision&&!this.mobileOpen()&&t?.isConnected&&this.focusMonitor.focusVia(t,e,{preventScroll:!0})},{injector:this.injector})}toggleCollapsed(){let t=!this.isCollapsed();this.navigationFocusService.remember(),this.navigationStateService.search(``),this.temporarilyExpanded.set(!1),t&&this.navigationStateService.revealItemId.set(this.navigationStateService.trail()[0]?.id),this.saved.update(e=>s$3(r({},e),{collapsed:t})),this.collapsedChange.emit(t),this.renderLevel(!0,!1,!1)}search(t){let e=!!this.query().trim();e||this.navigationFocusService.remember(),this.navigationStateService.search(t),e&&!t.trim()&&this.navigationStateService.hasLevel()&&this.temporarilyExpanded.set(!0),this.expandRequestedItemSection(),this.renderLevel(e&&!t.trim(),!1,!1)}finishExpansion(t){t.target===t.currentTarget&&t.propertyName===`width`&&this.expanding.set(!1)}expandSearch(){this.toggleCollapsed(),or(()=>{this.destroyRef.destroyed||this.isCollapsed()||!this.resolvedConfig().searchable||this.searchInput()?.focus({preventScroll:!0})},{injector:this.injector})}back(t){t.preventDefault(),t.stopPropagation(),this.navigationFocusService.remember(),this.navigationStateService.back(),this.navigationStateService.hasLevel()||this.temporarilyExpanded.set(!1),this.renderLevel(!0,t instanceof KeyboardEvent||t.detail===0,!0)}navigateLevel(t){this.navigationFocusService.remember(),this.navigationStateService.navigateLevel(t.breadcrumb),this.navigationStateService.hasLevel()||(this.temporarilyExpanded.set(!1),this.expandRequestedItemSection()),this.renderLevel(!0,t.keyboard,!0)}openSection(t,e){let n=e.currentTarget;this.navigationFocusService.remember(n),this.isCollapsed()&&this.temporarilyExpanded.set(!0),this.navigationStateService.enterSection(t),this.renderLevel(!1,e.detail===0,!0)}closeFromControl(t){this.focusReturnOrigin=t.detail===0?`keyboard`:`program`,this.close()}sectionActive(t){return this.isCollapsed()&&this.navigationStateService.hasLevel()?this.navigationStateService.currentGroup()?.id===t.id:t.items.some(e=>this.navigationStateService.activeIds().has(e.id))}sectionCollapsed(t){return!!t.collapsible&&(this.saved().sections[t.id]??t.collapsed??!1)}toggleSection(t){if(!t.collapsible)return;let e=!this.sectionCollapsed(t);this.saved.update(n=>s$3(r({},n),{sections:s$3(r({},n.sections),{[t.id]:e})}))}menuKey(t){let e=t.target?.closest(`[role="menu"]`);e&&il(t,e)}panelKey(t){if(!(t.defaultPrevented||t.key!==`Escape`||this.menuCascadeService.hasOpenMenus())){if(!this.isCollapsed()&&!this.query().trim()&&this.navigationStateService.hasLevel()){this.back(t);return}this.mobileOpen()&&(t.preventDefault(),t.stopPropagation(),this.focusReturnOrigin=`keyboard`,this.close())}}observeSlotAlignment(t,e){let n=this.document.defaultView;return n?this.ngZone.runOutsideAngular(()=>{let a,o=()=>{if(this.destroyRef.destroyed||!t.isConnected)return;let d=this.resolveSlotLeadingElement(t);if(d!==a&&(a&&r?.unobserve(a),a=d,a&&r?.observe(a)),!a){e.style.removeProperty(`--bx-side-nav-slot-padding-inline-start`);return}let u=a.getBoundingClientRect();if(u.width===0||u.height===0)return;let x=n.getComputedStyle(e),_=e.getBoundingClientRect(),w=(u.left+u.right)/2,N=(x.direction===`rtl`?_.right-w:w-_.left)-(parseFloat(x.paddingInlineStart)||0)-(parseFloat(x.borderInlineStartWidth)||0),I=`max(0px, calc(var(--bx-side-nav-icon-center) - ${Math.round(N*100)/100}px))`;e.style.getPropertyValue(`--bx-side-nav-slot-padding-inline-start`)!==I&&e.style.setProperty(`--bx-side-nav-slot-padding-inline-start`,I)},r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(o),c=typeof MutationObserver>`u`?void 0:new MutationObserver(o);return r?.observe(e),c?.observe(t,{childList:!0,characterData:!0,subtree:!0}),n.addEventListener(`resize`,o),o(),()=>{r?.disconnect(),c?.disconnect(),n.removeEventListener(`resize`,o),e.style.removeProperty(`--bx-side-nav-slot-padding-inline-start`)}}):()=>{}}resolveSlotLeadingElement(t){let e=t;for(;!e.matches(`bx-icon, img, picture, svg, canvas, [role="img"], [data-bx-side-nav-leading]`);){let n=Array.from(e.childNodes).find(a=>a.nodeType===1||a.nodeType===3&&!!a.textContent?.trim());if(!n||n.nodeType!==1)return;e=n}return e}observeScrollbar(t){let e=this.document.defaultView;return e?this.ngZone.runOutsideAngular(()=>{let n=()=>{if(this.destroyRef.destroyed||!t.isConnected)return;let o=e.getComputedStyle(t),r=(parseFloat(o.borderLeftWidth)||0)+(parseFloat(o.borderRightWidth)||0),c=Math.max(0,t.offsetWidth-t.clientWidth-r);c!==de$3(this.scrollbarGutter)&&this.ngZone.run(()=>this.scrollbarGutter.set(c))},a=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);return a?.observe(t),e.addEventListener(`resize`,n),n(),()=>{a?.disconnect(),e.removeEventListener(`resize`,n)}}):()=>{}}resolveExpansionDelay(){let t=this.panelElement()?.nativeElement,e=this.document.defaultView;if(!t||!e)return 0;let n=t.getAnimations().find(r=>`transitionProperty`in r&&r.transitionProperty===`width`),a=n?.effect?.getComputedTiming().endTime,o=n?.currentTime;return typeof a==`number`&&typeof o==`number`?Math.max(0,a-o-60):0}openChildren(t){this.navigationFocusService.remember(t.origin),this.isCollapsed()&&this.temporarilyExpanded.set(!0),this.navigationStateService.enter(t.item),this.renderLevel(!1,t.keyboard,!0)}expandRequestedItemSection(){let t=this.navigationStateService.revealItemId();if(!t)return;let e=this.navigationStateService.currentGroup()??this.visibleGroups().find(n=>n.items.some(a=>a.id===t));e&&this.sectionCollapsed(e)&&this.saved.update(n=>s$3(r({},n),{sections:s$3(r({},n.sections),{[e.id]:!1})}))}renderLevel(t,e,n){let a=++this.renderRevision;or(()=>{this.destroyRef.destroyed||a!==this.renderRevision||this.navigationFocusService.restore(t,e,n)},{injector:this.injector})}readSavedState(t){if(!t||!this.document.defaultView)return{sections:{}};try{let e=JSON.parse(this.document.defaultView.localStorage.getItem(t)??`null`);if(!e||typeof e!=`object`)return{sections:{}};let n=`collapsed`in e&&typeof e.collapsed==`boolean`?e.collapsed:void 0,a=`sections`in e&&e.sections&&typeof e.sections==`object`?e.sections:{};return{collapsed:n,sections:Object.fromEntries(Object.entries(a).filter(r=>typeof r[1]==`boolean`))}}catch{return{sections:{}}}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-side-nav`]],viewQuery:function(e,n){e&1&&ok(n.toggleElement,yi,5,we$2)(n.panelElement,_i,5,we$2)(n.headerContent,Ni,5,we$2)(n.footerContent,Ci,5,we$2)(n.searchInput,an,5)(n.rootScroll,Mi,5,we$2)(n.navigationLevel,De,5)(n.focusTrap,sO,5),e&2&&Eb(8)},hostVars:20,hostBindings:function(e,n){e&2&&(Ia$1(`--%NS%bx-side-nav-width`,n.resolvedConfig().width)(`--%NS%bx-side-nav-collapsed-width`,n.resolvedConfig().collapsedWidth)(`--%NS%bx-side-nav-scrollbar-gutter`,n.scrollbarGutter(),`px`),nr$1(`is-mobile`,n.isMobile())(`is-collapsed`,n.isCollapsed())(`is-right`,n.resolvedConfig().side===`right`)(`is-inline`,n.resolvedConfig().position===`inline`)(`is-animated`,!n.reducedMotion())(`is-expanding`,n.expanding())(`is-drawer-animated`,n.drawerAnimated()&&!n.reducedMotion()))},inputs:{config:[1,`config`],groups:[1,`groups`],itemTemplate:[1,`itemTemplate`],collapsed:[1,`collapsed`],mobileOpen:[1,`mobileOpen`]},outputs:{mobileOpen:`mobileOpenChange`,collapsedChange:`collapsedChange`,itemSelected:`itemSelected`,layoutChange:`layoutChange`},exportAs:[`bxSideNav`],features:[sr([ne,ze$1])],decls:15,vars:18,consts:[[`panel`,``],[`mobileToggle`,``],[`headerContent`,``],[`rootScroll`,``],[`footerContent`,``],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-hamburger`,3,`is-open`],[1,`bx-nav-backdrop`,3,`isOpen`,`label`,`tabIndex`],[`tabindex`,`-1`,`bxSurface`,``,1,`bx-nav-panel`,3,`transitionend`,`keydown`,`bxSurfaceInteractive`,`id`,`cdkTrapFocus`],[1,`bx-nav-content`],[1,`bx-nav-header`],[1,`bx-nav-header-content`],[3,`visibility`],[`bx-button`,``,`variant`,`icon`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-panel-toggle`],[1,`bx-nav-search-row`],[`data-bx-nav-scroll`,``,1,`bx-side-nav-scroll`,3,`id`],[1,`bx-nav-footer`],[`role`,`status`,`aria-live`,`polite`,1,`cdk-visually-hidden`],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-hamburger`,3,`click`],[`name`,`menu`,`size`,`16`],[1,`bx-nav-backdrop`,3,`click`,`isOpen`,`label`,`tabIndex`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bx-button`,``,`variant`,`icon`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-panel-toggle`,3,`click`],[`name`,`x`,`size`,`20`],[`bx-button`,``,`variant`,`icon`,`color`,`grayscale`,`type`,`button`,1,`bx-nav-search-toggle`,3,`click`],[`name`,`search`,`size`,`20`],[`subscriptSizing`,`dynamic`,1,`bx-nav-search`,3,`ngModelChange`,`compact`,`placeholder`,`ariaLabel`,`clearLabel`,`ngModel`],[3,`back`,`navigate`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-nav-items`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-nav-items`,3,`keydown`],[3,`item`,`context`,`contextItems`,`searchResult`],[`role`,`status`,1,`bx-nav-empty`],[1,`bx-nav-section`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-nav-items`,3,`keydown`,`id`,`hidden`],[3,`item`,`compact`],[`type`,`button`,1,`bx-nav-section-toggle`,`is-compact`,3,`is-active`],[`type`,`button`,1,`bx-nav-section-toggle`,3,`is-active`],[1,`bx-nav-section-heading`,3,`is-active`],[`type`,`button`,1,`bx-nav-section-toggle`,`is-compact`,3,`click`],[`size`,`20`,3,`name`,`contentTemplate`],[`type`,`button`,1,`bx-nav-section-toggle`,3,`click`],[`size`,`16`,1,`bx-nav-section-chevron`,3,`name`],[1,`bx-nav-section-heading`],[1,`bx-nav-footer-content`],[1,`bx-nav-collapse-bar`],[`size`,`20`,3,`name`]],template:function(e,n){if(e&1&&(dd(0,wi,3,7,`button`,5),dd(1,Oi,1,3,`bx-modal-backdrop`,6),vo$1(2,`aside`,7,0),vr(`transitionend`,function(o){return n.finishExpansion(o)})(`keydown`,function(o){return n.panelKey(o)}),vo$1(4,`div`,8)(5,`div`,9),dd(6,Pi,3,2,`div`,10)(7,ki,2,3,`strong`,11),dd(8,Ei,2,1,`button`,12),Ko(),dd(9,Li,4,14,`div`,13),dd(10,Ri,1,0,`bx-navigation-level`)(11,Ui,5,3,`div`,14),dd(12,Yi,3,2,`footer`,15),vo$1(13,`span`,16),dd(14,Zi,1,2),Ko()()()),e&2){let a;ud(n.isMobile()&&n.resolvedConfig().showMobileTrigger?0:-1),nd(),ud(n.isMobile()&&n.mobileOpen()?1:-1),nd(),nr$1(`is-open`,!n.isMobile()||n.mobileOpen()),wo(`bxSurfaceInteractive`,!1)(`id`,n.id)(`cdkTrapFocus`,n.isMobile()&&n.mobileOpen()),ko(`role`,n.isMobile()?`dialog`:null)(`aria-modal`,n.isMobile()&&n.mobileOpen()?!0:null)(`aria-label`,n.navigationStateService.text().ariaLabel)(`inert`,n.isMobile()&&!n.mobileOpen()?``:null)(`aria-hidden`,n.isMobile()&&!n.mobileOpen()?!0:null),nd(4),ud((a=n.headerTemplate())?6:7,a),nd(2),ud(n.isMobile()?8:-1),nd(),ud(n.resolvedConfig().searchable?9:-1),nd(),ud(!n.isCollapsed()&&!n.query().trim()&&n.navigationStateService.hasLevel()?10:11),nd(2),ud(n.footerTemplate()||!n.isMobile()&&n.resolvedConfig().collapsible?12:-1),nd(2),ud(n.navigationStateService.searchResult().label?14:-1)}},dependencies:[La$1,iO,sO,LK,NK,DN,an,_e$3,oD,aD,Re,De,J],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-side-nav-label-opacity: 1;
  --%NS%bx-side-nav-label-transition-duration: 0ms;
  --%NS%bx-side-nav-icon-center: calc((var(--%NS%bx-side-nav-collapsed-width, 4.5rem) - var(--%NS%bx-border-width, 1px) * 2) / 2);
  --%NS%bx-nav-icon-column-size: max( 0px, calc(var(--%NS%bx-side-nav-collapsed-width, 4.5rem) - var(--%NS%bx-border-width, 1px) * 4 - var(--%NS%bx-space-2, 0.5rem) * 2 - var(--%NS%bx-side-nav-scrollbar-gutter, 0px)) );
  --%NS%bx-nav-item-padding-inline: 0px;
  --%NS%bx-nav-iconless-padding-inline: var(--%NS%bx-space-3, 0.75rem);
  --%NS%bx-nav-compact-justify: flex-start;
  --%NS%bx-nav-scrollbar-gutter: stable both-edges;
  --%NS%bx-nav-level-header-padding-inline: max(0px, calc(var(--%NS%bx-side-nav-icon-center) - var(--%NS%bx-space-5, 1.25rem)));
  display: block;
  order: 0;
  flex: 0 0 var(--%NS%bx-side-nav-width, 17rem);
  width: var(--%NS%bx-side-nav-width, 17rem);
  color: var(--%NS%bx-text-primary);
  font-family: inherit;
}
.bx-nav-content[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
}
.bx-nav-content[_ngcontent-%COMP%]:has(:focus-visible) {
  --%NS%bx-side-nav-label-opacity: 1;
  --%NS%bx-side-nav-label-transition-duration: 0ms;
}
[_nghost-%COMP%]:not(.is-mobile, .is-collapsed)   .bx-nav-content[_ngcontent-%COMP%] {
  inline-size: calc(min(var(--%NS%bx-side-nav-width, 17rem), 100dvw) - var(--%NS%bx-border-width, 1px) * 2);
}
.bx-nav-header[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%], 
.bx-nav-search[_ngcontent-%COMP%], 
.bx-nav-section-toggle[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], 
.bx-nav-section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], 
.bx-nav-section-chevron[_ngcontent-%COMP%], 
bx-navigation-level[_ngcontent-%COMP%] {
  opacity: var(--%NS%bx-side-nav-label-opacity);
  transition-property: opacity;
  transition-duration: calc(var(--%NS%bx-side-nav-label-transition-duration) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease-out;
}
.bx-nav-panel[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: 0;
  --%NS%bx-glass-min-opacity: var(--%NS%bx-side-nav-material-opacity, clamp(0.52, var(--%NS%bx-glass-material-opacity, 0.4561) + 0.45, 1));
  position: fixed;
  inset-block: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: var(--%NS%bx-side-nav-width, 17rem);
  max-width: 100dvw;
  height: 100dvh;
  min-height: 0;
  overflow: hidden;
  border-inline-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  z-index: 300;
}
.bx-nav-header[_ngcontent-%COMP%], 
.bx-nav-footer-content[_ngcontent-%COMP%], 
.bx-nav-collapse-bar[_ngcontent-%COMP%] {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-4, 1rem) var(--%NS%bx-space-3, 0.75rem);
  min-width: 0;
  overflow-wrap: anywhere;
}
.bx-nav-header[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:first-child {
  min-width: 0;
}
.bx-nav-header[_ngcontent-%COMP%] {
  padding-inline-start: var(--%NS%bx-side-nav-header-padding-inline-start, var(--%NS%bx-side-nav-slot-padding-inline-start, var(--%NS%bx-space-3, 0.75rem)));
}
.bx-nav-header-content[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.bx-nav-footer-content[_ngcontent-%COMP%] {
  padding-inline-start: var(--%NS%bx-side-nav-footer-padding-inline-start, var(--%NS%bx-side-nav-slot-padding-inline-start, var(--%NS%bx-space-3, 0.75rem)));
}
.bx-nav-header[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-nav-footer[_ngcontent-%COMP%] {
  flex: none;
  border-block-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
}
.bx-nav-collapse-bar[_ngcontent-%COMP%]   .bx-nav-panel-toggle[_ngcontent-%COMP%] {
  margin-inline: 0;
}
.bx-nav-collapse-bar[_ngcontent-%COMP%] {
  padding-inline: max(0px, var(--%NS%bx-side-nav-icon-center) - var(--%NS%bx-space-5, 1.25rem));
}
.bx-nav-collapse-bar[_ngcontent-%COMP%]:dir(rtl) {
  flex-direction: row-reverse;
}
.bx-nav-panel-toggle[_ngcontent-%COMP%], 
.bx-nav-search-toggle[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
  flex: none;
  width: var(--%NS%bx-space-10, 2.5rem);
  height: var(--%NS%bx-space-10, 2.5rem);
  padding: 0;
}
.bx-nav-panel-toggle[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
.bx-nav-search-row[_ngcontent-%COMP%] {
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr);
  padding-inline: max(0px, var(--%NS%bx-side-nav-icon-center) - var(--%NS%bx-space-3, 0.75rem) - 0.5rem - var(--%NS%bx-border-width, 1px));
  padding-block-end: var(--%NS%bx-space-1, 0.25rem);
}
.bx-nav-search-row[_ngcontent-%COMP%]:has(+ bx-navigation-level) {
  padding-block-end: 0;
}
.bx-nav-search[_ngcontent-%COMP%], 
.bx-nav-search-toggle[_ngcontent-%COMP%] {
  grid-area: 1/1;
}
.bx-nav-search-toggle[_ngcontent-%COMP%] {
  place-self: center start;
  margin-inline-start: var(--%NS%bx-border-width, 1px);
}
.bx-side-nav-scroll[_ngcontent-%COMP%] {
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden auto;
  scrollbar-gutter: var(--%NS%bx-nav-scrollbar-gutter);
  overscroll-behavior: contain;
  padding: var(--%NS%bx-space-2, 0.5rem);
  scroll-behavior: auto;
}
.bx-nav-items[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-side-nav-item-gap, var(--%NS%bx-space-2, 0.5rem));
}
.bx-nav-items[hidden][_ngcontent-%COMP%] {
  display: none;
}
.bx-nav-section[_ngcontent-%COMP%]    + .bx-nav-section[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.bx-nav-section-heading[_ngcontent-%COMP%], 
.bx-nav-section-toggle[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-side-nav-item-radius, var(--%NS%bx-rounded-md, 0.5rem));
  background: transparent;
  color: var(--%NS%bx-text-secondary);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-nav-section-heading[_ngcontent-%COMP%], 
   .bx-nav-section-toggle[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-nav-section-heading.is-active[_ngcontent-%COMP%], 
.bx-nav-section-toggle.is-active[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
}
.bx-nav-section-heading[_ngcontent-%COMP%]:focus-visible, 
.bx-nav-section-toggle[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-nav-section-heading[_ngcontent-%COMP%], 
.bx-nav-section-toggle[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  width: 100%;
  box-sizing: border-box;
  margin: 0 0 var(--%NS%bx-space-1, 0.25rem);
  padding: var(--%NS%bx-space-2, 0.5rem) 0;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: start;
  overflow-wrap: anywhere;
}
.bx-nav-section-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
.bx-nav-section-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
}
.bx-nav-section-heading[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%], 
.bx-nav-section-toggle[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  flex: none;
}
.bx-nav-section-heading[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%]:first-child, 
.bx-nav-section-toggle[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%]:first-child {
  justify-content: center;
  inline-size: var(--%NS%bx-nav-icon-column-size);
}
.bx-nav-section-toggle[_ngcontent-%COMP%] {
  min-height: 2.75rem;
  cursor: pointer;
  font-family: inherit;
}
.bx-nav-section-toggle[_ngcontent-%COMP%]:hover, 
.bx-nav-section-toggle.is-open[_ngcontent-%COMP%] {
  background: var(--%NS%bx-primary-subtle);
  color: var(--%NS%bx-text-brand);
}
.bx-nav-section-heading[_ngcontent-%COMP%] {
  min-block-size: 2.75rem;
}
.bx-nav-section-toggle.is-compact[_ngcontent-%COMP%] {
  width: 100%;
  min-width: 0;
  justify-content: flex-start;
}
.bx-nav-empty[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  padding: var(--%NS%bx-space-3, 0.75rem);
}
.bx-nav-backdrop[_ngcontent-%COMP%] {
  --%NS%bx-modal-backdrop-z-index: 300;
  --%NS%bx-modal-backdrop-background: var(--%NS%bx-side-nav-backdrop, var(--%NS%bx-backdrop-color));
}
.bx-nav-hamburger[_ngcontent-%COMP%] {
  position: fixed;
  top: var(--%NS%bx-space-2, 0.5rem);
  left: var(--%NS%bx-space-2, 0.5rem);
  z-index: 302;
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-md, 0.5rem);
  width: var(--%NS%bx-space-10, 2.5rem);
  height: var(--%NS%bx-space-10, 2.5rem);
  padding: 0;
}
.bx-nav-hamburger.is-open[_ngcontent-%COMP%] {
  visibility: hidden;
  pointer-events: none;
}
.is-animated[_nghost-%COMP%]:not(.is-mobile) {
  --%NS%bx-side-nav-label-transition-duration: var(--%NS%bx-side-nav-label-duration, 90ms);
}
.is-animated[_nghost-%COMP%]:not(.is-mobile)   .bx-nav-panel[_ngcontent-%COMP%] {
  transition-property: width;
  transition-duration: calc(var(--%NS%bx-side-nav-duration, 250ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: var(--%NS%bx-side-nav-easing, ease);
}
.is-expanding[_nghost-%COMP%] {
  --%NS%bx-side-nav-label-opacity: 0;
  --%NS%bx-side-nav-label-transition-duration: 0ms;
}
.is-collapsed[_nghost-%COMP%] {
  width: var(--%NS%bx-side-nav-collapsed-width, 4.5rem);
  flex-basis: var(--%NS%bx-side-nav-collapsed-width, 4.5rem);
}
.is-collapsed[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  width: var(--%NS%bx-side-nav-collapsed-width, 4.5rem);
}
.is-inline[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  position: relative;
  height: var(--%NS%bx-side-nav-height, 38rem);
  max-height: 100dvh;
}
.is-inline[_nghost-%COMP%]   .bx-nav-hamburger[_ngcontent-%COMP%] {
  position: relative;
  inset: auto;
}
.is-right[_nghost-%COMP%]   .bx-nav-collapse-bar[_ngcontent-%COMP%] {
  justify-content: flex-end;
}
.is-right[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  left: auto;
  right: 0;
  border-inline-end: 0;
  border-inline-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
}
.is-right[_nghost-%COMP%]   .bx-nav-hamburger[_ngcontent-%COMP%] {
  left: auto;
  right: var(--%NS%bx-space-2, 0.5rem);
}
.is-mobile[_nghost-%COMP%] {
  width: 0;
  flex-basis: 0;
}
.is-mobile[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  position: fixed;
  height: 100dvh;
  min-height: 0;
  width: min(var(--%NS%bx-side-nav-width, 17rem), 100dvw - var(--%NS%bx-space-12, 3rem));
  transform: translateX(-100%);
  visibility: hidden;
}
.is-mobile[_nghost-%COMP%]   .bx-nav-panel.is-open[_ngcontent-%COMP%] {
  transform: translateX(0);
  visibility: visible;
  z-index: 301;
}
.is-mobile[_nghost-%COMP%]   .bx-nav-header[_ngcontent-%COMP%] {
  padding-top: var(--%NS%bx-space-3, 0.75rem);
}
.is-mobile.is-right[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  transform: translateX(100%);
}
.is-mobile.is-right[_nghost-%COMP%]   .bx-nav-panel.is-open[_ngcontent-%COMP%] {
  transform: translateX(0);
}
.is-inline.is-mobile[_nghost-%COMP%] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: clip;
  pointer-events: none;
}
.is-inline.is-mobile[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  position: absolute;
  inset-block: 0;
  height: 100%;
  min-height: 0;
  max-height: 100%;
  width: min(var(--%NS%bx-side-nav-width, 17rem), 100% - var(--%NS%bx-space-12, 3rem));
  pointer-events: auto;
}
.is-inline.is-mobile[_nghost-%COMP%]   .bx-nav-backdrop[_ngcontent-%COMP%] {
  --%NS%bx-modal-backdrop-position: absolute;
}
.is-inline.is-mobile[_nghost-%COMP%]   .bx-nav-hamburger[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: var(--%NS%bx-space-2, 0.5rem);
  inset-inline-start: var(--%NS%bx-space-2, 0.5rem);
  pointer-events: auto;
}
@media (forced-colors: active) {
  .bx-nav-panel[_ngcontent-%COMP%], 
   .bx-nav-hamburger[_ngcontent-%COMP%] {
    border: 1px solid CanvasText;
  }
}
.is-mobile.is-drawer-animated[_nghost-%COMP%]   .bx-nav-panel[_ngcontent-%COMP%] {
  transition: transform var(--%NS%bx-side-nav-duration, 250ms) var(--%NS%bx-side-nav-easing, ease), visibility 0s var(--%NS%bx-side-nav-duration, 250ms);
}
.is-mobile.is-drawer-animated[_nghost-%COMP%]   .bx-nav-panel.is-open[_ngcontent-%COMP%] {
  transition-delay: 0s;
}
.is-right[_nghost-%COMP%] {
  order: 1;
}
[_nghost-%COMP%]:dir(rtl) {
  order: 1;
}
.is-right[_nghost-%COMP%]:dir(rtl) {
  order: 0;
}`]})};var Rn$1=s$3(r({},$),{position:`sticky`,top:`0px`,compactBreakpoint:`lg`,panelWidth:`24rem`,panelMaxHeight:`32rem`,showItemIcons:!1,showSectionIcons:!1});var Ji=[`bar`];var ea=[`primary`];var ta=[`space`];var na=[`menuButton`];var ia=[`panelTrigger`];var aa=()=>({useTopLayer:!0});var oa=()=>[];var Qt=(i,t)=>t.id;var ra=(i,t)=>t.item.id;function sa(i,t){if(i&1&&(vo$1(0,`div`,6),Zs(1,14),Ko()),i&2){let e=Zo();nd(),wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.slotContext())}}function la(i,t){if(i&1&&pd(0,`bx-navigation-item`,11),i&2){let e=t.$implicit;wo(`item`,e)(`horizontal`,!0)}}function ca(i,t){if(i&1){let e=wb();vo$1(0,`button`,15),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.open(a,!0))}),pd(1,`bx-icon`,16),Ko()}if(i&2){let e=Zo();wo(`bxTooltip`,e.navigationStateService.text().searchLabel),ko(`aria-label`,e.navigationStateService.text().searchLabel)(`aria-expanded`,e.opened())(`aria-controls`,e.opened()?e.panelId:null)}}function da(i,t){if(i&1&&(vo$1(0,`div`,13),Zs(1,14),Ko()),i&2){let e=Zo();nd(),wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.slotContext())}}function pa(i,t){if(i&1){let e=wb();vo$1(0,`bx-search-input`,25),DM(),vr(`ngModelChange`,function(a){ml(e);let o=Zo(2);return bl(o.search(a))}),Ko()}if(i&2){let e=Zo(2);wo(`compact`,!0)(`placeholder`,e.navigationStateService.text().searchPlaceholder)(`ariaLabel`,e.navigationStateService.text().searchLabel)(`clearLabel`,e.navigationStateService.text().clearSearchLabel)(`ngModel`,e.query()),SM()}}function ma(i,t){if(i&1){let e=wb();vo$1(0,`bx-navigation-level`,26),vr(`back`,function(a){ml(e);let o=Zo(2);return bl(o.back(a))})(`navigate`,function(a){ml(e);let o=Zo(2);return bl(o.navigateLevel(a))}),Ko()}if(i&2){Zo(2);let e=KT(2);wo(`menuParent`,e)}}function ua(i,t){if(i&1&&pd(0,`bx-navigation-item`,29),i&2){let e=t.$implicit;wo(`item`,e.item)(`context`,e.context)(`contextItems`,e.breadcrumbs??NA(4,oa))(`searchResult`,!0)}}function va(i,t){if(i&1&&(vo$1(0,`p`,30),yA(1),Ko()),i&2){let e=Zo(4);nd(),bk(e.navigationStateService.text().emptyText)}}function ga(i,t){if(i&1){let e=wb();vo$1(0,`div`,28),vr(`keydown`,function(a){ml(e);let o=Zo(3);return bl(o.menuKey(a))}),gb(1,ua,1,5,`bx-navigation-item`,29,ra,!1,va,2,1,`p`,30),Ko()}if(i&2){let e=Zo(3);ko(`aria-label`,e.navigationStateService.text().resultLabel),nd(),vb(e.navigationStateService.searchResult().entries)}}function ba(i,t){if(i&1&&pd(0,`bx-icon`,35),i&2){let e=Zo(2).$implicit;wo(`name`,e.icon?.name??`folder`)(`contentTemplate`,e.icon?.template)}}function fa(i,t){if(i&1&&(vo$1(0,`h2`,34),dd(1,ba,1,2,`bx-icon`,35),vo$1(2,`span`),yA(3),Ko()()),i&2){let e=Zo().$implicit,n=Zo(4);nr$1(`is-active`,n.sectionActive(e)),nd(),ud(n.resolvedConfig().showSectionIcons?1:-1),nd(2),bk(e.title)}}function xa(i,t){if(i&1&&pd(0,`bx-navigation-item`,33),i&2){let e=t.$implicit;wo(`item`,e)}}function ha(i,t){if(i&1){let e=wb();vo$1(0,`section`,31),dd(1,fa,4,4,`h2`,32),vo$1(2,`div`,28),vr(`keydown`,function(a){ml(e);let o=Zo(4);return bl(o.menuKey(a))}),gb(3,xa,1,1,`bx-navigation-item`,33,Qt),Ko()()}if(i&2){let e=t.$implicit,n=Zo(4);ko(`aria-label`,e.title||n.navigationStateService.text().ariaLabel),nd(),ud(e.title?1:-1),nd(),ko(`aria-label`,e.title||n.navigationStateService.text().ariaLabel),nd(),vb(e.items)}}function Sa(i,t){if(i&1&&(vo$1(0,`p`,30),yA(1),Ko()),i&2){let e=Zo(4);nd(),bk(e.navigationStateService.text().emptyText)}}function ya(i,t){if(i&1&&gb(0,ha,5,3,`section`,31,Qt,!1,Sa,2,1,`p`,30),i&2){let e=Zo(3);vb(e.navigationStateService.groups())}}function _a(i,t){if(i&1&&(vo$1(0,`div`,23),dd(1,ga,4,2,`div`,27)(2,ya,3,1),Ko()),i&2){let e=Zo(2);wo(`id`,e.navigationFocusService.rootScrollId),nd(),ud(e.query().trim()?1:2)}}function Na(i,t){if(i&1&&yA(0),i&2){let e=Zo(2);hk(` `,e.navigationStateService.text().resultLabel,`: `,e.navigationStateService.searchResult().label,` `)}}function Ca(i,t){if(i&1){let e=wb();vo$1(0,`section`,17),vr(`keydown`,function(a){ml(e);let o=Zo();return bl(o.panelKey(a))}),vo$1(1,`div`,18)(2,`strong`),yA(3),Ko(),vo$1(4,`button`,19),vr(`click`,function(a){ml(e);let o=Zo();return bl(o.closeFromControl(a))}),pd(5,`bx-icon`,20),Ko()(),dd(6,pa,1,5,`bx-search-input`,21),dd(7,ma,1,1,`bx-navigation-level`,22)(8,_a,3,2,`div`,23),vo$1(9,`span`,24),dd(10,Na,1,2),Ko()()}if(i&2){let e=Zo();Ia$1(`--%NS%bx-top-nav-available-height`,e.availablePanelHeight()),wo(`id`,e.panelId),ko(`aria-label`,e.navigationStateService.text().ariaLabel),nd(3),bk(e.navigationStateService.text().ariaLabel),nd(),ko(`aria-label`,e.navigationStateService.text().closeLabel),nd(2),ud(e.resolvedConfig().searchable?6:-1),nd(),ud(!e.query().trim()&&e.navigationStateService.hasLevel()?7:8),nd(3),ud(e.navigationStateService.searchResult().label?10:-1)}}var at=class i{nativeElement=b(we$2).nativeElement;document=b(U);destroyRef=b(he$2);injector=b(ae$2);windowDimensionsService=b($d);navigationService=b(be);router=b(dt$1);defaults=b(Le,{optional:!0});focusMonitor=b(hg);navigationStateService=b(ne);navigationFocusService=b(ze$1);measuredWidth=G$1(void 0);overflowing=G$1(!1);rtl=G$1(!1);viewportHeight=W(()=>this.windowDimensionsService.dimensions().height);bar=Fz(`bar`,{read:we$2});primary=Fz(`primary`,{read:we$2});space=Fz(`space`,{read:we$2});menuButton=Fz(`menuButton`,{read:we$2});trigger=Fz(`panelTrigger`);availablePanelHeight=G$1(`calc(100dvh - 1rem)`);brandTemplate=G$1(null);actionsTemplate=G$1(null);rootItems=W(()=>this.navigationStateService.groups().flatMap(t=>t.items));slotContext=W(()=>({$implicit:this.isCompact(),compact:this.isCompact(),open:this.opened()}));panelId=`bx-top-nav-panel-${this.navigationStateService.levelId}`;query=this.navigationStateService.query.asReadonly();resolvedConfig=W(()=>s$3(r(r(r({},Rn$1),fe(this.defaults?.topNav)),fe(this.config())),{breadcrumbConfig:r(r({},fe(this.defaults?.topNav?.breadcrumbConfig)),fe(this.config().breadcrumbConfig))}));isCompact=W(()=>{let t=this.resolvedConfig(),e=this.windowDimensionsService.dimensions().width,n=Math.min(e,this.measuredWidth()??e);return this.overflowing()||(t.compact??n<=this.windowDimensionsService.breakpoints[t.compactBreakpoint])});config=J$1({});groups=J$1(void 0);itemTemplate=J$1(void 0);opened=Lz(!1);itemSelected=Uk();returnOrigin;keyboardOrigin=!1;focusSearchNext=!1;restoreNext=!0;relocating=!1;renderRevision=0;expandedChrome=0;compactAdjustment=0;previousCompactLayout=!1;constructor(){Ke(()=>{this.navigationStateService.config.set(s$3(r({},this.resolvedConfig()),{side:this.rtl()?`right`:`left`})),this.navigationStateService.sourceGroups.set(this.groups()??this.navigationService.menuTreeGroups()),this.navigationStateService.itemTemplate.set(this.itemTemplate()),this.navigationStateService.inlineLevels.set(!1)}),Ke(()=>{let t=this.opened();de$3(()=>{t?this.renderPanel(this.restoreNext,this.keyboardOrigin,!0):(++this.renderRevision,this.trigger()?.close())})}),Ke(()=>{let t=this.isCompact();de$3(()=>{this.opened()&&(this.focusSearchNext=this.document.getElementById(this.panelId)?.querySelector(`input`)===this.document.activeElement,this.navigationFocusService.remember(),this.relocate(),this.returnOrigin=t&&this.rootItems().length?this.menuButton()?.nativeElement:this.bar()?.nativeElement,this.renderPanel(!0,!1,!0))})}),Ke(()=>{this.viewportHeight(),de$3(()=>{this.opened()&&(this.navigationFocusService.remember(),this.renderPanel(!0,!1,!1))})}),Ke(()=>{this.resolvedConfig().searchable||de$3(()=>{this.focusSearchNext=!1,this.navigationStateService.search(``),this.opened()&&this.renderPanel(!0,!1,!0)})}),Kk(()=>{this.rootItems(),this.navigationStateService.activeItem(),this.isCompact(),de$3(()=>this.syncTabStops())}),or(()=>this.observeLayout()),this.navigationStateService.expansionRequested.pipe(Od()).subscribe(t=>this.openChildren(t)),this.navigationStateService.activated.pipe(Od()).subscribe(t=>{this.itemSelected.emit(t),this.close(!1)}),this.router.events.pipe(Od()).subscribe(t=>{t instanceof Xe&&this.close(!1)})}setBrandTemplate(t){this.brandTemplate.set(t)}setActionsTemplate(t){this.actionsTemplate.set(t)}open(t,e=!1){this.show(this.resolveOrigin(t),e,!0,this.isKeyboard(t))}close(t=!0){++this.renderRevision,this.opened.set(!1),this.trigger()?.close(),t&&this.restoreOrigin()}toggle(t){this.opened()?this.close():this.open(t)}search(t){let e=!!this.query().trim();e||this.navigationFocusService.remember(),this.navigationStateService.search(t),this.focusSearchNext=!0,this.restoreNext=e&&!t.trim(),this.opened()?this.renderPanel(this.restoreNext,!1,!1):this.open(void 0,!0)}back(t){t.preventDefault(),t.stopPropagation(),this.navigationFocusService.remember(),this.navigationStateService.back(),this.focusSearchNext=!1,this.renderPanel(!0,t instanceof KeyboardEvent||t.detail===0,!0)}navigateLevel(t){this.navigationFocusService.remember(),this.navigationStateService.navigateLevel(t.breadcrumb),this.focusSearchNext=!1,this.renderPanel(!0,t.keyboard,!0)}panelOpened(){this.navigationStateService.submenuVisible.set(!0)}panelClosed(){this.navigationStateService.submenuVisible.set(!1),!this.relocating&&(++this.renderRevision,this.opened.set(!1),this.document.activeElement===this.bar()?.nativeElement&&this.restoreOrigin())}closeFromControl(t){this.keyboardOrigin=t.detail===0,this.close()}panelKey(t){t.defaultPrevented||t.key!==`Escape`||(t.preventDefault(),t.stopPropagation(),this.keyboardOrigin=!0,this.close())}menuKey(t){let e=t.target?.closest(`[role="menu"]`);e&&il(t,e)}rootKey(t){let e=this.primary()?.nativeElement,n=this.document.defaultView?.getComputedStyle(this.nativeElement).direction===`rtl`;e&&il(t,e,{orientation:`horizontal`,rtl:n})}rootFocus(t){let e=this.primary()?.nativeElement,n=t.target;if(!(!e||!n.matches(`[role="menuitem"]`)))for(let a of Array.from(e.querySelectorAll(`[role="menuitem"]`)))a.tabIndex=a===n?0:-1}sectionActive(t){return t.items.some(e=>this.navigationStateService.activeIds().has(e.id))}openChildren(t){if(!t.inLevel&&!this.query().trim()&&this.opened()&&this.navigationStateService.path()[0]===t.item.id){this.keyboardOrigin=t.keyboard,this.close();return}this.navigationFocusService.remember(t.origin);let e=t.inLevel?this.returnOrigin:t.origin;this.navigationStateService.enter(t.item),this.show(e,!1,!1,t.keyboard)}show(t,e,n,a){this.windowDimensionsService.isBrowser&&(t&&t!==this.returnOrigin&&this.trigger()?.isOpen()&&this.relocate(),this.returnOrigin=t??this.returnOrigin??this.menuButton()?.nativeElement??this.bar()?.nativeElement,this.keyboardOrigin=a,this.focusSearchNext=e&&this.resolvedConfig().searchable,this.restoreNext=n,this.opened()?this.renderPanel(n,a,!0):this.opened.set(!0))}relocate(){this.relocating=!0,this.trigger()?.close(),this.relocating=!1}renderPanel(t,e,n){let a=++this.renderRevision;or(()=>{if(this.destroyRef.destroyed||a!==this.renderRevision||!this.opened())return;let o=this.isCompact()&&this.rootItems().length?this.menuButton()?.nativeElement:this.bar()?.nativeElement,c=this.returnOrigin?.isConnected&&this.returnOrigin.getClientRects().length&&this.document.defaultView?.getComputedStyle(this.returnOrigin).visibility!==`hidden`?this.returnOrigin:o;if(c){let d=c.getBoundingClientRect(),u=this.document.defaultView?.innerHeight??this.viewportHeight();this.availablePanelHeight.set(`${Math.max(120,d.top-8,u-d.bottom-8)}px`)}if(this.trigger()?.open(!1,c),this.navigationFocusService.restore(t,e,n&&!this.focusSearchNext),n&&this.focusSearchNext){let d=this.document.getElementById(this.panelId)?.querySelector(`input`);d&&this.focusMonitor.focusVia(d,e?`keyboard`:`program`,{preventScroll:!0})}this.trigger()?.reposition()},{injector:this.injector})}restoreOrigin(){let t=this.isCompact()&&this.rootItems().length?this.menuButton()?.nativeElement:this.bar()?.nativeElement,n=this.returnOrigin?.isConnected&&this.returnOrigin.getClientRects().length&&this.document.defaultView?.getComputedStyle(this.returnOrigin).visibility!==`hidden`?this.returnOrigin:t;n&&this.focusMonitor.focusVia(n,this.keyboardOrigin?`keyboard`:`program`,{preventScroll:!0})}resolveOrigin(t){let e=t&&`currentTarget`in t?t.currentTarget:t,n=this.document.defaultView;return n&&e instanceof n.HTMLElement?e:this.isCompact()&&this.rootItems().length?this.menuButton()?.nativeElement:this.bar()?.nativeElement}isKeyboard(t){return!!t&&(`detail`in t?t.detail===0:`matches`in t&&t.matches(`:focus-visible`))}syncTabStops(){let t=this.primary()?.nativeElement;if(!t)return;let e=Array.from(t.querySelectorAll(`[role="menuitem"]`)).filter(o=>!o.matches(`:disabled, [aria-disabled="true"]`)),a=e.find(o=>o===this.document.activeElement)??e.find(o=>o.getAttribute(`aria-current`)===`page`)??e[0];for(let o of e)o.tabIndex=!this.isCompact()&&o===a?0:-1}observeLayout(){let t=this.document.defaultView,e=this.bar()?.nativeElement,n=this.primary()?.nativeElement,a=this.space()?.nativeElement;if(!t?.ResizeObserver||!e||!n||!a)return;let o=()=>{let d=e.getBoundingClientRect().width,u=d-a.clientWidth,x=n.classList.contains(`is-hidden`);x&&!this.previousCompactLayout&&(this.compactAdjustment=Math.max(0,this.expandedChrome-u)),x||(this.expandedChrome=u),this.previousCompactLayout=x,this.measuredWidth.set(d),this.overflowing.set(n.scrollWidth+u+(x?this.compactAdjustment:0)>d+1),this.rtl.set(t.getComputedStyle(this.nativeElement).direction===`rtl`)},r=new t.ResizeObserver(o);r.observe(e),r.observe(n),r.observe(a);let c=new t.MutationObserver(o);for(let d=this.nativeElement;d;d=d.parentElement)c.observe(d,{attributes:!0,attributeFilter:[`dir`]});o(),this.destroyRef.onDestroy(()=>{r.disconnect(),c.disconnect()})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-top-nav`]],viewQuery:function(e,n){e&1&&ok(n.bar,Ji,5,we$2)(n.primary,ea,5,we$2)(n.space,ta,5,we$2)(n.menuButton,na,5,we$2)(n.trigger,ia,5),e&2&&Eb(5)},hostVars:8,hostBindings:function(e,n){e&2&&(Ia$1(`--%NS%bx-top-nav-top`,n.resolvedConfig().top)(`--%NS%bx-top-nav-panel-width`,n.resolvedConfig().panelWidth)(`--%NS%bx-top-nav-panel-max-height`,n.resolvedConfig().panelMaxHeight),nr$1(`is-sticky`,n.resolvedConfig().position===`sticky`))},inputs:{config:[1,`config`],groups:[1,`groups`],itemTemplate:[1,`itemTemplate`],opened:[1,`opened`]},outputs:{opened:`openedChange`,itemSelected:`itemSelected`},exportAs:[`bxTopNav`],features:[sr([ne,ze$1])],decls:17,vars:26,consts:[[`bar`,``,`panelTrigger`,`bxMenuTrigger`],[`space`,``],[`menuButton`,``],[`primary`,``],[`panel`,``],[`tabindex`,`-1`,`bxSurface`,``,`menuPlacement`,`bottom`,1,`bx-top-nav-bar`,3,`menuOpened`,`menuClosing`,`menuClosed`,`bxSurfaceInteractive`,`bxOverlayContext`,`bxMenuTrigger`,`menuManual`,`menuHover`,`menuPinned`,`menuSide`,`menuLabel`],[1,`bx-top-nav-brand`],[1,`bx-top-nav-links`],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,`type`,`button`,`aria-haspopup`,`dialog`,1,`bx-top-nav-toggle`,3,`click`],[`name`,`menu`,`size`,`16`],[`tabindex`,`-1`,1,`bx-top-nav-primary`,3,`keydown`,`focusin`],[3,`item`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`dialog`,1,`bx-top-nav-search-toggle`,3,`bxTooltip`],[1,`bx-top-nav-actions`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`dialog`,1,`bx-top-nav-search-toggle`,3,`click`,`bxTooltip`],[`name`,`search`,`size`,`20`],[`data-bx-navigation-surface`,``,`role`,`dialog`,`tabindex`,`-1`,1,`bx-top-nav-panel`,3,`keydown`,`id`],[1,`bx-top-nav-panel-header`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,1,`bx-top-nav-close`,3,`click`],[`name`,`x`,`size`,`20`],[`subscriptSizing`,`dynamic`,1,`bx-top-nav-search`,3,`compact`,`placeholder`,`ariaLabel`,`clearLabel`,`ngModel`],[3,`menuParent`],[`data-bx-nav-scroll`,``,1,`bx-top-nav-scroll`,3,`id`],[`role`,`status`,`aria-live`,`polite`,1,`cdk-visually-hidden`],[`subscriptSizing`,`dynamic`,1,`bx-top-nav-search`,3,`ngModelChange`,`compact`,`placeholder`,`ariaLabel`,`clearLabel`,`ngModel`],[3,`back`,`navigate`,`menuParent`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-top-nav-items`],[`role`,`menu`,`tabindex`,`-1`,1,`bx-top-nav-items`,3,`keydown`],[3,`item`,`context`,`contextItems`,`searchResult`],[`role`,`status`,1,`bx-top-nav-empty`],[1,`bx-top-nav-section`],[1,`bx-top-nav-heading`,3,`is-active`],[3,`item`],[1,`bx-top-nav-heading`],[`size`,`20`,3,`name`,`contentTemplate`]],template:function(e,n){if(e&1&&(vo$1(0,`nav`,5,0),vr(`menuOpened`,function(){return n.panelOpened()})(`menuClosing`,function(){return n.navigationFocusService.remember()})(`menuClosed`,function(){return n.panelClosed()}),dd(3,sa,2,2,`div`,6),vo$1(4,`div`,7,1)(6,`button`,8,2),vr(`click`,function(o){return n.toggle(o)}),pd(8,`bx-icon`,9),Ko(),vo$1(9,`div`,10,3),vr(`keydown`,function(o){return n.rootKey(o)})(`focusin`,function(o){return n.rootFocus(o)}),gb(11,la,1,2,`bx-navigation-item`,11,Qt),Ko()(),dd(13,ca,2,4,`button`,12),dd(14,da,2,2,`div`,13),Ko(),ld(15,Ca,11,9,`ng-template`,null,4,zA)),e&2){let a,o,r=KT(16);wo(`bxSurfaceInteractive`,!1)(`bxOverlayContext`,NA(25,aa))(`bxMenuTrigger`,r)(`menuManual`,!0)(`menuHover`,!1)(`menuPinned`,!0)(`menuSide`,n.navigationStateService.config().side===`right`?`left`:`right`)(`menuLabel`,n.navigationStateService.parent()?.label??n.navigationStateService.text().ariaLabel),ko(`aria-label`,n.navigationStateService.text().ariaLabel),nd(3),ud((a=n.brandTemplate())?3:-1,a),nd(),nr$1(`is-empty`,!n.rootItems().length),nd(2),Ia$1(`display`,n.isCompact()&&n.rootItems().length?null:`none`),ko(`aria-label`,n.navigationStateService.text().openLabel)(`aria-expanded`,n.opened())(`aria-controls`,n.opened()?n.panelId:null),nd(3),nr$1(`is-hidden`,n.isCompact()),ko(`role`,n.rootItems().length?`menubar`:null)(`aria-label`,n.rootItems().length?n.navigationStateService.text().ariaLabel:null)(`aria-hidden`,n.isCompact()?!0:null)(`inert`,n.isCompact()?``:null),nd(2),vb(n.rootItems()),nd(2),ud(n.resolvedConfig().searchable?13:-1),nd(),ud((o=n.actionsTemplate())?14:-1,o)}},dependencies:[La$1,LK,NK,DN,_e$3,an,oD,aD,fl,dn,Pt,Re,De],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-nav-item-radius: var(--%NS%bx-top-nav-item-radius, var(--%NS%bx-rounded-md, 0.5rem));
  --%NS%bx-nav-item-gap: var(--%NS%bx-top-nav-item-gap, var(--%NS%bx-space-2, 0.5rem));
  --%NS%bx-nav-item-background: var(--%NS%bx-top-nav-item-background, transparent);
  --%NS%bx-nav-item-hover-background: var(--%NS%bx-top-nav-item-hover-background, var(--%NS%bx-accent-subtle));
  --%NS%bx-nav-item-active-background: var(--%NS%bx-top-nav-item-active-background, var(--%NS%bx-accent-subtle));
  display: block;
  min-width: 0;
  width: 100%;
  font-family: inherit;
  color: var(--%NS%bx-text-primary);
}
.is-sticky[_nghost-%COMP%] {
  position: sticky;
  inset-block-start: var(--%NS%bx-top-nav-top, 0);
  z-index: 200;
}
.bx-top-nav-bar[_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-top-nav-material-opacity, clamp(0.52, var(--%NS%bx-glass-material-opacity, 0.4561) + 0.45, 1));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-top-nav-gap, var(--%NS%bx-space-2, 0.5rem));
  box-sizing: border-box;
  min-height: var(--%NS%bx-top-nav-height, 3.75rem);
  padding-block: var(--%NS%bx-top-nav-padding-block, var(--%NS%bx-space-2, 0.5rem));
  padding-inline: var(--%NS%bx-top-nav-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  border-radius: var(--%NS%bx-top-nav-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
.bx-top-nav-brand[_ngcontent-%COMP%], 
.bx-top-nav-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.bx-top-nav-brand[_ngcontent-%COMP%] {
  flex: 0 1 auto;
}
.bx-top-nav-actions[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  justify-content: flex-end;
}
.bx-top-nav-links[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  position: relative;
  flex: 1;
  min-width: 2.5rem;
  min-height: 2.5rem;
  overflow: hidden;
}
.bx-top-nav-links.is-empty[_ngcontent-%COMP%] {
  min-width: 0;
  min-height: 0;
}
.bx-top-nav-primary[_ngcontent-%COMP%] {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--%NS%bx-nav-item-gap);
  width: max-content;
}
.bx-top-nav-primary.is-hidden[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
}
.bx-top-nav-toggle[_ngcontent-%COMP%], 
.bx-top-nav-search-toggle[_ngcontent-%COMP%], 
.bx-top-nav-close[_ngcontent-%COMP%] {
  flex: none;
  width: var(--%NS%bx-space-10, 2.5rem);
  height: var(--%NS%bx-space-10, 2.5rem);
  padding: 0;
}
.bx-top-nav-search-toggle[_ngcontent-%COMP%], 
.bx-top-nav-close[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.bx-top-nav-panel[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-height: 0;
  width: var(--%NS%bx-top-nav-panel-width, 24rem);
  max-width: calc(100dvw - var(--%NS%bx-space-4, 1rem));
  max-height: min(var(--%NS%bx-top-nav-panel-max-height, 32rem), var(--%NS%bx-top-nav-available-height, calc(100dvh - var(--%NS%bx-space-4, 1rem))));
  overflow: hidden;
  background: var(--%NS%bx-bg-surface);
  color: var(--%NS%bx-text-primary);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-top-nav-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-top-nav-panel[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-top-nav-panel[_ngcontent-%COMP%] {
  box-shadow: var(--%NS%bx-shadow-lg, 0 12px 20px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1));
}
.bx-top-nav-panel-header[_ngcontent-%COMP%] {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.bx-top-nav-panel-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.bx-top-nav-search[_ngcontent-%COMP%] {
  display: block;
  flex: none;
  padding-inline: var(--%NS%bx-space-2, 0.5rem);
  padding-block-end: var(--%NS%bx-space-1, 0.25rem);
}
.bx-top-nav-search[_ngcontent-%COMP%]:has(+ bx-navigation-level) {
  padding-block-end: 0;
}
.bx-top-nav-scroll[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: var(--%NS%bx-space-2, 0.5rem);
  overflow: hidden auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
  scroll-behavior: auto;
}
.bx-top-nav-items[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-nav-item-gap);
}
.bx-top-nav-section[_ngcontent-%COMP%]    + .bx-top-nav-section[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.bx-top-nav-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin: 0 0 var(--%NS%bx-space-1, 0.25rem);
  padding: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.bx-top-nav-heading.is-active[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
}
.bx-top-nav-empty[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-secondary);
}
@media (forced-colors: active) {
  .bx-top-nav-panel[_ngcontent-%COMP%] {
    border-color: CanvasText;
  }
}`]})};var gt=class i{templateRef=b(Wt);static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[`ng-template`,`bxStepContent`,``]]})};var bt=class i{templateRef=b(Wt);static ngTemplateContextGuard(t,e){return!!t&&!!e}static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[`ng-template`,`bxStepLabel`,``]]})};var Ma=[`content`];var Ia=[`*`];function Ta(i,t){i&1&&gd(0)}var ft=class i{directContent=Fz(`content`);lazyContent=Gk(gt);customLabel=Gk(bt);definition=W(()=>({id:this.id(),label:this.label(),description:this.description(),icon:this.icon(),iconTemplate:this.iconTemplate(),disabled:this.disabled(),optional:this.optional(),editable:this.editable(),completed:this.completed(),skipped:this.skipped(),valid:this.valid(),validation:this.validation(),error:this.error(),loading:this.loading(),statusText:this.statusText(),canExit:this.canExit(),canEnter:this.canEnter(),content:this.lazyContent()?.templateRef??this.directContent(),labelTemplate:this.customLabel()?.templateRef}));id=J$1.required();label=J$1.required();description=J$1();iconTemplate=J$1(void 0);icon=J$1();disabled=J$1(!1,{transform:Ze});optional=J$1(!1,{transform:Ze});editable=J$1(!0,{transform:Ze});completed=J$1();skipped=J$1();valid=J$1();validation=J$1();error=J$1(!1,{transform:Ze});loading=J$1(!1,{transform:Ze});statusText=J$1();canExit=J$1();canEnter=J$1();static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-step`]],contentQueries:function(e,n,a){e&1&&vd(a,n.lazyContent,gt,5)(a,n.customLabel,bt,5),e&2&&Eb(2)},viewQuery:function(e,n){e&1&&ok(n.directContent,Ma,5),e&2&&Eb()},inputs:{id:[1,`id`],label:[1,`label`],description:[1,`description`],iconTemplate:[1,`iconTemplate`],icon:[1,`icon`],disabled:[1,`disabled`],optional:[1,`optional`],editable:[1,`editable`],completed:[1,`completed`],skipped:[1,`skipped`],valid:[1,`valid`],validation:[1,`validation`],error:[1,`error`],loading:[1,`loading`],statusText:[1,`statusText`],canExit:[1,`canExit`],canEnter:[1,`canEnter`]},ngContentSelectors:Ia,decls:2,vars:0,consts:[[`content`,``]],template:function(e,n){e&1&&(hd(),Gy(0,Ta,1,0,`ng-template`,null,0,zA))},styles:[`
[_nghost-%COMP%] {
  display: none;
}`]})};var Vt={label:`Progress`,back:`Back`,next:`Next`,finish:`Finish`,skip:`Skip`,pending:`Pending`,awaitingConfirmation:`Awaiting confirmation`,active:`Current step`,completed:`Completed`,skipped:`Skipped`,error:`Error`,loading:`Loading`,disabled:`Disabled`,optional:`Optional`,invalid:`Check this step before continuing`,rejected:`Navigation was not accepted`,position:`Step {index} of {count}: {label}`};var zn$1={inactive:.18,completed:.5,active:1.1,error:1.25};var Dn$1=1.12;var An=s$3(r({},kr.fluid),{mass:kr.fluid.mass*Dn$1**2,damping:kr.fluid.damping*Dn$1});function ot(i){return(i.valid??(typeof i.validation?.valid==`function`?i.validation.valid():i.validation?.valid)??!0)&&!xt(i)&&!i.error}function xt(i){return!!i.loading||!!(typeof i.validation?.pending==`function`?i.validation.pending():i.validation?.pending)}async function Vn$1(i,t){if(t.signal.aborted)return!1;if(!i)return!0;let e=i(t);if(typeof e==`boolean`)return e;let n=Kg(e)?OD(e.pipe(to$2(Si(t.signal,`abort`)),vp(!1))):e;return new Promise((a,o)=>{let r=()=>a(!1);t.signal.addEventListener(`abort`,r,{once:!0}),n.then(a,o).finally(()=>t.signal.removeEventListener(`abort`,r)),t.signal.aborted&&r()})}function Xt(i,t){let e=i.ownerDocument,n=e.defaultView,a=t.parentElement;if(!n||!a)throw new Error(`Stepper magnification requires a rendered track.`);let o=`bx-step-lens-${aZ()}`,r=D=>`url("${e.URL.split(`#`)[0]}#${D}")`,c=i.style.getPropertyValue(`mask-image`),d=i.style.getPropertyPriority(`mask-image`),u=/* @__PURE__ */ new Map,x=e.createElement(`div`),_=e.createElement(`div`),w=e.createElement(`div`),M=e.createElementNS(`http://www.w3.org/2000/svg`,`svg`),N=e.createElementNS(`http://www.w3.org/2000/svg`,`svg`),I=e.createElementNS(`http://www.w3.org/2000/svg`,`g`),X=e.createElementNS(`http://www.w3.org/2000/svg`,`g`),xe=(D,Y,H)=>{let J=e.createElementNS(`http://www.w3.org/2000/svg`,Y);for(let[Ne,Ce]of Object.entries(H))J.setAttribute(Ne,Ce);return D.append(J),J};x.classList.add(`step-vector-lens`),x.setAttribute(`aria-hidden`,`true`);for(let D of[x,_,w,M,N])Object.assign(D.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,borderRadius:`inherit`,overflow:`hidden`,pointerEvents:`none`});x.style.zIndex=`2`,w.style.clipPath=`ellipse(24% 24% at 50% 50%)`,_.style.maskImage=`radial-gradient(ellipse 24% 24% at 50% 50%, transparent calc(100% - 0.5px), black 100%)`;for(let D of[M,N])D.setAttribute(`focusable`,`false`);M.append(I),N.append(X),w.append(M),_.append(N),x.append(_,w),t.append(x);let re=null,rt=0,st=0,lt=1.3,He=!1,ct=!1,Ae=()=>{if(He||!re)return;let[D,Y,H,J,Ne,Ce]=re,pe=t.dataset.bxRefraction===`true`&&!ct;if(x.style.display=pe?`block`:`none`,!pe){c?i.style.setProperty(`mask-image`,c,d):i.style.removeProperty(`mask-image`);return}i.style.setProperty(`mask-image`,`radial-gradient(ellipse var(--bx-stepper-optic-rx) var(--bx-stepper-optic-ry) at var(--bx-stepper-optic-x) var(--bx-stepper-optic-y), transparent calc(100% - 0.5px), black 100%)`);let Fe=t.querySelector(`filter`)?.id;Fe&&(_.style.filter=r(Fe));for(let pt of[M,N])pt.setAttribute(`viewBox`,`0 0 ${H} ${J}`);for(let pt of[I,X])pt.setAttribute(`transform`,`translate(${H/2} ${J/2}) scale(${lt}) translate(${-D-H/2} ${-Y-J/2})`);i.style.setProperty(`--bx-stepper-optic-x`,`${D+H/2-rt}px`),i.style.setProperty(`--bx-stepper-optic-y`,`${Y+J/2-st}px`),i.style.setProperty(`--bx-stepper-optic-rx`,`${H/2*Ne}px`),i.style.setProperty(`--bx-stepper-optic-ry`,`${J/2*Ce}px`)},Ve=()=>{if(He)return;let D=a.getBoundingClientRect(),Y=parseFloat(n.getComputedStyle(a).width),H=D.width>0&&Y>0?D.width/Y:1,J=i.getBoundingClientRect(),Ne=parseFloat(n.getComputedStyle(t).getPropertyValue(`--bx-stepper-magnification`));lt=Number.isFinite(Ne)?Math.max(1,Math.min(2,Ne)):1.3,rt=(J.x-D.x)/H,st=(J.y-D.y)/H,ct=!!i.querySelector(`bx-loading-spinner`),I.replaceChildren();let Ce=[...i.querySelectorAll(`.step-connector, .step-connector-fill, .marker-content`)];i.matches(`.marker-content`)&&Ce.unshift(i);for(let pe of Ce){let Fe=pe.getBoundingClientRect(),pt=n.getComputedStyle(pe),qn=(Fe.x-D.x)/H,Kn=(Fe.y-D.y)/H,Un=Fe.width/H,Qn=Fe.height/H;if(pe.matches(`.step-connector, .step-connector-fill`)){xe(I,`rect`,{x:String(qn),y:String(Kn),width:String(Un),height:String(Qn),fill:pt.backgroundColor});continue}let Ft=Array.from(pe.querySelectorAll(`svg, .marker-symbol:not(bx-icon)`));Ft.length||Ft.push(pe);for(let he of Ft){let Me=he.getBoundingClientRect(),St=n.getComputedStyle(he),Bt=1,Zt=1;for(let se=he;se;se=se.parentElement){let mt=n.getComputedStyle(se),Jt=Number.parseFloat(mt.scale);if(Bt*=Number(mt.opacity),Number.isFinite(Jt)&&(Zt*=Jt),se===pe)break}if(he instanceof n.SVGSVGElement){if(!he.id){let mt=`${o}-icon-${u.size}`;u.set(he,mt),he.id=mt}let se=xe(I,`use`,{href:`#${he.id}`,x:String((Me.x-D.x)/H),y:String((Me.y-D.y)/H),width:String(Me.width/H),height:String(Me.height/H),opacity:String(Bt)});se.style.color=St.color}else{let se=xe(I,`text`,{x:String((Me.x+Me.width/2-D.x)/H),y:String((Me.y+Me.height/2-D.y)/H),"text-anchor":`middle`,"dominant-baseline":`central`,opacity:String(Bt)});se.textContent=he.textContent?.trim()??``,se.style.font=St.font,se.style.fontSize=`${Number.parseFloat(St.fontSize)*Zt}px`,se.style.fill=St.color}}}X.replaceChildren(...Array.from(I.children,pe=>pe.cloneNode(!0))),Ae()},dt=new n.MutationObserver(D=>{D.some(Y=>Y.type!==`attributes`||Y.attributeName!==`style`||Y.target instanceof n.Element&&Y.target.classList.contains(`bx-visual-layer`))&&Ve()}),Ge=new n.MutationObserver(Ve);dt.observe(i,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[`class`,`style`,`data-status`]}),Ge.observe(t,{attributes:!0,attributeFilter:[`data-bx-refraction`]});for(let D=i.parentElement;D;D=D.parentElement)Ge.observe(D,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});return Ve(),{source:i,lens:t,refresh:Ve,update(D,Y,H,J,Ne,Ce){re=[D,Y,H,J,Ne,Ce],Ae()},destroy(){He=!0,dt.disconnect(),Ge.disconnect(),x.remove(),c?i.style.setProperty(`mask-image`,c,d):i.style.removeProperty(`mask-image`);for(let D of[`x`,`y`,`rx`,`ry`])i.style.removeProperty(`--bx-stepper-optic-${D}`);for(let[D,Y]of u)D.id===Y&&D.removeAttribute(`id`);u.clear()}}}var ht=class i{completedState=G$1(/* @__PURE__ */ new Set);skippedState=G$1(/* @__PURE__ */ new Set);attemptedState=G$1(/* @__PURE__ */ new Set);pendingState=G$1(null);finishedState=G$1(!1);completed=this.completedState.asReadonly();skipped=this.skippedState.asReadonly();attempted=this.attemptedState.asReadonly();pending=this.pendingState.asReadonly();finished=this.finishedState.asReadonly();controller=null;constructor(){b(he$2).onDestroy(()=>this.cancel())}isComplete(t){return(t.completed??this.completedState().has(t.id))&&ot(t)}isSkipped(t){return t.skipped??this.skippedState().has(t.id)}cancel(){this.controller?.abort(),this.controller=null,this.pendingState.set(null)}reset(){this.cancel(),this.completedState.set(/* @__PURE__ */ new Set),this.skippedState.set(/* @__PURE__ */ new Set),this.attemptedState.set(/* @__PURE__ */ new Set),this.finishedState.set(!1)}reconcile(t){for(let e of[this.completedState,this.skippedState,this.attemptedState])[...e()].some(n=>!t.has(n))&&e.update(n=>new Set([...n].filter(a=>t.has(a))))}async transition(t,e){let n=e(),a=n.steps.find(_=>_.id===n.activeId)??null,o=this.isFinishing(n,t),r$2=o?null:n.steps.find(_=>_.id===t.id)??null,c={request:t,fromId:a?.id??null,toId:r$2?.id??null};if(this.pending())return s$3(r({},c),{outcome:`busy`});if(this.finished())return s$3(r({},c),{outcome:`rejected`,reason:`completed`});let d=this.check(n,t);if(d)return r(r({},c),d);let u=new AbortController,x={request:t,from:a,to:r$2,signal:u.signal};this.controller=u,this.pendingState.set(t);try{for(let N of[a?.canExit,r$2?.canEnter,n.guard]){let I=await Vn$1(N,x);if(u.signal.aborted)return s$3(r({},c),{outcome:`cancelled`});if(!I)return s$3(r({},c),{outcome:`rejected`,reason:`guard`})}let _=e();if(_.activeId!==n.activeId||_.steps!==n.steps)return s$3(r({},c),{outcome:`cancelled`});let w=this.check(_,t);if(w)return r(r({},c),w);let M=o||t.index>n.steps.findIndex(N=>N.id===n.activeId);return a&&M&&(t.action===`skip`?(this.skippedState.update(N=>/* @__PURE__ */ new Set([...N,a.id])),this.completedState.update(N=>new Set([...N].filter(I=>I!==a.id)))):(this.completedState.update(N=>/* @__PURE__ */ new Set([...N,a.id])),this.skippedState.update(N=>new Set([...N].filter(I=>I!==a.id))))),o&&this.finishedState.set(!0),s$3(r({},c),{outcome:`accepted`})}catch(_){return u.signal.aborted?s$3(r({},c),{outcome:`cancelled`}):s$3(r({},c),{outcome:`error`,error:_})}finally{this.controller===u&&(this.controller=null,this.pendingState.set(null))}}isFinishing(t,e){return e.action===`finish`||e.action===`skip`&&e.id===t.activeId}check(t,e){let n=t.steps.findIndex(d=>d.id===t.activeId),a=t.steps[n],o=this.isFinishing(t,e),r=o?null:t.steps.find(d=>d.id===e.id),c=o||e.index>n;return!a||!o&&(!r||r.disabled||this.isComplete(r)&&r.editable===!1)?{outcome:`rejected`,reason:`unavailable`}:e.action===`skip`&&!a.optional?{outcome:`rejected`,reason:`unavailable`}:c&&(xt(a)||e.action!==`skip`&&!ot(a))?(this.attemptedState.update(d=>/* @__PURE__ */ new Set([...d,a.id])),a.validation?.markAllAsTouched?a.validation.markAllAsTouched():a.validation?.markAsTouched?.(),{outcome:`invalid`,reason:`validation`}):c&&(t.linear||o)&&t.steps.slice(0,o?t.steps.length:e.index).some(x=>x.disabled||x.optional?!1:x.id===a.id?x.completed===!1||!ot(x):!this.isComplete(x))?{outcome:`rejected`,reason:`linear`}:null}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac})};var Fn$1=new R$3(`BX_STEPPER_DEFAULTS`);var wa=[`stepList`];var Oa=[`selection`];var Pa=[`marker`];var ka=[`connector`];var Ea=[`trigger`];var La=[`panel`];var Ra=[[[`bx-step`]]];var Da=[`bx-step`];var Yt=(i,t)=>({$implicit:i,index:t});var za=(i,t,e)=>({$implicit:i,index:t,status:e});var Hn$1=(i,t)=>t.step.id;function Aa(i,t){if(i&1&&(vo$1(0,`span`,16),yA(1),Ko()),i&2){let e=Zo(2);nd(),bk(e.progressDisplay())}}function Va(i,t){if(i&1&&(vo$1(0,`div`,15)(1,`span`),yA(2),Ko(),dd(3,Aa,2,1,`span`,16),Ko(),pd(4,`bx-progress-bar`,17)),i&2){let e=Zo();nd(2),bk(e.summary()),nd(),ud(e.showPercentage()?3:-1),nd(),wo(`value`,e.progress())(`label`,e.text().label)}}function Fa(i,t){i&1&&(vo$1(0,`span`,19,3),pd(2,`span`,21),Ko()),i&2&&(wo(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1),nd(2),wo(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1))}function Ba(i,t){if(i&1&&(vo$1(0,`li`,18),dd(1,Fa,3,4,`span`,19),Zs(2,20),Ko()),i&2){let e=t.$implicit,n=t.$index,a=t.$count,o=Zo(),r=KT(11);nr$1(`is-error`,e.status===`error`)(`is-current`,e.step.id===o.selectedStep()?.id)(`is-complete`,e.complete)(`is-awaiting-confirmation`,e.awaitingConfirmation)(`is-unavailable`,o.unavailable(e.step)),ko(`data-status`,e.status),nd(),ud(o.variant()===`steps`&&n!==a-1?1:-1),nd(),wo(`ngTemplateOutlet`,r)(`ngTemplateOutletContext`,OA(14,Yt,e,n))}}function Ha(i,t){if(i&1&&pd(0,`span`,22,4),i&2){let e=Zo();Ia$1(`--%NS%step-selection-color`,e.selectionColor()),nr$1(`is-lens`,e.hasTravelingLens()),wo(`bxSurfaceGlassiness`,e.hasTravelingLens()?e.glassiness()??`auto`:`off`)(`bxSurfaceLocalRefraction`,e.hasTravelingLens())(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)}}function Ga(i,t){if(i&1){let e=wb();vo$1(0,`button`,26,5),vr(`click`,function(a){ml(e);let o=Zo().$implicit,r=Zo();return bl(r.activate(a,o.step.id))})(`keydown`,function(a){ml(e);let o=Zo().$implicit,r=Zo();return bl(r.onKey(a,o.step.id))}),Zs(2,20),Ko()}if(i&2){let e=Zo(),n=e.$implicit,a=e.index,o=Zo(),r=KT(13);wo(`bxSurfaceGlassiness`,o.variant()===`cards`?o.glassiness():`off`)(`bxSurfaceInteractive`,o.surfaceEffects()&&!o.isReadonly()&&!o.unavailable(n.step))(`bxSurfaceEmission`,o.surfaceEffects()?n.status===`error`?`var(--bx-text-danger)`:`var(--bx-stepper-color, var(--bx-accent))`:!1)(`bxSurfaceEmissionOrigin`,o.variant()===`cards`?void 0:`.marker`)(`bxSurfaceEmissionStrength`,n.status===`error`?o.emissionStrength.error:n.step.id===o.selectedStep()?.id?o.emissionStrength.active:n.complete?o.emissionStrength.completed:o.emissionStrength.inactive)(`id`,n.triggerId)(`tabIndex`,o.tabIndex(n.step.id))(`disabled`,o.unavailable(n.step)),ko(`data-step-id`,n.step.id)(`aria-current`,n.step.id===o.selectedStep()?.id?`step`:null)(`aria-controls`,o.mode()===`wizard`&&n.step.content?n.panelId:null)(`aria-describedby`,n.triggerId+`-detail`)(`aria-disabled`,o.isReadonly()||o.pending()!==null||o.isComplete()?`true`:null)(`aria-label`,n.label),nd(2),wo(`ngTemplateOutlet`,r)(`ngTemplateOutletContext`,OA(16,Yt,n,a))}}function ja(i,t){if(i&1&&(vo$1(0,`div`,24),Zs(1,20),Ko()),i&2){let e=Zo(),n=e.$implicit,a=e.index,o=Zo(),r=KT(13);wo(`bxSurfaceGlassiness`,o.variant()===`cards`?o.glassiness():`off`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)(`id`,n.triggerId),ko(`aria-current`,n.step.id===o.selectedStep()?.id?`step`:null),nd(),wo(`ngTemplateOutlet`,r)(`ngTemplateOutletContext`,OA(7,Yt,n,a))}}function Wa(i,t){if(i&1&&(dd(0,Ga,3,19,`button`,23)(1,ja,2,10,`div`,24),vo$1(2,`span`,25),yA(3),Ko()),i&2){let e=t.$implicit,n=Zo();ud(n.interactive()?0:1),nd(2),wo(`id`,e.triggerId+`-detail`),nd(),hk(``,e.description,` `,e.detail)}}function $a(i,t){if(i&1&&pd(0,`bx-loading-spinner`,29),i&2){let e=Zo(2);wo(`size`,e.markerIconSize())(`decorative`,!0)}}function qa(i,t){i&1&&(vo$1(0,`span`,30),yA(1,`!`),Ko())}function Ka(i,t){i&1&&(vo$1(0,`span`,30),yA(1,`−`),Ko())}function Ua(i,t){if(i&1&&pd(0,`bx-icon`,31),i&2){let e=Zo(2);wo(`animated`,!1)(`size`,e.markerIconSize())}}function Qa(i,t){i&1&&(vo$1(0,`span`,30),yA(1,`✓`),Ko())}function Xa(i,t){if(i&1&&pd(0,`bx-icon`,32),i&2){let e=Zo().$implicit,n=Zo();wo(`animated`,!1)(`size`,n.markerIconSize())(`name`,e.step.icon)(`contentTemplate`,e.step.iconTemplate)}}function Ya(i,t){if(i&1&&(vo$1(0,`span`,30),yA(1),Ko()),i&2){let e=Zo().index;nd(),bk(e+1)}}function Za(i,t){if(i&1&&pd(0,`span`,33),i&2){let e=Zo(2);wo(`bxSurfaceGlassiness`,e.glassiness()??`auto`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)}}function Ja(i,t){if(i&1&&Zs(0,20),i&2){let e=Zo(),n=e.$implicit,a=e.index;wo(`ngTemplateOutlet`,n.step.labelTemplate)(`ngTemplateOutletContext`,jA(2,za,n.step,a,n.status))}}function eo$1(i,t){if(i&1&&yA(0),i&2){let e=Zo().$implicit;Cb(` `,e.label,` `)}}function to$1(i,t){if(i&1&&(vo$1(0,`span`,36),yA(1),Ko()),i&2){let e=Zo().$implicit;nd(),bk(e.description)}}function no$1(i,t){if(i&1&&(vo$1(0,`span`,38),yA(1),Ko()),i&2){let e=Zo().$implicit;nd(),bk(e.label)}}function io$1(i,t){if(i&1&&(vo$1(0,`span`,27,6)(2,`span`,28),dd(3,$a,1,2,`bx-loading-spinner`,29)(4,qa,2,0,`span`,30)(5,Ka,2,0,`span`,30)(6,Ua,1,2,`bx-icon`,31)(7,Qa,2,0,`span`,30)(8,Xa,1,4,`bx-icon`,32)(9,Ya,2,1,`span`,30),Ko(),dd(10,Za,1,3,`span`,33),Ko(),vo$1(11,`span`,34)(12,`span`,35),dd(13,Ja,1,6,`ng-container`,20)(14,eo$1,1,1),Ko(),dd(15,to$1,2,1,`span`,36),vo$1(16,`span`,37),yA(17),Ko()(),dd(18,no$1,2,1,`span`,38)),i&2){let e=t.$implicit,n=Zo();wo(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)(`bxSurfaceGlassiness`,n.glassiness()),nd(3),ud(e.status===`loading`?3:e.status===`error`?4:e.status===`skipped`?5:e.awaitingConfirmation?6:e.complete?7:e.step.icon||e.step.iconTemplate?8:9),nd(7),ud(e.step.id===n.selectedStep()?.id&&(n.variant()===`cards`||n.variant()===`progress`)?10:-1),nd(3),ud(e.step.labelTemplate?13:14),nd(2),ud(n.showDescriptions()&&e.description?15:-1),nd(2),bk(e.detail),nd(),ud(n.interactive()?-1:18)}}function ao$1(i,t){if(i&1&&(vo$1(0,`div`,39),Zs(1,42),Ko()),i&2){let e=Zo(2);ko(`aria-label`,e.text().completed),nd(),wo(`ngTemplateOutlet`,e.completionContent())}}function oo$1(i,t){if(i&1&&Zs(0,42),i&2){let e=Zo(2).$implicit;wo(`ngTemplateOutlet`,e.step.content)}}function ro$1(i,t){if(i&1&&(vo$1(0,`section`,43,7),dd(2,oo$1,1,1,`ng-container`,42),Ko()),i&2){let e=Zo().$implicit,n=Zo(3);wo(`id`,e.panelId)(`hidden`,e.step.id!==n.selectedStep()?.id),ko(`data-step-id`,e.step.id)(`aria-labelledby`,e.triggerId),nd(2),ud(n.renderContent(e.step.id)?2:-1)}}function so$1(i,t){if(i&1&&dd(0,ro$1,3,5,`section`,43),i&2){let e=t.$implicit;ud(e.step.content?0:-1)}}function lo$1(i,t){if(i&1&&(vo$1(0,`div`,40),gb(1,so$1,1,1,null,null,Hn$1),Ko()),i&2){let e=Zo(2);nd(),vb(e.rows())}}function co$1(i,t){if(i&1){let e=wb();vo$1(0,`button`,44),vr(`click`,function(){ml(e);let a=Zo(3);return bl(a.skip(`controls`))}),yA(1),Ko()}if(i&2){let e=Zo(3);wo(`disabled`,e.isReadonly()||e.pending()!==null),nd(),bk(e.text().skip)}}function po$1(i,t){if(i&1){let e=wb();vo$1(0,`div`,41)(1,`button`,44),vr(`click`,function(){ml(e);let a=Zo(2);return bl(a.previous(`controls`))}),yA(2),Ko(),vo$1(3,`div`,45),dd(4,co$1,2,2,`button`,46),vo$1(5,`button`,47),vr(`click`,function(){ml(e);let a=Zo(2);return bl(a.hasNext()?a.next(`controls`):a.finish(`controls`))}),yA(6),Ko()()()}if(i&2){let e=Zo(2);nd(),wo(`disabled`,!e.hasPrevious()||e.isReadonly()||e.pending()!==null),nd(),Cb(` `,e.text().back,` `),nd(2),ud(e.selectedStep()?.optional?4:-1),nd(),wo(`disabled`,e.isReadonly())(`loading`,e.pending()!==null),nd(),Cb(` `,e.hasNext()?e.text().next:e.text().finish,` `)}}function mo$1(i,t){if(i&1&&(dd(0,ao$1,2,2,`div`,39)(1,lo$1,3,0,`div`,40),dd(2,po$1,7,6,`div`,41)),i&2){let e=Zo();ud(e.isComplete()&&e.completionContent()?0:1),nd(2),ud(e.controls()&&e.selectedStep()&&!e.isComplete()?2:-1)}}var Bn$1=class i{i18n=b(sJ,{optional:!0});defaults=b(Fn$1,{optional:!0});destroyRef=b(he$2);nativeElement=b(we$2).nativeElement;stepperWorkflowService=b(ht);bxA11yService=b(Vr);instanceId=`bx-stepper-${aZ()}`;localMagnifiers=/* @__PURE__ */ new Map;markerMotions=/* @__PURE__ */ new Map;markerStatuses=/* @__PURE__ */ new Map;validationRevision=G$1(0);visited=G$1(/* @__PURE__ */ new Set);focusTarget=G$1(null);focusedId=G$1(null);transitionState=G$1(null);confirmationState=G$1(null);feedback=G$1(null);definitions=W(()=>{let t=this.steps(),e=this.projectedSteps();if(t!==void 0&&e.length)throw new Error(`bx-stepper: use either steps or projected bx-step definitions, never both.`);let n=t??e.map(o=>o.definition()),a=/* @__PURE__ */ new Set;for(let o of n){if(!o.id.trim()||a.has(o.id))throw new Error(`bx-stepper: nonempty unique step IDs are required (${JSON.stringify(o.id)}).`);a.add(o.id)}return n});awaitingStepId=W(()=>{let t=this.confirmationState(),e=this.selectedStep()?.id;if(this.mode()!==`wizard`||this.selectionMode()!==`controlled`||this.pending()||this.isComplete()||this.isReadonly()||t?.outcome!==`accepted`||!t.toId||t.toId===e||t.fromId!==e)return null;let n=this.definitions().find(a=>a.id===t.toId);return n&&!this.unavailable(n)?n.id:null});stepList=Fz(`stepList`);selection=Fz(`selection`);projectedSteps=Vz(ft);markers=Bz(`marker`);connectors=Bz(`connector`);triggers=Bz(`trigger`);panels=Bz(`panel`);text=W(()=>{let t=Object.keys(Vt);return Object.fromEntries(t.map(e=>[e,rJ(this.labels()[e]??this.defaults?.labels?.[e]??Vt[e],this.i18n)]))});interactive=W(()=>this.mode()!==`indicator`||this.indicatorInteractive());hasTravelingLens=W(()=>this.variant()===`steps`||this.variant()===`dots`);emissionStrength=zn$1;selectionColor=W(()=>this.rows().find(t=>t.step.id===this.selectedStep()?.id)?.status===`error`?`var(--bx-bg-danger)`:`var(--step-color)`);markerIconSize=W(()=>this.size()===`sm`?16:this.size()===`lg`?20:18);rows=W(()=>(this.validationRevision(),this.definitions().map(t=>{let e=this.status(t),n=this.awaitingStepId()===t.id,a=[n?this.text().awaitingConfirmation:this.text()[e],t.optional?this.text().optional:``,rJ(t.statusText,this.i18n)].filter(Boolean).join(` · `);return{step:t,label:rJ(t.label,this.i18n),description:rJ(t.description,this.i18n),detail:a,status:e,awaitingConfirmation:n,complete:this.stepperWorkflowService.isComplete(t),triggerId:`${this.instanceId}-trigger-${encodeURIComponent(t.id)}`,panelId:`${this.instanceId}-panel-${encodeURIComponent(t.id)}`}})));summary=W(()=>{let e={index:this.definitions().findIndex(o=>o.id===this.selectedStep()?.id)+1,count:this.definitions().length,label:rJ(this.selectedStep()?.label,this.i18n),percent:Math.round(this.progress())},n=this.labels().position??this.defaults?.labels?.position??Vt.position;return rJ(n,this.i18n,e).replace(/\{(index|count|label|percent)\}/g,(o,r)=>String(e[r]))});progressDisplay=W(()=>{if(this.progressFormat()===`percentage`)return`${this.progress().toFixed(0)}%`;this.validationRevision();let t=this.definitions().filter(n=>!n.disabled);return`${t.filter(n=>this.stepperWorkflowService.isComplete(n)).length}/${t.length}`});announcement=W(()=>{if(this.isComplete())return this.text().completed;if(this.pending())return this.text().loading;let t=this.feedback();return t?this.text()[t]:``});hasPrevious=W(()=>this.neighbor(-1)!==void 0);hasNext=W(()=>this.neighbor(1)!==void 0);selectedStep=W(()=>{let t=this.definitions();return t.find(e=>e.id===this.activeStep()&&!e.disabled)??t.find(e=>!e.disabled)??null});isReadonly=W(()=>this.readOnly()||this.readonly());pending=this.stepperWorkflowService.pending;isComplete=this.stepperWorkflowService.finished;lastTransition=this.transitionState.asReadonly();progress=W(()=>{this.validationRevision();let t=this.progressValue(),e=this.definitions().filter(n=>!n.disabled);return t!==void 0?Number.isFinite(t)?Math.min(100,Math.max(0,t)):0:e.length?e.filter(n=>this.stepperWorkflowService.isComplete(n)).length/e.length*100:0});mode=J$1(`indicator`);steps=J$1();variant=J$1(`steps`);size=J$1(`md`);orientation=J$1(`horizontal`);responsive=J$1(`scroll`);showLabels=J$1(!0,{transform:Ze});showDescriptions=J$1(!0,{transform:Ze});indicatorInteractive=J$1(!1,{transform:Ze});readOnly=J$1(!1,{transform:Ze});readonly=J$1(!1,{transform:Ze});linear=J$1(!0,{transform:Ze});selectionMode=J$1(`internal`);beforeTransition=J$1();controls=J$1(!0,{transform:Ze});contentPolicy=J$1(`retained`);focusOnChange=J$1(!0,{transform:Ze});completionContent=J$1();progressValue=J$1();progressFormat=J$1(`percentage`);showPercentage=J$1(!1,{transform:Ze});labels=J$1({});glassiness=J$1();surfaceEffects=J$1(!0,{transform:Ze});activeStep=Lz(null);stepRequested=Uk();selectionChanged=Uk();transitionFinished=Uk();completed=Uk();previousId=null;selectionMotion;selectionMagnifier;selectionLayout=null;selectionSize=null;selectionTarget=null;constructor(){Kk(()=>{let t=this.rows(),e=this.selectedStep()?.id,n=this.bxA11yService.isReducedMotion(),a=this.markers().map(o=>o.nativeElement);for(let[o,r]of this.markerMotions)a.includes(o)||(r.destroy(),this.markerMotions.delete(o),this.markerStatuses.delete(o));a.forEach((o,r)=>{let c=t[r],u=o.parentElement?.parentElement;if(!c||!u)return;let x=[c.step.id===e?1:0,c.complete?1:0],_=this.markerMotions.get(o),w=_??es(x,([M,N])=>{Jn$2(u,{"--step-activation":String(M),"--step-completion":String(Math.max(0,Math.min(1,N)))})},kr.elastic);this.markerMotions.set(o,w),w.retarget(x,n||!_),this.markerStatuses.get(o)!==c.status&&(this.markerStatuses.set(o,c.status),Xn$2(o,!0))})}),this.destroyRef.onDestroy(()=>{for(let t of this.markerMotions.values())t.destroy();this.markerMotions.clear(),this.markerStatuses.clear(),this.selectionMotion?.destroy(),this.selectionMagnifier?.destroy();for(let t of this.localMagnifiers.values())t.destroy();this.localMagnifiers.clear()}),Ke(t=>{let e=this.definitions().flatMap(n=>{let a=n.validation?.statusChanges?.subscribe(()=>this.validationRevision.update(o=>o+1));return a?[a]:[]});t(()=>e.forEach(n=>n.unsubscribe()))}),Ke(()=>{let t=this.definitions(),e=this.selectedStep()?.id??null,n=this.mode();this.isReadonly(),this.linear(),this.selectionMode(),this.beforeTransition(),de$3(()=>{this.stepperWorkflowService.cancel(),this.confirmationState.set(null),this.stepperWorkflowService.reconcile(new Set(t.map(a=>a.id))),this.visited.update(a=>new Set([...a,...n===`wizard`&&e?[e]:[]].filter(o=>t.some(r=>r.id===o)))),this.previousId!==e&&(this.previousId&&n===`wizard`&&this.focusOnChange()&&this.focusTarget.set(e),this.selectionChanged.emit({id:e,index:t.findIndex(a=>a.id===e),previousId:this.previousId}),this.previousId=e,this.feedback.set(null))})}),Kk(t=>{let e=this.stepList()?.nativeElement,n=this.markers().map(d=>d.nativeElement),a=this.connectors().map(d=>d.nativeElement),o=e?.ownerDocument.defaultView;if(this.rows(),this.size(),this.orientation(),this.responsive(),this.showLabels(),this.showDescriptions(),this.bxA11yService.isReducedMotion(),this.variant(),!e||!o)return;let r=()=>{this.positionConnectors(e,n,a),this.positionSelection(e,n),this.positionLocalMagnifiers(n)};if(r(),!o.ResizeObserver)return;let c=new o.ResizeObserver(r);c.observe(e);for(let d of n)c.observe(d),d.parentElement?.parentElement&&c.observe(d.parentElement.parentElement);t(()=>c.disconnect())}),Kk(()=>{let t=this.focusTarget();if(!t)return;let e=t===!0?this.nativeElement.querySelector(`[data-completion]`):this.panelElement(t),n=this.triggers().find(a=>a.nativeElement.dataset.stepId===t)?.nativeElement;(e??n)?.focus({preventScroll:!0}),this.focusTarget.set(null)})}goTo(t,e=`programmatic`){return this.request(t,`select`,e)}next(t=`programmatic`){return this.request(this.neighbor(1)?.id,`next`,t)}previous(t=`programmatic`){return this.request(this.neighbor(-1)?.id,`previous`,t)}skip(t=`programmatic`){return this.request(this.neighbor(1)?.id??this.selectedStep()?.id,`skip`,t)}finish(t=`programmatic`){return this.request(this.selectedStep()?.id,`finish`,t)}reset(t){if(this.isReadonly())return;this.stepperWorkflowService.reset(),this.transitionState.set(null),this.confirmationState.set(null),this.feedback.set(null);let e=this.definitions().find(n=>n.id===t&&!n.disabled)??this.definitions().find(n=>!n.disabled);this.visited.set(new Set(e?[e.id]:[])),this.activeStep.set(e?.id??null),this.mode()===`wizard`&&this.focusOnChange()&&this.focusTarget.set(e?.id??null)}renderContent(t){return this.contentPolicy()===`eager`||this.selectedStep()?.id===t||this.contentPolicy()===`retained`&&this.visited().has(t)}unavailable(t){return!!t.disabled||this.mode()===`wizard`&&this.stepperWorkflowService.isComplete(t)&&t.editable===!1&&t.id!==this.selectedStep()?.id}tabIndex(t){let e=this.rows().find(a=>a.step.id===this.focusedId()&&!this.unavailable(a.step)),n=this.rows().find(a=>a.step.id===this.selectedStep()?.id&&!this.unavailable(a.step))??this.rows().find(a=>!this.unavailable(a.step));return(e??n)?.step.id===t?0:-1}activate(t,e){this.goTo(e,t.detail===0?`keyboard`:`pointer`)}onKey(t,e){if(t.altKey||t.ctrlKey||t.metaKey)return;let n=t.currentTarget,a=n.ownerDocument.defaultView?.getComputedStyle(n.parentElement?.parentElement??n).flexDirection===`column`,o=a?[`ArrowUp`,`ArrowDown`]:[`ArrowLeft`,`ArrowRight`];if(![...o,`Home`,`End`].includes(t.key))return;let r=this.rows().filter(w=>!this.unavailable(w.step));if(!r.length)return;t.preventDefault();let c=!a&&n.ownerDocument.defaultView?.getComputedStyle(n).direction===`rtl`,d=(t.key===o[1]?1:-1)*(c?-1:1),u=r.findIndex(w=>w.step.id===e),_=r[t.key===`Home`?0:t.key===`End`?r.length-1:(u+d+r.length)%r.length];this.focusedId.set(_.step.id),this.triggers().find(w=>w.nativeElement.id===_.triggerId)?.nativeElement.focus()}layoutScale(t){let e=t.ownerDocument.defaultView;if(!e)return 1;let n=t.getBoundingClientRect().width,a=Number.parseFloat(e.getComputedStyle(t).width);return n>0&&a>0?n/a:1}positionSelection(t,e){if(this.hasTravelingLens()){for(let re of this.localMagnifiers.values())re.destroy();this.localMagnifiers.clear()}let n=this.selection()?.nativeElement,o=e[this.rows().findIndex(re=>re.step.id===this.selectedStep()?.id)],r=n?.parentElement,c=this.variant()===`progress`?o?.parentElement:o,d=t.ownerDocument.defaultView;if(!n||!c||!r||!d||!c.offsetWidth||!c.offsetHeight){n&&(n.style.visibility=`hidden`),this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.selectionMagnifier?.destroy(),this.selectionMagnifier=void 0,this.selectionLayout=null,this.selectionTarget=null;return}let u=this.layoutScale(r),x=c.getBoundingClientRect(),_=r.getBoundingClientRect(),w=d.getComputedStyle(r),M=`${this.variant()}:${d.getComputedStyle(t).flexDirection}`,N=`${w.width}:${w.height}`,I=this.selectedStep()?.id??null,X=this.hasTravelingLens()?Math.max(0,parseFloat(d.getComputedStyle(n).paddingTop)||0):this.variant()===`progress`?0:3,xe=[(x.left-_.left)/u-X,(x.top-_.top)/u-X,x.width/u+X*2,x.height/u+X*2];(this.selectionMagnifier?.lens!==n||this.selectionMagnifier?.source!==t||!this.hasTravelingLens())&&(this.selectionMagnifier?.destroy(),this.selectionMagnifier=this.hasTravelingLens()?Xt(t,n):void 0),this.selectionMagnifier?.refresh(),this.selectionMotion??=es(xe,([re,rt,st,lt],[He,ct])=>{let Ae=this.bxA11yService.isReducedMotion()?0:Math.min(.06,Math.hypot(He,ct)/16e3),Ve=Math.abs(He)>=Math.abs(ct),dt=1+(Ve?Ae:-Ae/3),Ge=1+(Ve?-Ae/3:Ae);this.selectionMagnifier?.update(re,rt,st,lt,dt,Ge),Jn$2(n,{transform:`translate3d(${re}px, ${rt}px, 0) scale(${dt}, ${Ge})`,width:`${Math.max(1,st)}px`,height:`${Math.max(1,lt)}px`},!0)},An),this.selectionMotion.retarget(xe,this.bxA11yService.isReducedMotion()||this.selectionLayout!==M||this.selectionTarget===I&&this.selectionSize!==N),this.selectionLayout=M,this.selectionSize=N,this.selectionTarget=I,n.style.visibility=`visible`}positionLocalMagnifiers(t){let e=/* @__PURE__ */ new Set;if(!this.hasTravelingLens())for(let n of t){let a=n.querySelector(`:scope > .marker-lens`),o=n.querySelector(`.marker-content`);if(!a||!o||!a.offsetWidth||!a.offsetHeight)continue;e.add(a);let r=this.localMagnifiers.get(a);(!r||r.source!==o)&&(r?.destroy(),r=Xt(o,a),this.localMagnifiers.set(a,r));let c=this.layoutScale(n),d=a.getBoundingClientRect(),u=n.getBoundingClientRect();r.refresh(),r.update((d.x-u.x)/c,(d.y-u.y)/c,d.width/c,d.height/c,1,1)}for(let[n,a]of this.localMagnifiers)e.has(n)||(a.destroy(),this.localMagnifiers.delete(n))}positionConnectors(t,e,n){let a=t.ownerDocument.defaultView;if(!a||!t.isConnected)return;let o=a.getComputedStyle(t),r=this.layoutScale(t.parentElement??t),c=M=>{let N=M.getBoundingClientRect();return{bottom:N.bottom/r,height:N.height/r,left:N.left/r,right:N.right/r,top:N.top/r,width:N.width/r}},d=o.flexDirection===`column`,u=o.direction===`rtl`,x=e.map(M=>c(M)),w=n.map(M=>M.parentElement?c(M.parentElement):void 0).map((M,N)=>{let I=x[N],X=x[N+1];if(!M||!I||!X)return null;let xe=u?M.right-I.right+I.width/2:I.left-M.left+I.width/2;if(d)return[`calc(${xe}px - var(--step-connector) / 2)`,`calc(${I.bottom-M.top}px + var(--step-endpoint-gap))`,`var(--step-connector)`,`max(0px, calc(${X.top-I.bottom}px - 2 * var(--step-endpoint-gap)))`];let re=u?I.left-X.right:X.left-I.right;return[`calc(${xe+I.width/2}px + var(--step-endpoint-gap))`,`calc(${I.top-M.top+I.height/2}px - var(--step-connector) / 2)`,`max(0px, calc(${re}px - 2 * var(--step-endpoint-gap)))`,`var(--step-connector)`]});n.forEach((M,N)=>{let I=w[N];I&&(M.style.insetInlineStart=I[0],M.style.insetBlockStart=I[1],M.style.inlineSize=I[2],M.style.blockSize=I[3],M.style.visibility=`visible`)})}status(t){return t.disabled?`disabled`:xt(t)||this.pending()&&this.selectedStep()?.id===t.id?`loading`:t.error||this.stepperWorkflowService.attempted().has(t.id)&&!ot(t)?`error`:this.stepperWorkflowService.isSkipped(t)?`skipped`:this.stepperWorkflowService.isComplete(t)?`completed`:this.selectedStep()?.id===t.id?`active`:`pending`}neighbor(t){let e=this.definitions(),n=e.findIndex(o=>o.id===this.selectedStep()?.id);return(t===1?e.slice(n+1):e.slice(0,Math.max(0,n)).reverse()).find(o=>!this.unavailable(o))}panelElement(t){return this.panels().find(e=>e.nativeElement.dataset.stepId===t)?.nativeElement}async request(t,e,n){let a=this.selectedStep()?.id??null,o=this.definitions().find(u=>u.id===t),r$3=o?{id:o.id,index:this.definitions().indexOf(o),source:n,action:e}:null,c={request:r$3,fromId:a,toId:e===`finish`?null:t??null};if(this.isReadonly())return this.settle(s$3(r({},c),{outcome:`rejected`,reason:`readonly`}));if(this.pending())return s$3(r({},c),{outcome:`busy`});if(!o||!r$3||this.unavailable(o))return this.settle(s$3(r({},c),{outcome:`rejected`,reason:`unavailable`}));if(e===`finish`&&(this.mode()!==`wizard`||this.hasNext()))return this.settle(s$3(r({},c),{outcome:`rejected`,reason:`mode`}));if(e===`skip`&&this.mode()!==`wizard`)return this.settle(s$3(r({},c),{outcome:`rejected`,reason:`mode`}));if(this.confirmationState.set(null),this.stepRequested.emit(r$3),this.mode()!==`wizard`)return this.settle(s$3(r({},c),{outcome:`accepted`}));this.feedback.set(null);let d=await this.stepperWorkflowService.transition(r$3,()=>({steps:this.definitions(),activeId:this.selectedStep()?.id??null,linear:this.linear(),guard:this.beforeTransition()}));return this.destroyRef.destroyed?d:d.outcome===`cancelled`?(this.transitionFinished.emit(d),d):(d.outcome===`accepted`&&(this.isComplete()?(this.completed.emit({completedIds:this.definitions().filter(u=>this.stepperWorkflowService.isComplete(u)).map(u=>u.id),skippedIds:this.definitions().filter(u=>this.stepperWorkflowService.isSkipped(u)).map(u=>u.id)}),this.focusOnChange()&&this.completionContent()&&this.focusTarget.set(!0)):this.selectionMode()===`internal`&&this.activeStep.set(o.id)),this.settle(d))}settle(t){return this.transitionState.set(t),this.confirmationState.set(this.mode()===`wizard`&&this.selectionMode()===`controlled`&&t.outcome===`accepted`&&t.toId!==t.fromId?t:null),this.feedback.set(t.outcome===`invalid`||t.outcome===`error`?t.outcome:t.outcome===`rejected`?`rejected`:null),this.transitionFinished.emit(t),t}static ɵfac=function(e){return new(e||i)};static ɵcmp=Br({type:i,selectors:[[`bx-stepper`]],contentQueries:function(e,n,a){e&1&&vd(a,n.projectedSteps,ft,4),e&2&&Eb()},viewQuery:function(e,n){e&1&&ok(n.stepList,wa,5)(n.selection,Oa,5)(n.markers,Pa,5)(n.connectors,ka,5)(n.triggers,Ea,5)(n.panels,La,5),e&2&&Eb(6)},hostVars:10,hostBindings:function(e,n){e&2&&(ko(`data-mode`,n.mode())(`data-variant`,n.variant())(`data-size`,n.size())(`data-orientation`,n.orientation())(`data-responsive`,n.responsive())(`data-labels`,n.showLabels()),nr$1(`is-reduced-motion`,n.bxA11yService.isReducedMotion())(`is-readonly`,n.isReadonly()))},inputs:{mode:[1,`mode`],steps:[1,`steps`],variant:[1,`variant`],size:[1,`size`],orientation:[1,`orientation`],responsive:[1,`responsive`],showLabels:[1,`showLabels`],showDescriptions:[1,`showDescriptions`],indicatorInteractive:[1,`indicatorInteractive`],readOnly:[1,`readOnly`],readonly:[1,`readonly`],linear:[1,`linear`],selectionMode:[1,`selectionMode`],beforeTransition:[1,`beforeTransition`],controls:[1,`controls`],contentPolicy:[1,`contentPolicy`],focusOnChange:[1,`focusOnChange`],completionContent:[1,`completionContent`],progressValue:[1,`progressValue`],progressFormat:[1,`progressFormat`],showPercentage:[1,`showPercentage`],labels:[1,`labels`],glassiness:[1,`glassiness`],surfaceEffects:[1,`surfaceEffects`],activeStep:[1,`activeStep`]},outputs:{activeStep:`activeStepChange`,stepRequested:`stepRequested`,selectionChanged:`selectionChanged`,transitionFinished:`transitionFinished`,completed:`completed`},features:[sr([ht])],ngContentSelectors:Da,decls:17,vars:6,consts:[[`stepList`,``],[`stepBody`,``],[`visual`,``],[`connector`,``],[`selection`,``],[`trigger`,``],[`marker`,``],[`panel`,``],[`role`,`group`,1,`step-header`],[1,`step-scroll`],[1,`step-track`],[1,`step-list`],[1,`step-item`,3,`is-error`,`is-current`,`is-complete`,`is-awaiting-confirmation`,`is-unavailable`],[`bxSurface`,``,`data-bx-surface`,`glass`,`bxSurfaceQuality`,`auto`,`aria-hidden`,`true`,1,`step-selection`,3,`is-lens`,`bxSurfaceGlassiness`,`bxSurfaceLocalRefraction`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`--%NS%step-selection-color`],[`role`,`status`,`aria-live`,`polite`,`aria-atomic`,`true`,1,`sr-only`],[1,`progress-summary`],[`dir`,`ltr`,1,`progress-value`],[3,`value`,`label`],[1,`step-item`],[`bxSurface`,``,`data-bx-surface`,`glass`,`aria-hidden`,`true`,1,`step-connector`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`step-connector-fill`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`bxSurface`,``,`data-bx-surface`,`glass`,`bxSurfaceQuality`,`auto`,`aria-hidden`,`true`,1,`step-selection`,3,`bxSurfaceGlassiness`,`bxSurfaceLocalRefraction`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`bxSurface`,``,`data-bx-surface`,`glass`,`type`,`button`,1,`step-body`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceEmissionOrigin`,`bxSurfaceEmissionStrength`,`id`,`tabIndex`,`disabled`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`step-body`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`id`],[1,`sr-only`,3,`id`],[`bxSurface`,``,`data-bx-surface`,`glass`,`type`,`button`,1,`step-body`,3,`click`,`keydown`,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceEmissionOrigin`,`bxSurfaceEmissionStrength`,`id`,`tabIndex`,`disabled`],[`bxSurface`,``,`data-bx-surface`,`glass`,`aria-hidden`,`true`,1,`marker`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceGlassiness`],[1,`marker-content`],[3,`size`,`decorative`],[1,`marker-symbol`],[`name`,`clock`,1,`marker-symbol`,3,`animated`,`size`],[1,`marker-symbol`,3,`animated`,`size`,`name`,`contentTemplate`],[`bxSurface`,``,`aria-hidden`,`true`,`bxSurfaceLocalRefraction`,``,`bxSurfaceQuality`,`auto`,1,`marker-lens`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`aria-hidden`,`true`,1,`step-copy`],[1,`step-label`],[1,`step-description`],[1,`step-detail`],[1,`sr-only`],[`data-completion`,``,`tabindex`,`-1`,`role`,`region`,1,`step-panel`],[1,`step-panels`],[1,`step-actions`],[3,`ngTemplateOutlet`],[`tabindex`,`-1`,1,`step-panel`,3,`id`,`hidden`],[`bx-button`,``,`type`,`button`,3,`click`,`disabled`],[1,`step-forward`],[`bx-button`,``,`type`,`button`,3,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`click`,`disabled`,`loading`]],template:function(e,n){e&1&&(hd(Ra),gd(0),vo$1(1,`div`,8),dd(2,Va,5,4),vo$1(3,`div`,9)(4,`div`,10)(5,`ol`,11,0),gb(7,Ba,3,17,`li`,12,Hn$1),Ko(),dd(9,Ha,2,8,`span`,13),Ko()()(),ld(10,Wa,4,4,`ng-template`,null,1,zA)(12,io$1,19,9,`ng-template`,null,2,zA),dd(14,mo$1,3,2),vo$1(15,`div`,14),yA(16),Ko()),e&2&&(nd(),ko(`aria-label`,n.text().label)(`aria-busy`,n.pending()?`true`:null),nd(),ud(n.variant()===`progress`?2:-1),nd(5),vb(n.rows()),nd(2),ud(n.variant()!==`cards`?9:-1),nd(5),ud(n.mode()===`wizard`?14:-1),nd(2),bk(n.announcement()))},dependencies:[La$1,oD,_e$3,aD,Et,Hs],styles:[`@charset "UTF-8";


[_nghost-%COMP%] {
  --%NS%step-marker: var(--%NS%bx-stepper-marker-size, var(--%NS%bx-space-8, 2rem));
  --%NS%step-dot-size: var(--%NS%bx-stepper-dot-size, var(--%NS%bx-space-6, 1.5rem));
  --%NS%step-thickness: var(--%NS%bx-stepper-thickness, 0.25rem);
  --%NS%step-connector: var(--%NS%bx-stepper-connector-thickness, 2px);
  --%NS%step-gap: var(--%NS%bx-stepper-gap, var(--%NS%bx-space-3, 0.75rem));
  --%NS%step-padding: var(--%NS%bx-stepper-padding, var(--%NS%bx-space-3, 0.75rem));
  --%NS%step-color: var(--%NS%bx-stepper-color, var(--%NS%bx-accent));
  --%NS%step-on-color: var(--%NS%bx-stepper-on-color, var(--%NS%bx-on-accent));
  --%NS%step-indicator-width: var(--%NS%step-marker);
  --%NS%step-indicator-height: var(--%NS%step-marker);
  --%NS%step-endpoint-gap: var(--%NS%bx-space-2, 0.5rem);
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  inline-size: 100%;
  min-inline-size: 0;
  max-inline-size: 100%;
  color: var(--%NS%bx-text-primary);
  font-size: 0.875rem;
  line-height: 1.5;
}
[data-size=sm][_nghost-%COMP%] {
  --%NS%step-marker: var(--%NS%bx-stepper-marker-size, calc(var(--%NS%bx-space-6, 1.5rem) + var(--%NS%bx-space-1, 0.25rem)));
  --%NS%step-dot-size: var(--%NS%bx-stepper-dot-size, var(--%NS%bx-space-5, 1.25rem));
  --%NS%step-thickness: var(--%NS%bx-stepper-thickness, 0.125rem);
  --%NS%step-gap: var(--%NS%bx-stepper-gap, var(--%NS%bx-space-2, 0.5rem));
  --%NS%step-padding: var(--%NS%bx-stepper-padding, var(--%NS%bx-space-2, 0.5rem));
  font-size: 0.8125rem;
}
[data-size=lg][_nghost-%COMP%] {
  --%NS%step-marker: var(--%NS%bx-stepper-marker-size, var(--%NS%bx-space-10, 2.5rem));
  --%NS%step-dot-size: var(--%NS%bx-stepper-dot-size, calc(var(--%NS%bx-space-6, 1.5rem) + var(--%NS%bx-space-1, 0.25rem)));
  --%NS%step-thickness: var(--%NS%bx-stepper-thickness, 0.5rem);
  --%NS%step-gap: var(--%NS%bx-stepper-gap, var(--%NS%bx-space-4, 1rem));
  --%NS%step-padding: var(--%NS%bx-stepper-padding, var(--%NS%bx-space-4, 1rem));
  font-size: 1rem;
}
.step-header[_ngcontent-%COMP%], 
.step-scroll[_ngcontent-%COMP%], 
.step-panels[_ngcontent-%COMP%], 
.step-panel[_ngcontent-%COMP%] {
  min-inline-size: 0;
  max-inline-size: 100%;
}
.step-scroll[_ngcontent-%COMP%] {
  position: relative;
  padding-block-end: var(--%NS%bx-space-3, 0.75rem);
  isolation: isolate;
  overflow: auto;
  overscroll-behavior-inline: contain;
  scrollbar-width: thin;
}
.step-track[_ngcontent-%COMP%] {
  position: relative;
  inline-size: max-content;
  min-inline-size: 100%;
}
.step-selection[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%step-selection-color, var(--%NS%step-color));
  --%NS%bx-glass-opaque-surface: color-mix(in srgb, var(--%NS%step-selection-color, var(--%NS%step-color)) 22%, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%step-selection-color, var(--%NS%step-color)) 65%, transparent);
  --%NS%bx-glass-opacity: 0.22;
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
  --%NS%bx-glass-decoration-opacity: 1;
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-glass-rim-visibility: 1;
  --%NS%bx-glass-shadow: none;
  position: absolute;
  inset: 0 auto auto 0;
  z-index: 1;
  box-sizing: border-box;
  visibility: hidden;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  pointer-events: none;
  transform-origin: center;
}
[data-variant=progress][_nghost-%COMP%]   .step-selection[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-stepper-card-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
@supports (corner-shape: superellipse(1.5)) {
  [data-variant=progress][_nghost-%COMP%]   .step-selection[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.step-list[_ngcontent-%COMP%] {
  position: relative;
  z-index: 2;
  display: flex;
  gap: var(--%NS%step-gap);
  box-sizing: border-box;
  min-inline-size: 100%;
  inline-size: max-content;
  margin: 0;
  padding: var(--%NS%bx-space-1, 0.25rem);
  list-style: none;
}
.step-item[_ngcontent-%COMP%] {
  --%NS%step-state-color: var(--%NS%step-color);
  --%NS%step-state-text: var(--%NS%bx-text-accent);
  --%NS%step-state-background: var(--%NS%bx-accent-subtle);
  --%NS%step-state-border: var(--%NS%bx-border-accent);
  position: relative;
  flex: 1 0 8rem;
  min-inline-size: 0;
}
.step-item.is-error[_ngcontent-%COMP%] {
  --%NS%step-state-color: var(--%NS%bx-bg-danger);
  --%NS%step-state-text: var(--%NS%bx-text-danger);
  --%NS%step-state-background: var(--%NS%bx-bg-danger-subtle);
  --%NS%step-state-border: var(--%NS%bx-border-danger);
}
.step-item.is-unavailable[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%] {
  opacity: 0.5;
}
.step-connector[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-border-default);
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  --%NS%bx-glass-opacity: 1;
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-decoration-opacity: 1;
  --%NS%bx-glass-rim-visibility: 0.65;
  --%NS%bx-glass-rim-opacity: 1;
  display: block;
  position: absolute;
  z-index: 1;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  border: 0;
  visibility: hidden;
  pointer-events: none;
}
.step-connector-fill[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%step-state-color);
  --%NS%bx-glass-edge: var(--%NS%step-state-border);
  --%NS%bx-glass-radius: inherit;
  position: absolute;
  inset: 0;
  border: 0;
  border-radius: inherit;
  transform: scaleX(var(--%NS%step-completion, 0));
  transform-origin: left center;
}
.step-connector[_ngcontent-%COMP%]:dir(rtl)   .step-connector-fill[_ngcontent-%COMP%] {
  transform-origin: right center;
}
.step-body[_ngcontent-%COMP%] {
  --%NS%step-pressure: var(--%NS%bx-glass-press, 0);
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-text: inherit;
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-md, 0.5rem);
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-opacity: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  box-sizing: border-box;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 2.75rem;
  padding: var(--%NS%step-padding);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  background: transparent;
  font: inherit;
  text-align: center;
  overflow-wrap: anywhere;
}
.step-body[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%step-state-text);
  outline-offset: 2px;
}
button.step-body[_ngcontent-%COMP%] {
  min-inline-size: 2.75rem;
  cursor: pointer;
}
button.step-body[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
}
button.step-body[aria-disabled=true][_ngcontent-%COMP%] {
  cursor: default;
}
.marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
  --%NS%bx-glass-text: var(--%NS%bx-text-secondary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  --%NS%bx-glass-radius: var(--%NS%bx-stepper-marker-radius, var(--%NS%bx-rounded-pill, 9999px));
  --%NS%bx-glass-opacity: 0.8;
  --%NS%bx-glass-min-opacity: 0.65;
  --%NS%bx-glass-decoration-opacity: 1;
  --%NS%bx-glass-rim-visibility: calc(var(--%NS%step-rim-interaction, 0.8) * var(--%NS%step-rim-semantic, 1));
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  display: inline-flex;
  position: relative;
  z-index: 2;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  inline-size: var(--%NS%step-indicator-width);
  block-size: var(--%NS%step-indicator-height);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  font-weight: 600;
  line-height: 1;
}
.is-complete[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%step-state-border);
  --%NS%bx-glass-surface: var(--%NS%step-state-background);
  --%NS%bx-glass-text: var(--%NS%step-state-text);
}
.is-current[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%step-state-border);
  --%NS%bx-glass-surface: var(--%NS%step-state-color);
  --%NS%bx-glass-text: var(--%NS%step-on-color);
  --%NS%bx-glass-min-opacity: 1;
}
.is-awaiting-confirmation[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%step-state-border);
  --%NS%bx-glass-surface: var(--%NS%step-state-background);
  --%NS%bx-glass-text: var(--%NS%step-state-text);
}
.is-awaiting-confirmation[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%], 
.is-awaiting-confirmation[_ngcontent-%COMP%]   .step-detail[_ngcontent-%COMP%] {
  color: var(--%NS%step-state-text);
}
.is-awaiting-confirmation[_ngcontent-%COMP%]   .step-detail[_ngcontent-%COMP%] {
  font-weight: 600;
}
.is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%step-rim-semantic: 0.15;
  --%NS%bx-glass-edge: var(--%NS%step-state-border);
  --%NS%bx-glass-surface: var(--%NS%step-state-background);
  --%NS%bx-glass-text: var(--%NS%step-state-text);
}
.is-unavailable[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-element);
  --%NS%bx-glass-text: var(--%NS%bx-text-secondary);
}
.is-readonly[_nghost-%COMP%] {
  --%NS%step-color: var(--%NS%bx-border-strong);
}
.is-readonly[_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  cursor: default;
}
.is-readonly[_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-element);
  --%NS%bx-glass-text: var(--%NS%bx-text-secondary);
}
.is-readonly[_nghost-%COMP%]   .is-current[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-text-primary);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
}
.is-readonly[_nghost-%COMP%]   .is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-danger-subtle);
  --%NS%bx-glass-text: var(--%NS%bx-text-danger);
}
@media (hover: hover) {
  button.step-body[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true])   .step-label[_ngcontent-%COMP%] {
    color: var(--%NS%step-state-text);
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
  button.step-body[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true])   .marker[_ngcontent-%COMP%] {
    --%NS%step-rim-interaction: 1;
    --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%step-state-color) 40%, var(--%NS%bx-bg-surface));
  }
  .step-item[_ngcontent-%COMP%]:not(.is-current)   button.step-body[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true])   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: var(--%NS%step-state-background);
    --%NS%bx-glass-text: var(--%NS%step-state-text);
  }
}
.step-copy[_ngcontent-%COMP%] {
  display: flex;
  position: relative;
  z-index: 2;
  flex-direction: column;
  align-items: stretch;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
  max-inline-size: 100%;
}
.step-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  min-block-size: 1.5em;
  font-weight: 600;
}
.step-description[_ngcontent-%COMP%], 
.step-detail[_ngcontent-%COMP%] {
  font-size: 0.875em;
  color: var(--%NS%bx-text-secondary);
}
.is-error[_ngcontent-%COMP%]   .step-detail[_ngcontent-%COMP%] {
  color: var(--%NS%step-state-text);
}
.step-panel[_ngcontent-%COMP%] {
  overflow-wrap: anywhere;
}
.step-panel[hidden][_ngcontent-%COMP%] {
  display: none;
}
.step-panel[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.step-actions[_ngcontent-%COMP%], 
.step-forward[_ngcontent-%COMP%], 
.progress-summary[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.step-forward[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
.progress-summary[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-3, 0.75rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.sr-only[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
[data-labels=false][_nghost-%COMP%]   .step-copy[_ngcontent-%COMP%] {
  display: none;
}
[_nghost-%COMP%]:not([data-variant=cards])   .step-body[_ngcontent-%COMP%] {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
[data-variant=cards][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--%NS%bx-space-3, 0.75rem);
  text-align: start;
}
[data-variant=cards][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%step-row-marker-offset, max(0px, (1.5em - var(--%NS%step-indicator-height)) / 2));
}
[data-variant=cards][_nghost-%COMP%]   .step-label[_ngcontent-%COMP%] {
  justify-content: flex-start;
  min-block-size: var(--%NS%step-row-label-height, var(--%NS%step-indicator-height));
}
[data-variant=cards][_nghost-%COMP%] {
  --%NS%step-row-marker-offset: 0.125rem;
  --%NS%step-row-label-height: 1.5em;
}
[data-variant=cards][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%] {
  flex-basis: 12rem;
}
[data-variant=cards][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-stepper-card-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%step-state-border) calc(clamp(0, var(--%NS%step-activation, 0), 1) * 100%), var(--%NS%bx-border-default));
  --%NS%bx-glass-radius: var(--%NS%bx-stepper-card-radius, var(--%NS%bx-rounded-md, 0.5rem));
  --%NS%bx-glass-decoration-opacity: 1;
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-glass-rim-visibility: calc(0.25 + clamp(0, var(--%NS%step-activation, 0), 1) * 0.4);
  --%NS%bx-glass-opacity: var(--%NS%bx-glass-material-opacity);
}
@supports (corner-shape: superellipse(1.5)) {
  [data-variant=cards][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
@media (hover: hover) {
  [data-variant=cards][_nghost-%COMP%]   button.step-body[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true]) {
    --%NS%bx-glass-edge: var(--%NS%step-state-border);
  }
}
[data-variant=cards].is-readonly[_nghost-%COMP%]   .is-current[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
}
[data-variant=segments][_nghost-%COMP%] {
  --%NS%step-indicator-height: var(--%NS%step-thickness);
}
[data-variant=segments][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%] {
  flex-basis: 6rem;
}
[data-variant=segments][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: color-mix( in srgb, var(--%NS%step-state-color) calc(clamp(0, max(var(--%NS%step-activation, 0), var(--%NS%step-completion, 0)), 1) * 100%), var(--%NS%bx-border-strong) );
  --%NS%bx-glass-radius: var(--%NS%bx-stepper-segment-radius, var(--%NS%bx-rounded-pill, 9999px));
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-opacity: 1;
  --%NS%bx-glass-min-opacity: 1;
  --%NS%bx-glass-rim-visibility: 1;
  inline-size: 100%;
  min-block-size: 2px;
  border: 0;
  border-radius: var(--%NS%bx-stepper-segment-radius, var(--%NS%bx-rounded-pill, 9999px));
}
[data-variant=segments][_nghost-%COMP%]   .is-current[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%], 
[data-variant=segments][_nghost-%COMP%]   .is-complete[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%step-state-color);
  --%NS%bx-glass-surface: var(--%NS%step-state-color);
}
[data-variant=segments][_nghost-%COMP%]   .is-awaiting-confirmation[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%], 
[data-variant=segments][_nghost-%COMP%]   .is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%step-state-color);
}
[data-variant=segments][_nghost-%COMP%]   .marker-symbol[_ngcontent-%COMP%], 
[data-variant=segments][_nghost-%COMP%]   bx-loading-spinner[_ngcontent-%COMP%] {
  display: none;
}
@media (hover: hover) {
  [data-variant=segments][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%]   button.step-body[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true])   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: var(--%NS%step-state-color);
    --%NS%bx-glass-shadow: none;
  }
}
[data-variant=segments].is-readonly[_nghost-%COMP%]   .marker[_ngcontent-%COMP%], 
[data-variant=segments][_nghost-%COMP%]   .is-unavailable[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-border-strong);
}
[data-variant=segments].is-readonly[_nghost-%COMP%]   .is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-danger);
}
[data-variant=dots][_nghost-%COMP%] {
  --%NS%step-indicator-width: var(--%NS%step-dot-size);
  --%NS%step-indicator-height: var(--%NS%step-indicator-width);
}
[data-variant=dots][_nghost-%COMP%]   .marker[_ngcontent-%COMP%]::after {
  font-size: 0.75rem;
}
[data-variant=dots][_nghost-%COMP%]   .marker-symbol[_ngcontent-%COMP%], 
[data-variant=dots][_nghost-%COMP%]   bx-loading-spinner[_ngcontent-%COMP%] {
  display: none;
}
[data-variant=dots][_nghost-%COMP%]   .is-complete[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%]::after {
  content: "\\2713";
}
[data-variant=dots][_nghost-%COMP%]   .is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%]::after {
  content: "!";
}
[data-variant=dots][_nghost-%COMP%]   [data-status=skipped][_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%]::after {
  content: "\\2212";
}
[data-variant=dots][_nghost-%COMP%]   [data-status=loading][_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%]::after, 
[data-variant=dots][_nghost-%COMP%]   .is-awaiting-confirmation[_ngcontent-%COMP%]:not(.is-error, [data-status=skipped])   .marker[_ngcontent-%COMP%]::after {
  content: "\\2026";
}
[data-variant=progress][_nghost-%COMP%] {
  --%NS%bx-progress-height: var(--%NS%step-thickness);
  --%NS%bx-progress-color: var(--%NS%step-color);
}
[data-variant=progress][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  display: none;
}
[_nghost-%COMP%]:not(.is-reduced-motion, [data-variant=segments], [data-variant=progress])   .marker[_ngcontent-%COMP%] {
  transform: scale(calc(1 + var(--%NS%step-activation, 0) * 0.018 + var(--%NS%step-pressure, 0) * 0.018), calc(1 + var(--%NS%step-activation, 0) * 0.018 - var(--%NS%step-pressure, 0) * 0.055));
}
[_nghost-%COMP%]:not(.is-reduced-motion, [data-variant=segments], [data-variant=progress])   .is-complete[_ngcontent-%COMP%]   .marker-symbol[_ngcontent-%COMP%] {
  transform: scale(calc(0.92 + var(--%NS%step-completion, 1) * 0.08));
}
.is-reduced-motion[_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  transform: none;
}
[data-orientation=vertical][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--%NS%bx-space-3, 0.75rem);
  text-align: start;
}
[data-orientation=vertical][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%step-row-marker-offset, max(0px, (1.5em - var(--%NS%step-indicator-height)) / 2));
}
[data-orientation=vertical][_nghost-%COMP%]   .step-label[_ngcontent-%COMP%] {
  justify-content: flex-start;
  min-block-size: var(--%NS%step-row-label-height, var(--%NS%step-indicator-height));
}
[data-orientation=vertical][_nghost-%COMP%]   .step-list[_ngcontent-%COMP%] {
  flex-direction: column;
  inline-size: 100%;
}
[data-orientation=vertical][_nghost-%COMP%]   .step-track[_ngcontent-%COMP%] {
  inline-size: 100%;
}
[data-orientation=vertical][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
[data-orientation=vertical][_nghost-%COMP%]   .step-connector-fill[_ngcontent-%COMP%] {
  transform: scaleY(var(--%NS%step-completion, 0));
  transform-origin: center top;
}
[data-variant=segments][data-orientation=vertical][_nghost-%COMP%] {
  --%NS%step-indicator-width: var(--%NS%step-thickness);
  --%NS%step-indicator-height: var(--%NS%bx-stepper-segment-length, var(--%NS%bx-space-10, 2.5rem));
}
[data-variant=segments][data-orientation=vertical][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
  inline-size: var(--%NS%step-indicator-width);
}
@media (max-width: 640px) {
  [data-responsive=vertical][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--%NS%bx-space-3, 0.75rem);
    text-align: start;
  }
  [data-responsive=vertical][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
    margin-block-start: var(--%NS%step-row-marker-offset, max(0px, (1.5em - var(--%NS%step-indicator-height)) / 2));
  }
  [data-responsive=vertical][_nghost-%COMP%]   .step-label[_ngcontent-%COMP%] {
    justify-content: flex-start;
    min-block-size: var(--%NS%step-row-label-height, var(--%NS%step-indicator-height));
  }
  [data-responsive=vertical][_nghost-%COMP%]   .step-list[_ngcontent-%COMP%] {
    flex-direction: column;
    inline-size: 100%;
  }
  [data-responsive=vertical][_nghost-%COMP%]   .step-track[_ngcontent-%COMP%] {
    inline-size: 100%;
  }
  [data-responsive=vertical][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%] {
    flex: 0 0 auto;
  }
  [data-responsive=vertical][_nghost-%COMP%]   .step-connector-fill[_ngcontent-%COMP%] {
    transform: scaleY(var(--%NS%step-completion, 0));
    transform-origin: center top;
  }
  [data-variant=segments][data-responsive=vertical][_nghost-%COMP%] {
    --%NS%step-indicator-width: var(--%NS%step-thickness);
    --%NS%step-indicator-height: var(--%NS%bx-stepper-segment-length, var(--%NS%bx-space-10, 2.5rem));
  }
  [data-variant=segments][data-responsive=vertical][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
    inline-size: var(--%NS%step-indicator-width);
  }
  [data-responsive=compact][_nghost-%COMP%]   .step-description[_ngcontent-%COMP%], 
   [data-responsive=compact][_nghost-%COMP%]   .step-detail[_ngcontent-%COMP%] {
    display: none;
  }
  [data-responsive=compact][_nghost-%COMP%]   .step-copy[_ngcontent-%COMP%] {
    display: none;
  }
  [data-responsive=compact][_nghost-%COMP%]   .is-current[_ngcontent-%COMP%]   .step-copy[_ngcontent-%COMP%] {
    display: flex;
  }
  [data-responsive=compact][data-orientation=horizontal][_nghost-%COMP%]   .step-item[_ngcontent-%COMP%] {
    flex-basis: 2.75rem;
  }
  [data-responsive=compact][data-orientation=horizontal][_nghost-%COMP%]   .step-item.is-current[_ngcontent-%COMP%] {
    flex-basis: var(--%NS%bx-stepper-compact-active-width, 8rem);
  }
  [data-variant=cards][data-responsive=compact][data-orientation=horizontal][_nghost-%COMP%]   .step-body[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  [data-variant=cards][data-responsive=compact][data-orientation=horizontal][_nghost-%COMP%]   .marker[_ngcontent-%COMP%] {
    margin-block-start: 0;
  }
  [data-variant=cards][data-responsive=compact][data-orientation=horizontal][_nghost-%COMP%]   .step-label[_ngcontent-%COMP%] {
    justify-content: center;
    min-block-size: 1.5em;
  }
}
@media (forced-colors: active) {
  .step-selection[_ngcontent-%COMP%] {
    display: none;
  }
  .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-min-opacity: 1;
    border-color: CanvasText;
  }
  .is-current[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%], 
   .is-complete[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: Highlight;
    --%NS%bx-glass-text: HighlightText;
    background: Highlight;
    color: HighlightText;
    forced-color-adjust: none;
  }
  .is-error[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: Canvas;
    --%NS%bx-glass-text: CanvasText;
    border-color: CanvasText;
    background: Canvas;
    color: CanvasText;
  }
  .step-connector[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: CanvasText;
    forced-color-adjust: none;
  }
  .step-connector-fill[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: Highlight;
  }
  [data-status=disabled][_ngcontent-%COMP%] {
    color: GrayText;
  }
}
.marker-content[_ngcontent-%COMP%] {
  position: relative;
  z-index: 2;
  display: inline-grid;
  place-items: center;
  inline-size: 100%;
  block-size: 100%;
}
.marker-lens[_ngcontent-%COMP%], 
.step-selection.is-lens[_ngcontent-%COMP%] {
  --%NS%bx-refraction-strength: 0.28;
  --%NS%bx-refraction-magnification: 1;
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-opaque-surface: var(--%NS%step-state-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%step-state-text, var(--%NS%bx-text-primary));
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: 0;
  --%NS%bx-refraction-min-opacity: 0;
  --%NS%bx-refraction-min-blur: 0px;
  --%NS%bx-glass-blur: 0px;
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  border: 0;
  outline: 1px solid var(--%NS%bx-stepper-lens-border, color-mix(in srgb, var(--%NS%bx-text-primary) 18%, transparent));
  outline-offset: -1px;
  overflow: hidden;
  pointer-events: none;
  z-index: 3;
}
.marker-lens[_ngcontent-%COMP%] {
  position: absolute;
  inset: calc(-1 * (var(--%NS%bx-stepper-lens-gap, calc(var(--%NS%bx-space-3, 0.75rem) / 2)) + var(--%NS%bx-border-width, 1px)));
  border-radius: inherit;
}
.marker-lens[_ngcontent-%COMP%]:not([data-bx-refraction=true]) {
  display: none;
}
.step-selection.is-lens[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-stepper-lens-gap, calc(var(--%NS%bx-space-3, 0.75rem) / 2));
}
.step-selection.is-lens[_ngcontent-%COMP%]:not([data-bx-refraction=true]) {
  z-index: 1;
}
@media (forced-colors: none) {
  .marker[_ngcontent-%COMP%]:has(> .marker-lens[data-bx-refraction=true]), 
   .step-track[_ngcontent-%COMP%]:has(> .step-selection.is-lens[data-bx-refraction=true])   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: transparent;
    --%NS%bx-glass-min-opacity: 0;
    --%NS%bx-glass-opacity: 0;
    --%NS%bx-glass-edge: transparent;
    --%NS%bx-glass-shadow: none;
    --%NS%bx-glass-rim-visibility: 0;
    --%NS%bx-glass-decoration-opacity: 0;
    border-color: transparent;
    box-shadow: none;
  }
  .marker[_ngcontent-%COMP%]:has(> .marker-lens[data-bx-refraction=true]), 
   .step-track[_ngcontent-%COMP%]:has(> .step-selection.is-lens[data-bx-refraction=true])   .is-current[_ngcontent-%COMP%]   .marker[_ngcontent-%COMP%] {
    --%NS%bx-glass-text: var(--%NS%step-state-text);
  }
  .step-track[_ngcontent-%COMP%]:has(.marker-lens[data-bx-refraction=true])    > .step-selection[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: transparent;
    --%NS%bx-glass-edge: transparent;
    --%NS%bx-glass-opacity: 0;
    --%NS%bx-glass-shadow: none;
    --%NS%bx-glass-rim-visibility: 0;
    --%NS%bx-glass-decoration-opacity: 0;
    border-color: transparent;
    box-shadow: none;
  }
}`]})};function Il(i){return{config:i,withInAppNavigation(t,e){return uo$1(t,e)}}}function Tl(i){return[{provide:Le,useValue:i},{provide:er,useFactory:()=>b(be).page}]}function uo$1(i,t){let e=i.data?.nav??{};return s$3(r({},i),{data:s$3(r({},i.data??{}),{nav:r(r({},e),t)})})}var Gn$1=class i{templateRef=b(Wt);sideNav=b(it);constructor(){this.sideNav.setFooterTemplate(this.templateRef),b(he$2).onDestroy(()=>this.sideNav.setFooterTemplate(null))}static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[``,`bxSideNavFooter`,``]]})};var jn$1=class i{templateRef=b(Wt);sideNav=b(it);constructor(){this.sideNav.setHeaderTemplate(this.templateRef),b(he$2).onDestroy(()=>this.sideNav.setHeaderTemplate(null))}static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[``,`bxSideNavHeader`,``]]})};var Wn$1=class i{templateRef=b(Wt);topNav=b(at);constructor(){this.topNav.setActionsTemplate(this.templateRef),b(he$2).onDestroy(()=>this.topNav.setActionsTemplate(null))}static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[``,`bxTopNavActions`,``]]})};var $n$1=class i{templateRef=b(Wt);topNav=b(at);constructor(){this.topNav.setBrandTemplate(this.templateRef),b(he$2).onDestroy(()=>this.topNav.setBrandTemplate(null))}static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=fe$2({type:i,selectors:[[``,`bxTopNavBrand`,``]]})};var le=[`stepTitle`];var se$1=()=>({label:`Theme setup steps`});function ce(n,a){if(n&1){let e=wb();vo$1(0,`div`,4)(1,`bx-stepper`,5),vr(`stepRequested`,function(t){ml(e);let S=Zo();return bl(S.selectStep(t.id))}),Ko()()}if(n&2){let e=Zo();nd(),wo(`showDescriptions`,!1)(`showPercentage`,!1)(`labels`,NA(5,se$1))(`steps`,e.steps)(`activeStep`,e.activeStep())}}function de$1(n,a){if(n&1&&pd(0,`bx-tab`,11),n&2){let e=a.$implicit;wo(`label`,e)(`value`,e)}}function pe$1(n,a){if(n&1){let e=wb();vo$1(0,`div`,2)(1,`h3`,6,0),yA(3,`Choose your setup`),Ko(),vo$1(4,`bx-tabs`,7),kk(`selectedValueChange`,function(t){ml(e);let S=Zo();return SA(S.projectKind,t)||(S.projectKind=t),bl(t)}),pd(5,`bx-tab`,8)(6,`bx-tab`,9),Ko(),vo$1(7,`p`),yA(8),Ko(),vo$1(9,`bx-tabs`,10),kk(`selectedValueChange`,function(t){ml(e);let S=Zo();return SA(S.manager,t)||(S.manager=t),bl(t)}),gb(10,de$1,1,2,`bx-tab`,11,HT),Ko(),vo$1(12,`bx-tabs`,12),kk(`selectedValueChange`,function(t){ml(e);let S=Zo();return SA(S.method,t)||(S.method=t),bl(t)}),pd(13,`bx-tab`,13)(14,`bx-tab`,14),Ko()()}if(n&2){let e=Zo();nd(4),yk(`selectedValue`,e.projectKind),nd(4),Cb(` `,e.projectKind()===`new`?`Create an Angular workspace, install Blocks, then apply your theme.`:`Install Blocks in your Angular workspace, then apply your theme.`,` `),nd(),yk(`selectedValue`,e.manager),nd(),vb(e.managers),nd(2),yk(`selectedValue`,e.method)}}function me$1(n,a){if(n&1){let e=wb();vo$1(0,`h3`,6,0),yA(2,`Create an Angular workspace`),Ko(),vo$1(3,`div`,16),pd(4,`app-code`,17),vo$1(5,`button`,18),vr(`click`,function(){ml(e);let t=Zo(2);return bl(t.copy(t.create(),`Create command`))}),pd(6,`bx-icon`,19),yA(7,`Copy create command `),Ko()()}if(n&2){let e=Zo(2);nd(4),wo(`files`,e.createFiles())}}function ue(n,a){if(n&1){let e=wb();vo$1(0,`p`),yA(1,`Run the schematic from your Angular workspace. It installs Blocks and configures the selected built-in base and effects stylesheet.`),Ko(),vo$1(2,`div`,16),pd(3,`app-code`,17),vo$1(4,`button`,18),vr(`click`,function(){ml(e);let t=Zo(2);return bl(t.copy(t.command(),`Setup command`))}),pd(5,`bx-icon`,19),yA(6,`Copy command `),Ko()(),vo$1(7,`p`,20),yA(8,`The next step applies your Studio customizations with the generated SCSS.`),Ko()}if(n&2){let e=Zo(2);nd(3),wo(`files`,e.commandFiles())}}function Se(n,a){if(n&1){let e=wb();vo$1(0,`div`,16),pd(1,`app-code`,17),vo$1(2,`button`,18),vr(`click`,function(){ml(e);let t=Zo(2);return bl(t.copy(t.manualCommand(),`Install command`))}),pd(3,`bx-icon`,19),yA(4,`Copy install command `),Ko()(),vo$1(5,`p`),yA(6,`Add `),vo$1(7,`code`),yA(8,`@filip.mazev/blocks/effects/effects.css`),Ko(),yA(9,` to your global styles. The next step supplies the theme SCSS.`),Ko()}if(n&2){let e=Zo(2);nd(),wo(`files`,e.installFiles())}}function _e(n,a){if(n&1){let e=wb();vo$1(0,`div`,2),dd(1,me$1,8,1),vo$1(2,`h3`),yA(3),Ko(),dd(4,ue,9,1)(5,Se,10,1),vo$1(6,`a`,15),vr(`click`,function(){ml(e);let t=Zo();return bl(t.close())}),yA(7,`See the package setup`),Ko()()}if(n&2){let e=Zo();nd(),ud(e.projectKind()===`new`?1:-1),nd(2),bk(e.method()===`quick`?`Initialize Blocks`:`Install Blocks`),nd(),ud(e.method()===`quick`?4:5)}}function ye(n,a){if(n&1){let e=wb();vo$1(0,`div`,2)(1,`h3`,6,0),yA(3,`Apply your theme`),Ko(),vo$1(4,`p`),yA(5,`Paste the theme into `),vo$1(6,`code`),yA(7,`styles.scss`),Ko(),yA(8,` after existing palette rules. Merge the Blocks import so global styles load once.`),Ko(),vo$1(9,`div`,21),pd(10,`app-code`,22),vo$1(11,`button`,18),vr(`click`,function(){ml(e);let t=Zo();return bl(t.copy(t.themeStudioService.scss(),`Theme SCSS`))}),pd(12,`bx-icon`,19),yA(13,`Copy theme SCSS `),Ko()(),vo$1(14,`p`),yA(15,`Set `),vo$1(16,`code`),yA(17,`data-theme="light"`),Ko(),yA(18,` or `),vo$1(19,`code`),yA(20,`data-theme="dark"`),Ko(),yA(21,` on the root. Keep your normal high-contrast theme installed.`),Ko(),vo$1(22,`div`,23)(23,`a`,24),vr(`click`,function(){ml(e);let t=Zo();return bl(t.close())}),yA(24,`Initialize a new project`),Ko(),vo$1(25,`a`,15),vr(`click`,function(){ml(e);let t=Zo();return bl(t.close())}),yA(26,`See the package setup`),Ko()()()}if(n&2){let e=Zo();nd(10),wo(`files`,e.themeFiles())}}function ge(n,a){if(n&1){let e=wb();vo$1(0,`div`,25)(1,`p`,26),yA(2),Ko(),vo$1(3,`div`,27)(4,`button`,28),vr(`click`,function(){ml(e);let t=Zo();return bl(t.moveStep(-1))}),pd(5,`bx-icon`,29),yA(6,`Back`),Ko(),vo$1(7,`button`,18),vr(`click`,function(){ml(e);let t=Zo();return bl(t.activeStep()===`apply`?t.close():t.moveStep(1))}),yA(8),pd(9,`bx-icon`,30),Ko()()()}if(n&2){let e=Zo();nd(2),bk(e.status()),nd(2),wo(`disabled`,e.activeStep()===`configure`),nd(4),Cb(` `,e.activeStep()===`apply`?`Done`:`Next`),nd(),wo(`name`,e.activeStep()===`apply`?`check`:`arrow-right`)}}var k$1=class n extends Cn$1{clipboardFeedbackService=b(O$1);themeStudioService=b(_e$1);focusContent=G$1(!1);stepTitle=Fz(`stepTitle`);steps=l$1;managers=t;activeStep=G$1(`configure`);method=G$1(`quick`);projectKind=G$1(`existing`);manager=G$1(`npm`);status=G$1(``);heading=W(()=>a$1[this.activeStep()]);install=W(()=>o$2[this.manager()??`npm`]);command=W(()=>`${this.projectKind()===`new`?`cd my-blocks-app
`:``}${p[this.manager()??`npm`]} --theme=${this.themeStudioService.themeDocument().palette}`);manualCommand=W(()=>(this.projectKind()===`new`?`cd my-blocks-app
`:``)+this.install());create=W(()=>s$1(this.manager()??`npm`));createFiles=W(()=>[{title:`Create project`,path:`studio-create.sh`,language:`bash`,content:this.create()}]);commandFiles=W(()=>[{title:`Quick setup command`,path:`studio-setup.sh`,language:`bash`,content:this.command()}]);installFiles=W(()=>[{title:`Install command`,path:`studio-install.sh`,language:`bash`,content:this.manualCommand()}]);themeFiles=W(()=>[{title:`styles.scss`,path:`studio-theme.scss`,language:`scss`,content:this.themeStudioService.scss()}]);constructor(){super(),Ke(()=>{let a=this.heading();de$3(()=>this.modal.patch({header:a}))}),Kk(()=>{let a=this.stepTitle();!this.focusContent()||!a||(this.focusContent.set(!1),a.nativeElement.focus())})}selectStep(a,e=!1){let s=i$2.find(t=>t===a);!s||s===this.activeStep()||(this.status.set(``),this.focusContent.set(e),this.activeStep.set(s))}moveStep(a){let e=i$2[i$2.indexOf(this.activeStep())+a];e&&this.selectStep(e,!0)}copy(a,e){this.status.set(this.clipboardFeedbackService.copy(a)?``:`Copy failed. Select the ${e.toLowerCase()} code block and copy it manually.`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=Br({type:n,selectors:[[`app-theme-studio-setup`]],viewQuery:function(e,s){e&1&&ok(s.stepTitle,le,5),e&2&&Eb()},features:[sr([O$1]),Ct],decls:5,vars:1,consts:[[`stepTitle`,``],[`class`,`setup-header`,4,`appModalHeader`],[1,`setup-step`],[`class`,`setup-footer`,4,`appModalFooter`],[1,`setup-header`],[`mode`,`navigation`,`variant`,`steps`,`size`,`sm`,`responsive`,`compact`,3,`stepRequested`,`showDescriptions`,`showPercentage`,`labels`,`steps`,`activeStep`],[`tabindex`,`-1`],[`ariaLabel`,`Project setup`,1,`selector-tabs`,3,`selectedValueChange`,`selectedValue`],[`label`,`Existing project`,`value`,`existing`],[`label`,`New project`,`value`,`new`],[`ariaLabel`,`Package manager`,1,`selector-tabs`,3,`selectedValueChange`,`selectedValue`],[3,`label`,`value`],[`ariaLabel`,`Theme installation method`,1,`selector-tabs`,3,`selectedValueChange`,`selectedValue`],[`label`,`Quick setup`,`value`,`quick`],[`label`,`Manual setup`,`value`,`manual`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/installation`,3,`click`],[1,`command-block`],[`maxHeight`,`12rem`,3,`files`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`name`,`copy`,`size`,`16`],[1,`note`],[1,`command-block`,`code-inset`],[`maxHeight`,`24rem`,3,`files`],[1,`setup-actions`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/new-project`,3,`click`],[1,`setup-footer`],[`role`,`status`,1,`setup-status`],[1,`setup-navigation`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`name`,`arrow-left`,`size`,`16`],[`size`,`16`,3,`name`]],template:function(e,s){if(e&1&&(ld(0,ce,2,6,`div`,1),dd(1,pe$1,15,4,`div`,2)(2,_e,8,3,`div`,2)(3,ye,27,1,`div`,2),ld(4,ge,10,4,`div`,3)),e&2){let t;nd(),ud((t=s.activeStep())===`configure`?1:t===`install`?2:t===`apply`?3:-1)}},dependencies:[_e$3,aD,le$2,Bs,An$1,$i$1,Bn$1,vn,xn$1],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.setup-step[_ngcontent-%COMP%], 
.command-block[_ngcontent-%COMP%], 
.setup-footer[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-4, 1rem);
}
.setup-step[_ngcontent-%COMP%] {
  padding-block-end: var(--%NS%bx-space-4, 1rem);
}
.setup-step[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.setup-step[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.command-block[_ngcontent-%COMP%] {
  align-items: stretch;
}
.command-block[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  align-self: flex-start;
}
.setup-actions[_ngcontent-%COMP%], 
.setup-navigation[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.setup-navigation[_ngcontent-%COMP%] {
  justify-content: space-between;
}
.setup-footer[_ngcontent-%COMP%] {
  inline-size: 100%;
  flex: 1 1 100%;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.setup-status[_ngcontent-%COMP%] {
  margin: 0;
  block-size: 2.5rem;
  overflow: auto;
  font-size: 0.875rem;
}
.note[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.code-inset[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
}
.selector-tabs[_ngcontent-%COMP%] {
  --%NS%bx-tabs-panel-gap: 0;
}
.setup-header[_ngcontent-%COMP%] {
  inline-size: 100%;
  min-inline-size: 0;
}
.setup-step[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
}`]})};function ze(n,a){a.finishEdit(),n.open(k$1,{header:a$1.configure,style:{layout:`center`,breakpoints:{sm:`bottom-sheet`},wrapperStyles:`inline-size: 48rem; max-inline-size: 100%; block-size: min(52rem, 88dvh);`}})}function je(n,a){a===`auto`?n.themingService.setApplicationTheme(null):(a===`light`||a===`dark`)&&n.themingService.setApplicationTheme(a)}function se(i,e){if(i&1){let t=wb();vo$1(0,`div`,2)(1,`div`,3)(2,`button`,4),vr(`click`,function(){ml(t);let a=Zo();return bl(a.close(!1))}),yA(3,`Cancel`),Ko(),vo$1(4,`button`,5),vr(`click`,function(){ml(t);let a=Zo();return bl(a.confirm())}),yA(5),Ko()()()}if(i&2){let t=Zo();nd(4),wo(`color`,t.data.danger?`danger`:`primary`),nd(),Cb(` `,t.data.confirmLabel,` `)}}var P=class i extends Cn$1{confirm(){this.modal.close(`confirm`,!0)}static ɵfac=(()=>{let e;return function(n){return(e||(e=xo(i)))(n||i)}})();static ɵcmp=Br({type:i,selectors:[[`app-theme-confirm-dialog`]],features:[Ct],decls:3,vars:1,consts:[[1,`confirm-message`],[`class`,`confirm-footer`,4,`appModalFooter`],[1,`confirm-footer`],[1,`confirm-actions`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`click`,`color`]],template:function(t,n){t&1&&(vo$1(0,`p`,0),yA(1),Ko(),ld(2,se,6,2,`div`,1)),t&2&&(nd(),bk(n.data.message))},dependencies:[_e$3,vn],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
}
.confirm-message[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  overflow-wrap: anywhere;
}
.confirm-footer[_ngcontent-%COMP%] {
  inline-size: 100%;
  min-inline-size: 0;
}
.confirm-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-3, 0.75rem);
}`]})};function me(i,e){if(i&1){let t=wb();vo$1(0,`div`,3)(1,`div`,4)(2,`button`,5),vr(`click`,function(){ml(t);let a=Zo();return bl(a.close())}),yA(3,`Cancel`),Ko(),vo$1(4,`button`,6),vr(`click`,function(){ml(t);let a=Zo();return bl(a.confirm())}),yA(5),Ko()()()}if(i&2){let t=Zo();nd(4),wo(`disabled`,!t.valid()),nd(),bk(t.data.confirmLabel)}}var k=class i extends Cn$1{nameMaxLength=25;name=G$1(this.data.name);error=W(()=>{let e=this.name();if(!le$1(e))return`Enter a theme name between 1 and 25 characters.`;let t=N(e);return this.data.takenNames.some(n=>N(n).toLowerCase()===t.toLowerCase())?`A saved theme already uses this name.`:``});valid=W(()=>!this.error());change(e){this.name.set(e?.toString()??``)}confirm(){let e=N(this.name());this.valid()&&this.modal.close(`confirm`,e)}static ɵfac=(()=>{let e;return function(n){return(e||(e=xo(i)))(n||i)}})();static ɵcmp=Br({type:i,selectors:[[`app-theme-name-dialog`]],features:[Ct],decls:4,vars:7,consts:[[1,`name-hint`],[`label`,`Theme name`,`errorPolicy`,`always`,`subscriptSizing`,`dynamic`,3,`valueChange`,`spellcheck`,`minLength`,`maxLength`,`value`,`error`,`invalid`],[`class`,`name-footer`,4,`appModalFooter`],[1,`name-footer`],[1,`name-actions`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`click`,`disabled`]],template:function(t,n){t&1&&(vo$1(0,`p`,0),yA(1),Ko(),vo$1(2,`bx-input-field`,1),vr(`valueChange`,function(o){return n.change(o)}),Ko(),ld(3,me,6,2,`div`,2)),t&2&&(nd(),bk(n.data.hint),nd(),wo(`spellcheck`,!1)(`minLength`,1)(`maxLength`,n.nameMaxLength)(`value`,n.name())(`error`,n.error())(`invalid`,!!n.error()))},dependencies:[_e$3,Or,vn],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
}
.name-hint[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}
.name-footer[_ngcontent-%COMP%] {
  inline-size: 100%;
  min-inline-size: 0;
}
.name-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-3, 0.75rem);
}`]})};function ae(i,e){return new Promise(t=>{i.open(k,{header:{text:e.title},data:e,style:{layout:`center`,showCloseButton:!1}}).afterClosed().subscribe(a=>t(a.state===`confirm`?a.data??null:null))})}function R(i,e){return new Promise(t=>{i.open(P,{header:{text:e.confirmLabel},data:e,style:{layout:`center`,showCloseButton:!1}}).afterClosed().subscribe(a=>t(a.state===`confirm`))})}function oe(i,e,t,n){let a=i.defaultView;if(!a)return!1;try{let o=t===`scss`?De$1(e):`${JSON.stringify(e,null,4)}
`,d=a.URL.createObjectURL(new Blob([o],{type:t===`scss`?`text/x-scss;charset=utf-8`:`application/json`})),r=i.createElement(`a`),y=i.activeElement,le=y instanceof HTMLElement?Jh(y,r):void 0;try{return r.href=d,r.download=`blocks-${Tt(n)}.${t}`,i.body.append(r),r.click(),!0}finally{le?.(),r.remove(),a.URL.revokeObjectURL(d)}}catch{return!1}}function de(i,e){if(i&1&&pd(0,`span`),i&2){let t=e.$implicit;Ia$1(`background-color`,t)}}function pe(i,e){if(i&1&&pd(0,`span`),i&2){let t=e.$implicit;Ia$1(`background-color`,t)}}function he(i,e){if(i&1&&(vo$1(0,`span`,5),gb(1,pe,1,2,`span`,4,VT),Ko()),i&2){let t=e.$implicit,n=Zo();nd(),vb(n.colors(t.value))}}var re=class i{destroyRef=b(he$2);document=b(U);modalService=b(_e$2);themeStudioService=b(_e$1);actionCache=/* @__PURE__ */ new Map;savedThemes=this.themeStudioService.savedThemes;options=W(()=>[...this.savedThemes().map(e=>({label:e.name,value:e.id,group:this.customGroup(),leftSwipeActions:this.swipeActions(e.id).left,rightSwipeActions:this.swipeActions(e.id).right,swipeFullAction:!0})),...Gd.map(e=>({label:e.label,value:e.id,group:`Built-in Themes`}))]);selectedValue=W(()=>{let e=this.themeStudioService.selectedSavedTheme(),t=this.themeStudioService.themingService.palette();return e?.document.palette===t?e.id:t});customGroup=J$1(`My Themes`);colors(e,t=!1){let n=e?this.themeStudioService.getSavedTheme(e):void 0,a=t?this.themeStudioService.themeDocument():n?.document,o=a?.palette??e,d=Gd.find(y=>y.id===o)?.colors??[],r=a?.[this.themeStudioService.themingService.activeTheme()];return[r?.[`--bx-primary`]??d[0],r?.[`--bx-accent`]??d[1]].filter(y=>!!y)}async select(e,t){if(!(!e||e===this.selectedValue())){if(!this.themeStudioService.getSavedTheme(e)){this.themeStudioService.selectBuiltIn(e),t.value.set(this.selectedValue()),t.focus({preventScroll:!0});return}if(this.themeStudioService.dirty()){let n=await R(this.modalService,{message:`You have unsaved theme changes. Switching themes will discard them.`,confirmLabel:`Discard changes`,danger:!0});if(this.destroyRef.destroyed)return;if(!n){t.value.set(this.selectedValue()),t.focus({preventScroll:!0});return}}this.themeStudioService.selectSavedTheme(e),t.value.set(this.selectedValue()),t.focus({preventScroll:!0})}}swipeActions(e){let t=this.actionCache.get(e);return t||(t={right:[{id:`download-${e}`,label:`Download`,icon:`download`,color:`success`,handler:()=>this.downloadTheme(e)},{id:`rename-${e}`,label:`Rename`,icon:`pencil`,color:`info`,handler:()=>this.openRename(e)}],left:[{id:`delete-${e}`,label:`Delete`,icon:`trash-2`,role:`destructive`,handler:()=>this.deleteTheme(e)}]},this.actionCache.set(e,t)),t}async downloadTheme(e){let t=this.themeStudioService.getSavedTheme(e);if(!t)return;let n=this.document.defaultView;if(!n||(await new Promise(o=>{let d=n.setTimeout(()=>{r(),o()},250),r=this.destroyRef.onDestroy(()=>{n.clearTimeout(d),o()})}),this.destroyRef.destroyed))return;let a=oe(this.document,t.document,`json`,t.name);if(this.themeStudioService.status.set(a?`Downloaded saved theme "${t.name}".`:`Download failed.`),!a)throw new Error(`Download failed.`)}async openRename(e){let t=this.themeStudioService.getSavedTheme(e);if(!t)return;let n={title:`Rename theme`,name:t.name,hint:`Rename this saved theme. Its configuration is unchanged.`,confirmLabel:`Rename`,takenNames:this.themeStudioService.savedThemes().filter(o=>o.id!==e).map(o=>o.name)},a=await ae(this.modalService,n);if(a&&!await this.themeStudioService.renameSavedTheme(e,a))throw new Error(this.themeStudioService.status())}async deleteTheme(e){let t=this.themeStudioService.getSavedTheme(e);!t||!await R(this.modalService,{message:`Delete "${t.name}"? This cannot be undone.`,confirmLabel:`Delete`,danger:!0})||await this.themeStudioService.deleteSavedTheme(e)}static ɵfac=function(t){return new(t||i)};static ɵcmp=Br({type:i,selectors:[[`app-theme-palette-select`]],inputs:{customGroup:[1,`customGroup`]},decls:7,vars:4,consts:[[`paletteSelect`,``],[`swatches`,``],[`label`,`Theme`,`subscriptSizing`,`dynamic`,`panelWidth`,`26rem`,3,`selectionChange`,`clearable`,`options`,`value`,`optionStartTemplate`],[`bxIconStart`,``,`aria-hidden`,`true`,1,`palette-swatches`],[3,`background-color`],[`aria-hidden`,`true`,1,`palette-swatches`]],template:function(t,n){if(t&1){let a=wb();vo$1(0,`bx-select`,2,0),vr(`selectionChange`,function(d){ml(a);let r=KT(1);return bl(n.select(d.value,r))}),vo$1(2,`span`,3),gb(3,de,1,2,`span`,4,VT),Ko()(),ld(5,he,3,0,`ng-template`,null,1,zA)}if(t&2){let a=KT(6);wo(`clearable`,!1)(`options`,n.options())(`value`,n.selectedValue())(`optionStartTemplate`,a),nd(3),vb(n.colors(n.selectedValue(),!0))}},dependencies:[vi$1,Bn$2],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  width: 100%;
}
.palette-swatches[_ngcontent-%COMP%] {
  display: inline-flex;
  flex: none;
}
.palette-swatches[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  inline-size: 0.875rem;
  block-size: 0.875rem;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: 50%;
}
.palette-swatches[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]    + span[_ngcontent-%COMP%] {
  margin-inline-start: -0.25rem;
}`]})};var i$1=[{id:`primitives`,section:`Primitives`,icon:{name:`shapes`}},{id:`forms`,section:`Forms`,icon:{name:`list-checks`}},{id:`navigation`,section:`Navigation`,icon:{name:`waypoints`}},{id:`modals`,section:`Modals`,icon:{name:`panels-top-left`}},{id:`notifications`,section:`Notifications`,icon:{name:`bell`}}];var o$1=[{id:`viewport`,title:`Viewport and breakpoints`,description:`Watch viewport signals update and see shared breakpoints adapt a responsive layout.`,symbol:`WindowDimensionsService`,icon:`scan`,readme:`projects/playground/src/app/components/screens/utilities/components/viewport/README.md`,loadComponent:()=>import(`./chunk-DxIZa9hi.js`).then(e=>e.Viewport)},{id:`device`,title:`Device detection`,description:`Inspect device categories, operating systems, touch hints, and screen orientation.`,symbol:`DeviceTypeService`,icon:`smartphone`,readme:`projects/playground/src/app/components/screens/utilities/components/device/README.md`,loadComponent:()=>import(`./chunk-BY_LO2_U.js`).then(e=>e.Device)},{id:`scroll-lock`,title:`Scroll locking`,description:`Try independent lock owners and see how shared page scrolling is restored.`,symbol:`ScrollLockService`,icon:`lock`,readme:`projects/playground/src/app/components/screens/utilities/components/scroll-lock/README.md`,loadComponent:()=>import(`./chunk-Dc3wrYEC.js`).then(e=>e.ScrollLock)},{id:`identifiers`,title:`Identifiers`,description:`Generate UUIDs and compare a changing preview with a stable instance identifier.`,symbol:`uuidv4()`,icon:`fingerprint`,readme:`projects/playground/src/app/components/screens/utilities/components/identifiers/README.md`,loadComponent:()=>import(`./chunk-DRzE6arr.js`).then(e=>e.Identifiers)},{id:`indexed-db`,title:`IndexedDB storage`,description:`Open a typed database, run promise-based transactions, and confirm records survive reloads.`,symbol:`IndexedDbService`,icon:`database`,readme:`projects/playground/src/app/components/screens/utilities/components/indexed-db/README.md`,loadComponent:()=>import(`./chunk-CKKF0o58.js`).then(e=>e.IndexedDb)},{id:`color-tokens`,title:`Color-token helpers`,description:`Explore CSS references, complementary colors, palette inversion, and saved palette validation.`,symbol:`resolveTokenToCssVar() and color helpers`,icon:`palette`,readme:`projects/playground/src/app/components/screens/utilities/components/color-tokens/README.md`,loadComponent:()=>import(`./chunk-bLrcE7gh.js`).then(e=>e.ColorTokens)},{id:`overlay-positioning`,title:`Overlay positioning`,description:`Position a themed surface, track its origin, and try viewport-aware placement fallbacks.`,symbol:`BxOverlayPositionService and overlay helpers`,icon:`layers`,readme:`projects/playground/src/app/components/screens/utilities/components/overlay-positioning/README.md`,loadComponent:()=>import(`./chunk-xhCkYRik.js`).then(e=>e.OverlayPositioning)},{id:`geometry`,title:`Geometry and optical alignment`,description:`Compare continuous corners, concentric radii, capsule clearance, and icon-aware padding with live calculations.`,symbol:`concentric-radius(), continuous-corners(), optical-correction()`,icon:`squircle`,readme:`projects/playground/src/app/components/screens/utilities/components/geometry/README.md`,loadComponent:()=>import(`./chunk-BUzXPNUD.js`).then(e=>e.Geometry)},{id:`date-time`,title:`Date and time conversions`,description:`Convert civil dates, zoned date-times, .NET/ISO values and Unix timestamps, and parse natural-language input deterministically.`,symbol:`dateTimeToInstant(), parseDotNetDateValue()`,icon:`calendar-clock`,readme:`projects/playground/src/app/components/screens/utilities/components/date-time/README.md`,loadComponent:()=>import(`./chunk-Df5LjiXN.js`).then(e=>e.DateTimeUtility)}];var e$1=[{label:`English`,value:`en`},{label:`Español`,value:`es`},{label:`Français`,value:`fr`},{label:`Deutsch`,value:`de`}];var l={en:{"overlay.closeDialog":`Close dialog`,"overlay.closeToast":`Close toast`},es:{"overlay.closeDialog":`Cerrar diálogo`,"overlay.closeToast":`Cerrar notificación`},fr:{"overlay.closeDialog":`Fermer la fenêtre`,"overlay.closeToast":`Fermer la notification`},de:{"overlay.closeDialog":`Dialog schließen`,"overlay.closeToast":`Benachrichtigung schließen`}};var i=class o{language=G$1(`en`);version=G$1(0);languages=e$1;translate(e){return l[this.language()][e]??e}setLanguage(e){!e||e===this.language()||(this.language.set(e),this.version.update(a=>a+1))}static ɵfac=function(a){return new(a||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var S=class d{document=b(U);router=b(dt$1);readmeContent=W(()=>{let n=this.path().replace(/^\/+/,``);return e$2[n$1[n]??n]??`<p>This documentation page is unavailable. Run npm run tools:build-docs after adding a README.</p>`});path=J$1.required();navigateDocumentation(n){if(n.defaultPrevented||n.button!==0||n.ctrlKey||n.metaKey||n.shiftKey||n.altKey)return;let e=n.target?.closest?.(`a[href]`);if(!e||e.hasAttribute(`download`)||e.target&&e.target!==`_self`)return;let a=new URL(e.href,this.document.baseURI),r=new URL(`.`,this.document.baseURI);if(a.origin!==r.origin||!a.pathname.startsWith(r.pathname))return;let c=a.pathname.slice(r.pathname.length);/^(?:home|glass|appearance|installation|studio(?:\/new-project)?|utilities(?:\/[^/?#]+)?|components(?:\/[^/?#]+)?|release-notes(?:\/[^/?#]+)?|modal|toastr|tokens|icons|icon-catalog)\/?$/.test(c)&&(n.preventDefault(),this.router.navigateByUrl(`/${c}${a.search}${a.hash}`))}static ɵfac=function(t){return new(t||d)};static ɵcmp=Br({type:d,selectors:[[`app-readme`]],hostBindings:function(t,e){t&1&&vr(`click`,function(r){return e.navigateDocumentation(r)})},inputs:{path:[1,`path`]},decls:5,vars:1,consts:[[1,`readme-container`],[1,`readme-header`],[1,`readme-content`,3,`innerHTML`]],template:function(t,e){t&1&&(fd(0,`div`,0)(1,`div`,1)(2,`span`),yA(3,`Documentation`),md()(),xb(4,`article`,2),md()),t&2&&(nd(4),Jy(`innerHTML`,e.readmeContent(),Bm))},styles:[`
[_nghost-%COMP%] {
  display: block;
  min-width: 0;
}
.readme-container[_ngcontent-%COMP%] {
  min-width: 0;
}
.readme-header[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  color: var(--%NS%bx-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding-bottom: var(--%NS%bx-space-3, 0.75rem);
  border-bottom: 1px solid var(--%NS%bx-border-default);
}
.readme-content[_ngcontent-%COMP%] {
  min-width: 0;
  color: var(--%NS%bx-text-primary);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.readme-content[_ngcontent-%COMP%]     h1 {
  font-size: 1.75rem;
  margin-top: var(--%NS%bx-space-6, 1.5rem);
}
.readme-content[_ngcontent-%COMP%]     h2 {
  font-size: 1.375rem;
  padding-top: var(--%NS%bx-space-6, 1.5rem);
  border-top: 1px solid var(--%NS%bx-border-default);
}
.readme-content[_ngcontent-%COMP%]     h3 {
  font-size: 1.125rem;
  margin-top: var(--%NS%bx-space-6, 1.5rem);
}
.readme-content[_ngcontent-%COMP%]     p {
  margin-bottom: var(--%NS%bx-space-4, 1rem);
}
.readme-content[_ngcontent-%COMP%]     ul, 
.readme-content[_ngcontent-%COMP%]     ol {
  padding-left: var(--%NS%bx-space-6, 1.5rem);
}
.readme-content[_ngcontent-%COMP%]     li {
  margin-bottom: var(--%NS%bx-space-2, 0.5rem);
}
.readme-content[_ngcontent-%COMP%]     img {
  max-width: 100%;
  height: auto;
}
.readme-content[_ngcontent-%COMP%]     table {
  display: block;
  max-width: 100%;
  width: max-content;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 0.875rem;
  margin-block: var(--%NS%bx-space-4, 1rem);
}
.readme-content[_ngcontent-%COMP%]     th, 
.readme-content[_ngcontent-%COMP%]     td {
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 1px solid var(--%NS%bx-border-default);
  text-align: left;
  vertical-align: top;
}
.readme-content[_ngcontent-%COMP%]     th {
  background: var(--%NS%bx-bg-surface-alt);
}
.readme-content[_ngcontent-%COMP%]     code:not(.hljs) {
  padding: 0.15em 0.35em;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: var(--%NS%bx-bg-surface-alt);
  font-size: 0.85em;
}
.readme-content[_ngcontent-%COMP%]     blockquote {
  margin-inline: 0;
  padding-left: var(--%NS%bx-space-4, 1rem);
  border-left: 3px solid var(--%NS%bx-border-brand);
  color: var(--%NS%bx-text-secondary);
}`]})};var a=[{version:`1.5.4-alpha`,summary:`Smoother side-navigation expansion, coordinated label and disclosure fades, accessible motion handling, and compact submenu tooltips.`,status:`draft`,channel:`alpha`,readme:`documentation/releases/1.5.4-alpha/README.md`,fromCommit:`7d3586b0535a2403607b0dc87f2d0fc4f244f95c`},{version:`1.5.3-alpha`,summary:`Colocated documentation, channel-specific release notes, shared build and publish versioning, and consistent mobile drawer overlays.`,status:`released`,channel:`alpha`,readme:`documentation/releases/1.5.3-alpha/README.md`,fromCommit:`6fbc957850d6b4cb9229f47db98e843c01088dd6`},{version:`1.5.2`,summary:`Opt-in glassiness, remembered rendering preferences, selectable cards and stable lighting, with refined disclosure headers and a responsive appearance page.`,status:`released`,channel:`alpha`,readme:`documentation/releases/1.5.2/README.md`,fromCommit:`521c8221cb065e41c79a86af0aaf94aff04b731b`},{version:`1.5.0`,summary:`Top navigation, editable autocomplete, layout and feedback primitives, interactive popovers, platform-aware shortcuts and refined press feedback.`,status:`released`,channel:`beta`,readme:`documentation/releases/1.5.0/README.md`,fromCommit:`b18ac855a86e7ad9fe77d1d4944f069ccde309ba`,toCommit:`55b915c819525cfa365d4b59389a765233b2cd35`},{version:`1.4.20`,summary:`Cumulative changes through 1.4.20: unified Angular package, semantic themes, glass effects, forms, notifications, icons and responsive side navigation.`,status:`released`,channel:`latest`,readme:`documentation/releases/1.4.20/README.md`,fromCommit:`f9bf13b2bb6914c26d11639076006bd1dcc5a851`,toCommit:`b18ac855a86e7ad9fe77d1d4944f069ccde309ba`}];var s=a.find(e=>e.status===`released`&&(e.channel??`latest`)===`latest`)?.version??a[0].version;var n=`1.5.3-alpha`;var o=`alpha`;var e=[{id:`page-container`,layout:!0,title:`Page container`,group:`Primitives`,readme:`projects/blocks/primitives/components/page-container/README.md`,symbol:`PageContainer, PageHeader, PageContent, PageFooter`,package:`@filip.mazev/blocks/primitives`,selector:`bx-page-container`,description:`Consistent responsive page gutters, translated headings, optional sections, and automatic breadcrumbs.`,example:`<bx-page-container pageDescription="Manage your workspace."><bx-page-content>Page content</bx-page-content><bx-page-footer>Page actions</bx-page-footer></bx-page-container>`},{id:`container`,layout:!0,title:`Content container`,group:`Primitives`,readme:`projects/blocks/primitives/components/container/README.md`,symbol:`Container`,package:`@filip.mazev/blocks/primitives`,selector:`bx-container`,description:`Centered page content, shared width presets and optional named landmarks.`,example:`<bx-container size="lg" landmark="main">Page content</bx-container>`},{id:`stack`,layout:!0,title:`Stack layout`,group:`Primitives`,readme:`projects/blocks/primitives/components/stack/README.md`,symbol:`Stack`,package:`@filip.mazev/blocks/primitives`,selector:`bx-stack`,description:`Responsive horizontal or vertical layout using the shared spacing scale.`,example:`<bx-stack direction="responsive" [gap]="4">Related content</bx-stack>`},{id:`grid`,layout:!0,title:`Grid layout`,group:`Primitives`,readme:`projects/blocks/primitives/components/grid/README.md`,symbol:`Grid`,package:`@filip.mazev/blocks/primitives`,selector:`bx-grid`,description:`Responsive auto-fit or fixed-column layout for content and cards.`,example:`<bx-grid minColumnWidth="16rem"><bx-card title="Project" /></bx-grid>`},{id:`divider`,layout:!0,title:`Divider`,group:`Primitives`,readme:`projects/blocks/primitives/components/divider/README.md`,symbol:`Divider`,package:`@filip.mazev/blocks/primitives`,selector:`bx-divider`,description:`Horizontal, vertical and labelled separators using shared border tokens.`,example:`<bx-divider label="Continue" />`},{id:`icon`,title:`Icon`,group:`Primitives`,readme:`projects/blocks/icons/components/icon/README.md`,symbol:`Icon`,package:`@filip.mazev/blocks/icons`,selector:`bx-icon`,description:`An asynchronously loaded SVG icon using semantic foreground and background tokens.`,example:`<bx-icon name="sparkles" size="32" color="text-accent" [decorative]="false" ariaLabel="Highlights" />`},{id:`surface`,title:`Surface effects`,group:`Primitives`,readme:`projects/blocks/effects/README.md`,symbol:`BxSurfaceDirective`,package:`@filip.mazev/blocks/effects`,selector:`[bxSurface]`,description:`Apply the shared glass material to a custom surface while inheriting application settings.`,example:`<section bxSurface>Custom content follows the global appearance settings.</section>`},{id:`tag`,title:`Tag`,group:`Primitives`,readme:`projects/blocks/primitives/components/tag/README.md`,symbol:`Tag`,package:`@filip.mazev/blocks/primitives`,selector:`bx-tag`,description:`Themed translated tags with icons, counters, tooltips and selected-value summaries.`,example:`<bx-tag text="Skopje" leadingIcon="map-pin" color="accent" variant="tonal" [trailingNumber]="2" />`},{id:`chip`,title:`Interactive chip`,group:`Primitives`,readme:`projects/blocks/primitives/components/chip/README.md`,symbol:`Chip`,package:`@filip.mazev/blocks/primitives`,selector:`bx-chip`,description:`Selectable actions and removable tokens with native keyboard interaction.`,example:`<bx-chip label="Design" [(selected)]="designSelected" [removable]="true" (removed)="removeDesign()" />`},{id:`skeleton`,title:`Skeleton`,group:`Primitives`,readme:`projects/blocks/primitives/components/skeleton/README.md`,symbol:`Skeleton`,package:`@filip.mazev/blocks/primitives`,selector:`bx-skeleton`,description:`Text, rectangular and circular placeholders with reduced-motion support.`,example:`<bx-skeleton [lines]="3" />`},{id:`loading-spinner`,title:`Loading spinner`,group:`Primitives`,readme:`projects/blocks/primitives/components/loading-spinner/README.md`,symbol:`LoadingSpinner`,package:`@filip.mazev/blocks/primitives`,selector:`bx-loading-spinner`,description:`A themed spinner with accessible naming and reduced-motion support.`,example:`<bx-loading-spinner label="Fetching results" [size]="24" />`},{id:`loading-indicator`,title:`Loading indicator`,group:`Primitives`,readme:`projects/blocks/primitives/components/loading-indicator/README.md`,symbol:`LoadingIndicator`,package:`@filip.mazev/blocks/primitives`,selector:`bx-loading-indicator`,description:`A spinner and translated status text for asynchronous content.`,example:`<bx-loading-indicator label="Fetching results" />`},{id:`progress-bar`,title:`Progress bar`,group:`Primitives`,readme:`projects/blocks/primitives/components/progress-bar/README.md`,symbol:`ProgressBar`,package:`@filip.mazev/blocks/primitives`,selector:`bx-progress-bar`,description:`Determinate, buffered and indeterminate asynchronous progress.`,example:`<bx-progress-bar [value]="progress()" label="Upload progress" />`},{id:`alert`,title:`Inline alert / banner`,group:`Primitives`,readme:`projects/blocks/primitives/components/alert/README.md`,symbol:`Alert`,package:`@filip.mazev/blocks/primitives`,selector:`bx-alert`,description:`Semantic informational, danger, warning, success and neutral banners.`,example:`<bx-alert tone="success" title="Saved" message="Your changes are ready." />`},{id:`card`,title:`Card`,group:`Primitives`,readme:`projects/blocks/primitives/components/card/README.md`,symbol:`Card`,package:`@filip.mazev/blocks/primitives`,selector:`bx-card`,description:`Themed content surfaces and clickable cards with selected, disabled and read-only states.`,example:`<bx-card title="Project" [clickable]="true" [selected]="true" highlightColor="accent"><p>Selected workspace</p></bx-card>`},{id:`collapsible`,title:`Collapsible`,group:`Primitives`,readme:`projects/blocks/primitives/components/collapsible/README.md`,symbol:`Collapsible`,package:`@filip.mazev/blocks/primitives`,selector:`bx-collapsible`,description:`An independently controlled disclosure with persistent or lazy content.`,example:`<bx-collapsible title="Details" [(expanded)]="expanded">Project content</bx-collapsible>`},{id:`accordion`,title:`Accordion`,group:`Primitives`,readme:`projects/blocks/primitives/components/accordion/README.md`,symbol:`Accordion, Collapsible`,package:`@filip.mazev/blocks/primitives`,selector:`bx-accordion`,description:`Single or multiple expanded sections with keyboard heading navigation.`,example:`<bx-accordion><bx-accordion-item title="Details">Project content</bx-accordion-item></bx-accordion>`},{id:`stepper`,title:`Stepper`,group:`Navigation`,readme:`projects/blocks/navigation/components/stepper/README.md`,symbol:`Stepper, Step, StepContentDirective, StepLabelDirective`,package:`@filip.mazev/blocks/navigation`,selector:`bx-stepper`,description:`Progress indicators, application-controlled section navigation and validated asynchronous wizard workflows.`,example:`<bx-stepper mode="wizard"><bx-step id="details" label="Details">Details content</bx-step><bx-step id="review" label="Review">Review content</bx-step></bx-stepper>`},{id:`tabs`,title:`Tabs`,group:`Primitives`,readme:`projects/blocks/primitives/components/tabs/README.md`,symbol:`Tabs, Tab, TabContentDirective`,package:`@filip.mazev/blocks/primitives`,selector:`bx-tabs`,description:`Related panels with segmented or underline headers, keyboard navigation and optional lazy content.`,example:`<bx-tabs ariaLabel="Project information">
  <bx-tab label="Documentation" value="docs">
    <ng-template bxTabContent><app-documentation /></ng-template>
  </bx-tab>
  <bx-tab label="Code Examples" value="code">
    <ng-template bxTabContent><app-examples /></ng-template>
  </bx-tab>
</bx-tabs>`},{id:`tooltip`,title:`Tooltip`,group:`Primitives`,readme:`projects/blocks/primitives/components/tooltip/README.md`,symbol:`Tooltip`,package:`@filip.mazev/blocks/primitives`,selector:`bx-tooltip`,description:`A short descriptive surface for supplementary help.`,example:`<bx-tooltip text="Changes are saved automatically." />`},{id:`tooltip-directive`,title:`Tooltip trigger`,group:`Primitives`,readme:`projects/blocks/primitives/directives/tooltip/README.md`,symbol:`TooltipDirective`,package:`@filip.mazev/blocks/primitives`,selector:`[bxTooltip]`,description:`Connects a help surface to a trigger using the overlay positioning system.`,example:`<button bx-button bxTooltip="Saves this project" placement="top">Save</button>`},{id:`truncate`,title:`Truncated text`,group:`Primitives`,readme:`projects/blocks/primitives/directives/truncate/README.md`,symbol:`TruncateDirective, TruncatedTextPipe, TooltipDirective`,package:`@filip.mazev/blocks/primitives`,selector:`[bxTruncate]`,description:`Shared ellipsis and measurement, a public conditional-text pipe, and optional automatic tooltips.`,example:`<span bxTruncate #overflow="bxTruncate" [bxTooltip]="label() | bxTruncatedText: overflow.truncated()">{{ label() }}</span>`},{id:`swipe-actions`,title:`Swipe actions`,group:`Forms`,readme:`projects/blocks/forms/directives/swipe-actions/README.md`,symbol:`SwipeActionsDirective`,package:`@filip.mazev/blocks/forms`,selector:`[bxSwipeActions]`,description:`Shared list and menu actions with trackpad reveal, cancelable full touch swipes, asynchronous commands and keyboard context access.`,example:`<div bxSwipeActions [leftSwipeActions]="actions"><button type="button"><span bxSwipeContent>Project</span></button></div>`},{id:`menu-item`,title:`Menu item`,group:`Primitives`,readme:`projects/blocks/primitives/components/menu-item/README.md`,symbol:`MenuItem`,package:`@filip.mazev/blocks/primitives`,selector:`bx-menu-item`,description:`A menu action with optional icons, a shortcut hint, and destructive intent.`,example:`<bx-menu-item label="Open view" icon="external-link" [shortcut]="['mod', 'shift', 'v']" (action)="openView()" />`},{id:`menu`,title:`Menu`,group:`Primitives`,readme:`projects/blocks/primitives/components/menu/README.md`,symbol:`Menu, MenuItem`,package:`@filip.mazev/blocks/primitives`,selector:`bx-menu`,description:`A shared surface for related menu actions.`,example:`<bx-menu>
  <bx-menu-item label="Duplicate" icon="copy" (action)="duplicate()" />
  <bx-menu-item label="Archive" icon="archive" (action)="archive()" />
</bx-menu>`},{id:`dropdown`,title:`Dropdown`,group:`Primitives`,readme:`projects/blocks/primitives/directives/dropdown/README.md`,symbol:`DropdownDirective, Menu, MenuItem`,package:`@filip.mazev/blocks/primitives`,selector:`[bxDropdown]`,description:`A positioned menu that fades in and out without resizing its contents.`,example:`<button bx-button [bxDropdown]="actions" bxTransition="fade">Actions</button>
<ng-template #actions>
  <bx-menu><bx-menu-item label="Save" (action)="save()" /></bx-menu>
</ng-template>`},{id:`context-menu`,title:`Context menu`,group:`Primitives`,readme:`projects/blocks/primitives/directives/context-menu/README.md`,symbol:`ContextMenuDirective, Menu, MenuItem`,package:`@filip.mazev/blocks/primitives`,selector:`[bxContextMenu]`,description:`A menu positioned at a context action’s coordinates.`,example:`<div [bxContextMenu]="actions" tabindex="0">Right-click or touch and hold here</div>
<ng-template #actions><bx-menu><bx-menu-item label="Copy" (action)="copy()" /></bx-menu></ng-template>`},{id:`popover`,title:`Popover`,group:`Primitives`,readme:`projects/blocks/primitives/components/popover/README.md`,symbol:`Popover, PopoverDirective`,package:`@filip.mazev/blocks/primitives`,selector:`[bxPopover]`,description:`General interactive overlays with positioning, focus handling and theme inheritance.`,example:`<button [bxPopover]="details">Details</button>
<ng-template #details><bx-popover>Project information</bx-popover></ng-template>`},{id:`resize-handle`,title:`Resize handle`,group:`Primitives`,readme:`projects/blocks/primitives/directives/resize-handle/README.md`,symbol:`ResizeHandleDirective`,package:`@filip.mazev/blocks/primitives`,selector:`[bxResizeHandle]`,description:`Reusable pointer and keyboard resizing for horizontal and vertical edges with configurable bounds.`,example:`<div bxResizeHandle [(resizeValue)]="width" resizeEdge="right" [resizeContainer]="container" [resizeTarget]="surface" />`},{id:`side-panel`,title:`Side panel`,group:`Primitives`,readme:`projects/blocks/primitives/components/side-panel/README.md`,symbol:`SidePanel`,package:`@filip.mazev/blocks/primitives`,selector:`bx-side-panel`,description:`Declarative, persistent nonmodal panels with container bounds and projected sections.`,example:`<bx-side-panel [(open)]="opened" placement="right" ariaLabel="Details">Panel content</bx-side-panel>`},{id:`infinite-scroll`,title:`Infinite scroll`,group:`Primitives`,readme:`projects/blocks/primitives/directives/infinite-scroll/README.md`,symbol:`InfiniteScrollDirective`,package:`@filip.mazev/blocks/primitives`,selector:`[bxInfiniteScroll]`,description:`Scroll-boundary detection for local progressive rendering or application-owned asynchronous work.`,example:`<div bxInfiniteScroll [infiniteScrollDisabled]="!hasMore()" [infiniteScrollRevision]="items()" (scrollEnd)="append()">…</div>`},{id:`virtual-collection`,title:`Virtual collection`,group:`Primitives`,readme:`projects/blocks/primitives/components/virtual-collection/README.md`,symbol:`VirtualCollection, VirtualItemDirective`,package:`@filip.mazev/blocks/primitives`,selector:`bx-virtual-collection`,description:`Measured bidirectional row virtualization for responsive grids and vertical lists.`,example:`<bx-virtual-collection #rows [items]="items()" [trackBy]="itemKey"><ng-template [bxVirtualItem]="rows" let-item>{{ item.label }}</ng-template></bx-virtual-collection>`},{id:`button`,title:`Button`,group:`Forms`,readme:`projects/blocks/forms/components/button/README.md`,symbol:`Button`,package:`@filip.mazev/blocks/forms`,selector:`button[bx-button]`,description:`An action control with Blocks intent colors, familiar variants and visible focus.`,example:`<button bx-button variant="filled" (click)="save()">Save changes</button>`},{id:`button-loading`,title:`Loading button`,group:`Forms`,readme:`projects/blocks/forms/components/button/README.md`,symbol:`Button`,package:`@filip.mazev/blocks/forms`,selector:`button[bx-button]`,description:`Async actions with icon replacement, busy semantics, and disabled activation.`,example:`<button bx-button [loading]="saving()">Save changes</button>`},{id:`form-field`,title:`Form field`,group:`Forms`,readme:`projects/blocks/forms/components/form-field/README.md`,symbol:`FormField`,package:`@filip.mazev/blocks/forms`,selector:`bx-form-field`,description:`A shared label, help text, validation and loading frame for controls.`,example:`<bx-form-field label="Project name" forId="project" [required]="true" [error]="error">
  <input id="project" (input)="update($event)" />
</bx-form-field>`},{id:`native-control`,title:`Native form control`,group:`Forms`,readme:`projects/blocks/forms/directives/native-control/README.md`,symbol:`NativeControlDirective`,package:`@filip.mazev/blocks/forms`,selector:`[bxInput]`,description:`Connect native inputs and textareas to the shared accessible frame.`,example:`<bx-form-field label="Notes"><textarea bxInput label="Notes"></textarea></bx-form-field>`},{id:`input-field`,title:`Input field`,group:`Forms`,readme:`projects/blocks/forms/components/input-field/README.md`,symbol:`InputField`,package:`@filip.mazev/blocks/forms`,selector:`bx-input-field`,description:`A text, date or numeric input with a floating label and validation feedback.`,example:`<bx-input-field label="Project name" [formControl]="name" />`},{id:`date-picker`,title:`Date picker`,group:`Forms`,readme:`projects/blocks/forms/components/date-picker/README.md`,symbol:`DatePicker`,package:`@filip.mazev/blocks/forms`,selector:`bx-date-picker`,description:`Form date selection with presets, typed ranges, strict parsing, async availability and a mobile bottom drawer.`,example:`<bx-date-picker mode="range" [(value)]="range" />`},{id:`time-picker`,title:`Time picker`,group:`Forms`,readme:`projects/blocks/forms/components/time-picker/README.md`,symbol:`TimePicker`,package:`@filip.mazev/blocks/forms`,selector:`bx-time-picker`,description:`Single-time selection with wheels, semantic option lists, precision, steps and optional time zones.`,example:`<bx-time-picker timePresentation="wheel" [minuteStep]="15" [(value)]="time" />`},{id:`search-input`,title:`Search input`,group:`Forms`,readme:`projects/blocks/forms/components/search-input/README.md`,symbol:`SearchInput`,package:`@filip.mazev/blocks/forms`,selector:`bx-search-input`,description:`A search control with a clear action, request loading, and explicit retry.`,example:`<bx-search-input label="Find a component" [(value)]="query" [loading]="loading()" [loadError]="loadError()" (search)="search($event)" (retry)="search($event)" />`},{id:`checkbox-indicator`,title:`Checkbox indicator`,group:`Forms`,readme:`projects/blocks/forms/components/checkbox-indicator/README.md`,symbol:`CheckboxIndicator`,package:`@filip.mazev/blocks/forms`,selector:`bx-checkbox-indicator`,description:`A shared decorative checkbox face for checked, unchecked and partial selection.`,example:`<bx-checkbox-indicator [checked]="selected()" [indeterminate]="partial()" />`},{id:`checkbox`,title:`Checkbox`,group:`Forms`,readme:`projects/blocks/forms/components/checkbox/README.md`,symbol:`Checkbox`,package:`@filip.mazev/blocks/forms`,selector:`bx-checkbox`,description:`A boolean choice integrated with Angular forms.`,example:`<bx-checkbox label="Receive updates" [formControl]="updates" />`},{id:`radio`,title:`Radio`,group:`Forms`,readme:`projects/blocks/forms/components/radio-button/README.md`,symbol:`Radio`,package:`@filip.mazev/blocks/forms`,selector:`bx-radio`,description:`A single choice within a named group.`,example:`<bx-radio label="Daily" name="frequency" value="daily" [formControl]="frequency" />
<bx-radio label="Weekly" name="frequency" value="weekly" [formControl]="frequency" />`},{id:`radio-group`,title:`Radio group`,group:`Forms`,readme:`projects/blocks/forms/components/radio-group/README.md`,symbol:`RadioGroup, Radio`,package:`@filip.mazev/blocks/forms`,selector:`bx-radio-group`,description:`Typed grouped selection with one form value and accessible validation.`,example:`<bx-radio-group label="Plan" [formField]="registration.plan"><bx-radio label="Team" value="team" /></bx-radio-group>`},{id:`slide-toggle`,title:`Slide toggle`,group:`Forms`,readme:`projects/blocks/forms/components/slide-toggle/README.md`,symbol:`SlideToggle`,package:`@filip.mazev/blocks/forms`,selector:`bx-slide-toggle`,description:`A boolean preference that takes effect immediately.`,example:`<bx-slide-toggle label="Enable notifications" [formControl]="notifications" />`},{id:`slider`,title:`Slider`,group:`Forms`,readme:`projects/blocks/forms/directives/slider/README.md`,symbol:`SliderDirective`,package:`@filip.mazev/blocks/forms`,selector:`input[type=range][bxSlider]`,description:`A native range input with an opaque circular thumb and theme-aware value fill.`,example:`<label for="volume">Volume</label>
<input id="volume" type="range" bxSlider min="0" max="100" [formControl]="volume" />`},{id:`range-slider`,title:`Range slider`,group:`Forms`,readme:`projects/blocks/forms/components/range-slider/README.md`,symbol:`RangeSlider`,package:`@filip.mazev/blocks/forms`,selector:`bx-range-slider`,description:`A constrained pair of range values with labels and tick marks.`,example:`<bx-range-slider label="Budget" [(value)]="range" [discrete]="true" />`},{id:`file-upload`,title:`File upload`,group:`Forms`,readme:`projects/blocks/forms/components/file-upload/README.md`,symbol:`FileUpload`,package:`@filip.mazev/blocks/forms`,selector:`bx-file-upload`,description:`A drop zone and file picker with application-owned progress, retry, and background notifications.`,example:`<bx-file-upload [session]="uploads" [selection]="{ multiple: true }" />`},{id:`select`,title:`Select`,group:`Forms`,readme:`projects/blocks/forms/components/select/README.md`,symbol:`Select`,package:`@filip.mazev/blocks/forms`,selector:`bx-select`,description:`A single-value selection control with a positioned options panel and optional search.`,example:`<bx-select label="Destination" [options]="options" [isSearchable]="true" [formControl]="destination" />`},{id:`multi-select`,title:`Multiselect`,group:`Forms`,readme:`projects/blocks/forms/components/multi-select/README.md`,symbol:`MultiSelect`,package:`@filip.mazev/blocks/forms`,selector:`bx-multi-select`,description:`Paginated checkbox selection with select-all intent and async requests.`,example:`<bx-multi-select label="Workspaces" [options]="options()" [hasMore]="hasMore()" [loading]="loading()" (loadMore)="loadNext($event)" />`},{id:`autocomplete`,title:`Editable autocomplete`,group:`Forms`,readme:`projects/blocks/forms/components/autocomplete/README.md`,symbol:`Autocomplete`,package:`@filip.mazev/blocks/forms`,selector:`bx-autocomplete`,description:`Free text and application-owned suggestions with keyboard navigation, async search and pagination.`,example:`<bx-autocomplete label="Destination" [options]="suggestions()" [(value)]="destination" />`},{id:`signal-forms`,title:`Signal Forms`,group:`Forms`,readme:`projects/blocks/forms/README.md`,symbol:`InputField, Checkbox`,package:`@filip.mazev/blocks/forms`,selector:`[formField]`,description:`A complete form with async validation, cross-field rules, submission and reset.`,example:`<bx-input-field label="Email" [formField]="registration.email" />`},{id:`hint`,title:`Field hints`,group:`Forms`,readme:`projects/blocks/forms/components/hint/README.md`,symbol:`BxHint`,package:`@filip.mazev/blocks/forms`,selector:`bx-hint`,description:`Visible supporting text with automatic control associations.`,example:`<bx-input-field label="Reference" hint="Your public reference" hintEnd="Optional" />`},{id:`error`,title:`Error message`,group:`Forms`,readme:`projects/blocks/forms/components/error/README.md`,symbol:`BxError, FormField`,package:`@filip.mazev/blocks/forms`,selector:`bx-error`,description:`A projected custom error message inside a form-field.`,example:`<bx-form-field label="Reference" forId="reference">
  <input id="reference" aria-describedby="reference-error" />
  <bx-error id="reference-error">Enter at least three characters.</bx-error>
</bx-form-field>`},{id:`prefix`,title:`Field prefix`,group:`Forms`,readme:`projects/blocks/forms/directives/prefix/README.md`,symbol:`PrefixDirective`,package:`@filip.mazev/blocks/forms`,selector:`[bxPrefix]`,description:`Custom content before the editable input.`,example:`<bx-input-field label="Amount"><span bxPrefix>$</span></bx-input-field>`},{id:`suffix`,title:`Field suffix`,group:`Forms`,readme:`projects/blocks/forms/directives/suffix/README.md`,symbol:`SuffixDirective`,package:`@filip.mazev/blocks/forms`,selector:`[bxSuffix]`,description:`Custom content after the editable input.`,example:`<bx-input-field label="Weight"><span bxSuffix>kg</span></bx-input-field>`},{id:`load-more`,title:`Load more`,group:`Forms`,readme:`projects/blocks/forms/directives/load-more/README.md`,symbol:`LoadMoreDirective`,package:`@filip.mazev/blocks/forms`,selector:`[bxLoadMore]`,description:`Shared pagination with overflow detection, a loading button, and failure/retry states.`,example:`<div bxLoadMore [loadMoreHasMore]="hasMore()" [loadMoreLoading]="loading()" [loadMoreError]="error()" (loadMore)="loadNext($event)"></div>`},{id:`breadcrumbs`,title:`Breadcrumbs`,group:`Navigation`,readme:`projects/blocks/navigation/components/breadcrumbs/README.md`,symbol:`Breadcrumbs`,package:`@filip.mazev/blocks/navigation`,selector:`bx-breadcrumbs`,description:`A route-aware trail derived from Blocks navigation metadata.`,example:`<bx-breadcrumbs [minimumBreadcrumbs]="1" divider="chevron-right" />`},{id:`top-nav`,title:`Top navigation`,group:`Navigation`,readme:`projects/blocks/navigation/components/top-nav/README.md`,symbol:`TopNav, TopNavBrandDirective, TopNavActionsDirective`,package:`@filip.mazev/blocks/navigation`,selector:`bx-top-nav`,description:`Responsive horizontal navigation with one dropdown panel, contextual search, and shared nested browsing.`,example:`<bx-top-nav><ng-template bxTopNavBrand>Studio</ng-template><ng-template bxTopNavActions><!-- application actions --></ng-template></bx-top-nav>`},{id:`side-nav`,title:`Side navigation`,group:`Navigation`,readme:`projects/blocks/navigation/components/side-nav/README.md`,symbol:`SideNav, SideNavHeaderDirective, SideNavFooterDirective`,package:`@filip.mazev/blocks/navigation`,selector:`bx-side-nav`,description:`Route-driven sections, in-panel nested navigation, fuzzy search and responsive icon rails.`,example:`<bx-side-nav />`},{id:`modal-backdrop`,title:`Modal backdrop`,group:`Modals`,readme:`projects/blocks/modal/components/shared/ui/backdrop/README.md`,symbol:`ModalBackdrop`,package:`@filip.mazev/blocks/modal`,selector:`service-owned view`,description:`The background scrim that separates an open modal from page content.`,example:`<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open modal backdrop</button>`},{id:`modal-banner`,title:`Modal banner`,group:`Modals`,readme:`projects/blocks/modal/components/shared/ui/banner/README.md`,symbol:`ModalBanner`,package:`@filip.mazev/blocks/modal`,selector:`bx-modal-banner`,description:`The shared modal heading, semantic icon and close action.`,example:`<bx-modal-banner [header]="{ text: 'Project settings' }" [showCloseButton]="true" (close)="handleClose($event)" />`},{id:`modal-header`,title:`Modal header`,group:`Modals`,readme:`projects/blocks/modal/directives/header/README.md`,symbol:`ModalHeaderDirective`,package:`@filip.mazev/blocks/modal`,selector:`[appModalHeader]`,description:`Projects custom header content into the active Blocks modal layout.`,example:`<div *appModalHeader>Custom header content</div>`},{id:`modal-footer`,title:`Modal footer`,group:`Modals`,readme:`projects/blocks/modal/directives/footer/README.md`,symbol:`ModalFooterDirective`,package:`@filip.mazev/blocks/modal`,selector:`[appModalFooter]`,description:`Projects custom footer content into the active Blocks modal layout.`,example:`<div *appModalFooter>Custom footer content</div>`},{id:`modal-core`,title:`Modal core`,group:`Modals`,readme:`projects/blocks/modal/components/modal-core/README.md`,symbol:`ModalCore`,package:`@filip.mazev/blocks/modal`,selector:`service-owned view`,description:`The service-owned host that composes modal content and chooses the active layout.`,example:`<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open modal core</button>`},{id:`modal-centered`,title:`Centered modal`,group:`Modals`,readme:`projects/blocks/modal/components/views/centered/README.md`,symbol:`ModalCentered`,package:`@filip.mazev/blocks/modal`,selector:`service-owned view`,description:`A focused dialog centered in the available viewport.`,example:`<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open centered modal</button>`},{id:`modal-side`,title:`Side modal`,group:`Modals`,readme:`projects/blocks/modal/components/views/side/README.md`,symbol:`ModalSide`,package:`@filip.mazev/blocks/modal`,selector:`service-owned view`,description:`A left or right panel for editing alongside the page context.`,example:`<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open side modal</button>`},{id:`modal-bottom-sheet`,title:`Bottom drawer`,group:`Modals`,readme:`projects/blocks/modal/components/views/bottom-sheet/README.md`,symbol:`ModalBottomSheet`,package:`@filip.mazev/blocks/modal`,selector:`service-owned view`,description:`A bottom-aligned modal surface suitable for compact actions and mobile layouts.`,example:`<!-- Open from an action in your template -->
<button bx-button (click)="openModal()">Open bottom drawer</button>`},{id:`toast-core`,title:`Toast core`,group:`Notifications`,readme:`projects/blocks/toastr/components/toast-core/README.md`,symbol:`ToastCore, ToastrService`,package:`@filip.mazev/blocks/toastr`,selector:`service-owned view`,description:`The toast lifecycle host with progress, dismissal and content composition.`,example:`<button bx-button (click)="notify()">Show notification</button>`},{id:`simple-toast`,title:`Simple toast`,group:`Notifications`,readme:`projects/blocks/toastr/components/views/simple-toast/README.md`,symbol:`SimpleToast, ToastrService`,package:`@filip.mazev/blocks/toastr`,selector:`service-owned view`,description:`A notification with a semantic icon, optional title and message.`,example:`<button bx-button (click)="notify()">Show success</button>`},{id:`bottom-drawer`,title:`Bottom drawer`,group:`Primitives`,readme:`projects/blocks/primitives/components/bottom-drawer/README.md`,symbol:`BottomDrawer`,package:`@filip.mazev/blocks/primitives`,selector:`bx-bottom-drawer`,description:`Reusable sheet surface with drag-to-dismiss, sticky actions, focus trapping, safe-area padding and spring settling.`,example:`<bx-bottom-drawer [(open)]="open" title="Filters"><div bxDrawerFooter>Actions</div></bx-bottom-drawer>`},{id:`calendar`,title:`Calendar`,group:`Primitives`,readme:`projects/blocks/primitives/components/calendar/README.md`,symbol:`Calendar`,package:`@filip.mazev/blocks/primitives`,selector:`bx-calendar`,description:`Inline calendar with date, range, multiple, week, month, quarter and year modes, restrictions, metadata and async availability.`,example:`<bx-calendar mode="range" [months]="2" [(value)]="range" />`}];function fn(o){let n=new Set(i$1.map(i=>i.section)),e=i$1.flatMap(i=>{let a=o.find(b=>b.id===i.section);if(!a?.items.length)return[];let s=`/components/category/${i.id}`;return[{id:s,route:s,label:a.title,icon:i.icon,visible:!0,children:a.items}]});return[{id:`playground`,title:``,items:o.filter(i=>!n.has(i.id)).flatMap(i=>i.items).map(i=>i.route===`/components`?s$3(r({},i),{children:e}):i).sort((i,a)=>+(i.route===`/release-notes`)-+(a.route===`/release-notes`))}]}var xe=class o{static ɵfac=function(e){return new(e||o)};static ɵcmp=Br({type:o,selectors:[[`app-blocks-logo`]],hostAttrs:[`aria-hidden`,`true`],decls:98,vars:0,consts:[[`width`,`805`,`height`,`776`,`viewBox`,`0 0 805 776`,`fill`,`none`,`xmlns`,`http://www.w3.org/2000/svg`],[`d`,`M27.0656 12.8256H776.066V761.826H27.0656V12.8256Z`,`fill`,`url(#paint0_radial_2_133)`],[`filter`,`url(#filter0_f_2_133)`],[`d`,`M647.919 48.2668L90.9866 106.803C64.6221 109.574 45.4959 133.193 48.2669 159.557L103.458 684.665C106.229 711.029 129.848 730.155 156.212 727.384L713.145 668.848C739.509 666.077 758.635 642.459 755.864 616.094L700.673 90.9865C697.902 64.6221 674.283 45.4958 647.919 48.2668Z`,`fill`,`var(--blocks-logo-shadow)`,`fill-opacity`,`0.48`],[`d`,`M647.919 48.2668L90.9866 106.803C64.6221 109.574 45.4959 133.193 48.2669 159.557L103.458 684.665C106.229 711.029 129.848 730.155 156.212 727.384L713.145 668.848C739.509 666.077 758.635 642.459 755.864 616.094L700.673 90.9865C697.902 64.6221 674.283 45.4958 647.919 48.2668Z`,`fill`,`url(#paint1_linear_2_133)`,`stroke-width`,`3`,`stroke`,`url(#paint2_linear_2_133)`],[`id`,`mask0_2_133`,`maskUnits`,`userSpaceOnUse`,`x`,`48`,`y`,`48`,`width`,`709`,`height`,`680`,2,`mask-type`,`luminance`],[`d`,`M647.919 48.2668L90.9866 106.803C64.6221 109.574 45.4959 133.193 48.2669 159.557L103.458 684.665C106.229 711.029 129.848 730.155 156.212 727.384L713.145 668.848C739.509 666.077 758.635 642.459 755.864 616.094L700.673 90.9865C697.902 64.6221 674.283 45.4958 647.919 48.2668Z`,`fill`,`white`],[`mask`,`url(#mask0_2_133)`],[`d`,`M695.656 43.2495L43.2495 111.82L108.475 732.402L760.882 663.831L695.656 43.2495Z`,`fill`,`url(#paint3_radial_2_133)`],[`filter`,`url(#filter1_f_2_133)`],[`d`,`M393.862 300.203C430.447 313.452 484.256 308.802 528.698 282.009`,`stroke-width`,`64`,`stroke-linecap`,`round`,`stroke`,`var(--blocks-logo-color)`,`stroke-opacity`,`0.1`],[`d`,`M393.862 300.203C430.447 313.452 484.256 308.802 528.698 282.009`,`stroke-width`,`13`,`stroke-linecap`,`round`,`stroke`,`url(#paint4_linear_2_133)`],[`d`,`M401.191 293.4C436.572 304.764 483.21 298.856 521.895 274.68`,`stroke-width`,`2.5`,`stroke-linecap`,`round`,`stroke`,`color-mix(in srgb, var(--blocks-logo-color) 8%, var(--blocks-logo-specular))`,`stroke-opacity`,`0.72`],[`d`,`M87.6744 199.658C245.29 120.75 465.028 87.5996 647.647 112.648`,`stroke-width`,`2.5`,`stroke`,`url(#paint5_linear_2_133)`],[`d`,`M100.968 211.332C241.622 143.257 430.531 113.347 582.74 126.508`,`stroke-width`,`1.2`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.12`],[`d`,`M186.583 652.801C342.403 671.617 549.526 642.809 691.594 578.607`,`stroke-width`,`1.4`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.1`],[`d`,`M92.7128 113.66L647.656 55.333C670.725 52.9084 691.391 69.6439 693.816 92.7128L748.798 615.831C751.223 638.9 734.487 659.567 711.418 661.991L156.475 720.318C133.406 722.743 112.74 706.007 110.315 682.939L55.3331 159.82C52.9084 136.751 69.6439 116.085 92.7128 113.66Z`,`stroke-width`,`1.2`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.18`],[`id`,`mask1_2_133`,`maskUnits`,`userSpaceOnUse`,`x`,`55`,`y`,`55`,`width`,`695`,`height`,`666`,2,`mask-type`,`alpha`],[`d`,`M647.656 55.3331L92.7128 113.66C69.6439 116.085 52.9084 136.751 55.3331 159.82L110.315 682.939C112.74 706.008 133.406 722.743 156.475 720.318L711.418 661.991C734.487 659.567 751.223 638.9 748.798 615.831L693.816 92.7128C691.391 69.6439 670.725 52.9085 647.656 55.3331Z`,`fill`,`#D9D9D9`],[`mask`,`url(#mask1_2_133)`],[`filter`,`url(#filter2_f_2_133)`],[`d`,`M532.066 324.826C616.013 324.826 684.066 256.773 684.066 172.826C684.066 88.8783 616.013 20.8256 532.066 20.8256C448.118 20.8256 380.066 88.8783 380.066 172.826C380.066 256.773 448.118 324.826 532.066 324.826Z`,`fill`,`var(--blocks-logo-color)`,`fill-opacity`,`0.1`],[`d`,`M532.066 291.826C597.787 291.826 651.066 238.548 651.066 172.826C651.066 107.104 597.787 53.8256 532.066 53.8256C466.344 53.8256 413.066 107.104 413.066 172.826C413.066 238.548 466.344 291.826 532.066 291.826Z`,`fill`,`url(#paint6_radial_2_133)`,`stroke-width`,`3.5`,`stroke`,`url(#paint7_linear_2_133)`],[`d`,`M640.066 172.826C640.066 232.472 591.712 280.826 532.066 280.826C472.419 280.826 424.066 232.472 424.066 172.826C424.066 113.179 472.419 64.8256 532.066 64.8256C591.712 64.8256 640.066 113.179 640.066 172.826Z`,`stroke-width`,`1.2`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.22`],[`d`,`M522.066 255.826C567.905 255.826 605.066 222.247 605.066 180.826C605.066 139.404 567.905 105.826 522.066 105.826C476.226 105.826 439.066 139.404 439.066 180.826C439.066 222.247 476.226 255.826 522.066 255.826Z`,`fill`,`url(#paint8_radial_2_133)`],[`filter`,`url(#filter3_f_2_133)`],[`d`,`M447.066 188.826C471.066 140.826 506.066 117.826 538.066 134.826C565.066 149.826 580.066 184.826 616.066 168.826`,`stroke-width`,`34`,`stroke-linecap`,`round`,`stroke`,`var(--blocks-logo-color)`,`stroke-opacity`,`0.74`],[`d`,`M447.066 188.826C471.066 140.826 506.066 117.826 538.066 134.826C565.066 149.826 580.066 184.826 616.066 168.826`,`stroke-width`,`12`,`stroke-linecap`,`round`,`stroke`,`url(#paint9_linear_2_133)`],[`d`,`M456.066 183.826C477.066 146.826 507.066 129.826 532.066 143.826C556.066 156.826 571.066 184.826 600.066 172.826`,`stroke-width`,`2.4`,`stroke-linecap`,`round`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.86`],[`d`,`M460.066 123.826C478.066 101.826 505.066 88.8256 532.066 85.8256`,`stroke-width`,`5`,`stroke-linecap`,`round`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.7`],[`d`,`M465.066 130.826C478.066 117.826 493.066 108.826 508.066 103.826`,`stroke-width`,`2`,`stroke-linecap`,`round`,`stroke`,`var(--blocks-logo-specular)`,`stroke-opacity`,`0.52`],[`d`,`M482.066 111.326C484.551 111.326 486.566 109.311 486.566 106.826C486.566 104.34 484.551 102.326 482.066 102.326C479.58 102.326 477.566 104.34 477.566 106.826C477.566 109.311 479.58 111.326 482.066 111.326Z`,`fill`,`var(--blocks-logo-specular)`,`fill-opacity`,`0.86`],[`id`,`filter0_f_2_133`,`x`,`0`,`y`,`0`,`width`,`804.131`,`height`,`775.651`,`filterUnits`,`userSpaceOnUse`,`color-interpolation-filters`,`sRGB`],[`flood-opacity`,`0`,`result`,`BackgroundImageFix`],[`mode`,`normal`,`in`,`SourceGraphic`,`in2`,`BackgroundImageFix`,`result`,`shape`],[`stdDeviation`,`24`,`result`,`effect1_foregroundBlur_2_133`],[`id`,`filter1_f_2_133`,`x`,`281.853`,`y`,`170.004`,`width`,`358.85`,`height`,`249.357`,`filterUnits`,`userSpaceOnUse`,`color-interpolation-filters`,`sRGB`],[`stdDeviation`,`40`,`result`,`effect1_foregroundBlur_2_133`],[`id`,`filter2_f_2_133`,`x`,`300.066`,`y`,`-59.1744`,`width`,`464`,`height`,`464`,`filterUnits`,`userSpaceOnUse`,`color-interpolation-filters`,`sRGB`],[`id`,`filter3_f_2_133`,`x`,`406.062`,`y`,`88.2501`,`width`,`251.008`,`height`,`141.579`,`filterUnits`,`userSpaceOnUse`,`color-interpolation-filters`,`sRGB`],[`stdDeviation`,`12`,`result`,`effect1_foregroundBlur_2_133`],[`id`,`paint0_radial_2_133`,`cx`,`0`,`cy`,`0`,`r`,`1`,`gradientUnits`,`userSpaceOnUse`,`gradientTransform`,`translate(401.566 349.876) scale(434.42)`],[`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.105`],[`offset`,`0.56`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.025`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0`],[`id`,`paint1_linear_2_133`,`x1`,`98.0511`,`y1`,`131.158`,`x2`,`667.589`,`y2`,`698.833`,`gradientUnits`,`userSpaceOnUse`],[`stop-color`,`var(--blocks-logo-surface)`,`stop-opacity`,`0.34`],[`offset`,`0.42`,`stop-color`,`var(--blocks-logo-surface)`,`stop-opacity`,`0.15`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-surface)`,`stop-opacity`,`0.07`],[`id`,`paint2_linear_2_133`,`x1`,`43.2495`,`y1`,`111.82`,`x2`,`731.541`,`y2`,`698.267`,`gradientUnits`,`userSpaceOnUse`],[`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.82`],[`offset`,`0.25`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.3`],[`offset`,`0.55`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.52`],[`offset`,`0.8`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.18`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.58`],[`id`,`paint3_radial_2_133`,`cx`,`0`,`cy`,`0`,`r`,`1`,`gradientUnits`,`userSpaceOnUse`,`gradientTransform`,`translate(537.769 235.526) rotate(-6) scale(439.52 418.08)`],[`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.4`],[`offset`,`0.3`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.2`],[`offset`,`0.7`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.055`],[`id`,`paint4_linear_2_133`,`x1`,`393.443`,`y1`,`296.225`,`x2`,`438.356`,`y2`,`354.826`,`gradientUnits`,`userSpaceOnUse`],[`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0`],[`offset`,`0.4`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.44`],[`offset`,`0.68`,`stop-color`,`color-mix(in srgb, var(--blocks-logo-color) 44%, var(--blocks-logo-specular))`,`stop-opacity`,`0.8`],[`id`,`paint5_linear_2_133`,`x1`,`81.9226`,`y1`,`144.933`,`x2`,`218.003`,`y2`,`363.352`,`gradientUnits`,`userSpaceOnUse`],[`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.78`],[`offset`,`0.48`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.2`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0`],[`id`,`paint6_radial_2_133`,`cx`,`0`,`cy`,`0`,`r`,`1`,`gradientUnits`,`userSpaceOnUse`,`gradientTransform`,`translate(486.846 113.326) scale(195.16)`],[`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.54`],[`offset`,`0.28`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.24`],[`offset`,`0.7`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.075`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.16`],[`id`,`paint7_linear_2_133`,`x1`,`429.726`,`y1`,`63.3456`,`x2`,`639.166`,`y2`,`291.826`,`gradientUnits`,`userSpaceOnUse`],[`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.94`],[`offset`,`0.3`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.36`],[`offset`,`0.66`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.56`],[`offset`,`1`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.82`],[`id`,`paint8_radial_2_133`,`cx`,`0`,`cy`,`0`,`r`,`1`,`gradientUnits`,`userSpaceOnUse`,`gradientTransform`,`translate(508.786 165.826) scale(112.88 102)`],[`stop-color`,`color-mix(in srgb, var(--blocks-logo-color) 10%, var(--blocks-logo-specular))`,`stop-opacity`,`0.96`],[`offset`,`0.18`,`stop-color`,`color-mix(in srgb, var(--blocks-logo-color) 52%, var(--blocks-logo-specular))`,`stop-opacity`,`0.9`],[`offset`,`0.48`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.66`],[`id`,`paint9_linear_2_133`,`x1`,`447.066`,`y1`,`135.211`,`x2`,`498.003`,`y2`,`236.364`,`gradientUnits`,`userSpaceOnUse`],[`offset`,`0.34`,`stop-color`,`color-mix(in srgb, var(--blocks-logo-color) 68%, var(--blocks-logo-specular))`,`stop-opacity`,`0.88`],[`offset`,`0.58`,`stop-color`,`var(--blocks-logo-specular)`,`stop-opacity`,`0.98`],[`offset`,`0.84`,`stop-color`,`var(--blocks-logo-color)`,`stop-opacity`,`0.86`]],template:function(e,t){e&1&&(rx(),fd(0,`svg`,0),xb(1,`path`,1),fd(2,`g`,2),xb(3,`path`,3),md(),xb(4,`path`,4),fd(5,`mask`,5),xb(6,`path`,6),md(),fd(7,`g`,7),xb(8,`path`,8),fd(9,`g`,9),xb(10,`path`,10),md(),xb(11,`path`,11)(12,`path`,12)(13,`path`,13)(14,`path`,14)(15,`path`,15),md(),xb(16,`path`,16),fd(17,`mask`,17),xb(18,`path`,18),md(),fd(19,`g`,19)(20,`g`,20),xb(21,`path`,21),md()(),xb(22,`path`,22)(23,`path`,23)(24,`path`,24),fd(25,`g`,25),xb(26,`path`,26),md(),xb(27,`path`,27)(28,`path`,28)(29,`path`,29)(30,`path`,30)(31,`path`,31),fd(32,`defs`)(33,`filter`,32),xb(34,`feFlood`,33)(35,`feBlend`,34)(36,`feGaussianBlur`,35),md(),fd(37,`filter`,36),xb(38,`feFlood`,33)(39,`feBlend`,34)(40,`feGaussianBlur`,37),md(),fd(41,`filter`,38),xb(42,`feFlood`,33)(43,`feBlend`,34)(44,`feGaussianBlur`,37),md(),fd(45,`filter`,39),xb(46,`feFlood`,33)(47,`feBlend`,34)(48,`feGaussianBlur`,40),md(),fd(49,`radialGradient`,41),xb(50,`stop`,42)(51,`stop`,43)(52,`stop`,44),md(),fd(53,`linearGradient`,45),xb(54,`stop`,46)(55,`stop`,47)(56,`stop`,48),md(),fd(57,`linearGradient`,49),xb(58,`stop`,50)(59,`stop`,51)(60,`stop`,52)(61,`stop`,53)(62,`stop`,54),md(),fd(63,`radialGradient`,55),xb(64,`stop`,56)(65,`stop`,57)(66,`stop`,58)(67,`stop`,44),md(),fd(68,`linearGradient`,59),xb(69,`stop`,60)(70,`stop`,61)(71,`stop`,62)(72,`stop`,44),md(),fd(73,`linearGradient`,63),xb(74,`stop`,64)(75,`stop`,65)(76,`stop`,66),md(),fd(77,`radialGradient`,67),xb(78,`stop`,68)(79,`stop`,69)(80,`stop`,70)(81,`stop`,71),md(),fd(82,`linearGradient`,72),xb(83,`stop`,73)(84,`stop`,74)(85,`stop`,75)(86,`stop`,76),md(),fd(87,`radialGradient`,77),xb(88,`stop`,78)(89,`stop`,79)(90,`stop`,80)(91,`stop`,44),md(),fd(92,`linearGradient`,81),xb(93,`stop`,60)(94,`stop`,82)(95,`stop`,83)(96,`stop`,84)(97,`stop`,44),md()()())},styles:[`
[_nghost-%COMP%] {
  --%NS%blocks-logo-color: var(--%NS%bx-accent);
  --%NS%blocks-logo-surface: var(--%NS%bx-bg-element, #f5f5f5);
  --%NS%blocks-logo-specular: color-mix(in srgb, var(--%NS%bx-bg-surface, #ffffff) 88%, var(--%NS%bx-text-primary, #171717) 12%);
  --%NS%blocks-logo-shadow: color-mix(in srgb, var(--%NS%bx-bg-canvas, #ffffff) 75%, var(--%NS%bx-text-heading, #171717) 25%);
}
[data-theme=dark][_nghost-%COMP%][_nghost-%COMP%], [data-theme=dark]   [_nghost-%COMP%] {
  --%NS%blocks-logo-specular: color-mix(in srgb, var(--%NS%bx-bg-element, #262626) 25%, var(--%NS%bx-text-primary, #e5e5e5) 75%);
}
[_nghost-%COMP%] {
  display: block;
  flex: none;
}
svg[_ngcontent-%COMP%] {
  display: block;
  width: 100%;
  height: 100%;
}`]})};function On(o,n){if(o&1&&pd(0,`bx-tag`,5),o&2){let e=Zo(3);wo(`text`,e.releaseLabel)(`opaque`,!0)(`focusable`,!1)}}function Pn(o,n){if(o&1&&(vo$1(0,`span`,4)(1,`span`),yA(2),Ko(),dd(3,On,1,3,`bx-tag`,5),Ko()),o&2){let e=Zo(2);nd(2),bk(e.title()),nd(),ud(e.releaseLabel?3:-1)}}function In(o,n){if(o&1&&(vo$1(0,`a`,3),pd(1,`app-blocks-logo`),dd(2,Pn,4,2,`span`,4),Ko()),o&2){let e=n.$implicit,t=Zo();ko(`aria-label`,t.brandLabel()),nd(2),ud(e?-1:2)}}function Vn(o,n){if(o&1&&pd(0,`bx-icon`,6),o&2){let e=Zo().$implicit;wo(`name`,e.icon?.name??`folder`)}}function Dn(o,n){if(o&1&&(vo$1(0,`span`,7),yA(1),Ko()),o&2){let e=Zo().$implicit;nd(),bk(e.label)}}function Ln(o,n){if(o&1&&(dd(0,Vn,1,1,`bx-icon`,6),dd(1,Dn,2,1,`span`,7)),o&2){let e=n.$implicit,t=n.collapsed,i=Zo();ud(t||e.children?.length||i.rootItemIds().has(e.id)?0:-1),nd(),ud(t?-1:1)}}var we=class o$3{navigationService=b(be);sideNav=Fz(it);releaseChannel=o;releaseLabel=this.releaseChannel===`alpha`?`Alpha`:this.releaseChannel===`beta`?`Beta`:``;brandLabel=W(()=>`${this.title()}${this.releaseLabel?` ${this.releaseChannel}`:``}`);groups=W(()=>fn(this.navigationService.menuTreeGroups()));rootItemIds=W(()=>new Set(this.groups().flatMap(n=>n.items.map(e=>e.id))));config={persistenceKey:`blocks.playground.navigation.v1`,ariaLabel:`Playground navigation`,collapsible:!0,showMobileTrigger:!1,showItemIcons:!0};mobile=W(()=>this.sideNav()?.isMobile()??!1);open=W(()=>this.sideNav()?.mobileOpen()??!1);panelId=W(()=>this.sideNav()?.panelId);title=J$1.required();toggle(n){this.sideNav()?.toggle(n)}static ɵfac=function(e){return new(e||o$3)};static ɵcmp=Br({type:o$3,selectors:[[`app-sidenav`]],viewQuery:function(e,t){e&1&&ok(t.sideNav,it,5),e&2&&Eb()},inputs:{title:[1,`title`]},decls:4,vars:3,consts:[[`navigationItem`,``],[3,`config`,`groups`,`itemTemplate`],[`bxSideNavHeader`,``],[`routerLink`,`/home`,1,`brand`],[1,`brand-name`],[`size`,`small`,`color`,`neutral`,1,`brand-release`,3,`text`,`opaque`,`focusable`],[`size`,`20`,1,`navigation-icon`,3,`name`],[1,`navigation-label`]],template:function(e,t){if(e&1&&(vo$1(0,`bx-side-nav`,1),ld(1,In,3,2,`ng-template`,2),Ko(),ld(2,Ln,2,2,`ng-template`,null,0,zA)),e&2){let i=KT(3);wo(`config`,t.config)(`groups`,t.groups())(`itemTemplate`,i)}},dependencies:[it,jn$1,$i$1,xe,js,aD],styles:[`
[_nghost-%COMP%] {
  display: contents;
}
.brand[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-primary);
  text-decoration: none;
  font-size: 1.125rem;
  font-weight: 600;
}
app-blocks-logo[_ngcontent-%COMP%] {
  display: block;
  flex: none;
  width: var(--%NS%bx-space-8, 2rem);
  height: var(--%NS%bx-space-8, 2rem);
}
.brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  min-width: 0;
  overflow-wrap: anywhere;
}
.brand-name[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.brand-release[_ngcontent-%COMP%] {
  --%NS%bx-tag-font-size: 0.5625rem;
  --%NS%bx-tag-padding: 0 0.375em;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  flex: none;
}
.navigation-icon[_ngcontent-%COMP%] {
  flex: none;
  justify-content: center;
  inline-size: var(--%NS%bx-nav-icon-column-size, auto);
}
.navigation-label[_ngcontent-%COMP%] {
  flex: 1;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.brand-name[_ngcontent-%COMP%], 
.navigation-label[_ngcontent-%COMP%] {
  opacity: var(--%NS%bx-side-nav-label-opacity, 1);
  transition-property: opacity;
  transition-duration: calc(var(--%NS%bx-side-nav-label-transition-duration, 0ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease-out;
}`]})};function yn(o){if(!o.trim()||o.length>65536)throw new Error(`Choose a Studio JSON or exported SCSS file smaller than 64 KiB.`);if(o.trim().startsWith(`{`)){let v=JSON.parse(o);if(!R$1(v))throw new Error(`Unsupported document version, palette, token or value.`);return v}let n=o.replace(/\/\/[^\n\r]*/g,``).trim(),e=/^@use\s+'@filip\.mazev\/blocks'\s+as\s+bx;\s*@media\s*\(forced-colors:\s*none\)\s*\{([\s\S]*)\}$/.exec(n);if(!e)throw new Error(`SCSS import accepts the unmodified Blocks Theme Studio export format. Use Studio JSON for portable editing.`);let t=[...e[1].matchAll(/([^{}]+)\{([^{}]*)\}/g)],i=[`:root:not(.high-contrast)`,`:root:not([data-theme='dark']):not(.high-contrast)`,`:root[data-theme='dark']:not(.high-contrast)`];if(t.length!==3||e[1].replace(/[^{}]+\{[^{}]*\}/g,``).trim())throw new Error(`Unsupported theme selectors.`);let a=[],s=``;for(let[v,P]of t.entries()){if(P[1].trim()!==i[v])throw new Error(`Unsupported theme selectors.`);let $=P[2].trim();if(v>0){let U=/^@include\s+bx\.bx-theme\(bx\.make-palette-theme\('([a-z-]+)'(,\s*true)?\)\);/.exec($);if(!U||v===2!=!!U[2]||s&&s!==U[1])throw new Error(`Both modes must use the same supported base palette.`);s=U[1],$=$.slice(U[0].length).trim()}let Oe={},Nn=$.split(`;`).map(U=>U.trim()).filter(Boolean);for(let U of Nn){let W=/^(--bx-[a-z\d-]+):\s*([^{}]+)$/.exec(U),Ge=W?A(W[1],W[2]):null;if(!W||Ge===null||Object.hasOwn(Oe,W[1]))throw new Error(`Unsupported or duplicate theme declaration.`);Oe[W[1]]=Ge}a.push(Oe)}let b={version:1,palette:s,shared:a[0],light:a[1],dark:a[2]};if(!R$1(b))throw new Error(`Unsupported document palette, token or value family.`);return b}function Rn(o,n){if(o&1){let e=wb();vo$1(0,`div`,7)(1,`p`,8),yA(2),Ko(),vo$1(3,`div`,9)(4,`button`,10),vr(`click`,function(){ml(e);let i=Zo();return bl(i.close())}),yA(5,`Cancel`),Ko(),vo$1(6,`button`,11),vr(`click`,function(){ml(e);let i=Zo();return bl(i.importTheme())}),pd(7,`bx-icon`,3),yA(8,`Import theme `),Ko()()()}if(o&2){let e=Zo();nd(2),bk(e.loading()?`Reading theme file…`:e.error()),nd(4),wo(`disabled`,e.loading()||!e.source().trim()||!!e.error())}}var Te=class o extends Cn$1{themeStudioService=b(_e$1);destroyRef=b(he$2);source=G$1(``);fileName=G$1(`No file selected`);error=G$1(``);loading=G$1(!1);operation=0;async readFile(n){let e=n.target.files?.[0],t=++this.operation;if(this.loading.set(!1),!!e){if(this.error.set(``),this.fileName.set(e.name),e.size>65536){this.error.set(`Choose a file smaller than 64 KiB.`);return}this.loading.set(!0);try{let i=await e.text();!this.destroyRef.destroyed&&t===this.operation&&this.source.set(i)}catch{!this.destroyRef.destroyed&&t===this.operation&&this.error.set(`Could not read this file. Paste its contents instead.`)}finally{!this.destroyRef.destroyed&&t===this.operation&&this.loading.set(!1)}}}sourceChanged(n){this.operation++,this.loading.set(!1),this.source.set(n?.toString()??``),this.error.set(``)}importTheme(){try{let n=yn(this.source());this.themeStudioService.applyDocument(n,`Theme imported. Undo restores the previous draft.`)&&this.close()}catch(n){this.error.set(n instanceof Error?n.message:`Could not import this theme. Your draft is unchanged.`)}}static ɵfac=(()=>{let n;return function(t){return(n||(n=xo(o)))(t||o)}})();static ɵcmp=Br({type:o,selectors:[[`app-theme-studio-import`]],hostAttrs:[`role`,`dialog`,`aria-modal`,`true`,`aria-label`,`Import a theme`],features:[Ct],decls:12,vars:9,consts:[[`themeFile`,``],[1,`file-choice`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`name`,`upload`,`size`,`16`],[`id`,`studio-import-file`,`type`,`file`,`hidden`,``,`accept`,`.json,.scss,application/json,text/plain`,3,`change`],[`label`,`Theme JSON or exported SCSS`,`errorPolicy`,`always`,`subscriptSizing`,`dynamic`,3,`valueChange`,`multiline`,`spellcheck`,`rows`,`minRows`,`maxRows`,`value`,`error`,`invalid`],[`class`,`import-footer`,4,`appModalFooter`],[1,`import-footer`],[`role`,`status`,1,`import-status`],[1,`import-actions`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`disabled`]],template:function(e,t){if(e&1){let i=wb();vo$1(0,`p`),yA(1,`Import a Studio JSON document or SCSS generated by Blocks Theme Studio. Import replaces the draft in both modes; Undo restores it.`),Ko(),vo$1(2,`div`,1)(3,`button`,2),vr(`click`,function(){ml(i);let s=KT(9);return bl(s.click())}),pd(4,`bx-icon`,3),yA(5,`Choose theme file`),Ko(),vo$1(6,`span`),yA(7),Ko()(),vo$1(8,`input`,4,0),vr(`change`,function(s){return t.readFile(s)}),Ko(),vo$1(10,`bx-input-field`,5),vr(`valueChange`,function(s){return t.sourceChanged(s)}),Ko(),ld(11,Rn,9,2,`div`,6)}e&2&&(nd(7),bk(t.fileName()),nd(3),wo(`multiline`,!0)(`spellcheck`,!1)(`rows`,5)(`minRows`,4)(`maxRows`,8)(`value`,t.source())(`error`,t.error())(`invalid`,!!t.error()))},dependencies:[_e$3,Or,aD,vn],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
}
.file-choice[_ngcontent-%COMP%], 
.import-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.file-choice[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow-wrap: anywhere;
  font-size: 0.875rem;
}
.import-footer[_ngcontent-%COMP%] {
  inline-size: 100%;
  flex: 1 1 100%;
  min-inline-size: 0;
}
.import-actions[_ngcontent-%COMP%] {
  justify-content: flex-end;
}
.import-status[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-2, 0.5rem);
  block-size: 2.5rem;
  overflow: auto;
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}`]})};function Be(o,n){let e=o===`radius`?{none:0,small:.5,medium:1,large:1.5}[n]:{compact:.875,comfortable:1,spacious:1.125}[n];return e===void 0?{}:Object.fromEntries(Object.entries(o===`radius`?O9:N9).filter(([i])=>![`none`,`pill`,`0`].includes(i)).map(([i,a])=>[`--bx-${o===`radius`?`rounded`:`space`}-${i}`,`${Number((parseFloat(a)*e).toFixed(4))}rem`]))}function xn(o,n){if(o.trim().toLowerCase()===`none`)return{x:0,y:0,blur:0,spread:0,color:`transparent`,opacity:0};let e=o.split(/,(?![^()]*\))/)[0].trim(),t=/^(?:inset\s+)?(.+?)\s+(#[\da-f]+|rgba?\([^()]+\)|hsla?\([^()]+\)|black|white|transparent)$/i.exec(e);if(!t)return null;let i=t[1].split(/\s+/).map(a=>parseFloat(a)*(/r?em$/.test(a)?n:1));return{x:i[0]??0,y:i[1]??0,blur:i[2]??0,spread:i[3]??0,color:t[2],opacity:100}}function Cn(o){let n=Math.round(o.opacity/100*255).toString(16).padStart(2,`0`);return`${o.x}px ${o.y}px ${o.blur}px ${o.spread}px ${o.color.slice(0,7)}${n}`}var zn=[`colorPicker`];var wn=o=>({$implicit:o});var Un=(o,n,e)=>({$implicit:o,mode:n,preview:e});var Bn=(o,n)=>({$implicit:o,mode:n,opposite:!0});var Tn=(o,n)=>n.name;var $n=(o,n)=>n.key;function Fn(o,n){if(o&1){let e=wb();vo$1(0,`button`,32),vr(`click`,function(){ml(e);let i=Zo();return bl(i.saveNewTheme())}),pd(1,`bx-icon`,33),yA(2),Ko()}if(o&2){let e=Zo();wo(`disabled`,!e.themeStudioService.canSaveNew()),nd(2),Cb(``,e.themeStudioService.selectedSavedThemeId()?`Save As New Theme`:`Save Theme`,` `)}}function Gn(o,n){if(o&1){let e=wb();vo$1(0,`button`,34),vr(`click`,function(){ml(e);let i=Zo();return bl(i.saveChanges())}),pd(1,`bx-icon`,33),yA(2,`Save Changes`),Ko()}}function Wn(o,n){if(o&1&&(vo$1(0,`p`,18),yA(1),Ko()),o&2){let e=Zo();nd(),bk(e.themeStudioService.storageError())}}function jn(o,n){if(o&1&&(vo$1(0,`p`,19),yA(1),Ko()),o&2){let e=Zo();nd(),Cb(`You've saved the maximum of `,e.savedThemeLimit,` themes. Delete one to save another.`)}}function Hn(o,n){if(o&1&&Zs(0,36),o&2){let e=n.$implicit;Zo(2);let t=KT(33);wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,Db(2,wn,e))}}function Zn(o,n){if(o&1&&Zs(0,36),o&2){let e=n.$implicit;Zo(3);let t=KT(33);wo(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,Db(2,wn,e))}}function qn(o,n){if(o&1&&(vo$1(0,`p`),yA(1,` Related hover, active and foreground roles remain independent. Auto resolution updates the opposite mode of edited tokens; other roles remain independent. `),Ko(),gb(2,Zn,1,4,`ng-container`,36,Tn)),o&2){let e=Zo(2);nd(2),vb(e.advancedColors)}}function Kn(o,n){if(o&1&&(Zs(0,35),gb(1,Hn,1,4,`ng-container`,36,Tn),vo$1(3,`bx-collapsible`,37),ld(4,qn,4,0,`ng-template`,null,3,zA),Ko()),o&2){let e=KT(5),t=Zo(),i=KT(31);wo(`ngTemplateOutlet`,i),nd(),vb(t.commonColors),nd(2),wo(`contentTemplate`,e)}}function Qn(o,n){if(o&1){let e=wb();Zs(0,35),vo$1(1,`div`,38)(2,`bx-select`,22),vr(`valueChange`,function(i){ml(e);let a=Zo();return bl(a.setScale(`radius`,i))}),Ko(),vo$1(3,`bx-select`,39),vr(`valueChange`,function(i){ml(e);let a=Zo();return bl(a.setScale(`spacing`,i))}),Ko(),vo$1(4,`bx-select`,40),vr(`valueChange`,function(i){ml(e);let a=Zo();return bl(a.setBorderStyle(i))}),Ko(),vo$1(5,`div`,41)(6,`label`,42),yA(7,`Border width `),vo$1(8,`output`),yA(9),Ko()(),vo$1(10,`input`,43),vr(`pointerdown`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.beginEdit())})(`input`,function(i){ml(e);let a=Zo();return bl(a.setBorderWidth(i))})(`change`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())})(`blur`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())})(`pointercancel`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.cancelEdit())}),Ko()()()}if(o&2){let e=Zo(),t=KT(31);wo(`ngTemplateOutlet`,t),nd(2),wo(`options`,e.styles)(`value`,e.selectedRadius()===`custom`?null:e.selectedRadius())(`floatLabel`,e.selectedRadius()===`custom`?`always`:`auto`)(`clearable`,!1),nd(),wo(`options`,e.densities)(`value`,e.selectedDensity()===`custom`?null:e.selectedDensity())(`floatLabel`,e.selectedDensity()===`custom`?`always`:`auto`)(`clearable`,!1),nd(),wo(`options`,e.borderStyles)(`value`,e.themeStudioService.value(`--bx-border-style`))(`clearable`,!1),nd(5),Cb(``,e.borderWidth(),`px`),nd(),wo(`value`,e.borderWidth())}}function Yn(o,n){if(o&1){let e=wb();vo$1(0,`label`,51),yA(1),vo$1(2,`output`),yA(3),Ko()(),vo$1(4,`input`,52),vr(`pointerdown`,function(){ml(e);let i=Zo(2);return bl(i.themeStudioService.beginEdit())})(`input`,function(i){let a=ml(e).$implicit,s=Zo(2);return bl(s.setShadow(a.key,i))})(`change`,function(){ml(e);let i=Zo(2);return bl(i.themeStudioService.finishEdit())})(`pointercancel`,function(){ml(e);let i=Zo(2);return bl(i.themeStudioService.cancelEdit())}),Ko()}if(o&2){let e=n.$implicit,t=Zo(2);wo(`for`,`studio-shadow-`+e.key),nd(),Cb(``,e.label,` `),nd(2),hk(``,t.shadow()[e.key],``,e.unit),nd(),wo(`id`,`studio-shadow-`+e.key)(`min`,e.min)(`max`,e.max)(`value`,t.shadow()[e.key])}}function Jn(o,n){if(o&1){let e=wb();Zs(0,35),vo$1(1,`div`,44),vr(`focusin`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.beginEdit())})(`focusout`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())}),vo$1(2,`bx-select`,45),vr(`valueChange`,function(i){ml(e);let a=Zo();return bl(a.shadowTarget.set(i?.toString()??`all`))}),Ko(),vo$1(3,`div`,46),yA(4,`Shadow preview`),Ko(),vo$1(5,`label`,47),yA(6,`Shadow color`),Ko(),vo$1(7,`input`,48),vr(`input`,function(i){ml(e);let a=Zo();return bl(a.setShadow(`color`,i))})(`change`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())}),Ko(),gb(8,Yn,5,8,null,null,$n),vo$1(10,`p`,19),yA(11,` Adjusting a control creates one shadow layer for the selected targets. Imported shadow lists remain intact until edited. Semantic lighting remains independent. `),Ko(),vo$1(12,`button`,49),vr(`click`,function(){ml(e);let i=Zo();return bl(i.resetShadow())}),pd(13,`bx-icon`,50),yA(14,`Reset selected shadows `),Ko()()}if(o&2){let e=Zo(),t=KT(31);wo(`ngTemplateOutlet`,t),nd(2),wo(`options`,e.shadowTargets)(`value`,e.shadowTarget())(`clearable`,!1),nd(),Ia$1(`box-shadow`,e.themeStudioService.effective(e.shadowNames()[0])),nd(4),wo(`value`,e.shadow().color),nd(),vb(e.shadowRanges)}}function Xn(o,n){o&1&&pd(0,`app-readme`,61)}function eo(o,n){if(o&1){let e=wb();vo$1(0,`div`,53)(1,`button`,54),vr(`click`,function(){ml(e);let i=Zo();return bl(i.copy())}),pd(2,`bx-icon`,55),yA(3,`Use theme `),Ko(),vo$1(4,`button`,56),vr(`click`,function(){ml(e);let i=Zo();return bl(i.importTheme())}),pd(5,`bx-icon`,57),yA(6,`Import theme`),Ko(),vo$1(7,`button`,54),vr(`click`,function(){ml(e);let i=Zo();return bl(i.download(`json`))}),pd(8,`bx-icon`,58),yA(9,`Download JSON `),Ko()(),pd(10,`app-code`,59),vo$1(11,`bx-collapsible`,60),ld(12,Xn,1,0,`ng-template`,null,4,zA),Ko()}if(o&2){let e=KT(13),t=Zo();nd(),wo(`disabled`,!!t.themeStudioService.invalidCount()),nd(6),wo(`disabled`,!!t.themeStudioService.invalidCount()),nd(3),wo(`files`,t.exportFiles()),nd(),wo(`contentTemplate`,e)}}function to(o,n){if(o&1){let e=wb();vo$1(0,`bx-slide-toggle`,62),vr(`checkedChange`,function(i){ml(e);let a=Zo();return bl(a.themeStudioService.setAutoResolve(i))}),Ko()}if(o&2){let e=Zo();wo(`checked`,e.themeStudioService.autoResolve())}}function no(o,n){if(o&1){let e=wb();vo$1(0,`div`,67)(1,`input`,68),vr(`click`,function(i){ml(e);let a=Zo(2).$implicit,s=MA(1),b=Zo();return bl(b.openColorEditor(a.name,s,i))}),Ko(),vo$1(2,`span`,69)(3,`span`),yA(4),Ko(),pd(5,`bx-icon`,70),vo$1(6,`span`),yA(7),Ko(),Zs(8,35),Ko(),Zs(9,35),Ko()}if(o&2){let e=Zo(2).$implicit,t=KT(9),i=KT(11),a=MA(1),s=Zo();nd(),wo(`value`,s.colorHex(e.name,a)),ko(`aria-label`,`Edit `+a+` `+e.label)(`aria-controls`,e.name+`-`+a+`-editor`)(`aria-expanded`,!1),nd(3),bk(s.themeStudioService.effective(e.name,a)),nd(),wo(`ariaLabel`,a===`light`?`Light mode`:`Dark mode`)(`name`,a===`light`?`sun`:`moon`),nd(2),bk(a===`light`?`Light`:`Dark`),nd(),wo(`ngTemplateOutlet`,t),nd(),wo(`ngTemplateOutlet`,i)}}function oo(o,n){if(o&1&&dd(0,no,10,10,`div`,67),o&2){Zo();let e=MA(2);ud(e?-1:0)}}function io(o,n){if(o&1&&pd(0,`bx-tag`,71),o&2){let e=Zo().$implicit,t=MA(1),i=Zo();wo(`text`,i.themeStudioService.automatic(e.name,t)?`Auto`:`Manual`)(`tooltip`,i.themeStudioService.automatic(e.name,t)?`Automatically resolved from the other mode for contrast. Edit this color to stop automatic updates for this token; Choose Auto to restore automatic resolution.`:`Automatic updates are off for this color. Choose Auto or enable auto resolution to resume automatic updates.`)}}function ao(o,n){if(o&1){let e=wb();vo$1(0,`button`,75),vr(`click`,function(){ml(e);let i=Zo(2).$implicit,a=MA(1),s=Zo();return bl(s.themeStudioService.useAutoColor(i.name,a))}),yA(1,` Auto `),Ko()}if(o&2){let e=Zo(2).$implicit,t=MA(1);ko(`aria-label`,`Auto resolve `+t+` `+e.label)}}function ro(o,n){if(o&1){let e=wb();vo$1(0,`button`,76),vr(`click`,function(){ml(e);let i=Zo(2).$implicit,a=Zo();return bl(a.toggleColorEditor(i.name))}),pd(1,`bx-icon`,77),Ko()}if(o&2){let e=Zo(2).$implicit,t=MA(1),i=MA(2);ko(`aria-label`,(i?`Collapse `:`Edit `)+t+` `+e.label)(`aria-expanded`,i)(`aria-controls`,e.name+`-`+t+`-editor`),nd(),wo(`name`,i?`chevron-up`:`pencil`)}}function lo(o,n){if(o&1&&(vo$1(0,`div`,72),dd(1,ao,2,1,`button`,73),dd(2,ro,2,4,`button`,74),Ko()),o&2){let e=Zo().$implicit,t=MA(1),i=Zo();nd(),ud(i.themeStudioService.differsFromAuto(e.name,t)?1:-1),nd(),ud(i.themeStudioService.autoResolve()?2:-1)}}function so(o,n){if(o&1&&(vo$1(0,`div`,66)(1,`div`,78)(2,`span`,79),pd(3,`bx-icon`,80),yA(4),Zs(5,35),Ko(),Zs(6,35),Ko(),Zs(7,36),pd(8,`bx-divider`,81),Ko()),o&2){let e=Zo().$implicit,t=KT(9),i=KT(11),a=MA(1);Zo();let s=KT(35);nd(3),wo(`name`,a===`light`?`sun`:`moon`),nd(),Cb(` `,a===`light`?`Light`:`Dark`,` `),nd(),wo(`ngTemplateOutlet`,t),nd(),wo(`ngTemplateOutlet`,i),nd(),wo(`ngTemplateOutlet`,s)(`ngTemplateOutletContext`,OA(6,Bn,e,a))}}function co(o,n){if(o&1){let e=wb();vo$1(0,`div`,63),vr(`focusin`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.beginEdit())})(`focusout`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())}),Ek(1)(2),vo$1(3,`span`,64),yA(4),Ko(),Zs(5,36),ld(6,oo,1,1,`ng-template`,null,5,zA)(8,io,1,2,`ng-template`,null,6,zA)(10,lo,3,2,`ng-template`,null,7,zA),vo$1(12,`div`,65),dd(13,so,9,9,`div`,66),Ko()()}if(o&2){let e=n.$implicit,t=KT(7),i=Zo(),a=KT(35);nd();let s=IA(i.themeStudioService.oppositeMode());nd();let b=IA(i.expandedColors().includes(e.name)||!i.themeStudioService.autoResolve());nd(2),bk(e.label),nd(),wo(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,jA(8,Un,e,i.themeStudioService.themingService.activeTheme(),t)),nd(7),wo(`hidden`,!b)(`id`,e.name+`-`+s+`-editor`),nd(),ud(b?13:-1)}}function po(o,n){if(o&1){let e=wb();vo$1(0,`div`,82)(1,`button`,87),vr(`click`,function(){ml(e);let i=Zo(),a=i.$implicit,s=i.mode,b=Zo();return bl(b.themeStudioService.reset(a.name,s))}),pd(2,`bx-icon`,50),yA(3,`Reset `),Ko()()}if(o&2){let e=Zo(),t=e.$implicit,i=e.mode,a=Zo();nd(),wo(`disabled`,!a.themeStudioService.overridden(t.name,i)&&!a.themeStudioService.overridden(t.name,a.themeStudioService.oppositeMode())),ko(`aria-label`,`Reset `+t.label+` in both modes`)}}function mo(o,n){if(o&1&&Zs(0,35),o&2){let e=Zo().preview;wo(`ngTemplateOutlet`,e)}}function uo(o,n){if(o&1){let e=wb();dd(0,po,4,2,`div`,82),vo$1(1,`div`,83)(2,`input`,84,8),vr(`input`,function(i){let a=ml(e),s=a.$implicit,b=a.mode,v=Zo();return bl(v.changeColor(s.name,i,b))})(`change`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())}),Ko(),vo$1(4,`bx-input-field`,85),vr(`valueChange`,function(i){let a=ml(e),s=a.$implicit,b=a.mode,v=Zo();return bl(v.themeStudioService.edit(s.name,i?.toString()??``,b))}),Ko()(),dd(5,mo,1,1,`ng-container`,35),vo$1(6,`label`,51),yA(7,`Opacity `),vo$1(8,`output`),yA(9),Ko()(),vo$1(10,`input`,86),vr(`pointerdown`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.beginEdit())})(`input`,function(i){let a=ml(e),s=a.$implicit,b=a.mode,v=Zo();return bl(v.changeOpacity(s.name,i,b))})(`change`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.finishEdit())})(`pointercancel`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.cancelEdit())}),Ko()}if(o&2){let e=n.$implicit,t=n.mode,i=n.opposite,a=n.preview,s=Zo();ud(i?-1:0),nd(2),wo(`value`,s.colorHex(e.name,t)),ko(`data-token`,e.name)(`data-mode`,t)(`aria-label`,`Pick `+t+` `+e.label),nd(2),wo(`label`,(t===`light`?`Light `:`Dark `)+e.label)(`value`,s.themeStudioService.value(e.name,t))(`error`,s.themeStudioService.error(e.name,t))(`invalid`,!!s.themeStudioService.error(e.name,t))(`spellcheck`,!1),nd(),ud(a?5:-1),nd(),wo(`for`,e.name+`-`+t+`-opacity`),nd(3),Cb(``,s.colorOpacity(e.name,t),`%`),nd(),wo(`id`,e.name+`-`+t+`-opacity`)(`value`,s.colorOpacity(e.name,t)),ko(`aria-label`,t+` `+e.label+` opacity`)}}var ke=class o{changeDetectorRef=b(zn$2);document=b(U);platformId=b(Ye);modalService=b(_e$2);themeStudioService=b(_e$1);colorPickers=Bz(`colorPicker`);styles=ot$1;bases=nt;savedThemeLimit=5;menus=at$1;densities=lt;shadowTargets=dt;shadowRanges=ut;borderStyles=Te$1.map(n=>({label:n,value:n}));commonColors=D.filter(n=>ht$1.includes(n.name));advancedColors=D.filter(n=>n.family===`Colors`&&!ht$1.includes(n.name));expandedColors=G$1([]);activeTab=G$1(`colors`);shadowTarget=G$1(`all`);exportFiles=W(()=>[{title:`styles.scss`,path:`studio-export.scss`,language:`scss`,content:this.themeStudioService.scss()}]);selectedRadius=W(()=>this.scaleSelection(`radius`));selectedDensity=W(()=>this.scaleSelection(`spacing`));shadow=W(()=>{let t=xn(this.themeStudioService.effective(this.shadowNames()[0]),parseFloat(this.document.defaultView?.getComputedStyle(this.document.documentElement).fontSize??`16`)||16)??{x:0,y:2,blur:4,spread:0,color:`#000000`,opacity:8},i=this.resolveColor(t.color);return s$3(r({},t),{color:i?.hex.slice(0,7)??`#000000`,opacity:i?.hex.length===9?Math.round(parseInt(i.hex.slice(7),16)/255*100):100})});colorContext=null;copy(){ze(this.modalService,this.themeStudioService)}importTheme(){this.themeStudioService.finishEdit(),this.modalService.open(Te,{header:{text:`Import a theme`},style:{layout:`center`}})}saveNewTheme(){let n={title:this.themeStudioService.selectedSavedThemeId()?`Save as new theme`:`Save theme`,name:``,hint:`Save the current theme as a new custom theme. It appears in the Theme dropdown.`,confirmLabel:`Save`,takenNames:this.themeStudioService.savedThemes().map(e=>e.name)};ae(this.modalService,n).then(e=>{e&&this.themeStudioService.saveAsNew(e)})}saveChanges(){this.themeStudioService.saveChanges()}download(n=`scss`){let e=this.document.defaultView;if(e)try{let t=n===`scss`?this.themeStudioService.scss():JSON.stringify(this.themeStudioService.themeDocument(),null,4)+`
`,i=e.URL.createObjectURL(new Blob([t],{type:n===`scss`?`text/x-scss;charset=utf-8`:`application/json`})),a=this.document.createElement(`a`);try{a.href=i,a.download=`blocks-theme.${n}`,this.document.body.append(a),a.click(),this.themeStudioService.status.set(`Theme ${n.toUpperCase()} download started.`)}finally{a.remove(),e.URL.revokeObjectURL(i)}}catch{this.themeStudioService.status.set(`Download failed. Open Use theme to copy the stylesheet.`)}}setScale(n,e){if(typeof e!=`string`||!(n===`radius`?ot$1:lt).some(a=>a.value===e))return;let i=n===`radius`?z9.filter(a=>!a.endsWith(`-none`)&&!a.endsWith(`-pill`)):q9.filter(a=>a!==`--bx-space-0`);this.themeStudioService.updateShared(Be(n,e),i)}modeChanged(n){je(this.themeStudioService,n)}setBase(n){if(![`default`,`carbon`,`cyber-slate`].includes(String(n)))return;let e=this.document.defaultView?.getComputedStyle(this.document.documentElement),t=i=>ke$1(String(n),i,(a,s)=>e?.getPropertyValue(`--bx-color-${a}-${s}`).trim()??``);this.themeStudioService.updateColors(t(`light`),t(`dark`),Object.keys(Re$1))}baseSelection(){let n=this.themeStudioService.themeDocument().light[`--bx-text-primary`];if(!n)return`default`;let e=this.document.defaultView?.getComputedStyle(this.document.documentElement);return[`carbon`,`cyber-slate`].find(t=>e?.getPropertyValue(`--bx-color-${t}-700`).trim().toLowerCase()===n.toLowerCase())??`custom`}setMenu(n,e){if(!at$1.some(a=>a.value===e&&!a.disabled))return;let t=n===`color`?[`--bx-bg-surface`,`--bx-bg-surface-alt`]:[`--bx-bg-element-hover`,`--bx-bg-element-active`],i=a=>{if(e==="default"){let v=this.baseSelection();return v!==`carbon`&&v!==`cyber-slate`?{}:Object.fromEntries(t.map(P=>[P,this.baseShade(v,P,a)]))}let s=this.themeStudioService.sample(this.themeStudioService.themingService.palette(),a),b=r(r({},s),this.themeStudioService.themeDocument()[a]);return ae$1(n,e,b)};this.themeStudioService.updateColors(i(`light`),i(`dark`),t)}menuSelection(n){let e=n===`color`?`--bx-bg-surface`:`--bx-bg-element-hover`,t=this.themeStudioService.themeDocument(),i=t[this.themeStudioService.themingService.activeTheme()][e];if(!i)return`default`;let a=this.baseSelection();if((a===`carbon`||a===`cyber-slate`)&&i===this.baseShade(a,e,this.themeStudioService.themingService.activeTheme()))return`default`;let s=r(r({},this.themeStudioService.baseline()),t[this.themeStudioService.themingService.activeTheme()]);return i===s[`--bx-primary-subtle`]?`primary`:i===s[`--bx-accent-subtle`]?`accent`:i===s[`--bx-bg-neutral`]?`neutral`:`custom`}toggleColorEditor(n){this.expandedColors.update(e=>e.includes(n)?e.filter(t=>t!==n):[...e,n])}openColorEditor(n,e,t){t.preventDefault(),this.expandedColors.update(a=>a.includes(n)?a:[...a,n]),this.changeDetectorRef.detectChanges();let i=this.colorPickers().find(({nativeElement:a})=>a.dataset.token===n&&a.dataset.mode===e)?.nativeElement;if(i){if(i.focus({preventScroll:!0}),typeof i.showPicker==`function`)try{i.showPicker();return}catch{}i.click()}}colorHex(n,e=this.themeStudioService.themingService.activeTheme()){return this.resolveColor(this.themeStudioService.effective(n,e))?.hex.slice(0,7)??`#000000`}colorOpacity(n,e=this.themeStudioService.themingService.activeTheme()){let t=this.resolveColor(this.themeStudioService.effective(n,e))?.hex;return t?.length===9?Math.round(parseInt(t.slice(7),16)/255*100):100}changeColor(n,e,t=this.themeStudioService.themingService.activeTheme()){let i=e.target.value,a=Math.round(this.colorOpacity(n,t)/100*255).toString(16).padStart(2,`0`);this.themeStudioService.edit(n,`${i}${a===`ff`?``:a}`,t)}changeOpacity(n,e,t=this.themeStudioService.themingService.activeTheme()){let i=Math.round(Number(e.target.value)/100*255).toString(16).padStart(2,`0`);this.themeStudioService.edit(n,`${this.colorHex(n,t)}${i===`ff`?``:i}`,t)}setBorderStyle(n){typeof n==`string`&&this.themeStudioService.edit(`--bx-border-style`,n)}setBorderWidth(n){this.themeStudioService.edit(`--bx-border-width`,`${n.target.value}px`)}borderWidth(){let n=this.themeStudioService.effective(`--bx-border-width`);return parseFloat(n)*(/r?em$/.test(n)?16:1)}setShadow(n,e){let t=e.target.value,a=Cn(s$3(r({},this.shadow()),{[n]:n===`color`?t:Number(t)}));this.themeStudioService.updateShared(Object.fromEntries(this.shadowNames().map(s=>[s,a])))}resetShadow(){this.themeStudioService.finishEdit(),this.themeStudioService.updateShared({},this.shadowNames())}shadowNames(){let n=this.shadowTarget();return U9.filter(e=>n===`all`||n===`cards`?n===`all`||/^--bx-shadow-(sm|md|lg|xl)$/.test(e):e===`--bx-shadow-${n}`)}baseShade(n,e,t){let i=Re$1[e]?.[t===`light`?0:1];return this.document.defaultView?.getComputedStyle(this.document.documentElement).getPropertyValue(`--bx-color-${n}-${i}`).trim().toLowerCase()??``}scaleSelection(n){let e=this.themeStudioService.themeDocument().shared,t=n===`radius`?`--bx-rounded-`:`--bx-space-`,i=Object.fromEntries(Object.entries(e).filter(([s])=>s.startsWith(t)));return Object.keys(i).length?(n===`radius`?ot$1:lt).find(s=>{let b=Be(n,String(s.value));return Object.keys(b).length===Object.keys(i).length&&Object.entries(b).every(([v,P])=>i[v]===P)})?.value??`custom`:`default`}resolveColor(n){if(xt$1(this.platformId))return this.colorContext??=this.document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),this.colorContext?v(n,this.colorContext):void 0}static ɵfac=function(e){return new(e||o)};static ɵcmp=Br({type:o,selectors:[[`app-theme-studio`]],viewQuery:function(e,t){e&1&&ok(t.colorPickers,zn,5),e&2&&Eb()},decls:36,vars:21,consts:[[`autoResolveControl`,``],[`colorControl`,``],[`colorEditor`,``],[`advancedContent`,``],[`guideContent`,``],[`oppositePreview`,``],[`oppositeBadge`,``],[`oppositeActions`,``],[`colorPicker`,``],[1,`studio-theme-controls`],[`ariaLabel`,`Theme mode`,1,`studio-mode`,3,`selectedValueChange`,`selectedValue`],[`label`,`Light`,`icon`,`sun`,`value`,`light`],[`label`,`Dark`,`icon`,`moon`,`value`,`dark`],[`label`,`Auto`,`icon`,`monitor`,`value`,`auto`],[1,`studio-save`],[1,`studio-save-actions`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`color`,`primary`,3,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`status`,1,`studio-note`],[1,`studio-note`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/studio`],[1,`studio-settings`],[`label`,`Corner radius`,`subscriptSizing`,`dynamic`,`placeholder`,`Custom values`,`tooltip`,`Presets replace the current corner radii.`,3,`valueChange`,`options`,`value`,`floatLabel`,`clearable`],[`label`,`Base color`,`subscriptSizing`,`dynamic`,`placeholder`,`Custom colors`,`tooltip`,`Base presets replace neutral colors in both light and dark modes.`,3,`valueChange`,`options`,`value`,`floatLabel`,`clearable`],[`label`,`Menu color`,`subscriptSizing`,`dynamic`,`placeholder`,`Custom colors`,`tooltip`,`Menu presets replace surface and interaction colors in the current mode.`,3,`valueChange`,`options`,`value`,`floatLabel`,`clearable`],[`label`,`Menu accent`,`subscriptSizing`,`dynamic`,`placeholder`,`Custom colors`,`tooltip`,`Accent presets replace interaction highlights in the current mode.`,3,`valueChange`,`options`,`value`,`floatLabel`,`clearable`],[`ariaLabel`,`Theme sections`,1,`studio-tabs`,3,`selectedValueChange`,`selectedValue`],[`label`,`Colors`,`value`,`colors`],[`bxTabContent`,``],[`label`,`Layout`,`value`,`layout`],[`label`,`Shadows`,`value`,`shadows`],[`label`,`Export`,`value`,`export`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`color`,`primary`,3,`click`,`disabled`],[`name`,`save`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[3,`ngTemplateOutlet`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`title`,`Advanced colors`,3,`contentTemplate`],[1,`layout-settings`],[`label`,`Spacing`,`subscriptSizing`,`dynamic`,`placeholder`,`Custom values`,`tooltip`,`Spacing presets replace the current spacing scale.`,3,`valueChange`,`options`,`value`,`floatLabel`,`clearable`],[`label`,`Border style`,`subscriptSizing`,`dynamic`,3,`valueChange`,`options`,`value`,`clearable`],[1,`border-slider`],[`for`,`studio-border-width`,1,`range-label`],[`bxSlider`,``,`id`,`studio-border-width`,`type`,`range`,`min`,`0`,`max`,`8`,`step`,`0.25`,3,`pointerdown`,`input`,`change`,`blur`,`pointercancel`,`value`],[1,`shadow-settings`,3,`focusin`,`focusout`],[`label`,`Apply shadow to`,`subscriptSizing`,`dynamic`,3,`valueChange`,`options`,`value`,`clearable`],[1,`shadow-preview`],[`for`,`studio-shadow-color`,1,`color-label`],[`id`,`studio-shadow-color`,`type`,`color`,1,`color-picker`,3,`input`,`change`,`value`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`name`,`rotate-ccw`,`size`,`16`],[1,`range-label`,3,`for`],[`bxSlider`,``,`type`,`range`,`step`,`1`,3,`pointerdown`,`input`,`change`,`pointercancel`,`id`,`min`,`max`,`value`],[1,`export-actions`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`copy`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`upload`,`size`,`16`],[`name`,`download`,`size`,`16`],[`maxHeight`,`24rem`,1,`export-code`,3,`files`],[`title`,`Studio guide`,3,`contentTemplate`],[`path`,`projects/playground/src/app/components/shared/theme-studio/README.md`],[`label`,`Auto resolve opposite theme colors`,`subscriptSizing`,`dynamic`,`labelPosition`,`before`,1,`auto-resolve`,3,`checkedChange`,`checked`],[1,`token-control`,3,`focusin`,`focusout`],[1,`token-title`],[3,`hidden`,`id`],[1,`opposite-editor`],[1,`opposite-preview`],[`type`,`color`,`bxTooltip`,`Click to edit`,`placement`,`top`,1,`color-picker`,`opposite-swatch`,3,`click`,`value`],[1,`opposite-value`],[`size`,`14`,1,`mode-icon`,3,`ariaLabel`,`name`],[`size`,`small`,`color`,`neutral`,3,`text`,`tooltip`],[1,`opposite-actions`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,3,`click`],[`size`,`16`,3,`name`],[1,`opposite-heading`],[1,`mode-label`],[`size`,`14`,1,`mode-icon`,3,`name`],[`decorative`,``,1,`opposite-divider`],[1,`token-heading`],[1,`color-inputs`],[`type`,`color`,1,`color-picker`,3,`input`,`change`,`value`],[`errorPolicy`,`always`,`subscriptSizing`,`dynamic`,3,`valueChange`,`label`,`value`,`error`,`invalid`,`spellcheck`],[`bxSlider`,``,`type`,`range`,`min`,`0`,`max`,`100`,`step`,`1`,3,`pointerdown`,`input`,`change`,`pointercancel`,`id`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`]],template:function(e,t){if(e&1){let i=wb();vo$1(0,`div`,9)(1,`bx-tabs`,10),vr(`selectedValueChange`,function(s){return t.modeChanged(s)}),pd(2,`bx-tab`,11)(3,`bx-tab`,12)(4,`bx-tab`,13),Ko(),pd(5,`app-theme-palette-select`),Ko(),vo$1(6,`div`,14)(7,`div`,15),dd(8,Fn,3,2,`button`,16),dd(9,Gn,3,0,`button`,17),Ko(),dd(10,Wn,2,1,`p`,18)(11,jn,2,1,`p`,19),Ko(),vo$1(12,`a`,20),yA(13,`Explore Theme Studio`),Ko(),vo$1(14,`div`,21)(15,`bx-select`,22),vr(`valueChange`,function(s){return t.setScale(`radius`,s)}),Ko(),vo$1(16,`bx-select`,23),vr(`valueChange`,function(s){return t.setBase(s)}),Ko(),vo$1(17,`bx-select`,24),vr(`valueChange`,function(s){return t.setMenu(`color`,s)}),Ko(),vo$1(18,`bx-select`,25),vr(`valueChange`,function(s){return t.setMenu(`accent`,s)}),Ko()(),vo$1(19,`p`,19),yA(20,` Menu colors use shared surface and hover tokens, so cards and other controls follow them too. Preview and edit matching light and dark colors below.
`),Ko(),vo$1(21,`bx-tabs`,26),kk(`selectedValueChange`,function(s){return ml(i),SA(t.activeTab,s)||(t.activeTab=s),bl(s)}),vo$1(22,`bx-tab`,27),ld(23,Kn,6,2,`ng-template`,28),Ko(),vo$1(24,`bx-tab`,29),ld(25,Qn,11,14,`ng-template`,28),Ko(),vo$1(26,`bx-tab`,30),ld(27,Jn,15,7,`ng-template`,28),Ko(),vo$1(28,`bx-tab`,31),ld(29,eo,14,4,`ng-template`,28),Ko()(),ld(30,to,1,1,`ng-template`,null,0,zA)(32,co,14,12,`ng-template`,null,1,zA)(34,uo,11,16,`ng-template`,null,2,zA)}e&2&&(nd(),wo(`selectedValue`,t.themeStudioService.themingService.applicationTheme()??`auto`),nd(7),ud(t.themeStudioService.hasSaveableCustomization()?8:-1),nd(),ud(t.themeStudioService.canSaveChanges()?9:-1),nd(),ud(t.themeStudioService.storageError()?10:t.themeStudioService.savedThemes().length>=t.savedThemeLimit?11:-1),nd(5),wo(`options`,t.styles)(`value`,t.selectedRadius()===`custom`?null:t.selectedRadius())(`floatLabel`,t.selectedRadius()===`custom`?`always`:`auto`)(`clearable`,!1),nd(),wo(`options`,t.bases)(`value`,t.baseSelection()===`custom`?null:t.baseSelection())(`floatLabel`,t.baseSelection()===`custom`?`always`:`auto`)(`clearable`,!1),nd(),wo(`options`,t.menus)(`value`,t.menuSelection(`color`)===`custom`?null:t.menuSelection(`color`))(`floatLabel`,t.menuSelection(`color`)===`custom`?`always`:`auto`)(`clearable`,!1),nd(),wo(`options`,t.menus)(`value`,t.menuSelection(`accent`)===`custom`?null:t.menuSelection(`accent`))(`floatLabel`,t.menuSelection(`accent`)===`custom`?`always`:`auto`)(`clearable`,!1),nd(3),yk(`selectedValue`,t.activeTab))},dependencies:[La$1,$i$1,_e$3,Or,vi$1,Ar,yi$1,aD,Hn$2,Xs,Bs,An$1,Ln$2,js,Pt,S,le$2,re],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-4, 1rem);
  padding-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.studio-note[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
.studio-settings[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.layout-settings[_ngcontent-%COMP%], 
.shadow-settings[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
}
.token-control[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
.token-heading[_ngcontent-%COMP%], 
.color-inputs[_ngcontent-%COMP%], 
.export-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.token-heading[_ngcontent-%COMP%] {
  justify-content: flex-end;
}
.color-inputs[_ngcontent-%COMP%] {
  flex-wrap: nowrap;
  align-items: flex-start;
}
.color-inputs[_ngcontent-%COMP%]   bx-input-field[_ngcontent-%COMP%] {
  flex: 1;
  min-inline-size: 0;
}
.color-picker[_ngcontent-%COMP%] {
  inline-size: 3rem;
  block-size: 3.75rem;
  flex: none;
  padding: var(--%NS%bx-space-1, 0.25rem);
  border: var(--%NS%bx-border-width) var(--%NS%bx-border-style) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-surface);
  cursor: pointer;
}
.range-label[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  font-size: 0.875rem;
}
.shadow-preview[_ngcontent-%COMP%] {
  margin: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-space-4, 1rem);
  padding: var(--%NS%bx-space-6, 1.5rem);
  border: var(--%NS%bx-border-width) var(--%NS%bx-border-style) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  background: var(--%NS%bx-bg-surface);
  text-align: center;
}
.studio-tabs[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-surface);
}
.border-slider[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding-block: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-6, 1.5rem);
}
.layout-settings[_ngcontent-%COMP%] {
  padding-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.studio-theme-controls[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.studio-save[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.studio-save-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.studio-save-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  inline-size: 100%;
}
.studio-mode[_ngcontent-%COMP%] {
  --%NS%bx-tabs-panel-gap: 0;
}
.export-code[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-4, 1rem);
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
}
.auto-resolve[_ngcontent-%COMP%] {
  --%NS%bx-toggle-inline-size: 100%;
  --%NS%bx-toggle-justify-content: space-between;
  display: block;
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
.token-title[_ngcontent-%COMP%] {
  font-weight: 600;
}
.mode-label[_ngcontent-%COMP%], 
.opposite-heading[_ngcontent-%COMP%], 
.opposite-actions[_ngcontent-%COMP%], 
.opposite-value[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.mode-label[_ngcontent-%COMP%] {
  gap: var(--%NS%bx-space-1, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
}
.mode-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.opposite-divider[_ngcontent-%COMP%] {
  --%NS%bx-divider-color: var(--%NS%bx-border-subtle);
  --%NS%bx-divider-margin: var(--%NS%bx-space-2, 0.5rem) 0;
}
.opposite-preview[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.opposite-editor[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.opposite-heading[_ngcontent-%COMP%] {
  flex-wrap: wrap;
  justify-content: space-between;
}
.opposite-actions[_ngcontent-%COMP%] {
  flex: none;
  margin-inline-start: auto;
  gap: var(--%NS%bx-space-1, 0.25rem);
}
.opposite-value[_ngcontent-%COMP%] {
  flex-wrap: wrap;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
.opposite-value[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.opposite-value[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  flex: none;
}
.color-picker.opposite-swatch[_ngcontent-%COMP%] {
  block-size: var(--%NS%bx-space-8, 2rem);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
}`]})};var kn=[`--bx-color-blue-500`,`--bx-color-purple-500`,`--bx-color-brick-rose-500`,`--bx-color-orange-500`,`--bx-color-cyber-yellow-500`,`--bx-color-green-500`];var Ee=class o{elementRef=b(we$2);destroyRef=b(he$2);ngZone=b(le$3);bxA11yService=b(Vr);themingService=b(ui$1);active=J$1(!1,{alias:`appStudioAurora`});scene;stopFrame;colors=[];visible=!0;reduced=!1;forcedColors=!1;highContrast=!1;rotation=0;enabled=!1;glow=0;constructor(){Kk(()=>{this.themingService.palette(),this.themingService.activeTheme(),this.reduced=this.bxA11yService.isReducedMotion(),this.highContrast=this.themingService.highContrast(),this.enabled=this.active(),this.ngZone.runOutsideAngular(()=>{this.readColors(),this.sync()})});let n=this.elementRef.nativeElement,e=n.ownerDocument.defaultView;if(!e)return;let t=e.matchMedia(`(forced-colors: active)`),i=()=>{this.forcedColors=t.matches,this.sync()},a=()=>this.sync(),s=this.ngZone.runOutsideAngular(()=>new e.IntersectionObserver(b=>{this.visible=b[0]?.isIntersecting??!1,this.sync()}));this.forcedColors=t.matches,this.ngZone.runOutsideAngular(()=>{s.observe(n),t.addEventListener(`change`,i),n.ownerDocument.addEventListener(`visibilitychange`,a)}),this.destroyRef.onDestroy(()=>{this.stopFrame?.(),this.scene?.destroy(),s.disconnect(),t.removeEventListener(`change`,i),n.ownerDocument.removeEventListener(`visibilitychange`,a);for(let b of n.querySelectorAll(`.studio-aurora, .studio-aurora-halo`))b.style.removeProperty(`--studio-aurora-turn`),b.style.removeProperty(`--studio-aurora-glow`)})}readColors(){let n=this.elementRef.nativeElement,e=n.ownerDocument.defaultView?.getComputedStyle(n),t=n.ownerDocument.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});!t||!e||(this.colors=kn.map(i=>(t.clearRect(0,0,1,1),t.fillStyle=e.getPropertyValue(i).trim(),t.fillRect(0,0,1,1),[...t.getImageData(0,0,1,1).data].slice(0,3))))}sync(){this.stopFrame?.(),this.stopFrame=void 0;let n=this.elementRef.nativeElement,e=[...n.querySelectorAll(`.studio-aurora, .studio-aurora-halo`)];if(this.destroyRef.destroyed||!this.visible||n.ownerDocument.hidden||this.forcedColors||this.highContrast||!this.colors.length){this.scene?.destroy(),this.scene=void 0,this.glow=0;for(let v of e)Jn$2(v,{"--studio-aurora-glow":`0`});return}let t=[...n.querySelectorAll(`.studio-light-origin`)],i=n.querySelector(`.studio-button`),a=this.enabled?1:0;if(!i||!e.length||t.length!==4)return;this.reduced&&(this.rotation=0,this.glow=a);let s=()=>{for(let P of e)Jn$2(P,{"--studio-aurora-turn":`${this.rotation}turn`,"--studio-aurora-glow":`${this.glow}`});if(this.glow===0){this.scene?.destroy(),this.scene=void 0;return}let v=t.map((P,$)=>({element:P,excludeElement:i,color:this.colorAt(Math.atan2(($===0||$===3?-.35:.35)*n.clientWidth,($<2?.5:-.5)*n.clientHeight)/(2*Math.PI)-this.rotation),z:24,radius:120,intensity:.28*this.glow,excludeSource:!0}));this.scene?this.scene.update({lights:v,reuseGeometry:!0}):this.scene=Bh(BR(n),{lights:v,reuseGeometry:!0})};if(s(),this.reduced||!this.enabled&&this.glow===0)return;let b=0;this.stopFrame=Gr(v=>{this.glow=a+(this.glow-a)*Math.exp(-v/(this.enabled?.28:.18)),Math.abs(this.glow-a)<.002&&(this.glow=a),this.rotation=(this.rotation+v/8)%1;for(let P of e)Jn$2(P,{"--studio-aurora-turn":`${this.rotation}turn`,"--studio-aurora-glow":`${this.glow}`});return b+=v,(b>=1/20||this.glow===0)&&(b=0,s()),this.enabled||this.glow>0})}colorAt(n){let e=(n%1+1)%1*this.colors.length,t=Math.floor(e),i=e-t,a=this.colors[t],s=this.colors[(t+1)%this.colors.length];return`rgb(${a.map((b,v)=>Math.round(b+(s[v]-b)*i)).join(` `)})`}static ɵfac=function(e){return new(e||o)};static ɵdir=fe$2({type:o,selectors:[[``,`appStudioAurora`,``]],inputs:{active:[1,`appStudioAurora`,`active`]}})};var ho=[`contentContainer`];var go=()=>({"2xl":`push`});function _o(o,n){if(o&1){let e=wb();vo$1(0,`button`,38),vr(`click`,function(i){ml(e),Zo(2);let a=KT(4);return bl(a.toggle(i))}),pd(1,`bx-icon`,39),Ko()}if(o&2){Zo(2);let e=KT(4);nr$1(`is-open`,e.open()),ko(`aria-expanded`,e.open())(`aria-controls`,e.panelId())(`aria-hidden`,e.open()?!0:null)(`inert`,e.open()?``:null)}}function bo(o,n){if(o&1&&(dd(0,_o,2,6,`button`,36),vo$1(1,`span`,37),yA(2,`Component playground`),Ko()),o&2){Zo();let e=KT(4);ud(e.mobile()?0:-1)}}function vo(o,n){if(o&1){let e=wb();vo$1(0,`button`,50),vr(`click`,function(){ml(e);let i=Zo(2);return bl(i.themeStudioService.preview.set(!i.themeStudioService.preview()))}),pd(1,`bx-icon`,51),Ko()}if(o&2){let e=Zo(2);wo(`variant`,e.themeStudioService.preview()?`filled`:`tonal`)(`color`,e.themeStudioService.preview()?`primary`:`grayscale`)(`bxTooltip`,e.themeStudioService.preview()?`Pause live preview to see the original theme. Your edits are kept.`:`Resume live preview to apply your Theme Studio edits.`),ko(`aria-label`,e.themeStudioService.preview()?`Pause theme preview`:`Resume theme preview`)(`aria-pressed`,e.themeStudioService.preview()),nd(),wo(`name`,e.themeStudioService.preview()?`eye-off`:`eye`)}}function So(o,n){if(o&1){let e=wb();vo$1(0,`div`,40),dd(1,vo,2,6,`button`,41),vo$1(2,`div`,42)(3,`button`,43),vr(`click`,function(){ml(e);let i=Zo();return bl(i.themeStudioService.open.set(!i.themeStudioService.open()))}),pd(4,`bx-icon`,44),vo$1(5,`span`),yA(6,`Theme Studio`),Ko()(),pd(7,`span`,45)(8,`span`,46)(9,`span`,47)(10,`span`,47)(11,`span`,47)(12,`span`,47),Ko(),vo$1(13,`a`,48),pd(14,`bx-icon`,49),vo$1(15,`span`),yA(16,`Appearance`),Ko()()()}if(o&2){let e=Zo();nd(),ud(e.themeStudioService.overrideCount()?1:-1),nd(),wo(`appStudioAurora`,e.themeStudioService.overrideCount()>0&&e.themeStudioService.preview()&&!e.themeStudioService.suspended()),nd(),ko(`aria-expanded`,e.themeStudioService.open())}}function fo(o,n){o&1&&(vo$1(0,`p`,26),yA(1,`Preview suspended for high contrast or forced colors. Your draft is retained.`),Ko())}function yo(o,n){if(o&1&&(vo$1(0,`p`,26),yA(1),Ko()),o&2){let e=Zo();nd(),Cb(`Fix `,e.themeStudioService.invalidCount(),` invalid value(s) before exporting. Preview keeps the last valid values.`)}}var Me=class o{router=b(dt$1);document=b(U);highlightLoader=b(V);scrollLockService=b(qw);themingService=b(ui$1);modalService=b(_e$2);themeStudioService=b(_e$1);currentUrl=jU(this.router.events.pipe(_r(n=>n instanceof Xe),Rt(n=>n.urlAfterRedirects)),{initialValue:this.router.url});studioPanel=Fz(ll);contentContainer=Fz(`contentContainer`,{read:we$2});catalogRoute=W(()=>/^\/(icons|tokens)(?:[/?#]|$)/.test(this.currentUrl()));studioResizable=W(()=>this.studioPanel()?.currentLayoutMode()===`push`);studioWidth=G$1(480);studioMinWidth=480;studioMaxWidth=624;toolbarConfig={position:`sticky`,searchable:!1,ariaLabel:`Playground controls`};toolbarGroups=[];isDarkMode=W(()=>this.themingService.activeTheme()===`dark`);constructor(){this.document.defaultView&&Si(this.document,`keydown`).pipe(Od()).subscribe(n=>this.handleHistoryShortcut(n)),Ke(()=>{let n=this.isDarkMode();this.document.documentElement.setAttribute(`data-theme`,n?`dark`:`light`),this.document.defaultView&&this.highlightLoader.setTheme(n?`assets/styles/vs2015.css`:`assets/styles/github.css`)}),Ke(()=>{!this.studioResizable()&&this.studioWidth()!==this.studioMinWidth&&this.studioWidth.set(this.studioMinWidth)}),Ke(n=>{let e=this.contentContainer()?.nativeElement;e&&n(this.scrollLockService.registerScrollContainer(e))})}handleHistoryShortcut(n){n.defaultPrevented||n.isComposing||n.repeat||n.altKey||!(n.ctrlKey||n.metaKey)||n.key.toLowerCase()!==`z`||!this.themeStudioService.open()||this.modalService.modalsCount()>0||n.composedPath().some(t=>t instanceof HTMLElement?t.isContentEditable||t.tagName===`TEXTAREA`||t.tagName===`INPUT`&&![`range`,`checkbox`,`radio`,`button`,`submit`,`reset`,`color`].includes(t.type):!1)||(n.preventDefault(),n.shiftKey?this.themeStudioService.canRedo()?this.themeStudioService.redo():this.themeStudioService.status.set(this.themeStudioService.redoHint()):this.themeStudioService.canUndo()?this.themeStudioService.undo():this.themeStudioService.status.set(this.themeStudioService.undoHint()))}static ɵfac=function(e){return new(e||o)};static ɵcmp=Br({type:o,selectors:[[`app-root`]],viewQuery:function(e,t){e&1&&ok(t.studioPanel,ll,5)(t.contentContainer,ho,5,we$2),e&2&&Eb(2)},decls:50,vars:26,consts:[[`navigation`,``],[`studio`,``],[`contentContainer`,``],[`href`,`#main-content`,1,`skip-link`],[1,`app-container`],[`title`,`Blocks`],[1,`app-main`],[`data-bx-light-scope`,``,1,`app-toolbar`,3,`config`,`groups`],[`bxTopNavBrand`,``],[`bxTopNavActions`,``],[1,`studio-layout`],[`panelId`,`theme-studio-panel`,`placement`,`right`,`ariaLabel`,`Theme Studio`,`closeLabel`,`Close Theme Studio`,`resizeLabel`,`Resize Theme Studio`,3,`widthChange`,`openChange`,`resizable`,`resizeMinWidth`,`resizeMaxWidth`,`breakpoints`,`closeOnEscape`,`width`,`open`],[`bxSidePanelHeader`,``,1,`studio-heading`],[1,`studio-title`],[`role`,`group`,`aria-label`,`Theme history`,1,`studio-history`],[`role`,`group`,`aria-label`,`Undo history`,`bxTooltipTouch`,`longpress`,1,`history-action`,3,`bxTooltip`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`aria-keyshortcuts`,`Control+Z Meta+Z`,3,`click`,`disabled`],[`name`,`undo-2`,`size`,`16`],[`role`,`group`,`aria-label`,`Redo history`,`bxTooltipTouch`,`longpress`,1,`history-action`,3,`bxTooltip`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`aria-keyshortcuts`,`Control+Shift+Z Meta+Shift+Z`,3,`click`,`disabled`],[`name`,`redo-2`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,3,`click`],[`name`,`dices`,`size`,`16`],[`bxSidePanelFooter`,``,1,`studio-footer`],[`role`,`status`,1,`studio-status`],[`label`,`Live preview`,`subscriptSizing`,`dynamic`,3,`checkedChange`,`checked`],[`role`,`status`],[1,`studio-actions`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`bxTooltip`],[`name`,`rotate-ccw`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`copy`,`size`,`16`],[`name`,`download`,`size`,`16`],[`id`,`main-content`,`tabindex`,`-1`,1,`app-content-container`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`aria-label`,`Open navigation`,1,`navigation-toggle`,3,`is-open`],[1,`toolbar-label`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`aria-label`,`Open navigation`,1,`navigation-toggle`,3,`click`],[`name`,`menu`,`size`,`16`],[1,`toolbar-actions`],[`bx-button`,``,`type`,`button`,`bxTooltipTouch`,`longpress`,1,`preview-recovery`,3,`variant`,`color`,`bxTooltip`],[1,`studio-button-frame`,3,`appStudioAurora`],[`bx-button`,``,`type`,`button`,`aria-label`,`Theme Studio`,`variant`,`tonal`,`color`,`grayscale`,`aria-controls`,`theme-studio-panel`,1,`studio-button`,3,`click`],[`name`,`palette`,`size`,`20`],[`aria-hidden`,`true`,1,`studio-aurora-halo`],[`aria-hidden`,`true`,1,`studio-aurora`],[`aria-hidden`,`true`,1,`studio-light-origin`],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,`routerLink`,`/appearance`,`aria-label`,`Configure appearance for the whole playground`,1,`appearance-button`],[`name`,`sliders-horizontal`,`size`,`20`],[`bx-button`,``,`type`,`button`,`bxTooltipTouch`,`longpress`,1,`preview-recovery`,3,`click`,`variant`,`color`,`bxTooltip`],[`size`,`20`,3,`name`]],template:function(e,t){if(e&1){let i=wb();vo$1(0,`a`,3),yA(1,`Skip to content`),Ko(),vo$1(2,`div`,4),pd(3,`app-sidenav`,5,0),vo$1(5,`div`,6)(6,`bx-top-nav`,7),ld(7,bo,3,1,`ng-template`,8)(8,So,17,3,`ng-template`,9),Ko(),vo$1(9,`bx-side-panel-layout`,10)(10,`bx-side-panel`,11),kk(`widthChange`,function(s){return ml(i),SA(t.studioWidth,s)||(t.studioWidth=s),bl(s)})(`openChange`,function(s){return ml(i),SA(t.themeStudioService.open,s)||(t.themeStudioService.open=s),bl(s)}),vo$1(11,`div`,12)(12,`h2`,13),yA(13,`Theme Studio`),Ko(),vo$1(14,`div`,14)(15,`span`,15)(16,`button`,16),vr(`click`,function(){return t.themeStudioService.undo()}),pd(17,`bx-icon`,17),yA(18,`Undo `),Ko()(),vo$1(19,`span`,18)(20,`button`,19),vr(`click`,function(){return t.themeStudioService.redo()}),pd(21,`bx-icon`,20),yA(22,`Redo `),Ko()(),vo$1(23,`button`,21),vr(`click`,function(){return t.themeStudioService.randomize()}),pd(24,`bx-icon`,22),yA(25,`Randomize `),Ko()()(),pd(26,`app-theme-studio`,null,1),vo$1(28,`div`,23)(29,`p`,24),yA(30),Ko(),vo$1(31,`bx-slide-toggle`,25),vr(`checkedChange`,function(s){return t.themeStudioService.preview.set(s)}),Ko(),dd(32,fo,2,0,`p`,26),dd(33,yo,2,1,`p`,26),vo$1(34,`div`,27)(35,`button`,28),vr(`click`,function(){return t.themeStudioService.resetAll()}),pd(36,`bx-icon`,29),yA(37,`Reset `),Ko(),vo$1(38,`button`,30),vr(`click`,function(){ml(i);let s=KT(27);return bl(s.importTheme())}),pd(39,`bx-icon`,31),yA(40,`Import`),Ko(),vo$1(41,`button`,32),vr(`click`,function(){ml(i);let s=KT(27);return bl(s.copy())}),pd(42,`bx-icon`,33),yA(43,`Copy / setup `),Ko(),vo$1(44,`button`,32),vr(`click`,function(){ml(i);let s=KT(27);return bl(s.download())}),pd(45,`bx-icon`,34),yA(46,`Download `),Ko()()()(),vo$1(47,`main`,35,2),pd(49,`router-outlet`),Ko()()()()}e&2&&(nd(5),nr$1(`catalog-shell`,t.catalogRoute()),nd(),wo(`config`,t.toolbarConfig)(`groups`,t.toolbarGroups),nd(4),wo(`resizable`,t.studioResizable())(`resizeMinWidth`,t.studioMinWidth)(`resizeMaxWidth`,t.studioMaxWidth)(`breakpoints`,NA(25,go))(`closeOnEscape`,t.modalService.modalsCount()===0),yk(`width`,t.studioWidth)(`open`,t.themeStudioService.open),nd(5),wo(`bxTooltip`,t.themeStudioService.undoHint()),ko(`tabindex`,t.themeStudioService.canUndo()?null:0),nd(),wo(`disabled`,!t.themeStudioService.canUndo()),nd(3),wo(`bxTooltip`,t.themeStudioService.redoHint()),ko(`tabindex`,t.themeStudioService.canRedo()?null:0),nd(),wo(`disabled`,!t.themeStudioService.canRedo()),nd(9),ko(`tabindex`,t.themeStudioService.status()?0:null),nd(),bk(t.themeStudioService.status()),nd(),wo(`checked`,t.themeStudioService.preview()),nd(),ud(t.themeStudioService.suspended()?32:-1),nd(),ud(t.themeStudioService.invalidCount()?33:-1),nd(2),wo(`bxTooltip`,t.themeStudioService.selectedSavedThemeId()?`Restore the saved theme, including its original palette and custom colors.`:`Clear custom settings and keep the current palette.`),nd(6),wo(`disabled`,!!t.themeStudioService.invalidCount()),nd(3),wo(`disabled`,!!t.themeStudioService.invalidCount()))},dependencies:[Jr,$i$1,we,_e$3,aD,at,$n$1,Wn$1,ll,cl,jn$2,Fn$2,ke,Ee,Pt,Ar],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-height: 100dvh;
}
.app-container[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  min-height: 100dvh;
}
.app-main[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  block-size: 100dvh;
  min-block-size: 0;
}
.app-toolbar[_ngcontent-%COMP%] {
  flex: none;
}
.studio-layout[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-block-size: 0;
}
.studio-title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.25rem;
}
.studio-heading[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.studio-history[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-1, 0.25rem);
}
.studio-footer[_ngcontent-%COMP%] {
  position: relative;
  inline-size: 100%;
  flex: 1 1 100%;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.studio-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
.studio-status[_ngcontent-%COMP%] {
  box-sizing: border-box;
  inline-size: 100%;
  block-size: 2.5rem;
  min-block-size: 2.5rem;
  color: var(--%NS%bx-text-secondary);
  overflow: auto;
  scrollbar-gutter: stable;
}
.studio-status[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.studio-actions[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.app-toolbar[_ngcontent-%COMP%] {
  --%NS%bx-top-nav-radius: var(--%NS%bx-rounded-none, 0);
  --%NS%bx-top-nav-height: 4rem;
  --%NS%bx-top-nav-padding-inline: clamp(0.5rem, var(--%NS%bx-space-6, 1.5rem), 1.5rem);
  --%NS%bx-top-nav-gap: clamp(0.25rem, var(--%NS%bx-space-4, 1rem), 1rem);
  border-block-end: 1px solid var(--%NS%bx-border-default);
}
.navigation-toggle[_ngcontent-%COMP%] {
  flex: none;
  width: var(--%NS%bx-space-10, 2.5rem);
  height: var(--%NS%bx-space-10, 2.5rem);
  padding: 0;
}
.navigation-toggle.is-open[_ngcontent-%COMP%] {
  visibility: hidden;
  pointer-events: none;
}
.toolbar-label[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  color: var(--%NS%bx-text-secondary);
}
.preview-recovery[_ngcontent-%COMP%] {
  flex: none;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  padding: 0;
}
.toolbar-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  min-width: 0;
  gap: clamp(0.25rem, var(--%NS%bx-space-2, 0.5rem), 0.5rem);
}
.app-content-container[_ngcontent-%COMP%] {
  min-inline-size: 0;
  block-size: 100%;
  overflow: auto;
  outline: none;
}
.skip-link[_ngcontent-%COMP%] {
  position: fixed;
  top: -5rem;
  left: var(--%NS%bx-space-4, 1rem);
  z-index: 10000;
  padding: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-4, 1rem);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-surface);
  color: var(--%NS%bx-text-primary);
  box-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
}
.skip-link[_ngcontent-%COMP%]:focus {
  top: var(--%NS%bx-space-4, 1rem);
}
@media (max-width: 1024px) {
  .app-main[_ngcontent-%COMP%] {
    width: 100%;
  }
  .app-toolbar[_ngcontent-%COMP%] {
    --%NS%bx-top-nav-height: 3.75rem;
    --%NS%bx-top-nav-padding-inline: clamp(0.5rem, var(--%NS%bx-space-4, 1rem), 1rem);
    --%NS%bx-top-nav-gap: clamp(0.25rem, var(--%NS%bx-space-2, 0.5rem), 0.5rem);
  }
  .toolbar-label[_ngcontent-%COMP%] {
    display: none;
  }
  .toolbar-actions[_ngcontent-%COMP%] {
    justify-content: flex-end;
  }
}
@media (max-width: 1024px) {
  .toolbar-actions[_ngcontent-%COMP%] {
    gap: clamp(0.25rem, var(--%NS%bx-space-1, 0.25rem), 0.5rem);
  }
  .toolbar-actions[_ngcontent-%COMP%]    > .appearance-button[_ngcontent-%COMP%], 
   .toolbar-actions[_ngcontent-%COMP%]   .studio-button[_ngcontent-%COMP%] {
    flex: none;
    width: clamp(2.5rem, var(--%NS%bx-space-10, 2.5rem), 3rem);
    height: clamp(2.5rem, var(--%NS%bx-space-10, 2.5rem), 3rem);
    padding: 0;
  }
  .toolbar-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
   .toolbar-actions[_ngcontent-%COMP%]   .studio-button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    display: none;
  }
}
.app-main.catalog-shell[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  block-size: 100dvh;
  min-block-size: 0;
}
.app-main.catalog-shell[_ngcontent-%COMP%]   .app-toolbar[_ngcontent-%COMP%] {
  flex: none;
}
.app-main.catalog-shell[_ngcontent-%COMP%]   .app-content-container[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-block-size: 0;
  overflow: hidden;
}
.history-action[_ngcontent-%COMP%] {
  display: inline-flex;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.history-action[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.studio-button-frame[_ngcontent-%COMP%] {
  position: relative;
  display: inline-flex;
  flex: none;
  isolation: isolate;
}
.studio-aurora[_ngcontent-%COMP%], 
.studio-aurora-halo[_ngcontent-%COMP%] {
  position: absolute;
  inset: -0.5px;
  z-index: 1;
  padding: 1.5px;
  border-radius: var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-md, 0.5rem));
  opacity: calc(0.85 * var(--%NS%studio-aurora-glow, 0));
  filter: blur(0.25px);
  pointer-events: none;
  overflow: hidden;
  -webkit-mask: linear-gradient(#000000 0 0) content-box, linear-gradient(#000000 0 0);
  mask: linear-gradient(#000000 0 0) content-box, linear-gradient(#000000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
.studio-aurora[_ngcontent-%COMP%]::before, 
.studio-aurora-halo[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 50% auto auto 50%;
  inline-size: 200%;
  aspect-ratio: 1;
  background:
    conic-gradient(
      var(--%NS%bx-color-blue-500),
      var(--%NS%bx-color-purple-500),
      var(--%NS%bx-color-brick-rose-500),
      var(--%NS%bx-color-orange-500),
      var(--%NS%bx-color-cyber-yellow-500),
      var(--%NS%bx-color-green-500),
      var(--%NS%bx-color-blue-500));
  transform: translate(-50%, -50%) rotate(var(--%NS%studio-aurora-turn, 0turn));
}
@media (forced-colors: active) {
  .studio-aurora[_ngcontent-%COMP%], 
   .studio-aurora-halo[_ngcontent-%COMP%] {
    display: none;
  }
}
.studio-light-origin[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  pointer-events: none;
}
.studio-light-origin[_ngcontent-%COMP%]:nth-of-type(3) {
  inset: 0 auto auto 15%;
}
.studio-light-origin[_ngcontent-%COMP%]:nth-of-type(4) {
  inset: 0 15% auto auto;
}
.studio-light-origin[_ngcontent-%COMP%]:nth-of-type(5) {
  inset: auto 15% 0 auto;
}
.studio-light-origin[_ngcontent-%COMP%]:nth-of-type(6) {
  inset: auto auto 0 15%;
}
.studio-aurora-halo[_ngcontent-%COMP%] {
  inset: -3px;
  z-index: -1;
  padding: 4px;
  opacity: calc(0.5 * var(--%NS%studio-aurora-glow, 0));
  filter: blur(5px);
}
.high-contrast[_nghost-%COMP%]   .studio-aurora[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .studio-aurora[_ngcontent-%COMP%], 
.high-contrast[_nghost-%COMP%]   .studio-aurora-halo[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .studio-aurora-halo[_ngcontent-%COMP%] {
  display: none;
}`]})};var Ne=Il({sections:[{id:`Start`,collapsible:!0,collapsed:!1},{id:`Core`,collapsible:!0,collapsed:!1},{id:`Primitives`,collapsible:!0,collapsed:!0},{id:`Forms`,collapsible:!0,collapsed:!0},{id:`Navigation`,collapsible:!0,collapsed:!0},{id:`Modals`,collapsible:!0,collapsed:!0},{id:`Notifications`,collapsible:!0,collapsed:!0},{id:`Tools`,collapsible:!0,collapsed:!0}]}),{withInAppNavigation:O}=Ne,En=e.map((o,n)=>O({path:o.id,loadComponent:o.id===`side-nav`||o.id===`top-nav`?void 0:()=>import(`./chunk-DEnY_Qff.js`).then(e=>e.ComponentDemo),children:o.id===`side-nav`||o.id===`top-nav`?[{path:``,pathMatch:`full`,redirectTo:`overview`},{path:`:navId`,loadComponent:()=>import(`./chunk-DEnY_Qff.js`).then(e=>e.ComponentDemo),data:{componentId:o.id}}]:void 0,title:`${o.title} \xB7 Blocks`,data:{componentId:o.id}},{label:o.title,breadcrumb:o.title,section:o.group,menu:!0,order:n+1})),$e=[{path:``,pathMatch:`full`,redirectTo:`home`},O({path:`home`,loadComponent:()=>import(`./chunk-DYM_2R1m.js`).then(o=>o.Home),title:`Blocks`},{label:`Home`,breadcrumb:`Home`,icon:{name:`house`},section:`Start`,menu:!0,root:!0,order:1}),O({path:`studio`,loadComponent:()=>import(`./chunk-adTYU7JU.js`).then(o=>o.ThemeStudioDemo),title:`Theme Studio · Blocks`},{label:`Theme Studio`,breadcrumb:`Theme Studio`,icon:{name:`palette`},section:`Start`,menu:!0,order:3}),O({path:`appearance`,loadComponent:()=>import(`./chunk-DwTIlazb.js`).then(o=>o.Appearance),title:`Appearance · Blocks`},{label:`Appearance`,breadcrumb:`Appearance`,icon:{name:`sliders-horizontal`},section:`Start`,menu:!0,order:3.5}),O({path:`components`,title:`Components · Blocks`,children:[{path:``,pathMatch:`full`,loadComponent:()=>import(`./chunk-5EcFk9rf.js`).then(o=>o.ComponentIndex)},...i$1.map(o=>O({path:`category/${o.id}`,title:`${o.section} \xB7 Components \xB7 Blocks`,loadComponent:()=>import(`./chunk-5EcFk9rf.js`).then(n=>n.ComponentIndex),data:{category:o.section}},{label:o.section,breadcrumb:o.section,section:o.section,icon:o.icon,menu:!1})),O({path:`layout`,title:`Layout · Blocks`,children:[{path:``,pathMatch:`full`,loadComponent:()=>import(`./chunk-5EcFk9rf.js`).then(o=>o.ComponentIndex),data:{layout:!0}},...En.filter(o=>e.some(n=>n.layout&&n.id===o.path))]},{label:`Layout`,breadcrumb:`Layout`,icon:{name:`layout-dashboard`},section:`Primitives`,menu:!0,order:0}),...En.filter(o=>!e.some(n=>n.layout&&n.id===o.path)),...e.filter(o=>o.layout).map(o=>({path:o.id,pathMatch:`full`,redirectTo:`layout/${o.id}`}))]},{label:`Components`,breadcrumb:`Components`,icon:{name:`blocks`},section:`Start`,menu:!0,order:3}),O({path:`release-notes`,title:`Release notes · Blocks`,children:[{path:``,pathMatch:`full`,redirectTo:s},{path:`:version`,loadComponent:()=>import(`./chunk-DWlbc3ln.js`).then(o=>o.ReleaseNotes)}]},{label:`Release notes`,breadcrumb:`Release notes`,icon:{name:`scroll-text`},section:`Start`,menu:!0,order:4}),O({path:`tokens`,loadComponent:()=>import(`./chunk-DwPnH364.js`).then(o=>o.TokenCatalog),title:`Token Catalog · Blocks`},{label:`Tokens`,breadcrumb:`Token Catalog`,icon:{name:`swatch-book`},section:`Core`,menu:!0,order:5}),O({path:`icons`,loadComponent:()=>import(`./chunk-RXW3NPko.js`).then(o=>o.IconCatalog),title:`Icon catalog · Blocks`},{label:`Icons`,breadcrumb:`Icon catalog`,icon:{name:`sparkle`},section:`Core`,menu:!0,order:6}),O({path:`utilities`,title:`Utilities · Blocks`,children:[{path:``,pathMatch:`full`,loadComponent:()=>import(`./chunk-qvcpmlU0.js`).then(o=>o.Utilities)},...o$1.map((o,n)=>O({path:o.id,loadComponent:()=>import(`./chunk-CXX9FAlS.js`).then(e=>e.UtilityPage),title:`${o.title} \xB7 Utilities \xB7 Blocks`,data:{utilityId:o.id},children:[{path:``,pathMatch:`full`,loadComponent:o.loadComponent}]},{label:o.title,breadcrumb:o.title,menu:!0,order:n}))]},{label:`Utilities`,breadcrumb:`Utilities`,icon:{name:`tool-case`},section:`Core`,menu:!0,order:7}),O({path:`installation`,loadComponent:()=>import(`./chunk-DrsbhC1g.js`).then(o=>o.Installation),title:`Installation · Blocks`},{label:`Installation`,breadcrumb:`Installation`,section:`Start`,menu:!1}),O({path:`new-project`,loadComponent:()=>import(`./chunk-VNOxerb_.js`).then(o=>o.ThemeStudioNewProject),title:`New Blocks project · Blocks`},{label:`New Blocks project`,breadcrumb:`New project`,section:`Start`,menu:!1}),{path:`modal`,pathMatch:`full`,redirectTo:`components/modal-centered`},{path:`toastr`,pathMatch:`full`,redirectTo:`components/simple-toast`},{path:`glass`,pathMatch:`full`,redirectTo:`appearance`},{path:`**`,redirectTo:`components`}];(class o{static ɵfac=function(e){return new(e||o)};static ɵmod=lt$1({type:o});static ɵinj=Je({imports:[Jd.forRoot($e),Jd]})});var Fe={providers:[{provide:sJ,useExisting:i},R_(),UA(),ET(()=>{let o=b(U),n=null;try{n=o.defaultView?.localStorage.getItem(`theme-palette`)??null}catch{}let e=b(ui$1);xh(n)||e.setPalette(`carbon-cobalt`)}),Yd($e,Qd({scrollPositionRestoration:`enabled`,anchorScrolling:`enabled`})),Tl(Ne.config),rt({coreLibraryLoader:()=>import(`./chunk-BtGYQAiV.js`),languages:{bash:()=>import(`./chunk-D7m0bTs2.js`),typescript:()=>import(`./chunk-Da6TFjtL.js`),json:()=>import(`./chunk-BGC2jwKU.js`),scss:()=>import(`./chunk--Sjxt33j.js`),xml:()=>import(`./chunk-Bs3bRvME.js`)}})]};rR(Me,s$3(r({},Fe),{providers:[UA(),...Fe.providers]})).catch(o=>console.error(o));export{jn$1 as C,p as D,le$2 as E,s$1 as O,it as S,v as T,Wn$1 as _,S as a,ft as b,o$1 as c,je as d,ze as f,Tn$1 as g,Gn$1 as h,s as i,t as k,i$1 as l,Bn$1 as m,a as n,i as o,$n$1 as p,n as r,e$1 as s,e as t,re as u,at as v,_e$1 as w,gt as x,bt as y};