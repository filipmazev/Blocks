import{t as j}from"./chunk-9erprD_2.js";import{a as P}from"./chunk-BHyOuyNc.js";import{t as mt}from"./chunk-BTOzzwMx.js";import{l as je$1}from"./main-NKEGTPP3.js";import{E as hn,G as we$1,L as rs,d as Ri,r as Ei}from"./chunk-BkU5imhC.js";import{M as fl,N as fn,Q as rl,U as ml,b as Zn,c as Kn,f as Qn,g as Xn,lt as xl,r as At,ut as yl}from"./chunk-Ry_gwk2q.js";import{$n as ZO,$t as Ra,Aa as qk,Fa as re,Fo as xr,Gn as Yd,It as Nne,Jo as zA,K as Ge$1,Mt as Na,Na as r_,Oi as hl,P as Eb,Po as xo,Qa as tR,Qo as zo,R as FX,S as Cb,Ti as h,Tt as Mb,Ur as dX,Yn as Yq,Zo as zn,_ as B,an as SC,at as Ib,ca as mX,ci as fd,d as $r,ei as eo,f as Ab,fi as gA,fn as Tb,gt as K,h as Ak,ja as qo,jr as cd,ki as hr,lo as uR,mn as Tne,mt as Jt,nt as Ho,or as _T,qo as z,ro as to,tn as Rne,vi as gl,x as CT,zn as XO,zt as Oa}from"./chunk-Bf0vmRqn.js";import{t as r}from"./chunk-C9yOwMO6.js";var I={size:24,strokeWidth:1.5,categories:[]};var we={color:`neutral`,variant:`tonal`};var Oe={color:`accent`,variant:`filled`};var ze=[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Text`,value:`text-primary`},{label:`Secondary text`,value:`text-secondary`},{label:`Success`,value:`text-success`},{label:`Information`,value:`text-info`},{label:`Warning`,value:`text-warn`},{label:`Danger`,value:`text-danger`}];var M=class l{initial=I;static ɵfac=function(t){return new(t||l)};static ɵprov=z({token:l,factory:l.ɵfac})};var Le=[`results`];var Ae=[`catalogScroll`];var De=()=>({name:`sliders-horizontal`,color:`accent`,bgColor:`auto`});var Re=()=>({name:`info`,color:`accent`,bgColor:`auto`});var We=l=>({text:l,toast:!0});var Ve=(l,n)=>n.id;function Fe(l,n){if(l&1&&(hr(0,`span`,39),Oa(1,`bx-icon`,40),zA(2),$r()),l&2){let t=n.$implicit;cd(2),qk(t)}}function He(l,n){if(l&1){let t=Ib();hr(0,`bx-chip`,41),xo(`selectedChange`,function(r){let c=hl(t).$implicit,T=qo(2);return gl(T.toggleCategory(c.id,r))}),$r()}if(l&2){let t=n.$implicit,e=qo(2);zo(`label`,t.label)(`config`,e.selectedCategoryIds().has(t.id)?e.selectedCategoryChipConfig:e.categoryChipConfig)(`selected`,e.selectedCategoryIds().has(t.id))(`deselectable`,!0)}}function Ge(l,n){if(l&1){let t=Ib();hr(0,`div`,11)(1,`h3`),zA(2,`Customize catalog`),$r(),hr(3,`div`,30)(4,`label`),zA(5,`Icon size `),hr(6,`output`),zA(7),$r()(),Oa(8,`bx-icon`,31),$r(),hr(9,`input`,32),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.selectedSize.set(r))}),$r(),hr(10,`div`,30)(11,`label`),zA(12,`Stroke width `),hr(13,`output`),zA(14),$r()(),Oa(15,`bx-icon`,33),$r(),hr(16,`input`,34),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.selectedStrokeWidth.set(r))}),$r(),hr(17,`bx-collapsible`,35),fd(18,Fe,3,1,`ng-template`,null,7,uR),hr(20,`div`,36),Eb(21,He,1,4,`bx-chip`,37,Ve),$r(),hr(23,`p`,38),zA(24,`Choose one category to narrow the results. Reset all restores the complete catalog.`),$r()()()}if(l&2){let t=gA(19),e=qo();cd(4),xr(`for`,e.instanceId+`-catalog-size`),cd(2),xr(`for`,e.instanceId+`-catalog-size`),cd(),Tb(``,e.selectedSize(),` px`),cd(2),zo(`id`,e.instanceId+`-catalog-size`)(`ngModel`,e.selectedSize()),_T(),cd(2),xr(`for`,e.instanceId+`-catalog-stroke`),cd(2),xr(`for`,e.instanceId+`-catalog-stroke`),cd(),qk(e.selectedStrokeWidth()),cd(2),zo(`id`,e.instanceId+`-catalog-stroke`)(`ngModel`,e.selectedStrokeWidth()),_T(),cd(),zo(`headingLevel`,3)(`expanded`,!0)(`titleTemplate`,t),cd(4),Cb(e.categories)}}function $e(l,n){if(l&1){let t=Ib();hr(0,`div`,11)(1,`div`,42),Oa(2,`bx-icon`,43),$r(),hr(3,`label`),zA(4,`Size `),hr(5,`output`),zA(6),$r()(),hr(7,`input`,44),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.customize({size:r}))}),$r(),hr(8,`label`),zA(9,`Stroke width `),hr(10,`output`),zA(11),$r()(),hr(12,`input`,34),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.customize({strokeWidth:r}))}),$r(),hr(13,`bx-select`,45),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.customize({color:r}))}),$r(),hr(14,`bx-slide-toggle`,46),CT(),xo(`ngModelChange`,function(r){hl(t);let c=qo();return gl(c.customize({background:r}))}),$r(),hr(15,`div`,47)(16,`h3`),zA(17,`Angular code`),$r(),hr(18,`button`,48),xo(`copied`,function(){hl(t);let r=qo();return gl(r.copyStatus.set(``))})(`copyFailed`,function(){hl(t);let r=qo();return gl(r.copyStatus.set(`Copy failed. Select the code and copy it manually.`))}),zA(19,` Copy `),$r()(),hr(20,`pre`,49),Oa(21,`code`,50),$r(),hr(22,`p`,51),zA(23),$r(),hr(24,`dl`,52)(25,`dt`),zA(26,`Identifier`),$r(),hr(27,`dd`)(28,`code`),zA(29),$r()(),hr(30,`dt`),zA(31,`Categories`),$r(),hr(32,`dd`),zA(33),$r()()()}if(l&2){let t=n,e=qo();cd(),eo(`preview-background`,e.details().background),cd(),zo(`name`,t)(`size`,e.details().size)(`strokeWidth`,e.details().strokeWidth)(`color`,e.details().color)(`bgColor`,e.details().background?`auto`:void 0),cd(),xr(`for`,e.instanceId+`-detail-size`),cd(2),xr(`for`,e.instanceId+`-detail-size`),cd(),Tb(``,e.details().size,` px`),cd(),zo(`id`,e.instanceId+`-detail-size`)(`ngModel`,e.details().size),_T(),cd(),xr(`for`,e.instanceId+`-detail-stroke`),cd(2),xr(`for`,e.instanceId+`-detail-stroke`),cd(),qk(e.details().strokeWidth),cd(),zo(`id`,e.instanceId+`-detail-stroke`)(`ngModel`,e.details().strokeWidth),_T(),cd(),zo(`clearable`,!1)(`options`,e.colors)(`ngModel`,e.details().color),_T(),cd(),zo(`ngModel`,e.details().background),_T(),cd(4),zo(`copyConfig`,Ab(26,We,e.selectedCode())),cd(3),zo(`appCodeHighlight`,e.selectedCode()),cd(2),qk(e.copyStatus()),cd(6),qk(t),cd(4),qk(e.selectedCategoryLabels().join(`, `))}}function je(l,n){l&1&&Oa(0,`app-readme`,53)}function Ue(l,n){if(l&1){let t=Ib();hr(0,`button`,54),xo(`click`,function(){let r=hl(t).$implicit,c=qo();return gl(c.selectIcon(r))}),hr(1,`span`,55)(2,`span`,56),Oa(3,`bx-icon`,57),$r(),hr(4,`span`,58),zA(5),$r()()()}if(l&2){let t=n.$implicit,e=qo();eo(`selected`,e.highlightedIcon()===t),xr(`aria-pressed`,e.highlightedIcon()===t)(`aria-label`,`Customize `+t),cd(3),zo(`name`,t)(`size`,e.selectedSize())(`strokeWidth`,e.selectedStrokeWidth())(`animated`,!1),cd(2),qk(t)}}function Ye(l,n){l&1&&(hr(0,`p`,28),zA(1,`No icons match these filters. Try another name, choose another category, or reset the filters.`),$r())}var Ne=class l{themeStudioService=h(je$1);iconCatalogPreferencesService=h(M);windowDimensionsService=h(Yd);allIcons=Tne;categoryLabels=new Map(Rne.map(n=>[n.id,n.label]));customizations=K(/* @__PURE__ */ new Map);results=Yq(`results`);catalogScroll=Yq(`catalogScroll`);instanceId=`icon-browser-${FX()}`;filtersPanelBreakpoints={"2xl":`push`};iconKey=n=>n;isOnSmallerScreen=B(()=>this.windowDimensionsService.isBelow(`2xl`));virtualConfig=B(()=>({layout:`grid`,minColumnWidth:`7rem`,estimatedRowHeight:this.selectedSize()+80,overscan:240}));categoryChipConfig=we;selectedCategoryChipConfig=Oe;colors=ze;categories=Rne;activePanel=K(null);filtersMounted=K(!1);selectedIcon=K(null);scrollContainer=K(void 0);searchTerm=K(``);copyStatus=K(``);selectedSize=K(this.iconCatalogPreferencesService.initial.size);selectedStrokeWidth=K(this.iconCatalogPreferencesService.initial.strokeWidth);selectedCategories=K(this.iconCatalogPreferencesService.initial.categories);selectedCategoryIds=B(()=>new Set(this.selectedCategories()));highlightedIcon=B(()=>this.activePanel()===`details`?this.selectedIcon():null);filteredIcons=B(()=>{let n=this.searchTerm().toLowerCase().trim().split(/[\s_-]+/).filter(Boolean),t=this.selectedCategoryIds();return this.allIcons.filter(e=>n.every(r=>e.includes(r))&&(!t.size||Nne[e].some(r=>t.has(r))))});hasActiveFilters=B(()=>this.selectedCategories().length>0);details=B(()=>{let n=this.selectedIcon();return(n?this.customizations().get(n):void 0)??this.initialCustomization()});selectedCategoryLabels=B(()=>{let n=this.selectedIcon();return n?Nne[n].map(t=>this.categoryLabels.get(t)??t):[]});selectedCode=B(()=>{let n=this.details(),t=[`name="${this.selectedIcon()??`blocks`}"`];return n.size!==24&&t.push(`[size]="${n.size}"`),n.strokeWidth!==1.5&&t.push(`[strokeWidth]="${n.strokeWidth}"`),t.push(`color="${n.color}"`),n.background&&t.push(`bgColor="auto"`),`<bx-icon ${t.join(` `)} />`});embedded=re(!1);constructor(){Ge$1(()=>{this.themeStudioService.open()&&this.activePanel.set(null)}),Jt(()=>{this.scrollContainer.set(this.catalogScroll()?.nativeElement)}),Ge$1(()=>{this.selectedCode(),this.copyStatus.set(``)})}onEscape(n){!this.embedded()||!this.activePanel()||n.defaultPrevented||(this.activePanel.set(null),n.preventDefault(),n.stopPropagation())}search(n){this.searchTerm.set(n),this.resetScroll()}filterCategories(n){this.selectedCategories.set(n?.slice(0,1)??[]),this.resetScroll()}toggleCategory(n,t){this.filterCategories(t?[n]:this.selectedCategories().filter(e=>e!==n))}selectIcon(n){this.customizations().has(n)||this.customizations.update(t=>new Map(t).set(n,this.initialCustomization())),this.selectedIcon.set(n),this.panelChanged(`details`,!0)}panelChanged(n,t){t?(n===`filters`&&this.filtersMounted.set(!0),this.themeStudioService.open.set(!1),this.activePanel.set(n)):this.activePanel()===n&&this.activePanel.set(null)}customize(n){let t=this.selectedIcon();t&&this.customizations.update(e=>new Map(e).set(t,r(r({},this.details()),n)))}resetCustomization(){this.customize(this.initialCustomization())}resetFilters(){this.selectedSize.set(I.size),this.selectedStrokeWidth.set(I.strokeWidth),this.selectedCategories.set([]),this.resetScroll()}initialCustomization(){return{size:Math.max(64,this.selectedSize()),strokeWidth:this.selectedStrokeWidth(),color:`accent`,background:!0}}resetScroll(){let n=this.scrollContainer(),t=this.results()?.nativeElement;if(!n||!t)return;let r=n===n.ownerDocument.scrollingElement?0:n.getBoundingClientRect().top+n.clientTop,c=t.getBoundingClientRect().top-r;c<0&&n.scrollTo({top:Math.max(0,n.scrollTop+c),behavior:`instant`})}static ɵfac=function(t){return new(t||l)};static ɵcmp=Ho({type:l,selectors:[[`app-icon-browser`]],viewQuery:function(t,e){t&1&&Ak(e.results,Le,5)(e.catalogScroll,Ae,5),t&2&&Mb(2)},hostVars:2,hostBindings:function(t,e){t&1&&xo(`keydown.escape`,function(c){return e.onEscape(c)}),t&2&&eo(`embedded`,e.embedded())},inputs:{embedded:[1,`embedded`]},features:[to([M])],decls:40,vars:42,consts:[[`filtersPanel`,``],[`detailsPanel`,``],[`catalogRegion`,``],[`catalogScroll`,``],[`documentation`,``],[`results`,``],[`iconRows`,``],[`categoryHeading`,``],[1,`catalog-layout`],[`glassiness`,`auto`,`placement`,`left`,`ariaLabel`,`Icon filters`,3,`openChange`,`panelId`,`labelledBy`,`headerIcon`,`breakpoints`,`resizable`,`width`,`open`],[`bxSidePanelHeader`,``,1,`panel-title`,3,`id`],[1,`panel-controls`],[`bxSidePanelFooter`,``],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`placement`,`right`,`ariaLabel`,`Icon details`,3,`openChange`,`labelledBy`,`headerIcon`,`width`,`open`],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`size`,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageDescription`,`Browse Lucide icons, filter official categories, and customize an Angular example.`,3,`autoResolveTitlesFromNavigation`],[`title`,`Icon API and catalog guide`,1,`catalog-documentation`,3,`headingLevel`,`contentTemplate`],[`role`,`status`,1,`catalog-summary`],[1,`filter-bar`,`catalog-toolbar`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`],[`name`,`sliders-horizontal`,`size`,`20`],[`glassiness`,`auto`,`ariaLabel`,`Search icons`,`placeholder`,`Search icons by name…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`tabindex`,`-1`],[`aria-label`,`Icon results`,3,`items`,`trackBy`,`config`,`measurementRevision`,`scrollContainer`],[3,`bxVirtualItem`],[`role`,`status`,1,`no-results`],[3,`container`,`boundary`,`suppressed`],[1,`slider-heading`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog icon size`,`bxTooltip`,`Changes every icon in the catalog. Inspector settings are separate.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`64`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`name`,`info`,`size`,`16`,`tabindex`,`0`,`role`,`img`,`aria-label`,`About catalog stroke width`,`bxTooltip`,`Changes the SVG stroke width throughout the catalog, independently of icon size.`,`bxTooltipTouch`,`tap`],[`bxSlider`,``,`type`,`range`,`min`,`0.5`,`max`,`3`,`step`,`0.25`,3,`ngModelChange`,`id`,`ngModel`],[`title`,`Category`,1,`category-section`,3,`headingLevel`,`expanded`,`titleTemplate`],[`data-bx-glass-quality`,`baseline`,`role`,`group`,`aria-label`,`Filter icons by category`,1,`category-options`],[3,`label`,`config`,`selected`,`deselectable`],[1,`control-hint`],[1,`category-heading`],[`name`,`folder`,`size`,`20`],[3,`selectedChange`,`label`,`config`,`selected`,`deselectable`],[1,`icon-preview`],[3,`name`,`size`,`strokeWidth`,`color`,`bgColor`],[`bxSlider`,``,`type`,`range`,`min`,`16`,`max`,`128`,`step`,`4`,3,`ngModelChange`,`id`,`ngModel`],[`label`,`Themed color`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`clearable`,`options`,`ngModel`],[`label`,`Icon background`,3,`ngModelChange`,`ngModel`],[1,`code-heading`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`aria-label`,`Copy icon code`,`buttonType`,`copy`,3,`copied`,`copyFailed`,`copyConfig`],[`tabindex`,`0`,`aria-label`,`Selected icon Angular example`,1,`playground-code-block`],[`language`,`xml`,3,`appCodeHighlight`],[`role`,`status`,1,`copy-status`],[1,`icon-metadata`],[`path`,`projects/playground/src/app/components/shared/icon-browser/README.md`],[`type`,`button`,1,`icon-card`,3,`click`],[1,`icon-card-content`],[1,`icon-wrapper`],[`color`,`primary`,`bgColor`,`auto`,3,`name`,`size`,`strokeWidth`,`animated`],[1,`icon-name`]],template:function(t,e){if(t&1&&(hr(0,`bx-side-panel-layout`,8)(1,`bx-side-panel`,9,0),xo(`openChange`,function(c){return e.panelChanged(`filters`,c)}),hr(3,`h2`,10),zA(4,`Filters`),$r(),Ra(5,Ge,25,13,`div`,11),hr(6,`div`,12)(7,`button`,13),xo(`click`,function(){return e.resetFilters()}),zA(8,`Reset all`),$r()()(),hr(9,`bx-side-panel`,14,1),xo(`openChange`,function(c){return e.panelChanged(`details`,c)}),hr(11,`h2`,10),zA(12),$r(),Ra(13,$e,34,28,`div`,11),hr(14,`div`,12)(15,`button`,13),xo(`click`,function(){return e.resetCustomization()}),zA(16,`Reset customization`),$r()()(),hr(17,`div`,15,2)(19,`div`,16,3)(21,`bx-page-container`,17)(22,`bx-page-header`,18),Oa(23,`bx-collapsible`,19),fd(24,je,1,0,`ng-template`,null,4,uR),hr(26,`p`,20),zA(27),$r()(),hr(28,`div`,21)(29,`button`,22),xo(`click`,function(){return e.panelChanged(`filters`,e.activePanel()!==`filters`)}),Oa(30,`bx-icon`,23),zA(31,` Filters `),$r(),hr(32,`bx-search-input`,24),CT(),xo(`ngModelChange`,function(c){return e.search(c??``)}),$r()(),hr(33,`div`,25,5)(35,`bx-virtual-collection`,26,6),fd(37,Ue,6,9,`ng-template`,27),$r(),Ra(38,Ye,2,0,`p`,28),$r()()(),Oa(39,`app-scroll-to-top`,29),$r()()),t&2){let r,c=gA(2),T=gA(10),V=gA(20),ke=gA(25),Te=gA(34),Ee=gA(36);cd(),zo(`panelId`,e.instanceId+`-icon-filters-panel`)(`labelledBy`,e.instanceId+`-icon-filters-title`)(`headerIcon`,tR(40,De))(`breakpoints`,e.filtersPanelBreakpoints)(`resizable`,!e.isOnSmallerScreen())(`width`,e.isOnSmallerScreen()?440:380)(`open`,e.activePanel()===`filters`),cd(2),zo(`id`,e.instanceId+`-icon-filters-title`),cd(2),Na(e.filtersMounted()?5:-1),cd(4),zo(`labelledBy`,e.instanceId+`-icon-details-title`)(`headerIcon`,tR(41,Re))(`width`,420)(`open`,e.activePanel()===`details`),cd(2),zo(`id`,e.instanceId+`-icon-details-title`),cd(),qk(e.selectedIcon()??`Icon details`),cd(),Na((r=e.selectedIcon())?13:-1,r),cd(8),zo(`size`,e.embedded()?`full`:`xl`)(`showBreadcrumbs`,!e.embedded())(`autoResolveTitlesFromNavigation`,!e.embedded()),cd(),zo(`autoResolveTitlesFromNavigation`,!e.embedded()),cd(),zo(`headingLevel`,2)(`contentTemplate`,ke),cd(4),Tb(``,e.filteredIcons().length,` icons`),cd(2),zo(`variant`,e.hasActiveFilters()?`filled`:`tonal`)(`color`,e.hasActiveFilters()?`accent`:`grayscale`),xr(`aria-controls`,e.instanceId+`-icon-filters-panel`)(`aria-expanded`,e.activePanel()===`filters`),cd(3),zo(`ngModel`,e.searchTerm()),_T(),cd(3),zn(`--%NS%catalog-icon-size`,e.selectedSize(),`px`),zo(`items`,e.filteredIcons())(`trackBy`,e.iconKey)(`config`,e.virtualConfig())(`measurementRevision`,e.selectedSize())(`scrollContainer`,V),cd(2),zo(`bxVirtualItem`,Ee),cd(),Na(e.filteredIcons().length?-1:38),cd(),zo(`container`,V)(`boundary`,Te)(`suppressed`,e.activePanel()===`filters`&&c.currentLayoutMode()===`overlay`||e.activePanel()===`details`&&T.currentLayoutMode()===`overlay`)}},dependencies:[ml,fn,mt,r_,mX,SC,XO,dX,ZO,hn,Ei,we$1,P,Kn,rl,fl,yl,xl,Qn,Xn,Zn,Ri,rs,At,j],styles:[`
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