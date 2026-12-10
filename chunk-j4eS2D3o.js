import{t as F}from"./chunk-Dn_KS56Z.js";import{E as je$1,t as S}from"./main-UGAC7E2K.js";import{t as mt}from"./chunk-P4pitgWj.js";import{U as ts,j as ki,o as Me,r as Ii,z as pn}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{$ as nl,B as fl,D as Zn,P as bn,V as gl,W as hl,a as Gn,at as qn,dt as vl,n as At,rt as pl,x as Wn}from"./chunk-CKcB48DR.js";import{$n as Xl,Aa as q,Bi as jr,E as Dre,Fi as jM,J as Gy,Ka as s1,M as FE,Mt as LN,Oa as pr,Oo as wre,Qa as sk,Qt as Oo,Rr as cd,Tt as Kl,Vr as cr,Wn as Wt,Yi as lK,ao as tb,ci as fK,dr as Ym,ei as eb,fa as nk,fr as Yt,g as BN,ga as ob,ht as Jm,ja as q1,jo as xa,jr as b,jt as LM,kn as Ul,ln as Ql,lo as tl,lt as J1,m as B,r as $e$1,ri as el,si as fD,tn as Pr,tr as Xq,u as Ad,ui as fo,vn as T1,vo as ur,vr as Zl,wn as U,x as Cre,xr as Zt,yr as Zm}from"./chunk-BaxAIo72.js";import{t as r}from"./chunk-C9yOwMO6.js";var x={size:24,strokeWidth:1.5,categories:[]};var ze={color:`neutral`,variant:`tonal`};var Ne={color:`accent`,variant:`filled`};var ke=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var I=class c{initial=x;static ɵfac=function(n){return new(n||c)};static ɵprov=B({token:c,factory:c.ɵfac})};var Re=[`results`];var We=[`catalogScroll`];var Ve=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Fe=()=>({name:`info`,color:`accent`,bgColor:`auto`});var He=c=>({text:c,toast:!0});var Ge=(c,t)=>t.id;function Be(c,t){if(c&1&&(cr(0,`span`,42),Ql(1,`bx-icon`,43),T1(2),jr()),c&2){let n=t.$implicit;Ul(2),nk(n)}}function je(c,t){if(c&1){let n=Jm();cr(0,`bx-chip`,44),fo(`selectedChange`,function(r){let s=el(n).$implicit,N=Pr();return tl(N.toggleCategory(s.id,r))}),jr()}if(c&2){let n=t.$implicit,e=Pr();pr(`label`,n.label)(`config`,e.selectedCategoryIds().has(n.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(n.id))(`deselectable`,!0)}}function $e(c,t){if(c&1){let n=Jm();cr(0,`div`,11)(1,`div`,45),Ql(2,`bx-icon`,46),jr(),cr(3,`label`,47),T1(4,`Size `),cr(5,`output`,47),T1(6),jr()(),cr(7,`input`,48),jM(),fo(`ngModelChange`,function(r){el(n);let s=Pr();return tl(s.customize({size:r}))}),jr(),cr(8,`label`,49),T1(9,`Stroke width `),cr(10,`output`,49),T1(11),jr()(),cr(12,`input`,50),jM(),fo(`ngModelChange`,function(r){el(n);let s=Pr();return tl(s.customize({strokeWidth:r}))}),jr(),cr(13,`bx-select`,51),jM(),fo(`ngModelChange`,function(r){el(n);let s=Pr();return tl(s.customize({color:r}))}),jr(),cr(14,`bx-slide-toggle`,52),jM(),fo(`ngModelChange`,function(r){el(n);let s=Pr();return tl(s.customize({background:r}))}),jr(),cr(15,`div`,53)(16,`h3`),T1(17,`Angular code`),jr(),cr(18,`button`,54),fo(`copied`,function(){el(n);let r=Pr();return tl(r.copyStatus.set(``))})(`copyFailed`,function(){el(n);let r=Pr();return tl(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),T1(19,` Copy `),jr()(),cr(20,`pre`,55),Ql(21,`code`,56),jr(),cr(22,`p`,57),T1(23),jr(),cr(24,`dl`,58)(25,`dt`),T1(26,`Identifier`),jr(),cr(27,`dd`)(28,`code`),T1(29),jr()(),cr(30,`dt`),T1(31,`Categories`),jr(),cr(32,`dd`),T1(33),jr()()()}if(c&2){let n=t,e=Pr();Ul(),Yt(`preview-background`,e.details().background),Ul(),pr(`name`,n)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),Ul(4),tb(``,e.details().size,` px`),Ul(),pr(`ngModel`,e.details().size),LM(),Ul(4),nk(e.details().strokeWidth),Ul(),pr(`ngModel`,e.details().strokeWidth),LM(),Ul(),pr(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),LM(),Ul(),pr(`ngModel`,e.details().background),LM(),Ul(4),pr(`copyConfig`,ob(20,He,e.selectedCode())),Ul(3),pr(`appCodeHighlight`,e.selectedCode()),Ul(2),nk(e.copyStatus()),Ul(6),nk(n),Ul(4),nk(e.selectedCategoryLabels().join(`, `))}}function Ue(c,t){c&1&&Ql(0,`app-readme`,59)}function Ye(c,t){if(c&1){let n=Jm();cr(0,`button`,60),fo(`click`,function(){let r=el(n).$implicit,s=Pr();return tl(s.selectIcon(r))}),cr(1,`span`,61)(2,`span`,62),Ql(3,`bx-icon`,63),jr(),cr(4,`span`,64),T1(5),jr()()()}if(c&2){let n=t.$implicit,e=Pr();Yt(`selected`,e.highlightedIcon()===n),pr(`surfaceEffects`,!1),ur(`aria-pressed`,e.highlightedIcon()===n)(`aria-label`,`Customize `+n),Ul(3),pr(`name`,n)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),Ul(2),nk(n)}}function Qe(c,t){c&1&&(cr(0,`p`,39),T1(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),jr())}function Ke(c,t){if(c&1){let n=Jm();cr(0,`div`,40)(1,`button`,24),fo(`click`,function(){el(n);let r=Pr();return tl(r.renderMore())}),T1(2,`Show more icons`),jr()()}}var Te=class c{themeStudioService=b(je$1);iconCatalogPreferencesService=b(I);windowDimensionsService=b(Ad);allIcons=wre;batchSize=72;categoryLabels=new Map(Cre.map(t=>[t.id,t.label]));customizations=q(/* @__PURE__ */ new Map);results=Xq(`results`);catalogScroll=Xq(`catalogScroll`);filtersPanelBreakpoints={"2xl":`push`};iconKey=t=>t;isOnSmallerScreen=U(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=U(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:800}));categoryChipConfig=ze;selectedCategoryChipConfig=Ne;colors=ke;categories=Cre;activePanel=q(null);selectedIcon=q(null);scrollContainer=q(void 0);searchTerm=q(``);copyStatus=q(``);selectedSize=q(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=q(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=q(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=U(()=>new Set(this.selectedCategories()));highlightedIcon=U(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=U(()=>{let t=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),n=this.selectedCategoryIds();return this.allIcons.filter(e=>t.every(r=>e.includes(r))&&(!n.size||Dre[e].some(r=>n.has(r))))});renderedCount=cd({source:this.filteredIcons,computation:()=>this.batchSize});hasActiveFilters=U(()=>this.selectedCategories().length>0);visibleIcons=U(()=>this.filteredIcons().slice(0,this.renderedCount()));hasMore=U(()=>this.visibleIcons().length<this.filteredIcons().length);details=U(()=>{let t=this.selectedIcon();return(t?this.customizations().get(t):void 0)??this.initialCustomization()});selectedCategoryLabels=U(()=>{let t=this.selectedIcon();return t?Dre[t].map(n=>this.categoryLabels.get(n)??n):[]});selectedCode=U(()=>{let t=this.details(),n=[`name="${this.selectedIcon()??`blocks`}"`];return t.size!==24&&n.push(`[size]="${t.size}"`),t.strokeWidth!==1.5&&n.push(`[strokeWidth]="${t.strokeWidth}"`),n.push(`color="${t.color}"`),t.background&&n.push(`bgColor="auto"`),`<bx-icon ${n.join(` `)} />`});constructor(){$e$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Wt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),$e$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}search(t){this.searchTerm.set(t),this.resetScroll()}filterCategories(t){this.selectedCategories.set(t?.slice(0,1)??[]),this.resetScroll()}toggleCategory(t,n){this.filterCategories(n?[t]:this.selectedCategories().filter(e=>e!==t))}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filteredIcons().length))}selectIcon(t){this.customizations().has(t)||this.customizations.update(n=>new Map(n).set(t,this.initialCustomization())),this.selectedIcon.set(t),this.panelChanged(`details`,!0)}panelChanged(t,n){n?(this.themeStudioService.open.set(!1),this.activePanel.set(t)):this.activePanel()===t&&this.activePanel.set(null)}customize(t){let n=this.selectedIcon();n&&this.customizations.update(e=>new Map(e).set(n,r(r({},this.details()),t)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(x.size),this.selectedStrokeWidth.set(x.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let t=this.scrollContainer(),n=this.results()?.nativeElement;if(!t||!n)return;let r=t===t.ownerDocument.scrollingElement?0:t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-r;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||c)};static ɵcmp=Oo({type:c,selectors:[[`app-icon-catalog`]],viewQuery:function(n,e){n&1&&Gy(e.results,Re,5)(e.catalogScroll,We,5),n&2&&eb(2)},features:[Zt([I])],decls:65,vars:45,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`placement`,`left`,`panelId`,`icon-filters-panel`,`ariaLabel`,`Icon filters`,`labelledBy`,`icon-filters-title`,3,`openChange`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-filters-title`,1,`panel-title`],[1,`panel-controls`],[1,`slider-heading`],[`for`,`catalog-size`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`catalog-stroke`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,`labelledBy`,`icon-details-title`,3,`openChange`,`headerIcon`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-details-title`,1,`panel-title`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,`aria-controls`,`icon-filters-panel`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[1,`catalog-more`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`for`,`detail-size`],[`id`,`detail-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`detail-stroke`],[`id`,`detail-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/screens/icon-catalog/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(n,e){if(n&1&&(cr(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),fo(`openChange`,function(s){return e.panelChanged(`filters`,s)}),cr(3,`h2`,10),T1(4,`Filters`),jr(),cr(5,`div`,11)(6,`h3`),T1(7,`Customize catalog`),jr(),cr(8,`div`,12)(9,`label`,13),T1(10,`Icon size `),cr(11,`output`,13),T1(12),jr()(),Ql(13,`bx-icon`,14),jr(),cr(14,`input`,15),jM(),fo(`ngModelChange`,function(s){return e.selectedSize.set(s)}),jr(),cr(15,`div`,12)(16,`label`,16),T1(17,`Stroke width `),cr(18,`output`,16),T1(19),jr()(),Ql(20,`bx-icon`,17),jr(),cr(21,`input`,18),jM(),fo(`ngModelChange`,function(s){return e.selectedStrokeWidth.set(s)}),jr(),cr(22,`bx-collapsible`,19),Zl(23,Be,3,1,`ng-template`,null,1,J1),cr(25,`div`,20),Ym(26,je,1,4,`bx-chip`,21,Ge),jr(),cr(28,`p`,22),T1(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),jr()()(),cr(30,`div`,23)(31,`button`,24),fo(`click`,function(){return e.resetFilters()}),T1(32,`Reset all`),jr()()(),cr(33,`bx-side-panel`,25,2),fo(`openChange`,function(s){return e.panelChanged(`details`,s)}),cr(35,`h2`,26),T1(36),jr(),Kl(37,$e,34,22,`div`,11),cr(38,`div`,23)(39,`button`,24),fo(`click`,function(){return e.resetCustomization()}),T1(40,`Reset customization`),jr()()(),cr(41,`div`,27,3)(43,`div`,28,4)(45,`bx-page-container`)(46,`bx-page-header`,29),Ql(47,`bx-collapsible`,30),Zl(48,Ue,1,0,`ng-template`,null,5,J1),cr(50,`p`,31),T1(51),jr()(),cr(52,`div`,32)(53,`button`,33),fo(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),Ql(54,`bx-icon`,34),T1(55,` Filters `),jr(),cr(56,`bx-search-input`,35),jM(),fo(`ngModelChange`,function(s){return e.search(s??``)}),jr()(),cr(57,`div`,36,6),fo(`scrollEnd`,function(){return e.renderMore()}),cr(59,`bx-virtual-collection`,37,7),Zl(61,Ye,6,9,`ng-template`,38),jr(),Kl(62,Qe,2,0,`p`,39),Kl(63,Ke,3,0,`div`,40),jr()()(),Ql(64,`app-scroll-to-top`,41),jr()()),n&2){let r,s=s1(2),N=s1(24),Ee=s1(34),F=s1(44),we=s1(49),Le=s1(58),De=s1(60);Ul(),pr(`headerIcon`,q1(43,Ve))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),Ul(11),tb(``,e.selectedSize(),` px`),Ul(2),pr(`ngModel`,e.selectedSize()),LM(),Ul(5),nk(e.selectedStrokeWidth()),Ul(2),pr(`ngModel`,e.selectedStrokeWidth()),LM(),Ul(),pr(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,N),Ul(4),Zm(e.categories),Ul(7),pr(`headerIcon`,q1(44,Fe))(`width`,420)(`open`,e.activePanel()===`details`),Ul(3),nk(e.selectedIcon()??`Icon details`),Ul(),Xl((r=e.selectedIcon())?37:-1,r),Ul(10),pr(`headingLevel`,2)(`contentTemplate`,we),Ul(4),sk(`Showing `,e.visibleIcons().length,` of `,e.filteredIcons().length,` icons`),Ul(2),pr(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),ur(`aria-expanded`,e.activePanel()===`filters`),Ul(3),pr(`ngModel`,e.searchTerm()),LM(),Ul(),pr(`infiniteScrollContainer`,e.scrollContainer())(`infiniteScrollDisabled`,!e.hasMore()||!e.scrollContainer())(`infiniteScrollRevision`,e.visibleIcons())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,400),Ul(2),xa(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),pr(`items`,e.visibleIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,F),Ul(2),pr(`bxVirtualItem`,De),Ul(),Xl(e.filteredIcons().length?-1:62),Ul(),Xl(e.hasMore()?63:-1),Ul(),pr(`container`,F)(`boundary`,Le)(`suppressed`,e.activePanel()===`filters`&&s.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&Ee.currentLayoutMode()===`overlay`)}},dependencies:[pl,bn,mt,fD,fK,FE,BN,lK,LN,pn,Ii,Me,S,Wn,nl,hl,gl,fl,vl,Zn,Gn,qn,ki,ts,At,F],styles:[`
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