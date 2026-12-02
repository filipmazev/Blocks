import{t as F}from"./chunk-BY_DU17P.js";import{t as v}from"./chunk-BHIACor4.js";import{n as ht}from"./chunk-0z5u0k7l.js";import{a as S,w as _e}from"./main-P4KDDUZS.js";import{V as vi,W as yi,g as _e$1,n as Ar,y as an}from"./chunk-Xs0YH_Si.js";import{B as dl,C as Un,F as al,L as cl,P as Zs,Y as ll,b as Pt,c as Fn,f as Hn,ot as ul,q as jn}from"./chunk-CVrnVlZ5.js";import{$ as Fz,$r as dd,A as DM,At as KT,Co as vr,D as Cb,Di as hk,Eo as wd,H as Eb,Ir as aD,Ja as sr,Ko as zA,Pt as Ko,Qt as NA,Ro as yA,To as wb,Un as SM,Ur as bk,Wn as SN,Wr as bl,Yi as ko,a as $d,b as Br,ct as H,ea as ld,en as NK,et as G,fa as nd,ga as ok,go as vb,gr as W,hi as gb,j as DN,jt as Ke,ka as qE,ko as wo,kr as Zo,ot as Gre,pa as nr,rr as Ure,sa as ml,so as ud,va as or,wa as pd,xo as vo,xt as Ia,yr as Wre,zr as b,zt as LK}from"./chunk-DMbKGKSa.js";import{t as r}from"./chunk-C9yOwMO6.js";var I={size:24,strokeWidth:1.5,categories:[]};var Oe={color:`neutral`,variant:`tonal`};var ze={color:`accent`,variant:`filled`};var ke=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var M=class s{initial=I;static ɵfac=function(t){return new(t||s)};static ɵprov=H({token:s,factory:s.ɵfac})};var Ae=[`results`];var Re=[`catalogScroll`];var We=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Ve=()=>({name:`info`,color:`accent`,bgColor:`auto`});var Fe=(s,n)=>n.id;function Ge(s,n){if(s&1&&(vo(0,`span`,42),pd(1,`bx-icon`,43),yA(2),Ko()),s&2){let t=n.$implicit;nd(2),bk(t)}}function He(s,n){if(s&1){let t=wb();vo(0,`bx-chip`,44),vr(`selectedChange`,function(r){let c=ml(t).$implicit,k=Zo();return bl(k.toggleCategory(c.id,r))}),Ko()}if(s&2){let t=n.$implicit,e=Zo();wo(`label`,t.label)(`config`,e.selectedCategoryIds().has(t.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(t.id))(`deselectable`,!0)}}function Be(s,n){if(s&1){let t=wb();vo(0,`div`,11)(1,`div`,45),pd(2,`bx-icon`,46),Ko(),vo(3,`label`,47),yA(4,`Size `),vo(5,`output`,47),yA(6),Ko()(),vo(7,`input`,48),DM(),vr(`ngModelChange`,function(r){ml(t);let c=Zo();return bl(c.customize({size:r}))}),Ko(),vo(8,`label`,49),yA(9,`Stroke width `),vo(10,`output`,49),yA(11),Ko()(),vo(12,`input`,50),DM(),vr(`ngModelChange`,function(r){ml(t);let c=Zo();return bl(c.customize({strokeWidth:r}))}),Ko(),vo(13,`bx-select`,51),DM(),vr(`ngModelChange`,function(r){ml(t);let c=Zo();return bl(c.customize({color:r}))}),Ko(),vo(14,`bx-slide-toggle`,52),DM(),vr(`ngModelChange`,function(r){ml(t);let c=Zo();return bl(c.customize({background:r}))}),Ko(),vo(15,`div`,53)(16,`h3`),yA(17,`Angular code`),Ko(),vo(18,`button`,54),vr(`click`,function(){ml(t);let r=Zo();return bl(r.copyCode())}),pd(19,`bx-icon`,55),yA(20,` Copy `),Ko()(),vo(21,`pre`,56),pd(22,`code`,57),Ko(),vo(23,`p`,58),yA(24),Ko(),vo(25,`dl`,59)(26,`dt`),yA(27,`Identifier`),Ko(),vo(28,`dd`)(29,`code`),yA(30),Ko()(),vo(31,`dt`),yA(32,`Categories`),Ko(),vo(33,`dd`),yA(34),Ko()()()}if(s&2){let t=n,e=Zo();nd(),nr(`preview-background`,e.details().background),nd(),wo(`name`,t)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),nd(4),Cb(``,e.details().size,` px`),nd(),wo(`ngModel`,e.details().size),SM(),nd(4),bk(e.details().strokeWidth),nd(),wo(`ngModel`,e.details().strokeWidth),SM(),nd(),wo(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),SM(),nd(),wo(`ngModel`,e.details().background),SM(),nd(8),wo(`highlight`,e.selectedCode()),nd(2),bk(e.copyStatus()),nd(6),bk(t),nd(4),bk(e.selectedCategoryLabels().join(`, `))}}function je(s,n){s&1&&pd(0,`app-readme`,60)}function $e(s,n){if(s&1){let t=wb();vo(0,`button`,61),vr(`click`,function(){let r=ml(t).$implicit,c=Zo();return bl(c.selectIcon(r))}),vo(1,`span`,62)(2,`span`,63),pd(3,`bx-icon`,64),Ko(),vo(4,`span`,65),yA(5),Ko()()()}if(s&2){let t=n.$implicit,e=Zo();nr(`selected`,e.highlightedIcon()===t),wo(`surfaceEffects`,!1),ko(`aria-pressed`,e.highlightedIcon()===t)(`aria-label`,`Customize `+t),nd(3),wo(`name`,t)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),nd(2),bk(t)}}function Ue(s,n){s&1&&(vo(0,`p`,39),yA(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Ko())}function Ye(s,n){if(s&1){let t=wb();vo(0,`div`,40)(1,`button`,24),vr(`click`,function(){ml(t);let r=Zo();return bl(r.renderMore())}),yA(2,`Show more icons`),Ko()()}}var Ne=class s{clipboard=b(v);themeStudioService=b(_e);iconCatalogPreferencesService=b(M);windowDimensionsService=b($d);allIcons=Ure;batchSize=72;categoryLabels=new Map(Gre.map(n=>[n.id,n.label]));customizations=G(/* @__PURE__ */ new Map);results=Fz(`results`);catalogScroll=Fz(`catalogScroll`);filtersPanelBreakpoints={"2xl":`push`};iconKey=n=>n;isOnSmallerScreen=W(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=W(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:800}));categoryChipConfig=Oe;selectedCategoryChipConfig=ze;colors=ke;categories=Gre;activePanel=G(null);selectedIcon=G(null);scrollContainer=G(void 0);searchTerm=G(``);copyStatus=G(``);selectedSize=G(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=G(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=G(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=W(()=>new Set(this.selectedCategories()));highlightedIcon=W(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=W(()=>{let n=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),t=this.selectedCategoryIds();return this.allIcons.filter(e=>n.every(r=>e.includes(r))&&(!t.size||Wre[e].some(r=>t.has(r))))});renderedCount=wd({source:this.filteredIcons,computation:()=>this.batchSize});hasActiveFilters=W(()=>this.selectedCategories().length>0);visibleIcons=W(()=>this.filteredIcons().slice(0,this.renderedCount()));hasMore=W(()=>this.visibleIcons().length<this.filteredIcons().length);details=W(()=>{let n=this.selectedIcon();return(n?this.customizations().get(n):void 0)??this.initialCustomization()});selectedCategoryLabels=W(()=>{let n=this.selectedIcon();return n?Wre[n].map(t=>this.categoryLabels.get(t)??t):[]});selectedCode=W(()=>{let n=this.details(),t=[`name="${this.selectedIcon()??`blocks`}"`];return n.size!==24&&t.push(`[size]="${n.size}"`),n.strokeWidth!==1.5&&t.push(`[strokeWidth]="${n.strokeWidth}"`),t.push(`color="${n.color}"`),n.background&&t.push(`bgColor="auto"`),`<bx-icon ${t.join(` `)} />`});constructor(){Ke(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),or(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),Ke(()=>{this.selectedCode(),this.copyStatus.set(``)})}search(n){this.searchTerm.set(n),this.resetScroll()}filterCategories(n){this.selectedCategories.set(n?.slice(0,1)??[]),this.resetScroll()}toggleCategory(n,t){this.filterCategories(t?[n]:this.selectedCategories().filter(e=>e!==n))}renderMore(){this.hasMore()&&this.renderedCount.update(n=>Math.min(n+this.batchSize,this.filteredIcons().length))}selectIcon(n){this.customizations().has(n)||this.customizations.update(t=>new Map(t).set(n,this.initialCustomization())),this.selectedIcon.set(n),this.panelChanged(`details`,!0)}panelChanged(n,t){t?(this.themeStudioService.open.set(!1),this.activePanel.set(n)):this.activePanel()===n&&this.activePanel.set(null)}customize(n){let t=this.selectedIcon();t&&this.customizations.update(e=>new Map(e).set(t,r(r({},this.details()),n)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(I.size),this.selectedStrokeWidth.set(I.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}copyCode(){this.copyStatus.set(this.clipboard.copy(this.selectedCode())?`Copied icon code.`:`Copy failed. Select the code and copy it manually.`)}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let n=this.scrollContainer(),t=this.results()?.nativeElement;if(!n||!t)return;let r=n===n.ownerDocument.scrollingElement?0:n.getBoundingClientRect().top+n.clientTop,c=t.getBoundingClientRect().top-r;c<0&&n.scrollTo({top:Math.max(0,n.scrollTop+c),behavior:`instant`})}static ɵfac=function(t){return new(t||s)};static ɵcmp=Br({type:s,selectors:[[`app-icon-catalog`]],viewQuery:function(t,e){t&1&&ok(e.results,Ae,5)(e.catalogScroll,Re,5),t&2&&Eb(2)},features:[sr([M])],decls:64,vars:45,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`placement`,`left`,`panelId`,`icon-filters-panel`,`ariaLabel`,`Icon filters`,`labelledBy`,`icon-filters-title`,3,`openChange`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-filters-title`,1,`panel-title`],[1,`panel-controls`],[1,`slider-heading`],[`for`,`catalog-size`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`catalog-stroke`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,`labelledBy`,`icon-details-title`,3,`openChange`,`headerIcon`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-details-title`,1,`panel-title`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[1,`filter-bar`],[`bx-button`,``,`type`,`button`,`aria-controls`,`icon-filters-panel`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`role`,`status`,1,`catalog-summary`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[1,`catalog-more`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`for`,`detail-size`],[`id`,`detail-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`detail-stroke`],[`id`,`detail-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,3,`click`],[`name`,`copy`,`size`,`16`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`highlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/screens/icon-catalog/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(t,e){if(t&1&&(vo(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),vr(`openChange`,function(c){return e.panelChanged(`filters`,c)}),vo(3,`h2`,10),yA(4,`Filters`),Ko(),vo(5,`div`,11)(6,`h3`),yA(7,`Customize catalog`),Ko(),vo(8,`div`,12)(9,`label`,13),yA(10,`Icon size `),vo(11,`output`,13),yA(12),Ko()(),pd(13,`bx-icon`,14),Ko(),vo(14,`input`,15),DM(),vr(`ngModelChange`,function(c){return e.selectedSize.set(c)}),Ko(),vo(15,`div`,12)(16,`label`,16),yA(17,`Stroke width `),vo(18,`output`,16),yA(19),Ko()(),pd(20,`bx-icon`,17),Ko(),vo(21,`input`,18),DM(),vr(`ngModelChange`,function(c){return e.selectedStrokeWidth.set(c)}),Ko(),vo(22,`bx-collapsible`,19),ld(23,Ge,3,1,`ng-template`,null,1,zA),vo(25,`div`,20),gb(26,He,1,4,`bx-chip`,21,Fe),Ko(),vo(28,`p`,22),yA(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Ko()()(),vo(30,`div`,23)(31,`button`,24),vr(`click`,function(){return e.resetFilters()}),yA(32,`Reset all`),Ko()()(),vo(33,`bx-side-panel`,25,2),vr(`openChange`,function(c){return e.panelChanged(`details`,c)}),vo(35,`h2`,26),yA(36),Ko(),dd(37,Be,35,19,`div`,11),vo(38,`div`,23)(39,`button`,24),vr(`click`,function(){return e.resetCustomization()}),yA(40,`Reset customization`),Ko()()(),vo(41,`div`,27,3)(43,`div`,28,4)(45,`bx-page-container`,29),pd(46,`bx-collapsible`,30),ld(47,je,1,0,`ng-template`,null,5,zA),vo(49,`div`,31)(50,`button`,32),vr(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),pd(51,`bx-icon`,33),yA(52,` Filters `),Ko(),vo(53,`bx-search-input`,34),DM(),vr(`ngModelChange`,function(c){return e.search(c??``)}),Ko()(),vo(54,`p`,35),yA(55),Ko(),vo(56,`div`,36,6),vr(`scrollEnd`,function(){return e.renderMore()}),vo(58,`bx-virtual-collection`,37,7),ld(60,$e,6,9,`ng-template`,38),Ko(),dd(61,Ue,2,0,`p`,39),dd(62,Ye,3,0,`div`,40),Ko()()(),pd(63,`app-scroll-to-top`,41),Ko()()),t&2){let r,c=KT(2),k=KT(24),Ee=KT(34),F=KT(44),Te=KT(48),we=KT(57),Le=KT(59);nd(),wo(`headerIcon`,NA(43,We))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),nd(11),Cb(``,e.selectedSize(),` px`),nd(2),wo(`ngModel`,e.selectedSize()),SM(),nd(5),bk(e.selectedStrokeWidth()),nd(2),wo(`ngModel`,e.selectedStrokeWidth()),SM(),nd(),wo(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,k),nd(4),vb(e.categories),nd(7),wo(`headerIcon`,NA(44,Ve))(`width`,420)(`open`,e.activePanel()===`details`),nd(3),bk(e.selectedIcon()??`Icon details`),nd(),ud((r=e.selectedIcon())?37:-1,r),nd(9),wo(`headingLevel`,2)(`contentTemplate`,Te),nd(4),wo(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),ko(`aria-expanded`,e.activePanel()===`filters`),nd(3),wo(`ngModel`,e.searchTerm()),SM(),nd(2),hk(`Showing `,e.visibleIcons().length,` of `,e.filteredIcons().length,` icons`),nd(),wo(`infiniteScrollContainer`,e.scrollContainer())(`infiniteScrollDisabled`,!e.hasMore()||!e.scrollContainer())(`infiniteScrollRevision`,e.visibleIcons())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,400),nd(2),Ia(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),wo(`items`,e.visibleIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,F),nd(2),wo(`bxVirtualItem`,Le),nd(),ud(e.filteredIcons().length?-1:61),nd(),ud(e.hasMore()?62:-1),nd(),wo(`container`,F)(`boundary`,we)(`suppressed`,e.activePanel()===`filters`&&c.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&Ee.currentLayoutMode()===`overlay`)}},dependencies:[al,ht,aD,LK,qE,SN,NK,DN,an,vi,_e$1,S,Hn,Zs,dl,ll,cl,ul,Un,jn,Fn,yi,Ar,Pt,F],styles:[`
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
  background: color-mix(in srgb, var(--%NS%bx-bg-surface) 72%, transparent);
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
}`]})};export{Ne as IconCatalog};