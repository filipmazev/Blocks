import{t as F}from"./chunk-BY_DU17P.js";import{t as v}from"./chunk-BHIACor4.js";import{n as ht}from"./chunk-0z5u0k7l.js";import{T as v$1,a as S,w as _e}from"./main-P4KDDUZS.js";import{d as Wr,g as _e$1,n as Ar,y as an}from"./chunk-Xs0YH_Si.js";import{B as dl,C as Un,F as al,J as js,N as Zi,T as Vs,b as Pt,d as Gs,f as Hn,k as Xs,nt as qi,ot as ul,v as Ki}from"./chunk-CVrnVlZ5.js";import{$a as tg,$r as dd,A as DM,At as KT,Co as vr,D as Cb,Di as hk,Do as we,Eo as wd,Fi as j9,H as Eb,Ja as sr,Ko as zA,Lo as xt,Nt as Kk,Pt as Ko,Qr as dC,Qt as NA,Ro as yA,S as Bz,To as wb,Tr as Ye,Un as SM,Ur as bk,Wo as yr,Wr as bl,Xn as U,Yi as ko,Zt as N9,_i as gk,b as Br,ct as H$1,dt as H9,ea as ld,en as NK,et as G,fa as nd,fr as Vr,ga as ok,go as vb,gr as W,gt as HT,hi as gb,hn as P9,ir as V9,j as DN,ko as wo,kr as Zo,lo as ui,mt as HK,on as O9,pr as Vw,q as F9,rt as Gd,sa as ml,so as ud,t as $9,vo as vh,wa as pd,xo as vo,xt as Ia,yo as vi,zr as b,zt as LK}from"./chunk-DMbKGKSa.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var H=`blocks.token-catalog.theme-only.v1`;var z=[{value:`colors`,label:`Colors`},{value:`pairs`,label:`Color pairs`},{value:`spacing`,label:`Spacing`},{value:`radii`,label:`Corner radii`},{value:`geometry`,label:`Geometry and shape`},{value:`shadows`,label:`Shadows`},{value:`borders`,label:`Border geometry`},{value:`layers`,label:`Stacking layers`},{value:`effects`,label:`Glass and effects`},{value:`components`,label:`Component variables`},{value:`other`,label:`Accessibility and other variables`},{value:`breakpoints`,label:`Sass breakpoints`},{value:`utilities`,label:`Utility classes`}];var Y=[`Backgrounds and surfaces`,`Primary and brand`,`Accent`,`Text`,`Borders`,`Danger`,`Warning`,`Information`,`Success`,`Scrollbars`];var Ze=[`variable`,`name`,`hex`,`rgb`,`rgba`];var Je={variable:`Copy CSS variable`,name:`Copy token name`,hex:`Copy HEX code`,rgb:`Copy RGB`,rgba:`Copy RGBA`};function nn(){let t=HK.flatMap(a=>{return en(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(S=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:S,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(f=>`Fallback: ${f}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=H9.flatMap(a=>{let _=dC(a),S=vi(a);return en(S?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(f=>({id:`pair:${a}`,name:a,reference:tg(a),companion:_,companionReference:tg(_),category:`pairs`,group:f,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(vh,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(yr).map(([a,_])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${_}px`],companion:``,companionReference:``,search:``})),o=$9.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=z.map(a=>a.value),l={spacing:Object.keys(N9),radii:Object.keys(O9),geometry:Object.keys(j9),shadows:Object.keys(P9),layers:Object.keys(F9)};return[...t,...n,...e,...o].sort((a,_)=>{let S=i.indexOf(a.category)-i.indexOf(_.category),f=Y.indexOf(a.group),q=Y.indexOf(_.group),on=(f<0?100:f)-(q<0?100:q)||a.group.localeCompare(_.group),G=l[a.category],an=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(_.name.slice(_.name.lastIndexOf(`-`)+1)):0;return S||on||an||a.name.localeCompare(_.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function en(t,n,e){if(!t)return[e];let o=Gd.filter(i=>{let l=V9[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=b(U);browser=xt(b(Ye));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(H,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(H)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=H$1({token:t,factory:t.ɵfac})};var ln=()=>[];var cn=(t,n)=>n.id;function sn(t,n){t&1&&pd(0,`app-readme`,26)}function pn(t,n){if(t&1&&(vo(0,`div`,27)(1,`h2`),yA(2),Ko(),pd(3,`bx-divider`,30),Ko()),t&2){let e=Zo().$implicit,o=Zo();nd(2),bk(o.categoryTitle(e.entries[0].category)),nd(),wo(`decorative`,!0)}}function dn(t,n){if(t&1&&(vo(0,`span`,31)(1,`span`),yA(2),Ko()()),t&2){let e=n.$implicit;nd(2),bk(e)}}function mn(t,n){if(t&1&&pd(0,`bx-tag`,32),t&2){let e=n.$implicit;wo(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function gn(t,n){if(t&1&&gb(0,mn,1,3,`bx-tag`,32,HT),t&2){let e=Zo().$implicit,o=Zo();vb(o.groupTags(e))}}function _n(t,n){if(t&1){let e=wb();vo(0,`bx-menu-item`,46),vr(`action`,function(){ml(e);let i=Zo().$implicit,l=Zo(2).$implicit,d=Zo(3);return bl(d.copy(l,i))}),Ko()}if(t&2){let e=Zo().$implicit,o=Zo(2).$implicit,i=Zo(3);wo(`label`,i.copyLabel(o,e))}}function un(t,n){if(t&1&&dd(0,_n,1,1,`bx-menu-item`,45),t&2){let e=n.$implicit,o=Zo(2).$implicit,i=Zo(3);ud(i.canCopy(o,e)?0:-1)}}function yn(t,n){if(t&1&&(vo(0,`bx-menu`),gb(1,un,1,1,null,null,HT),Ko()),t&2){let e=Zo(4);nd(),vb(e.copyFormats)}}function Cn(t,n){if(t&1&&pd(0,`div`,47),t&2){let e=Zo().$implicit;Ia(`background-color`,e.reference)}}function bn(t,n){if(t&1&&(vo(0,`div`,39),pd(1,`span`)(2,`span`),Ko()),t&2){let e=Zo().$implicit;nd(),Ia(`background-color`,e.reference),nd(),Ia(`background-color`,e.companionReference)}}function fn(t,n){if(t&1&&(vo(0,`div`,40),pd(1,`span`),Ko()),t&2){let e=Zo().$implicit;nd(),Ia(`border-radius`,e.reference)}}function hn(t,n){if(t&1&&(vo(0,`div`,41),pd(1,`span`),Ko()),t&2){let e=Zo().$implicit;nd(),Ia(`box-shadow`,e.reference)}}function vn(t,n){if(t&1&&(vo(0,`div`,42),pd(1,`span`),Ko()),t&2){let e=Zo().$implicit;nd(),Ia(`inline-size`,e.reference)}}function xn(t,n){if(t&1&&(vo(0,`code`,44),yA(1),Ko()),t&2){let e=Zo().$implicit,o=Zo(3);nd(),bk(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function kn(t,n){if(t&1&&(vo(0,`code`,49),yA(1),Ko()),t&2){let e=Zo(2).$implicit;nd(),Cb(`↔ `,e.companion)}}function Sn(t,n){if(t&1&&(vo(0,`pre`,50),pd(1,`code`,53),Ko()),t&2){let e=Zo(2).$implicit;nd(),wo(`highlight`,e.reference)}}function Tn(t,n){if(t&1&&(vo(0,`code`,51),yA(1),Ko()),t&2){let e=Zo(2).$implicit;nd(),bk(e.reference)}}function On(t,n){if(t&1&&(vo(0,`code`,51),yA(1),Ko()),t&2){let e=Zo(2).$implicit;nd(),bk(e.companionReference)}}function Mn(t,n){if(t&1&&(vo(0,`code`,52),yA(1),Ko()),t&2){let e=Zo(2).$implicit,o=Zo(3);nd(),bk(o.liveValues()[e.name])}}function En(t,n){if(t&1&&(vo(0,`code`),yA(1),Ko()),t&2){let e=n.$implicit;nd(),bk(e)}}function wn(t,n){if(t&1&&(vo(0,`bx-collapsible`,55),vr(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),gb(1,En,2,1,`code`,null,HT),Ko()),t&2){let e=Zo(3).$implicit;wo(`headingLevel`,5),nd(),vb(e.defaults)}}function Pn(t,n){if(t&1&&(vo(0,`code`,52),yA(1),Ko()),t&2){let e=Zo(3).$implicit;nd(),bk(e.defaults[0])}}function Nn(t,n){if(t&1&&dd(0,wn,3,1,`bx-collapsible`,54)(1,Pn,2,1,`code`,52),t&2){let e=Zo(2).$implicit;ud(e.defaults.length>1?0:1)}}function In(t,n){if(t&1&&(vo(0,`p`,48),yA(1),Ko(),dd(2,kn,2,1,`code`,49),dd(3,Sn,2,1,`pre`,50)(4,Tn,2,1,`code`,51),dd(5,On,2,1,`code`,51),dd(6,Mn,2,1,`code`,52)(7,Nn,2,1)),t&2){let e=Zo().$implicit,o=Zo(3);nd(),bk(e.scope),nd(),ud(e.companion?2:-1),nd(),ud(e.kind===`breakpoint`?3:4),nd(2),ud(e.companionReference?5:-1),nd(),ud(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function Rn(t,n){if(t&1&&(vo(0,`bx-card`,37),ld(1,yn,3,0,`ng-template`,null,8,zA),dd(3,Cn,1,2,`div`,38)(4,bn,3,4,`div`,39)(5,fn,2,2,`div`,40)(6,hn,2,2,`div`,41)(7,vn,2,2,`div`,42),vo(8,`div`,43)(9,`h4`)(10,`code`),yA(11),Ko()(),dd(12,xn,2,1,`code`,44)(13,In,8,5),Ko()()),t&2){let e,o=n.$implicit,i=KT(2);wo(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),ko(`data-token`,o.id),nd(3),ud((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),nd(8),bk(o.name),nd(),ud(o.kind===`color`?12:13)}}function $n(t,n){if(t&1){let e=wb();vo(0,`button`,56),vr(`click`,function(){ml(e);let i=Zo(2).$implicit,l=Zo();return bl(l.renderMore(i))}),yA(1),Ko()}if(t&2){let e=Zo(2).$implicit;nd(),Cb(`Show more `,e.label,` tokens`)}}function An(t,n){if(t&1){let e=wb();vo(0,`div`,33),vr(`scrollEnd`,function(){ml(e);let i=Zo().$implicit,l=Zo();return bl(l.renderMore(i))}),vo(1,`bx-virtual-collection`,34,7),ld(3,Rn,14,8,`ng-template`,35),Ko(),dd(4,$n,2,1,`button`,36),Ko()}if(t&2){let e=KT(2),o=Zo().$implicit,i=Zo(),l=KT(3);wo(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),nd(),wo(`items`,i.visibleEntries().get(o.id)??NA(12,ln))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),ko(`aria-label`,`Tokens in `+o.label),nd(2),wo(`bxVirtualItem`,e),nd(),ud((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Fn(t,n){if(t&1){let e=wb();dd(0,pn,4,2,`div`,27),vo(1,`bx-accordion-item`,28),vr(`expandedChange`,function(i){let l=ml(e).$implicit,d=Zo();return bl(d.toggleGroup(l.id,i))}),ld(2,dn,3,1,`ng-template`,null,5,zA)(4,gn,2,0,`ng-template`,null,6,zA),dd(6,An,5,13,`div`,29),Ko()}if(t&2){let e=n.$implicit,o=n.$index,i=KT(3),l=KT(5),d=Zo();ud(o===0||d.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),nd(),wo(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,d.isExpanded(e)),nd(5),ud(d.isExpanded(e)?6:-1)}}function Ln(t,n){t&1&&(vo(0,`bx-card`,24)(1,`h2`),yA(2,`No tokens found`),Ko(),vo(3,`p`),yA(4,`Try fewer words or clear the category filter to show all tokens.`),Ko()()),t&2&&wo(`surfaceEffects`,!1)}function Vn(t,n){if(t&1&&(vo(0,`span`,57),yA(1),Ko()),t&2){let e=n.$implicit;wo(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),nd(),bk(e.resolvedStr)}}var tn=class t{bxA11yService=b(Vr);themeStudioService=b(_e);clipboard=b(v);tokenCatalogPreferencesService=b(A);nativeElement=b(we).nativeElement;themingService=b(ui);entries=nn();themeNames=new Set(Vw);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=HK.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=W(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=W(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=Bz(ul);entryKey=n=>n.id;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:800};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:800};copyFormats=Ze;variableCount=HK.length;searchTerm=G(``);copyStatus=G(``);themeOnly=G(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=G([]);liveValues=G({});expansionOverrides=G(/* @__PURE__ */ new Map);categories=W(()=>z.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=W(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(d=>/#|rgba?\(/.test(d))?this.colorSearch():void 0;return this.entries.filter(d=>{if(o&&!this.themeNames.has(d.name)||e.length&&!e.includes(d.category))return!1;if(!n.length||n.every(f=>d.search.includes(f)))return!0;let a=d.reference.startsWith(`var(`)?d.reference.slice(4,-1):d.name,_=d.companionReference.slice(4,-1),S=`${d.search} ${i?.get(a)??``} ${i?.get(_)??``} ${l?.get(a)??``} ${l?.get(_)??``}`;return n.every(f=>S.includes(f))})});groups=W(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=wd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=W(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=W(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=W(()=>{let n={};for(let e of this.viewports())for(let o of e.renderedItems())for(let i of[o.reference,o.companionReference]){if(!i.startsWith(`var(`))continue;let l=i.slice(4,-1),d=this.resolveColor(l);d&&(n[l]=d)}return n});colorContext=null;constructor(){this.themeOnly()&&this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!0]))),Kk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(d=>{let a=d.startsWith(`var(`)?d.slice(4,-1):d;return e===`variable`?d:e===`name`?a:this.colors()[a]?.[e]});if(i.some(d=>d===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:Je[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map)}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e)))}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,v$1(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=Br({type:t,selectors:[[`app-token-catalog`]],viewQuery:function(e,o){e&1&&ok(o.viewports,ul,5),e&2&&Eb()},features:[sr([A])],decls:32,vars:20,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[1,`catalog-filters`],[`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[`id`,`token-copy-help`,1,`catalog-note`],[`role`,`status`,1,`copy-status`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/screens/token-catalog/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,`ariaDescribedBy`,`token-copy-help`,1,`token-card`,3,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`highlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`]],template:function(e,o){if(e&1&&(vo(0,`div`,9,0)(2,`div`,10,1)(4,`bx-page-container`,11),pd(5,`bx-collapsible`,12),ld(6,sn,1,0,`ng-template`,null,2,zA),vo(8,`div`,13)(9,`bx-search-input`,14),DM(),vr(`ngModelChange`,function(l){return o.updateSearch(l)}),Ko(),vo(10,`bx-multi-select`,15),DM(),vr(`ngModelChange`,function(l){return o.updateCategories(l)}),Ko(),vo(11,`button`,16),vr(`click`,function(){return o.collapseAll()}),yA(12,`Collapse all`),Ko(),vo(13,`bx-slide-toggle`,17),vr(`checkedChange`,function(l){return o.updateThemeOnly(l)}),Ko()(),vo(14,`div`,18)(15,`p`,19),yA(16),Ko(),vo(17,`p`),yA(18),Ko()(),vo(19,`p`,20),yA(20,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),Ko(),vo(21,`p`,21),yA(22),Ko(),vo(23,`div`,22,3)(25,`bx-accordion`,23),gb(26,Fn,7,7,null,null,cn,!1,Ln,5,1,`bx-card`,24),Ko()()()(),pd(29,`app-scroll-to-top`,25),Ko(),ld(30,Vn,2,2,`ng-template`,null,4,zA)),e&2){let i=KT(3),l=KT(7),d=KT(24),a=KT(31);nd(5),wo(`headingLevel`,2)(`contentTemplate`,l),nd(4),wo(`ngModel`,o.searchTerm()),SM(),nd(),wo(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),SM(),nd(),wo(`disabled`,!o.groups().length),nd(2),wo(`checked`,o.themeOnly()),nd(3),gk(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),nd(2),hk(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),nd(4),bk(o.copyStatus()),nd(3),wo(`multiple`,!0),nd(),vb(o.groups()),nd(3),wo(`container`,i)(`boundary`,d)}},dependencies:[al,LK,NK,DN,_e$1,Wr,an,Ar,Vs,Xs,Gs,Hn,S,ht,ul,Un,F,dl,qi,Zi,Ki,js,Pt],styles:[`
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
}`]})};export{tn as TokenCatalog};