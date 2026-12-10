import{t as F}from"./chunk-KQmBJArO.js";import{E as je,T as f,t as S}from"./main-5NW4XECT.js";import{t as mt}from"./chunk-2OnQ2nIx.js";import{B as rs,U as ts,o as Me,v as cr,z as pn$1}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{D as Zn,E as Zi,O as Zs,P as bn$1,R as el,T as Yi,W as hl,dt as vl,g as Qi,n as At,q as il,rt as pl,u as Ks,x as Wn}from"./chunk-BNXUTiF9.js";import{$a as sl,$r as ed,$t as Qy,Bt as Pd,Ca as pt,Cn as V1,Do as vo,Et as Lo,Ga as sG,Gt as Q9,Ha as ri,Ho as z$1,Ii as lA,J as G,Ji as n4,K as Fo,Ka as sK,Lr as dG,Na as rG,No as wa,Oi as jw,On as WM,Ra as rb,T as Ce,Ta as qN,Ur as di,Va as rh,Vi as lb,Vr as db,Wn as Yl,Wr as dk,Y as Ge,_r as b,ao as tG,bo as uk,di as ho,do as td,dt as J1,ft as J9,gi as iG,gt as Jl,i as $M,ia as nl,ir as a1,jr as cb,pa as od,q as Fr,qi as mr,qr as eG,ri as fK,si as hC,t as $,ta as nb,tt as H,vr as b1,vt as Jt,wr as br,x as Br,xa as pk,xo as ur,y as Bh,ya as pd,yn as Uk,zi as lK}from"./chunk-DtCsjIPm.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var U=`blocks.token-catalog.theme-only.v1`;var z=[{value:`colors`,label:`Colors`},{value:`pairs`,label:`Color pairs`},{value:`spacing`,label:`Spacing`},{value:`radii`,label:`Corner radii`},{value:`geometry`,label:`Geometry and shape`},{value:`shadows`,label:`Shadows`},{value:`borders`,label:`Border geometry`},{value:`layers`,label:`Stacking layers`},{value:`effects`,label:`Glass and effects`},{value:`components`,label:`Component variables`},{value:`other`,label:`Accessibility and other variables`},{value:`breakpoints`,label:`Sass breakpoints`},{value:`utilities`,label:`Utility classes`}];var Y=[`Backgrounds and surfaces`,`Primary and brand`,`Accent`,`Text`,`Borders`,`Danger`,`Warning`,`Information`,`Success`,`Scrollbars`];var Je=[`variable`,`name`,`hex`,`rgb`,`rgba`];var en={variable:`Copy CSS variable`,name:`Copy token name`,hex:`Copy HEX code`,rgb:`Copy RGB`,rgba:`Copy RGBA`};function tn(){let t=fK.flatMap(a=>{return nn(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(S=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:S,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(f=>`Fallback: ${f}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=iG.flatMap(a=>{let u=hC(a),S=di(a);return nn(S?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(f=>({id:`pair:${a}`,name:a,reference:Bh(a),companion:u,companionReference:Bh(u),category:`pairs`,group:f,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(rh,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(vo).map(([a,u])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${u}px`],companion:``,companionReference:``,search:``})),o=dG.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=z.map(a=>a.value),l={spacing:Object.keys(Q9),radii:Object.keys(J9),geometry:Object.keys(eG),shadows:Object.keys(tG),layers:Object.keys(rG)};return[...t,...n,...e,...o].sort((a,u)=>{let S=i.indexOf(a.category)-i.indexOf(u.category),f=Y.indexOf(a.group),q=Y.indexOf(u.group),an=(f<0?100:f)-(q<0?100:q)||a.group.localeCompare(u.group),G=l[a.category],rn=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(u.name.slice(u.name.lastIndexOf(`-`)+1)):0;return S||an||rn||a.name.localeCompare(u.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function nn(t,n,e){if(!t)return[e];let o=Pd.filter(i=>{let l=sG[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=b(z$1);browser=pt(b(Ge));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(U,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(U)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=H({token:t,factory:t.ɵfac})};var cn=()=>[];var sn=(t,n)=>n.id;function pn(t,n){t&1&&od(0,`app-readme`,26)}function dn(t,n){if(t&1&&(ur(0,`div`,27)(1,`h2`),V1(2),Fr(),od(3,`bx-divider`,30),Fr()),t&2){let e=Br().$implicit,o=Br();Yl(2),dk(o.categoryTitle(e.entries[0].category)),Yl(),br(`decorative`,!0)}}function mn(t,n){if(t&1&&(ur(0,`span`,31)(1,`span`),V1(2),Fr()()),t&2){let e=n.$implicit;Yl(2),dk(e)}}function gn(t,n){if(t&1&&od(0,`bx-tag`,32),t&2){let e=n.$implicit;br(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function un(t,n){if(t&1&&rb(0,gn,1,3,`bx-tag`,32,a1),t&2){let e=Br().$implicit,o=Br();nb(o.groupTags(e))}}function _n(t,n){if(t&1){let e=cb();ur(0,`bx-menu-item`,46),ho(`action`,function(){nl(e);let i=Br().$implicit,l=Br(2).$implicit,d=Br(3);return sl(d.copy(l,i))}),Fr()}if(t&2){let e=Br().$implicit,o=Br(2).$implicit,i=Br(3);br(`label`,i.copyLabel(o,e))}}function yn(t,n){if(t&1&&ed(0,_n,1,1,`bx-menu-item`,45),t&2){let e=n.$implicit,o=Br(2).$implicit,i=Br(3);td(i.canCopy(o,e)?0:-1)}}function Cn(t,n){if(t&1&&(ur(0,`bx-menu`),rb(1,yn,1,1,null,null,a1),Fr()),t&2){let e=Br(4);Yl(),nb(e.copyFormats)}}function bn(t,n){if(t&1&&od(0,`div`,47),t&2){let e=Br().$implicit;wa(`background-color`,e.reference)}}function fn(t,n){if(t&1&&(ur(0,`div`,39),od(1,`span`)(2,`span`),Fr()),t&2){let e=Br().$implicit;Yl(),wa(`background-color`,e.reference),Yl(),wa(`background-color`,e.companionReference)}}function hn(t,n){if(t&1&&(ur(0,`div`,40),od(1,`span`),Fr()),t&2){let e=Br().$implicit;Yl(),wa(`border-radius`,e.reference)}}function vn(t,n){if(t&1&&(ur(0,`div`,41),od(1,`span`),Fr()),t&2){let e=Br().$implicit;Yl(),wa(`box-shadow`,e.reference)}}function xn(t,n){if(t&1&&(ur(0,`div`,42),od(1,`span`),Fr()),t&2){let e=Br().$implicit;Yl(),wa(`inline-size`,e.reference)}}function kn(t,n){if(t&1&&(ur(0,`code`,44),V1(1),Fr()),t&2){let e=Br().$implicit,o=Br(3);Yl(),dk(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function Sn(t,n){if(t&1&&(ur(0,`code`,49),V1(1),Fr()),t&2){let e=Br(2).$implicit;Yl(),db(`↔ `,e.companion)}}function Tn(t,n){if(t&1&&(ur(0,`pre`,50),od(1,`code`,53),Fr()),t&2){let e=Br(2).$implicit;Yl(),br(`appCodeHighlight`,e.reference)}}function On(t,n){if(t&1&&(ur(0,`code`,51),V1(1),Fr()),t&2){let e=Br(2).$implicit;Yl(),dk(e.reference)}}function Mn(t,n){if(t&1&&(ur(0,`code`,51),V1(1),Fr()),t&2){let e=Br(2).$implicit;Yl(),dk(e.companionReference)}}function En(t,n){if(t&1&&(ur(0,`code`,52),V1(1),Fr()),t&2){let e=Br(2).$implicit,o=Br(3);Yl(),dk(o.liveValues()[e.name])}}function wn(t,n){if(t&1&&(ur(0,`code`),V1(1),Fr()),t&2){let e=n.$implicit;Yl(),dk(e)}}function Pn(t,n){if(t&1&&(ur(0,`bx-collapsible`,55),ho(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),rb(1,wn,2,1,`code`,null,a1),Fr()),t&2){let e=Br(3).$implicit;br(`headingLevel`,5),Yl(),nb(e.defaults)}}function Nn(t,n){if(t&1&&(ur(0,`code`,52),V1(1),Fr()),t&2){let e=Br(3).$implicit;Yl(),dk(e.defaults[0])}}function In(t,n){if(t&1&&ed(0,Pn,3,1,`bx-collapsible`,54)(1,Nn,2,1,`code`,52),t&2){let e=Br(2).$implicit;td(e.defaults.length>1?0:1)}}function Rn(t,n){if(t&1&&(ur(0,`p`,48),V1(1),Fr(),ed(2,Sn,2,1,`code`,49),ed(3,Tn,2,1,`pre`,50)(4,On,2,1,`code`,51),ed(5,Mn,2,1,`code`,51),ed(6,En,2,1,`code`,52)(7,In,2,1)),t&2){let e=Br().$implicit,o=Br(3);Yl(),dk(e.scope),Yl(),td(e.companion?2:-1),Yl(),td(e.kind===`breakpoint`?3:4),Yl(2),td(e.companionReference?5:-1),Yl(),td(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function $n(t,n){if(t&1&&(ur(0,`bx-card`,37),Jl(1,Cn,3,0,`ng-template`,null,8,lA),ed(3,bn,1,2,`div`,38)(4,fn,3,4,`div`,39)(5,hn,2,2,`div`,40)(6,vn,2,2,`div`,41)(7,xn,2,2,`div`,42),ur(8,`div`,43)(9,`h4`)(10,`code`),V1(11),Fr()(),ed(12,kn,2,1,`code`,44)(13,Rn,8,5),Fr()()),t&2){let e,o=n.$implicit,i=b1(2);br(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),mr(`data-token`,o.id),Yl(3),td((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),Yl(8),dk(o.name),Yl(),td(o.kind===`color`?12:13)}}function An(t,n){if(t&1){let e=cb();ur(0,`button`,56),ho(`click`,function(){nl(e);let i=Br(2).$implicit,l=Br();return sl(l.renderMore(i))}),V1(1),Fr()}if(t&2){let e=Br(2).$implicit;Yl(),db(`Show more `,e.label,` tokens`)}}function Fn(t,n){if(t&1){let e=cb();ur(0,`div`,33),ho(`scrollEnd`,function(){nl(e);let i=Br().$implicit,l=Br();return sl(l.renderMore(i))}),ur(1,`bx-virtual-collection`,34,7),Jl(3,$n,14,8,`ng-template`,35),Fr(),ed(4,An,2,1,`button`,36),Fr()}if(t&2){let e=b1(2),o=Br().$implicit,i=Br(),l=b1(3);br(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),Yl(),br(`items`,i.visibleEntries().get(o.id)??J1(12,cn))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),mr(`aria-label`,`Tokens in `+o.label),Yl(2),br(`bxVirtualItem`,e),Yl(),td((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Ln(t,n){if(t&1){let e=cb();ed(0,dn,4,2,`div`,27),ur(1,`bx-accordion-item`,28),ho(`expandedChange`,function(i){let l=nl(e).$implicit,d=Br();return sl(d.toggleGroup(l.id,i))}),Jl(2,mn,3,1,`ng-template`,null,5,lA)(4,un,2,0,`ng-template`,null,6,lA),ed(6,Fn,5,13,`div`,29),Fr()}if(t&2){let e=n.$implicit,o=n.$index,i=b1(3),l=b1(5),d=Br();td(o===0||d.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),Yl(),br(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,d.isExpanded(e)),Yl(5),td(d.isExpanded(e)?6:-1)}}function Vn(t,n){t&1&&(ur(0,`bx-card`,24)(1,`h2`),V1(2,`No tokens found`),Fr(),ur(3,`p`),V1(4,`Try fewer words or clear the category filter to show all tokens.`),Fr()()),t&2&&br(`surfaceEffects`,!1)}function Dn(t,n){if(t&1&&(ur(0,`span`,57),V1(1),Fr()),t&2){let e=n.$implicit;br(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),Yl(),dk(e.resolvedStr)}}var on=class t{bxA11yService=b(Fo);themeStudioService=b(je);clipboard=b(cr);tokenCatalogPreferencesService=b(A);nativeElement=b(Ce).nativeElement;themingService=b(ri);entries=tn();themeNames=new Set(jw);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=fK.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=G(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=G(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=n4(vl);entryKey=n=>n.id;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:800};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:800};copyFormats=Je;variableCount=fK.length;searchTerm=$(``);copyStatus=$(``);themeOnly=$(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=$([]);liveValues=$({});expansionOverrides=$(/* @__PURE__ */ new Map);categories=G(()=>z.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=G(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(d=>/#|rgba?\(/.test(d))?this.colorSearch():void 0;return this.entries.filter(d=>{if(o&&!this.themeNames.has(d.name)||e.length&&!e.includes(d.category))return!1;if(!n.length||n.every(f=>d.search.includes(f)))return!0;let a=d.reference.startsWith(`var(`)?d.reference.slice(4,-1):d.name,u=d.companionReference.slice(4,-1),S=`${d.search} ${i?.get(a)??``} ${i?.get(u)??``} ${l?.get(a)??``} ${l?.get(u)??``}`;return n.every(f=>S.includes(f))})});groups=G(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=pd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=G(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=G(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=G(()=>{let n={};for(let e of this.viewports())for(let o of e.renderedItems())for(let i of[o.reference,o.companionReference]){if(!i.startsWith(`var(`))continue;let l=i.slice(4,-1),d=this.resolveColor(l);d&&(n[l]=d)}return n});colorContext=null;constructor(){this.themeOnly()&&this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!0]))),Uk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(d=>{let a=d.startsWith(`var(`)?d.slice(4,-1):d;return e===`variable`?d:e===`name`?a:this.colors()[a]?.[e]});if(i.some(d=>d===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:en[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map)}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e)))}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=Lo({type:t,selectors:[[`app-token-catalog`]],viewQuery:function(e,o){e&1&&Qy(o.viewports,vl,5),e&2&&lb()},features:[Jt([A])],decls:33,vars:20,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[`id`,`token-copy-help`,1,`catalog-note`],[`role`,`status`,1,`copy-status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/screens/token-catalog/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,`ariaDescribedBy`,`token-copy-help`,1,`token-card`,3,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`appCodeHighlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`]],template:function(e,o){if(e&1&&(ur(0,`div`,9,0)(2,`div`,10,1)(4,`bx-page-container`)(5,`bx-page-header`,11),od(6,`bx-collapsible`,12),Jl(7,pn,1,0,`ng-template`,null,2,lA),ur(9,`bx-slide-toggle`,13),ho(`checkedChange`,function(l){return o.updateThemeOnly(l)}),Fr(),ur(10,`div`,14)(11,`p`,15),V1(12),Fr(),ur(13,`p`),V1(14),Fr()(),ur(15,`p`,16),V1(16,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),Fr(),ur(17,`p`,17),V1(18),Fr()(),ur(19,`div`,18)(20,`bx-search-input`,19),$M(),ho(`ngModelChange`,function(l){return o.updateSearch(l)}),Fr(),ur(21,`bx-multi-select`,20),$M(),ho(`ngModelChange`,function(l){return o.updateCategories(l)}),Fr(),ur(22,`button`,21),ho(`click`,function(){return o.collapseAll()}),V1(23,`Collapse all`),Fr()(),ur(24,`div`,22,3)(26,`bx-accordion`,23),rb(27,Ln,7,7,null,null,sn,!1,Vn,5,1,`bx-card`,24),Fr()()()(),od(30,`app-scroll-to-top`,25),Fr(),Jl(31,Dn,2,2,`ng-template`,null,4,lA)),e&2){let i=b1(3),l=b1(8),d=b1(25),a=b1(32);Yl(6),br(`headingLevel`,2)(`contentTemplate`,l),Yl(3),br(`checked`,o.themeOnly()),Yl(3),pk(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),Yl(2),uk(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),Yl(4),dk(o.copyStatus()),Yl(2),br(`ngModel`,o.searchTerm()),WM(),Yl(),br(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),WM(),Yl(),br(`disabled`,!o.groups().length),Yl(4),br(`multiple`,!0),Yl(),nb(o.groups()),Yl(3),br(`container`,i)(`boundary`,d)}},dependencies:[pl,bn$1,lK,sK,qN,Me,rs,pn$1,ts,Zs,il,el,Wn,S,mt,vl,Zn,F,hl,Zi,Qi,Yi,Ks,At],styles:[`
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