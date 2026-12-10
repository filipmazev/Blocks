import{t as F}from"./chunk-KQmBJArO.js";import{E as je$1,t as S}from"./main-5NW4XECT.js";import{t as mt}from"./chunk-2OnQ2nIx.js";import{U as ts,j as ki,o as Me,r as Ii,z as pn}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{$ as nl,B as fl,D as Zn,P as bn,V as gl,W as hl,a as Gn,at as qn,dt as vl,n as At,rt as pl,x as Wn}from"./chunk-BNXUTiF9.js";import{$a as sl,$r as ed,$t as Qy,An as We$1,Bn as YE,Cn as V1,Ei as jd,Et as Lo,F as ED,Fi as kre,Ii as lA,J as G,Ka as sK,Ln as Xt,Ma as r4,No as wa,On as WM,Oo as vre,Ra as rb,Ta as qN,Vi as lb,Vo as yre,Vr as db,Wn as Yl,Wr as dk,Zt as Qt,_o as ub,_r as b,a as $N,bo as uk,di as ho,do as td,dt as J1,gt as Jl,i as $M,ia as nl$1,jr as cb,pa as od,q as Fr,qi as mr,t as $,ta as nb,tt as H,vr as b1,vt as Jt,wr as br,x as Br,xo as ur,ya as pd,zi as lK}from"./chunk-DtCsjIPm.js";import{t as r}from"./chunk-C9yOwMO6.js";var x={size:24,strokeWidth:1.5,categories:[]};var ze={color:`neutral`,variant:`tonal`};var Ne={color:`accent`,variant:`filled`};var ke=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var I=class c{initial=x;static ɵfac=function(n){return new(n||c)};static ɵprov=H({token:c,factory:c.ɵfac})};var Re=[`results`];var We=[`catalogScroll`];var Ve=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Fe=()=>({name:`info`,color:`accent`,bgColor:`auto`});var He=c=>({text:c,toast:!0});var Ge=(c,t)=>t.id;function Be(c,t){if(c&1&&(ur(0,`span`,42),od(1,`bx-icon`,43),V1(2),Fr()),c&2){let n=t.$implicit;Yl(2),dk(n)}}function je(c,t){if(c&1){let n=cb();ur(0,`bx-chip`,44),ho(`selectedChange`,function(r){let s=nl$1(n).$implicit,N=Br();return sl(N.toggleCategory(s.id,r))}),Fr()}if(c&2){let n=t.$implicit,e=Br();br(`label`,n.label)(`config`,e.selectedCategoryIds().has(n.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(n.id))(`deselectable`,!0)}}function $e(c,t){if(c&1){let n=cb();ur(0,`div`,11)(1,`div`,45),od(2,`bx-icon`,46),Fr(),ur(3,`label`,47),V1(4,`Size `),ur(5,`output`,47),V1(6),Fr()(),ur(7,`input`,48),$M(),ho(`ngModelChange`,function(r){nl$1(n);let s=Br();return sl(s.customize({size:r}))}),Fr(),ur(8,`label`,49),V1(9,`Stroke width `),ur(10,`output`,49),V1(11),Fr()(),ur(12,`input`,50),$M(),ho(`ngModelChange`,function(r){nl$1(n);let s=Br();return sl(s.customize({strokeWidth:r}))}),Fr(),ur(13,`bx-select`,51),$M(),ho(`ngModelChange`,function(r){nl$1(n);let s=Br();return sl(s.customize({color:r}))}),Fr(),ur(14,`bx-slide-toggle`,52),$M(),ho(`ngModelChange`,function(r){nl$1(n);let s=Br();return sl(s.customize({background:r}))}),Fr(),ur(15,`div`,53)(16,`h3`),V1(17,`Angular code`),Fr(),ur(18,`button`,54),ho(`copied`,function(){nl$1(n);let r=Br();return sl(r.copyStatus.set(``))})(`copyFailed`,function(){nl$1(n);let r=Br();return sl(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),V1(19,` Copy `),Fr()(),ur(20,`pre`,55),od(21,`code`,56),Fr(),ur(22,`p`,57),V1(23),Fr(),ur(24,`dl`,58)(25,`dt`),V1(26,`Identifier`),Fr(),ur(27,`dd`)(28,`code`),V1(29),Fr()(),ur(30,`dt`),V1(31,`Categories`),Fr(),ur(32,`dd`),V1(33),Fr()()()}if(c&2){let n=t,e=Br();Yl(),Qt(`preview-background`,e.details().background),Yl(),br(`name`,n)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),Yl(4),db(``,e.details().size,` px`),Yl(),br(`ngModel`,e.details().size),WM(),Yl(4),dk(e.details().strokeWidth),Yl(),br(`ngModel`,e.details().strokeWidth),WM(),Yl(),br(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),WM(),Yl(),br(`ngModel`,e.details().background),WM(),Yl(4),br(`copyConfig`,ub(20,He,e.selectedCode())),Yl(3),br(`appCodeHighlight`,e.selectedCode()),Yl(2),dk(e.copyStatus()),Yl(6),dk(n),Yl(4),dk(e.selectedCategoryLabels().join(`, `))}}function Ue(c,t){c&1&&od(0,`app-readme`,59)}function Ye(c,t){if(c&1){let n=cb();ur(0,`button`,60),ho(`click`,function(){let r=nl$1(n).$implicit,s=Br();return sl(s.selectIcon(r))}),ur(1,`span`,61)(2,`span`,62),od(3,`bx-icon`,63),Fr(),ur(4,`span`,64),V1(5),Fr()()()}if(c&2){let n=t.$implicit,e=Br();Qt(`selected`,e.highlightedIcon()===n),br(`surfaceEffects`,!1),mr(`aria-pressed`,e.highlightedIcon()===n)(`aria-label`,`Customize `+n),Yl(3),br(`name`,n)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),Yl(2),dk(n)}}function Qe(c,t){c&1&&(ur(0,`p`,39),V1(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Fr())}function Ke(c,t){if(c&1){let n=cb();ur(0,`div`,40)(1,`button`,24),ho(`click`,function(){nl$1(n);let r=Br();return sl(r.renderMore())}),V1(2,`Show more icons`),Fr()()}}var Te=class c{themeStudioService=b(je$1);iconCatalogPreferencesService=b(I);windowDimensionsService=b(jd);allIcons=vre;batchSize=72;categoryLabels=new Map(yre.map(t=>[t.id,t.label]));customizations=$(/* @__PURE__ */ new Map);results=r4(`results`);catalogScroll=r4(`catalogScroll`);filtersPanelBreakpoints={"2xl":`push`};iconKey=t=>t;isOnSmallerScreen=G(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=G(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:800}));categoryChipConfig=ze;selectedCategoryChipConfig=Ne;colors=ke;categories=yre;activePanel=$(null);selectedIcon=$(null);scrollContainer=$(void 0);searchTerm=$(``);copyStatus=$(``);selectedSize=$(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=$(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=$(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=G(()=>new Set(this.selectedCategories()));highlightedIcon=G(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=G(()=>{let t=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),n=this.selectedCategoryIds();return this.allIcons.filter(e=>t.every(r=>e.includes(r))&&(!n.size||kre[e].some(r=>n.has(r))))});renderedCount=pd({source:this.filteredIcons,computation:()=>this.batchSize});hasActiveFilters=G(()=>this.selectedCategories().length>0);visibleIcons=G(()=>this.filteredIcons().slice(0,this.renderedCount()));hasMore=G(()=>this.visibleIcons().length<this.filteredIcons().length);details=G(()=>{let t=this.selectedIcon();return(t?this.customizations().get(t):void 0)??this.initialCustomization()});selectedCategoryLabels=G(()=>{let t=this.selectedIcon();return t?kre[t].map(n=>this.categoryLabels.get(n)??n):[]});selectedCode=G(()=>{let t=this.details(),n=[`name="${this.selectedIcon()??`blocks`}"`];return t.size!==24&&n.push(`[size]="${t.size}"`),t.strokeWidth!==1.5&&n.push(`[strokeWidth]="${t.strokeWidth}"`),n.push(`color="${t.color}"`),t.background&&n.push(`bgColor="auto"`),`<bx-icon ${n.join(` `)} />`});constructor(){We$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Xt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),We$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}search(t){this.searchTerm.set(t),this.resetScroll()}filterCategories(t){this.selectedCategories.set(t?.slice(0,1)??[]),this.resetScroll()}toggleCategory(t,n){this.filterCategories(n?[t]:this.selectedCategories().filter(e=>e!==t))}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filteredIcons().length))}selectIcon(t){this.customizations().has(t)||this.customizations.update(n=>new Map(n).set(t,this.initialCustomization())),this.selectedIcon.set(t),this.panelChanged(`details`,!0)}panelChanged(t,n){n?(this.themeStudioService.open.set(!1),this.activePanel.set(t)):this.activePanel()===t&&this.activePanel.set(null)}customize(t){let n=this.selectedIcon();n&&this.customizations.update(e=>new Map(e).set(n,r(r({},this.details()),t)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(x.size),this.selectedStrokeWidth.set(x.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let t=this.scrollContainer(),n=this.results()?.nativeElement;if(!t||!n)return;let r=t===t.ownerDocument.scrollingElement?0:t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-r;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||c)};static ɵcmp=Lo({type:c,selectors:[[`app-icon-catalog`]],viewQuery:function(n,e){n&1&&Qy(e.results,Re,5)(e.catalogScroll,We,5),n&2&&lb(2)},features:[Jt([I])],decls:65,vars:45,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`placement`,`left`,`panelId`,`icon-filters-panel`,`ariaLabel`,`Icon filters`,`labelledBy`,`icon-filters-title`,3,`openChange`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-filters-title`,1,`panel-title`],[1,`panel-controls`],[1,`slider-heading`],[`for`,`catalog-size`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`catalog-stroke`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,`labelledBy`,`icon-details-title`,3,`openChange`,`headerIcon`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-details-title`,1,`panel-title`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,`aria-controls`,`icon-filters-panel`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[1,`catalog-more`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`for`,`detail-size`],[`id`,`detail-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`detail-stroke`],[`id`,`detail-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/screens/icon-catalog/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(n,e){if(n&1&&(ur(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),ho(`openChange`,function(s){return e.panelChanged(`filters`,s)}),ur(3,`h2`,10),V1(4,`Filters`),Fr(),ur(5,`div`,11)(6,`h3`),V1(7,`Customize catalog`),Fr(),ur(8,`div`,12)(9,`label`,13),V1(10,`Icon size `),ur(11,`output`,13),V1(12),Fr()(),od(13,`bx-icon`,14),Fr(),ur(14,`input`,15),$M(),ho(`ngModelChange`,function(s){return e.selectedSize.set(s)}),Fr(),ur(15,`div`,12)(16,`label`,16),V1(17,`Stroke width `),ur(18,`output`,16),V1(19),Fr()(),od(20,`bx-icon`,17),Fr(),ur(21,`input`,18),$M(),ho(`ngModelChange`,function(s){return e.selectedStrokeWidth.set(s)}),Fr(),ur(22,`bx-collapsible`,19),Jl(23,Be,3,1,`ng-template`,null,1,lA),ur(25,`div`,20),rb(26,je,1,4,`bx-chip`,21,Ge),Fr(),ur(28,`p`,22),V1(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Fr()()(),ur(30,`div`,23)(31,`button`,24),ho(`click`,function(){return e.resetFilters()}),V1(32,`Reset all`),Fr()()(),ur(33,`bx-side-panel`,25,2),ho(`openChange`,function(s){return e.panelChanged(`details`,s)}),ur(35,`h2`,26),V1(36),Fr(),ed(37,$e,34,22,`div`,11),ur(38,`div`,23)(39,`button`,24),ho(`click`,function(){return e.resetCustomization()}),V1(40,`Reset customization`),Fr()()(),ur(41,`div`,27,3)(43,`div`,28,4)(45,`bx-page-container`)(46,`bx-page-header`,29),od(47,`bx-collapsible`,30),Jl(48,Ue,1,0,`ng-template`,null,5,lA),ur(50,`p`,31),V1(51),Fr()(),ur(52,`div`,32)(53,`button`,33),ho(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),od(54,`bx-icon`,34),V1(55,` Filters `),Fr(),ur(56,`bx-search-input`,35),$M(),ho(`ngModelChange`,function(s){return e.search(s??``)}),Fr()(),ur(57,`div`,36,6),ho(`scrollEnd`,function(){return e.renderMore()}),ur(59,`bx-virtual-collection`,37,7),Jl(61,Ye,6,9,`ng-template`,38),Fr(),ed(62,Qe,2,0,`p`,39),ed(63,Ke,3,0,`div`,40),Fr()()(),od(64,`app-scroll-to-top`,41),Fr()()),n&2){let r,s=b1(2),N=b1(24),Ee=b1(34),F=b1(44),we=b1(49),Le=b1(58),De=b1(60);Yl(),br(`headerIcon`,J1(43,Ve))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),Yl(11),db(``,e.selectedSize(),` px`),Yl(2),br(`ngModel`,e.selectedSize()),WM(),Yl(5),dk(e.selectedStrokeWidth()),Yl(2),br(`ngModel`,e.selectedStrokeWidth()),WM(),Yl(),br(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,N),Yl(4),nb(e.categories),Yl(7),br(`headerIcon`,J1(44,Fe))(`width`,420)(`open`,e.activePanel()===`details`),Yl(3),dk(e.selectedIcon()??`Icon details`),Yl(),td((r=e.selectedIcon())?37:-1,r),Yl(10),br(`headingLevel`,2)(`contentTemplate`,we),Yl(4),uk(`Showing `,e.visibleIcons().length,` of `,e.filteredIcons().length,` icons`),Yl(2),br(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),mr(`aria-expanded`,e.activePanel()===`filters`),Yl(3),br(`ngModel`,e.searchTerm()),WM(),Yl(),br(`infiniteScrollContainer`,e.scrollContainer())(`infiniteScrollDisabled`,!e.hasMore()||!e.scrollContainer())(`infiniteScrollRevision`,e.visibleIcons())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,400),Yl(2),wa(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),br(`items`,e.visibleIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,F),Yl(2),br(`bxVirtualItem`,De),Yl(),td(e.filteredIcons().length?-1:62),Yl(),td(e.hasMore()?63:-1),Yl(),br(`container`,F)(`boundary`,Le)(`suppressed`,e.activePanel()===`filters`&&s.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&Ee.currentLayoutMode()===`overlay`)}},dependencies:[pl,bn,mt,ED,lK,YE,$N,sK,qN,pn,Ii,Me,S,Wn,nl,hl,gl,fl,vl,Zn,Gn,qn,ki,ts,At,F],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  min-block-size: 0;
  block-size: 100%;
}
.filter-bar[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-4, 1rem);
  align-items: stretch;
}
.filter-bar[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  align-self: stretch;
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
}
.filter-bar[_ngcontent-%COMP%]   bx-search-input[_ngcontent-%COMP%] {
  flex: 1 1 16rem;
  min-inline-size: 0;
}
.catalog-summary[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  margin-block: var(--%NS%bx-space-4, 1rem);
}
.icon-card[_ngcontent-%COMP%] {
  min-block-size: calc(var(--%NS%catalog-icon-size, 24px) + 5rem);
  block-size: auto;
  padding: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-surface);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  cursor: pointer;
}
.icon-card-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.icon-card.selected[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-brand);
  box-shadow: inset 0 0 0 1px var(--%NS%bx-border-brand);
}
.icon-card[_ngcontent-%COMP%]:hover, 
.icon-card.selected[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-surface-alt);
}
.icon-card[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.icon-wrapper[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  min-block-size: calc(var(--%NS%catalog-icon-size, 24px) + 1rem);
}
.icon-name[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
.no-results[_ngcontent-%COMP%] {
  grid-column: 1/-1;
  padding: var(--%NS%bx-space-8, 2rem);
  text-align: center;
}
.catalog-more[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-6, 1.5rem);
}
.catalog-documentation[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.panel-title[_ngcontent-%COMP%] {
  font: inherit;
  margin: 0;
  overflow-wrap: anywhere;
}
.panel-controls[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  padding: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
}
.panel-controls[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.panel-controls[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.panel-controls[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1rem;
}
.panel-controls[_ngcontent-%COMP%]   input[type=range][_ngcontent-%COMP%] {
  inline-size: 100%;
  margin: 0;
}
.panel-controls[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.panel-controls[_ngcontent-%COMP%]   output[_ngcontent-%COMP%], 
.panel-controls[_ngcontent-%COMP%]   .control-hint[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.panel-controls[_ngcontent-%COMP%]   .playground-code-block[_ngcontent-%COMP%] {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.slider-heading[_ngcontent-%COMP%], 
.code-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.slider-heading[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], 
.code-heading[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  flex: 1;
}
.icon-preview[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  min-block-size: 12rem;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.icon-preview.preview-background[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-surface-alt);
}
.copy-status[_ngcontent-%COMP%] {
  min-block-size: 1.5em;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.icon-metadata[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin: 0;
}
.icon-metadata[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {
  font-weight: 600;
}
.icon-metadata[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-3, 0.75rem);
  overflow-wrap: anywhere;
  color: var(--%NS%bx-text-secondary);
}
@media (forced-colors: active) {
  .icon-card.selected[_ngcontent-%COMP%] {
    outline: 2px solid Highlight;
    outline-offset: -3px;
  }
}
.catalog-layout[_ngcontent-%COMP%], 
.catalog-region[_ngcontent-%COMP%] {
  block-size: 100%;
  min-block-size: 0;
  min-inline-size: 0;
}
.catalog-region[_ngcontent-%COMP%] {
  position: relative;
  outline: none;
}
.catalog-scroll[_ngcontent-%COMP%] {
  block-size: 100%;
  overflow: auto;
  overflow-anchor: none;
  overscroll-behavior: contain;
  outline: none;
}
.slider-heading[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  flex: none;
  color: var(--%NS%bx-text-secondary);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
}
.slider-heading[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: var(--%NS%bx-space-1, 0.25rem);
}
.category-heading[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.category-options[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
.category-options[_ngcontent-%COMP%]   bx-chip[_ngcontent-%COMP%] {
  --%NS%bx-chip-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  display: grid;
}`]})};export{Te as IconCatalog};