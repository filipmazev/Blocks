import{t as j}from"./chunk-BJQ1BqZv.js";import{t as mt}from"./chunk-CeHDUO5Y.js";import{b as je$1,t as A}from"./main-LJVZLG37.js";import{D as hn,R as rs,f as Ri,l as Ne$1,r as Ei}from"./chunk-Bk7dbfT1.js";import{C as Zn,K as ml,N as fl,dt as yl,n as At,o as Gn,tt as rl,u as Kn,ut as xl,x as Yn,z as hn$1}from"./chunk-DxkDE0Dc.js";import{$i as n4,$t as Ql,An as W,Ct as L1,Gr as ed,H as Fr,Ha as rb,Hn as Xm,Ka as rl$1,Ko as zM,L as F,Na as qre,Ot as Lo,Qa as sb,Ro as yD,Sa as p1,Sr as br,Un as Xt,Vn as Xl,Wn as YK,Wo as z,Wt as On,X as Gl,Xn as Yy,Yo as zre,Zi as mr,_a as oe,_n as UE,_t as K1,b as CK,bi as ik,en as Qm,ha as ob,ho as ur,i as $e$1,kn as Vre,kt as Lr,mi as iA,mt as Jl,oa as nb,q as GN,tn as Qt,ui as ho,vn as UM,vr as b,xt as Kt,ya as ol,yn as UN,zo as yK,zt as Nd}from"./chunk-3aguDioN.js";import{t as r}from"./chunk-C9yOwMO6.js";var I={size:24,strokeWidth:1.5,categories:[]};var we={color:`neutral`,variant:`tonal`};var Oe={color:`accent`,variant:`filled`};var ze=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var M=class l{initial=I;static ɵfac=function(t){return new(t||l)};static ɵprov=z({token:l,factory:l.ɵfac})};var Le=[`results`];var Ae=[`catalogScroll`];var De=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Re=()=>({name:`info`,color:`accent`,bgColor:`auto`});var We=l=>({text:l,toast:!0});var Ve=(l,n)=>n.id;function Fe(l,n){if(l&1&&(ur(0,`span`,39),ed(1,`bx-icon`,40),L1(2),Lr()),l&2){let t=n.$implicit;Gl(2),ik(t)}}function He(l,n){if(l&1){let t=ob();ur(0,`bx-chip`,41),ho(`selectedChange`,function(r){let c=ol(t).$implicit,T=Fr(2);return rl$1(T.toggleCategory(c.id,r))}),Lr()}if(l&2){let t=n.$implicit,e=Fr(2);br(`label`,t.label)(`config`,e.selectedCategoryIds().has(t.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(t.id))(`deselectable`,!0)}}function Ge(l,n){if(l&1){let t=ob();ur(0,`div`,11)(1,`h3`),L1(2,`Customize catalog`),Lr(),ur(3,`div`,30)(4,`label`),L1(5,`Icon size `),ur(6,`output`),L1(7),Lr()(),ed(8,`bx-icon`,31),Lr(),ur(9,`input`,32),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.selectedSize.set(r))}),Lr(),ur(10,`div`,30)(11,`label`),L1(12,`Stroke width `),ur(13,`output`),L1(14),Lr()(),ed(15,`bx-icon`,33),Lr(),ur(16,`input`,34),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.selectedStrokeWidth.set(r))}),Lr(),ur(17,`bx-collapsible`,35),Xl(18,Fe,3,1,`ng-template`,null,7,iA),ur(20,`div`,36),Xm(21,He,1,4,`bx-chip`,37,Ve),Lr(),ur(23,`p`,38),L1(24,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Lr()()()}if(l&2){let t=p1(19),e=Fr();Gl(4),mr(`for`,e.instanceId+`-catalog-size`),Gl(2),mr(`for`,e.instanceId+`-catalog-size`),Gl(),nb(``,e.selectedSize(),` px`),Gl(2),br(`id`,e.instanceId+`-catalog-size`)(`ngModel`,e.selectedSize()),UM(),Gl(2),mr(`for`,e.instanceId+`-catalog-stroke`),Gl(2),mr(`for`,e.instanceId+`-catalog-stroke`),Gl(),ik(e.selectedStrokeWidth()),Gl(2),br(`id`,e.instanceId+`-catalog-stroke`)(`ngModel`,e.selectedStrokeWidth()),UM(),Gl(),br(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,t),Gl(4),Qm(e.categories)}}function $e(l,n){if(l&1){let t=ob();ur(0,`div`,11)(1,`div`,42),ed(2,`bx-icon`,43),Lr(),ur(3,`label`),L1(4,`Size `),ur(5,`output`),L1(6),Lr()(),ur(7,`input`,44),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.customize({size:r}))}),Lr(),ur(8,`label`),L1(9,`Stroke width `),ur(10,`output`),L1(11),Lr()(),ur(12,`input`,34),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.customize({strokeWidth:r}))}),Lr(),ur(13,`bx-select`,45),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.customize({color:r}))}),Lr(),ur(14,`bx-slide-toggle`,46),zM(),ho(`ngModelChange`,function(r){ol(t);let c=Fr();return rl$1(c.customize({background:r}))}),Lr(),ur(15,`div`,47)(16,`h3`),L1(17,`Angular code`),Lr(),ur(18,`button`,48),ho(`copied`,function(){ol(t);let r=Fr();return rl$1(r.copyStatus.set(``))})(`copyFailed`,function(){ol(t);let r=Fr();return rl$1(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),L1(19,` Copy `),Lr()(),ur(20,`pre`,49),ed(21,`code`,50),Lr(),ur(22,`p`,51),L1(23),Lr(),ur(24,`dl`,52)(25,`dt`),L1(26,`Identifier`),Lr(),ur(27,`dd`)(28,`code`),L1(29),Lr()(),ur(30,`dt`),L1(31,`Categories`),Lr(),ur(32,`dd`),L1(33),Lr()()()}if(l&2){let t=n,e=Fr();Gl(),Xt(`preview-background`,e.details().background),Gl(),br(`name`,t)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),Gl(),mr(`for`,e.instanceId+`-detail-size`),Gl(2),mr(`for`,e.instanceId+`-detail-size`),Gl(),nb(``,e.details().size,` px`),Gl(),br(`id`,e.instanceId+`-detail-size`)(`ngModel`,e.details().size),UM(),Gl(),mr(`for`,e.instanceId+`-detail-stroke`),Gl(2),mr(`for`,e.instanceId+`-detail-stroke`),Gl(),ik(e.details().strokeWidth),Gl(),br(`id`,e.instanceId+`-detail-stroke`)(`ngModel`,e.details().strokeWidth),UM(),Gl(),br(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),UM(),Gl(),br(`ngModel`,e.details().background),UM(),Gl(4),br(`copyConfig`,sb(26,We,e.selectedCode())),Gl(3),br(`appCodeHighlight`,e.selectedCode()),Gl(2),ik(e.copyStatus()),Gl(6),ik(t),Gl(4),ik(e.selectedCategoryLabels().join(`, `))}}function je(l,n){l&1&&ed(0,`app-readme`,53)}function Ue(l,n){if(l&1){let t=ob();ur(0,`button`,54),ho(`click`,function(){let r=ol(t).$implicit,c=Fr();return rl$1(c.selectIcon(r))}),ur(1,`span`,55)(2,`span`,56),ed(3,`bx-icon`,57),Lr(),ur(4,`span`,58),L1(5),Lr()()()}if(l&2){let t=n.$implicit,e=Fr();Xt(`selected`,e.highlightedIcon()===t),mr(`aria-pressed`,e.highlightedIcon()===t)(`aria-label`,`Customize `+t),Gl(3),br(`name`,t)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth())(`animated`,!1),Gl(2),ik(t)}}function Ye(l,n){l&1&&(ur(0,`p`,28),L1(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Lr())}var Ne=class l{themeStudioService=b(je$1);iconCatalogPreferencesService=b(M);windowDimensionsService=b(Nd);allIcons=Vre;categoryLabels=new Map(zre.map(n=>[n.id,n.label]));customizations=W(/* @__PURE__ */ new Map);results=n4(`results`);catalogScroll=n4(`catalogScroll`);instanceId=`icon-browser-${YK()}`;filtersPanelBreakpoints={"2xl":`push`};iconKey=n=>n;isOnSmallerScreen=F(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=F(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:240}));categoryChipConfig=we;selectedCategoryChipConfig=Oe;colors=ze;categories=zre;activePanel=W(null);filtersMounted=W(!1);selectedIcon=W(null);scrollContainer=W(void 0);searchTerm=W(``);copyStatus=W(``);selectedSize=W(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=W(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=W(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=F(()=>new Set(this.selectedCategories()));highlightedIcon=F(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=F(()=>{let n=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),t=this.selectedCategoryIds();return this.allIcons.filter(e=>n.every(r=>e.includes(r))&&(!t.size||qre[e].some(r=>t.has(r))))});hasActiveFilters=F(()=>this.selectedCategories().length>0);details=F(()=>{let n=this.selectedIcon();return(n?this.customizations().get(n):void 0)??this.initialCustomization()});selectedCategoryLabels=F(()=>{let n=this.selectedIcon();return n?qre[n].map(t=>this.categoryLabels.get(t)??t):[]});selectedCode=F(()=>{let n=this.details(),t=[`name="${this.selectedIcon()??`blocks`}"`];return n.size!==24&&t.push(`[size]="${n.size}"`),n.strokeWidth!==1.5&&t.push(`[strokeWidth]="${n.strokeWidth}"`),t.push(`color="${n.color}"`),n.background&&t.push(`bgColor="auto"`),`<bx-icon ${t.join(` `)} />`});embedded=oe(!1);constructor(){$e$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Kt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),$e$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}onEscape(n){!this.embedded()||!this.activePanel()||n.defaultPrevented||(this.activePanel.set(null),n.preventDefault(),n.stopPropagation())}search(n){this.searchTerm.set(n),this.resetScroll()}filterCategories(n){this.selectedCategories.set(n?.slice(0,1)??[]),this.resetScroll()}toggleCategory(n,t){this.filterCategories(t?[n]:this.selectedCategories().filter(e=>e!==n))}selectIcon(n){this.customizations().has(n)||this.customizations.update(t=>new Map(t).set(n,this.initialCustomization())),this.selectedIcon.set(n),this.panelChanged(`details`,!0)}panelChanged(n,t){t?(n===`filters`&&this.filtersMounted.set(!0),this.themeStudioService.open.set(!1),this.activePanel.set(n)):this.activePanel()===n&&this.activePanel.set(null)}customize(n){let t=this.selectedIcon();t&&this.customizations.update(e=>new Map(e).set(t,r(r({},this.details()),n)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(I.size),this.selectedStrokeWidth.set(I.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let n=this.scrollContainer(),t=this.results()?.nativeElement;if(!n||!t)return;let r=n===n.ownerDocument.scrollingElement?0:n.getBoundingClientRect().top+n.clientTop,c=t.getBoundingClientRect().top-r;c<0&&n.scrollTo({top:Math.max(0,n.scrollTop+c),behavior:`instant`})}static ɵfac=function(t){return new(t||l)};static ɵcmp=Lo({type:l,selectors:[[`app-icon-browser`]],viewQuery:function(t,e){t&1&&Yy(e.results,Le,5)(e.catalogScroll,Ae,5),t&2&&rb(2)},hostVars:2,hostBindings:function(t,e){t&1&&ho(`keydown.escape`,function(c){return e.onEscape(c)}),t&2&&Xt(`embedded`,e.embedded())},inputs:{embedded:[1,`embedded`]},features:[Qt([M])],decls:40,vars:42,consts:[[`filtersPanel`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[`categoryHeading`,``],[1,`catalog-layout`],[`glassiness`,`auto`,`placement`,`left`,`ariaLabel`,`Icon filters`,3,`openChange`,`panelId`,`labelledBy`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,1,`panel-title`,3,`id`],[1,`panel-controls`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,3,`openChange`,`labelledBy`,`headerIcon`,`width`,`open`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[3,`container`,`boundary`,`suppressed`],[1,`slider-heading`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`id`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`data-bx-glass-quality`,`baseline`,`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/shared/icon-browser/README.md`],[`type`,`button`,1,`icon-card`,3,`click`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`,`animated`],[1,`icon-name`]],template:function(t,e){if(t&1&&(ur(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),ho(`openChange`,function(c){return e.panelChanged(`filters`,c)}),ur(3,`h2`,10),L1(4,`Filters`),Lr(),Ql(5,Ge,25,13,`div`,11),ur(6,`div`,12)(7,`button`,13),ho(`click`,function(){return e.resetFilters()}),L1(8,`Reset all`),Lr()()(),ur(9,`bx-side-panel`,14,1),ho(`openChange`,function(c){return e.panelChanged(`details`,c)}),ur(11,`h2`,10),L1(12),Lr(),Ql(13,$e,34,28,`div`,11),ur(14,`div`,12)(15,`button`,13),ho(`click`,function(){return e.resetCustomization()}),L1(16,`Reset customization`),Lr()()(),ur(17,`div`,15,2)(19,`div`,16,3)(21,`bx-page-container`,17)(22,`bx-page-header`,18),ed(23,`bx-collapsible`,19),Xl(24,je,1,0,`ng-template`,null,4,iA),ur(26,`p`,20),L1(27),Lr()(),ur(28,`div`,21)(29,`button`,22),ho(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),ed(30,`bx-icon`,23),L1(31,` Filters `),Lr(),ur(32,`bx-search-input`,24),zM(),ho(`ngModelChange`,function(c){return e.search(c??``)}),Lr()(),ur(33,`div`,25,5)(35,`bx-virtual-collection`,26,6),Xl(37,Ue,6,9,`ng-template`,27),Lr(),Ql(38,Ye,2,0,`p`,28),Lr()()(),ed(39,`app-scroll-to-top`,29),Lr()()),t&2){let r,c=p1(2),T=p1(10),V=p1(20),ke=p1(25),Te=p1(34),Ee=p1(36);Gl(),br(`panelId`,e.instanceId+`-icon-filters-panel`)(`labelledBy`,e.instanceId+`-icon-filters-title`)(`headerIcon`,K1(40,De))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),Gl(2),br(`id`,e.instanceId+`-icon-filters-title`),Gl(2),Jl(e.filtersMounted()?5:-1),Gl(4),br(`labelledBy`,e.instanceId+`-icon-details-title`)(`headerIcon`,K1(41,Re))(`width`,420)(`open`,e.activePanel()===`details`),Gl(2),br(`id`,e.instanceId+`-icon-details-title`),Gl(),ik(e.selectedIcon()??`Icon details`),Gl(),Jl((r=e.selectedIcon())?13:-1,r),Gl(8),br(`size`,e.embedded()?`full`:`xl`)(`showBreadcrumbs`,!e.embedded())(`autoResolveTitlesFromNavigation`,!e.embedded()),Gl(),br(`autoResolveTitlesFromNavigation`,!e.embedded()),Gl(),br(`headingLevel`,2)(`contentTemplate`,ke),Gl(4),nb(``,e.filteredIcons().length,` icons`),Gl(2),br(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),mr(`aria-controls`,e.instanceId+`-icon-filters-panel`)(`aria-expanded`,e.activePanel()===`filters`),Gl(3),br(`ngModel`,e.searchTerm()),UM(),Gl(3),On(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),br(`items`,e.filteredIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,V),Gl(2),br(`bxVirtualItem`,Ee),Gl(),Jl(e.filteredIcons().length?-1:38),Gl(),br(`container`,V)(`boundary`,Te)(`suppressed`,e.activePanel()===`filters`&&c.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&T.currentLayoutMode()===`overlay`)}},dependencies:[ml,hn$1,mt,yD,CK,UE,GN,yK,UN,hn,Ei,Ne$1,A,Gn,rl,fl,yl,xl,Yn,Zn,Kn,Ri,rs,At,j],styles:[`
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
  inline-size: 100%;
  min-block-size: calc(var(--%NS%catalog-icon-size, 24px) + 5rem);
  block-size: auto;
  padding: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-surface);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  font: inherit;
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
}
.embedded[_nghost-%COMP%]   .catalog-toolbar[_ngcontent-%COMP%]   bx-search-input[_ngcontent-%COMP%] {
  --%NS%bx-refraction-treatment: local;
  --%NS%bx-refraction-reflection-opacity: 0;
}`]})};export{Ne as t};