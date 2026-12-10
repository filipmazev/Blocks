import{$ as Hs$1,$a as s1,$i as le,Aa as pe,An as Vs$1,Ao as xO,Ar as b,At as MC,B as G,Ba as qg,Bi as jk,Bn as Wu$1,Bo as yo,Bt as Nk,C as Br$1,Ci as he,Cn as Ue,Ct as Kt,D as Cw,En as Uo$1,Fi as j$1,Fo as yD,Ft as NC,G as Gg,Ga as qs$1,Gn as XD,Go as zJ,Gt as Oh,Ha as qm,Ho as z,Hr as dD,Ht as OK,Ii as jC,In as Wc$1,Ir as cI,J as Gr$1,Jn as Xa,Jr as di,K as Gn$1,Kn as XR,Kt as PJ,L as Fk,La as qJ,Ln as We,Lo as ya$1,Lt as NT,Mn as W,Mr as bd$1,Mt,Na as pr$1,Nr as bo,O as Di$1,On as VJ,Oo as wo,Or as am$1,Ot as Lg,P as Eo$1,Pa as q,Pi as is$1,Pn as WA,Pr as br,Pt as My,Qi as ld$1,Qn as Xt,Qt as Q1,R as Fr$1,Rn as Wm,Ro as ye,Sa as on$1,Sn as UN,Sr as aD,St as Kq,T as Ck,Ta as pC,Tr as ae,Tt as LK,U as GK,Ui as jy,Uo as zA,Va as qk,Vi as jn$1,Vo as yr,Vr as cs$1,Vt as OC,W as Ge,Wa as qo$1,Wn as XC,Wo as zD,X as Gy,Xa as rd$1,Xn as Xm,Xo as zy,Ya as rb,Yi as lD,Yn as Xl$1,Yo as zo$1,Yt as Po$1,Za as re,Zn as Xq,Zr as dt,Zt as Py,_ as At$1,_a as ob,_i as ge,_n as Te,_r as Zo$1,_t as KT,aa as me,ai as ee,an as Qq,ar as YR,at as It$1,ba as og,bn as U1,bo as vJ,bt as Km,c as $r$1,cn as Rd$1,cr as Yu$1,ct as JC,d as AC,di as fo,dn as SK,do as td$1,dt as Jl$1,ei as eN,er as Y1,et as II,fa as nk,fn as Si$1,fo as te$1,ft as Jq,g as Ar,ga as o_,gi as gb,gn as Tc$1,go as uI,hn as T1,ho as tn$1,hr as Zm,ht as KD,i as $g,ii as ed$1,it as Io,j as Dt$1,ja as pi,ji as ig,jr as bC,jt as Ma,k as Dn$1,kt as Lo$1,la as nd$1,ln as Re,lo as t_,m as Ad$1,mo as tl$1,mr as Zh,n as $M,ni as e_,nn as QR,no as sd$1,nt as IS,o as $l$1,oa as mo,oi as et,on as Qt,oo as t4,ot as J1,p as Ab,pi as ft,pn as T,q as Goe,qn as XT,qo as ze,qr as de,qt as Pa,r as $e,ri as eb,rn as Ql$1,rr as YA,s as $n$1,si as fD,sn as RC,so as tA,ta as lr$1,tr as Y6,ua as ne,ui as fe,un as Rh,uo as tb,ut as JR,v as Aw,vo as u_,vr as Zq,w as Ce,wi as hr,wn as Uh,wo as vo,x as BU,xa as ol$1,xi as h0,xt as Ko$1,yn as Ty,yo as v1,yr as Zt,yt as Kl$1,z as Ft$1,zo as yh}from"./chunk-BJtuBEJz.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var j=`primary`;var zn=Symbol(`RouteTitle`);var Vr=class{params;constructor(t){this.params=t||{}}has(t){return Object.hasOwn(this.params,t)}get(t){if(this.has(t)){let e=this.params[t];return Array.isArray(e)?e[0]:e}return null}getAll(t){if(this.has(t)){let e=this.params[t];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function jt(i){return new Vr(i)}function zr(i,t,e){for(let n=0;n<i.length;n++){let r=i[n],a=t[n];if(r[0]===`:`)e[r.substring(1)]=a;else if(r!==a.path)return!1}return!0}function zo(i,t,e){let n=e.path.split(`/`),r=n.indexOf(`**`);if(r===-1){if(n.length>i.length||e.pathMatch===`full`&&(t.hasChildren()||n.length<i.length))return null;let l={},u=i.slice(0,n.length);return zr(n,u,l)?{consumed:u,posParams:l}:null}if(r!==n.lastIndexOf(`**`))return null;let a=n.slice(0,r),o=n.slice(r+1);if(a.length+o.length>i.length||e.pathMatch===`full`&&t.hasChildren()&&e.path!==`**`)return null;let s={};return!zr(a,i.slice(0,a.length),s)||!zr(o,i.slice(i.length-o.length),s)?null:{consumed:i,posParams:s}}function Ni(i){return new Promise((t,e)=>{i.pipe(e_()).subscribe({next:n=>t(n),error:n=>e(n)})})}function Tl(i,t){if(i.length!==t.length)return!1;for(let e=0;e<i.length;++e)if(!ut(i[e],t[e]))return!1;return!0}function ut(i,t){let e=i?Ur(i):void 0,n=t?Ur(t):void 0;if(!e||!n||e.length!=n.length)return!1;let r;for(let a=0;a<e.length;a++)if(r=e[a],!Bo(i[r],t[r]))return!1;return!0}function Ur(i){return[...Object.keys(i),...Object.getOwnPropertySymbols(i)]}function Bo(i,t){if(Array.isArray(i)&&Array.isArray(t)){if(i.length!==t.length)return!1;let e=[...i].sort(),n=[...t].sort();return e.every((r,a)=>n[a]===r)}else return i===t}function Dl(i){return i.length>0?i[i.length-1]:null}function Bn(i){return Lg(i)?i:Vs$1(i)?wo(Promise.resolve(i)):Si$1(i)}function Ho(i){return Lg(i)?Ni(i):Promise.resolve(i)}var Il={exact:Uo,subset:$o};var Fo={exact:Rl,subset:El,ignored:()=>!0};var jo={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var wi={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Vo(i,t,e){let n=i instanceof Pe?i:t.parseUrl(i);return W(()=>Mi(t.lastSuccessfulNavigation()?.finalUrl??new Pe,n,e))}function Mi(i,t,e){let n=r(r({},wi),e||{});return Il[n.paths](i.root,t.root,n.matrixParams)&&Fo[n.queryParams](i.queryParams,t.queryParams)&&!(n.fragment===`exact`&&i.fragment!==t.fragment)}function Rl(i,t){return ut(i,t)}function Uo(i,t,e){if(!Ft(i.segments,t.segments)||!Si(i.segments,t.segments,e)||i.numberOfChildren!==t.numberOfChildren)return!1;for(let n in t.children)if(!i.children[n]||!Uo(i.children[n],t.children[n],e))return!1;return!0}function El(i,t){return Object.keys(t).length<=Object.keys(i).length&&Object.keys(t).every(e=>Bo(i[e],t[e]))}function $o(i,t,e){return Wo(i,t,t.segments,e)}function Wo(i,t,e,n){if(i.segments.length>e.length){let r=i.segments.slice(0,e.length);return!(!Ft(r,e)||t.hasChildren()||!Si(r,e,n))}else if(i.segments.length===e.length){if(!Ft(i.segments,e)||!Si(i.segments,e,n))return!1;for(let r in t.children)if(!i.children[r]||!$o(i.children[r],t.children[r],n))return!1;return!0}else{let r=e.slice(0,i.segments.length),a=e.slice(i.segments.length);return!Ft(i.segments,r)||!Si(i.segments,r,n)||!i.children[j]?!1:Wo(i.children[j],t,a,n)}}function Si(i,t,e){return t.every((n,r)=>Fo[e](i[r].parameters,n.parameters))}var Pe=class{root;queryParams;fragment;_queryParamMap;constructor(t=new te([],{}),e={},n=null){this.root=t,this.queryParams=e,this.fragment=n}get queryParamMap(){return this._queryParamMap??=jt(this.queryParams),this._queryParamMap}toString(){return Ll.serialize(this)}};var te=class{segments;children;parent=null;constructor(t,e){this.segments=t,this.children=e,Object.values(e).forEach(n=>n.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Ci(this)}};var Dt=class{path;parameters;_parameterMap;constructor(t,e){this.path=t,this.parameters=e}get parameterMap(){return this._parameterMap??=jt(this.parameters),this._parameterMap}toString(){return Go(this)}};function Pl(i,t){return Ft(i,t)&&i.every((e,n)=>ut(e.parameters,t[n].parameters))}function Ft(i,t){return i.length!==t.length?!1:i.every((e,n)=>e.path===t[n].path)}function Ol(i,t){let e=[];return Object.entries(i.children).forEach(([n,r])=>{n===j&&(e=e.concat(t(r,n)))}),Object.entries(i.children).forEach(([n,r])=>{n!==j&&(e=e.concat(t(r,n)))}),e}var Ot=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:()=>new xt})}return i})();var xt=class{parse(t){let e=new Wr(t);return new Pe(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(t){let e=`/${Jt(t.root,!0)}`;kl(e)&&(e=`/`);let n=Hl(t.queryParams),r=typeof t.fragment==`string`?`#${zl(t.fragment)}`:``;return`${e}${n}${r}`}};var Ro=`http://fake`;function kl(i){try{let t=new URL(i,Ro);return t.origin!==Ro||t.pathname.startsWith(`//`)}catch{return!0}}var Ll=new xt;function Ci(i){return i.segments.map(t=>Go(t)).join(`/`)}function Jt(i,t){if(!i.hasChildren())return Ci(i);if(t){let e=i.children[j]?Jt(i.children[j],!1):``,n=[];return Object.entries(i.children).forEach(([r,a])=>{r!==j&&n.push(`${r}:${Jt(a,!1)}`)}),n.length>0?`${e}(${n.join(`//`)})`:e}else{if(Object.keys(i.children).length===1&&i.children[j]!=null)return`${Ci(i)}/${Jt(i.children[j],!1)}`;let e=Ol(i,(n,r)=>r===j?[Al(Jt(i.children[j],!1))]:[`${r}:${Jt(n,!1)}`]);return`${Ci(i)}/(${e.join(`//`)})`}}function Al(i){return i.replace(Ko,t=>t.replace(/:/g,`%3A`))}function qo(i){return encodeURIComponent(i).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function yi(i){return qo(i).replace(/%3B/gi,`;`)}function zl(i){return encodeURI(i)}function $r(i){return qo(i).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function _i(i){return decodeURIComponent(i)}function Eo(i){return _i(i.replace(/\+/g,`%20`))}function Go(i){return`${$r(i.path)}${Bl(i.parameters)}`}function Bl(i){return Object.entries(i).map(([t,e])=>`;${$r(t)}=${$r(e)}`).join(``)}function Hl(i){let t=Object.entries(i).map(([e,n])=>Array.isArray(n)?n.map(r=>`${yi(e)}=${yi(r)}`).join(`&`):`${yi(e)}=${yi(n)}`).filter(e=>e);return t.length?`?${t.join(`&`)}`:``}var Br=1073741824;function Ti(i,t,e){Number(t)>=32&&!Object.hasOwn(i,Br)&&(i[Br]=e,delete i[Br]),i[t]=e}var Ko=/^[^\/()?;#]+/;function Hr(i){let t=i.match(Ko);return t?t[0]:``}var Fl=/^[^\/()?;=#]+/;function jl(i){let t=i.match(Fl);return t?t[0]:``}var Vl=/^[^=?&#]+/;function Ul(i){let t=i.match(Vl);return t?t[0]:``}var $l=/^[^&#]+/;function Wl(i){let t=i.match($l);return t?t[0]:``}var Wr=class{url;remaining;constructor(t){this.url=t,this.remaining=t}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new te([],{}):new te([],this.parseChildren())}parseQueryParams(){let t={};if(this.consumeOptional(`?`))do this.parseQueryParam(t);while(this.consumeOptional(`&`));return t}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(t=0){if(t>50)throw new j$1(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let n={};this.peekStartsWith(`/(`)&&(this.capture(`/`),n=this.parseParens(!0,t));let r={};return this.peekStartsWith(`(`)&&(r=this.parseParens(!1,t)),(e.length>0||Object.keys(n).length>0)&&(r[j]=new te(e,n)),r}parseSegment(){let t=Hr(this.remaining);if(t===``&&this.peekStartsWith(`;`))throw new j$1(4009,!1);return this.capture(t),new Dt(_i(t),this.parseMatrixParams())}parseMatrixParams(){let t={};for(;this.consumeOptional(`;`);)this.parseParam(t);return t}parseParam(t){let e=jl(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let r=Hr(this.remaining);r&&(n=r,this.capture(n))}Ti(t,_i(e),_i(n))}parseQueryParam(t){let e=Ul(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let o=Wl(this.remaining);o&&(n=o,this.capture(n))}let r=Eo(e),a=Eo(n);if(Object.hasOwn(t,r)){let o=t[r];Array.isArray(o)||(o=[o],t[r]=o),o.push(a)}else t[r]=a}parseParens(t,e){let n=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let r=Hr(this.remaining),a=this.remaining[r.length];if(a!==`/`&&a!==`)`&&a!==`;`)throw new j$1(4010,!1);let o;r.indexOf(`:`)>-1?(o=r.slice(0,r.indexOf(`:`)),this.capture(o),this.capture(`:`)):t&&(o=j);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[j]?s[j]:new te([],s);Ti(n,o??j,l),this.consumeOptional(`//`)}return n}peekStartsWith(t){return this.remaining.startsWith(t)}consumeOptional(t){return this.peekStartsWith(t)?(this.remaining=this.remaining.substring(t.length),!0):!1}capture(t){if(!this.consumeOptional(t))throw new j$1(4011,!1)}};function Zo(i){return i.segments.length>0?new te([],{[j]:i}):i}function Xo(i){let t=Object.create(null);for(let[n,r]of Object.entries(i.children)){let a=Xo(r);if(n===j&&a.segments.length===0&&a.hasChildren())for(let[o,s]of Object.entries(a.children))Ti(t,o,s);else(a.segments.length>0||a.hasChildren())&&Ti(t,n,a)}return ql(new te(i.segments,t))}function ql(i){if(i.numberOfChildren===1&&i.children[j]){let t=i.children[j];return new te(i.segments.concat(t.segments),t.children)}return i}function It(i){return i instanceof Pe}function Yo(i,t,e=null,n=null,r=new xt){return Jo(Qo(i),t,e,n,r)}function Qo(i){let t;function e(a){let o={};for(let l of a.children){let u=e(l);o[l.outlet]=u}let s=new te(a.url,o);return a===i&&(t=s),s}let r=Zo(e(i.root));return t??r}function Jo(i,t,e,n,r){let a=i;for(;a.parent;)a=a.parent;if(t.length===0)return Fr(a,a,a,e,n,r);let o=Gl(t);if(o.toRoot())return Fr(a,a,new te([],{}),e,n,r);let s=Kl(o,a,i),l=s.processChildren?Tn(s.segmentGroup,s.index,o.commands):ts(s.segmentGroup,s.index,o.commands);return Fr(a,s.segmentGroup,l,e,n,r)}function Di(i){return typeof i==`object`&&i!=null&&!i.outlets&&!i.segmentPath}function Rn(i){return typeof i==`object`&&i!=null&&i.outlets}function Po(i,t,e){i||=`ɵ`;let n=new Pe;return n.queryParams={[i]:t},e.parse(e.serialize(n)).queryParams[i]}function Fr(i,t,e,n,r,a){let o={};for(let[u,p]of Object.entries(n??{}))p!=null&&(o[u]=Array.isArray(p)?p.map(v=>Po(u,v,a)):Po(u,p,a));let s;i===t?s=e:s=es(i,t,e);return new Pe(Zo(Xo(s)),o,r)}function es(i,t,e){let n=Object.create(null);return Object.entries(i.children).forEach(([r,a])=>{a===t?n[r]=e:n[r]=es(a,t,e)}),new te(i.segments,n)}var Ii=class{isAbsolute;numberOfDoubleDots;commands;constructor(t,e,n){if(this.isAbsolute=t,this.numberOfDoubleDots=e,this.commands=n,t&&n.length>0&&Di(n[0]))throw new j$1(4003,!1);let r=n.find(Rn);if(r&&r!==Dl(n))throw new j$1(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function Gl(i){if(typeof i[0]==`string`&&i.length===1&&i[0]===`/`)return new Ii(!0,0,i);let t=0,e=!1,n=i.reduce((r,a,o)=>{if(typeof a==`object`&&a!=null){if(a.outlets){let s={};return Object.entries(a.outlets).forEach(([l,u])=>{s[l]=typeof u==`string`?u.split(`/`):u}),[...r,{outlets:s}]}if(a.segmentPath)return[...r,a.segmentPath]}return typeof a!=`string`?[...r,a]:o===0?(a.split(`/`).forEach((s,l)=>{l==0&&s===`.`||(l==0&&s===``?e=!0:s===`..`?t++:s!=``&&r.push(s))}),r):[...r,a]},[]);return new Ii(e,t,n)}var tn=class{segmentGroup;processChildren;index;constructor(t,e,n){this.segmentGroup=t,this.processChildren=e,this.index=n}};function Kl(i,t,e){if(i.isAbsolute)return new tn(t,!0,0);if(!e)return new tn(t,!1,NaN);if(e.parent===null)return new tn(e,!0,0);let n=Di(i.commands[0])?0:1;return Zl(e,e.segments.length-1+n,i.numberOfDoubleDots)}function Zl(i,t,e){let n=i,r=t,a=e;for(;a>r;){if(a-=r,n=n.parent,!n)throw new j$1(4005,!1);r=n.segments.length}return new tn(n,!1,r-a)}function Xl(i){return Rn(i[0])?i[0].outlets:{[j]:i}}function ts(i,t,e){if(i??=new te([],{}),i.segments.length===0&&i.hasChildren())return Tn(i,t,e);let n=Yl(i,t,e),r=e.slice(n.commandIndex);if(n.match&&n.pathIndex<i.segments.length){let a=new te(i.segments.slice(0,n.pathIndex),{});return a.children[j]=new te(i.segments.slice(n.pathIndex),i.children),Tn(a,0,r)}else return n.match&&r.length===0?new te(i.segments,{}):n.match&&!i.hasChildren()?qr(i,t,e):n.match?Tn(i,0,r):qr(i,t,e)}function Tn(i,t,e){if(e.length===0)return new te(i.segments,{});{let n=Xl(e),r=Object.create(null);if(Object.keys(n).some(a=>a!==j)&&i.children[j]&&i.numberOfChildren===1&&i.children[j].segments.length===0){let a=Tn(i.children[j],t,e);return new te(i.segments,a.children)}return Object.entries(n).forEach(([a,o])=>{typeof o==`string`&&(o=[o]),o!==null&&(r[a]=ts(i.children[a],t,o))}),Object.entries(i.children).forEach(([a,o])=>{n[a]===void 0&&(r[a]=o)}),new te(i.segments,r)}}function Yl(i,t,e){let n=0,r=t,a={match:!1,pathIndex:0,commandIndex:0};for(;r<i.segments.length;){if(n>=e.length)return a;let o=i.segments[r],s=e[n];if(Rn(s))break;let l=`${s}`,u=n<e.length-1?e[n+1]:null;if(r>0&&l===void 0)break;if(l&&u&&typeof u==`object`&&u.outlets===void 0){if(!ko(l,u,o))return a;n+=2}else{if(!ko(l,{},o))return a;n++}r++}return{match:!0,pathIndex:r,commandIndex:n}}function qr(i,t,e){let n=i.segments.slice(0,t),r=0;for(;r<e.length;){let a=e[r];if(Rn(a))return new te(n,Ql(a.outlets));if(r===0&&Di(e[0])){let l=i.segments[t];n.push(new Dt(l.path,Oo(e[0]))),r++;continue}let o=Rn(a)?a.outlets[j]:`${a}`,s=r<e.length-1?e[r+1]:null;o&&s&&Di(s)?(n.push(new Dt(o,Oo(s))),r+=2):(n.push(new Dt(o,{})),r++)}return new te(n,{})}function Ql(i){let t={};return Object.entries(i).forEach(([e,n])=>{typeof n==`string`&&(n=[n]),n!==null&&(t[e]=qr(new te([],{}),0,n))}),t}function Oo(i){let t={};return Object.entries(i).forEach(([e,n])=>t[e]=`${n}`),t}function ko(i,t,e){return i==e.path&&ut(t,e.parameters)}var Ri=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(t){this.rootInjector=t,this.children=new Rt(this.rootInjector)}resetChildren(){this.children=new Rt(this.rootInjector)}};var Rt=(()=>{class i{rootInjector;contexts=/* @__PURE__ */ new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,n){let r=this.getOrCreateContext(e);r.outlet=n,this.contexts.set(e,r)}onChildOutletDestroyed(e){let n=this.getContext(e);n&&(n.outlet=null,n.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=/* @__PURE__ */ new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let n=this.getContext(e);return n||(n=new Ri(this.rootInjector),this.contexts.set(e,n)),n}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(n){return new(n||i)(ae(ft))};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var Ei=class{_root;constructor(t){this._root=t}get root(){return this._root.value}parent(t){let e=this.pathFromRoot(t);return e.length>1?e[e.length-2]:null}children(t){let e=Gr(t,this._root);return e?e.children.map(n=>n.value):[]}firstChild(t){let e=Gr(t,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(t){let e=Kr(t,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==t)}pathFromRoot(t){return Kr(t,this._root).map(e=>e.value)}};function Gr(i,t){if(i===t.value)return t;for(let e of t.children){let n=Gr(i,e);if(n)return n}return null}function Kr(i,t){if(i===t.value)return[t];for(let e of t.children){let n=Kr(i,e);if(n.length)return n.unshift(t),n}return[]}var Ee=class{value;children;constructor(t,e){this.value=t,this.children=e}toString(){return`TreeNode(${this.value})`}};function en(i){let t={};return i&&i.children.forEach(e=>t[e.value.outlet]=e),t}var En=class extends Ei{snapshot;constructor(t,e){super(t),this.snapshot=e,ra(this,t)}toString(){return this.snapshot.toString()}};function ns(i,t){let e=Jl(i,t),n=new tn$1([new Dt(``,{})]),r=new tn$1({}),a=new tn$1({}),l=new mt(n,r,new tn$1({}),new tn$1(``),a,j,i,e.root);return l.snapshot=e.root,new En(new Ee(l,[]),e)}function Jl(i,t){return new Pn(``,new Ee(new an([],{},{},``,{},j,i,null,{},t),[]))}var mt=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(t,e,n,r,a,o,s,l){this.urlSubject=t,this.paramsSubject=e,this.queryParamsSubject=n,this.fragmentSubject=r,this.dataSubject=a,this.outlet=o,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(Dt$1(u=>u[zn]))??Si$1(void 0),this.url=t,this.params=e,this.queryParams=n,this.fragment=r,this.data=a}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(Dt$1(t=>jt(t))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(Dt$1(t=>jt(t))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(t){this._futureSnapshot=t,this.pending?.set(!0)}};var ed=`always`;function ia(i,t,e){let n,{routeConfig:r$1}=i;return t!==null&&(e===`always`||r$1?.path===``||!t.component&&!t.routeConfig?.loadComponent)?n={params:Object.keys(i.params).length===0?t.params:Object.freeze(r(r({},t.params),i.params)),data:Object.freeze(r(r({},t.data),i.data)),resolve:r(r(r(r({},i.data),t.data),r$1?.data),i._resolvedData)}:n={params:Object.freeze(r({},i.params)),data:Object.freeze(r({},i.data)),resolve:r(r({},i.data),i._resolvedData??{})},r$1&&rs(r$1)&&(n.resolve[zn]=r$1.title),n}var an=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[zn]}constructor(t,e,n,r,a,o,s,l,u,p){this.url=t,this.params=e,this.queryParams=n,this.fragment=r,this.data=a,this.outlet=o,this.component=s,this.routeConfig=l,this._resolve=u,this._environmentInjector=p}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=jt(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=jt(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(n=>n.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var Pn=class extends Ei{url;constructor(t,e){super(e),this.url=t,ra(this,e)}toString(){return is(this._root)}};function ra(i,t){t.value._routerState=i,t.children.forEach(e=>ra(i,e))}function is(i){let t=i.children.length>0?` { ${i.children.map(is).join(`, `)} } `:``;return`${i.value}${t}`}function jr(i){if(i.snapshot){let t=i.snapshot,e=i._futureSnapshot;i.snapshot=e,ut(t.queryParams,e.queryParams)||i.queryParamsSubject.next(e.queryParams),t.fragment!==e.fragment&&i.fragmentSubject.next(e.fragment),ut(t.params,e.params)||i.paramsSubject.next(e.params),Tl(t.url,e.url)||i.urlSubject.next(e.url),ut(t.data,e.data)||i.dataSubject.next(e.data)}else i.snapshot=i._futureSnapshot,i.dataSubject.next(i._futureSnapshot.data)}function Zr(i,t){let e=ut(i.params,t.params)&&Pl(i.url,t.url),n=!i.parent!=!t.parent;return e&&!n&&(!i.parent||Zr(i.parent,t.parent))}function rs(i){return typeof i.title==`string`||i.title===null}var as=new T(``);var aa=(()=>{class i{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=j;activateEvents=new Re;deactivateEvents=new Re;attachEvents=new Re;detachEvents=new Re;routerOutletData=ne();parentContexts=b(Rt);location=b(fo);changeDetector=b(jn$1);inputBinder=b(Hn,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:n,previousValue:r}=e.name;if(n)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new j$1(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new j$1(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new j$1(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,n){this.activated=e,this._activatedRoute=n,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,n){if(this.isActivated)throw new j$1(4013,!1);this._activatedRoute=e;let r=this.location,o=e.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,l=new Xr(e,s,r.injector,this.routerOutletData);this.activated=r.createComponent(o,{index:r.length,injector:l,environmentInjector:n}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(n){return new(n||i)};static ɵdir=me({type:i,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[Mt]})}return i})();var Xr=class{route;childContexts;parent;outletData;constructor(t,e,n,r){this.route=t,this.childContexts=e,this.parent=n,this.outletData=r}get(t,e){return t===mt?this.route:t===Rt?this.childContexts:t===as?this.outletData:this.parent.get(t,e)}};var Hn=new T(``);var os=(()=>{class i{options;feature;outletDataSubscriptions=/* @__PURE__ */ new Map;outletSeenKeys=/* @__PURE__ */ new Map;outletEffects=/* @__PURE__ */ new Map;constructor(e,n=null){this.options=e,this.feature=n,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,n){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,n)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(n=>n.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,n){let{activatedRoute:r$2}=e,a=[],o=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:l,createdEffects:u}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,r$2);a.push(...u),o=l}a.length>0&&this.outletEffects.set(e,a);let s=Wu$1([this.options.queryParams?r$2.queryParams:Si$1({}),r$2.params,r$2.data]).pipe(Gg(([l,u,p],v)=>(p=r(r(r(r({},l),u),p),r$2.resources),v===0?Si$1(p):Promise.resolve(p)))).subscribe(l=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==r$2||r$2.component===null){this.unsubscribeFromRouteData(e);return}let u=t4(r$2.component);if(!u){this.unsubscribeFromRouteData(e);return}let p=this.outletSeenKeys.get(e);p||(p=/* @__PURE__ */ new Set,this.outletSeenKeys.set(e,p));for(let f of Object.keys(l))p.add(f);let v=this.options.unmatchedInputBehavior??`alwaysUndefined`;for(let{templateName:f}of u.inputs){if(o.includes(f))continue;let T=l[f];(T!==void 0||v===`alwaysUndefined`||p.has(f))&&e.activatedComponentRef.setInput(f,T)}});this.outletDataSubscriptions.set(e,s)}static ɵfac=function(n){$M()};static ɵprov=z({token:i,factory:i.ɵfac})}return i})();var oa=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=Po$1({type:i,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(n,r){n&1&&Jl$1(0,`router-outlet`)},dependencies:[aa],encapsulation:2,changeDetection:1})}return i})();function sa(i){let t=i.children&&i.children.map(sa),e=t?s(r({},i),{children:t}):r({},i);return!e.component&&!e.loadComponent&&(t||e.loadChildren)&&e.outlet&&e.outlet!==j&&(e.component=oa),e}var nn=`imperative`;var _e=(function(i){return i[i.NavigationStart=0]=`NavigationStart`,i[i.NavigationEnd=1]=`NavigationEnd`,i[i.NavigationCancel=2]=`NavigationCancel`,i[i.NavigationError=3]=`NavigationError`,i[i.RoutesRecognized=4]=`RoutesRecognized`,i[i.ResolveStart=5]=`ResolveStart`,i[i.ResolveEnd=6]=`ResolveEnd`,i[i.GuardsCheckStart=7]=`GuardsCheckStart`,i[i.GuardsCheckEnd=8]=`GuardsCheckEnd`,i[i.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,i[i.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,i[i.ChildActivationStart=11]=`ChildActivationStart`,i[i.ChildActivationEnd=12]=`ChildActivationEnd`,i[i.ActivationStart=13]=`ActivationStart`,i[i.ActivationEnd=14]=`ActivationEnd`,i[i.Scroll=15]=`Scroll`,i[i.NavigationSkipped=16]=`NavigationSkipped`,i})(_e||{});var Ve=class{id;url;constructor(t,e){this.id=t,this.url=e}};var Et=class extends Ve{type=_e.NavigationStart;navigationTrigger;restoredState;constructor(t,e,n=`imperative`,r=null){super(t,e),this.navigationTrigger=n,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var Qe=class extends Ve{urlAfterRedirects;type=_e.NavigationEnd;constructor(t,e,n){super(t,e),this.urlAfterRedirects=n}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var Me=(function(i){return i[i.Redirect=0]=`Redirect`,i[i.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,i[i.NoDataFromResolver=2]=`NoDataFromResolver`,i[i.GuardRejected=3]=`GuardRejected`,i[i.Aborted=4]=`Aborted`,i})(Me||{});var on=(function(i){return i[i.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,i[i.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,i})(on||{});var Ye=class extends Ve{reason;code;type=_e.NavigationCancel;constructor(t,e,n,r){super(t,e),this.reason=n,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function ss(i){return i instanceof Ye&&(i.code===Me.Redirect||i.code===Me.SupersededByNewNavigation)}var bt=class extends Ve{reason;code;type=_e.NavigationSkipped;constructor(t,e,n,r){super(t,e),this.reason=n,this.code=r}};var Vt=class extends Ve{error;target;type=_e.NavigationError;constructor(t,e,n,r){super(t,e),this.error=n,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var On=class extends Ve{urlAfterRedirects;state;type=_e.RoutesRecognized;constructor(t,e,n,r){super(t,e),this.urlAfterRedirects=n,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Pi=class extends Ve{urlAfterRedirects;state;type=_e.GuardsCheckStart;constructor(t,e,n,r){super(t,e),this.urlAfterRedirects=n,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Oi=class extends Ve{urlAfterRedirects;state;shouldActivate;type=_e.GuardsCheckEnd;constructor(t,e,n,r,a){super(t,e),this.urlAfterRedirects=n,this.state=r,this.shouldActivate=a}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var ki=class extends Ve{urlAfterRedirects;state;type=_e.ResolveStart;constructor(t,e,n,r){super(t,e),this.urlAfterRedirects=n,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Li=class extends Ve{urlAfterRedirects;state;type=_e.ResolveEnd;constructor(t,e,n,r){super(t,e),this.urlAfterRedirects=n,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Ai=class{route;type=_e.RouteConfigLoadStart;constructor(t){this.route=t}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var zi=class{route;type=_e.RouteConfigLoadEnd;constructor(t){this.route=t}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var Bi=class{snapshot;type=_e.ChildActivationStart;constructor(t){this.snapshot=t}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Hi=class{snapshot;type=_e.ChildActivationEnd;constructor(t){this.snapshot=t}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Fi=class{snapshot;type=_e.ActivationStart;constructor(t){this.snapshot=t}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var ji=class{snapshot;type=_e.ActivationEnd;constructor(t){this.snapshot=t}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var sn=class{routerEvent;position;anchor;scrollBehavior;type=_e.Scroll;constructor(t,e,n,r){this.routerEvent=t,this.position=e,this.anchor=n,this.scrollBehavior=r}toString(){let t=this.position?`${this.position[0]}, ${this.position[1]}`:null;return`Scroll(anchor: '${this.anchor}', position: '${t}')`}};var ln=class{};var kn=class{};var dn=class{url;navigationBehaviorOptions;constructor(t,e){this.url=t,this.navigationBehaviorOptions=e}};function td(i){return!(i instanceof ln)&&!(i instanceof dn)&&!(i instanceof kn)}function nd(i,t,e){let n=/* @__PURE__ */ new Set;return{newlyCreatedRoutes:n,state:new En(Ln(i,t._root,e?e._root:void 0,n),t)}}function Ln(i,t,e,n){if(e&&i.shouldReuseRoute(t.value,e.value.snapshot)){let r=e.value;r._setPending(t.value);return new Ee(r,id(i,t,e,n))}else{if(i.shouldAttach(t.value)){let o=i.retrieve(t.value);if(o!==null){let s=o.route;return s.value._setPending(t.value),s.children=t.children.map(l=>Ln(i,l,void 0,n)),s}}let r=rd(t.value);r._setPending(t.value),n.add(r);return new Ee(r,t.children.map(o=>Ln(i,o,void 0,n)))}}function id(i,t,e,n){return t.children.map(r=>{for(let a of e.children)if(i.shouldReuseRoute(r.value,a.value.snapshot))return Ln(i,r,a,n);return Ln(i,r,void 0,n)})}function rd(i){return new mt(new tn$1(i.url),new tn$1(i.params),new tn$1(i.queryParams),new tn$1(i.fragment),new tn$1(i.data),i.outlet,i.component,i)}var Pt=class i extends Error{redirectTo;navigationBehaviorOptions;constructor(t,e){super(),this.redirectTo=t,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,i.prototype)}};var ls=`ngNavigationCancelingError`;function Dn(i,t){let{redirectTo:e,navigationBehaviorOptions:n}=It(t)?{redirectTo:t,navigationBehaviorOptions:void 0}:t,r=ds(!1,Me.Redirect);return r.url=e,r.navigationBehaviorOptions=n,r}function ds(i,t){let e=/* @__PURE__ */ new Error(`NavigationCancelingError: ${i||``}`);return e[ls]=!0,e.cancellationCode=t,e}function ad(i){return cs(i)&&It(i.url)}function cs(i){return!!i&&i[ls]}var Yr=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(t,e,n,r,a){this.routeReuseStrategy=t,this.futureState=e,this.currState=n,this.forwardEvent=r,this.inputBindingEnabled=a}activate(t){let e=this.futureState._root,n=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,n,t),jr(this.futureState.root),this.activateChildRoutes(e,n,t)}deactivateChildRoutes(t,e,n){let r=en(e);t.children.forEach(a=>{let o=a.value.outlet;this.deactivateRoutes(a,r[o],n),delete r[o]}),Object.values(r).forEach(a=>{this.deactivateRouteAndItsChildren(a,n)})}deactivateRoutes(t,e,n){let r=t.value,a=e?e.value:null;if(r===a)if(r.component){let o=n.getContext(r.outlet);o&&this.deactivateChildRoutes(t,e,o.children)}else this.deactivateChildRoutes(t,e,n);else a&&this.deactivateRouteAndItsChildren(e,n)}deactivateRouteAndItsChildren(t,e){t.value.component&&this.routeReuseStrategy.shouldDetach(t.value.snapshot)?this.detachAndStoreRouteSubtree(t,e):this.deactivateRouteAndOutlet(t,e)}detachAndStoreRouteSubtree(t,e){let n=e.getContext(t.value.outlet),r=n&&t.value.component?n.children:e,a=en(t);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);if(n&&n.outlet){let o=n.outlet.detach(),s=n.children.contexts;n.resetChildren(),this.routeReuseStrategy.store(t.value.snapshot,{componentRef:o,route:t,contexts:s})}}deactivateRouteAndOutlet(t,e){let n=e.getContext(t.value.outlet),r=n&&t.value.component?n.children:e,a=en(t);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);n&&(n.outlet&&(n.outlet.deactivate(),n.children.onOutletDeactivated()),n.attachRef=null,n.route=null),t.value._localInjector?.destroy()}activateChildRoutes(t,e,n){let r=en(e);t.children.forEach(a=>{this.activateRoutes(a,r[a.value.outlet],n),this.forwardEvent(new ji(a.value.snapshot))}),t.children.length&&this.forwardEvent(new Hi(t.value.snapshot))}activateRoutes(t,e,n){let r=t.value,a=e?e.value:null;if(jr(r),r===a)if(r.component){let o=n.getOrCreateContext(r.outlet);this.activateChildRoutes(t,e,o.children)}else this.activateChildRoutes(t,e,n);else if(r.component){let o=n.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),o.children.onOutletReAttached(s.contexts),o.attachRef=s.componentRef,o.route=s.route.value,o.outlet&&o.outlet.attach(s.componentRef,s.route.value),jr(s.route.value),this.activateChildRoutes(t,null,o.children)}else o.attachRef=null,o.route=r,o.outlet&&o.outlet.activateWith(r,o.injector),this.activateChildRoutes(t,null,o.children)}else this.activateChildRoutes(t,null,n)}};var Vi=class{path;route;constructor(t){this.path=t,this.route=this.path[this.path.length-1]}};var rn=class{component;route;constructor(t,e){this.component=t,this.route=e}};function od(i,t,e){let n=i._root;return Mn(n,t?t._root:null,e,[n.value])}function sd(i){let t=i.routeConfig?i.routeConfig.canActivateChild:null;return!t||t.length===0?null:{node:i,guards:t}}function un(i,t){let e=Symbol(),n=t.get(i,e);return n===e?typeof i==`function`&&!u_(i)?i:t.get(i):n}function Mn(i,t,e,n,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=en(t);return i.children.forEach(o=>{ld(o,a[o.value.outlet],e,n.concat([o.value]),r),delete a[o.value.outlet]}),Object.entries(a).forEach(([o,s])=>In(s,e.getContext(o),e,r)),r}function ld(i,t,e,n,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=i.value,o=t?t.value:null,s=e?e.getContext(i.value.outlet):null;if(o&&a.routeConfig===o.routeConfig){let l=dd(o,a,a.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new Vi(n)):(a.data=o.data,a._resolvedData=o._resolvedData),a.component?Mn(i,t,s?s.children:null,n,r):Mn(i,t,e,n,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new rn(s.outlet.component,o))}else o&&In(t,s,e,r),r.canActivateChecks.push(new Vi(n)),a.component?Mn(i,null,s?s.children:null,n,r):Mn(i,null,e,n,r);return r}function dd(i,t,e){if(typeof e==`function`)return Wc$1(t._environmentInjector,()=>e(i,t));switch(e){case`pathParamsChange`:return!Ft(i.url,t.url);case`pathParamsOrQueryParamsChange`:return!Ft(i.url,t.url)||!ut(i.queryParams,t.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!Zr(i,t)||!ut(i.queryParams,t.queryParams);default:return!Zr(i,t)}}function In(i,t,e,n){let r=en(i),a=i.value;Object.entries(r).forEach(([o,s])=>{a.component?t?In(s,t.children.getContext(o),t.children,n):In(s,null,null,n):In(s,e?e.getContext(o):null,e,n)}),a.component?t&&t.outlet&&t.outlet.isActivated?n.canDeactivateChecks.push(new rn(t.outlet.component,a)):n.canDeactivateChecks.push(new rn(null,a)):n.canDeactivateChecks.push(new rn(null,a))}function Fn(i){return typeof i==`function`}function cd(i){return typeof i==`boolean`}function ud(i){return i&&Fn(i.canLoad)}function pd(i){return i&&Fn(i.canActivate)}function md(i){return i&&Fn(i.canActivateChild)}function bd(i){return i&&Fn(i.canDeactivate)}function gd(i){return i&&Fn(i.canMatch)}function us(i){return i instanceof on$1||i?.name===`EmptyError`}var xi=Symbol(`INITIAL_VALUE`);function cn(){return Gg(i=>Wu$1(i.map(t=>t.pipe(cs$1(1),qg(e=>{if(e instanceof Pt)return Si$1(e);throw e}),Tc$1(xi)))).pipe(Dt$1(t=>{for(let e of t)if(e!==!0){if(e===xi)return xi;if(e===!1||hd(e))return e}return!0}),Eo$1(t=>t!==xi),cs$1(1)))}function hd(i){return It(i)||i instanceof Pt}function ps(i){return new te$1(t=>{if(i.aborted){t.next(),t.complete();return}let e=()=>{t.next(),t.complete()};return i.addEventListener(`abort`,e),()=>i.removeEventListener(`abort`,e)})}function ms(i){return Ko$1(ps(i))}function fd(i){return Zo$1(t=>{let{targetSnapshot:e,currentSnapshot:n,guards:{canActivateChecks:r$3,canDeactivateChecks:a}}=t;return a.length===0&&r$3.length===0?Si$1(s(r({},t),{guardsResult:!0})):vd(a,e,n).pipe(Zo$1(o=>o&&cd(o)?yd(e,r$3,i):Si$1(o)),Dt$1(o=>s(r({},t),{guardsResult:o})))})}function vd(i,t,e){return wo(i).pipe(Zo$1(n=>Nd(n.component,n.route,e,t)),e_(n=>n!==!0,!0))}function yd(i,t,e){return wo(t).pipe(XD(n=>is$1(Sd(n.route.parent,e),xd(n.route,e),_d(i,n.path),Cd(i,n.route))),e_(n=>n!==!0,!0))}function xd(i,t){return i!==null&&t&&t(new Fi(i)),Si$1(!0)}function Sd(i,t){return i!==null&&t&&t(new Bi(i)),Si$1(!0)}function Cd(i,t){let e=t.routeConfig?t.routeConfig.canActivate:null;if(!e||e.length===0)return Si$1(!0);let n=e.map(r=>KD(()=>{let a=t._environmentInjector,o=un(r,a);return Bn(pd(o)?o.canActivate(t,i):Wc$1(a,()=>o(t,i))).pipe(e_())}));return Si$1(n).pipe(cn())}function _d(i,t){let e=t[t.length-1],r=t.slice(0,t.length-1).reverse().map(a=>sd(a)).filter(a=>a!==null).map(a=>KD(()=>{let o=a.guards.map(s=>{let l=a.node._environmentInjector,u=un(s,l);return Bn(md(u)?u.canActivateChild(e,i):Wc$1(l,()=>u(e,i))).pipe(e_())});return Si$1(o).pipe(cn())}));return Si$1(r).pipe(cn())}function Nd(i,t,e,n){let r=t&&t.routeConfig?t.routeConfig.canDeactivate:null;if(!r||r.length===0)return Si$1(!0);let a=r.map(o=>{let s=t._environmentInjector,l=un(o,s);return la(()=>bd(l)?l.canDeactivate(i,t,e,n):Wc$1(s,()=>l(i,t,e,n))).pipe(e_())});return Si$1(a).pipe(cn())}function wd(i,t,e,n,r){let a=t.canLoad;if(a===void 0||a.length===0)return Si$1(!0);let o=a.map(s=>{let l=un(s,i),u=la(()=>ud(l)?l.canLoad(t,e):Wc$1(i,()=>l(t,e)));return r?u.pipe(ms(r)):u});return Si$1(o).pipe(cn(),bs(n))}function la(i){try{return Bn(i())}catch(t){return new te$1(e=>e.error(t))}}function bs(i){return yD(o_(t=>{if(typeof t!=`boolean`)throw Dn(i,t)}),Dt$1(t=>t===!0))}function Md(i,t,e,n,r,a){let o=t.canMatch;if(!o||o.length===0)return Si$1(!0);let s=o.map(l=>{let u=un(l,i);return la(()=>gd(u)?u.canMatch(t,e,r):Wc$1(i,()=>u(t,e,r))).pipe(ms(a))});return Si$1(s).pipe(cn(),bs(n))}var ct=class i extends Error{name=`NoMatch`;segmentGroup;constructor(t){super(),this.segmentGroup=t||null,Object.setPrototypeOf(this,i.prototype)}};var An=class i extends Error{urlTree;name=`AbsoluteRedirect`;constructor(t){super(),this.urlTree=t,Object.setPrototypeOf(this,i.prototype)}};function Td(i){throw new j$1(4e3,!1)}function Dd(i){throw ds(!1,Me.GuardRejected)}var Qr=class{urlSerializer;urlTree;constructor(t,e){this.urlSerializer=t,this.urlTree=e}async lineralizeSegments(t,e){let n=[],r=e.root;for(;;){if(n=n.concat(r.segments),r.numberOfChildren===0)return n;if(r.numberOfChildren>1||!r.children[j])throw Td(`${t.redirectTo}`);r=r.children[j]}}async applyRedirectCommands(t,e,n,r,a){let o=await Id(e,r,a);if(o instanceof Pe)throw new An(o);let s=this.applyRedirectCreateUrlTree(o,this.urlSerializer.parse(o),t,n);if(o[0]===`/`)throw new An(s);return s}applyRedirectCreateUrlTree(t,e,n,r){return new Pe(this.createSegmentGroup(t,e.root,n,r),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(t,e){let n={};return Object.entries(t).forEach(([r,a])=>{if(typeof a==`string`&&a[0]===`:`){let s=a.substring(1);n[r]=e[s]}else n[r]=a}),n}createSegmentGroup(t,e,n,r){let a=this.createSegments(t,e.segments,n,r),o=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{o[s]=this.createSegmentGroup(t,l,n,r)}),new te(a,o)}createSegments(t,e,n,r){return e.map(a=>a.path[0]===`:`?this.findPosParam(t,a,r):this.findOrReturn(a,n))}findPosParam(t,e,n){let r=n[e.path.substring(1)];if(!r)throw new j$1(4001,!1);return r}findOrReturn(t,e){let n=0;for(let r of e){if(r.path===t.path)return e.splice(n),r;n++}return t}};function Id(i,t,e){if(typeof i==`string`)return Promise.resolve(i);let n=i;return Ni(Bn(Wc$1(e,()=>n(t))))}function Rd(i,t){return i.providers&&!i._injector&&(i._injector=Ty(i.providers,t,`Route: ${i.path}`)),i._injector??t}function pt(i){return i.outlet||j}function Ed(i,t){let e=i.filter(n=>pt(n)===t);return e.push(...i.filter(n=>pt(n)!==t)),e}var Jr={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function gs(i){return{routeConfig:i.routeConfig,url:i.url,params:i.params,queryParams:i.queryParams,fragment:i.fragment,data:i.data,outlet:i.outlet,title:i.title,paramMap:i.paramMap,queryParamMap:i.queryParamMap}}function Pd(i,t,e,n,r$4,a,o){let s=hs(i,t,e);if(!s.matched)return Si$1(s);let l=gs(a(s));return n=Rd(t,n),Md(n,t,e,r$4,l,o).pipe(Dt$1(u=>u===!0?s:r({},Jr)))}function hs(i,t,e){if(t.path===``)return t.pathMatch===`full`&&(i.hasChildren()||e.length>0)?r({},Jr):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r$5=(t.matcher||zo)(e,i,t);if(!r$5)return r({},Jr);let a={};Object.entries(r$5.posParams??{}).forEach(([s,l])=>{a[s]=l.path});let o=r$5.consumed.length>0?r(r({},a),r$5.consumed[r$5.consumed.length-1].parameters):a;return{matched:!0,consumedSegments:r$5.consumed,remainingSegments:e.slice(r$5.consumed.length),parameters:o,positionalParamSegments:r$5.posParams??{}}}function Lo(i,t,e,n){return e.length>0&&Ld(i,e,n)?{segmentGroup:new te(t,kd(n,new te(e,i.children))),slicedSegments:[]}:e.length===0&&Ad(i,e,n)?{segmentGroup:new te(i.segments,Od(i,e,n,i.children)),slicedSegments:e}:{segmentGroup:new te(i.segments,i.children),slicedSegments:e}}function Od(i,t,e,n){let r$6={};for(let a of e)if($i(i,t,a)&&!n[pt(a)]){let o=new te([],{});r$6[pt(a)]=o}return r(r({},n),r$6)}function kd(i,t){let e={};e[j]=t;for(let n of i)if(n.path===``&&pt(n)!==j){let r=new te([],{});e[pt(n)]=r}return e}function Ld(i,t,e){return e.some(n=>$i(i,t,n)&&pt(n)!==j)}function Ad(i,t,e){return e.some(n=>$i(i,t,n))}function $i(i,t,e){return(i.hasChildren()||t.length>0)&&e.pathMatch===`full`?!1:e.path===``}function zd(i,t,e){return t.length===0&&!i.hasChildren()}var ea=class{};async function Bd(i,t,e,n,r,a,o,s){return new ta(i,t,e,n,r,o,a,s).recognize()}var Hd=31;var ta=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(t,e,n,r$7,a,o,s,l){this.injector=t,this.configLoader=e,this.rootComponentType=n,this.config=r$7,this.urlTree=a,this.paramsInheritanceStrategy=o,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new Qr(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(r({},this.urlTree.queryParams))}noMatchError(t){return new j$1(4002,`'${t.segmentGroup}'`)}async recognize(){let t=Lo(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:n}=await this.match(t),a=new Pn(``,new Ee(n,e)),o=Yo(n,[],this.urlTree.queryParams,this.urlTree.fragment);return o.queryParams=this.urlTree.queryParams,a.url=this.urlSerializer.serialize(o),{state:a,tree:o}}async match(t){let e=new an([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),j,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,t,j,e),rootSnapshot:e}}catch(n){if(n instanceof An)return this.absoluteRedirectCount++,this.absoluteRedirectCount>Hd&&(this.allowRedirects=!1),this.urlTree=n.urlTree,this.queryParams=Object.freeze(r({},this.urlTree.queryParams)),this.match(n.urlTree.root);throw n instanceof ct?this.noMatchError(n):n}}async processSegmentGroup(t,e,n,r,a){if(n.segments.length===0&&n.hasChildren())return this.processChildren(t,e,n,a);let o=await this.processSegment(t,e,n,n.segments,r,!0,a);return o instanceof Ee?[o]:[]}async processChildren(t,e,n,r){let a=[];for(let l of Object.keys(n.children))l===`primary`?a.unshift(l):a.push(l);let o=[];for(let l of a){let u=n.children[l],p=Ed(e,l),v=await this.processSegment(t,p,u,u.segments,l,!0,r);v instanceof Ee&&o.push(v)}let s=fs(o);return Fd(s),s}async processSegment(t,e,n,r,a,o,s){for(let l of e)try{return await this.processSegmentAgainstRoute(l._injector??t,e,l,n,r,a,o,s)}catch(u){if(u instanceof ct||us(u))continue;throw u}if(zd(n,r))return new ea;throw new ct(n)}async processSegmentAgainstRoute(t,e,n,r,a,o,s,l){if(pt(n)!==o&&(o===j||!$i(r,a,n)||!n.children?.length&&!n.loadChildren||a.length===0&&!r.hasChildren()))throw new ct(r);if(n.redirectTo===void 0)return this.matchSegmentAgainstRoute(t,r,n,a,o,l);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(t,r,e,n,a,o,l);throw new ct(r)}async expandSegmentAgainstRouteUsingRedirect(t,e,n,r,a,o,s){let{matched:l,parameters:u,consumedSegments:p,positionalParamSegments:v,remainingSegments:f}=hs(e,r,a);if(!l)throw new ct(e);let T=this.createSnapshot(t,r,a,u,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let O=await this.applyRedirects.applyRedirectCommands(p,r.redirectTo,v,gs(T),t),P=await this.applyRedirects.lineralizeSegments(r,O);return this.processSegment(t,n,e,P.concat(f),o,!1,s)}createSnapshot(t,e,n,r,a){let o=new an(n,r,this.queryParams,this.urlTree.fragment,Ud(e),pt(e),e.component??e._loadedComponent??null,e,$d(e),t),s=ia(o,a,this.paramsInheritanceStrategy);return o.params=s.params,o.data=s.data,o}async matchSegmentAgainstRoute(t,e,n,r,a,o){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=me=>this.createSnapshot(t,n,me.consumedSegments,me.parameters,o),l=await Ni(Pd(e,n,r,t,this.urlSerializer,s,this.abortSignal));if(n.path===`**`&&(e.children={}),!l?.matched)throw new ct(e);t=n._injector??t;let{routes:u}=await this.getChildConfig(t,n,r),p=n._loadedInjector??t,{parameters:v,consumedSegments:f,remainingSegments:T}=l,O=this.createSnapshot(t,n,f,v,o),P=pt(n)===a,{segmentGroup:G,slicedSegments:z}=P?Lo(e,f,T,u):{segmentGroup:e,slicedSegments:T};if(P&&z.length===0&&G.hasChildren())return new Ee(O,await this.processChildren(p,u,G,O));if(P&&u.length===0&&z.length===0)return new Ee(O,[]);let oe=await this.processSegment(p,u,G,z,P?j:a,!0,O);if(!P&&!(oe instanceof Ee))throw new ct(e);return new Ee(O,oe instanceof Ee?[oe]:[])}async getChildConfig(t,e,n){if(e.children)return{routes:e.children,injector:t};if(e.loadChildren){if(e._loadedRoutes!==void 0){let a=e._loadedNgModuleFactory;return a&&!e._loadedInjector&&(e._loadedInjector=a.create(t).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Ni(wd(t,e,n,this.urlSerializer,this.abortSignal))){let a=await this.configLoader.loadChildren(t,e);return e._loadedRoutes=a.routes,e._loadedInjector=a.injector,e._loadedNgModuleFactory=a.factory,a}throw Dd(e)}return{routes:[],injector:t}}};function Fd(i){i.sort((t,e)=>t.value.outlet===j?-1:e.value.outlet===j?1:t.value.outlet.localeCompare(e.value.outlet))}function jd(i){let t=i.value.routeConfig;return t&&t.path===``}function fs(i){let t=[],e=/* @__PURE__ */ new Set;for(let r of i){if(!jd(r)){t.push(r);continue}let a=t.find(o=>r.value.routeConfig===o.value.routeConfig);a!==void 0?(a.children.push(...r.children),e.add(a)):t.push(r)}for(let r of e){let a=fs(r.children);t.push(new Ee(r.value,a))}let n=t.filter(r=>!e.has(r));return Vd(n),n}function Vd(i){let t=Object.create(null);i.forEach(e=>{let n=t[e.value.outlet];if(n){n.url.map(o=>o.toString()).join(`/`);e.value.url.map(o=>o.toString()).join(`/`);throw new j$1(4006,!1)}t[e.value.outlet]=e.value})}function Ud(i){return i.data||{}}function $d(i){return i.resolve||{}}function Wd(i,t,e,n,r$8,a,o){return Zo$1(async s$1=>{let{state:l,tree:u}=await Bd(i,t,e,n,s$1.extractedUrl,r$8,a,o);return s(r({},s$1),{targetSnapshot:l,urlAfterRedirects:u})})}function qd(i){return Zo$1(t=>{let{targetSnapshot:e,guards:{canActivateChecks:n}}=t;if(!n.length)return Si$1(t);let r=new Set(n.map(s=>s.route)),a=/* @__PURE__ */ new Set;for(let s of r)if(!a.has(s))for(let l of vs(s))a.add(l);let o=0;return wo(a).pipe(XD(s=>r.has(s)?Gd(s,e,i):(s.data=ia(s,s.parent,i).resolve,Si$1(void 0))),o_(()=>o++),t_(1),Zo$1(s=>o===a.size?Si$1(t):Di$1))})}function vs(i){return[i,...i.children.map(e=>vs(e)).flat()]}function Gd(i,t,e){let n=i.routeConfig,r$9=i._resolve;return n?.title!==void 0&&!rs(n)&&(r$9[zn]=n.title),KD(()=>(i.data=ia(i,i.parent,e).resolve,Kd(r$9,i,t).pipe(Dt$1(a=>(i._resolvedData=a,i.data=r(r({},i.data),a),null)))))}function Kd(i,t,e){let n=Ur(i);if(n.length===0)return Si$1({});let r={};return wo(n).pipe(Zo$1(a=>Zd(i[a],t,e).pipe(e_(),o_(o=>{if(o instanceof Pt)throw Dn(new xt,o);r[a]=o}))),t_(1),Dt$1(()=>r),qg(a=>us(a)?Di$1:zD(a)))}function Zd(i,t,e){let n=t._environmentInjector,r=un(i,n);return Bn(r.resolve?r.resolve(t,e):Wc$1(n,()=>r(t,e)))}var da=new T(``);function na(i){return Gg(t=>{let e=i(t);return e?wo(e).pipe(Dt$1(()=>t)):Si$1(t)})}var ca=(()=>{class i{buildTitle(e){let n,r=e.root;for(;r!==void 0;)n=this.getResolvedTitleForRoute(r)??n,r=r.children.find(a=>a.outlet===j);return n}getResolvedTitleForRoute(e){return e.data[zn]}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:()=>b(ys)})}return i})();var ys=(()=>{class i extends ca{title;constructor(e){super(),this.title=e}updateTitle(e){let n=this.buildTitle(e);n!==void 0&&this.title.setTitle(n)}static ɵfac=function(n){return new(n||i)(ae(BU))};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var kt=new T(``,{factory:()=>({})});var Ut=new T(``);var Wi=(()=>{class i{componentLoaders=/* @__PURE__ */ new WeakMap;childrenLoaders=/* @__PURE__ */ new WeakMap;onLoadStartListener;onLoadEndListener;compiler=b(tA);async loadComponent(e,n){if(this.componentLoaders.get(n))return this.componentLoaders.get(n);if(n._loadedComponent)return Promise.resolve(n._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(n);let r=(async()=>{try{let a=await Ho(Wc$1(e,()=>n.loadComponent())),o=await Ss(Zq(a));return this.onLoadEndListener&&this.onLoadEndListener(n),n._loadedComponent=o,o}finally{this.componentLoaders.delete(n)}})();return this.componentLoaders.set(n,r),r}loadChildren(e,n){if(this.childrenLoaders.get(n))return this.childrenLoaders.get(n);if(n._loadedRoutes)return Promise.resolve({routes:n._loadedRoutes,injector:n._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(n);let r=(async()=>{try{let a=await xs(n,this.compiler,e,this.onLoadEndListener);return n._loadedRoutes=a.routes,n._loadedInjector=a.injector,n._loadedNgModuleFactory=a.factory,a}finally{this.childrenLoaders.delete(n)}})();return this.childrenLoaders.set(n,r),r}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();async function xs(i,t,e,n){let r=await Ho(Wc$1(e,()=>i.loadChildren())),a=await Ss(Zq(r)),o;a instanceof My||Array.isArray(a)?o=a:o=await t.compileModuleAsync(a),n&&n(i);let s,l,p;return Array.isArray(o)?l=o:(s=o.create(e).injector,p=o,l=s.get(Ut,[],{optional:!0,self:!0}).flat()),{routes:l.map(sa),injector:s,factory:p}}async function Ss(i){return i}var qi=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:()=>b(Xd)})}return i})();var Xd=(()=>{class i{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,n){return e}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();var ua=new T(``);var pa=new T(``);function Cs(i,t,e,n){let r=i.get(pa),a=i.get(q);if(n){r.skipNextTransition=!1;return}if(!a.startViewTransition||r.skipNextTransition)return r.skipNextTransition=!1,new Promise(p=>setTimeout(p));let o,s=new Promise(p=>{o=p}),l=a.startViewTransition(()=>(o(),Yd(i)));l.updateCallbackDone.catch(p=>{}),l.ready.catch(p=>{}),l.finished.catch(p=>{});let{onViewTransitionCreated:u}=r;return u&&Wc$1(i,()=>u({transition:l,from:t,to:e})),s}function Yd(i){return new Promise(t=>{Kt({read:()=>setTimeout(t)},{injector:i})})}var Qd=()=>{};var ma=new T(``);var Gi=(()=>{class i{currentNavigation=G(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=G(null);events=new ge;transitionAbortWithErrorSubject=new ge;configLoader=b(Wi);environmentInjector=b(ft);destroyRef=b(he);urlSerializer=b(Ot);rootContexts=b(Rt);location=b(bd$1);inputBindingEnabled=b(Hn,{optional:!0})!==null;titleStrategy=b(ca);options=b(kt,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||ed;urlHandlingStrategy=b(qi);createViewTransition=b(ua,{optional:!0});navigationErrorHandler=b(ma,{optional:!0});routerResourcesFeature=b(da,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Si$1(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new Ai(r)),n=r=>this.events.next(new zi(r));this.configLoader.onLoadEndListener=n,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let n=++this.navigationId;pe(()=>{this.transitions?.next(s(r({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:n,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new tn$1(null),this.transitions.pipe(Eo$1(n=>n!==null),Gg(n=>{let r$10=!0,a=!1,o=new AbortController,s$2=()=>!a&&this.currentTransition?.id===n.id;return Si$1(n).pipe(Gg(l=>{if(this.navigationId>n.id)return this.cancelNavigationTransition(n,``,Me.SupersededByNewNavigation),Di$1;this.currentTransition=n;let u=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl==`string`?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:u?s(r({},u),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let p=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),v=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!p&&v!==`reload`)return this.events.next(new bt(l.id,this.urlSerializer.serialize(l.rawUrl),``,on.IgnoredSameUrlNavigation)),l.resolve(!1),Di$1;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return Si$1(l).pipe(Gg(f=>(this.events.next(new Et(f.id,this.urlSerializer.serialize(f.extractedUrl),f.source,f.restoredState)),f.id!==this.navigationId?Di$1:Promise.resolve(f))),Wd(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),o_(f=>{n.targetSnapshot=f.targetSnapshot,n.urlAfterRedirects=f.urlAfterRedirects,this.currentNavigation.update(T=>(T.finalUrl=f.urlAfterRedirects,T)),this.events.next(new kn)}),Gg(f=>wo(n.routesRecognizeHandler.deferredHandle??Si$1(void 0)).pipe(Dt$1(()=>f))),o_(()=>{let f=new On(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(f)}));if(p&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:f,extractedUrl:T,source:O,restoredState:P,extras:G}=l,z=new Et(f,this.urlSerializer.serialize(T),O,P);this.events.next(z);let oe=ns(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=n=s(r({},l),{targetSnapshot:oe,urlAfterRedirects:T,extras:s(r({},G),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(me=>(me.finalUrl=T,me)),Si$1(n)}else return this.events.next(new bt(l.id,this.urlSerializer.serialize(l.extractedUrl),``,on.IgnoredByUrlHandlingStrategy)),l.resolve(!1),Di$1}),Dt$1(l=>{let u=new Pi(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(u),this.currentTransition=n=s(r({},l),{guards:od(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),n}),fd(l=>this.events.next(l)),Gg(l=>{if(n.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!=`boolean`)throw Dn(this.urlSerializer,l.guardsResult);let u=new Oi(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(u),!s$2())return Di$1;if(!l.guardsResult)return this.cancelNavigationTransition(l,``,Me.GuardRejected),Di$1;if(l.guards.canActivateChecks.length===0)return Si$1(l);let p=new ki(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(p),!s$2())return Di$1;let v=!1;return Si$1(l).pipe(qd(this.paramsInheritanceStrategy),o_({next:()=>{v=!0;let f=new Li(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(f)},complete:()=>{v||this.cancelNavigationTransition(l,``,Me.NoDataFromResolver)}}))}),na(l=>{let u=v=>{let f=[];if(v.routeConfig?._loadedComponent)v.component=v.routeConfig?._loadedComponent;else if(v.routeConfig?.loadComponent){let T=v._environmentInjector;f.push(this.configLoader.loadComponent(T,v.routeConfig).then(O=>{v.component=O}))}for(let T of v.children)f.push(...u(T));return f},p=u(l.targetSnapshot.root);return p.length===0?Si$1(l):wo(Promise.all(p).then(()=>l))}),Gg(l=>{let{newlyCreatedRoutes:u,state:p}=nd(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=n=l=s(r({},l),{targetRouterState:p,newlyCreatedRoutes:u}),this.currentNavigation.update(v=>(v.targetRouterState=p,v)),Si$1(l)}),this.routerResourcesFeature?.setupAndRunResources(o.signal)??(l=>l),na(()=>this.afterPreactivation()),Gg(()=>{let{currentSnapshot:l,targetSnapshot:u}=n,p=this.createViewTransition?.(this.environmentInjector,l.root,u.root,n.hasUAVisualTransition);return p?wo(p).pipe(Dt$1(()=>n)):Si$1(n)}),cs$1(1),Gg(l=>{r$10=!1,this.events.next(new ln);let u=n.beforeActivateHandler.deferredHandle;return u?wo(u.then(()=>l)):Si$1(l)}),o_(l=>{new Yr(e.routeReuseStrategy,n.targetRouterState,n.currentRouterState,u=>this.events.next(u),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s$2()&&(_s(l.targetRouterState),a=!0,this.currentNavigation.update(u=>(u.abort=Qd,u)),this.lastSuccessfulNavigation.set(pe(this.currentNavigation)),this.events.next(new Qe(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),Ko$1(ps(o.signal).pipe(Eo$1(()=>!a&&r$10),o_(()=>{this.cancelNavigationTransition(n,o.signal.reason+``,Me.Aborted)}))),o_({complete:()=>{a=!0}}),Ko$1(this.transitionAbortWithErrorSubject.pipe(o_(l=>{throw l}))),$g(()=>{o.abort(),a||this.cancelNavigationTransition(n,``,Me.SupersededByNewNavigation),this.currentTransition?.id===n.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),qg(l=>{if(a=!0,Ao(n),this.destroyed)return n.resolve(!1),Di$1;if(l instanceof Pt&&(l=Dn(this.urlSerializer,l)),cs(l))this.events.next(new Ye(n.id,this.urlSerializer.serialize(n.extractedUrl),l.message,l.cancellationCode)),ad(l)?this.events.next(new dn(l.url,l.navigationBehaviorOptions)):n.resolve(!1);else{let u=new Vt(n.id,this.urlSerializer.serialize(n.extractedUrl),l,n.targetSnapshot??void 0);try{let p=Wc$1(this.environmentInjector,()=>this.navigationErrorHandler?.(u));if(p instanceof Pt){let{message:v,cancellationCode:f}=Dn(this.urlSerializer,p);this.events.next(new Ye(n.id,this.urlSerializer.serialize(n.extractedUrl),v,f)),this.events.next(new dn(p.redirectTo,p.navigationBehaviorOptions))}else throw this.events.next(u),l}catch(p){this.options.resolveNavigationPromiseOnError?n.resolve(!1):n.reject(p)}}return Di$1}))}))}cancelNavigationTransition(e,n,r){Ao(e);let a=new Ye(e.id,this.urlSerializer.serialize(e.extractedUrl),n,r);this.events.next(a),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),n=pe(this.currentNavigation),r=n?.targetBrowserUrl??n?.extractedUrl;return e.toString()!==r?.toString()&&!n?.extras.skipLocationChange}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();function Jd(i){return i!==nn}function Ao(i){for(let t of i.newlyCreatedRoutes??[])t._localInjector?.destroy(),t._localInjector=void 0;_s(i.targetRouterState)}function _s(i){if(!i)return;let t=e=>{e.value.pending?.set(!1),e.children.forEach(t)};t(i._root)}var Ns=new T(``);var ws=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:()=>b(ec)})}return i})();var Ui=class{shouldDetach(t){return!1}store(t,e){}shouldAttach(t){return!1}retrieve(t){return null}shouldReuseRoute(t,e){return t.routeConfig===e.routeConfig}shouldDestroyInjector(t){return!0}};var ec=(()=>{class i extends Ui{static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();var Ki=(()=>{class i{urlSerializer=b(Ot);options=b(kt,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=b(bd$1);urlHandlingStrategy=b(qi);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new Pe;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:n,targetBrowserUrl:r}){let a=e!==void 0?this.urlHandlingStrategy.merge(e,n):n,o=r??a;return o instanceof Pe?this.urlSerializer.serialize(o):o}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:n,initialUrl:r}){n&&e?(this.currentUrlTree=n,this.rawUrlTree=this.urlHandlingStrategy.merge(n,r),this.routerState=e):this.rawUrlTree=r}routerState=ns(null,b(ft));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:()=>b(tc)})}return i})();var tc=(()=>{class i extends Ki{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(n=>{n.type===`popstate`&&setTimeout(()=>{e(n.url,n.state,`popstate`,{replaceUrl:!0},n.hasUAVisualTransition)})})}handleRouterEvent(e,n){e instanceof Et?this.updateStateMemento():e instanceof bt?this.commitTransition(n):e instanceof On?this.urlUpdateStrategy===`eager`&&(n.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof ln?(this.commitTransition(n),this.urlUpdateStrategy===`deferred`&&!n.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof Ye?ss(e)?e.code===Me.Redirect&&this.routerState===n.targetRouterState&&this.resetInternalState(n):this.restoreHistory(n):e instanceof Vt?this.restoreHistory(n,!0):e instanceof Qe&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,n){let{extras:r$11,id:a}=n,{replaceUrl:o,state:s}=r$11;if(this.location.isCurrentPathEqualTo(e)||o){let l=this.browserPageId,u=r(r({},s),this.generateNgRouterState(a,l,n));this.location.replaceState(e,``,u)}else{let l=r(r({},s),this.generateNgRouterState(a,this.browserPageId+1,n));this.location.go(e,``,l)}}restoreHistory(e,n=!1){if(this.canceledNavigationResolution===`computed`){let r=this.browserPageId,a=this.currentPageId-r;a!==0?this.location.historyGo(a):this.getCurrentUrlTree()===e.finalUrl&&a===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(n&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,n,r$12){return this.canceledNavigationResolution===`computed`?r({navigationId:e,ɵrouterPageId:n},this.routerUrlState(r$12)):r({navigationId:e},this.routerUrlState(r$12))}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();function Zi(i,t){i.events.pipe(Eo$1(e=>e instanceof Qe||e instanceof Ye||e instanceof Vt||e instanceof bt),Dt$1(e=>e instanceof Qe||e instanceof bt?0:(e instanceof Ye?e.code===Me.Redirect||e.code===Me.SupersededByNewNavigation:!1)?2:1),Eo$1(e=>e!==2),cs$1(1)).subscribe(()=>{t()})}var gt=(()=>{class i{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=b(Py);stateManager=b(Ki);options=b(kt,{optional:!0})||{};pendingTasks=b(Dn$1);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=b(Gi);urlSerializer=b(Ot);location=b(bd$1);urlHandlingStrategy=b(qi);injector=b(ft);_events=new ge;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=b(ws);injectorCleanup=b(Ns,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=b(Ut,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!b(Hn,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new Te;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(n=>{try{let r$13=this.navigationTransitions.currentTransition,a=pe(this.navigationTransitions.currentNavigation);if(r$13!==null&&a!==null){if(this.stateManager.handleRouterEvent(n,a),n instanceof Ye&&n.code!==Me.Redirect&&n.code!==Me.SupersededByNewNavigation)this.navigated=!0;else if(n instanceof Qe)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(n instanceof dn){let o=n.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(n.url,r$13.currentRawUrl),l=r({scroll:r$13.extras.scroll,browserUrl:r$13.extras.browserUrl,info:r$13.extras.info,skipLocationChange:r$13.extras.skipLocationChange,replaceUrl:r$13.extras.replaceUrl||this.urlUpdateStrategy===`eager`||Jd(r$13.source)},o);this.scheduleNavigation(s,nn,null,l,r$13.hasUAVisualTransition,{resolve:r$13.resolve,reject:r$13.reject,promise:r$13.promise})}}td(n)&&this._events.next(n)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),nn,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,n,r,a,o)=>{this.navigateToSyncWithBrowser(e,r,n,a,o)})}navigateToSyncWithBrowser(e,n,r$14,a,o){let s$3=r$14?.navigationId?r$14:null,l=r$14?.ɵrouterUrl??e;if(r$14?.ɵrouterUrl&&(a=s(r({},a),{browserUrl:e})),r$14){let p=r({},r$14);delete p.navigationId,delete p.ɵrouterPageId,delete p.ɵrouterUrl,Object.keys(p).length!==0&&(a.state=p)}let u=this.parseUrl(l);this.scheduleNavigation(u,n,s$3,a,o).catch(p=>{this.disposed||this.injector.get(lr$1)(p)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return pe(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(sa),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,n={}){let{relativeTo:r$15,queryParams:a,fragment:o,queryParamsHandling:s,preserveFragment:l}=n,u=l?this.currentUrlTree.fragment:o,p=null;switch(s??this.options.defaultQueryParamsHandling){case`merge`:p=r(r({},this.currentUrlTree.queryParams),a);break;case`preserve`:p=this.currentUrlTree.queryParams;break;default:p=a||null}let v;try{v=Qo(r$15?r$15.snapshot:this.routerState.snapshot.root)}catch{(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),v=this.currentUrlTree.root}return Jo(v,e,p,u??null,this.urlSerializer)}navigateByUrl(e,n={skipLocationChange:!1}){let r=It(e)?e:this.parseUrl(e),a=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(a,nn,null,n)}navigate(e,n={skipLocationChange:!1}){return nc(e),this.navigateByUrl(this.createUrlTree(e,n),n)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Io(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,n){let r$16;if(n===!0?r$16=r({},jo):n===!1?r$16=r({},wi):r$16=r(r({},wi),n),It(e))return Mi(this.currentUrlTree,e,r$16);let a=this.parseUrl(e);return Mi(this.currentUrlTree,a,r$16)}scheduleNavigation(e,n,r,a,o,s){if(this.disposed)return Promise.resolve(!1);let l,u,p;s?(l=s.resolve,u=s.reject,p=s.promise):p=new Promise((f,T)=>{l=f,u=T});let v=this.pendingTasks.add();return Zi(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(v))}),this.navigationTransitions.handleNavigationRequest({source:n,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:a,hasUAVisualTransition:o,resolve:l,reject:u,promise:p,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),p.catch(Promise.reject.bind(Promise))}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();function nc(i){for(let t=0;t<i.length;t++)if(i[t]==null)throw new j$1(4008,!1)}var ic=(()=>{class i{router=b(gt);stateManager=b(Ki);fragment=G(``);queryParams=G({});path=G(``);serializer=b(Ot);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof Qe&&this.updateState()})}updateState(){let{fragment:e,root:n,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new Pe(n)))}static ɵfac=function(n){return new(n||i)};static ɵprov=re({token:i,factory:i.ɵfac})}return i})();var Xi=(()=>{class i{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=b(new Ck(`href`),{optional:!0});reactiveHref=ld$1(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=n=>n===`preserve`||n===`merge`;return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return pe(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return pe(this._target)}_target=G(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return pe(this._queryParams)}_queryParams=G(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return pe(this._fragment)}_fragment=G(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return pe(this._queryParamsHandling)}_queryParamsHandling=G(void 0);set state(e){this._state.set(e)}get state(){return pe(this._state)}_state=G(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return pe(this._info)}_info=G(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return pe(this._relativeTo)}_relativeTo=G(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return pe(this._preserveFragment)}_preserveFragment=G(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return pe(this._skipLocationChange)}_skipLocationChange=G(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return pe(this._replaceUrl)}_replaceUrl=G(!1);browserUrl=ne(void 0);isAnchorElement;onChanges=new ge;applicationErrorHandler=b(lr$1);options=b(kt,{optional:!0});reactiveRouterState=b(ic);constructor(e,n,r,a,o,s){this.router=e,this.route=n,this.tabIndexAttribute=r,this.renderer=a,this.el=o,this.locationStrategy=s;let l=o.nativeElement.tagName?.toLowerCase();this.isAnchorElement=l===`a`||l===`area`||!!(typeof customElements==`object`&&customElements.get(l)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=G(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(It(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,n,r$17,a,o){let s=this.urlTree;if(s===null||this.isAnchorElement&&(e!==0||n||r$17||a||o||typeof this.target==`string`&&this.target!=`_self`))return!0;let l=this.browserUrl(),u=r({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},l!==void 0&&{browserUrl:l});return this.router.navigateByUrl(s,u)?.catch(p=>{this.applicationErrorHandler(p)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,n){let r=this.renderer,a=this.el.nativeElement;n!==null?r.setAttribute(a,e,n):r.removeAttribute(a,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:It(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return pe(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(n){return new(n||i)(ee(gt),ee(mt),am$1(`tabindex`),ee(It$1),ee(ye),ee(qs$1))};static ɵdir=me({type:i,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(n,r){n&1&&bo(`click`,function(o){return r.onClick(o.button,o.ctrlKey,o.shiftKey,o.altKey,o.metaKey)}),n&2&&br(`href`,r.reactiveHref(),cI)(`target`,r._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,Ge],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,Ge],replaceUrl:[2,`replaceUrl`,`replaceUrl`,Ge],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[Mt]})}return i})();var jn=class{};var Ms=(()=>{class i{router;injector;preloadingStrategy;loader;subscription;constructor(e,n,r,a){this.router=e,this.injector=n,this.preloadingStrategy=r,this.loader=a}setUpPreloading(){this.subscription=this.router.events.pipe(Eo$1(e=>e instanceof Qe),XD(()=>this.preload())).subscribe(()=>{})}preload(){return this.processRoutes(this.injector,this.router.config)}ngOnDestroy(){this.subscription?.unsubscribe()}processRoutes(e,n){let r=[];for(let a of n){a.providers&&!a._injector&&(a._injector=Ty(a.providers,e,``));let o=a._injector??e;a._loadedNgModuleFactory&&!a._loadedInjector&&(a._loadedInjector=a._loadedNgModuleFactory.create(o).injector);let s=a._loadedInjector??o;(a.loadChildren&&!a._loadedRoutes&&a.canLoad===void 0||a.loadComponent&&!a._loadedComponent)&&r.push(this.preloadConfig(o,a)),(a.children||a._loadedRoutes)&&r.push(this.processRoutes(s,a.children??a._loadedRoutes))}return wo(r).pipe(Yu$1())}preloadConfig(e,n){return this.preloadingStrategy.preload(n,()=>{if(e.destroyed)return Si$1(null);let r;n.loadChildren&&n.canLoad===void 0?r=wo(this.loader.loadChildren(e,n)):r=Si$1(null);let a=r.pipe(Zo$1(o=>o===null?Si$1(void 0):(n._loadedRoutes=o.routes,n._loadedInjector=o.injector,n._loadedNgModuleFactory=o.factory,this.processRoutes(o.injector??e,o.routes))));if(n.loadComponent&&!n._loadedComponent){let o=this.loader.loadComponent(e,n);return wo([a,o]).pipe(Yu$1())}else return a})}static ɵfac=function(n){return new(n||i)(ae(gt),ae(ft),ae(jn),ae(Wi))};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var ga=new T(``);var Ts=(()=>{class i{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=nn;restoredId=0;store={};isHydrating=b(IS,{optional:!0})??!1;urlSerializer=b(Ot);zone=b(de);viewportScroller=b(Y6);transitions=b(Gi);constructor(e){this.options=e,this.options.scrollPositionRestoration||=`disabled`,this.options.anchorScrolling||=`disabled`,this.isHydrating&&b(mo).whenStable().then(()=>{this.isHydrating=!1})}init(){this.options.scrollPositionRestoration!==`disabled`&&this.viewportScroller.setHistoryScrollRestoration(`manual`),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents()}createScrollEvents(){return this.transitions.events.subscribe(e=>{e instanceof Et?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=e.navigationTrigger,this.restoredId=e.restoredState?e.restoredState.navigationId:0):e instanceof Qe?(this.lastId=e.id,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.urlAfterRedirects).fragment)):e instanceof bt&&e.code===on.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.url).fragment))})}consumeScrollEvents(){return this.transitions.events.subscribe(e=>{if(!(e instanceof sn)||e.scrollBehavior===`manual`)return;let n={behavior:`instant`};e.position?this.options.scrollPositionRestoration===`top`?this.viewportScroller.scrollToPosition([0,0],n):this.options.scrollPositionRestoration===`enabled`&&this.viewportScroller.scrollToPosition(e.position,n):e.anchor&&this.options.anchorScrolling===`enabled`?this.viewportScroller.scrollToAnchor(e.anchor):this.options.scrollPositionRestoration!==`disabled`&&this.viewportScroller.scrollToPosition([0,0])})}scheduleScrollEvent(e,n){if(this.isHydrating)return;let r=pe(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(async()=>{await new Promise(a=>{setTimeout(a),typeof requestAnimationFrame<`u`&&requestAnimationFrame(a)}),this.zone.run(()=>{this.transitions.events.next(new sn(e,this.lastSource===`popstate`?this.store[this.restoredId]:null,n,r))})})}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe()}static ɵfac=function(n){$M()};static ɵprov=z({token:i,factory:i.ɵfac})}return i})();function rc(i,...t){return Ar([{provide:Ut,multi:!0,useValue:i},{provide:mt,useFactory:Ds},{provide:Wm,multi:!0,useFactory:Is},t.map(e=>e.ɵproviders)])}function Ds(){return b(gt).routerState.root}function pn(i,t){return{ɵkind:i,ɵproviders:t}}function ac(i={}){return pn(4,[{provide:ga,useFactory:()=>new Ts(i)}])}function Is(){let i=b(le);return t=>{let e=i.get(mo);if(t!==e.components[0])return;let n=i.get(gt),r=i.get(Rs);i.get(ha)===1&&n.initialNavigation(),i.get(Os,null,{optional:!0})?.setUpPreloading(),i.get(ga,null,{optional:!0})?.init(),n.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var Rs=new T(``,{factory:()=>new ge});var ha=new T(``,{factory:()=>1});function Es(){return pn(2,[{provide:h0,useValue:!0},{provide:ha,useValue:0},NT(()=>{let t=b(le);return t.get(zA,Promise.resolve()).then(()=>new Promise(n=>{let r=t.get(gt),a=t.get(Rs);Zi(r,()=>{n(!0)}),t.get(Gi).afterPreactivation=()=>(n(!0),a.closed?Si$1(void 0):a),r.initialNavigation()}))})])}function Ps(){return pn(3,[NT(()=>{b(gt).setUpLocationChangeListener()}),{provide:ha,useValue:2}])}var Os=new T(``);function ks(i){return pn(0,[{provide:Os,useExisting:Ms},{provide:jn,useExisting:i}])}function Ls(i={}){return pn(8,[{provide:Hn,useFactory:()=>new os(i,b(da,{optional:!0}))}])}function As(i){Zt(`NgRouterViewTransitions`);return pn(9,[{provide:ua,useValue:Cs},{provide:pa,useValue:r({skipNextTransition:!!i?.skipInitialTransition},i)}])}var zs=[bd$1,{provide:Ot,useClass:xt},gt,Rt,{provide:mt,useFactory:Ds},Wi];var oc=(()=>{class i{constructor(){}static forRoot(e,n){return{ngModule:i,providers:[zs,[],{provide:Ut,multi:!0,useValue:e},[],n?.errorHandler?{provide:ma,useValue:n.errorHandler}:[],{provide:kt,useValue:n||{}},n?.useHash?lc():dc(),sc(),n?.preloadingStrategy?ks(n.preloadingStrategy).ɵproviders:[],n?.initialNavigation?cc(n):[],n?.bindToComponentInputs?Ls(typeof n.bindToComponentInputs==`object`?n.bindToComponentInputs:{}).ɵproviders:[],n?.enableViewTransitions?As().ɵproviders:[],uc()]}}static forChild(e){return{ngModule:i,providers:[{provide:Ut,multi:!0,useValue:e}]}}static ɵfac=function(n){return new(n||i)};static ɵmod=et({type:i});static ɵinj=We({})}return i})();function sc(){return{provide:ga,useFactory:()=>{let i=b(Y6),t=b(kt);return t.scrollOffset&&i.setOffset(t.scrollOffset),new Ts(t)}}}function lc(){return{provide:qs$1,useClass:WA}}function dc(){return{provide:qs$1,useClass:qk}}function cc(i){return[i.initialNavigation===`disabled`?Ps().ɵproviders:[],i.initialNavigation===`enabledBlocking`?Es().ɵproviders:[]]}var ba=new T(``);function uc(){return[{provide:ba,useFactory:Is},{provide:Wm,multi:!0,useExisting:ba}]}var Lt=class i{i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);resolvedLabel=W(()=>PJ(this.label(),this.i18n));size=ne(20);decorative=ne(!1);label=ne(`Loading`);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-loading-spinner`]],hostVars:7,hostBindings:function(e,n){e&2&&(br(`role`,n.decorative()?null:`status`)(`aria-label`,n.decorative()?null:n.resolvedLabel())(`aria-hidden`,n.decorative()?`true`:null),ya$1(`--%NS%bx-spinner-size`,n.size()+`px`),Xt(`is-reduced-motion`,n.bxA11yService.isReducedMotion()))},inputs:{size:[1,`size`],decorative:[1,`decorative`],label:[1,`label`]},decls:1,vars:0,consts:[[1,`bx-spinner-ring`]],template:function(e,n){e&1&&Xm(0,`span`,0)},styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  flex: 0 0 auto;
  inline-size: var(--%NS%bx-spinner-size, 20px);
  block-size: var(--%NS%bx-spinner-size, 20px);
  color: var(--%NS%bx-spinner-color, currentColor);
  vertical-align: middle;
}
.bx-spinner-ring[_ngcontent-%COMP%] {
  box-sizing: border-box;
  inline-size: 100%;
  block-size: 100%;
  border: var(--%NS%bx-spinner-stroke, 2px) solid currentcolor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_bx-spinner-turn 0.75s linear infinite;
}
.is-reduced-motion[_nghost-%COMP%]   .bx-spinner-ring[_ngcontent-%COMP%] {
  animation: none;
}
@keyframes _ngcontent-%COMP%_bx-spinner-turn {
  to {
    transform: rotate(360deg);
  }
}`]})};function pc(i,t){if(i&1&&T1(0),i&2){let e=Br$1();ob(` `,e.resolvedText(),` `)}}var Yi=class i{i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);resolvedText=W(()=>{this.i18n?.version?.();let t=this.text();if(t)return PJ(t,this.i18n)});isAnimated=W(()=>!this.bxA11yService.isReducedMotion());text=ne.required();static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-tooltip`]],inputs:{text:[1,`text`]},decls:2,vars:3,consts:[[`bxSurface`,``,1,`bx-tooltip-surface`]],template:function(e,n){e&1&&(pr$1(0,`div`,0),Xl$1(1,pc,1,1),Fr$1()),e&2&&(Xt(`bx-tooltip-animated`,n.isAnimated()),$l$1(),Ql$1(n.resolvedText()?1:-1))},dependencies:[lD],styles:[`
[_nghost-%COMP%] {
  display: block;
  pointer-events: auto;
  z-index: 600;
}
.bx-tooltip-surface[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  position: relative;
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-sm, 0.25rem));
  font-size: 0.75rem;
  font-family: inherit;
  max-width: min(22rem, 100vw - var(--%NS%bx-space-6, 1.5rem));
  white-space: normal;
  overflow-wrap: anywhere;
  --%NS%bx-glass-unified-lighting: 1;
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  --%NS%bx-glass-min-opacity: 1;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0.35;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.bx-tooltip-surface[data-bx-surface][_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  z-index: 2;
  width: var(--%NS%bx-space-2, 0.5rem);
  height: var(--%NS%bx-space-2, 0.5rem);
  box-sizing: border-box;
  border-radius: var(--%NS%bx-rounded-none, 0);
  background: var(--%NS%bx-glass-surface);
  border: 0 var(--%NS%bx-border-style, solid) var(--%NS%bx-tooltip-arrow-edge, var(--%NS%bx-glass-edge));
  transform: translate(-50%, -50%) rotate(45deg);
  pointer-events: none;
}
@media (prefers-contrast: more) {
  .bx-tooltip-surface[data-bx-surface][_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
    --%NS%bx-glass-edge: currentcolor;
  }
  .bx-tooltip-surface[data-bx-surface][_ngcontent-%COMP%]::after {
    border-color: currentcolor;
  }
}
.bx-overlay-pos-bottom[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%], .bx-overlay-pos-bottom   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%] {
  --%NS%bx-tooltip-arrow-edge: var(--%NS%bx-glass-lit-edge-top, var(--%NS%bx-glass-edge));
}
.bx-overlay-pos-bottom[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after, .bx-overlay-pos-bottom   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after {
  top: calc(-1 * var(--%NS%bx-border-width, 1px));
  left: clamp(var(--%NS%bx-space-3, 0.75rem), var(--%NS%bx-tooltip-arrow-x, 50%), 100% - var(--%NS%bx-space-3, 0.75rem));
  border-top-width: var(--%NS%bx-border-width, 1px);
  border-left-width: var(--%NS%bx-border-width, 1px);
}
.bx-overlay-pos-top[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%], .bx-overlay-pos-top   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%] {
  --%NS%bx-tooltip-arrow-edge: var(--%NS%bx-glass-lit-edge-bottom, var(--%NS%bx-glass-edge));
}
.bx-overlay-pos-top[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after, .bx-overlay-pos-top   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after {
  top: calc(100% + var(--%NS%bx-border-width, 1px));
  left: clamp(var(--%NS%bx-space-3, 0.75rem), var(--%NS%bx-tooltip-arrow-x, 50%), 100% - var(--%NS%bx-space-3, 0.75rem));
  border-right-width: var(--%NS%bx-border-width, 1px);
  border-bottom-width: var(--%NS%bx-border-width, 1px);
}
.bx-overlay-pos-left[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%], .bx-overlay-pos-left   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%] {
  --%NS%bx-tooltip-arrow-edge: var(--%NS%bx-glass-lit-edge-right, var(--%NS%bx-glass-edge));
}
.bx-overlay-pos-left[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after, .bx-overlay-pos-left   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after {
  left: calc(100% + var(--%NS%bx-border-width, 1px));
  top: clamp(var(--%NS%bx-space-2, 0.5rem), var(--%NS%bx-tooltip-arrow-y, 50%), 100% - var(--%NS%bx-space-2, 0.5rem));
  border-top-width: var(--%NS%bx-border-width, 1px);
  border-right-width: var(--%NS%bx-border-width, 1px);
}
.bx-overlay-pos-right[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%], .bx-overlay-pos-right   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%] {
  --%NS%bx-tooltip-arrow-edge: var(--%NS%bx-glass-lit-edge-left, var(--%NS%bx-glass-edge));
}
.bx-overlay-pos-right[_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after, .bx-overlay-pos-right   [_nghost-%COMP%]   .bx-tooltip-surface[_ngcontent-%COMP%]::after {
  left: calc(-1 * var(--%NS%bx-border-width, 1px));
  top: clamp(var(--%NS%bx-space-2, 0.5rem), var(--%NS%bx-tooltip-arrow-y, 50%), 100% - var(--%NS%bx-space-2, 0.5rem));
  border-bottom-width: var(--%NS%bx-border-width, 1px);
  border-left-width: var(--%NS%bx-border-width, 1px);
}
@media (forced-colors: active) {
  .bx-tooltip-surface[data-bx-surface][_ngcontent-%COMP%]::after {
    background: Canvas;
    border-color: CanvasText;
  }
}`]})};var He=new T(`BX_OVERLAY_CONTEXT`);var Qi=class i{overlay=b(Ad$1);bxOverlayPositionService=b(Cw);overlayContext=b(He,{optional:!0});elementRef=b(ye);bxA11yService=b(Lo$1);ngZone=b(de);viewContainerRef=b(fo);scrollLockService=b(Aw);scrollLockId=LK();opened=G(!1);onPointerDown=t=>{if(this.lastPointerType=t.pointerType,this.cancelTouchPress(),t.isPrimary&&this.clearTouchGuard(),t.pointerType!==`touch`||!t.isPrimary||t.button!==0||!this.bxContextMenuLongPress()||this.hasNativeTouchAction(t))return;let n=this.elementRef.nativeElement.ownerDocument,r=n.defaultView;if(!r||this.hasTextSelection())return;let a={pointerId:t.pointerId,x:t.clientX,y:t.clientY,timer:0,opened:!1,events:new AbortController};this.touchPress=a;let o={capture:!0,passive:!0,signal:a.events.signal},s=()=>this.cancelTouchPress();n.addEventListener(`pointermove`,l=>{l.pointerId===a.pointerId&&!a.opened&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>10&&s()},o);for(let l of[`pointerup`,`pointercancel`])n.addEventListener(l,u=>{u.pointerId===a.pointerId&&s()},o);n.addEventListener(`pointerdown`,l=>{l.pointerId!==a.pointerId&&s()},o),n.addEventListener(`scroll`,s,o),n.addEventListener(`visibilitychange`,()=>{n.hidden&&s()},o),r.addEventListener(`blur`,s,{signal:a.events.signal}),a.timer=r.setTimeout(()=>this.ngZone.run(()=>this.openTouchMenu(a)),500)};isOpen=this.opened.asReadonly();bxContextMenu=ne.required();bxContextMenuLongPress=ne(!0,{transform:Ge});openingOrigin;overlayRef=null;transition;disconnectBackdropOwnership;disconnectTheme;disconnectLighting;subscriptions=new Te;revision=0;touchPress;touchGuard;touchGuardTimer;lastPointerType=``;constructor(){let t=this.elementRef.nativeElement;t.ownerDocument.defaultView&&this.ngZone.runOutsideAngular(()=>t.addEventListener(`pointerdown`,this.onPointerDown,{passive:!0})),b(he).onDestroy(()=>{++this.revision,t.removeEventListener(`pointerdown`,this.onPointerDown),this.cancelTouchPress(),this.clearTouchGuard(),this.dispose()})}open(t){if(t.type===`contextmenu`&&this.lastPointerType===`touch`){let e=this.touchPress;if(!e)return;if(!this.bxContextMenuLongPress()||this.hasNativeTouchAction(t)||this.hasTextSelection()){this.cancelTouchPress();return}t.preventDefault(),this.openTouchMenu(e);return}t.preventDefault(),this.cancelTouchPress(),this.clearTouchGuard(),this.openAt(t.clientX,t.clientY)}openFrom(t,e){e.preventDefault(),this.cancelTouchPress(),this.clearTouchGuard();let n=e instanceof KeyboardEvent||e.type===`click`,r=t.getBoundingClientRect();this.openAt(n?r.left:e.clientX,n?r.bottom:e.clientY,t,n?`trigger`:void 0),n&&this.items()[0]?.focus()}close(t=!1){if(!this.overlayRef||!this.isOpen())return;let e=++this.revision;this.opened.set(!1),this.scrollLockService.enableScroll(this.scrollLockId),(t||this.overlayRef.overlayElement.contains(this.elementRef.nativeElement.ownerDocument.activeElement))&&(this.openingOrigin??this.elementRef.nativeElement).focus({preventScroll:!0}),this.overlayRef.overlayElement.inert=!0;let n=this.transition;n&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>n.exit()).then(()=>{e===this.revision&&this.dispose()}).catch(()=>{e===this.revision&&this.dispose()}):this.dispose()}onKey(t){if(t.key!==`ContextMenu`&&!(t.shiftKey&&t.key===`F10`))return;t.preventDefault(),this.lastPointerType=``,this.cancelTouchPress(),this.clearTouchGuard();let e=t.target instanceof HTMLElement?t.target:this.elementRef.nativeElement,n=e.getBoundingClientRect();this.openAt(n.left+Math.min(24,n.width/2),n.bottom,e,`trigger`),this.items()[0]?.focus()}onDocumentClick(t){let e=t.target;e&&this.overlayRef?.overlayElement.contains(e)&&e.closest(`button, a, [role="menuitem"]`)&&this.close()}hasNativeTouchAction(t){let e=this.elementRef.nativeElement;for(let n of t.composedPath())if(n instanceof HTMLElement){if(n.isContentEditable||n.matches(`input, textarea, select, :disabled, [aria-disabled="true"], [inert]`))return!0;if(n===e)break}return!!e.closest(`:disabled, [aria-disabled="true"], [inert]`)}hasTextSelection(){let t=this.elementRef.nativeElement,e=t.ownerDocument.getSelection();return!!e&&!e.isCollapsed&&(t.contains(e.anchorNode)||t.contains(e.focusNode))}openTouchMenu(t){if(this.touchPress!==t||t.opened)return;let e=this.elementRef.nativeElement;if(!this.bxContextMenuLongPress()||!e.isConnected||e.isContentEditable||e.closest(`:disabled, [aria-disabled="true"], [inert]`)||this.hasTextSelection()){this.cancelTouchPress();return}t.opened=!0,this.elementRef.nativeElement.ownerDocument.defaultView?.clearTimeout(t.timer),this.guardTouchRelease(),this.openAt(t.x,t.y+12,e,[t.x,t.y])}cancelTouchPress(){let t=this.touchPress;if(!t)return;this.touchPress=void 0;let e=this.elementRef.nativeElement.ownerDocument.defaultView;e?.clearTimeout(t.timer),t.events.abort(),t.opened&&e&&(this.touchGuardTimer=e.setTimeout(()=>this.clearTouchGuard(),800))}guardTouchRelease(){this.clearTouchGuard();let t=this.elementRef.nativeElement.ownerDocument,e=new AbortController;this.touchGuard=e;let n={capture:!0,signal:e.signal};t.addEventListener(`click`,r=>{r.detail!==0&&(r.preventDefault(),r.stopImmediatePropagation(),this.clearTouchGuard())},n),t.addEventListener(`contextmenu`,r=>{r.preventDefault(),r.stopImmediatePropagation()},n),t.addEventListener(`pointerdown`,r=>{r.isPrimary&&this.clearTouchGuard()},s(r({},n),{passive:!0})),t.addEventListener(`keydown`,()=>this.clearTouchGuard(),n)}clearTouchGuard(){this.touchGuard?.abort(),this.touchGuard=void 0,this.elementRef.nativeElement.ownerDocument.defaultView?.clearTimeout(this.touchGuardTimer),this.touchGuardTimer=void 0}openAt(t,e,n=this.elementRef.nativeElement,r=[t,e]){this.dispose(),++this.revision;let a=n,o=this.bxOverlayPositionService.getCoordinateStrategy(t,e);this.openingOrigin=n,this.overlayRef=this.overlay.create({positionStrategy:o,scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.overlayContext?.useTopLayer||!!a.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`),hasBackdrop:!0,backdropClass:`cdk-overlay-transparent-backdrop`}),this.subscriptions=new Te,this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.elementRef.nativeElement});let s=a.ownerDocument.defaultView;s&&this.ngZone.runOutsideAngular(()=>{let f=T=>{let O=T.target;this.overlayRef?.overlayElement.inert||(O===s||O instanceof Node&&O.contains(a))&&this.ngZone.run(()=>this.close())};s.addEventListener(`scroll`,f,{capture:!0,passive:!0}),this.subscriptions.add(()=>s.removeEventListener(`scroll`,f,!0))}),this.subscriptions.add(this.overlayRef.backdropClick().subscribe(f=>{f.stopPropagation(),this.close()})),this.subscriptions.add(this.overlayRef.detachments().subscribe(()=>this.dispose())),this.subscriptions.add(this.overlayRef.keydownEvents().subscribe(f=>this.onMenuKey(f)));let l=this.overlayRef.overlayElement;this.disconnectTheme=this.ngZone.runOutsideAngular(()=>OK(a,l)),this.disconnectLighting=YR(l,a);let u=this.overlayRef.attach(new Pa(this.bxContextMenu(),this.viewContainerRef)),p=this.overlayRef.backdropElement;p&&(this.disconnectBackdropOwnership=Rh(a,p)),u.detectChanges();let v=l.querySelector(`[role="menu"]`);if(n.id&&n.getAttribute(`aria-haspopup`)===`menu`&&v&&!v.hasAttribute(`aria-label`)&&!v.hasAttribute(`aria-labelledby`)&&v.setAttribute(`aria-labelledby`,n.id),this.opened.set(!0),this.overlayRef.updatePosition(),!this.bxA11yService.isReducedMotion()){let f=this.ngZone.runOutsideAngular(()=>QR(a,l,{anchor:r}));this.transition=f,this.subscriptions.add(o.positionChanges.subscribe(()=>this.ngZone.runOutsideAngular(()=>f.refresh()))),this.ngZone.runOutsideAngular(()=>f.enter()).catch(()=>{f.destroy(),this.transition===f&&(this.transition=void 0)})}}items(){return Array.from(this.overlayRef?.overlayElement.querySelectorAll(`button:not(:disabled), a[href], [role="menuitem"]`)??[]).filter(t=>!t.matches(`[disabled], [aria-disabled="true"]`)&&!t.closest(`[hidden], [inert]`))}onMenuKey(t){if(t.key===`Escape`){t.preventDefault(),t.stopPropagation(),this.close(!0);return}if(t.target?.closest(`input,textarea,[contenteditable="true"]`)||![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key))return;let e=this.items();if(!e.length)return;t.preventDefault();let n=e.indexOf(this.elementRef.nativeElement.ownerDocument.activeElement);e[t.key===`Home`?0:t.key===`End`?e.length-1:t.key===`ArrowDown`?(n+1)%e.length:n<0?e.length-1:(n-1+e.length)%e.length].focus()}dispose(){this.subscriptions.unsubscribe(),this.disconnectBackdropOwnership?.(),this.disconnectBackdropOwnership=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.transition?.destroy(),this.transition=void 0;let t=this.overlayRef;this.opened.set(!1),this.overlayRef=null,this.openingOrigin=void 0,t?.dispose(),this.scrollLockService.enableScroll(this.scrollLockId),this.disconnectLighting?.(),this.disconnectLighting=void 0}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxContextMenu`,``]],hostBindings:function(e,n){e&1&&bo(`contextmenu`,function(a){return n.open(a)})(`keydown`,function(a){return n.onKey(a)})(`click`,function(a){return n.onDocumentClick(a)},uI)},inputs:{bxContextMenu:[1,`bxContextMenu`],bxContextMenuLongPress:[1,`bxContextMenuLongPress`]}})};var At=class i{elementRef=b(ye);overlay=b(Ad$1);bxOverlayPositionService=b(Cw);bxA11yService=b(Lo$1);ngZone=b(de);focusMonitor=b(og);ariaDescriber=b(vJ);overlayContext=b(He,{optional:!0});i18n=b(AC,{optional:!0});contextMenuDirective=b(Qi,{optional:!0});id=`bx-tooltip-${LK()}`;bxTooltip=ne.required();placement=ne(`bottom`);bxTooltipTouch=ne(`none`);bxTooltipHover=ne(!0);bxTooltipDwell=ne(0,{transform:gb});bxTooltipTruncatedOnly=ne(!1,{transform:Ge});overlayRef=null;tooltipComponent;transition;disconnectOrigin;disconnectTheme;disconnectLighting;positionSubscription;keyboardSubscription;revision=0;hovered=!1;bubbleHovered=!1;hoverGap=!1;hoverHideTimer;hoverEvents;dwellTimer;dwellEvents;focused=!1;lastPointerType=``;touchEvents;holdTimer;touchHideTimer;touchVisible=!1;closeTouchTap=!1;constructor(){let t=this.elementRef.nativeElement,e=t.ownerDocument.defaultView?this.focusMonitor.monitor(t,!0).subscribe(n=>this.ngZone.run(()=>{this.focused=n===`keyboard`,this.focused?(this.clearTouchInteraction(),this.scheduleShow()):!this.hovered&&!this.bubbleHovered&&!this.touchEvents&&this.scheduleHoverHide()})):void 0;$e(n=>{this.i18n?.version?.(),this.bxTooltipDwell(),this.cancelDwell();let r=this.bxTooltip(),a=PJ(r,this.i18n);if(!a){this.overlayRef&&this.hide();return}this.tooltipComponent?.setInput(`text`,r),(this.hovered||this.focused)&&this.scheduleShow(),this.ariaDescriber.describe(t,a,`tooltip`),n(()=>this.ariaDescriber.removeDescription(t,a,`tooltip`))}),b(he).onDestroy(()=>{++this.revision,e?.unsubscribe(),e&&this.focusMonitor.stopMonitoring(t),this.clearTouchInteraction(),this.dispose()})}show(){if(this.cancelDwell(),clearTimeout(this.hoverHideTimer),this.hoverHideTimer=void 0,!this.bxTooltip()||this.bxTooltipTruncatedOnly()&&!this.isTruncated())return;let t=++this.revision;if(!this.overlayRef){let e=this.bxOverlayPositionService.getElementStrategy(this.elementRef.nativeElement,this.placement()).withFlexibleDimensions(!1);this.overlayRef=this.overlay.create({positionStrategy:e,scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:this.overlayContext?.useTopLayer??!0,hasBackdrop:!1,panelClass:`bx-tooltip-pane`});let n=this.overlayRef.overlayElement;n.id=this.id,n.setAttribute(`role`,`tooltip`),n.setAttribute(`aria-hidden`,`true`),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>OK(this.elementRef.nativeElement,n)),this.disconnectLighting=YR(n,this.elementRef.nativeElement);let r=this.overlayRef.attach(new Ab(Yi));this.tooltipComponent=r,n.style.pointerEvents=`auto`,this.hoverEvents=new AbortController,this.elementRef.nativeElement.ownerDocument.addEventListener(`pointermove`,s=>this.onHoverMove(s),{passive:!0,signal:this.hoverEvents.signal}),n.addEventListener(`pointerenter`,s=>{s.pointerType===`mouse`&&(this.bubbleHovered=!0,clearTimeout(this.hoverHideTimer),this.hoverHideTimer=void 0)},{signal:this.hoverEvents.signal}),n.addEventListener(`pointerleave`,s=>{s.pointerType===`mouse`&&(this.bubbleHovered=!1,this.onHoverMove(s),this.scheduleHoverHide())},{signal:this.hoverEvents.signal}),this.keyboardSubscription=this.overlayRef.keydownEvents().subscribe(s=>this.onEscape(s)),r.setInput(`text`,this.bxTooltip()),r.changeDetectorRef.detectChanges();let a=()=>{let s=this.elementRef.nativeElement.getBoundingClientRect(),l=n.getBoundingClientRect();n.style.setProperty(`--bx-tooltip-arrow-x`,`${s.left+s.width/2-l.left}px`),n.style.setProperty(`--bx-tooltip-arrow-y`,`${s.top+s.height/2-l.top}px`),this.transition?.refresh()};this.positionSubscription=e.positionChanges.subscribe(a),this.overlayRef.updatePosition(),a();let o=this.overlayRef;this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>SK(o,this.elementRef.nativeElement,{onPosition:a})),this.bxA11yService.isReducedMotion()||(this.transition=this.ngZone.runOutsideAngular(()=>QR(this.elementRef.nativeElement,n)))}Promise.resolve(this.ngZone.runOutsideAngular(()=>this.transition?.enter())).catch(()=>{t===this.revision&&(this.transition?.destroy(),this.transition=void 0)})}hide(){this.cancelDwell(),clearTimeout(this.hoverHideTimer),this.hoverHideTimer=void 0,this.clearTouchInteraction(),this.hoverGap=!1;let t=++this.revision;if(!this.overlayRef)return;let e=this.transition;e&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>e.exit()).then(()=>{t===this.revision&&this.dispose()}).catch(()=>{t===this.revision&&this.dispose()}):this.dispose()}onEnter(t){t.pointerType!==`mouse`||!this.bxTooltipHover()||(this.clearTouchInteraction(),this.hovered=!0,this.scheduleShow())}onLeave(t){t.pointerType===`mouse`&&(this.hovered=!1,this.onHoverMove(t),this.scheduleHoverHide())}onPointerDown(t){this.lastPointerType=t.pointerType,t.pointerType===`touch`&&(this.closeTouchTap=this.touchVisible&&this.bxTooltipTouch()===`tap`,this.hovered=!1,this.focused=!1,this.hide(),this.bxTooltipTouch()===`longpress`&&t.isPrimary&&t.button===0&&this.canUseTouch(t)&&this.ngZone.runOutsideAngular(()=>this.startTouchInteraction(t)))}onClick(t){if(!(t.detail===0||this.lastPointerType!==`touch`||this.bxTooltipTouch()!==`tap`||!this.canUseTouch(t))){if(this.closeTouchTap){this.closeTouchTap=!1;return}this.ngZone.runOutsideAngular(()=>this.startTouchInteraction())}}onEscape(t){t.key===`Escape`&&(this.overlayRef||this.dwellTimer!==void 0)&&(t.preventDefault(),t.stopPropagation(),this.hovered=!1,this.focused=!1,this.hide())}scheduleShow(){if(this.overlayRef){this.show();return}if(this.dwellTimer!==void 0||!this.bxTooltip())return;let t=this.bxTooltipDwell(),e=Number.isFinite(t)?Math.max(0,t):0,n=this.elementRef.nativeElement,r=n.ownerDocument.defaultView;if(!e||!r){this.show();return}this.dwellEvents=new AbortController;let a={signal:this.dwellEvents.signal,capture:!0,passive:!0};n.ownerDocument.addEventListener(`scroll`,()=>this.cancelDwell(),a),n.ownerDocument.addEventListener(`visibilitychange`,()=>{n.ownerDocument.hidden&&this.cancelDwell()},a),r.addEventListener(`blur`,()=>this.cancelDwell(),a),this.dwellTimer=setTimeout(()=>{this.dwellTimer=void 0,this.dwellEvents?.abort(),this.dwellEvents=void 0,(this.hovered&&this.bxTooltipHover()||this.focused)&&n.isConnected&&!n.closest(`[inert], [hidden], [aria-hidden="true"]`)&&!n.ownerDocument.hidden&&this.ngZone.run(()=>this.show())},e)}cancelDwell(){clearTimeout(this.dwellTimer),this.dwellTimer=void 0,this.dwellEvents?.abort(),this.dwellEvents=void 0}onHoverMove(t){if(t.pointerType!==`mouse`||!this.overlayRef)return;let e=this.elementRef.nativeElement.getBoundingClientRect(),n=this.overlayRef.overlayElement.getBoundingClientRect(),r=t.clientX,a=t.clientY,o=(a>=n.bottom&&a<=e.top||a>=e.bottom&&a<=n.top)&&r>=Math.min(e.left,n.left)&&r<=Math.max(e.right,n.right),s=(r>=n.right&&r<=e.left||r>=e.right&&r<=n.left)&&a>=Math.min(e.top,n.top)&&a<=Math.max(e.bottom,n.bottom);this.hoverGap=o||s,this.scheduleHoverHide()}scheduleHoverHide(){if(!this.hovered&&!this.focused&&this.cancelDwell(),this.hovered||this.bubbleHovered||this.hoverGap||this.focused||this.touchVisible){clearTimeout(this.hoverHideTimer),this.hoverHideTimer=void 0;return}this.hoverHideTimer===void 0&&(this.hoverHideTimer=setTimeout(()=>{this.hoverHideTimer=void 0,!this.hovered&&!this.bubbleHovered&&!this.hoverGap&&!this.focused&&!this.touchVisible&&this.hide()},180))}isTruncated(){let t=this.elementRef.nativeElement;return t.scrollWidth>t.clientWidth||t.scrollHeight>t.clientHeight}canUseTouch(t){return this.contextMenuDirective&&this.bxTooltipTouch()===`longpress`||this.elementRef.nativeElement.closest(`:disabled, [aria-disabled="true"], [inert]`)?!1:!t.composedPath().some(n=>n instanceof HTMLElement&&(n.isContentEditable||n.matches(`input, textarea, select`)))}hasTextSelection(){let t=this.elementRef.nativeElement,e=t.ownerDocument.getSelection();return!!e&&!e.isCollapsed&&(t.contains(e.anchorNode)||t.contains(e.focusNode))}startTouchInteraction(t){let e=this.elementRef.nativeElement,n=e.ownerDocument,r$18=n.defaultView;if(!r$18||this.hasTextSelection())return;this.clearTouchInteraction();let a=new AbortController;this.touchEvents=a;let o={capture:!0,passive:!0,signal:a.signal},s$4=()=>this.ngZone.run(()=>this.hide()),l=!1;if(n.addEventListener(`pointerdown`,u=>{!t&&u.target instanceof Node&&e.contains(u.target)||s$4()},o),n.addEventListener(`scroll`,s$4,o),n.addEventListener(`visibilitychange`,()=>{n.hidden&&s$4()},o),r$18.addEventListener(`blur`,s$4,{signal:a.signal}),!t){this.touchVisible=!0,this.ngZone.run(()=>this.show());return}n.addEventListener(`pointermove`,u=>{u.pointerId===t.pointerId&&!this.touchVisible&&Math.hypot(u.clientX-t.clientX,u.clientY-t.clientY)>10&&s$4()},o),n.addEventListener(`pointerup`,u=>{u.pointerId===t.pointerId&&(this.touchVisible?this.touchHideTimer=r$18.setTimeout(s$4,1500):s$4())},o),n.addEventListener(`pointercancel`,u=>{u.pointerId===t.pointerId&&s$4()},o),n.addEventListener(`click`,u=>{!l||u.detail===0||(u.preventDefault(),u.stopImmediatePropagation(),l=!1)},s(r({},o),{passive:!1})),n.addEventListener(`contextmenu`,u=>{u.target instanceof Node&&e.contains(u.target)&&!this.hasTextSelection()&&u.preventDefault()},s(r({},o),{passive:!1})),this.holdTimer=r$18.setTimeout(()=>{if(this.bxTooltipTouch()!==`longpress`||!e.isConnected||e.closest(`:disabled, [aria-disabled="true"], [inert]`)||this.hasTextSelection()){s$4();return}this.touchVisible=!0,l=!0,this.ngZone.run(()=>this.show())},500)}clearTouchInteraction(){this.touchEvents?.abort(),this.touchEvents=void 0;let t=this.elementRef.nativeElement.ownerDocument.defaultView;t?.clearTimeout(this.holdTimer),t?.clearTimeout(this.touchHideTimer),this.holdTimer=void 0,this.touchHideTimer=void 0,this.touchVisible=!1}dispose(){this.cancelDwell(),clearTimeout(this.hoverHideTimer),this.hoverHideTimer=void 0,this.hoverEvents?.abort(),this.hoverEvents=void 0,this.bubbleHovered=!1,this.hoverGap=!1,this.keyboardSubscription?.unsubscribe(),this.keyboardSubscription=void 0,this.positionSubscription?.unsubscribe(),this.positionSubscription=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.transition?.destroy(),this.transition=void 0,this.overlayRef?.dispose(),this.overlayRef=null,this.tooltipComponent=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxTooltip`,``]],hostBindings:function(e,n){e&1&&bo(`pointerenter`,function(a){return n.onEnter(a)})(`pointerleave`,function(a){return n.onLeave(a)})(`pointerdown`,function(a){return n.onPointerDown(a)})(`click`,function(a){return n.onClick(a)})(`keydown`,function(a){return n.onEscape(a)},uI)},inputs:{bxTooltip:[1,`bxTooltip`],placement:[1,`placement`],bxTooltipTouch:[1,`bxTooltipTouch`],bxTooltipHover:[1,`bxTooltipHover`],bxTooltipDwell:[1,`bxTooltipDwell`],bxTooltipTruncatedOnly:[1,`bxTooltipTruncatedOnly`]}})};var ht=class i{nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(de);clipped=G(!1);content=G(``);truncated=this.clipped.asReadonly();text=this.content.asReadonly();enabled=ne(!0,{alias:`bxTruncate`,transform:Ge});truncatedChange=Nk();rendered=!1;frame;resize;mutations;listeners;textContext;constructor(){Kt(()=>this.observeLayout()),II(()=>this.scheduleMeasure()),this.destroyRef.onDestroy(()=>{this.frame!==void 0&&this.nativeElement.ownerDocument.defaultView?.cancelAnimationFrame(this.frame),this.resize?.disconnect(),this.mutations?.disconnect(),this.listeners?.abort()})}refresh(){if(!this.rendered||this.destroyRef.destroyed)return;let t=this.nativeElement.tagName===`INPUT`?this.nativeElement.value||this.nativeElement.placeholder:this.nativeElement.textContent??``,e=this.enabled()&&this.nativeElement.getClientRects().length>0&&this.measureOverflow(t);e===this.clipped()&&t===this.content()||this.ngZone.run(()=>{this.content.set(t),e!==this.clipped()&&(this.clipped.set(e),this.truncatedChange.emit(e))})}measureOverflow(t){if(this.nativeElement.tagName!==`INPUT`)return this.nativeElement.scrollWidth>this.nativeElement.clientWidth||this.nativeElement.scrollHeight>this.nativeElement.clientHeight;if(!t)return!1;let e=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement);if(this.textContext??=this.nativeElement.ownerDocument.createElement(`canvas`).getContext(`2d`),!e||!this.textContext)return this.nativeElement.scrollWidth>this.nativeElement.clientWidth;this.textContext.font=e.font||`${e.fontWeight} ${e.fontSize} ${e.fontFamily}`;let n=parseFloat(e.letterSpacing)||0,r=parseFloat(e.wordSpacing)||0;return this.textContext.measureText(t).width+n*Math.max(0,[...t].length-1)+r*(t.match(/\s/g)?.length??0)>this.nativeElement.clientWidth-(parseFloat(e.paddingInlineStart)||0)-(parseFloat(e.paddingInlineEnd)||0)+.5}observeLayout(){let t=this.nativeElement.ownerDocument.defaultView;t&&(this.rendered=!0,this.ngZone.runOutsideAngular(()=>{typeof ResizeObserver<`u`&&(this.resize=new ResizeObserver(()=>this.scheduleMeasure()),this.resize.observe(this.nativeElement)),typeof MutationObserver<`u`&&(this.mutations=new MutationObserver(()=>this.scheduleMeasure()),this.mutations.observe(this.nativeElement,{childList:!0,characterData:!0,subtree:!0}));let e=new AbortController;this.listeners=e;let n={passive:!0,signal:e.signal};t.addEventListener(`resize`,()=>this.scheduleMeasure(),n),t.visualViewport?.addEventListener(`resize`,()=>this.scheduleMeasure(),n);let r=this.nativeElement.ownerDocument.fonts;r?.addEventListener(`loadingdone`,()=>this.scheduleMeasure(),n),r?.ready.then(()=>this.scheduleMeasure()),this.scheduleMeasure()}))}scheduleMeasure(){let t=this.nativeElement.ownerDocument.defaultView;!this.rendered||this.destroyRef.destroyed||!t||this.frame!==void 0||this.ngZone.runOutsideAngular(()=>{this.frame=t.requestAnimationFrame(()=>{this.frame=void 0,this.refresh()})})}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxTruncate`,``]],hostVars:4,hostBindings:function(e,n){e&2&&(ya$1(`display`,n.enabled()?`block`:null),Xt(`bx-truncate`,n.enabled()))},inputs:{enabled:[1,`bxTruncate`,`enabled`]},outputs:{truncatedChange:`truncatedChange`},exportAs:[`bxTruncate`]})};function Ji(i,t,e=!0){return e&&t?i??``:``}var mn=class i{transform(t,e,n=!0){return Ji(t,e,n)}static ɵfac=function(e){return new(e||i)};static ɵpipe=qm({name:`bxTruncatedText`,type:i,pure:!0})};var mc=[[[``,`bxIconEnd`,``]],[[``,`bxIconStart`,``]],`*`];var bc=[`[bxIconEnd]`,`[bxIconStart]`,`*`];function gc(i,t){i&1&&Jl$1(0,`bx-loading-spinner`,3),i&2&&hr(`size`,20)}function hc(i,t){if(i&1&&Jl$1(0,`bx-icon`,8),i&2){let e=Br$1(3);hr(`name`,e.icon())(`contentTemplate`,e.iconTemplate())}}function fc(i,t){if(i&1&&Xl$1(0,hc,1,2,`bx-icon`,8),i&2){let e=Br$1(2);Ql$1(e.icon()||e.iconTemplate()?0:-1)}}function vc(i,t){i&1&&(pr$1(0,`span`,4),nd$1(1,1,null,fc,1,1),Fr$1())}function yc(i,t){if(i&1&&T1(0),i&2){let e=Br$1();ob(` `,e.resolvedLabel(),` `)}}function xc(i,t){i&1&&nd$1(0,2)}function Sc(i,t){if(i&1&&(pr$1(0,`kbd`),T1(1),Fr$1()),i&2){let e=t.$implicit;$l$1(),nk(e)}}function Cc(i,t){if(i&1&&(pr$1(0,`span`,6),Zm(1,Sc,2,1,`kbd`,null,KT),Fr$1()),i&2){let e=Br$1();br(`aria-hidden`,e.shortcutAria()?!0:null),$l$1(),Km(e.resolvedShortcut())}}function _c(i,t){if(i&1&&Jl$1(0,`bx-icon`,8),i&2){let e=Br$1(2);hr(`name`,e.endIcon())(`contentTemplate`,e.endIconTemplate())}}function Nc(i,t){if(i&1&&Xl$1(0,_c,1,2,`bx-icon`,8),i&2){let e=Br$1();Ql$1(e.endIcon()||e.endIconTemplate()?0:-1)}}var er=class i{i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);bxShortcutService=b(jC);resolvedLabel=W(()=>{this.i18n?.version?.();let t=this.label();if(t)return PJ(t,this.i18n)});resolvedAriaLabel=W(()=>(this.i18n?.version?.(),this.ariaLabel()?PJ(this.ariaLabel(),this.i18n):null));resolvedShortcut=W(()=>this.bxShortcutService.resolve(this.shortcut()));shortcutAria=W(()=>this.bxShortcutService.toAriaKeyshortcuts(this.shortcut()));isAnimated=W(()=>!this.bxA11yService.isReducedMotion());icon=ne(void 0);iconTemplate=ne(void 0);endIconTemplate=ne(void 0);endIcon=ne(void 0);label=ne(void 0);ariaLabel=ne(void 0);wrapLabel=ne(!1);tooltipOnTruncate=ne(!0,{transform:Ge});disabled=ne(!1);loading=ne(!1);danger=ne(!1);shortcut=ne(void 0);action=Nk();onClick(t){if(this.disabled()||this.loading()){t.preventDefault(),t.stopPropagation();return}this.action.emit(t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-menu-item`]],inputs:{icon:[1,`icon`],iconTemplate:[1,`iconTemplate`],endIconTemplate:[1,`endIconTemplate`],endIcon:[1,`endIcon`],label:[1,`label`],ariaLabel:[1,`ariaLabel`],wrapLabel:[1,`wrapLabel`],tooltipOnTruncate:[1,`tooltipOnTruncate`],disabled:[1,`disabled`],loading:[1,`loading`],danger:[1,`danger`],shortcut:[1,`shortcut`]},outputs:{action:`action`},ngContentSelectors:bc,decls:13,vars:22,consts:[[`menuText`,`bxTruncate`],[`bxSurface`,``,`type`,`button`,`role`,`menuitem`,`bxTooltipTouch`,`longpress`,1,`bx-menu-item-btn`,3,`click`,`bxSurfaceEmission`,`disabled`,`bxTooltip`],[`bxSwipeContent`,``,1,`bx-menu-item-visual`],[`aria-hidden`,`true`,1,`bx-menu-item-leading`,3,`size`],[1,`bx-menu-item-leading`],[1,`bx-menu-item-content`,3,`bxTruncate`],[1,`bx-menu-item-shortcut`],[1,`bx-icon-pos-end`],[`size`,`20`,3,`name`,`contentTemplate`]],template:function(e,n){if(e&1&&(rd$1(mc),pr$1(0,`button`,1),Y1(1,`bxTruncatedText`),bo(`click`,function(a){return n.onClick(a)}),pr$1(2,`span`,2),Xl$1(3,gc,1,1,`bx-loading-spinner`,3)(4,vc,3,0,`span`,4),pr$1(5,`span`,5,0),Xl$1(7,yc,1,1)(8,xc,1,0),Fr$1(),Xl$1(9,Cc,3,1,`span`,6),pr$1(10,`span`,7),nd$1(11,0,null,Nc,1,1),Fr$1()()()),e&2){let r=s1(6);Xt(`is-disabled`,n.disabled()||n.loading())(`is-danger`,n.danger())(`bx-menu-item-animated`,n.isAnimated()),hr(`bxSurfaceEmission`,!1)(`disabled`,n.disabled()||n.loading())(`bxTooltip`,Q1(1,18,n.resolvedLabel()??r.text().trim(),r.truncated(),n.tooltipOnTruncate())),br(`aria-label`,n.resolvedAriaLabel())(`aria-busy`,n.loading()?!0:null)(`aria-keyshortcuts`,n.disabled()||n.loading()?null:n.shortcutAria()),$l$1(3),Ql$1(n.loading()?3:4),$l$1(2),Xt(`bx-menu-item-content-wrapped`,n.wrapLabel()),hr(`bxTruncate`,!n.wrapLabel()),$l$1(2),Ql$1(n.resolvedLabel()?7:8),$l$1(2),Ql$1(n.resolvedShortcut()?9:-1)}},dependencies:[Lt,fD,lD,At,ht,mn],styles:[`
[_nghost-%COMP%] {
  display: block;
  width: 100%;
}
[bxSwipeActions][_nghost-%COMP%] {
  border-radius: var(--%NS%bx-menu-item-radius, var(--%NS%bx-menu-inner-radius, max(0px, var(--%NS%bx-menu-radius, var(--%NS%bx-glass-radius, 0.75rem)) - (calc(var(--%NS%bx-menu-padding, 0.25rem) + var(--%NS%bx-border-width, 1px))))));
}
.bx-menu-item-btn[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  background: transparent !important;
  border: none;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  text-align: start;
  border-radius: var(--%NS%bx-menu-item-radius, var(--%NS%bx-menu-inner-radius, max(0px, var(--%NS%bx-menu-radius, var(--%NS%bx-glass-radius, 0.75rem)) - (calc(var(--%NS%bx-menu-padding, 0.25rem) + var(--%NS%bx-border-width, 1px))))));
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-primary));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-menu-item-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-menu-item-btn[_ngcontent-%COMP%] {
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
}
.bx-menu-item-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-menu-item-btn.bx-menu-item-animated[_ngcontent-%COMP%] {
  transition: background-color 0.1s ease-in-out, color 0.1s ease-in-out;
}
.bx-menu-item-btn.bx-menu-item-animated[_ngcontent-%COMP%]   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  transition: color 0.1s ease-in-out;
}
.bx-menu-item-btn[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-bg-element-hover) !important;
}
.bx-menu-item-btn[_ngcontent-%COMP%]:hover:not(.is-disabled)   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: inherit;
  opacity: 1;
}
.bx-menu-item-btn[_ngcontent-%COMP%]:active:not(.is-disabled) {
  background: var(--%NS%bx-bg-element-active) !important;
}
.bx-menu-item-btn[_ngcontent-%COMP%]:active:not(.is-disabled)   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: inherit;
  opacity: 1;
}
.bx-menu-item-btn.is-danger[_ngcontent-%COMP%] {
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger)));
}
.bx-menu-item-btn.is-danger[_ngcontent-%COMP%]   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger)));
  opacity: 0.7;
}
.bx-menu-item-btn.is-danger[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-bg-danger-hover) !important;
}
.bx-menu-item-btn.is-danger[_ngcontent-%COMP%]:active:not(.is-disabled) {
  background: var(--%NS%bx-bg-danger-active) !important;
}
.bx-menu-item-btn.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
.bx-menu-item-btn[aria-disabled=true][_ngcontent-%COMP%] {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
.bx-menu-item-content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-width: 0;
  line-height: 1.4;
  text-align: start;
}
.bx-menu-item-content-wrapped[_ngcontent-%COMP%] {
  white-space: normal;
  overflow-wrap: anywhere;
}
.bx-menu-item-shortcut[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  margin-inline-start: var(--%NS%bx-space-3, 0.75rem);
  flex-wrap: wrap;
  justify-content: flex-end;
  max-inline-size: 50%;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.bx-menu-item-shortcut[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%] {
  font-family: inherit;
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 0;
  margin: 0;
  color: inherit;
}
.bx-menu-item-leading[_ngcontent-%COMP%] {
  flex: none;
  margin-inline-end: var(--%NS%bx-space-2, 0.5rem);
}
.bx-menu-item-visual[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-menu-item-leading[_ngcontent-%COMP%], 
.bx-icon-pos-end[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  flex: none;
}
.bx-menu-item-leading[_ngcontent-%COMP%]:empty, 
.bx-icon-pos-end[_ngcontent-%COMP%]:empty {
  display: none;
}`]})};var wc=[`*`];var tr=class i{bxA11yService=b(Lo$1);nativeElement=b(ye).nativeElement;isAnimated=W(()=>!this.bxA11yService.isReducedMotion());selectionMotion;constructor(){Kt(()=>{let t=this.nativeElement.querySelector(`[role="menu"]`);t&&(this.selectionMotion=JR(t,{reducedMotion:this.bxA11yService.isReducedMotion()}))}),$e(()=>{let t=this.bxA11yService.isReducedMotion();this.selectionMotion?.update({reducedMotion:t})}),b(he).onDestroy(()=>this.selectionMotion?.destroy())}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-menu`]],ngContentSelectors:wc,decls:2,vars:3,consts:[[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`role`,`menu`,1,`bx-menu-wrapper`,3,`bxSurfaceInteractive`]],template:function(e,n){e&1&&(rd$1(),pr$1(0,`div`,0),nd$1(1),Fr$1()),e&2&&(Xt(`bx-menu-animated`,n.isAnimated()),hr(`bxSurfaceInteractive`,!1))},dependencies:[lD],styles:[`
[_nghost-%COMP%] {
  display: block;
}
.bx-menu-wrapper[_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-menu-wrapper[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-menu-wrapper[data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-menu-wrapper[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  --%NS%bx-glass-radius: var(--%NS%bx-menu-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-menu-inner-radius: max(0px, var(--%NS%bx-glass-radius) - (calc(var(--%NS%bx-menu-padding-inline, var(--%NS%bx-menu-padding, var(--%NS%bx-space-1, 0.25rem))) + var(--%NS%bx-border-width, 1px)))) / max(0px, var(--%NS%bx-glass-radius) - (calc(var(--%NS%bx-menu-padding-block, var(--%NS%bx-menu-padding, var(--%NS%bx-space-1, 0.25rem))) + var(--%NS%bx-border-width, 1px))));
  background-color: var(--%NS%bx-glass-surface);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  padding: var(--%NS%bx-menu-padding, var(--%NS%bx-space-1, 0.25rem));
  padding-block: var(--%NS%bx-menu-padding-block, var(--%NS%bx-menu-padding, var(--%NS%bx-space-1, 0.25rem)));
  padding-inline: var(--%NS%bx-menu-padding-inline, var(--%NS%bx-menu-padding, var(--%NS%bx-space-1, 0.25rem)));
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-menu-item-gap, 0);
  box-sizing: border-box;
  min-width: var(--%NS%bx-menu-min-width, 12rem);
  max-width: 100%;
}
.bx-menu-wrapper.bx-menu-animated[_ngcontent-%COMP%] {
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.bx-menu-wrapper[_ngcontent-%COMP%] {
  transform-origin: top;
}
.bx-menu-wrapper.is-hidden[_ngcontent-%COMP%] {
  visibility: hidden;
  transform: scaleY(0.95);
  pointer-events: none;
}
[data-bx-surface][_nghost-%COMP%] {
  border-radius: var(--%NS%bx-menu-radius, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  color: var(--%NS%bx-glass-text, var(--%NS%bx-text-primary));
}
[data-bx-surface][_nghost-%COMP%]   .bx-menu-wrapper[_ngcontent-%COMP%] {
  background: transparent;
  border-color: transparent;
  border-radius: inherit;
  corner-shape: inherit;
  box-shadow: none;
}`]})};var Vn=class i{templateRef=b(Ft$1);static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[`ng-template`,`bxTabContent`,``]]})};var Bs=`segmented`;var Hs=`Tabs`;var Fs=/* @__PURE__ */ new Set([`ArrowLeft`,`ArrowRight`,`Home`,`End`]);var js=`primary`;var Vs=.15;var fa={primary:`primary`,accent:`accent`,success:`text-success`,danger:`text-danger`,info:`text-info`,warn:`text-warn`,grayscale:`text-primary`};var Us=18;var $s=.58;var va=.025;var nt={threshold:6,holdDelay:200,releaseSlop:44,edgeSize:32,scrollSpeed:480};function nr(i,t){return t?.version?.(),aD(i)?t?.translate(i.key)??i.key:i}function Un(i){return i?Oh(i):null}var Mc=[`content`];var Tc=[`*`];function Dc(i,t){i&1&&nd$1(0)}var $n=class i{i18n=b(AC,{optional:!0});id=LK();projectedContent=Xq(`content`);lazyContent=jk(Vn);triggerId=`bx-tab-${this.id}`;panelId=`bx-tab-panel-${this.id}`;resolvedLabel=W(()=>nr(this.label(),this.i18n));resolvedHighlight=W(()=>Un(this.highlightColor()??fa[this.color()]));resolvedEmission=W(()=>`color-mix(in srgb, ${this.resolvedHighlight()} ${Vs*100}%, transparent)`);resolvedTextColor=W(()=>Un(this.textColor()));resolvedSelectedText=W(()=>this.resolvedTextColor()??Un(this.color()===`primary`?`text-brand`:this.color()===`accent`?`text-accent`:fa[this.color()]));resolvedContentColor=W(()=>Un(this.contentColor()));template=W(()=>this.lazyContent()?.templateRef??this.projectedContent());label=ne.required();value=ne(this.id);disabled=ne(!1,{transform:Ge});color=ne(js);textColor=ne();highlightColor=ne();contentColor=ne();icon=ne();iconTemplate=ne(void 0);endIconTemplate=ne(void 0);endIcon=ne();static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-tab`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.lazyContent,Vn,5),e&2&&tb()},viewQuery:function(e,n){e&1&&Gy(n.projectedContent,Mc,5),e&2&&tb()},inputs:{label:[1,`label`],value:[1,`value`],disabled:[1,`disabled`],color:[1,`color`],textColor:[1,`textColor`],highlightColor:[1,`highlightColor`],contentColor:[1,`contentColor`],icon:[1,`icon`],iconTemplate:[1,`iconTemplate`],endIconTemplate:[1,`endIconTemplate`],endIcon:[1,`endIcon`]},ngContentSelectors:Tc,decls:2,vars:0,consts:[[`content`,``]],template:function(e,n){e&1&&(rd$1(),jy(0,Dc,1,0,`ng-template`,null,0,J1))},styles:[`
[_nghost-%COMP%] {
  display: none;
}`]})};var Ic=[`tabList`];var Rc=[`tabViewport`];var Ec=[`selection`];var Pc=[`selectionLayer`];var Oc=[`trigger`];var kc=[`ink`];var Lc=[[[`bx-tab`]]];var Ac=[`bx-tab`];function zc(i,t){if(i&1&&Jl$1(0,`bx-icon`,20),i&2){let e=Br$1(2).$implicit;hr(`name`,e.icon())(`contentTemplate`,e.iconTemplate())}}function Bc(i,t){if(i&1&&Jl$1(0,`bx-icon`,20),i&2){let e=Br$1(2).$implicit;hr(`name`,e.endIcon())(`contentTemplate`,e.endIconTemplate())}}function Hc(i,t){if(i&1&&(Xl$1(0,zc,1,2,`bx-icon`,20),pr$1(1,`span`),T1(2),Fr$1(),Xl$1(3,Bc,1,2,`bx-icon`,20)),i&2){let e=Br$1().$implicit;Ql$1(e.icon()||e.iconTemplate()?0:-1),$l$1(2),nk(e.resolvedLabel()),$l$1(),Ql$1(e.endIcon()||e.endIconTemplate()?3:-1)}}function Fc(i,t){if(i&1&&(pr$1(0,`span`,19,6),Hs$1(2,18),Fr$1()),i&2){Br$1();let e=s1(3);$l$1(2),hr(`ngTemplateOutlet`,e)}}function jc(i,t){if(i&1){let e=eb();pr$1(0,`button`,16,4),bo(`pointerdown`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onPointerDown(r))})(`pointermove`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onPointerMove(r))})(`pointerup`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onPointerEnd(r,!1))})(`pointercancel`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onPointerEnd(r,!0))})(`lostpointercapture`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onPointerEnd(r,!0))})(`click`,function(r){let a=tl$1(e).$implicit,o=Br$1();return ol$1(o.onTriggerClick(r,a))})(`keydown`,function(r){let a=tl$1(e).$implicit,o=Br$1();return ol$1(o.onTabKey(r,a))}),Kl$1(2,Hc,4,3,`ng-template`,null,5,J1),pr$1(4,`span`,17),Hs$1(5,18),Fr$1(),Xl$1(6,Fc,3,1,`span`,19),Fr$1()}if(i&2){let e=t.$implicit,n=s1(3),r=Br$1();ya$1(`--%NS%bx-tab-highlight`,e.resolvedHighlight())(`--%NS%bx-tab-selected-text`,e.resolvedTextColor()??(e.highlightColor()?e.resolvedHighlight():e.resolvedSelectedText())),Xt(`is-selected`,e===r.activeTab()),hr(`bxSurfaceEmission`,e.resolvedEmission())(`bxSurfaceEmissionStrength`,e===r.activeTab()?r.variant()===`underline`?.7:1:.35)(`id`,e.triggerId)(`disabled`,e.disabled()),br(`aria-controls`,e.panelId)(`aria-selected`,e===r.activeTab())(`tabindex`,e===r.activeTab()?0:-1),$l$1(5),hr(`ngTemplateOutlet`,n),$l$1(),Ql$1(e.disabled()?-1:6)}}function Vc(i,t){if(i&1&&Hs$1(0,18),i&2){let e=Br$1().$implicit;hr(`ngTemplateOutlet`,e.template())}}function Uc(i,t){if(i&1&&(pr$1(0,`div`,21),Xl$1(1,Vc,1,1,`ng-container`,18),Fr$1()),i&2){let e=t.$implicit,n=Br$1();ya$1(`color`,e.resolvedContentColor()),hr(`id`,e.panelId)(`hidden`,e!==n.activeTab()),br(`aria-labelledby`,e.triggerId),$l$1(),Ql$1(e===n.activeTab()?1:-1)}}var Ws=class i{i18n=b(AC,{optional:!0});destroyRef=b(he);nativeElement=b(ye).nativeElement;bxA11yService=b(Lo$1);tabList=Xq(`tabList`);tabViewport=Xq(`tabViewport`);selection=Xq(`selection`);selectionLayer=Xq(`selectionLayer`);triggers=Qq(`trigger`);inks=Qq(`ink`);hasRendered=G(!1);selectionVisible=G(!1);dragging=G(!1);activeTab=W(()=>{let t=this.tabs().filter(e=>!e.disabled());return t.find(e=>e.value()===this.selectedValue())??t[0]});resolvedLabel=W(()=>nr(this.ariaLabel(),this.i18n));tabs=Jq($n);variant=ne(Bs);ariaLabel=ne(Hs);dragSelection=ne(!0,{transform:Ge});selectedValue=Kq(null);selectionMotion;selectionTarget=[];selectionReady=!1;restoreSelectionFocus=!1;drag=null;inkGeometry=[];revealedInk=[];suppressClick=!1;stopDragScroll;constructor(){$e(()=>{let t=this.activeTab(),e=this.nativeElement.ownerDocument.activeElement,n=e?.closest(`[role="tabpanel"]`),r=e?.closest(`[role="tab"]`);(n&&this.nativeElement.contains(n)&&n.id!==t?.panelId||r&&this.nativeElement.contains(r)&&r.hasAttribute(`disabled`))&&(this.restoreSelectionFocus=!0)}),Kt(()=>this.hasRendered.set(!0)),Fk(()=>{let t=this.activeTab()?.value()??null;this.selectedValue()!==t&&this.selectedValue.set(t),this.restoreSelectionFocus&&(this.triggers().find(e=>e.nativeElement.id===this.activeTab()?.triggerId)?.nativeElement.focus({preventScroll:!0}),this.restoreSelectionFocus=!1)}),Fk(t=>{let e=this.tabList()?.nativeElement,n=this.triggers();this.activeTab(),this.measureInk(),this.bxA11yService.isReducedMotion(),this.variant(),this.dragSelection(),this.drag&&(!this.dragSelection()||this.drag.committedValue!==this.selectedValue()||this.geometryChanged()||!n.some(s=>s.nativeElement===this.drag?.origin&&!s.nativeElement.disabled))&&this.finishDrag(!0),this.drag?.moved?this.previewDrag():this.positionSelection();let r=e?.ownerDocument.defaultView,a=r?.ResizeObserver?new r.ResizeObserver(()=>{if(this.drag)if(this.geometryChanged())this.finishDrag(!0);else return;this.measureInk(),this.positionSelection()}):void 0;e&&a?.observe(e);let o=this.tabViewport()?.nativeElement;o&&a?.observe(o),n.forEach(s=>a?.observe(s.nativeElement)),this.inks().forEach(({nativeElement:s})=>a?.observe(s)),t(()=>a?.disconnect())}),this.destroyRef.onDestroy(()=>{this.finishDrag(!0),this.selectionMotion?.destroy()})}select(t){this.tabs().find(n=>n.value()===t&&!n.disabled())&&this.selectedValue.set(t)}onTabKey(t,e){if(this.onDragKey(t),t.altKey||t.ctrlKey||t.metaKey||!Fs.has(t.key))return;let n=this.tabs().filter(v=>!v.disabled()),r=n.indexOf(e);if(r<0)return;t.preventDefault(),t.stopPropagation();let a=t.currentTarget,o=a.ownerDocument.defaultView?.getComputedStyle(a).direction===`rtl`,s=(t.key===`ArrowRight`?1:-1)*(o?-1:1),u=n[t.key===`Home`?0:t.key===`End`?n.length-1:(r+s+n.length)%n.length];this.select(u.value());let p=this.triggers().find(v=>v.nativeElement.id===u.triggerId)?.nativeElement;p?.focus({preventScroll:!0}),p?.scrollIntoView({block:`nearest`,inline:`nearest`})}onTriggerClick(t,e){if(this.suppressClick&&t.detail>0){this.suppressClick=!1,t.preventDefault();return}this.select(e.value())}onPointerDown(t){if(!this.dragSelection()||!t.isPrimary||t.button!==0||t.altKey||t.ctrlKey||t.metaKey)return;let e=t.currentTarget,n=this.measureTabs(),r=n.find(P=>P.element===e);if(!r)return;this.finishDrag(!0),this.suppressClick=!1;let a=e.getBoundingClientRect(),o=a.width/r.width||1,s=e.ownerDocument,l=t.pointerType===`touch`,u=()=>this.finishDrag(!0),p=()=>{s.hidden&&this.finishDrag(!0)},v=P=>{P.touches.length!==1?this.finishDrag(!0):this.drag?.armed&&P.cancelable&&P.preventDefault()},f=P=>{P.touches.length>1&&this.finishDrag(!0)},T=P=>{this.drag?.armed&&P.preventDefault()},O=l?s.defaultView?.setTimeout(()=>{this.drag?.pointerId===t.pointerId&&(this.drag.armed=!0)},nt.holdDelay):void 0;l&&(s.addEventListener(`touchmove`,v,{passive:!1}),s.addEventListener(`touchstart`,f,{passive:!0}),e.addEventListener(`contextmenu`,T)),s.defaultView?.addEventListener(`blur`,u),s.addEventListener(`visibilitychange`,p),this.drag={pointerId:t.pointerId,origin:e,touch:l,startX:t.clientX,startY:t.clientY,grabOffset:(t.clientX-a.left)/o-r.width/2,committedValue:this.selectedValue(),moved:!1,armed:!l,lastX:t.clientX,lastY:t.clientY,lastTime:t.timeStamp,velocity:new yh(t.clientX,t.timeStamp),candidate:r,geometry:n,cleanup:()=>{s.defaultView?.clearTimeout(O),s.removeEventListener(`touchmove`,v),s.removeEventListener(`touchstart`,f),e.removeEventListener(`contextmenu`,T),s.defaultView?.removeEventListener(`blur`,u),s.removeEventListener(`visibilitychange`,p)}},e.setPointerCapture(t.pointerId),this.positionSelection()}onPointerMove(t){let e=this.drag,n=this.tabList()?.nativeElement,r=this.tabViewport()?.nativeElement;if(!e||t.pointerId!==e.pointerId||!n||!r)return;let a=Math.abs(t.clientX-e.startX),o=Math.abs(t.clientY-e.startY);if(!e.moved&&(!e.armed&&Math.max(a,o)>nt.threshold||e.touch&&o>a&&o>nt.threshold)){this.finishDrag(!0);return}!e.armed||!e.moved&&a<nt.threshold||(e.moved||(e.moved=!0,this.dragging.set(!0)),t.preventDefault(),this.sampleDrag(t),this.previewDrag(),this.updateDragScroll())}onPointerEnd(t,e){let n=this.drag;if(!n||n.pointerId!==t.pointerId)return;let r=this.tabViewport()?.nativeElement.getBoundingClientRect(),a=r?t.clientY<r.top-nt.releaseSlop||t.clientY>r.bottom+nt.releaseSlop:!0;!e&&!a&&n.moved&&(this.sampleDrag(t),this.previewDrag(!0)),this.finishDrag(e||a)}onDragKey(t){t.key!==`Escape`||!this.drag||(t.preventDefault(),t.stopPropagation(),this.finishDrag(!0))}onTabScroll(){let t=this.tabViewport()?.nativeElement,e=this.tabList()?.nativeElement,n=this.selectionLayer()?.nativeElement;if(!t||!e||!n)return;let r=e.matches(`:dir(rtl)`)?t.clientWidth-e.offsetWidth:0;n.style.setProperty(`--bx-tab-scroll-offset`,`${r-t.scrollLeft}px`)}sampleDrag(t){let e=this.drag;e&&(e.velocity.update(t.clientX,t.timeStamp),e.lastTime=t.timeStamp,e.lastX=t.clientX,e.lastY=t.clientY)}previewDrag(t=!1){let e=this.drag,n=this.tabList()?.nativeElement;if(!e||!n)return;let r=e.geometry,a=r[0],o=r[r.length-1],s=n.getBoundingClientRect(),l=s.width/n.offsetWidth||1,u=(e.lastX-s.left)/l,p=u-e.grabOffset,v=Math.max(a.left+a.width/2,Math.min(o.left+o.width/2,p)),f=r.findIndex(Je=>Je.left+Je.width/2>=v),T=r[Math.max(0,f)],O=r[Math.max(0,f-1)],P=T.left+T.width/2-O.left-O.width/2,G=Math.max(0,Math.min(1,(v-O.left-O.width/2)/(P||1))),z=O.width+(T.width-O.width)*G,oe=O.height+(T.height-O.height)*G,me=Math.max(O.width,T.width,P)*.4,we=e.velocity.velocity(e.lastTime)/l,Ue=v<=a.left+a.width/2&&we<0||v>=o.left+o.width/2&&we>0?0:we;if(t){let Je=r.find(mr=>u>=mr.left&&u<=mr.left+mr.width),rt=u<=a.left?a:u>=o.left+o.width?o:void 0,Na=Je??rt??this.nearestReleaseTab(r,eN(u,we,me));e.candidate=Na.element===e.origin&&!rt?this.nearestReleaseTab(r,eN(v,Ue,me)):Na}let it=P?(T.width-O.width)*Ue/P:0;this.moveSelection([v-z/2,O.top+(T.top-O.top)*G,z,oe,1],[Ue-it/2,0,it,0,0])}nearestReleaseTab(t,e){let n=t[0],r=1/0;for(let a of t){let o=Math.max(a.left-e,e-a.left-a.width,0);o>=r||(n=a,r=o)}return n}updateDragScroll(){this.stopDragScroll||!this.drag?.moved||(this.stopDragScroll=zo$1((t,e)=>{let n=this.drag,r=this.tabViewport()?.nativeElement;if(!n||!r)return!1;let a=r.getBoundingClientRect(),o=n.lastY>=a.top-nt.releaseSlop&&n.lastY<=a.bottom+nt.releaseSlop,s=Math.min(nt.edgeSize,a.width/3),l=o?Math.max(-1,Math.min(1,(n.lastX-a.left-s)/s)):0,u=l<0?l:o?Math.max(0,Math.min(1,(n.lastX-a.right+s)/s)):0,p=r.scrollLeft;return r.scrollBy({left:u*nt.scrollSpeed*t,behavior:`instant`}),!u||r.scrollLeft===p?(this.stopDragScroll=void 0,!1):(n.lastTime=e,this.previewDrag(),!0)}))}geometryChanged(){let t=this.drag?.geometry,e=this.measureTabs();return!t||t.length!==e.length||e.some((n,r)=>{let a=t[r];return n.element!==a.element||n.value!==a.value||n.left!==a.left||n.top!==a.top||n.width!==a.width||n.height!==a.height})}measureTabs(){let t=this.tabs();return this.triggers().flatMap(({nativeElement:e})=>{let n=t.find(r=>r.triggerId===e.id);return!n||e.disabled?[]:[{element:e,value:n.value(),left:e.offsetLeft,top:e.offsetTop,width:e.offsetWidth,height:e.offsetHeight}]}).sort((e,n)=>e.left-n.left)}positionSelection(){if(this.drag?.moved)return;this.onTabScroll();let t=this.selection()?.nativeElement,e=this.activeTab(),n=this.triggers().find(r=>r.nativeElement.id===e?.triggerId)?.nativeElement;if(t){if(!n||!n.offsetWidth||!n.offsetHeight){t.style.visibility=`hidden`,t.removeAttribute(`data-bx-tab-lens-active`),this.revealInk(0,0,0,0),this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.selectionReady=!1,this.selectionVisible.set(!1);return}this.moveSelection([n.offsetLeft,n.offsetTop,n.offsetWidth,n.offsetHeight,this.drag?1:0]),t.style.visibility=`visible`,this.selectionReady=!0,this.selectionVisible.set(!0)}}moveSelection(t,e){let n=this.selection()?.nativeElement;n&&(this.selectionTarget=t,this.selectionMotion??=Gn$1(t,([r,a,o,s,l],[u])=>{let p=this.bxA11yService.isReducedMotion(),v=p||this.drag?.moved?0:Math.min(.035,Math.abs(u)/24e3),f=p?0:Math.max(0,Math.min(1,l)),[T,O,P,G]=this.selectionTarget,z=Math.max(Math.abs(T-r),Math.abs(O-a),Math.abs(P-o),Math.abs(G-s)),oe=Math.max(f,z/Us),me=p?0:Math.max(0,Math.min(1,(oe-va)/(1-va))),we=s*f*$s,Ue=Math.max(1,Math.round(o*(1+v)+we)),it=Math.max(1,Math.round(s*(1-v/3)+we)),Je=r+(o-Ue)/2,rt=a+(s-it)/2;n.toggleAttribute(`data-bx-tab-lens-active`,me>0),$n$1(n,{transform:`translate3d(${Je}px, ${rt}px, 0)`,width:`${Ue}px`,height:`${it}px`,"--bx-tab-lens-opacity":String(me)},!0),me>0?this.revealInk(Je,rt,Ue,it):this.revealInk(0,0,0,0)},vo.smooth),e?this.selectionMotion.track(t,this.bxA11yService.isReducedMotion()?void 0:e):this.selectionMotion.retarget(t,this.bxA11yService.isReducedMotion()||!this.selectionReady))}revealInk(t,e,n,r){let a=[];for(let o of this.inkGeometry){if(n<=0||o.left>=t+n||o.left+o.width<=t)continue;let s=o.left+o.width-t-n,l=o.top+o.height-e-r;o.element.style.clipPath=`inset(${e-o.top}px ${s}px ${l}px ${t-o.left}px round var(--bx-tab-ink-radius))`,a.push(o.element)}for(let o of this.revealedInk)a.includes(o)||o.style.removeProperty(`clip-path`);this.revealedInk=a}measureInk(){this.inkGeometry=this.inks().flatMap(({nativeElement:t})=>{let e=t.parentElement;return e?[{element:t,left:e.offsetLeft+e.clientLeft+t.offsetLeft,top:e.offsetTop+e.clientTop+t.offsetTop,width:t.offsetWidth,height:t.offsetHeight}]:[]})}finishDrag(t){let e=this.drag;e&&(this.drag=null,this.stopDragScroll?.(),this.stopDragScroll=void 0,this.dragging.set(!1),e.cleanup(),e.origin.hasPointerCapture(e.pointerId)&&e.origin.releasePointerCapture(e.pointerId),this.suppressClick=e.moved,e.moved&&!t&&this.tabs().some(n=>n.value()===e.candidate.value&&!n.disabled())&&(this.select(e.candidate.value),e.candidate.element.focus({preventScroll:!0}),e.candidate.element.scrollIntoView({block:`nearest`,inline:`nearest`})),this.positionSelection())}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-tabs`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.tabs,$n,4),e&2&&tb()},viewQuery:function(e,n){e&1&&Gy(n.tabList,Ic,5)(n.tabViewport,Rc,5)(n.selection,Ec,5)(n.selectionLayer,Pc,5)(n.triggers,Oc,5)(n.inks,kc,5),e&2&&tb(6)},hostVars:10,hostBindings:function(e,n){e&2&&Xt(`bx-tabs-underline`,n.variant()===`underline`)(`bx-tabs-has-selection`,n.selectionVisible())(`bx-tabs-draggable`,n.dragSelection())(`bx-tabs-dragging`,n.dragging())(`bx-tabs-animated`,n.hasRendered()&&!n.bxA11yService.isReducedMotion())},inputs:{variant:[1,`variant`],ariaLabel:[1,`ariaLabel`],dragSelection:[1,`dragSelection`],selectedValue:[1,`selectedValue`]},outputs:{selectedValue:`selectedValueChange`},ngContentSelectors:Ac,decls:16,vars:3,consts:[[`selectionLayer`,``],[`selection`,``],[`tabViewport`,``],[`tabList`,``],[`trigger`,``],[`tabInk`,``],[`ink`,``],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`role`,`tablist`,`aria-orientation`,`horizontal`,1,`bx-tab-header`],[1,`bx-tab-rail`],[`aria-hidden`,`true`,1,`bx-tab-selection-layer`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`bxSurfaceLocalRefraction`,``,`data-bx-surface`,`glass`,`aria-hidden`,`true`,1,`bx-tab-selection`,`bx-glass-lens`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[1,`bx-tab-viewport`,3,`scroll`],[1,`bx-tab-list`],[`bxSurface`,``,`data-bx-surface`,`glass`,`type`,`button`,`role`,`tab`,1,`bx-tab-trigger`,3,`bxSurfaceEmission`,`bxSurfaceEmissionStrength`,`--%NS%bx-tab-highlight`,`--%NS%bx-tab-selected-text`,`id`,`disabled`,`is-selected`],[1,`bx-tab-panels`],[`role`,`tabpanel`,`tabindex`,`0`,1,`bx-tab-panel`,3,`id`,`color`,`hidden`],[`bxSurface`,``,`data-bx-surface`,`glass`,`type`,`button`,`role`,`tab`,1,`bx-tab-trigger`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`lostpointercapture`,`click`,`keydown`,`bxSurfaceEmission`,`bxSurfaceEmissionStrength`,`id`,`disabled`],[1,`bx-tab-label`],[3,`ngTemplateOutlet`],[`aria-hidden`,`true`,`inert`,``,1,`bx-tab-ink`],[`size`,`16`,3,`name`,`contentTemplate`],[`role`,`tabpanel`,`tabindex`,`0`,1,`bx-tab-panel`,3,`id`,`hidden`]],template:function(e,n){e&1&&(rd$1(Lc),nd$1(0),pr$1(1,`div`,7)(2,`div`,8)(3,`div`,9,0),Jl$1(5,`span`,10,1),Fr$1(),pr$1(7,`div`,11,2),bo(`scroll`,function(){return n.onTabScroll()}),pr$1(9,`div`,12,3),Zm(11,jc,7,15,`button`,13,XT),Fr$1()()()(),pr$1(13,`div`,14),Zm(14,Uc,2,6,`div`,15,XT),Fr$1()),e&2&&($l$1(),br(`aria-label`,n.resolvedLabel()),$l$1(4),hr(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1),$l$1(6),Km(n.tabs()),$l$1(3),Km(n.tabs()))},dependencies:[Ma,lD,fD],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  gap: var(--%NS%bx-tabs-panel-gap, var(--%NS%bx-space-6, 1.5rem));
}
.bx-tab-header[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface-alt);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-tabs-header-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: var(--%NS%bx-glass-material-opacity);
  --%NS%bx-glass-radius: var(--%NS%bx-tabs-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-tabs-list-inset: 1px;
  --%NS%bx-tabs-inner-radius: max(0px, var(--%NS%bx-glass-radius) - (calc(var(--%NS%bx-tabs-header-padding-inline, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem))) + var(--%NS%bx-border-width, 1px) + var(--%NS%bx-tabs-list-inset)))) / max(0px, var(--%NS%bx-glass-radius) - (calc(var(--%NS%bx-tabs-header-padding-block, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem))) + var(--%NS%bx-border-width, 1px) + var(--%NS%bx-tabs-list-inset))));
  display: flex;
  align-self: flex-start;
  flex: none;
  box-sizing: border-box;
  width: fit-content;
  max-width: calc(100% - 2 * var(--%NS%bx-tabs-header-inset, var(--%NS%bx-space-2, 0.5rem)));
  margin-inline: var(--%NS%bx-tabs-header-inset, var(--%NS%bx-space-2, 0.5rem));
  margin-block: var(--%NS%bx-tabs-header-block-inset, var(--%NS%bx-space-2, 0.5rem));
  padding: var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem));
  padding-block: var(--%NS%bx-tabs-header-padding-block, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem)));
  padding-inline: var(--%NS%bx-tabs-header-padding-inline, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-glass-radius);
}
.bx-tab-rail[_ngcontent-%COMP%] {
  z-index: 2;
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
}
.bx-tab-viewport[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow: auto hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
}
.bx-tab-list[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
  display: flex;
  box-sizing: border-box;
  gap: var(--%NS%bx-space-1, 0.25rem);
  width: max-content;
  min-width: 100%;
  padding: var(--%NS%bx-tabs-list-inset);
}
.bx-tab-selection-layer[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  overflow: clip;
  overflow-clip-margin: var(--%NS%bx-space-3, 0.75rem);
  pointer-events: none;
}
.bx-tab-selection[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-text-primary);
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-bg-element-hover);
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-primary) 18%, transparent);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: calc(0.08 - 0.055 * var(--%NS%bx-tab-lens-opacity, 0));
  --%NS%bx-glass-decoration-opacity: 0.5;
  --%NS%bx-glass-rim-visibility: calc(0.55 + 0.45 * var(--%NS%bx-tab-lens-opacity, 0));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  --%NS%bx-glass-radius: var(--%NS%bx-tabs-item-radius, var(--%NS%bx-tabs-inner-radius));
  --%NS%bx-refraction-strength: var(--%NS%bx-tabs-refraction-strength, 0.5);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-tabs-refraction-dispersion, 0.16);
  --%NS%bx-refraction-magnification: 1;
  --%NS%bx-refraction-band: 0.85;
  --%NS%bx-refraction-min-depth: var(--%NS%bx-tabs-refraction-min-depth, 16px);
  --%NS%bx-refraction-depth-scale: var(--%NS%bx-tabs-refraction-depth-scale, 1.2);
  --%NS%bx-refraction-layer-opacity: var(--%NS%bx-tab-lens-opacity, 0);
  --%NS%bx-refraction-material-opacity: 0;
  --%NS%bx-refraction-min-blur: 0.18px;
  --%NS%bx-refraction-saturation: 1;
  --%NS%bx-refraction-contrast: 1;
  --%NS%bx-glass-blur: 0px;
  position: absolute;
  inset: 0 auto auto 0;
  box-sizing: border-box;
  visibility: hidden;
  pointer-events: none;
  translate: var(--%NS%bx-tab-scroll-offset, 0);
  transform-origin: center;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.bx-tab-selection[_ngcontent-%COMP%]:not([data-bx-tab-lens-active]) {
  --%NS%bx-refraction-layer-visibility: hidden;
}
.bx-tab-selection[data-bx-refraction=true][_ngcontent-%COMP%]:not([data-bx-reduced-transparency=true]) {
  background-color: color-mix(in srgb, var(--%NS%bx-glass-surface) calc(8% * (1 - var(--%NS%bx-tab-lens-opacity, 0))), transparent) !important;
}
.bx-tab-selection-layer[_ngcontent-%COMP%]:has(.bx-tab-selection[data-bx-refraction=true][data-bx-tab-lens-active]) {
  z-index: 1;
}
@supports not (overflow-clip-margin: 1px) {
  .bx-tab-selection-layer[_ngcontent-%COMP%] {
    --%NS%bx-tab-clip-inline: clamp(0px, var(--%NS%bx-tabs-header-inset, var(--%NS%bx-space-2, 0.5rem)) + var(--%NS%bx-tabs-header-padding-inline, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem))), var(--%NS%bx-space-3, 0.75rem));
    --%NS%bx-tab-clip-block: clamp(0px, var(--%NS%bx-tabs-header-block-inset, var(--%NS%bx-space-2, 0.5rem)) + var(--%NS%bx-tabs-header-padding-block, var(--%NS%bx-tabs-header-padding, var(--%NS%bx-space-1, 0.25rem))), var(--%NS%bx-space-3, 0.75rem));
    inset-inline: calc(-1 * var(--%NS%bx-tab-clip-inline));
    inset-block: calc(-1 * var(--%NS%bx-tab-clip-block));
  }
  .bx-tab-selection[_ngcontent-%COMP%] {
    top: var(--%NS%bx-tab-clip-block);
    left: var(--%NS%bx-tab-clip-inline);
  }
  .bx-tabs-underline[_nghost-%COMP%]   .bx-tab-selection-layer[_ngcontent-%COMP%] {
    --%NS%bx-tab-clip-inline: clamp(0px, var(--%NS%bx-tabs-header-inset, var(--%NS%bx-space-2, 0.5rem)), var(--%NS%bx-space-3, 0.75rem));
    --%NS%bx-tab-clip-block: clamp(0px, var(--%NS%bx-tabs-header-block-inset, var(--%NS%bx-space-2, 0.5rem)), var(--%NS%bx-space-3, 0.75rem));
  }
}
.bx-tabs-draggable[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%]:not(:disabled) {
  -webkit-user-select: none;
  user-select: none;
}
.bx-tabs-dragging[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%]:not(:disabled) {
  cursor: grabbing;
}
.bx-tab-trigger[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
  --%NS%bx-glass-opaque-surface: transparent;
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-radius: var(--%NS%bx-tabs-item-radius, var(--%NS%bx-tabs-inner-radius));
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-shadow: none;
  display: inline-grid;
  position: relative;
  z-index: 1;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex: none;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-glass-radius);
  font: inherit;
  font-size: 0.875rem;
  white-space: nowrap;
  cursor: pointer;
}
.bx-tab-trigger[_ngcontent-%COMP%]:hover:not(:disabled, .is-selected) {
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-bg-element-hover);
  --%NS%bx-glass-opacity: 0.15;
}
.bx-tab-trigger[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.bx-tab-trigger[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-tab-highlight, var(--%NS%bx-border-brand));
  outline-offset: -2px;
}
.bx-tab-label[_ngcontent-%COMP%], 
.bx-tab-ink[_ngcontent-%COMP%] {
  display: inline-flex;
  grid-area: 1/1;
  align-items: inherit;
  gap: inherit;
}
.bx-tab-rail[_ngcontent-%COMP%]:not(:has(.bx-tab-selection[data-bx-tab-lens-active]))   .bx-tab-trigger.is-selected[_ngcontent-%COMP%] {
  --%NS%bx-glass-text: var(--%NS%bx-tab-selected-text, var(--%NS%bx-text-brand));
}
.bx-tab-rail[_ngcontent-%COMP%]:not(:has(.bx-tab-selection[data-bx-tab-lens-active]))   .bx-tab-trigger.is-selected[_ngcontent-%COMP%]   .bx-tab-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-glass-text);
}
.bx-tab-ink[_ngcontent-%COMP%] {
  --%NS%bx-tab-ink-radius: var(--%NS%bx-tabs-item-radius, var(--%NS%bx-tabs-inner-radius));
  color: var(--%NS%bx-tab-selected-text, var(--%NS%bx-text-brand));
  clip-path: inset(100%);
  pointer-events: none;
}
.bx-tab-panels[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  max-height: var(--%NS%bx-tabs-max-panel-height, none);
  overflow: var(--%NS%bx-tabs-panel-overflow, visible);
}
[_nghost-%COMP%]:not(.bx-tabs-has-selection)   .bx-tab-trigger.is-selected[_ngcontent-%COMP%] {
  --%NS%bx-glass-text: var(--%NS%bx-tab-selected-text, var(--%NS%bx-text-brand));
  --%NS%bx-glass-surface: var(--%NS%bx-text-primary);
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-bg-element-hover);
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-primary) 18%, transparent);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: 0.055;
  --%NS%bx-glass-decoration-opacity: 0.5;
  --%NS%bx-glass-rim-visibility: 0.65;
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
}
.bx-tab-panel[_ngcontent-%COMP%] {
  min-width: 0;
}
.bx-tab-panel[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-tabs-animated[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%] {
  transition:
    background-color 0.1s ease-in-out,
    color 0.1s ease-in-out,
    box-shadow 0.1s ease-in-out;
}
.bx-tabs-underline[_nghost-%COMP%] {
  gap: var(--%NS%bx-tabs-panel-gap, 0);
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-header[_ngcontent-%COMP%] {
  align-self: stretch;
  width: auto;
  padding: 0;
  border: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-tabs-edge-radius, inherit);
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-list[_ngcontent-%COMP%] {
  gap: 0;
  border-radius: inherit;
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-4, 1rem);
  border-inline-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: 0;
  font-size: 0.8rem;
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%]:first-child {
  border-start-start-radius: var(--%NS%bx-tabs-edge-radius, inherit);
  border-end-start-radius: var(--%NS%bx-tabs-edge-radius, inherit);
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-trigger[_ngcontent-%COMP%]:last-child {
  border-start-end-radius: var(--%NS%bx-tabs-edge-radius, inherit);
  border-end-end-radius: var(--%NS%bx-tabs-edge-radius, inherit);
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-selection[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: 0;
  --%NS%bx-glass-shadow: inset 0 -2px 0 var(--%NS%bx-border-strong);
  border-radius: 0;
}
.bx-tabs-underline[_nghost-%COMP%]   .bx-tab-ink[_ngcontent-%COMP%] {
  --%NS%bx-tab-ink-radius: 0;
}
@media (forced-colors: active) {
  .bx-tab-ink[_ngcontent-%COMP%] {
    display: none;
  }
  .bx-tab-selection[_ngcontent-%COMP%] {
    display: none;
  }
  .bx-tab-trigger.is-selected[_ngcontent-%COMP%] {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}`]})};var $c=[`*`];var ir=class i{i18n=b(AC,{optional:!0});resolvedLabel=W(()=>PJ(this.label(),this.i18n));label=ne(`Loading`);size=ne(20);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-loading-indicator`]],hostAttrs:[`role`,`status`,`aria-live`,`polite`,`aria-busy`,`true`],inputs:{label:[1,`label`],size:[1,`size`]},ngContentSelectors:$c,decls:4,vars:3,consts:[[3,`size`,`decorative`]],template:function(e,n){e&1&&(rd$1(),Jl$1(0,`bx-loading-spinner`,0),pr$1(1,`span`),T1(2),Fr$1(),nd$1(3)),e&2&&(hr(`size`,n.size())(`decorative`,!0),$l$1(2),nk(n.resolvedLabel()))},dependencies:[Lt],styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-loading-gap, var(--%NS%bx-space-2, 0.5rem));
  color: var(--%NS%bx-loading-color, var(--%NS%bx-text-secondary));
  font: inherit;
  overflow-wrap: anywhere;
}`]})};var Wc=[`lightSource`];function qc(i,t){if(i&1&&Jl$1(0,`span`,5),i&2){let e=Br$1();ya$1(`inline-size`,e.buffer(),`%`),hr(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)}}var qs=class i{bxGlassLightingService=b(dD);destroyRef=b(he);i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);rendered=G(!1);heldProgress=G(null);lightSource=Xq(`lightSource`);resolvedLabel=W(()=>PJ(this.label(),this.i18n));resolvedFailureText=W(()=>PJ(this.failureText(),this.i18n));progress=W(()=>this.heldProgress()??(Number.isFinite(this.value())?Math.min(100,Math.max(0,this.value())):0));buffer=W(()=>Math.max(this.progress(),Number.isFinite(this.bufferValue())?Math.min(100,Math.max(0,this.bufferValue())):0));unknownProgress=W(()=>this.mode()===`indeterminate`||this.mode()===`query`);displayedProgress=W(()=>this.unknownProgress()?this.failed()?100:40:this.progress());mode=ne(`determinate`);value=ne(0);bufferValue=ne(100);label=ne(`Progress`);failed=ne(!1,{transform:Ge});failureText=ne(`Failed`);emissive=ne(!0,{transform:Ge});emissionIntensity=ne(.22);emissionRadius=ne(160);light;failedFillMotion;constructor(){Kt(()=>this.rendered.set(!0)),$e(()=>{this.failed()?this.heldProgress()===null&&this.heldProgress.set(Number.isFinite(this.value())?Math.min(100,Math.max(0,this.value())):0):this.heldProgress.set(null)}),$e(()=>this.syncLight()),Fk(()=>this.syncFailedFill()),this.destroyRef.onDestroy(()=>{this.light?.destroy(),this.failedFillMotion?.destroy()})}syncFailedFill(){let t=this.lightSource()?.nativeElement,e=this.unknownProgress(),n=this.failed(),r=this.bxA11yService.isReducedMotion(),a=this.progress();if(t){if(!n||!e){this.failedFillMotion&&(this.failedFillMotion.destroy(),this.failedFillMotion=void 0,t.style.removeProperty(`animation`),t.style.removeProperty(`inset-inline-start`),t.style.inlineSize=`${e?40:a}%`);return}if(!this.failedFillMotion){let l=-40+140*(t.getAnimations().find(u=>`animationName`in u&&u.animationName.includes(`bx-progress-travel`))?.effect?.getComputedTiming().progress??0);t.style.animation=`none`,this.failedFillMotion=Gn$1([l,40],([u,p])=>{$n$1(t,{"inset-inline-start":`${u}%`,"inline-size":`${Math.max(0,Math.min(100,p))}%`},!0)},vo.smooth)}this.failedFillMotion.retarget([0,100],r)}}syncLight(){let t=this.lightSource()?.nativeElement,e=this.unknownProgress()||this.progress()>0;if(!this.rendered()||!t||!e||!this.emissive()){this.light?.destroy(),this.light=void 0;return}let n={element:t,edge:`horizontal`,z:32,color:this.failed()?`var(--bx-progress-failed-color, var(--bx-text-danger))`:`var(--bx-progress-color, var(--bx-accent))`,intensity:this.emissionIntensity(),radius:this.emissionRadius(),excludeSource:!0};this.light?this.light.update(n):this.light=this.bxGlassLightingService.register(XR(t),n)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-progress-bar`]],viewQuery:function(e,n){e&1&&Gy(n.lightSource,Wc,5),e&2&&tb()},hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`],hostVars:11,hostBindings:function(e,n){e&2&&(br(`aria-valuenow`,n.unknownProgress()?n.failed()?100:null:n.progress())(`aria-label`,n.resolvedLabel())(`aria-valuetext`,n.failed()?n.resolvedFailureText():null),Xt(`is-indeterminate`,n.unknownProgress())(`is-reduced-motion`,n.bxA11yService.isReducedMotion())(`is-failed`,n.failed())(`is-query`,n.mode()===`query`))},inputs:{mode:[1,`mode`],value:[1,`value`],bufferValue:[1,`bufferValue`],label:[1,`label`],failed:[1,`failed`],failureText:[1,`failureText`],emissive:[1,`emissive`],emissionIntensity:[1,`emissionIntensity`],emissionRadius:[1,`emissionRadius`]},decls:5,vars:9,consts:[[`lightSource`,``],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-progress-track`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[1,`bx-progress-channel`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-progress-buffer`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`,`inline-size`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-progress-value`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-progress-buffer`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`]],template:function(e,n){e&1&&(Jl$1(0,`span`,1),pr$1(1,`span`,2),Xl$1(2,qc,1,4,`span`,3),Jl$1(3,`span`,4,0),Fr$1()),e&2&&(hr(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1),$l$1(2),Ql$1(n.mode()===`buffer`?2:-1),$l$1(),ya$1(`visibility`,!n.unknownProgress()&&n.progress()===0?`hidden`:null)(`inline-size`,n.displayedProgress(),`%`),hr(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1))},dependencies:[lD],styles:[`
@property --%NS%bx-progress-resolved-color { syntax: "<color>"; inherits: true; initial-value: transparent; }
[_nghost-%COMP%] {
  --%NS%bx-progress-resolved-color: var(--%NS%bx-progress-color, var(--%NS%bx-accent));
  transition-property: --bx-progress-resolved-color;
  transition-duration: calc(var(--%NS%bx-progress-color-duration, 180ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease-out;
  display: block;
  position: relative;
  inline-size: 100%;
  block-size: var(--%NS%bx-progress-height, var(--%NS%bx-space-2, 0.5rem));
  overflow: hidden;
  border-radius: var(--%NS%bx-progress-radius, var(--%NS%bx-rounded-pill, 9999px));
}
.is-reduced-motion[_nghost-%COMP%] {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  [_nghost-%COMP%] {
    transition: none;
  }
}
.is-failed[_nghost-%COMP%] {
  --%NS%bx-progress-resolved-color: var(--%NS%bx-progress-failed-color, var(--%NS%bx-text-danger));
}
.bx-progress-channel[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  overflow: clip;
  border-radius: inherit;
}
.bx-progress-track[_ngcontent-%COMP%], 
.bx-progress-value[_ngcontent-%COMP%], 
.bx-progress-buffer[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-progress-resolved-color);
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-radius: var(--%NS%bx-progress-radius, var(--%NS%bx-rounded-pill, 9999px));
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-min-opacity: var(--%NS%bx-progress-fill-opacity, 1);
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-progress-light-opacity, 1);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-progress-rim-opacity, 1);
  display: block;
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  min-inline-size: 0;
  border: 0;
  border-radius: var(--%NS%bx-glass-radius);
  background: var(--%NS%bx-glass-surface);
}
.bx-progress-track[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-progress-track, var(--%NS%bx-bg-element));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-progress-track-opacity, 0);
  --%NS%bx-glass-edge: var(--%NS%bx-progress-border, color-mix(in srgb, var(--%NS%bx-border-strong) 35%, transparent));
  inset-inline-end: 0;
  box-sizing: border-box;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
}
.bx-progress-value[_ngcontent-%COMP%], 
.bx-progress-buffer[_ngcontent-%COMP%] {
  inset-block: min(var(--%NS%bx-progress-core-inset, calc(var(--%NS%bx-space-1, 0.25rem) / 4)), var(--%NS%bx-progress-height, var(--%NS%bx-space-2, 0.5rem)) / 4);
}
.bx-progress-value[_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: 0 0 var(--%NS%bx-space-1, 0.25rem) color-mix(in srgb, var(--%NS%bx-progress-resolved-color) 35%, transparent);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-progress-core-rim-opacity, 0.35);
}
.bx-progress-value[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: inherit;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse at center,
      rgba(255, 255, 255, 0.24),
      transparent 75%),
    linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.18),
      transparent 40%,
      transparent 60%,
      rgba(0, 0, 0, 0.18));
}
.bx-progress-buffer[_ngcontent-%COMP%] {
  opacity: 0.3;
}
.is-indeterminate[_nghost-%COMP%]   .bx-progress-value[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_bx-progress-travel 1.3s ease-in-out infinite;
}
.is-query[_nghost-%COMP%] {
  transform: scaleX(-1);
}
[_nghost-%COMP%]:dir(rtl)   .bx-progress-value[_ngcontent-%COMP%] {
  animation-direction: reverse;
}
.is-reduced-motion[_nghost-%COMP%]   .bx-progress-value[_ngcontent-%COMP%] {
  animation: none;
}
@media (forced-colors: active) {
  [_nghost-%COMP%] {
    background: Canvas;
    outline: 1px solid CanvasText;
  }
  .bx-progress-value[_ngcontent-%COMP%]::after {
    display: none;
  }
  .bx-progress-track[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: Canvas;
    --%NS%bx-glass-opaque-surface: Canvas;
  }
  .bx-progress-value[_ngcontent-%COMP%], 
   .bx-progress-buffer[_ngcontent-%COMP%] {
    --%NS%bx-glass-surface: Highlight;
    --%NS%bx-glass-opaque-surface: Highlight;
  }
}
@keyframes _ngcontent-%COMP%_bx-progress-travel {
  from {
    inset-inline-start: -40%;
  }
  to {
    inset-inline-start: 100%;
  }
}`]})};var Gs=class i{elementRef=b(ye);overlay=b(Ad$1);bxOverlayPositionService=b(Cw);overlayContext=b(He,{optional:!0});scrollLockService=b(Aw);bxA11yService=b(Lo$1);ngZone=b(de);viewContainerRef=b(fo);isBrowser=dt(b(Ue));scrollLockId=LK();_isOpen=G(!1);_state=G(`closed`);overlayId=G(null);isOpen=this._isOpen.asReadonly();state=this._state.asReadonly();bxDropdown=ne.required();placement=ne(`bottom`);bxTransition=ne(`fade`);overlayRef=null;transition=null;subscriptions=new Te;revision=0;disconnectTheme;disconnectLighting;constructor(){b(he).onDestroy(()=>{++this.revision,this.dispose()}),$e(()=>{this.bxA11yService.isReducedMotion()&&this.transition&&(++this.revision,this.transition.destroy(),this.transition=null,this.isOpen()?this._state.set(`open`):this.dispose())})}toggle(t){this.isDisabled()||(t?.stopPropagation(),this.isOpen()?this.close():this.open())}onTriggerKeydown(t){if(this.bxTransition()===`none`||this.isDisabled()||this.isEditing(t.target)||t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;t.preventDefault(),t.stopPropagation(),this.open();let e=this.menuItems();(t.key===`ArrowUp`?e[e.length-1]:e[0])?.focus({preventScroll:!0})}open(){if(!this.isBrowser||this.isOpen()||this.isDisabled())return;let t=++this.revision;this._isOpen.set(!0),this._state.set(`opening`),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.elementRef.nativeElement}),this.overlayRef||this.attachOverlay();let e=this.overlayRef;if(e)if(e.overlayElement.inert=!1,e.overlayElement.style.removeProperty(`pointer-events`),this.bxTransition()!==`none`&&!this.bxA11yService.isReducedMotion()){let n=this.transition??=this.ngZone.runOutsideAngular(()=>QR(this.elementRef.nativeElement,e.overlayElement,{anchor:`trigger`}));this.ngZone.runOutsideAngular(()=>n.enter()).then(()=>{t===this.revision&&this.isOpen()&&this.ngZone.run(()=>this._state.set(`open`))}).catch(()=>{t===this.revision&&this.isOpen()&&(this.transition?.destroy(),this.transition=null,this._state.set(`open`))})}else this._state.set(`open`)}close(t=!1){if(!this.overlayRef||!this.isOpen())return;let e=++this.revision,n=this.overlayRef;this._isOpen.set(!1),this._state.set(`closing`),this.scrollLockService.enableScroll(this.scrollLockId);let r=this.elementRef.nativeElement;(t||n.overlayElement.contains(r.ownerDocument.activeElement))&&r.focus({preventScroll:!0}),n.overlayElement.inert=!0,n.overlayElement.style.pointerEvents=`none`;let a=this.transition;a&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>a.exit()).then(()=>{e===this.revision&&!this.isOpen()&&this.ngZone.run(()=>this.dispose())}).catch(()=>{e===this.revision&&!this.isOpen()&&this.dispose()}):this.dispose()}onDocumentClick(t){if(!this.overlayRef?.hasAttached()||!this.isOpen())return;let e=t.target;if(!e||this.elementRef.nativeElement.contains(e))return;(!UN(this.overlayRef.overlayElement,e)||this.bxTransition()===`none`||e instanceof Element&&e.closest(`button, a, [role="menuitem"]`))&&this.close()}attachOverlay(){let t=this.bxOverlayPositionService.getElementStrategy(this.elementRef.nativeElement,this.placement(),4),e=this.overlay.create({positionStrategy:t,scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.overlayContext?.useTopLayer||!!this.elementRef.nativeElement.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`),hasBackdrop:this.bxTransition()===`none`,backdropClass:`cdk-overlay-transparent-backdrop`});this.overlayRef=e,this.overlayId.set(e.overlayElement.id||null),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>OK(this.elementRef.nativeElement,e.overlayElement)),this.disconnectLighting=YR(e.overlayElement,this.elementRef.nativeElement),this.subscriptions=new Te,this.subscriptions.add(this.ngZone.runOutsideAngular(()=>SK(e,this.elementRef.nativeElement,{onPosition:()=>this.transition?.refresh()}))),this.subscriptions.add(e.backdropClick().subscribe(()=>this.close())),this.subscriptions.add(e.outsidePointerEvents().subscribe(r=>{r.type===`auxclick`&&r.button===2||!UN(this.elementRef.nativeElement,r.target)&&!UN(e.overlayElement,r.target)&&this.close()})),this.subscriptions.add(e.keydownEvents().subscribe(r=>{r.key===`Escape`&&this.isOpen()?(r.preventDefault(),r.stopPropagation(),this.close(!0)):!r.defaultPrevented&&this.bxTransition()!==`none`&&this.isOpen()&&this.navigateMenu(r)})),e.attach(new Pa(this.bxDropdown(),this.viewContainerRef)).detectChanges(),e.updatePosition()}isDisabled(){let t=this.elementRef.nativeElement;return t.hasAttribute(`disabled`)||t.getAttribute(`aria-disabled`)===`true`}menuItems(){let t=this.overlayRef?.overlayElement;return t?Array.from(t.querySelectorAll(`button, a[href], [role="menuitem"]`)).filter(e=>{if(e.matches(`:disabled, [disabled], [aria-disabled="true"]`)||e.closest(`[aria-disabled="true"]`)||e.closest(`[hidden], [inert], [aria-hidden="true"]`)||e.tabIndex<0&&!e.hasAttribute(`tabindex`))return!1;let n=e.ownerDocument.defaultView?.getComputedStyle(e);return!!n&&n.display!==`none`&&n.visibility!==`hidden`&&e.getClientRects().length>0}):[]}navigateMenu(t){if(this.isEditing(t.target)||!(t.target instanceof Node)||!this.overlayRef?.overlayElement.contains(t.target)||![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key))return;let e=this.menuItems();if(!e.length)return;let n=e.indexOf(this.elementRef.nativeElement.ownerDocument.activeElement),r;t.key===`Home`?r=0:t.key===`End`?r=e.length-1:t.key===`ArrowDown`?r=n<0?0:(n+1)%e.length:r=n<0?e.length-1:(n-1+e.length)%e.length,t.preventDefault(),t.stopPropagation(),e[r].focus({preventScroll:!0})}isEditing(t){return t instanceof Element&&!!t.closest(`input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]`)}dispose(){this.disconnectTheme?.(),this.disconnectTheme=void 0,this.transition?.destroy(),this.transition=null,this.subscriptions.unsubscribe(),this.overlayRef?.dispose(),this.overlayRef=null,this.scrollLockService.enableScroll(this.scrollLockId),this.disconnectLighting?.(),this.disconnectLighting=void 0,this.overlayId.set(null),this._isOpen.set(!1),this._state.set(`closed`)}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxDropdown`,``]],hostVars:3,hostBindings:function(e,n){e&1&&bo(`click`,function(a){return n.toggle(a)})(`keydown`,function(a){return n.onTriggerKeydown(a)})(`click`,function(a){return n.onDocumentClick(a)},uI),e&2&&br(`aria-expanded`,n.isOpen())(`aria-haspopup`,`menu`)(`aria-controls`,n.overlayId())},inputs:{bxDropdown:[1,`bxDropdown`],placement:[1,`placement`],bxTransition:[1,`bxTransition`]},exportAs:[`bxDropdown`]})};var Wn=class i{elementRef=b(ye);static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxIconStart`,``],[``,`bxIconEnd`,``]],hostAttrs:[2,`display`,`inline-flex`,`align-items`,`center`,`flex`,`none`]})};var bn={primary:{text:`var(--bx-text-brand)`,fill:`var(--bx-primary)`,onFill:`var(--bx-on-primary)`,tonal:`var(--bx-primary-subtle)`,border:`var(--bx-border-brand)`},accent:{text:`var(--bx-text-accent)`,fill:`var(--bx-accent)`,onFill:`var(--bx-on-accent)`,tonal:`var(--bx-accent-subtle)`,border:`var(--bx-border-accent)`},neutral:{text:`var(--bx-text-primary)`,fill:`var(--bx-bg-element-active)`,onFill:`var(--bx-text-primary)`,tonal:`var(--bx-bg-element)`,border:`var(--bx-border-strong)`},success:{text:`var(--bx-text-success)`,readableText:`var(--bx-text-success-readable, var(--bx-text-success))`,fill:`var(--bx-bg-success)`,onFill:`var(--bx-on-success, var(--bx-text-success))`,tonal:`var(--bx-bg-success-subtle)`,border:`var(--bx-border-success)`},danger:{text:`var(--bx-text-danger)`,readableText:`var(--bx-text-danger-readable, var(--bx-text-danger))`,fill:`var(--bx-bg-danger)`,onFill:`var(--bx-on-danger, var(--bx-text-danger))`,tonal:`var(--bx-bg-danger-subtle)`,border:`var(--bx-border-danger)`},info:{text:`var(--bx-text-info)`,readableText:`var(--bx-text-info-readable, var(--bx-text-info))`,fill:`var(--bx-bg-info)`,onFill:`var(--bx-on-info, var(--bx-text-info))`,tonal:`var(--bx-bg-info-subtle)`,border:`var(--bx-border-info)`},warn:{text:`var(--bx-text-warn)`,readableText:`var(--bx-text-warn-readable, var(--bx-text-warn))`,fill:`var(--bx-bg-warn)`,onFill:`var(--bx-on-warn, var(--bx-text-warn))`,tonal:`var(--bx-bg-warn-subtle)`,border:`var(--bx-border-warn)`}};function ya(i,t){if(i==null)return``;if(typeof i==`string`)return i;if(!Number.isFinite(i))return``;try{return new Intl.NumberFormat(t).format(i)}catch{return String(i)}}var Gc=[[[``,`bxIconStart`,``]],[[``,`bxIconEnd`,``]]];var Kc=[`[bxIconStart]`,`[bxIconEnd]`];function Zc(i,t){if(i&1&&Jl$1(0,`bx-icon`,3),i&2){let e=Br$1(2);hr(`name`,t)(`size`,e.resolvedIconSize())}}function Xc(i,t){if(i&1&&Xl$1(0,Zc,1,2,`bx-icon`,3),i&2){let e,n=Br$1();Ql$1((e=n.resolvedLeadingIcon())?0:-1,e)}}function Yc(i,t){if(i&1&&(pr$1(0,`span`,1),T1(1),Fr$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedLeadingNumber())}}function Qc(i,t){if(i&1&&(pr$1(0,`span`,2),T1(1),Fr$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedText())}}function Jc(i,t){if(i&1&&(pr$1(0,`span`,1),T1(1),Fr$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedTrailingNumber())}}function eu(i,t){if(i&1&&Jl$1(0,`bx-icon`,3),i&2){let e=Br$1(2);hr(`name`,t)(`size`,e.resolvedIconSize())}}function tu(i,t){if(i&1&&Xl$1(0,eu,1,2,`bx-icon`,3),i&2){let e,n=Br$1();Ql$1((e=n.resolvedTrailingIcon())?0:-1,e)}}var Ks=class i{i18n=b(AC,{optional:!0});iconContent=jk(Wn);textOverflow=Xq(ht);resolvedText=W(()=>PJ(this.text(),this.i18n));resolvedTooltip=W(()=>{let t=this.tooltip()??this.config().tooltip;return t!==void 0?PJ(t,this.i18n):Ji(this.resolvedText(),this.textOverflow()?.truncated()??!1,this.tooltipOnTruncate()??this.config().tooltipOnTruncate??!0)});resolvedAriaLabel=W(()=>PJ(this.ariaLabel(),this.i18n));resolvedVariant=W(()=>this.variant()??this.config().variant??`tonal`);resolvedSize=W(()=>this.size()??this.config().size??`medium`);resolvedLeadingIcon=W(()=>this.leadingIcon()??this.config().leadingIcon);resolvedTrailingIcon=W(()=>this.trailingIcon()??this.config().trailingIcon);resolvedIconSize=W(()=>this.iconSize()??this.config().iconSize??`16`);resolvedLeadingNumber=W(()=>(this.i18n?.version?.(),ya(this.leadingNumber()===void 0?this.config().leadingNumber:this.leadingNumber(),this.locale())));resolvedTrailingNumber=W(()=>(this.i18n?.version?.(),ya(this.trailingNumber()===void 0?this.config().trailingNumber:this.trailingNumber(),this.locale())));palette=W(()=>bn[this.color()??this.config().color??`accent`]);isNumberOnly=W(()=>!this.iconContent()&&!this.resolvedText()&&!this.resolvedLeadingIcon()&&!this.resolvedTrailingIcon()&&!!this.resolvedLeadingNumber()!=!!this.resolvedTrailingNumber());opaque=ne(void 0);text=ne(void 0);config=ne({});color=ne(void 0);variant=ne(void 0);size=ne(void 0);disabled=ne(!1,{transform:Ge});leadingIcon=ne(void 0);trailingIcon=ne(void 0);iconSize=ne(void 0);leadingNumber=ne(void 0);trailingNumber=ne(void 0);locale=ne(void 0);tooltip=ne(void 0);tooltipOnTruncate=ne(void 0);tooltipPlacement=ne(`top`);ariaLabel=ne(void 0);focusable=ne(!0);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-tag`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.iconContent,Wn,5),e&2&&tb()},viewQuery:function(e,n){e&1&&Gy(n.textOverflow,ht,5),e&2&&tb()},hostVars:10,hostBindings:function(e,n){e&2&&ya$1(`--%NS%bx-tag-role-text`,n.palette().readableText??n.palette().text)(`--%NS%bx-tag-role-fill`,n.palette().fill)(`--%NS%bx-tag-role-on-fill`,n.palette().onFill)(`--%NS%bx-tag-role-tonal`,n.palette().tonal)(`--%NS%bx-tag-role-border`,n.palette().border)},inputs:{opaque:[1,`opaque`],text:[1,`text`],config:[1,`config`],color:[1,`color`],variant:[1,`variant`],size:[1,`size`],disabled:[1,`disabled`],leadingIcon:[1,`leadingIcon`],trailingIcon:[1,`trailingIcon`],iconSize:[1,`iconSize`],leadingNumber:[1,`leadingNumber`],trailingNumber:[1,`trailingNumber`],locale:[1,`locale`],tooltip:[1,`tooltip`],tooltipOnTruncate:[1,`tooltipOnTruncate`],tooltipPlacement:[1,`tooltipPlacement`],ariaLabel:[1,`ariaLabel`],focusable:[1,`focusable`]},ngContentSelectors:Kc,decls:8,vars:21,consts:[[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`bxTooltipTouch`,`longpress`,1,`bx-tag`,3,`bxSurfaceInteractive`,`bxReducedTransparency`,`bxTooltip`,`placement`],[1,`bx-tag-number`],[`bxTruncate`,``,1,`bx-tag-text`],[3,`name`,`size`]],template:function(e,n){e&1&&(rd$1(Gc),pr$1(0,`span`,0),nd$1(1,0,null,Xc,1,1),Xl$1(3,Yc,2,1,`span`,1),Xl$1(4,Qc,2,1,`span`,2),Xl$1(5,Jc,2,1,`span`,1),nd$1(6,1,null,tu,1,1),Fr$1()),e&2&&(Xt(`is-filled`,n.resolvedVariant()===`filled`)(`is-outlined`,n.resolvedVariant()===`outlined`)(`is-small`,n.resolvedSize()===`small`)(`is-disabled`,n.disabled())(`is-number-only`,n.isNumberOnly()),hr(`bxSurfaceInteractive`,!1)(`bxReducedTransparency`,n.opaque()??n.config().opaque?!0:void 0)(`bxTooltip`,n.resolvedTooltip())(`placement`,n.tooltipPlacement()),br(`aria-disabled`,n.disabled()?`true`:null)(`role`,n.resolvedAriaLabel()?`group`:null)(`aria-label`,n.resolvedAriaLabel()||null)(`tabindex`,n.resolvedTooltip()&&n.focusable()?0:null),$l$1(3),Ql$1(n.resolvedLeadingNumber()?3:-1),$l$1(),Ql$1(n.resolvedText()?4:-1),$l$1(),Ql$1(n.resolvedTrailingNumber()?5:-1))},dependencies:[fD,At,ht,lD],styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  min-inline-size: 0;
  max-inline-size: 100%;
  vertical-align: middle;
}
.bx-tag[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-tag-background, color-mix(in srgb, var(--%NS%bx-bg-surface) 92%, var(--%NS%bx-tag-role-fill)));
  --%NS%bx-glass-text: var(--%NS%bx-tag-color, var(--%NS%bx-tag-role-text));
  --%NS%bx-glass-edge: var(--%NS%bx-tag-border, color-mix(in srgb, var(--%NS%bx-tag-role-border) 18%, transparent));
  --%NS%bx-glass-radius: var(--%NS%bx-tag-radius, var(--%NS%bx-rounded-sm, 0.25rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-tag-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-tag-min-opacity, 0);
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-tag-light-opacity, 1);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-tag-rim-opacity, 1);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 0;
  max-inline-size: 100%;
  box-sizing: border-box;
  gap: var(--%NS%bx-tag-gap, var(--%NS%bx-space-1, 0.25rem));
  padding: var(--%NS%bx-tag-padding, var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
  font: inherit;
  font-size: var(--%NS%bx-tag-font-size, 0.8125rem);
  line-height: 1.4;
  white-space: nowrap;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-tag[_ngcontent-%COMP%]:not(.is-number-only) {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-tag.is-filled[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-tag-background, var(--%NS%bx-tag-role-fill));
  --%NS%bx-glass-text: var(--%NS%bx-tag-color, var(--%NS%bx-tag-role-on-fill));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-tag-fill-opacity, 1);
}
.bx-tag.is-outlined[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-tag-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-opacity: var(--%NS%bx-tag-outline-opacity, var(--%NS%bx-glass-material-opacity, 0.5));
}
.bx-tag.is-small[_ngcontent-%COMP%] {
  font-size: var(--%NS%bx-tag-font-size, 0.75rem);
  padding-block: 0.125rem;
}
.bx-tag.is-disabled[_ngcontent-%COMP%] {
  opacity: var(--%NS%bx-tag-disabled-opacity, 0.5);
}
.bx-tag.is-number-only[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: 50%;
  inline-size: max-content;
  min-inline-size: var(--%NS%bx-tag-number-size, 1.875rem);
  aspect-ratio: 1;
  padding-block: 0;
  padding-inline: var(--%NS%bx-tag-number-padding, 0.35em);
}
.bx-tag.is-number-only.is-small[_ngcontent-%COMP%] {
  min-inline-size: var(--%NS%bx-tag-number-size, 1.5rem);
}
.bx-tag[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.bx-tag-number[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-inline-size: 1.1em;
  padding-inline: 0.25em;
  border-radius: var(--%NS%bx-tag-counter-radius, var(--%NS%bx-rounded-sm, 0.25rem));
  background: var(--%NS%bx-tag-counter-background, color-mix(in srgb, currentcolor 12%, transparent));
  font-variant-numeric: tabular-nums;
}
.is-number-only[_ngcontent-%COMP%]   .bx-tag-number[_ngcontent-%COMP%] {
  background: transparent;
  padding: 0;
}
@media (forced-colors: active) {
  .bx-tag.is-disabled[_ngcontent-%COMP%] {
    color: GrayText;
    border-color: GrayText;
    opacity: 1;
  }
}
@media (forced-colors: active), (prefers-contrast: more) {
  .bx-tag[_ngcontent-%COMP%] {
    --%NS%bx-glass-edge: var(--%NS%bx-tag-border, var(--%NS%bx-tag-role-border));
  }
}`]})};var rr=new T(`BX_ACCORDION_COORDINATOR`);var nu=[`*`];function iu(i,t){if(i&1&&Hs$1(0,4),i&2){let e=Br$1();hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.titleContext())}}function ru(i,t){if(i&1&&T1(0),i&2){let e=Br$1();ob(` `,e.resolvedTitle(),` `)}}function au(i,t){if(i&1&&(pr$1(0,`span`,5),Hs$1(1,4),Fr$1()),i&2){let e=Br$1();$l$1(),hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.titleContext())}}function ou(i,t){i&1&&Hs$1(0,10),i&2&&hr(`ngTemplateOutlet`,t)}var qn=class i{i18n=b(AC,{optional:!0});coordinator=b(rr,{optional:!0});nativeElement=b(ye).nativeElement;bxA11yService=b(Lo$1);generatedId=`bx-collapsible-`+LK();hasRendered=G(!1);resolvedTitle=W(()=>PJ(this.title(),this.i18n));level=W(()=>Number.isFinite(this.headingLevel())?Math.max(1,Math.min(6,Math.floor(this.headingLevel()))):3);titleContext=W(()=>({$implicit:this.resolvedTitle(),expanded:this.expanded()}));isReadonly=W(()=>this.readonly()||this.readOnly());panelId=W(()=>(this.id()??this.generatedId)+`-panel`);triggerId=W(()=>(this.id()??this.generatedId)+`-trigger`);id=ne(void 0);title=ne.required();titleTemplate=ne();trailingTemplate=ne();expanded=Kq(!1);disabled=ne(!1,{transform:Ge});readonly=ne(!1,{transform:Ge});readOnly=ne(!1,{transform:Ge});headingLevel=ne(3);contentTemplate=ne(void 0);region=ne(!1,{transform:Ge});constructor(){Kt(()=>this.hasRendered.set(!0)),$e(()=>{if(this.expanded())return;this.nativeElement.querySelector(`.bx-collapsible-reveal`)?.contains(this.nativeElement.ownerDocument.activeElement)&&this.focus()})}toggle(){this.disabled()||this.isReadonly()||(this.expanded()||this.coordinator?.requestExpansion(this.panelId()),this.expanded.update(t=>!t))}focus(){this.nativeElement.querySelector(`[data-bx-collapsible-trigger]`)?.focus({preventScroll:!0})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-collapsible`],[`bx-accordion-item`]],inputs:{id:[1,`id`],title:[1,`title`],titleTemplate:[1,`titleTemplate`],trailingTemplate:[1,`trailingTemplate`],expanded:[1,`expanded`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`],headingLevel:[1,`headingLevel`],contentTemplate:[1,`contentTemplate`],region:[1,`region`]},outputs:{expanded:`expandedChange`},ngContentSelectors:nu,decls:13,vars:21,consts:[[`bxSurface`,``,1,`bx-collapsible`,3,`bxSurfaceInteractive`],[`role`,`heading`],[`bxSurface`,``,`type`,`button`,`data-bx-collapsible-trigger`,``,1,`bx-collapsible-trigger`,3,`click`,`bxSurfaceEmission`,`id`,`disabled`],[1,`bx-collapsible-title`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`bx-collapsible-trailing`],[`size`,`20`,3,`name`],[1,`bx-collapsible-reveal`,3,`id`],[1,`bx-collapsible-clip`],[1,`bx-collapsible-content`],[3,`ngTemplateOutlet`]],template:function(e,n){if(e&1&&(rd$1(),pr$1(0,`div`,0)(1,`div`,1)(2,`button`,2),bo(`click`,function(){return n.toggle()}),pr$1(3,`span`,3),Xl$1(4,iu,1,2,`ng-container`,4)(5,ru,1,1),Fr$1(),Xl$1(6,au,2,2,`span`,5),Jl$1(7,`bx-icon`,6),Fr$1()(),pr$1(8,`div`,7)(9,`div`,8)(10,`div`,9),nd$1(11),Xl$1(12,ou,1,1,`ng-container`,10),Fr$1()()()()),e&2){let r,a,o;hr(`bxSurfaceInteractive`,!1),$l$1(),br(`aria-level`,n.level()),$l$1(),hr(`bxSurfaceEmission`,!1)(`id`,n.triggerId())(`disabled`,n.disabled()),br(`aria-disabled`,n.isReadonly()?`true`:null)(`aria-expanded`,n.expanded())(`aria-controls`,n.panelId()),$l$1(2),Ql$1((r=n.titleTemplate())?4:5,r),$l$1(2),Ql$1((a=n.trailingTemplate())?6:-1,a),$l$1(),hr(`name`,n.expanded()?`chevron-up`:`chevron-down`),$l$1(),Xt(`is-expanded`,n.expanded())(`is-animated`,n.hasRendered()&&!n.bxA11yService.isReducedMotion()),hr(`id`,n.panelId()),br(`aria-hidden`,!n.expanded())(`inert`,n.expanded()?null:``)(`role`,n.region()?`region`:null)(`aria-labelledby`,n.region()?n.triggerId():null),$l$1(4),Ql$1((o=n.expanded()&&n.contentTemplate())?12:-1,o)}},dependencies:[fD,lD,Ma],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.bx-collapsible[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-collapsible-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-edge: var(--%NS%bx-collapsible-border, color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent));
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-radius: var(--%NS%bx-collapsible-radius, var(--%NS%bx-rounded-md, 0.5rem));
  --%NS%bx-glass-shadow: none;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-collapsible[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-collapsible[_ngcontent-%COMP%] {
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
}
.bx-collapsible[_ngcontent-%COMP%]    > [role=heading][_ngcontent-%COMP%] {
  corner-shape: inherit;
}
.bx-collapsible-trigger[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-opacity: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-shadow: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
  inline-size: 100%;
  min-block-size: var(--%NS%bx-space-12, 3rem);
  padding: var(--%NS%bx-collapsible-padding, var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-4, 1rem));
  border: 0;
  border-radius: max(0px, var(--%NS%bx-glass-radius) - (var(--%NS%bx-border-width, 1px)));
  corner-shape: inherit;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
}
.bx-collapsible-trigger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.bx-collapsible-trigger[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
.bx-collapsible-trigger[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true]) {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-element-hover);
  --%NS%bx-glass-opacity: 1;
  background: var(--%NS%bx-bg-element-hover);
}
.bx-collapsible-trigger[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.bx-collapsible-trigger[_ngcontent-%COMP%]:disabled {
  --%NS%bx-glass-text: var(--%NS%bx-text-disabled);
  color: var(--%NS%bx-text-disabled);
  opacity: var(--%NS%bx-disabled-opacity, 0.5);
  cursor: not-allowed;
}
.bx-collapsible-trigger[aria-disabled=true][_ngcontent-%COMP%] {
  cursor: default;
}
.bx-collapsible-trigger[aria-expanded=true][_ngcontent-%COMP%] {
  border-end-start-radius: 0;
  border-end-end-radius: 0;
}
.bx-collapsible-content[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-collapsible-content-padding, var(--%NS%bx-space-4, 1rem));
  overflow-wrap: anywhere;
}
.bx-collapsible-reveal[_ngcontent-%COMP%] {
  display: grid;
  grid-template-rows: 0fr;
}
.bx-collapsible-reveal.is-expanded[_ngcontent-%COMP%] {
  grid-template-rows: 1fr;
}
.bx-collapsible-reveal.is-animated[_ngcontent-%COMP%] {
  transition: grid-template-rows var(--%NS%bx-collapsible-duration, 120ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.bx-collapsible-clip[_ngcontent-%COMP%] {
  min-block-size: 0;
  overflow: hidden;
}
.bx-collapsible-title[_ngcontent-%COMP%] {
  flex: 1 1 auto;
}
.bx-collapsible-trailing[_ngcontent-%COMP%] {
  display: flex;
  flex: 0 1 auto;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-2, 0.5rem);
}`]})};var su=[`*`];var Zs=class i{items=Jq(qn);multiple=ne(!1,{transform:Ge});previousOpened=[];constructor(){$e(()=>{let t=this.items().filter(n=>n.expanded());if(!this.multiple()&&t.length>1){let n=t.find(r=>!this.previousOpened.includes(r))??t[0];pe(()=>t.filter(r=>r!==n).forEach(r=>r.expanded.set(!1))),this.previousOpened=[n]}else this.previousOpened=t})}requestExpansion(t){this.multiple()||this.items().filter(e=>e.panelId()!==t).forEach(e=>e.expanded.set(!1))}collapseAll(){this.items().forEach(t=>t.expanded.set(!1))}onKeydown(t){if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key))return;let e=this.items().filter(a=>!a.disabled()),n=e.findIndex(a=>a.triggerId()===t.target.id);if(n<0)return;let r=t.key===`Home`?0:t.key===`End`?e.length-1:(n+(t.key===`ArrowDown`?1:-1)+e.length)%e.length;t.preventDefault(),t.stopPropagation(),e[r].focus()}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-accordion`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.items,qn,4),e&2&&tb()},hostBindings:function(e,n){e&1&&bo(`keydown`,function(a){return n.onKeydown(a)})},inputs:{multiple:[1,`multiple`]},features:[Qt([{provide:rr,useExisting:At$1(()=>i)}])],ngContentSelectors:su,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[_nghost-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-accordion-gap, var(--%NS%bx-space-2, 0.5rem));
  min-inline-size: 0;
}`]})};var Xs={default:`neutral`,info:`info`,danger:`danger`,warning:`warn`,success:`success`};var Ys={default:`message-square`,info:`info`,danger:`circle-alert`,warning:`triangle-alert`,success:`circle-check`};var lu=[`surface`];var du=[[[``,`bxIconStart`,``]],`*`,[[``,`bxAlertActions`,``]]];var cu=[`[bxIconStart]`,`*`,`[bxAlertActions]`];function uu(i,t){if(i&1&&Jl$1(0,`bx-icon`,6),i&2){let e=Br$1();hr(`name`,e.icon())}}function pu(i,t){if(i&1&&(pr$1(0,`div`,3),T1(1),Fr$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedTitle())}}function mu(i,t){if(i&1&&(pr$1(0,`div`),T1(1),Fr$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedMessage())}}function bu(i,t){if(i&1){let e=eb();pr$1(0,`button`,7),bo(`click`,function(){tl$1(e);let r=Br$1();return ol$1(r.dismiss())}),Jl$1(1,`bx-icon`,8),Fr$1()}if(i&2){let e=Br$1();br(`aria-label`,e.resolvedDismissLabel())}}var Qs=class i{i18n=b(AC,{optional:!0});nativeElement=b(ye).nativeElement;injector=b(le);destroyRef=b(he);bxGlassLightingService=b(dD);rendered=G(!1);surface=Xq(`surface`);palette=W(()=>bn[Xs[this.tone()]]);icon=W(()=>Ys[this.tone()]);resolvedTitle=W(()=>PJ(this.title(),this.i18n));resolvedMessage=W(()=>PJ(this.message(),this.i18n));resolvedDismissLabel=W(()=>PJ(this.dismissLabel(),this.i18n));tone=ne(`default`);glassiness=ne(`auto`);title=ne(void 0);message=ne(void 0);dismissible=ne(!1,{transform:Ge});dismissLabel=ne(`Dismiss notification`);emissive=ne(!0,{transform:Ge});emissionColor=ne(void 0);emissionIntensity=ne(.6);emissionRadius=ne(320);visible=Kq(!0);announcement=ne(`off`);dismissFocusTarget=ne(void 0);dismissed=Nk();light;constructor(){Kt(()=>this.rendered.set(!0)),$e(()=>this.syncLight()),this.destroyRef.onDestroy(()=>this.light?.destroy())}dismiss(){if(!this.dismissible()||!this.visible())return;let t=this.dismissFocusTarget(),e=this.nativeElement.ownerDocument.activeElement,n=this.nativeElement.contains(e);this.visible.set(!1),this.dismissed.emit(),n&&t&&Kt(()=>{if(this.destroyRef.destroyed||this.visible())return;let r=this.nativeElement.ownerDocument,a=r.activeElement,o=typeof t==`string`?r.getElementById(t):t;o?.isConnected&&(a===r.body||a===e)&&o.focus({preventScroll:!0})},{injector:this.injector})}syncLight(){let t=this.surface()?.nativeElement;if(!this.rendered()||!t||!this.visible()||!this.emissive()){this.light?.destroy(),this.light=void 0;return}let e={element:t,edge:`bottom`,color:this.emissionColor()??this.palette().text,intensity:this.emissionIntensity(),radius:this.emissionRadius(),z:48,excludeSource:!0};this.light?this.light.update(e):this.light=this.bxGlassLightingService.register(XR(t),e)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-alert`],[`bx-banner`]],viewQuery:function(e,n){e&1&&Gy(n.surface,lu,5),e&2&&tb()},hostVars:13,hostBindings:function(e,n){e&2&&(zy(`hidden`,!n.visible()),ya$1(`display`,n.visible()?null:`none`)(`--%NS%bx-alert-role-background`,n.palette().fill)(`--%NS%bx-alert-role-color`,n.palette().text)(`--%NS%bx-alert-readable-color`,n.palette().readableText??n.palette().text)(`--%NS%bx-alert-role-border`,n.palette().border)(`--%NS%bx-alert-emission`,n.emissionColor()??n.palette().text))},inputs:{tone:[1,`tone`],glassiness:[1,`glassiness`],title:[1,`title`],message:[1,`message`],dismissible:[1,`dismissible`],dismissLabel:[1,`dismissLabel`],emissive:[1,`emissive`],emissionColor:[1,`emissionColor`],emissionIntensity:[1,`emissionIntensity`],emissionRadius:[1,`emissionRadius`],visible:[1,`visible`],announcement:[1,`announcement`],dismissFocusTarget:[1,`dismissFocusTarget`]},outputs:{visible:`visibleChange`,dismissed:`dismissed`},ngContentSelectors:cu,decls:12,vars:9,consts:[[`surface`,``],[`bxSurface`,``,1,`bx-alert`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`],[1,`bx-alert-content`],[1,`bx-alert-title`],[1,`bx-alert-actions`],[`type`,`button`,1,`bx-alert-dismiss`],[`size`,`20`,1,`bx-alert-icon`,3,`name`],[`type`,`button`,1,`bx-alert-dismiss`,3,`click`],[`name`,`x`,`size`,`20`]],template:function(e,n){e&1&&(rd$1(du),pr$1(0,`div`,1,0),nd$1(2,0,null,uu,1,1),pr$1(4,`div`,2)(5,`div`),Xl$1(6,pu,2,1,`div`,3),Xl$1(7,mu,2,1,`div`),nd$1(8,1),Fr$1(),pr$1(9,`div`,4),nd$1(10,2),Fr$1()(),Xl$1(11,bu,2,1,`button`,5),Fr$1()),e&2&&(Xt(`has-emission`,n.emissive()),hr(`bxSurfaceGlassiness`,n.glassiness())(`bxSurfaceInteractive`,!1),$l$1(5),br(`role`,n.announcement()===`off`?null:n.announcement()===`assertive`?`alert`:`status`)(`aria-atomic`,n.announcement()===`off`?null:`true`),$l$1(),Ql$1(n.resolvedTitle()?6:-1),$l$1(),Ql$1(n.resolvedMessage()?7:-1),$l$1(4),Ql$1(n.dismissible()?11:-1))},dependencies:[fD,lD],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.bx-alert[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-alert-background, color-mix(in srgb, var(--%NS%bx-bg-surface) 92%, var(--%NS%bx-alert-role-background)));
  --%NS%bx-glass-edge: var(--%NS%bx-alert-border, color-mix(in srgb, var(--%NS%bx-alert-role-border) 44.8%, transparent));
  --%NS%bx-glass-text: var(--%NS%bx-alert-color, var(--%NS%bx-alert-role-color));
  --%NS%bx-glass-radius: var(--%NS%bx-alert-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-alert-shadow, var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-alert-min-opacity, 0);
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-alert-light-opacity, 0.32);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-alert-rim-opacity, 0.8);
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--%NS%bx-alert-gap, var(--%NS%bx-space-3, 0.75rem));
  padding: var(--%NS%bx-alert-padding, var(--%NS%bx-space-4, 1rem));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-alert[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-alert[_ngcontent-%COMP%] {
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.bx-alert.has-emission[_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: var(--%NS%bx-alert-shadow, var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)), 0 8px 24px -16px color-mix(in srgb, var(--%NS%bx-alert-emission) 44%, transparent));
}
.bx-alert.has-emission[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  corner-shape: inherit;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse at 50% 100%,
      color-mix(in srgb, var(--%NS%bx-alert-emission) 6.4%, transparent),
      transparent 70%);
}
.bx-alert-icon[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  margin-block-start: 0.125rem;
  color: var(--%NS%bx-alert-role-color);
}
.bx-alert-content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-inline-size: 0;
}
.bx-alert-title[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-1, 0.25rem);
  font-weight: 600;
}
.bx-alert-actions[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-3, 0.75rem);
}
.bx-alert-actions[_ngcontent-%COMP%]:empty {
  display: none;
}
.bx-alert-dismiss[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-inline-size: var(--%NS%bx-space-10, 2.5rem);
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
  margin-block: calc(-1 * var(--%NS%bx-space-2, 0.5rem));
  margin-inline-end: calc(-1 * var(--%NS%bx-space-2, 0.5rem));
  border: 0;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.bx-alert-dismiss[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-alert-dismiss[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
@media (forced-colors: active), (prefers-contrast: more) {
  .bx-alert[_ngcontent-%COMP%] {
    --%NS%bx-glass-edge: var(--%NS%bx-alert-border, var(--%NS%bx-alert-role-border));
  }
  .bx-alert.has-emission[_ngcontent-%COMP%] {
    --%NS%bx-glass-shadow: none;
  }
  .bx-alert.has-emission[_ngcontent-%COMP%]::after {
    display: none;
  }
}
.bx-alert-content[_ngcontent-%COMP%] {
  color: var(--%NS%bx-alert-color, var(--%NS%bx-alert-readable-color, var(--%NS%bx-alert-role-color)));
}`]})};var Js=`button, a[href], input, select, textarea, summary, label, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="tab"], [role="combobox"], [role="textbox"], [role="slider"], [contenteditable]:not([contenteditable="false"])`;var gu=[[[``,`bxCardMedia`,``]],[[``,`bxCardHeader`,``]],`*`,[[``,`bxCardFooter`,``]]];var hu=[`[bxCardMedia]`,`[bxCardHeader]`,`*`,`[bxCardFooter]`];function fu(i,t){if(i&1&&(ed$1(0,`div`,2),T1(1),td$1()),i&2){let e=Br$1();br(`aria-level`,e.level()),$l$1(),ob(` `,e.resolvedTitle(),` `)}}function vu(i,t){if(i&1&&(ed$1(0,`div`,3),T1(1),td$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedSubtitle())}}var el=class i{i18n=b(AC,{optional:!0});nativeElement=b(ye).nativeElement;originalRole=this.nativeElement.getAttribute(`role`);originalTabIndex=this.nativeElement.getAttribute(`tabindex`);originalAriaLabel=this.nativeElement.getAttribute(`aria-label`);originalAriaLabelledBy=this.nativeElement.getAttribute(`aria-labelledby`);originalAriaDescribedBy=this.nativeElement.getAttribute(`aria-describedby`);nativeButton=this.nativeElement.tagName===`BUTTON`;keyboardPressed=G(!1);resolvedTitle=W(()=>PJ(this.title(),this.i18n));resolvedSubtitle=W(()=>PJ(this.subtitle(),this.i18n));level=W(()=>Number.isFinite(this.headingLevel())?Math.max(1,Math.min(6,Math.floor(this.headingLevel()))):3);resolvedAriaLabel=W(()=>PJ(this.ariaLabel(),this.i18n));resolvedHighlight=W(()=>{let t=this.highlightColor();return t?Oh(t):null});isClickable=W(()=>this.clickable()||this.nativeButton);isReadonly=W(()=>this.readonly()||this.readOnly());title=ne(void 0);subtitle=ne(void 0);headingLevel=ne(3);variant=ne(`outlined`);glassiness=ne(`off`);opaque=ne(void 0);surfaceEffects=ne(!0,{transform:Ge});clickable=ne(!1,{transform:Ge});selected=ne();disabled=ne(!1,{transform:Ge});readonly=ne(!1,{transform:Ge});readOnly=ne(!1,{transform:Ge});highlightColor=ne();ariaLabel=ne();ariaLabelledBy=ne();ariaDescribedBy=ne();activated=Nk();selectedChange=Nk();constructor(){Goe(()=>({interactive:this.isClickable()&&!this.disabled()&&!this.isReadonly(),reducedTransparency:this.opaque(),glassiness:this.glassiness(),emission:this.isClickable()?`var(--bx-card-highlight, var(--bx-primary))`:void 0}),()=>this.surfaceEffects()),$e(()=>{(!this.isClickable()||this.disabled()||this.isReadonly())&&this.keyboardPressed.set(!1)})}activate(){!this.isClickable()||this.disabled()||this.isReadonly()||(this.selected()!==void 0&&this.selectedChange.emit(!this.selected()),this.activated.emit())}focus(t){this.isClickable()&&!this.disabled()&&this.nativeElement.focus?.(t)}onClick(t){if(!(!this.isClickable()||this.isNestedAction(t.target))){if(this.disabled()||this.isReadonly()){t.preventDefault(),t.stopImmediatePropagation();return}this.activate()}}onKeydown(t){if(!(t.target!==this.nativeElement||!this.isClickable()||![`Enter`,` `].includes(t.key)||t.altKey||t.ctrlKey||t.metaKey)){if(this.disabled()||this.isReadonly()){t.preventDefault();return}this.nativeButton||(t.key===` `&&t.preventDefault(),!t.repeat&&(this.keyboardPressed.set(!0),t.key===`Enter`&&this.activate()))}}onKeyup(t){if(t.target!==this.nativeElement||this.nativeButton||![`Enter`,` `].includes(t.key))return;let e=this.keyboardPressed();this.keyboardPressed.set(!1),t.key===` `&&e&&this.activate()}isNestedAction(t){let e=t?.closest?.(Js);return!!e&&e!==this.nativeElement&&this.nativeElement.contains(e)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-card`],[`button`,`bx-card`,``]],hostVars:20,hostBindings:function(e,n){e&1&&bo(`click`,function(a){return n.onClick(a)})(`keydown`,function(a){return n.onKeydown(a)})(`keyup`,function(a){return n.onKeyup(a)})(`blur`,function(){return n.keyboardPressed.set(!1)}),e&2&&(br(`data-variant`,n.variant())(`data-clickable`,n.isClickable()?`true`:null)(`data-selected`,n.isClickable()&&n.selected()===!0?`true`:null)(`role`,n.isClickable()&&!n.nativeButton?`button`:n.originalRole)(`tabindex`,n.isClickable()?n.disabled()?-1:n.originalTabIndex??`0`:n.originalTabIndex)(`type`,n.nativeButton?`button`:null)(`disabled`,n.nativeButton&&n.disabled()?``:null)(`aria-disabled`,n.isClickable()?n.disabled()||n.isReadonly():null)(`aria-pressed`,n.isClickable()&&n.selected()!==void 0?n.selected():null)(`aria-label`,n.resolvedAriaLabel()||n.originalAriaLabel)(`aria-labelledby`,n.ariaLabelledBy()??n.originalAriaLabelledBy)(`aria-describedby`,n.ariaDescribedBy()??n.originalAriaDescribedBy),ya$1(`--%NS%bx-card-highlight`,n.resolvedHighlight()),Xt(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-pressed`,n.keyboardPressed()&&!n.disabled()&&!n.isReadonly()))},inputs:{title:[1,`title`],subtitle:[1,`subtitle`],headingLevel:[1,`headingLevel`],variant:[1,`variant`],glassiness:[1,`glassiness`],opaque:[1,`opaque`],surfaceEffects:[1,`surfaceEffects`],clickable:[1,`clickable`],selected:[1,`selected`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`],highlightColor:[1,`highlightColor`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaDescribedBy:[1,`ariaDescribedBy`]},outputs:{activated:`activated`,selectedChange:`selectedChange`},ngContentSelectors:hu,decls:10,vars:2,consts:[[1,`bx-card-media`],[1,`bx-card-header`],[`role`,`heading`,1,`bx-card-title`],[1,`bx-card-subtitle`],[1,`bx-card-content`],[1,`bx-card-footer`]],template:function(e,n){e&1&&(rd$1(gu),ed$1(0,`div`,0),nd$1(1),td$1(),ed$1(2,`div`,1),Xl$1(3,fu,2,2,`div`,2),Xl$1(4,vu,2,1,`div`,3),nd$1(5,1),td$1(),ed$1(6,`div`,4),nd$1(7,2),td$1(),ed$1(8,`div`,5),nd$1(9,3),td$1()),e&2&&($l$1(3),Ql$1(n.resolvedTitle()?3:-1),$l$1(),Ql$1(n.resolvedSubtitle()?4:-1))},styles:[`
[_nghost-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-card-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-edge: var(--%NS%bx-card-border, var(--%NS%bx-border-default));
  --%NS%bx-glass-contour-material: 0;
  --%NS%bx-glass-text: var(--%NS%bx-card-color, var(--%NS%bx-text-primary));
  --%NS%bx-glass-radius: var(--%NS%bx-card-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-card-shadow, none);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-inline-size: 0;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
}
@supports (corner-shape: superellipse(1.5)) {
  [_nghost-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
[_nghost-%COMP%] {
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
  box-shadow: var(--%NS%bx-glass-shadow);
  overflow-wrap: anywhere;
  font: inherit;
  text-align: start;
  appearance: none;
}
[data-bx-material=glass][_nghost-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-card-border, transparent);
  --%NS%bx-glass-contour-material: 1;
}
[data-variant=elevated][_nghost-%COMP%] {
  --%NS%bx-glass-shadow: var(--%NS%bx-card-shadow, var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12)));
}
[data-variant=filled][_nghost-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-card-background, var(--%NS%bx-bg-element));
}
[data-clickable=true][_nghost-%COMP%] {
  cursor: pointer;
  padding: 0;
}
[data-clickable=true][_nghost-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-card-focus-color, var(--%NS%bx-card-highlight, var(--%NS%bx-border-brand)));
  outline-offset: 2px;
}
[data-clickable=true][_nghost-%COMP%]:is(:active, .is-keyboard-pressed):not(.is-disabled, .is-readonly) {
  --%NS%bx-glass-surface: var(--%NS%bx-card-pressed-background, var(--%NS%bx-bg-element-active));
  --%NS%bx-glass-shadow: inset 0 2px 4px var(--%NS%bx-border-default);
}
@media (hover: hover) {
  [data-clickable=true][_nghost-%COMP%]:hover:not(.is-disabled, .is-readonly, [data-selected=true]) {
    --%NS%bx-glass-surface: var(--%NS%bx-card-hover-background, var(--%NS%bx-bg-element-hover));
  }
}
[data-selected=true][_nghost-%COMP%] {
  --%NS%bx-glass-surface: var( --%NS%bx-card-selected-background, color-mix(in srgb, var(--%NS%bx-card-highlight, var(--%NS%bx-primary)) 8%, var(--%NS%bx-card-background, var(--%NS%bx-bg-surface))) );
  --%NS%bx-glass-edge: var(--%NS%bx-card-selected-border, var(--%NS%bx-card-border, var(--%NS%bx-card-highlight, var(--%NS%bx-primary))));
}
.is-disabled[_nghost-%COMP%] {
  opacity: var(--%NS%bx-card-disabled-opacity, 0.6);
  cursor: not-allowed;
}
.is-readonly[_nghost-%COMP%]:not(.is-disabled) {
  cursor: default;
}
@media (forced-colors: active) {
  [data-selected=true][_nghost-%COMP%] {
    border-color: Highlight;
  }
  .is-disabled[_nghost-%COMP%] {
    color: GrayText;
    border-color: GrayText;
    opacity: 1;
  }
}
.bx-card-header[_ngcontent-%COMP%], 
.bx-card-content[_ngcontent-%COMP%], 
.bx-card-footer[_ngcontent-%COMP%] {
  min-inline-size: 0;
  padding: var(--%NS%bx-card-padding, var(--%NS%bx-space-4, 1rem));
}
.bx-card-header[_ngcontent-%COMP%]:empty, 
.bx-card-content[_ngcontent-%COMP%]:empty, 
.bx-card-footer[_ngcontent-%COMP%]:empty {
  display: none;
}
.bx-card-header[_ngcontent-%COMP%] {
  padding-block-end: 0;
}
.bx-card-title[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
  font-size: var(--%NS%bx-card-title-size, 1.125rem);
  font-weight: 600;
  line-height: 1.4;
}
.bx-card-subtitle[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-1, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.bx-card-content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
}
.bx-card-footer[_ngcontent-%COMP%] {
  border-block-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
}
.bx-card-media[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow: hidden;
  border-start-start-radius: max(0px, var(--%NS%bx-glass-radius) - (var(--%NS%bx-border-width, 1px)));
  border-start-end-radius: max(0px, var(--%NS%bx-glass-radius) - (var(--%NS%bx-border-width, 1px)));
  corner-shape: inherit;
}
.bx-card-media[_ngcontent-%COMP%]:empty {
  display: none;
}`]})};var tl=new T(`BX_CHIP_DEFAULTS`);var yu=[[[``,`bxIconStart`,``]]];var xu=[`[bxIconStart]`];function Su(i,t){i&1&&Jl$1(0,`bx-icon`,2)}function Cu(i,t){i&1&&Jl$1(0,`bx-icon`,4),i&2&&hr(`name`,t)}function _u(i,t){if(i&1&&Xl$1(0,Cu,1,1,`bx-icon`,4),i&2){let e,n=Br$1(2);Ql$1((e=n.settings().icon)?0:-1,e)}}function Nu(i,t){i&1&&nd$1(0,0,null,_u,1,1)}function wu(i,t){if(i&1){let e=eb();pr$1(0,`button`,5),bo(`click`,function(){tl$1(e);let r=Br$1();return ol$1(r.remove())}),Jl$1(1,`bx-icon`,6),Fr$1()}if(i&2){let e=Br$1();hr(`disabled`,e.disabled()),br(`aria-disabled`,e.isReadonly()?`true`:null)(`aria-label`,e.resolvedRemoveLabel())}}var nl=class i{i18n=b(AC,{optional:!0});defaults=b(tl,{optional:!0});elementRef=b(ye);settings=W(()=>{let t=this.config();return{color:t.color??this.defaults?.color??`primary`,variant:t.variant??this.defaults?.variant??`tonal`,size:t.size??this.defaults?.size??`medium`,icon:t.icon??this.defaults?.icon,removeLabel:t.removeLabel??this.defaults?.removeLabel??`Remove {label}`}});palette=W(()=>bn[this.settings().color??`primary`]);resolvedLabel=W(()=>PJ(this.label(),this.i18n));resolvedRemoveLabel=W(()=>PJ(this.settings().removeLabel??`Remove {label}`,this.i18n,{label:this.resolvedLabel()}).replaceAll(`{label}`,this.resolvedLabel()));isReadonly=W(()=>this.readonly()||this.readOnly());label=ne.required();config=ne({});selected=Kq(!1);selectable=ne(!0,{transform:Ge});deselectable=ne(!0,{transform:Ge});removable=ne(!1,{transform:Ge});disabled=ne(!1,{transform:Ge});readonly=ne(!1,{transform:Ge});readOnly=ne(!1,{transform:Ge});activated=Nk();removed=Nk();focus(t){this.elementRef.nativeElement.querySelector(`.bx-chip-action`)?.focus(t)}activate(){this.disabled()||this.isReadonly()||(this.selectable()&&this.selected.set(this.deselectable()?!this.selected():!0),this.activated.emit())}remove(){this.disabled()||this.isReadonly()||!this.removable()||this.removed.emit()}onKeydown(t){!this.removable()||this.disabled()||this.isReadonly()||![`Delete`,`Backspace`].includes(t.key)||(t.preventDefault(),t.stopPropagation(),this.remove())}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-chip`]],hostVars:10,hostBindings:function(e,n){e&2&&ya$1(`--%NS%bx-chip-role-text`,n.palette().readableText??n.palette().text)(`--%NS%bx-chip-role-background`,n.palette().tonal)(`--%NS%bx-chip-role-border`,n.palette().border)(`--%NS%bx-chip-role-fill`,n.palette().fill)(`--%NS%bx-chip-role-on-fill`,n.palette().onFill)},inputs:{label:[1,`label`],config:[1,`config`],selected:[1,`selected`],selectable:[1,`selectable`],deselectable:[1,`deselectable`],removable:[1,`removable`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`]},outputs:{selected:`selectedChange`,activated:`activated`,removed:`removed`},ngContentSelectors:xu,decls:7,vars:19,consts:[[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-chip`,3,`bxSurfaceEmission`,`bxSurfaceEmissionSpill`,`bxSurfaceInteractive`],[`type`,`button`,1,`bx-chip-action`,3,`click`,`keydown`,`disabled`],[`name`,`check`,`size`,`16`],[`type`,`button`,1,`bx-chip-remove`,3,`disabled`],[`size`,`16`,3,`name`],[`type`,`button`,1,`bx-chip-remove`,3,`click`,`disabled`],[`name`,`x`,`size`,`16`]],template:function(e,n){e&1&&(rd$1(yu),pr$1(0,`span`,0)(1,`button`,1),bo(`click`,function(){return n.activate()})(`keydown`,function(a){return n.onKeydown(a)}),Xl$1(2,Su,1,0,`bx-icon`,2)(3,Nu,2,0),pr$1(4,`span`),T1(5),Fr$1()(),Xl$1(6,wu,2,3,`button`,3),Fr$1()),e&2&&(Xt(`is-selected`,n.selected())(`is-disabled`,n.disabled())(`is-filled`,n.settings().variant===`filled`)(`is-outlined`,n.settings().variant===`outlined`)(`is-small`,n.settings().size===`small`),hr(`bxSurfaceEmission`,n.disabled()||n.isReadonly()?!1:`var(--bx-chip-role-border)`)(`bxSurfaceEmissionSpill`,n.settings().color===`neutral`?`neutral`:`tinted`)(`bxSurfaceInteractive`,!n.disabled()&&!n.isReadonly()),$l$1(),hr(`disabled`,n.disabled()),br(`aria-disabled`,n.isReadonly()?`true`:null)(`aria-pressed`,n.selectable()?n.selected():null),$l$1(),Ql$1(n.selectable()&&n.selected()?2:3),$l$1(3),nk(n.resolvedLabel()),$l$1(),Ql$1(n.removable()?6:-1))},dependencies:[fD,lD],styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  min-inline-size: 0;
  max-inline-size: 100%;
}
.bx-chip[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-chip-background, color-mix(in srgb, var(--%NS%bx-bg-surface) 92%, var(--%NS%bx-chip-role-fill)));
  --%NS%bx-glass-text: var(--%NS%bx-chip-color, var(--%NS%bx-chip-role-text));
  --%NS%bx-glass-edge: var(--%NS%bx-chip-border, color-mix(in srgb, var(--%NS%bx-chip-role-border) 18%, transparent));
  --%NS%bx-glass-radius: var(--%NS%bx-chip-radius, var(--%NS%bx-rounded-pill, 9999px));
  --%NS%bx-glass-shadow: var(--%NS%bx-chip-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-chip-min-opacity, 0);
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-chip-light-opacity, 1);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-chip-rim-opacity, 1);
  --%NS%bx-chip-action-size: var(--%NS%bx-chip-min-height, var(--%NS%bx-space-10, 2.5rem));
  position: relative;
  display: inline-flex;
  align-items: stretch;
  min-inline-size: 0;
  max-inline-size: 100%;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
}
.bx-chip.is-filled[_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-chip-fill-opacity, 1);
  --%NS%bx-glass-surface: var(--%NS%bx-chip-background, var(--%NS%bx-chip-role-fill));
  --%NS%bx-glass-text: var(--%NS%bx-chip-color, var(--%NS%bx-chip-role-on-fill));
}
.bx-chip.is-outlined[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-chip-background, var(--%NS%bx-bg-surface));
}
.bx-chip.is-selected[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-chip-selected-border, var(--%NS%bx-chip-border, color-mix(in srgb, var(--%NS%bx-chip-role-border) 36%, transparent)));
}
.bx-chip.is-selected[_ngcontent-%COMP%]:not(.is-filled) {
  --%NS%bx-glass-surface: var( --%NS%bx-chip-selected-background, var(--%NS%bx-chip-background, color-mix(in srgb, var(--%NS%bx-chip-role-fill) 12%, var(--%NS%bx-bg-surface))) );
}
.bx-chip.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.6;
}
.bx-chip.is-small[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-chip-min-height, var(--%NS%bx-space-8, 2rem));
  padding-block: var(--%NS%bx-space-1, 0.25rem);
  font-size: 0.8125rem;
}
.bx-chip.is-small[_ngcontent-%COMP%] {
  --%NS%bx-chip-action-size: var(--%NS%bx-chip-min-height, var(--%NS%bx-space-8, 2rem));
}
button[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
  min-block-size: var(--%NS%bx-chip-min-height, var(--%NS%bx-space-10, 2.5rem));
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: inherit;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  text-align: start;
  cursor: pointer;
}
button[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
button[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
}
button[aria-disabled=true][_ngcontent-%COMP%] {
  cursor: default;
}
.bx-chip-action[_ngcontent-%COMP%] {
  position: static;
  flex: 1 1 auto;
  border-radius: max(0px, var(--%NS%bx-chip-radius, var(--%NS%bx-rounded-pill, 9999px)) - (var(--%NS%bx-border-width, 1px)));
  text-align: center;
}
.bx-chip-action[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  position: relative;
}
.bx-chip-action[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.bx-chip-remove[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  align-self: center;
  inline-size: var(--%NS%bx-chip-action-size);
  block-size: var(--%NS%bx-chip-action-size);
  min-inline-size: var(--%NS%bx-chip-action-size);
  margin: calc(-1 * var(--%NS%bx-border-width, 1px));
  margin-inline-start: 0;
  padding: 0;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: 50%;
  background: var(--%NS%bx-chip-remove-background, transparent);
}
.bx-chip-remove[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true]) {
  border-color: var(--%NS%bx-glass-edge);
  background: color-mix(in srgb, currentcolor 10%, var(--%NS%bx-chip-remove-background, transparent));
}
@media (forced-colors: active) {
  .bx-chip.is-selected[_ngcontent-%COMP%] {
    border: 2px solid Highlight;
  }
  .bx-chip.is-disabled[_ngcontent-%COMP%] {
    color: GrayText;
    opacity: 1;
  }
}
@media (hover: hover) {
  .bx-chip[_ngcontent-%COMP%]:has(.bx-chip-action:hover:not(:disabled, [aria-disabled=true])) {
    --%NS%bx-glass-edge: var(--%NS%bx-chip-selected-border, var(--%NS%bx-chip-border, color-mix(in srgb, var(--%NS%bx-chip-role-border) 36%, transparent)));
  }
  .bx-chip[_ngcontent-%COMP%]:has(.bx-chip-action:hover:not(:disabled, [aria-disabled=true])):not(.is-filled) {
    --%NS%bx-glass-surface: var( --%NS%bx-chip-hover-background, var(--%NS%bx-chip-background, color-mix(in srgb, var(--%NS%bx-chip-role-fill) 12%, var(--%NS%bx-bg-surface))) );
  }
}
@media (forced-colors: active), (prefers-contrast: more) {
  .bx-chip[_ngcontent-%COMP%] {
    --%NS%bx-glass-edge: var(--%NS%bx-chip-border, var(--%NS%bx-chip-role-border));
  }
}`]})};var Mu=[`*`];var ar=class i{i18n=b(AC,{optional:!0});resolvedLabel=W(()=>PJ(this.ariaLabel(),this.i18n));size=ne(`lg`);landmark=ne(void 0);ariaLabel=ne(void 0);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-container`]],hostVars:3,hostBindings:function(e,n){e&2&&br(`data-size`,n.size())(`role`,n.landmark()??null)(`aria-label`,n.landmark()&&n.resolvedLabel()||null)},inputs:{size:[1,`size`],landmark:[1,`landmark`],ariaLabel:[1,`ariaLabel`]},ngContentSelectors:Mu,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[_nghost-%COMP%] {
  display: block;
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  margin-inline: auto;
  padding-inline: var(--%NS%bx-container-padding, var(--%NS%bx-space-4, 1rem));
}
[data-size=sm][_nghost-%COMP%] {
  max-inline-size: var(--%NS%bx-container-max-width, 640px);
}
[data-size=md][_nghost-%COMP%] {
  max-inline-size: var(--%NS%bx-container-max-width, 768px);
}
[data-size=lg][_nghost-%COMP%] {
  max-inline-size: var(--%NS%bx-container-max-width, 1024px);
}
[data-size=xl][_nghost-%COMP%] {
  max-inline-size: var(--%NS%bx-container-max-width, 1280px);
}
[data-size=full][_nghost-%COMP%] {
  max-inline-size: var(--%NS%bx-container-max-width, none);
}`]})};function Tu(i,t){if(i&1&&(ed$1(0,`span`,0),T1(1),td$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedLabel())}}var il=class i{i18n=b(AC,{optional:!0});resolvedLabel=W(()=>PJ(this.label(),this.i18n));orientation=ne(`horizontal`);lineStyle=ne(`solid`);label=ne(void 0);decorative=ne(!1,{transform:Ge});static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-divider`]],hostVars:10,hostBindings:function(e,n){e&2&&(br(`role`,n.decorative()?null:`separator`)(`aria-hidden`,n.decorative()?`true`:null)(`aria-orientation`,n.decorative()?null:n.orientation())(`aria-label`,n.decorative()?null:n.resolvedLabel()||null),ya$1(`--%NS%bx-divider-style`,n.lineStyle()),Xt(`is-vertical`,n.orientation()===`vertical`)(`has-label`,!!n.resolvedLabel()))},inputs:{orientation:[1,`orientation`],lineStyle:[1,`lineStyle`],label:[1,`label`],decorative:[1,`decorative`]},decls:1,vars:1,consts:[[1,`bx-divider-label`]],template:function(e,n){e&1&&Xl$1(0,Tu,2,1,`span`,0),e&2&&Ql$1(n.resolvedLabel()?0:-1)},styles:[`
[_nghost-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-divider-gap, var(--%NS%bx-space-3, 0.75rem));
  inline-size: 100%;
  min-inline-size: 0;
  margin-block: var(--%NS%bx-divider-margin, var(--%NS%bx-space-4, 1rem));
  color: var(--%NS%bx-divider-text, var(--%NS%bx-text-secondary));
}
[_nghost-%COMP%]::before, 
.has-label[_nghost-%COMP%]::after {
  content: "";
  flex: 1 1 var(--%NS%bx-divider-segment-min-length, var(--%NS%bx-space-4, 1rem));
  border-block-start: var(--%NS%bx-divider-thickness, var(--%NS%bx-border-width, 1px)) var(--%NS%bx-divider-style, var(--%NS%bx-border-style, solid)) var(--%NS%bx-divider-color, var(--%NS%bx-border-default));
}
.is-vertical[_nghost-%COMP%] {
  flex-direction: column;
  align-self: stretch;
  inline-size: auto;
  min-block-size: var(--%NS%bx-divider-min-height, var(--%NS%bx-space-6, 1.5rem));
  margin-block: 0;
  block-size: auto;
  margin-inline: var(--%NS%bx-divider-margin, var(--%NS%bx-space-3, 0.75rem));
}
.is-vertical[_nghost-%COMP%]::before, 
.is-vertical.has-label[_nghost-%COMP%]::after {
  border-block-start: 0;
  border-inline-start: var(--%NS%bx-divider-thickness, var(--%NS%bx-border-width, 1px)) var(--%NS%bx-divider-style, var(--%NS%bx-border-style, solid)) var(--%NS%bx-divider-color, var(--%NS%bx-border-default));
}
.bx-divider-label[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  min-inline-size: 0;
  overflow-wrap: anywhere;
  font-size: var(--%NS%bx-divider-font-size, 0.8125rem);
}`]})};var Du=[`*`];var rl=class i{columnTemplate=W(()=>{let t=this.columns();return t!==void 0&&Number.isFinite(t)?`repeat(`+Math.max(1,Math.min(24,Math.floor(t)))+`, minmax(0, 1fr))`:null});columns=ne(void 0);minColumnWidth=ne(`16rem`);gap=ne(4);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-grid`]],hostVars:5,hostBindings:function(e,n){e&2&&(br(`data-gap`,n.gap()),ya$1(`--%NS%bx-grid-columns`,n.columnTemplate())(`--%NS%bx-grid-min-column`,n.minColumnWidth()))},inputs:{columns:[1,`columns`],minColumnWidth:[1,`minColumnWidth`],gap:[1,`gap`]},ngContentSelectors:Du,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[data-gap="0"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-0, 0);
}
[data-gap="1"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-1, 0.25rem);
}
[data-gap="2"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-2, 0.5rem);
}
[data-gap="3"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-3, 0.75rem);
}
[data-gap="4"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-4, 1rem);
}
[data-gap="5"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-5, 1.25rem);
}
[data-gap="6"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-6, 1.5rem);
}
[data-gap="8"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-8, 2rem);
}
[data-gap="10"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-10, 2.5rem);
}
[data-gap="12"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-12, 3rem);
}
[_nghost-%COMP%] {
  display: grid;
  grid-template-columns: var(--%NS%bx-grid-columns, repeat(auto-fit, minmax(min(100%, var(--%NS%bx-grid-min-column, 16rem)), 1fr)));
  min-inline-size: 0;
  gap: var(--%NS%bx-grid-gap, var(--%NS%bx-layout-gap, var(--%NS%bx-space-4, 1rem)));
}
@media (max-width: 640px) {
  [_nghost-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
  }
}`]})};var Iu=[`*`];var al=class i{opaque=ne(void 0);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-popover`]],inputs:{opaque:[1,`opaque`]},ngContentSelectors:Iu,decls:3,vars:2,consts:[[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`bx-popover-surface`,3,`bxSurfaceInteractive`,`bxReducedTransparency`],[1,`bx-popover-content`]],template:function(e,n){e&1&&(rd$1(),pr$1(0,`div`,0)(1,`div`,1),nd$1(2),Fr$1()()),e&2&&hr(`bxSurfaceInteractive`,!1)(`bxReducedTransparency`,n.opaque())},dependencies:[lD],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  max-inline-size: 100%;
}
.bx-popover-surface[_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-popover-surface[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-popover-surface[data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-popover-surface[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-popover-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%bx-popover-color, var(--%NS%bx-text-primary));
  --%NS%bx-glass-edge: var(--%NS%bx-popover-border, var(--%NS%bx-border-default));
  --%NS%bx-glass-radius: var(--%NS%bx-popover-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-popover-shadow, var(--%NS%bx-shadow-lg, 0 12px 20px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)));
  box-sizing: border-box;
  inline-size: var(--%NS%bx-popover-width, max-content);
  max-inline-size: min(var(--%NS%bx-popover-max-width, 24rem), 100vw - var(--%NS%bx-space-4, 1rem));
  overflow: clip;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
  box-shadow: var(--%NS%bx-glass-shadow);
  overflow-wrap: anywhere;
}
.bx-popover-content[_ngcontent-%COMP%] {
  box-sizing: border-box;
  min-inline-size: 0;
  max-inline-size: 100%;
  max-block-size: calc(100dvh - var(--%NS%bx-space-4, 1rem) - 2px);
  padding: var(--%NS%bx-popover-padding, var(--%NS%bx-space-4, 1rem));
  overflow: hidden auto;
  overscroll-behavior: contain;
}`]})};function Ru(i,t){i&1&&Xm(0,`span`,0)}var ol=class i{i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);resolvedLabel=W(()=>PJ(this.label(),this.i18n));rows=W(()=>Array.from({length:this.shape()===`text`?Math.max(1,Math.min(100,Math.floor(this.lines())||1)):1},(t,e)=>e));shape=ne(`text`);lines=ne(1);width=ne(void 0);height=ne(void 0);animated=ne(!0,{transform:Ge});decorative=ne(!0,{transform:Ge});label=ne(`Loading content`);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-skeleton`]],hostVars:14,hostBindings:function(e,n){e&2&&(br(`aria-hidden`,n.decorative()?`true`:null)(`role`,n.decorative()?null:`status`)(`aria-label`,n.decorative()?null:n.resolvedLabel())(`aria-busy`,n.decorative()?null:`true`),ya$1(`inline-size`,n.width())(`--%NS%bx-skeleton-height`,n.height()),Xt(`is-static`,!n.animated()||n.bxA11yService.isReducedMotion())(`is-circle`,n.shape()===`circle`)(`is-text`,n.shape()===`text`))},inputs:{shape:[1,`shape`],lines:[1,`lines`],width:[1,`width`],height:[1,`height`],animated:[1,`animated`],decorative:[1,`decorative`],label:[1,`label`]},decls:2,vars:0,consts:[[1,`bx-skeleton-line`]],template:function(e,n){e&1&&Zm(0,Ru,1,0,`span`,0,XT),e&2&&Km(n.rows())},styles:[`
[_nghost-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-skeleton-gap, var(--%NS%bx-space-2, 0.5rem));
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-skeleton-line[_ngcontent-%COMP%] {
  display: block;
  block-size: var(--%NS%bx-skeleton-height, 1rem);
  border-radius: var(--%NS%bx-skeleton-radius, var(--%NS%bx-rounded-sm, 0.25rem));
  background: var(--%NS%bx-skeleton-background, var(--%NS%bx-bg-element-active));
  animation: _ngcontent-%COMP%_bx-skeleton-pulse var(--%NS%bx-skeleton-duration, 1.6s) ease-in-out infinite;
}
.is-text[_nghost-%COMP%]   .bx-skeleton-line[_ngcontent-%COMP%]:last-child:not(:first-child) {
  inline-size: var(--%NS%bx-skeleton-last-line-width, 70%);
}
.is-circle[_nghost-%COMP%] {
  inline-size: var(--%NS%bx-skeleton-height, var(--%NS%bx-space-10, 2.5rem));
}
.is-circle[_nghost-%COMP%]   .bx-skeleton-line[_ngcontent-%COMP%] {
  block-size: auto;
  aspect-ratio: 1;
  border-radius: 50%;
}
.is-static[_nghost-%COMP%]   .bx-skeleton-line[_ngcontent-%COMP%] {
  animation: none;
}
@keyframes _ngcontent-%COMP%_bx-skeleton-pulse {
  50% {
    opacity: 0.45;
  }
}
@media (forced-colors: active) {
  .bx-skeleton-line[_ngcontent-%COMP%] {
    background: GrayText;
    animation: none;
  }
}`]})};var Eu=[`*`];var sl=class i{direction=ne(`vertical`);gap=ne(4);align=ne(`stretch`);justify=ne(`start`);wrap=ne(!1,{transform:Ge});static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-stack`]],hostVars:8,hostBindings:function(e,n){e&2&&(br(`data-direction`,n.direction())(`data-gap`,n.gap()),ya$1(`align-items`,n.align())(`justify-content`,n.justify()===`between`?`space-between`:n.justify()),Xt(`is-wrapping`,n.wrap()))},inputs:{direction:[1,`direction`],gap:[1,`gap`],align:[1,`align`],justify:[1,`justify`],wrap:[1,`wrap`]},ngContentSelectors:Eu,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[data-gap="0"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-0, 0);
}
[data-gap="1"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-1, 0.25rem);
}
[data-gap="2"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-2, 0.5rem);
}
[data-gap="3"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-3, 0.75rem);
}
[data-gap="4"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-4, 1rem);
}
[data-gap="5"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-5, 1.25rem);
}
[data-gap="6"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-6, 1.5rem);
}
[data-gap="8"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-8, 2rem);
}
[data-gap="10"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-10, 2.5rem);
}
[data-gap="12"][_nghost-%COMP%] {
  --%NS%bx-layout-gap: var(--%NS%bx-space-12, 3rem);
}
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  gap: var(--%NS%bx-stack-gap, var(--%NS%bx-layout-gap, var(--%NS%bx-space-4, 1rem)));
}
[data-direction=horizontal][_nghost-%COMP%] {
  flex-direction: row;
}
.is-wrapping[_nghost-%COMP%] {
  flex-wrap: wrap;
}
@media (min-width: 640px) {
  [data-direction=responsive][_nghost-%COMP%] {
    flex-direction: row;
  }
}`]})};var ll=new T(`BX_POPOVER_DEFAULTS`);var dl=class i{bxA11yService=b(Lo$1);nativeElement=b(ye).nativeElement;overlay=b(Ad$1);bxOverlayPositionService=b(Cw);viewContainerRef=b(fo);ngZone=b(de);interactivityChecker=b(XC);scrollLockService=b(Aw);context=b(He,{optional:!0});i18n=b(AC,{optional:!0});defaults=b(ll,{optional:!0});browser=dt(b(Ue));scrollLockId=LK();opened=G(!1);settings=W(()=>{let t=this.popoverConfig();return{placement:t.placement??this.defaults?.placement??`bottom`,offset:t.offset??this.defaults?.offset??8,ariaLabel:t.ariaLabel??this.defaults?.ariaLabel??`Details`,autoFocus:t.autoFocus??this.defaults?.autoFocus??!0,closeOnOutside:t.closeOnOutside??this.defaults?.closeOnOutside??!0,closeOnEscape:t.closeOnEscape??this.defaults?.closeOnEscape??!0,closeOnFocusOutside:t.closeOnFocusOutside??this.defaults?.closeOnFocusOutside??!0}});accessibleName=W(()=>PJ(this.settings().ariaLabel??`Details`,this.i18n));panelId=`bx-popover-`+LK();isOpen=this.opened.asReadonly();bxPopover=ne.required();popoverConfig=ne({});popoverDisabled=ne(!1,{transform:Ge});openedChange=Nk();overlayRef;subscriptions=new Te;disconnectTheme;disconnectLighting;disconnectOrigin;transition;presentationRevision=0;constructor(){b(he).onDestroy(()=>this.dispose()),$e(()=>{this.popoverDisabled()&&this.isOpen()&&this.close();let t=this.settings(),e=this.accessibleName(),n=this.overlayRef;n&&(n.overlayElement.setAttribute(`aria-label`,e),this.disconnectOrigin?.(),n.updatePositionStrategy(this.bxOverlayPositionService.getElementStrategy(this.nativeElement,t.placement??`bottom`,t.offset??8)),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>SK(n,this.nativeElement)))})}toggle(){this.isOpen()?this.close():this.open()}open(){if(!this.browser||this.isOpen()||this.popoverDisabled()||this.nativeElement.matches(`:disabled, [aria-disabled="true"]`))return;this.overlayRef&&this.dispose();let t=this.settings(),e=this.overlay.create({positionStrategy:this.bxOverlayPositionService.getElementStrategy(this.nativeElement,t.placement??`bottom`,t.offset??8),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.context?.useTopLayer||!!this.nativeElement.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)});this.overlayRef=e,this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.nativeElement}),this.opened.set(!0);let n=e.overlayElement;n.id=this.panelId,n.tabIndex=-1,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,this.accessibleName()),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>OK(this.nativeElement,n)),this.disconnectLighting=YR(n,this.nativeElement),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>SK(e,this.nativeElement)),this.subscriptions.add(e.outsidePointerEvents().subscribe(a=>{(this.settings().closeOnOutside??!0)&&!this.nativeElement.contains(a.target)&&this.close(!1)})),this.subscriptions.add(e.keydownEvents().subscribe(a=>this.onPanelKey(a))),e.attach(new Pa(this.bxPopover(),this.viewContainerRef)).detectChanges(),e.updatePosition(),this.transition=this.ngZone.runOutsideAngular(()=>QR(this.nativeElement,n)),this.ngZone.runOutsideAngular(()=>this.transition?.enter()),(t.autoFocus??!0)&&(this.tabbableElements()[0]??n).focus({preventScroll:!0}),this.openedChange.emit(!0)}close(t=!0){if(!this.overlayRef)return;let e=this.overlayRef.overlayElement;t&&e.contains(this.nativeElement.ownerDocument.activeElement)&&this.nativeElement.focus({preventScroll:!0});let n=++this.presentationRevision,r=this.transition;this.opened.set(!1),e.inert=!0,this.scrollLockService.enableScroll(this.scrollLockId);let a=()=>{n===this.presentationRevision&&this.dispose()};r&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>r.exit()).then(a,a):a(),this.openedChange.emit(!1)}onFocusIn(t){let e=t.target;e instanceof Element&&e.closest(`.cdk-overlay-pane`)||this.isOpen()&&(this.settings().closeOnFocusOutside??!0)&&e&&!this.nativeElement.contains(e)&&!this.overlayRef?.overlayElement.contains(e)&&this.close(!1)}onPanelKey(t){if(!t.defaultPrevented){if(t.key===`Escape`&&(this.settings().closeOnEscape??!0))t.preventDefault(),t.stopPropagation(),this.close();else if(t.key===`Tab`){let e=this.tabbableElements(),n=this.nativeElement.ownerDocument.activeElement;if(!(!e.length||(t.shiftKey?n===e[0]:n===e[e.length-1])))return;t.shiftKey&&t.preventDefault(),this.close()}}}tabbableElements(){return Array.from(this.overlayRef?.overlayElement.querySelectorAll(`button, a[href], input, select, textarea, [tabindex]`)??[]).filter(t=>this.interactivityChecker.isTabbable(t))}dispose(){++this.presentationRevision,this.transition?.destroy(),this.transition=void 0,this.opened.set(!1),this.subscriptions.unsubscribe(),this.subscriptions=new Te,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0,this.overlayRef?.dispose(),this.overlayRef=void 0,this.scrollLockService.enableScroll(this.scrollLockId)}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxPopover`,``]],hostAttrs:[`aria-haspopup`,`dialog`],hostVars:2,hostBindings:function(e,n){e&1&&bo(`click`,function(){return n.toggle()})(`focusin`,function(a){return n.onFocusIn(a)},uI),e&2&&br(`aria-expanded`,n.isOpen())(`aria-controls`,n.isOpen()?n.panelId:null)},inputs:{bxPopover:[1,`bxPopover`],popoverConfig:[1,`popoverConfig`],popoverDisabled:[1,`popoverDisabled`]},outputs:{openedChange:`openedChange`},exportAs:[`bxPopover`]})};var or=new T(`BX_PAGE_NAVIGATION`);var Pu=[`*`];function Ou(i,t){if(i&1&&(ed$1(0,`p`,0),T1(1),td$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedSectionTitle())}}function ku(i,t){if(i&1&&(ed$1(0,`h1`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function Lu(i,t){if(i&1&&(ed$1(0,`h2`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function Au(i,t){if(i&1&&(ed$1(0,`h3`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function zu(i,t){if(i&1&&(ed$1(0,`h4`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function Bu(i,t){if(i&1&&(ed$1(0,`h5`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function Hu(i,t){if(i&1&&(ed$1(0,`h6`,3),T1(1),td$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedPageTitle())}}function Fu(i,t){if(i&1&&Xl$1(0,ku,2,1,`h1`,3)(1,Lu,2,1,`h2`,3)(2,Au,2,1,`h3`,3)(3,zu,2,1,`h4`,3)(4,Bu,2,1,`h5`,3)(5,Hu,2,1,`h6`,3),i&2){let e,n=Br$1();Ql$1((e=n.level())===1?0:e===2?1:e===3?2:e===4?3:e===5?4:e===6?5:-1)}}function ju(i,t){if(i&1&&(ed$1(0,`p`,1),T1(1),td$1()),i&2){let e=Br$1();$l$1(),nk(e.resolvedPageDescription())}}var gn=class i{i18n=b(AC,{optional:!0});pageNavigation=b(or,{optional:!0});resolvedSectionTitle=W(()=>PJ(this.sectionTitle()??(this.autoResolveTitlesFromNavigation()?this.pageNavigation?.().sectionTitle:void 0),this.i18n));resolvedPageTitle=W(()=>PJ(this.pageTitle()??(this.autoResolveTitlesFromNavigation()?this.pageNavigation?.().pageTitle:void 0),this.i18n));resolvedPageDescription=W(()=>PJ(this.pageDescription(),this.i18n));level=W(()=>Math.min(6,Math.max(1,Math.trunc(this.headingLevel())||1)));sectionTitle=ne(void 0);pageTitle=ne(void 0);pageDescription=ne(void 0);autoResolveTitlesFromNavigation=ne(!0);headingLevel=ne(1);static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-page-header`]],inputs:{sectionTitle:[1,`sectionTitle`],pageTitle:[1,`pageTitle`],pageDescription:[1,`pageDescription`],autoResolveTitlesFromNavigation:[1,`autoResolveTitlesFromNavigation`],headingLevel:[1,`headingLevel`]},ngContentSelectors:Pu,decls:5,vars:3,consts:[[1,`section-title`],[1,`page-description`],[1,`header-content`],[1,`page-title`]],template:function(e,n){e&1&&(rd$1(),Xl$1(0,Ou,2,1,`p`,0),Xl$1(1,Fu,6,1),Xl$1(2,ju,2,1,`p`,1),ed$1(3,`div`,2),nd$1(4),td$1()),e&2&&(Ql$1(n.resolvedSectionTitle()?0:-1),$l$1(),Ql$1(n.resolvedPageTitle()?1:-1),$l$1(),Ql$1(n.resolvedPageDescription()?2:-1))},styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.section-title[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-page-section-color, var(--%NS%bx-text-brand));
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  line-height: 1.5;
  text-transform: uppercase;
}
.page-title[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-page-title-color, var(--%NS%bx-text-heading));
  font-size: var(--%NS%bx-page-title-size, clamp(2rem, 4vw, 3rem));
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.2;
  text-wrap: balance;
}
.page-description[_ngcontent-%COMP%] {
  max-inline-size: var(--%NS%bx-page-description-width, 48rem);
  margin: var(--%NS%bx-space-4, 1rem) 0 0;
  color: var(--%NS%bx-page-description-color, var(--%NS%bx-text-secondary));
  line-height: 1.65;
}
.header-content[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.header-content[_ngcontent-%COMP%]:empty {
  display: none;
}`]})};function cl(i,t,e={}){let n=e.orientation===`horizontal`,r=n?e.rtl?`ArrowLeft`:`ArrowRight`:`ArrowDown`;if(![r,n?e.rtl?`ArrowRight`:`ArrowLeft`:`ArrowUp`,`Home`,`End`].includes(i.key))return!1;let o=Array.from(t.querySelectorAll(`[role="menuitem"]`)).filter(u=>u.closest(`[role="menu"], [role="menubar"]`)===t&&!u.matches(`:disabled, [aria-disabled="true"]`)&&!u.closest(`[inert], [hidden], [aria-hidden="true"]`)&&u.getClientRects().length>0);if(!o.length)return!1;let s=o.indexOf(t.ownerDocument.activeElement),l=i.key===`Home`?0:i.key===`End`?o.length-1:i.key===r?s<0?0:(s+1)%o.length:s<0?o.length-1:(s-1+o.length)%o.length;return i.preventDefault(),i.stopPropagation(),(e.roving??n)&&o.forEach((u,p)=>u.tabIndex=p===l?0:-1),o[l].focus(),!0}var sr=class i{entries=/* @__PURE__ */ new Set;activate(t){let e=/* @__PURE__ */ new Set,n=t.menuParent();for(;n;)e.add(n),n=n.menuParent();for(let r of[...this.entries])!e.has(r)&&r!==t&&r.close();this.entries.add(t)}remove(t){this.entries.delete(t)}closeChildren(t){for(let e of[...this.entries])e.menuParent()===t&&e.close()}contains(t,e){return t.contains(e)||[...this.entries].some(n=>n.menuParent()===t&&this.contains(n,e))}hasOpenMenus(){return this.entries.size>0}repositionChildren(t){for(let e of[...this.entries])e.menuParent()===t&&e.reposition()}closeAll(t=!1){[...this.entries].find(n=>!n.menuParent())?.close(t)}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var hn=class i{nativeElement=b(ye).nativeElement;injector=b(le);overlay=b(Ad$1);overlayContext=b(He,{optional:!0});ngZone=b(de);bxA11yService=b(Lo$1);bxOverlayPositionService=b(Cw);menuCascadeService=b(sr);viewContainerRef=b(fo);focusTrapFactory=b(JC);scrollLockService=b(Aw);scrollLockId=LK();opened=G(!1);overlayId=G(null);isOpen=this.opened.asReadonly();bxMenuTrigger=ne.required();menuOrigin=ne(void 0);menuParent=ne(void 0);menuSide=ne(`right`);menuPlacement=ne(void 0);menuHover=ne(!0);menuManual=ne(!1);menuLabel=ne(``);menuPinned=ne(!1);menuOpened=Nk();menuClosing=Nk();menuClosed=Nk();overlayRef;trap;subscriptions=new Te;disconnectTheme;hoverTimer;positionTracker;transition;focusOrigin;constructor(){b(he).onDestroy(()=>this.close()),$e(()=>{let t=this.menuLabel(),e=this.isOpen();pe(()=>{e&&this.overlayRef?.overlayElement.querySelector(`[role="menu"]`)?.setAttribute(`aria-label`,t||this.nativeElement.getAttribute(`aria-label`)||this.nativeElement.textContent?.trim()||``)})})}toggle(t){this.menuManual()||(t.preventDefault(),t.stopPropagation(),this.isOpen()?this.close(!0):this.open(!0))}open(t=!1,e=this.menuOrigin()??this.nativeElement){if(this.cancelClose(),this.isOpen()){t&&this.focusFirst();return}if(!this.nativeElement.ownerDocument.defaultView||this.nativeElement.matches(`:disabled, [aria-disabled="true"]`))return;this.menuCascadeService.activate(this);let n=this.menuPlacement(),r=this.overlay.create({positionStrategy:n?this.bxOverlayPositionService.getElementStrategy(e,n,4).withFlexibleDimensions(!1):this.bxOverlayPositionService.getSubmenuStrategy(e,this.menuSide()),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.overlayContext?.useTopLayer||!!this.nativeElement.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`),direction:`ltr`,hasBackdrop:!1});this.overlayRef=r,this.overlayId.set(r.overlayElement.id),this.opened.set(!0),this.disconnectTheme=OK(this.nativeElement,r.overlayElement),this.subscriptions=new Te,this.subscriptions.add(YR(r.overlayElement,e)),r.attach(new Pa(this.bxMenuTrigger(),this.viewContainerRef)).detectChanges();let o=r.overlayElement.querySelector(`[role="menu"]`);o&&o.setAttribute(`aria-label`,this.menuLabel()||this.nativeElement.getAttribute(`aria-label`)||this.nativeElement.textContent?.trim()||``),this.trap=this.focusTrapFactory.create(r.overlayElement),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.nativeElement});let s=this.ngZone.runOutsideAngular(()=>SK(r,e,{onPosition:()=>{this.transition?.refresh(),this.menuCascadeService.repositionChildren(this)},onOriginHidden:()=>this.ngZone.run(()=>this.close())}));if(this.positionTracker=s,this.subscriptions.add(()=>{s(),this.positionTracker=void 0}),this.overlayRef!==r)return;let l=Kt(()=>this.ngZone.runOutsideAngular(()=>{if(s.reposition(),this.overlayRef===r&&o?.hasAttribute(`data-bx-surface`)&&!this.bxA11yService.isReducedMotion()){let v=QR(e,o,{anchor:`trigger`});this.transition=v,this.subscriptions.add(()=>{v.destroy(),this.transition=void 0}),v.enter()}}),{injector:this.injector});this.subscriptions.add(()=>l.destroy()),this.subscriptions.add(r.keydownEvents().subscribe(v=>this.onMenuKey(v))),this.subscriptions.add(r.outsidePointerEvents().subscribe(v=>{v.target instanceof Node&&!this.menuCascadeService.contains(this,v.target)&&this.close()})),this.subscriptions.add(r.detachments().subscribe(()=>this.close()));let u=()=>this.cancelClose(),p=()=>this.scheduleClose();r.overlayElement.addEventListener(`pointerenter`,u),r.overlayElement.addEventListener(`pointerleave`,p),this.subscriptions.add(()=>{r.overlayElement.removeEventListener(`pointerenter`,u),r.overlayElement.removeEventListener(`pointerleave`,p)}),t&&this.focusFirst(),this.menuOpened.emit()}close(t=!1){if(this.cancelClose(),!this.overlayRef)return;this.menuCascadeService.closeChildren(this);let e=this.overlayRef,n=this.focusOrigin?.isConnected?this.focusOrigin:this.nativeElement;this.focusOrigin=void 0,this.overlayRef=void 0,this.menuClosing.emit(),(t||e.overlayElement.contains(this.nativeElement.ownerDocument.activeElement))&&n.focus({preventScroll:!0}),this.subscriptions.unsubscribe(),this.trap?.destroy(),this.trap=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,e.dispose(),this.scrollLockService.enableScroll(this.scrollLockId),this.menuCascadeService.remove(this),this.overlayId.set(null),this.opened.set(!1),this.menuClosed.emit()}reposition(){this.positionTracker?.reposition()}contains(t){return UN(this.nativeElement,t)||!!this.overlayRef&&UN(this.overlayRef.overlayElement,t)}scheduleClose(){this.menuManual()||this.menuPinned()||(this.cancelClose(),this.hoverTimer=this.nativeElement.ownerDocument.defaultView?.setTimeout(()=>{let t=this.nativeElement.ownerDocument.activeElement;(!t||!this.menuCascadeService.contains(this,t))&&this.close()},240))}onPointerEnter(t){!this.menuManual()&&this.menuHover()&&t.pointerType!==`touch`&&this.open()}onKey(t){this.menuManual()||![this.menuSide()===`right`?`ArrowRight`:`ArrowLeft`,`ArrowDown`,`ArrowUp`].includes(t.key)||(t.preventDefault(),t.stopPropagation(),this.open(!0))}cancelClose(){this.nativeElement.ownerDocument.defaultView?.clearTimeout(this.hoverTimer),this.hoverTimer=void 0,this.menuParent()?.cancelClose()}focusFirst(){let t=this.nativeElement.ownerDocument.activeElement;!this.menuManual()&&t instanceof HTMLElement&&this.nativeElement.contains(t)&&(this.focusOrigin=t),this.overlayRef?.overlayElement.querySelector(`[role="menuitem"]:not(:disabled):not([aria-disabled="true"])`)?.focus()}onMenuKey(t){if(t.defaultPrevented)return;let e=this.menuSide()===`right`?`ArrowLeft`:`ArrowRight`;if(t.key===`Escape`||t.key===e){t.preventDefault(),t.stopPropagation(),this.close(!0);return}let n=t.target?.closest(`[role="menu"]`);n&&cl(t,n)}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxMenuTrigger`,``]],hostVars:3,hostBindings:function(e,n){e&1&&bo(`click`,function(a){return n.toggle(a)})(`pointerleave`,function(){return n.scheduleClose()})(`pointerenter`,function(a){return n.onPointerEnter(a)})(`keydown`,function(a){return n.onKey(a)}),e&2&&br(`aria-haspopup`,n.menuManual()?null:`menu`)(`aria-expanded`,n.menuManual()?null:n.isOpen())(`aria-controls`,n.menuManual()?null:n.overlayId())},inputs:{bxMenuTrigger:[1,`bxMenuTrigger`],menuOrigin:[1,`menuOrigin`],menuParent:[1,`menuParent`],menuSide:[1,`menuSide`],menuPlacement:[1,`menuPlacement`],menuHover:[1,`menuHover`],menuManual:[1,`menuManual`],menuLabel:[1,`menuLabel`],menuPinned:[1,`menuPinned`]},outputs:{menuOpened:`menuOpened`,menuClosing:`menuClosing`,menuClosed:`menuClosed`},exportAs:[`bxMenuTrigger`]})};var ul=new T(`BX_BREADCRUMB_DEFAULTS`);var Sa=i=>({$implicit:i});var xa=(i,t)=>t.index;function Vu(i,t){if(i&1&&Hs$1(0,14),i&2){Br$1(2);let e=s1(8);hr(`ngTemplateOutlet`,e)}}function Uu(i,t){if(i&1&&(pr$1(0,`li`),Hs$1(1,13),Xl$1(2,Vu,1,1,`ng-container`,14),Fr$1()),i&2){let e=t.$implicit,n=t.$index,r=t.$count,a=Br$1(),o=s1(10);$l$1(),hr(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,rb(3,Sa,e)),$l$1(),Ql$1(n!==r-1||a.truncated()?2:-1)}}function $u(i,t){if(i&1&&(pr$1(0,`button`,15),Hs$1(1,14),Fr$1()),i&2){let e=Br$1(2),n=s1(16),r=s1(18);hr(`bxMenuTrigger`,r)(`menuHover`,e.hover())(`menuParent`,e.menuParent())(`menuPlacement`,e.placement())(`menuLabel`,e.overflowLabel()),br(`aria-label`,e.overflowLabel()),$l$1(),hr(`ngTemplateOutlet`,n)}}function Wu(i,t){if(i&1&&(pr$1(0,`span`,16),Hs$1(1,14),Fr$1()),i&2){let e=Br$1(2),n=s1(16);hr(`bxTooltip`,e.hiddenDescription())(`bxTooltipHover`,e.hover())(`placement`,e.placement()),$l$1(),hr(`ngTemplateOutlet`,n)}}function qu(i,t){if(i&1&&(pr$1(0,`li`,12),Xl$1(1,$u,2,7,`button`,15)(2,Wu,2,4,`span`,16),Hs$1(3,14),Fr$1()),i&2){let e=Br$1(),n=s1(8);$l$1(),Ql$1(e.interactive()?1:2),$l$1(2),hr(`ngTemplateOutlet`,n)}}function Gu(i,t){if(i&1&&Hs$1(0,14),i&2){Br$1(2);let e=s1(8);hr(`ngTemplateOutlet`,e)}}function Ku(i,t){if(i&1&&(pr$1(0,`li`),Hs$1(1,13),Xl$1(2,Gu,1,1,`ng-container`,14),Fr$1()),i&2){let e=t.$implicit,n=t.$index,r=t.$count;Br$1();let a=s1(10);$l$1(),hr(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,rb(3,Sa,e)),$l$1(),Ql$1(n!==r-1?2:-1)}}function Zu(i,t){if(i&1&&Jl$1(0,`bx-icon`,17),i&2){let e=Br$1(2);hr(`name`,e.divider())(`contentTemplate`,e.dividerTemplate())}}function Xu(i,t){if(i&1&&(pr$1(0,`span`,18),T1(1),Fr$1()),i&2){let e=Br$1(2);$l$1(),nk(e.separatorText())}}function Yu(i,t){if(i&1&&Xl$1(0,Zu,1,2,`bx-icon`,17)(1,Xu,2,1,`span`,18),i&2){let e=Br$1();Ql$1(e.divider()||e.dividerTemplate()?0:1)}}function Qu(i,t){if(i&1&&Hs$1(0,13),i&2){let e=t.$implicit,n=Br$1(),r=s1(12),a=s1(14);hr(`ngTemplateOutlet`,n.compact()?a:r)(`ngTemplateOutletContext`,rb(2,Sa,e))}}function Ju(i,t){if(i&1&&(pr$1(0,`span`,19),T1(1),Fr$1()),i&2){let e=Br$1().$implicit;$l$1(),nk(e.label)}}function ep(i,t){if(i&1&&(pr$1(0,`span`),T1(1),Fr$1()),i&2){let e=Br$1().$implicit;$l$1(),nk(e.label)}}function tp(i,t){if(i&1){let e=eb();pr$1(0,`button`,22),bo(`click`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1();return ol$1(o.activate(a,r))}),T1(1),Fr$1()}if(i&2){let e=Br$1().$implicit;hr(`disabled`,e.item.disabled),$l$1(),ob(` `,e.label,` `)}}function np(i,t){if(i&1){let e=eb();pr$1(0,`a`,23),bo(`click`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1();return ol$1(o.activate(a,r))}),T1(1),Fr$1()}if(i&2){let e=Br$1().$implicit;hr(`routerLink`,e.item.disabled?null:e.item.route),br(`aria-disabled`,e.item.disabled||null)(`tabindex`,e.item.disabled?-1:null),$l$1(),ob(` `,e.label,` `)}}function ip(i,t){if(i&1&&(pr$1(0,`span`),T1(1),Fr$1()),i&2){let e=Br$1().$implicit;$l$1(),nk(e.label)}}function rp(i,t){if(i&1&&Xl$1(0,Ju,2,1,`span`,19)(1,ep,2,1,`span`)(2,tp,2,2,`button`,20)(3,np,2,4,`a`,21)(4,ip,2,1,`span`),i&2){let e=t.$implicit,n=Br$1();Ql$1(n.currentLast()&&e.index===n.items().length-1?0:n.interactive()?e.item.action?2:e.item.route!==void 0?3:4:1)}}function ap(i,t){if(i&1&&(pr$1(0,`span`,24,6),Y1(2,`bxTruncatedText`),T1(3),Fr$1()),i&2){let e=s1(1),n=Br$1().$implicit,r=Br$1();hr(`bxTruncate`,r.compact())(`bxTooltip`,Q1(2,3,n.label,e.truncated(),r.compact())),$l$1(3),nk(n.label)}}function op(i,t){if(i&1&&(pr$1(0,`span`,25,7),Y1(2,`bxTruncatedText`),T1(3),Fr$1()),i&2){let e=s1(1),n=Br$1().$implicit,r=Br$1();hr(`bxTruncate`,r.compact())(`bxTooltip`,Q1(2,3,n.label,e.truncated(),r.compact())),$l$1(3),nk(n.label)}}function sp(i,t){if(i&1){let e=eb();pr$1(0,`button`,28),Y1(1,`bxTruncatedText`),bo(`click`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1();return ol$1(o.activate(a,r))}),pr$1(2,`span`,29,8),T1(4),Fr$1()()}if(i&2){let e=s1(3),n=Br$1().$implicit,r=Br$1();hr(`bxTooltip`,Q1(1,4,n.label,e.truncated(),r.compact()))(`disabled`,n.item.disabled),$l$1(2),hr(`bxTruncate`,r.compact()),$l$1(2),nk(n.label)}}function lp(i,t){if(i&1){let e=eb();pr$1(0,`a`,30),Y1(1,`bxTruncatedText`),bo(`click`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1();return ol$1(o.activate(a,r))}),pr$1(2,`span`,29,9),T1(4),Fr$1()()}if(i&2){let e=s1(3),n=Br$1().$implicit,r=Br$1();hr(`bxTooltip`,Q1(1,6,n.label,e.truncated(),r.compact()))(`routerLink`,n.item.disabled?null:n.item.route),br(`aria-disabled`,n.item.disabled||null)(`tabindex`,n.item.disabled?-1:null),$l$1(2),hr(`bxTruncate`,r.compact()),$l$1(2),nk(n.label)}}function dp(i,t){if(i&1&&(pr$1(0,`span`,25,10),Y1(2,`bxTruncatedText`),T1(3),Fr$1()),i&2){let e=s1(1),n=Br$1().$implicit,r=Br$1();hr(`bxTruncate`,r.compact())(`bxTooltip`,Q1(2,3,n.label,e.truncated(),r.compact())),$l$1(3),nk(n.label)}}function cp(i,t){if(i&1&&Xl$1(0,ap,4,7,`span`,24)(1,op,4,7,`span`,25)(2,sp,5,8,`button`,26)(3,lp,5,10,`a`,27)(4,dp,4,7,`span`,25),i&2){let e=t.$implicit,n=Br$1();Ql$1(n.currentLast()&&e.index===n.items().length-1?0:n.interactive()?e.item.action?2:e.item.route!==void 0?3:4:1)}}function up(i,t){if(i&1&&T1(0),i&2){let e=Br$1(2);ob(` `,e.overflowText(),` `)}}function pp(i,t){i&1&&Jl$1(0,`bx-icon`,31)}function mp(i,t){if(i&1&&Xl$1(0,up,1,1)(1,pp,1,0,`bx-icon`,31),i&2){let e=Br$1();Ql$1(e.customOverflowText()?0:1)}}function bp(i,t){if(i&1){let e=eb();pr$1(0,`bx-menu-item`,36),bo(`action`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1(2);return ol$1(o.activate(a,r))}),Fr$1()}if(i&2){let e=Br$1().$implicit;hr(`label`,e.label)(`wrapLabel`,!0)(`disabled`,e.item.disabled??!1)}}function gp(i,t){if(i&1){let e=eb();pr$1(0,`a`,37),bo(`click`,function(r){tl$1(e);let a=Br$1().$implicit,o=Br$1(2);return ol$1(o.activate(a,r))}),T1(1),Fr$1()}if(i&2){let e=Br$1().$implicit;hr(`routerLink`,e.item.disabled?null:e.item.route),br(`aria-disabled`,e.item.disabled||null)(`tabindex`,e.item.disabled?-1:null),$l$1(),ob(` `,e.label,` `)}}function hp(i,t){if(i&1&&(pr$1(0,`span`,35),T1(1),Fr$1()),i&2){let e=Br$1().$implicit;$l$1(),nk(e.label)}}function fp(i,t){if(i&1&&Xl$1(0,bp,1,3,`bx-menu-item`,33)(1,gp,2,4,`a`,34)(2,hp,2,1,`span`,35),i&2){let e=t.$implicit;Ql$1(e.item.action?0:e.item.route!==void 0?1:2)}}function vp(i,t){if(i&1&&(pr$1(0,`bx-menu`,32),Zm(1,fp,3,1,null,null,xa),Fr$1()),i&2){let e=Br$1();$l$1(),Km(e.hidden())}}var lr=class i{nativeElement=b(ye).nativeElement;ngZone=b(de);i18n=b(AC,{optional:!0});defaults=b(ul,{optional:!0});compactCapacity=G(1/0);menuTriggerDirective=Xq(hn);entries=W(()=>this.items().map((t,e)=>({item:t,index:e,label:PJ(t.label,this.i18n)})));limit=W(()=>{let t=this.config().maxVisibleItems,e=t===void 0?this.defaults?.maxVisibleItems:t,n=e===null?1/0:Number.isFinite(e??3)?Math.max(2,Math.trunc(e??3)):3;return this.compact()?Math.min(n,this.compactCapacity()):n});truncated=W(()=>this.entries().length>this.limit());leading=W(()=>this.truncated()?this.entries().slice(0,1):this.entries());hidden=W(()=>this.truncated()?this.entries().slice(1,1-this.limit()):[]);trailing=W(()=>this.truncated()?this.entries().slice(1-this.limit()):[]);resolvedLabel=W(()=>{let t=PJ(this.ariaLabel(),this.i18n);return this.interactive()?t:`${t}: ${this.entries().map(e=>e.label).join(` › `)}`});overflowLabel=W(()=>PJ(this.config().overflowLabel??this.defaults?.overflowLabel??`Show hidden breadcrumbs`,this.i18n));overflowText=W(()=>PJ(this.config().overflowText??this.defaults?.overflowText??`…`,this.i18n));customOverflowText=W(()=>this.config().overflowText!==void 0||this.defaults?.overflowText!==void 0);hiddenDescription=W(()=>this.hidden().map(t=>t.label).join(` › `));separatorText=W(()=>PJ(this.separator(),this.i18n));hover=W(()=>this.config().openOnHover??this.defaults?.openOnHover??!0);placement=W(()=>this.config().placement??this.defaults?.placement??`bottom`);items=ne.required();config=ne({});ariaLabel=ne(`Breadcrumbs`);dividerTemplate=ne(void 0);divider=ne(void 0);separator=ne(`›`);currentLast=ne(!0);interactive=ne(!0);compact=ne(!1);menuParent=ne(void 0);selected=Nk();constructor(){Fk(t=>{if(!this.compact())return;let e=this.nativeElement.ownerDocument.defaultView;e&&this.ngZone.runOutsideAngular(()=>{let n=()=>{let a=this.nativeElement.getBoundingClientRect().width,o=parseFloat(e.getComputedStyle(this.nativeElement).fontSize)||12;if(a<=0)return;let s=Math.max(2,Math.floor((a-o*2)/(o*4)));s!==pe(this.compactCapacity)&&this.ngZone.run(()=>this.compactCapacity.set(s))},r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);r?.observe(this.nativeElement),e.addEventListener(`resize`,n),n(),t(()=>{r?.disconnect(),e.removeEventListener(`resize`,n)})})}),$e(()=>{this.entries(),this.config(),this.limit(),pe(()=>this.menuTriggerDirective()?.close())})}activate(t,e){if(t.item.disabled){e.preventDefault();return}e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||(this.menuTriggerDirective()?.close(),this.selected.emit({item:t.item,index:t.index,event:e}))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-breadcrumb-trail`]],viewQuery:function(e,n){e&1&&Gy(n.menuTriggerDirective,hn,5),e&2&&tb()},hostVars:2,hostBindings:function(e,n){e&2&&Xt(`is-compact`,n.compact())},inputs:{items:[1,`items`],config:[1,`config`],ariaLabel:[1,`ariaLabel`],dividerTemplate:[1,`dividerTemplate`],divider:[1,`divider`],separator:[1,`separator`],currentLast:[1,`currentLast`],interactive:[1,`interactive`],compact:[1,`compact`],menuParent:[1,`menuParent`]},outputs:{selected:`selected`},decls:19,vars:2,consts:[[`separatorTemplate`,``],[`item`,``],[`regularItem`,``],[`compactItem`,``],[`overflowSymbol`,``],[`overflowMenu`,``],[`currentText`,`bxTruncate`],[`descriptionText`,`bxTruncate`],[`actionText`,`bxTruncate`],[`linkText`,`bxTruncate`],[`staticText`,`bxTruncate`],[1,`bx-breadcrumb-trail`],[1,`bx-breadcrumb-overflow-entry`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`ngTemplateOutlet`],[`type`,`button`,1,`bx-breadcrumb-action`,`bx-breadcrumb-overflow-trigger`,3,`bxMenuTrigger`,`menuHover`,`menuParent`,`menuPlacement`,`menuLabel`],[1,`bx-breadcrumb-overflow-description`,3,`bxTooltip`,`bxTooltipHover`,`placement`],[`size`,`16`,`aria-hidden`,`true`,1,`bx-breadcrumb-divider`,3,`name`,`contentTemplate`],[`aria-hidden`,`true`,1,`bx-breadcrumb-divider`],[`aria-current`,`page`,1,`bx-breadcrumb-current`],[`type`,`button`,1,`bx-breadcrumb-action`,3,`disabled`],[1,`bx-breadcrumb-action`,3,`routerLink`],[`type`,`button`,1,`bx-breadcrumb-action`,3,`click`,`disabled`],[1,`bx-breadcrumb-action`,3,`click`,`routerLink`],[`aria-current`,`page`,`bxTooltipTouch`,`longpress`,1,`bx-breadcrumb-current`,3,`bxTruncate`,`bxTooltip`],[`bxTooltipTouch`,`longpress`,3,`bxTruncate`,`bxTooltip`],[`type`,`button`,`bxTooltipTouch`,`longpress`,1,`bx-breadcrumb-action`,3,`bxTooltip`,`disabled`],[`bxTooltipTouch`,`longpress`,1,`bx-breadcrumb-action`,3,`bxTooltip`,`routerLink`],[`type`,`button`,`bxTooltipTouch`,`longpress`,1,`bx-breadcrumb-action`,3,`click`,`bxTooltip`,`disabled`],[3,`bxTruncate`],[`bxTooltipTouch`,`longpress`,1,`bx-breadcrumb-action`,3,`click`,`bxTooltip`,`routerLink`],[`name`,`ellipsis`,`size`,`16`,`aria-hidden`,`true`],[1,`bx-breadcrumb-overflow-menu`],[3,`label`,`wrapLabel`,`disabled`],[`role`,`menuitem`,1,`bx-breadcrumb-menu-item`,3,`routerLink`],[1,`bx-breadcrumb-menu-description`],[3,`action`,`label`,`wrapLabel`,`disabled`],[`role`,`menuitem`,1,`bx-breadcrumb-menu-item`,3,`click`,`routerLink`]],template:function(e,n){e&1&&(pr$1(0,`nav`)(1,`ol`,11),Zm(2,Uu,3,5,`li`,null,xa),Xl$1(4,qu,4,2,`li`,12),Zm(5,Ku,3,5,`li`,null,xa),Fr$1()(),Kl$1(7,Yu,2,1,`ng-template`,null,0,J1)(9,Qu,1,4,`ng-template`,null,1,J1)(11,rp,5,1,`ng-template`,null,2,J1)(13,cp,5,1,`ng-template`,null,3,J1)(15,mp,2,1,`ng-template`,null,4,J1)(17,vp,3,0,`ng-template`,null,5,J1)),e&2&&(br(`aria-label`,n.resolvedLabel()),$l$1(2),Km(n.leading()),$l$1(2),Ql$1(n.truncated()?4:-1),$l$1(),Km(n.trailing()))},dependencies:[Ma,Xi,fD,tr,er,hn,At,ht,mn],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  color: var(--%NS%bx-text-secondary);
  font: inherit;
}
.bx-breadcrumb-trail[_ngcontent-%COMP%], 
.bx-breadcrumb-trail[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-breadcrumb-gap, var(--%NS%bx-space-2, 0.5rem));
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.bx-breadcrumb-trail[_ngcontent-%COMP%] {
  flex-wrap: wrap;
}
.bx-breadcrumb-trail[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {
  max-inline-size: 100%;
  overflow-wrap: anywhere;
}
.is-compact[_nghost-%COMP%]   nav[_ngcontent-%COMP%], 
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-trail[_ngcontent-%COMP%] {
  block-size: 100%;
}
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-trail[_ngcontent-%COMP%] {
  flex-wrap: nowrap;
}
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-trail[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  max-inline-size: 100%;
  block-size: 100%;
}
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-trail[_ngcontent-%COMP%]    > .bx-breadcrumb-overflow-entry[_ngcontent-%COMP%] {
  flex: none;
}
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-action[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  max-inline-size: 100%;
  padding-block: 0;
  line-height: inherit;
}
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-overflow-trigger[_ngcontent-%COMP%], 
.is-compact[_nghost-%COMP%]   .bx-breadcrumb-overflow-description[_ngcontent-%COMP%] {
  min-block-size: 0;
  block-size: 100%;
}
.bx-breadcrumb-action[_ngcontent-%COMP%] {
  border: 0;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  padding: var(--%NS%bx-breadcrumb-action-padding, var(--%NS%bx-space-1, 0.25rem) 0);
  min-inline-size: 0;
  font: inherit;
  text-align: start;
  text-decoration: none;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.bx-breadcrumb-action[_ngcontent-%COMP%]:hover:not(:disabled, [aria-disabled=true]) {
  color: var(--%NS%bx-text-accent);
  text-decoration: underline;
}
.bx-breadcrumb-action[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.bx-breadcrumb-action[_ngcontent-%COMP%]:disabled, 
.bx-breadcrumb-action[aria-disabled=true][_ngcontent-%COMP%] {
  opacity: 0.5;
  cursor: default;
}
.bx-breadcrumb-current[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-primary);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.bx-breadcrumb-divider[_ngcontent-%COMP%] {
  flex: none;
}
.bx-breadcrumb-divider[_ngcontent-%COMP%]:dir(rtl) {
  transform: scaleX(-1);
}
.bx-breadcrumb-overflow-trigger[_ngcontent-%COMP%], 
.bx-breadcrumb-overflow-description[_ngcontent-%COMP%] {
  flex: none;
  min-inline-size: var(--%NS%bx-space-8, 2rem);
  min-block-size: var(--%NS%bx-space-8, 2rem);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.bx-breadcrumb-overflow-menu[_ngcontent-%COMP%] {
  --%NS%bx-menu-min-width: min(var(--%NS%bx-breadcrumb-overflow-min-width, 12rem), calc(100dvw - var(--%NS%bx-space-4, 1rem)));
  max-inline-size: min(var(--%NS%bx-breadcrumb-overflow-max-width, 24rem), 100dvw - var(--%NS%bx-space-4, 1rem));
  max-block-size: min(var(--%NS%bx-breadcrumb-overflow-max-height, 20rem), 100dvh - var(--%NS%bx-space-8, 2rem));
  overflow: auto;
  overscroll-behavior: contain;
  font-size: var(--%NS%bx-breadcrumb-overflow-font-size, 0.875rem);
  color: var(--%NS%bx-text-primary);
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  background: transparent !important;
  border: none;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  text-align: start;
  border-radius: var(--%NS%bx-menu-item-radius, var(--%NS%bx-menu-inner-radius, max(0px, var(--%NS%bx-menu-radius, var(--%NS%bx-glass-radius, 0.75rem)) - (calc(var(--%NS%bx-menu-padding, 0.25rem) + var(--%NS%bx-border-width, 1px))))));
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-primary));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-breadcrumb-menu-item[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%] {
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-breadcrumb-menu-item.bx-menu-item-animated[_ngcontent-%COMP%] {
  transition: background-color 0.1s ease-in-out, color 0.1s ease-in-out;
}
.bx-breadcrumb-menu-item.bx-menu-item-animated[_ngcontent-%COMP%]   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  transition: color 0.1s ease-in-out;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-bg-element-hover) !important;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%]:hover:not(.is-disabled)   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: inherit;
  opacity: 1;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%]:active:not(.is-disabled) {
  background: var(--%NS%bx-bg-element-active) !important;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%]:active:not(.is-disabled)   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: inherit;
  opacity: 1;
}
.bx-breadcrumb-menu-item.is-danger[_ngcontent-%COMP%] {
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger)));
}
.bx-breadcrumb-menu-item.is-danger[_ngcontent-%COMP%]   .bx-menu-item-shortcut[_ngcontent-%COMP%] {
  color: var(--%NS%bx-menu-item-color, var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger)));
  opacity: 0.7;
}
.bx-breadcrumb-menu-item.is-danger[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-bg-danger-hover) !important;
}
.bx-breadcrumb-menu-item.is-danger[_ngcontent-%COMP%]:active:not(.is-disabled) {
  background: var(--%NS%bx-bg-danger-active) !important;
}
.bx-breadcrumb-menu-item.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
.bx-breadcrumb-menu-item[aria-disabled=true][_ngcontent-%COMP%] {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
.bx-breadcrumb-menu-item[_ngcontent-%COMP%] {
  text-decoration: none;
  text-align: start;
  white-space: normal;
  overflow-wrap: anywhere;
  line-height: 1.4;
}
.bx-breadcrumb-menu-description[_ngcontent-%COMP%] {
  display: block;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  overflow-wrap: anywhere;
  line-height: 1.4;
}`]})};var yp=[[[`bx-page-header`]],`*`,[[`bx-page-footer`]]];var xp=[`bx-page-header`,`*`,`bx-page-footer`];function Sp(i,t){if(i&1&&Jl$1(0,`bx-breadcrumb-trail`,1),i&2){let e=Br$1();hr(`items`,e.resolvedBreadcrumbs())(`config`,e.breadcrumbConfig())(`ariaLabel`,e.resolvedBreadcrumbLabel())}}function Cp(i,t){if(i&1&&Jl$1(0,`bx-page-header`,2),i&2){let e=Br$1();hr(`sectionTitle`,e.sectionTitle())(`pageTitle`,e.pageTitle())(`pageDescription`,e.pageDescription())(`autoResolveTitlesFromNavigation`,e.autoResolveTitlesFromNavigation())}}var pl=class i{i18n=b(AC,{optional:!0});pageNavigation=b(or,{optional:!0});resolvedBreadcrumbs=W(()=>{let t=this.breadcrumbs()??this.pageNavigation?.().breadcrumbs??[],e=Math.max(0,Math.trunc(this.breadcrumbsAfter())||0);return this.showBreadcrumbs()&&t.length>e?t.map(n=>s(r({},n),{label:PJ(n.label,this.i18n)})):[]});resolvedBreadcrumbLabel=W(()=>PJ(this.breadcrumbLabel(),this.i18n));projectedHeader=jk(gn);size=ne(`xl`);sectionTitle=ne(void 0);pageTitle=ne(void 0);pageDescription=ne(void 0);autoResolveTitlesFromNavigation=ne(!0);breadcrumbs=ne(void 0);showBreadcrumbs=ne(!0);breadcrumbsAfter=ne(1);breadcrumbLabel=ne(`Breadcrumbs`);breadcrumbConfig=ne({});static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-page-container`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.projectedHeader,gn,5),e&2&&tb()},inputs:{size:[1,`size`],sectionTitle:[1,`sectionTitle`],pageTitle:[1,`pageTitle`],pageDescription:[1,`pageDescription`],autoResolveTitlesFromNavigation:[1,`autoResolveTitlesFromNavigation`],breadcrumbs:[1,`breadcrumbs`],showBreadcrumbs:[1,`showBreadcrumbs`],breadcrumbsAfter:[1,`breadcrumbsAfter`],breadcrumbLabel:[1,`breadcrumbLabel`],breadcrumbConfig:[1,`breadcrumbConfig`]},ngContentSelectors:xp,decls:7,vars:3,consts:[[1,`page-layout`,3,`size`],[`separator`,`/`,1,`breadcrumbs`,3,`items`,`config`,`ariaLabel`],[3,`sectionTitle`,`pageTitle`,`pageDescription`,`autoResolveTitlesFromNavigation`],[1,`page-content`]],template:function(e,n){e&1&&(rd$1(yp),pr$1(0,`bx-container`,0),Xl$1(1,Sp,1,3,`bx-breadcrumb-trail`,1),Xl$1(2,Cp,1,4,`bx-page-header`,2),nd$1(3),pr$1(4,`div`,3),nd$1(5,1),Fr$1(),nd$1(6,2),Fr$1()),e&2&&(hr(`size`,n.size()),$l$1(),Ql$1(n.resolvedBreadcrumbs().length?1:-1),$l$1(),Ql$1(n.projectedHeader()?-1:2))},dependencies:[ar,gn,lr],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  color: var(--%NS%bx-text-primary);
  overflow-wrap: anywhere;
}
.page-layout[_ngcontent-%COMP%] {
  --%NS%bx-container-padding: var(--%NS%bx-page-padding-inline, clamp(var(--%NS%bx-space-4, 1rem), 3vw, var(--%NS%bx-space-10, 2.5rem)));
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-page-gap, var(--%NS%bx-space-8, 2rem));
  padding-block: var(--%NS%bx-page-padding-block, clamp(var(--%NS%bx-space-4, 1rem), 3vw, var(--%NS%bx-space-10, 2.5rem)));
}
.page-content[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.breadcrumbs[_ngcontent-%COMP%] {
  font-size: 0.875rem;
}`]})};var _p=[`*`];var ml=class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-page-content`]],ngContentSelectors:_p,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}`]})};var Np=[`*`];var bl=class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-page-footer`]],ngContentSelectors:Np,decls:1,vars:0,template:function(e,n){e&1&&(rd$1(),nd$1(0))},styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}`]})};var fn=class i{nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(de);i18n=b(AC,{optional:!0});isReducedMotion=b(Lo$1).isReducedMotion;active=G(!1);recentActivity=G(!1);referenceSize=G(null);containerSize=G(null);originalSize=W(()=>{let t=this.resizeInitialSize()??this.referenceSize()??this.resizeValue();return Number.isFinite(t)?Math.max(0,t):0});horizontal=W(()=>this.resizeEdge()===`left`||this.resizeEdge()===`right`);accessibleLabel=W(()=>PJ(this.resizeLabel(),this.i18n));boundedValue=W(()=>this.clamp(this.resizeValue()));finiteMax=W(()=>Number.isFinite(this.maxSize())?this.maxSize():null);resizing=this.active.asReadonly();indicatorVisible=W(()=>!this.resizeDisabled()&&(this.recentActivity()||this.active()));minSize=W(()=>{let t=this.resizeMinSize(),e=t!==void 0&&Number.isFinite(t)?Math.max(0,t):this.originalSize()*.3;return Math.min(this.maxSize(),this.resizeDisableShrink()?Math.max(e,this.originalSize()):e)});maxSize=W(()=>{let t=this.resizeMaxSize(),e=this.containerSize()??Number.POSITIVE_INFINITY,n=t!==void 0&&Number.isFinite(t)?Math.max(0,t):e*.5;return Math.min(e,n)});resizeValue=Kq(0);resizeEdge=ne(`right`);resizeTarget=ne(void 0);resizeContainer=ne(void 0);resizeActivityContainer=ne(void 0);resizeMinSize=ne(void 0);resizeMaxSize=ne(void 0);resizeInitialSize=ne(void 0);resizeDisableShrink=ne(!0);resizeDisabled=ne(!1,{transform:Ge});resizeLabel=ne(`Resize`);resizeControls=ne(void 0);resizeStep=ne(10);resizeIdleDelay=ne(2e3);resizeStart=Nk();resizeEnd=Nk();mounted=!1;previousEdge=`right`;session;pointerFrame;pendingPointerValue;disconnectGeometry;disconnectGesture;constructor(){Kt(()=>{this.mounted=!0,this.observeGeometry();let t=e=>this.onPointerDown(e);this.ngZone.runOutsideAngular(()=>this.nativeElement.addEventListener(`pointerdown`,t)),this.destroyRef.onDestroy(()=>this.nativeElement.removeEventListener(`pointerdown`,t))}),$e(()=>{let t=this.resizeEdge(),e=this.resizeDisabled();pe(()=>{(e||t!==this.previousEdge)&&this.finish(!0),(t===`left`||t===`right`)!=(this.previousEdge===`left`||this.previousEdge===`right`)&&this.referenceSize.set(null),this.previousEdge=t})}),Fk(t=>{this.resizeTarget(),this.resizeContainer(),this.resizeActivityContainer(),this.resizeEdge(),this.resizeDisabled(),this.resizeIdleDelay(),pe(()=>{if(!this.mounted)return;t(this.observeGeometry())})}),this.destroyRef.onDestroy(()=>{this.finish(!0,!1),this.disconnectGeometry?.()})}onKeydown(t){if(t.key===`Escape`&&this.session){t.preventDefault(),t.stopPropagation(),this.finish(!0);return}if(this.resizeDisabled()||this.session?.source===`pointer`||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key===`Enter`){t.preventDefault(),t.stopPropagation(),t.repeat||this.reset(`keyboard`);return}let e=this.horizontal(),n=e?`ArrowLeft`:`ArrowUp`,r=e?`ArrowRight`:`ArrowDown`;if(![n,r,`Home`,`End`].includes(t.key))return;if(t.preventDefault(),t.stopPropagation(),!this.session){let l=this.begin(`keyboard`);this.commit(l)}let a=this.resizeStep(),o=(Number.isFinite(a)&&a>0?a:10)*(t.shiftKey?5:1),s=this.resizeEdge()===`left`||this.resizeEdge()===`top`?-1:1;t.key===`Home`?this.commit(this.minSize()):t.key===`End`?Number.isFinite(this.maxSize())&&this.commit(this.maxSize()):this.commit(this.resizeValue()+(t.key===r?o:-o)*s)}onKeyup(t){this.session?.source===`keyboard`&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(t.key)&&this.finish(!1)}onBlur(){this.session?.source===`keyboard`&&this.finish(!1)}onDoubleClick(t){this.resizeDisabled()||t.button!==0||(t.preventDefault(),t.stopPropagation(),this.reset(`pointer`))}reset(t){this.finish(!1),this.begin(t),this.commit(this.originalSize()),this.finish(!1)}observeGeometry(){this.disconnectGeometry?.();let t=this.resizeContainer()??this.resizeTarget()?.parentElement??this.nativeElement.parentElement,e=this.nativeElement.ownerDocument.defaultView;if(!t||!e)return this.containerSize.set(null),()=>{};let n=()=>{let r=this.horizontal()?t.clientWidth:t.clientHeight;r!==this.containerSize()&&this.ngZone.run(()=>this.containerSize.set(r))};return this.ngZone.runOutsideAngular(()=>{let r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n),a=this.observeActivity(this.resizeActivityContainer()??t,e);r?r.observe(t):e.addEventListener(`resize`,n),n();let o=()=>{r?.disconnect(),a(),r||e.removeEventListener(`resize`,n)};return this.disconnectGeometry=o,o})}observeActivity(t,e){if(this.resizeDisabled())return()=>{};let n=this.resizeIdleDelay(),r=Number.isFinite(n)?Math.max(0,n):2e3,a,o=()=>{this.recentActivity()||this.ngZone.run(()=>this.recentActivity.set(!0)),e.clearTimeout(a),r>0&&(a=e.setTimeout(()=>{a=void 0,this.destroyRef.destroyed||this.ngZone.run(()=>this.recentActivity.set(!1))},r))};return r>0&&(t.addEventListener(`pointermove`,o,{passive:!0}),t.addEventListener(`pointerdown`,o,{passive:!0})),o(),()=>{e.clearTimeout(a),t.removeEventListener(`pointermove`,o),t.removeEventListener(`pointerdown`,o),this.destroyRef.destroyed||this.ngZone.run(()=>this.recentActivity.set(!1))}}begin(t,e){let n=this.resizeTarget()?.getBoundingClientRect(),r=n?this.horizontal()?n.width:n.height:this.resizeValue(),a=this.nativeElement.ownerDocument.documentElement.style;this.referenceSize()===null&&this.referenceSize.set(Math.max(0,Number.isFinite(r)?r:0));let o=this.clamp(r);return this.session={source:t,initialValue:o,position:e?this.horizontal()?e.clientX:e.clientY:0,pointerId:e?.pointerId,userSelect:a.getPropertyValue(`user-select`),userSelectPriority:a.getPropertyPriority(`user-select`),cursor:a.getPropertyValue(`cursor`),cursorPriority:a.getPropertyPriority(`cursor`)},this.ngZone.run(()=>{this.active.set(!0),this.resizeStart.emit({value:o,initialValue:o,source:t,canceled:!1})}),t===`pointer`&&(a.setProperty(`user-select`,`none`,`important`),a.setProperty(`cursor`,this.horizontal()?`col-resize`:`row-resize`,`important`)),o}onPointerDown(t){if(this.resizeDisabled()||this.session||!t.isPrimary||t.button!==0)return;t.preventDefault(),this.nativeElement.focus({preventScroll:!0}),this.begin(`pointer`,t);let e=this.nativeElement.ownerDocument,n=p=>{let v=this.session;if(!v||p.pointerId!==v.pointerId)return;p.preventDefault();let f=this.horizontal()?p.clientX:p.clientY,T=this.resizeEdge()===`left`||this.resizeEdge()===`top`?-1:1;this.pendingPointerValue=v.initialValue+(f-v.position)*T,this.pointerFrame===void 0&&(this.pointerFrame=e.defaultView?.requestAnimationFrame(()=>this.flushPointer()))},r=p=>{p.pointerId===this.session?.pointerId&&(n(p),this.flushPointer(),this.finish(!1))},a=p=>{p.pointerId===this.session?.pointerId&&this.finish(!0)},o=p=>{p.key===`Escape`&&(p.preventDefault(),p.stopPropagation(),this.finish(!0))},s=p=>p.preventDefault(),l=()=>{this.session?.source===`pointer`&&this.finish(!0)},u=()=>this.finish(!0);e.defaultView?.addEventListener(`blur`,u),e.addEventListener(`pointermove`,n,{capture:!0,passive:!1}),e.addEventListener(`pointerup`,r,!0),e.addEventListener(`pointercancel`,a,!0),e.addEventListener(`keydown`,o,!0),e.addEventListener(`selectstart`,s,!0),this.nativeElement.addEventListener(`lostpointercapture`,l),this.disconnectGesture=()=>{e.defaultView?.removeEventListener(`blur`,u),e.removeEventListener(`pointermove`,n,!0),e.removeEventListener(`pointerup`,r,!0),e.removeEventListener(`pointercancel`,a,!0),e.removeEventListener(`keydown`,o,!0),e.removeEventListener(`selectstart`,s,!0),this.nativeElement.removeEventListener(`lostpointercapture`,l)};try{this.nativeElement.setPointerCapture(t.pointerId)}catch{}}clamp(t){let e=Number.isFinite(t)?t:this.minSize();return Math.max(this.minSize(),Math.min(this.maxSize(),e))}commit(t){let e=this.clamp(Math.round(this.clamp(t)*100)/100);e!==this.resizeValue()&&this.ngZone.run(()=>this.resizeValue.set(e))}flushPointer(){this.nativeElement.ownerDocument.defaultView?.cancelAnimationFrame(this.pointerFrame??0),this.pointerFrame=void 0;let t=this.pendingPointerValue;this.pendingPointerValue=void 0,t!==void 0&&this.session&&this.commit(t)}event(t){return{value:this.clamp(this.resizeValue()),initialValue:this.session?.initialValue??this.resizeValue(),source:this.session?.source??`pointer`,canceled:t}}finish(t,e=!0){let n=this.session;if(!n)return;this.nativeElement.ownerDocument.defaultView?.cancelAnimationFrame(this.pointerFrame??0),this.pointerFrame=void 0,this.pendingPointerValue=void 0,t&&e&&this.commit(n.initialValue);let r=this.event(t);this.session=void 0,this.disconnectGesture?.(),this.disconnectGesture=void 0;let a=this.nativeElement.ownerDocument.documentElement.style;n.source===`pointer`&&(n.userSelect?a.setProperty(`user-select`,n.userSelect,n.userSelectPriority):a.removeProperty(`user-select`),n.cursor?a.setProperty(`cursor`,n.cursor,n.cursorPriority):a.removeProperty(`cursor`),n.pointerId!==void 0&&this.nativeElement.hasPointerCapture?.(n.pointerId)&&this.nativeElement.releasePointerCapture(n.pointerId)),this.ngZone.run(()=>{this.active.set(!1),e&&this.resizeEnd.emit(r)})}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxResizeHandle`,``]],hostAttrs:[`role`,`separator`,`aria-keyshortcuts`,`Enter`,1,`bx-resize-handle`],hostVars:21,hostBindings:function(e,n){e&1&&bo(`keydown`,function(a){return n.onKeydown(a)})(`keyup`,function(a){return n.onKeyup(a)})(`dblclick`,function(a){return n.onDoubleClick(a)})(`blur`,function(){return n.onBlur()}),e&2&&(br(`tabindex`,n.resizeDisabled()?-1:0)(`aria-disabled`,n.resizeDisabled()?!0:null)(`aria-label`,n.accessibleLabel())(`aria-controls`,n.resizeControls()??n.resizeTarget()?.id??null)(`aria-orientation`,n.horizontal()?`vertical`:`horizontal`)(`aria-valuenow`,n.boundedValue())(`aria-valuemin`,n.minSize())(`aria-valuemax`,n.finiteMax())(`data-bx-resize-axis`,n.horizontal()?`horizontal`:`vertical`),ya$1(`touch-action`,`none`)(`user-select`,`none`)(`cursor`,n.resizeDisabled()?`default`:n.horizontal()?`col-resize`:`row-resize`),Xt(`bx-resizing`,n.resizing())(`bx-resize-visible`,n.indicatorVisible())(`bx-resize-reduced-motion`,n.isReducedMotion()))},inputs:{resizeValue:[1,`resizeValue`],resizeEdge:[1,`resizeEdge`],resizeTarget:[1,`resizeTarget`],resizeContainer:[1,`resizeContainer`],resizeActivityContainer:[1,`resizeActivityContainer`],resizeMinSize:[1,`resizeMinSize`],resizeMaxSize:[1,`resizeMaxSize`],resizeInitialSize:[1,`resizeInitialSize`],resizeDisableShrink:[1,`resizeDisableShrink`],resizeDisabled:[1,`resizeDisabled`],resizeLabel:[1,`resizeLabel`],resizeControls:[1,`resizeControls`],resizeStep:[1,`resizeStep`],resizeIdleDelay:[1,`resizeIdleDelay`]},outputs:{resizeValue:`resizeValueChange`,resizeStart:`resizeStart`,resizeEnd:`resizeEnd`},exportAs:[`bxResizeHandle`]})};var Gn=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxSidePanelFooter`,``]]})};var Kn=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxSidePanelHeader`,``]]})};var Zn=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxSidePanelBanner`,``]]})};var dr=new T(`BX_SIDE_PANEL_LAYOUT`);var wp=[`layer`];var Mp=[`surface`];var Tp=[[[``,`bxSidePanelBanner`,``]],[[``,`bxIconStart`,``]],[[``,`bxSidePanelHeader`,``]],`*`,[[``,`bxSidePanelFooter`,``]]];var Dp=[`[bxSidePanelBanner]`,`[bxIconStart]`,`[bxSidePanelHeader]`,`*`,`[bxSidePanelFooter]`];function Ip(i,t){if(i&1){let e=eb();pr$1(0,`div`,12),bo(`click`,function(){tl$1(e);let r=Br$1();return ol$1(r.onBackdrop())}),Fr$1()}}function Rp(i,t){if(i&1&&Jl$1(0,`bx-icon`,13),i&2){let e=t;hr(`name`,e.name)(`contentTemplate`,e.template)(`size`,e.size??`24`)(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function Ep(i,t){if(i&1&&Xl$1(0,Rp,1,6,`bx-icon`,13),i&2){let e,n=Br$1();Ql$1((e=n.headerIcon())?0:-1,e)}}function Pp(i,t){if(i&1){let e=eb();pr$1(0,`button`,14),bo(`click`,function(){tl$1(e);let r=Br$1();return ol$1(r.dismiss())}),Jl$1(1,`bx-icon`,15),Fr$1()}if(i&2){let e=Br$1();br(`aria-label`,e.closeText())}}function Op(i,t){if(i&1){let e=eb();pr$1(0,`div`,16),bo(`resizeStart`,function(){tl$1(e);let r=Br$1();return ol$1(r.onResizeStart())})(`resizeValueChange`,function(r){tl$1(e);let a=Br$1();return ol$1(a.width.set(r))})(`resizeEnd`,function(r){tl$1(e);let a=Br$1();return ol$1(a.onResizeEnd(r))}),Fr$1()}if(i&2){let e=Br$1(),n=s1(1),r=s1(4);ya$1(`--%NS%bx-panel-rendered-width`,e.measuredWidth(),`px`),Xt(`resize-right`,e.placement()===`left`)(`resize-left`,e.placement()===`right`),hr(`resizeEdge`,e.placement()===`left`?`right`:`left`)(`resizeValue`,e.resizeValue())(`resizeTarget`,r)(`resizeContainer`,n)(`resizeActivityContainer`,e.resizeActivityContainer())(`resizeMinSize`,e.resizeMinWidth())(`resizeMaxSize`,e.resizeMaxWidth())(`resizeInitialSize`,e.resizeInitialWidth())(`resizeDisableShrink`,e.resizeDisableShrink())(`resizeDisabled`,!e.open())(`resizeLabel`,e.resizeLabel())(`resizeIdleDelay`,e.resizeIdleDelay())(`resizeControls`,e.panelId()),br(`inert`,e.open()?null:``)(`aria-hidden`,e.open()?null:!0)}}var gl=class i{nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(de);bxA11yService=b(Lo$1);windowDimensionsService=b(Rd$1);layout=b(dr,{optional:!0});i18n=b(AC,{optional:!0});resizeHandle=Xq(fn);layer=Xq(`layer`);surface=Xq(`surface`);measuredWidth=G(400);local=W(()=>!!this.layout&&(this.container()===void 0||this.container()===this.layout.nativeElement));reservedWidth=W(()=>!this.open()||this.currentLayoutMode()!==`push`?`0px`:this.resizable()?`calc(${this.resolvedWidth()} + var(--bx-panel-resize-gutter))`:this.resolvedWidth());accessibleName=W(()=>PJ(this.ariaLabel(),this.i18n));closeText=W(()=>PJ(this.closeLabel(),this.i18n));duration=W(()=>{let t=this.animationDuration();return this.bxA11yService.isReducedMotion()||this.resizeHandle()?.resizing()?0:Number.isFinite(t)?Math.max(0,t):175});resolvedWidth=W(()=>{let t=this.width(),e=typeof t==`number`?`${Number.isFinite(t)&&t>0?t:400}px`:t;if(!this.resizable())return e;let n=this.resizeMaxWidth(),r=this.resizeMinWidth(),a=n!==void 0&&Number.isFinite(n)?`min(100%, ${Math.max(0,n)}px)`:`50%`;return`clamp(min(${r!==void 0&&Number.isFinite(r)?`${Math.max(0,r)}px`:`0px`}, ${a}), ${e}, ${a})`});resizeValue=W(()=>{let t=this.width();return typeof t==`number`&&Number.isFinite(t)?t:this.measuredWidth()});resizeActivityContainer=W(()=>{let t=this.container();return typeof t==`object`?t:this.local()&&this.layout?this.layout.nativeElement:this.nativeElement.ownerDocument.documentElement});header=jk(Kn);footer=jk(Gn);banner=jk(Zn);currentLayoutMode=W(()=>this.local()?this.windowDimensionsService.resolveResponsiveValue(this.breakpoints()??{},this.layoutMode()):`overlay`);open=Kq(!1);glassiness=ne(`off`);panelId=ne(`bx-side-panel-${LK()}`);placement=ne(`right`);headerIcon=ne(void 0);width=Kq(400);resizable=ne(!1);resizeMinWidth=ne(void 0);resizeMaxWidth=ne(void 0);resizeInitialWidth=ne(void 0);resizeDisableShrink=ne(!0);resizeLabel=ne(`Resize panel width`);resizeIdleDelay=ne(2e3);container=ne(void 0);layoutMode=ne(`overlay`);breakpoints=ne(void 0);backdrop=ne(!1);closeOnBackdrop=ne(!0);closeOnEscape=ne(!0);showCloseButton=ne(!0);ariaLabel=ne(`Side panel`);closeLabel=ne(`Close panel`);labelledBy=ne(void 0);autoFocus=ne(!0);restoreFocus=ne(!0);animationDuration=ne(175);originalGestureWidth;disconnectWidth;mounted=!1;wasOpen=!1;opener=null;focusFrame;disconnectBounds;disconnectTheme;disconnectLighting;boundContainer;localHosting;disconnectKeyboard;constructor(){Kt(()=>{this.mounted=!0,this.updateHosting(),this.syncOpen(),this.observeWidth();let t=n=>this.onKeydown(n),e=this.nativeElement.ownerDocument;this.ngZone.runOutsideAngular(()=>e.addEventListener(`keydown`,t)),this.disconnectKeyboard=()=>e.removeEventListener(`keydown`,t)}),$e(()=>{this.open(),this.mounted&&this.syncOpen()}),Fk(()=>{this.open(),this.container(),this.width(),this.placement(),this.mounted&&(this.currentLayoutMode(),this.updateHosting())}),this.destroyRef.onDestroy(()=>{this.nativeElement.ownerDocument.defaultView?.cancelAnimationFrame(this.focusFrame??0),this.returnFocus(),this.disconnectBounds?.(),this.disconnectWidth?.(),this.disconnectKeyboard?.(),this.disconnectTheme?.(),this.disconnectLighting?.(),this.layer()?.nativeElement.remove()})}onResizeStart(){this.originalGestureWidth=this.width()}onResizeEnd(t){t.canceled&&this.originalGestureWidth!==void 0&&this.width.set(this.originalGestureWidth),this.originalGestureWidth=void 0}dismiss(){this.open.set(!1)}onKeydown(t){if(t.key!==`Escape`||t.defaultPrevented||!this.closeOnEscape()||!this.open())return;let e=t.target;e instanceof Element&&e.closest(`.cdk-overlay-pane, dialog, [role="dialog"], [role="alertdialog"], [popover]`)||queueMicrotask(()=>{this.destroyRef.destroyed||t.defaultPrevented||!this.open()||!this.closeOnEscape()||this.ngZone.run(()=>this.dismiss())})}onBackdrop(){this.closeOnBackdrop()&&this.dismiss()}syncOpen(){let t=this.open();if(this.wasOpen===t)return;this.wasOpen=t;let e=this.nativeElement.ownerDocument,n=e.defaultView;n?.cancelAnimationFrame(this.focusFrame??0),t?(this.opener=e.activeElement instanceof HTMLElement?e.activeElement:null,this.measureBounds(),this.autoFocus()&&(this.focusFrame=n?.requestAnimationFrame(()=>{!this.destroyRef.destroyed&&this.open()&&this.surface()?.nativeElement.focus({preventScroll:!0})}))):this.returnFocus()}returnFocus(){if(!(!this.restoreFocus()||!this.layer()?.nativeElement.contains(this.nativeElement.ownerDocument.activeElement)))if(this.opener?.isConnected&&!this.opener.closest(`[inert]`))this.opener.focus({preventScroll:!0});else{let t=this.container(),e=typeof t==`object`?t:this.layout?.nativeElement;e?.hasAttribute(`tabindex`)&&e.focus({preventScroll:!0})}}observeWidth(){let t=this.surface()?.nativeElement;if(!t)return;let e=()=>{let n=t.getBoundingClientRect().width;n>0&&Math.abs(n-this.measuredWidth())>=.01&&this.ngZone.run(()=>this.measuredWidth.set(n))};this.ngZone.runOutsideAngular(()=>{let n=typeof ResizeObserver>`u`?void 0:new ResizeObserver(e);n?.observe(t),e(),this.disconnectWidth=()=>n?.disconnect()})}updateHosting(){let t=this.layer()?.nativeElement,e=this.local();if(t){if(this.localHosting!==e){this.disconnectBounds?.(),this.disconnectTheme?.(),this.disconnectLighting?.(),this.disconnectTheme=void 0,this.disconnectLighting=void 0,this.localHosting=e,(e?this.nativeElement:this.nativeElement.ownerDocument.body).append(t),t.classList.toggle(`local-layer`,e);for(let n of[`top`,`left`,`width`,`height`])t.style.removeProperty(n);e||(this.disconnectTheme=OK(this.nativeElement,t),this.disconnectLighting=YR(t,this.nativeElement)),this.bindBounds()}else this.boundContainer!==this.container()&&this.bindBounds();this.measureBounds()}}bindBounds(){if(this.disconnectBounds?.(),this.boundContainer=this.container(),this.local())return;let t=this.nativeElement.ownerDocument,e=t.defaultView;e&&this.ngZone.runOutsideAngular(()=>{let n=()=>this.measureBounds(),r=o=>{let s=this.container(),l=o.target;typeof s==`object`&&l instanceof Node&&l.contains(s)&&n()},a=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);if(typeof this.boundContainer==`object`)for(let o=this.boundContainer;o;o=o.parentElement)a?.observe(o);t.addEventListener(`scroll`,r,{capture:!0,passive:!0}),e.addEventListener(`resize`,n),e.visualViewport?.addEventListener(`resize`,n),e.visualViewport?.addEventListener(`scroll`,n),this.disconnectBounds=()=>{a?.disconnect(),t.removeEventListener(`scroll`,r,!0),e.removeEventListener(`resize`,n),e.visualViewport?.removeEventListener(`resize`,n),e.visualViewport?.removeEventListener(`scroll`,n)}})}measureBounds(){if(this.local()||!this.open())return;let t=this.nativeElement.ownerDocument.defaultView,e=this.layer()?.nativeElement;if(!t||!e)return;let n=t.visualViewport,r=n?.offsetLeft??0,a=n?.offsetTop??0,o=r+(n?.width??t.innerWidth),s=a+(n?.height??t.innerHeight),l=this.container(),u=typeof l==`object`?l.getBoundingClientRect():void 0,p=Math.max(r,u?.left??r),v=Math.max(a,u?.top??a),f=Math.min(o,u?.right??o),T=Math.min(s,u?.bottom??s);e.style.left=`${p}px`,e.style.top=`${v}px`,e.style.width=`${Math.max(0,f-p)}px`,e.style.height=`${Math.max(0,T-v)}px`}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-side-panel`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.header,Kn,5)(r,n.footer,Gn,5)(r,n.banner,Zn,5),e&2&&tb(3)},viewQuery:function(e,n){e&1&&Gy(n.resizeHandle,fn,5)(n.layer,wp,5)(n.surface,Mp,5),e&2&&tb(3)},hostVars:10,hostBindings:function(e,n){e&2&&(ya$1(`--%NS%bx-panel-duration`,n.duration(),`ms`)(`inline-size`,n.reservedWidth())(`flex-basis`,n.reservedWidth())(`order`,n.placement()===`left`?0:2),Xt(`local-panel`,n.local()))},inputs:{open:[1,`open`],glassiness:[1,`glassiness`],panelId:[1,`panelId`],placement:[1,`placement`],headerIcon:[1,`headerIcon`],width:[1,`width`],resizable:[1,`resizable`],resizeMinWidth:[1,`resizeMinWidth`],resizeMaxWidth:[1,`resizeMaxWidth`],resizeInitialWidth:[1,`resizeInitialWidth`],resizeDisableShrink:[1,`resizeDisableShrink`],resizeLabel:[1,`resizeLabel`],resizeIdleDelay:[1,`resizeIdleDelay`],container:[1,`container`],layoutMode:[1,`layoutMode`],breakpoints:[1,`breakpoints`],backdrop:[1,`backdrop`],closeOnBackdrop:[1,`closeOnBackdrop`],closeOnEscape:[1,`closeOnEscape`],showCloseButton:[1,`showCloseButton`],ariaLabel:[1,`ariaLabel`],closeLabel:[1,`closeLabel`],labelledBy:[1,`labelledBy`],autoFocus:[1,`autoFocus`],restoreFocus:[1,`restoreFocus`],animationDuration:[1,`animationDuration`]},outputs:{open:`openChange`,width:`widthChange`},features:[Qt([{provide:He,useValue:{useTopLayer:!0}}])],ngContentSelectors:Dp,decls:18,vars:23,consts:[[`layer`,``],[`surface`,``],[1,`panel-layer`],[`aria-hidden`,`true`,1,`panel-backdrop`],[`bxSurface`,``,`tabindex`,`-1`,1,`panel-surface`,3,`bxSurfaceGlassiness`,`id`,`bxSurfaceInteractive`],[1,`panel-banner`,3,`hidden`],[1,`panel-header`,3,`hidden`],[1,`panel-heading`],[`type`,`button`,1,`panel-close`],[1,`panel-body`],[1,`panel-footer`,3,`hidden`],[`bxResizeHandle`,``,1,`panel-resize-handle`,3,`resize-right`,`resize-left`,`--%NS%bx-panel-rendered-width`,`resizeEdge`,`resizeValue`,`resizeTarget`,`resizeContainer`,`resizeActivityContainer`,`resizeMinSize`,`resizeMaxSize`,`resizeInitialSize`,`resizeDisableShrink`,`resizeDisabled`,`resizeLabel`,`resizeIdleDelay`,`resizeControls`],[`aria-hidden`,`true`,1,`panel-backdrop`,3,`click`],[`aria-hidden`,`true`,3,`name`,`contentTemplate`,`size`,`color`,`bgColor`,`strokeWidth`],[`type`,`button`,1,`panel-close`,3,`click`],[`name`,`x`],[`bxResizeHandle`,``,1,`panel-resize-handle`,3,`resizeStart`,`resizeValueChange`,`resizeEnd`,`resizeEdge`,`resizeValue`,`resizeTarget`,`resizeContainer`,`resizeActivityContainer`,`resizeMinSize`,`resizeMaxSize`,`resizeInitialSize`,`resizeDisableShrink`,`resizeDisabled`,`resizeLabel`,`resizeIdleDelay`,`resizeControls`]],template:function(e,n){e&1&&(rd$1(Tp),pr$1(0,`div`,2,0),Xl$1(2,Ip,1,0,`div`,3),pr$1(3,`aside`,4,1)(5,`div`,5),nd$1(6),Fr$1(),pr$1(7,`div`,6)(8,`div`,7),nd$1(9,1,null,Ep,1,1),nd$1(11,2),Fr$1(),Xl$1(12,Pp,2,1,`button`,8),Fr$1(),pr$1(13,`div`,9),nd$1(14,3),Fr$1(),pr$1(15,`div`,10),nd$1(16,4),Fr$1()(),Xl$1(17,Op,1,21,`div`,11),Fr$1()),e&2&&(ya$1(`--%NS%bx-panel-duration`,n.duration(),`ms`),Xt(`is-open`,n.open()),$l$1(2),Ql$1(n.backdrop()?2:-1),$l$1(),ya$1(`inline-size`,n.resolvedWidth()),Xt(`panel-left`,n.placement()===`left`)(`panel-right`,n.placement()===`right`),hr(`bxSurfaceGlassiness`,n.glassiness())(`id`,n.panelId())(`bxSurfaceInteractive`,!1),br(`inert`,n.open()?null:``)(`aria-hidden`,n.open()?null:`true`)(`aria-label`,n.labelledBy()?null:n.accessibleName())(`aria-labelledby`,n.labelledBy()),$l$1(2),hr(`hidden`,!n.banner()),$l$1(2),hr(`hidden`,!n.header()&&!n.headerIcon()&&!n.showCloseButton()),$l$1(5),Ql$1(n.showCloseButton()?12:-1),$l$1(3),hr(`hidden`,!n.footer()),$l$1(2),Ql$1(n.resizable()?17:-1))},dependencies:[lD,fD,fn],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-panel-resize-gutter: var(--%NS%bx-space-6, 1.5rem);
  display: contents;
}
.local-panel[_nghost-%COMP%] {
  display: block;
  flex: 0 0 0;
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow: visible;
  transition: flex-basis var(--%NS%bx-panel-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1), inline-size var(--%NS%bx-panel-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.panel-layer[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  z-index: var(--%NS%bx-panel-z-index, 300);
  pointer-events: none;
  overflow: clip;
  visibility: hidden;
  transition: visibility 0s linear var(--%NS%bx-panel-duration, 175ms);
}
.panel-layer.is-open[_ngcontent-%COMP%] {
  visibility: visible;
  transition-delay: 0s;
}
.panel-layer.local-layer[_ngcontent-%COMP%] {
  position: absolute;
}
.panel-surface[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-environment-diffuse: 1;
  --%NS%bx-glass-environment-gain: var(--%NS%bx-panel-environment-gain, 4);
  --%NS%bx-glass-environment-spread: var(--%NS%bx-panel-environment-spread, 1.5);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  --%NS%bx-glass-surface: var(--%NS%bx-panel-bg, var(--%NS%bx-modal-bg, var(--%NS%bx-bg-surface)));
  --%NS%bx-glass-text: var(--%NS%bx-panel-text, var(--%NS%bx-modal-text, var(--%NS%bx-text-primary)));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-panel-material-opacity, 0);
  --%NS%bx-glass-rim-opacity: 1;
  background: var(--%NS%bx-panel-bg, var(--%NS%bx-modal-bg, var(--%NS%bx-bg-surface)));
  color: var(--%NS%bx-panel-text, var(--%NS%bx-modal-text, var(--%NS%bx-text-primary)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
}
@supports (corner-shape: superellipse(1.5)) {
  .panel-surface[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.panel-surface[_ngcontent-%COMP%] {
  border-radius: 0;
  position: absolute;
  inset-block: 0;
  max-inline-size: 100%;
  padding: var(--%NS%bx-panel-padding, var(--%NS%bx-space-4, 1rem));
  gap: var(--%NS%bx-panel-gap, var(--%NS%bx-space-4, 1rem));
  transition: transform var(--%NS%bx-panel-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  outline: none;
}
.panel-surface.panel-left[_ngcontent-%COMP%] {
  left: 0;
  transform: translateX(-100%);
}
.panel-surface.panel-right[_ngcontent-%COMP%] {
  right: 0;
  transform: translateX(100%);
}
.is-open[_ngcontent-%COMP%]    > .panel-surface[_ngcontent-%COMP%] {
  transform: translateX(0);
  pointer-events: auto;
}
.panel-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  min-inline-size: 0;
  align-items: flex-start;
  gap: var(--%NS%bx-space-8, 2rem);
  min-block-size: 2rem;
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  border-block-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
}
.panel-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex: 1;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-4, 1rem);
  font-weight: bold;
  font-size: 1.25rem;
  overflow-wrap: anywhere;
}
.panel-heading[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
.panel-close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-panel-close-size, 2rem);
  block-size: var(--%NS%bx-panel-close-size, 2rem);
  padding: 0;
  border: none;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.panel-close[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
}
.panel-close[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.panel-banner[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  min-inline-size: 0;
  align-items: flex-start;
  gap: var(--%NS%bx-space-8, 2rem);
  min-block-size: 2rem;
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  border-block-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
}
.panel-footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  flex-wrap: wrap;
  border-block-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  padding-block-start: var(--%NS%bx-space-4, 1rem);
}
.panel-body[_ngcontent-%COMP%] {
  flex: 1;
  min-block-size: 0;
  min-inline-size: 0;
  overflow-block: auto;
  overflow-inline: clip;
  overscroll-behavior: contain;
}
.panel-backdrop[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background: var(--%NS%bx-panel-backdrop, var(--%NS%bx-modal-backdrop-background, rgba(0, 0, 0, 0.32)));
  opacity: 0;
  transition: opacity var(--%NS%bx-panel-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.is-open[_ngcontent-%COMP%]    > .panel-backdrop[_ngcontent-%COMP%] {
  pointer-events: auto;
  opacity: 1;
}
[hidden][_ngcontent-%COMP%] {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .local-panel[_nghost-%COMP%] {
    transition-duration: 0s;
  }
  .panel-layer[_ngcontent-%COMP%] {
    --%NS%bx-panel-duration: 0ms !important;
  }
}
.panel-resize-handle[_ngcontent-%COMP%] {
  outline: none;
}
.panel-resize-handle[_ngcontent-%COMP%]::before, 
.panel-resize-handle[_ngcontent-%COMP%]::after {
  transition-property:
    opacity,
    background-color,
    color;
  transition-duration: calc(var(--%NS%bx-resize-grip-duration, 150ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  content: "";
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.panel-resize-handle[_ngcontent-%COMP%]::before {
  background: var(--%NS%bx-resize-rail-color, var(--%NS%bx-resize-grip-background, var(--%NS%bx-bg-element)));
}
.panel-resize-handle[_ngcontent-%COMP%]::after {
  left: 50%;
  top: 50%;
  inline-size: var(--%NS%bx-space-2, 0.5rem);
  block-size: var(--%NS%bx-space-6, 1.5rem);
  box-sizing: border-box;
  transform: translate(-50%, -50%);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-resize-grip-border, var(--%NS%bx-border-default));
  color: var(--%NS%bx-resize-grip-color, var(--%NS%bx-text-secondary));
  background-color: var(--%NS%bx-resize-grip-background, var(--%NS%bx-bg-element));
  background-image:
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px),
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px),
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px);
  background-size: 3px 3px;
  background-position:
    center calc(50% - 4px),
    center,
    center calc(50% + 4px);
  background-repeat: no-repeat;
}
.panel-resize-handle[data-bx-resize-axis=horizontal][_ngcontent-%COMP%]::before {
  inset-block: var(--%NS%bx-space-2, 0.5rem);
  left: 50%;
  inline-size: var(--%NS%bx-space-1, 0.25rem);
  transform: translateX(-50%);
}
.panel-resize-handle[data-bx-resize-axis=vertical][_ngcontent-%COMP%]::before {
  inset-inline: var(--%NS%bx-space-2, 0.5rem);
  top: 50%;
  block-size: var(--%NS%bx-space-1, 0.25rem);
  transform: translateY(-50%);
}
.panel-resize-handle[data-bx-resize-axis=vertical][_ngcontent-%COMP%]::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.panel-resize-handle.bx-resize-visible[_ngcontent-%COMP%]::after, 
.panel-resize-handle[_ngcontent-%COMP%]:focus-visible::before, 
.panel-resize-handle[_ngcontent-%COMP%]:focus-visible::after {
  opacity: 1;
}
.panel-resize-handle[_ngcontent-%COMP%]:hover::before, 
.panel-resize-handle.bx-resizing[_ngcontent-%COMP%]::before {
  opacity: 1;
}
.panel-resize-handle[_ngcontent-%COMP%]:hover::after, 
.panel-resize-handle.bx-resizing[_ngcontent-%COMP%]::after {
  opacity: 0;
}
.panel-resize-handle[_ngcontent-%COMP%]:focus-visible::before {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: var(--%NS%bx-space-1, 0.25rem);
}
.panel-resize-handle.bx-resize-reduced-motion[_ngcontent-%COMP%]::before, 
.panel-resize-handle.bx-resize-reduced-motion[_ngcontent-%COMP%]::after {
  transition-duration: 0s;
}
@media (hover: none), (pointer: coarse), (forced-colors: active) {
  .panel-resize-handle[_ngcontent-%COMP%]::after {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .panel-resize-handle[_ngcontent-%COMP%]::before, 
   .panel-resize-handle[_ngcontent-%COMP%]::after {
    transition-duration: 0s;
  }
}
@media (forced-colors: active) {
  .panel-resize-handle[_ngcontent-%COMP%]::before {
    background: CanvasText;
  }
  .panel-resize-handle[_ngcontent-%COMP%]::after {
    forced-color-adjust: none;
    background-color: Canvas;
    border-color: CanvasText;
    color: CanvasText;
  }
  .panel-resize-handle[_ngcontent-%COMP%]:focus-visible::before {
    outline-color: Highlight;
  }
}
.panel-resize-handle[_ngcontent-%COMP%] {
  position: absolute;
  inset-block: 0;
  inline-size: var(--%NS%bx-panel-resize-gutter, var(--%NS%bx-space-6, 1.5rem));
  z-index: 1;
  transition: transform var(--%NS%bx-panel-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.panel-resize-handle.resize-right[_ngcontent-%COMP%] {
  left: var(--%NS%bx-panel-rendered-width);
  transform: translateX(calc(0px - var(--%NS%bx-panel-rendered-width)));
}
.is-open[_ngcontent-%COMP%]    > .panel-resize-handle.resize-right[_ngcontent-%COMP%] {
  transform: translateX(0);
}
.panel-resize-handle.resize-left[_ngcontent-%COMP%] {
  right: var(--%NS%bx-panel-rendered-width);
  transform: translateX(var(--%NS%bx-panel-rendered-width));
}
.is-open[_ngcontent-%COMP%]    > .panel-resize-handle.resize-left[_ngcontent-%COMP%] {
  transform: translateX(0);
}
.is-open[_ngcontent-%COMP%]    > .panel-resize-handle[_ngcontent-%COMP%] {
  pointer-events: auto;
}
@media (forced-colors: active) {
  .panel-surface[_ngcontent-%COMP%] {
    border: 1px solid CanvasText;
    background: Canvas;
    color: CanvasText;
  }
}`]})};var hl=class i{nativeElement=b(ye).nativeElement;ngZone=b(de);destroyRef=b(he);overflow=G(!1);overflowing=this.overflow.asReadonly();infiniteScrollContainer=ne(void 0);infiniteScrollThreshold=ne(128);infiniteScrollDisabled=ne(!1);infiniteScrollLoading=ne(!1);infiniteScrollRevision=ne(void 0);infiniteScrollCheckOnRender=ne(!1);infiniteScrollEndOffset=ne(0);scrollEnd=Nk();connectedContainer;pendingCheck=!1;mounted=!1;requested=!1;previousRevision;wasLoading=!1;frame;disconnect;constructor(){Kt(()=>{this.mounted=!0,this.connect()}),Fk(()=>{let t=this.infiniteScrollContainer(),e=this.infiniteScrollLoading(),n=this.infiniteScrollRevision();this.infiniteScrollDisabled(),this.infiniteScrollThreshold(),this.infiniteScrollEndOffset(),this.infiniteScrollCheckOnRender(),pe(()=>{(n!==this.previousRevision||this.wasLoading&&!e)&&(this.requested=!1),this.previousRevision=n,this.wasLoading=e,this.mounted&&(t!==this.connectedContainer&&this.connect(),this.schedule(this.infiniteScrollCheckOnRender()))})}),this.destroyRef.onDestroy(()=>{this.disconnect?.(),this.nativeElement.ownerDocument.defaultView?.cancelAnimationFrame(this.frame??0)})}complete(){this.requested=!1}connect(){this.disconnect?.(),this.requested=!1,this.pendingCheck=!1,this.connectedContainer=this.infiniteScrollContainer();let t=this.connectedContainer??this.nativeElement;this.ngZone.runOutsideAngular(()=>{this.disconnect=qJ(this.nativeElement,t,()=>this.schedule(!0),()=>this.schedule(this.infiniteScrollCheckOnRender()))})}schedule(t){this.pendingCheck||=t,!(this.frame!==void 0||this.destroyRef.destroyed)&&this.ngZone.runOutsideAngular(()=>{this.frame=this.nativeElement.ownerDocument.defaultView?.requestAnimationFrame(()=>{this.frame=void 0;let e=this.pendingCheck;this.pendingCheck=!1,this.measure(e)})})}measure(t){let e=this.connectedContainer??this.nativeElement,{distance:n,overflowing:r,viewportHeight:a}=zJ(this.nativeElement,e,this.infiniteScrollEndOffset()),o=this.infiniteScrollThreshold(),s=n<=(Number.isFinite(o)?Math.max(0,o):0);if(r!==this.overflow()&&this.ngZone.run(()=>this.overflow.set(r)),s||(this.requested=!1),!(!t||!s||this.requested||a<=0||!this.nativeElement.getClientRects().length)){if(e!==this.nativeElement){let l=e===e.ownerDocument.scrollingElement?0:e.getBoundingClientRect().top;if(this.nativeElement.getBoundingClientRect().bottom<l-Math.max(0,Number.isFinite(o)?o:0))return}this.infiniteScrollDisabled()||this.infiniteScrollLoading()||(this.requested=!0,this.ngZone.run(()=>this.scrollEnd.emit()))}}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxInfiniteScroll`,``]],inputs:{infiniteScrollContainer:[1,`infiniteScrollContainer`],infiniteScrollThreshold:[1,`infiniteScrollThreshold`],infiniteScrollDisabled:[1,`infiniteScrollDisabled`],infiniteScrollLoading:[1,`infiniteScrollLoading`],infiniteScrollRevision:[1,`infiniteScrollRevision`],infiniteScrollCheckOnRender:[1,`infiniteScrollCheckOnRender`],infiniteScrollEndOffset:[1,`infiniteScrollEndOffset`]},outputs:{scrollEnd:`scrollEnd`},exportAs:[`bxInfiniteScroll`]})};var kp=[[[`bx-side-panel`]],`*`];var Lp=[`bx-side-panel`,`*`];var fl=class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-side-panel-layout`]],features:[Qt([{provide:dr,useFactory:()=>({nativeElement:b(ye).nativeElement})}])],ngContentSelectors:Lp,decls:3,vars:0,consts:[[1,`panel-layout-content`]],template:function(e,n){e&1&&(rd$1(kp),nd$1(0),ed$1(1,`div`,0),nd$1(2,1),td$1())},styles:[`
[_nghost-%COMP%] {
  position: relative;
  isolation: isolate;
  display: flex;
  min-inline-size: 0;
  min-block-size: 0;
  block-size: 100%;
  overflow: clip;
}
.panel-layout-content[_ngcontent-%COMP%] {
  position: relative;
  order: 1;
  flex: 1 1 0;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
}`]})};var Xn=class i{templateRef=b(Ft$1);bxVirtualItem=ne.required();static ngTemplateContextGuard(t,e){return!0}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[`ng-template`,`bxVirtualItem`,``]],inputs:{bxVirtualItem:[1,`bxVirtualItem`]}})};var cr=class{values=[];tree=[0];get length(){return this.values.length}get total(){return this.prefix(this.values.length)}reset(t){this.values=[...t],this.tree=Array.from({length:t.length+1},()=>0);for(let e=0;e<t.length;e++){let n=e+1;this.tree[n]+=t[e];let r=n+(n&-n);r<this.tree.length&&(this.tree[r]+=this.tree[n])}}set(t,e){if(t<0||t>=this.values.length||!Number.isFinite(e)||e<=0||Math.abs(this.values[t]-e)<.5)return!1;let n=e-this.values[t];this.values[t]=e;for(let r=t+1;r<this.tree.length;r+=r&-r)this.tree[r]+=n;return!0}prefix(t){let e=0;for(let n=Math.min(this.values.length,Math.max(0,t));n>0;n-=n&-n)e+=this.tree[n];return e}indexAt(t){let e=0,n=0,r=1;for(;r*2<=this.values.length;)r*=2;for(;r>0;r=Math.floor(r/2)){let a=e+r;a<=this.values.length&&n+this.tree[a]<=Math.max(0,t)&&(e=a,n+=this.tree[a])}return Math.min(e,Math.max(0,this.values.length-1))}};var Ap=[`probe`];var zp=[`row`];var yl=(i,t)=>t.key;function Bp(i,t){if(i&1&&(pr$1(0,`div`,5),Hs$1(1,6),Fr$1()),i&2){let e=t.$implicit,n=Br$1(2);br(`data-bx-virtual-index`,e.context.index)(`role`,n.itemRole())(`aria-posinset`,e.context.index+1)(`aria-setsize`,n.items().length),$l$1(),hr(`ngTemplateOutlet`,n.itemTemplate()?.templateRef??null)(`ngTemplateOutletContext`,e.context)}}function Hp(i,t){if(i&1&&(Jl$1(0,`div`,3),pr$1(1,`div`,4,1),Zm(3,Bp,2,6,`div`,5,yl),Fr$1()),i&2){let e=t.$implicit,n=Br$1();ya$1(`block-size`,e.before,`px`),$l$1(),ya$1(`padding-block-end`,e.startIndex+e.items.length<n.items().length?`var(--bx-virtual-row-gap)`:`0px`),br(`data-bx-virtual-row`,e.index),$l$1(2),Km(e.items)}}var vl=class i{nativeElement=b(ye).nativeElement;ngZone=b(de);destroyRef=b(he);bxA11yService=b(Lo$1);metrics=new cr;heights=/* @__PURE__ */ new Map;observedRows=/* @__PURE__ */ new Map;probe=Xq(`probe`);rowElements=Qq(`row`);columns=G(1);state=G({range:{start:0,end:0,columns:1},rows:[],bottom:0});minimumColumnWidth=W(()=>{let t=this.config().minColumnWidth??`7rem`;return typeof t==`number`?`${Math.max(1,t)}px`:t});itemTemplate=jk(Xn);renderedRange=W(()=>this.state().range);renderedItems=W(()=>this.state().rows.flatMap(t=>t.items.map(e=>e.context.$implicit)));items=ne([]);trackBy=ne.required();config=ne({});scrollContainer=ne(void 0);measurementRevision=ne(void 0);itemRole=ne(`listitem`);mounted=!1;target;rowResize;disconnect;data=[];keys=[];rowColumns=1;rowGap=12;measuredWidth=0;previousWidth=0;previousRevision;previousEstimate=0;lastPinned=-1;pendingIndex;rebuilding=!1;pendingScrollDelta=0;pendingScrollTop;pendingFocus;constructor(){Kt(()=>{this.mounted=!0,this.connect(),this.measureLayout()}),Fk(()=>{let t=this.items(),e=this.columns(),n=this.config(),r=this.measurementRevision(),a=this.trackBy(),o=this.scrollContainer();pe(()=>{this.mounted&&this.target!==(o??VJ(this.nativeElement))&&this.connect();let s=this.probe()?.nativeElement,l=this.nativeElement.ownerDocument.defaultView,u=this.mounted&&s&&l?l.getComputedStyle(s):void 0,p=n.layout===`grid`?u?Math.max(1,u.gridTemplateColumns.split(/\s+/).filter(Boolean).length):e:1;u&&(this.measuredWidth=this.nativeElement.clientWidth,this.rowGap=Number.parseFloat(u.rowGap)||0),p!==this.columns()&&this.columns.set(p),this.rebuild(t,p,n,r,a)})}),Fk(()=>{let t=this.rowElements();this.state(),pe(()=>{this.applyScrollCorrection(),this.observeRows(t),this.restoreFocusedItem()})}),this.destroyRef.onDestroy(()=>{this.disconnect?.(),this.rowResize?.disconnect(),this.observedRows.clear()})}scrollToIndex(t,e=`auto`){if(!Number.isFinite(t))return;if(!this.mounted||!this.target||!this.data.length){this.pendingIndex=t;return}let n=Math.max(0,Math.min(this.data.length-1,Math.trunc(t)));this.pendingScrollDelta=0,this.pendingScrollTop=void 0;let r=this.viewportOffset(),a=this.target.scrollTop+this.metrics.prefix(Math.floor(n/this.rowColumns))-r;this.target.scrollTo({top:Math.max(0,a),behavior:this.bxA11yService.isReducedMotion()?`instant`:e}),this.updateWindow(!0)}scrollToItem(t,e=`auto`){let n=this.keys.indexOf(t);n>=0&&this.scrollToIndex(n,e)}refreshMeasurements(){this.heights.clear(),this.rebuild(this.items(),this.columns(),this.config(),this.measurementRevision(),this.trackBy())}onFocusChanged(){queueMicrotask(()=>{this.destroyRef.destroyed||this.updateWindow()})}connect(){this.disconnect?.(),this.target=this.scrollContainer()??VJ(this.nativeElement);let t=this.target,e=this.nativeElement.ownerDocument,n=e.defaultView;!t||!n||this.ngZone.runOutsideAngular(()=>{let r=t===e.scrollingElement?e:t,a=()=>this.updateWindow(),o=()=>this.measureLayout(),s=typeof ResizeObserver>`u`?void 0:new ResizeObserver(o);s?.observe(this.nativeElement),s?.observe(t),r.addEventListener(`scroll`,a,{passive:!0}),n.addEventListener(`resize`,o),n.visualViewport?.addEventListener(`resize`,o),this.disconnect=()=>{s?.disconnect(),r.removeEventListener(`scroll`,a),n.removeEventListener(`resize`,o),n.visualViewport?.removeEventListener(`resize`,o)}})}measureLayout(){let t=this.probe()?.nativeElement,e=this.nativeElement.ownerDocument.defaultView;if(!t||!e||this.nativeElement.clientWidth<=0)return;let n=e.getComputedStyle(t),r=this.config().layout===`grid`?Math.max(1,n.gridTemplateColumns.split(/\s+/).filter(Boolean).length):1,a=Math.abs(this.measuredWidth-this.nativeElement.clientWidth)>=.5,o=Number.parseFloat(n.rowGap)||0;this.measuredWidth=this.nativeElement.clientWidth,r!==this.columns()?this.ngZone.run(()=>this.columns.set(r)):a||o!==this.rowGap?(this.heights.clear(),this.rowGap=o,this.rebuild(this.items(),r,this.config(),this.measurementRevision(),this.trackBy())):this.updateWindow()}rebuild(t,e,n,r,a){if(this.rebuilding)return;this.rebuilding=!0;let o=this.captureAnchor(),s=n.estimatedRowHeight??128,l=Number.isFinite(s)&&s>0?s:128,u=e!==this.rowColumns||Math.abs(this.previousWidth-this.measuredWidth)>=.5;u&&this.captureFocusedItem(),(u||r!==this.previousRevision||l!==this.previousEstimate)&&this.heights.clear(),this.data=t,this.keys=t.map((f,T)=>a(f,T)),this.rowColumns=n.layout===`grid`?e:1,this.previousWidth=this.measuredWidth,this.previousRevision=r,this.previousEstimate=l;let p=new Set(this.keys);for(let f of this.heights.keys())p.has(f)||this.heights.delete(f);let v=Math.ceil(t.length/this.rowColumns);if(this.metrics.reset(Array.from({length:v},(f,T)=>this.heights.get(this.keys[T*this.rowColumns])??l+(T+1<v?this.rowGap:0))),this.restoreAnchor(o),this.rebuilding=!1,this.updateWindow(!0),this.pendingIndex!==void 0&&this.mounted&&this.data.length){let f=this.pendingIndex;this.pendingIndex=void 0,this.scrollToIndex(f)}}viewportOffset(){let t=this.target;return t?(t===t.ownerDocument.scrollingElement?0:t.getBoundingClientRect().top+t.clientTop)-this.nativeElement.getBoundingClientRect().top:0}viewportHeight(){let t=this.target;return t?t===t.ownerDocument.scrollingElement?t.ownerDocument.defaultView?.innerHeight??t.clientHeight:t?.clientHeight??800:800}captureAnchor(){if(!this.mounted||!this.metrics.length||!this.keys.length)return;let t=this.viewportOffset()+this.pendingScrollDelta;if(t<0||t>=this.metrics.total)return;let e=this.metrics.indexAt(t),n=this.metrics.prefix(e);return{key:this.keys[e*this.rowColumns],offset:t-n,top:n}}restoreAnchor(t){if(!t||!this.target)return;let e=this.keys.indexOf(t.key);if(e<0)return;let n=Math.floor(e/this.rowColumns),r=this.metrics.prefix(n),a=this.metrics.prefix(n+1)-r,o=r-t.top+Math.min(t.offset,Math.max(0,a-1))-t.offset;Math.abs(o)>=.5&&(this.pendingScrollTop=(this.pendingScrollTop??this.target.scrollTop)+o,this.pendingScrollDelta+=o)}applyScrollCorrection(){if(!this.target||this.pendingScrollTop===void 0)return;let t=this.pendingScrollTop;this.pendingScrollDelta=0,this.pendingScrollTop=void 0,this.target.scrollTo({top:Math.max(0,t),behavior:`instant`}),this.updateWindow()}updateWindow(t=!1){if(this.destroyRef.destroyed)return;let e=this.viewportOffset()+this.pendingScrollDelta,n=this.viewportHeight(),r=this.config().overscan??800,a=Number.isFinite(r)?Math.max(0,r):800,o=e+n+a<0||e-a>this.metrics.total,s=o||!this.metrics.length?0:this.metrics.indexAt(Math.max(0,e-a)),l=o||!this.metrics.length?0:Math.min(this.metrics.length,this.metrics.indexAt(Math.max(0,e+n+a))+1),u=this.nativeElement.ownerDocument.activeElement,p=[...this.observedRows].find(([oe])=>oe.contains(u)),v=this.pendingFocus?this.keys.indexOf(this.pendingFocus.key):-1,f=v>=0?Math.floor(v/this.rowColumns):p?.[1]??-1,T={start:s*this.rowColumns,end:Math.min(this.data.length,l*this.rowColumns),columns:this.rowColumns},O=this.state().range;if(!t&&T.start===O.start&&T.end===O.end&&T.columns===O.columns&&f===this.lastPinned)return;this.lastPinned=f;let P=Array.from({length:Math.max(0,l-s)},(oe,me)=>me+s);f>=0&&f<this.metrics.length&&!P.includes(f)&&P.push(f),P.sort((oe,me)=>oe-me);let G=0,z=P.map(oe=>{let me=this.metrics.prefix(oe),we=oe*this.rowColumns,Ue={key:this.keys[we],index:oe,startIndex:we,items:this.data.slice(we,we+this.rowColumns).map((it,Je)=>{let rt=we+Je;return{key:this.keys[rt],context:{$implicit:it,index:rt,count:this.data.length}}}),before:Math.max(0,me-G)};return G=this.metrics.prefix(oe+1),Ue});this.ngZone.run(()=>this.state.set({range:T,rows:z,bottom:Math.max(0,this.metrics.total-G)}))}observeRows(t){!this.mounted||typeof ResizeObserver>`u`||this.ngZone.runOutsideAngular(()=>{this.rowResize??=new ResizeObserver(n=>this.measureRows(n));let e=new Set(t.map(n=>n.nativeElement));for(let n of this.observedRows.keys())e.has(n)||(this.rowResize.unobserve(n),this.observedRows.delete(n));for(let n of t){let r=n.nativeElement,a=Number(r.dataset.bxVirtualRow);Number.isInteger(a)&&(this.observedRows.set(r,a),this.rowResize.observe(r))}})}captureFocusedItem(){let t=this.nativeElement.ownerDocument.activeElement;if(!(t instanceof HTMLElement)||!this.nativeElement.contains(t))return;let e=t.closest(`[data-bx-virtual-index]`),n=Number(e?.dataset.bxVirtualIndex);if(!e||!Number.isInteger(n)||n<0||n>=this.keys.length)return;let r=Array.from(e.querySelectorAll(`button, input, select, textarea, a[href], [tabindex]`));this.pendingFocus={key:this.keys[n],control:Math.max(0,r.indexOf(t))}}restoreFocusedItem(){let t=this.pendingFocus;if(!t)return;let e=this.keys.indexOf(t.key),n=this.nativeElement.querySelector(`[data-bx-virtual-index="${e}"]`);if(!n)return;let r=n.querySelectorAll(`button, input, select, textarea, a[href], [tabindex]`);this.pendingFocus=void 0,(r[t.control]??r[0])?.focus({preventScroll:!0})}measureRows(t){let e=this.captureAnchor(),n=!1;for(let r of t){let a=this.observedRows.get(r.target),o=r.borderBoxSize[0]?.blockSize??r.contentRect.height;a===void 0||a>=this.metrics.length||o<=0||this.metrics.set(a,o)&&(this.heights.set(this.keys[a*this.rowColumns],o),n=!0)}n&&(this.restoreAnchor(e),this.updateWindow(!0))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-virtual-collection`]],contentQueries:function(e,n,r){e&1&&sd$1(r,n.itemTemplate,Xn,5),e&2&&tb()},viewQuery:function(e,n){e&1&&Gy(n.probe,Ap,5)(n.rowElements,zp,5),e&2&&tb(2)},hostAttrs:[`role`,`list`],hostVars:4,hostBindings:function(e,n){e&1&&bo(`focusin`,function(){return n.onFocusChanged()})(`focusout`,function(){return n.onFocusChanged()}),e&2&&ya$1(`--%NS%bx-virtual-min-column-width`,n.minimumColumnWidth())(`--%NS%bx-virtual-columns`,n.columns())},inputs:{items:[1,`items`],trackBy:[1,`trackBy`],config:[1,`config`],scrollContainer:[1,`scrollContainer`],measurementRevision:[1,`measurementRevision`],itemRole:[1,`itemRole`]},decls:5,vars:2,consts:[[`probe`,``],[`row`,``],[`aria-hidden`,`true`,1,`column-probe`],[`aria-hidden`,`true`,1,`virtual-spacer`],[`role`,`presentation`,1,`virtual-row`],[1,`virtual-item`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(e,n){e&1&&(Jl$1(0,`div`,2,0),Zm(2,Hp,5,5,null,null,yl),Jl$1(4,`div`,3)),e&2&&($l$1(2),Km(n.state().rows),$l$1(2),ya$1(`block-size`,n.state().bottom,`px`))},dependencies:[Ma],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-virtual-row-gap: var(--%NS%bx-space-3, 0.75rem);
  --%NS%bx-virtual-column-gap: var(--%NS%bx-space-3, 0.75rem);
  display: block;
  position: relative;
  min-inline-size: 0;
  overflow-anchor: none;
}
.column-probe[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: 0;
  block-size: 0;
  visibility: hidden;
  pointer-events: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--%NS%bx-virtual-min-column-width, 7rem)), 1fr));
  gap: var(--%NS%bx-virtual-column-gap);
  row-gap: var(--%NS%bx-virtual-row-gap);
}
.virtual-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(var(--%NS%bx-virtual-columns, 1), minmax(0, 1fr));
  gap: var(--%NS%bx-virtual-column-gap);
  box-sizing: border-box;
  min-inline-size: 0;
}
.virtual-item[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}
.virtual-spacer[_ngcontent-%COMP%] {
  pointer-events: none;
  overflow-anchor: none;
}`]})};var Up=[`surfaceTemplate`];var $p=[`handleZone`];var Wp=[`surface`];var qp=[`*`,[[``,`bxDrawerFooter`,``]],[[``,`bxIconStart`,``]],[[``,`bxDrawerHeader`,``]]];var Gp=[`*`,`[bxDrawerFooter]`,`[bxIconStart]`,`[bxDrawerHeader]`];var Kp=(i,t)=>[i,t];function Zp(i,t){if(i&1){let e=eb();pr$1(0,`div`,5,2)(2,`button`,10),bo(`click`,function(){tl$1(e);let r=Br$1(2);return ol$1(r.onHandleClick())}),Jl$1(3,`span`,11),Fr$1()()}if(i&2){let e=Br$1(2);$l$1(2),hr(`disabled`,!e.isDismissible()),br(`aria-label`,e.resolvedCloseLabel())}}function Xp(i,t){i&1&&Jl$1(0,`bx-icon`,17),i&2&&hr(`name`,t)(`decorative`,!0)}function Yp(i,t){if(i&1&&Xl$1(0,Xp,1,2,`bx-icon`,17),i&2){let e,n=Br$1(3);Ql$1((e=n.icon())?0:-1,e)}}function Qp(i,t){if(i&1&&(pr$1(0,`h2`,13),T1(1),Fr$1()),i&2){let e=Br$1(3);hr(`id`,e.titleId),$l$1(),nk(e.resolvedTitle())}}function Jp(i,t){if(i&1&&(pr$1(0,`p`,14),T1(1),Fr$1()),i&2){let e=Br$1(3);$l$1(),nk(e.resolvedSubtitle())}}function em(i,t){i&1&&Jl$1(0,`bx-loading-spinner`,15),i&2&&hr(`size`,18)(`decorative`,!0)}function tm(i,t){if(i&1){let e=eb();pr$1(0,`button`,18),bo(`click`,function(){tl$1(e);let r=Br$1(3);return ol$1(r.onCloseClick())}),Jl$1(1,`bx-icon`,19),Fr$1()}if(i&2){let e=Br$1(3);hr(`disabled`,!e.isDismissible()),br(`aria-label`,e.resolvedCloseLabel()),$l$1(),hr(`decorative`,!0)}}function nm(i,t){if(i&1&&(pr$1(0,`header`,6),nd$1(1,2,null,Yp,1,1),pr$1(3,`div`,12),Xl$1(4,Qp,2,2,`h2`,13),Xl$1(5,Jp,2,1,`p`,14),Fr$1(),nd$1(6,3),Xl$1(7,em,1,2,`bx-loading-spinner`,15),Xl$1(8,tm,2,3,`button`,16),Fr$1()),i&2){let e=Br$1(2);$l$1(4),Ql$1(e.title()?4:-1),$l$1(),Ql$1(e.subtitle()?5:-1),$l$1(2),Ql$1(e.busy()?7:-1),$l$1(),Ql$1(e.showCloseButton()?8:-1)}}function im(i,t){if(i&1&&(pr$1(0,`div`,4,1),Xl$1(2,Zp,4,2,`div`,5),Xl$1(3,nm,9,4,`header`,6),pr$1(4,`div`,7)(5,`div`,8),nd$1(6),Fr$1(),pr$1(7,`div`,9),nd$1(8,1),Fr$1()()()),i&2){let e=Br$1();v1(e.panelStyle()),ya$1(`--%NS%bx-drawer-max-height`,e.maxHeight())(`--%NS%bx-drawer-duration`,e.animationDuration(),`ms`)(`--%NS%bx-drawer-offset`,e.surfaceOffset()),Xt(`is-dragging`,e.isDragging())(`is-entering`,e.isEntering())(`is-closing`,e.isClosing())(`is-embedded`,e.embedded())(`has-backdrop`,e.modal()&&e.showBackdrop()&&!e.embedded())(`is-busy`,e.busy())(`is-disabled`,e.disabled()),hr(`ngClass`,U1(36,Kp,e.sizeClass(),e.panelClass()))(`id`,e.surfaceId())(`cdkTrapFocus`,e.modal()&&!e.embedded())(`cdkTrapFocusAutoCapture`,!1),br(`role`,e.modal()&&!e.embedded()?`dialog`:null)(`aria-modal`,e.modal()&&!e.embedded()?`true`:null)(`aria-label`,e.title()?null:e.resolvedAriaLabel()||null)(`aria-labelledby`,e.title()?e.titleId:null)(`aria-busy`,e.busy())(`tabindex`,-1),$l$1(2),Ql$1(e.showHandle()?2:-1),$l$1(),Ql$1(e.showHeader()?3:-1),$l$1(),Xt(`is-sticky-footer`,e.stickyFooter())}}function rm(i,t){if(i&1&&Hs$1(0,3),i&2){Br$1();let e=s1(1);hr(`ngTemplateOutlet`,e)}}var xl=class i{overlay=b(Ad$1);viewContainerRef=b(fo);i18n=b(AC,{optional:!0});bxA11yService=b(Lo$1);scrollLockService=b(Aw);destroyRef=b(he);platformId=b(Ue);document=b(q);browser=dt(this.platformId);isDragging=G(!1);isEntering=G(!1);isClosing=G(!1);lockId=`bx-drawer-${LK()}`;surfaceTemplate=Xq(`surfaceTemplate`);handleZone=Xq(`handleZone`);surface=Xq(`surface`);titleId=`bx-drawer-title-${LK()}`;resolvedTitle=W(()=>PJ(this.title(),this.i18n));resolvedSubtitle=W(()=>PJ(this.subtitle(),this.i18n));resolvedAriaLabel=W(()=>PJ(this.ariaLabel(),this.i18n));resolvedCloseLabel=W(()=>PJ(this.closeLabel(),this.i18n));isDismissible=W(()=>this.dismissible()&&!this.busy()&&!this.disabled());showHeader=W(()=>this.headerVisible()??!!(this.title()||this.subtitle()||this.icon()||this.showCloseButton()||this.busy()));surfaceOffset=W(()=>this.isEntering()||this.isClosing()||!this.open()?`100%`:`${Math.max(0,this.offset())}px`);open=Kq(!1);offset=Kq(0);animationDuration=ne(280);modal=ne(!0,{transform:Ge});embedded=ne(!1,{transform:Ge});dismissible=ne(!0,{transform:Ge});autoClose=ne(!0,{transform:Ge});closeOnBackdrop=ne(!0,{transform:Ge});showBackdrop=ne(!0,{transform:Ge});showHandle=ne(!0,{transform:Ge});swipeToDismiss=ne(!0,{transform:Ge});showCloseButton=ne(!0,{transform:Ge});stickyFooter=ne(!0,{transform:Ge});autoFocus=ne(!0,{transform:Ge});busy=ne(!1,{transform:Ge});disabled=ne(!1,{transform:Ge});size=ne(`auto`);maxHeight=ne(`92dvh`);title=ne(void 0);subtitle=ne(void 0);icon=ne(void 0);ariaLabel=ne(void 0);closeLabel=ne(`Close`);headerVisible=ne(void 0);panelClass=ne(``);panelStyle=ne(``);surfaceId=ne(``);closeGuard=ne(void 0);closeRequest=Nk();closed=Nk();closeCancelled=Nk();cleanupDrag;disconnectTheme;disconnectLighting;overlayRef;originElement;returnMotion;detachTimeout;guardRevision=0;suppressClick=!1;constructor(){$e(()=>{let t=this.open(),e=this.embedded(),n=this.modal();!this.browser||e||(t?this.attach(n):this.detach())}),$e(()=>{if(!this.browser||!this.embedded())return;let t=this.open();if(pe(()=>{this.cleanupDrag?.(),this.cleanupDrag=void 0,this.returnMotion?.destroy(),this.returnMotion=void 0,this.isClosing.set(!1),this.offset.set(0)}),!t){this.isEntering.set(!1);return}this.isEntering.set(!0),this.document.defaultView?.requestAnimationFrame(()=>{!this.open()||this.destroyRef.destroyed||(this.isEntering.set(!1),this.startDragDetection())})}),this.destroyRef.onDestroy(()=>{this.guardRevision+=1,this.cleanup(),this.scrollLockService.enableScroll(this.lockId)})}show(){this.open.set(!0)}close(t=`programmatic`){this.requestClose(t)}onHandleClick(){if(this.suppressClick){this.suppressClick=!1;return}this.isDismissible()&&this.requestClose(`close-button`)}onCloseClick(){this.isDismissible()&&this.requestClose(`close-button`)}sizeClass(){return`is-size-${this.size()}`}requestClose(t){if(!this.open()||this.isClosing())return;if(this.closeRequest.emit(t),t!==`programmatic`&&!this.isDismissible()){this.closeCancelled.emit(t);return}if(this.busy()){this.closeCancelled.emit(t);return}if(!this.autoClose())return;let e=this.closeGuard(),n=++this.guardRevision;if(!e){this.commitClose(t);return}Promise.resolve(e()).then(r=>{n===this.guardRevision&&(r?this.commitClose(t):this.closeCancelled.emit(t))}).catch(()=>{n===this.guardRevision&&this.closeCancelled.emit(t)})}commitClose(t){this.isClosing.set(!0),this.open.set(!1),this.closed.emit(t)}attach(t){if(clearTimeout(this.detachTimeout),this.detachTimeout=void 0,this.overlayRef){this.isClosing.set(!1),this.isEntering.set(!1);return}let e=this.surfaceTemplate();if(!e)return;this.originElement=this.document.activeElement instanceof HTMLElement?this.document.activeElement:void 0,this.isEntering.set(!0);let n=this.overlay.create({positionStrategy:this.overlay.position().global().bottom(`0`).centerHorizontally(),scrollStrategy:this.overlay.scrollStrategies.noop(),hasBackdrop:t&&this.showBackdrop(),backdropClass:`bx-drawer-backdrop`,panelClass:`bx-drawer-overlay-pane`});this.overlayRef=n;let r=n.overlayElement;r.setAttribute(`role`,`presentation`),this.disconnectTheme=OK(this.originElement??this.viewContainerRef.element.nativeElement,r),this.originElement&&(this.disconnectLighting=YR(r,this.originElement)),n.attach(new Pa(e,this.viewContainerRef)),n.updatePosition(),t&&this.scrollLockService.disableScroll(this.lockId,{animationDuration:0,handleTouchInput:!0,mobileOnlyTouchPrevention:!0}),t&&n.keydownEvents().subscribe(a=>{a.key!==`Escape`||a.defaultPrevented||(a.preventDefault(),a.stopPropagation(),this.requestClose(`escape`))}),n.backdropClick().subscribe(()=>{this.closeOnBackdrop()&&this.requestClose(`backdrop`)}),this.document.defaultView?.requestAnimationFrame(()=>{this.isEntering.set(!1),this.startDragDetection(),this.focusInitial()})}detach(){let t=this.overlayRef;if(!t)return;this.cleanupDrag?.(),this.cleanupDrag=void 0,this.isClosing.set(!0);let e=()=>{clearTimeout(this.detachTimeout),this.detachTimeout=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,t.dispose(),this.overlayRef=void 0,this.offset.set(0),this.isClosing.set(!1),this.scrollLockService.enableScroll(this.lockId),this.restoreFocus()};if(this.bxA11yService.isReducedMotion()){e();return}this.detachTimeout=setTimeout(e,Math.max(0,this.animationDuration()))}focusInitial(){if(!this.modal()||!this.autoFocus()||this.embedded())return;let t=this.surface()?.nativeElement;if(!t)return;(t.querySelector(`button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])`)??t).focus({preventScroll:!0})}restoreFocus(){let t=this.originElement;this.originElement=void 0,t&&t.isConnected&&t.focus({preventScroll:!0})}startDragDetection(){if(!this.browser||this.cleanupDrag)return;let t=this.handleZone()?.nativeElement,e=t?.ownerDocument;if(!t||!e)return;let n=this.surface()?.nativeElement??t,r,a=0,o=0,s=!1,l,u=(z,oe)=>{if(r===void 0)return;let me=r;r=void 0,this.isDragging.set(!1),t.hasPointerCapture(me)&&t.releasePointerCapture(me);let we=Math.max(0,this.offset()),Ue=z?0:l?.velocity(oe)??0,it=Math.max(96,Math.min(n.offsetHeight,this.ownerWindow()?.innerHeight??800)*.22),Je=s&&!z&&this.swipeToDismiss()&&this.isDismissible()&&(we>it||Ue>720);if(this.suppressClick=s,Je){this.requestClose(`swipe`);return}this.returnMotion?.destroy(),this.returnMotion=Gn$1([we],([rt])=>this.offset.set(Math.max(0,rt)),vo.snappy),this.returnMotion.track([we],[Ue]),this.returnMotion.retarget([0],!this.isAnimated())},p=()=>u(!0,0),v=z=>{!z.isPrimary||z.button!==0||r!==void 0||!this.open()||this.isEntering()||!this.isDismissible()||(this.returnMotion?.destroy(),this.returnMotion=void 0,r=z.pointerId,a=z.clientY,o=this.offset(),s=!1,l=new yh(z.clientY,z.timeStamp),t.setPointerCapture(z.pointerId),this.isDragging.set(!0))},f=z=>{if(z.pointerId!==r)return;let oe=z.clientY-a;s||=Math.abs(oe)>4,l?.update(z.clientY,z.timeStamp),z.cancelable&&z.preventDefault(),this.offset.set(Math.max(0,o+oe))},T=z=>{z.pointerId===r&&(f(z),u(!1,z.timeStamp))},O=z=>{z.pointerId===r&&p()},P=z=>{z.key!==`Escape`||r===void 0||(z.preventDefault(),z.stopPropagation(),p())},G=()=>{e.hidden&&p()};t.addEventListener(`pointerdown`,v),t.addEventListener(`pointermove`,f,{passive:!1}),t.addEventListener(`pointerup`,T),t.addEventListener(`pointercancel`,O),t.addEventListener(`lostpointercapture`,O),e.addEventListener(`keydown`,P,!0),e.addEventListener(`visibilitychange`,G),e.defaultView?.addEventListener(`blur`,p),e.defaultView?.addEventListener(`resize`,p),this.cleanupDrag=()=>{p(),t.removeEventListener(`pointerdown`,v),t.removeEventListener(`pointermove`,f),t.removeEventListener(`pointerup`,T),t.removeEventListener(`pointercancel`,O),t.removeEventListener(`lostpointercapture`,O),e.removeEventListener(`keydown`,P,!0),e.removeEventListener(`visibilitychange`,G),e.defaultView?.removeEventListener(`blur`,p),e.defaultView?.removeEventListener(`resize`,p)}}isAnimated(){return!this.bxA11yService.isReducedMotion()}ownerWindow(){return this.surface()?.nativeElement.ownerDocument.defaultView??void 0}cleanup(){clearTimeout(this.detachTimeout),this.cleanupDrag?.(),this.cleanupDrag=void 0,this.returnMotion?.destroy(),this.returnMotion=void 0,this.disconnectTheme?.(),this.disconnectLighting?.(),this.overlayRef?.dispose(),this.overlayRef=void 0}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-bottom-drawer`]],viewQuery:function(e,n){e&1&&Gy(n.surfaceTemplate,Up,5)(n.handleZone,$p,5)(n.surface,Wp,5),e&2&&tb(3)},inputs:{open:[1,`open`],offset:[1,`offset`],animationDuration:[1,`animationDuration`],modal:[1,`modal`],embedded:[1,`embedded`],dismissible:[1,`dismissible`],autoClose:[1,`autoClose`],closeOnBackdrop:[1,`closeOnBackdrop`],showBackdrop:[1,`showBackdrop`],showHandle:[1,`showHandle`],swipeToDismiss:[1,`swipeToDismiss`],showCloseButton:[1,`showCloseButton`],stickyFooter:[1,`stickyFooter`],autoFocus:[1,`autoFocus`],busy:[1,`busy`],disabled:[1,`disabled`],size:[1,`size`],maxHeight:[1,`maxHeight`],title:[1,`title`],subtitle:[1,`subtitle`],icon:[1,`icon`],ariaLabel:[1,`ariaLabel`],closeLabel:[1,`closeLabel`],headerVisible:[1,`headerVisible`],panelClass:[1,`panelClass`],panelStyle:[1,`panelStyle`],surfaceId:[1,`surfaceId`],closeGuard:[1,`closeGuard`]},outputs:{open:`openChange`,offset:`offsetChange`,closeRequest:`closeRequest`,closed:`closed`,closeCancelled:`closeCancelled`},ngContentSelectors:Gp,decls:3,vars:1,consts:[[`surfaceTemplate`,``],[`surface`,``],[`handleZone`,``],[3,`ngTemplateOutlet`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-light-scope`,``,1,`bx-drawer`,3,`ngClass`,`id`,`cdkTrapFocus`,`cdkTrapFocusAutoCapture`],[1,`bx-drawer-handle-zone`],[1,`bx-drawer-header`],[1,`bx-drawer-scroll`],[1,`bx-drawer-body`],[1,`bx-drawer-footer`],[`type`,`button`,1,`bx-drawer-handle`,3,`click`,`disabled`],[`aria-hidden`,`true`,1,`bx-drawer-handle-bar`],[1,`bx-drawer-heading`],[1,`bx-drawer-title`,3,`id`],[1,`bx-drawer-subtitle`],[1,`bx-drawer-busy`,3,`size`,`decorative`],[`type`,`button`,1,`bx-drawer-close`,3,`disabled`],[`size`,`20`,1,`bx-drawer-icon`,3,`name`,`decorative`],[`type`,`button`,1,`bx-drawer-close`,3,`click`,`disabled`],[`name`,`x`,`size`,`18`,3,`decorative`]],template:function(e,n){e&1&&(rd$1(qp),Kl$1(0,im,9,39,`ng-template`,null,0,J1),Xl$1(2,rm,1,1,`ng-container`,3)),e&2&&($l$1(2),Ql$1(n.embedded()&&n.open()?2:-1))},dependencies:[lD,xO,fD,Lt,YA,Ma],styles:[`
[_nghost-%COMP%] {
  display: contents;
}
.bx-drawer[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  --%NS%bx-glass-text: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-panel-material-opacity, 0);
  --%NS%bx-glass-rim-opacity: 1;
  background: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  color: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-drawer[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-drawer[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12)), 0 0 0 100vmax var(--%NS%bx-modal-dimming-background, transparent);
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-panel-material-opacity, 0), var(--%NS%bx-modal-material-opacity, 0));
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  inline-size: var(--%NS%bx-drawer-width, min(100%, 34rem));
  max-inline-size: 100vw;
  min-block-size: var(--%NS%bx-drawer-min-height, 0);
  max-block-size: var(--%NS%bx-drawer-max-height, 92dvh);
  margin-inline: auto;
  border-radius: var(--%NS%bx-rounded-3xl, 1.875rem) var(--%NS%bx-rounded-3xl, 1.875rem) 0 0;
  box-shadow: var(--%NS%bx-glass-shadow);
  overflow: hidden;
  outline: none;
  transform: translateY(var(--%NS%bx-drawer-offset, 0));
  transform-origin: bottom center;
  transition: transform var(--%NS%bx-drawer-duration, 280ms) linear(0, 0.32 12%, 0.78 30%, 0.97 52%, 1.012 70%, 1);
  padding-block-end: env(safe-area-inset-bottom, 0);
  isolation: isolate;
  pointer-events: auto;
}
.bx-drawer.has-backdrop[_ngcontent-%COMP%] {
  --%NS%bx-modal-dimming-background: var(--%NS%bx-modal-backdrop-background, rgb(0 0 0 / 32%));
}
.bx-drawer.is-dragging[_ngcontent-%COMP%] {
  transition: none;
  cursor: grabbing;
}
.bx-drawer.is-entering[_ngcontent-%COMP%], 
.bx-drawer.is-closing[_ngcontent-%COMP%] {
  transition: transform var(--%NS%bx-drawer-duration, 280ms) linear(0, 0.32 12%, 0.78 30%, 0.97 52%, 1.012 70%, 1);
}
.bx-drawer.is-size-sm[_ngcontent-%COMP%] {
  max-block-size: min(42dvh, var(--%NS%bx-drawer-max-height-limit, 28rem));
}
.bx-drawer.is-size-md[_ngcontent-%COMP%] {
  max-block-size: min(68dvh, var(--%NS%bx-drawer-max-height-limit, 44rem));
}
.bx-drawer.is-size-lg[_ngcontent-%COMP%] {
  max-block-size: min(88dvh, var(--%NS%bx-drawer-max-height-limit, 56rem));
}
.bx-drawer.is-size-full[_ngcontent-%COMP%] {
  block-size: 100dvh;
  max-block-size: 100dvh;
  border-radius: 0;
}
.bx-drawer.is-embedded[_ngcontent-%COMP%] {
  inline-size: 100%;
  max-inline-size: none;
  margin: 0;
  box-shadow: 0 0 0 100vmax var(--%NS%bx-modal-dimming-background, transparent);
  border: 0;
}
.bx-drawer.is-disabled[_ngcontent-%COMP%]   .bx-drawer-handle[_ngcontent-%COMP%] {
  cursor: default;
}
.bx-drawer-handle-zone[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  block-size: var(--%NS%bx-space-6, 1.5rem);
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  cursor: grab;
}
.bx-drawer-handle-zone[_ngcontent-%COMP%]:active {
  cursor: grabbing;
}
.bx-drawer-handle[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  inline-size: 100%;
  block-size: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: inherit;
}
.bx-drawer-handle[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-drawer-handle[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: -2px;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.bx-drawer-handle-bar[_ngcontent-%COMP%] {
  inline-size: 3.5rem;
  block-size: 0.33rem;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background-color: var(--%NS%bx-drawer-handle-color, var(--%NS%bx-border-default));
  opacity: 0.6;
}
.bx-drawer-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  flex-shrink: 0;
  padding: 0 var(--%NS%bx-space-5, 1.25rem) var(--%NS%bx-space-4, 1rem);
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
}
.bx-drawer-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
  color: var(--%NS%bx-text-accent);
}
.bx-drawer-heading[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
  flex: 1;
}
.bx-drawer-title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--%NS%bx-text-primary);
  overflow-wrap: anywhere;
}
.bx-drawer-subtitle[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--%NS%bx-text-secondary);
  overflow-wrap: anywhere;
}
.bx-drawer-busy[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
.bx-drawer-close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: 2.25rem;
  block-size: 2.25rem;
  padding: 0;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
}
.bx-drawer-close[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-primary);
}
.bx-drawer-close[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-drawer-close[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-drawer-scroll[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.bx-drawer-body[_ngcontent-%COMP%] {
  flex: 1 0 auto;
  padding: var(--%NS%bx-drawer-body-padding, 0 var(--%NS%bx-space-5, 1.25rem) var(--%NS%bx-space-5, 1.25rem));
  min-block-size: 0;
}
.bx-drawer-footer[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  padding: var(--%NS%bx-space-4, 1rem) var(--%NS%bx-space-5, 1.25rem);
  border-block-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-drawer-footer-border-color, var(--%NS%bx-border-subtle));
  background: var(--%NS%bx-drawer-footer-background, transparent);
}
.bx-drawer-footer[_ngcontent-%COMP%]:empty {
  display: none;
}
.is-sticky-footer[_ngcontent-%COMP%]   .bx-drawer-footer[_ngcontent-%COMP%] {
  position: sticky;
  inset-block-end: 0;
  z-index: 1;
}
@media (max-width: 768px) {
  .bx-drawer[_ngcontent-%COMP%] {
    --%NS%bx-drawer-width: 100%;
    border-radius: var(--%NS%bx-rounded-3xl, 1.875rem) var(--%NS%bx-rounded-3xl, 1.875rem) 0 0;
  }
  .bx-drawer.is-size-full[_ngcontent-%COMP%] {
    max-block-size: 100dvh;
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  .bx-drawer.has-backdrop[_ngcontent-%COMP%] {
    --%NS%bx-modal-dimming-background: transparent;
  }
  .bx-drawer[_ngcontent-%COMP%] {
    background: var(--%NS%bx-bg-surface);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
[data-bx-reduced-transparency=true][_nghost-%COMP%]   .bx-drawer[_ngcontent-%COMP%], [data-bx-reduced-transparency=true]   [_nghost-%COMP%]   .bx-drawer[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-surface);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}`]})};function Yn(i,t,e,n,r,a,o=`short`){let s=t.getMonthStart(i,e),l=t.addMonths(s,1,e),u=Math.max(1,Uo$1(s,l)),p=(qo$1(s)-n+7)%7,v=a?42:Math.ceil((p+u)/7)*7,f=fe(s,-p),T=Array.from({length:v},(O,P)=>{let G=fe(f,P),z=yo(G,n),oe=am(z,n,r);return{date:G,day:t.getDateParts(G,e).day,inMonth:di(G,s)>=0&&di(G,l)<0,weekNumber:GK(oe,e),weekStart:z,weekday:qo$1(G)}});return{monthStart:s,label:t.getMonthLabel(s,e,o),key:t.getMonthKey(s,e),cells:T}}function ur(i,t,e,n,r,a=`short`){let o=e.getDateParts(t,n);if(i===`months`){let s=vn(t,o.year,e,n),l=[],u=s,p=0;for(;p<13&&e.getDateParts(u,n).year===o.year;)l.push({date:u,label:e.getMonthName(u,n,a)||e.getMonthLabel(u,n),index:p,inPeriod:!0}),u=e.addMonths(u,1,n),p+=1;return{label:e.getYearLabel(t,n),cells:l}}if(i===`quarters`){let s=vn(t,o.year,e,n),l=Array.from({length:4},(u,p)=>({date:e.addMonths(s,p*3,n),label:`Q${ze(p+1,n)}`,index:p,inPeriod:!0}));return{label:e.getYearLabel(t,n),cells:l}}if(i===`years`){let s=Math.floor(o.year/10)*10,l=Array.from({length:12},(u,p)=>({date:e.addYears(vn(t,o.year,e,n),s+p-o.year,n),label:ze(s+p,n),index:p,inPeriod:p<10}));return{label:`${ze(s,n)} \u2013 ${ze(s+9,n)}`,cells:l}}if(i===`decades`){let s=Math.floor(o.year/100)*100,l=Array.from({length:12},(u,p)=>{let v=s+p*10;return{date:e.addYears(vn(t,o.year,e,n),v-o.year,n),label:`${ze(v,n)} \u2013 ${ze(v+9,n)}`,index:p,inPeriod:p<10}});return{label:`${ze(s,n)} \u2013 ${ze(s+99,n)}`,cells:l}}return{label:``,cells:[]}}function pr(i,t,e){return Gr$1(i,t,e)}function Sl(i,t,e){return t===`week`?yo(i,e):t===`month`?$r$1(i):t===`quarter`?pi(i):Xa(i)}function Ca(i,t,e){return Gr$1(i,t,e).end}function Qn(i,t,e,n,r){switch(t){case`days`:return n.addMonths(i,e,r);case`months`:return n.addYears(i,e,r);case`quarters`:return n.addYears(i,e,r);case`years`:return yr(Xa(i),e*10);case`decades`:return yr(Xa(i),e*100)}}function vn(i,t,e,n){return e.isGregorian?Xa(i):e.fromDateParts({year:t,monthIndex:0,day:1},n)??Xa(i)}function am(i,t,e){let n=fe(i,7-e),r=Ce(n)?.year??0,a=yo(`${String(r).padStart(4,`0`)}-01-01`,t);return(Ce(fe(a,7-e))?.year??0)<r&&(a=fe(a,7)),Math.floor(Uo$1(a,i)/7)+1}function _a(i,t){return i.map((e,n)=>{let r=n%t,a=r>0?n-1:-1,o=r+1<t?n+1:-1,s=n-t,l=n+t,u=v=>!!i[v]?.inRange&&i[v].isPreview===e.isPreview,p=(v,f,T)=>{let O=i[v];return e.inRange||!O?.inRange||!i[f]?.inRange||!i[T]?.inRange||O.isPreview!==i[f].isPreview||O.isPreview!==i[T].isPreview?null:O.isPreview?`preview`:`selection`};return{startStart:e.inRange&&!u(s)&&!u(a),startEnd:e.inRange&&!u(s)&&!u(o),endStart:e.inRange&&!u(l)&&!u(a),endEnd:e.inRange&&!u(l)&&!u(o),concaveStartStart:p(s,a,a<0?-1:a-t),concaveStartEnd:p(s,o,o<0?-1:o-t),concaveEndStart:p(l,a,a<0?-1:a+t),concaveEndEnd:p(l,o,o<0?-1:o+t)}})}var om=[`grid`];var sm=(i,t)=>t[0]?.date;var _l=(i,t)=>t.date;function lm(i,t){i&1&&Jl$1(0,`bx-icon`,7),i&2&&hr(`decorative`,!0)}function dm(i,t){if(i&1&&(pr$1(0,`div`,16),T1(1),Fr$1()),i&2){let e=Br$1().$index,n=Br$1(2);$l$1(),nk(n.monthGrids()[e].label)}}function cm(i,t){i&1&&(pr$1(0,`th`,18)(1,`span`,20),T1(2,`Week`),Fr$1()())}function um(i,t){if(i&1&&(pr$1(0,`th`,19),T1(1),Fr$1()),i&2){let e=t.$implicit,n=t.$index,r=Br$1(3);br(`aria-label`,r.weekdayFullNames()[n]),$l$1(),nk(e)}}function pm(i,t){if(i&1&&Hs$1(0,23),i&2){let e=Br$1(2).$implicit,n=Br$1(3);hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,n.weekContext(e))}}function mm(i,t){if(i&1&&(pr$1(0,`span`),T1(1),Fr$1()),i&2){let e=Br$1(2).$implicit;$l$1(),nk(e[0]?.weekNumber)}}function bm(i,t){if(i&1&&(pr$1(0,`th`,21),Xl$1(1,pm,1,2,`ng-container`,23)(2,mm,2,1,`span`),Fr$1()),i&2){let e,n=Br$1(4);$l$1(),Ql$1((e=n.weekNumberTemplate())?1:2,e)}}function gm(i,t){if(i&1&&Hs$1(0,23),i&2){let e=Br$1().$implicit,n=Br$1(4);hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,n.dayContext(e))}}function hm(i,t){if(i&1&&(pr$1(0,`span`,27),T1(1),Fr$1()),i&2){let e=Br$1(2).$implicit;$l$1(),nk(e.metadata.badge)}}function fm(i,t){if(i&1&&Jl$1(0,`span`,28),i&2){let e=Br$1(2).$implicit;br(`data-tone`,e.metadata.tone??`neutral`)}}function vm(i,t){if(i&1&&(pr$1(0,`span`,26),T1(1),Fr$1(),Xl$1(2,hm,2,1,`span`,27),Xl$1(3,fm,1,1,`span`,28)),i&2){let e=Br$1().$implicit,n=Br$1(4);$l$1(),nk(n.dayNumber(e.day)),$l$1(),Ql$1(e.metadata?.badge?2:-1),$l$1(),Ql$1(e.metadata?3:-1)}}function ym(i,t){if(i&1){let e=eb();pr$1(0,`td`,24)(1,`button`,25),bo(`click`,function(r){let a=tl$1(e).$implicit,o=Br$1(4);return ol$1(o.onDayClick(a,r))})(`mouseenter`,function(){let r=tl$1(e).$implicit,a=Br$1(4);return ol$1(a.onDayHover(r))})(`focus`,function(){let r=tl$1(e).$implicit,a=Br$1(4);return ol$1(a.onDayFocus(r))}),Xl$1(2,gm,1,2,`ng-container`,23)(3,vm,4,3),Fr$1()()}if(i&2){let e,n=t.$implicit,r=t.$index,a=Br$1().$index,o=Br$1().$index,s=Br$1(2);Xt(`is-outside`,!n.inMonth)(`is-weekend`,n.isWeekend)(`is-in-range`,n.inRange)(`is-preview`,n.isPreview)(`is-range-start`,n.isRangeStart)(`is-range-end`,n.isRangeEnd)(`has-start-start-corner`,s.dayRangeCorners()[o][a*7+r].startStart)(`has-start-end-corner`,s.dayRangeCorners()[o][a*7+r].startEnd)(`has-end-start-corner`,s.dayRangeCorners()[o][a*7+r].endStart)(`has-end-end-corner`,s.dayRangeCorners()[o][a*7+r].endEnd)(`has-concave-start-start`,!!s.dayRangeCorners()[o][a*7+r].concaveStartStart)(`is-concave-start-start-preview`,s.dayRangeCorners()[o][a*7+r].concaveStartStart===`preview`)(`has-concave-start-end`,!!s.dayRangeCorners()[o][a*7+r].concaveStartEnd)(`is-concave-start-end-preview`,s.dayRangeCorners()[o][a*7+r].concaveStartEnd===`preview`)(`has-concave-end-start`,!!s.dayRangeCorners()[o][a*7+r].concaveEndStart)(`is-concave-end-start-preview`,s.dayRangeCorners()[o][a*7+r].concaveEndStart===`preview`)(`has-concave-end-end`,!!s.dayRangeCorners()[o][a*7+r].concaveEndEnd)(`is-concave-end-end-preview`,s.dayRangeCorners()[o][a*7+r].concaveEndEnd===`preview`),br(`aria-selected`,n.isSelected)(`aria-disabled`,n.disabled),$l$1(),Xt(`is-selected`,n.isSelected&&!n.inRange)(`is-range-start`,n.isRangeStart)(`is-range-end`,n.isRangeEnd)(`is-in-range`,n.inRange)(`is-preview`,n.isPreview)(`is-today`,s.showToday()&&n.isToday)(`is-disabled`,n.disabled)(`is-outside`,!n.inMonth)(`has-metadata`,!!n.metadata),br(`data-focus-date`,n.date)(`data-date`,n.date)(`tabindex`,n.tabIndex)(`aria-label`,n.label)(`aria-current`,s.showToday()&&n.isToday?`date`:null)(`aria-disabled`,n.disabled),$l$1(),Ql$1((e=s.dayTemplate())?2:3,e)}}function xm(i,t){if(i&1&&(pr$1(0,`tr`),Xl$1(1,bm,3,1,`th`,21),Zm(2,ym,4,63,`td`,22,_l),Fr$1()),i&2){let e=t.$implicit,n=Br$1(3);$l$1(),Ql$1(n.showWeekNumbers()?1:-1),$l$1(),Km(e)}}function Sm(i,t){if(i&1&&(pr$1(0,`div`,15),Xl$1(1,dm,2,1,`div`,16),pr$1(2,`table`,17)(3,`thead`)(4,`tr`),Xl$1(5,cm,3,0,`th`,18),Zm(6,um,2,2,`th`,19,KT),Fr$1()(),pr$1(8,`tbody`),Zm(9,xm,4,1,`tr`,null,sm),Fr$1()()()),i&2){let e=t.$implicit,n=t.$index,r=Br$1(2);$l$1(),Ql$1(r.hasMultipleMonths()?1:-1),$l$1(),br(`aria-label`,r.monthGrids()[n].label),$l$1(3),Ql$1(r.showWeekNumbers()?5:-1),$l$1(),Km(r.weekdayNames()),$l$1(3),Km(e)}}function Cm(i,t){if(i&1&&(pr$1(0,`div`,11),Zm(1,Sm,11,3,`div`,15,KT),Fr$1()),i&2){let e=Br$1();$l$1(),Km(e.weekRows())}}function _m(i,t){if(i&1&&Hs$1(0,23),i&2){let e=Br$1().$implicit,n=Br$1(2);hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,n.periodContext(e))}}function Nm(i,t){if(i&1&&T1(0),i&2){let e=Br$1().$implicit;ob(` `,e.label,` `)}}function wm(i,t){if(i&1){let e=eb();pr$1(0,`button`,31),bo(`click`,function(r){let a=tl$1(e).$implicit,o=Br$1(2);return ol$1(o.onPeriodClick(a,r))})(`mouseenter`,function(){let r=tl$1(e).$implicit,a=Br$1(2);return ol$1(a.onPeriodHover(r))})(`focus`,function(){let r=tl$1(e).$implicit,a=Br$1(2);return ol$1(a.onPeriodFocus(r))}),Xl$1(1,_m,1,2,`ng-container`,23)(2,Nm,1,1),Fr$1()}if(i&2){let e,n=t.$implicit,r=t.$index,a=Br$1(2);Xt(`is-selected`,n.isSelected)(`is-in-range`,n.inRange)(`is-preview`,n.isPreview)(`is-range-start`,n.isRangeStart)(`is-range-end`,n.isRangeEnd)(`has-start-start-corner`,a.periodRangeCorners()[r].startStart)(`has-start-end-corner`,a.periodRangeCorners()[r].startEnd)(`has-end-start-corner`,a.periodRangeCorners()[r].endStart)(`has-end-end-corner`,a.periodRangeCorners()[r].endEnd)(`has-concave-start-start`,!!a.periodRangeCorners()[r].concaveStartStart)(`is-concave-start-start-preview`,a.periodRangeCorners()[r].concaveStartStart===`preview`)(`has-concave-start-end`,!!a.periodRangeCorners()[r].concaveStartEnd)(`is-concave-start-end-preview`,a.periodRangeCorners()[r].concaveStartEnd===`preview`)(`has-concave-end-start`,!!a.periodRangeCorners()[r].concaveEndStart)(`is-concave-end-start-preview`,a.periodRangeCorners()[r].concaveEndStart===`preview`)(`has-concave-end-end`,!!a.periodRangeCorners()[r].concaveEndEnd)(`is-concave-end-end-preview`,a.periodRangeCorners()[r].concaveEndEnd===`preview`)(`is-current`,n.isSelected&&!a.modeInfo().isPeriod)(`is-disabled`,n.disabled)(`is-outside`,!n.inPeriod)(`is-today`,a.showToday()&&n.isToday),br(`tabindex`,n.tabIndex)(`data-focus-date`,n.date)(`aria-selected`,n.isSelected)(`aria-disabled`,n.disabled)(`aria-label`,n.label),$l$1(),Ql$1((e=a.periodTemplate())?1:2,e)}}function Mm(i,t){if(i&1&&(pr$1(0,`div`,29),Zm(1,wm,3,48,`button`,30,_l),Fr$1()),i&2){let e=Br$1();Xt(`is-four-columns`,e.viewMode()!==`months`),br(`aria-label`,e.headerLabel()),$l$1(),Km(e.periodGrid().cells)}}function Tm(i,t){if(i&1&&Jl$1(0,`bx-loading-indicator`,32),i&2){let e=Br$1(2);hr(`size`,20)(`label`,e.resolvedLoadingLabel())}}function Dm(i,t){if(i&1&&Hs$1(0,23),i&2){let e=Br$1(4);hr(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.retryContext())}}function Im(i,t){if(i&1){let e=eb();pr$1(0,`button`,36),bo(`click`,function(){tl$1(e);let r=Br$1(4);return ol$1(r.retry())}),Jl$1(1,`bx-icon`,37),T1(2),Fr$1()}if(i&2){let e=Br$1(4);$l$1(),hr(`decorative`,!0),$l$1(),ob(``,e.resolvedRetryLabel(),` `)}}function Rm(i,t){if(i&1&&Xl$1(0,Dm,1,2,`ng-container`,23)(1,Im,3,2,`button`,35),i&2){let e,n=Br$1(3);Ql$1((e=n.retryTemplate())?0:1,e)}}function Em(i,t){if(i&1&&(pr$1(0,`span`,34),T1(1),Fr$1(),Xl$1(2,Rm,2,1)),i&2){let e=Br$1(2);$l$1(),nk(e.availabilityError()),$l$1(),Ql$1(e.availability()?.retryable!==!1?2:-1)}}function Pm(i,t){if(i&1&&(pr$1(0,`span`,33),T1(1),Fr$1()),i&2){let e=Br$1(2);$l$1(),nk(e.resolvedEmptyLabel())}}function Om(i,t){if(i&1&&(pr$1(0,`div`,13),Xl$1(1,Tm,1,2,`bx-loading-indicator`,32)(2,Em,3,2)(3,Pm,2,1,`span`,33),Fr$1()),i&2){let e=Br$1();$l$1(),Ql$1(e.availabilityLoading()?1:e.availabilityError()?2:3)}}function km(i,t){if(i&1){let e=eb();pr$1(0,`div`,14)(1,`button`,38),bo(`click`,function(){tl$1(e);let r=Br$1();return ol$1(r.selectToday())}),T1(2),Fr$1()()}if(i&2){let e=Br$1();$l$1(),hr(`disabled`,e.todayDisabled()),$l$1(),nk(e.resolvedTodayLabel())}}var Cl=class i{bxDateTimeConfigService=b(RC);clock=b(MC);i18n=b(AC,{optional:!0});focusDateState=G(null);draftStart=G(null);previewFocusDate=G(null);hoverDate=G(null);viewModeState=G(null);retryRevision=G(0);gridElement=Xq(`grid`);settings=W(()=>this.bxDateTimeConfigService.resolve({locale:this.locale(),calendar:this.calendarId(),timeZone:this.timeZone(),weekStartsOn:this.weekStartsOn(),minimalDaysInFirstWeek:this.minimalDaysInFirstWeek()}));adapter=W(()=>this.bxDateTimeConfigService.adapter(this.settings().calendar));accessibleDatePattern=W(()=>Uh(this.settings().locale,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}));modeInfo=W(()=>Zh(this.mode()));today=W(()=>{let t=this.clock.now(),e=new Intl.DateTimeFormat(`en-CA`,{timeZone:this.settings().timeZone,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),n=r=>e.find(a=>a.type===r)?.value??``;return`${n(`year`)}-${n(`month`)}-${n(`day`)}`});effectiveViewDate=W(()=>this.viewDate()??this.valueAnchor()??this.today());viewMode=W(()=>{let t=this.viewModeState();if(t)return t;let e=this.startView();if(e)return e;let n=this.modeInfo().period;return n===`month`?`months`:n===`quarter`?`quarters`:n===`year`?`years`:`days`});adapterContext=W(()=>({locale:this.settings().locale,calendar:this.adapter(),weekStartsOn:this.settings().weekStartsOn,minimalDaysInFirstWeek:this.settings().minimalDaysInFirstWeek}));previousDisabled=W(()=>!this.canNavigate(-1));nextDisabled=W(()=>!this.canNavigate(1));weekdayNames=W(()=>{let t=this.adapter().getWeekdayNames(this.settings().locale,this.weekdayNameFormat());return Array.from({length:7},(e,n)=>t[(this.settings().weekStartsOn+n)%7])});weekdayFullNames=W(()=>{let t=this.adapter().getWeekdayNames(this.settings().locale,`long`);return Array.from({length:7},(e,n)=>t[(this.settings().weekStartsOn+n)%7])});monthGrids=W(()=>{let t=this.effectiveViewDate(),e=Math.max(1,Math.min(4,this.months()));return Array.from({length:e},(n,r)=>Yn(this.adapter().addMonths(t,r,this.settings().locale),this.adapter(),this.settings().locale,this.settings().weekStartsOn,this.settings().minimalDaysInFirstWeek,this.fixedWeeks(),this.monthNameFormat()))});visibleRange=W(()=>{let t=this.monthGrids();return{start:t[0]?.cells[0]?.date??this.today(),end:t[t.length-1]?.cells.at(-1)?.date??this.today(),monthKeys:t.map(r=>r.key)}});metadataMap=W(()=>{let t=/* @__PURE__ */ new Map;for(let e of this.availability()?.dates??[])t.set(e.date,e);for(let e of this.metadata())t.has(e.date)||t.set(e.date,e);return t});availabilityActive=W(()=>this.availability()!==void 0);availabilityLoading=W(()=>this.availability()?.loading===!0);availabilityError=W(()=>PJ(this.availability()?.error,this.i18n));availabilityEmpty=W(()=>{let t=this.availability();return!!t&&!t.loading&&!t.error&&(t.dates?.length??0)===0&&(t.revision??0)>0});resolvedLoadingLabel=W(()=>PJ(this.loadingLabel(),this.i18n));resolvedRetryLabel=W(()=>PJ(this.retryLabel(),this.i18n));retryContext=W(()=>({label:this.resolvedRetryLabel(),retry:()=>this.retry()}));resolvedEmptyLabel=W(()=>PJ(this.emptyLabel(),this.i18n));resolvedAriaLabel=W(()=>PJ(this.ariaLabel(),this.i18n));resolvedPreviousLabel=W(()=>PJ(this.previousLabel(),this.i18n));resolvedNextLabel=W(()=>PJ(this.nextLabel(),this.i18n));todayDisabled=W(()=>this.readOnly()||this.evaluateRestriction(this.today()).disabled);resolvedTodayLabel=W(()=>PJ(this.todayLabel(),this.i18n));restrictionConfig=W(()=>({min:this.min(),max:this.max(),disabledDates:this.disabledDates(),disabledIntervals:this.disabledIntervals(),disabledWeekdays:this.disabledWeekdays(),isDateDisabled:this.dateFilter(),metadata:[...this.metadataMap().values()],blockUnknownAvailability:this.blockUnverifiedAvailability()}));dayCellGroups=W(()=>{let t=this.draftStart()?null:this.committedRange(),e=this.draftPreview(),n=this.draftStart()?/* @__PURE__ */ new Set:this.selectedSet(),r=this.focusCellDate(),a=this.today();return this.monthGrids().map(o=>o.cells.map(s=>{let l=this.evaluateRestriction(s.date),u=this.metadataMap().get(s.date),p=!!t&&pC(s.date,t),v=!!e&&pC(s.date,e),f=v&&!p,T=f?e:t,O=p||v;return{date:s.date,day:s.day,inMonth:s.inMonth,inRange:O,isRangeStart:!!T?.start&&s.date===T.start,isRangeEnd:!!T?.end&&s.date===T.end,isPreview:f,isSelected:n.has(s.date)||p,isToday:s.date===a,isWeekend:s.weekday===0||s.weekday===6,disabled:l.disabled||this.readOnly(),restriction:l.reason,metadata:u,weekNumber:s.weekNumber,tabIndex:s.date===r?0:-1,label:this.dayLabel(s.date,u)}}))});dayCells=W(()=>this.dayCellGroups().flat());dayRangeCorners=W(()=>this.dayCellGroups().map(t=>_a(t,7)));weekRows=W(()=>this.dayCellGroups().map(t=>{let e=[];for(let n=0;n<t.length;n+=7)e.push(t.slice(n,n+7));return e}));periodGrid=W(()=>{let t=this.viewMode();if(t===`days`)return{label:``,cells:[]};let e=ur(t,this.effectiveViewDate(),this.adapter(),this.settings().locale,this.settings().weekStartsOn,this.monthNameFormat()),n=t===`months`?`month`:t===`quarters`?`quarter`:t===`years`?`year`:`decade`,r=this.draftStart()?null:this.committedRange(),a=this.draftPreview(),o=n===this.modeInfo().period,s=this.focusCellDate();return{label:e.label,cells:e.cells.map(l=>{let u=this.evaluateRestriction(l.date),p=n===`decade`?`year`:n,v=this.previewPeriodBounds(l.date,p),f=o&&!!r?.start&&!!r.end&&l.date<=r.end&&v.end>=r.start,T=o&&!!a?.start&&!!a.end&&l.date<=a.end&&v.end>=a.start,O=T&&!f,P=O?a:r,G=o?f:this.sameView(l.date,this.effectiveViewDate()),z=o&&this.modeInfo().isRange&&(f||T);return{date:l.date,label:l.label,kind:n,index:l.index,inPeriod:l.inPeriod,inRange:z,isPreview:O,isRangeStart:z&&!!P?.start&&l.date<=P.start&&v.end>=P.start,isRangeEnd:z&&!!P?.end&&l.date<=P.end&&v.end>=P.end,isSelected:G,isToday:n!==`decade`&&l.date<=this.today()&&v.end>=this.today(),disabled:u.disabled&&!this.periodContainsSelectable(l.date,p,v.end)||this.readOnly(),tabIndex:l.date===s?0:-1}})}});periodRangeCorners=W(()=>_a(this.periodGrid().cells,this.viewMode()===`months`?3:4));headerLabel=W(()=>{if(this.viewMode()===`days`){let e=this.monthGrids();return e.length>1?`${e[0]?.label??``} \u2013 ${e[e.length-1]?.label??``}`:e[0]?.label??``}return this.periodGrid().label});headerStepLabel=W(()=>this.viewMode()===`days`?`month`:this.viewMode());hasMultipleMonths=W(()=>this.months()>1);weekdayNameFormat=ne(`narrow`);monthNameFormat=ne(`short`);mode=ne(`single`);value=Kq(null);viewDate=Kq(null);startView=ne(void 0);locale=ne(void 0);calendarId=ne(void 0);timeZone=ne(void 0);weekStartsOn=ne(void 0);minimalDaysInFirstWeek=ne(void 0);months=ne(1,{transform:gb});fixedWeeks=ne(!0,{transform:Ge});showWeekNumbers=ne(!1,{transform:Ge});showAdjacentDays=ne(!0,{transform:Ge});showToday=ne(!0,{transform:Ge});showTodayButton=ne(!0,{transform:Ge});min=ne(void 0);max=ne(void 0);disabledDates=ne([]);disabledIntervals=ne([]);disabledWeekdays=ne([]);dateFilter=ne(void 0);metadata=ne([]);availability=ne(void 0);blockUnverifiedAvailability=ne(!0,{transform:Ge});crossingPolicy=ne(`reject`);minRangeLength=ne(1);maxRangeLength=ne(null);allowSameDay=ne(!0,{transform:Ge});selectionLimit=ne(null);readOnly=ne(!1,{transform:Ge});ariaLabel=ne(`Calendar`);loadingLabel=ne(void 0);retryTemplate=ne(void 0);retryLabel=ne(`Retry`);emptyLabel=ne(`No dates available.`);previousLabel=ne(`Previous period`);nextLabel=ne(`Next period`);todayLabel=ne(void 0);dayTemplate=ne(void 0);periodTemplate=ne(void 0);weekNumberTemplate=ne(void 0);viewChange=Nk();monthSelected=Nk();yearSelected=Nk();dateSelect=Nk();rangeStart=Nk();selectionRejected=Nk();visibleRangeChange=Nk();requestAvailability=Nk();retryAvailability=Nk();lastRequestSignature=``;constructor(){$e(()=>this.viewChange.emit(this.viewMode())),$e(()=>{let t=this.value(),e=this.modeInfo();this.draftStart.set(e.selection===`range`&&OC(t)&&!t.end?t.start:null),this.hoverDate.set(null)}),$e(()=>{let t=this.visibleRange(),e=this.settings(),n=this.retryRevision(),r=`${e.calendar}|${e.locale}|${e.timeZone}|${t.start}|${t.end}|${n}`;if(r===this.lastRequestSignature)return;let a=this.lastRequestSignature.split(`|`),o=a[2],s=this.lastRequestSignature?n>0&&r.endsWith(`|${n}`)&&a.length===6&&a[5]===String(n-1)?`retry`:o!==e.timeZone?`timezone`:`navigate`:`initial`;this.lastRequestSignature=r,this.visibleRangeChange.emit(t),this.requestAvailability.emit({start:t.start,end:t.end,monthKeys:t.monthKeys,calendar:e.calendar,locale:e.locale,timeZone:e.timeZone,revision:n,source:s})})}goToToday(){this.viewDate.set(this.today()),this.viewModeState.set(this.modeInfo().period?null:`days`),this.focusDateState.set(this.today())}selectToday(){let t=this.today();this.readOnly()||this.evaluateRestriction(t).disabled||(this.goToToday(),!(this.mode()===`multiple`&&Array.isArray(this.value())&&this.value().includes(t))&&this.selectDate(t,!0))}retry(){this.availabilityLoading()||this.availability()?.retryable===!1||this.retryRevision.update(t=>t+1)}focusDate(t){this.focusDateState.set(t),this.viewDate.set(t),this.focusRenderedCell(t)}dayNumber(t){return ze(t,this.settings().locale)}dayContext(t){return{$implicit:t,selected:t.isSelected,inRange:t.inRange,endpoint:t.isRangeStart||t.isRangeEnd,today:t.isToday,disabled:t.disabled,metadata:t.metadata}}periodContext(t){return{$implicit:t,selected:t.isSelected,inRange:t.inRange,endpoint:t.isRangeStart||t.isRangeEnd,disabled:t.disabled}}weekContext(t){return{$implicit:t[0]?.weekNumber??``,weekStart:t[0]?.date??this.today()}}onDayFocus(t){this.focusDateState.set(t.date),this.previewFocusDate.set(t.disabled?null:t.date)}onPeriodFocus(t){this.focusDateState.set(t.date),this.previewFocusDate.set(t.disabled?null:t.date)}onPeriodHover(t){t.disabled||this.readOnly()||this.hoverDate.set(t.date)}onGridBlur(t){let e=t.relatedTarget;e instanceof HTMLElement&&this.gridElement()?.nativeElement.contains(e)&&e.hasAttribute(`data-focus-date`)||this.previewFocusDate.set(null)}onDayClick(t,e){t.disabled||this.readOnly()||(e.preventDefault(),this.focusDateState.set(t.date),this.selectDate(t.date,t.inMonth))}onDayHover(t){t.disabled||this.readOnly()||!this.draftStart()&&this.modeInfo().period!==`week`||this.hoverDate.set(t.date)}onGridLeave(){this.hoverDate.set(null)}onPeriodClick(t,e){if(t.disabled||this.readOnly())return;e.preventDefault(),this.focusDateState.set(t.date);let n=this.viewMode(),r=this.modeInfo().period;if(n===`months`?this.monthSelected.emit(t.date):n===`years`&&this.yearSelected.emit(t.date),n===`months`&&r===`month`){this.selectPeriod(t.date);return}if(n===`quarters`&&r===`quarter`){this.selectPeriod(t.date);return}if(n===`years`){r===`year`?this.selectPeriod(t.date):(this.viewDate.set(t.date),this.viewModeState.set(r===`quarter`?`quarters`:`months`));return}if(n===`decades`){this.viewDate.set(t.date),this.viewModeState.set(`years`);return}this.viewDate.set(t.date),this.viewModeState.set(`days`)}onHeaderClick(){this.hoverDate.set(null),this.previewFocusDate.set(null);let t=this.viewMode();t===`days`?this.viewModeState.set(this.modeInfo().period===`quarter`?`quarters`:`months`):t===`months`||t===`quarters`?this.viewModeState.set(`years`):t===`years`&&this.viewModeState.set(`decades`)}onHeaderKey(t){t.key!==`Enter`&&t.key!==` `||(t.preventDefault(),this.onHeaderClick())}onPrevious(){this.hoverDate.set(null),this.previewFocusDate.set(null),!this.previousDisabled()&&this.viewDate.set(Qn(this.effectiveViewDate(),this.viewMode(),-1,this.adapter(),this.settings().locale))}onNext(){this.hoverDate.set(null),this.previewFocusDate.set(null),!this.nextDisabled()&&this.viewDate.set(Qn(this.effectiveViewDate(),this.viewMode(),1,this.adapter(),this.settings().locale))}onGridKeydown(t){if(t.defaultPrevented||t.ctrlKey||t.metaKey||t.altKey&&t.key!==`PageUp`&&t.key!==`PageDown`||t.target instanceof HTMLElement&&t.target.closest(`.bx-calendar-header, .bx-calendar-footer`))return;let e=this.focusableDates();if(!e.length)return;let n=this.focusCellDate(),r=Math.max(0,e.indexOf(n??e[0])),a=this.viewMode()===`days`?7:this.viewMode()===`months`?3:4;if(t.key===`Enter`||t.key===` `){if(t.preventDefault(),this.viewMode()===`days`){let P=this.dayCells().find(G=>G.date===e[r]);P&&this.onDayClick(P,new MouseEvent(`click`))}else{let P=this.periodGrid().cells[r];P&&this.onPeriodClick(P,new MouseEvent(`click`))}return}let o=this.viewMode(),s=this.settings().locale,l=this.adapter(),u=n??e[0],p=t.key===`ArrowRight`?1:t.key===`ArrowLeft`?-1:t.key===`ArrowDown`?a:t.key===`ArrowUp`?-a:0,v=t.key===`PageDown`?1:t.key===`PageUp`?-1:0,f;if(o===`days`){if(p){let P=this.gridElement()?.nativeElement,G=P?.ownerDocument.defaultView?.getComputedStyle(P).direction===`rtl`,z=(t.key===`ArrowLeft`||t.key===`ArrowRight`)&&G?-p:p;f=fe(u,z)}else if(v)f=t.altKey?l.addYears(u,v,s):l.addMonths(u,v,s);else if(t.key===`Home`||t.key===`End`){let P=Yn(u,l,s,this.settings().weekStartsOn,this.settings().minimalDaysInFirstWeek,!0).cells.filter(G=>G.inMonth);f=t.key===`Home`?P[0]?.date:P.at(-1)?.date}}else p?f=o===`months`?l.addMonths(u,p,s):o===`quarters`?l.addMonths(u,p*3,s):l.addYears(u,p*(o===`decades`?10:1),s):v?f=Qn(u,o,v,l,s):t.key===`Home`?f=e[0]:t.key===`End`&&(f=e.at(-1));if(!f)return;t.preventDefault();let T=this.min(),O=this.max();if(T&&f<T&&(f=T),O&&f>O&&(f=O),o!==`days`){let P=f;f=ur(o,P,l,s,this.settings().weekStartsOn).cells.find(G=>this.sameView(G.date,P))?.date??P}this.focusDateState.set(f),(o!==`days`||!this.monthGrids().some(P=>P.cells.some(G=>G.inMonth&&G.date===f)))&&this.viewDate.set(f),this.focusRenderedCell(f)}valueAnchor(){let t=this.value();return t?typeof t==`string`?t:Array.isArray(t)?t[0]??null:NC(t)||OC(t)?t.start:null:null}valueAnchors(){let t=this.value();return t?typeof t==`string`?{start:t,end:t}:Array.isArray(t)?{start:t[0]??null,end:t.at(-1)??null}:NC(t)?{start:t.start,end:t.end}:OC(t)?{start:t.start,end:t.end}:{start:null,end:null}:{start:null,end:null}}committedRange(){let t=this.modeInfo(),e=this.valueAnchors();return t.selection===`multiple`||!t.isRange&&!t.period||!e.start||!e.end?null:t.period?{start:this.previewPeriodBounds(e.start,t.period).start,end:this.previewPeriodBounds(e.end,t.period).end}:{start:e.start,end:e.end}}draftPreview(){if(this.readOnly())return null;let t=this.modeInfo(),e=this.draftStart(),n=this.hoverDate()??this.previewFocusDate()??e,r=this.viewMode(),a=t.period===`week`?r===`days`:r===`${t.period}s`;if(!n||t.selection===`multiple`||t.period&&!a)return null;if(t.period&&(t.isRange||t.period===`week`)){let o=this.previewPeriodBounds(e??n,t.period),s=this.previewPeriodBounds(n,t.period);return{start:o.start<s.start?o.start:s.start,end:o.end>s.end?o.end:s.end}}return e?e<=n?{start:e,end:n}:{start:n,end:e}:null}previewPeriodBounds(t,e){if(e===`week`)return pr(t,e,this.settings().weekStartsOn);let n=this.adapter(),r=this.settings().locale,a=n.getDateParts(t,r),o=vn(t,a.year,n,r),s=Math.min(3,Math.floor(a.monthIndex/3)),l=e===`month`?n.getMonthStart(t,r):e===`quarter`?n.addMonths(o,s*3,r):o,u=e===`year`||e===`quarter`&&s===3?n.addYears(o,1,r):n.addMonths(l,e===`quarter`?3:1,r);return{start:l,end:fe(u,-1)}}selectedSet(){let t=this.value();return t?typeof t==`string`?/* @__PURE__ */ new Set([t]):Array.isArray(t)?new Set(t):`kind`in t?/* @__PURE__ */ new Set:/* @__PURE__ */ new Set:/* @__PURE__ */ new Set}focusCellDate(){return this.focusDateState()||(this.viewMode()===`days`?this.monthGrids()[0]?.cells.find(e=>e.inMonth)?.date??null:this.effectiveViewDate())}focusableDates(){return this.viewMode()===`days`?this.dayCells().map(t=>t.date):this.periodGrid().cells.map(t=>t.date)}focusRenderedCell(t){setTimeout(()=>this.gridElement()?.nativeElement.querySelector(`[data-focus-date="${t}"]`)?.focus({preventScroll:!0}))}selectDate(t,e){let n=this.modeInfo();if(!e&&n.selection!==`multiple`&&this.viewDate.set(t),n.period){this.selectPeriod(Sl(t,n.period,this.settings().weekStartsOn));return}if(n.selection===`multiple`){this.toggleMultiple(t);return}if(n.selection===`single`){this.commit(t);return}let r=this.draftStart();if(!r){this.draftStart.set(t),this.hoverDate.set(t),this.rangeStart.emit(t);return}this.completeRange(r,t)}selectPeriod(t){let e=this.modeInfo();if(!e.period)return;if(!e.isRange){this.commit(t);return}let n=this.draftStart();if(!n){this.draftStart.set(t),this.hoverDate.set(t),this.rangeStart.emit(t);return}let r=e.period===`week`&&t<n?t:n,o=Ca(e.period===`week`&&n>t?n:t,e.period,this.settings().weekStartsOn),s=Ca(n,e.period,this.settings().weekStartsOn),l=this.validateRange(r,o,e.period===`week`?o:s);if(!l.valid){this.selectionRejected.emit(l.reason);return}if(e.period===`week`&&l.range.end!==o){this.selectionRejected.emit(`crossing`);return}let u=n<=t?{start:n,end:t,kind:e.period}:{start:t,end:n,kind:e.period};this.draftStart.set(null),this.hoverDate.set(null),this.commit(u)}completeRange(t,e){let n=this.validateRange(t,e,e);if(!n.valid){this.selectionRejected.emit(n.reason);return}let r=t<=e?{start:t,end:e}:{start:e,end:t},a=n.range.start&&n.range.end?n.range:r;this.draftStart.set(null),this.hoverDate.set(null),this.commit({start:a.start,end:a.end})}validateRange(t,e,n){let r=this.restrictionConfig(),a=t<=e?{start:t,end:e}:{start:e,end:t},o=a.start??t,s=a.end??e,l=Math.abs(this.dayDifference(o,n))+1;if(r.min&&(o<r.min||s<r.min))return{valid:!1,reason:`endpoint`,range:a};if(r.max&&(o>r.max||s>r.max))return{valid:!1,reason:`endpoint`,range:a};if(!this.allowSameDay()&&t===e)return{valid:!1,reason:`min-length`,range:a};if(l<Math.max(1,this.minRangeLength()))return{valid:!1,reason:`min-length`,range:a};if(this.maxRangeLength()!==null&&l>Math.max(1,this.maxRangeLength()??1))return{valid:!1,reason:`max-length`,range:a};if(this.evaluateRestriction(o).disabled||this.evaluateRestriction(s).disabled)return{valid:!1,reason:`endpoint`,range:a};let u=this.firstBlockedDate(a);if(!u)return{valid:!0,reason:`crossing`,range:a};if(this.crossingPolicy()===`allow`)return{valid:!0,reason:`crossing`,range:a};if(this.crossingPolicy()===`truncate`){let p={start:a.start,end:this.addDays(u,-1)};if(p.start&&p.end&&p.start<=p.end&&this.dayDifference(p.start,p.end)+1>=Math.max(1,this.minRangeLength()))return{valid:!0,reason:`crossing`,range:p}}return{valid:!1,reason:`crossing`,range:a}}toggleMultiple(t){let e=Array.isArray(this.value())?[...this.value()]:[],n=e.indexOf(t),r=this.selectionLimit();if(n>=0)e.splice(n,1);else{if(r!==null&&e.length>=r){this.selectionRejected.emit(`limit`);return}e.push(t)}this.commit([...e].sort((a,o)=>a<o?-1:a>o?1:0))}commit(t){this.value.set(t);let e=this.valueAnchor();e&&this.dateSelect.emit(e)}evaluateRestriction(t){if(this.modeInfo().period===`week`){let e=pr(t,`week`,this.settings().weekStartsOn).start;for(let n=0;n<7;n++){let r=this.evaluateDayRestriction(fe(e,n));if(r.disabled)return r}}return this.evaluateDayRestriction(t)}evaluateDayRestriction(t){let e=ig(t,this.restrictionConfig());return this.availability()?this.metadataMap().get(t)?e:this.blockUnverifiedAvailability()?{disabled:!0,reason:`unknown`}:e:e}periodContainsSelectable(t,e,n){let r=pr(t,e,this.settings().weekStartsOn).start,a=this.min(),o=this.max();return!(a&&n<a||o&&r>o)}sameView(t,e){let n=this.viewMode(),r=this.adapter().getDateParts(t,this.settings().locale),a=this.adapter().getDateParts(e,this.settings().locale);return n===`months`?r.year===a.year&&r.monthIndex===a.monthIndex:n===`quarters`?r.year===a.year&&Math.floor(r.monthIndex/3)===Math.floor(a.monthIndex/3):n===`years`?r.year===a.year:Math.floor(r.year/10)===Math.floor(a.year/10)}canNavigate(t){let e=this.adapter(),n=this.settings().locale,r=this.viewMode(),a=Qn(this.effectiveViewDate(),r,t,e,n),o=this.min(),s=this.max(),l,u;if(r===`days`){let p=Yn(a,e,n,this.settings().weekStartsOn,this.settings().minimalDaysInFirstWeek,!0),v=Yn(e.addMonths(a,Math.max(1,Math.min(4,this.months()))-1,n),e,n,this.settings().weekStartsOn,this.settings().minimalDaysInFirstWeek,!0);l=p.monthStart,u=v.cells.filter(f=>f.inMonth).at(-1)?.date??l}else{let p=ur(r,a,e,n,this.settings().weekStartsOn).cells.filter(v=>v.inPeriod);l=p[0]?.date??a,u=p.at(-1)?.date??l,u=r===`months`?fe(e.addMonths(u,1,n),-1):r===`quarters`?fe(e.addMonths(u,3,n),-1):fe(e.addYears(u,r===`decades`?10:1,n),-1)}return(!o||u>=o)&&(!s||l<=s)}dayLabel(t,e){let n=bC(t,this.accessibleDatePattern(),this.adapterContext()),r=PJ(e?.description,this.i18n);return r?`${n}. ${r}`:n}firstBlockedDate(t){if(!t.start||!t.end)return null;let e=t.start,n=0;for(;e<=t.end&&n<3700;){if(this.evaluateRestriction(e).disabled)return e;e=this.addDays(e,1),n+=1}return null}dayDifference(t,e){return Math.round((Date.parse(`${e}T00:00:00Z`)-Date.parse(`${t}T00:00:00Z`))/864e5)}addDays(t,e){let n=Date.parse(`${t}T00:00:00Z`)+e*864e5;return new Date(n).toISOString().slice(0,10)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Po$1({type:i,selectors:[[`bx-calendar`]],viewQuery:function(e,n){e&1&&Gy(n.gridElement,om,5),e&2&&tb()},inputs:{weekdayNameFormat:[1,`weekdayNameFormat`],monthNameFormat:[1,`monthNameFormat`],mode:[1,`mode`],value:[1,`value`],viewDate:[1,`viewDate`],startView:[1,`startView`],locale:[1,`locale`],calendarId:[1,`calendarId`],timeZone:[1,`timeZone`],weekStartsOn:[1,`weekStartsOn`],minimalDaysInFirstWeek:[1,`minimalDaysInFirstWeek`],months:[1,`months`],fixedWeeks:[1,`fixedWeeks`],showWeekNumbers:[1,`showWeekNumbers`],showAdjacentDays:[1,`showAdjacentDays`],showToday:[1,`showToday`],showTodayButton:[1,`showTodayButton`],min:[1,`min`],max:[1,`max`],disabledDates:[1,`disabledDates`],disabledIntervals:[1,`disabledIntervals`],disabledWeekdays:[1,`disabledWeekdays`],dateFilter:[1,`dateFilter`],metadata:[1,`metadata`],availability:[1,`availability`],blockUnverifiedAvailability:[1,`blockUnverifiedAvailability`],crossingPolicy:[1,`crossingPolicy`],minRangeLength:[1,`minRangeLength`],maxRangeLength:[1,`maxRangeLength`],allowSameDay:[1,`allowSameDay`],selectionLimit:[1,`selectionLimit`],readOnly:[1,`readOnly`],ariaLabel:[1,`ariaLabel`],loadingLabel:[1,`loadingLabel`],retryTemplate:[1,`retryTemplate`],retryLabel:[1,`retryLabel`],emptyLabel:[1,`emptyLabel`],previousLabel:[1,`previousLabel`],nextLabel:[1,`nextLabel`],todayLabel:[1,`todayLabel`],dayTemplate:[1,`dayTemplate`],periodTemplate:[1,`periodTemplate`],weekNumberTemplate:[1,`weekNumberTemplate`]},outputs:{value:`valueChange`,viewDate:`viewDateChange`,viewChange:`viewChange`,monthSelected:`monthSelected`,yearSelected:`yearSelected`,dateSelect:`dateSelect`,rangeStart:`rangeStart`,selectionRejected:`selectionRejected`,visibleRangeChange:`visibleRangeChange`,requestAvailability:`requestAvailability`,retryAvailability:`retryAvailability`},decls:17,vars:16,consts:[[`grid`,``],[`tabindex`,`-1`,1,`bx-calendar`,3,`keydown`,`mouseleave`,`focusout`],[1,`bx-calendar-header`],[`type`,`button`,1,`bx-calendar-nav`,3,`click`,`disabled`],[`name`,`chevron-left`,`size`,`18`,3,`decorative`],[`type`,`button`,1,`bx-calendar-title`,3,`click`,`keydown`],[`aria-live`,`polite`],[`name`,`chevron-down`,`size`,`14`,1,`bx-calendar-title-icon`,3,`decorative`],[`name`,`chevron-right`,`size`,`18`,3,`decorative`],[1,`bx-calendar-body`],[1,`bx-calendar-content`],[1,`bx-calendar-months`],[`role`,`grid`,1,`bx-calendar-periods`,3,`is-four-columns`],[1,`bx-calendar-feedback`],[1,`bx-calendar-footer`],[1,`bx-calendar-month`],[1,`bx-calendar-month-caption`],[`role`,`grid`,1,`bx-calendar-grid`],[`scope`,`col`,1,`bx-calendar-week-column`],[`scope`,`col`,1,`bx-calendar-weekday`],[1,`bx-visually-hidden`],[`scope`,`row`,1,`bx-calendar-week-number`],[`role`,`gridcell`,1,`bx-calendar-cell`,3,`is-outside`,`is-weekend`,`is-in-range`,`is-preview`,`is-range-start`,`is-range-end`,`has-start-start-corner`,`has-start-end-corner`,`has-end-start-corner`,`has-end-end-corner`,`has-concave-start-start`,`is-concave-start-start-preview`,`has-concave-start-end`,`is-concave-start-end-preview`,`has-concave-end-start`,`is-concave-end-start-preview`,`has-concave-end-end`,`is-concave-end-end-preview`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`role`,`gridcell`,1,`bx-calendar-cell`],[`type`,`button`,1,`bx-calendar-day`,3,`click`,`mouseenter`,`focus`],[1,`bx-calendar-day-number`],[1,`bx-calendar-day-badge`],[`aria-hidden`,`true`,1,`bx-calendar-day-marker`],[`role`,`grid`,1,`bx-calendar-periods`],[`type`,`button`,`role`,`gridcell`,1,`bx-calendar-period`,3,`is-selected`,`is-in-range`,`is-preview`,`is-range-start`,`is-range-end`,`has-start-start-corner`,`has-start-end-corner`,`has-end-start-corner`,`has-end-end-corner`,`has-concave-start-start`,`is-concave-start-start-preview`,`has-concave-start-end`,`is-concave-start-end-preview`,`has-concave-end-start`,`is-concave-end-start-preview`,`has-concave-end-end`,`is-concave-end-end-preview`,`is-current`,`is-disabled`,`is-outside`,`is-today`],[`type`,`button`,`role`,`gridcell`,1,`bx-calendar-period`,3,`click`,`mouseenter`,`focus`],[3,`size`,`label`],[`role`,`status`],[`role`,`alert`,1,`bx-calendar-status-text`],[`type`,`button`,1,`bx-calendar-retry`],[`type`,`button`,1,`bx-calendar-retry`,3,`click`],[`name`,`rotate-cw`,`size`,`16`,3,`decorative`],[`type`,`button`,1,`bx-calendar-today`,3,`click`,`disabled`]],template:function(e,n){e&1&&(pr$1(0,`div`,1,0),bo(`keydown`,function(a){return n.onGridKeydown(a)})(`mouseleave`,function(){return n.onGridLeave()})(`focusout`,function(a){return n.onGridBlur(a)}),pr$1(2,`div`,2)(3,`button`,3),bo(`click`,function(){return n.onPrevious()}),Jl$1(4,`bx-icon`,4),Fr$1(),pr$1(5,`button`,5),bo(`click`,function(){return n.onHeaderClick()})(`keydown`,function(a){return n.onHeaderKey(a)}),pr$1(6,`span`,6),T1(7),Fr$1(),Xl$1(8,lm,1,1,`bx-icon`,7),Fr$1(),pr$1(9,`button`,3),bo(`click`,function(){return n.onNext()}),Jl$1(10,`bx-icon`,8),Fr$1()(),pr$1(11,`div`,9)(12,`div`,10),Xl$1(13,Cm,3,0,`div`,11)(14,Mm,3,3,`div`,12),Fr$1(),Xl$1(15,Om,4,1,`div`,13),Fr$1(),Xl$1(16,km,3,2,`div`,14),Fr$1()),e&2&&(br(`aria-label`,n.resolvedAriaLabel())(`aria-busy`,n.availabilityLoading()),$l$1(3),hr(`disabled`,n.previousDisabled()),br(`aria-label`,n.resolvedPreviousLabel()),$l$1(),hr(`decorative`,!0),$l$1(),br(`aria-label`,n.headerLabel()),$l$1(2),nk(n.headerLabel()),$l$1(),Ql$1(n.viewMode()!==`decades`?8:-1),$l$1(),hr(`disabled`,n.nextDisabled()),br(`aria-label`,n.resolvedNextLabel()),$l$1(),hr(`decorative`,!0),$l$1(2),br(`inert`,n.availabilityLoading()||n.availabilityError()||n.availabilityEmpty()?``:null)(`aria-hidden`,n.availabilityLoading()||n.availabilityError()||n.availabilityEmpty()?!0:null),$l$1(),Ql$1(n.viewMode()===`days`?13:14),$l$1(2),Ql$1(n.availabilityLoading()||n.availabilityError()||n.availabilityEmpty()?15:-1),$l$1(),Ql$1(n.showTodayButton()&&n.resolvedTodayLabel()?16:-1))},dependencies:[fD,ir,Ma],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.bx-calendar[_ngcontent-%COMP%] {
  --%NS%bx-calendar-range-fill: var(--%NS%bx-calendar-range-background, color-mix(in srgb, var(--%NS%bx-accent) 20%, transparent));
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  color: var(--%NS%bx-calendar-text, var(--%NS%bx-text-primary));
}
.bx-calendar-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-block-size: 2.5rem;
}
.bx-calendar-nav[_ngcontent-%COMP%], 
.bx-calendar-title[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  font: inherit;
  cursor: pointer;
}
.bx-calendar-nav[_ngcontent-%COMP%]:hover, 
.bx-calendar-title[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-primary);
}
.bx-calendar-nav[_ngcontent-%COMP%]:focus-visible, 
.bx-calendar-title[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-calendar-nav[_ngcontent-%COMP%] {
  inline-size: 2.25rem;
  block-size: 2.25rem;
  padding: 0;
  flex-shrink: 0;
}
.bx-calendar-title[_ngcontent-%COMP%] {
  flex: 1;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--%NS%bx-text-primary);
  text-align: center;
  min-inline-size: 0;
}
.bx-calendar-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-calendar-title-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-tertiary);
  flex-shrink: 0;
}
.bx-calendar-months[_ngcontent-%COMP%] {
  display: flex;
  gap: var(--%NS%bx-space-4, 1rem);
  min-inline-size: 0;
}
.bx-calendar-month[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-inline-size: 0;
}
.bx-calendar-month-caption[_ngcontent-%COMP%] {
  padding-block-end: var(--%NS%bx-space-1, 0.25rem);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--%NS%bx-text-secondary);
  text-align: center;
}
.bx-calendar-grid[_ngcontent-%COMP%] {
  inline-size: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.bx-calendar-weekday[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-1, 0.25rem);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--%NS%bx-text-tertiary);
  text-align: center;
  text-transform: uppercase;
}
.bx-calendar-week-column[_ngcontent-%COMP%], 
.bx-calendar-week-number[_ngcontent-%COMP%] {
  inline-size: 2rem;
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--%NS%bx-text-tertiary);
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.bx-calendar-cell[_ngcontent-%COMP%] {
  padding: 1px;
  text-align: center;
  vertical-align: middle;
}
.bx-calendar-day[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  inline-size: 100%;
  block-size: var(--%NS%bx-calendar-cell-size, 2.375rem);
  padding: 0;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color 120ms ease-out, color 120ms ease-out;
}
.bx-calendar-day[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-calendar-day[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  z-index: 1;
}
.bx-calendar-day.is-outside[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-tertiary);
}
.bx-calendar-day.is-weekend[_ngcontent-%COMP%]:not(.is-selected, .is-in-range) {
  color: var(--%NS%bx-text-secondary);
}
.bx-calendar-day.is-today[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-accent);
  font-weight: 700;
}
.bx-calendar-day.is-in-range[_ngcontent-%COMP%] {
  border-radius: inherit;
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font-weight: 600;
}
.bx-calendar-day.is-preview[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
  font-weight: 500;
}
.bx-calendar-day.is-selected[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent);
  border-color: var(--%NS%bx-accent);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  color: var(--%NS%bx-on-accent);
  font-weight: 600;
  box-shadow: 0 0 0 1px var(--%NS%bx-border-accent);
}
.bx-calendar-day.is-disabled[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-tertiary);
  opacity: 0.38;
  cursor: not-allowed;
  background: transparent;
}
.bx-calendar-day.has-metadata[_ngcontent-%COMP%] {
  font-weight: 600;
}
.bx-calendar-day-number[_ngcontent-%COMP%] {
  line-height: 1;
}
.bx-calendar-day-badge[_ngcontent-%COMP%] {
  font-size: 0.5625rem;
  line-height: 1;
  color: var(--%NS%bx-text-tertiary);
  overflow: hidden;
  max-inline-size: 100%;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-calendar-day-marker[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-end: 3px;
  inline-size: 4px;
  block-size: 4px;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-text-tertiary);
}
.bx-calendar-day-marker[data-tone=accent][_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent);
}
.bx-calendar-day-marker[data-tone=info][_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-info);
}
.bx-calendar-day-marker[data-tone=success][_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-success);
}
.bx-calendar-day-marker[data-tone=warn][_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-warn);
}
.bx-calendar-day-marker[data-tone=danger][_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-danger);
}
.bx-calendar-periods[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  padding-block: var(--%NS%bx-space-2, 0.5rem);
}
.bx-calendar-period[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: 2.75rem;
  padding: var(--%NS%bx-space-2, 0.5rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
}
.bx-calendar-period[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-calendar-period[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 1px;
}
.bx-calendar-period.is-selected[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent);
  border-color: var(--%NS%bx-accent);
  color: var(--%NS%bx-on-accent);
  font-weight: 600;
}
.bx-calendar-period.is-in-range[_ngcontent-%COMP%] {
  background: var(--%NS%bx-calendar-range-fill);
  color: var(--%NS%bx-text-primary);
  border-color: transparent;
  border-radius: 0;
}
.bx-calendar-period.is-range-start[_ngcontent-%COMP%] {
  border-start-start-radius: var(--%NS%bx-rounded-md, 0.5rem);
  border-end-start-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-period.is-range-end[_ngcontent-%COMP%] {
  border-start-end-radius: var(--%NS%bx-rounded-md, 0.5rem);
  border-end-end-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-period.is-outside[_ngcontent-%COMP%]:not(.is-in-range, .is-selected) {
  color: var(--%NS%bx-text-tertiary);
}
.bx-calendar-period.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-calendar-footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-block-size: 2rem;
}
.bx-calendar-today[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border: 0;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-accent);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
}
.bx-calendar-today[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-calendar-today[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-calendar-today[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-calendar-body[_ngcontent-%COMP%] {
  position: relative;
}
.bx-calendar-content[inert][_ngcontent-%COMP%] {
  opacity: 0.2;
  pointer-events: none;
}
.bx-calendar-feedback[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  text-align: center;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  overflow-y: auto;
}
.bx-calendar-status-text[_ngcontent-%COMP%] {
  overflow-wrap: anywhere;
  color: var(--%NS%bx-text-danger);
}
.bx-calendar-retry[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border: 0;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-accent);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
}
.bx-calendar-retry[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-calendar-retry[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-calendar-retry[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-calendar-retry[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-block-size: 2.25rem;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  font-weight: 500;
  font-size: 0.875rem;
}
.bx-visually-hidden[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 768px) {
  .bx-calendar-day[_ngcontent-%COMP%] {
    block-size: var(--%NS%bx-calendar-cell-size, 2.75rem);
  }
  .bx-calendar-months[_ngcontent-%COMP%] {
    flex-direction: column;
    gap: var(--%NS%bx-space-3, 0.75rem);
  }
}
@media (forced-colors: active) {
  .bx-calendar-day.is-selected[_ngcontent-%COMP%], 
   .bx-calendar-period.is-selected[_ngcontent-%COMP%] {
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
    forced-color-adjust: none;
  }
}
.bx-calendar-cell.is-in-range[_ngcontent-%COMP%] {
  background: var(--%NS%bx-calendar-range-fill);
  color: var(--%NS%bx-text-primary);
}
.bx-calendar-cell.is-in-range.is-preview[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-calendar-day.is-in-range[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: transparent;
  color: var(--%NS%bx-text-primary);
}
.bx-calendar-day.is-selected.is-in-range[_ngcontent-%COMP%] {
  border-radius: inherit;
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
.bx-calendar-day.is-preview[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  color: var(--%NS%bx-text-accent);
}
.bx-calendar-period.is-in-range[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-calendar-range-fill);
  color: var(--%NS%bx-text-primary);
}
.bx-calendar-period.is-preview[_ngcontent-%COMP%], 
.bx-calendar-period.is-preview[_ngcontent-%COMP%]:hover:not(.is-disabled) {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
  border-color: transparent;
}
.bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end), 
.bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end) {
  isolation: isolate;
  color: var(--%NS%bx-on-accent);
}
.bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)::after, 
.bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-accent);
  pointer-events: none;
}
.bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)::after {
  inset: calc(-1 * var(--%NS%bx-border-width, 1px));
}
.bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)   .bx-calendar-day[_ngcontent-%COMP%] {
  color: var(--%NS%bx-on-accent);
}
.bx-calendar-cell.is-in-range[_ngcontent-%COMP%], 
.bx-calendar-period.is-in-range[_ngcontent-%COMP%] {
  border-radius: 0;
}
.bx-calendar-cell.is-in-range.has-start-start-corner[_ngcontent-%COMP%], 
.bx-calendar-period.is-in-range.has-start-start-corner[_ngcontent-%COMP%] {
  border-start-start-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-cell.is-in-range.has-start-end-corner[_ngcontent-%COMP%], 
.bx-calendar-period.is-in-range.has-start-end-corner[_ngcontent-%COMP%] {
  border-start-end-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-cell.is-in-range.has-end-start-corner[_ngcontent-%COMP%], 
.bx-calendar-period.is-in-range.has-end-start-corner[_ngcontent-%COMP%] {
  border-end-start-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-cell.is-in-range.has-end-end-corner[_ngcontent-%COMP%], 
.bx-calendar-period.is-in-range.has-end-end-corner[_ngcontent-%COMP%] {
  border-end-end-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-day.is-in-range[_ngcontent-%COMP%]:is(.is-range-start, .is-range-end), 
.bx-calendar-day.is-today[_ngcontent-%COMP%] {
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
.bx-calendar-cell[_ngcontent-%COMP%], 
.bx-calendar-period[_ngcontent-%COMP%] {
  --%NS%bx-calendar-inline-start: 0%;
  --%NS%bx-calendar-inline-end: 100%;
  position: relative;
  --%NS%bx-calendar-concave-start-start: transparent;
}
.bx-calendar-cell.has-concave-start-start[_ngcontent-%COMP%], 
.bx-calendar-period.has-concave-start-start[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-start-start: var(--%NS%bx-calendar-range-fill);
}
.bx-calendar-cell.is-concave-start-start-preview[_ngcontent-%COMP%], 
.bx-calendar-period.is-concave-start-start-preview[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-start-start: var(--%NS%bx-accent-subtle);
}
.bx-calendar-cell[_ngcontent-%COMP%], 
.bx-calendar-period[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-start-end: transparent;
}
.bx-calendar-cell.has-concave-start-end[_ngcontent-%COMP%], 
.bx-calendar-period.has-concave-start-end[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-start-end: var(--%NS%bx-calendar-range-fill);
}
.bx-calendar-cell.is-concave-start-end-preview[_ngcontent-%COMP%], 
.bx-calendar-period.is-concave-start-end-preview[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-start-end: var(--%NS%bx-accent-subtle);
}
.bx-calendar-cell[_ngcontent-%COMP%], 
.bx-calendar-period[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-start: transparent;
}
.bx-calendar-cell.has-concave-end-start[_ngcontent-%COMP%], 
.bx-calendar-period.has-concave-end-start[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-start: var(--%NS%bx-calendar-range-fill);
}
.bx-calendar-cell.is-concave-end-start-preview[_ngcontent-%COMP%], 
.bx-calendar-period.is-concave-end-start-preview[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-start: var(--%NS%bx-accent-subtle);
}
.bx-calendar-cell[_ngcontent-%COMP%], 
.bx-calendar-period[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-end: transparent;
}
.bx-calendar-cell.has-concave-end-end[_ngcontent-%COMP%], 
.bx-calendar-period.has-concave-end-end[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-end: var(--%NS%bx-calendar-range-fill);
}
.bx-calendar-cell.is-concave-end-end-preview[_ngcontent-%COMP%], 
.bx-calendar-period.is-concave-end-end-preview[_ngcontent-%COMP%] {
  --%NS%bx-calendar-concave-end-end: var(--%NS%bx-accent-subtle);
}
.bx-calendar-cell[_ngcontent-%COMP%]:dir(rtl), 
.bx-calendar-period[_ngcontent-%COMP%]:dir(rtl) {
  --%NS%bx-calendar-inline-start: 100%;
  --%NS%bx-calendar-inline-end: 0%;
}
.bx-calendar-cell[_ngcontent-%COMP%]:is(.has-concave-start-start, .has-concave-start-end, .has-concave-end-start, .has-concave-end-end)::before, 
.bx-calendar-period[_ngcontent-%COMP%]:is(.has-concave-start-start, .has-concave-start-end, .has-concave-end-start, .has-concave-end-end)::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background-image:
    radial-gradient(
      circle at var(--%NS%bx-calendar-inline-end) 100%,
      transparent calc(var(--%NS%bx-rounded-md, 0.5rem) - 0.5px),
      var(--%NS%bx-calendar-concave-start-start) var(--%NS%bx-rounded-md, 0.5rem)),
    radial-gradient(
      circle at var(--%NS%bx-calendar-inline-start) 100%,
      transparent calc(var(--%NS%bx-rounded-md, 0.5rem) - 0.5px),
      var(--%NS%bx-calendar-concave-start-end) var(--%NS%bx-rounded-md, 0.5rem)),
    radial-gradient(
      circle at var(--%NS%bx-calendar-inline-end) 0%,
      transparent calc(var(--%NS%bx-rounded-md, 0.5rem) - 0.5px),
      var(--%NS%bx-calendar-concave-end-start) var(--%NS%bx-rounded-md, 0.5rem)),
    radial-gradient(
      circle at var(--%NS%bx-calendar-inline-start) 0%,
      transparent calc(var(--%NS%bx-rounded-md, 0.5rem) - 0.5px),
      var(--%NS%bx-calendar-concave-end-end) var(--%NS%bx-rounded-md, 0.5rem));
  background-size: var(--%NS%bx-rounded-md, 0.5rem) var(--%NS%bx-rounded-md, 0.5rem);
  background-position:
    var(--%NS%bx-calendar-inline-start) 0%,
    var(--%NS%bx-calendar-inline-end) 0%,
    var(--%NS%bx-calendar-inline-start) 100%,
    var(--%NS%bx-calendar-inline-end) 100%;
  background-repeat: no-repeat;
}
.bx-calendar-period[_ngcontent-%COMP%]:is(.has-concave-start-start, .has-concave-start-end, .has-concave-end-start, .has-concave-end-end)::before {
  inset: calc(-1 * var(--%NS%bx-border-width, 1px));
}
@media (forced-colors: active) {
  .bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview), 
   .bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview), 
   .bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end), 
   .bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end) {
    background: Highlight;
    color: HighlightText;
    forced-color-adjust: none;
  }
  .bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview)   .bx-calendar-day[_ngcontent-%COMP%], 
   .bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)   .bx-calendar-day[_ngcontent-%COMP%] {
    color: HighlightText;
  }
  .bx-calendar-cell.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)::after, 
   .bx-calendar-period.is-in-range[_ngcontent-%COMP%]:not(.is-preview):is(.is-range-start, .is-range-end)::after {
    background: Highlight;
  }
  .bx-calendar-period.is-preview[_ngcontent-%COMP%], 
   .bx-calendar-cell.is-preview[_ngcontent-%COMP%] {
    outline: 1px dashed Highlight;
    outline-offset: -1px;
  }
}
.bx-calendar-periods.is-four-columns[_ngcontent-%COMP%] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}`]})};var Nl=class i{bxOverlayContext=ne({});get useTopLayer(){return this.bxOverlayContext().useTopLayer}static ɵfac=function(e){return new(e||i)};static ɵdir=me({type:i,selectors:[[``,`bxOverlayContext`,``]],inputs:{bxOverlayContext:[1,`bxOverlayContext`]},features:[Qt([{provide:He,useExisting:At$1(()=>i)}])]})};export{nl as $,ac as A,fn as B,Xi as C,Zn as D,Yi as E,cl as F,hn as G,gn as H,dl as I,ir as J,ht as K,el as L,ar as M,bl as N,Zs as O,bt as P,mt as Q,er as R,Ws as S,Ye as T,gt as U,gl as V,hl as W,ml as X,lr as Y,mn as Z,Qs as _,Gs as a,qs as at,Vt as b,Kn as c,sl as ct,Me as d,vl as dt,oc as et,Mi as f,xl as ft,Qi as g,Qe as h,Gn as i,qn as it,al as j,aa as k,Ks as l,sr as lt,On as m,At as n,or as nt,He as o,rc as ot,Nl as p,il as q,Cl as r,pl as rt,Ji as s,rl as st,$n as t,ol as tt,Lt as u,tr as ut,Vn as v,Xn as w,Wn as x,Vo as y,fl as z};