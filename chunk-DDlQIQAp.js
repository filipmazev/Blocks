import{t as F}from"./chunk-rGf4C4D8.js";import{t as mt}from"./chunk-Ch9Kc6_F.js";import{a as L,b as je,c as q,i as H,o as P,r as G,t as A,y as f}from"./main-MEEFEWGM.js";import{D as hn$1,R as rs,T as gr,U as us,l as Ne}from"./chunk-D2L1ZTWt.js";import{E as al,K as ml,M as er,S as Ys,V as ir,X as nr,Y as nl,b as Xs,ct as vl,n as At,o as Gn$1,ut as xl,x as Yn,z as hn$2}from"./chunk-DZJgBHVi.js";import{Aa as q$1,Ca as oi,Cr as b,Eo as vo,Fn as WK,H as Fo,Hn as Wy,Ii as jn$1,Ji as li,Jn as Xm,Jo as z,Ka as rb,Kn as Xb,Lr as dd,Mt as Lo,N as EK,Na as qM,Ni as ik,Or as br,Pa as qN,Pn as W,Po as xK,Qt as P1,R as F$1,Ra as r1,Sa as oe,St as Ka,Ti as hr,U as Fr,Uo as ye,Vr as dt,Wi as lG,Wr as eG,Wt as Nw,Xa as rl,Y as Gl,Yn as Xt,Yr as ed,Yt as Od,Zt as Ok,_o as uC,a as $e,an as Q9,b as Bk,ba as ob,ca as nb,cn as Ql,eo as sA,ft as Iw,ga as oG,go as u1,gt as Jl,ia as n4,ka as pr,ln as Qm,ni as fe,no as sG,nr as Z1,oa as nG,pn as SK,pt as J9,qn as Xl,so as sk,tt as HM,un as Qt,wa as ol,wi as ho,wn as Ue,x as Br,xr as ak}from"./chunk-CYvHp0iB.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function sn(){let o=SK.flatMap(i=>{return cn(i.group.startsWith(`Palette · `)?i.group.slice(10):void 0,!1,i.group).map(S=>({id:i.name,name:i.name,reference:i.reference,category:i.category,group:S,kind:i.kind,scope:`${i.scope} \xB7 ${i.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...i.defaults,...i.fallbacks.map(b=>`Fallback: ${b}`)],companion:``,companionReference:``,search:i.sources.join(` `)}))}),n=sG.flatMap(i=>{let u=uC(i),S=li(i);return cn(S?i.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(b=>({id:`pair:${i}`,name:i,reference:Ka(i),companion:u,companionReference:Ka(u),category:`pairs`,group:b,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(Xb,i)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(vo).map(([i,u])=>({id:`breakpoint:${i}`,name:i,reference:`@include respond-up(${i}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${u}px`],companion:``,companionReference:``,search:``})),t=lG.map(i=>({id:`class:${i}`,name:`.${i}`,reference:i,category:`utilities`,group:/^bx-(bg|text|border)-/.test(i)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),a=P.map(i=>i.value),l={spacing:Object.keys(Q9),radii:Object.keys(Iw),geometry:Object.keys(J9),shadows:Object.keys(eG),layers:Object.keys(oG)};return[...o,...n,...e,...t].sort((i,u)=>{let S=a.indexOf(i.category)-a.indexOf(u.category),b=q.indexOf(i.group),Q=q.indexOf(u.group),pn=(b<0?100:b)-(Q<0?100:Q)||i.group.localeCompare(u.group),z=l[i.category],mn=z?z.indexOf(i.name.slice(i.name.lastIndexOf(`-`)+1))-z.indexOf(u.name.slice(u.name.lastIndexOf(`-`)+1)):0;return S||pn||mn||i.name.localeCompare(u.name,`en`,{numeric:!0})}).map(i=>s(r({},i),{search:[i.name,i.search,i.reference,i.category,i.group,i.kind,i.scope,i.companion,i.name.includes(`bg-`)?`background backgrounds`:``,...i.defaults].join(` `).toLowerCase()}))}function cn(o,n,e){if(!o)return[e];let t=Od.filter(a=>{let l=nG[a.id];return l.brand===o||l.accent===o});return t.length?t.map(a=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${a.label}`):o===`primary`||o===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${o}`]}var $=class o{document=b(q$1);browser=dt(b(Ue));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(L,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(L)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||o)};static ɵprov=z({token:o,factory:o.ɵfac})};var un=()=>[];var _n=(o,n)=>n.id;function yn(o,n){o&1&&ed(0,`app-readme`,27)}function Cn(o,n){if(o&1&&(pr(0,`div`,28)(1,`h2`),P1(2),Fr(),ed(3,`bx-divider`,31),Fr()),o&2){let e=Br().$implicit,t=Br();Gl(2),sk(t.categoryTitle(e.entries[0].category)),Gl(),hr(`decorative`,!0)}}function fn(o,n){if(o&1&&(pr(0,`span`,32)(1,`span`),P1(2),Fr()()),o&2){let e=n.$implicit;Gl(2),sk(e)}}function bn(o,n){if(o&1&&ed(0,`bx-tag`,33),o&2){let e=n.$implicit;hr(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function hn(o,n){if(o&1&&Xm(0,bn,1,3,`bx-tag`,33,r1),o&2){let e=Br().$implicit,t=Br();Qm(t.groupTags(e))}}function vn(o,n){if(o&1){let e=ob();pr(0,`bx-menu-item`,47),ho(`action`,function(){ol(e);let a=Br().$implicit,l=Br(2).$implicit,p=Br(3);return rl(p.copy(l,a))}),Fr()}if(o&2){let e=Br().$implicit,t=Br(2).$implicit,a=Br(3);hr(`label`,a.copyLabel(t,e))}}function xn(o,n){if(o&1&&Ql(0,vn,1,1,`bx-menu-item`,46),o&2){let e=n.$implicit,t=Br(2).$implicit,a=Br(3);Jl(a.canCopy(t,e)?0:-1)}}function kn(o,n){if(o&1&&(pr(0,`bx-menu`),Xm(1,xn,1,1,null,null,r1),Fr()),o&2){let e=Br(4);Gl(),Qm(e.copyFormats)}}function Sn(o,n){if(o&1&&ed(0,`div`,48),o&2){let e=Br().$implicit;jn$1(`background-color`,e.reference)}}function Tn(o,n){if(o&1&&(pr(0,`div`,40),ed(1,`span`)(2,`span`),Fr()),o&2){let e=Br().$implicit;Gl(),jn$1(`background-color`,e.reference),Gl(),jn$1(`background-color`,e.companionReference)}}function wn(o,n){if(o&1&&(pr(0,`div`,41),ed(1,`span`),Fr()),o&2){let e=Br().$implicit;Gl(),jn$1(`border-radius`,e.reference)}}function On(o,n){if(o&1&&(pr(0,`div`,42),ed(1,`span`),Fr()),o&2){let e=Br().$implicit;Gl(),jn$1(`box-shadow`,e.reference)}}function Mn(o,n){if(o&1&&(pr(0,`div`,43),ed(1,`span`),Fr()),o&2){let e=Br().$implicit;Gl(),jn$1(`inline-size`,e.reference)}}function En(o,n){if(o&1&&(pr(0,`code`,45),P1(1),Fr()),o&2){let e=Br().$implicit,t=Br(3);Gl(),sk(t.colors()[e.name]?.hex||t.liveValues()[e.name])}}function Pn(o,n){if(o&1&&(pr(0,`code`,50),P1(1),Fr()),o&2){let e=Br(2).$implicit;Gl(),nb(`↔ `,e.companion)}}function Nn(o,n){if(o&1&&(pr(0,`pre`,51),ed(1,`code`,54),Fr()),o&2){let e=Br(2).$implicit;Gl(),hr(`appCodeHighlight`,e.reference)}}function In(o,n){if(o&1&&(pr(0,`code`,52),P1(1),Fr()),o&2){let e=Br(2).$implicit;Gl(),sk(e.reference)}}function Rn(o,n){if(o&1&&(pr(0,`code`,52),P1(1),Fr()),o&2){let e=Br(2).$implicit;Gl(),sk(e.companionReference)}}function Bn(o,n){if(o&1&&(pr(0,`code`,53),P1(1),Fr()),o&2){let e=Br(2).$implicit,t=Br(3);Gl(),sk(t.liveValues()[e.name])}}function Fn(o,n){if(o&1&&(pr(0,`code`),P1(1),Fr()),o&2){let e=n.$implicit;Gl(),sk(e)}}function $n(o,n){if(o&1&&(pr(0,`bx-collapsible`,56),ho(`contextmenu`,function(t){return t.stopPropagation()})(`pointerdown`,function(t){return t.stopPropagation()}),Xm(1,Fn,2,1,`code`,null,r1),Fr()),o&2){let e=Br(3).$implicit;hr(`headingLevel`,5),Gl(),Qm(e.defaults)}}function An(o,n){if(o&1&&(pr(0,`code`,53),P1(1),Fr()),o&2){let e=Br(3).$implicit;Gl(),sk(e.defaults[0])}}function Vn(o,n){if(o&1&&Ql(0,$n,3,1,`bx-collapsible`,55)(1,An,2,1,`code`,53),o&2){let e=Br(2).$implicit;Jl(e.defaults.length>1?0:1)}}function Ln(o,n){if(o&1&&(pr(0,`p`,49),P1(1),Fr(),Ql(2,Pn,2,1,`code`,50),Ql(3,Nn,2,1,`pre`,51)(4,In,2,1,`code`,52),Ql(5,Rn,2,1,`code`,52),Ql(6,Bn,2,1,`code`,53)(7,Vn,2,1)),o&2){let e=Br().$implicit,t=Br(3);Gl(),sk(e.scope),Gl(),Jl(e.companion?2:-1),Gl(),Jl(e.kind===`breakpoint`?3:4),Gl(2),Jl(e.companionReference?5:-1),Gl(),Jl(t.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function Dn(o,n){if(o&1&&(pr(0,`bx-card`,38),Xl(1,kn,3,0,`ng-template`,null,8,sA),Ql(3,Sn,1,2,`div`,39)(4,Tn,3,4,`div`,40)(5,wn,2,2,`div`,41)(6,On,2,2,`div`,42)(7,Mn,2,2,`div`,43),pr(8,`div`,44)(9,`h4`)(10,`code`),P1(11),Fr()(),Ql(12,En,2,1,`code`,45)(13,Ln,8,5),Fr()()),o&2){let e,t=n.$implicit,a=u1(2),l=Br(3);hr(`ariaDescribedBy`,l.copyHelpId)(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,a)(`ariaLabel`,t.name),br(`data-token`,t.id),Gl(3),Jl((e=t.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),Gl(8),sk(t.name),Gl(),Jl(t.kind===`color`?12:13)}}function zn(o,n){if(o&1){let e=ob();pr(0,`button`,57),ho(`click`,function(){ol(e);let a=Br(2).$implicit,l=Br();return rl(l.renderMore(a))}),P1(1),Fr()}if(o&2){let e=Br(2).$implicit;Gl(),nb(`Show more `,e.label,` tokens`)}}function Gn(o,n){if(o&1){let e=ob();pr(0,`div`,34),ho(`scrollEnd`,function(){ol(e);let a=Br().$implicit,l=Br();return rl(l.renderMore(a))}),pr(1,`bx-virtual-collection`,35,7),Xl(3,Dn,14,9,`ng-template`,36),Fr(),Ql(4,zn,2,1,`button`,37),Fr()}if(o&2){let e=u1(2),t=Br().$implicit,a=Br(),l=u1(3);hr(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(a.visibleChunks().get(t.id)?.length??0)>=t.chunks.length)(`infiniteScrollRevision`,a.visibleEntries().get(t.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),Gl(),hr(`items`,a.visibleEntries().get(t.id)??Z1(12,un))(`trackBy`,a.entryKey)(`config`,t.entries[0].kind===`color`?a.colorVirtualConfig:a.tokenVirtualConfig)(`scrollContainer`,l),br(`aria-label`,`Tokens in `+t.label),Gl(2),hr(`bxVirtualItem`,e),Gl(),Jl((a.visibleChunks().get(t.id)?.length??0)<t.chunks.length?4:-1)}}function jn(o,n){if(o&1){let e=ob();Ql(0,Cn,4,2,`div`,28),pr(1,`bx-accordion-item`,29),ho(`expandedChange`,function(a){let l=ol(e).$implicit,p=Br();return rl(p.toggleGroup(l.id,a))}),Xl(2,fn,3,1,`ng-template`,null,5,sA)(4,hn,2,0,`ng-template`,null,6,sA),Ql(6,Gn,5,13,`div`,30),Fr()}if(o&2){let e=n.$implicit,t=n.$index,a=u1(3),l=u1(5),p=Br();Jl(t===0||p.groups()[t-1].entries[0].category!==e.entries[0].category?0:-1),Gl(),hr(`title`,e.label)(`titleTemplate`,a)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,p.isExpanded(e)),Gl(5),Jl(p.isExpanded(e)?6:-1)}}function Hn(o,n){o&1&&(pr(0,`bx-card`,25)(1,`h2`),P1(2,`No tokens found`),Fr(),pr(3,`p`),P1(4,`Try fewer words or clear the category filter to show all tokens.`),Fr()()),o&2&&hr(`surfaceEffects`,!1)}function Wn(o,n){if(o&1&&(pr(0,`span`,58),P1(1),Fr()),o&2){let e=n.$implicit;hr(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),Gl(),sk(e.resolvedStr)}}var dn=class o{bxA11yService=b(Fo);themeStudioService=b(je);clipboard=b(gr);tokenCatalogPreferencesService=b($);nativeElement=b(ye).nativeElement;themingService=b(oi);entries=sn();themeNames=new Set(Nw);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=SK.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=F$1(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=F$1(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let t=this.resolveColor(e.name);t&&n.set(e.name,`${t.hex} ${t.rgb} ${t.rgba}`)}return n});viewports=n4(xl);copyHelpId=`token-copy-help-${WK()}`;entryKey=n=>n.id;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:240};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:240};copyFormats=H;variableCount=SK.length;searchTerm=W(``);copyStatus=W(``);themeOnly=W(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=W([]);liveValues=W({});expansionOverrides=W(/* @__PURE__ */ new Map);categories=F$1(()=>P.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=F$1(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),t=this.themeOnly(),a=n.length?this.normalizedLiveValues():void 0,l=n.some(p=>/#|rgba?\(/.test(p))?this.colorSearch():void 0;return this.entries.filter(p=>{if(t&&!this.themeNames.has(p.name)||e.length&&!e.includes(p.category))return!1;if(!n.length||n.every(b=>p.search.includes(b)))return!0;let i=p.reference.startsWith(`var(`)?p.reference.slice(4,-1):p.name,u=p.companionReference.slice(4,-1),S=`${p.search} ${a?.get(i)??``} ${a?.get(u)??``} ${l?.get(i)??``} ${l?.get(u)??``}`;return n.every(b=>S.includes(b))})});groups=F$1(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let t=`${e.category} / ${e.group}`,a=n.get(t)??[];a.push(e),n.set(t,a)}return[...n].map(([e,t])=>({id:e,label:this.resolveGroupLabel(t[0].group),total:t.length,entries:t,chunks:Array.from({length:Math.ceil(t.length/24)},(a,l)=>({id:`${e}:${l}`,entries:t.slice(l*24,(l+1)*24)}))}))});renderedChunks=dd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=F$1(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=F$1(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(t=>t.entries)])));colors=F$1(()=>{let n={};for(let e of this.viewports())for(let t of e.renderedItems())for(let a of[t.reference,t.companionReference]){if(!a.startsWith(`var(`))continue;let l=a.slice(4,-1),p=this.resolveColor(l);p&&(n[l]=p)}return n});filters=oe({});embedded=oe(!1);filtersChange=Ok();filtersApplied=!1;colorContext=null;constructor(){$e(()=>{let n=this.filters();fe(()=>this.applyFilters(n))}),Bk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let t=this.nativeElement.ownerDocument.createElement(`canvas`);t.width=1,t.height=1,this.colorContext=t.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let t of this.liveTokens){let a=n?.getPropertyValue(t.name).trim()??``;e[t.name]=a===`currentColor`?n?.color??``:a}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let a=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(p=>{let i=p.startsWith(`var(`)?p.slice(4,-1):p;return e===`variable`?p:e===`name`?i:this.colors()[i]?.[e]});if(a.some(p=>p===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=a.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:G[e]}categoryTitle(n){let e=this.categories().find(t=>t.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],t=[],a=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&a&&n.label===this.themingService.paletteLabel();return l&&t.push(`Current theme`),n.entries[0].kind===`pair`?t.push(`Companions`):a&&!l&&t.push(`Palette`),t}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map),this.emitFilters()}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e))),this.emitFilters()}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(t=>new Map(t).set(n,e))}applyFilters(n){let e=n.themeOnly??this.tokenCatalogPreferencesService.initialThemeOnly,t=n.categories??[],a=this.themeOnly()!==e,l=this.searchTerm()!==(n.search??``);this.themeOnly.set(e),this.searchTerm.set(n.search??``),this.selectedCategories.set([...new Set(t)].filter(p=>P.some(i=>i.value===p)&&(!e||this.themeCategories.has(p)))),!this.filtersApplied||a?this.expansionOverrides.set(new Map(e?this.groups().map(p=>[p.id,!0]):[])):l&&this.expansionOverrides.set(/* @__PURE__ */ new Map),this.filtersApplied=!0}emitFilters(){this.filtersChange.emit({search:this.searchTerm(),categories:this.selectedCategories(),themeOnly:this.themeOnly()})}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||o)};static ɵcmp=Lo({type:o,selectors:[[`app-token-browser`]],viewQuery:function(e,t){e&1&&Wy(t.viewports,xl,5),e&2&&rb()},hostVars:2,hostBindings:function(e,t){e&2&&Xt(`embedded`,t.embedded())},inputs:{filters:[1,`filters`],embedded:[1,`embedded`]},outputs:{filtersChange:`filtersChange`},features:[Qt([$])],decls:33,vars:25,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[1,`catalog-note`,3,`id`],[`role`,`status`,1,`copy-status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/shared/token-browser/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,1,`token-card`,3,`ariaDescribedBy`,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`appCodeHighlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`]],template:function(e,t){if(e&1&&(pr(0,`div`,9,0)(2,`div`,10,1)(4,`bx-page-container`,11)(5,`bx-page-header`,12),ed(6,`bx-collapsible`,13),Xl(7,yn,1,0,`ng-template`,null,2,sA),pr(9,`bx-slide-toggle`,14),ho(`checkedChange`,function(l){return t.updateThemeOnly(l)}),Fr(),pr(10,`div`,15)(11,`p`,16),P1(12),Fr(),pr(13,`p`),P1(14),Fr()(),pr(15,`p`,17),P1(16,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),Fr(),pr(17,`p`,18),P1(18),Fr()(),pr(19,`div`,19)(20,`bx-search-input`,20),HM(),ho(`ngModelChange`,function(l){return t.updateSearch(l)}),Fr(),pr(21,`bx-multi-select`,21),HM(),ho(`ngModelChange`,function(l){return t.updateCategories(l)}),Fr(),pr(22,`button`,22),ho(`click`,function(){return t.collapseAll()}),P1(23,`Collapse all`),Fr()(),pr(24,`div`,23,3)(26,`bx-accordion`,24),Xm(27,jn,7,7,null,null,_n,!1,Hn,5,1,`bx-card`,25),Fr()()()(),ed(30,`app-scroll-to-top`,26),Fr(),Xl(31,Wn,2,2,`ng-template`,null,4,sA)),e&2){let a=u1(3),l=u1(8),p=u1(25),i=u1(32);Gl(4),hr(`size`,t.embedded()?`full`:`xl`)(`showBreadcrumbs`,!t.embedded())(`autoResolveTitlesFromNavigation`,!t.embedded()),Gl(),hr(`autoResolveTitlesFromNavigation`,!t.embedded()),Gl(),hr(`headingLevel`,2)(`contentTemplate`,l),Gl(3),hr(`checked`,t.themeOnly()),Gl(3),ak(``,t.filteredEntries().length,` results in `,t.groups().length,` groups · `,t.variableCount,` CSS variables`),Gl(2),ik(``,t.themingService.paletteLabel(),` · `,t.themingService.activeTheme()),Gl(),hr(`id`,t.copyHelpId),Gl(3),sk(t.copyStatus()),Gl(2),hr(`ngModel`,t.searchTerm()),qM(),Gl(),hr(`clearable`,!0)(`showSelectAll`,!1)(`options`,t.categories())(`optionTemplate`,i)(`ngModel`,t.selectedCategories()),qM(),Gl(),hr(`disabled`,!t.groups().length),Gl(4),hr(`multiple`,!0),Gl(),Qm(t.groups()),Gl(3),hr(`container`,a)(`boundary`,p)}},dependencies:[ml,hn$2,EK,xK,qN,Ne,us,hn$1,rs,Ys,al,nl,Gn$1,A,mt,xl,Yn,F,vl,er,ir,nr,Xs,At],styles:[`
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
}
.embedded[_nghost-%COMP%] {
  --%NS%bx-container-padding: 0px;
}`]})};export{dn as t};