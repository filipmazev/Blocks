import{t as F}from"./chunk-tCjZkVcR.js";import{t as v}from"./chunk-BpvKB9Rf.js";import{n as ht}from"./chunk-DIKumjLC.js";import{T as je,a as S,w as f}from"./main-OX3CDPJ5.js";import{D as jr,P as rn,a as Fr,h as _e}from"./chunk-JiB5hUfR.js";import{$ as sl,C as Xi,O as Zs,T as Yi,U as ml,_ as Qs,at as ul,h as Ot,m as Kn,n as $s,p as Ki,t as $n$1,y as Us}from"./chunk-C6kU8PfA.js";import{$r as bk,B as Ee,Ba as qo,Bt as Lz,Go as z$1,Gr as b,H as Eo,Ho as yi,Hr as aC,In as RZ,Jn as TA,K as F9,Ka as rk,Ko as z9,L as EN,Li as hd,Mi as gk,Mn as R9,Mo as xl,Mr as Zk,O as Cb,Oi as gb,Or as Yr,Pi as gt,Pr as Zr,Qt as N9,T as CM,Wr as ao,Yo as zo,Z as FT,Zr as bd,_n as PZ,_o as vr,ai as cd,bi as fd,cn as O9,da as ko,dt as H$1,f as B9,fa as kr,fo as vh,ga as md,hn as P9,ho as vl,it as G,kt as Kd,lr as VZ,o as A9,ot as GT,pi as eg,pr as Vw,qt as Ma,sr as VA,st as Ge,t as $,uo as vb,wi as gA,wo as wr,xi as fi,xo as wb,yo as wM,z as Eb,zi as hk,zr as _d}from"./chunk-DGJKZNg7.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var H=`blocks.token-catalog.theme-only.v1`;var z=[{value:`colors`,label:`Colors`},{value:`pairs`,label:`Color pairs`},{value:`spacing`,label:`Spacing`},{value:`radii`,label:`Corner radii`},{value:`geometry`,label:`Geometry and shape`},{value:`shadows`,label:`Shadows`},{value:`borders`,label:`Border geometry`},{value:`layers`,label:`Stacking layers`},{value:`effects`,label:`Glass and effects`},{value:`components`,label:`Component variables`},{value:`other`,label:`Accessibility and other variables`},{value:`breakpoints`,label:`Sass breakpoints`},{value:`utilities`,label:`Utility classes`}];var Y=[`Backgrounds and surfaces`,`Primary and brand`,`Accent`,`Text`,`Borders`,`Danger`,`Warning`,`Information`,`Success`,`Scrollbars`];var Ze=[`variable`,`name`,`hex`,`rgb`,`rgba`];var Je={variable:`Copy CSS variable`,name:`Copy token name`,hex:`Copy HEX code`,rgb:`Copy RGB`,rgba:`Copy RGBA`};function nn(){let t=VZ.flatMap(a=>{return en(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(S=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:S,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(f=>`Fallback: ${f}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=B9.flatMap(a=>{let _=aC(a),S=yi(a);return en(S?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(f=>({id:`pair:${a}`,name:a,reference:eg(a),companion:_,companionReference:eg(_),category:`pairs`,group:f,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(vh,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(Eo).map(([a,_])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${_}px`],companion:``,companionReference:``,search:``})),o=z9.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=z.map(a=>a.value),l={spacing:Object.keys(A9),radii:Object.keys(R9),geometry:Object.keys(N9),shadows:Object.keys(O9),layers:Object.keys(P9)};return[...t,...n,...e,...o].sort((a,_)=>{let S=i.indexOf(a.category)-i.indexOf(_.category),f=Y.indexOf(a.group),q=Y.indexOf(_.group),on=(f<0?100:f)-(q<0?100:q)||a.group.localeCompare(_.group),G=l[a.category],an=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(_.name.slice(_.name.lastIndexOf(`-`)+1)):0;return S||on||an||a.name.localeCompare(_.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function en(t,n,e){if(!t)return[e];let o=Kd.filter(i=>{let l=F9[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=b(z$1);browser=gt(b(Ge));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(H,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(H)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=H$1({token:t,factory:t.ɵfac})};var ln=()=>[];var cn=(t,n)=>n.id;function sn(t,n){t&1&&hd(0,`app-readme`,26)}function pn(t,n){if(t&1&&(vr(0,`div`,27)(1,`h2`),gA(2),Yr(),hd(3,`bx-divider`,30),Yr()),t&2){let e=Zr().$implicit,o=Zr();cd(2),bk(o.categoryTitle(e.entries[0].category)),cd(),wr(`decorative`,!0)}}function dn(t,n){if(t&1&&(vr(0,`span`,31)(1,`span`),gA(2),Yr()()),t&2){let e=n.$implicit;cd(2),bk(e)}}function mn(t,n){if(t&1&&hd(0,`bx-tag`,32),t&2){let e=n.$implicit;wr(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function gn(t,n){if(t&1&&gb(0,mn,1,3,`bx-tag`,32,FT),t&2){let e=Zr().$implicit,o=Zr();vb(o.groupTags(e))}}function _n(t,n){if(t&1){let e=wb();vr(0,`bx-menu-item`,46),ko(`action`,function(){vl(e);let i=Zr().$implicit,l=Zr(2).$implicit,d=Zr(3);return xl(d.copy(l,i))}),Yr()}if(t&2){let e=Zr().$implicit,o=Zr(2).$implicit,i=Zr(3);wr(`label`,i.copyLabel(o,e))}}function un(t,n){if(t&1&&md(0,_n,1,1,`bx-menu-item`,45),t&2){let e=n.$implicit,o=Zr(2).$implicit,i=Zr(3);bd(i.canCopy(o,e)?0:-1)}}function yn(t,n){if(t&1&&(vr(0,`bx-menu`),gb(1,un,1,1,null,null,FT),Yr()),t&2){let e=Zr(4);cd(),vb(e.copyFormats)}}function Cn(t,n){if(t&1&&hd(0,`div`,47),t&2){let e=Zr().$implicit;Ma(`background-color`,e.reference)}}function bn(t,n){if(t&1&&(vr(0,`div`,39),hd(1,`span`)(2,`span`),Yr()),t&2){let e=Zr().$implicit;cd(),Ma(`background-color`,e.reference),cd(),Ma(`background-color`,e.companionReference)}}function fn(t,n){if(t&1&&(vr(0,`div`,40),hd(1,`span`),Yr()),t&2){let e=Zr().$implicit;cd(),Ma(`border-radius`,e.reference)}}function hn(t,n){if(t&1&&(vr(0,`div`,41),hd(1,`span`),Yr()),t&2){let e=Zr().$implicit;cd(),Ma(`box-shadow`,e.reference)}}function vn(t,n){if(t&1&&(vr(0,`div`,42),hd(1,`span`),Yr()),t&2){let e=Zr().$implicit;cd(),Ma(`inline-size`,e.reference)}}function xn(t,n){if(t&1&&(vr(0,`code`,44),gA(1),Yr()),t&2){let e=Zr().$implicit,o=Zr(3);cd(),bk(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function kn(t,n){if(t&1&&(vr(0,`code`,49),gA(1),Yr()),t&2){let e=Zr(2).$implicit;cd(),Cb(`↔ `,e.companion)}}function Sn(t,n){if(t&1&&(vr(0,`pre`,50),hd(1,`code`,53),Yr()),t&2){let e=Zr(2).$implicit;cd(),wr(`highlight`,e.reference)}}function Tn(t,n){if(t&1&&(vr(0,`code`,51),gA(1),Yr()),t&2){let e=Zr(2).$implicit;cd(),bk(e.reference)}}function On(t,n){if(t&1&&(vr(0,`code`,51),gA(1),Yr()),t&2){let e=Zr(2).$implicit;cd(),bk(e.companionReference)}}function Mn(t,n){if(t&1&&(vr(0,`code`,52),gA(1),Yr()),t&2){let e=Zr(2).$implicit,o=Zr(3);cd(),bk(o.liveValues()[e.name])}}function En(t,n){if(t&1&&(vr(0,`code`),gA(1),Yr()),t&2){let e=n.$implicit;cd(),bk(e)}}function wn(t,n){if(t&1&&(vr(0,`bx-collapsible`,55),ko(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),gb(1,En,2,1,`code`,null,FT),Yr()),t&2){let e=Zr(3).$implicit;wr(`headingLevel`,5),cd(),vb(e.defaults)}}function Pn(t,n){if(t&1&&(vr(0,`code`,52),gA(1),Yr()),t&2){let e=Zr(3).$implicit;cd(),bk(e.defaults[0])}}function Nn(t,n){if(t&1&&md(0,wn,3,1,`bx-collapsible`,54)(1,Pn,2,1,`code`,52),t&2){let e=Zr(2).$implicit;bd(e.defaults.length>1?0:1)}}function In(t,n){if(t&1&&(vr(0,`p`,48),gA(1),Yr(),md(2,kn,2,1,`code`,49),md(3,Sn,2,1,`pre`,50)(4,Tn,2,1,`code`,51),md(5,On,2,1,`code`,51),md(6,Mn,2,1,`code`,52)(7,Nn,2,1)),t&2){let e=Zr().$implicit,o=Zr(3);cd(),bk(e.scope),cd(),bd(e.companion?2:-1),cd(),bd(e.kind===`breakpoint`?3:4),cd(2),bd(e.companionReference?5:-1),cd(),bd(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function Rn(t,n){if(t&1&&(vr(0,`bx-card`,37),fd(1,yn,3,0,`ng-template`,null,8,VA),md(3,Cn,1,2,`div`,38)(4,bn,3,4,`div`,39)(5,fn,2,2,`div`,40)(6,hn,2,2,`div`,41)(7,vn,2,2,`div`,42),vr(8,`div`,43)(9,`h4`)(10,`code`),gA(11),Yr()(),md(12,xn,2,1,`code`,44)(13,In,8,5),Yr()()),t&2){let e,o=n.$implicit,i=GT(2);wr(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),kr(`data-token`,o.id),cd(3),bd((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),cd(8),bk(o.name),cd(),bd(o.kind===`color`?12:13)}}function $n(t,n){if(t&1){let e=wb();vr(0,`button`,56),ko(`click`,function(){vl(e);let i=Zr(2).$implicit,l=Zr();return xl(l.renderMore(i))}),gA(1),Yr()}if(t&2){let e=Zr(2).$implicit;cd(),Cb(`Show more `,e.label,` tokens`)}}function An(t,n){if(t&1){let e=wb();vr(0,`div`,33),ko(`scrollEnd`,function(){vl(e);let i=Zr().$implicit,l=Zr();return xl(l.renderMore(i))}),vr(1,`bx-virtual-collection`,34,7),fd(3,Rn,14,8,`ng-template`,35),Yr(),md(4,$n,2,1,`button`,36),Yr()}if(t&2){let e=GT(2),o=Zr().$implicit,i=Zr(),l=GT(3);wr(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),cd(),wr(`items`,i.visibleEntries().get(o.id)??TA(12,ln))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),kr(`aria-label`,`Tokens in `+o.label),cd(2),wr(`bxVirtualItem`,e),cd(),bd((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Fn(t,n){if(t&1){let e=wb();md(0,pn,4,2,`div`,27),vr(1,`bx-accordion-item`,28),ko(`expandedChange`,function(i){let l=vl(e).$implicit,d=Zr();return xl(d.toggleGroup(l.id,i))}),fd(2,dn,3,1,`ng-template`,null,5,VA)(4,gn,2,0,`ng-template`,null,6,VA),md(6,An,5,13,`div`,29),Yr()}if(t&2){let e=n.$implicit,o=n.$index,i=GT(3),l=GT(5),d=Zr();bd(o===0||d.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),cd(),wr(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,d.isExpanded(e)),cd(5),bd(d.isExpanded(e)?6:-1)}}function Ln(t,n){t&1&&(vr(0,`bx-card`,24)(1,`h2`),gA(2,`No tokens found`),Yr(),vr(3,`p`),gA(4,`Try fewer words or clear the category filter to show all tokens.`),Yr()()),t&2&&wr(`surfaceEffects`,!1)}function Vn(t,n){if(t&1&&(vr(0,`span`,57),gA(1),Yr()),t&2){let e=n.$implicit;wr(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),cd(),bk(e.resolvedStr)}}var tn=class t{bxA11yService=b(zo);themeStudioService=b(je);clipboard=b(v);tokenCatalogPreferencesService=b(A);nativeElement=b(Ee).nativeElement;themingService=b(fi);entries=nn();themeNames=new Set(Vw);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=VZ.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=G(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=G(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=Lz(ml);entryKey=n=>n.id;colorVirtualConfig={layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:288,overscan:800};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:800};copyFormats=Ze;variableCount=VZ.length;searchTerm=$(``);copyStatus=$(``);themeOnly=$(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=$([]);liveValues=$({});expansionOverrides=$(/* @__PURE__ */ new Map);categories=G(()=>z.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=G(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(d=>/#|rgba?\(/.test(d))?this.colorSearch():void 0;return this.entries.filter(d=>{if(o&&!this.themeNames.has(d.name)||e.length&&!e.includes(d.category))return!1;if(!n.length||n.every(f=>d.search.includes(f)))return!0;let a=d.reference.startsWith(`var(`)?d.reference.slice(4,-1):d.name,_=d.companionReference.slice(4,-1),S=`${d.search} ${i?.get(a)??``} ${i?.get(_)??``} ${l?.get(a)??``} ${l?.get(_)??``}`;return n.every(f=>S.includes(f))})});groups=G(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=_d({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=G(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=G(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=G(()=>{let n={};for(let e of this.viewports())for(let o of e.renderedItems())for(let i of[o.reference,o.companionReference]){if(!i.startsWith(`var(`))continue;let l=i.slice(4,-1),d=this.resolveColor(l);d&&(n[l]=d)}return n});colorContext=null;constructor(){this.themeOnly()&&this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!0]))),Zk(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(d=>{let a=d.startsWith(`var(`)?d.slice(4,-1):d;return e===`variable`?d:e===`name`?a:this.colors()[a]?.[e]});if(i.some(d=>d===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:Je[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map)}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e)))}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=qo({type:t,selectors:[[`app-token-catalog`]],viewQuery:function(e,o){e&1&&rk(o.viewports,ml,5),e&2&&Eb()},features:[ao([A])],decls:32,vars:20,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[1,`catalog-filters`],[`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[`id`,`token-copy-help`,1,`catalog-note`],[`role`,`status`,1,`copy-status`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/screens/token-catalog/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,`ariaDescribedBy`,`token-copy-help`,1,`token-card`,3,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`highlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`]],template:function(e,o){if(e&1&&(vr(0,`div`,9,0)(2,`div`,10,1)(4,`bx-page-container`,11),hd(5,`bx-collapsible`,12),fd(6,sn,1,0,`ng-template`,null,2,VA),vr(8,`div`,13)(9,`bx-search-input`,14),wM(),ko(`ngModelChange`,function(l){return o.updateSearch(l)}),Yr(),vr(10,`bx-multi-select`,15),wM(),ko(`ngModelChange`,function(l){return o.updateCategories(l)}),Yr(),vr(11,`button`,16),ko(`click`,function(){return o.collapseAll()}),gA(12,`Collapse all`),Yr(),vr(13,`bx-slide-toggle`,17),ko(`checkedChange`,function(l){return o.updateThemeOnly(l)}),Yr()(),vr(14,`div`,18)(15,`p`,19),gA(16),Yr(),vr(17,`p`),gA(18),Yr()(),vr(19,`p`,20),gA(20,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),Yr(),vr(21,`p`,21),gA(22),Yr(),vr(23,`div`,22,3)(25,`bx-accordion`,23),gb(26,Fn,7,7,null,null,cn,!1,Ln,5,1,`bx-card`,24),Yr()()()(),hd(29,`app-scroll-to-top`,25),Yr(),fd(30,Vn,2,2,`ng-template`,null,4,VA)),e&2){let i=GT(3),l=GT(7),d=GT(24),a=GT(31);cd(5),wr(`headingLevel`,2)(`contentTemplate`,l),cd(4),wr(`ngModel`,o.searchTerm()),CM(),cd(),wr(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),CM(),cd(),wr(`disabled`,!o.groups().length),cd(2),wr(`checked`,o.themeOnly()),cd(3),gk(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),cd(2),hk(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),cd(4),bk(o.copyStatus()),cd(3),wr(`multiple`,!0),cd(),vb(o.groups()),cd(3),wr(`container`,i)(`boundary`,d)}},dependencies:[sl,PZ,RZ,EN,_e,jr,rn,Fr,$s,Qs,Zs,$n$1,S,ht,ml,Kn,F,ul,Ki,Yi,Xi,Us,Ot],styles:[`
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