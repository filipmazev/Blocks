import{I as gt,ft as zt,i as Cl,it as tt$1}from"./chunk-Ry_gwk2q.js";import{$t as Ra,Aa as qk,Bo as ye,C as Ce,Co as vo,Ct as M,Di as hd,Dt as Mk,Eo as w1,Fa as re,Fo as xr,Fr as cn,Gn as Yd,Gr as de,I as Et,In as XA,Io as xv,Jn as Yk,Jo as zA,K as Ge,L as Ew,Li as ig,Ln as XD,Lo as yD,Mo as xd,Mt as Na,Na as r_,Ni as iN,Oi as hl,Po as xo,Pt as Ni,Qo as zo,R as FX,St as Ld,Ti as h,To as vw,Tt as Mb,V as G,Vn as Xk,Wo as ys,Xn as ZA,Xo as zee,Xt as RA,Yn as Yq,Zo as zn$1,_ as B,_a as oe,_t as KA,ar as Zq,at as Ib,ba as pE,ci as fd,cn as So,ct as JD,d as $r,ei as eo,en as Re,fi as gA,fo as ue,gt as K,h as Ak,hi as ge,ht as Ju,ja as qo,jo as xE,jr as cd,ki as hr,li as fe,ln as TA,lo as uR,lr as _o,m as Aj,mi as gd,mt as Jt,nt as Ho,ot as Id,qo as z$1,rr as Zk,rt as Ht,sn as Sk,sr as _b,to as ti,tt as Hi,ui as ft,ur as _t,vi as gl,vn as Ua,wo as vs,xn as Uo,xo as vd,y as CD,yi as go,zo as yd,zt as Oa}from"./chunk-Bf0vmRqn.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function Nn(o,n){if(o&1&&Oa(0,`bx-loading-spinner`,7),o&2){let e=qo(4),t=XA(1);zo(`size`,e.iconSize())(`label`,t.loadingLabel??`Loading`)}}function Dn(o,n){if(o&1&&Oa(0,`bx-icon`,8),o&2){let e=qo().$implicit,t=qo(3);zo(`name`,e.name)(`contentTemplate`,e.template)(`size`,t.iconSize())(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function On(o,n){if(o&1&&Ra(0,Nn,1,2,`bx-loading-spinner`,7)(1,Dn,1,6,`bx-icon`,8),o&2){let e=n.$implicit;Na(e===`loading`?0:e?1:-1)}}function Tn(o,n){if(o&1&&(hr(0,`span`,5)(1,`bx-visual-transition`,6),fd(2,On,2,1,`ng-template`),$r()()),o&2){let e=qo(2),t=XA(1);zn$1(`min-inline-size`,e.iconSize(),`px`)(`min-block-size`,e.iconSize(),`px`),cd(),zo(`value`,t.loading?`loading`:t.icon)}}function wn(o,n){if(o&1&&(hr(0,`div`,1),Ra(1,Tn,3,5,`span`,3),hr(2,`span`,4),zA(3),$r()()),o&2){let e=qo(),t=XA(1);cd(),Na(t.icon||t.loading!==void 0?1:-1),cd(),zo(`id`,e.titleId()),cd(),qk(e.resolvedText())}}function Rn(o,n){if(o&1){let e=Ib();hr(0,`button`,9),xo(`click`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),Oa(1,`bx-icon`,10),$r()}if(o&2){let e=qo();xr(`aria-label`,e.resolvedCloseLabel())}}var z=class o{i18n=h(yD,{optional:!0});resolvedCloseLabel=B(()=>zee(this.closeLabel(),this.i18n));resolvedText=B(()=>zee(this.header()?.text,this.i18n));iconSize=B(()=>{let n=Number(this.header()?.icon?.size??24);return Number.isFinite(n)&&n>0?n:24});header=re.required();closeLabel=re(`Close dialog`);titleId=re(``);showCloseButton=re.required();close=vw();static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-banner`]],inputs:{header:[1,`header`],closeLabel:[1,`closeLabel`],titleId:[1,`titleId`],showCloseButton:[1,`showCloseButton`]},outputs:{close:`close`},decls:4,vars:3,consts:[[1,`modal-top-banner-container`],[1,`modal-top-banner-title-container`],[`type`,`button`,1,`bx-modal-close`],[1,`modal-icon-area`,3,`min-inline-size`,`min-block-size`],[`aria-live`,`polite`,`aria-atomic`,`true`,3,`id`],[1,`modal-icon-area`],[3,`value`],[3,`size`,`label`],[3,`name`,`contentTemplate`,`size`,`color`,`bgColor`,`strokeWidth`],[`type`,`button`,1,`bx-modal-close`,3,`click`],[`name`,`x`]],template:function(e,t){if(e&1&&(hr(0,`div`,0),Xk(1),Ra(2,wn,4,3,`div`,1),Ra(3,Rn,2,1,`button`,2),$r()),e&2){cd();let a=KA(t.header());cd(),Na(a?2:-1),cd(),Na(t.showCloseButton()?3:-1)}},dependencies:[r_,zt,Ju],styles:[`
.modal-top-banner-container[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  min-inline-size: 0;
  align-items: flex-start;
  gap: var(--%NS%bx-space-8, 2rem);
  min-block-size: 2rem;
  padding-block-end: var(--%NS%bx-space-4, 1rem);
  border-block-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  color: var(--%NS%bx-modal-text, var(--%NS%bx-text-primary));
}
.modal-top-banner-title-container[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex: 1;
  min-inline-size: 0;
  gap: var(--%NS%bx-space-4, 1rem);
  font-weight: bold;
  font-size: 1.25rem;
  overflow-wrap: anywhere;
}
.modal-top-banner-title-container[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_banner-display {
  0% {
    opacity: 0;
    height: 0;
  }
  100% {
    opacity: 1;
    height: auto;
  }
}
.bx-modal-close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-panel-close-size, 2rem);
  block-size: var(--%NS%bx-panel-close-size, 2rem);
  padding: 0;
  border: none;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.bx-modal-close[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-modal-close[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.modal-icon-area[_ngcontent-%COMP%] {
  display: inline-grid;
  flex: 0 0 auto;
  place-items: center;
}
.modal-icon-area[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  grid-area: 1/1;
}`]})};var _e=class{glassiness;layout;breakpoints;animate;hasBackdrop;closeDelay;showCloseButton;mobileConfig;contentWrapper;wrapperClasses;wrapperStyles;overrideFullHeight;border;constructor(n){this.glassiness=n?.glassiness??`off`,this.layout=n?.layout??`center`,this.breakpoints=n?.breakpoints,this.animate=n?.animate??!0,this.hasBackdrop=n?.hasBackdrop??!0,this.closeDelay=n?.closeDelay,this.showCloseButton=n?.showCloseButton??!0,this.mobileConfig=n?.mobileConfig??{},this.contentWrapper=n?.contentWrapper??!0,this.wrapperClasses=n?.wrapperClasses??``,this.wrapperStyles=n?.wrapperStyles??``,this.overrideFullHeight=n?.overrideFullHeight??!1,this.border=n?.border?r({},n.border):void 0}};var J=class{open;afterClose;closeGuard;closeGuardOnlyOnCancel;disableClose;disableCloseOnBackdropClick;disableCloseOnNavigation;data;style;header;contentClasses;contentStyles;id;closeLabel;ariaLabel;ariaLabelledBy;ariaDescribedBy;constructor(n){this.open=n?.open??!0,this.afterClose=n?.afterClose,this.closeGuard=n?.closeGuard,this.closeGuardOnlyOnCancel=n?.closeGuardOnlyOnCancel??!0,this.disableClose=n?.disableClose??!1,this.disableCloseOnBackdropClick=n?.disableCloseOnBackdropClick??!1,this.disableCloseOnNavigation=n?.disableCloseOnNavigation??!1,this.data=n?.data??null,this.style=new _e(n?.style),this.header=n?.header,this.contentClasses=n?.contentClasses??``,this.contentStyles=n?.contentStyles??``,this.id=n?.id,this.closeLabel=n?.closeLabel??`Close dialog`,this.ariaLabel=n?.ariaLabel,this.ariaLabelledBy=n?.ariaLabelledBy,this.ariaDescribedBy=n?.ariaDescribedBy}};var A=class{constructor(n,e,t){this.componentType=e;this.modalService=t;this.configuration=K(n),this.config=this.configuration.asReadonly()}componentType;modalService;configuration;modalState=new cn(`opening`);backdropClickSubject=new ye;afterCloseSubject=new ye;subscriptions=new Re;config;contentRef;containerRef;closeTimeout;closeRender;get componentRef(){return this.contentRef}get modalContainerRef(){return this.containerRef}get modalContainerElement(){return this.containerRef?.location.nativeElement}setNestingDepth(n){this.containerRef?.instance.nestingDepth.set(n)}patch(n){this.modalState.value===`closing`||this.modalState.value===`closed`||this.configuration.update(e=>new J(s(r({},e),{closeLabel:n.closeLabel??e.closeLabel,header:n.header===null?void 0:n.header===void 0?e.header:this.patchHeader(e.header,n.header),disableClose:n.disableClose??e.disableClose,disableCloseOnBackdropClick:n.disableCloseOnBackdropClick??e.disableCloseOnBackdropClick,disableCloseOnNavigation:n.disableCloseOnNavigation??e.disableCloseOnNavigation,closeGuardOnlyOnCancel:n.closeGuardOnlyOnCancel??e.closeGuardOnlyOnCancel,contentClasses:n.contentClasses===void 0?e.contentClasses:n.contentClasses??``,contentStyles:n.contentStyles===void 0?e.contentStyles:n.contentStyles??``,style:s(r({},e.style),{glassiness:n.style?.glassiness??e.style.glassiness,border:n.style?.border===void 0?e.style.border:n.style.border===null?void 0:r(r({},e.style.border),n.style.border),showCloseButton:n.style?.showCloseButton??e.style.showCloseButton,wrapperClasses:n.style?.wrapperClasses===void 0?e.style.wrapperClasses:n.style.wrapperClasses??``,wrapperStyles:n.style?.wrapperStyles===void 0?e.style.wrapperStyles:n.style.wrapperStyles??``})})))}backdropClick(){return this.backdropClickSubject.asObservable()}modalState$(){return this.modalState.asObservable()}afterClosed(){return this.afterCloseSubject.asObservable()}attachContainer(n){this.containerRef=n,n.instance.closeFunction=e=>this.handleClose(e),this.subscriptions.add(n.instance.backdropClick.subscribe(e=>this.backdropClickSubject.next(e))),n.onDestroy(()=>this.finishClose({state:`cancel`,data:void 0}))}attachContent(n){this.contentRef=n,this.containerRef&&(this.containerRef.instance.componentRef=n)}open(){this.modalState.value===`opening`&&this.modalState.next(`open`)}close(n=`cancel`,e=void 0,t=!1){this.modalState.value===`closing`||this.modalState.value===`closed`||this.containerRef?.instance.close(n,e,!1,t)}patchHeader(n,e){let t=e.icon;return{text:e.text===void 0?n?.text??``:e.text??``,loading:e.loading??n?.loading,loadingLabel:e.loadingLabel??n?.loadingLabel,icon:t===null?void 0:t===void 0?n?.icon:{name:t.name??n?.icon?.name??`info`,size:t.size??n?.icon?.size,color:t.color??n?.icon?.color,bgColor:t.bgColor??n?.icon?.bgColor,strokeWidth:t.strokeWidth??n?.icon?.strokeWidth}}}handleClose(n){if(this.modalState.value===`closing`||this.modalState.value===`closed`)return;this.modalState.next(`closing`);let e=this.containerRef?.instance.isAnimated()?this.containerRef.instance.animationDuration:0,t=this.containerRef;if(e&&t?.instance.effectiveLayout()===`center`){this.closeRender=Jt({read:()=>{let l=t.location.nativeElement.querySelectorAll(`.centered-modal-frame, .centered-modal-content-wrapper, .modal-backdrop`),h=Array.from(l).flatMap(m=>m.getAnimations());Promise.allSettled(h.map(m=>m.finished)).then(()=>this.finishClose(n))}},{injector:t.injector});return}this.closeTimeout=setTimeout(()=>this.finishClose(n),e)}finishClose(n){if(this.modalState.value===`closed`)return;clearTimeout(this.closeTimeout),this.closeRender?.destroy(),this.subscriptions.unsubscribe(),this.modalState.next(`closed`);let e=this.containerRef;this.containerRef=void 0,this.contentRef=void 0;try{this.config().afterClose?.()}finally{this.modalService.unregister(this),e&&!e.hostView.destroyed&&e.destroy(),this.modalService.restoreTaskFocus(),this.afterCloseSubject.next(n),this.afterCloseSubject.complete(),this.backdropClickSubject.complete(),this.modalState.complete()}}};var Z=class o{i18n=h(yD,{optional:!0});resolvedLabel=B(()=>zee(this.label(),this.i18n));label=re(`Close dialog`);tabIndex=re(0);isAnimated=re(!1);isOpen=re(!1);click=vw();static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-backdrop`]],inputs:{label:[1,`label`],tabIndex:[1,`tabIndex`],isAnimated:[1,`isAnimated`],isOpen:[1,`isOpen`]},outputs:{click:`click`},decls:1,vars:6,consts:[[`type`,`button`,1,`modal-backdrop`,3,`click`,`tabIndex`]],template:function(e,t){e&1&&(hd(0,`button`,0),Mk(`click`,function(l){return t.click.emit(l)}),gd()),e&2&&(eo(`backdrop-fade-in`,t.isAnimated()&&t.isOpen())(`backdrop-fade-out`,t.isAnimated()&&!t.isOpen()),Sk(`tabIndex`,t.tabIndex()),xr(`aria-label`,t.resolvedLabel()))},styles:[`
[_nghost-%COMP%] {
  display: contents;
}
.modal-backdrop[_ngcontent-%COMP%] {
  overflow: hidden;
  overscroll-behavior: contain;
  padding: 0;
  border: 0;
  appearance: none;
  cursor: pointer;
  position: var(--%NS%bx-modal-backdrop-position, fixed);
  inset: 0;
  z-index: var(--%NS%bx-modal-backdrop-z-index, 400);
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  backface-visibility: hidden;
  -webkit-font-smoothing: subpixel-antialiased;
  transform-style: preserve-3d;
  transform-origin: center;
  background: var(--%NS%bx-modal-backdrop-fill, var(--%NS%bx-modal-backdrop-background, rgba(0, 0, 0, 0.32)));
  -webkit-backdrop-filter: blur(var(--%NS%bx-modal-backdrop-blur, var(--%NS%bx-modal-backdrop-default-blur, 8px)));
  backdrop-filter: blur(var(--%NS%bx-modal-backdrop-blur, var(--%NS%bx-modal-backdrop-default-blur, 8px)));
}
.modal-backdrop.backdrop-fade-in[_ngcontent-%COMP%] {
  opacity: 1;
  transition: opacity 175ms linear;
}
.modal-backdrop.backdrop-fade-out[_ngcontent-%COMP%] {
  opacity: 0;
  transition: opacity 175ms linear;
}
@supports (backdrop-filter: if(style(--bx-modal-backdrop-blur): none)) {
  .modal-backdrop[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: if(style(--%NS%bx-modal-backdrop-default-blur: 0px): blur(var(--%NS%bx-modal-backdrop-blur)); else: blur(var(--%NS%bx-modal-backdrop-blur, var(--%NS%bx-modal-backdrop-default-blur, 8px))));
    backdrop-filter: if(style(--%NS%bx-modal-backdrop-default-blur: 0px): blur(var(--%NS%bx-modal-backdrop-blur)); else: blur(var(--%NS%bx-modal-backdrop-blur, var(--%NS%bx-modal-backdrop-default-blur, 8px))));
  }
}
@starting-style {
  .modal-backdrop.backdrop-fade-in[_ngcontent-%COMP%] {
    opacity: 0;
  }
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .modal-backdrop[_ngcontent-%COMP%] {
    background: var(--%NS%bx-modal-backdrop-fill, rgba(0, 0, 0, 0.5));
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  .modal-backdrop[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: var(--%NS%bx-modal-backdrop-fill, rgba(0, 0, 0, 0.6));
  }
}
[data-bx-reduced-transparency=true][_nghost-%COMP%]   .modal-backdrop[_ngcontent-%COMP%], [data-bx-reduced-transparency=true]   [_nghost-%COMP%]   .modal-backdrop[_ngcontent-%COMP%] {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  background: var(--%NS%bx-modal-backdrop-fill, rgba(0, 0, 0, 0.6));
}`]})};var In=[`*`];function Bn(o,n){if(o&1&&Oa(0,`bx-modal-banner`,4),o&2){let e=qo();zo(`header`,e.config()?.header)(`titleId`,(e.id()??``)+`-title`)(`showCloseButton`,!1)}}function Ln(o,n){o&1&&ti(0)}function En(o,n){if(o&1&&(hr(0,`div`,5),fd(1,Ln,1,0,`ng-container`,9),$r()),o&2){let e=qo();cd(),zo(`ngTemplateOutlet`,e.headerTemplate())}}function An(o,n){o&1&&ti(0)}function Pn(o,n){if(o&1&&(hr(0,`div`,8),fd(1,An,1,0,`ng-container`,9),$r()),o&2){let e=qo();cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function Vn(o,n){o&1&&yd(0)}var L=class o{isSheetOpen=B(()=>this.isOpen()&&!this.isSwipingVerticallyFinished());isDismissible=B(()=>this.config()?.disableClose!==!0);resolvedMaxHeight=B(()=>String(this.config()?.style?.mobileConfig?.customHeight??``)||`98dvh`);sheetStyles=B(()=>`--bx-drawer-width: 100%; --bx-drawer-min-height: 60dvh; --bx-drawer-body-padding: 0; --bx-drawer-footer-border-color: transparent; ${this.config()?.style?.wrapperStyles??``}`);currentTranslateY=K(0);isSwipingVerticallyFinished=K(!1);id=re.required();headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();isOpen=re.required();isAnimated=re.required();hasBanner=re.required();animationDuration=re.required();close=vw();onCloseRequest(){this.isDismissible()&&this.close.emit(`cancel`)}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-bottom-sheet`]],inputs:{id:[1,`id`],headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],hasBanner:[1,`hasBanner`],animationDuration:[1,`animationDuration`]},outputs:{close:`close`},ngContentSelectors:In,decls:10,vars:23,consts:[[`contentTemplate`,``],[`ariaLabel`,``,3,`offsetChange`,`closeRequest`,`borderConfig`,`glassiness`,`embedded`,`modal`,`autoClose`,`open`,`dismissible`,`showBackdrop`,`showCloseButton`,`closeLabel`,`showHandle`,`headerVisible`,`stickyFooter`,`maxHeight`,`animationDuration`,`surfaceId`,`panelClass`,`panelStyle`,`offset`],[1,`bottom-sheet-modal-inner-content-container`],[1,`bottom-sheet-modal-top-group`],[3,`header`,`titleId`,`showCloseButton`],[1,`bottom-sheet-modal-header`],[1,`bottom-sheet-modal-main-content-container`],[3,`ngTemplateOutlet`],[`bxDrawerFooter`,``,1,`bottom-sheet-modal-footer`],[4,`ngTemplateOutlet`]],template:function(e,t){if(e&1){let a=Ib();xd(),hr(0,`bx-bottom-drawer`,1),Zk(`offsetChange`,function(h){return hl(a),ZA(t.currentTranslateY,h)||(t.currentTranslateY=h),gl(h)}),xo(`closeRequest`,function(){return t.onCloseRequest()}),hr(1,`div`,2)(2,`div`,3),Ra(3,Bn,1,3,`bx-modal-banner`,4),Ra(4,En,2,1,`div`,5),hr(5,`div`,6),ti(6,7),$r()()(),Ra(7,Pn,2,1,`div`,8),$r(),fd(8,Vn,1,0,`ng-template`,null,0,uR)}if(e&2){let a=gA(9);zo(`borderConfig`,t.config()?.style?.border??void 0)(`glassiness`,t.config()?.style?.glassiness??`off`)(`embedded`,!0)(`modal`,!1)(`autoClose`,!1)(`open`,t.isSheetOpen())(`dismissible`,t.isDismissible())(`showBackdrop`,!1)(`showCloseButton`,!1)(`closeLabel`,t.config()?.closeLabel??`Close dialog`)(`showHandle`,!0)(`headerVisible`,!1)(`stickyFooter`,!0)(`maxHeight`,t.resolvedMaxHeight())(`animationDuration`,t.isAnimated()?t.animationDuration():0)(`surfaceId`,t.id()??``)(`panelClass`,t.config()?.style?.wrapperClasses??``)(`panelStyle`,t.sheetStyles()),Yk(`offset`,t.currentTranslateY),cd(3),Na(t.hasBanner()?3:-1),cd(),Na(t.headerTemplate()?4:-1),cd(2),zo(`ngTemplateOutlet`,t.bodyTemplate()??a),cd(),Na(t.footerTemplate()?7:-1)}},dependencies:[Cl,Ua,z],styles:[`
[_nghost-%COMP%] {
  position: fixed;
  inset-block-end: 0;
  inset-inline: 0;
  z-index: 401;
  display: block;
  pointer-events: none;
}
bx-bottom-drawer[_ngcontent-%COMP%] {
  display: block;
  pointer-events: none;
}
.bottom-sheet-modal-inner-content-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-6, 1.5rem);
  min-block-size: 0;
  padding: 0 var(--%NS%bx-space-5, 1.25rem) var(--%NS%bx-space-6, 1.5rem);
  box-sizing: border-box;
}
.bottom-sheet-modal-top-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  min-block-size: 0;
}
.bottom-sheet-modal-main-content-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-block-size: 0;
}
.bottom-sheet-modal-header[_ngcontent-%COMP%] {
  flex-shrink: 0;
  inline-size: 100%;
  display: flex;
  justify-content: flex-start;
  padding-block-start: var(--%NS%bx-space-2, 0.5rem);
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bottom-sheet-modal-footer[_ngcontent-%COMP%] {
  flex-shrink: 0;
  inline-size: 100%;
  display: flex;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding-block-start: var(--%NS%bx-space-4, 1rem);
}`]})};var jn=[`*`];function zn(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-backdrop`,13),xo(`click`,function(a){hl(e);let l=qo(2);return gl(l.onBackdropClick.emit(a))}),$r()}if(o&2){let e=qo(2);zo(`isAnimated`,e.isAnimated())(`isOpen`,e.isOpen())}}function Wn(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-banner`,14),xo(`close`,function(){hl(e);let a=qo(2);return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(2);zo(`header`,e.config()?.header)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`titleId`,(e.id()??``)+`-title`)(`showCloseButton`,e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)}}function Fn(o,n){o&1&&ti(0)}function Gn(o,n){if(o&1){let e=Ib();hr(0,`button`,17),xo(`click`,function(){hl(e);let a=qo(3);return gl(a.close.emit(`cancel`))}),Oa(1,`bx-icon`,18),$r()}if(o&2){let e=qo(3);xr(`aria-label`,e.resolvedCloseLabel())}}function Hn(o,n){if(o&1&&(hr(0,`div`,9),fd(1,Fn,1,0,`ng-container`,15),Ra(2,Gn,2,1,`button`,16),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.headerTemplate()),cd(),Na(!e.hasBanner()&&e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1?2:-1)}}function qn(o,n){o&1&&ti(0)}function Un(o,n){if(o&1&&(hr(0,`div`,12),fd(1,qn,1,0,`ng-container`,15),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function Kn(o,n){if(o&1&&(hr(0,`div`,1),Ra(1,zn,1,2,`bx-modal-backdrop`,3),hr(2,`div`,4)(3,`div`,5)(4,`div`,6)(5,`div`)(6,`div`,7),Ra(7,Wn,1,4,`bx-modal-banner`,8),Ra(8,Hn,3,2,`div`,9),hr(9,`div`,10),ti(10,11),$r()(),Ra(11,Un,2,1,`div`,12),$r()()()()()),o&2){let e=qo(),t=gA(3);zo(`id`,e.id()??``),cd(),Na(e.config()?.style?.hasBackdrop?1:-1),cd(2),zn$1(`border-radius`,e.frameRadius())(`corner-shape`,e.config()?.style?.border?.radius===`none`||e.config()?.style?.border?.radius===`pill`?`round`:null),eo(`centered-modal-animate-in`,e.modalClasses()[`centered-modal-animate-in`])(`centered-modal-animate-out`,e.modalClasses()[`centered-modal-animate-out`]),cd(),zo(`bxSurfaceGlassiness`,e.config()?.style?.glassiness??`off`)(`bxBorder`,e.config()?.style?.border??void 0)(`ngClass`,e.modalClasses()),cd(),TA(e.config()?.style?.wrapperStyles??``),RA(`centered-modal-inner-content-container `+(e.config()?.style?.wrapperClasses??``)),cd(2),Na(e.hasBanner()?7:-1),cd(),Na(e.headerTemplate()?8:-1),cd(2),zo(`ngTemplateOutlet`,e.bodyTemplate()??t),cd(),Na(e.footerTemplate()?11:-1)}}function Qn(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-bottom-sheet`,19),xo(`close`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(),t=gA(3);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,e.bodyTemplate()??t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`hasBanner`,e.hasBanner())(`animationDuration`,e.animationDuration())}}function Xn(o,n){o&1&&yd(0)}var ee=class o{i18n=h(yD,{optional:!0});frameRadius=B(()=>{let n=this.config()?.style?.border?.radius;return n!==void 0?`var(--bx-rounded-${n}, ${pE[n]})`:null});resolvedCloseLabel=B(()=>zee(this.config()?.closeLabel??`Close dialog`,this.i18n));modalClasses=B(()=>({"centered-modal-content-wrapper":!0,"centered-modal-default-style":this.hasDefaultContentWrapperClass()||this.hasBanner(),"centered-modal-animate-in":this.isAnimated()&&this.isOpen(),"centered-modal-animate-out":this.isAnimated()&&!this.isOpen()}));headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();id=re.required();isOpen=re.required();isAnimated=re.required();isBottomSheetModalActive=re.required();animationDuration=re.required();hasDefaultContentWrapperClass=re.required();hasBanner=re.required();close=vw();onBackdropClick=vw();bottomSheet=Zq(L);static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-centered`]],viewQuery:function(e,t){e&1&&Ak(t.bottomSheet,L,5),e&2&&Mb()},inputs:{headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],id:[1,`id`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],isBottomSheetModalActive:[1,`isBottomSheetModalActive`],animationDuration:[1,`animationDuration`],hasDefaultContentWrapperClass:[1,`hasDefaultContentWrapperClass`],hasBanner:[1,`hasBanner`]},outputs:{close:`close`,onBackdropClick:`onBackdropClick`},ngContentSelectors:jn,decls:4,vars:1,consts:[[`contentTemplate`,``],[1,`modal-overlay`,3,`id`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`],[3,`isAnimated`,`isOpen`],[1,`modal-overlay-wrapper`],[1,`centered-modal-frame`],[`bxSurface`,``,`data-bx-light-scope`,``,3,`bxSurfaceGlassiness`,`bxBorder`,`ngClass`],[1,`centered-modal-top-group`],[3,`header`,`closeLabel`,`titleId`,`showCloseButton`],[1,`centered-modal-header`],[1,`centered-modal-main-content-container`],[3,`ngTemplateOutlet`],[1,`centered-modal-footer`],[3,`click`,`isAnimated`,`isOpen`],[3,`close`,`header`,`closeLabel`,`titleId`,`showCloseButton`],[4,`ngTemplateOutlet`],[`type`,`button`,1,`bx-modal-close`],[`type`,`button`,1,`bx-modal-close`,3,`click`],[`name`,`x`],[3,`close`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`]],template:function(e,t){e&1&&(xd(),Ra(0,Kn,12,21,`div`,1)(1,Qn,1,9,`bx-modal-bottom-sheet`,2),fd(2,Xn,1,0,`ng-template`,null,0,uR)),e&2&&Na(t.isBottomSheetModalActive()?1:0)},dependencies:[CD,JD,Ua,iN,L,z,Z,r_],styles:[`
.modal-overlay-wrapper[_ngcontent-%COMP%] {
  display: flex;
  position: absolute;
  z-index: 400;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: clip;
  pointer-events: none;
}
.modal-overlay[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  z-index: 0;
}
.centered-modal-frame[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
  max-inline-size: 90vw;
  max-inline-size: 90dvw;
  max-block-size: 95vh;
  max-block-size: 95dvh;
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
@supports (corner-shape: superellipse(1.5)) {
  .centered-modal-frame[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.centered-modal-frame[_ngcontent-%COMP%] {
}
.centered-modal-frame[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: -1;
  inline-size: 100%;
  block-size: 100%;
  border-radius: inherit;
  corner-shape: inherit;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 0 100vmax var(--%NS%bx-modal-dimming-background, transparent);
  pointer-events: none;
}
.centered-modal-content-wrapper[_ngcontent-%COMP%] {
  overscroll-behavior: contain;
  pointer-events: auto;
  min-inline-size: 0;
  min-block-size: 0;
  display: flex;
  flex-direction: column;
  max-width: 90vw;
  max-width: 90dvw;
  max-height: 95vh;
  max-height: 95dvh;
  overflow: hidden;
}
.centered-modal-default-style[_ngcontent-%COMP%] {
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
}
@supports (corner-shape: superellipse(1.5)) {
  .centered-modal-default-style[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.centered-modal-default-style[_ngcontent-%COMP%] {
  color: var(--%NS%bx-modal-text, var(--%NS%bx-text-primary));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  background-color: var(--%NS%bx-modal-bg, var(--%NS%bx-bg-surface));
}
.centered-modal-inner-content-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-block-size: 0;
  padding: var(--%NS%bx-space-4, 1rem) var(--%NS%bx-space-6, 1.5rem);
  gap: var(--%NS%bx-space-6, 1.5rem);
  box-sizing: border-box;
}
.centered-modal-top-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  flex-grow: 1;
  min-height: 0;
}
.centered-modal-main-content-container[_ngcontent-%COMP%] {
  flex-grow: 1;
  overflow-y: auto;
  min-height: 0;
}
.centered-modal-header[_ngcontent-%COMP%] {
  flex-shrink: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.centered-modal-footer[_ngcontent-%COMP%] {
  flex-shrink: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%] {
  transform: scale(1);
  transition: transform 175ms linear(0, 0.32 12%, 0.78 30%, 0.97 52%, 1.012 70%, 1);
}
.centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%]::before {
  opacity: 1;
  transition: opacity 175ms linear;
}
.centered-modal-frame.centered-modal-animate-out[_ngcontent-%COMP%] {
  transform: scale(0.975);
  transition: transform 175ms ease-in-out;
}
.centered-modal-frame.centered-modal-animate-out[_ngcontent-%COMP%]::before {
  opacity: 0;
  transition: opacity 175ms linear;
}
.centered-modal-content-wrapper.centered-modal-animate-in[_ngcontent-%COMP%]    > .centered-modal-inner-content-container[_ngcontent-%COMP%] {
  opacity: 1;
  transition: opacity 175ms linear(0, 0.32 12%, 0.78 30%, 0.97 52%, 1.012 70%, 1);
}
.centered-modal-content-wrapper.centered-modal-animate-out[_ngcontent-%COMP%]    > .centered-modal-inner-content-container[_ngcontent-%COMP%] {
  opacity: 0;
  transition: opacity 175ms linear;
}
@starting-style {
  .centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%] {
    transform: scale(0.975);
  }
  .centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%]::before {
    opacity: 0;
  }
  .centered-modal-content-wrapper.centered-modal-animate-in[_ngcontent-%COMP%]    > .centered-modal-inner-content-container[_ngcontent-%COMP%] {
    opacity: 0;
  }
}
[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-environment-diffuse: 1;
  --%NS%bx-glass-environment-gain: var(--%NS%bx-panel-environment-gain, 4);
  --%NS%bx-glass-environment-spread: var(--%NS%bx-panel-environment-spread, 1.5);
  --%NS%bx-glass-contour-material: 0;
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-panel-material-opacity, clamp(0.52, 0.51 + 1.02 * var(--%NS%bx-glass-material-strength, 0.442) - 0.28 * var(--%NS%bx-glass-material-strength, 0.442) * var(--%NS%bx-glass-material-strength, 0.442), 1)), 0);
  --%NS%bx-glass-surface: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  --%NS%bx-glass-text: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-refraction-treatment: var(--%NS%bx-panel-refraction-treatment, frost);
  background: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  color: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
}
@supports (corner-shape: superellipse(1.5)) {
  [data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
[data-bx-surface][_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  --%NS%bx-refraction-treatment: initial;
}
[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-panel-material-opacity, clamp(0.52, 0.51 + 1.02 * var(--%NS%bx-glass-material-strength, 0.442) - 0.28 * var(--%NS%bx-glass-material-strength, 0.442) * var(--%NS%bx-glass-material-strength, 0.442), 1)), var(--%NS%bx-modal-material-opacity, 0));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-modal-material-opacity, 0);
}
.bx-modal-close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: none;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.bx-modal-close[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-modal-close[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}`]})};var Yn=[`*`];function $n(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-banner`,10),xo(`close`,function(){hl(e);let a=qo(2);return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(2);zo(`header`,e.config()?.header)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`titleId`,(e.id()??``)+`-title`)(`showCloseButton`,e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)}}function Jn(o,n){o&1&&ti(0)}function Zn(o,n){if(o&1){let e=Ib();hr(0,`button`,13),xo(`click`,function(){hl(e);let a=qo(3);return gl(a.close.emit(`cancel`))}),Oa(1,`bx-icon`,14),$r()}if(o&2){let e=qo(3);xr(`aria-label`,e.resolvedCloseLabel())}}function et(o,n){if(o&1&&(hr(0,`div`,6),fd(1,Jn,1,0,`ng-container`,11),Ra(2,Zn,2,1,`button`,12),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.headerTemplate()),cd(),Na(!e.hasBanner()&&e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1?2:-1)}}function nt(o,n){o&1&&ti(0)}function tt(o,n){if(o&1&&(hr(0,`div`,9),fd(1,nt,1,0,`ng-container`,11),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function ot(o,n){if(o&1&&(hr(0,`div`,3)(1,`div`,4),Ra(2,$n,1,4,`bx-modal-banner`,5),Ra(3,et,3,2,`div`,6),hr(4,`div`,7),ti(5,8),$r()(),Ra(6,tt,2,1,`div`,9),$r()),o&2){let e=qo(),t=gA(3);zn$1(`--%NS%anim-duration`,e.animationDuration(),`ms`),zo(`bxSurfaceGlassiness`,e.config()?.style?.glassiness??`off`)(`bxBorder`,e.config()?.style?.border??void 0)(`ngClass`,e.modalClasses())(`id`,e.id()??``),cd(),TA(e.config()&&e.config()?.style?.wrapperStyles?e.config()?.style?.wrapperStyles:``),RA(e.config()&&e.config()?.style?.wrapperClasses?e.config()?.style?.wrapperClasses:``),cd(),Na(e.hasBanner()?2:-1),cd(),Na(e.headerTemplate()?3:-1),cd(2),zo(`ngTemplateOutlet`,e.bodyTemplate()??t),cd(),Na(e.footerTemplate()?6:-1)}}function at(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-bottom-sheet`,15),xo(`close`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(),t=gA(3);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,e.bodyTemplate()??t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`hasBanner`,e.hasBanner())(`animationDuration`,e.animationDuration())}}function it(o,n){o&1&&yd(0)}var ne=class o{i18n=h(yD,{optional:!0});resolvedCloseLabel=B(()=>zee(this.config()?.closeLabel??`Close dialog`,this.i18n));renderOpenClass=K(!1);modalClasses=B(()=>{let n=this.layout()===`left`,e=this.layout()===`right`,t=this.isAnimated(),a=this.renderOpenClass();return{"side-modal-content-wrapper":!0,"side-modal-default-style":this.hasDefaultContentWrapperClass()||this.hasBanner(),"with-footer":this.footerTemplate()!==null,left:n,right:e,"side-modal-animate-in":t?a:!0,"side-modal-animate-out":t?!a:!1}});layout=re.required();headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();id=re.required();isOpen=re.required();isAnimated=re.required();isBottomSheetModalActive=re.required();animationDuration=re.required();hasDefaultContentWrapperClass=re.required();hasBanner=re.required();close=vw();bottomSheet=Zq(L);constructor(){let n=h(Ce).nativeElement,e=!1;Ew(t=>{let a=this.isOpen(),l=this.isAnimated(),h=n.ownerDocument.defaultView,m=a&&!e;if(e=a,this.renderOpenClass.set(a&&(!l||!m)),!a||!l||!m||!h)return;let C=h.requestAnimationFrame(()=>{C=h.requestAnimationFrame(()=>this.renderOpenClass.set(!0))});t(()=>h.cancelAnimationFrame(C))})}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-side`]],viewQuery:function(e,t){e&1&&Ak(t.bottomSheet,L,5),e&2&&Mb()},inputs:{layout:[1,`layout`],headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],id:[1,`id`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],isBottomSheetModalActive:[1,`isBottomSheetModalActive`],animationDuration:[1,`animationDuration`],hasDefaultContentWrapperClass:[1,`hasDefaultContentWrapperClass`],hasBanner:[1,`hasBanner`]},outputs:{close:`close`},ngContentSelectors:Yn,decls:4,vars:1,consts:[[`contentTemplate`,``],[`bxSurface`,``,`data-bx-light-scope`,``,3,`bxSurfaceGlassiness`,`bxBorder`,`ngClass`,`id`,`--%NS%anim-duration`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`],[`bxSurface`,``,`data-bx-light-scope`,``,3,`bxSurfaceGlassiness`,`bxBorder`,`ngClass`,`id`],[1,`side-modal-inner-content-container`],[3,`header`,`closeLabel`,`titleId`,`showCloseButton`],[1,`side-modal-header`],[1,`side-modal-main-content-container`],[3,`ngTemplateOutlet`],[1,`side-modal-footer`],[3,`close`,`header`,`closeLabel`,`titleId`,`showCloseButton`],[4,`ngTemplateOutlet`],[`type`,`button`,1,`bx-modal-close`],[`type`,`button`,1,`bx-modal-close`,3,`click`],[`name`,`x`],[3,`close`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`]],template:function(e,t){e&1&&(xd(),Ra(0,ot,7,14,`div`,1)(1,at,1,9,`bx-modal-bottom-sheet`,2),fd(2,it,1,0,`ng-template`,null,0,uR)),e&2&&Na(t.isBottomSheetModalActive()?1:0)},dependencies:[CD,JD,Ua,L,iN,z,r_],styles:[`
.side-modal-content-wrapper[_ngcontent-%COMP%] {
  overscroll-behavior: contain;
  position: fixed;
  top: 0;
  height: var(--%NS%bx-modal-side-height, 100vh);
  z-index: 400;
}
@supports (height: 100dvh) {
  .side-modal-content-wrapper[_ngcontent-%COMP%] {
    height: var(--%NS%bx-modal-side-height, 100dvh);
  }
}
.side-modal-content-wrapper[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  border-radius: 0;
  padding: var(--%NS%bx-space-4, 1rem);
  gap: var(--%NS%bx-space-4, 1rem);
  transition: transform var(--%NS%anim-duration, 175ms) linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.side-modal-content-wrapper.left[_ngcontent-%COMP%] {
  left: 0;
}
.side-modal-content-wrapper.right[_ngcontent-%COMP%] {
  right: 0;
}
.side-modal-content-wrapper.side-modal-animate-in[_ngcontent-%COMP%] {
  transform: translateX(0) !important;
}
.side-modal-content-wrapper.side-modal-animate-out.left[_ngcontent-%COMP%] {
  transform: translateX(-100%);
}
.side-modal-content-wrapper.side-modal-animate-out.right[_ngcontent-%COMP%] {
  transform: translateX(100%);
}
.side-modal-content-wrapper.with-footer[_ngcontent-%COMP%] {
  justify-content: space-between;
}
.side-modal-content-wrapper[_ngcontent-%COMP%]   .side-modal-inner-content-container[_ngcontent-%COMP%] {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  min-height: 0;
}
@media (max-width: 768px) {
  .side-modal-content-wrapper[_ngcontent-%COMP%] {
    max-width: 90vw;
    max-width: 95dvw;
  }
}
.side-modal-default-style[_ngcontent-%COMP%] {
  background: var(--%NS%bx-modal-bg, var(--%NS%bx-bg-surface));
  color: var(--%NS%bx-modal-text, var(--%NS%bx-text-primary));
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
  max-width: 85vw;
  max-width: 85dvw;
}
.side-modal-main-content-container[_ngcontent-%COMP%] {
  flex-grow: 1;
  overflow-y: auto;
  min-height: 0;
  max-height: none;
}
.side-modal-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  min-inline-size: 0;
  width: 100%;
  padding-top: var(--%NS%bx-space-3, 0.75rem);
}
.side-modal-footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex-shrink: 0;
  width: 100%;
  padding-bottom: var(--%NS%bx-space-3, 0.75rem);
}
[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-environment-diffuse: 1;
  --%NS%bx-glass-environment-gain: var(--%NS%bx-panel-environment-gain, 4);
  --%NS%bx-glass-environment-spread: var(--%NS%bx-panel-environment-spread, 1.5);
  --%NS%bx-glass-contour-material: 0;
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-panel-material-opacity, clamp(0.52, 0.51 + 1.02 * var(--%NS%bx-glass-material-strength, 0.442) - 0.28 * var(--%NS%bx-glass-material-strength, 0.442) * var(--%NS%bx-glass-material-strength, 0.442), 1)), 0);
  --%NS%bx-glass-surface: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  --%NS%bx-glass-text: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-refraction-treatment: var(--%NS%bx-panel-refraction-treatment, frost);
  background: var(--%NS%bx-modal-bg, var(--%NS%bx-panel-bg, var(--%NS%bx-bg-surface)));
  color: var(--%NS%bx-modal-text, var(--%NS%bx-panel-text, var(--%NS%bx-text-primary)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  box-shadow: var(--%NS%bx-shadow-modal, 0 8px 20px rgba(0, 0, 0, 0.12));
}
@supports (corner-shape: superellipse(1.5)) {
  [data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
[data-bx-surface][_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  --%NS%bx-refraction-treatment: initial;
}
[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-panel-material-opacity, clamp(0.52, 0.51 + 1.02 * var(--%NS%bx-glass-material-strength, 0.442) - 0.28 * var(--%NS%bx-glass-material-strength, 0.442) * var(--%NS%bx-glass-material-strength, 0.442), 1)), var(--%NS%bx-modal-material-opacity, 0));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-modal-material-opacity, 0);
  box-shadow: var(--%NS%bx-glass-shadow), 0 0 0 100vmax var(--%NS%bx-modal-dimming-background, transparent);
}
.bx-modal-close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-panel-close-size, 2rem);
  block-size: var(--%NS%bx-panel-close-size, 2rem);
  padding: 0;
  border: none;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.bx-modal-close[_ngcontent-%COMP%]:hover {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-modal-close[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}`]})};var te=class o{glassiness=K(`off`);closeLabel=K(`Close dialog`);layout=K(`center`);animate=K(!0);hasBackdrop=K(!0);showCloseButton=K(!0);contentWrapper=K(!0);overrideFullHeight=K(!1);disableClose=K(!1);disableCloseOnBackdropClick=K(!1);disableCloseOnNavigation=K(!1);closeGuardOnlyOnCancel=K(!0);nestedOpacityFloors=K([.9,1]);update(n){n.glassiness!==void 0&&this.glassiness.set(n.glassiness),n.closeLabel!==void 0&&this.closeLabel.set(n.closeLabel),n.animate!==void 0&&this.animate.set(n.animate),n.hasBackdrop!==void 0&&this.hasBackdrop.set(n.hasBackdrop),n.disableCloseOnBackdropClick!==void 0&&this.disableCloseOnBackdropClick.set(n.disableCloseOnBackdropClick)}static ɵfac=function(e){return new(e||o)};static ɵprov=z$1({token:o,factory:o.ɵfac,providedIn:`root`})};var st=[`modalContainer`];var dt=[`contentTemplate`];var ct=[`dynamicContainer`];function mt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-backdrop`,6),xo(`click`,function(a){hl(e);let l=qo();return gl(l.onBackdropClick(a))}),$r()}if(o&2){let e=qo();zo(`isAnimated`,e.isAnimated())(`isOpen`,e.isOpen())}}function pt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-side`,7),xo(`close`,function(a){hl(e);let l=qo();return gl(l.close(a,void 0,!0))}),$r()}if(o&2){let e=qo(),t=gA(6);zo(`layout`,e.effectiveLayout())(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`isBottomSheetModalActive`,e.isBottomSheetModalActive())(`animationDuration`,e.animationDuration)(`hasDefaultContentWrapperClass`,e.hasDefaultContentWrapperClass())(`hasBanner`,e.hasBanner())}}function bt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-centered`,8),xo(`close`,function(a){hl(e);let l=qo();return gl(l.close(a,void 0,!0))})(`onBackdropClick`,function(a){hl(e);let l=qo();return gl(l.onBackdropClick(a))}),$r()}if(o&2){let e=qo(),t=gA(6);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`isBottomSheetModalActive`,e.isBottomSheetModalActive())(`animationDuration`,e.animationDuration)(`hasDefaultContentWrapperClass`,e.hasDefaultContentWrapperClass())(`hasBanner`,e.hasBanner())}}function ut(o,n){if(o&1&&(hr(0,`div`,9),ti(1,null,2),$r()),o&2){let e=qo();TA(e.config().contentStyles),zo(`ngClass`,e.config().contentClasses)}}var P=class o{i18n=h(yD,{optional:!0});elementRef=h(Ce);cdkTrapFocus=h(Aj,{self:!0});modalService=h(ke);modalGlobalSettingsService=h(te);scrollLockService=h(xE);windowDimensionsService=h(Yd);destroyRef=h(ge);document=h(G);bxA11yService=h(Uo);modalRef=h(A);hasBackdrop=B(()=>this.config().style.hasBackdrop);sideModalComponents=Zq(ne);centeredModalComponents=Zq(ee);headerTemplate=K(null);footerTemplate=K(null);isBottomSheetModalActive=K(!1);windowDimensions=this.windowDimensionsService.dimensions;id=B(()=>this.config().id??this.scrollLockId);dialogLabel=B(()=>zee(this.config().ariaLabel??this.config().header?.text??`Dialog`,this.i18n));dialogLabelledBy=B(()=>this.config().ariaLabelledBy||(!this.config().ariaLabel&&this.config().header?.text?`${this.id()}-title`:null));hasBanner=B(()=>{let n=this.config(),e=n.header,t=e?.text;return!!(t&&(XD(t)?!!t.key:t.length>0)||e?.icon||e?.loading||!n.disableClose&&n.style.showCloseButton!==!1&&!this.headerTemplate())});hasDefaultContentWrapperClass=B(()=>this.config().style.contentWrapper!==!1);materialOpacity=B(()=>{let n=this.nestingDepth(),e=this.modalGlobalSettingsService.nestedOpacityFloors();if(n<=0||e.length===0)return .52;let t=e[Math.min(n-1,e.length-1)],a=n===1?.9:1;return Number.isFinite(t)?Math.max(.52,Math.min(1,t)):a});modalContainer=Yq(`modalContainer`);contentTemplate=Yq(`contentTemplate`);dynamicContainer=Yq(`dynamicContainer`,{read:go});config=this.modalRef.config;animationDuration=175;isOpen=K(!0);effectiveLayout=K(`center`);isCentered=K(!1);isSide=K(!1);nestingDepth=K(0);isAnimated=B(()=>!this.bxA11yService.isReducedMotion()&&this.config().style.animate);componentRef;closeFunction;backdropClickSubject=new ye;backdropClick=this.backdropClickSubject.asObservable();layoutFocus;isCloseGuardPending=!1;scrollLockId=FX();_sortedBreakpoints=[];_currentVcr=null;constructor(){this.cdkTrapFocus.autoCapture=!0,this.initKeyboardSubscription(),Ge(()=>{let n=this.hasBackdrop();fe(()=>this.scrollLockService.disableScroll(this.scrollLockId,{containedOverlay:n,handleTouchInput:!0,mobileOnlyTouchPrevention:!0}))}),Ew(()=>{this.dynamicContainer(),this.effectiveLayout();let n=this.layoutFocus;n?.isConnected&&(this.layoutFocus=void 0,n.closest(`[inert]`)||n.focus({preventScroll:!0}))}),Ge(()=>{this.cdkTrapFocus.enabled=this.modalService.isTopmost(this.modalRef)}),Ge(()=>{let n=this.windowDimensions().width;this.handleLayout(n)}),Ge(()=>{let n=this.dynamicContainer();n&&this.componentRef&&(this._currentVcr=n,n.indexOf(this.componentRef.hostView)===-1&&n.insert(this.componentRef.hostView))})}ngOnInit(){this.initBreakpointCache()}ngAfterViewInit(){let n=this.windowDimensionsService.dimensions().width;this.handleLayout(n)}ngOnDestroy(){this.componentRef&&!this.componentRef.hostView.destroyed&&this.componentRef.destroy(),this.dynamicContainer()?.clear(),this.scrollLockService.enableScroll(this.scrollLockId),this.closeFunction=void 0,this.backdropClickSubject.complete()}setHeaderTemplate(n){this.headerTemplate.set(n)}setFooterTemplate(n){this.footerTemplate.set(n)}close(n=`cancel`,e=void 0,t=!1,a=!1){if(!this.isOpen()||this.isCloseGuardPending&&!a)return;if(a){this.handleClose(n,e);return}if(this.config().disableClose===!0&&t){this.resetBottomSheetModalLayout();return}let l=this.config().closeGuardOnlyOnCancel!==!0||n!==`confirm`,h=this.config().closeGuard;if(l&&h){this.isCloseGuardPending=!0;try{let m=h.canClose(this.modalService),C=m instanceof oe?m:m instanceof Promise?_o(m):Hi(m);this.isBottomSheetModalActive()&&this.resetBottomSheetModalLayout(),C.pipe(vs(1),Ld(this.destroyRef),xv(()=>{this.isCloseGuardPending=!1})).subscribe(Oe=>{Oe&&(!t||!this.config().disableClose)&&this.handleClose(n,e)})}catch(m){throw this.isCloseGuardPending=!1,m}return}this.handleClose(n,e)}onBackdropClick(n){n.preventDefault(),n.stopPropagation(),this.isOpen()&&(this.backdropClickSubject.next(n),this.config().style?.hasBackdrop&&this.config().disableCloseOnBackdropClick!==!0&&this.close(`cancel`,void 0,!0))}initKeyboardSubscription(){Ni(this.document,`keydown`).pipe(So(n=>n.key===`Escape`&&!n.defaultPrevented),Ld(this.destroyRef)).subscribe(n=>{this.modalService.isTopmost(this.modalRef)&&(n.preventDefault(),this.close(`cancel`,void 0,!0))})}initBreakpointCache(){let n=this.config().style?.breakpoints;if(n&&Object.keys(n).length>0){let e=this.windowDimensionsService.breakpoints;this._sortedBreakpoints=Object.keys(n).map(t=>({width:e[t],layout:n[t]??this.config().style.layout??`center`})).sort((t,a)=>t.width-a.width)}}async handleClose(n,e){if(!this.isOpen())return;this.isOpen.set(!1),this.setBottomSheetModalFinishedState(!0);let t={data:e,state:n};this.closeFunction&&this.closeFunction(t)}handleLayout(n){if(!this.isOpen())return;let e=this.config().style.layout;for(let C of this._sortedBreakpoints)if(n<=C.width){e=C.layout;break}let t=e===`left`||e===`right`,a=e===`bottom-sheet`,l=this.isBottomSheetModalActive(),h=this.isSide()!==t||l!==a,m=this.document.activeElement;if(h&&this.document.defaultView&&m instanceof HTMLElement&&this.elementRef.nativeElement.contains(m)&&(this.layoutFocus=m),h&&this._currentVcr&&this.componentRef){let C=this._currentVcr.indexOf(this.componentRef.hostView);C!==-1&&this._currentVcr.detach(C)}this.effectiveLayout.set(e),this.isSide.set(t),this.isCentered.set(e===`center`||e===`bottom-sheet`),a&&!l?this.isBottomSheetModalActive.set(!0):!a&&l&&this.isBottomSheetModalActive.set(!1)}getBottomSheetModal(){return this.sideModalComponents()[0]?.bottomSheet()[0]??this.centeredModalComponents()[0]?.bottomSheet()[0]}resetBottomSheetModalLayout(){let n=this.getBottomSheetModal();n&&n.currentTranslateY.set(0)}setBottomSheetModalFinishedState(n){let e=this.getBottomSheetModal();e&&e.isSwipingVerticallyFinished.set(n)}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal`]],viewQuery:function(e,t){e&1&&Ak(t.sideModalComponents,ne,5)(t.centeredModalComponents,ee,5)(t.modalContainer,st,5)(t.contentTemplate,dt,5)(t.dynamicContainer,ct,5,go),e&2&&Mb(5)},hostAttrs:[`role`,`dialog`,`aria-modal`,`true`,`tabindex`,`-1`],hostVars:10,hostBindings:function(e,t){e&2&&(xr(`data-bx-modal-task`,t.id())(`aria-label`,t.dialogLabelledBy()?null:t.dialogLabel())(`aria-labelledby`,t.dialogLabelledBy())(`aria-describedby`,t.config().ariaDescribedBy||null),zn$1(`--%NS%bx-modal-material-opacity`,t.materialOpacity()),eo(`has-backdrop`,t.config().style.hasBackdrop)(`is-nested`,t.nestingDepth()>0))},features:[w1([Aj])],decls:7,vars:2,consts:[[`modalContainer`,``],[`contentTemplate`,``],[`dynamicContainer`,``],[3,`isAnimated`,`isOpen`],[3,`layout`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`click`,`isAnimated`,`isOpen`],[3,`close`,`layout`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`close`,`onBackdropClick`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[1,`modal-content`,3,`ngClass`]],template:function(e,t){if(e&1&&(Ra(0,mt,1,2,`bx-modal-backdrop`,3),_b(1,null,0),Ra(3,pt,1,12,`bx-modal-side`,4)(4,bt,1,11,`bx-modal-centered`,5),vd(),fd(5,ut,3,3,`ng-template`,null,1,uR)),e&2){let a;Na(t.config().style.hasBackdrop&&(t.isSide()||t.isBottomSheetModalActive())?0:-1),cd(3),Na((a=!0)===t.isSide()?3:a===t.isCentered()?4:-1)}},dependencies:[iN,ee,ne,Z],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-modal-dimming-background: transparent;
  --%NS%bx-modal-backdrop-fill: transparent;
  --%NS%bx-modal-backdrop-default-blur: 0px;
  --%NS%bx-modal-backdrop-tone: var(--%NS%bx-modal-backdrop-background, rgb(0 0 0 / 32%));
  position: fixed;
  inset: 0;
  z-index: 400;
  pointer-events: none;
}
[popover][_nghost-%COMP%] {
  margin: 0;
  padding: 0;
  border: 0;
  inline-size: 100%;
  block-size: 100%;
  max-inline-size: none;
  max-block-size: none;
  background: transparent;
  color: inherit;
  overflow: visible;
}
.has-backdrop[_nghost-%COMP%] {
  --%NS%bx-modal-dimming-background: var(--%NS%bx-modal-backdrop-tone);
}
.has-backdrop.is-nested[_nghost-%COMP%] {
  --%NS%bx-modal-dimming-background: transparent;
  --%NS%bx-modal-backdrop-fill: var(--%NS%bx-modal-backdrop-tone);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  [_nghost-%COMP%] {
    --%NS%bx-modal-backdrop-tone: var(--%NS%bx-modal-backdrop-background, rgb(0 0 0 / 50%));
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  [_nghost-%COMP%] {
    --%NS%bx-modal-backdrop-tone: rgb(0 0 0 / 60%);
  }
  .has-backdrop[_nghost-%COMP%] {
    --%NS%bx-modal-dimming-background: transparent;
    --%NS%bx-modal-backdrop-fill: var(--%NS%bx-modal-backdrop-tone);
  }
}
[data-bx-reduced-transparency=true][_nghost-%COMP%], [data-bx-reduced-transparency=true]   [_nghost-%COMP%] {
  --%NS%bx-modal-backdrop-tone: rgb(0 0 0 / 60%);
  --%NS%bx-modal-dimming-background: transparent;
  --%NS%bx-modal-backdrop-fill: var(--%NS%bx-modal-backdrop-tone);
}
[_nghost-%COMP%]    > bx-modal-backdrop[_ngcontent-%COMP%], 
[_nghost-%COMP%]    > bx-modal-centered[_ngcontent-%COMP%], 
[_nghost-%COMP%]    > bx-modal-side[_ngcontent-%COMP%] {
  pointer-events: auto;
}
.modal-content[_ngcontent-%COMP%] {
  display: flex;
  flex: 1 1 auto;
  min-inline-size: 0;
  min-block-size: 0;
  inline-size: 100%;
}`],changeDetection:1})};var Ne=new M(`MODAL_DATA`);var ke=class o{destroyRef=h(ge);router=h(gt);injector=h(de);applicationRef=h(vo);environmentInjector=h(ft);rendererFactory2=h(Et);document=h(G);modalGlobalSettingsService=h(te);renderer;isolatedElements=/* @__PURE__ */ new Map;modals=K(/* @__PURE__ */ new Set);isolationObserver;constructor(){this.renderer=this.rendererFactory2.createRenderer(null,null),this.createSubscriptions(),this.destroyRef.onDestroy(()=>{this.isolationObserver?.disconnect();for(let[n,e]of this.isolatedElements)this.restoreIsolatedElement(n,e);this.isolatedElements.clear()})}open(n,e){let t=this.document.activeElement,l=new A(new J(this.resolveConfig(e)),n,this),h=de.create({providers:[{provide:Ne,useValue:e?.data},{provide:A,useValue:l}],parent:this.injector}),m=Id(P,{environmentInjector:this.environmentInjector,elementInjector:h}),C=m.location.nativeElement,Oe=this.document.defaultView&&t instanceof HTMLElement?ig(t,C):void 0;l.attachContainer(m),m.onDestroy(()=>{Oe?.(),this.applicationRef.detachView(m.hostView),m.location.nativeElement.remove()});try{this.applicationRef.attachView(m.hostView),this.document.body.appendChild(C),typeof C.showPopover==`function`&&(C.popover=`manual`,C.showPopover()),this.modals.update(kn=>new Set(kn).add(l)),this.syncNestingDepth();let Te=de.create({providers:[{provide:P,useValue:m.instance}],parent:m.injector}),oe=Id(n,{environmentInjector:this.environmentInjector,elementInjector:Te}),de$1=oe.location.nativeElement;return l.attachContent(oe),this.renderer.setStyle(de$1,`height`,`97%`),this.renderer.setStyle(de$1,`width`,`100%`),this.renderer.setStyle(de$1,`display`,`flex`),this.renderer.setStyle(de$1,`flex-grow`,`1`),l.open(),m.instance.isOpen()&&this.isIModal(oe.instance)&&(oe.instance.modal=l,oe.instance.onModalInit()),l}catch(Te){throw m.hostView.destroyed||m.destroy(),this.unregister(l),Te}}close(n){n.close()}unregister(n){this.modals.update(e=>{let t=new Set(e);return t.delete(n),t}),this.syncNestingDepth()}closeAll(n=!1){this.modals().forEach(e=>{(e.config().disableCloseOnNavigation!==!0||!n)&&e.close(`cancel`,void 0,!0)})}find(n){for(let e of this.modals())if(e.componentType===n)return!0;return!1}modalsCount(){return this.modals().size}isTopmost(n){return[...this.modals()].at(-1)===n}restoreTaskFocus(){if(!this.document.defaultView)return;let n=[...this.modals()].at(-1)?.modalContainerElement,e=this.document.activeElement;if(!n||e instanceof Node&&n.contains(e))return;let t=e instanceof HTMLElement?e.closest(`[data-bx-overlay-modal-owner]`)?.dataset.bxOverlayModalOwner:void 0;if(t&&t===n.dataset.bxModalTask)return;(n.querySelector(`button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]`)??n).focus({preventScroll:!0})}syncNestingDepth(){for(let[e,t]of[...this.modals()].entries())t.setNestingDepth(e);this.syncAccessibilityIsolation();let n=this.document.defaultView;this.modals().size&&n&&!this.isolationObserver?(this.isolationObserver=new n.MutationObserver(()=>this.syncAccessibilityIsolation()),this.isolationObserver.observe(this.document.body,{childList:!0,subtree:!0})):this.modals().size||(this.isolationObserver?.disconnect(),this.isolationObserver=void 0)}syncAccessibilityIsolation(){if(!this.document.defaultView)return;let n=[...this.modals()].at(-1)?.modalContainerElement,e=/* @__PURE__ */ new Set,t=a=>{for(let l of Array.from(a.children)){if(!(l instanceof HTMLElement)||l===n)continue;let h=n?.dataset.bxModalTask,m=h&&(l.dataset.bxOverlayModalOwner===h||Array.from(l.querySelectorAll(`[data-bx-overlay-modal-owner]`)).some(C=>C.dataset.bxOverlayModalOwner===h));l.classList.contains(`cdk-overlay-container`)?t(l):m||e.add(l)}};n&&t(this.document.body);for(let[a,l]of this.isolatedElements)e.has(a)||(this.restoreIsolatedElement(a,l),this.isolatedElements.delete(a));for(let a of e)this.isolatedElements.has(a)||this.isolatedElements.set(a,{inert:a.inert,ariaHidden:a.getAttribute(`aria-hidden`)}),a.inert=!0,a.setAttribute(`aria-hidden`,`true`)}restoreIsolatedElement(n,e){n.inert=e.inert,e.ariaHidden===null?n.removeAttribute(`aria-hidden`):n.setAttribute(`aria-hidden`,e.ariaHidden)}createSubscriptions(){this.router.events.pipe(So(n=>n instanceof tt$1),ys(1),Ld()).subscribe(()=>{this.modalsCount()>0&&this.closeAll(!0)})}isIModal(n){return typeof n==`object`&&n!==null&&`onModalInit`in n&&typeof n.onModalInit==`function`}resolveConfig(n){let e=n?.style?.animate??this.modalGlobalSettingsService.animate(),t={glassiness:n?.style?.glassiness??this.modalGlobalSettingsService.glassiness(),border:n?.style?.border,layout:n?.style?.layout??this.modalGlobalSettingsService.layout(),animate:e,hasBackdrop:n?.style?.hasBackdrop??this.modalGlobalSettingsService.hasBackdrop(),showCloseButton:n?.style?.showCloseButton??this.modalGlobalSettingsService.showCloseButton(),contentWrapper:n?.style?.contentWrapper??this.modalGlobalSettingsService.contentWrapper(),overrideFullHeight:n?.style?.overrideFullHeight??this.modalGlobalSettingsService.overrideFullHeight(),breakpoints:n?.style?.breakpoints,mobileConfig:n?.style?.mobileConfig,wrapperClasses:n?.style?.wrapperClasses,wrapperStyles:n?.style?.wrapperStyles,closeDelay:n?.style?.closeDelay};return s(r({},n),{closeLabel:n?.closeLabel??this.modalGlobalSettingsService.closeLabel(),disableClose:n?.disableClose??this.modalGlobalSettingsService.disableClose(),disableCloseOnBackdropClick:n?.disableCloseOnBackdropClick??this.modalGlobalSettingsService.disableCloseOnBackdropClick(),disableCloseOnNavigation:n?.disableCloseOnNavigation??this.modalGlobalSettingsService.disableCloseOnNavigation(),closeGuardOnlyOnCancel:n?.closeGuardOnlyOnCancel??this.modalGlobalSettingsService.closeGuardOnlyOnCancel(),style:t})}static ɵfac=function(e){return new(e||o)};static ɵprov=z$1({token:o,factory:o.ɵfac,providedIn:`root`})};var xn=class o{modalRef=h(A);injectedData=h(Ne);modal=this.modalRef;data=this.injectedData;onModalInit(){}close(n){this.modal?.close(`cancel`,n)}static ɵfac=function(e){return new(e||o)};static ɵprov=z$1({token:o,factory:o.ɵfac})};var Sn=class o{templateRef=h(Ht);modalCore=h(P,{optional:!0});constructor(){this.modalCore?this.modalCore.setFooterTemplate(this.templateRef):console.warn(`[ModalFooter] Directive used outside of a ModalComponent.`)}static ɵfac=function(e){return new(e||o)};static ɵdir=ue({type:o,selectors:[[``,`appModalFooter`,``]]})};var De=class{};var Mn=class extends De{constructor(e,t){super();this.component=e;this.config=t}component;config;canClose(e){return e.open(this.component,this.config).afterClosed().pipe(_t(a=>a.state===`confirm`))}};var _n=class o{templateRef=h(Ht);modalCore=h(P,{optional:!0});constructor(){this.modalCore?this.modalCore.setHeaderTemplate(this.templateRef):console.warn(`[ModalHeader] Directive used outside of a ModalComponent.`)}static ɵfac=function(e){return new(e||o)};static ɵdir=ue({type:o,selectors:[[``,`appModalHeader`,``]]})};export{Sn as a,ee as c,xn as d,z as f,Mn as i,ke as l,J as n,Z as o,L as r,_n as s,A as t,ne as u};