import{t as F}from"./chunk-tCjZkVcR.js";import{t as v}from"./chunk-BpvKB9Rf.js";import{n as ht}from"./chunk-DIKumjLC.js";import{T as je$1,a as S}from"./main-OX3CDPJ5.js";import{P as rn,W as yi,a as Fr,h as _e,z as vi}from"./chunk-JiB5hUfR.js";import{$ as sl,E as Ys,S as Wn,U as ml,X as qn,at as ul,h as Ot,j as cl,m as Kn,q as pl,t as $n}from"./chunk-C6kU8PfA.js";import{$r as bk,Ar as Zd,Ba as qo,Gr as b,In as RZ,Jn as TA,Ka as rk,L as EN,Li as hd,M as DN,Mo as xl,O as Cb,Oi as gb,Or as Yr,Pr as Zr,Sn as Pz,T as CM,Wi as io,Wr as ao,Xo as zoe,Za as so,Zr as bd,_n as PZ,_o as vr,_r as We$1,a as $oe,ai as cd,ba as nD,bi as fd,da as ko,dt as H,fa as kr,ga as md,h as BE,ho as vl,it as G,lt as Goe,ot as GT,qt as Ma,sr as VA,t as $,uo as vb,wi as gA,wo as wr,xo as wb,yo as wM,z as Eb,zi as hk,zr as _d}from"./chunk-DGJKZNg7.js";import{t as r}from"./chunk-C9yOwMO6.js";var I={size:24,strokeWidth:1.5,categories:[]};var Oe={color:`neutral`,variant:`tonal`};var ze={color:`accent`,variant:`filled`};var ke=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var M=class s{initial=I;static ɵfac=function(t){return new(t||s)};static ɵprov=H({token:s,factory:s.ɵfac})};var Ae=[`results`];var Re=[`catalogScroll`];var We=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Ve=()=>({name:`info`,color:`accent`,bgColor:`auto`});var Fe=(s,n)=>n.id;function Ge(s,n){if(s&1&&(vr(0,`span`,42),hd(1,`bx-icon`,43),gA(2),Yr()),s&2){let t=n.$implicit;cd(2),bk(t)}}function He(s,n){if(s&1){let t=wb();vr(0,`bx-chip`,44),ko(`selectedChange`,function(r){let c=vl(t).$implicit,k=Zr();return xl(k.toggleCategory(c.id,r))}),Yr()}if(s&2){let t=n.$implicit,e=Zr();wr(`label`,t.label)(`config`,e.selectedCategoryIds().has(t.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(t.id))(`deselectable`,!0)}}function Be(s,n){if(s&1){let t=wb();vr(0,`div`,11)(1,`div`,45),hd(2,`bx-icon`,46),Yr(),vr(3,`label`,47),gA(4,`Size `),vr(5,`output`,47),gA(6),Yr()(),vr(7,`input`,48),wM(),ko(`ngModelChange`,function(r){vl(t);let c=Zr();return xl(c.customize({size:r}))}),Yr(),vr(8,`label`,49),gA(9,`Stroke width `),vr(10,`output`,49),gA(11),Yr()(),vr(12,`input`,50),wM(),ko(`ngModelChange`,function(r){vl(t);let c=Zr();return xl(c.customize({strokeWidth:r}))}),Yr(),vr(13,`bx-select`,51),wM(),ko(`ngModelChange`,function(r){vl(t);let c=Zr();return xl(c.customize({color:r}))}),Yr(),vr(14,`bx-slide-toggle`,52),wM(),ko(`ngModelChange`,function(r){vl(t);let c=Zr();return xl(c.customize({background:r}))}),Yr(),vr(15,`div`,53)(16,`h3`),gA(17,`Angular code`),Yr(),vr(18,`button`,54),ko(`click`,function(){vl(t);let r=Zr();return xl(r.copyCode())}),hd(19,`bx-icon`,55),gA(20,` Copy `),Yr()(),vr(21,`pre`,56),hd(22,`code`,57),Yr(),vr(23,`p`,58),gA(24),Yr(),vr(25,`dl`,59)(26,`dt`),gA(27,`Identifier`),Yr(),vr(28,`dd`)(29,`code`),gA(30),Yr()(),vr(31,`dt`),gA(32,`Categories`),Yr(),vr(33,`dd`),gA(34),Yr()()()}if(s&2){let t=n,e=Zr();cd(),io(`preview-background`,e.details().background),cd(),wr(`name`,t)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),cd(4),Cb(``,e.details().size,` px`),cd(),wr(`ngModel`,e.details().size),CM(),cd(4),bk(e.details().strokeWidth),cd(),wr(`ngModel`,e.details().strokeWidth),CM(),cd(),wr(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),CM(),cd(),wr(`ngModel`,e.details().background),CM(),cd(8),wr(`highlight`,e.selectedCode()),cd(2),bk(e.copyStatus()),cd(6),bk(t),cd(4),bk(e.selectedCategoryLabels().join(`, `))}}function je(s,n){s&1&&hd(0,`app-readme`,60)}function $e(s,n){if(s&1){let t=wb();vr(0,`button`,61),ko(`click`,function(){let r=vl(t).$implicit,c=Zr();return xl(c.selectIcon(r))}),vr(1,`span`,62)(2,`span`,63),hd(3,`bx-icon`,64),Yr(),vr(4,`span`,65),gA(5),Yr()()()}if(s&2){let t=n.$implicit,e=Zr();io(`selected`,e.highlightedIcon()===t),wr(`surfaceEffects`,!1),kr(`aria-pressed`,e.highlightedIcon()===t)(`aria-label`,`Customize `+t),cd(3),wr(`name`,t)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),cd(2),bk(t)}}function Ue(s,n){s&1&&(vr(0,`p`,39),gA(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Yr())}function Ye(s,n){if(s&1){let t=wb();vr(0,`div`,40)(1,`button`,24),ko(`click`,function(){vl(t);let r=Zr();return xl(r.renderMore())}),gA(2,`Show more icons`),Yr()()}}var Ne=class s{clipboard=b(v);themeStudioService=b(je$1);iconCatalogPreferencesService=b(M);windowDimensionsService=b(Zd);allIcons=zoe;batchSize=72;categoryLabels=new Map($oe.map(n=>[n.id,n.label]));customizations=$(/* @__PURE__ */ new Map);results=Pz(`results`);catalogScroll=Pz(`catalogScroll`);filtersPanelBreakpoints={"2xl":`push`};iconKey=n=>n;isOnSmallerScreen=G(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=G(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:800}));categoryChipConfig=Oe;selectedCategoryChipConfig=ze;colors=ke;categories=$oe;activePanel=$(null);selectedIcon=$(null);scrollContainer=$(void 0);searchTerm=$(``);copyStatus=$(``);selectedSize=$(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=$(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=$(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=G(()=>new Set(this.selectedCategories()));highlightedIcon=G(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=G(()=>{let n=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),t=this.selectedCategoryIds();return this.allIcons.filter(e=>n.every(r=>e.includes(r))&&(!t.size||Goe[e].some(r=>t.has(r))))});renderedCount=_d({source:this.filteredIcons,computation:()=>this.batchSize});hasActiveFilters=G(()=>this.selectedCategories().length>0);visibleIcons=G(()=>this.filteredIcons().slice(0,this.renderedCount()));hasMore=G(()=>this.visibleIcons().length<this.filteredIcons().length);details=G(()=>{let n=this.selectedIcon();return(n?this.customizations().get(n):void 0)??this.initialCustomization()});selectedCategoryLabels=G(()=>{let n=this.selectedIcon();return n?Goe[n].map(t=>this.categoryLabels.get(t)??t):[]});selectedCode=G(()=>{let n=this.details(),t=[`name="${this.selectedIcon()??`blocks`}"`];return n.size!==24&&t.push(`[size]="${n.size}"`),n.strokeWidth!==1.5&&t.push(`[strokeWidth]="${n.strokeWidth}"`),t.push(`color="${n.color}"`),n.background&&t.push(`bgColor="auto"`),`<bx-icon ${t.join(` `)} />`});constructor(){We$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),so(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),We$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}search(n){this.searchTerm.set(n),this.resetScroll()}filterCategories(n){this.selectedCategories.set(n?.slice(0,1)??[]),this.resetScroll()}toggleCategory(n,t){this.filterCategories(t?[n]:this.selectedCategories().filter(e=>e!==n))}renderMore(){this.hasMore()&&this.renderedCount.update(n=>Math.min(n+this.batchSize,this.filteredIcons().length))}selectIcon(n){this.customizations().has(n)||this.customizations.update(t=>new Map(t).set(n,this.initialCustomization())),this.selectedIcon.set(n),this.panelChanged(`details`,!0)}panelChanged(n,t){t?(this.themeStudioService.open.set(!1),this.activePanel.set(n)):this.activePanel()===n&&this.activePanel.set(null)}customize(n){let t=this.selectedIcon();t&&this.customizations.update(e=>new Map(e).set(t,r(r({},this.details()),n)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(I.size),this.selectedStrokeWidth.set(I.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}copyCode(){this.copyStatus.set(this.clipboard.copy(this.selectedCode())?`Copied icon code.`:`Copy failed. Select the code and copy it manually.`)}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let n=this.scrollContainer(),t=this.results()?.nativeElement;if(!n||!t)return;let r=n===n.ownerDocument.scrollingElement?0:n.getBoundingClientRect().top+n.clientTop,c=t.getBoundingClientRect().top-r;c<0&&n.scrollTo({top:Math.max(0,n.scrollTop+c),behavior:`instant`})}static ɵfac=function(t){return new(t||s)};static ɵcmp=qo({type:s,selectors:[[`app-icon-catalog`]],viewQuery:function(t,e){t&1&&rk(e.results,Ae,5)(e.catalogScroll,Re,5),t&2&&Eb(2)},features:[ao([M])],decls:64,vars:45,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`placement`,`left`,`panelId`,`icon-filters-panel`,`ariaLabel`,`Icon filters`,`labelledBy`,`icon-filters-title`,3,`openChange`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-filters-title`,1,`panel-title`],[1,`panel-controls`],[1,`slider-heading`],[`for`,`catalog-size`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`catalog-stroke`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,`labelledBy`,`icon-details-title`,3,`openChange`,`headerIcon`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-details-title`,1,`panel-title`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[1,`filter-bar`],[`bx-button`,``,`type`,`button`,`aria-controls`,`icon-filters-panel`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`role`,`status`,1,`catalog-summary`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[1,`catalog-more`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`for`,`detail-size`],[`id`,`detail-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`detail-stroke`],[`id`,`detail-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,3,`click`],[`name`,`copy`,`size`,`16`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`highlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/screens/icon-catalog/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(t,e){if(t&1&&(vr(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),ko(`openChange`,function(c){return e.panelChanged(`filters`,c)}),vr(3,`h2`,10),gA(4,`Filters`),Yr(),vr(5,`div`,11)(6,`h3`),gA(7,`Customize catalog`),Yr(),vr(8,`div`,12)(9,`label`,13),gA(10,`Icon size `),vr(11,`output`,13),gA(12),Yr()(),hd(13,`bx-icon`,14),Yr(),vr(14,`input`,15),wM(),ko(`ngModelChange`,function(c){return e.selectedSize.set(c)}),Yr(),vr(15,`div`,12)(16,`label`,16),gA(17,`Stroke width `),vr(18,`output`,16),gA(19),Yr()(),hd(20,`bx-icon`,17),Yr(),vr(21,`input`,18),wM(),ko(`ngModelChange`,function(c){return e.selectedStrokeWidth.set(c)}),Yr(),vr(22,`bx-collapsible`,19),fd(23,Ge,3,1,`ng-template`,null,1,VA),vr(25,`div`,20),gb(26,He,1,4,`bx-chip`,21,Fe),Yr(),vr(28,`p`,22),gA(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Yr()()(),vr(30,`div`,23)(31,`button`,24),ko(`click`,function(){return e.resetFilters()}),gA(32,`Reset all`),Yr()()(),vr(33,`bx-side-panel`,25,2),ko(`openChange`,function(c){return e.panelChanged(`details`,c)}),vr(35,`h2`,26),gA(36),Yr(),md(37,Be,35,19,`div`,11),vr(38,`div`,23)(39,`button`,24),ko(`click`,function(){return e.resetCustomization()}),gA(40,`Reset customization`),Yr()()(),vr(41,`div`,27,3)(43,`div`,28,4)(45,`bx-page-container`,29),hd(46,`bx-collapsible`,30),fd(47,je,1,0,`ng-template`,null,5,VA),vr(49,`div`,31)(50,`button`,32),ko(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),hd(51,`bx-icon`,33),gA(52,` Filters `),Yr(),vr(53,`bx-search-input`,34),wM(),ko(`ngModelChange`,function(c){return e.search(c??``)}),Yr()(),vr(54,`p`,35),gA(55),Yr(),vr(56,`div`,36,6),ko(`scrollEnd`,function(){return e.renderMore()}),vr(58,`bx-virtual-collection`,37,7),fd(60,$e,6,9,`ng-template`,38),Yr(),md(61,Ue,2,0,`p`,39),md(62,Ye,3,0,`div`,40),Yr()()(),hd(63,`app-scroll-to-top`,41),Yr()()),t&2){let r,c=GT(2),k=GT(24),Ee=GT(34),F=GT(44),Te=GT(48),we=GT(57),Le=GT(59);cd(),wr(`headerIcon`,TA(43,We))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),cd(11),Cb(``,e.selectedSize(),` px`),cd(2),wr(`ngModel`,e.selectedSize()),CM(),cd(5),bk(e.selectedStrokeWidth()),cd(2),wr(`ngModel`,e.selectedStrokeWidth()),CM(),cd(),wr(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,k),cd(4),vb(e.categories),cd(7),wr(`headerIcon`,TA(44,Ve))(`width`,420)(`open`,e.activePanel()===`details`),cd(3),bk(e.selectedIcon()??`Icon details`),cd(),bd((r=e.selectedIcon())?37:-1,r),cd(9),wr(`headingLevel`,2)(`contentTemplate`,Te),cd(4),wr(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),kr(`aria-expanded`,e.activePanel()===`filters`),cd(3),wr(`ngModel`,e.searchTerm()),CM(),cd(2),hk(`Showing `,e.visibleIcons().length,` of `,e.filteredIcons().length,` icons`),cd(),wr(`infiniteScrollContainer`,e.scrollContainer())(`infiniteScrollDisabled`,!e.hasMore()||!e.scrollContainer())(`infiniteScrollRevision`,e.visibleIcons())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,400),cd(2),Ma(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),wr(`items`,e.visibleIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,F),cd(2),wr(`bxVirtualItem`,Le),cd(),bd(e.filteredIcons().length?-1:61),cd(),bd(e.hasMore()?62:-1),cd(),wr(`container`,F)(`boundary`,we)(`suppressed`,e.activePanel()===`filters`&&c.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&Ee.currentLayoutMode()===`overlay`)}},dependencies:[sl,ht,nD,PZ,BE,DN,RZ,EN,rn,vi,_e,S,$n,Ys,ul,cl,pl,ml,Kn,qn,Wn,yi,Fr,Ot,F],styles:[`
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