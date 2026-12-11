import{t as F}from"./chunk-rGf4C4D8.js";import{t as mt}from"./chunk-Ch9Kc6_F.js";import{b as je$1,t as A}from"./main-MEEFEWGM.js";import{D as hn,R as rs,f as Ri,l as Ne$1,r as Ei}from"./chunk-D2L1ZTWt.js";import{C as Zn,K as ml,N as fl,dt as yl,n as At,o as Gn,tt as rl,u as Kn,ut as xl,x as Yn,z as hn$1}from"./chunk-DZJgBHVi.js";import{Cr as b,Et as Kt,Fn as WK,Hn as Wy,Ht as Nd,Ii as jn,Jn as Xm,Jo as z,Ka as rb,Ma as qE,Mt as Lo,N as EK,Na as qM,No as xD,Or as br,Pa as qN,Pn as W,Po as xK,Qt as P1,R as F$1,S as Bre,Sa as oe,Ti as hr,U as Fr,Xa as rl$1,Xo as zre,Y as Gl,Yn as Xt,Yr as ed,a as $e$1,at as Hre,ba as ob,ca as nb,cn as Ql,eo as sA,go as u1,gt as Jl,io as sb,ka as pr,ln as Qm,n as $N,nr as Z1,qn as Xl,so as sk,tt as HM,un as Qt,wa as ol,wi as ho,x as Br,za as r4}from"./chunk-CYvHp0iB.js";import{t as r}from"./chunk-C9yOwMO6.js";var I={size:24,strokeWidth:1.5,categories:[]};var we={color:`neutral`,variant:`tonal`};var Oe={color:`accent`,variant:`filled`};var ze=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var x=class d{initial=I;static ɵfac=function(t){return new(t||d)};static ɵprov=z({token:d,factory:d.ɵfac})};var Ae=[`results`];var De=[`catalogScroll`];var Re=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var We=()=>({name:`info`,color:`accent`,bgColor:`auto`});var Ve=d=>({text:d,toast:!0});var Fe=(d,n)=>n.id;function He(d,n){if(d&1&&(pr(0,`span`,39),ed(1,`bx-icon`,40),P1(2),Fr()),d&2){let t=n.$implicit;Gl(2),sk(t)}}function Ge(d,n){if(d&1){let t=ob();pr(0,`bx-chip`,41),ho(`selectedChange`,function(r){let l=ol(t).$implicit,N=Br();return rl$1(N.toggleCategory(l.id,r))}),Fr()}if(d&2){let t=n.$implicit,e=Br();hr(`label`,t.label)(`config`,e.selectedCategoryIds().has(t.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(t.id))(`deselectable`,!0)}}function $e(d,n){if(d&1){let t=ob();pr(0,`div`,11)(1,`div`,42),ed(2,`bx-icon`,43),Fr(),pr(3,`label`),P1(4,`Size `),pr(5,`output`),P1(6),Fr()(),pr(7,`input`,44),HM(),ho(`ngModelChange`,function(r){ol(t);let l=Br();return rl$1(l.customize({size:r}))}),Fr(),pr(8,`label`),P1(9,`Stroke width `),pr(10,`output`),P1(11),Fr()(),pr(12,`input`,16),HM(),ho(`ngModelChange`,function(r){ol(t);let l=Br();return rl$1(l.customize({strokeWidth:r}))}),Fr(),pr(13,`bx-select`,45),HM(),ho(`ngModelChange`,function(r){ol(t);let l=Br();return rl$1(l.customize({color:r}))}),Fr(),pr(14,`bx-slide-toggle`,46),HM(),ho(`ngModelChange`,function(r){ol(t);let l=Br();return rl$1(l.customize({background:r}))}),Fr(),pr(15,`div`,47)(16,`h3`),P1(17,`Angular code`),Fr(),pr(18,`button`,48),ho(`copied`,function(){ol(t);let r=Br();return rl$1(r.copyStatus.set(``))})(`copyFailed`,function(){ol(t);let r=Br();return rl$1(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),P1(19,` Copy `),Fr()(),pr(20,`pre`,49),ed(21,`code`,50),Fr(),pr(22,`p`,51),P1(23),Fr(),pr(24,`dl`,52)(25,`dt`),P1(26,`Identifier`),Fr(),pr(27,`dd`)(28,`code`),P1(29),Fr()(),pr(30,`dt`),P1(31,`Categories`),Fr(),pr(32,`dd`),P1(33),Fr()()()}if(d&2){let t=n,e=Br();Gl(),Xt(`preview-background`,e.details().background),Gl(),hr(`name`,t)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),Gl(),br(`for`,e.instanceId+`-detail-size`),Gl(2),br(`for`,e.instanceId+`-detail-size`),Gl(),nb(``,e.details().size,` px`),Gl(),hr(`id`,e.instanceId+`-detail-size`)(`ngModel`,e.details().size),qM(),Gl(),br(`for`,e.instanceId+`-detail-stroke`),Gl(2),br(`for`,e.instanceId+`-detail-stroke`),Gl(),sk(e.details().strokeWidth),Gl(),hr(`id`,e.instanceId+`-detail-stroke`)(`ngModel`,e.details().strokeWidth),qM(),Gl(),hr(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),qM(),Gl(),hr(`ngModel`,e.details().background),qM(),Gl(4),hr(`copyConfig`,sb(26,Ve,e.selectedCode())),Gl(3),hr(`appCodeHighlight`,e.selectedCode()),Gl(2),sk(e.copyStatus()),Gl(6),sk(t),Gl(4),sk(e.selectedCategoryLabels().join(`, `))}}function je(d,n){d&1&&ed(0,`app-readme`,53)}function Ue(d,n){if(d&1){let t=ob();pr(0,`button`,54),ho(`click`,function(){let r=ol(t).$implicit,l=Br();return rl$1(l.selectIcon(r))}),pr(1,`span`,55)(2,`span`,56),ed(3,`bx-icon`,57),Fr(),pr(4,`span`,58),P1(5),Fr()()()}if(d&2){let t=n.$implicit,e=Br();Xt(`selected`,e.highlightedIcon()===t),hr(`surfaceEffects`,!1),br(`aria-pressed`,e.highlightedIcon()===t)(`aria-label`,`Customize `+t),Gl(3),hr(`name`,t)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),Gl(2),sk(t)}}function Ye(d,n){d&1&&(pr(0,`p`,37),P1(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Fr())}var Ne=class d{themeStudioService=b(je$1);iconCatalogPreferencesService=b(x);windowDimensionsService=b(Nd);allIcons=Bre;categoryLabels=new Map(Hre.map(n=>[n.id,n.label]));customizations=W(/* @__PURE__ */ new Map);results=r4(`results`);catalogScroll=r4(`catalogScroll`);instanceId=`icon-browser-${WK()}`;filtersPanelBreakpoints={"2xl":`push`};iconKey=n=>n;isOnSmallerScreen=F$1(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=F$1(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:240}));categoryChipConfig=we;selectedCategoryChipConfig=Oe;colors=ze;categories=Hre;activePanel=W(null);selectedIcon=W(null);scrollContainer=W(void 0);searchTerm=W(``);copyStatus=W(``);selectedSize=W(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=W(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=W(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=F$1(()=>new Set(this.selectedCategories()));highlightedIcon=F$1(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=F$1(()=>{let n=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),t=this.selectedCategoryIds();return this.allIcons.filter(e=>n.every(r=>e.includes(r))&&(!t.size||zre[e].some(r=>t.has(r))))});hasActiveFilters=F$1(()=>this.selectedCategories().length>0);details=F$1(()=>{let n=this.selectedIcon();return(n?this.customizations().get(n):void 0)??this.initialCustomization()});selectedCategoryLabels=F$1(()=>{let n=this.selectedIcon();return n?zre[n].map(t=>this.categoryLabels.get(t)??t):[]});selectedCode=F$1(()=>{let n=this.details(),t=[`name="${this.selectedIcon()??`blocks`}"`];return n.size!==24&&t.push(`[size]="${n.size}"`),n.strokeWidth!==1.5&&t.push(`[strokeWidth]="${n.strokeWidth}"`),t.push(`color="${n.color}"`),n.background&&t.push(`bgColor="auto"`),`<bx-icon ${t.join(` `)} />`});embedded=oe(!1);constructor(){$e$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Kt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),$e$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}onEscape(n){!this.embedded()||!this.activePanel()||n.defaultPrevented||(this.activePanel.set(null),n.preventDefault(),n.stopPropagation())}search(n){this.searchTerm.set(n),this.resetScroll()}filterCategories(n){this.selectedCategories.set(n?.slice(0,1)??[]),this.resetScroll()}toggleCategory(n,t){this.filterCategories(t?[n]:this.selectedCategories().filter(e=>e!==n))}selectIcon(n){this.customizations().has(n)||this.customizations.update(t=>new Map(t).set(n,this.initialCustomization())),this.selectedIcon.set(n),this.panelChanged(`details`,!0)}panelChanged(n,t){t?(this.themeStudioService.open.set(!1),this.activePanel.set(n)):this.activePanel()===n&&this.activePanel.set(null)}customize(n){let t=this.selectedIcon();t&&this.customizations.update(e=>new Map(e).set(t,r(r({},this.details()),n)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(I.size),this.selectedStrokeWidth.set(I.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let n=this.scrollContainer(),t=this.results()?.nativeElement;if(!n||!t)return;let r=n===n.ownerDocument.scrollingElement?0:n.getBoundingClientRect().top+n.clientTop,l=t.getBoundingClientRect().top-r;l<0&&n.scrollTo({top:Math.max(0,n.scrollTop+l),behavior:`instant`})}static ɵfac=function(t){return new(t||d)};static ɵcmp=Lo({type:d,selectors:[[`app-icon-browser`]],viewQuery:function(t,e){t&1&&Wy(e.results,Ae,5)(e.catalogScroll,De,5),t&2&&rb(2)},hostVars:2,hostBindings:function(t,e){t&1&&ho(`keydown.escape`,function(l){return e.onEscape(l)}),t&2&&Xt(`embedded`,e.embedded())},inputs:{embedded:[1,`embedded`]},features:[Qt([x])],decls:64,vars:54,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`glassiness`,`auto`,`placement`,`left`,`ariaLabel`,`Icon filters`,1,`filters-panel`,3,`openChange`,`panelId`,`labelledBy`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,1,`panel-title`,3,`id`],[1,`panel-controls`],[1,`slider-heading`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`id`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`data-bx-glass-quality`,`baseline`,`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,3,`openChange`,`labelledBy`,`headerIcon`,`width`,`open`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/shared/icon-browser/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(t,e){if(t&1&&(pr(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),ho(`openChange`,function(l){return e.panelChanged(`filters`,l)}),pr(3,`h2`,10),P1(4,`Filters`),Fr(),pr(5,`div`,11)(6,`h3`),P1(7,`Customize catalog`),Fr(),pr(8,`div`,12)(9,`label`),P1(10,`Icon size `),pr(11,`output`),P1(12),Fr()(),ed(13,`bx-icon`,13),Fr(),pr(14,`input`,14),HM(),ho(`ngModelChange`,function(l){return e.selectedSize.set(l)}),Fr(),pr(15,`div`,12)(16,`label`),P1(17,`Stroke width `),pr(18,`output`),P1(19),Fr()(),ed(20,`bx-icon`,15),Fr(),pr(21,`input`,16),HM(),ho(`ngModelChange`,function(l){return e.selectedStrokeWidth.set(l)}),Fr(),pr(22,`bx-collapsible`,17),Xl(23,He,3,1,`ng-template`,null,1,sA),pr(25,`div`,18),Xm(26,Ge,1,4,`bx-chip`,19,Fe),Fr(),pr(28,`p`,20),P1(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Fr()()(),pr(30,`div`,21)(31,`button`,22),ho(`click`,function(){return e.resetFilters()}),P1(32,`Reset all`),Fr()()(),pr(33,`bx-side-panel`,23,2),ho(`openChange`,function(l){return e.panelChanged(`details`,l)}),pr(35,`h2`,10),P1(36),Fr(),Ql(37,$e,34,28,`div`,11),pr(38,`div`,21)(39,`button`,22),ho(`click`,function(){return e.resetCustomization()}),P1(40,`Reset customization`),Fr()()(),pr(41,`div`,24,3)(43,`div`,25,4)(45,`bx-page-container`,26)(46,`bx-page-header`,27),ed(47,`bx-collapsible`,28),Xl(48,je,1,0,`ng-template`,null,5,sA),pr(50,`p`,29),P1(51),Fr()(),pr(52,`div`,30)(53,`button`,31),ho(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),ed(54,`bx-icon`,32),P1(55,` Filters `),Fr(),pr(56,`bx-search-input`,33),HM(),ho(`ngModelChange`,function(l){return e.search(l??``)}),Fr()(),pr(57,`div`,34,6)(59,`bx-virtual-collection`,35,7),Xl(61,Ue,6,9,`ng-template`,36),Fr(),Ql(62,Ye,2,0,`p`,37),Fr()()(),ed(63,`app-scroll-to-top`,38),Fr()()),t&2){let r,l=u1(2),N=u1(24),ke=u1(34),V=u1(44),Te=u1(49),Ee=u1(58),Le=u1(60);Gl(),hr(`panelId`,e.instanceId+`-icon-filters-panel`)(`labelledBy`,e.instanceId+`-icon-filters-title`)(`headerIcon`,Z1(52,Re))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),Gl(2),hr(`id`,e.instanceId+`-icon-filters-title`),Gl(6),br(`for`,e.instanceId+`-catalog-size`),Gl(2),br(`for`,e.instanceId+`-catalog-size`),Gl(),nb(``,e.selectedSize(),` px`),Gl(2),hr(`id`,e.instanceId+`-catalog-size`)(`ngModel`,e.selectedSize()),qM(),Gl(2),br(`for`,e.instanceId+`-catalog-stroke`),Gl(2),br(`for`,e.instanceId+`-catalog-stroke`),Gl(),sk(e.selectedStrokeWidth()),Gl(2),hr(`id`,e.instanceId+`-catalog-stroke`)(`ngModel`,e.selectedStrokeWidth()),qM(),Gl(),hr(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,N),Gl(4),Qm(e.categories),Gl(7),hr(`labelledBy`,e.instanceId+`-icon-details-title`)(`headerIcon`,Z1(53,We))(`width`,420)(`open`,e.activePanel()===`details`),Gl(2),hr(`id`,e.instanceId+`-icon-details-title`),Gl(),sk(e.selectedIcon()??`Icon details`),Gl(),Jl((r=e.selectedIcon())?37:-1,r),Gl(8),hr(`size`,e.embedded()?`full`:`xl`)(`showBreadcrumbs`,!e.embedded())(`autoResolveTitlesFromNavigation`,!e.embedded()),Gl(),hr(`autoResolveTitlesFromNavigation`,!e.embedded()),Gl(),hr(`headingLevel`,2)(`contentTemplate`,Te),Gl(4),nb(``,e.filteredIcons().length,` icons`),Gl(2),hr(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),br(`aria-controls`,e.instanceId+`-icon-filters-panel`)(`aria-expanded`,e.activePanel()===`filters`),Gl(3),hr(`ngModel`,e.searchTerm()),qM(),Gl(3),jn(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),hr(`items`,e.filteredIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,V),Gl(2),hr(`bxVirtualItem`,Le),Gl(),Jl(e.filteredIcons().length?-1:62),Gl(),hr(`container`,V)(`boundary`,Ee)(`suppressed`,e.activePanel()===`filters`&&l.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&ke.currentLayoutMode()===`overlay`)}},dependencies:[ml,hn$1,mt,xD,EK,qE,$N,xK,qN,hn,Ei,Ne$1,A,Gn,rl,fl,yl,xl,Yn,Zn,Kn,Ri,rs,At,F],styles:[`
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
.filters-panel[_ngcontent-%COMP%] {
  --%NS%bx-refraction-reflection-opacity: 0;
  --%NS%bx-refraction-dispersion: 0;
}
.filters-panel.local-panel[_ngcontent-%COMP%] {
  transition: none;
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
  contain: layout paint style;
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
}
.embedded[_nghost-%COMP%] {
  --%NS%bx-container-padding: 0px;
}`]})};export{Ne as t};