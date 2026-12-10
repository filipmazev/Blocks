import{t as F}from"./chunk-vDbUSq83.js";import{E as je$1,t as S}from"./main-K6PULZTV.js";import{t as mt}from"./chunk-BmNaCnSA.js";import{E as is,d as Ne$1,i as Di,o as Ei,w as gn}from"./chunk-D-6WYO3n.js";import"./chunk-BBVWztu7.js";import{$ as nl,H as gn$1,V as gl,W as hl,c as Kn,dt as vl,i as Gn,it as qn,n as At,rt as pl,w as Xn,z as fl}from"./chunk-B5RB7wwv.js";import{$a as s1,A as Dre,Ar as b,B as G,C as Br,Ct as Kt,Dt as LN,E as Cre,Et as LM,Fa as q1,Ho as z,I as FE,Li as jM,Lo as ya,Mn as W,Na as pr,Nr as bo,Pr as br,Qi as ld,Qn as Xt,R as Fr,X as Gy,Xi as lK,Ya as rb,Yn as Xl,Yt as Po,Zn as Xq,_a as ob,ao as sk,b as BN,bt as Km,ci as fK,cn as Rd,dt as Jl,fa as nk,hn as T1,hr as Zm,ko as wre,mo as tl,o as $l,on as Qt,ot as J1,r as $e$1,ri as eb,rn as Ql,si as fD,uo as tb,wi as hr,xa as ol,yt as Kl}from"./chunk-BJtuBEJz.js";import{t as r}from"./chunk-C9yOwMO6.js";var x={size:24,strokeWidth:1.5,categories:[]};var ze={color:`neutral`,variant:`tonal`};var Ne={color:`accent`,variant:`filled`};var ke=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var I=class c{initial=x;static ɵfac=function(n){return new(n||c)};static ɵprov=z({token:c,factory:c.ɵfac})};var Re=[`results`];var We=[`catalogScroll`];var Ve=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Fe=()=>({name:`info`,color:`accent`,bgColor:`auto`});var He=c=>({text:c,toast:!0});var Ge=(c,t)=>t.id;function Be(c,t){if(c&1&&(pr(0,`span`,42),Jl(1,`bx-icon`,43),T1(2),Fr()),c&2){let n=t.$implicit;$l(2),nk(n)}}function je(c,t){if(c&1){let n=eb();pr(0,`bx-chip`,44),bo(`selectedChange`,function(r){let s=tl(n).$implicit,N=Br();return ol(N.toggleCategory(s.id,r))}),Fr()}if(c&2){let n=t.$implicit,e=Br();hr(`label`,n.label)(`config`,e.selectedCategoryIds().has(n.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(n.id))(`deselectable`,!0)}}function $e(c,t){if(c&1){let n=eb();pr(0,`div`,11)(1,`div`,45),Jl(2,`bx-icon`,46),Fr(),pr(3,`label`,47),T1(4,`Size `),pr(5,`output`,47),T1(6),Fr()(),pr(7,`input`,48),jM(),bo(`ngModelChange`,function(r){tl(n);let s=Br();return ol(s.customize({size:r}))}),Fr(),pr(8,`label`,49),T1(9,`Stroke width `),pr(10,`output`,49),T1(11),Fr()(),pr(12,`input`,50),jM(),bo(`ngModelChange`,function(r){tl(n);let s=Br();return ol(s.customize({strokeWidth:r}))}),Fr(),pr(13,`bx-select`,51),jM(),bo(`ngModelChange`,function(r){tl(n);let s=Br();return ol(s.customize({color:r}))}),Fr(),pr(14,`bx-slide-toggle`,52),jM(),bo(`ngModelChange`,function(r){tl(n);let s=Br();return ol(s.customize({background:r}))}),Fr(),pr(15,`div`,53)(16,`h3`),T1(17,`Angular code`),Fr(),pr(18,`button`,54),bo(`copied`,function(){tl(n);let r=Br();return ol(r.copyStatus.set(``))})(`copyFailed`,function(){tl(n);let r=Br();return ol(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),T1(19,` Copy `),Fr()(),pr(20,`pre`,55),Jl(21,`code`,56),Fr(),pr(22,`p`,57),T1(23),Fr(),pr(24,`dl`,58)(25,`dt`),T1(26,`Identifier`),Fr(),pr(27,`dd`)(28,`code`),T1(29),Fr()(),pr(30,`dt`),T1(31,`Categories`),Fr(),pr(32,`dd`),T1(33),Fr()()()}if(c&2){let n=t,e=Br();$l(),Xt(`preview-background`,e.details().background),$l(),hr(`name`,n)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),$l(4),ob(``,e.details().size,` px`),$l(),hr(`ngModel`,e.details().size),LM(),$l(4),nk(e.details().strokeWidth),$l(),hr(`ngModel`,e.details().strokeWidth),LM(),$l(),hr(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),LM(),$l(),hr(`ngModel`,e.details().background),LM(),$l(4),hr(`copyConfig`,rb(20,He,e.selectedCode())),$l(3),hr(`appCodeHighlight`,e.selectedCode()),$l(2),nk(e.copyStatus()),$l(6),nk(n),$l(4),nk(e.selectedCategoryLabels().join(`, `))}}function Ue(c,t){c&1&&Jl(0,`app-readme`,59)}function Ye(c,t){if(c&1){let n=eb();pr(0,`button`,60),bo(`click`,function(){let r=tl(n).$implicit,s=Br();return ol(s.selectIcon(r))}),pr(1,`span`,61)(2,`span`,62),Jl(3,`bx-icon`,63),Fr(),pr(4,`span`,64),T1(5),Fr()()()}if(c&2){let n=t.$implicit,e=Br();Xt(`selected`,e.highlightedIcon()===n),hr(`surfaceEffects`,!1),br(`aria-pressed`,e.highlightedIcon()===n)(`aria-label`,`Customize `+n),$l(3),hr(`name`,n)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth()),$l(2),nk(n)}}function Qe(c,t){c&1&&(pr(0,`p`,39),T1(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),Fr())}function Ke(c,t){if(c&1){let n=eb();pr(0,`div`,40)(1,`button`,24),bo(`click`,function(){tl(n);let r=Br();return ol(r.renderMore())}),T1(2,`Show more icons`),Fr()()}}var Te=class c{themeStudioService=b(je$1);iconCatalogPreferencesService=b(I);windowDimensionsService=b(Rd);allIcons=wre;batchSize=72;categoryLabels=new Map(Cre.map(t=>[t.id,t.label]));customizations=G(/* @__PURE__ */ new Map);results=Xq(`results`);catalogScroll=Xq(`catalogScroll`);filtersPanelBreakpoints={"2xl":`push`};iconKey=t=>t;isOnSmallerScreen=W(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=W(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:800}));categoryChipConfig=ze;selectedCategoryChipConfig=Ne;colors=ke;categories=Cre;activePanel=G(null);selectedIcon=G(null);scrollContainer=G(void 0);searchTerm=G(``);copyStatus=G(``);selectedSize=G(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=G(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=G(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=W(()=>new Set(this.selectedCategories()));highlightedIcon=W(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=W(()=>{let t=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),n=this.selectedCategoryIds();return this.allIcons.filter(e=>t.every(r=>e.includes(r))&&(!n.size||Dre[e].some(r=>n.has(r))))});renderedCount=ld({source:this.filteredIcons,computation:()=>this.batchSize});hasActiveFilters=W(()=>this.selectedCategories().length>0);visibleIcons=W(()=>this.filteredIcons().slice(0,this.renderedCount()));hasMore=W(()=>this.visibleIcons().length<this.filteredIcons().length);details=W(()=>{let t=this.selectedIcon();return(t?this.customizations().get(t):void 0)??this.initialCustomization()});selectedCategoryLabels=W(()=>{let t=this.selectedIcon();return t?Dre[t].map(n=>this.categoryLabels.get(n)??n):[]});selectedCode=W(()=>{let t=this.details(),n=[`name="${this.selectedIcon()??`blocks`}"`];return t.size!==24&&n.push(`[size]="${t.size}"`),t.strokeWidth!==1.5&&n.push(`[strokeWidth]="${t.strokeWidth}"`),n.push(`color="${t.color}"`),t.background&&n.push(`bgColor="auto"`),`<bx-icon ${n.join(` `)} />`});constructor(){$e$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Kt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),$e$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}search(t){this.searchTerm.set(t),this.resetScroll()}filterCategories(t){this.selectedCategories.set(t?.slice(0,1)??[]),this.resetScroll()}toggleCategory(t,n){this.filterCategories(n?[t]:this.selectedCategories().filter(e=>e!==t))}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filteredIcons().length))}selectIcon(t){this.customizations().has(t)||this.customizations.update(n=>new Map(n).set(t,this.initialCustomization())),this.selectedIcon.set(t),this.panelChanged(`details`,!0)}panelChanged(t,n){n?(this.themeStudioService.open.set(!1),this.activePanel.set(t)):this.activePanel()===t&&this.activePanel.set(null)}customize(t){let n=this.selectedIcon();n&&this.customizations.update(e=>new Map(e).set(n,r(r({},this.details()),t)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(x.size),this.selectedStrokeWidth.set(x.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let t=this.scrollContainer(),n=this.results()?.nativeElement;if(!t||!n)return;let r=t===t.ownerDocument.scrollingElement?0:t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-r;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||c)};static ɵcmp=Po({type:c,selectors:[[`app-icon-catalog`]],viewQuery:function(n,e){n&1&&Gy(e.results,Re,5)(e.catalogScroll,We,5),n&2&&tb(2)},features:[Qt([I])],decls:65,vars:45,consts:[[`filtersPanel`,``],[`categoryHeading`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[1,`catalog-layout`],[`placement`,`left`,`panelId`,`icon-filters-panel`,`ariaLabel`,`Icon filters`,`labelledBy`,`icon-filters-title`,3,`openChange`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-filters-title`,1,`panel-title`],[1,`panel-controls`],[1,`slider-heading`],[`for`,`catalog-size`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`catalog-stroke`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`id`,`catalog-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,`labelledBy`,`icon-details-title`,3,`openChange`,`headerIcon`,`width`,`open`],[`bxSidePanelHeader`,``,`id`,`icon-details-title`,1,`panel-title`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,`aria-controls`,`icon-filters-panel`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[1,`catalog-more`],[3,`container`,`boundary`,`suppressed`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`for`,`detail-size`],[`id`,`detail-size`,`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`ngModel`],[`for`,`detail-stroke`],[`id`,`detail-stroke`,`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/screens/icon-catalog/README.md`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`icon-card`,3,`click`,`surfaceEffects`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`],[1,`icon-name`]],template:function(n,e){if(n&1&&(pr(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),bo(`openChange`,function(s){return e.panelChanged(`filters`,s)}),pr(3,`h2`,10),T1(4,`Filters`),Fr(),pr(5,`div`,11)(6,`h3`),T1(7,`Customize catalog`),Fr(),pr(8,`div`,12)(9,`label`,13),T1(10,`Icon size `),pr(11,`output`,13),T1(12),Fr()(),Jl(13,`bx-icon`,14),Fr(),pr(14,`input`,15),jM(),bo(`ngModelChange`,function(s){return e.selectedSize.set(s)}),Fr(),pr(15,`div`,12)(16,`label`,16),T1(17,`Stroke width `),pr(18,`output`,16),T1(19),Fr()(),Jl(20,`bx-icon`,17),Fr(),pr(21,`input`,18),jM(),bo(`ngModelChange`,function(s){return e.selectedStrokeWidth.set(s)}),Fr(),pr(22,`bx-collapsible`,19),Kl(23,Be,3,1,`ng-template`,null,1,J1),pr(25,`div`,20),Zm(26,je,1,4,`bx-chip`,21,Ge),Fr(),pr(28,`p`,22),T1(29,`Choose one category to narrow the results. Reset all restores the complete catalog.`),Fr()()(),pr(30,`div`,23)(31,`button`,24),bo(`click`,function(){return e.resetFilters()}),T1(32,`Reset all`),Fr()()(),pr(33,`bx-side-panel`,25,2),bo(`openChange`,function(s){return e.panelChanged(`details`,s)}),pr(35,`h2`,26),T1(36),Fr(),Xl(37,$e,34,22,`div`,11),pr(38,`div`,23)(39,`button`,24),bo(`click`,function(){return e.resetCustomization()}),T1(40,`Reset customization`),Fr()()(),pr(41,`div`,27,3)(43,`div`,28,4)(45,`bx-page-container`)(46,`bx-page-header`,29),Jl(47,`bx-collapsible`,30),Kl(48,Ue,1,0,`ng-template`,null,5,J1),pr(50,`p`,31),T1(51),Fr()(),pr(52,`div`,32)(53,`button`,33),bo(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),Jl(54,`bx-icon`,34),T1(55,` Filters `),Fr(),pr(56,`bx-search-input`,35),jM(),bo(`ngModelChange`,function(s){return e.search(s??``)}),Fr()(),pr(57,`div`,36,6),bo(`scrollEnd`,function(){return e.renderMore()}),pr(59,`bx-virtual-collection`,37,7),Kl(61,Ye,6,9,`ng-template`,38),Fr(),Xl(62,Qe,2,0,`p`,39),Xl(63,Ke,3,0,`div`,40),Fr()()(),Jl(64,`app-scroll-to-top`,41),Fr()()),n&2){let r,s=s1(2),N=s1(24),Ee=s1(34),F=s1(44),we=s1(49),Le=s1(58),De=s1(60);$l(),hr(`headerIcon`,q1(43,Ve))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),$l(11),ob(``,e.selectedSize(),` px`),$l(2),hr(`ngModel`,e.selectedSize()),LM(),$l(5),nk(e.selectedStrokeWidth()),$l(2),hr(`ngModel`,e.selectedStrokeWidth()),LM(),$l(),hr(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,N),$l(4),Km(e.categories),$l(7),hr(`headerIcon`,q1(44,Fe))(`width`,420)(`open`,e.activePanel()===`details`),$l(3),nk(e.selectedIcon()??`Icon details`),$l(),Ql((r=e.selectedIcon())?37:-1,r),$l(10),hr(`headingLevel`,2)(`contentTemplate`,we),$l(4),sk(`Showing `,e.visibleIcons().length,` of `,e.filteredIcons().length,` icons`),$l(2),hr(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),br(`aria-expanded`,e.activePanel()===`filters`),$l(3),hr(`ngModel`,e.searchTerm()),LM(),$l(),hr(`infiniteScrollContainer`,e.scrollContainer())(`infiniteScrollDisabled`,!e.hasMore()||!e.scrollContainer())(`infiniteScrollRevision`,e.visibleIcons())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,400),$l(2),ya(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),hr(`items`,e.visibleIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,F),$l(2),hr(`bxVirtualItem`,De),$l(),Ql(e.filteredIcons().length?-1:62),$l(),Ql(e.hasMore()?63:-1),$l(),hr(`container`,F)(`boundary`,Le)(`suppressed`,e.activePanel()===`filters`&&s.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&Ee.currentLayoutMode()===`overlay`)}},dependencies:[pl,gn$1,mt,fD,fK,FE,BN,lK,LN,gn,Di,Ne$1,S,qn,nl,hl,gl,fl,vl,Xn,Kn,Gn,Ei,is,At,F],styles:[`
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