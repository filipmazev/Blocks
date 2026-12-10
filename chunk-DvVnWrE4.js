import{t as F}from"./chunk-Dn_KS56Z.js";import{E as je,T as f,t as S}from"./main-UGAC7E2K.js";import{t as mt}from"./chunk-P4pitgWj.js";import{B as rs,U as ts,o as Me,v as cr,z as pn$1}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{D as Zn,E as Zi,O as Zs,P as bn$1,R as el,T as Yi,W as hl,dt as vl,g as Qi,n as At,q as il,rt as pl,u as Ks,x as Wn}from"./chunk-CKcB48DR.js";import{$n as Xl,Aa as q,Ai as ik,Bi as jr,Fi as jM,I as G9,J as Gy,Jr as dt,Ka as s1,Lo as ye,Mt as LN,N as Fk,Nn as V,Nr as bo,Oa as pr,On as Ue,Or as ai,Qa as sk,Qn as XT,Qt as Oo,Rn as W9,Rr as cd,Rt as Mw,Tt as Kl,Ut as Nh,Vr as cr$1,Xr as eG,Yi as lK,ao as tb,ca as nG,ci as fK,dr as Ym,ei as eb,fa as nk,fi as gK,fn as Rd,ht as Jm,ir as Y9,ja as q1,jo as xa,jr as b,jt as LM,kn as Ul,ln as Ql,lo as tl,lr as Yb,lt as J1,m as B,ni as ei,pr as Z9,qn as X9,ri as el$1,tn as Pr,ui as fo,un as Qq,ut as J9,vn as T1,vo as ur,vr as Zl,wi as iC,wn as U$1,xr as Zt,yr as Zm,zi as jo}from"./chunk-BaxAIo72.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var U=`blocks.token-catalog.theme-only.v1`;var z=[{value:`colors`,label:`Colors`},{value:`pairs`,label:`Color pairs`},{value:`spacing`,label:`Spacing`},{value:`radii`,label:`Corner radii`},{value:`geometry`,label:`Geometry and shape`},{value:`shadows`,label:`Shadows`},{value:`borders`,label:`Border geometry`},{value:`layers`,label:`Stacking layers`},{value:`effects`,label:`Glass and effects`},{value:`components`,label:`Component variables`},{value:`other`,label:`Accessibility and other variables`},{value:`breakpoints`,label:`Sass breakpoints`},{value:`utilities`,label:`Utility classes`}];var Y=[`Backgrounds and surfaces`,`Primary and brand`,`Accent`,`Text`,`Borders`,`Danger`,`Warning`,`Information`,`Success`,`Scrollbars`];var Je=[`variable`,`name`,`hex`,`rgb`,`rgba`];var en={variable:`Copy CSS variable`,name:`Copy token name`,hex:`Copy HEX code`,rgb:`Copy RGB`,rgba:`Copy RGBA`};function tn(){let t=gK.flatMap(a=>{return nn(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(S=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:S,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(f=>`Fallback: ${f}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=eG.flatMap(a=>{let u=iC(a),S=ai(a);return nn(S?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(f=>({id:`pair:${a}`,name:a,reference:Nh(a),companion:u,companionReference:Nh(u),category:`pairs`,group:f,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(Yb,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(bo).map(([a,u])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${u}px`],companion:``,companionReference:``,search:``})),o=nG.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=z.map(a=>a.value),l={spacing:Object.keys(G9),radii:Object.keys(W9),geometry:Object.keys(Y9),shadows:Object.keys(Z9),layers:Object.keys(X9)};return[...t,...n,...e,...o].sort((a,u)=>{let S=i.indexOf(a.category)-i.indexOf(u.category),f=Y.indexOf(a.group),q=Y.indexOf(u.group),an=(f<0?100:f)-(q<0?100:q)||a.group.localeCompare(u.group),G=l[a.category],rn=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(u.name.slice(u.name.lastIndexOf(`-`)+1)):0;return S||an||rn||a.name.localeCompare(u.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function nn(t,n,e){if(!t)return[e];let o=Rd.filter(i=>{let l=J9[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=b(V);browser=dt(b(Ue));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(U,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(U)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=B({token:t,factory:t.ɵfac})};var cn=()=>[];var sn=(t,n)=>n.id;function pn(t,n){t&1&&Ql(0,`app-readme`,26)}function dn(t,n){if(t&1&&(cr$1(0,`div`,27)(1,`h2`),T1(2),jr(),Ql(3,`bx-divider`,30),jr()),t&2){let e=Pr().$implicit,o=Pr();Ul(2),nk(o.categoryTitle(e.entries[0].category)),Ul(),pr(`decorative`,!0)}}function mn(t,n){if(t&1&&(cr$1(0,`span`,31)(1,`span`),T1(2),jr()()),t&2){let e=n.$implicit;Ul(2),nk(e)}}function gn(t,n){if(t&1&&Ql(0,`bx-tag`,32),t&2){let e=n.$implicit;pr(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function un(t,n){if(t&1&&Ym(0,gn,1,3,`bx-tag`,32,XT),t&2){let e=Pr().$implicit,o=Pr();Zm(o.groupTags(e))}}function _n(t,n){if(t&1){let e=Jm();cr$1(0,`bx-menu-item`,46),fo(`action`,function(){el$1(e);let i=Pr().$implicit,l=Pr(2).$implicit,d=Pr(3);return tl(d.copy(l,i))}),jr()}if(t&2){let e=Pr().$implicit,o=Pr(2).$implicit,i=Pr(3);pr(`label`,i.copyLabel(o,e))}}function yn(t,n){if(t&1&&Kl(0,_n,1,1,`bx-menu-item`,45),t&2){let e=n.$implicit,o=Pr(2).$implicit,i=Pr(3);Xl(i.canCopy(o,e)?0:-1)}}function Cn(t,n){if(t&1&&(cr$1(0,`bx-menu`),Ym(1,yn,1,1,null,null,XT),jr()),t&2){let e=Pr(4);Ul(),Zm(e.copyFormats)}}function bn(t,n){if(t&1&&Ql(0,`div`,47),t&2){let e=Pr().$implicit;xa(`background-color`,e.reference)}}function fn(t,n){if(t&1&&(cr$1(0,`div`,39),Ql(1,`span`)(2,`span`),jr()),t&2){let e=Pr().$implicit;Ul(),xa(`background-color`,e.reference),Ul(),xa(`background-color`,e.companionReference)}}function hn(t,n){if(t&1&&(cr$1(0,`div`,40),Ql(1,`span`),jr()),t&2){let e=Pr().$implicit;Ul(),xa(`border-radius`,e.reference)}}function vn(t,n){if(t&1&&(cr$1(0,`div`,41),Ql(1,`span`),jr()),t&2){let e=Pr().$implicit;Ul(),xa(`box-shadow`,e.reference)}}function xn(t,n){if(t&1&&(cr$1(0,`div`,42),Ql(1,`span`),jr()),t&2){let e=Pr().$implicit;Ul(),xa(`inline-size`,e.reference)}}function kn(t,n){if(t&1&&(cr$1(0,`code`,44),T1(1),jr()),t&2){let e=Pr().$implicit,o=Pr(3);Ul(),nk(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function Sn(t,n){if(t&1&&(cr$1(0,`code`,49),T1(1),jr()),t&2){let e=Pr(2).$implicit;Ul(),tb(`↔ `,e.companion)}}function Tn(t,n){if(t&1&&(cr$1(0,`pre`,50),Ql(1,`code`,53),jr()),t&2){let e=Pr(2).$implicit;Ul(),pr(`appCodeHighlight`,e.reference)}}function On(t,n){if(t&1&&(cr$1(0,`code`,51),T1(1),jr()),t&2){let e=Pr(2).$implicit;Ul(),nk(e.reference)}}function Mn(t,n){if(t&1&&(cr$1(0,`code`,51),T1(1),jr()),t&2){let e=Pr(2).$implicit;Ul(),nk(e.companionReference)}}function En(t,n){if(t&1&&(cr$1(0,`code`,52),T1(1),jr()),t&2){let e=Pr(2).$implicit,o=Pr(3);Ul(),nk(o.liveValues()[e.name])}}function wn(t,n){if(t&1&&(cr$1(0,`code`),T1(1),jr()),t&2){let e=n.$implicit;Ul(),nk(e)}}function Pn(t,n){if(t&1&&(cr$1(0,`bx-collapsible`,55),fo(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),Ym(1,wn,2,1,`code`,null,XT),jr()),t&2){let e=Pr(3).$implicit;pr(`headingLevel`,5),Ul(),Zm(e.defaults)}}function Nn(t,n){if(t&1&&(cr$1(0,`code`,52),T1(1),jr()),t&2){let e=Pr(3).$implicit;Ul(),nk(e.defaults[0])}}function In(t,n){if(t&1&&Kl(0,Pn,3,1,`bx-collapsible`,54)(1,Nn,2,1,`code`,52),t&2){let e=Pr(2).$implicit;Xl(e.defaults.length>1?0:1)}}function Rn(t,n){if(t&1&&(cr$1(0,`p`,48),T1(1),jr(),Kl(2,Sn,2,1,`code`,49),Kl(3,Tn,2,1,`pre`,50)(4,On,2,1,`code`,51),Kl(5,Mn,2,1,`code`,51),Kl(6,En,2,1,`code`,52)(7,In,2,1)),t&2){let e=Pr().$implicit,o=Pr(3);Ul(),nk(e.scope),Ul(),Xl(e.companion?2:-1),Ul(),Xl(e.kind===`breakpoint`?3:4),Ul(2),Xl(e.companionReference?5:-1),Ul(),Xl(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function $n(t,n){if(t&1&&(cr$1(0,`bx-card`,37),Zl(1,Cn,3,0,`ng-template`,null,8,J1),Kl(3,bn,1,2,`div`,38)(4,fn,3,4,`div`,39)(5,hn,2,2,`div`,40)(6,vn,2,2,`div`,41)(7,xn,2,2,`div`,42),cr$1(8,`div`,43)(9,`h4`)(10,`code`),T1(11),jr()(),Kl(12,kn,2,1,`code`,44)(13,Rn,8,5),jr()()),t&2){let e,o=n.$implicit,i=s1(2);pr(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),ur(`data-token`,o.id),Ul(3),Xl((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),Ul(8),nk(o.name),Ul(),Xl(o.kind===`color`?12:13)}}function An(t,n){if(t&1){let e=Jm();cr$1(0,`button`,56),fo(`click`,function(){el$1(e);let i=Pr(2).$implicit,l=Pr();return tl(l.renderMore(i))}),T1(1),jr()}if(t&2){let e=Pr(2).$implicit;Ul(),tb(`Show more `,e.label,` tokens`)}}function Fn(t,n){if(t&1){let e=Jm();cr$1(0,`div`,33),fo(`scrollEnd`,function(){el$1(e);let i=Pr().$implicit,l=Pr();return tl(l.renderMore(i))}),cr$1(1,`bx-virtual-collection`,34,7),Zl(3,$n,14,8,`ng-template`,35),jr(),Kl(4,An,2,1,`button`,36),jr()}if(t&2){let e=s1(2),o=Pr().$implicit,i=Pr(),l=s1(3);pr(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),Ul(),pr(`items`,i.visibleEntries().get(o.id)??q1(12,cn))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),ur(`aria-label`,`Tokens in `+o.label),Ul(2),pr(`bxVirtualItem`,e),Ul(),Xl((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Ln(t,n){if(t&1){let e=Jm();Kl(0,dn,4,2,`div`,27),cr$1(1,`bx-accordion-item`,28),fo(`expandedChange`,function(i){let l=el$1(e).$implicit,d=Pr();return tl(d.toggleGroup(l.id,i))}),Zl(2,mn,3,1,`ng-template`,null,5,J1)(4,un,2,0,`ng-template`,null,6,J1),Kl(6,Fn,5,13,`div`,29),jr()}if(t&2){let e=n.$implicit,o=n.$index,i=s1(3),l=s1(5),d=Pr();Xl(o===0||d.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),Ul(),pr(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,d.isExpanded(e)),Ul(5),Xl(d.isExpanded(e)?6:-1)}}function Vn(t,n){t&1&&(cr$1(0,`bx-card`,24)(1,`h2`),T1(2,`No tokens found`),jr(),cr$1(3,`p`),T1(4,`Try fewer words or clear the category filter to show all tokens.`),jr()()),t&2&&pr(`surfaceEffects`,!1)}function Dn(t,n){if(t&1&&(cr$1(0,`span`,57),T1(1),jr()),t&2){let e=n.$implicit;pr(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),Ul(),nk(e.resolvedStr)}}var on=class t{bxA11yService=b(jo);themeStudioService=b(je);clipboard=b(cr);tokenCatalogPreferencesService=b(A);nativeElement=b(ye).nativeElement;themingService=b(ei);entries=tn();themeNames=new Set(Mw);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=gK.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=U$1(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=U$1(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=Qq(vl);entryKey=n=>n.id;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:800};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:800};copyFormats=Je;variableCount=gK.length;searchTerm=q(``);copyStatus=q(``);themeOnly=q(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=q([]);liveValues=q({});expansionOverrides=q(/* @__PURE__ */ new Map);categories=U$1(()=>z.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=U$1(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(d=>/#|rgba?\(/.test(d))?this.colorSearch():void 0;return this.entries.filter(d=>{if(o&&!this.themeNames.has(d.name)||e.length&&!e.includes(d.category))return!1;if(!n.length||n.every(f=>d.search.includes(f)))return!0;let a=d.reference.startsWith(`var(`)?d.reference.slice(4,-1):d.name,u=d.companionReference.slice(4,-1),S=`${d.search} ${i?.get(a)??``} ${i?.get(u)??``} ${l?.get(a)??``} ${l?.get(u)??``}`;return n.every(f=>S.includes(f))})});groups=U$1(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=cd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=U$1(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=U$1(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=U$1(()=>{let n={};for(let e of this.viewports())for(let o of e.renderedItems())for(let i of[o.reference,o.companionReference]){if(!i.startsWith(`var(`))continue;let l=i.slice(4,-1),d=this.resolveColor(l);d&&(n[l]=d)}return n});colorContext=null;constructor(){this.themeOnly()&&this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!0]))),Fk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(d=>{let a=d.startsWith(`var(`)?d.slice(4,-1):d;return e===`variable`?d:e===`name`?a:this.colors()[a]?.[e]});if(i.some(d=>d===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:en[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map)}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e)))}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=Oo({type:t,selectors:[[`app-token-catalog`]],viewQuery:function(e,o){e&1&&Gy(o.viewports,vl,5),e&2&&eb()},features:[Zt([A])],decls:33,vars:20,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[`id`,`token-copy-help`,1,`catalog-note`],[`role`,`status`,1,`copy-status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/screens/token-catalog/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,`ariaDescribedBy`,`token-copy-help`,1,`token-card`,3,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`appCodeHighlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`]],template:function(e,o){if(e&1&&(cr$1(0,`div`,9,0)(2,`div`,10,1)(4,`bx-page-container`)(5,`bx-page-header`,11),Ql(6,`bx-collapsible`,12),Zl(7,pn,1,0,`ng-template`,null,2,J1),cr$1(9,`bx-slide-toggle`,13),fo(`checkedChange`,function(l){return o.updateThemeOnly(l)}),jr(),cr$1(10,`div`,14)(11,`p`,15),T1(12),jr(),cr$1(13,`p`),T1(14),jr()(),cr$1(15,`p`,16),T1(16,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),jr(),cr$1(17,`p`,17),T1(18),jr()(),cr$1(19,`div`,18)(20,`bx-search-input`,19),jM(),fo(`ngModelChange`,function(l){return o.updateSearch(l)}),jr(),cr$1(21,`bx-multi-select`,20),jM(),fo(`ngModelChange`,function(l){return o.updateCategories(l)}),jr(),cr$1(22,`button`,21),fo(`click`,function(){return o.collapseAll()}),T1(23,`Collapse all`),jr()(),cr$1(24,`div`,22,3)(26,`bx-accordion`,23),Ym(27,Ln,7,7,null,null,sn,!1,Vn,5,1,`bx-card`,24),jr()()()(),Ql(30,`app-scroll-to-top`,25),jr(),Zl(31,Dn,2,2,`ng-template`,null,4,J1)),e&2){let i=s1(3),l=s1(8),d=s1(25),a=s1(32);Ul(6),pr(`headingLevel`,2)(`contentTemplate`,l),Ul(3),pr(`checked`,o.themeOnly()),Ul(3),ik(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),Ul(2),sk(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),Ul(4),nk(o.copyStatus()),Ul(2),pr(`ngModel`,o.searchTerm()),LM(),Ul(),pr(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),LM(),Ul(),pr(`disabled`,!o.groups().length),Ul(4),pr(`multiple`,!0),Ul(),Zm(o.groups()),Ul(3),pr(`container`,i)(`boundary`,d)}},dependencies:[pl,bn$1,fK,lK,LN,Me,rs,pn$1,ts,Zs,il,el,Wn,S,mt,vl,Zn,F,hl,Zi,Qi,Yi,Ks,At],styles:[`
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
}`]})};export{on as TokenCatalog};