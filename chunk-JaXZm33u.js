import{t as j}from"./chunk-CTwJKXXQ.js";import{a as L,c as _,i as J,o as N,r as F,s as R}from"./chunk-D6fje_Sz.js";import{t as mt}from"./chunk-NWU2Ahf4.js";import{c as f,l as je}from"./main-U2ONR3X7.js";import{C as gr,E as hn$1,G as we,H as us,L as rs}from"./chunk-DLYSIgPk.js";import{A as Wt,B as gr$1,F as br,H as hr,K as kl,P as bl,S as Rl,U as ii,Z as pl,_ as Mn$1,a as Al,at as vl,tt as si,w as Sl}from"./chunk-C_aPgau2.js";import{$n as ZC,Dn as WG,Do as vw,Dr as bi,F as Eh,Fn as X,Gn as Y,I as Ew,Io as xo,L as FX,Lo as xr,Lt as Oa,Mr as cd,Na as qk,Oa as pt,Oi as hl,P as Eb,Pa as qo,Qo as zo,S as Ce,Sa as pE,St as Mb,Ti as h,Wr as dX,X as H,Xi as lA,Yi as ko,Yo as zA,Zo as zn$1,Zr as eW,Zt as Ra,_n as Ua,b as CT,c as $e,ca as mX,cr as _T,d as $r,di as fe,dn as Tb,do as uR,er as ZG,f as Ab,g as B,gt as KG,h as Ak,hn as UG,io as ti,j as Dd,ja as qG,jo as wi,ki as hr$1,kt as Na,l as $k,mi as gE,n as $G,nr as Zd,oo as to,pi as gA,po as uc,qn as Yd,rt as Ib,sr as Zq,ti as eo,to as tR,tr as ZO,tt as Ho,ui as fd,vn as Ue,x as Cb,xn as Uo,xo as vX,yi as gl,yn as Uk,za as re}from"./chunk-D30htLlX.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function gn(){let t=vX.flatMap(a=>{return mn(a.group.startsWith(`Palette · `)?a.group.slice(10):void 0,!1,a.group).map(S=>({id:a.name,name:a.name,reference:a.reference,category:a.category,group:S,kind:a.kind,scope:`${a.scope} \xB7 ${a.themeEditable?`Theme control`:`Advanced inventory`}`,defaults:[...a.defaults,...a.fallbacks.map(v=>`Fallback: ${v}`)],companion:``,companionReference:``,search:a.sources.join(` `)}))}),n=KG.flatMap(a=>{let u=ZC(a),S=wi(a);return mn(S?a.replace(/-\d+$/,``):void 0,!0,`Semantic pairs`).map(v=>({id:`pair:${a}`,name:a,reference:uc(a),companion:u,companionReference:uc(u),category:`pairs`,group:v,kind:`pair`,scope:S?`Palette companion rule`:Object.hasOwn(Eh,a)?`Explicit semantic mapping`:`Default surface companion`,defaults:[],search:``}))}),e=Object.entries(ko).map(([a,u])=>({id:`breakpoint:${a}`,name:a,reference:`@include respond-up(${a}) { /* styles */ }`,category:`breakpoints`,group:`Responsive breakpoints`,kind:`breakpoint`,scope:`Sass only · not a CSS variable`,defaults:[`${u}px`],companion:``,companionReference:``,search:``})),o=eW.map(a=>({id:`class:${a}`,name:`.${a}`,reference:a,category:`utilities`,group:/^bx-(bg|text|border)-/.test(a)?`Color utility classes`:`Layout and accessibility utility classes`,kind:`utility`,scope:`CSS class`,defaults:[],companion:``,companionReference:``,search:``})),i=R.map(a=>a.value),l={spacing:Object.keys(qG),radii:Object.keys(pE),geometry:Object.keys(UG),shadows:Object.keys($G),layers:Object.keys(WG)};return[...t,...n,...e,...o].sort((a,u)=>{let S=i.indexOf(a.category)-i.indexOf(u.category),v=L.indexOf(a.group),J=L.indexOf(u.group),fn=(v<0?100:v)-(J<0?100:J)||a.group.localeCompare(u.group),G=l[a.category],bn=G?G.indexOf(a.name.slice(a.name.lastIndexOf(`-`)+1))-G.indexOf(u.name.slice(u.name.lastIndexOf(`-`)+1)):0;return S||fn||bn||a.name.localeCompare(u.name,`en`,{numeric:!0})}).map(a=>s(r({},a),{search:[a.name,a.search,a.reference,a.category,a.group,a.kind,a.scope,a.companion,a.name.includes(`bg-`)?`background backgrounds`:``,...a.defaults].join(` `).toLowerCase()}))}function mn(t,n,e){if(!t)return[e];let o=Zd.filter(i=>{let l=ZG[i.id];return l.brand===t||l.accent===t});return o.length?o.map(i=>`${n?`Theme companions`:`Theme palettes`} \xB7 ${i.label}`):t===`primary`||t===`accent`?[n?`Current theme companions · Primary / Accent`:`Current theme · Primary / Accent`]:[`${n?`Palette companions`:`Other palettes`} \xB7 ${t}`]}var A=class t{document=h(Y);browser=pt(h(Ue));initialThemeOnly=this.restoreThemeOnly();saveThemeOnly(n){if(this.browser)try{this.document.defaultView?.localStorage.setItem(_,String(n))}catch{}}restoreThemeOnly(){if(!this.browser)return!0;try{return this.document.defaultView?.localStorage.getItem(_)!==`false`}catch{return!0}}static ɵfac=function(e){return new(e||t)};static ɵprov=H({token:t,factory:t.ɵfac})};var _n=t=>({$implicit:t});var hn=()=>[];var yn=(t,n)=>n.id;function vn(t,n){t&1&&Oa(0,`app-readme`,28)}function xn(t,n){if(t&1&&(hr$1(0,`div`,29)(1,`h2`),zA(2),$r(),Oa(3,`bx-divider`,33),$r()),t&2){let e=qo().$implicit,o=qo();cd(2),qk(o.categoryTitle(e.entries[0].category)),cd(),zo(`decorative`,!0)}}function kn(t,n){if(t&1&&(hr$1(0,`span`,34)(1,`span`),zA(2),$r()()),t&2){let e=n.$implicit;cd(2),qk(e)}}function Sn(t,n){if(t&1&&Oa(0,`bx-tag`,35),t&2){let e=n.$implicit;zo(`text`,e)(`focusable`,!1)(`opaque`,!0)}}function Tn(t,n){if(t&1&&Eb(0,Sn,1,3,`bx-tag`,35,lA),t&2){let e=qo().$implicit,o=qo();Cb(o.groupTags(e))}}function wn(t,n){if(t&1&&(hr$1(0,`div`,37),ti(1,38),$r()),t&2){let e=n.$implicit;qo(3);let o=gA(34);cd(),zo(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,Ab(2,_n,e))}}function On(t,n){if(t&1&&(hr$1(0,`div`,36),Eb(1,wn,2,4,`div`,37,yn),$r()),t&2){let e=qo().$implicit;eo(`color-grid`,e.entries[0].kind===`color`),xr(`aria-label`,`Tokens in `+e.label),cd(),Cb(e.entries)}}function Mn(t,n){if(t&1&&ti(0,38),t&2){let e=n.$implicit;qo(3);let o=gA(34);zo(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,Ab(2,_n,e))}}function En(t,n){if(t&1){let e=Ib();hr$1(0,`button`,43),xo(`click`,function(){hl(e);let i=qo(2).$implicit,l=qo();return gl(l.renderMore(i))}),zA(1),$r()}if(t&2){let e=qo(2).$implicit;cd(),Tb(`Show more `,e.label,` tokens`)}}function Pn(t,n){if(t&1){let e=Ib();hr$1(0,`div`,39),xo(`scrollEnd`,function(){hl(e);let i=qo().$implicit,l=qo();return gl(l.renderMore(i))}),hr$1(1,`bx-virtual-collection`,40,8),fd(3,Mn,1,4,`ng-template`,41),$r(),Ra(4,En,2,1,`button`,42),$r()}if(t&2){let e=gA(2),o=qo().$implicit,i=qo(),l=gA(3);zo(`infiniteScrollContainer`,l)(`infiniteScrollDisabled`,(i.visibleChunks().get(o.id)?.length??0)>=o.chunks.length)(`infiniteScrollRevision`,i.visibleEntries().get(o.id))(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),cd(),zo(`items`,i.visibleEntries().get(o.id)??tR(12,hn))(`trackBy`,i.entryKey)(`config`,o.entries[0].kind===`color`?i.colorVirtualConfig():o.entries[0].kind===`utility`?i.utilityVirtualConfig:i.tokenVirtualConfig)(`scrollContainer`,l),xr(`aria-label`,`Tokens in `+o.label),cd(2),zo(`bxVirtualItem`,e),cd(),Na((i.visibleChunks().get(o.id)?.length??0)<o.chunks.length?4:-1)}}function Nn(t,n){if(t&1){let e=Ib();Ra(0,xn,4,2,`div`,29),hr$1(1,`bx-accordion-item`,30),xo(`expandedChange`,function(i){let l=hl(e).$implicit,p=qo();return gl(p.toggleGroup(l.id,i))}),fd(2,kn,3,1,`ng-template`,null,6,uR)(4,Tn,2,0,`ng-template`,null,7,uR),Ra(6,On,3,3,`div`,31)(7,Pn,5,13,`div`,32),$r()}if(t&2){let e=n.$implicit,o=n.$index,i=gA(3),l=gA(5),p=qo();Na(o===0||p.groups()[o-1].entries[0].category!==e.entries[0].category?0:-1),cd(),zo(`title`,e.label)(`titleTemplate`,i)(`trailingTemplate`,l)(`headingLevel`,3)(`expanded`,p.isExpanded(e)),cd(5),Na(p.isExpanded(e)&&e.entries.length<=p.directGroupLimit?6:p.isExpanded(e)?7:-1)}}function In(t,n){t&1&&(hr$1(0,`bx-card`,26)(1,`h2`),zA(2,`No tokens found`),$r(),hr$1(3,`p`),zA(4,`Try fewer words or clear the category filter to show all tokens.`),$r()()),t&2&&zo(`surfaceEffects`,!1)}function Bn(t,n){if(t&1&&(hr$1(0,`span`,44),zA(1),$r()),t&2){let e=n.$implicit;zo(`bxTooltip`,e.disabled?`Disabled in the "Theme controls only" mode.`:``),cd(),qk(e.resolvedStr)}}function Rn(t,n){if(t&1){let e=Ib();hr$1(0,`bx-menu-item`,54),xo(`action`,function(){hl(e);let i=qo().$implicit,l=qo(2).$implicit,p=qo();return gl(p.copy(l,i))}),$r()}if(t&2){let e=qo().$implicit,o=qo(2).$implicit,i=qo();zo(`label`,i.copyLabel(o,e))}}function $n(t,n){if(t&1&&Ra(0,Rn,1,1,`bx-menu-item`,53),t&2){let e=n.$implicit,o=qo(2).$implicit,i=qo();Na(i.canCopy(o,e)?0:-1)}}function An(t,n){if(t&1&&(hr$1(0,`bx-menu`),Eb(1,$n,1,1,null,null,lA),$r()),t&2){let e=qo(2);cd(),Cb(e.copyFormats)}}function Vn(t,n){if(t&1&&Oa(0,`div`,55),t&2){let e=qo().$implicit;zn$1(`background-color`,e.reference)}}function Fn(t,n){if(t&1&&(hr$1(0,`div`,47),Oa(1,`span`)(2,`span`),$r()),t&2){let e=qo().$implicit;cd(),zn$1(`background-color`,e.reference),cd(),zn$1(`background-color`,e.companionReference)}}function Ln(t,n){if(t&1&&(hr$1(0,`div`,48),Oa(1,`span`),$r()),t&2){let e=qo().$implicit;cd(),zn$1(`border-radius`,e.reference)}}function Dn(t,n){if(t&1&&(hr$1(0,`div`,49),Oa(1,`span`),$r()),t&2){let e=qo().$implicit;cd(),zn$1(`box-shadow`,e.reference)}}function zn(t,n){if(t&1&&(hr$1(0,`div`,50),Oa(1,`span`),$r()),t&2){let e=qo().$implicit;cd(),zn$1(`inline-size`,e.reference)}}function Gn(t,n){if(t&1&&(hr$1(0,`code`,52),zA(1),$r()),t&2){let e=qo().$implicit,o=qo();cd(),qk(o.colors()[e.name]?.hex||o.liveValues()[e.name])}}function jn(t,n){if(t&1&&(hr$1(0,`code`,57),zA(1),$r()),t&2){let e=qo(2).$implicit;cd(),Tb(`↔ `,e.companion)}}function Wn(t,n){if(t&1&&(hr$1(0,`pre`,58),Oa(1,`code`,61),$r()),t&2){let e=qo(2).$implicit;cd(),zo(`appCodeHighlight`,e.reference)}}function Hn(t,n){if(t&1&&(hr$1(0,`code`,59),zA(1),$r()),t&2){let e=qo(2).$implicit;cd(),qk(e.reference)}}function Kn(t,n){if(t&1&&(hr$1(0,`code`,59),zA(1),$r()),t&2){let e=qo(2).$implicit;cd(),qk(e.companionReference)}}function Un(t,n){if(t&1&&(hr$1(0,`code`,60),zA(1),$r()),t&2){let e=qo(2).$implicit,o=qo();cd(),qk(o.liveValues()[e.name])}}function Yn(t,n){if(t&1&&(hr$1(0,`code`),zA(1),$r()),t&2){let e=n.$implicit;cd(),qk(e)}}function qn(t,n){if(t&1&&(hr$1(0,`bx-collapsible`,63),xo(`contextmenu`,function(o){return o.stopPropagation()})(`pointerdown`,function(o){return o.stopPropagation()}),Eb(1,Yn,2,1,`code`,null,lA),$r()),t&2){let e=qo(3).$implicit;zo(`headingLevel`,5),cd(),Cb(e.defaults)}}function Xn(t,n){if(t&1&&(hr$1(0,`code`,60),zA(1),$r()),t&2){let e=qo(3).$implicit;cd(),qk(e.defaults[0])}}function Qn(t,n){if(t&1&&Ra(0,qn,3,1,`bx-collapsible`,62)(1,Xn,2,1,`code`,60),t&2){let e=qo(2).$implicit;Na(e.defaults.length>1?0:1)}}function Zn(t,n){if(t&1&&(hr$1(0,`p`,56),zA(1),$r(),Ra(2,jn,2,1,`code`,57),Ra(3,Wn,2,1,`pre`,58)(4,Hn,2,1,`code`,59),Ra(5,Kn,2,1,`code`,59),Ra(6,Un,2,1,`code`,60)(7,Qn,2,1)),t&2){let e=qo().$implicit,o=qo();cd(),qk(e.scope),cd(),Na(e.companion?2:-1),cd(),Na(e.kind===`breakpoint`?3:4),cd(2),Na(e.companionReference?5:-1),cd(),Na(o.liveValues()[e.name]?6:e.defaults.length?7:-1)}}function Jn(t,n){if(t&1&&(hr$1(0,`bx-card`,45),fd(1,An,3,0,`ng-template`,null,9,uR),Ra(3,Vn,1,2,`div`,46)(4,Fn,3,4,`div`,47)(5,Ln,2,2,`div`,48)(6,Dn,2,2,`div`,49)(7,zn,2,2,`div`,50),hr$1(8,`div`,51)(9,`h4`)(10,`code`),zA(11),$r()(),Ra(12,Gn,2,1,`code`,52)(13,Zn,8,5),$r()()),t&2){let e,o=n.$implicit,i=gA(2),l=qo();zo(`ariaDescribedBy`,l.copyHelpId)(`surfaceEffects`,!1)(`opaque`,!0)(`bxContextMenu`,i)(`ariaLabel`,o.name),xr(`data-token`,o.id),cd(3),Na((e=o.kind)===`color`?3:e===`pair`?4:e===`radius`?5:e===`shadow`?6:e===`spacing`?7:-1),cd(8),qk(o.name),cd(),Na(o.kind===`color`?12:13)}}var un=class t{bxA11yService=h(Uo);isXsMobile=h(Yd).isXsMobile;themeStudioService=h(je);clipboard=h(gr);tokenCatalogPreferencesService=h(A);nativeElement=h(Ce).nativeElement;themingService=h(bi);entries=gn();themeNames=new Set(gE);themeCategories=new Set(this.entries.filter(n=>this.themeNames.has(n.name)).map(n=>n.category));liveTokens=vX.filter(n=>n.scope===`global`||n.scope===`theme`);colorCache=/* @__PURE__ */ new Map;normalizedLiveValues=B(()=>new Map(Object.entries(this.liveValues()).map(([n,e])=>[n,e.toLowerCase()])));colorSearch=B(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.liveTokens){let o=this.resolveColor(e.name);o&&n.set(e.name,`${o.hex} ${o.rgb} ${o.rgba}`)}return n});viewports=Zq(Al);copyHelpId=`token-copy-help-${FX()}`;entryKey=n=>n.id;directGroupLimit=16;colorVirtualConfig=B(()=>({layout:`grid`,minColumnWidth:`10rem`,estimatedRowHeight:this.isXsMobile()?125:145,overscan:240}));utilityVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:116,overscan:240};tokenVirtualConfig={layout:`grid`,minColumnWidth:`15rem`,estimatedRowHeight:576,overscan:240};copyFormats=F;variableCount=vX.length;searchTerm=X(``);copyStatus=X(``);themeOnly=X(this.tokenCatalogPreferencesService.initialThemeOnly);selectedCategories=X([]);liveValues=X({});expansionOverrides=X(/* @__PURE__ */ new Map);categories=B(()=>R.map(n=>s(r({},n),{disabled:this.themeOnly()&&!this.themeCategories.has(n.value)})));filteredEntries=B(()=>{let n=this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean),e=this.selectedCategories(),o=this.themeOnly(),i=n.length?this.normalizedLiveValues():void 0,l=n.some(p=>/#|rgba?\(/.test(p))?this.colorSearch():void 0;return this.entries.filter(p=>{if(o&&!this.themeNames.has(p.name)||e.length&&!e.includes(p.category))return!1;if(!n.length||n.every(v=>p.search.includes(v)))return!0;let a=p.reference.startsWith(`var(`)?p.reference.slice(4,-1):p.name,u=p.companionReference.slice(4,-1),S=`${p.search} ${i?.get(a)??``} ${i?.get(u)??``} ${l?.get(a)??``} ${l?.get(u)??``}`;return n.every(v=>S.includes(v))})});groups=B(()=>{let n=/* @__PURE__ */ new Map;for(let e of this.filteredEntries()){let o=`${e.category} / ${e.group}`,i=n.get(o)??[];i.push(e),n.set(o,i)}return[...n].map(([e,o])=>({id:e,label:this.resolveGroupLabel(o[0].group),total:o.length,entries:o,chunks:Array.from({length:Math.ceil(o.length/24)},(i,l)=>({id:`${e}:${l}`,entries:o.slice(l*24,(l+1)*24)}))}))});renderedChunks=Dd({source:this.groups,computation:()=>/* @__PURE__ */ new Map});visibleChunks=B(()=>new Map(this.groups().map(n=>[n.id,n.chunks.slice(0,this.renderedChunks().get(n.id)??2)])));visibleEntries=B(()=>new Map([...this.visibleChunks()].map(([n,e])=>[n,e.flatMap(o=>o.entries)])));colors=B(()=>{let n={},o=[...this.groups().flatMap(i=>i.entries.length<=this.directGroupLimit&&this.isExpanded(i)?i.entries:[]),...this.viewports().flatMap(i=>i.renderedItems())];for(let i of o)for(let l of[i.reference,i.companionReference]){if(!l.startsWith(`var(`))continue;let p=l.slice(4,-1),a=this.resolveColor(p);a&&(n[p]=a)}return n});filters=re({});embedded=re(!1);filtersChange=vw();filtersApplied=!1;colorContext=null;constructor(){$e(()=>{let n=this.filters();fe(()=>this.applyFilters(n))}),Ew(()=>{if(this.themeStudioService.revision(),this.themingService.activeTheme(),this.themingService.palette(),this.themingService.highContrast(),this.themingService.appearance(),this.bxA11yService.isReducedMotion(),!this.colorContext){let o=this.nativeElement.ownerDocument.createElement(`canvas`);o.width=1,o.height=1,this.colorContext=o.getContext(`2d`,{willReadFrequently:!0})}let n=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement),e={};for(let o of this.liveTokens){let i=n?.getPropertyValue(o.name).trim()??``;e[o.name]=i===`currentColor`?n?.color??``:i}this.colorCache.clear(),this.liveValues.set(e)})}copy(n,e){let i=(n.kind===`pair`?[n.reference,n.companionReference]:[n.reference]).map(p=>{let a=p.startsWith(`var(`)?p.slice(4,-1):p;return e===`variable`?p:e===`name`?a:this.colors()[a]?.[e]});if(i.some(p=>p===void 0)){this.copyStatus.set(`Cannot resolve ${e} for ${n.name}. Choose Copy CSS variable or Copy token name.`);return}let l=i.join(`
`);this.copyStatus.set(this.clipboard.copy(l)?`Copied ${n.name} as ${e}.`:`Copy failed. Select and copy this value: ${l}`)}copyLabel(n,e){return n.kind===`utility`?`Copy class`:n.kind===`breakpoint`?`Copy Sass`:J[e]}categoryTitle(n){let e=this.categories().find(o=>o.value===n);return typeof e?.label==`string`?e.label:n}canCopy(n,e){return n.kind===`utility`||n.kind===`breakpoint`?e===`variable`:e===`variable`||e===`name`||!!(this.colors()[n.reference.slice(4,-1)]&&(n.kind!==`pair`||this.colors()[n.companionReference.slice(4,-1)]))}groupTags(n){let e=n.entries[0].group.split(` · `)[0],o=[],i=e.includes(`palette`)||e.includes(`theme`)||e===`Theme companions`,l=e.startsWith(`Current theme`)||!this.themingService.highContrast()&&i&&n.label===this.themingService.paletteLabel();return l&&o.push(`Current theme`),n.entries[0].kind===`pair`?o.push(`Companions`):i&&!l&&o.push(`Palette`),o}isExpanded(n){return this.expansionOverrides().get(n.id)??this.groups()[0]?.id===n.id}collapseAll(){this.expansionOverrides.set(new Map(this.groups().map(n=>[n.id,!1])))}updateSearch(n){this.searchTerm.set(n),this.expansionOverrides.set(/* @__PURE__ */ new Map),this.emitFilters()}updateCategories(n){this.selectedCategories.set((n??[]).filter(e=>!this.themeOnly()||this.themeCategories.has(e))),this.emitFilters()}updateThemeOnly(n){this.themeOnly.set(n),this.tokenCatalogPreferencesService.saveThemeOnly(n),this.updateCategories(this.selectedCategories())}renderMore(n){this.renderedChunks.update(e=>new Map(e).set(n.id,Math.min(n.chunks.length,(e.get(n.id)??2)+2)))}toggleGroup(n,e){this.expansionOverrides.update(o=>new Map(o).set(n,e))}applyFilters(n){let e=n.themeOnly??this.tokenCatalogPreferencesService.initialThemeOnly,o=n.categories??[],i=this.themeOnly()!==e,l=this.searchTerm()!==(n.search??``);this.themeOnly.set(e),this.searchTerm.set(n.search??``),this.selectedCategories.set([...new Set(o)].filter(p=>R.some(a=>a.value===p)&&(!e||this.themeCategories.has(p)))),!this.filtersApplied||i?this.expansionOverrides.set(new Map(e?this.groups().map(p=>[p.id,!0]):[])):l&&this.expansionOverrides.set(/* @__PURE__ */ new Map),this.filtersApplied=!0}emitFilters(){this.filtersChange.emit({search:this.searchTerm(),categories:this.selectedCategories(),themeOnly:this.themeOnly()})}resolveGroupLabel(n){let e=n.indexOf(` · `);return e<0?n===`Semantic pairs`?`Semantic`:n:n.slice(e+3).split(` `).map(i=>i.charAt(0).toUpperCase()+i.slice(1)).join(` `)}resolveColor(n){let e=this.liveValues()[n];if(!(!e||!this.colorContext))return this.colorCache.has(e)||this.colorCache.set(e,f(e,this.colorContext)??null),this.colorCache.get(e)??void 0}static ɵfac=function(e){return new(e||t)};static ɵcmp=Ho({type:t,selectors:[[`app-token-browser`]],viewQuery:function(e,o){e&1&&Ak(o.viewports,Al,5),e&2&&Mb()},hostVars:2,hostBindings:function(e,o){e&2&&eo(`embedded`,o.embedded())},inputs:{filters:[1,`filters`],embedded:[1,`embedded`]},outputs:{filtersChange:`filtersChange`},features:[to([A])],decls:35,vars:25,consts:[[`tokenRegion`,``],[`tokenScroll`,``],[`documentation`,``],[`tokenResults`,``],[`categoryOption`,``],[`tokenCard`,``],[`groupTitle`,``],[`groupStatus`,``],[`tokenRows`,``],[`copyActions`,``],[`tabindex`,`-1`,1,`token-region`],[`tabindex`,`-1`,1,`token-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse the semantic tokens, palette colors, spacing, shapes, and motion values that power Blocks.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Using and extending Blocks tokens`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`label`,`Theme controls only`,`hint`,`Show shared colors, borders, corners, shadows, and spacing for creating themes. Turn off to browse component hooks, effects, and other advanced tokens.`,`subscriptSizing`,`dynamic`,1,`theme-filter`,3,`checkedChange`,`checked`],[1,`catalog-summary`],[`role`,`status`],[1,`catalog-note`,3,`id`],[`role`,`status`,1,`copy-status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search tokens`,`placeholder`,`Search names, palettes, roles, or values…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`optionTemplate`,`ngModel`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`tabindex`,`-1`,1,`token-results`],[1,`catalog-groups`,3,`multiple`],[1,`empty-results`,3,`surfaceEffects`],[3,`container`,`boundary`],[`path`,`projects/playground/src/app/components/shared/token-browser/README.md`],[1,`catalog-category-heading`],[1,`token-group`,3,`expandedChange`,`title`,`titleTemplate`,`trailingTemplate`,`headingLevel`,`expanded`],[`role`,`list`,1,`token-grid`,3,`color-grid`],[`bxInfiniteScroll`,``,3,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`decorative`],[1,`group-heading`],[`size`,`small`,`color`,`neutral`,3,`text`,`focusable`,`opaque`],[`role`,`list`,1,`token-grid`],[`role`,`listitem`,1,`token-grid-item`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`category-option-label`,3,`bxTooltip`],[`role`,`group`,`aria-haspopup`,`menu`,`tabindex`,`0`,1,`token-card`,3,`ariaDescribedBy`,`surfaceEffects`,`opaque`,`bxContextMenu`,`ariaLabel`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`,3,`background-color`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`pair-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`radius-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`shape-preview`,`shadow-preview`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`space-preview`],[1,`token-content`],[1,`token-color-value`],[3,`label`],[3,`action`,`label`],[`bxCardMedia`,``,`aria-hidden`,`true`,1,`token-swatch`],[1,`token-scope`],[1,`companion`],[`tabindex`,`0`,`aria-label`,`Responsive Sass example`,1,`playground-code-block`,`token-code`],[1,`token-reference`],[1,`token-value`],[`language`,`scss`,3,`appCodeHighlight`],[`title`,`Source defaults`,1,`token-metadata`,3,`headingLevel`],[`title`,`Source defaults`,1,`token-metadata`,3,`contextmenu`,`pointerdown`,`headingLevel`]],template:function(e,o){if(e&1&&(hr$1(0,`div`,10,0)(2,`div`,11,1)(4,`bx-page-container`,12)(5,`bx-page-header`,13),Oa(6,`bx-collapsible`,14),fd(7,vn,1,0,`ng-template`,null,2,uR),hr$1(9,`bx-slide-toggle`,15),xo(`checkedChange`,function(l){return o.updateThemeOnly(l)}),$r(),hr$1(10,`div`,16)(11,`p`,17),zA(12),$r(),hr$1(13,`p`),zA(14),$r()(),hr$1(15,`p`,18),zA(16,` Right-click a card or touch and hold to choose a copy format. or focus a card and press Shift + F10. Colors follow the current theme. `),$r(),hr$1(17,`p`,19),zA(18),$r()(),hr$1(19,`div`,20)(20,`bx-search-input`,21),CT(),xo(`ngModelChange`,function(l){return o.updateSearch(l)}),$r(),hr$1(21,`bx-multi-select`,22),CT(),xo(`ngModelChange`,function(l){return o.updateCategories(l)}),$r(),hr$1(22,`button`,23),xo(`click`,function(){return o.collapseAll()}),zA(23,`Collapse all`),$r()(),hr$1(24,`div`,24,3)(26,`bx-accordion`,25),Eb(27,Nn,8,7,null,null,yn,!1,In,5,1,`bx-card`,26),$r()()()(),Oa(30,`app-scroll-to-top`,27),$r(),fd(31,Bn,2,2,`ng-template`,null,4,uR)(33,Jn,14,9,`ng-template`,null,5,uR)),e&2){let i=gA(3),l=gA(8),p=gA(25),a=gA(32);cd(4),zo(`size`,o.embedded()?`full`:`xl`)(`showBreadcrumbs`,!o.embedded())(`autoResolveTitlesFromNavigation`,!o.embedded()),cd(),zo(`autoResolveTitlesFromNavigation`,!o.embedded()),cd(),zo(`headingLevel`,2)(`contentTemplate`,l),cd(3),zo(`checked`,o.themeOnly()),cd(3),$k(``,o.filteredEntries().length,` results in `,o.groups().length,` groups · `,o.variableCount,` CSS variables`),cd(2),Uk(``,o.themingService.paletteLabel(),` · `,o.themingService.activeTheme()),cd(),zo(`id`,o.copyHelpId),cd(3),qk(o.copyStatus()),cd(2),zo(`ngModel`,o.searchTerm()),_T(),cd(),zo(`clearable`,!0)(`showSelectAll`,!1)(`options`,o.categories())(`optionTemplate`,a)(`ngModel`,o.selectedCategories()),_T(),cd(),zo(`disabled`,!o.groups().length),cd(4),zo(`multiple`,!0),cd(),Cb(o.groups()),cd(3),zo(`container`,i)(`boundary`,p)}},dependencies:[Rl,Mn$1,mX,dX,ZO,Ua,we,us,hn$1,rs,bl,Sl,vl,ii,N,mt,Al,si,j,kl,br,hr,gr$1,pl,Wt],styles:[`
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
}`]})};export{un as t};