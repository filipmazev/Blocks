import{t as j}from"./chunk-BJQ1BqZv.js";import{t as mt}from"./chunk-CeHDUO5Y.js";import{a as L,b as je,c as q,i as H,o as P,r as G,t as A$1,y as f}from"./main-LJVZLG37.js";import{D as hn$1,R as rs,T as gr,U as us,l as Ne}from"./chunk-Bk7dbfT1.js";import{E as al,K as ml,M as er,S as Ys,V as ir,X as nr,Y as nl,b as Xs,ct as vl,n as At,o as Gn$1,ut as xl,x as Yn$1,z as hn$2}from"./chunk-DxkDE0Dc.js";import{$t as Ql,An as W,Bn as Xb,Br as dt,Ca as pC,Ct as L1,Di as jk,Dn as Vk,Ga as ri,Gr as ed,Gt as Ow,H as Fr,Ha as rb,Hn as Xm,Ho as ye,Ht as Od,Ir as di,Ja as s4,Ka as rl,Ko as zM,L as F,Lt as Mw,Nr as dd,Or as ck,Ot as Lo,Pa as qs,Qa as sb,Qi as n1,Ra as rG,Sa as p1,Sr as br,Un as Xt,V as Fo,Vn as Xl,Vr as eG,Wn as YK,Wo as z,Wt as On$1,X as Gl,Xa as sG,Xn as Yy,Zi as mr,Zr as fe,_a as oe,_r as ak,_t as K1,at as IK,b as CK,bi as ik,bn as Ue,en as Qm,fn as Ta,ft as J9,gi as iG,ha as ob,ho as ur,i as $e,io as tG,jr as dG,ka as q$1,kt as Lr,mi as iA,mt as Jl,oa as nb,tn as Qt,ui as ho,vn as UM,vr as b,wo as vo,ya as ol,yn as UN,zn as Xa,zo as yK}from"./chunk-3aguDioN.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function mn(){let t=IK.flatMap(a=>{return pn(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(T=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:T,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(h=>`Fallback: ${h}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=iG.flatMap(a=>{let u=pC(a),T=di(a);return pn(T?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(h=>({id:`pair:${a}`,name:a,reference:Xa(a),companion:u,companionReference:Xa(u),category:`pairs`,group:h,kind:`pair`,scope:T?`Palette companion rule`:Object.hasOwn(Xb,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(vo).map(([a,u])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${u}px`],companion:``,companionReference:``,search:``})),o=dG.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=P.map(a=>a.value),l={spacing:Object.keys(J9),radii:Object.keys(Mw),geometry:Object.keys(eG),shadows:Object.keys(tG),layers:Object.keys(rG)};return[...t,...n,...e,...o].sort((a,u)=>{let T=i.indexOf(a.category)-i.indexOf(u.category),h=q.indexOf(a.group),J=q.indexOf(u.group),yn=(h<0?100:h)-(J<0?100:J)||a.group.localeCompare(u.group),G=l[a.category],fn=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(u.name.slice(u.name.lastIndexOf(`-`)+1)):0;return T||yn||fn||a.name.localeCompare(u.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function pn(t,n,e){if(!t)return[e];let o=Od.filter(i=>{let l=sG[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=b(q$1);browser=dt(b(Ue));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(L,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(L)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=z({token:t,factory:t.ɵfac})};var un=t=>({$implicit:t});var Cn=()=>[];var _n=(t,n)=>n.id;function hn(t,n){t&1&&ed(0,`app-readme`,28)}function vn(t,n){if(t&1&&(ur(0,`div`,29)(1,`h2`),L1(2),Lr(),ed(3,`bx-divider`,33),Lr()),t&2){let e=Fr().$implicit,o=Fr();Gl(2),ik(o.categoryTitle(e.entries[0].category)),Gl(),br(`decorative`,!0)}}function xn(t,n){if(t&1&&(ur(0,`span`,34)(1,`span`),L1(2),Lr()()),t&2){let e=n.$implicit;Gl(2),ik(e)}}function kn(t,n){if(t&1&&ed(0,`bx-tag`,35),t&2){let e=n.$implicit;br(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function Tn(t,n){if(t&1&&Xm(0,kn,1,3,`bx-tag`,35,n1),t&2){let e=Fr().$implicit,o=Fr();Qm(o.groupTags(e))}}function Sn(t,n){if(t&1&&(ur(0,`div`,37),qs(1,38),Lr()),t&2){let e=n.$implicit;Fr(3);let o=p1(34);Gl(),br(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,sb(2,un,e))}}function wn(t,n){if(t&1&&(ur(0,`div`,36),Xm(1,Sn,2,4,`div`,37,_n),Lr()),t&2){let e=Fr().$implicit;Xt(`color-grid`,e.entries[0].kind===`color`),mr(`aria-label`,`Tokens in `+e.label),Gl(),Qm(e.entries)}}function On(t,n){if(t&1&&qs(0,38),t&2){let e=n.$implicit;Fr(3);let o=p1(34);br(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,sb(2,un,e))}}function Mn(t,n){if(t&1){let e=ob();ur(0,`button`,43),ho(`click`,function(){ol(e);let i=Fr(2).$implicit,l=Fr();return rl(l.renderMore(i))}),L1(1),Lr()}if(t&2){let e=Fr(2).$implicit;Gl(),nb(`Show more `,e.label,` tokens`)}}function En(t,n){if(t&1){let e=ob();ur(0,`div`,39),ho(`scrollEnd`,function(){ol(e);let i=Fr().$implicit,l=Fr();return rl(l.renderMore(i))}),ur(1,`bx-virtual-collection`,40,8),Xl(3,On,1,4,`ng-template`,41),Lr(),Ql(4,Mn,2,1,`button`,42),Lr()}if(t&2){let e=p1(2),o=Fr().$implicit,i=Fr(),l=p1(3);br(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),Gl(),br(`items`,i.visibleEntries().get(o.id)??K1(12,Cn))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),mr(`aria-label`,`Tokens in `+o.label),Gl(2),br(`bxVirtualItem`,e),Gl(),Jl((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Pn(t,n){if(t&1){let e=ob();Ql(0,vn,4,2,`div`,29),ur(1,`bx-accordion-item`,30),ho(`expandedChange`,function(i){let l=ol(e).$implicit,p=Fr();return rl(p.toggleGroup(l.id,i))}),Xl(2,xn,3,1,`ng-template`,null,6,iA)(4,Tn,2,0,`ng-template`,null,7,iA),Ql(6,wn,3,3,`div`,31)(7,En,5,13,`div`,32),Lr()}if(t&2){let e=n.$implicit,o=n.$index,i=p1(3),l=p1(5),p=Fr();Jl(o===0||p.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),Gl(),br(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,p.isExpanded(e)),Gl(5),Jl(p.isExpanded(e)&&e.entries.length<=p.directGroupLimit?6:p.isExpanded(e)?7:-1)}}function Nn(t,n){t&1&&(ur(0,`bx-card`,26)(1,`h2`),L1(2,`No tokens found`),Lr(),ur(3,`p`),L1(4,`Try fewer words or clear the category filter to show all tokens.`),Lr()()),t&2&&br(`surfaceEffects`,!1)}function In(t,n){if(t&1&&(ur(0,`span`,44),L1(1),Lr()),t&2){let e=n.$implicit;br(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),Gl(),ik(e.resolvedStr)}}function Bn(t,n){if(t&1){let e=ob();ur(0,`bx-menu-item`,54),ho(`action`,function(){ol(e);let i=Fr().$implicit,l=Fr(2).$implicit,p=Fr();return rl(p.copy(l,i))}),Lr()}if(t&2){let e=Fr().$implicit,o=Fr(2).$implicit,i=Fr();br(`label`,i.copyLabel(o,e))}}function Rn(t,n){if(t&1&&Ql(0,Bn,1,1,`bx-menu-item`,53),t&2){let e=n.$implicit,o=Fr(2).$implicit,i=Fr();Jl(i.canCopy(o,e)?0:-1)}}function $n(t,n){if(t&1&&(ur(0,`bx-menu`),Xm(1,Rn,1,1,null,null,n1),Lr()),t&2){let e=Fr(2);Gl(),Qm(e.copyFormats)}}function An(t,n){if(t&1&&ed(0,`div`,55),t&2){let e=Fr().$implicit;On$1(`background-color`,e.reference)}}function Fn(t,n){if(t&1&&(ur(0,`div`,47),ed(1,`span`)(2,`span`),Lr()),t&2){let e=Fr().$implicit;Gl(),On$1(`background-color`,e.reference),Gl(),On$1(`background-color`,e.companionReference)}}function Vn(t,n){if(t&1&&(ur(0,`div`,48),ed(1,`span`),Lr()),t&2){let e=Fr().$implicit;Gl(),On$1(`border-radius`,e.reference)}}function Ln(t,n){if(t&1&&(ur(0,`div`,49),ed(1,`span`),Lr()),t&2){let e=Fr().$implicit;Gl(),On$1(`box-shadow`,e.reference)}}function Dn(t,n){if(t&1&&(ur(0,`div`,50),ed(1,`span`),Lr()),t&2){let e=Fr().$implicit;Gl(),On$1(`inline-size`,e.reference)}}function zn(t,n){if(t&1&&(ur(0,`code`,52),L1(1),Lr()),t&2){let e=Fr().$implicit,o=Fr();Gl(),ik(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function Gn(t,n){if(t&1&&(ur(0,`code`,57),L1(1),Lr()),t&2){let e=Fr(2).$implicit;Gl(),nb(`↔ `,e.companion)}}function jn(t,n){if(t&1&&(ur(0,`pre`,58),ed(1,`code`,61),Lr()),t&2){let e=Fr(2).$implicit;Gl(),br(`appCodeHighlight`,e.reference)}}function Hn(t,n){if(t&1&&(ur(0,`code`,59),L1(1),Lr()),t&2){let e=Fr(2).$implicit;Gl(),ik(e.reference)}}function Wn(t,n){if(t&1&&(ur(0,`code`,59),L1(1),Lr()),t&2){let e=Fr(2).$implicit;Gl(),ik(e.companionReference)}}function Kn(t,n){if(t&1&&(ur(0,`code`,60),L1(1),Lr()),t&2){let e=Fr(2).$implicit,o=Fr();Gl(),ik(o.liveValues()[e.name])}}function Un(t,n){if(t&1&&(ur(0,`code`),L1(1),Lr()),t&2){let e=n.$implicit;Gl(),ik(e)}}function Yn(t,n){if(t&1&&(ur(0,`bx-collapsible`,63),ho(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),Xm(1,Un,2,1,`code`,null,n1),Lr()),t&2){let e=Fr(3).$implicit;br(`headingLevel`,5),Gl(),Qm(e.defaults)}}function qn(t,n){if(t&1&&(ur(0,`code`,60),L1(1),Lr()),t&2){let e=Fr(3).$implicit;Gl(),ik(e.defaults[0])}}function Qn(t,n){if(t&1&&Ql(0,Yn,3,1,`bx-collapsible`,62)(1,qn,2,1,`code`,60),t&2){let e=Fr(2).$implicit;Jl(e.defaults.length>1?0:1)}}function Xn(t,n){if(t&1&&(ur(0,`p`,56),L1(1),Lr(),Ql(2,Gn,2,1,`code`,57),Ql(3,jn,2,1,`pre`,58)(4,Hn,2,1,`code`,59),Ql(5,Wn,2,1,`code`,59),Ql(6,Kn,2,1,`code`,60)(7,Qn,2,1)),t&2){let e=Fr().$implicit,o=Fr();Gl(),ik(e.scope),Gl(),Jl(e.companion?2:-1),Gl(),Jl(e.kind===`breakpoint`?3:4),Gl(2),Jl(e.companionReference?5:-1),Gl(),Jl(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function Zn(t,n){if(t&1&&(ur(0,`bx-card`,45),Xl(1,$n,3,0,`ng-template`,null,9,iA),Ql(3,An,1,2,`div`,46)(4,Fn,3,4,`div`,47)(5,Vn,2,2,`div`,48)(6,Ln,2,2,`div`,49)(7,Dn,2,2,`div`,50),ur(8,`div`,51)(9,`h4`)(10,`code`),L1(11),Lr()(),Ql(12,zn,2,1,`code`,52)(13,Xn,8,5),Lr()()),t&2){let e,o=n.$implicit,i=p1(2),l=Fr();br(`ariaDescribedBy`,l.copyHelpId)(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),mr(`data-token`,o.id),Gl(3),Jl((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),Gl(8),ik(o.name),Gl(),Jl(o.kind===`color`?12:13)}}var gn=class t{bxA11yService=b(Fo);themeStudioService=b(je);clipboard=b(gr);tokenCatalogPreferencesService=b(A);nativeElement=b(ye).nativeElement;themingService=b(ri);entries=mn();themeNames=new Set(Ow);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=IK.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=F(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=F(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=s4(xl);copyHelpId=`token-copy-help-${YK()}`;entryKey=n=>n.id;directGroupLimit=16;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:240};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:240};copyFormats=H;variableCount=IK.length;searchTerm=W(``);copyStatus=W(``);themeOnly=W(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=W([]);liveValues=W({});expansionOverrides=W(/* @__PURE__ */ new Map);categories=F(()=>P.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=F(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(p=>/#|rgba?\(/.test(p))?this.colorSearch():void 0;return this.entries.filter(p=>{if(o&&!this.themeNames.has(p.name)||e.length&&!e.includes(p.category))return!1;if(!n.length||n.every(h=>p.search.includes(h)))return!0;let a=p.reference.startsWith(`var(`)?p.reference.slice(4,-1):p.name,u=p.companionReference.slice(4,-1),T=`${p.search} ${i?.get(a)??``} ${i?.get(u)??``} ${l?.get(a)??``} ${l?.get(u)??``}`;return n.every(h=>T.includes(h))})});groups=F(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=dd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=F(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=F(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=F(()=>{let n={},o=[...this.groups().flatMap(i=>i.entries.length<=this.directGroupLimit&&this.isExpanded(i)?i.entries:[]),...this.viewports().flatMap(i=>i.renderedItems())];for(let i of o)for(let l of[i.reference,i.companionReference]){if(!l.startsWith(`var(`))continue;let p=l.slice(4,-1),a=this.resolveColor(p);a&&(n[p]=a)}return n});filters=oe({});embedded=oe(!1);filtersChange=jk();filtersApplied=!1;colorContext=null;constructor(){$e(()=>{let n=this.filters();fe(()=>this.applyFilters(n))}),Vk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(p=>{let a=p.startsWith(`var(`)?p.slice(4,-1):p;return e===`variable`?p:e===`name`?a:this.colors()[a]?.[e]});if(i.some(p=>p===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:G[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map),this.emitFilters()}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e))),this.emitFilters()}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}applyFilters(n){let e=n.themeOnly??this.tokenCatalogPreferencesService.initialThemeOnly,o=n.categories??[],i=this.themeOnly()!==e,l=this.searchTerm()!==(n.search??``);this.themeOnly.set(e),this.searchTerm.set(n.search??``),this.selectedCategories.set([...new Set(o)].filter(p=>P.some(a=>a.value===p)&&(!e||this.themeCategories.has(p)))),!this.filtersApplied||i?this.expansionOverrides.set(new Map(e?this.groups().map(p=>[p.id,!0]):[])):l&&this.expansionOverrides.set(/* @__PURE__ */ new Map),this.filtersApplied=!0}emitFilters(){this.filtersChange.emit({search:this.searchTerm(),categories:this.selectedCategories(),themeOnly:this.themeOnly()})}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=Lo({type:t,selectors:[[`app-token-browser`]],viewQuery:function(e,o){e&1&&Yy(o.viewports,xl,5),e&2&&rb()},hostVars:2,hostBindings:function(e,o){e&2&&Xt(`embedded`,o.embedded())},inputs:{filters:[1,`filters`],embedded:[1,`embedded`]},outputs:{filtersChange:`filtersChange`},features:[Qt([A])],decls:35,vars:25,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`tokenCard`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[1,`catalog-note`,3,`id`],[`role`,`status`,1,`copy-status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/shared/token-browser/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`role`,`list`,1,`token-grid`,3,`color-grid`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`role`,`list`,1,`token-grid`],[`role`,`listitem`,1,`token-grid-item`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,1,`token-card`,3,`ariaDescribedBy`,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`appCodeHighlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`]],template:function(e,o){if(e&1&&(ur(0,`div`,10,0)(2,`div`,11,1)(4,`bx-page-container`,12)(5,`bx-page-header`,13),ed(6,`bx-collapsible`,14),Xl(7,hn,1,0,`ng-template`,null,2,iA),ur(9,`bx-slide-toggle`,15),ho(`checkedChange`,function(l){return o.updateThemeOnly(l)}),Lr(),ur(10,`div`,16)(11,`p`,17),L1(12),Lr(),ur(13,`p`),L1(14),Lr()(),ur(15,`p`,18),L1(16,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),Lr(),ur(17,`p`,19),L1(18),Lr()(),ur(19,`div`,20)(20,`bx-search-input`,21),zM(),ho(`ngModelChange`,function(l){return o.updateSearch(l)}),Lr(),ur(21,`bx-multi-select`,22),zM(),ho(`ngModelChange`,function(l){return o.updateCategories(l)}),Lr(),ur(22,`button`,23),ho(`click`,function(){return o.collapseAll()}),L1(23,`Collapse all`),Lr()(),ur(24,`div`,24,3)(26,`bx-accordion`,25),Xm(27,Pn,8,7,null,null,_n,!1,Nn,5,1,`bx-card`,26),Lr()()()(),ed(30,`app-scroll-to-top`,27),Lr(),Xl(31,In,2,2,`ng-template`,null,4,iA)(33,Zn,14,9,`ng-template`,null,5,iA)),e&2){let i=p1(3),l=p1(8),p=p1(25),a=p1(32);Gl(4),br(`size`,o.embedded()?`full`:`xl`)(`showBreadcrumbs`,!o.embedded())(`autoResolveTitlesFromNavigation`,!o.embedded()),Gl(),br(`autoResolveTitlesFromNavigation`,!o.embedded()),Gl(),br(`headingLevel`,2)(`contentTemplate`,l),Gl(3),br(`checked`,o.themeOnly()),Gl(3),ck(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),Gl(2),ak(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),Gl(),br(`id`,o.copyHelpId),Gl(3),ik(o.copyStatus()),Gl(2),br(`ngModel`,o.searchTerm()),UM(),Gl(),br(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),UM(),Gl(),br(`disabled`,!o.groups().length),Gl(4),br(`multiple`,!0),Gl(),Qm(o.groups()),Gl(3),br(`container`,i)(`boundary`,p)}},dependencies:[ml,hn$2,CK,yK,UN,Ta,Ne,us,hn$1,rs,Ys,al,nl,Gn$1,A$1,mt,xl,Yn$1,j,vl,er,ir,nr,Xs,At],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  min-block-size: 0;
  block-size: 100%;
}
.catalog-filters[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--%NS%bx-space-3, 0.75rem);
  align-items: end;
}
.catalog-filters[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  align-self: stretch;
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
}
.theme-filter[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
bx-search-input[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.catalog-summary[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-4, 1rem);
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.catalog-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
.catalog-note[_ngcontent-%COMP%], 
.copy-status[_ngcontent-%COMP%], 
.token-scope[_ngcontent-%COMP%], 
.token-value[_ngcontent-%COMP%], 
.token-color-value[_ngcontent-%COMP%], 
.companion[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.8125rem;
}
.catalog-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.copy-status[_ngcontent-%COMP%] {
  min-block-size: 1.5em;
  margin-block: var(--%NS%bx-space-2, 0.5rem);
  overflow-wrap: anywhere;
}
.catalog-groups[_ngcontent-%COMP%] {
  --%NS%bx-accordion-gap: var(--%NS%bx-space-3, 0.75rem);
  --%NS%bx-collapsible-content-padding: var(--%NS%bx-space-3, 0.75rem);
  --%NS%bx-glass-environment-sampling: none;
}
.group-heading[_ngcontent-%COMP%] {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.catalog-category-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
  margin-block: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-space-2, 0.5rem);
}
.catalog-category-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  min-inline-size: 0;
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 1.125rem;
  overflow-wrap: anywhere;
}
.catalog-category-heading[_ngcontent-%COMP%]   bx-divider[_ngcontent-%COMP%] {
  --%NS%bx-divider-margin: 0;
  flex: 1 1 0;
}
.token-card[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-4, 1rem);
  --%NS%bx-card-radius: var(--%NS%bx-rounded-md, 0.5rem);
  --%NS%bx-card-background: var(--%NS%bx-bg-canvas);
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.token-card[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.token-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.token-grid.color-grid[_ngcontent-%COMP%] {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
}
.token-grid-item[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}
.token-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
  block-size: 100%;
  overflow-wrap: anywhere;
}
.token-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], 
.token-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.token-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  line-height: 1.4;
}
.token-reference[_ngcontent-%COMP%], 
.token-metadata[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  display: block;
  font-size: 0.75rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.token-metadata[_ngcontent-%COMP%] {
  --%NS%bx-collapsible-padding: var(--%NS%bx-space-2, 0.5rem);
  --%NS%bx-collapsible-content-padding: var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.8125rem;
  -webkit-user-select: text;
  user-select: text;
  -webkit-touch-callout: default;
}
.token-metadata[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
}
.token-code[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.token-swatch[_ngcontent-%COMP%], 
.pair-preview[_ngcontent-%COMP%] {
  block-size: var(--%NS%bx-space-10, 2.5rem);
  border-block-end: 1px solid var(--%NS%bx-border-default);
}
.pair-preview[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.shape-preview[_ngcontent-%COMP%], 
.space-preview[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  min-block-size: 10rem;
  padding: var(--%NS%bx-space-6, 1.5rem);
  border-block-end: 1px solid var(--%NS%bx-border-default);
  background: var(--%NS%bx-bg-surface-alt);
}
.shape-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  inline-size: min(100%, 10rem);
  block-size: 8rem;
  border: 1px solid var(--%NS%bx-border-brand);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-element);
}
.shadow-preview[_ngcontent-%COMP%] {
  min-block-size: 12rem;
  background: var(--%NS%bx-color-neutral-200);
}
.shadow-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  block-size: var(--%NS%bx-space-12, 3rem);
  border-color: var(--%NS%bx-color-neutral-300);
  background: var(--%NS%bx-color-neutral-50);
}
.space-preview[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-space-12, 3rem);
  justify-content: start;
  padding-inline: var(--%NS%bx-space-3, 0.75rem);
}
.space-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  block-size: var(--%NS%bx-space-4, 1rem);
  max-inline-size: 100%;
  border-inline-start: 1px solid var(--%NS%bx-border-brand);
  background: var(--%NS%bx-primary);
}
.copy-button[_ngcontent-%COMP%] {
  align-self: start;
  min-block-size: 2rem;
  margin-block-start: auto;
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.75rem;
}
.empty-results[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-4, 1rem);
  text-align: center;
}
.catalog-documentation[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-6, 1.5rem);
}
.token-chunk[_ngcontent-%COMP%] {
  display: block;
  min-inline-size: 0;
  overflow-anchor: auto;
}
.token-chunk[_ngcontent-%COMP%]    + .token-chunk[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.token-chunk[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: var(--%NS%bx-space-1, 0.25rem);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
}
@media (min-width: 640px) {
  .catalog-filters[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}
@media (min-width: 1024px) {
  .catalog-filters[_ngcontent-%COMP%] {
    grid-template-columns: minmax(12rem, 1fr) minmax(12rem, 22rem) auto;
  }
  .theme-filter[_ngcontent-%COMP%] {
    grid-column: 1/-1;
  }
  bx-search-input[_ngcontent-%COMP%] {
    grid-column: auto;
  }
}
@media (forced-colors: active) {
  .token-swatch[_ngcontent-%COMP%], 
   .pair-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
   .shape-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
   .space-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    forced-color-adjust: none;
  }
}
.token-region[_ngcontent-%COMP%] {
  position: relative;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  outline: none;
}
.token-scroll[_ngcontent-%COMP%] {
  block-size: 100%;
  overflow: auto;
  overflow-anchor: none;
  overscroll-behavior: contain;
  outline: none;
}
.category-option-label[_ngcontent-%COMP%] {
  flex: 1;
  text-align: start;
}
.embedded[_nghost-%COMP%] {
  --%NS%bx-container-padding: 0px;
}
.embedded[_nghost-%COMP%]   .catalog-toolbar[_ngcontent-%COMP%]   :is(bx-search-input[_ngcontent-%COMP%], bx-multi-select[_ngcontent-%COMP%], button[_ngcontent-%COMP%]) {
  --%NS%bx-refraction-treatment: local;
  --%NS%bx-refraction-reflection-opacity: 0;
  --%NS%bx-refraction-dispersion: 0;
}`]})};export{gn as t};