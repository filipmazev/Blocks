import{$ as ri,N as ai,Y as oi,b as Ol,d as Fl,et as rt$1,f as Hl,i as $t,pt as yt$1}from"./chunk-C_aPgau2.js";import{$o as zt,Di as hd,Do as vw,Fn as X$1,Gn as Y$1,Hn as Xk,Ho as ye,I as Ew,Io as xo,Ir as cn,Jt as RA,Ko as ys,Kr as de,L as FX,La as r_,Li as ig,Ln as XA,Lo as xr,Lt as Oa,Mr as cd,Na as qk,Ni as iN,No as xE,O as Ct,Oi as hl,Oo as w1,Pa as qo,Po as xd,Qn as ZA,Qo as zo,Qt as Re,Rn as XD,Ro as xv,S as Ce,Sa as pE,So as vd,St as Mb,Ti as h,To as vs,Vo as yd,X as H,Xn as Yk,Xo as zee,Yi as ko,Yo as zA,Zn as Yq,Zo as zn$1,Zt as Ra,_n as Ua,an as Sk,ar as Zk,bi as go,bt as M,c as $e,cn as TA,d as $r,da as mt$1,di as fe,do as uR,dr as _o,et as Hi,ft as Jt,g as B$1,gi as ge,h as Ak,hi as gd,io as ti,it as Id,jt as Ni,ki as hr,kt as Na,lr as _b,m as Aj,mo as ue,mt as KA,on as So,oo as to,ot as JD,pi as gA,pt as Ju,qn as Yd,rt as Ib,sn as St$1,sr as Zq,ti as eo,to as tR,tt as Ho,ui as fd,ut as Jn$1,v as CD,va as oe,wo as vo,wt as Mk,xn as Uo,yi as gl,yt as Ld,za as re,zo as yD}from"./chunk-D30htLlX.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function Pn(o,n){if(o&1&&Oa(0,`bx-loading-spinner`,7),o&2){let e=qo(4),t=XA(1);zo(`size`,e.iconSize())(`label`,t.loadingLabel??`Loading`)}}function Vn(o,n){if(o&1&&Oa(0,`bx-icon`,8),o&2){let e=qo().$implicit,t=qo(3);zo(`name`,e.name)(`contentTemplate`,e.template)(`size`,t.iconSize())(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function Wn(o,n){if(o&1&&Ra(0,Pn,1,2,`bx-loading-spinner`,7)(1,Vn,1,6,`bx-icon`,8),o&2){let e=n.$implicit;Na(e===`loading`?0:e?1:-1)}}function jn(o,n){if(o&1&&(hr(0,`span`,5)(1,`bx-visual-transition`,6),fd(2,Wn,2,1,`ng-template`),$r()()),o&2){let e=qo(2),t=XA(1);zn$1(`min-inline-size`,e.iconSize(),`px`)(`min-block-size`,e.iconSize(),`px`),cd(),zo(`value`,t.loading?`loading`:t.icon)}}function zn(o,n){if(o&1&&(hr(0,`div`,1),Ra(1,jn,3,5,`span`,3),hr(2,`span`,4),zA(3),$r()()),o&2){let e=qo(),t=XA(1);cd(),Na(t.icon||t.loading!==void 0?1:-1),cd(),zo(`id`,e.titleId()),cd(),qk(e.resolvedText())}}function Fn(o,n){if(o&1){let e=Ib();hr(0,`button`,9),xo(`click`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),Oa(1,`bx-icon`,10),$r()}if(o&2){let e=qo();xr(`aria-label`,e.resolvedCloseLabel())}}var z=class o{i18n=h(yD,{optional:!0});resolvedCloseLabel=B$1(()=>zee(this.closeLabel(),this.i18n));resolvedText=B$1(()=>zee(this.header()?.text,this.i18n));iconSize=B$1(()=>{let n=Number(this.header()?.icon?.size??24);return Number.isFinite(n)&&n>0?n:24});header=re.required();closeLabel=re(`Close dialog`);titleId=re(``);showCloseButton=re.required();close=vw();static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-banner`]],inputs:{header:[1,`header`],closeLabel:[1,`closeLabel`],titleId:[1,`titleId`],showCloseButton:[1,`showCloseButton`]},outputs:{close:`close`},decls:4,vars:3,consts:[[1,`modal-top-banner-container`],[1,`modal-top-banner-title-container`],[`type`,`button`,1,`bx-modal-close`],[1,`modal-icon-area`,3,`min-inline-size`,`min-block-size`],[`aria-live`,`polite`,`aria-atomic`,`true`,3,`id`],[1,`modal-icon-area`],[3,`value`],[3,`size`,`label`],[3,`name`,`contentTemplate`,`size`,`color`,`bgColor`,`strokeWidth`],[`type`,`button`,1,`bx-modal-close`,3,`click`],[`name`,`x`]],template:function(e,t){if(e&1&&(hr(0,`div`,0),Xk(1),Ra(2,zn,4,3,`div`,1),Ra(3,Fn,2,1,`button`,2),$r()),e&2){cd();let a=KA(t.header());cd(),Na(a?2:-1),cd(),Na(t.showCloseButton()?3:-1)}},dependencies:[r_,$t,Ju],styles:[`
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
}`]})};var ve=class{layout;breakpoints;animate;hasBackdrop;closeDelay;showCloseButton;mobileConfig;contentWrapper;wrapperClasses;wrapperStyles;overrideFullHeight;border;constructor(n){this.layout=n?.layout??`center`,this.breakpoints=n?.breakpoints,this.animate=n?.animate??!0,this.hasBackdrop=n?.hasBackdrop??!0,this.closeDelay=n?.closeDelay,this.showCloseButton=n?.showCloseButton??!0,this.mobileConfig=n?.mobileConfig??{},this.contentWrapper=n?.contentWrapper??!0,this.wrapperClasses=n?.wrapperClasses??``,this.wrapperStyles=n?.wrapperStyles??``,this.overrideFullHeight=n?.overrideFullHeight??!1,this.border=n?.border?r({},n.border):void 0}};var Y=class{open;afterClose;closeGuard;closeGuardOnlyOnCancel;disableClose;disableCloseOnBackdropClick;disableCloseOnNavigation;data;style;header;contentClasses;contentStyles;id;closeLabel;ariaLabel;ariaLabelledBy;ariaDescribedBy;constructor(n){this.open=n?.open??!0,this.afterClose=n?.afterClose,this.closeGuard=n?.closeGuard,this.closeGuardOnlyOnCancel=n?.closeGuardOnlyOnCancel??!0,this.disableClose=n?.disableClose??!1,this.disableCloseOnBackdropClick=n?.disableCloseOnBackdropClick??!1,this.disableCloseOnNavigation=n?.disableCloseOnNavigation??!1,this.data=n?.data??null,this.style=new ve(n?.style),this.header=n?.header,this.contentClasses=n?.contentClasses??``,this.contentStyles=n?.contentStyles??``,this.id=n?.id,this.closeLabel=n?.closeLabel??`Close dialog`,this.ariaLabel=n?.ariaLabel,this.ariaLabelledBy=n?.ariaLabelledBy,this.ariaDescribedBy=n?.ariaDescribedBy}};var B=class{constructor(n,e,t){this.componentType=e;this.modalService=t;this.configuration=X$1(n),this.config=this.configuration.asReadonly()}componentType;modalService;configuration;modalState=new cn(`opening`);backdropClickSubject=new ye;afterCloseSubject=new ye;subscriptions=new Re;config;contentRef;containerRef;closeTimeout;closeRender;get componentRef(){return this.contentRef}get modalContainerRef(){return this.containerRef}get modalContainerElement(){return this.containerRef?.location.nativeElement}setNestingDepth(n){this.containerRef?.instance.nestingDepth.set(n)}patch(n){this.modalState.value===`closing`||this.modalState.value===`closed`||this.configuration.update(e=>new Y(s(r({},e),{closeLabel:n.closeLabel??e.closeLabel,header:n.header===null?void 0:n.header===void 0?e.header:this.patchHeader(e.header,n.header),disableClose:n.disableClose??e.disableClose,disableCloseOnBackdropClick:n.disableCloseOnBackdropClick??e.disableCloseOnBackdropClick,disableCloseOnNavigation:n.disableCloseOnNavigation??e.disableCloseOnNavigation,closeGuardOnlyOnCancel:n.closeGuardOnlyOnCancel??e.closeGuardOnlyOnCancel,contentClasses:n.contentClasses===void 0?e.contentClasses:n.contentClasses??``,contentStyles:n.contentStyles===void 0?e.contentStyles:n.contentStyles??``,style:s(r({},e.style),{border:n.style?.border===void 0?e.style.border:n.style.border===null?void 0:r(r({},e.style.border),n.style.border),showCloseButton:n.style?.showCloseButton??e.style.showCloseButton,wrapperClasses:n.style?.wrapperClasses===void 0?e.style.wrapperClasses:n.style.wrapperClasses??``,wrapperStyles:n.style?.wrapperStyles===void 0?e.style.wrapperStyles:n.style.wrapperStyles??``})})))}backdropClick(){return this.backdropClickSubject.asObservable()}modalState$(){return this.modalState.asObservable()}afterClosed(){return this.afterCloseSubject.asObservable()}attachContainer(n){this.containerRef=n,n.instance.closeFunction=e=>this.handleClose(e),this.subscriptions.add(n.instance.backdropClick.subscribe(e=>this.backdropClickSubject.next(e))),n.onDestroy(()=>this.finishClose({state:`cancel`,data:void 0}))}attachContent(n){this.contentRef=n,this.containerRef&&(this.containerRef.instance.componentRef=n)}open(){this.modalState.value===`opening`&&this.modalState.next(`open`)}close(n=`cancel`,e=void 0,t=!1){this.modalState.value===`closing`||this.modalState.value===`closed`||this.containerRef?.instance.close(n,e,!1,t)}patchHeader(n,e){let t=e.icon;return{text:e.text===void 0?n?.text??``:e.text??``,loading:e.loading??n?.loading,loadingLabel:e.loadingLabel??n?.loadingLabel,icon:t===null?void 0:t===void 0?n?.icon:{name:t.name??n?.icon?.name??`info`,size:t.size??n?.icon?.size,color:t.color??n?.icon?.color,bgColor:t.bgColor??n?.icon?.bgColor,strokeWidth:t.strokeWidth??n?.icon?.strokeWidth}}}handleClose(n){if(this.modalState.value===`closing`||this.modalState.value===`closed`)return;this.modalState.next(`closing`);let e=this.containerRef?.instance.isAnimated()?this.containerRef.instance.animationDuration:0,t=this.containerRef;if(e&&t){this.closeRender=Jt({read:()=>{t.instance.whenPresentationClosed().then(()=>this.finishClose(n))}},{injector:t.injector});return}this.closeTimeout=setTimeout(()=>this.finishClose(n),e)}finishClose(n){if(this.modalState.value===`closed`)return;clearTimeout(this.closeTimeout),this.closeRender?.destroy(),this.subscriptions.unsubscribe(),this.modalState.next(`closed`);let e=this.containerRef;this.containerRef=void 0,this.contentRef=void 0;try{this.config().afterClose?.()}finally{this.modalService.unregister(this),e&&!e.hostView.destroyed&&e.destroy(),this.modalService.restoreTaskFocus(),this.afterCloseSubject.next(n),this.afterCloseSubject.complete(),this.backdropClickSubject.complete(),this.modalState.complete()}}};var $=class o{i18n=h(yD,{optional:!0});resolvedLabel=B$1(()=>zee(this.label(),this.i18n));label=re(`Close dialog`);tabIndex=re(0);isAnimated=re(!1);isOpen=re(!1);click=vw();static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-backdrop`]],inputs:{label:[1,`label`],tabIndex:[1,`tabIndex`],isAnimated:[1,`isAnimated`],isOpen:[1,`isOpen`]},outputs:{click:`click`},decls:1,vars:6,consts:[[`type`,`button`,1,`modal-backdrop`,3,`click`,`tabIndex`]],template:function(e,t){e&1&&(hd(0,`button`,0),Mk(`click`,function(r){return t.click.emit(r)}),gd()),e&2&&(eo(`backdrop-fade-in`,t.isAnimated()&&t.isOpen())(`backdrop-fade-out`,t.isAnimated()&&!t.isOpen()),Sk(`tabIndex`,t.tabIndex()),xr(`aria-label`,t.resolvedLabel()))},styles:[`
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
  opacity: calc(1 - var(--%NS%bx-drawer-dismiss-progress, 0));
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
}`]})};var Hn=[`*`];var Gn=()=>[];function qn(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-banner`,9),xo(`close`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo();zo(`header`,e.config()?.header)(`titleId`,(e.id()??``)+`-title`)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`showCloseButton`,e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)}}function Un(o,n){o&1&&ti(0)}function Qn(o,n){if(o&1&&(hr(0,`div`,5),fd(1,Un,1,0,`ng-container`,10),$r()),o&2){let e=qo();cd(),zo(`ngTemplateOutlet`,e.headerTemplate())}}function Kn(o,n){o&1&&ti(0)}function Yn(o,n){if(o&1&&(hr(0,`div`,8),fd(1,Kn,1,0,`ng-container`,10),$r()),o&2){let e=qo();cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function $n(o,n){o&1&&yd(0)}var R=class o{drawer=Yq(Fl);isSheetOpen=B$1(()=>this.isOpen()&&!this.isSwipingVerticallyFinished());isDismissible=B$1(()=>this.config()?.disableClose!==!0);resolvedMaxHeight=B$1(()=>{let n=this.config()?.style?.mobileConfig?.customHeight;return n!==void 0&&Number.isFinite(n)?`${Math.max(0,n)}px`:this.config()?.style?.mobileConfig?.size===`full`?`100dvh`:`92dvh`});resolvedGestureConfig=B$1(()=>{let n=this.config()?.style?.mobileConfig,e=n?.downSwipeLimit;return r(r({},e!==void 0&&e>0?{dismissalThreshold:1/e}:{}),n?.gestureConfig)});sheetStyles=B$1(()=>`--bx-drawer-body-padding: 0; --bx-drawer-footer-border-color: transparent; ${this.config()?.style?.wrapperStyles??``}`);currentTranslateY=X$1(0);isSwipingVerticallyFinished=X$1(!1);id=re.required();headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();isOpen=re.required();isAnimated=re.required();hasBanner=re.required();animationDuration=re.required();close=vw();whenClosed(){return this.drawer()?.whenClosed()??Promise.resolve()}onCloseRequest(){this.isDismissible()&&this.close.emit(`cancel`)}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-bottom-sheet`]],viewQuery:function(e,t){e&1&&Ak(t.drawer,Fl,5),e&2&&Mb()},inputs:{id:[1,`id`],headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],hasBanner:[1,`hasBanner`],animationDuration:[1,`animationDuration`]},outputs:{close:`close`},ngContentSelectors:Hn,decls:10,vars:30,consts:[[`contentTemplate`,``],[`ariaLabel`,``,3,`offsetChange`,`closeRequest`,`borderConfig`,`embedded`,`modal`,`autoClose`,`open`,`dismissible`,`showBackdrop`,`showCloseButton`,`closeLabel`,`showHandle`,`headerVisible`,`stickyFooter`,`maxHeight`,`size`,`detents`,`initialDetent`,`minDetent`,`expandable`,`handleAction`,`gestureConfig`,`animationDuration`,`surfaceId`,`panelClass`,`panelStyle`,`offset`],[1,`bottom-sheet-modal-inner-content-container`],[1,`bottom-sheet-modal-top-group`],[3,`header`,`titleId`,`closeLabel`,`showCloseButton`],[1,`bottom-sheet-modal-header`],[1,`bottom-sheet-modal-main-content-container`],[3,`ngTemplateOutlet`],[`bxDrawerFooter`,``,1,`bottom-sheet-modal-footer`],[3,`close`,`header`,`titleId`,`closeLabel`,`showCloseButton`],[4,`ngTemplateOutlet`]],template:function(e,t){if(e&1){let a=Ib();xd(),hr(0,`bx-bottom-drawer`,1),Zk(`offsetChange`,function(M){return hl(a),ZA(t.currentTranslateY,M)||(t.currentTranslateY=M),gl(M)}),xo(`closeRequest`,function(){return t.onCloseRequest()}),hr(1,`div`,2)(2,`div`,3),Ra(3,qn,1,4,`bx-modal-banner`,4),Ra(4,Qn,2,1,`div`,5),hr(5,`div`,6),ti(6,7),$r()()(),Ra(7,Yn,2,1,`div`,8),$r(),fd(8,$n,1,0,`ng-template`,null,0,uR)}if(e&2){let a=gA(9);zo(`borderConfig`,t.config()?.style?.border??void 0)(`embedded`,!0)(`modal`,!1)(`autoClose`,!1)(`open`,t.isSheetOpen())(`dismissible`,t.isDismissible())(`showBackdrop`,!1)(`showCloseButton`,!1)(`closeLabel`,t.config()?.closeLabel??`Close dialog`)(`showHandle`,!0)(`headerVisible`,!1)(`stickyFooter`,!0)(`maxHeight`,t.resolvedMaxHeight())(`size`,t.config()?.style?.mobileConfig?.size??`auto`)(`detents`,t.config()?.style?.mobileConfig?.detents??tR(29,Gn))(`initialDetent`,t.config()?.style?.mobileConfig?.initialDetent)(`minDetent`,t.config()?.style?.mobileConfig?.minDetent??0)(`expandable`,t.config()?.style?.mobileConfig?.expandable??!0)(`handleAction`,t.config()?.style?.mobileConfig?.handleAction??`close`)(`gestureConfig`,t.resolvedGestureConfig())(`animationDuration`,t.isAnimated()?t.animationDuration():0)(`surfaceId`,t.id()??``)(`panelClass`,t.config()?.style?.wrapperClasses??``)(`panelStyle`,t.sheetStyles()),Yk(`offset`,t.currentTranslateY),cd(3),Na(t.hasBanner()?3:-1),cd(),Na(t.headerTemplate()?4:-1),cd(2),zo(`ngTemplateOutlet`,t.bodyTemplate()??a),cd(),Na(t.footerTemplate()?7:-1)}},dependencies:[Fl,Ua,z],styles:[`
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
}`]})};var Xn=[`frame`];var Zn=[`*`];function Jn(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-backdrop`,14),xo(`click`,function(a){hl(e);let r=qo(2);return gl(r.onBackdropClick.emit(a))}),$r()}if(o&2){let e=qo(2);zo(`isAnimated`,e.isAnimated())(`isOpen`,e.isOpen())}}function et(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-banner`,15),xo(`close`,function(){hl(e);let a=qo(2);return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(2);zo(`header`,e.config()?.header)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`titleId`,(e.id()??``)+`-title`)(`showCloseButton`,e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)}}function nt(o,n){o&1&&ti(0)}function tt(o,n){if(o&1){let e=Ib();hr(0,`button`,18),xo(`click`,function(){hl(e);let a=qo(3);return gl(a.close.emit(`cancel`))}),Oa(1,`bx-icon`,19),$r()}if(o&2){let e=qo(3);xr(`aria-label`,e.resolvedCloseLabel())}}function ot(o,n){if(o&1&&(hr(0,`div`,10),fd(1,nt,1,0,`ng-container`,16),Ra(2,tt,2,1,`button`,17),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.headerTemplate()),cd(),Na(!e.hasBanner()&&e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1?2:-1)}}function at(o,n){o&1&&ti(0)}function it(o,n){if(o&1&&(hr(0,`div`,13),fd(1,at,1,0,`ng-container`,16),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function lt(o,n){if(o&1&&(hr(0,`div`,2),Ra(1,Jn,1,2,`bx-modal-backdrop`,4),hr(2,`div`,5)(3,`div`,6,1)(5,`div`,7)(6,`div`)(7,`div`,8),Ra(8,et,1,4,`bx-modal-banner`,9),Ra(9,ot,3,2,`div`,10),hr(10,`div`,11),ti(11,12),$r()(),Ra(12,it,2,1,`div`,13),$r()()()()()),o&2){let e=qo(),t=gA(3);zo(`id`,e.id()??``),cd(),Na(e.config()?.style?.hasBackdrop?1:-1),cd(2),zn$1(`--%NS%bx-modal-duration`,e.isAnimated()?e.animationDuration():0,`ms`)(`border-radius`,e.frameRadius())(`corner-shape`,e.config()?.style?.border?.radius===`none`||e.config()?.style?.border?.radius===`pill`?`round`:null),eo(`is-compact`,e.compact())(`centered-modal-animate-in`,e.modalClasses()[`centered-modal-animate-in`])(`centered-modal-animate-out`,e.modalClasses()[`centered-modal-animate-out`]),cd(2),zo(`bxBorder`,e.config()?.style?.border??void 0)(`ngClass`,e.modalClasses()),cd(),TA(e.config()?.style?.wrapperStyles??``),RA(`centered-modal-inner-content-container `+(e.config()?.style?.wrapperClasses??``)),cd(2),Na(e.hasBanner()?8:-1),cd(),Na(e.headerTemplate()?9:-1),cd(2),zo(`ngTemplateOutlet`,e.bodyTemplate()??t),cd(),Na(e.footerTemplate()?12:-1)}}function rt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-bottom-sheet`,20),xo(`close`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(),t=gA(3);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,e.bodyTemplate()??t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`hasBanner`,e.hasBanner())(`animationDuration`,e.animationDuration())}}function dt(o,n){o&1&&yd(0)}var X=class o{i18n=h(yD,{optional:!0});renderedOpen=X$1(!1);frame=Yq(`frame`);compact=X$1(!1);frameRadius=B$1(()=>{let n=this.config()?.style?.border?.radius;return n!==void 0?`var(--bx-rounded-${n}, ${pE[n]})`:null});resolvedCloseLabel=B$1(()=>zee(this.config()?.closeLabel??`Close dialog`,this.i18n));modalClasses=B$1(()=>({"centered-modal-content-wrapper":!0,"centered-modal-default-style":this.hasDefaultContentWrapperClass()||this.hasBanner(),"centered-modal-animate-in":this.isAnimated()&&this.isOpen()&&this.renderedOpen(),"centered-modal-animate-out":this.isAnimated()&&(!this.isOpen()||!this.renderedOpen())}));headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();id=re.required();isOpen=re.required();isAnimated=re.required();isBottomSheetModalActive=re.required();animationDuration=re.required();hasDefaultContentWrapperClass=re.required();hasBanner=re.required();close=vw();onBackdropClick=vw();bottomSheet=Zq(R);constructor(){Ew(n=>{let e=this.frame()?.nativeElement,t=e?.ownerDocument.defaultView;if(!e||!t?.ResizeObserver)return;let a=new t.ResizeObserver(([r])=>{!r||this.frame()?.nativeElement!==e||this.compact.set(r.contentRect.width<=ko.sm&&r.contentRect.height<=ko.xs)});a.observe(e),n(()=>a.disconnect())}),Ew({earlyRead:()=>{let n=this.frame()?.nativeElement,e=this.isOpen()&&!this.isBottomSheetModalActive()&&!!n;return e&&this.isAnimated()&&!this.renderedOpen()&&n?.ownerDocument.defaultView?.getComputedStyle(n).getPropertyValue(`transform`),e},write:n=>this.renderedOpen.set(n())})}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-centered`]],viewQuery:function(e,t){e&1&&Ak(t.frame,Xn,5)(t.bottomSheet,R,5),e&2&&Mb(2)},inputs:{headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],id:[1,`id`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],isBottomSheetModalActive:[1,`isBottomSheetModalActive`],animationDuration:[1,`animationDuration`],hasDefaultContentWrapperClass:[1,`hasDefaultContentWrapperClass`],hasBanner:[1,`hasBanner`]},outputs:{close:`close`,onBackdropClick:`onBackdropClick`},ngContentSelectors:Zn,decls:4,vars:1,consts:[[`contentTemplate`,``],[`frame`,``],[1,`modal-overlay`,3,`id`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`],[3,`isAnimated`,`isOpen`],[1,`modal-overlay-wrapper`],[1,`centered-modal-frame`],[`bxSurface`,``,`data-bx-light-scope`,``,`data-bx-material`,`opaque`,3,`bxBorder`,`ngClass`],[1,`centered-modal-top-group`],[3,`header`,`closeLabel`,`titleId`,`showCloseButton`],[1,`centered-modal-header`],[1,`centered-modal-main-content-container`],[3,`ngTemplateOutlet`],[1,`centered-modal-footer`],[3,`click`,`isAnimated`,`isOpen`],[3,`close`,`header`,`closeLabel`,`titleId`,`showCloseButton`],[4,`ngTemplateOutlet`],[`type`,`button`,1,`bx-modal-close`],[`type`,`button`,1,`bx-modal-close`,3,`click`],[`name`,`x`],[3,`close`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`]],template:function(e,t){e&1&&(xd(),Ra(0,lt,13,24,`div`,2)(1,rt,1,9,`bx-modal-bottom-sheet`,3),fd(2,dt,1,0,`ng-template`,null,0,uR)),e&2&&Na(t.isBottomSheetModalActive()?1:0)},dependencies:[CD,JD,Ua,iN,R,z,$,r_],styles:[`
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
.modal-overlay[_ngcontent-%COMP%]    > bx-modal-backdrop[_ngcontent-%COMP%] {
  --%NS%bx-modal-backdrop-fill: var(--%NS%bx-modal-backdrop-tone);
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
@supports (clip-path: border-box) {
  .centered-modal-content-wrapper[_ngcontent-%COMP%] {
    overflow: visible;
  }
  .centered-modal-inner-content-container[_ngcontent-%COMP%] {
    border-radius: max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-left-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-right-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-right-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-left-width, var(--%NS%bx-border-width, 1px))))/max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-top-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-top-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-bottom-width, var(--%NS%bx-border-width, 1px)))) max(0px, var(--%NS%bx-glass-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (var(--%NS%bx-surface-border-bottom-width, var(--%NS%bx-border-width, 1px))));
    corner-shape: inherit;
    clip-path: border-box;
  }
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
.centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%], 
.centered-modal-frame.centered-modal-animate-out[_ngcontent-%COMP%] {
  transition: opacity var(--%NS%bx-modal-duration, 175ms) linear, transform var(--%NS%bx-modal-duration, 175ms) linear(0, 0.32 12%, 0.78 30%, 0.97 52%, 1.012 70%, 1);
}
.centered-modal-frame.centered-modal-animate-in[_ngcontent-%COMP%] {
  transform: translateZ(0) scale(1);
}
.centered-modal-frame.centered-modal-animate-out[_ngcontent-%COMP%] {
  opacity: 0;
  transform: translateZ(0) scale(0.99);
  transition-duration: calc(var(--%NS%bx-modal-duration, 175ms) * 0.8);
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
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 80%, var(--%NS%bx-glass-surface));
}
.centered-modal-frame.is-compact[_ngcontent-%COMP%]    > [data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-contour-material: 1;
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
}`]})};var st=[`*`];function ct(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-banner`,8),xo(`close`,function(){hl(e);let a=qo(2);return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(2);zo(`header`,e.config()?.header)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`titleId`,(e.id()??``)+`-title`)(`showCloseButton`,e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)}}function mt(o,n){o&1&&ti(0)}function pt(o,n){if(o&1&&(hr(0,`div`,5),fd(1,mt,1,0,`ng-container`,9),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.headerTemplate())}}function ut(o,n){o&1&&ti(0)}function bt(o,n){if(o&1&&(hr(0,`div`,7),fd(1,ut,1,0,`ng-container`,9),$r()),o&2){let e=qo(2);cd(),zo(`ngTemplateOutlet`,e.footerTemplate())}}function ft(o,n){if(o&1){let e=Ib();hr(0,`bx-side-panel`,3),xo(`closeRequest`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),Ra(1,ct,1,4,`bx-modal-banner`,4),Ra(2,pt,2,1,`div`,5),ti(3,6),Ra(4,bt,2,1,`div`,7),$r()}if(o&2){let e=qo(),t=gA(3);zo(`embedded`,!0)(`autoClose`,!1)(`open`,e.isOpen())(`placement`,e.layout()===`left`?`left`:`right`)(`panelId`,e.id()??``)(`borderConfig`,e.config()?.style?.border??void 0)(`showCloseButton`,!e.hasBanner()&&e.config()?.disableClose!==!0&&e.config()?.style?.showCloseButton!==!1)(`closeLabel`,e.config()?.closeLabel??`Close dialog`)(`animationDuration`,e.isAnimated()?e.animationDuration():0)(`panelClass`,e.config()?.style?.wrapperClasses??``)(`panelStyle`,e.surfaceStyles()),cd(),Na(e.hasBanner()?1:-1),cd(),Na(e.headerTemplate()?2:-1),cd(),zo(`ngTemplateOutlet`,e.bodyTemplate()??t),cd(),Na(e.footerTemplate()?4:-1)}}function gt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-bottom-sheet`,10),xo(`close`,function(){hl(e);let a=qo();return gl(a.close.emit(`cancel`))}),$r()}if(o&2){let e=qo(),t=gA(3);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,e.bodyTemplate()??t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`hasBanner`,e.hasBanner())(`animationDuration`,e.animationDuration())}}function yt(o,n){o&1&&yd(0)}var Z=class o{surfaceStyles=B$1(()=>`--bx-panel-max-width: 85dvw; ${this.config()?.style?.wrapperStyles??``}`);modalClasses=B$1(()=>{let n=this.layout()===`left`,e=this.layout()===`right`,t=this.isAnimated(),a=this.isOpen();return{"side-modal-content-wrapper":!0,"side-modal-default-style":this.hasDefaultContentWrapperClass()||this.hasBanner(),"with-footer":this.footerTemplate()!==null,left:n,right:e,"side-modal-animate-in":t?a:!0,"side-modal-animate-out":t?!a:!1}});layout=re.required();headerTemplate=re.required();footerTemplate=re.required();bodyTemplate=re(null);config=re.required();id=re.required();isOpen=re.required();isAnimated=re.required();isBottomSheetModalActive=re.required();animationDuration=re.required();hasDefaultContentWrapperClass=re.required();hasBanner=re.required();close=vw();bottomSheet=Zq(R);static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal-side`]],viewQuery:function(e,t){e&1&&Ak(t.bottomSheet,R,5),e&2&&Mb()},inputs:{layout:[1,`layout`],headerTemplate:[1,`headerTemplate`],footerTemplate:[1,`footerTemplate`],bodyTemplate:[1,`bodyTemplate`],config:[1,`config`],id:[1,`id`],isOpen:[1,`isOpen`],isAnimated:[1,`isAnimated`],isBottomSheetModalActive:[1,`isBottomSheetModalActive`],animationDuration:[1,`animationDuration`],hasDefaultContentWrapperClass:[1,`hasDefaultContentWrapperClass`],hasBanner:[1,`hasBanner`]},outputs:{close:`close`},ngContentSelectors:st,decls:4,vars:1,consts:[[`contentTemplate`,``],[`width`,``,3,`embedded`,`autoClose`,`open`,`placement`,`panelId`,`borderConfig`,`showCloseButton`,`closeLabel`,`animationDuration`,`panelClass`,`panelStyle`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`],[`width`,``,3,`closeRequest`,`embedded`,`autoClose`,`open`,`placement`,`panelId`,`borderConfig`,`showCloseButton`,`closeLabel`,`animationDuration`,`panelClass`,`panelStyle`],[`bxSidePanelBanner`,``,3,`header`,`closeLabel`,`titleId`,`showCloseButton`],[`bxSidePanelHeader`,``],[3,`ngTemplateOutlet`],[`bxSidePanelFooter`,``],[`bxSidePanelBanner`,``,3,`close`,`header`,`closeLabel`,`titleId`,`showCloseButton`],[4,`ngTemplateOutlet`],[3,`close`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`hasBanner`,`animationDuration`]],template:function(e,t){e&1&&(xd(),Ra(0,ft,5,15,`bx-side-panel`,1)(1,gt,1,9,`bx-modal-bottom-sheet`,2),fd(2,yt,1,0,`ng-template`,null,0,uR)),e&2&&Na(t.isBottomSheetModalActive()?1:0)},dependencies:[Ol,oi,ai,ri,Ua,R,z],styles:[`
[_nghost-%COMP%] {
  display: contents;
}`]})};var On=175;var Rn=[`:scope > bx-modal-centered > .modal-overlay > .modal-overlay-wrapper > .centered-modal-frame`,`:scope > bx-modal-side > bx-side-panel > .panel-layer > .panel-surface`,`:scope > bx-modal-backdrop > .modal-backdrop`,`:scope > bx-modal-centered > .modal-overlay > bx-modal-backdrop > .modal-backdrop`].join(`, `);var xt=[`modalContainer`];var St=[`contentTemplate`];var Mt=[`dynamicContainer`];function _t(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-backdrop`,6),xo(`click`,function(a){hl(e);let r=qo();return gl(r.onBackdropClick(a))}),$r()}if(o&2){let e=qo();zo(`isAnimated`,e.isAnimated())(`isOpen`,e.isOpen())}}function Dt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-side`,7),xo(`close`,function(a){hl(e);let r=qo();return gl(r.close(a,void 0,!0))}),$r()}if(o&2){let e=qo(),t=gA(6);zo(`layout`,e.effectiveLayout())(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`isBottomSheetModalActive`,e.isBottomSheetModalActive())(`animationDuration`,e.animationDuration)(`hasDefaultContentWrapperClass`,e.hasDefaultContentWrapperClass())(`hasBanner`,e.hasBanner())}}function Tt(o,n){if(o&1){let e=Ib();hr(0,`bx-modal-centered`,8),xo(`close`,function(a){hl(e);let r=qo();return gl(r.close(a,void 0,!0))})(`onBackdropClick`,function(a){hl(e);let r=qo();return gl(r.onBackdropClick(a))}),$r()}if(o&2){let e=qo(),t=gA(6);zo(`headerTemplate`,e.headerTemplate())(`footerTemplate`,e.footerTemplate())(`bodyTemplate`,t)(`config`,e.config())(`id`,e.id())(`isOpen`,e.isOpen())(`isAnimated`,e.isAnimated())(`isBottomSheetModalActive`,e.isBottomSheetModalActive())(`animationDuration`,e.animationDuration)(`hasDefaultContentWrapperClass`,e.hasDefaultContentWrapperClass())(`hasBanner`,e.hasBanner())}}function kt(o,n){if(o&1&&(hr(0,`div`,9),ti(1,null,2),$r()),o&2){let e=qo();TA(e.config().contentStyles),zo(`ngClass`,e.config().contentClasses)}}var E=class o{i18n=h(yD,{optional:!0});elementRef=h(Ce);cdkTrapFocus=h(Aj,{self:!0});modalService=h(xe);scrollLockService=h(xE);windowDimensionsService=h(Yd);destroyRef=h(ge);document=h(Y$1);bxA11yService=h(Uo);modalRef=h(B);hasBackdrop=B$1(()=>this.config().style.hasBackdrop);sideModalComponents=Zq(Z);centeredModalComponents=Zq(X);headerTemplate=X$1(null);footerTemplate=X$1(null);isBottomSheetModalActive=X$1(!1);windowDimensions=this.windowDimensionsService.dimensions;id=B$1(()=>this.config().id??this.scrollLockId);dialogLabel=B$1(()=>zee(this.config().ariaLabel??this.config().header?.text??`Dialog`,this.i18n));dialogLabelledBy=B$1(()=>this.config().ariaLabelledBy||(!this.config().ariaLabel&&this.config().header?.text?`${this.id()}-title`:null));hasBanner=B$1(()=>{let n=this.config(),e=n.header,t=e?.text;return!!(t&&(XD(t)?!!t.key:t.length>0)||e?.icon||e?.loading||!n.disableClose&&n.style.showCloseButton!==!1&&!this.headerTemplate())});hasDefaultContentWrapperClass=B$1(()=>this.config().style.contentWrapper!==!1);modalContainer=Yq(`modalContainer`);contentTemplate=Yq(`contentTemplate`);dynamicContainer=Yq(`dynamicContainer`,{read:go});config=this.modalRef.config;animationDuration=On;isOpen=X$1(!0);effectiveLayout=X$1(`center`);isCentered=X$1(!1);isSide=X$1(!1);nestingDepth=X$1(0);isAnimated=B$1(()=>!this.bxA11yService.isReducedMotion()&&this.config().style.animate);componentRef;closeFunction;backdropClickSubject=new ye;backdropClick=this.backdropClickSubject.asObservable();layoutFocus;isCloseGuardPending=!1;scrollLockId=FX();_sortedBreakpoints=[];_currentVcr=null;constructor(){this.cdkTrapFocus.autoCapture=!0,this.initKeyboardSubscription(),$e(()=>{let n=this.hasBackdrop();fe(()=>this.scrollLockService.disableScroll(this.scrollLockId,{containedOverlay:n,handleTouchInput:!0,mobileOnlyTouchPrevention:!0}))}),Ew(()=>{this.dynamicContainer(),this.effectiveLayout();let n=this.layoutFocus;n?.isConnected&&(this.layoutFocus=void 0,n.closest(`[inert]`)||n.focus({preventScroll:!0}))}),$e(()=>{this.cdkTrapFocus.enabled=this.modalService.isTopmost(this.modalRef)}),$e(()=>{let n=this.windowDimensions().width;this.handleLayout(n)}),$e(()=>{let n=this.dynamicContainer();n&&this.componentRef&&(this._currentVcr=n,n.indexOf(this.componentRef.hostView)===-1&&n.insert(this.componentRef.hostView))})}ngOnInit(){this.initBreakpointCache()}ngAfterViewInit(){let n=this.windowDimensionsService.dimensions().width;this.handleLayout(n)}ngOnDestroy(){this.componentRef&&!this.componentRef.hostView.destroyed&&this.componentRef.destroy(),this.dynamicContainer()?.clear(),this.scrollLockService.enableScroll(this.scrollLockId),this.closeFunction=void 0,this.backdropClickSubject.complete()}whenPresentationClosed(){if(!this.document.defaultView)return Promise.resolve();let n=this.getBottomSheetModal(),e=this.elementRef.nativeElement.querySelectorAll(Rn),t=Array.from(e).flatMap(a=>a.getAnimations()).filter(a=>`transitionProperty`in a&&(a.transitionProperty===`opacity`||a.transitionProperty===`transform`));return Promise.all([n?.whenClosed()??Promise.resolve(),Promise.allSettled(t.map(a=>a.finished))]).then(()=>{})}setHeaderTemplate(n){this.headerTemplate.set(n)}setFooterTemplate(n){this.footerTemplate.set(n)}close(n=`cancel`,e=void 0,t=!1,a=!1){if(!this.isOpen()||this.isCloseGuardPending&&!a)return;if(a){this.handleClose(n,e);return}if(this.config().disableClose===!0&&t){this.resetBottomSheetModalLayout();return}let r=this.config().closeGuardOnlyOnCancel!==!0||n!==`confirm`,M=this.config().closeGuard;if(r&&M){this.isCloseGuardPending=!0;try{let f=M.canClose(this.modalService),_=f instanceof oe?f:f instanceof Promise?_o(f):Hi(f);this.isBottomSheetModalActive()&&this.resetBottomSheetModalLayout(),_.pipe(vs(1),Ld(this.destroyRef),xv(()=>{this.isCloseGuardPending=!1})).subscribe(De=>{De&&(!t||!this.config().disableClose)&&this.handleClose(n,e)})}catch(f){throw this.isCloseGuardPending=!1,f}return}this.handleClose(n,e)}onBackdropClick(n){n.preventDefault(),n.stopPropagation(),this.isOpen()&&(this.backdropClickSubject.next(n),this.config().style?.hasBackdrop&&this.config().disableCloseOnBackdropClick!==!0&&this.close(`cancel`,void 0,!0))}initKeyboardSubscription(){Ni(this.document,`keydown`).pipe(So(n=>n.key===`Escape`&&!n.defaultPrevented),Ld(this.destroyRef)).subscribe(n=>{this.modalService.isTopmost(this.modalRef)&&(n.preventDefault(),this.close(`cancel`,void 0,!0))})}initBreakpointCache(){let n=this.config().style?.breakpoints;if(n&&Object.keys(n).length>0){let e=this.windowDimensionsService.breakpoints;this._sortedBreakpoints=Object.keys(n).map(t=>({width:e[t],layout:n[t]??this.config().style.layout??`center`})).sort((t,a)=>t.width-a.width)}}async handleClose(n,e){if(!this.isOpen())return;this.isOpen.set(!1),this.setBottomSheetModalFinishedState(!0);let t={data:e,state:n};this.closeFunction&&this.closeFunction(t)}handleLayout(n){if(!this.isOpen())return;let e=this.config().style.layout;for(let _ of this._sortedBreakpoints)if(n<=_.width){e=_.layout;break}let t=e===`left`||e===`right`,a=e===`bottom-sheet`,r=this.isBottomSheetModalActive(),M=this.isSide()!==t||r!==a,f=this.document.activeElement;if(M&&this.document.defaultView&&f instanceof HTMLElement&&this.elementRef.nativeElement.contains(f)&&(this.layoutFocus=f),M&&this._currentVcr&&this.componentRef){let _=this._currentVcr.indexOf(this.componentRef.hostView);_!==-1&&this._currentVcr.detach(_)}this.effectiveLayout.set(e),this.isSide.set(t),this.isCentered.set(e===`center`||e===`bottom-sheet`),a&&!r?this.isBottomSheetModalActive.set(!0):!a&&r&&this.isBottomSheetModalActive.set(!1)}getBottomSheetModal(){return this.sideModalComponents()[0]?.bottomSheet()[0]??this.centeredModalComponents()[0]?.bottomSheet()[0]}resetBottomSheetModalLayout(){let n=this.getBottomSheetModal();n&&n.currentTranslateY.set(0)}setBottomSheetModalFinishedState(n){let e=this.getBottomSheetModal();e&&e.isSwipingVerticallyFinished.set(n)}static ɵfac=function(e){return new(e||o)};static ɵcmp=Ho({type:o,selectors:[[`bx-modal`]],viewQuery:function(e,t){e&1&&Ak(t.sideModalComponents,Z,5)(t.centeredModalComponents,X,5)(t.modalContainer,xt,5)(t.contentTemplate,St,5)(t.dynamicContainer,Mt,5,go),e&2&&Mb(5)},hostAttrs:[`role`,`dialog`,`aria-modal`,`true`,`tabindex`,`-1`],hostVars:10,hostBindings:function(e,t){e&2&&(xr(`data-bx-modal-task`,t.id())(`aria-label`,t.dialogLabelledBy()?null:t.dialogLabel())(`aria-labelledby`,t.dialogLabelledBy())(`aria-describedby`,t.config().ariaDescribedBy||null),eo(`has-backdrop`,t.config().style.hasBackdrop)(`is-side`,t.isSide()&&!t.isBottomSheetModalActive())(`is-nested`,t.nestingDepth()>0))},features:[to([{provide:Hl,useFactory:()=>{let n=h(Ce).nativeElement;return(e,t)=>Jn$1(n,{"--bx-drawer-dismiss-progress":`${Math.min(1,e/t)}`})}}]),w1([Aj])],decls:7,vars:2,consts:[[`modalContainer`,``],[`contentTemplate`,``],[`dynamicContainer`,``],[3,`isAnimated`,`isOpen`],[3,`layout`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`click`,`isAnimated`,`isOpen`],[3,`close`,`layout`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[3,`close`,`onBackdropClick`,`headerTemplate`,`footerTemplate`,`bodyTemplate`,`config`,`id`,`isOpen`,`isAnimated`,`isBottomSheetModalActive`,`animationDuration`,`hasDefaultContentWrapperClass`,`hasBanner`],[1,`modal-content`,3,`ngClass`]],template:function(e,t){if(e&1&&(Ra(0,_t,1,2,`bx-modal-backdrop`,3),_b(1,null,0),Ra(3,Dt,1,12,`bx-modal-side`,4)(4,Tt,1,11,`bx-modal-centered`,5),vd(),fd(5,kt,3,3,`ng-template`,null,1,uR)),e&2){let a;Na(t.config().style.hasBackdrop&&(t.isSide()||t.isBottomSheetModalActive())?0:-1),cd(3),Na((a=!0)===t.isSide()?3:a===t.isCentered()?4:-1)}},dependencies:[iN,X,Z,$],styles:[`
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
.has-backdrop.is-side[_nghost-%COMP%], 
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
}`],changeDetection:1})};var Se=new M(`MODAL_DATA`);var Me=class o{closeLabel=X$1(`Close dialog`);layout=X$1(`center`);animate=X$1(!0);hasBackdrop=X$1(!0);showCloseButton=X$1(!0);contentWrapper=X$1(!0);overrideFullHeight=X$1(!1);disableClose=X$1(!1);disableCloseOnBackdropClick=X$1(!1);disableCloseOnNavigation=X$1(!1);closeGuardOnlyOnCancel=X$1(!0);update(n){n.closeLabel!==void 0&&this.closeLabel.set(n.closeLabel),n.animate!==void 0&&this.animate.set(n.animate),n.hasBackdrop!==void 0&&this.hasBackdrop.set(n.hasBackdrop),n.disableCloseOnBackdropClick!==void 0&&this.disableCloseOnBackdropClick.set(n.disableCloseOnBackdropClick)}static ɵfac=function(e){return new(e||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var xe=class o{destroyRef=h(ge);router=h(yt$1);injector=h(de);applicationRef=h(vo);environmentInjector=h(mt$1);rendererFactory2=h(Ct);document=h(Y$1);modalGlobalSettingsService=h(Me);renderer;isolatedElements=/* @__PURE__ */ new Map;modals=X$1(/* @__PURE__ */ new Set);isolationObserver;constructor(){this.renderer=this.rendererFactory2.createRenderer(null,null),this.createSubscriptions(),this.destroyRef.onDestroy(()=>{this.isolationObserver?.disconnect();for(let[n,e]of this.isolatedElements)this.restoreIsolatedElement(n,e);this.isolatedElements.clear()})}open(n,e){let t=this.document.activeElement,r=new B(new Y(this.resolveConfig(e)),n,this),M=de.create({providers:[{provide:Se,useValue:e?.data},{provide:B,useValue:r}],parent:this.injector}),f=Id(E,{environmentInjector:this.environmentInjector,elementInjector:M}),_=f.location.nativeElement,De=this.document.defaultView&&t instanceof HTMLElement?ig(t,_):void 0;r.attachContainer(f),f.onDestroy(()=>{De?.(),this.applicationRef.detachView(f.hostView),f.location.nativeElement.remove()});try{this.applicationRef.attachView(f.hostView),this.document.body.appendChild(_),typeof _.showPopover==`function`&&(_.popover=`manual`,_.showPopover()),this.modals.update(An=>new Set(An).add(r)),this.syncNestingDepth();let Te=de.create({providers:[{provide:E,useValue:f.instance}],parent:f.injector}),J=Id(n,{environmentInjector:this.environmentInjector,elementInjector:Te}),le=J.location.nativeElement;return r.attachContent(J),this.renderer.setStyle(le,`height`,`97%`),this.renderer.setStyle(le,`width`,`100%`),this.renderer.setStyle(le,`display`,`flex`),this.renderer.setStyle(le,`flex-grow`,`1`),r.open(),f.instance.isOpen()&&this.isIModal(J.instance)&&(J.instance.modal=r,J.instance.onModalInit()),r}catch(Te){throw f.hostView.destroyed||f.destroy(),this.unregister(r),Te}}close(n){n.close()}unregister(n){this.modals.update(e=>{let t=new Set(e);return t.delete(n),t}),this.syncNestingDepth()}closeAll(n=!1){this.modals().forEach(e=>{(e.config().disableCloseOnNavigation!==!0||!n)&&e.close(`cancel`,void 0,!0)})}find(n){for(let e of this.modals())if(e.componentType===n)return!0;return!1}modalsCount(){return this.modals().size}isTopmost(n){return[...this.modals()].at(-1)===n}restoreTaskFocus(){if(!this.document.defaultView)return;let n=[...this.modals()].at(-1)?.modalContainerElement,e=this.document.activeElement;if(!n||e instanceof Node&&n.contains(e))return;let t=e instanceof HTMLElement?e.closest(`[data-bx-overlay-modal-owner]`)?.dataset.bxOverlayModalOwner:void 0;if(t&&t===n.dataset.bxModalTask)return;(n.querySelector(`button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]`)??n).focus({preventScroll:!0})}syncNestingDepth(){for(let[e,t]of[...this.modals()].entries())t.setNestingDepth(e);this.syncAccessibilityIsolation();let n=this.document.defaultView;this.modals().size&&n&&!this.isolationObserver?(this.isolationObserver=new n.MutationObserver(()=>this.syncAccessibilityIsolation()),this.isolationObserver.observe(this.document.body,{childList:!0,subtree:!0})):this.modals().size||(this.isolationObserver?.disconnect(),this.isolationObserver=void 0)}syncAccessibilityIsolation(){if(!this.document.defaultView)return;let n=[...this.modals()].at(-1)?.modalContainerElement,e=/* @__PURE__ */ new Set,t=a=>{for(let r of Array.from(a.children)){if(!(r instanceof HTMLElement)||r===n)continue;let M=n?.dataset.bxModalTask,f=M&&(r.dataset.bxOverlayModalOwner===M||Array.from(r.querySelectorAll(`[data-bx-overlay-modal-owner]`)).some(_=>_.dataset.bxOverlayModalOwner===M));r.classList.contains(`cdk-overlay-container`)?t(r):f||e.add(r)}};n&&t(this.document.body);for(let[a,r]of this.isolatedElements)e.has(a)||(this.restoreIsolatedElement(a,r),this.isolatedElements.delete(a));for(let a of e)this.isolatedElements.has(a)||this.isolatedElements.set(a,{inert:a.inert,ariaHidden:a.getAttribute(`aria-hidden`)}),a.inert=!0,a.setAttribute(`aria-hidden`,`true`)}restoreIsolatedElement(n,e){n.inert=e.inert,e.ariaHidden===null?n.removeAttribute(`aria-hidden`):n.setAttribute(`aria-hidden`,e.ariaHidden)}createSubscriptions(){this.router.events.pipe(So(n=>n instanceof rt$1),ys(1),Ld()).subscribe(()=>{this.modalsCount()>0&&this.closeAll(!0)})}isIModal(n){return typeof n==`object`&&n!==null&&`onModalInit`in n&&typeof n.onModalInit==`function`}resolveConfig(n){let e=n?.style?.animate??this.modalGlobalSettingsService.animate(),t={border:n?.style?.border,layout:n?.style?.layout??this.modalGlobalSettingsService.layout(),animate:e,hasBackdrop:n?.style?.hasBackdrop??this.modalGlobalSettingsService.hasBackdrop(),showCloseButton:n?.style?.showCloseButton??this.modalGlobalSettingsService.showCloseButton(),contentWrapper:n?.style?.contentWrapper??this.modalGlobalSettingsService.contentWrapper(),overrideFullHeight:n?.style?.overrideFullHeight??this.modalGlobalSettingsService.overrideFullHeight(),breakpoints:n?.style?.breakpoints,mobileConfig:n?.style?.mobileConfig,wrapperClasses:n?.style?.wrapperClasses,wrapperStyles:n?.style?.wrapperStyles,closeDelay:n?.style?.closeDelay};return s(r({},n),{closeLabel:n?.closeLabel??this.modalGlobalSettingsService.closeLabel(),disableClose:n?.disableClose??this.modalGlobalSettingsService.disableClose(),disableCloseOnBackdropClick:n?.disableCloseOnBackdropClick??this.modalGlobalSettingsService.disableCloseOnBackdropClick(),disableCloseOnNavigation:n?.disableCloseOnNavigation??this.modalGlobalSettingsService.disableCloseOnNavigation(),closeGuardOnlyOnCancel:n?.closeGuardOnlyOnCancel??this.modalGlobalSettingsService.closeGuardOnlyOnCancel(),style:t})}static ɵfac=function(e){return new(e||o)};static ɵprov=H({token:o,factory:o.ɵfac,providedIn:`root`})};var In=class o{modalRef=h(B);injectedData=h(Se);modal=this.modalRef;data=this.injectedData;onModalInit(){}close(n){this.modal?.close(`cancel`,n)}static ɵfac=function(e){return new(e||o)};static ɵprov=H({token:o,factory:o.ɵfac})};var Bn=class o{templateRef=h(zt);modalCore=h(E,{optional:!0});constructor(){this.modalCore?this.modalCore.setFooterTemplate(this.templateRef):console.warn(`[ModalFooter] Directive used outside of a ModalComponent.`)}static ɵfac=function(e){return new(e||o)};static ɵdir=ue({type:o,selectors:[[``,`appModalFooter`,``]]})};var _e=class{};var En=class extends _e{constructor(e,t){super();this.component=e;this.config=t}component;config;canClose(e){return e.open(this.component,this.config).afterClosed().pipe(St$1(a=>a.state===`confirm`))}};var Ln=class o{templateRef=h(zt);modalCore=h(E,{optional:!0});constructor(){this.modalCore?this.modalCore.setHeaderTemplate(this.templateRef):console.warn(`[ModalHeader] Directive used outside of a ModalComponent.`)}static ɵfac=function(e){return new(e||o)};static ɵdir=ue({type:o,selectors:[[``,`appModalHeader`,``]]})};export{In as a,X as c,xe as d,z as f,En as i,Y as l,B as n,Ln as o,Bn as r,R as s,$ as t,Z as u};