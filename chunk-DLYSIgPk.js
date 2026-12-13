import{n as B}from"./chunk-DHkwtOVi.js";import{A as Wt,B as gr$1,F as br,G as jl$1,H as hr$1,I as cl$1,J as ni,M as _n,X as os$1,Z as pl$1,a as Al$1,d as Fl$1,et as rt$1,ft as xt,i as $t,it as ur,ot as vr$1,pt as yt$1,q as mr,t as $e,tt as si$1}from"./chunk-C_aPgau2.js";import{$n as ZC,An as Wd$1,Ao as wg,At as Ng,Bi as jX,Bt as P,Ca as pO,Co as vi$1,Ct as Mg,Do as vw,Dr as bi$1,Eo as vt$1,Et as NO,Fn as X,Fo as xi$1,Ft as ON,Ga as sJ,Gi as kD,Gn as Y,Go as yr$1,H as GN,Ha as rs$1,Hn as Xk,Ho as ye,I as Ew,Ia as rR,Ii as iR,Io as xo$1,J as Go$1,Ji as kd$1,Jn as Yee,Jo as yw,Jt as RA,Ki as kQ,Kr as de,Kt as Qr$1,L as FX,La as r_,Ln as XA,Lo as xr$1,Lr as co,Lt as Oa,Ma as qO,Mi as iJ,Mo as wo$1,Mr as cd$1,Mt as Nj,N as ED,Na as qk,Ni as iN,No as xE,Nr as ce,O as Ct$1,Oa as pt$1,Oi as hl$1,On as WO,Oo as w1,Or as cA,P as Eb$1,Pa as qo$1,Pi as iO,Pn as Wq,Po as xd$1,Qn as ZA,Qo as zo$1,Qr as e_,Qt as Re,R as Fb$1,Ri as io,Rn as XD,Rr as cte,Rt as Oe,S as Ce,Sa as pE,Si as gs$1,Sn as VO,Sr as aw,St as Mb$1,Ti as h,To as vs$1,Ui as jt,Un as Xn,Uo as yi$1,Ur as dR,Va as ro,Vi as jo$1,Vn as Xa,Vo as yd$1,Vr as dO,W as Ge,Wa as sD,Wt as Qn,X as H,Xa as si$2,Xi as lA,Xn as Yk,Xo as zee,Xr as eQ,Yn as Yh,Yo as zA,Za as sj,Zi as lE,Zn as Yq,Zo as zn,Zt as Ra,_ as Bi$1,_a as oR,_n as Ua,ai as ete,an as Sk,ar as Zk,ba as ot$1,bi as go$1,bo as vM,bt as M,c as $e$1,co as tte,d as $r$1,da as mt,di as fe,dn as Tb$1,do as uR,dt as Jq,ei as ene,eo as tQ,f as Ab$1,fi as fte,fr as _u$1,ft as Jt,g as B$1,ga as nte,gi as ge,go as ute,h as Ak,ha as nR,hr as aO,ht as KD,ia as ll$1,in as Se,io as ti,ir as Zee,it as Id$1,j as Dd$1,jn as Wh,jr as cX,ka as pte,ki as hr$2,ko as wD,kt as Na,la as me,ln as TO,lo as uO,lt as JX,ma as nJ,mn as Tw,mo as ue,mt as KA,na as lX,nt as IX,on as So$1,oo as to,ot as JD,pa as nD,pi as gA,po as uc$1,pr as aJ,pt as Ju$1,qa as se,qn as Yd$1,qt as Qu$1,r as $N,ra as lc$1,ri as es$1,rt as Ib$1,so as tr,sr as Zq,ta as lR,ti as eo,tn as Rt$1,to as tR,tt as Ho$1,u as $n,ui as fd$1,un as Ta,ut as Jn,v as CD,vi as gh,vn as Ue,vo as vD,vr as ag$1,vt as Kq,wn as Ve$1,wo as vo$1,x as Cb$1,xi as gr$2,xn as Uo$1,xr as ao,xt as MO,ya as oj,yi as gl$1,yn as Uk,yt as Ld$1,z as Fs$1,za as re,zo as yD}from"./chunk-D30htLlX.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var bo=class{_document;_textarea;constructor(t,e){this._document=e;let n=this._textarea=this._document.createElement(`textarea`),o=n.style;o.position=`fixed`,o.top=o.opacity=`0`,o.left=`-999em`,n.setAttribute(`aria-hidden`,`true`),n.value=t,n.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(n)}copy(){let t=this._textarea,e=!1;try{if(t){let n=this._document.activeElement;t.select(),t.setSelectionRange(0,t.value.length),e=this._document.execCommand(`copy`),n&&n.focus()}}catch{}return e}destroy(){let t=this._textarea;t&&(t.remove(),this._textarea=void 0)}};var gr=(()=>{class i{_document=h(Y);copy(e){let n=this.beginCopy(e),o=n.copy();return n.destroy(),o}beginCopy(e){return new bo(e,this._document)}static ɵfac=function(n){return new(n||i)};static ɵprov=se({token:i,factory:i.ɵfac})}return i})();var vt=class i{position=X(`top-right`);animate=X(!0);wrapperClass=X(void 0);durationInMs=X(5e3);swipeToDismiss=X(!0);maxOpened=X(4);glassiness=X(`auto`);glassQuality=X(`enhanced`);closeLabel=X(`Close toast`);showCloseButton=X(!0);closeButtonColor=X(`text-primary`);showProgressBar=X(!0);progressBarColor=X(`text-primary`);update(t){t.position!==void 0&&this.position.set(t.position),t.animate!==void 0&&this.animate.set(t.animate),t.wrapperClass!==void 0&&this.wrapperClass.set(t.wrapperClass),t.durationInMs!==void 0&&this.durationInMs.set(t.durationInMs),t.swipeToDismiss!==void 0&&this.swipeToDismiss.set(t.swipeToDismiss),t.maxOpened!==void 0&&this.maxOpened.set(t.maxOpened),t.glassiness!==void 0&&this.glassiness.set(t.glassiness),t.glassQuality!==void 0&&this.glassQuality.set(t.glassQuality),t.closeLabel!==void 0&&this.closeLabel.set(t.closeLabel),t.showCloseButton!==void 0&&this.showCloseButton.set(t.showCloseButton),t.closeButtonColor!==void 0&&this.closeButtonColor.set(t.closeButtonColor),t.showProgressBar!==void 0&&this.showProgressBar.set(t.showProgressBar),t.progressBarColor!==void 0&&this.progressBarColor.set(t.progressBarColor)}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};var pt=class{configuration;lifecycle=X(`queued`);pauseReasons=/* @__PURE__ */ new Set;isPaused=X(!1);afterClosedSubject=new ye;pauseSubject=new ye;resumeSubject=new ye;durationSubject=new ye;config;data=B$1(()=>this.config().data);state=this.lifecycle.asReadonly();paused=this.isPaused.asReadonly();afterClosed$=this.afterClosedSubject.asObservable();onPause$=this.pauseSubject.asObservable();onResume$=this.resumeSubject.asObservable();durationChanges$=this.durationSubject.asObservable();closeHandler;constructor(t={}){this.configuration=X(r({},t)),this.config=this.configuration.asReadonly()}patch(t){this.state()===`closing`||this.state()===`closed`||(this.configuration.update(e=>s(r({},e),{border:t.border===void 0?e.border:t.border===null?void 0:r(r({},e.border),t.border),data:t.data===void 0?e.data:this.patchData(e.data,t.data),durationInMs:t.durationInMs===void 0?e.durationInMs:Math.max(0,Number.isFinite(t.durationInMs)?t.durationInMs:0),closeLabel:t.closeLabel??e.closeLabel,showCloseButton:t.showCloseButton??e.showCloseButton,closeButtonColor:t.closeButtonColor===void 0?e.closeButtonColor:t.closeButtonColor??void 0,showProgressBar:t.showProgressBar??e.showProgressBar,progressBarColor:t.progressBarColor===void 0?e.progressBarColor:t.progressBarColor??void 0,wrapperClass:t.wrapperClass===void 0?e.wrapperClass:t.wrapperClass??void 0,hasDefaultBackground:t.hasDefaultBackground??e.hasDefaultBackground,glassiness:t.glassiness??e.glassiness,glassQuality:t.glassQuality??e.glassQuality})),t.durationInMs!==void 0&&this.durationSubject.next(this.config().durationInMs??0))}close(t){this.state()===`closing`||this.state()===`closed`||(this.beginClose(),this.closeHandler?this.closeHandler(t):this.completeClose(t))}pause(){this.setPauseReason(`explicit`,!0)}resume(){this.setPauseReason(`explicit`,!1)}setPauseReason(t,e){if(this.state()===`closing`||this.state()===`closed`)return;e?this.pauseReasons.add(t):this.pauseReasons.delete(t);let n=this.pauseReasons.size>0;n!==this.paused()&&(this.isPaused.set(n),n?this.pauseSubject.next():this.resumeSubject.next())}attach(t){this.state()===`queued`&&(this.closeHandler=t,this.lifecycle.set(`open`))}beginClose(){this.state()!==`closed`&&this.lifecycle.set(`closing`)}completeClose(t){this.state()!==`closed`&&(this.lifecycle.set(`closed`),this.closeHandler=void 0,this.afterClosedSubject.next(t),this.afterClosedSubject.complete(),this.pauseSubject.complete(),this.resumeSubject.complete(),this.durationSubject.complete())}patchData(t,e){if(!this.isPlainObject(e))return e;let n=Object.fromEntries(Object.entries(e).filter(([,o])=>o!==void 0));return r(r({},this.isPlainObject(t)?t:{}),n)}isPlainObject(t){if(t===null||typeof t!=`object`)return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}};var yt=class i{toastRef=h(pt);toast=this.toastRef;data=this.toast.data;onToastInit(){}close(t){this.toast?.close(t)}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac})};function Rs(i,t){if(i&1&&Oa(0,`bx-loading-spinner`,6),i&2){let e=qo$1(3),n=XA(0);zo$1(`size`,e.iconSize())(`label`,n?.loadingLabel??`Loading`)}}function Ls(i,t){if(i&1&&Oa(0,`bx-icon`,7),i&2){let e=qo$1().$implicit,n=qo$1(2);zo$1(`name`,e.name)(`size`,n.iconSize())(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function As(i,t){if(i&1&&Ra(0,Rs,1,2,`bx-loading-spinner`,6)(1,Ls,1,5,`bx-icon`,7),i&2){let e=t.$implicit;Na(e===`loading`?0:e?1:-1)}}function Fs(i,t){if(i&1&&(hr$2(0,`span`,4)(1,`bx-visual-transition`,5),fd$1(2,As,2,1,`ng-template`),$r$1()()),i&2){let e=qo$1(),n=XA(0);zn(`min-inline-size`,e.iconSize(),`px`)(`min-block-size`,e.iconSize(),`px`),cd$1(),zo$1(`value`,n?.loading?`loading`:n?.icon)}}function Vs(i,t){if(i&1&&(hr$2(0,`h4`,8),zA(1),$r$1(),hr$2(2,`p`,9),zA(3),$r$1()),i&2){let e=qo$1();cd$1(),qk(e.resolvedTitle()),cd$1(2),qk(e.resolvedMessage())}}function zs(i,t){if(i&1&&(hr$2(0,`p`,3),zA(1),$r$1()),i&2){let e=qo$1();cd$1(),qk(e.resolvedMessage())}}var nt=class i extends yt{i18n=h(yD,{optional:!0});resolvedTitle=B$1(()=>zee(this.data()?.title??void 0,this.i18n));resolvedMessage=B$1(()=>zee(this.data()?.message,this.i18n));iconSize=B$1(()=>{let t=Number(this.data()?.icon?.size??24);return Number.isFinite(t)&&t>0?t:24});static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-simple-toast`]],features:[vt$1],decls:6,vars:4,consts:[[1,`simple-toast`,3,`ngClass`],[1,`simple-toast-icon-area`,3,`min-inline-size`,`min-block-size`],[`aria-live`,`polite`,`aria-atomic`,`true`,1,`simple-toast-content`],[1,`simple-toast-message`,`large-message`],[1,`simple-toast-icon-area`],[3,`value`],[3,`size`,`label`],[3,`name`,`size`,`color`,`bgColor`,`strokeWidth`],[1,`simple-toast-title`],[1,`simple-toast-message`]],template:function(e,n){if(e&1&&(Xk(0),hr$2(1,`div`,0),Ra(2,Fs,3,5,`span`,1),hr$2(3,`div`,2),Ra(4,Vs,4,2)(5,zs,2,1,`p`,3),$r$1()()),e&2){let o=KA(n.data());cd$1(),zo$1(`ngClass`,o?.type??`info`),cd$1(),Na(o?.icon||o?.loading!==void 0?2:-1),cd$1(2),Na(n.resolvedTitle()?4:5)}},dependencies:[iN,r_,$t,Ju$1],styles:[`
.simple-toast[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  justify-content: center;
  position: relative;
  padding: var(--%NS%bx-space-4, 1rem);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  border: 0;
  overflow: hidden;
}
@supports (corner-shape: superellipse(1.5)) {
  .simple-toast[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.simple-toast[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
.simple-toast[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], 
.simple-toast[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], 
.simple-toast[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
.simple-toast[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {
  color: inherit;
}
.simple-toast.info[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-info);
}
.simple-toast.info[_ngcontent-%COMP%]   .simple-toast-content[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-info-readable, var(--%NS%bx-text-info));
}
.simple-toast.success[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-success);
}
.simple-toast.success[_ngcontent-%COMP%]   .simple-toast-content[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-success-readable, var(--%NS%bx-text-success));
}
.simple-toast.warn[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-warn);
}
.simple-toast.warn[_ngcontent-%COMP%]   .simple-toast-content[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-warn-readable, var(--%NS%bx-text-warn));
}
.simple-toast.danger[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.simple-toast.danger[_ngcontent-%COMP%]   .simple-toast-content[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
}
.simple-toast-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  flex-grow: 1;
  min-inline-size: 0;
  padding-inline-end: var(--%NS%bx-space-6, 1.5rem);
  overflow-wrap: anywhere;
  font-family: inherit;
}
.simple-toast-title[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-1, 0.25rem);
  font-size: 1rem;
  font-weight: 600;
}
.simple-toast-message[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.4;
}
.simple-toast-message.large-message[_ngcontent-%COMP%] {
  font-size: 1rem;
}
.simple-toast-icon-area[_ngcontent-%COMP%] {
  display: inline-grid;
  flex: 0 0 auto;
  place-items: center;
}
.simple-toast-icon-area[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  grid-area: 1/1;
}`]})};var Bs=[`dynamicContainer`];var Hs=[`toastSwipeTarget`];var js=[`animatorWrapper`];var Ws=[`progressBar`];function qs(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,9),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.closeToast())}),Oa(1,`bx-icon`,10),$r$1()}if(i&2){let e=qo$1();xr$1(`aria-label`,e.resolvedCloseLabel()),cd$1(),zo$1(`color`,e.closeButtonColor())}}function $s(i,t){if(i&1&&(hr$2(0,`div`,11),Oa(1,`div`,12,3),$r$1()),i&2){let e=qo$1();zn(`background`,e.progressBarBgCssVar()),cd$1(),zn(`background`,e.progressBarCssVar())}}var ri=class i{i18n=h(yD,{optional:!0});elementRef=h(Ce);themingService=h(bi$1);ngZone=h(ce);platformId=h(Ue);bxGlassLightingService=h(e_);bxA11yService=h(Uo$1);toastrGlobalSettingsService=h(vt);toastRef=h(pt);swipeMotion=es$1([0],([t])=>this.currentTranslateY.set(t));gestureActive=X(!1);resolvedCloseLabel=B$1(()=>zee(this.config().closeLabel??`Close toast`,this.i18n));showCloseButton=B$1(()=>this.config().showCloseButton??this.toastrGlobalSettingsService.showCloseButton());closeButtonColor=B$1(()=>this.config().closeButtonColor??this.toastrGlobalSettingsService.closeButtonColor());showProgressBar=B$1(()=>this.config().showProgressBar===!1?!1:this.config().showProgressBar===!0||this.config().progressBarColor!==void 0);progressBarColor=B$1(()=>{if(!this.showProgressBar())return;let t=this.config().progressBarColor??this.toastrGlobalSettingsService.progressBarColor();return ag$1(t)?this.themingService.activeTheme()===`dark`?t.dark??t.light:t.light:t});progressBarCssVar=B$1(()=>{let t=this.progressBarColor();return t?uc$1(t):void 0});progressBarBgCssVar=B$1(()=>{let t=this.progressBarColor();return t?uc$1(ZC(t)):void 0});isAnimated=B$1(()=>!this.bxA11yService.isReducedMotion()&&this.config().animate!==!1);isBottom=B$1(()=>(this.config().position??this.toastrGlobalSettingsService.position()).includes(`bottom`));simpleToastSurface=B$1(()=>{let t=this.componentRef?.instance;return t instanceof nt?`color-mix(in srgb, var(--bx-bg-surface) 92%, var(--bx-bg-${t.data()?.type??`info`}))`:null});emissionColor=B$1(()=>{let t=this.componentRef?.instance;return t instanceof nt?`var(--bx-text-${t.data()?.type??`info`})`:this.progressBarCssVar()});wrapperClasses=B$1(()=>{return`${this.isBottom()?`anim-dir-bottom`:`anim-dir-top`} ${this.config().wrapperClass??`default-wrapper`}${this.config().hasDefaultBackground===!1?` no-bg`:``}`});toastrTransform=B$1(()=>this.isSwipingFinished()?this.isBottom()?`translateY(150px)`:`translateY(-150px)`:this.currentTranslateY()!==0?`translateY(${this.currentTranslateY()}px)`:null);dynamicContainer=Yq.required(`dynamicContainer`,{read:go$1});toastSwipeTarget=Yq.required(`toastSwipeTarget`);animatorWrapper=Yq.required(`animatorWrapper`);progressBar=Yq(`progressBar`);config=this.toastRef.config;isVisible=X(!1);currentTranslateY=X(0);isSwipingFinished=X(!1);isCollapsing=X(!1);componentRef;originElement;cancelSwipe;light;lightFrame;lastLightProgress=-1;lastLightColor;destroyed=!1;progressAnimation;subs=new Re;remainingMs=0;timerStartTime=0;lifetimeMs=0;viewReady=!1;closing=!1;progressElement;progressStart=1;entranceTimeout;collapseTimeout;closeResult;isTrackingSwipe=!1;isTouchActive=!1;autoCloseTimeout;hasEmittedClose=!1;cleanupListeners=[];swipeCleanupListeners=null;globalResizeCleanup=null;constructor(){$e$1(()=>{this.isAnimated()||this.swipeMotion.retarget([this.currentTranslateY()],!0)}),Ew(()=>{let t=this.progressBar()?.nativeElement,e=this.isAnimated(),n=this.toastRef.state();this.config(),this.emissionColor(),fe(()=>{if(!(this.destroyed||!this.viewReady)){if(n===`closing`){e||this.finishClose();return}this.syncProgressAnimation(t),this.lastLightProgress=-1,e&&!this.toastRef.paused()?this.startLightFrame():(this.stopLightFrame(),this.paintLight())}})})}ngOnInit(){this.subs.add(this.toastRef.durationChanges$.subscribe(()=>{this.viewReady&&!this.closing&&this.resetLifetime()})),this.subs.add(this.toastRef.onPause$.subscribe(()=>{this.pauseTimer(),this.progressAnimation?.pause(),this.paintLight(),this.stopLightFrame()})),this.subs.add(this.toastRef.onResume$.subscribe(()=>{this.startTimer(),this.progressAnimation?.play(),this.startLightFrame()}))}ngAfterViewInit(){if(this.dynamicContainer().insert(this.componentRef.hostView),this.viewReady=!0,this.originElement=this.elementRef.nativeElement.ownerDocument.activeElement,!pt$1(this.platformId))return;this.entranceTimeout=setTimeout(()=>{!this.destroyed&&!this.closing&&this.isVisible.set(!0)},10),this.config().swipeToDismiss!==!1&&(this.startVerticalSwipeDetection(),this.monitorInputType());let t=this.animatorWrapper().nativeElement,e=n=>{n.target!==t||n.propertyName!==`grid-template-rows`||this.isCollapsing()&&!this.hasEmittedClose&&(this.hasEmittedClose=!0,this.toastRef.completeClose(this.closeResult))};t.addEventListener(`transitionend`,e),this.cleanupListeners.push(()=>t.removeEventListener(`transitionend`,e)),this.resetLifetime()}ngOnDestroy(){this.destroyed=!0,this.stopLightFrame(),this.light?.destroy(),clearTimeout(this.autoCloseTimeout),clearTimeout(this.entranceTimeout),clearTimeout(this.collapseTimeout),this.stopVerticalSwipeDetection(),this.swipeMotion.destroy(),this.globalResizeCleanup?.(),this.cleanupListeners.forEach(t=>t()),this.cleanupListeners=[],this.progressAnimation?.cancel(),this.subs.unsubscribe(),this.componentRef&&!this.componentRef.hostView.destroyed&&this.componentRef.destroy(),this.toastRef.completeClose(this.closeResult)}closeToast(t,e=!1){if(!(this.destroyed||this.closing)){if(this.restoreFocus(),this.cancelSwipe?.(),this.closing=!0,this.toastRef.beginClose(),this.closeResult=t,clearTimeout(this.autoCloseTimeout),clearTimeout(this.entranceTimeout),this.autoCloseTimeout=void 0,this.progressAnimation?.pause(),this.stopLightFrame(),this.light?.destroy(),this.light=void 0,!this.viewReady||!this.isVisible()||!this.isAnimated()){this.finishClose();return}this.isVisible.set(!1),this.isCollapsing.set(!0),e&&this.isSwipingFinished.set(!0),this.collapseTimeout=setTimeout(()=>this.finishClose(),450)}}onMouseEnter(){!this.isTouchActive&&!this.closing&&this.toastRef.setPauseReason(`hover`,!0)}onMouseLeave(){this.closing||this.toastRef.setPauseReason(`hover`,!1)}onFocusIn(){this.toastRef.setPauseReason(`focus`,!0)}onFocusOut(t){(!(t.relatedTarget instanceof Node)||!this.elementRef.nativeElement.contains(t.relatedTarget))&&this.toastRef.setPauseReason(`focus`,!1)}restoreFocus(){let t=this.elementRef.nativeElement;t.contains(t.ownerDocument.activeElement)&&(this.originElement?.isConnected&&!this.originElement.closest(`[inert], :disabled, [aria-disabled="true"]`)?this.originElement.focus():t.ownerDocument.querySelector(`bx-toast-core:not(:focus-within) button:not(:disabled)`)?.focus())}paintLight(){if(!this.viewReady||this.destroyed||this.closing)return;let t=this.toastSwipeTarget().nativeElement,e=this.emissionColor(),n=t.closest(`.toast-container`);if(!e||!n||this.destroyed)return;let o=this.progressAnimation?.effect?.getComputedTiming().progress??0,a=this.progressElement?this.progressStart*(1-o):.5;if(Math.abs(a-this.lastLightProgress)<.01&&e===this.lastLightColor)return;this.lastLightProgress=a,this.lastLightColor=e;let r={element:t,offsetX:a,offsetY:1,excludeElement:t,color:e,z:48,intensity:1.1,radius:360};this.light?this.light.update(r):this.light=this.bxGlassLightingService.register(n,r)}startLightFrame(){!this.viewReady||this.destroyed||this.closing||!this.emissionColor()||(this.paintLight(),!this.lightFrame&&this.progressAnimation?.playState===`running`&&this.isAnimated()&&(this.lightFrame=this.ngZone.runOutsideAngular(()=>ro(()=>this.destroyed||this.closing||!this.isAnimated()||this.progressAnimation?.playState!==`running`?(this.lightFrame=void 0,!1):(this.paintLight(),!0)))))}stopLightFrame(){this.lightFrame?.(),this.lightFrame=void 0}startVerticalSwipeDetection(){if(this.isTrackingSwipe||!(typeof window<`u`&&(window.matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0)))return;this.isTrackingSwipe=!0;let e=this.toastSwipeTarget().nativeElement,n=e.ownerDocument,o=0,a,r,u=0,m=()=>{let k=a;a=void 0,this.gestureActive.set(!1),k!==void 0&&e.hasPointerCapture(k)&&e.releasePointerCapture(k),this.toastRef.setPauseReason(`gesture`,!1)},f=()=>{a!==void 0&&(m(),this.swipeMotion.retarget([0],!this.isAnimated()))},P=k=>{if(this.closing||a!==void 0||!k.isPrimary||k.button!==0||k.pointerType!==`touch`)return;let z=k.target;z instanceof Element&&z.closest(`button, a, input, select, textarea, [role="button"], [contenteditable="true"]`)||(u=e.offsetHeight/3,a=k.pointerId,o=k.clientY-this.currentTranslateY(),this.gestureActive.set(!0),r=new Yh(o,k.timeStamp),this.swipeMotion.track([this.currentTranslateY()]),this.toastRef.setPauseReason(`gesture`,!0),e.setPointerCapture(a))},O=k=>{if(k.pointerId!==a)return;r?.update(k.clientY,k.timeStamp);let z=k.clientY-o,X=this.isBottom()?1:-1,me=Math.max(0,z*X)*X;me&&k.cancelable&&k.preventDefault(),this.swipeMotion.track([me],[r?.velocity(k.timeStamp)??0])},R=k=>{if(k.pointerId!==a)return;r?.update(k.clientY,k.timeStamp);let z=k.clientY-o,X=r?.velocity(k.timeStamp)??0,me=this.isBottom()?1:-1,Se=pO(z,X,u),le=z*me>0&&X*me>=0&&Se*me>u;m(),le?this.closeToast(void 0,!0):this.swipeMotion.retarget([0],!this.isAnimated())},F=k=>{k.pointerId===a&&f()},K=k=>{k.key===`Escape`&&a!==void 0&&(k.preventDefault(),f())},te=()=>{n.hidden&&f()};this.cancelSwipe=f,e.addEventListener(`pointerdown`,P,{passive:!1}),e.addEventListener(`pointermove`,O,{passive:!1}),e.addEventListener(`pointerup`,R),e.addEventListener(`pointercancel`,F),e.addEventListener(`lostpointercapture`,F),n.addEventListener(`keydown`,K),n.addEventListener(`visibilitychange`,te),n.defaultView?.addEventListener(`blur`,f),this.swipeCleanupListeners=()=>{f(),this.cancelSwipe=void 0,e.removeEventListener(`pointerdown`,P),e.removeEventListener(`pointermove`,O),e.removeEventListener(`pointerup`,R),e.removeEventListener(`pointercancel`,F),e.removeEventListener(`lostpointercapture`,F),n.removeEventListener(`keydown`,K),n.removeEventListener(`visibilitychange`,te),n.defaultView?.removeEventListener(`blur`,f)}}stopVerticalSwipeDetection(){this.isTrackingSwipe&&(this.isTrackingSwipe=!1,this.swipeCleanupListeners&&(this.swipeCleanupListeners(),this.swipeCleanupListeners=null))}monitorInputType(){if(this.globalResizeCleanup)return;let t=e=>{let n=e.pointerType===`touch`;n&&!this.isTouchActive?(this.isTouchActive=!0,this.toastRef.setPauseReason(`hover`,!1),this.startVerticalSwipeDetection()):!n&&this.isTouchActive&&(this.isTouchActive=!1,this.stopVerticalSwipeDetection())};window.addEventListener(`pointerdown`,t),this.globalResizeCleanup=()=>window.removeEventListener(`pointerdown`,t)}resetLifetime(){clearTimeout(this.autoCloseTimeout),this.autoCloseTimeout=void 0,this.progressAnimation?.cancel(),this.progressAnimation=void 0,this.progressElement=void 0,this.stopLightFrame();let t=this.config().durationInMs??0;this.lifetimeMs=Number.isFinite(t)?Math.max(0,t):0,this.remainingMs=this.lifetimeMs,this.startTimer()}startTimer(){if(!(!this.viewReady||this.destroyed||this.closing||this.toastRef.paused()||this.lifetimeMs<=0||this.autoCloseTimeout!==void 0)){if(this.remainingMs<=0){this.closeToast();return}this.timerStartTime=Date.now(),this.autoCloseTimeout=setTimeout(()=>{this.autoCloseTimeout=void 0,this.remainingMs=0,this.closeToast()},this.remainingMs)}}pauseTimer(){this.autoCloseTimeout!==void 0&&(clearTimeout(this.autoCloseTimeout),this.autoCloseTimeout=void 0,this.remainingMs=Math.max(0,this.remainingMs-(Date.now()-this.timerStartTime)))}syncProgressAnimation(t){if(t===this.progressElement&&this.progressAnimation)return;this.progressAnimation?.cancel(),this.progressAnimation=void 0,this.progressElement=t;let e=this.toastSwipeTarget().nativeElement;if(!t||this.lifetimeMs<=0){this.progressStart=1,e.style.removeProperty(`--bx-toast-progress`);return}let n=Math.max(0,this.remainingMs-(this.autoCloseTimeout===void 0?0:Date.now()-this.timerStartTime));if(this.progressStart=n/this.lifetimeMs,e.style.setProperty(`--bx-toast-progress`,String(this.progressStart)),typeof e.animate!=`function`||n<=0)return;let o={duration:n,fill:`forwards`};this.progressAnimation=e.ownerDocument.defaultView?.CSS?.registerProperty?e.animate([{"--bx-toast-progress":this.progressStart},{"--bx-toast-progress":0}],o):t.animate([{transform:`scaleX(${this.progressStart})`},{transform:`scaleX(0)`}],o),this.toastRef.paused()&&this.progressAnimation.pause()}finishClose(){this.hasEmittedClose||(this.hasEmittedClose=!0,clearTimeout(this.collapseTimeout),this.toastRef.completeClose(this.closeResult))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-toast-core`]],viewQuery:function(e,n){e&1&&Ak(n.dynamicContainer,Bs,5,go$1)(n.toastSwipeTarget,Hs,5)(n.animatorWrapper,js,5)(n.progressBar,Ws,5),e&2&&Mb$1(4)},hostBindings:function(e,n){e&1&&xo$1(`mouseenter`,function(){return n.onMouseEnter()})(`mouseleave`,function(){return n.onMouseLeave()})(`focusin`,function(){return n.onFocusIn()})(`focusout`,function(a){return n.onFocusOut(a)})},decls:9,vars:27,consts:[[`animatorWrapper`,``],[`toastSwipeTarget`,``],[`dynamicContainer`,``],[`progressBar`,``],[1,`toast-animator`],[1,`toast-slot`],[`bxSurface`,``,1,`toast-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`,`bxSurfaceQuality`,`ngClass`,`inert`],[`type`,`button`,1,`toast-close-button`],[1,`toast-progress-container`,3,`background`],[`type`,`button`,1,`toast-close-button`,3,`click`],[`name`,`x`,`size`,`20`,3,`color`],[1,`toast-progress-container`],[1,`toast-progress-bar`]],template:function(e,n){e&1&&(hr$2(0,`div`,4,0)(2,`div`,5)(3,`div`,6,1),Ra(5,qs,2,2,`button`,7),ti(6,null,2),Ra(8,$s,3,4,`div`,8),$r$1()()()),e&2&&(eo(`collapsing`,n.isCollapsing())(`is-bottom`,n.isBottom()),cd$1(3),zn(`touch-action`,n.config().swipeToDismiss!==!1?`pan-x pinch-zoom`:null)(`transform`,n.toastrTransform())(`--%NS%bx-toast-bg`,n.simpleToastSurface())(`--%NS%bx-toast-emission`,n.emissionColor()),eo(`show`,n.isVisible())(`no-animate`,!n.isAnimated())(`is-manipulating`,!n.isSwipingFinished()&&(n.gestureActive()||n.currentTranslateY()!==0))(`has-emission`,!!n.emissionColor()),zo$1(`bxBorder`,n.config().border)(`bxSurfaceGlassiness`,n.config().hasDefaultBackground===!1?`off`:n.config().glassiness??`auto`)(`bxSurfaceQuality`,n.config().glassQuality??`enhanced`)(`ngClass`,n.wrapperClasses())(`inert`,!n.isVisible()),cd$1(2),Na(n.showCloseButton()?5:-1),cd$1(3),Na(n.config().durationInMs&&n.showProgressBar()&&n.progressBarCssVar()&&n.progressBarBgCssVar()?8:-1))},dependencies:[CD,JD,iN,r_],styles:[`
[_nghost-%COMP%] {
  display: block;
  width: 100%;
}
  .toast-container {
  position: fixed;
  z-index: 9999;
  display: flex;
  pointer-events: none;
}
@media (max-width: 768px) {
    .toast-container {
    left: 1rem !important;
    right: 1rem !important;
    width: calc(100% - 2rem);
  }
}
  .toast-container-top-right {
  top: var(--%NS%bx-space-4, 1rem);
  right: var(--%NS%bx-space-4, 1rem);
  flex-direction: column;
  align-items: flex-end;
}
  .toast-container-top-left {
  top: var(--%NS%bx-space-4, 1rem);
  left: var(--%NS%bx-space-4, 1rem);
  flex-direction: column;
  align-items: flex-start;
}
  .toast-container-top-center {
  top: var(--%NS%bx-space-4, 1rem);
  left: 50%;
  transform: translateX(-50%);
  flex-direction: column;
  align-items: center;
}
  .toast-container-bottom-right {
  bottom: var(--%NS%bx-space-4, 1rem);
  right: var(--%NS%bx-space-4, 1rem);
  flex-direction: column-reverse;
  align-items: flex-end;
}
  .toast-container-bottom-left {
  bottom: var(--%NS%bx-space-4, 1rem);
  left: var(--%NS%bx-space-4, 1rem);
  flex-direction: column-reverse;
  align-items: flex-start;
}
  .toast-container-bottom-center {
  bottom: var(--%NS%bx-space-4, 1rem);
  left: 50%;
  transform: translateX(-50%);
  flex-direction: column-reverse;
  align-items: center;
}
@media (max-width: 768px) {
    .toast-container[class*=-top-] {
    top: var(--%NS%bx-space-4, 1rem) !important;
    bottom: auto !important;
    flex-direction: column !important;
    transform: none !important;
    align-items: center !important;
  }
    .toast-container[class*=-bottom-] {
    bottom: var(--%NS%bx-space-4, 1rem) !important;
    top: auto !important;
    flex-direction: column-reverse !important;
    transform: none !important;
    align-items: center !important;
  }
}
@property --%NS%bx-toast-progress { syntax: "<number>"; inherits: true; initial-value: 1; }
.toast-animator[_ngcontent-%COMP%] {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.4s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1), margin 0.4s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  margin-bottom: var(--%NS%bx-space-4, 1rem);
}
.toast-animator.is-bottom[_ngcontent-%COMP%] {
  margin-bottom: 0;
  margin-top: var(--%NS%bx-space-4, 1rem);
}
.toast-animator.collapsing[_ngcontent-%COMP%] {
  grid-template-rows: 0fr;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
}
.toast-wrapper[_ngcontent-%COMP%] {
  position: relative;
  visibility: hidden;
  min-height: 0;
  overflow: hidden;
}
.toast-wrapper.default-wrapper[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-toast-bg, var(--%NS%bx-bg-surface));
  color: var(--%NS%bx-toast-text, var(--%NS%bx-text-primary));
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  box-shadow: var(--%NS%bx-shadow-toast, 0 4px 12px rgba(0, 0, 0, 0.15));
  width: 24rem;
  max-width: 100%;
}
.toast-wrapper.default-wrapper.no-bg[_ngcontent-%COMP%] {
  background-color: transparent;
}
.toast-wrapper.anim-dir-top[_ngcontent-%COMP%] {
  transform: translateY(-12px) scale(0.985);
}
.toast-wrapper.anim-dir-bottom[_ngcontent-%COMP%] {
  transform: translateY(12px) scale(0.985);
}
.toast-wrapper.show[_ngcontent-%COMP%] {
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0) scale(1);
  transition: transform 0.4s linear(0, 0.22 12%, 0.66 34%, 0.94 58%, 1.012 78%, 1);
}
.toast-wrapper.no-animate[_ngcontent-%COMP%] {
  transition: none !important;
}
.toast-wrapper.no-animate[_ngcontent-%COMP%]:not(.is-manipulating) {
  transform: none !important;
}
@media (max-width: 768px) {
  .toast-wrapper.default-wrapper[_ngcontent-%COMP%] {
    width: 100%;
  }
}
.toast-slot[_ngcontent-%COMP%] {
  min-block-size: 0;
}
.toast-animator.collapsing[_ngcontent-%COMP%]   .toast-slot[_ngcontent-%COMP%] {
  overflow: clip;
}
.toast-animator.collapsing[_ngcontent-%COMP%]   .toast-wrapper[_ngcontent-%COMP%] {
  visibility: visible;
}
.toast-animator.collapsing[_ngcontent-%COMP%]   .toast-wrapper[_ngcontent-%COMP%]:not(.is-manipulating) {
  transition: transform 0.4s linear(0, 0.22 12%, 0.66 34%, 0.94 58%, 1.012 78%, 1);
}
.toast-wrapper.show.is-manipulating[_ngcontent-%COMP%] {
  transition: none;
}
.toast-close-button[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 0.5rem;
  inset-inline-end: 0.5rem;
  min-inline-size: var(--%NS%bx-space-8, 2rem);
  min-block-size: var(--%NS%bx-space-8, 2rem);
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}
.toast-progress-container[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  pointer-events: none;
}
.toast-progress-bar[_ngcontent-%COMP%] {
  height: 100%;
  width: 100%;
  opacity: 0.6;
  transform: scaleX(var(--%NS%bx-toast-progress, 1));
  transform-origin: left;
}
.toast-wrapper[_ngcontent-%COMP%]:has(> .toast-progress-container) {
  --%NS%bx-toast-light-x: calc(var(--%NS%bx-toast-progress, 1) * 100%);
}
.toast-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-toast-bg, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%bx-toast-text, var(--%NS%bx-text-primary));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-toast, 0 4px 12px rgba(0, 0, 0, 0.15));
  --%NS%bx-glass-min-opacity: var(--%NS%bx-toast-min-opacity, 0);
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-toast-min-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-toast-refraction-strength, 0.88);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-toast-refraction-dispersion, 0.26);
  --%NS%bx-refraction-reflection-opacity: 0.35;
  --%NS%bx-refraction-reflection-overhang: var(--%NS%bx-space-4, 1rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-xl, 1rem);
}
@supports (corner-shape: superellipse(1.5)) {
  .toast-wrapper[data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.toast-close-button[_ngcontent-%COMP%] {
  width: 2rem;
  height: 2rem;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: inherit;
}
.toast-close-button[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.toast-wrapper.no-bg[data-bx-surface][_ngcontent-%COMP%] {
  background: transparent !important;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  border-color: transparent;
  --%NS%bx-glass-shadow: none;
}
.toast-wrapper.no-bg[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-decoration-opacity: 0;
}
.toast-wrapper.has-emission[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: inherit;
  pointer-events: none;
  z-index: -1;
  background:
    radial-gradient(
      ellipse at var(--%NS%bx-toast-light-x, 50%) 100%,
      color-mix(in srgb, var(--%NS%bx-toast-emission) 22%, transparent),
      transparent 65%);
}
.toast-wrapper.has-emission[_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-toast, 0 4px 12px rgba(0, 0, 0, 0.15)), 0 8px 24px -16px color-mix(in srgb, var(--%NS%bx-toast-emission) 55%, transparent);
}
@media (forced-colors: active), (prefers-contrast: more) {
  .toast-wrapper.has-emission[_ngcontent-%COMP%]::after {
    display: none;
  }
  .toast-wrapper.has-emission[_ngcontent-%COMP%] {
    --%NS%bx-glass-shadow: none;
  }
}`],changeDetection:1})};var hr=new M(`TOAST_DATA`);var sn=class i{injector=h(de);applicationRef=h(vo$1);environmentInjector=h(mt);document=h(Y);toastrGlobalSettingsService=h(vt);toastQueue=[];activeToasts=/* @__PURE__ */ new Set;containers=/* @__PURE__ */ new WeakMap;activePauses=0;isProcessingQueue=!1;queueToast(t,e){let n=this.resolveConfig(e),o=new pt(n),a=n.modal,r=a?a.modalContainerElement:this.document.body,u=new Re;if(!r)return o.completeClose(),o;let m=()=>{if(u.unsubscribe(),o.state()!==`closed`){if(a&&a.modalContainerElement!==r){o.completeClose();return}this.buildAndAttachToast(t,o,r)}};return u.add(o.afterClosed$.pipe(vs$1(1)).subscribe(()=>{let f=this.toastQueue.indexOf(m);f!==-1&&this.toastQueue.splice(f,1),this.processQueue()})),a?.afterClosed().pipe(vs$1(1),tr(o.afterClosed$)).subscribe(()=>o.completeClose()),this.toastQueue.push(m),this.processQueue(),o}queueSuccess(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`success`},closeButtonColor:`text-success`,progressBarColor:`text-success`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueInfo(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`info`},closeButtonColor:`text-info`,progressBarColor:`text-info`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueWarning(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`warn`},closeButtonColor:`text-warn`,progressBarColor:`text-warn`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueDanger(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`danger`},closeButtonColor:`text-danger`,progressBarColor:`text-danger`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}processQueue(){if(!(this.isProcessingQueue||this.activePauses>0)){this.isProcessingQueue=!0;try{for(;this.activePauses===0&&this.activeToasts.size<this.toastrGlobalSettingsService.maxOpened()&&this.toastQueue.length>0;)this.toastQueue.shift()?.()}finally{this.isProcessingQueue=!1}}}buildAndAttachToast(t,e,n){let o=de.create({providers:[{provide:hr,useValue:e.config().data},{provide:pt,useValue:e}],parent:this.injector}),a=Id$1(ri,{environmentInjector:this.environmentInjector,elementInjector:o}),r=Id$1(t,{environmentInjector:this.environmentInjector,elementInjector:o}),u=new Re,m=e.paused();if(a.instance.componentRef=r,e.state()===`closed`){a.destroy();return}this.activeToasts.add(a),m&&this.activePauses++,u.add(e.onPause$.subscribe(()=>{m||(m=!0,this.activePauses++)})),u.add(e.onResume$.subscribe(()=>{m&&(m=!1,this.activePauses=Math.max(0,this.activePauses-1),this.activePauses===0&&this.processQueue())})),u.add(e.afterClosed$.pipe(vs$1(1)).subscribe(()=>{m&&(m=!1,this.activePauses=Math.max(0,this.activePauses-1)),this.finalizeToast(a)})),a.onDestroy(()=>{e.completeClose(),u.unsubscribe()}),e.attach(f=>a.instance.closeToast(f)),this.applicationRef.attachView(a.hostView),this.getContainer(n,e.config().position??`top-right`).appendChild(a.location.nativeElement),r.instance.onToastInit?.()}finalizeToast(t){this.activeToasts.delete(t)&&(this.applicationRef.detachView(t.hostView),t.location.nativeElement.remove(),t.hostView.destroyed||t.destroy(),this.processQueue())}getContainer(t,e){let n=this.containers.get(t)??/* @__PURE__ */ new Map,o=n.get(e);if(o)return o;let a=this.document.createElement(`div`);return a.classList.add(`toast-container`,`toast-container-${e}`),t.appendChild(a),n.set(e,a),this.containers.set(t,n),a}resolveConfig(t){let e=t?.animate??this.toastrGlobalSettingsService.animate();return s(r({},t),{position:t?.position??this.toastrGlobalSettingsService.position(),glassiness:t?.glassiness??this.toastrGlobalSettingsService.glassiness(),glassQuality:t?.glassQuality??this.toastrGlobalSettingsService.glassQuality(),animate:e,border:t?.border?r({},t.border):void 0,wrapperClass:t?.wrapperClass??this.toastrGlobalSettingsService.wrapperClass(),durationInMs:t?.durationInMs??this.toastrGlobalSettingsService.durationInMs(),swipeToDismiss:t?.swipeToDismiss??this.toastrGlobalSettingsService.swipeToDismiss(),showCloseButton:t?.showCloseButton??this.toastrGlobalSettingsService.showCloseButton(),closeLabel:t?.closeLabel??this.toastrGlobalSettingsService.closeLabel(),closeButtonColor:t?.closeButtonColor??this.toastrGlobalSettingsService.closeButtonColor(),showProgressBar:t?.showProgressBar??this.toastrGlobalSettingsService.showProgressBar(),progressBarColor:t?.progressBarColor??this.toastrGlobalSettingsService?.progressBarColor()})}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};var fr={text:0,icon:.45,outlined:.45,tonal:.95,filled:1.1};var xr={primary:1,accent:1,success:1,info:1,warn:1.04,danger:1.1,grayscale:.35};var vr={z:32,intensity:1.2,radius:152};var St={inlineStretch:.025,blockCompression:.08,peakPressure:1.1,maxFillVelocity:4,lensOpacity:1,lensVisibilityThreshold:.025};var Et=class i{elementRef=h(Ce);static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxButtonIcon`,``]]})};function yr(i,t,e){return fr[i===`text`?`text`:t?`outlined`:i===`tonal`?`tonal`:i===`icon`?`icon`:`filled`]*xr[e]}function Sr(i,t,e){let n=e.createElement(`canvas`);n.width=n.height=1;let o=n.getContext(`2d`,{willReadFrequently:!0});if(!o)return;let a=z=>(o.clearRect(0,0,1,1),o.fillStyle=z,o.fillRect(0,0,1,1),Array.from(o.getImageData(0,0,1,1).data)),r=a(i),u=a(t);if(u[3]!==255||r[3]===0)return;let m=r[3]/255,f=z=>z.slice(0,3).reduce((X,me,Se)=>{let le=me/255;return X+(le<=.04045?le/12.92:((le+.055)/1.055)**2.4)*[.2126,.7152,.0722][Se]},0),P=(z,X,me)=>z.slice(0,3).map((Se,le)=>Se+(X[le]-Se)*me),O=z=>{let X=f(P(z,r,m)),me=f(z);return(Math.max(X,me)+.05)/(Math.min(X,me)+.05)},R=O([0,0,0])>O([255,255,255])?[0,0,0]:[255,255,255],F=Math.min(5.5,O(R)),K=u.slice(0,3);if(O(K)<F){let z=0,X=1;for(let me=0;me<16;me++){let Se=(z+X)/2;O(P(K,R,Se))<F?z=Se:X=Se}K=P(K,R,X)}let te=0,k=.32;for(let z=0;z<16;z++){let X=(te+k)/2;O(P(K,r,X))>=F?te=X:k=X}return`rgb(${P(K,r,te).map(z=>z.toFixed(3)).join(` `)})`}function mo(i){let e=2*(Number.isFinite(i)?Math.max(0,Math.min(1,i)):0)-1;return(Math.asin(e)+e*Math.sqrt(Math.max(0,1-e*e))+Math.PI/2)/Math.PI}function _r(i){let t=Number.isFinite(i)?Math.max(0,Math.min(1,i)):0;return 8*Math.sqrt(t*(1-t))/Math.PI}function Cr(i,t){let e=i.ownerDocument.createTreeWalker(i,NodeFilter.SHOW_TEXT),n=!1,o=!1,a=e.nextNode();for(;a;){if(!t.contains(a)&&a.textContent?.trim()&&Us(a,i)&&(t.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_PRECEDING?n=!0:o=!0,n&&o))return null;a=e.nextNode()}return n?`end`:o?`start`:null}function Us(i,t){let e=i.parentElement;for(;e&&e!==t;){let n=getComputedStyle(e);if(n.display===`none`||n.visibility===`hidden`)return!1;e=e.parentElement}return!0}function Gs(i,t){if(i&1&&Oa(0,`bx-icon`,1),i&2){let e=qo$1();zo$1(`name`,e.data()?.icon??`check`)}}var si=class i extends yt{i18n=h(yD,{optional:!0});message=B$1(()=>zee(this.data()?.content,this.i18n));static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-button-feedback-toast`]],features:[vt$1],decls:4,vars:4,consts:[[1,`button-feedback`],[`aria-hidden`,`true`,3,`name`],[`role`,`status`]],template:function(e,n){e&1&&(hr$2(0,`div`,0),Ra(1,Gs,1,1,`bx-icon`,1),hr$2(2,`span`,2),zA(3),$r$1()()),e&2&&(eo(`icon-end`,n.data()?.iconPlacement===`end`),cd$1(),Na(n.data()?.showIcon!==!1?1:-1),cd$1(2),qk(n.message()))},dependencies:[r_],styles:[`
.button-feedback[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-4, 1rem);
  color: var(--%NS%bx-text-primary);
  overflow-wrap: anywhere;
}
.button-feedback.icon-end[_ngcontent-%COMP%] {
  flex-direction: row-reverse;
}
.button-feedback[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  flex: none;
  --%NS%bx-icon-size: var(--%NS%bx-geometry-icon-md, 1.25rem);
}`]})};var Mr=new M(`BX_BUTTON_DEFAULTS`,{providedIn:`root`,factory:()=>({})});var Cn=class i{liveAnnouncer=h(Nj);clipboard=h(gr);document=h(Y);elementRef=h(Ce);defaults=h(Mr);i18n=h(yD,{optional:!0});modalRef=h(B,{optional:!0});toastrService=h(sn);source=X(void 0);config=B$1(()=>{let t=this.buttonType()===`copy`?this.defaults.copy:this.defaults.confirm,e=this.buttonType()===`copy`?this.source()?.copy():this.source()?.confirm(),n=e?.toast??t?.toast;return s(r(r({},t),e),{toast:typeof n==`object`?r(r({},typeof t?.toast==`object`?t.toast:{}),n):n})});succeeded=X(!1);holding=X(!1);progress=X(0);blocked=B$1(()=>this.source()?.blocked()??!1);requiresHold=B$1(()=>this.buttonType()===`confirm`&&!!this.config().holdToConfirm);holdDurationMs=B$1(()=>{let t=this.config().holdDurationMs??1e3;return Number.isFinite(t)?Math.max(0,t):1e3});holdDescription=B$1(()=>this.requiresHold()?zee(this.config().holdLabel??`Hold to confirm`,this.i18n):null);buttonType=B$1(()=>this.source()?.type()??`default`);previousType=`default`;pointerId;holdKey;holdStarted;holdConfig;stopFrame;resetTimer;armedTimer;armed=!1;constructor(){let t=this.elementRef.nativeElement,e=a=>this.activate(a),n=new AbortController,o={signal:n.signal};this.document.defaultView&&(t.addEventListener(`click`,e,s(r({},o),{capture:!0})),t.addEventListener(`pointerdown`,a=>this.pointerDown(a),o),t.addEventListener(`pointermove`,a=>this.pointerMove(a),o),t.addEventListener(`pointerup`,a=>this.pointerUp(a),o),t.addEventListener(`pointercancel`,a=>this.pointerCancel(a),o),t.addEventListener(`lostpointercapture`,a=>this.pointerCancel(a),o),t.addEventListener(`keydown`,a=>this.keyDown(a),o),t.addEventListener(`keyup`,a=>this.keyUp(a),o),t.addEventListener(`blur`,()=>this.blur(),o),this.document.defaultView.addEventListener(`blur`,()=>this.blur(),o),this.document.addEventListener(`visibilitychange`,()=>this.visibilityChanged(),o),this.document.addEventListener(`keydown`,a=>{a.key===`Escape`&&this.blur()},o)),$e$1(()=>{let a=this.buttonType();this.config(),this.blocked(),a!==this.previousType&&(this.previousType=a,clearTimeout(this.resetTimer),this.succeeded.set(!1)),this.cancelHold(),this.clearArmed()}),h(ge).onDestroy(()=>{n.abort(),this.cancelHold(),clearTimeout(this.resetTimer),clearTimeout(this.armedTimer)})}connect(t){this.source.set(t)}pointerDown(t){!this.requiresHold()||this.blocked()||this.succeeded()||t.button!==0||!t.isPrimary||this.holdStarted!==void 0||(this.pointerId=t.pointerId,this.elementRef.nativeElement.setPointerCapture?.(t.pointerId),this.startHold())}pointerMove(t){if(t.pointerId!==this.pointerId)return;let e=this.elementRef.nativeElement.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&this.cancelHold()}pointerUp(t){t.pointerId===this.pointerId&&this.cancelHold()}pointerCancel(t){t.pointerId===this.pointerId&&this.cancelHold()}keyDown(t){if(t.key===`Escape`){this.cancelHold(),this.clearArmed();return}if([` `,`Enter`].includes(t.key)){if(t.repeat&&this.buttonType()!=="default"){t.preventDefault();return}this.requiresHold()&&(t.preventDefault(),!(this.blocked()||this.succeeded()||this.holdStarted!==void 0)&&(this.holdKey=t.key,this.startHold()))}}keyUp(t){!this.requiresHold()||![` `,`Enter`].includes(t.key)||(t.preventDefault(),t.key===this.holdKey&&this.cancelHold())}blur(){this.cancelHold(),this.clearArmed()}visibilityChanged(){this.document.hidden&&this.blur()}activate(t){if(this.buttonType()!=="default"&&(t.preventDefault(),t.stopImmediatePropagation(),!(this.blocked()||this.succeeded()))){if(this.buttonType()===`copy`){this.copy();return}if(!this.requiresHold()){this.complete();return}t.detail===0&&(this.armed?(this.clearArmed(),this.complete()):(this.armed=!0,this.liveAnnouncer.announce(zee(this.config().armedLabel??`Activate again to confirm`,this.i18n),`polite`),this.armedTimer=setTimeout(()=>this.clearArmed(),5e3)))}}copy(){let t=this.config().text??``,e=!1;try{e=this.clipboard.copy(typeof t==`function`?t():t)}catch{e=!1}e?this.complete():(this.liveAnnouncer.announce(zee(this.config().errorLabel??`Copy failed`,this.i18n),`polite`),this.source()?.copyFailed())}startHold(){this.clearArmed(),this.holdStarted=performance.now(),this.holdConfig=this.config(),this.holding.set(!0),this.progress.set(0);let t=this.config().holdingText;t!==void 0&&this.liveAnnouncer.announce(zee(t,this.i18n),`polite`),this.stopFrame=ro(()=>{if(this.holdStarted===void 0||this.config()!==this.holdConfig||!this.requiresHold()||this.blocked()||this.document.hidden)return this.cancelHold(),!1;let e=this.holdFraction();return this.progress.set(e),e>=1?(this.cancelHold(),this.complete(),!1):!0})}holdFraction(){let t=this.holdDurationMs();return this.holdStarted===void 0?0:t===0?1:Math.min(1,(performance.now()-this.holdStarted)/t)}cancelHold(){let t=this.pointerId,e=this.elementRef.nativeElement;this.pointerId=void 0,this.holdKey=void 0,this.holdStarted=void 0,this.holdConfig=void 0,this.holding.set(!1),this.stopFrame?.(),this.stopFrame=void 0,this.progress.set(0),t!==void 0&&e.hasPointerCapture?.(t)&&e.releasePointerCapture(t)}clearArmed(){this.armed=!1,clearTimeout(this.armedTimer),this.armedTimer=void 0}complete(){let t=this.config(),e=t.successLabel??t.successText??(this.buttonType()===`copy`?`Copied to clipboard`:`Confirmed`),n=t.resetAfterMs??1600,o=t.toast;if(this.succeeded.set(!0),o||this.liveAnnouncer.announce(zee(e,this.i18n),`polite`),clearTimeout(this.resetTimer),this.resetTimer=setTimeout(()=>{this.succeeded.set(!1)},Number.isFinite(n)?Math.max(0,n):1600),o){let a=typeof o==`object`?o:{};this.toastrService.queueToast(si,{position:a.position??`bottom-right`,modal:this.modalRef??void 0,durationInMs:a.durationInMs??2400,showCloseButton:a.durationInMs===0,showProgressBar:!1,data:s(r({},a),{content:a.content??e})})}this.buttonType()===`copy`?this.source()?.copied():this.source()?.confirmed()}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac})};var Ks=[`holdLens`];var Zs=[`holdFill`];var Xs=[`actionIcon`];var Ys=[`contentWrapper`];var Qs=[`label`];var Js=[[[``,`bxIconStart`,``]],`*`,[[``,`bxIconEnd`,``]]];var el=[`[bxIconStart]`,`*`,`[bxIconEnd]`];function tl(i,t){if(i&1&&(hr$2(0,`span`,16),Oa(1,`span`,17,3),$r$1()),i&2){let e=qo$1(2);cd$1(),zo$1(`bxSurfaceGlassiness`,e.glassiness()??`auto`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)(`bxSurfaceLightingTarget`,e.elementRef.nativeElement)}}function nl(i,t){if(i&1&&(hr$2(0,`span`,14),Oa(1,`span`,15,2),$r$1(),Ra(3,tl,3,4,`span`,16)),i&2){let e=qo$1();cd$1(3),Na(e.surfaceEffects()?3:-1)}}function il(i,t){if(i&1&&Oa(0,`bx-loading-spinner`,8),i&2){let e=qo$1();zo$1(`size`,e.spinnerSize())(`decorative`,!0)}}function ol(i,t){if(i&1&&Oa(0,`bx-icon`,10,4),i&2){let e=qo$1();zo$1(`name`,e.buttonActionService.succeeded()?e.buttonActionService.config().successIcon??`check`:e.buttonActionService.config().icon??(e.buttonActionService.buttonType()===`copy`?`copy`:`shield-check`))}}function al(i,t){if(i&1&&(hr$2(0,`span`,18),zA(1),$r$1()),i&2){let e=qo$1();eo(`is-active`,e.buttonActionService.holding()&&!e.buttonActionService.succeeded()),xr$1(`aria-hidden`,e.buttonActionService.holding()&&!e.buttonActionService.succeeded()?null:!0),cd$1(),qk(e.holdingText())}}function rl(i,t){if(i&1&&(hr$2(0,`span`,18),zA(1),$r$1()),i&2){let e=qo$1();eo(`is-active`,e.buttonActionService.succeeded()),xr$1(`aria-hidden`,e.buttonActionService.succeeded()?null:!0),cd$1(),qk(e.successText())}}function sl(i,t){if(i&1&&Oa(0,`bx-icon`,10,4),i&2){let e=qo$1();zo$1(`name`,e.buttonActionService.succeeded()?e.buttonActionService.config().successIcon??`check`:e.buttonActionService.config().icon??(e.buttonActionService.buttonType()===`copy`?`copy`:`shield-check`))}}var we=class i{bxBorderDirective=h(CD);bxA11yService=h(Uo$1);i18n=h(yD,{optional:!0});bxGlassLightingService=h(e_);buttonActionService=h(Cn);elementRef=h(Ce);visualSlots=B$1(()=>{let t=/* @__PURE__ */ new Map;for(let e of[...this.projectedVisuals(),...this.markedVisuals(),...this.buttonIconVisuals()])t.set(e.nativeElement,e);return[...t.values()]});projectedIcon=yw(r_);iconElement=yw(r_,{read:Ce});iconContent=yw(ni);customIcon=yw(Et);holdLens=Yq(`holdLens`);holdFill=Yq(`holdFill`);actionIconElement=Yq(`actionIcon`,{read:Ce});contentWrapper=Yq.required(`contentWrapper`);label=Yq.required(`label`);projectedVisuals=Kq(r_,{read:Ce});markedVisuals=Kq(ni,{read:Ce});buttonIconVisuals=Kq(Et,{read:Ce});configuredRadius=B$1(()=>{let t=this.bxBorderDirective.bxBorder()?.radius;return t!==void 0?`var(--bx-rounded-${t}, ${pE[t]})`:null});holdingText=B$1(()=>{let t=this.buttonActionService.config().holdingText;return t===void 0?void 0:zee(t,this.i18n)});successText=B$1(()=>{let t=this.buttonActionService.config().successText;return t===void 0?void 0:zee(t,this.i18n)});hasStateTexts=B$1(()=>this.holdingText()!==void 0||this.successText()!==void 0);showActionIcon=B$1(()=>this.buttonActionService.buttonType()!=="default"&&this.buttonActionService.config().showIcon!==!1);hasProjectedIcon=B$1(()=>!!this.iconContent()||!!this.customIcon()||!!this.projectedIcon());spinnerSize=X(20);spinnerLeft=X(null);retainSpinner=X(!1);hasLeadingIcon=X(!1);hasTrailingIcon=X(!1);activeText=B$1(()=>this.buttonActionService.succeeded()?this.successText():this.buttonActionService.holding()?this.holdingText():void 0);isAnimated=B$1(()=>!this.bxA11yService.isReducedMotion());isDisabled=B$1(()=>this.disabled()||this.loading()||this.buttonActionService.succeeded());borderConfig=this.bxBorderDirective.bxBorder;buttonType=re(`default`);copyConfig=re();confirmConfig=re();variant=re(`text`);shape=re(`default`);color=re(`primary`);outlined=re(!1);elevated=re(!1);disabled=re(!1,{transform:Ge});loading=re(!1,{transform:Ge});interactive=re(!0,{transform:Ge});surfaceEffects=re(!0,{transform:Ge});glassiness=re(`auto`);copied=vw();copyFailed=vw();confirmed=vw();holdMaterialColors=``;holdLight;holdMotionLens;holdMotionElement;holdWidthMotion;holdPressureMotion;presence;presenceElement;constructor(){this.buttonActionService.connect({type:this.buttonType,copy:this.copyConfig,confirm:this.confirmConfig,blocked:B$1(()=>this.disabled()||this.loading()),copied:()=>this.copied.emit(void 0),copyFailed:()=>this.copyFailed.emit(void 0),confirmed:()=>this.confirmed.emit(void 0)}),ene(()=>({glassiness:this.glassiness(),emissionStrength:yr(this.variant(),this.outlined(),this.color()),emissionSpill:this.variant()===`tonal`&&this.color()!==`grayscale`?`tinted`:void 0,emissionSpillTint:this.color()===`grayscale`?0:this.variant()===`tonal`?.95:[`danger`,`success`,`warn`].includes(this.color())?.18:.88,interactive:this.variant()===`text`||!this.interactive()||this.isDisabled()?!1:void 0,emission:this.variant()!==`text`&&this.interactive()&&!this.isDisabled()?this.color()===`primary`||this.color()===`grayscale`?`var(--bx-primary)`:this.color()===`accent`?`var(--bx-accent)`:`var(--bx-text-${this.color()})`:void 0}),()=>this.surfaceEffects()),Ew(t=>{let e=this.iconContent()?.elementRef.nativeElement??this.customIcon()?.elementRef.nativeElement??this.iconElement()?.nativeElement??this.actionIconElement()?.nativeElement;if(this.projectedIcon()?.size(),this.measureSpinner(e),this.syncVisualSlots(),!e||typeof ResizeObserver>`u`)return;let n=new ResizeObserver(()=>{this.measureSpinner(e),this.syncVisualSlots()});n.observe(this.contentWrapper().nativeElement),n.observe(e),t(()=>n.disconnect())}),Ew(()=>{let t=this.iconContent()?.elementRef.nativeElement??this.customIcon()?.elementRef.nativeElement??this.iconElement()?.nativeElement??this.actionIconElement()?.nativeElement,e=this.loading(),n=this.bxA11yService.isReducedMotion(),o=t!==this.presenceElement;e&&this.retainSpinner.set(!0),o&&(this.presence?.destroy(),this.presenceElement=t,this.presence=t?Wh(t,{initiallyVisible:!e}):void 0),this.presence?.update(!e,n||o)}),Ew(()=>this.syncHoldMotion()),Ew(()=>this.syncHoldLight()),h(ge).onDestroy(()=>{this.presence?.destroy(),this.holdWidthMotion?.destroy(),this.holdPressureMotion?.destroy(),this.holdLight?.destroy()})}releaseSpinner(){this.loading()||this.retainSpinner.set(!1)}onClick(t){this.isDisabled()&&(t.preventDefault(),t.stopImmediatePropagation())}syncHoldLight(){let t=this.holdLens()?.nativeElement,e=this.buttonActionService.progress(),n=this.bxA11yService.isReducedMotion()?e:mo(e);if(!t||!this.buttonActionService.holding()||!this.surfaceEffects()){this.holdLight?.destroy(),this.holdLight=void 0;return}let o=this.elementRef.nativeElement,a=s(r({},vr),{element:o,offsetX:o.matches(`:dir(rtl)`)?1-n:n,excludeElement:o,color:`var(--bx-button-hold-emission)`});this.holdLight?this.holdLight.update(a):this.holdLight=this.bxGlassLightingService.register(o,a)}syncHoldMaterial(t){if(this.outlined()||![`filled`,`fab`,`mini-fab`,`extended-fab`].includes(this.variant())){this.holdMaterialColors=``,Jn(t,{"--bx-button-hold-resolved-fill":``});return}let e=getComputedStyle(t),n=`${e.color}/${e.backgroundColor}`;if(n===this.holdMaterialColors)return;this.holdMaterialColors=n;let o=Sr(e.color,e.backgroundColor,t.ownerDocument);Jn(t,{"--bx-button-hold-resolved-fill":o??``})}syncHoldMotion(){let t=this.holdFill()?.nativeElement,e=this.holdLens()?.nativeElement,n=this.buttonActionService.holding(),o=this.buttonActionService.progress(),a=this.buttonActionService.succeeded(),r$1=this.bxA11yService.isReducedMotion(),u=this.surfaceEffects(),m=r$1?o:mo(o),f=r$1?1:_r(o);t&&n&&this.syncHoldMaterial(this.elementRef.nativeElement),(t!==this.holdMotionElement||e!==this.holdMotionLens)&&(this.holdWidthMotion?.destroy(),this.holdPressureMotion?.destroy(),this.holdMotionElement=t,this.holdMotionLens=e,this.holdWidthMotion=t?es$1([0],([P])=>{let O={"--bx-button-hold-progress":String(Math.max(0,Math.min(1,P)))};Jn(t,O),e&&Jn(e,O,!0)},wo$1.fluid):void 0,this.holdPressureMotion=t?es$1([0],([P])=>{let O=Math.max(-St.peakPressure,Math.min(St.peakPressure,P)),R={"--bx-button-hold-inline-scale":String(1+O*St.inlineStretch),"--bx-button-hold-block-scale":String(1-O*St.blockCompression)};Jn(t,R),e&&Jn(e,s(r({},R),{"--bx-button-hold-lens-opacity":String(Math.max(0,Math.min(1,O))*St.lensOpacity),"--bx-button-hold-lens-visibility":O>St.lensVisibilityThreshold?`visible`:`hidden`}),!0)},wo$1.elastic):void 0),n?this.holdWidthMotion?.track([m],[Math.min(St.maxFillVelocity,f*1e3/Math.max(1,this.buttonActionService.holdDurationMs()))]):this.holdWidthMotion?.retarget([a?1:0],r$1||!u),this.holdPressureMotion?.retarget([n&&!r$1&&u?1:0],r$1||!u)}syncVisualSlots(){let t=this.visualSlots(),e=t.length===1?Cr(this.label().nativeElement,t[0].nativeElement):null;this.hasLeadingIcon.set(e===`start`),this.hasTrailingIcon.set(e===`end`)}measureSpinner(t){let e=this.contentWrapper().nativeElement,n=e.getBoundingClientRect(),o=t?.getBoundingClientRect(),a=t?`offsetWidth`in t?t.offsetWidth:t.clientWidth:0,r=Number(this.projectedIcon()?.size()),u=Number.parseFloat(getComputedStyle(e).width),m=u>0?n.width/u:1;this.spinnerSize.set(a||(Number.isFinite(r)&&r>0?r:20)),this.spinnerLeft.set(o&&m>0?(o.left+o.width/2-n.left)/m:null)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-button`],[`button`,`bx-button`,``],[`a`,`bx-button`,``]],contentQueries:function(e,n,o){e&1&&kd$1(o,n.projectedIcon,r_,5)(o,n.iconElement,r_,5,Ce)(o,n.iconContent,ni,5)(o,n.customIcon,Et,5)(o,n.projectedVisuals,r_,4,Ce)(o,n.markedVisuals,ni,4,Ce)(o,n.buttonIconVisuals,Et,4,Ce),e&2&&Mb$1(7)},viewQuery:function(e,n){e&1&&Ak(n.holdLens,Ks,5)(n.holdFill,Zs,5)(n.actionIconElement,Xs,5,Ce)(n.contentWrapper,Ys,5)(n.label,Qs,5),e&2&&Mb$1(5)},hostVars:27,hostBindings:function(e,n){e&1&&xo$1(`click`,function(a){return n.onClick(a)}),e&2&&(xr$1(`aria-description`,n.buttonActionService.holdDescription())(`disabled`,n.disabled()||n.loading()?!0:null)(`aria-disabled`,n.isDisabled())(`aria-busy`,n.loading()?`true`:null)(`tabindex`,n.disabled()||n.loading()?`-1`:null),RA(`bx-btn bx-btn-`+n.variant()+` bx-btn-color-`+n.color()),zn(`--%NS%bx-button-radius`,n.configuredRadius()),eo(`bx-btn-hold`,n.buttonActionService.requiresHold())(`bx-btn-succeeded`,n.buttonActionService.succeeded())(`bx-btn-capsule`,n.shape()===`capsule`)(`bx-btn-is-outlined`,n.outlined())(`bx-btn-is-elevated`,n.elevated())(`bx-btn-animated`,n.isAnimated())(`bx-btn-non-interactive`,!n.interactive())(`bx-btn-has-icon-start`,n.hasLeadingIcon()||n.showActionIcon()&&n.buttonActionService.config().iconPlacement!==`end`)(`bx-btn-has-icon-end`,n.hasTrailingIcon()||n.showActionIcon()&&n.buttonActionService.config().iconPlacement===`end`))},inputs:{buttonType:[1,`buttonType`],copyConfig:[1,`copyConfig`],confirmConfig:[1,`confirmConfig`],variant:[1,`variant`],shape:[1,`shape`],color:[1,`color`],outlined:[1,`outlined`],elevated:[1,`elevated`],disabled:[1,`disabled`],loading:[1,`loading`],interactive:[1,`interactive`],surfaceEffects:[1,`surfaceEffects`],glassiness:[1,`glassiness`]},outputs:{copied:`copied`,copyFailed:`copyFailed`,confirmed:`confirmed`},features:[to([Cn]),w1([{directive:CD,inputs:[`bxBorder`,`borderConfig`]}])],ngContentSelectors:el,decls:17,vars:18,consts:[[`contentWrapper`,``],[`label`,``],[`holdFill`,``],[`holdLens`,``],[`actionIcon`,``],[1,`bx-btn-content-wrapper`],[`aria-hidden`,`true`,1,`bx-btn-spinner`],[1,`bx-btn-spinner-visual`,3,`presenceHidden`,`bxVisualPresence`],[3,`size`,`decorative`],[1,`bx-btn-label`,3,`bxVisualPresence`,`bxVisualPresenceScale`],[`aria-hidden`,`true`,1,`bx-btn-action-icon`,3,`name`],[1,`bx-btn-action-content`],[1,`bx-btn-default-content`],[1,`bx-btn-state-text`,3,`is-active`],[`aria-hidden`,`true`,1,`bx-btn-hold-track`],[1,`bx-btn-hold-fill`],[`aria-hidden`,`true`,1,`bx-btn-hold-track`,`bx-btn-hold-lens-track`],[`bxSurface`,``,`bxSurfaceLocalRefraction`,``,1,`bx-btn-hold-lens`,`bx-glass-lens`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceLightingTarget`],[1,`bx-btn-state-text`]],template:function(e,n){e&1&&(xd$1(Js),Ra(0,nl,4,1),hr$2(1,`span`,5,0)(3,`span`,6)(4,`span`,7),xo$1(`presenceHidden`,function(){return n.releaseSpinner()}),Ra(5,il,1,2,`bx-loading-spinner`,8),$r$1()(),hr$2(6,`span`,9,1),Ra(8,ol,2,1,`bx-icon`,10),yd$1(9),hr$2(10,`span`,11)(11,`span`,12),yd$1(12,1),$r$1(),Ra(13,al,2,4,`span`,13),Ra(14,rl,2,4,`span`,13),$r$1(),yd$1(15,2),Ra(16,sl,2,1,`bx-icon`,10),$r$1()()),e&2&&(Na(n.buttonActionService.requiresHold()?0:-1),cd$1(),eo(`has-icon`,n.hasProjectedIcon()||n.showActionIcon()),cd$1(2),zn(`left`,n.spinnerLeft(),`px`),cd$1(),zo$1(`bxVisualPresence`,n.loading()),cd$1(),Na(n.loading()||n.retainSpinner()?5:-1),cd$1(),zo$1(`bxVisualPresence`,!n.loading()||n.hasProjectedIcon()||n.showActionIcon())(`bxVisualPresenceScale`,1),cd$1(2),Na(n.showActionIcon()&&n.buttonActionService.config().iconPlacement!==`end`?8:-1),cd$1(2),eo(`has-state-texts`,n.hasStateTexts()),cd$1(),eo(`is-state-hidden`,n.activeText()!==void 0),xr$1(`aria-hidden`,n.activeText()!==void 0?!0:null),cd$1(2),Na(n.holdingText()!==void 0?13:-1),cd$1(),Na(n.successText()!==void 0?14:-1),cd$1(2),Na(n.showActionIcon()&&n.buttonActionService.config().iconPlacement===`end`?16:-1))},dependencies:[$t,Qu$1,r_,JD],styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  text-decoration: none;
  box-sizing: border-box;
  border: var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)) var(--%NS%bx-border-style, solid) transparent;
  --%NS%bx-button-min-block-size: var(--%NS%bx-geometry-control-md, 2.5rem);
  --%NS%bx-button-padding-inline: var(--%NS%bx-space-4, 1rem);
  --%NS%bx-button-icon-size: var(--%NS%bx-geometry-icon-md, 1.25rem);
  --%NS%bx-button-content-envelope: var(--%NS%bx-button-content-block-size, max(1lh, var(--%NS%bx-button-icon-size)));
  --%NS%bx-button-optical-correction: clamp(0px, var(--%NS%bx-button-icon-size, 1.25rem) * var(--%NS%bx-geometry-optical-coefficient, 0.15), var(--%NS%bx-geometry-optical-max, 3px));
  --%NS%bx-glass-radius: var(--%NS%bx-button-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
.bx-btn-animated[_nghost-%COMP%] {
  transition: color 0.1s ease-out, box-shadow 0.1s ease-in-out;
}
.bx-btn-non-interactive[_nghost-%COMP%] {
  cursor: default;
}
[disabled][_nghost-%COMP%], 
[aria-disabled=true][_nghost-%COMP%] {
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none !important;
}
.bx-btn-color-primary[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-primary);
  --%NS%btn-theme-hover: var(--%NS%bx-primary-hover);
  --%NS%btn-theme-active: var(--%NS%bx-primary-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-primary);
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-primary-hover);
  --%NS%btn-theme-active-text: var(--%NS%bx-on-primary-active);
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-primary-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-brand);
  --%NS%btn-theme-border: var(--%NS%bx-border-brand);
}
.bx-btn-color-accent[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-accent);
  --%NS%btn-theme-hover: var(--%NS%bx-accent-hover);
  --%NS%btn-theme-active: var(--%NS%bx-accent-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-accent);
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-accent-hover);
  --%NS%btn-theme-active-text: var(--%NS%bx-on-accent-active);
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-accent-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-accent);
  --%NS%btn-theme-border: var(--%NS%bx-border-accent);
}
.bx-btn-color-danger[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-bg-danger);
  --%NS%btn-theme-hover: var(--%NS%bx-bg-danger-hover);
  --%NS%btn-theme-active: var(--%NS%bx-bg-danger-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-danger, var(--%NS%bx-text-danger));
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-danger-hover, var(--%NS%bx-text-danger));
  --%NS%btn-theme-active-text: var(--%NS%bx-on-danger-active, var(--%NS%bx-text-danger));
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-bg-danger-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
  --%NS%btn-theme-border: var(--%NS%bx-border-danger);
}
.bx-btn-color-success[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-bg-success);
  --%NS%btn-theme-hover: var(--%NS%bx-bg-success-hover);
  --%NS%btn-theme-active: var(--%NS%bx-bg-success-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-success, var(--%NS%bx-text-success));
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-success-hover, var(--%NS%bx-text-success));
  --%NS%btn-theme-active-text: var(--%NS%bx-on-success-active, var(--%NS%bx-text-success));
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-bg-success-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-success-readable, var(--%NS%bx-text-success));
  --%NS%btn-theme-border: var(--%NS%bx-border-success);
}
.bx-btn-color-info[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-bg-info);
  --%NS%btn-theme-hover: var(--%NS%bx-bg-info-hover);
  --%NS%btn-theme-active: var(--%NS%bx-bg-info-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-info, var(--%NS%bx-text-info));
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-info-hover, var(--%NS%bx-text-info));
  --%NS%btn-theme-active-text: var(--%NS%bx-on-info-active, var(--%NS%bx-text-info));
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-bg-info-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-info-readable, var(--%NS%bx-text-info));
  --%NS%btn-theme-border: var(--%NS%bx-border-info);
}
.bx-btn-color-warn[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-bg-warn);
  --%NS%btn-theme-hover: var(--%NS%bx-bg-warn-hover);
  --%NS%btn-theme-active: var(--%NS%bx-bg-warn-active);
  --%NS%btn-theme-text: var(--%NS%bx-on-warn, var(--%NS%bx-text-warn));
  --%NS%btn-theme-hover-text: var(--%NS%bx-on-warn-hover, var(--%NS%bx-text-warn));
  --%NS%btn-theme-active-text: var(--%NS%bx-on-warn-active, var(--%NS%bx-text-warn));
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-bg-warn-subtle);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-warn-readable, var(--%NS%bx-text-warn));
  --%NS%btn-theme-border: var(--%NS%bx-border-warn);
}
.bx-btn-color-grayscale[_nghost-%COMP%] {
  --%NS%btn-theme-base: var(--%NS%bx-bg-element);
  --%NS%btn-theme-hover: var(--%NS%bx-bg-element-hover);
  --%NS%btn-theme-active: var(--%NS%bx-bg-element-active);
  --%NS%btn-theme-text: var(--%NS%bx-text-primary);
  --%NS%btn-theme-tonal-bg: var(--%NS%bx-bg-surface-alt);
  --%NS%btn-theme-tonal-text: var(--%NS%bx-text-primary);
  --%NS%btn-theme-border: var(--%NS%bx-border-strong);
}
.bx-btn-text[_nghost-%COMP%] {
  width: fit-content;
}
.bx-btn-filled[_nghost-%COMP%], 
.bx-btn-tonal[_nghost-%COMP%] {
  --%NS%bx-button-padding-block: var(--%NS%bx-space-2, 0.5rem);
  --%NS%bx-curvature-inset: 0px;
}
@supports (width: calc(1px * sqrt(pow(1em / 1px, 2)))) {
  .bx-btn-filled[_nghost-%COMP%], 
   .bx-btn-tonal[_nghost-%COMP%] {
    --%NS%bx-curvature-inset: calc(clamp(0px, var(--%NS%bx-button-radius, 0.5rem), max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * (var(--%NS%bx-button-padding-block) + var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)))) / 2)) - 1px * sqrt(max(0, pow(clamp(0px, var(--%NS%bx-button-radius, 0.5rem), max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * (var(--%NS%bx-button-padding-block) + var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)))) / 2)) / 1px, 2) - pow(max(0px, var(--%NS%bx-button-content-envelope) / 2 - (max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * (var(--%NS%bx-button-padding-block) + var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)))) / 2) - clamp(0px, var(--%NS%bx-button-radius, 0.5rem), max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * (var(--%NS%bx-button-padding-block) + var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)))) / 2)))) / 1px, 2))));
  }
}
.bx-btn-filled[_nghost-%COMP%], 
.bx-btn-tonal[_nghost-%COMP%] {
  --%NS%bx-curvature-inset-clearance: max(0px, var(--%NS%bx-curvature-inset) + (var(--%NS%bx-space-1, 0.25rem)));
  padding-block: var(--%NS%bx-button-padding-block);
  padding-inline: max(var(--%NS%bx-curvature-inset-clearance), var(--%NS%bx-button-padding-inline));
  min-block-size: var(--%NS%bx-button-min-block-size);
  border-radius: var(--%NS%bx-button-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-btn-filled[_nghost-%COMP%], 
   .bx-btn-tonal[_nghost-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-btn-icon[_nghost-%COMP%], 
.bx-btn-fab[_nghost-%COMP%], 
.bx-btn-mini-fab[_nghost-%COMP%] {
  --%NS%bx-button-radius: var(--%NS%bx-rounded-pill, 9999px);
  padding: 0;
  border-radius: var(--%NS%bx-button-radius);
}
.bx-btn-icon[_nghost-%COMP%]   .bx-btn-content-wrapper[_ngcontent-%COMP%], 
.bx-btn-fab[_nghost-%COMP%]   .bx-btn-content-wrapper[_ngcontent-%COMP%], 
.bx-btn-mini-fab[_nghost-%COMP%]   .bx-btn-content-wrapper[_ngcontent-%COMP%] {
  gap: 0;
}
.bx-btn-icon[_nghost-%COMP%], 
.bx-btn-mini-fab[_nghost-%COMP%] {
  width: var(--%NS%bx-geometry-control-md, 2.5rem);
  height: var(--%NS%bx-geometry-control-md, 2.5rem);
}
.bx-btn-fab[_nghost-%COMP%] {
  width: var(--%NS%bx-geometry-control-xl, 3.5rem);
  height: var(--%NS%bx-geometry-control-xl, 3.5rem);
}
.bx-btn-extended-fab[_nghost-%COMP%] {
  --%NS%bx-button-min-block-size: var(--%NS%bx-geometry-control-xl, 3.5rem);
  --%NS%bx-button-radius: var(--%NS%bx-rounded-pill, 9999px);
  --%NS%bx-button-padding-inline: var(--%NS%bx-space-6, 1.5rem);
  --%NS%bx-button-icon-size: var(--%NS%bx-geometry-icon-lg, 1.5rem);
  --%NS%bx-curvature-inset: 0px;
}
@supports (width: calc(1px * sqrt(pow(1em / 1px, 2)))) {
  .bx-btn-extended-fab[_nghost-%COMP%] {
    --%NS%bx-curvature-inset: calc(max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px))) / 2) - 1px * sqrt(max(0, pow(max(0px, max(var(--%NS%bx-button-min-block-size), var(--%NS%bx-button-content-envelope) + 2 * var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px))) / 2) / 1px, 2) - pow(max(0px, var(--%NS%bx-button-content-envelope) / 2) / 1px, 2))));
  }
}
.bx-btn-extended-fab[_nghost-%COMP%] {
  --%NS%bx-curvature-inset-clearance: max(0px, var(--%NS%bx-curvature-inset) + (var(--%NS%bx-space-2, 0.5rem)));
  padding-block: 0;
  padding-inline: max(var(--%NS%bx-curvature-inset-clearance), var(--%NS%bx-button-padding-inline));
  min-block-size: var(--%NS%bx-button-min-block-size);
  border-radius: var(--%NS%bx-button-radius);
}
[_nghost-%COMP%] {
}
[_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-tonal, .bx-btn-extended-fab):not(.bx-btn-capsule).bx-btn-has-icon-start {
  padding-inline-start: max(var(--%NS%bx-curvature-inset-clearance, 0px), var(--%NS%bx-button-padding-inline) - var(--%NS%bx-button-optical-correction));
}
[_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-tonal, .bx-btn-extended-fab):not(.bx-btn-capsule).bx-btn-has-icon-end {
  padding-inline-end: max(var(--%NS%bx-curvature-inset-clearance, 0px), var(--%NS%bx-button-padding-inline) - var(--%NS%bx-button-optical-correction));
}
.bx-btn-is-outlined[_nghost-%COMP%] {
  border-color: var(--%NS%btn-theme-border);
}
.bx-btn-is-elevated[_nghost-%COMP%] {
  box-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
}
.bx-btn-is-elevated[_nghost-%COMP%]:not(.bx-btn-non-interactive):active {
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
}
.bx-btn-content-wrapper[_ngcontent-%COMP%] {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  color: inherit;
}
.bx-btn-content-wrapper[_ngcontent-%COMP%]   .bx-btn-label[_ngcontent-%COMP%] {
  display: inline;
}
.bx-btn-content-wrapper.has-icon[_ngcontent-%COMP%]   .bx-btn-label[_ngcontent-%COMP%] {
  display: contents;
}
.bx-btn-content-wrapper[_ngcontent-%COMP%]   .bx-btn-spinner[_ngcontent-%COMP%] {
  position: absolute;
  display: inline-flex;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.bx-btn-content-wrapper[_ngcontent-%COMP%]   .bx-btn-spinner-visual[_ngcontent-%COMP%] {
  display: inline-flex;
}
[data-bx-surface][_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]) {
  border-radius: var(--%NS%bx-glass-radius);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-text: var(--%NS%btn-theme-tonal-text, var(--%NS%bx-text-primary));
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-min-opacity: 0;
  border-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08));
  color: var(--%NS%bx-glass-text);
  background: var(--%NS%bx-glass-surface);
}
@supports (background: color-mix(in srgb, white, transparent)) {
  [data-bx-surface][_nghost-%COMP%], 
   [_nghost-%COMP%]:not([data-bx-surface]) {
    background: color-mix(in srgb, var(--%NS%bx-glass-surface) calc(max(var(--%NS%bx-glass-min-opacity, 0), var(--%NS%bx-glass-opacity, var(--%NS%bx-glass-material-opacity, 0.5))) * 100%), transparent);
  }
}
[data-bx-surface].bx-btn-is-elevated[_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-is-elevated {
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
}
[data-bx-surface].bx-btn-color-danger[_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-color-danger {
  --%NS%bx-glass-text: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
}
[data-bx-surface].bx-btn-color-success[_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-color-success {
  --%NS%bx-glass-text: var(--%NS%bx-text-success-readable, var(--%NS%bx-text-success));
}
[data-bx-surface].bx-btn-color-info[_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-color-info {
  --%NS%bx-glass-text: var(--%NS%bx-text-info-readable, var(--%NS%bx-text-info));
}
[data-bx-surface].bx-btn-color-warn[_nghost-%COMP%], 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-color-warn {
  --%NS%bx-glass-text: var(--%NS%bx-text-warn-readable, var(--%NS%bx-text-warn));
}
[data-bx-surface][_nghost-%COMP%]:focus-visible, 
[_nghost-%COMP%]:not([data-bx-surface]):focus-visible {
  outline: 2px solid var(--%NS%btn-theme-border, var(--%NS%bx-border-brand, currentColor));
  outline-offset: -2px;
}
[data-bx-surface].bx-btn-tonal[_nghost-%COMP%]:not(.bx-btn-non-interactive):hover, 
[data-bx-surface].bx-btn-tonal[_nghost-%COMP%]:not(.bx-btn-non-interactive):active, 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-tonal:not(.bx-btn-non-interactive):hover, 
[_nghost-%COMP%]:not([data-bx-surface]).bx-btn-tonal:not(.bx-btn-non-interactive):active {
  opacity: 1;
}
@media (hover: hover) {
  [_nghost-%COMP%]:hover:not(.bx-btn-text, .bx-btn-non-interactive, :disabled, [aria-disabled=true]) {
    --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral-hover);
    --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  }
  @supports (color: color-mix(in srgb, white, black)) {
    [_nghost-%COMP%]:hover:not(.bx-btn-text, .bx-btn-non-interactive, :disabled, [aria-disabled=true]) {
      --%NS%bx-glass-surface: color-mix(in srgb, var(--%NS%btn-theme-tonal-text) 24%, var(--%NS%bx-bg-neutral-hover));
    }
  }
}
[_nghost-%COMP%]:active:not(.bx-btn-non-interactive, [disabled], [aria-disabled=true]) {
  --%NS%bx-glass-shadow: var(--%NS%bx-button-press-shadow, inset 0 2px 4px var(--%NS%bx-border-default));
  box-shadow: var(--%NS%bx-glass-shadow);
}
[_nghost-%COMP%]:is([aria-pressed=true], [aria-selected=true], [aria-expanded=true][aria-haspopup]:not([aria-haspopup=false]), [aria-current]:not([aria-current=false], [aria-current=""])):not(.bx-btn-non-interactive, [aria-disabled=true]) {
  --%NS%bx-glass-surface: var(--%NS%btn-selected-surface, var(--%NS%bx-bg-neutral-active));
  --%NS%bx-glass-edge: var(--%NS%bx-glass-text);
  --%NS%bx-glass-shadow: inset 0 0 0 1px var(--%NS%bx-glass-edge);
}
@supports (color: color-mix(in srgb, white, black)) {
  [_nghost-%COMP%]:is([aria-pressed=true], [aria-selected=true], [aria-expanded=true][aria-haspopup]:not([aria-haspopup=false]), [aria-current]:not([aria-current=false], [aria-current=""])):not(.bx-btn-non-interactive, [aria-disabled=true]) {
    --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-glass-text) 55%, var(--%NS%bx-border-default));
  }
}
@media (forced-colors: active) {
  [_nghost-%COMP%]:is([aria-pressed=true], [aria-selected=true], [aria-expanded=true][aria-haspopup]:not([aria-haspopup=false]), [aria-current]:not([aria-current=false], [aria-current=""])):not(.bx-btn-non-interactive, [aria-disabled=true]) {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}
.bx-btn-tonal[_nghost-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%btn-theme-tonal-bg);
  --%NS%btn-selected-surface: var(--%NS%btn-theme-tonal-bg);
}
@media (hover: hover) {
  .bx-btn-tonal[_nghost-%COMP%]:hover:not(.bx-btn-non-interactive, :disabled, [aria-disabled=true]) {
    --%NS%bx-glass-surface: var(--%NS%btn-theme-tonal-bg);
    --%NS%bx-glass-edge: var(--%NS%btn-theme-border);
  }
  @supports (color: color-mix(in srgb, white, black)) {
    .bx-btn-tonal[_nghost-%COMP%]:hover:not(.bx-btn-non-interactive, :disabled, [aria-disabled=true]) {
      --%NS%bx-glass-surface: color-mix(in srgb, var(--%NS%btn-theme-tonal-text) 24%, var(--%NS%btn-theme-tonal-bg));
      --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%btn-theme-tonal-text) 28%, var(--%NS%btn-theme-border));
    }
  }
}
.bx-btn-tonal[_nghost-%COMP%]:active:not(.bx-btn-non-interactive, [aria-disabled=true]) {
  --%NS%bx-glass-surface: var(--%NS%btn-theme-tonal-bg);
  --%NS%bx-glass-edge: var(--%NS%btn-theme-border);
}
[_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-fab, .bx-btn-mini-fab, .bx-btn-extended-fab):not(.bx-btn-is-outlined) {
  --%NS%bx-glass-surface: var(--%NS%btn-theme-base);
  --%NS%btn-selected-surface: var(--%NS%btn-theme-base);
  --%NS%bx-glass-text: var(--%NS%btn-theme-text);
  --%NS%bx-glass-min-opacity: 1;
  --%NS%bx-glass-press-opacity: 0;
  --%NS%bx-button-press-shadow: none;
  background: var(--%NS%bx-glass-surface) !important;
}
@media (hover: hover) {
  [_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-fab, .bx-btn-mini-fab, .bx-btn-extended-fab):not(.bx-btn-is-outlined):hover:not(.bx-btn-non-interactive, [aria-disabled=true]) {
    --%NS%bx-glass-surface: var(--%NS%btn-theme-hover);
    --%NS%btn-selected-surface: var(--%NS%btn-theme-hover);
    --%NS%bx-glass-text: var(--%NS%btn-theme-hover-text, var(--%NS%btn-theme-text));
  }
}
[_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-fab, .bx-btn-mini-fab, .bx-btn-extended-fab):not(.bx-btn-is-outlined):active:not(.bx-btn-non-interactive, [aria-disabled=true]) {
  --%NS%bx-glass-surface: var(--%NS%btn-theme-active);
  --%NS%btn-selected-surface: var(--%NS%btn-theme-active);
  --%NS%bx-glass-text: var(--%NS%btn-theme-active-text, var(--%NS%btn-theme-text));
}
[_nghost-%COMP%]:is([disabled], [aria-disabled=true]):not([aria-busy=true]) {
  --%NS%bx-glass-surface: var(--%NS%bx-button-disabled-background, var(--%NS%bx-bg-element));
  --%NS%bx-glass-text: var(--%NS%bx-button-disabled-color, var(--%NS%bx-text-secondary));
  --%NS%bx-glass-edge: var(--%NS%bx-button-disabled-border, var(--%NS%bx-border-default));
  --%NS%bx-glass-press-opacity: 0;
  background: var(--%NS%bx-glass-surface) !important;
  color: var(--%NS%bx-glass-text);
}
.bx-btn-text[_nghost-%COMP%] {
  background: transparent !important;
  border: 0;
  box-shadow: none !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  --%NS%bx-glass-decoration-opacity: 0;
  --%NS%bx-glass-rim-visibility: 0;
}
.bx-btn-text[_nghost-%COMP%]:is([aria-pressed=true], [aria-selected=true], [aria-expanded=true][aria-haspopup]:not([aria-haspopup=false]), [aria-current]:not([aria-current=false], [aria-current=""])) {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.bx-btn-text[_nghost-%COMP%]:active:not(.bx-btn-non-interactive, [aria-disabled=true]) {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
@media (hover: hover) {
  .bx-btn-text[_nghost-%COMP%]:hover:not(.bx-btn-non-interactive, [aria-disabled=true]) {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
}
@media (forced-colors: active) {
  [_nghost-%COMP%]:active:not(.bx-btn-non-interactive, [disabled], [aria-disabled=true]) {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}
.bx-btn-capsule[_nghost-%COMP%] {
  --%NS%bx-button-radius: var(--%NS%bx-button-capsule-radius, var(--%NS%bx-rounded-pill, 9999px));
  inline-size: var(--%NS%bx-button-capsule-width, calc(var(--%NS%bx-space-10, 2.5rem) * 2.5));
  block-size: var(--%NS%bx-button-capsule-height, var(--%NS%bx-space-10, 2.5rem));
  min-inline-size: var(--%NS%bx-button-capsule-min-width, var(--%NS%bx-space-10, 2.5rem));
  min-block-size: var(--%NS%bx-button-capsule-min-height, var(--%NS%bx-space-8, 2rem));
  padding: 0;
  flex: none;
  border-radius: var(--%NS%bx-glass-radius);
  corner-shape: round;
}
.bx-btn-hold[_nghost-%COMP%] {
  --%NS%bx-button-hold-inset: var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px));
  --%NS%bx-button-hold-emission: color-mix(in srgb, var(--%NS%btn-theme-base) 30%, white);
  --%NS%bx-button-hold-surface: var(--%NS%bx-glass-surface);
  position: relative;
  isolation: isolate;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.bx-btn-hold-track[_ngcontent-%COMP%] {
  position: absolute;
  inset: var(--%NS%bx-button-hold-inset);
  border-radius: max(0px, var(--%NS%bx-glass-radius) - (calc(var(--%NS%bx-surface-border-width, var(--%NS%bx-border-width, 1px)) + var(--%NS%bx-button-hold-inset))));
  corner-shape: inherit;
  overflow: clip;
  pointer-events: none;
  container-type: inline-size;
}
.bx-btn-hold-fill[_ngcontent-%COMP%], 
.bx-btn-hold-lens[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-start: 0;
  inline-size: calc(var(--%NS%bx-button-hold-progress, 0) * (1 + (var(--%NS%bx-button-hold-inline-scale, 1) - 1) * (1 - var(--%NS%bx-button-hold-progress, 0))) * 100%);
  block-size: min(var(--%NS%bx-button-hold-progress, 0) * (1 + (var(--%NS%bx-button-hold-inline-scale, 1) - 1) * (1 - var(--%NS%bx-button-hold-progress, 0))) * 100cqi, (1 + (var(--%NS%bx-button-hold-block-scale, 1) - 1) * (1 - var(--%NS%bx-button-hold-progress, 0))) * 100%);
  translate: 0 -50%;
  border: 0;
  border-radius: inherit;
  corner-shape: inherit;
  pointer-events: none;
}
.bx-btn-hold-fill[_ngcontent-%COMP%] {
  background: var(--%NS%bx-button-hold-fill, color-mix(in srgb, var(--%NS%bx-button-hold-surface) 84%, var(--%NS%btn-theme-base)));
}
@media (forced-colors: active) {
  .bx-btn-hold-fill[_ngcontent-%COMP%] {
    background: Highlight;
    opacity: 0.25;
  }
}
.bx-btn-hold-lens-track[_ngcontent-%COMP%] {
  z-index: 1;
}
.bx-btn-hold-lens[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-opaque-surface: transparent;
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: 0;
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-radius: inherit;
  --%NS%bx-glass-blur: 0px;
  --%NS%bx-refraction-strength: var(--%NS%bx-button-hold-refraction-strength, 0.5);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-button-hold-refraction-dispersion, 0.26);
  --%NS%bx-refraction-magnification: var(--%NS%bx-button-hold-refraction-magnification, 1.08);
  --%NS%bx-refraction-band: 0.85;
  --%NS%bx-refraction-min-depth: var(--%NS%bx-button-hold-refraction-depth, 5px);
  --%NS%bx-refraction-depth-scale: 0.45;
  --%NS%bx-refraction-layer-opacity: var(--%NS%bx-button-hold-lens-opacity, 0);
  --%NS%bx-glass-rim-visibility: var(--%NS%bx-button-hold-lens-opacity, 0);
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-button-hold-lens-opacity, 0);
  --%NS%bx-refraction-material-opacity: 0;
  --%NS%bx-refraction-min-blur: 0.18px;
  --%NS%bx-refraction-saturation: 1;
  --%NS%bx-refraction-contrast: 1;
  visibility: var(--%NS%bx-button-hold-lens-visibility, hidden);
  background: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
@media (forced-colors: active) {
  .bx-btn-hold-lens[_ngcontent-%COMP%] {
    display: none;
  }
}
.bx-btn-action-icon[_ngcontent-%COMP%] {
  flex: none;
  --%NS%bx-icon-size: var(--%NS%bx-button-icon-size);
}
[_nghost-%COMP%]:is(.bx-btn-filled, .bx-btn-fab, .bx-btn-mini-fab, .bx-btn-extended-fab):not(.bx-btn-is-outlined)   .bx-btn-hold-fill[_ngcontent-%COMP%] {
  background: var(--%NS%bx-button-hold-fill, var(--%NS%bx-button-hold-resolved-fill, var(--%NS%btn-theme-active)));
}
.bx-btn-action-content[_ngcontent-%COMP%], 
.bx-btn-default-content[_ngcontent-%COMP%] {
  display: contents;
}
.bx-btn-action-content.has-state-texts[_ngcontent-%COMP%] {
  display: inline-grid;
  min-inline-size: 0;
  align-items: center;
  overflow-wrap: anywhere;
}
.bx-btn-action-content.has-state-texts[_ngcontent-%COMP%]   .bx-btn-default-content[_ngcontent-%COMP%], 
.bx-btn-action-content.has-state-texts[_ngcontent-%COMP%]   .bx-btn-state-text[_ngcontent-%COMP%] {
  grid-area: 1/1;
  min-inline-size: 0;
}
.bx-btn-action-content.has-state-texts[_ngcontent-%COMP%]   .bx-btn-default-content[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bx-btn-state-text[_ngcontent-%COMP%], 
.is-state-hidden[_ngcontent-%COMP%] {
  visibility: hidden;
}
.bx-btn-state-text.is-active[_ngcontent-%COMP%] {
  visibility: visible;
}`]})};function ll(i,t){i&1&&Oa(0,`bx-icon`,1)}function dl(i,t){i&1&&Oa(0,`bx-icon`,2)}var ln=class i{checked=re(!1);indeterminate=re(!1);invalid=re(!1);disabled=re(!1);emissive=re(!1);static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-checkbox-indicator`]],hostAttrs:[`aria-hidden`,`true`],hostVars:2,hostBindings:function(e,n){e&2&&eo(`is-emissive`,n.emissive())},inputs:{checked:[1,`checked`],indeterminate:[1,`indeterminate`],invalid:[1,`invalid`],disabled:[1,`disabled`],emissive:[1,`emissive`]},decls:3,vars:9,consts:[[`bxSurface`,``,1,`bx-checkbox-box`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`name`,`minus`,`size`,`16`],[`name`,`check`,`size`,`16`]],template:function(e,n){e&1&&(hr$2(0,`span`,0),Ra(1,ll,1,0,`bx-icon`,1)(2,dl,1,0,`bx-icon`,2),$r$1()),e&2&&(eo(`is-checked`,n.checked()||n.indeterminate())(`is-invalid`,n.invalid())(`is-disabled`,n.disabled()),zo$1(`bxSurfaceInteractive`,n.emissive())(`bxSurfaceEmission`,n.invalid()?`var(--bx-text-danger)`:`var(--bx-accent)`),cd$1(),Na(n.indeterminate()?1:n.checked()?2:-1))},dependencies:[JD,r_],styles:[`
[_nghost-%COMP%] {
  display: inline-flex;
  flex: 0 0 auto;
  vertical-align: middle;
  pointer-events: none;
  border-radius: var(--%NS%bx-rounded-sm);
}
.is-emissive[_nghost-%COMP%] {
  pointer-events: auto;
}
.bx-checkbox-box[_ngcontent-%COMP%] {
  box-sizing: border-box;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--%NS%bx-checkbox-size, 1.125rem);
  block-size: var(--%NS%bx-checkbox-size, 1.125rem);
  line-height: 0;
  background-color: var(--%NS%bx-bg-surface);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-sm);
  color: var(--%NS%bx-text-primary);
  transition-property: border-color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-checkbox-box.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
  background-color: var(--%NS%bx-bg-danger-subtle);
}
.bx-checkbox-box.is-checked[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-accent);
  border-color: var(--%NS%bx-accent);
  color: var(--%NS%bx-on-accent);
}
.bx-checkbox-box.is-checked.is-invalid[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-danger);
  border-color: var(--%NS%bx-border-danger);
}
.bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  --%NS%bx-glass-min-opacity: 0.65;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  box-sizing: border-box;
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
}
.bx-checkbox-box[data-bx-surface].is-checked[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-accent);
  --%NS%bx-glass-min-opacity: 1;
  --%NS%bx-glass-edge: var(--%NS%bx-border-accent);
  --%NS%bx-glass-text: var(--%NS%bx-on-accent);
}
.bx-checkbox-box[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-danger-subtle);
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
  --%NS%bx-glass-text: var(--%NS%bx-text-danger);
}
.bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid) {
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--%NS%bx-border-strong) 24%, var(--%NS%bx-glass-surface)),
      var(--%NS%bx-glass-surface) 55%,
      color-mix(in srgb, var(--%NS%bx-border-strong) 10%, var(--%NS%bx-glass-surface))) !important;
  border-top-color: var(--%NS%bx-border-strong);
  border-bottom-color: var(--%NS%bx-border-default);
}
.bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid).is-checked {
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--%NS%bx-color-accent-50) 24%, var(--%NS%bx-accent)),
      var(--%NS%bx-accent) 42%,
      var(--%NS%bx-accent) 65%,
      color-mix(in srgb, var(--%NS%bx-border-accent) 18%, var(--%NS%bx-accent))) !important;
  border-top-color: color-mix(in srgb, var(--%NS%bx-color-accent-100) 60%, var(--%NS%bx-accent));
  border-inline-color: var(--%NS%bx-accent);
  border-bottom-color: var(--%NS%bx-border-accent);
}
.high-contrast[_nghost-%COMP%]   .bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid), .high-contrast   [_nghost-%COMP%]   .bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid), 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid), .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid) {
  background-image: none !important;
  border-color: var(--%NS%bx-glass-edge);
}
@media (forced-colors: active) {
  .bx-checkbox-box[data-bx-surface][_ngcontent-%COMP%]:not(.is-disabled, .is-invalid) {
    background-image: none !important;
    border-color: ButtonText;
  }
}`]})};var cl=[`*`];var Mn=class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-error`]],hostAttrs:[`aria-live`,`polite`],ngContentSelectors:cl,decls:1,vars:0,template:function(e,n){e&1&&(xd$1(),yd$1(0))},encapsulation:2})};var ul=[`*`];var Nn=class i{align=re(`start`);static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-hint`]],hostVars:2,hostBindings:function(e,n){e&2&&zn(`margin-inline-start`,n.align()===`end`?`auto`:null)},inputs:{align:[1,`align`]},ngContentSelectors:ul,decls:1,vars:0,template:function(e,n){e&1&&(xd$1(),yd$1(0))},encapsulation:2})};var wn=new M(`BX_FORM_FIELD_CONTROL`);var pl=[[[``,`bxPrefix`,``],[``,`bxTextPrefix`,``]],`*`,[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``]],[[`bx-error`]],[[`bx-hint`]]];var bl=[`[bxPrefix], [bxTextPrefix]`,`*`,`[bxSuffix], [bxTextSuffix]`,`bx-error`,`bx-hint`];var ml=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var gl=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function hl(i,t){i&1&&(hr$2(0,`span`,11),zA(1,`*`),$r$1())}function fl(i,t){if(i&1&&(hr$2(0,`div`,1)(1,`label`,10),zA(2),Ra(3,hl,2,0,`span`,11),$r$1()()),i&2){let e=qo$1();cd$1(),xr$1(`for`,e.controlId()),cd$1(),Tb$1(``,e.resolvedLabel(),` `),cd$1(),Na(e.isRequired()&&!e.hideRequiredMarker()?3:-1)}}function xl(i,t){i&1&&Oa(0,`bx-loading-spinner`,3),i&2&&zo$1(`size`,16)(`decorative`,!0)}function vl(i,t){if(i&1&&(hr$2(0,`button`,4),Oa(1,`bx-icon`,12),$r$1()),i&2){let e=qo$1();zo$1(`bxTooltip`,e.tooltip()),xr$1(`aria-label`,e.resolvedTooltipLabel())}}function yl(i,t){i&1&&Oa(0,`bx-icon`,14)}function Sl(i,t){if(i&1&&(hr$2(0,`div`,15),zA(1),$r$1()),i&2){let e=t.$implicit;cd$1(),qk(e)}}function _l(i,t){if(i&1&&(hr$2(0,`div`,13),Ra(1,yl,1,0,`bx-icon`,14),hr$2(2,`div`),Eb$1(3,Sl,2,1,`div`,15,cA),$r$1()()),i&2){let e=qo$1();eo(`bx-animated`,e.isAnimated()),cd$1(),Na(e.messages().length?1:-1),cd$1(2),Cb$1(e.messages())}}var he=class i{i18n=h(yD,{optional:!0});bxA11yService=h(Uo$1);bxGlassLightingService=h(e_);nativeElement=h(Ce).nativeElement;themingService=h(bi$1);generatedId=`bx-field-${FX()}`;projectedControl=yw(wn);activeControl=B$1(()=>this.control()??this.projectedControl());controlId=B$1(()=>this.forId()||this.activeControl()?.controlId()||this.generatedId);resolvedLabel=B$1(()=>zee(this.label()??(this.inline()?void 0:this.activeControl()?.label()),this.i18n));resolvedError=B$1(()=>zee(this.error(),this.i18n));resolvedHint=B$1(()=>zee(this.hint(),this.i18n));resolvedHintEnd=B$1(()=>zee(this.hintEnd(),this.i18n));resolvedTooltipLabel=B$1(()=>zee(this.tooltipLabel(),this.i18n));showErrors=B$1(()=>!!this.error()||!!this.projectedError()||this.errors().length>0||(this.activeControl()?.showError()??!1));messages=B$1(()=>this.resolvedError()?[this.resolvedError()]:this.activeControl()?.errorTexts()??this.errors());isRequired=B$1(()=>this.required()||this.activeControl()?.required());isLoading=B$1(()=>this.loading()||this.activeControl()?.pending());hideSubscript=B$1(()=>this.subscriptSizing()===`dynamic`&&!this.showErrors()&&!this.resolvedHint()&&!this.resolvedHintEnd()&&!this.projectedHint());projectedError=yw(Mn);projectedHint=yw(Nn);isAnimated=B$1(()=>!this.bxA11yService.isReducedMotion());inline=re(!1);control=re(void 0);label=re(void 0);tooltip=re(void 0);tooltipLabel=re(`More information`);error=re(void 0);errors=re([]);hint=re(void 0);hintEnd=re(void 0);required=re(!1);hideRequiredMarker=re(!1);loading=re(!1);showLoadingIndicator=re(!0);forId=re(``);subscriptSizing=re(`fixed`);constructor(){Ew(()=>{let t=this.activeControl(),e={invalid:this.showErrors(),required:!!this.isRequired()};if(t?.setDescribedByIds?.([`${this.controlId()}-description`]),t?.setFieldAriaState){t.setFieldAriaState(e);return}let n=Array.from(this.nativeElement.querySelectorAll(`input,textarea,select,button[role="combobox"]`)),o=n.find(r=>r.id===this.controlId())??(!t&&!this.forId()?n[0]:void 0);if(!o)return;let a=new Set((o.getAttribute(`aria-describedby`)??``).split(` `).filter(Boolean));a.add(`${this.controlId()}-description`),o.setAttribute(`aria-describedby`,[...a].join(` `)),o.setAttribute(`aria-invalid`,String(e.invalid)),o.setAttribute(`aria-required`,String(e.required))}),Ew(t=>{if(!this.showErrors()||this.themingService.highContrast())return;let n=this.nativeElement.querySelector(`:scope > .bx-field-wrapper > .bx-field-control`)?.querySelector(`:scope > [data-bx-surface], :scope > label [data-bx-surface]`),o=this.nativeElement.closest(`form, fieldset, [data-bx-light-scope]`)??this.nativeElement.parentElement;if(!n||!o)return;let a=this.bxGlassLightingService.register(o,{element:n,edge:`bottom`,excludeSource:!0,z:32,color:`var(--bx-text-danger)`,intensity:.49,radius:152});t(()=>a.destroy())})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-form-field`]],contentQueries:function(e,n,o){e&1&&kd$1(o,n.projectedControl,wn,5)(o,n.projectedError,Mn,5)(o,n.projectedHint,Nn,5),e&2&&Mb$1(3)},inputs:{inline:[1,`inline`],control:[1,`control`],label:[1,`label`],tooltip:[1,`tooltip`],tooltipLabel:[1,`tooltipLabel`],error:[1,`error`],errors:[1,`errors`],hint:[1,`hint`],hintEnd:[1,`hintEnd`],required:[1,`required`],hideRequiredMarker:[1,`hideRequiredMarker`],loading:[1,`loading`],showLoadingIndicator:[1,`showLoadingIndicator`],forId:[1,`forId`],subscriptSizing:[1,`subscriptSizing`]},ngContentSelectors:bl,decls:18,vars:17,consts:[[1,`bx-field-wrapper`],[1,`bx-field-header`],[1,`bx-field-control`],[3,`size`,`decorative`],[`type`,`button`,`bxTooltipTouch`,`tap`,`placement`,`top`,1,`bx-field-tooltip-trigger`,3,`bxTooltip`],[1,`bx-field-subscript`,3,`hidden`,`id`],[1,`bx-field-error-projected`,3,`hidden`],[`aria-live`,`polite`,1,`bx-field-error`,3,`bx-animated`],[1,`bx-field-hints`,3,`hidden`],[1,`bx-field-hint-end`],[1,`bx-field-label`],[`aria-hidden`,`true`,1,`bx-field-required`],[`name`,`help-circle`,`size`,`16`],[`aria-live`,`polite`,1,`bx-field-error`],[`name`,`alert-circle`,`size`,`16`],[1,`bx-field-error-text`]],template:function(e,n){e&1&&(xd$1(pl),hr$2(0,`div`,0),Ra(1,fl,4,3,`div`,1),hr$2(2,`div`,2),yd$1(3),yd$1(4,1),yd$1(5,2),Ra(6,xl,1,2,`bx-loading-spinner`,3),Ra(7,vl,2,2,`button`,4),$r$1(),hr$2(8,`div`,5)(9,`div`,6),yd$1(10,3,ml),$r$1(),Ra(11,_l,5,3,`div`,7),hr$2(12,`div`,8)(13,`span`),zA(14),$r$1(),yd$1(15,4,gl),hr$2(16,`span`,9),zA(17),$r$1()()()()),e&2&&(eo(`is-invalid`,n.showErrors())(`dynamic-subscript`,n.subscriptSizing()===`dynamic`),xr$1(`data-bx-field-invalid`,n.showErrors()),cd$1(),Na(n.resolvedLabel()?1:-1),cd$1(),eo(`bx-field-control-inline`,n.inline()),cd$1(4),Na(n.showLoadingIndicator()&&n.isLoading()?6:-1),cd$1(),Na(n.tooltip()?7:-1),cd$1(),zo$1(`hidden`,n.hideSubscript())(`id`,n.controlId()+`-description`),cd$1(),zo$1(`hidden`,!n.showErrors()),cd$1(2),Na(n.showErrors()&&!n.projectedError()?11:-1),cd$1(),zo$1(`hidden`,n.showErrors()),cd$1(2),qk(n.resolvedHint()),cd$1(3),qk(n.resolvedHintEnd()))},dependencies:[r_,Wt,$t],styles:[`
[_nghost-%COMP%] {
  display: block;
  width: 100%;
}
.bx-field-wrapper[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-1, 0.25rem);
  position: relative;
  padding-bottom: var(--%NS%bx-field-padding-bottom, 0);
}
.bx-field-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-height: 1.25rem;
}
.bx-field-label[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--%NS%bx-text-primary);
  -webkit-user-select: none;
  user-select: none;
}
.bx-field-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
  margin-left: 0.125rem;
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: inline-flex;
  color: var(--%NS%bx-text-secondary);
  cursor: help;
  outline: none;
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%]:hover, 
.bx-field-tooltip-trigger[_ngcontent-%COMP%]:focus-visible {
  color: var(--%NS%bx-text-brand);
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%]   bx-tooltip[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 8px;
}
.bx-spin[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_bx-spin 1s linear infinite;
  color: var(--%NS%bx-text-secondary);
}
.bx-field-error[_ngcontent-%COMP%], 
.bx-field-error-projected[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.75rem;
  color: var(--%NS%bx-text-danger);
  position: relative;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
}
.bx-field-error.bx-animated[_ngcontent-%COMP%], 
.bx-field-error-projected.bx-animated[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_bx-slide-down 0.12s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1) forwards;
}
.bx-field-error[_ngcontent-%COMP%]   .bx-field-error-text[_ngcontent-%COMP%], 
.bx-field-error-projected[_ngcontent-%COMP%]   .bx-field-error-text[_ngcontent-%COMP%] {
  white-space: pre-line;
  color: var(--%NS%bx-text-danger);
}
@keyframes _ngcontent-%COMP%_bx-spin {
  100% {
    transform: rotate(360deg);
  }
}
@keyframes _ngcontent-%COMP%_bx-slide-down {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%], 
.bx-inline-tooltip-trigger[_ngcontent-%COMP%] {
  border: 0;
  padding: 0.25rem;
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  cursor: help;
}
.bx-field-error-projected[_ngcontent-%COMP%]:empty {
  display: none;
}
.bx-field-control[_ngcontent-%COMP%] {
  min-width: 0;
}
.bx-field-control-inline[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
}
.bx-field-control-inline[_ngcontent-%COMP%]   .bx-field-tooltip-trigger[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%] {
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  padding: var(--%NS%bx-space-1, 0.25rem);
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-field-error[_ngcontent-%COMP%] {
  align-items: flex-start;
}
.bx-field-subscript[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-field-subscript-height, var(--%NS%bx-space-6, 1.5rem));
}
.dynamic-subscript[_ngcontent-%COMP%]   .bx-field-subscript[_ngcontent-%COMP%] {
  min-block-size: 0;
}
.bx-field-hints[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-1, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}
.bx-field-hint-end[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
[hidden][_ngcontent-%COMP%] {
  display: none !important;
}
.bx-field-hints[_ngcontent-%COMP%], 
.bx-field-error[_ngcontent-%COMP%], 
.bx-field-error-projected[_ngcontent-%COMP%] {
  padding-inline: var(--%NS%bx-field-support-padding, var(--%NS%bx-space-3, 0.75rem));
}`]})};var Nr={errorPolicy:`touched`,errorMode:`first`,errorMessages:{required:`This field is required.`,email:`Enter a valid email address.`,url:`Enter a valid URL.`,phone:`Enter a valid phone number.`,step:`Enter a value matching the required increment.`,minLength:({params:i})=>`Enter at least ${i.minLength??i.requiredLength} characters.`,maxLength:({params:i})=>`Enter no more than ${i.maxLength??i.requiredLength} characters.`,min:({params:i})=>`Enter a value of at least ${i.min}.`,max:({params:i})=>`Enter a value of no more than ${i.max}.`,pattern:`Enter a value in the required format.`,parse:`Enter a valid value.`,invalid:`Invalid value.`},appearance:`fill`,floatLabel:`auto`,hideRequiredMarker:!1,subscriptSizing:`fixed`,tooltipOnTruncate:!0};var Tn={minlength:`minLength`,maxlength:`maxLength`};function _t(i,t,e,n){let o=Tn[i.kind]??i.kind,a=`context`in i?i.context:void 0,r$2=a!==null&&typeof a==`object`?r({},a):r({},i),u=t[i.kind]??t[o],m=i.message??(typeof a==`string`?a:typeof r$2.message==`string`?r$2.message:void 0),f=u??m??e[i.kind]??e[o]??e.invalid??`Invalid value.`;return zee(typeof f==`function`?f({kind:o,error:i,params:r$2}):f,n,r$2)}var dn=class i{state=X(r({},Nr));settings=this.state.asReadonly();update(t){this.state.update(e=>s(r(r({},e),t),{errorMessages:r(r({},e.errorMessages),t.errorMessages)}))}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};var Ct=class i{textAdapter=h(yD,{optional:!0});formGroupDirective=h(WO,{optional:!0,skipSelf:!0});ngForm=h(qO,{optional:!0,skipSelf:!0});focusMonitor=h(Mg);formSettingsService=h(dn);destroyRef=h(ge);nativeElement=h(Ce).nativeElement;ngControl=h(io,{optional:!0,self:!0});generatedId=`bx-field-${FX()}`;submittedByParent=X(!1);extraDescriptions=X([]);localTouched=X(!1);controlVersion=X(0);currentErrors=B$1(()=>{this.controlVersion();let t=this.errors().length?this.errors():Object.entries(this.ngControl?.errors??{}).map(([n,o])=>({kind:n,context:o})),e=new Set(t.map(n=>Tn[n.kind]??n.kind));return[...t,...this.controlValidationErrors().filter(n=>!e.has(Tn[n.kind]??n.kind))]});keyboardFocused=X(!1);isReadonly=B$1(()=>this.readonly()||this.readOnly());controlId=B$1(()=>this.id()??this.generatedId);resolvedLabel=B$1(()=>zee(this.label(),this.textAdapter));resolvedPlaceholder=B$1(()=>zee(this.placeholder(),this.textAdapter));resolvedAppearance=B$1(()=>this.appearance()??this.formSettingsService.settings().appearance);resolvedGlassiness=B$1(()=>this.glassiness()??this.formSettingsService.settings().glassiness??`off`);resolvedFloatLabel=B$1(()=>this.floatLabel()??this.formSettingsService.settings().floatLabel);resolvedHideRequiredMarker=B$1(()=>this.hideRequiredMarker()??this.formSettingsService.settings().hideRequiredMarker);resolvedSubscriptSizing=B$1(()=>this.subscriptSizing()??this.formSettingsService.settings().subscriptSizing);resolvedTooltipOnTruncate=B$1(()=>this.tooltipOnTruncate()??this.formSettingsService.settings().tooltipOnTruncate??!0);describedBy=B$1(()=>[...new Set([this.ariaDescribedBy(),`${this.controlId()}-description`,...this.extraDescriptions()].filter(Boolean))].join(` `));effectiveDisabled=B$1(()=>(this.controlVersion(),this.disabled()||this.ngControl?.disabled===!0));effectiveRequired=B$1(()=>{this.controlVersion();let t=this.ngControl?.control;return this.required()||!!t?.hasValidator?.(vi$1.required)||!!t?.hasValidator?.(vi$1.requiredTrue)});showError=B$1(()=>{this.controlVersion();let t={invalid:this.invalid()||this.currentErrors().length>0||!!this.error(),touched:this.ngControl?.touched??(this.touched()||this.localTouched()),dirty:this.ngControl?.dirty??this.dirty(),submitted:this.submitted()||this.submittedByParent(),disabled:this.effectiveDisabled(),pending:this.pending()},e=this.errorPolicy()??this.formSettingsService.settings().errorPolicy;return t.disabled||!t.invalid?!1:typeof e==`function`?e(t):e===`always`||t.submitted||(e===`dirty`?t.dirty:e===`touched`?t.touched:!1)});errorTexts=B$1(()=>{if(!this.showError())return[];if(this.error())return[zee(this.error(),this.textAdapter)];let t=this.errorPriority(),e=[...this.currentErrors()].sort((o,a)=>{let r=t.indexOf(o.kind),u=t.indexOf(a.kind);return(r<0?t.length:r)-(u<0?t.length:u)});return((this.errorMode()??this.formSettingsService.settings().errorMode)===`all`?e:e.slice(0,1)).map(o=>_t(o,this.errorMessages(),this.formSettingsService.settings().errorMessages,this.textAdapter))});fieldControl;id=re(void 0);label=re(void 0);placeholder=re(void 0);tooltip=re(void 0);hint=re(void 0);hintEnd=re(void 0);error=re(void 0);ariaLabel=re(void 0);ariaLabelledBy=re(void 0);ariaDescribedBy=re(void 0);dataTestId=re(void 0);name=re(``);errors=re([]);invalid=re(!1);pending=re(!1);touched=re(!1);dirty=re(!1);disabled=re(!1,{transform:Ge});readonly=re(!1,{transform:Ge});readOnly=re(!1,{transform:Ge});hidden=re(!1,{transform:Ge});required=re(!1,{transform:Ge});loading=re(!1,{transform:Ge});disabledReasons=re([]);submitted=re(!1);errorMessages=re({});errorPriority=re([]);errorPolicy=re(void 0);errorMode=re(void 0);appearance=re(void 0);glassiness=re();floatLabel=re(void 0);hideRequiredMarker=re(void 0);subscriptSizing=re(void 0);tooltipOnTruncate=re(void 0);touch=vw();constructor(){this.fieldControl={controlId:this.controlId,label:this.label,showError:this.showError,errorTexts:this.errorTexts,required:this.effectiveRequired,disabled:this.effectiveDisabled,pending:this.pending,focus:e=>this.focus(e),setDescribedByIds:e=>this.setDescribedByIds(e),setFieldAriaState:e=>this.setFieldAriaState(e)},Jt(()=>{this.focusMonitor.monitor(this.nativeElement,!0).pipe(Ld$1(this.destroyRef)).subscribe(o=>this.keyboardFocused.set(o===`keyboard`)),this.destroyRef.onDestroy(()=>this.focusMonitor.stopMonitoring(this.nativeElement));let e=this.nativeElement.closest(`form`),n=()=>{this.submittedByParent.set(!0),this.commitPendingValue()};e?.addEventListener(`submit`,n,{capture:!0}),this.destroyRef.onDestroy(()=>e?.removeEventListener(`submit`,n,{capture:!0}))}),(this.formGroupDirective??this.ngForm)?.ngSubmit.pipe(Ld$1(h(ge))).subscribe(()=>{this.submittedByParent.set(!0),this.commitPendingValue()})}ngOnInit(){this.ngControl?.control?.events?.pipe(Ld$1(this.destroyRef)).subscribe(()=>{this.controlVersion.update(e=>e+1)}),this.ngControl?.control?.valueChanges?.pipe(Ld$1(this.destroyRef)).subscribe(()=>this.clearPendingEdit()),(this.formGroupDirective??this.ngForm)?.form.events.pipe(Ld$1(this.destroyRef)).subscribe(e=>{e instanceof xi$1&&this.reset()})}focus(t){this.nativeElement.querySelector(`input:not(:disabled), textarea:not(:disabled), select:not(:disabled), button:not(:disabled)`)?.focus(t)}setDescribedByIds(t){this.extraDescriptions().join(` `)!==t.join(` `)&&this.extraDescriptions.set(t)}setFieldAriaState(t){let e=Array.from(this.nativeElement.querySelectorAll(`[id]`)).find(n=>n.id===this.controlId())??(this.nativeElement.matches(`input,textarea,select,button`)&&this.nativeElement.id===this.controlId()?this.nativeElement:void 0);e?.setAttribute(`aria-invalid`,String(t.invalid)),e?.setAttribute(`aria-required`,String(t.required))}reset(){this.localTouched.set(!1),this.submittedByParent.set(!1)}markAsTouched(){this.localTouched.set(!0),this.commitPendingValue(`blur`),this.touch.emit()}onControlPointerDown(){this.isReadonly()&&this.keyboardFocused.set(!1)}controlValidationErrors(){return[]}commitPendingValue(t){}clearPendingEdit(){}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,hostVars:7,hostBindings:function(e,n){e&1&&xo$1(`pointerdown`,function(){return n.onControlPointerDown()}),e&2&&(Sk(`hidden`,n.hidden()),zn(`display`,n.hidden()?`none`:null),eo(`bx-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()))},inputs:{id:[1,`id`],label:[1,`label`],placeholder:[1,`placeholder`],tooltip:[1,`tooltip`],hint:[1,`hint`],hintEnd:[1,`hintEnd`],error:[1,`error`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaDescribedBy:[1,`ariaDescribedBy`],dataTestId:[1,`dataTestId`],name:[1,`name`],errors:[1,`errors`],invalid:[1,`invalid`],pending:[1,`pending`],touched:[1,`touched`],dirty:[1,`dirty`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`],hidden:[1,`hidden`],required:[1,`required`],loading:[1,`loading`],disabledReasons:[1,`disabledReasons`],submitted:[1,`submitted`],errorMessages:[1,`errorMessages`],errorPriority:[1,`errorPriority`],errorPolicy:[1,`errorPolicy`],errorMode:[1,`errorMode`],appearance:[1,`appearance`],glassiness:[1,`glassiness`],floatLabel:[1,`floatLabel`],hideRequiredMarker:[1,`hideRequiredMarker`],subscriptSizing:[1,`subscriptSizing`],tooltipOnTruncate:[1,`tooltipOnTruncate`]},outputs:{touch:`touch`}})};var cn=class i extends Ct{draft=X(void 0);displayedChecked=B$1(()=>this.draft()??this.checked());checked=Wq(!1);labelPosition=re(`after`);reset(){super.reset(),this.draft.set(void 0)}clearPendingEdit(){this.draft.set(void 0)}commitPendingValue(t){let e=this.draft();e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.checked.set(e),this.draft.set(void 0))}onToggle(t){let e=t.target;if(this.disabled()||this.isReadonly()){e.checked=this.checked();return}let n=this.ngControl?.control?.updateOn;n===`blur`||n===`submit`?this.draft.set(e.checked):this.checked.set(e.checked)}onReadonlyClick(t){this.isReadonly()&&t.preventDefault()}onBlur(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵdir=ue({type:i,inputs:{checked:[1,`checked`],labelPosition:[1,`labelPosition`]},outputs:{checked:`checkedChange`},features:[vt$1]})};var Cl=[`*`,[[`bx-error`]],[[`bx-hint`]]];var Ml=[`*`,`bx-error`,`bx-hint`];var Nl=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var wl=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Tl(i,t){i&1&&(hr$2(0,`span`,5),zA(1,`*`),$r$1())}var wr=class i extends cn{indeterminate=Wq(!1);clickAction=re(`check-indeterminate`);emissive=re(!0);onToggle(t){if(this.clickAction()===`noop`){t.target.checked=this.displayedChecked(),t.target.indeterminate=this.indeterminate();return}super.onToggle(t),this.clickAction()===`check`&&(t.target.indeterminate=this.indeterminate()),!this.disabled()&&!this.isReadonly()&&this.clickAction()===`check-indeterminate`&&this.indeterminate.set(!1)}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-checkbox`]],inputs:{indeterminate:[1,`indeterminate`],clickAction:[1,`clickAction`],emissive:[1,`emissive`]},outputs:{indeterminate:`indeterminateChange`},features:[vt$1],ngContentSelectors:Ml,decls:10,vars:35,consts:[[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-inline-wrapper`],[`type`,`checkbox`,1,`bx-visually-hidden`,3,`click`,`change`,`blur`,`id`,`disabled`,`required`,`checked`,`indeterminate`],[3,`checked`,`indeterminate`,`invalid`,`disabled`,`emissive`],[1,`bx-inline-label`],[`aria-hidden`,`true`,1,`bx-inline-required`]],template:function(e,n){e&1&&(xd$1(Cl),hr$2(0,`bx-form-field`,0)(1,`label`,1)(2,`input`,2),xo$1(`click`,function(a){return n.onReadonlyClick(a)})(`change`,function(a){return n.onToggle(a)})(`blur`,function(){return n.onBlur()}),$r$1(),Oa(3,`bx-checkbox-indicator`,3),hr$2(4,`span`,4),yd$1(5),zA(6),Ra(7,Tl,2,0,`span`,5),$r$1()(),yd$1(8,1,Nl),yd$1(9,2,wl),$r$1()),e&2&&(zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),cd$1(),zo$1(`id`,n.controlId())(`disabled`,n.disabled())(`required`,n.effectiveRequired())(`checked`,n.displayedChecked())(`indeterminate`,n.indeterminate()),xr$1(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-readonly`,n.isReadonly()),cd$1(),zo$1(`checked`,n.displayedChecked())(`indeterminate`,n.indeterminate())(`invalid`,n.showError())(`disabled`,n.disabled())(`emissive`,n.emissive()),cd$1(3),Tb$1(``,n.resolvedLabel(),` `),cd$1(),Na(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?7:-1))},dependencies:[he,ln],styles:[`
[_nghost-%COMP%] {
  display: block;
}
.bx-visually-hidden[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.bx-inline-wrapper[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  min-height: 1.5rem;
  vertical-align: middle;
}
.bx-inline-wrapper.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-inline-wrapper.is-readonly[_ngcontent-%COMP%]:not(.is-disabled) {
  cursor: default;
}
.bx-inline-label[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  color: var(--%NS%bx-text-primary);
  line-height: 1.5;
}
.bx-inline-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
  margin-left: 0.125rem;
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-readonly)   input[_ngcontent-%COMP%]:focus-visible    ~ bx-checkbox-indicator[_ngcontent-%COMP%], 
.bx-inline-wrapper.is-readonly.is-keyboard-focused[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus-visible    ~ bx-checkbox-indicator[_ngcontent-%COMP%] {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-inline-wrapper.label-before[_ngcontent-%COMP%]   .bx-inline-label[_ngcontent-%COMP%] {
  order: -1;
}`]})};var kr=Symbol(`FIELD_TREE`);var go=0;function Pl(){return go}function Mt(i,t){return(...e)=>{try{return go=t,i(...e)}finally{go=0}}}function Ol(i){return!i}function Tr(i){return i}function it(i){return Array.isArray(i)}function di(i){return(typeof i==`object`||typeof i==`function`)&&i!=null}var Rt=Symbol();var fi=Symbol();var On=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(Pr(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(n=>Pr(this.predicates,n)):t.fns;this.fns.push(...e)}hasRules(){return this.fns.length>0}};var ci=class extends On{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let n=e(t);return n&&n!==fi})}};var pn=class i extends On{ignore;static ignoreNull(t){return new i(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,n)=>{let o=n(t);return o===void 0||o===fi?e:it(o)?[...e,...this.ignore?o.filter(a=>!this.ignore(a)):o]:this.ignore&&this.ignore(o)?e:[...e,o]},[])}};var ho=class extends pn{constructor(t){super(t,void 0)}};var fo=class extends On{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let n=0;n<this.fns.length;n++){let o=this.fns[n](t);o!==fi&&(e=this.key.reducer.reduce(e,o))}return e}};function Pr(i,t){return i.length===0?t:e=>{for(let n of i){let o=e.stateOf(n.path),a=fe(o.structure.pathKeys).length-n.depth;for(let r=0;r<a;r++)o=o.structure.parent;if(!n.fn(o.context))return fi}return t(e)}}var bn=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(t){this.predicates=t,this.hidden=new ci(t),this.disabledReasons=new ho(t),this.readonly=new ci(t),this.syncErrors=pn.ignoreNull(t),this.syncTreeErrors=pn.ignoreNull(t),this.asyncErrors=pn.ignoreNull(t)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(t){return this.metadata.has(t)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new fo(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let n=t.metadata.get(e);this.getMetadata(e).mergeIn(n)}}};var ui=class{depth;constructor(t){this.depth=t}build(){return new pi(this,[],0)}};var mn=class i extends ui{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===Rt){let e=this.getCurrent().children;e.size>(e.has(Rt)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:t})=>t.anyChildHasLogic())}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:Mt(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new In(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new i(0)}};var In=class extends ui{logic=new bn([]);children=/* @__PURE__ */ new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(Mt(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(Mt(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(Mt(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(Mt(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(Mt(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(Mt(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(Mt(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new mn(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let t of this.children.values())if(t.hasRules())return!0;return!1}};var pi=class i{builder;predicates;depth;logic;constructor(t,e,n){this.builder=t,this.predicates=e,this.depth=n,this.logic=t?Il(t,e,n):new bn([])}getChild(t){let e=this.builder?Dr(this.builder,t):[];if(e.length===0)return new i(void 0,[],this.depth+1);if(e.length===1){let{builder:n,predicates:o}=e[0];return new i(n,[...this.predicates,...o.map(a=>vo(a,this.depth))],this.depth+1)}else return new xo(e.map(({builder:o,predicates:a})=>new i(o,[...this.predicates,...a.map(r=>vo(r,this.depth))],this.depth+1)))}hasLogic(t){return this.builder?this.builder.hasLogic(t):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var xo=class i{all;logic;constructor(t){this.all=t,this.logic=new bn([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new i(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}hasRules(){return this.all.some(t=>t.hasRules())}anyChildHasLogic(){return this.all.some(t=>t.anyChildHasLogic())}};function Dr(i,t){if(i instanceof mn)return i.all.flatMap(({builder:e,predicate:n})=>{let o=Dr(e,t);return n?o.map(({builder:a,predicates:r})=>({builder:a,predicates:[...r,n]})):o});if(i instanceof In)return[...t!==Rt&&i.children.has(Rt)?[{builder:i.getChild(Rt),predicates:[]}]:[],...i.children.has(t)?[{builder:i.getChild(t),predicates:[]}]:[]];throw new P(1909,!1)}function Il(i,t,e){let n=new bn(t);if(i instanceof mn){let o=i.all.map(({builder:a,predicate:r})=>new pi(a,r?[...t,vo(r,e)]:t,e));for(let a of o)n.mergeIn(a.logic)}else if(i instanceof In)n.mergeIn(i.logic);else throw new P(1909,!1);return n}function vo(i,t){return s(r({},i),{depth:t})}var Er=Symbol(`PATH`);var We=class i{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,kl);logicBuilder;constructor(t,e,n,o){this.keys=t,this.parent=n,this.keyInParent=o,this.root=e??this,n||(this.logicBuilder=mn.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new i([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let n=t.compile();this.builder.mergeIn(n.builder,e)}static unwrapFieldPath(t){return t[Er]}static newRoot(){return new i([],void 0,void 0,void 0)}};var kl={get(i,t){return t===Er?i:i.getChild(t).fieldPathProxy}};var li;var Pn=/* @__PURE__ */ new Map;var bi=class i{schemaFn;constructor(t){this.schemaFn=t}compile(){if(Pn.has(this))return Pn.get(this);let t=We.newRoot();Pn.set(this,t);let e=li;try{li=t,this.schemaFn(t.fieldPathProxy)}finally{li=e}return t}static create(t){return t instanceof i?t:new i(t)}static rootCompile(t){try{return Pn.clear(),t===void 0?We.newRoot():t instanceof i?t.compile():new i(t).compile()}finally{Pn.clear()}}};function Dl(i){return i instanceof bi||typeof i==`function`}function Lt(i){if(li!==We.unwrapFieldPath(i).root)throw new P(1908,!1)}function Ke(i,t,e){return Lt(i),We.unwrapFieldPath(i).builder.addMetadataRule(t,e),t}var bt={list(){return{reduce:(i,t)=>t===void 0?i:[...i,t],getInitial:()=>[]}},min(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t<i?t:i,getInitial:()=>{}}},max(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t>i?t:i,getInitial:()=>{}}},or(){return{reduce:(i,t)=>i||t,getInitial:()=>!1}},and(){return{reduce:(i,t)=>i&&t,getInitial:()=>!0}},override:El};function El(i){return{reduce:(t,e)=>e,getInitial:()=>i?.()}}var xi=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var kn=class{reducer;create;brand;[xi];constructor(t,e){this.reducer=t,this.create=e}};function qe(i){return new kn(i??bt.override())}function Rr(i,t){return new kn(t??bt.override(),i)}function Oo(){return qe()}var Io=qe(bt.or());var ko=Oo();var Do=qe(bt.max());var Eo=Oo();var Ro=qe(bt.min());var Lo=qe(bt.max());var Lr=qe(bt.min());var Ar=qe(bt.list());function je(i,t){if(i===t)return!0;if(!i||!t||i.length!==t.length)return!1;for(let e=0;e<i.length;e++)if(!Object.is(i[e],t[e]))return!1;return!0}function Rl(i){return i.errors().length>0?`invalid`:i.pending()?`unknown`:`valid`}var yo=class{node;constructor(t){this.node=t}rawSyncTreeErrors=B$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:je});syncErrors=B$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...Ll(this.node.submitState.submissionErrors())],{equal:je});syncValid=B$1(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),Ol));syncTreeErrors=B$1(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree),{equal:je});rawAsyncErrors=B$1(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:je});asyncErrors=B$1(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t===`pending`||t.fieldTree===this.node.fieldTree),{equal:je});parseErrors=B$1(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()),{equal:je});errors=B$1(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!==`pending`)],{equal:je});errorSummary=B$1(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,n)=>[...n,...e.errorSummary()]);return fe(()=>t.sort(Al)),t},{equal:je});pending=B$1(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(t,e)=>e||t.validationState.pending()));status=B$1(()=>{if(this.shouldSkipValidation())return`valid`;let t=Rl(this);return this.node.structure.reduceChildren(t,(e,n)=>n===`invalid`||e.validationState.status()===`invalid`?`invalid`:n===`unknown`||e.validationState.status()===`unknown`?`unknown`:`valid`,e=>e===`invalid`)});valid=B$1(()=>this.status()===`valid`);invalid=B$1(()=>this.status()===`invalid`);shouldSkipValidation=B$1(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function Ll(i){return i===void 0?[]:it(i)?i:[i]}function En(i,t){if(it(i))for(let e of i)e.fieldTree??=t;else i&&(i.fieldTree??=t);return i}function Or(i){return i.formField?i.formField.element:i.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function Al(i,t){let e=Or(i),n=Or(t);return e===n?0:e===void 0||n===void 0?e===void 0?1:-1:e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var mi=qe();var So=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(t){this.node=t,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(t){if(!this.cache.has(t)){let e=B$1(()=>{let n=We.unwrapFieldPath(t),o=this.node,a=Pl();for(;a>0||!o.structure.logic.hasLogic(n.root.builder);)if(a--,o=o.structure.parent,o===void 0)throw new P(1900,!1);for(let r of n.keys)if(o=o.structure.getChild(r),o===void 0)throw new P(1901,!1);return o.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=B$1(()=>{let t=this.key();if(!it(fe(this.node.structure.parent.value)))throw new P(1906,!1);return Number(t)});fieldTreeOf(t){return this.resolve(t)}stateOf(t){return this.resolve(t)()}valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof _u$1)throw new P(1907,!1);return e}};var _o=class{node;metadata=/* @__PURE__ */ new Map;constructor(t){this.node=t}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let t=Fb$1();t&&yr$1(!1);try{fe(()=>ll$1(this.node.structure.injector,()=>{for(let e of this.node.logicNode.logic.getMetadataKeys())if(e.create){let n=this.node.logicNode.logic.getMetadata(e),o=e.create(this.node,B$1(()=>n.compute(this.node.context)));this.metadata.set(e,o)}}))}finally{t&&yr$1(!0)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new P(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,B$1(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}};var Fl={get(i,t,e){if(t===kr)return!0;let n=i(),o=n.structure.getChild(t);if(o!==void 0)return o.fieldTree;let a=fe(n.value);if(it(a)){if(t===`length`)return n.value().length;if(t===Symbol.iterator)return()=>(n.value(),Array.prototype[Symbol.iterator].apply(n.fieldTree))}if(di(a)&&t===Symbol.iterator)return function*(){for(let r in e)yield[r,e[r]]}},getOwnPropertyDescriptor(i,t){let e=fe(i().value),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&!n.configurable&&(n.configurable=!0),n},ownKeys(i){let t=fe(i().value);return typeof t==`object`&&t!==null?Reflect.ownKeys(t):[]}};function Vl(i,t){let e=B$1(()=>i()[t()]);return e[Ve$1]=i[Ve$1],e.set=n=>{Object.is(fe(e),n)||i.update(o=>zl(o,n,t()))},e.update=n=>{e.set(n(fe(e)))},e.asReadonly=()=>e,e}function zl(i,t,e){if(it(i)){let n=[...i];return n[e]=t,n}else return s(r({},i),{[e]:t})}var un=Symbol(``);var Fr=B$1(()=>!1);var gi=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=de.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,n){this.logic=t,this.node=e,this.createChildNode=n}children(){this.ensureChildrenMap();let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>fe(e.reader))}materializedChildren(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>e.node)}_areChildrenMaterialized(){return fe(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||fe(()=>{this.childrenMap.update(t=>this.computeChildrenMap(this.value(),t,!0))})}getChild(t){this.ensureChildrenMap();let e=t.toString(),n=fe(this.childrenMap)?.byPropertyKey.get(e)?.reader;return n||(n=this.createReader(e)),n()}reduceChildren(t,e,n){let o=this.childrenMap();if(!o)return t;let a=t;for(let r of o.byPropertyKey.values()){if(n?.(a))break;a=e(fe(r.reader),a)}return a}destroy(){this.injector.destroy()}createKeyOrOrphanSignals(t,e,n){if(t===`root`)return{keyInParent:Vr,isOrphaned:Fr};let o=this.parent,a=n,r=B$1(()=>{if(o.structure.isOrphaned())return un;let f=o.structure.childrenMap();if(!f)return un;let P=f.byPropertyKey.get(a);if(P&&P.node===this.node)return a;if(e===void 0)return un;for(let[O,R]of f.byPropertyKey)if(R.node===this.node)return a=O;return un}),u=B$1(()=>r()===un);return{keyInParent:B$1(()=>{let f=r();if(f===un)throw e===void 0?new P(-1902,!1):new P(1904,!1);return f}),isOrphaned:u}}createChildrenMap(){return Dd$1({source:this.value,computation:(t,e)=>this.computeChildrenMap(t,e?.value,!1)})}computeChildrenMap(t,e,n){if(!di(t)||!n&&e===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;e??={byPropertyKey:/* @__PURE__ */ new Map};let o,a=it(t);e!==void 0&&(a?o=Hl(e,t,this.identitySymbol):o=jl(e,t));for(let r$3 of Object.keys(t)){let u,m=t[r$3];if(m===void 0){e.byPropertyKey.has(r$3)&&(o??=r({},e),o.byPropertyKey.delete(r$3));continue}a&&di(m)&&!it(m)&&(u=m[this.identitySymbol]??=Symbol(``));let f;u&&(e.byTrackingKey?.has(u)||(o??=r({},e),o.byTrackingKey??=/* @__PURE__ */ new Map,o.byTrackingKey.set(u,this.createChildNode(r$3,u,a))),f=(o??e).byTrackingKey.get(u));let P=e.byPropertyKey.get(r$3);P===void 0?(o??=r({},e),o.byPropertyKey.set(r$3,{reader:this.createReader(r$3),node:f??this.createChildNode(r$3,u,a)})):f&&f!==P.node&&(o??=r({},e),P.node=f)}return o??e}createReader(t){return B$1(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}};var Co=class extends gi{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return Bl}get keyInParent(){return Vr}isOrphaned=Fr;childrenMap;constructor(t,e,n,o,a){super(e,t,a),this.fieldManager=n,this.value=o,this.childrenMap=this.createChildrenMap()}};var Mo=class extends gi{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,n,o,a,r){super(e,t,r),this.logic=e,this.parent=n,this.root=this.parent.structure.root;let u=this.createKeyOrOrphanSignals(`child`,o,a);this.isOrphaned=u.isOrphaned,this.keyInParent=u.keyInParent,this.pathKeys=B$1(()=>[...n.structure.pathKeys(),this.keyInParent()]),this.value=Vl(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var Bl=B$1(()=>[]);var Vr=B$1(()=>{throw new P(1905,!1)});function Hl(i,t,e){let n,o=new Set(i.byPropertyKey.keys()),a=i.byTrackingKey&&new Set(i.byTrackingKey.keys());for(let r=0;r<t.length;r++){let u=t[r];o.delete(r.toString()),a&&di(u)&&Object.hasOwn(u,e)&&a.delete(u[e])}if(o.size>0){n??=r({},i);for(let r of o)n.byPropertyKey.delete(r)}if(a&&a.size>0){n??=r({},i);for(let r of a)n.byTrackingKey.delete(r)}return n}function jl(i,t){let e;for(let n of i.byPropertyKey.keys())Object.hasOwn(t,n)||(e??=r({},i),e.byPropertyKey.delete(n));return e}var No=class{node;selfSubmitting=X(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=Dd$1({source:this.node.structure.value,computation:()=>[]})}submitting=B$1(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var Dn=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new So(this)}fieldProxy=new Proxy(()=>this,Fl);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new _o(this),this.submitState=new No(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){return this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(Ir,void 0)||this.structure.children().map(e=>e.getBindingForFocus()).reduce(Ir,void 0)}pendingSync=Dd$1({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let t=this.metadata(Eo)?.();return t?this.metadata(t):void 0}get maxLength(){return this.metadata(Lr)}get min(){let t=this.metadata(ko)?.();return t?this.metadata(t):void 0}get minLength(){return this.metadata(Lo)}get pattern(){return this.metadata(Ar)??Wl}get required(){return this.metadata(Io)??ql}metadata(t){return this.metadataState.get(t)}getError(t){return this.errors().find(e=>e.kind===t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(t){this.structure.isOrphaned()||fe(()=>{this.markAsTouchedInternal(t),this.flushSync()})}markAsTouchedInternal(t){if(!this.structure.isOrphaned()&&!this.validationState.shouldSkipValidation()&&(this.nodeState.markAsTouched(),!t?.skipDescendants))for(let e of this.structure.children())e.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){fe(()=>this._reset(t))}_reset(t){this.pendingSync()?.abort(),t!==void 0&&this.value.set(t),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.formFieldBindings())e.reset();for(let e of this.structure.materializedChildren())e._reset()}reloadValidation(){fe(()=>this._reloadValidation())}_reloadValidation(){let t=this.logicNode.logic.getMetadataKeys();for(let e of t)e[xi]&&this.metadata(e).reload?.();for(let e of this.structure.children())e._reloadValidation()}controlValueSignal(){let t=Dd$1(this.value);t.rawSet=t.set,t.set=n=>{t.rawSet(n),this.markAsDirty(),this.debounceSync()};let e=t.update;return t.update=n=>{e(n),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}async debounceSync(){let t=fe(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,n=t(e.signal);if(n&&(this.pendingSync.set(e),await n,e.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(t,e,n,o){return o.newRoot(t,e,n,o)}createStructure(t){return t.kind===`root`?new Co(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new Mo(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,n){let o,a;return n?(o=this.pathNode.getChild(Rt),a=this.structure.logic.getChild(Rt)):(o=this.pathNode.getChild(t),a=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:o,logic:a,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}};var Wl=B$1(()=>[]);var ql=B$1(()=>!1);function Ir(i,t){return i?t&&i.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:i:t}var wo=class{node;selfTouched=X(!1);selfDirty=X(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=X([]);constructor(t){this.node=t}dirty=B$1(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.dirty(),Tr)});touched=B$1(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.touched(),Tr)});disabledReasons=B$1(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:je});disabled=B$1(()=>!!this.disabledReasons().length);readonly=B$1(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=B$1(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=B$1(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=B$1(()=>{if(this.node.logicNode.logic.hasMetadata(mi)){let e=this.node.logicNode.logic.getMetadata(mi).compute(this.node.context);if(e)return n=>e(this.node.context,n)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=B$1(()=>this.hidden()||this.disabled()||this.readonly())};var To=class{newRoot(t,e,n,o){return new Dn({kind:`root`,fieldManager:t,value:e,pathNode:n,logic:n.builder.build(),fieldAdapter:o})}newChild(t){return new Dn(t)}createNodeState(t){return new wo(t)}createValidationState(t){return new yo(t)}createStructure(t,e){return t.createStructure(e)}};var Po=class{injector;rootName;submitOptions;constructor(t,e,n){this.injector=t,this.rootName=e??`${this.injector.get(jo$1)}.form${$l++}`,this.submitOptions=n}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(t){$e$1(()=>{let e=/* @__PURE__ */ new Set;this.markStructuresLive(t,e);for(let n of this.structures)e.has(n)||(this.structures.delete(n),fe(()=>n.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let n of t.children())this.markStructuresLive(n.structure,e)}};var $l=0;var zr=new M(``);function Ul(i){let t,e,n;return i.length===3?[t,e,n]=i:i.length===2?Dl(i[1])?[t,e]=i:[t,n]=i:[t]=i,[t,e,n]}function Gl(...i){let[t,e,n]=Ul(i),o=n?.injector??h(de),a=ll$1(o,()=>bi.rootCompile(e)),r=new Po(o,n?.name,n?.submission),u=n?.adapter??new To,m=Dn.newRoot(r,t,a,u);r.createFieldManagementEffect(m.structure);let{experimentalWebMcpTool:f}=n??{};if(f){let P=ll$1(o,()=>h(zr,{optional:!0}));P&&ll$1(o,()=>P(m.fieldTree,{name:f.name,description:f.description,annotations:f.annotations}))}return m.fieldTree}async function Br(i,t){let e=fe(i);if(fe(e.submitState.submitting))return!1;let n=t===void 0?e.structure.root.fieldProxy:i,o={root:e.structure.root.fieldProxy,submitted:i};t=typeof t==`function`?{action:t}:t??e.structure.fieldManager.submitOptions;let a=t?.action;if(!a)throw new P(1915,!1);e.markAsTouched();let r=t?.onInvalid,u=Kl(e,t?.ignoreValidators);try{if(u){e.submitState.selfSubmitting.set(!0);let m=await fe(()=>a?.(n,o));return m&&Zl(e,m),!m||it(m)&&m.length===0}else fe(()=>r?.(n,o));return!1}finally{e.submitState.selfSubmitting.set(!1)}}function Kl(i,t){switch(t){case`all`:return!0;case`none`:return fe(i.valid);default:return!fe(i.invalid)}}function Zl(i,t){it(t)||(t=[t]);let e=/* @__PURE__ */ new Map;for(let n of t){let o=En(n,i.fieldTree),a=o.fieldTree(),r=e.get(a);r||(r=[],e.set(a,r)),r.push(o)}for(let[n,o]of e)n.submitState.submissionErrors.set(o)}var hi=class{kind=`compat`;control;fieldTree;context;message;constructor({context:t,kind:e,control:n}){this.context=t,this.kind=e,this.control=n}};function Hr(i){if(i.length===0)return null;let t={};for(let e of i)t[e.kind]=e instanceof hi?e.context:e;return t}function jr(i,t){return i===null?[]:Object.entries(i).map(([e,n])=>new hi({context:n,kind:e,control:t}))}var Xl=new M(``);function av(i,t){Lt(i);let e=We.unwrapFieldPath(i),n;typeof t==`function`||typeof t==`string`?n=t:n=t?.when,e.builder.addDisabledReasonRule(o=>{let a=!0;return typeof n==`string`?a=n:n&&(a=n(o)),typeof a==`string`?{fieldTree:o.fieldTree,message:a}:a?{fieldTree:o.fieldTree}:void 0})}function rv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=typeof t==`function`?t:t?.when??(()=>!0);e.builder.addReadonlyRule(n)}function Yl(i){let t=i;return typeof t.length==`number`?t.length:t.size}function ot(i,t){return i instanceof Function?i(t):i}function Wo(i){return typeof i==`number`?isNaN(i):i===``||i===!1||i==null}function Wr(i){return i===void 0?[]:Array.isArray(i)?i:[i]}function Rn(i,t){Lt(i),We.unwrapFieldPath(i).builder.addSyncErrorRule(n=>En(t(n),n.fieldTree))}function Ql(i){return new Ao(i)}function Jl(i,t){return new Fo(i,t)}function ed(i,t){return new Vo(i,t)}function td(i,t){return new zo(i,t)}function nd(i){return new Bo(i)}var wt=class{__brand=void 0;kind=``;fieldTree;message;constructor(t){t&&Object.assign(this,t)}};var Ao=class extends wt{kind=`required`};var Fo=class extends wt{min;kind=`min`;constructor(t,e){super(e),this.min=t}};var Vo=class extends wt{max;kind=`max`;constructor(t,e){super(e),this.max=t}};var zo=class extends wt{minLength;kind=`minLength`;constructor(t,e){super(e),this.minLength=t}};var Bo=class extends wt{kind=`email`};var vi=class extends wt{kind=`parse`};var id=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;function sv(i,t){Rn(i,e=>{if(!(t?.when&&!t.when(e))&&!Wo(e.value())&&!id.test(e.value()))return t?.error?ot(t.error,e):nd({message:ot(t?.message,e)})})}function lv(i,t,e){let n=qe();Ke(i,n,o=>{if(!(e?.when&&!e.when(o)))return typeof t==`function`?t(o):t}),Ke(i,Ro,({state:o})=>o.metadata(n)()),Ke(i,Eo,()=>Ro),Rn(i,o=>{let a=o.value();if(a===null||Number.isNaN(a))return;let r=o.state.metadata(n)();if(!(r===void 0||Number.isNaN(r))&&a>r)return e?.error?ot(e.error,o):ed(r,{message:ot(e?.message,o)})})}function dv(i,t,e){let n=qe();Ke(i,n,o=>{if(!(e?.when&&!e.when(o)))return typeof t==`function`?t(o):t}),Ke(i,Do,({state:o})=>o.metadata(n)()),Ke(i,ko,()=>Do),Rn(i,o=>{let a=o.value();if(a===null||Number.isNaN(a))return;let r=o.state.metadata(n)();if(!(r===void 0||Number.isNaN(r))&&a<r)return e?.error?ot(e.error,o):Jl(r,{message:ot(e?.message,o)})})}function cv(i,t,e){let n=Ke(i,qe(),o=>{if(!(e?.when&&!e.when(o)))return typeof t==`number`?t:t(o)});Ke(i,Lo,({state:o})=>o.metadata(n)()),Rn(i,o=>{if(Wo(o.value()))return;let a=o.state.metadata(n)();if(a!==void 0&&Yl(o.value())<a)return e?.error?ot(e.error,o):td(a,{message:ot(e?.message,o)})})}function uv(i,t){let e=Ke(i,qe(),n=>t?.when?t.when(n):!0);Ke(i,Io,({state:n})=>n.metadata(e)()),Rn(i,n=>{if(n.state.metadata(e)()&&Wo(n.value()))return t?.error?ot(t.error,n):Ql({message:ot(t?.message,n)})})}function pv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=Rr((o,a)=>{if(t.debounce!==void 0){let r=Jq(()=>a(),t.debounce),u=B$1(()=>aw(r));return t.factory(u)}return t.factory(a)});n[xi]=!0,Ke(i,n,o=>{let r=o.stateOf(i).validationState;if(!(r.shouldSkipValidation()||!r.syncValid())&&!(t.when&&!t.when(o)))return t.params(o)}),e.builder.addAsyncErrorRule(o=>{let a=o.state.metadata(n),r;switch(a.status()){case`idle`:return;case`loading`:case`reloading`:return`pending`;case`resolved`:case`local`:return a.hasValue()?(r=t.onSuccess(a.value(),o),En(r,o.fieldTree)):void 0;case`error`:return r=t.onError(a.error(),o),En(r,o.fieldTree)}})}function bv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=od(t);e.builder.addMetadataRule(mi,()=>n)}function od(i){return typeof i==`function`?i:i===`blur`?rd():i>0?ad(i):sd}function ad(i){return(t,e)=>new Promise(n=>{let o,a=()=>{clearTimeout(o),n()};o=setTimeout(()=>{e.removeEventListener(`abort`,a),n()},i),e.addEventListener(`abort`,a,{once:!0})})}function rd(){return(i,t)=>new Promise(e=>{t.addEventListener(`abort`,()=>e(),{once:!0})})}function sd(){}function Gr(i,t,e){let n=Dd$1({source:i,computation:()=>[],equal:je}),o=r=>{let u=e(r);n.set(Wr(u.error)),u.value!==void 0&&t(u.value),n.set(Wr(u.error))},a=()=>{n.set([])};return{errors:n.asReadonly(),setRawValue:o,reset:a}}function yi(i,t){let{parse:e,format:n}=t,o=Gr(i,i.set,e),a=Dd$1(()=>n(i())),r=a;r.parseErrors=o.errors;let u=r.set.bind(r),m=h(NO,{self:!0,optional:!0});return m&&(m.setParseErrors(o.errors),m.onReset=f=>{o.reset();let P=f!==void 0?f:i();u(n(P))}),r.set=f=>{o.setRawValue(f),u(f)},r.update=f=>{r.set(f(a()))},r}var Ho=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return Hr(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new P(1910,!1)}valueAccessor=null;hasValidator(t){return t===vi$1.required?this.field().required():!1}updateValueAndValidity(){}};var jo={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var ld=(()=>{let i={};for(let t of Object.keys(jo))i[jo[t]]=t;return i})();function qo(i,t){return i[ld[t]]?.()}var $o=Object.values(jo);function Si(){return{}}function Nt(i,t,e){return Object.is(i[t],e)?!1:(i[t]=e,!0)}function dd(i,t,e){let n;if(Kr(i)&&e.isBadInput(i))return{error:new vi};switch(i.type){case`checkbox`:return{value:i.checked};case`number`:case`range`:case`datetime-local`:if(n=fe(t),typeof n==`number`||n===null)return{value:i.value===``?null:i.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(n=fe(t),n===null||n instanceof Date)return{value:i.valueAsDate};if(typeof n==`number`)return{value:i.valueAsNumber}}if(i.tagName===`INPUT`&&i.type===`text`&&(n??=fe(t),typeof n==`number`||n===null)){if(i.value===``)return{value:null};let o=Number(i.value);return Number.isNaN(o)?{error:new vi}:{value:o}}return{value:i.value}}function qr(i,t){switch(i.type){case`checkbox`:i.checked=t;return;case`radio`:i.checked=t===i.value;return;case`number`:case`range`:case`datetime-local`:if(typeof t==`number`){$r(i,t);return}else if(t===null){i.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(t===null||t instanceof Date){i.valueAsDate=t;return}else if(typeof t==`number`){$r(i,t);return}}if(i.tagName===`INPUT`&&i.type===`text`){if(typeof t==`number`){i.value=isNaN(t)?``:String(t);return}if(t===null){i.value=``;return}}i.value=t}function $r(i,t){isNaN(t)?i.value=``:i.valueAsNumber=t}function Kr(i){return i.tagName===`INPUT`}function cd(i){return i.type===`date`||i.type===`datetime-local`||i.type===`month`||i.type===`time`||i.type===`week`}function ud(i,t){let e=i.getUTCFullYear(),n=String(i.getUTCMonth()+1).padStart(2,`0`);if(t===`month`)return`${e}-${n}`;return`${e}-${n}-${String(i.getUTCDate()).padStart(2,`0`)}`}function Zr(i,t,e){return t instanceof Date&&(i===`min`||i===`max`)&&(e===`date`||e===`month`)?ud(t,e):t}function pd(i,t){i.listenToCustomControlModel(n=>t.state().controlValue.set(n)),i.listenToCustomControlOutput(`touch`,()=>t.state().markAsTouched()),t.registerAsBinding(i.customControl);let e=Si();return()=>{let n=t.state(),o=n.controlValue();Nt(e,`controlValue`,o)&&i.setCustomControlModelInput(o);for(let a of $o){let r;if(a===`errors`?r=t.errors():r=qo(n,a),Nt(e,a,r)&&(i.setInputOnDirectives(a,r),t.elementAcceptsNativeProperty(a)&&!i.customControlHasInput(a))){let u=Zr(a,r,t.nativeFormElement.type);TO(t.renderer,t.nativeFormElement,a,u)}}}}function bd(i){return typeof i==`object`&&i!==null}function md(i,t){let e=Si();t.controlValueAccessor.registerOnChange(o=>{e.controlValue=o,t.state().controlValue.set(o)}),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched());let n=t.injector.get(yi$1,null,{optional:!0,self:!0});if(n){let o;for(let m of n)bd(m)&&m.registerOnValidatorChange&&(o??=X(0),m.registerOnValidatorChange(()=>{o.update(f=>f+1)}));let a=n.map(m=>typeof m==`function`?m:m.validate.bind(m)),r=vi$1.compose(a),u=B$1(()=>{o?.();return jr(r?r(t.interopNgControl.control):null,t.interopNgControl.control)});t.parseErrorsSource.set(u)}return t.registerAsBinding({reset:()=>{let o=t.state().value();e.controlValue=o,fe(()=>t.controlValueAccessor.writeValue(o))}}),()=>{let o=t.state(),a=o.controlValue();Nt(e,`controlValue`,a)&&fe(()=>t.controlValueAccessor.writeValue(a));for(let r of $o){let u=qo(o,r);if(Nt(e,r,u)){let m=i.setInputOnDirectives(r,u,r===`name`?gd:void 0);r===`disabled`&&t.controlValueAccessor.setDisabledState?fe(()=>t.controlValueAccessor.setDisabledState(u)):!m&&t.elementAcceptsNativeProperty(r)&&TO(t.renderer,t.nativeFormElement,r,u)}}}}function gd(i){return i==null}function hd(i,t,e){if(typeof MutationObserver!=`function`)return;let n=new MutationObserver(o=>{o.some(a=>fd(a))&&t()});n.observe(i,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>n.disconnect())}function fd(i){if(i.type===`childList`||i.type===`characterData`){if(i.target instanceof Comment)return!1;for(let t of i.addedNodes)if(!(t instanceof Comment))return!0;for(let t of i.removedNodes)if(!(t instanceof Comment))return!0;return!1}return i.type===`attributes`&&i.target instanceof HTMLOptionElement}function xd(i,t,e,n){let o=!1,a=t.nativeFormElement,r=Gr(()=>t.state().value(),O=>t.state().controlValue.set(O),O=>dd(a,t.state().value,n));e.set(r.errors),t.onReset=()=>{r.reset();let O=t.state().value();P.controlValue=O,qr(a,O)};let u=i.nativeElement,m=()=>r.setRawValue(void 0);u.addEventListener(`input`,m);let f=()=>t.state().markAsTouched();u.addEventListener(`blur`,f),t.destroyRef.onDestroy(()=>{u.removeEventListener(`input`,m),u.removeEventListener(`blur`,f)}),Kr(a)&&cd(a)&&n.watchValidity(t.destroyRef,a,()=>r.setRawValue(void 0)),t.registerAsBinding(),a.tagName===`SELECT`&&hd(a,()=>{o&&(a.value=t.state().controlValue())},t.destroyRef);let P=Si();return()=>{let O=t.state();for(let te of $o){let k=qo(O,te);if(Nt(P,te,k)&&(i.setInputOnDirectives(te,k),t.elementAcceptsNativeProperty(te))){let z=Zr(te,k,a.type);TO(t.renderer,a,te,z)}}let R=O.controlValue(),F=Nt(P,`controlValue`,R),K=a.type===`radio`&&Nt(P,`radioValue`,a.value);(F||K)&&qr(a,R),o=!0}}var Xr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=H({token:i,factory:e=>vd.ɵfac(e),providedIn:`root`})}return i})();var vd=(()=>{class i extends Xr{document=h(Y);cspNonce=h(Fs$1,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(e,n,o){let a=n.getRootNode();this.injectedStyles.has(a)||this.injectedStyles.set(a,this.createAnimationStyle(a));let r=u=>{let m=u;(m.animationName===`ng-valid`||m.animationName===`ng-invalid`)&&o()};n.addEventListener(`animationstart`,r),e.onDestroy(()=>{n.removeEventListener(`animationstart`,r)})}isBadInput(e){return e.validity?.badInput??!1}createAnimationStyle(e){let n=this.document.createElement(`style`);return this.cspNonce&&(n.nonce=this.cspNonce),n.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,e.nodeType===9?e.head?.appendChild(n):e.appendChild(n),n}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let e;return function(o){return(e||(e=gr$2(i)))(o||i)}})();static ɵprov=H({token:i,factory:i.ɵfac})}return i})();var yd=Symbol();var Ur=new M(``);var mv=(()=>{class i{field=re.required({alias:`formField`});state=B$1(()=>this.field()());renderer=h(Rt$1);destroyRef=h(ge);injector=h(de);element=h(Ce).nativeElement;elementIsNativeFormElement=MO(this.element);elementAcceptsTextualValues=lX(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=h(lc$1,{optional:!0,self:!0});config=h(Xl,{optional:!0});validityMonitor=h(Xr);parseErrorsSource=X(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Ho(this.state)}parseErrors=B$1(()=>this.parseErrorsSource()?.().map(e=>s(r({},e),{fieldTree:fe(this.state).fieldTree,formField:this}))??[],{equal:je});errors=B$1(()=>this.state().errors().filter(e=>!e.formField||e.formField===this),{equal:je});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(e){this.parseErrorsSource.set(e)}set onReset(e){this.parseErrorsResetCallback=e}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:VO(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([o,a])=>[o,B$1(()=>a(this))]);if(e.length===0)return;let n=Si();Ew({write:()=>{if(!this.state().structure.isOrphaned())for(let[o,a]of e){let r=a();Nt(n,o,r)&&(r?this.renderer.addClass(this.element,o):this.renderer.removeClass(this.element,o))}}},{injector:this.injector})}focus(e){this.focuser(e)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(e){if(this.isFieldBinding)throw new P(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=n=>e.focus(n)),e?.reset&&(this.resetter=()=>e.reset()),$e$1(n=>{let o=this.state();o.nodeState.formFieldBindings.update(a=>[...a,this]),n(()=>{let a=o.nodeState.formFieldBindings().filter(r=>r!==this);o.nodeState.formFieldBindings.set(a),a.length===0&&!o.structure.isOrphaned()&&o.flushSync()})},{injector:this.injector})}[yd];ɵngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=md(e,this);else if(e.customControl)this.ɵngControlUpdate=pd(e,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=xd(e,this,this.parseErrorsSource,this.validityMonitor);else throw new P(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case`min`:case`max`:return this._elementAcceptsMinMax??=cX(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[to([{provide:Ur,useExisting:i},{provide:io,useFactory:()=>h(i).interopNgControl},{provide:NO,useFactory:()=>h(Ur,{self:!0})}]),Ta(`formField`)]})}return i})();var gv=(()=>{class i{fieldTree=re.required({alias:`formRoot`});onSubmit(e){e.preventDefault(),fe(()=>{let n=this.fieldTree();n().structure.fieldManager.submitOptions&&Br(n)})}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[`form`,`formRoot`,``]],hostAttrs:[`novalidate`,``],hostBindings:function(n,o){n&1&&xo$1(`submit`,function(r){return o.onSubmit(r)})},inputs:{fieldTree:[1,`formRoot`,`fieldTree`]}})}return i})();var Yr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=Ho$1({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return i})();var Sd={passive:!0};var _d=(()=>{class i{_platform=h(ot$1);_ngZone=h(ce);_renderer=h(Ct$1).createRenderer(null,null);_styleLoader=h($n);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return Bi$1;this._styleLoader.load(Yr);let n=si$2(e),o=this._monitoredElements.get(n);if(o)return o.subject;let a=new ye,r=`cdk-text-field-autofilled`,u=f=>{f.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(r)?(n.classList.add(r),this._ngZone.run(()=>a.next({target:f.target,isAutofilled:!0}))):f.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(r)&&(n.classList.remove(r),this._ngZone.run(()=>a.next({target:f.target,isAutofilled:!1})))},m=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,u,Sd)));return this._monitoredElements.set(n,{subject:a,unlisten:m}),a}stopMonitoring(e){let n=si$2(e),o=this._monitoredElements.get(n);o&&(o.unlisten(),o.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||i)};static ɵprov=se({token:i,factory:i.ɵfac})}return i})();var _i=(()=>{class i{_elementRef=h(Ce);_autofillMonitor=h(_d);cdkAutofill=new Oe;ngOnInit(){this._autofillMonitor.monitor(this._elementRef).subscribe(e=>this.cdkAutofill.emit(e))}ngOnDestroy(){this._autofillMonitor.stopMonitoring(this._elementRef)}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[``,`cdkAutofill`,``]],outputs:{cdkAutofill:`cdkAutofill`}})}return i})();var Qr=(()=>{class i{_elementRef=h(Ce);_platform=h(ot$1);_ngZone=h(ce);_renderer=h(Rt$1);_resizeEvents=new ye;_previousValue;_initialHeight;_destroyed=new ye;_listenerCleanups;_minRows;_maxRows;_enabled=!0;_previousMinRows=-1;_textareaElement;get minRows(){return this._minRows}set minRows(e){this._minRows=ON(e),this._setMinHeight()}get maxRows(){return this._maxRows}set maxRows(e){this._maxRows=ON(e),this._setMaxHeight()}get enabled(){return this._enabled}set enabled(e){this._enabled!==e&&((this._enabled=e)?this.resizeToFitContent(!0):this.reset())}get placeholder(){return this._textareaElement.placeholder}set placeholder(e){this._cachedPlaceholderHeight=void 0,e?this._textareaElement.setAttribute(`placeholder`,e):this._textareaElement.removeAttribute(`placeholder`),this._cacheTextareaPlaceholderHeight()}_cachedLineHeight;_cachedPlaceholderHeight;_document=h(Y);_hasFocus=!1;_isViewInited=!1;constructor(){h($n).load(Yr),this._textareaElement=this._elementRef.nativeElement}_setMinHeight(){let e=this.minRows&&this._cachedLineHeight?`${this.minRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.minHeight=e)}_setMaxHeight(){let e=this.maxRows&&this._cachedLineHeight?`${this.maxRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.maxHeight=e)}ngAfterViewInit(){this._platform.isBrowser&&(this._initialHeight=this._textareaElement.style.height,this.resizeToFitContent(),this._ngZone.runOutsideAngular(()=>{this._listenerCleanups=[this._renderer.listen(`window`,`resize`,()=>this._resizeEvents.next()),this._renderer.listen(this._textareaElement,`focus`,this._handleFocusEvent),this._renderer.listen(this._textareaElement,`blur`,this._handleFocusEvent)],this._resizeEvents.pipe(gs$1(16)).subscribe(()=>{this._cachedLineHeight=this._cachedPlaceholderHeight=void 0,this.resizeToFitContent(!0)})}),this._isViewInited=!0,this.resizeToFitContent(!0))}ngOnDestroy(){this._listenerCleanups?.forEach(e=>e()),this._resizeEvents.complete(),this._destroyed.next(),this._destroyed.complete()}_cacheTextareaLineHeight(){if(this._cachedLineHeight)return;let e=this._textareaElement.cloneNode(!1),n=e.style;e.rows=1,n.position=`absolute`,n.visibility=`hidden`,n.border=`none`,n.padding=`0`,n.height=``,n.minHeight=``,n.maxHeight=``,n.top=n.bottom=n.left=n.right=`auto`,n.overflow=`hidden`,this._textareaElement.parentNode.appendChild(e),this._cachedLineHeight=e.clientHeight,e.remove(),this._setMinHeight(),this._setMaxHeight()}_measureScrollHeight(){let e=this._textareaElement,n=e.style.marginBottom||``,o=this._platform.FIREFOX,a=this._hasFocus,r=o?`cdk-textarea-autosize-measuring-firefox`:`cdk-textarea-autosize-measuring`;a&&(e.style.marginBottom=`${e.clientHeight}px`),e.classList.add(r);let u=e.scrollHeight-4;return e.classList.remove(r),a&&(e.style.marginBottom=n),u}_cacheTextareaPlaceholderHeight(){if(!this._isViewInited||this._cachedPlaceholderHeight!=null)return;if(!this.placeholder){this._cachedPlaceholderHeight=0;return}let e=this._textareaElement.value;this._textareaElement.value=this._textareaElement.placeholder,this._cachedPlaceholderHeight=this._measureScrollHeight(),this._textareaElement.value=e}_handleFocusEvent=e=>{this._hasFocus=e.type===`focus`};ngDoCheck(){this._platform.isBrowser&&this.resizeToFitContent()}resizeToFitContent(e=!1){if(!this._enabled||(this._cacheTextareaLineHeight(),this._cacheTextareaPlaceholderHeight(),!this._cachedLineHeight))return;let n=this._elementRef.nativeElement,o=n.value;if(!e&&this._minRows===this._previousMinRows&&o===this._previousValue)return;let a=this._measureScrollHeight(),r=Math.max(a,this._cachedPlaceholderHeight||0);n.style.height=`${r}px`,this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame<`u`?requestAnimationFrame(()=>this._scrollToCaretPosition(n)):setTimeout(()=>this._scrollToCaretPosition(n))}),this._previousValue=o,this._previousMinRows=this._minRows}reset(){this._initialHeight!==void 0&&(this._textareaElement.style.height=this._initialHeight)}_noopInputHandler(){}_scrollToCaretPosition(e){let{selectionStart:n,selectionEnd:o}=e;!this._destroyed.isStopped&&this._hasFocus&&e.setSelectionRange(n,o)}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[`textarea`,`cdkTextareaAutosize`,``]],hostAttrs:[`rows`,`1`,1,`cdk-textarea-autosize`],hostBindings:function(n,o){n&1&&xo$1(`input`,function(){return o._noopInputHandler()})},inputs:{minRows:[0,`cdkAutosizeMinRows`,`minRows`],maxRows:[0,`cdkAutosizeMaxRows`,`maxRows`],enabled:[2,`cdkTextareaAutosize`,`enabled`,Ge],placeholder:`placeholder`},exportAs:[`cdkTextareaAutosize`]})}return i})();var Pe=class i extends Ct{edit=X(void 0);internalValue=B$1(()=>{let t=this.edit();return t?t.value:this.value()});value=Wq(null);reset(){super.reset(),this.edit.set(void 0)}clearPendingEdit(){this.edit.set(void 0)}updateValue(t){if(this.disabled()||this.isReadonly())return;let e=this.ngControl?.control?.updateOn;e===`blur`||e===`submit`?this.edit.set({value:t}):this.value.set(t)}commitPendingValue(t){let e=this.edit();!e||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.value.set(e.value),this.edit.set(void 0))}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵdir=ue({type:i,inputs:{value:[1,`value`]},outputs:{value:`valueChange`},features:[vt$1]})};var Ve=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[`button`,`bxFieldAction`,``]],hostAttrs:[1,`bx-field-action`]})};function Uo(i){return i===``||typeof i==`number`&&!Number.isFinite(i)?void 0:i}function Jr(i,t){let e=i.validity,n=i.value,o=[];return e.valueMissing&&o.push({kind:`required`}),e.badInput&&o.push({kind:`parse`}),e.typeMismatch&&o.push({kind:i.type===`email`?`email`:`url`}),e.rangeUnderflow&&o.push({kind:`min`,context:{min:i.getAttribute(`min`)}}),e.rangeOverflow&&o.push({kind:`max`,context:{max:i.getAttribute(`max`)}}),e.stepMismatch&&o.push({kind:`step`,context:{step:i.getAttribute(`step`)}}),n&&i.minLength>=0&&n.length<i.minLength&&o.push({kind:`minLength`,context:{minLength:i.minLength}}),n&&i.maxLength>=0&&n.length>i.maxLength&&o.push({kind:`maxLength`,context:{maxLength:i.maxLength}}),n&&t.some(a=>!new RegExp(a.source,a.flags).test(n))&&o.push({kind:`pattern`}),o}var Cd=[`editor`];var Md=[[[``,`bxPrefix`,``],[``,`bxTextPrefix`,``],[``,`bxIconStart`,``]],[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Nd=[`[bxPrefix], [bxTextPrefix], [bxIconStart]`,`[bxSuffix], [bxTextSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var wd=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Td=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Pd(i,t){i&1&&(hr$2(0,`span`,12),zA(1,`*`),$r$1())}function Od(i,t){if(i&1&&(hr$2(0,`label`,4)(1,`span`,11),zA(2),$r$1(),Ra(3,Pd,2,0,`span`,12),$r$1()),i&2){let e=qo$1();xr$1(`for`,e.controlId()),cd$1(2),qk(e.resolvedLabel()),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?3:-1)}}function Id(i,t){if(i&1){let e=Ib$1();hr$2(0,`textarea`,13,0),xo$1(`input`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onInput(o))})(`focus`,function(){hl$1(e);let o=qo$1();return gl$1(o.onFocus())})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.onBlur())})(`compositionstart`,function(){hl$1(e);let o=qo$1();return gl$1(o.onCompositionStart())})(`compositionend`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onCompositionEnd(o))})(`cdkAutofill`,function(o){hl$1(e);let a=qo$1();return gl$1(a.autofilled.set(o.isAutofilled))}),$r$1()}if(i&2){let e=qo$1();zo$1(`required`,e.effectiveRequired())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly())(`value`,e.displayedValue())(`spellcheck`,e.resolvedSpellcheck())(`rows`,e.rows())(`cdkTextareaAutosize`,e.autosize())(`cdkAutosizeMinRows`,e.minRows())(`cdkAutosizeMaxRows`,e.maxRows()),xr$1(`id`,e.controlId())(`name`,e.name()||null)(`data-testid`,e.dataTestId())(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-invalid`,e.showError())(`aria-busy`,e.pending()||e.loading())(`autocomplete`,e.autocomplete())(`inputmode`,e.resolvedInputmode())(`autocapitalize`,e.resolvedAutocapitalize())(`autocorrect`,e.resolvedAutocorrect())(`enterkeyhint`,e.enterkeyhint())(`minlength`,e.minLength())(`maxlength`,e.maxLength())(`placeholder`,e.isFloating()||!e.label()?e.resolvedPlaceholder():``)}}function kd(i,t){if(i&1){let e=Ib$1();hr$2(0,`input`,14,0),xo$1(`pointerdown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onNativeInteraction(o))})(`click`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onNativeInteraction(o))})(`keydown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onNativeInteraction(o))})(`input`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onInput(o))})(`focus`,function(){hl$1(e);let o=qo$1();return gl$1(o.onFocus())})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.onBlur())})(`compositionstart`,function(){hl$1(e);let o=qo$1();return gl$1(o.onCompositionStart())})(`compositionend`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onCompositionEnd(o))})(`cdkAutofill`,function(o){hl$1(e);let a=qo$1();return gl$1(a.autofilled.set(o.isAutofilled))}),$r$1()}if(i&2){let e=qo$1();zo$1(`type`,e.nativeType())(`required`,e.effectiveRequired())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly())(`value`,e.displayedValue())(`spellcheck`,e.resolvedSpellcheck())(`multiple`,e.type()===`email`&&e.multiple()),xr$1(`id`,e.controlId())(`name`,e.name()||null)(`data-testid`,e.dataTestId())(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-invalid`,e.showError())(`aria-busy`,e.pending()||e.loading())(`autocomplete`,e.autocomplete())(`inputmode`,e.resolvedInputmode())(`autocapitalize`,e.resolvedAutocapitalize())(`autocorrect`,e.resolvedAutocorrect())(`enterkeyhint`,e.enterkeyhint())(`minlength`,e.minLength())(`maxlength`,e.maxLength())(`placeholder`,e.isFloating()||!e.label()?e.resolvedPlaceholder():``)(`min`,e.min())(`max`,e.max())(`step`,e.step())(`pattern`,e.nativePattern())}}function Dd(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,15),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.togglePassword())}),Oa(1,`bx-icon`,16),$r$1()}if(i&2){let e=qo$1();zo$1(`disabled`,e.effectiveDisabled()),xr$1(`aria-label`,e.resolvedVisibilityLabel()),cd$1(),zo$1(`name`,e.passwordVisible()?`eye-off`:`eye`)}}function Ed(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,15),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.copyValue())}),Oa(1,`bx-icon`,17),$r$1()}if(i&2){let e=qo$1();zo$1(`disabled`,e.effectiveDisabled()||e.copying()||!e.displayedValue()),xr$1(`aria-label`,e.resolvedCopyLabel())}}function Rd(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,9)(1,`button`,18),xo$1(`pointerdown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.startSpin(-1,o))})(`pointerup`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`pointercancel`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`pointerleave`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`click`,function(o){hl$1(e);let a=qo$1();return o.detail===0&&a.startSpin(-1,o),gl$1(a.stopSpin())}),Oa(2,`bx-icon`,19),$r$1(),hr$2(3,`button`,18),xo$1(`pointerdown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.startSpin(1,o))})(`pointerup`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`pointercancel`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`pointerleave`,function(){hl$1(e);let o=qo$1();return gl$1(o.stopSpin())})(`click`,function(o){hl$1(e);let a=qo$1();return o.detail===0&&a.startSpin(1,o),gl$1(a.stopSpin())}),Oa(4,`bx-icon`,20),$r$1()()}if(i&2){let e=qo$1();cd$1(),zo$1(`disabled`,e.isSpinDownDisabled()),xr$1(`aria-label`,e.resolvedDecreaseLabel()),cd$1(2),zo$1(`disabled`,e.isSpinUpDisabled()),xr$1(`aria-label`,e.resolvedIncreaseLabel())}}var gn=class i extends Pe{i18n=h(yD,{optional:!0});editingRaw=X(void 0);nativeErrors=X([]);badInput=X(!1);editor=Yq(`editor`);labelText=Yq(xt);labelTruncated=B$1(()=>this.labelText()?.truncated()??!1);passwordVisible=X(!1);copying=X(!1);copyStatus=X(void 0);isFocused=X(!1);autofilled=X(!1);rawValue=yi(this.value,{parse:t=>{if(this.multiline()||this.type()!==`number`)return{value:t};let e=t===``?null:Number(t);return this.badInput()||e!==null&&!Number.isFinite(e)?{error:{kind:`parse`}}:{value:e}},format:t=>t?.toString()??``});displayedValue=B$1(()=>this.editingRaw()??this.rawValue());isSpinDownDisabled=B$1(()=>this.effectiveDisabled()||this.isReadonly()||Number(this.displayedValue()||0)<=Number(this.min()??-1/0));isSpinUpDisabled=B$1(()=>this.effectiveDisabled()||this.isReadonly()||Number(this.displayedValue()||0)>=Number(this.max()??1/0));isFloating=B$1(()=>this.resolvedFloatLabel()===`always`||this.isFocused()||this.autofilled()||!!this.displayedValue()||this.multiline()||[`date`,`time`,`datetime-local`,`color`].includes(this.type()));resolvedDecreaseLabel=B$1(()=>zee(this.decreaseLabel(),this.i18n));resolvedIncreaseLabel=B$1(()=>zee(this.increaseLabel(),this.i18n));nativeType=B$1(()=>this.type()===`password`&&this.passwordVisible()?`text`:this.type());resolvedInputmode=B$1(()=>this.inputmode()??(this.multiline()?void 0:{email:`email`,tel:`tel`,url:`url`,search:`search`}[this.type()]));resolvedSpellcheck=B$1(()=>this.spellcheck()??(this.multiline()||[`text`,`search`].includes(this.type())));resolvedAutocapitalize=B$1(()=>this.autocapitalize()??(this.multiline()||[`text`,`search`].includes(this.type())?`sentences`:`none`));resolvedAutocorrect=B$1(()=>this.autocorrect()??(this.multiline()||[`text`,`search`].includes(this.type())?`on`:`off`));resolvedVisibilityLabel=B$1(()=>zee(this.passwordVisible()?this.hidePasswordLabel():this.showPasswordLabel(),this.i18n));resolvedCopyLabel=B$1(()=>zee(this.copyLabel(),this.i18n));resolvedCopyStatus=B$1(()=>zee(this.copyStatus()===`success`?this.copiedLabel():this.copyStatus()===`error`?this.copyErrorLabel():void 0,this.i18n));nativePattern=B$1(()=>this.pattern().length===1&&!this.pattern()[0].flags&&this.pattern()[0].source.startsWith(`^`)&&this.pattern()[0].source.endsWith(`$`)?this.pattern()[0].source:void 0);borderConfig=re(void 0);type=re(`text`);min=re(void 0,{transform:Uo});max=re(void 0,{transform:Uo});minLength=re(void 0);maxLength=re(void 0);pattern=re([]);step=re(void 0);autocomplete=re(void 0);inputmode=re(void 0);spellcheck=re(void 0);autocapitalize=re(void 0);autocorrect=re(void 0);enterkeyhint=re(void 0);multiple=re(!1,{transform:Ge});passwordToggle=re(!0,{transform:Ge});showPasswordLabel=re(`Show password`);hidePasswordLabel=re(`Hide password`);copyable=re(!1,{transform:Ge});copyLabel=re(`Copy value`);copiedLabel=re(`Value copied`);copyErrorLabel=re(`Could not copy value`);multiline=re(!1);rows=re(3);autosize=re(!0);minRows=re(2);maxRows=re(8);decreaseLabel=re(`Decrease value`);increaseLabel=re(`Increase value`);copyResult=vw();composing=!1;copyRevision=0;spinTimeout;spinInterval;constructor(){super(),this.destroyRef.onDestroy(()=>this.stopSpin()),$e$1(()=>{(this.type()!==`password`||this.multiline()||!this.passwordToggle()||this.effectiveDisabled())&&this.passwordVisible.set(!1),(this.effectiveDisabled()||this.isReadonly())&&(this.stopSpin(),this.editingRaw.set(void 0))}),Ew(()=>{let t=this.editor()?.nativeElement,e=this.pattern();if(this.displayedValue(),this.type(),this.multiline(),this.min(),this.max(),this.step(),this.minLength(),this.maxLength(),this.effectiveRequired(),this.effectiveDisabled(),this.isReadonly(),this.multiple(),!t)return;let n=Jr(t,e),o=n.find(a=>a.kind===`pattern`);t.setCustomValidity(o?_t(o,this.errorMessages(),this.formSettingsService.settings().errorMessages,this.i18n):``),JSON.stringify(n)!==JSON.stringify(this.nativeErrors())&&this.nativeErrors.set(n)})}reset(){super.reset(),this.editingRaw.set(void 0),this.badInput.set(!1),this.nativeErrors.set([]),this.stopSpin(),this.passwordVisible.set(!1),this.copyStatus.set(void 0),this.copying.set(!1),this.copyRevision++}startSpin(t,e){e.preventDefault(),this.stopSpin(),!(this.effectiveDisabled()||this.isReadonly()||this.type()!==`number`||this.multiline())&&(this.applyStep(t),this.spinTimeout=setTimeout(()=>{this.spinInterval=setInterval(()=>this.applyStep(t),80)},400))}stopSpin(){clearTimeout(this.spinTimeout),clearInterval(this.spinInterval),this.spinTimeout=void 0,this.spinInterval=void 0}focus(t){this.effectiveDisabled()||this.editor()?.nativeElement.focus(t)}togglePassword(){if(this.effectiveDisabled()||this.type()!==`password`||this.multiline()||!this.passwordToggle())return;let t=this.editor()?.nativeElement,e=t?.selectionStart,n=t?.selectionEnd,o=t?.selectionDirection;this.passwordVisible.update(a=>!a),t?.tagName===`INPUT`&&(t.type=this.passwordVisible()?`text`:`password`,e!=null&&n!=null&&t.setSelectionRange(e,n,o??void 0))}async copyValue(){if(!this.copyable()||this.effectiveDisabled()||this.copying()||!this.displayedValue())return;let t=this.editor()?.nativeElement.ownerDocument.defaultView?.navigator.clipboard,e=++this.copyRevision,n=this.displayedValue();this.copying.set(!0),this.copyStatus.set(void 0);try{if(!t)throw new Error(`Clipboard unavailable`);await t.writeText(n),!this.destroyRef.destroyed&&e===this.copyRevision&&n===this.displayedValue()&&this.copyable()&&!this.effectiveDisabled()&&(this.copyStatus.set(`success`),this.copyResult.emit(`success`))}catch{!this.destroyRef.destroyed&&e===this.copyRevision&&n===this.displayedValue()&&this.copyable()&&!this.effectiveDisabled()&&(this.copyStatus.set(`error`),this.copyResult.emit(`error`))}finally{!this.destroyRef.destroyed&&e===this.copyRevision&&this.copying.set(!1)}}controlValidationErrors(){return this.nativeErrors()}clearPendingEdit(){super.clearPendingEdit(),this.editingRaw.set(void 0),this.badInput.set(!1)}onInput(t){let e=t.target;if(this.effectiveDisabled()||this.isReadonly()){e.value=this.displayedValue();return}this.composing||(this.copyStatus.set(void 0),this.badInput.set(e.validity.badInput),this.setRawValue(e.value))}onNativeInteraction(t){this.isReadonly()&&this.type()===`color`&&!this.multiline()&&!(t instanceof KeyboardEvent&&t.key===`Tab`)&&t.preventDefault()}onCompositionStart(){this.composing=!0}onCompositionEnd(t){this.composing=!1,this.onInput(t)}onFocus(){this.isFocused.set(!0)}onBlur(){this.isFocused.set(!1),this.stopSpin(),this.markAsTouched()}commitPendingValue(t){let e=this.editingRaw();this.effectiveDisabled()||this.isReadonly()||e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.rawValue.set(e),this.editingRaw.set(void 0))}applyStep(t){let e=this.editor()?.nativeElement;if(e?.tagName!==`INPUT`||this.effectiveDisabled()||this.isReadonly()||this.type()!==`number`)return;let n=e,o=n.step;o===`any`&&(n.step=`1`);try{t>0?n.stepUp():n.stepDown(),this.badInput.set(!1),this.setRawValue(n.value)}finally{n.step=o,n.value=this.displayedValue()}}setRawValue(t){let e=this.ngControl?.control?.updateOn;e===`blur`||e===`submit`?this.editingRaw.set(t):this.rawValue.set(t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-input-field`]],viewQuery:function(e,n){e&1&&Ak(n.editor,Cd,5)(n.labelText,xt,5),e&2&&Mb$1(2)},hostVars:1,hostBindings:function(e,n){e&2&&xr$1(`id`,null)},inputs:{borderConfig:[1,`borderConfig`],type:[1,`type`],min:[1,`min`],max:[1,`max`],minLength:[1,`minLength`],maxLength:[1,`maxLength`],pattern:[1,`pattern`],step:[1,`step`],autocomplete:[1,`autocomplete`],inputmode:[1,`inputmode`],spellcheck:[1,`spellcheck`],autocapitalize:[1,`autocapitalize`],autocorrect:[1,`autocorrect`],enterkeyhint:[1,`enterkeyhint`],multiple:[1,`multiple`],passwordToggle:[1,`passwordToggle`],showPasswordLabel:[1,`showPasswordLabel`],hidePasswordLabel:[1,`hidePasswordLabel`],copyable:[1,`copyable`],copyLabel:[1,`copyLabel`],copiedLabel:[1,`copiedLabel`],copyErrorLabel:[1,`copyErrorLabel`],multiline:[1,`multiline`],rows:[1,`rows`],autosize:[1,`autosize`],minRows:[1,`minRows`],maxRows:[1,`maxRows`],decreaseLabel:[1,`decreaseLabel`],increaseLabel:[1,`increaseLabel`]},outputs:{copyResult:`copyResult`},features:[vt$1],ngContentSelectors:Nd,decls:17,vars:35,consts:[[`editor`,``],[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[`bxSurface`,``,1,`bx-input-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`],[`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-input-container`,3,`bxTooltip`],[1,`bx-floating-label`],[`cdkAutofill`,``,1,`bx-native-input`,3,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`rows`,`cdkTextareaAutosize`,`cdkAutosizeMinRows`,`cdkAutosizeMaxRows`],[`cdkAutofill`,``,1,`bx-native-input`,3,`type`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`multiple`],[1,`bx-input-actions`],[`type`,`button`,`bxFieldAction`,``,1,`bx-input-action`,3,`disabled`],[1,`bx-spinners-group`],[`role`,`status`,`aria-live`,`polite`,`aria-atomic`,`true`,1,`bx-input-copy-status`],[`bxTruncate`,``,1,`bx-input-label-text`],[`aria-hidden`,`true`,1,`bx-field-required`],[`cdkAutofill`,``,1,`bx-native-input`,3,`input`,`focus`,`blur`,`compositionstart`,`compositionend`,`cdkAutofill`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`rows`,`cdkTextareaAutosize`,`cdkAutosizeMinRows`,`cdkAutosizeMaxRows`],[`cdkAutofill`,``,1,`bx-native-input`,3,`pointerdown`,`click`,`keydown`,`input`,`focus`,`blur`,`compositionstart`,`compositionend`,`cdkAutofill`,`type`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`multiple`],[`type`,`button`,`bxFieldAction`,``,1,`bx-input-action`,3,`click`,`disabled`],[`size`,`16`,3,`name`],[`name`,`copy`,`size`,`16`],[`type`,`button`,1,`bx-spin-btn`,3,`pointerdown`,`pointerup`,`pointercancel`,`pointerleave`,`click`,`disabled`],[`name`,`minus`,`size`,`16`],[`name`,`plus`,`size`,`16`]],template:function(e,n){e&1&&(xd$1(Md),hr$2(0,`bx-form-field`,1)(1,`div`,2),yd$1(2),hr$2(3,`div`,3),iR(4,`bxTruncatedText`),Ra(5,Od,4,3,`label`,4),Ra(6,Id,2,25,`textarea`,5)(7,kd,2,27,`input`,6),$r$1(),hr$2(8,`div`,7),yd$1(9,1),Ra(10,Dd,2,3,`button`,8),Ra(11,Ed,2,2,`button`,8),Ra(12,Rd,5,4,`div`,9),$r$1()(),hr$2(13,`span`,10),zA(14),$r$1(),yd$1(15,2,wd),yd$1(16,3,Td),$r$1()),e&2&&(zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`has-spinners`,n.type()===`number`&&!n.multiline())(`is-floating`,n.isFloating()),zo$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness()),cd$1(2),zo$1(`bxTooltip`,dR(4,31,n.resolvedLabel(),n.labelTruncated(),n.resolvedTooltipOnTruncate())),cd$1(2),Na(n.label()?5:-1),cd$1(),Na(n.multiline()?6:7),cd$1(4),Na(n.type()===`password`&&!n.multiline()&&n.passwordToggle()?10:-1),cd$1(),Na(n.copyable()?11:-1),cd$1(),Na(n.type()===`number`&&!n.multiline()?12:-1),cd$1(2),qk(n.resolvedCopyStatus()))},dependencies:[CD,Ve,JD,he,r_,_i,Qr,Wt,xt,_n],styles:[`
.bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder, .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
    transition: none;
  }
}
[_nghost-%COMP%] {
  --%NS%bx-field-content-inset: var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  display: block;
  width: 100%;
  min-inline-size: 0;
}
.bx-input-wrapper[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex: 1;
  min-inline-size: 0;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--%NS%bx-bg-neutral);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
}
.bx-input-wrapper[_ngcontent-%COMP%]:hover:not(.is-disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-input-wrapper.is-disabled[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
}
.bx-input-wrapper[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  transform-origin: center;
  z-index: 2;
}
.bx-input-wrapper[_ngcontent-%COMP%]:focus-within:not(.is-disabled, .is-readonly)::after {
  transform: scaleX(1);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-input-container[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
}
.bx-native-input[_ngcontent-%COMP%] {
  width: 100%;
  min-inline-size: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem)) var(--%NS%bx-space-2, 0.5rem);
  min-block-size: var(--%NS%bx-input-min-block-size, calc(var(--%NS%bx-geometry-control-xl, 3.5rem) + var(--%NS%bx-space-1, 0.25rem)));
  background: transparent;
  border: none;
  outline: none;
  font-family: inherit;
  font-size: 1rem;
  line-height: inherit;
  color: var(--%NS%bx-text-heading);
  z-index: 1;
}
.bx-native-input[_ngcontent-%COMP%]::placeholder {
  color: var(--%NS%bx-text-secondary);
}
.bx-native-input[_ngcontent-%COMP%]:disabled {
  color: var(--%NS%bx-text-secondary);
  cursor: not-allowed;
}
.bx-native-input[readonly][_ngcontent-%COMP%]:not(:disabled) {
  cursor: default;
}
.bx-native-input[_ngcontent-%COMP%] {
  appearance: textfield;
}
.bx-native-input[_ngcontent-%COMP%]::-webkit-outer-spin-button, 
.bx-native-input[_ngcontent-%COMP%]::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}
.bx-floating-label[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  display: flex;
  align-items: baseline;
  min-inline-size: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  z-index: 2;
  transition:
    top 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]:focus-within:not(.is-readonly)   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.bx-field-required[_ngcontent-%COMP%] {
  flex: none;
  color: var(--%NS%bx-text-secondary);
  margin-inline-start: 0.125rem;
}
.bx-input-actions[_ngcontent-%COMP%] {
  display: flex;
  flex: 0 0 auto;
  justify-content: flex-end;
  align-items: center;
  align-self: stretch;
  margin-inline-start: auto;
  border-radius: inherit;
}
.bx-input-actions[_ngcontent-%COMP%]:empty {
  display: none;
}
.bx-spinners-group[_ngcontent-%COMP%] {
  display: flex;
  flex: 0 0 auto;
  justify-content: flex-end;
  align-items: center;
  align-self: stretch;
  z-index: 1;
}
.bx-spin-btn[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--%NS%bx-geometry-control-md, 2.5rem);
  flex: 0 0 var(--%NS%bx-geometry-control-md, 2.5rem);
  align-self: stretch;
  background: transparent;
  border: none;
  border-inline-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  outline: none;
  transition: background-color 0.1s ease, color 0.1s ease;
}
.bx-spin-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-color: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-primary);
}
.bx-spin-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  background-color: var(--%NS%bx-bg-element-active);
}
.bx-spin-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.3;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-shadow: none;
}
.bx-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-input-wrapper[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-input-wrapper[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]   .bx-input-actions[_ngcontent-%COMP%] {
  border-radius: max(0px, var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem)) - (var(--%NS%bx-border-width, 1px)));
}
.bx-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-spinners-group[_ngcontent-%COMP%] {
  border-radius: inherit;
  border-start-start-radius: var(--%NS%bx-rounded-none, 0);
  border-end-start-radius: var(--%NS%bx-rounded-none, 0);
  overflow: hidden;
}
.bx-spin-btn[_ngcontent-%COMP%]:last-child {
  border-start-end-radius: inherit;
  border-end-end-radius: inherit;
}
textarea.bx-native-input[_ngcontent-%COMP%] {
  height: auto;
  min-block-size: calc(var(--%NS%bx-geometry-control-xl, 3.5rem) + var(--%NS%bx-space-6, 1.5rem));
  resize: vertical;
}
.bx-spin-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-input-wrapper.is-readonly[_ngcontent-%COMP%]:not(.is-disabled)   .bx-spin-btn[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-native-input[_ngcontent-%COMP%]:-webkit-autofill    + .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
}
.bx-input-wrapper.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-input-wrapper.is-outline[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-input-wrapper.is-outline.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-input-wrapper.is-outline[_ngcontent-%COMP%]   .bx-input-actions[_ngcontent-%COMP%] {
  border-radius: max(0px, var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem)) - (var(--%NS%bx-border-width, 1px)));
}
.bx-input-actions[_ngcontent-%COMP%]:has(> .bx-input-action) {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem));
  padding-inline-end: max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2);
}
.bx-input-action[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-input-action[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-input-action[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-input-action[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-input-action[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-input-action[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-input-action[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-input-action[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-input-action[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-input-copy-status[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.bx-native-input[type=color][_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: var(--%NS%bx-geometry-control-md, 2.5rem);
  cursor: pointer;
}
@media (pointer: coarse) {
  .bx-spin-btn[_ngcontent-%COMP%] {
    inline-size: var(--%NS%bx-geometry-control-lg, 3rem);
    flex-basis: var(--%NS%bx-geometry-control-lg, 3rem);
  }
}`]})};var Ci=class i{radios=/* @__PURE__ */ new Set;select(t){for(let e of this.radios)e!==t&&e.sharesGroup(t)&&e.writeValue(t.value())}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};var Mi=new M(`BX_RADIO_GROUP`);var Ld=[`*`];function Ad(i,t){i&1&&(hr$2(0,`span`,7),zA(1,`*`),$r$1())}function Fd(i,t){if(i&1&&(hr$2(0,`span`,5),yd$1(1),zA(2),Ra(3,Ad,2,0,`span`,7),$r$1()),i&2){let e=qo$1();cd$1(2),Tb$1(``,e.resolvedLabel(),` `),cd$1(),Na(e.isFieldRequired()||e.group?.required()?3:-1)}}function Vd(i,t){if(i&1&&(hr$2(0,`span`,6),zA(1),$r$1()),i&2){let e=qo$1();zo$1(`id`,e.inputId()+`-readonly`),cd$1(),qk(e.resolvedReadonlyDescription())}}var es=class i extends KD{radioRegistry=h(Ci);formSettingsService=h(dn);i18n=h(yD,{optional:!0});group=h(Mi,{optional:!0});inputId=B$1(()=>`bx-radio-${FX()}`);resolvedLabel=B$1(()=>{this.i18n?.version?.();let t=this.label();if(t)return XD(t)?this.i18n?.translate(t.key)??t.key:t});effectiveDisabled=B$1(()=>this.isDisabled()||!!this.group?.disabled());effectiveName=B$1(()=>this.group?.groupName()??this.name());resolvedReadonlyDescription=B$1(()=>zee(this.readonlyDescription(),this.i18n));radioDescribedBy=B$1(()=>[this.group?.describedBy(),this.isReadonly()||this.group?.isReadonly()?`${this.inputId()}-readonly`:void 0].filter(Boolean).join(` `)||null);selected=B$1(()=>(this.group?this.group.value():this.internalValue())===this.value());resolvedSubscriptSizing=B$1(()=>this.subscriptSizing()??this.formSettingsService.settings().subscriptSizing);readonlyDescription=re(`Read only`);labelPosition=re(`after`);subscriptSizing=re(void 0);value=re.required();name=re(``);showTooltip=!1;constructor(){super(),this.radioRegistry.radios.add(this),h(ge).onDestroy(()=>this.radioRegistry.radios.delete(this))}sharesGroup(t){let e=this.ngControl?.control;return e&&e===t.ngControl?.control?!0:!!this.name()&&this.name()===t.name()&&this.nativeElement.closest(`form`)===t.nativeElement.closest(`form`)&&e?.parent===t.ngControl?.control?.parent}onSelect(){if(this.effectiveDisabled()||this.isReadonly()||this.group?.isReadonly()){for(let t of this.radioRegistry.radios){if(t!==this&&(this.group?t.group!==this.group:!this.sharesGroup(t)))continue;let e=t.nativeElement.querySelector(`input[type="radio"]`);e&&(e.checked=t.selected())}return}this.group?this.group.select(this.value()):(this.updateValue(this.value()),this.radioRegistry.select(this))}onReadonlyClick(t){(this.isReadonly()||this.group?.isReadonly())&&t.preventDefault()}onControlPointerDown(){(this.isReadonly()||this.group?.isReadonly())&&this.keyboardFocused.set(!1)}onReadonlyKeyDown(t){if(!(this.isReadonly()||this.group?.isReadonly())||![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,` `].includes(t.key)||(t.preventDefault(),t.key===` `))return;let e=t.target,n=(e.name?Array.from(e.ownerDocument.querySelectorAll(`input[type="radio"]`)):[e]).filter(a=>!a.disabled&&a.name===e.name&&a.form===e.form&&(!this.group||a.closest(`[role="radiogroup"]`)===e.closest(`[role="radiogroup"]`))),o=t.key===`ArrowLeft`||t.key===`ArrowUp`?-1:1;n[(n.indexOf(e)+o+n.length)%n.length]?.focus()}onBlur(){this.group?this.group.markTouched():this.markAsTouched()}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-radio`]],inputs:{readonlyDescription:[1,`readonlyDescription`],labelPosition:[1,`labelPosition`],subscriptSizing:[1,`subscriptSizing`],value:[1,`value`],name:[1,`name`]},features:[vt$1],ngContentSelectors:Ld,decls:7,vars:29,consts:[[3,`inline`,`tooltip`,`error`,`loading`,`forId`,`subscriptSizing`],[1,`bx-inline-wrapper`],[`type`,`radio`,1,`bx-visually-hidden`,3,`click`,`keydown`,`change`,`blur`,`required`,`disabled`,`checked`],[`bxSurface`,``,1,`bx-radio-circle`,3,`bxSurfaceEmission`],[1,`bx-radio-inner`],[1,`bx-inline-label`],[1,`bx-visually-hidden`,3,`id`],[1,`bx-inline-required`]],template:function(e,n){e&1&&(xd$1(),hr$2(0,`bx-form-field`,0)(1,`label`,1)(2,`input`,2),xo$1(`click`,function(a){return n.onReadonlyClick(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`change`,function(){return n.onSelect()})(`blur`,function(){return n.onBlur()}),$r$1(),hr$2(3,`div`,3),Oa(4,`div`,4),$r$1(),Ra(5,Fd,4,2,`span`,5),$r$1(),Ra(6,Vd,2,2,`span`,6),$r$1()),e&2&&(zo$1(`inline`,!0)(`tooltip`,n.tooltip())(`error`,n.errorMessage)(`loading`,n.loading())(`forId`,n.inputId())(`subscriptSizing`,n.resolvedSubscriptSizing()),cd$1(),eo(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly()||!!n.group?.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),cd$1(),zo$1(`required`,n.required()||!!n.group?.required())(`disabled`,n.effectiveDisabled())(`checked`,n.selected()),xr$1(`id`,n.inputId())(`name`,n.effectiveName()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-describedby`,n.radioDescribedBy()),cd$1(),eo(`is-checked`,n.selected())(`is-invalid`,!!n.errorMessage),zo$1(`bxSurfaceEmission`,n.errorMessage?`var(--bx-text-danger)`:`var(--bx-accent)`),cd$1(2),Na(n.resolvedLabel()?5:-1),cd$1(),Na(n.isReadonly()||n.group?.isReadonly()?6:-1))},dependencies:[JD,Tw,he],styles:[`
[_nghost-%COMP%] {
  display: block;
}
.bx-visually-hidden[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.bx-inline-wrapper[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  min-height: 1.5rem;
  vertical-align: middle;
}
.bx-inline-wrapper.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-inline-wrapper.is-readonly[_ngcontent-%COMP%]:not(.is-disabled) {
  cursor: default;
}
.bx-inline-label[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  color: var(--%NS%bx-text-primary);
  line-height: 1.5;
}
.bx-inline-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
  margin-left: 0.125rem;
}
.bx-radio-circle[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.125rem;
  height: 1.125rem;
  background-color: var(--%NS%bx-bg-surface);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  transition: border-color 0.15s ease;
}
.bx-radio-circle.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
  background-color: var(--%NS%bx-bg-danger-subtle);
}
.bx-radio-circle.is-checked[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-accent);
}
.bx-radio-circle.is-checked.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-radio-circle.is-checked[_ngcontent-%COMP%]   .bx-radio-inner[_ngcontent-%COMP%] {
  transform: scale(1);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-readonly)   input[_ngcontent-%COMP%]:focus-visible    ~ .bx-radio-circle[_ngcontent-%COMP%], 
.bx-inline-wrapper.is-readonly.is-keyboard-focused[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus-visible    ~ .bx-radio-circle[_ngcontent-%COMP%] {
  box-shadow: 0 0 0 3px var(--%NS%bx-accent-subtle);
}
.bx-radio-inner[_ngcontent-%COMP%] {
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--%NS%bx-on-accent);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  transform: scale(0);
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
}
.is-invalid[_ngcontent-%COMP%]   .bx-radio-inner[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-danger);
}
.bx-radio-circle[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-edge: var(--%NS%bx-border-strong);
  --%NS%bx-glass-min-opacity: 0.65;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  box-sizing: border-box;
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
}
.bx-radio-circle[data-bx-surface].is-checked[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-accent);
  --%NS%bx-glass-min-opacity: 1;
  --%NS%bx-glass-edge: var(--%NS%bx-border-accent);
  --%NS%bx-glass-text: var(--%NS%bx-text-accent);
}
.bx-radio-circle[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-danger-subtle);
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
  --%NS%bx-glass-text: var(--%NS%bx-text-danger);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled, .is-readonly):hover   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid) {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral-hover);
  --%NS%bx-glass-edge: var(--%NS%bx-border-accent);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled, .is-readonly):hover   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked {
  --%NS%bx-glass-surface: var(--%NS%bx-accent-hover);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled, .is-readonly):hover   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-accent-hover);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid) {
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--%NS%bx-border-strong) 24%, var(--%NS%bx-glass-surface)),
      var(--%NS%bx-glass-surface) 55%,
      color-mix(in srgb, var(--%NS%bx-border-strong) 10%, var(--%NS%bx-glass-surface))) !important;
  border-top-color: var(--%NS%bx-border-strong);
  border-bottom-color: var(--%NS%bx-border-default);
  border-color: var(--%NS%bx-glass-edge);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked {
  --%NS%bx-glass-surface: var(--%NS%bx-accent-subtle);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%] {
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--%NS%bx-color-accent-50) 24%, var(--%NS%bx-accent)),
      var(--%NS%bx-accent) 42%,
      var(--%NS%bx-accent) 65%,
      color-mix(in srgb, var(--%NS%bx-border-accent) 18%, var(--%NS%bx-accent))) !important;
  border-top-color: color-mix(in srgb, var(--%NS%bx-color-accent-100) 60%, var(--%NS%bx-accent));
  border-inline-color: var(--%NS%bx-accent);
  border-bottom-color: var(--%NS%bx-border-accent);
  background-color: var(--%NS%bx-accent);
}
.high-contrast[_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%], 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%], .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%] {
  background-image: none !important;
  border-color: var(--%NS%bx-glass-edge);
}
@media (forced-colors: active) {
  .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid).is-checked   .bx-radio-inner[_ngcontent-%COMP%] {
    background-image: none !important;
    border-color: ButtonText;
  }
}
.high-contrast[_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid), .high-contrast   [_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid), 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid), .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid) {
  background-image: none !important;
  border-color: var(--%NS%bx-glass-edge);
}
@media (forced-colors: active) {
  .bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled)   .bx-radio-circle[data-bx-surface][_ngcontent-%COMP%]:not(.is-invalid) {
    background-image: none !important;
    border-color: ButtonText;
  }
}
.bx-inline-wrapper.label-before[_ngcontent-%COMP%]   .bx-inline-label[_ngcontent-%COMP%] {
  order: -1;
}`],changeDetection:1})};var zd=[[[`bx-error`]],[[`bx-hint`]],[[``,`bxIconStart`,``]]];var Bd=[`bx-error`,`bx-hint`,`[bxIconStart]`];var Hd=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var jd=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Wd(i,t){i&1&&Oa(0,`bx-loading-spinner`,11),i&2&&zo$1(`size`,16)(`decorative`,!0)}function qd(i,t){i&1&&Oa(0,`bx-icon`,12)}function $d(i,t){i&1&&yd$1(0,2,null,qd,1,0)}function Ud(i,t){if(i&1&&Ra(0,Wd,1,2,`bx-loading-spinner`,11)(1,$d,2,0),i&2){let e=t.$implicit;Na(e?0:1)}}function Gd(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,13),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clear())}),Oa(1,`bx-icon`,14),$r$1()}if(i&2){let e=qo$1();zo$1(`disabled`,e.disabled()||e.isReadonly()),xr$1(`aria-label`,e.resolvedClearLabel())}}function Kd(i,t){if(i&1&&(hr$2(0,`span`,15),zA(1),$r$1(),hr$2(2,`span`,15),zA(3),$r$1()),i&2){let e=qo$1();cd$1(),qk(e.resolvedRetainedError()),cd$1(2),qk(e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel())}}function Zd(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,16),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.retrySearch())}),Oa(1,`bx-icon`,17),zA(2),$r$1()}if(i&2){let e=qo$1();RA(e.retryConfig().buttonClass??``),zo$1(`variant`,e.retryConfig().variant??`text`)(`color`,e.retryConfig().color??`primary`)(`outlined`,e.retryConfig().outlined??!1)(`disabled`,e.disabled()||e.isReadonly())(`loading`,e.isBusy()),xr$1(`aria-label`,e.resolvedRetryAriaLabel()),cd$1(2),Tb$1(``,e.resolvedRetryLabel(),` `)}}var hn=class i extends Pe{i18n=h(yD,{optional:!0});retryError=X(void 0);retrying=B$1(()=>this.retryError()!==void 0);resolvedClearLabel=B$1(()=>zee(this.clearLabel(),this.i18n));resolvedLoadError=B$1(()=>zee(this.loadError(),this.i18n));resolvedLoadingLabel=B$1(()=>zee(this.loadingLabel(),this.i18n));resolvedLoadingAriaLabel=B$1(()=>zee(this.loadingAriaLabel(),this.i18n));resolvedRetryLabel=B$1(()=>zee(this.retryLabel(),this.i18n));resolvedRetryAriaLabel=B$1(()=>zee(this.retryConfig().ariaLabel,this.i18n)||this.resolvedRetryLabel());resolvedRetainedError=B$1(()=>zee(this.retryError()??this.loadError(),this.i18n));isBusy=B$1(()=>this.loading()||this.pending());showRetry=B$1(()=>!!this.loadError()||this.retrying());showStatus=B$1(()=>!!this.resolvedLoadError()||this.isBusy()&&(!!this.resolvedLoadingLabel()||this.showRetry()));searchDescribedBy=B$1(()=>`${this.describedBy()} ${this.controlId()}-search-status`);isCompact=B$1(()=>!!this.label()||this.compact());borderConfig=re(void 0);clearLabel=re(`Clear search`);autocomplete=re(`off`);loadError=re(void 0);loadingLabel=re(void 0);loadingAriaLabel=re(`Searching`);retryLabel=re(`Retry search`);retryConfig=re({});compact=re(!1);search=vw();retry=vw();composing=!1;constructor(){super(),$e$1(()=>{this.retrying()&&!this.loading()&&this.retryError.set(void 0)})}clear(){this.disabled()||this.isReadonly()||(this.retryError.set(void 0),this.updateValue(``),this.search.emit(``),this.focus())}retrySearch(){this.disabled()||this.isReadonly()||this.isBusy()||this.retrying()||!this.loadError()||(this.retryError.set(this.loadError()),this.focus(),this.retry.emit(this.internalValue()??``))}onInput(t){if(this.composing||this.disabled()||this.isReadonly())return;let e=t.target.value;this.retryError.set(void 0),this.updateValue(e),this.search.emit(e)}onCompositionStart(){this.composing=!0}onCompositionEnd(t){this.composing=!1,this.onInput(t)}onBlur(){this.markAsTouched()}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-search-input`]],inputs:{borderConfig:[1,`borderConfig`],clearLabel:[1,`clearLabel`],autocomplete:[1,`autocomplete`],loadError:[1,`loadError`],loadingLabel:[1,`loadingLabel`],loadingAriaLabel:[1,`loadingAriaLabel`],retryLabel:[1,`retryLabel`],retryConfig:[1,`retryConfig`],compact:[1,`compact`]},outputs:{search:`search`,retry:`retry`},features:[vt$1],ngContentSelectors:Bd,decls:17,vars:52,consts:[[`searchOverflow`,`bxTruncate`],[3,`control`,`label`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`hideRequiredMarker`,`subscriptSizing`,`forId`],[`bxSurface`,``,`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-search-input-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-search-icon-left`],[3,`value`],[`type`,`search`,`bxTruncate`,``,1,`bx-native-search-input`,3,`input`,`blur`,`compositionstart`,`compositionend`,`id`,`placeholder`,`required`,`readOnly`,`disabled`,`value`],[`type`,`button`,`bxFieldAction`,``,1,`bx-search-clear-btn`,3,`disabled`],[1,`bx-search-feedback`],[1,`bx-search-status`],[`role`,`status`,3,`id`],[`bx-button`,``,`type`,`button`,3,`variant`,`color`,`outlined`,`class`,`disabled`,`loading`],[3,`size`,`decorative`],[`name`,`search`,`size`,`16`],[`type`,`button`,`bxFieldAction`,``,1,`bx-search-clear-btn`,3,`click`,`disabled`],[`name`,`x`,`size`,`16`],[`aria-hidden`,`true`,1,`bx-search-status-reserve`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`,`outlined`,`disabled`,`loading`],[`name`,`rotate-cw`,`size`,`16`]],template:function(e,n){if(e&1&&(xd$1(zd),hr$2(0,`bx-form-field`,1)(1,`div`,2),iR(2,`bxTruncatedText`),hr$2(3,`span`,3)(4,`bx-visual-transition`,4),fd$1(5,Ud,2,1,`ng-template`),$r$1()(),hr$2(6,`input`,5,0),xo$1(`input`,function(a){return n.onInput(a)})(`blur`,function(){return n.onBlur()})(`compositionstart`,function(){return n.onCompositionStart()})(`compositionend`,function(a){return n.onCompositionEnd(a)}),$r$1(),Ra(8,Gd,2,2,`button`,6),$r$1(),hr$2(9,`div`,7)(10,`div`,8),Ra(11,Kd,4,2),hr$2(12,`span`,9),zA(13),$r$1()(),Ra(14,Zd,3,9,`button`,10),$r$1(),yd$1(15,0,Hd),yd$1(16,1,jd),$r$1()),e&2){let o=gA(7);zo$1(`control`,n.fieldControl)(`label`,n.label())(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`is-compact`,n.isCompact())(`is-invalid`,n.showError())(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),zo$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,dR(2,48,o.text(),o.truncated(),n.resolvedTooltipOnTruncate())),cd$1(3),zo$1(`value`,n.isBusy()&&!n.showRetry()),cd$1(2),zo$1(`id`,n.controlId())(`placeholder`,n.resolvedPlaceholder())(`required`,n.effectiveRequired())(`readOnly`,n.isReadonly())(`disabled`,n.disabled())(`value`,n.internalValue()??``),xr$1(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`autocomplete`,n.autocomplete())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.searchDescribedBy())(`aria-busy`,n.isBusy())(`aria-invalid`,n.showError()),cd$1(2),Na(n.internalValue()&&!n.isReadonly()?8:-1),cd$1(),eo(`has-status`,n.showStatus()),cd$1(),eo(`cdk-visually-hidden`,!n.showStatus()),cd$1(),Na(n.showRetry()?11:-1),cd$1(),eo(`bx-search-error`,!n.isBusy()&&!!n.resolvedLoadError()),zo$1(`id`,n.controlId()+`-search-status`),cd$1(),qk(n.isBusy()?n.resolvedLoadingLabel()||n.resolvedLoadingAriaLabel():n.resolvedLoadError()),cd$1(),Na(n.showRetry()?14:-1)}},dependencies:[CD,Ve,Ju$1,JD,he,r_,$t,we,Wt,xt,_n],styles:[`
[_nghost-%COMP%] {
  display: block;
  width: 100%;
  min-inline-size: 0;
}
.bx-search-input-wrapper[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  min-height: 3.85rem;
  padding: var(--%NS%bx-space-1, 0.25rem) max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2) var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem));
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bx-search-input-wrapper[_ngcontent-%COMP%]:hover:not(.is-disabled, .is-readonly) {
  border-color: var(--%NS%bx-border-strong);
}
.bx-search-input-wrapper[_ngcontent-%COMP%]:focus-within:not(.is-disabled, .is-readonly) {
  border-color: var(--%NS%bx-border-brand);
  box-shadow: 0 0 0 3px var(--%NS%bx-primary-subtle);
}
.bx-search-input-wrapper.is-compact[_ngcontent-%COMP%] {
  min-height: var(--%NS%bx-space-10, 2.5rem);
}
.bx-search-input-wrapper.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-search-input-wrapper.is-invalid[_ngcontent-%COMP%]:focus-within:not(.is-readonly) {
  box-shadow: 0 0 0 3px var(--%NS%bx-bg-danger-subtle);
}
.bx-search-input-wrapper.is-disabled[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  cursor: not-allowed;
}
.bx-search-icon-left[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 1rem;
  block-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  flex-shrink: 0;
}
.bx-native-search-input[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-width: 0;
  width: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-2, 0.5rem) 0;
  background: transparent;
  border: none;
  outline: none;
  appearance: none;
  font-family: inherit;
  font-size: 0.875rem;
  color: var(--%NS%bx-text-heading);
}
.bx-native-search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button, 
.bx-native-search-input[_ngcontent-%COMP%]::-webkit-search-decoration {
  appearance: none;
  display: none;
}
.bx-native-search-input[_ngcontent-%COMP%]::placeholder {
  color: var(--%NS%bx-text-secondary);
}
.bx-native-search-input[_ngcontent-%COMP%]:disabled {
  color: var(--%NS%bx-text-secondary);
  cursor: not-allowed;
}
.bx-native-search-input[readonly][_ngcontent-%COMP%]:not(:disabled) {
  cursor: default;
}
.bx-search-clear-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-search-clear-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-search-clear-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-search-clear-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-search-clear-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-search-clear-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-search-clear-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-search-clear-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-search-clear-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-search-clear-btn.hidden[_ngcontent-%COMP%] {
  opacity: 0;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
}
.bx-search-feedback[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.bx-search-feedback.has-status[_ngcontent-%COMP%] {
  padding-block-start: var(--%NS%bx-search-feedback-gap, var(--%NS%bx-space-2, 0.5rem));
}
.bx-readonly[_nghost-%COMP%]:not(:has(input:disabled))   button[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-search-status[_ngcontent-%COMP%] {
  display: grid;
  inline-size: 100%;
  min-inline-size: 0;
  line-height: 1.5;
}
.bx-search-status[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  grid-area: 1/1;
  overflow-wrap: anywhere;
}
.bx-search-status-reserve[_ngcontent-%COMP%] {
  visibility: hidden;
}
.bx-search-error[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-shadow: none;
}
.bx-search-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
}
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-search-input-wrapper[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-search-input-wrapper[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-search-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-search-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}`]})};function Xd(i,t){if(i&1&&(hr$2(0,`span`,1),zA(1),$r$1()),i&2){let e=qo$1();cd$1(),qk(e.errorText())}}function Yd(i,t){if(i&1&&ti(0,2),i&2){let e=qo$1();zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.context())}}function Qd(i,t){i&1&&Oa(0,`bx-icon`,5)}function Jd(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,4),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.request.emit())}),Ra(1,Qd,1,0,`bx-icon`,5),zA(2),$r$1()}if(i&2){let e=qo$1();RA(e.config().buttonClass??``),zo$1(`variant`,e.config().variant??`text`)(`color`,e.config().color??`primary`)(`outlined`,e.config().outlined??!1)(`disabled`,e.disabled())(`loading`,e.loading()),xr$1(`aria-label`,e.accessibleLabel()),cd$1(),Na(e.retry()?1:-1),cd$1(),Tb$1(` `,e.text(),` `)}}var Ni=class i{i18n=h(yD,{optional:!0});text=B$1(()=>{let t=this.config(),e=zee(t.text??`Load more`,this.i18n),n=t.retryText,o=zee(n,this.i18n),a=!!n&&(!XD(n)||o!==n.key);return this.loading()?zee(t.loadingText??`Loading`,this.i18n):this.retry()&&a?o:e});accessibleLabel=B$1(()=>zee(this.config().ariaLabel,this.i18n)||this.text());errorText=B$1(()=>zee(this.error(),this.i18n));context=B$1(()=>({$implicit:this.text(),loading:this.loading(),disabled:this.disabled()||this.loading(),request:()=>this.request.emit()}));retry=re(!1);visible=re(!1);loading=re(!1);disabled=re(!1);error=re(void 0);config=re({});buttonTemplate=re(void 0);request=vw();static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-load-more-footer`]],hostVars:2,hostBindings:function(e,n){e&2&&(Sk(`hidden`,!n.visible()),xr$1(`aria-busy`,n.loading()?`true`:null))},inputs:{retry:[1,`retry`],visible:[1,`visible`],loading:[1,`loading`],disabled:[1,`disabled`],error:[1,`error`],config:[1,`config`],buttonTemplate:[1,`buttonTemplate`]},outputs:{request:`request`},decls:4,vars:4,consts:[[1,`bx-load-more-footer`],[`role`,`status`,1,`bx-load-more-error`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bx-button`,``,`type`,`button`,3,`variant`,`color`,`outlined`,`class`,`disabled`,`loading`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`,`outlined`,`disabled`,`loading`],[`name`,`rotate-cw`,`size`,`16`]],template:function(e,n){if(e&1&&(hr$2(0,`div`,0),Ra(1,Xd,2,1,`span`,1),Ra(2,Yd,1,2,`ng-container`,2)(3,Jd,3,10,`button`,3),$r$1()),e&2){let o;RA(n.config().footerClass??``),cd$1(),Na(n.errorText()?1:-1),cd$1(),Na((o=n.buttonTemplate())?2:3,o)}},dependencies:[we,Ua,r_],styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 100%;
  box-sizing: border-box;
}
[hidden][_nghost-%COMP%] {
  display: none;
}
.bx-load-more-footer[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: left;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-load-more-padding, var(--%NS%bx-space-2, 0.5rem) 0);
}
.bx-load-more-error[_ngcontent-%COMP%] {
  flex-basis: 100%;
  color: var(--%NS%bx-text-danger);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}`]})};var at=class i{nativeElement=h(Ce).nativeElement;viewContainerRef=h(go$1);ngZone=h(ce);destroyRef=h(ge);overflowing=X(!1);requested=X(!1);retrying=X(!1);keepVisible=X(!1);actionVisible=B$1(()=>!this.loadMoreSuppressed()&&(this.loadMoreHasMore()||!!this.loadMoreError()||this.keepVisible()&&this.loadMoreLoading())&&(this.loadMoreConfig().buttonMode===`always`||!this.overflowing()||this.keepVisible()||!!this.loadMoreError()));loadMoreHasMore=re(!1);loadMoreLoading=re(!1);loadMoreSuppressed=re(!1);loadMoreDisabled=re(!1);loadMoreError=re(void 0);loadMoreConfig=re({});loadMoreTemplate=re(void 0);loadMoreRevision=re(void 0);loadMore=vw();footer;wasLoading=!1;previousRevision;constructor(){Jt(()=>this.mount()),Ew(()=>{let t=this.loadMoreLoading(),e=this.loadMoreRevision();(this.wasLoading&&!t||!t&&this.previousRevision!==e)&&this.complete(),this.wasLoading=t,this.previousRevision=e,this.updateFooter()})}complete(){this.requested.set(!1),this.retrying.set(!1),this.keepVisible.set(!1)}request(t=`button`){this.canRequest(t)&&(this.requested.set(!0),this.retrying.set(!!this.loadMoreError()),this.keepVisible.set(t!==`scroll`),this.loadMore.emit({source:this.loadMoreError()?`retry`:t}))}canRequest(t){return!this.loadMoreSuppressed()&&(this.loadMoreHasMore()||!!this.loadMoreError())&&!this.loadMoreDisabled()&&!this.loadMoreLoading()&&!this.requested()&&(t!==`scroll`||!this.loadMoreError())}mount(){this.footer=this.viewContainerRef.createComponent(Ni),this.nativeElement.append(this.footer.location.nativeElement),this.footer.instance.request.subscribe(()=>this.request()),this.ngZone.runOutsideAngular(()=>{let t=Zee(this.nativeElement,this.nativeElement,()=>{let e=this.footer?.location.nativeElement?.offsetHeight??0;Yee(this.nativeElement,this.nativeElement,e).distance<=(this.loadMoreConfig().threshold??32)&&this.canRequest(`scroll`)&&this.ngZone.run(()=>this.request(`scroll`))},()=>this.measure());this.destroyRef.onDestroy(()=>{t(),this.footer?.destroy()})}),this.measure(),this.updateFooter()}measure(){let t=this.footer?.location.nativeElement?.offsetHeight??0,{overflowing:e}=Yee(this.nativeElement,this.nativeElement,t);e!==this.overflowing()&&this.ngZone.run(()=>this.overflowing.set(e))}updateFooter(){if(!this.footer)return;let t=this.actionVisible(),e=this.footer.location.nativeElement;!t&&e.contains(this.nativeElement.ownerDocument.activeElement)&&(this.nativeElement.hasAttribute(`tabindex`)||this.nativeElement.setAttribute(`tabindex`,`-1`),this.nativeElement.focus({preventScroll:!0})),this.footer.setInput(`visible`,t),this.footer.setInput(`loading`,this.loadMoreLoading()),this.footer.setInput(`disabled`,this.loadMoreDisabled()||this.requested()&&!this.loadMoreLoading()),this.footer.setInput(`retry`,!!this.loadMoreError()||this.retrying()),this.footer.setInput(`error`,this.loadMoreError()),this.footer.setInput(`config`,this.loadMoreConfig()),this.footer.setInput(`buttonTemplate`,this.loadMoreTemplate())}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxLoadMore`,``]],inputs:{loadMoreHasMore:[1,`loadMoreHasMore`],loadMoreLoading:[1,`loadMoreLoading`],loadMoreSuppressed:[1,`loadMoreSuppressed`],loadMoreDisabled:[1,`loadMoreDisabled`],loadMoreError:[1,`loadMoreError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],loadMoreRevision:[1,`loadMoreRevision`]},outputs:{loadMore:`loadMore`},exportAs:[`bxLoadMore`]})};var wi=class{constructor(t,e){this.element=t;this.contents=e}element;contents;styles=/* @__PURE__ */ new Map;motion;completion;originalInert=null;originalHidden=null;captured=!1;start(t,e,n){this.restore();let o=this.element.ownerDocument.defaultView?.getComputedStyle(this.element),a=this.element.parentElement,r=a&&this.element.ownerDocument.defaultView?.getComputedStyle(a),m=(a?Array.from(a.children).filter(X=>X!==this.element&&X.getClientRects().length>0):[]).length&&parseFloat(r?.rowGap??`0`)||0,f=this.element.offsetHeight,P=this.element.clientWidth*(t===`right`?.3:-.3),O=parseFloat(o?.paddingBlockStart??`0`)||0,R=parseFloat(o?.paddingBlockEnd??`0`)||0,F=parseFloat(o?.borderBlockStartWidth??`0`)||0,K=parseFloat(o?.borderBlockEndWidth??`0`)||0,te=parseFloat(o?.marginBlockStart??`0`)||0,k=parseFloat(o?.marginBlockEnd??`0`)||0,z=parseFloat(o?.opacity??`1`);this.completion=n,this.originalInert=this.element.getAttribute(`inert`),this.originalHidden=this.element.getAttribute(`aria-hidden`),this.captured=!0,this.element.setAttribute(`inert`,``),this.element.setAttribute(`aria-hidden`,`true`),this.style(this.element,`overflow`,`clip`),this.style(this.element,`box-sizing`,`border-box`),this.style(this.element,`min-block-size`,`0`);for(let X of this.contents)this.style(X,`block-size`,`${X.offsetHeight}px`);if(e){this.finish();return}this.motion=es$1([0],([X],[me])=>{let Se=Math.max(0,Math.min(1,X/1e3)),le=Math.min(1,Se/.55),Qe=Math.max(0,(Se-.15)/.85),De=1-Qe;this.style(this.element,`opacity`,String(z*(1-le))),this.style(this.element,`block-size`,`${f*De}px`),this.style(this.element,`padding-block-start`,`${O*De}px`),this.style(this.element,`padding-block-end`,`${R*De}px`),this.style(this.element,`border-block-start-width`,`${F*De}px`),this.style(this.element,`border-block-end-width`,`${K*De}px`),this.style(this.element,`margin-block-start`,`${te*De}px`),this.style(this.element,`margin-block-end`,`${k*De-m*Qe}px`);for(let Fn of this.contents)this.style(Fn,`translate`,`${P*le}px 0`);Math.abs(1e3-X)<1&&Math.abs(me)<10&&this.finish()},wo$1.snappy),this.motion.retarget([1e3])}finish(){let t=this.completion;t&&(this.completion=void 0,this.motion?.destroy(),this.motion=void 0,this.style(this.element,`display`,`none`),t())}restore(){this.completion=void 0,this.motion?.destroy(),this.motion=void 0;for(let[t,e]of this.styles)for(let[n,o]of e)o?t.style.setProperty(n,o):t.style.removeProperty(n);this.styles.clear(),this.captured&&(this.originalInert===null?this.element.removeAttribute(`inert`):this.element.setAttribute(`inert`,this.originalInert),this.originalHidden===null?this.element.removeAttribute(`aria-hidden`):this.element.setAttribute(`aria-hidden`,this.originalHidden)),this.captured=!1}style(t,e,n){let o=this.styles.get(t);o||(o=/* @__PURE__ */ new Map,this.styles.set(t,o)),o.has(e)||o.set(e,t.style.getPropertyValue(e)),Jn(t,{[e]:n})}};var ts={primary:`var(--bx-text-brand)`,accent:`var(--bx-text-accent)`,success:`var(--bx-text-success-readable, var(--bx-text-success))`,danger:`var(--bx-text-danger-readable, var(--bx-text-danger))`,info:`var(--bx-text-info-readable, var(--bx-text-info))`,warn:`var(--bx-text-warn-readable, var(--bx-text-warn))`,grayscale:`var(--bx-text-primary)`};var Ti=80;var Pi=400;var Oi={staggerMs:50,maxStaggerMs:150,hiddenScale:.72,singleHiddenScale:.97,pop:.16,singlePop:.015,strain:.025,singleStrain:.008,velocityWeight:.1,travel:.12};var rt={armThreshold:.65,commitThreshold:.78,destructiveCommitThreshold:.94,resistance:1.25,destructiveResistance:8,destructivePlateau:.15,resistanceEnd:.4,destructiveResistanceEnd:.9};var ec=[`wideProbe`];var tc=[`probe`];var nc=[`pagerProbe`];var ic=[`captionProbe`];var oc=[`fullProbe`];var ac=[`gapProbe`];var rc=[`closeProbe`];var ns=(i,t)=>t.id;function sc(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,22),xo$1(`pointerdown`,function(o){return o.stopPropagation()})(`click`,function(o){hl$1(e);let a=qo$1();return gl$1(a.openActions(o))}),Oa(1,`bx-icon`,23),$r$1()}if(i&2){let e=qo$1();zo$1(`hidden`,e.side()!==null)(`disabled`,e.disabled())(`id`,e.instanceId+`-menu-trigger`)(`bxTooltip`,e.contextMenuDirective().isOpen()?``:e.menuText()),xr$1(`tabindex`,e.origin().getAttribute(`role`)===`gridcell`?-1:null)(`aria-label`,e.menuText())(`aria-expanded`,e.contextMenuDirective().isOpen())}}function lc(i,t){if(i&1){let e=Ib$1();hr$2(0,`span`,28),xo$1(`pointerdown`,function(o){hl$1(e);let a=qo$1().$implicit,r=qo$1();return gl$1(!r.canScroll(a,-1)&&o.preventDefault())}),hr$2(1,`button`,29),xo$1(`click`,function(o){hl$1(e);let a=qo$1().$implicit,r=qo$1();return o.stopPropagation(),gl$1(r.scrollActions(a,-1))}),Oa(2,`bx-icon`,30),$r$1()()}if(i&2){let e=qo$1().$implicit,n=qo$1();zo$1(`inert`,n.fullActionId()!==null),cd$1(),zo$1(`disabled`,!n.canScroll(e,-1)),xr$1(`tabindex`,n.interactive()?null:-1)(`aria-label`,n.previousText())}}function dc(i,t){if(i&1&&(hr$2(0,`span`,35,10),iR(2,`bxTruncatedText`),zA(3),$r$1()),i&2){let e=gA(1),n=qo$1().$implicit,o=qo$1(2);zo$1(`bxTooltip`,lR(2,2,o.actionText(n),e.truncated())),cd$1(3),qk(o.actionText(n))}}function cc(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,31)(1,`div`,32)(2,`button`,33),xo$1(`click`,function(o){let a=hl$1(e).$implicit,r=qo$1(2);return gl$1(r.invoke(a,`swipe`,o))}),Oa(3,`bx-icon`,34),Ra(4,dc,4,5,`span`,35),$r$1(),hr$2(5,`label`,36,9),iR(7,`bxTruncatedText`),zA(8),$r$1()()()}if(i&2){let e=t.$implicit,n=gA(6),o=qo$1().$implicit,a=qo$1();eo(`is-edge`,a.edge(o,e))(`is-unavailable`,a.disabled()||!!e.disabled||a.busy(e)),zo$1(`bxTooltipDwell`,a.tooltipDwell())(`bxTooltip`,a.compact()?a.actionText(e):``)(`inert`,a.fullActionId()!==null&&a.fullActionId()!==e.id),cd$1(2),zo$1(`id`,a.actionId(o,e))(`color`,e.color??(e.role===`destructive`?`danger`:`primary`))(`disabled`,a.disabled()||!!e.disabled)(`loading`,a.busy(e)),xr$1(`tabindex`,a.interactive()?null:-1)(`role`,a.origin().getAttribute(`role`)===`menuitem`?`menuitem`:null)(`aria-label`,a.failed().includes(e.id)?a.actionText(e):a.text(e.ariaLabel??e.label)),cd$1(),zo$1(`name`,a.failed().includes(e.id)?e.retryIcon??`rotate-cw`:a.completedAction()?.id===e.id?`check`:e.icon)(`contentTemplate`,!a.failed().includes(e.id)&&a.completedAction()?.id!==e.id?e.iconTemplate:void 0)(`size`,a.iconSize()),cd$1(),Na(a.fullActionId()===e.id&&a.failed().includes(e.id)?4:-1),cd$1(),zo$1(`bxTruncate`,!a.compact())(`hidden`,a.compact())(`bxTooltip`,lR(7,23,a.actionText(e),n.truncated()))(`for`,a.actionId(o,e)),cd$1(3),qk(a.actionText(e))}}function uc(i,t){if(i&1){let e=Ib$1();hr$2(0,`span`,28),xo$1(`pointerdown`,function(o){hl$1(e);let a=qo$1().$implicit,r=qo$1();return gl$1(!r.canScroll(a,1)&&o.preventDefault())}),hr$2(1,`button`,29),xo$1(`click`,function(o){hl$1(e);let a=qo$1().$implicit,r=qo$1();return o.stopPropagation(),gl$1(r.scrollActions(a,1))}),Oa(2,`bx-icon`,37),$r$1()()}if(i&2){let e=qo$1().$implicit,n=qo$1();zo$1(`inert`,n.fullActionId()!==null),cd$1(),zo$1(`disabled`,!n.canScroll(e,1)),xr$1(`tabindex`,n.interactive()?null:-1)(`aria-label`,n.nextText())}}function pc(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,24),Ra(1,lc,3,4,`span`,25),hr$2(2,`div`,26,8),xo$1(`scroll`,function(){hl$1(e);let o=qo$1();return gl$1(o.updateScroll())}),Eb$1(4,cc,9,26,`div`,27,ns),$r$1(),Ra(6,uc,3,4,`span`,25),$r$1()}if(i&2){let e=t.$implicit,n=qo$1();zn(`visibility`,n.side()===e?`visible`:`hidden`)(`--%NS%bx-action-reveal`,n.reveal()+`px`)(`inline-size`,n.laneWidth(e),`px`),eo(`has-overflow`,n.overflows(e))(`is-stretching`,n.side()===e&&n.stretch()>0)(`can-scroll-before`,n.canScroll(e,-1))(`can-scroll-after`,n.canScroll(e,1))(`bx-swipe-left`,e===`left`)(`bx-swipe-right`,e===`right`),zo$1(`inert`,n.side()!==e),xr$1(`aria-hidden`,n.side()!==e||!n.interactive()?!0:null),cd$1(),Na(n.overflows(e)?1:-1),cd$1(),xr$1(`data-side`,e),cd$1(2),Cb$1(n.actions(e)),cd$1(2),Na(n.overflows(e)?6:-1)}}function bc(i,t){if(i&1){let e=Ib$1();hr$2(0,`bx-menu-item`,40),xo$1(`action`,function(o){let a=hl$1(e).$implicit,r=qo$1(2);return gl$1(r.invoke(a,`context`,o))}),$r$1()}if(i&2){let e=t.$implicit,n=qo$1(2);zn(`--%NS%bx-menu-item-color`,n.foreground(e)),zo$1(`label`,n.actionText(e))(`ariaLabel`,n.failed().includes(e.id)?n.actionText(e):e.ariaLabel)(`wrapLabel`,!0)(`icon`,n.failed().includes(e.id)?e.retryIcon??`rotate-cw`:n.completedAction()?.id===e.id?`check`:e.icon)(`iconTemplate`,!n.failed().includes(e.id)&&n.completedAction()?.id!==e.id?e.iconTemplate:void 0)(`danger`,e.role===`destructive`)(`disabled`,n.disabled()||!!e.disabled)(`loading`,n.busy(e))}}function mc(i,t){if(i&1&&(hr$2(0,`bx-menu`,38),Eb$1(1,bc,1,10,`bx-menu-item`,39,ns),$r$1()),i&2){let e=qo$1();cd$1(),Cb$1(e.allActions())}}var Ii=class i{nativeElement=h(Ce).nativeElement;i18n=h(yD,{optional:!0});bxA11yService=h(Uo$1);measured=X({left:0,right:0,full:0,column:0});wideProbe=Yq.required(`wideProbe`);probe=Yq.required(`probe`);pagerProbe=Yq.required(`pagerProbe`);captionProbe=Yq.required(`captionProbe`);fullProbe=Yq.required(`fullProbe`);gapProbe=Yq.required(`gapProbe`);closeProbe=Yq.required(`closeProbe`);instanceId=FX();iconSize=X(20);scrollRevision=X(0);compact=X(!1);capacity=X(1);allActions=B$1(()=>[...this.left(),...this.right()]);previousText=B$1(()=>this.text(this.previousLabel()));nextText=B$1(()=>this.text(this.nextLabel()));menuText=B$1(()=>this.text(this.menuLabel()??``));groups=B$1(()=>[`left`,`right`]);contextMenuDirective=Yq.required(br);left=re([]);right=re([]);side=re(null);reveal=re(0);stretch=re(0);armed=re(!1);armThreshold=re(.65);commitThreshold=re(.78);readyLabel=re(`Release to activate`);interactive=re(!1);pending=re([]);failed=re([]);fullActionId=re(null);retryLabel=re(`Retry`);loadingLabel=re(`Working`);completedAction=re(null);completedLabel=re(`Done`);disabled=re(!1);previousLabel=re(`Previous actions`);nextLabel=re(`Next actions`);menuLabel=re(void 0);tooltipDwell=re(Pi);origin=re.required();selected=vw();layoutChange=vw();pagingMotion;pagingLane;pagingTarget=0;measuredColumn=0;stretchMotion;stretchIntent=0;entranceMotions=[];entranceTimers=[];entranceStarted=/* @__PURE__ */ new Set;entranceSettled=/* @__PURE__ */ new Set;entranceSide=null;entranceSignature=``;entranceNodes=[];constructor(){Ew(()=>{let t=this.side(),e=this.bxA11yService.isReducedMotion(),n=JSON.stringify(t?this.actions(t).map(o=>o.id):[]);t?((this.entranceSide!==t||this.entranceSignature!==n)&&this.startEntrance(t,n),this.reveal(),this.advanceEntrance(t,e)):this.resetEntrance()}),Ew(()=>{let t=this.side(),e=this.stretch();this.failed(),this.fullActionId();let n=this.bxA11yService.isReducedMotion(),o=t?this.measured().full-this.measured()[t]:0,a=o>0?Math.max(0,Math.min(1,e/o)):0,r=Math.max(0,Math.min(1,(a-this.armThreshold())/Math.max(.01,this.commitThreshold()-this.armThreshold())));if(this.stretchMotion??=es$1([0],([u])=>this.paintStretchIntent(u),wo$1.snappy),this.stretchMotion.retarget([r],n),this.paintStretchIntent(this.stretchIntent),t&&e>0){let u=this.nativeElement.querySelector(`[data-side="${t}"]`);this.stopPaging(),u&&(u.scrollLeft=t===`left`?u.scrollWidth-u.clientWidth:0)}}),Ew(()=>{let t=this.bxA11yService.isReducedMotion();this.side()===null?this.stopPaging():t&&this.pagingMotion?.retarget([this.pagingTarget],!0)}),Ew(t=>{let e=new AbortController,n=o=>{o.target instanceof Node&&this.pagingLane?.contains(o.target)&&this.stopPaging()};for(let o of[`pointerdown`,`wheel`,`focusin`])this.nativeElement.addEventListener(o,n,{signal:e.signal,capture:!0,passive:!0});t(()=>e.abort())}),h(ge).onDestroy(()=>{this.stopPaging(),this.resetEntrance(),this.stretchMotion?.destroy()}),Ew(t=>{this.left(),this.right(),this.previousText(),this.nextText(),this.i18n?.version?.();let e=()=>this.measure(),n=new ResizeObserver(e);n.observe(this.nativeElement),n.observe(this.probe().nativeElement),n.observe(this.captionProbe().nativeElement),n.observe(this.gapProbe().nativeElement),n.observe(this.pagerProbe().nativeElement),n.observe(this.fullProbe().nativeElement),n.observe(this.closeProbe().nativeElement),e(),t(()=>n.disconnect())})}openContext(t){this.contextMenuDirective().openFrom(this.origin(),t)}closeContext(t=!1){this.contextMenuDirective().close(t)}isEntranceComplete(t){if(this.entranceSide!==t||this.reveal()<this.measured()[t]-.5)return!1;let n=this.nativeElement.querySelector(`[data-side="${t}"]`)?.getBoundingClientRect();if(!n)return!1;let o=this.entranceNodes.filter(a=>{let r=a.parentElement?.getBoundingClientRect();return r&&Math.min(r.right,n.right)-Math.max(r.left,n.left)>1});return o.length>0&&o.every(a=>this.entranceSettled.has(a))}canFullSwipe(t){let e=this.nativeElement.querySelector(`[data-side="${t}"]`),n=e?.querySelectorAll(`.bx-swipe-action`),o=t===`left`?n?.[n.length-1]:n?.[0];if(!e||!o||this.measured().full<=this.measured()[t]+this.measured().column*.4)return!1;let a=e.getBoundingClientRect(),r=o.getBoundingClientRect();return r.left>=a.left-1&&r.right<=a.right+1}text(t){return this.i18n?.version?.(),zee(t,this.i18n)}openActions(t){t.currentTarget instanceof HTMLElement&&this.contextMenuDirective().openFrom(t.currentTarget,t)}actions(t){return t===`left`?this.left():this.right()}laneWidth(t){return this.measured()[t]+(this.side()===t?this.stretch():0)}edge(t,e){let n=this.actions(t);return e.id===(t===`left`?n[n.length-1]?.id:n[0]?.id)}overflows(t){return this.actions(t).length>this.capacity()}actionId(t,e){return`${this.instanceId}-${t}-${encodeURIComponent(e.id)}`}updateScroll(){this.scrollRevision.update(t=>t+1)}canScroll(t,e){this.scrollRevision();let n=this.nativeElement.querySelector(`[data-side="${t}"]`);return!!n&&(e<0?n.scrollLeft>1:n.scrollLeft+n.clientWidth<n.scrollWidth-1)}scrollActions(t,e){let n=this.nativeElement.querySelector(`[data-side="${t}"]`);if(!n)return;this.pagingLane!==n&&(this.stopPaging(),this.pagingLane=n,this.pagingTarget=n.scrollLeft);let o=this.probe().nativeElement.getBoundingClientRect().width,a=Math.max(1,Math.floor(n.clientWidth/Math.max(1,o))),r=n.getBoundingClientRect().left+n.clientLeft,u=parseFloat(n.ownerDocument.defaultView?.getComputedStyle(n).scrollPaddingLeft??`0`)||0,m=n.scrollWidth-n.clientWidth,f=[...new Set(Array.from(n.querySelectorAll(`.bx-swipe-action`)).map(O=>Math.max(0,Math.min(m,O.getBoundingClientRect().left-r+n.scrollLeft-u))))];if(!f.length)return;let P=f.reduce((O,R,F)=>Math.abs(R-this.pagingTarget)<Math.abs(f[O]-this.pagingTarget)?F:O,0);this.pagingTarget=f[Math.max(0,Math.min(f.length-1,P+e*a))],n.classList.add(`is-paging`),this.pagingMotion??=es$1([n.scrollLeft],([O],[R])=>{n.scrollLeft=Math.max(0,Math.min(n.scrollWidth-n.clientWidth,O)),this.updateScroll(),Math.abs(O-this.pagingTarget)<.1&&Math.abs(R)<.1&&n.classList.remove(`is-paging`)},wo$1.snappy),this.pagingMotion.retarget([this.pagingTarget],this.bxA11yService.isReducedMotion())}busy(t){return!!t.loading||this.pending().includes(t.id)}foreground(t){return ts[t.color??(t.role===`destructive`?`danger`:`primary`)]}invoke(t,e,n){n.stopPropagation(),!(this.disabled()||t.disabled||this.busy(t))&&this.selected.emit({action:t,source:e,event:n})}actionText(t){return this.failed().includes(t.id)?t.retryLabel?this.text(t.retryLabel):`${this.text(this.retryLabel())} ${this.text(t.label)}`:this.text(t.label)}statusText(){let t=this.completedAction();if(t)return`${this.text(t.label)}: ${this.text(this.completedLabel())}`;let e=this.allActions().find(n=>n.id===this.fullActionId());return e&&this.busy(e)?`${this.text(e.label)}: ${this.text(this.loadingLabel())}`:e&&this.failed().includes(e.id)?this.actionText(e):this.armed()?this.text(this.readyLabel()):``}paintStretchIntent(t){this.stretchIntent=Math.max(0,Math.min(1,t));let e=this.side();for(let n of this.groups()){let o=this.nativeElement.querySelector(`[data-side="${n}"]`),a=Array.from(o?.querySelectorAll(`.bx-swipe-action`)??[]),r=n===`left`?a[a.length-1]:a[0],u=n===e?this.stretch():0,m=this.measured().full-this.measured()[n],f=u>0&&m>0?Math.max(0,Math.min(1,u/m)):0;for(let P of a){let O=P===r,R=P.querySelector(`[data-bx-swipe-glyph]`),F=P.querySelector(`.bx-swipe-action-label`),K=P.querySelector(`button`);if(P.style.setProperty(`--bx-swipe-stretch-extra`,`${O?u:0}px`),P.style.opacity=O?`1`:String(1-f),R){let te=P.querySelector(`.bx-swipe-retry-label`),k=O&&u>0&&K&&!te?Math.max(0,(K.clientWidth-R.clientWidth)/2-this.iconSize()):0,z=K?.querySelector(`.bx-btn-content-wrapper`);z&&(z.style.translate=`${k*this.stretchIntent*(n===`left`?-1:1)}px 0`)}F&&(F.style.opacity=O&&u>0?String(1-this.stretchIntent):``)}}}startEntrance(t,e){this.resetEntrance();let n=Array.from(this.nativeElement.querySelectorAll(`[data-side="${t}"] .bx-swipe-action-visual`)),o=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement).direction===`rtl`;this.entranceNodes=o?n.reverse():n,this.entranceSide=t,this.entranceSignature=e,this.entranceMotions=this.entranceNodes.map((a,r)=>{let u=es$1([0],([m],[f])=>{if((m!==1e3||f!==0)&&Math.abs(m-1e3)<2&&Math.abs(f)<20){this.entranceMotions[r]?.retarget([1e3],!0);return}this.paintEntrance(a,m/1e3,f/1e3,o)},wo$1.elastic);return u.track([0]),u})}advanceEntrance(t,e){let n=this.nativeElement.ownerDocument.defaultView,o=this.nativeElement.getBoundingClientRect(),a=t===`right`?o.left+this.reveal():o.right-this.reveal();this.entranceNodes.forEach((r,u)=>{if(e){this.entranceStarted.add(u),this.entranceMotions[u].retarget([1e3],!0);return}if(this.entranceStarted.has(u)||!n)return;let m=r.parentElement?.getBoundingClientRect();m&&(t===`right`?a>m.left+m.width*.2:a<m.right-m.width*.2)&&(this.entranceStarted.add(u),this.entranceTimers.push(n.setTimeout(()=>this.entranceMotions[u]?.retarget([1e3],this.bxA11yService.isReducedMotion()),Math.min(Oi.maxStaggerMs,u*Oi.staggerMs))))})}paintEntrance(t,e,n,o){e===1&&n===0?this.entranceSettled.add(t):this.entranceSettled.delete(t);let a=this.bxA11yService.isReducedMotion(),r=this.entranceNodes.length===1,u=Oi,m=Math.max(0,Math.min(1,e)),f=r?u.singleHiddenScale:u.hiddenScale,P=r?u.singlePop:u.pop,O=a?1:f+(1-f)*Math.max(0,Math.min(1.15,e))+P*Math.sin(Math.PI*m),F=1+(a?0:(r?u.singleStrain:u.strain)*Math.max(-1,Math.min(1,n*u.velocityWeight))),K=a?0:(o?1:-1)*t.clientWidth*u.travel*(1-m);Jn(t,{opacity:`1`,transform:`translate3d(${K}px, 0, 0) scale(${O*F}, ${O/F})`},!0);for(let te of t.querySelectorAll(`[data-bx-swipe-glyph], .bx-swipe-action-label`))Jn(te,{transform:`scale(${1/F}, ${F})`})}resetEntrance(){for(let t of this.entranceTimers)this.nativeElement.ownerDocument.defaultView?.clearTimeout(t);for(let t of this.entranceMotions)t.destroy();this.entranceTimers=[],this.entranceMotions=[],this.entranceStarted.clear(),this.entranceSettled.clear();for(let t of this.entranceNodes){Jn(t,{opacity:`1`,transform:`none`},!0);for(let e of t.querySelectorAll(`[data-bx-swipe-glyph], .bx-swipe-action-label`))Jn(e,{transform:`none`})}this.entranceNodes=[],this.entranceSide=null,this.entranceSignature=``}stopPaging(){this.pagingMotion?.destroy(),this.pagingMotion=void 0,this.pagingLane?.classList.remove(`is-paging`),this.pagingLane=void 0}measure(){let t=this.probe().nativeElement,e=this.captionProbe().nativeElement.getBoundingClientRect().height,n=this.nativeElement.querySelector(`.bx-swipe-action`),o=n?parseFloat(this.nativeElement.ownerDocument.defaultView?.getComputedStyle(n).rowGap??`0`):0,a=t.getBoundingClientRect().height,r=this.nativeElement.clientHeight<a+e+o,u=Math.max(0,Math.min(a,this.nativeElement.clientHeight-(r?o:e+o))),m=`${u}px`;this.nativeElement.style.getPropertyValue(`--bx-swipe-capsule-height`)!==m&&this.nativeElement.style.setProperty(`--bx-swipe-capsule-height`,m),this.iconSize.set(Math.max(12,Math.min(20,Math.floor(u*.65))));let f=this.gapProbe().nativeElement.getBoundingClientRect().width,P=this.closeProbe().nativeElement.getBoundingClientRect().width,O=Math.max(0,this.nativeElement.clientWidth-P),R=Math.max(0,this.nativeElement.clientWidth-Math.min(P,a)),F=this.wideProbe().nativeElement.getBoundingClientRect().width,K=Math.max(this.left().length,this.right().length)*F+f>R,te=r||K;this.compact()!==te&&this.compact.set(te);let k=K?`1`:`2.5`;this.nativeElement.style.getPropertyValue(`--bx-swipe-capsule-ratio`)!==k&&this.nativeElement.style.setProperty(`--bx-swipe-capsule-ratio`,k);let z=t.getBoundingClientRect().width,X=K?Math.max(1,Math.floor((O-f)/Math.max(1,z))):Math.max(1,this.left().length,this.right().length),me=this.pagerProbe().nativeElement.getBoundingClientRect().width,Se=Qe=>{if(!Qe)return 0;let De=Qe*z+f;return K?De<=O?De:R<z+me+f?0:Math.min(R,Math.max(O,z+me+f)):Math.min(De,R)},le={left:Se(this.left().length),right:Se(this.right().length),full:this.fullProbe().nativeElement.getBoundingClientRect().width,column:z};X!==this.capacity()&&this.capacity.set(X),(le.left!==this.measured().left||le.right!==this.measured().right||le.full!==this.measured().full||z!==this.measuredColumn)&&(this.stopPaging(),this.measuredColumn=z,this.measured.set(le)),this.layoutChange.emit(le)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-swipe-action-panel`]],viewQuery:function(e,n){e&1&&Ak(n.wideProbe,ec,5)(n.probe,tc,5)(n.pagerProbe,nc,5)(n.captionProbe,ic,5)(n.fullProbe,oc,5)(n.gapProbe,ac,5)(n.closeProbe,rc,5)(n.contextMenuDirective,br,5),e&2&&Mb$1(8)},inputs:{left:[1,`left`],right:[1,`right`],side:[1,`side`],reveal:[1,`reveal`],stretch:[1,`stretch`],armed:[1,`armed`],armThreshold:[1,`armThreshold`],commitThreshold:[1,`commitThreshold`],readyLabel:[1,`readyLabel`],interactive:[1,`interactive`],pending:[1,`pending`],failed:[1,`failed`],fullActionId:[1,`fullActionId`],retryLabel:[1,`retryLabel`],loadingLabel:[1,`loadingLabel`],completedAction:[1,`completedAction`],completedLabel:[1,`completedLabel`],disabled:[1,`disabled`],previousLabel:[1,`previousLabel`],nextLabel:[1,`nextLabel`],menuLabel:[1,`menuLabel`],tooltipDwell:[1,`tooltipDwell`],origin:[1,`origin`]},outputs:{selected:`selected`,layoutChange:`layoutChange`},decls:23,vars:4,consts:[[`pagerProbe`,``],[`captionProbe`,``],[`fullProbe`,``],[`gapProbe`,``],[`wideProbe`,``],[`probe`,``],[`closeProbe`,``],[`contextTemplate`,``],[`lane`,``],[`caption`,`bxTruncate`],[`retryCaption`,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-swipe-pager-probe`],[`aria-hidden`,`true`,1,`bx-swipe-caption-probe`],[`aria-hidden`,`true`,1,`bx-swipe-full-probe`],[`aria-hidden`,`true`,1,`bx-swipe-gap-probe`],[`aria-hidden`,`true`,1,`bx-swipe-wide-probe`],[`aria-hidden`,`true`,1,`bx-swipe-probe`],[`aria-hidden`,`true`,1,`bx-swipe-close-probe`],[3,`bxContextMenu`,`bxContextMenuLongPress`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`menu`,`data-bx-selection-exclude`,``,`bxTooltipTouch`,`none`,1,`bx-swipe-menu-trigger`,3,`hidden`,`disabled`,`id`,`bxTooltip`],[1,`bx-swipe-action-region`,3,`has-overflow`,`is-stretching`,`can-scroll-before`,`can-scroll-after`,`bx-swipe-left`,`bx-swipe-right`,`visibility`,`--%NS%bx-action-reveal`,`inline-size`,`inert`],[`role`,`status`,1,`bx-swipe-status`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`menu`,`data-bx-selection-exclude`,``,`bxTooltipTouch`,`none`,1,`bx-swipe-menu-trigger`,3,`pointerdown`,`click`,`hidden`,`disabled`,`id`,`bxTooltip`],[`name`,`ellipsis`,`size`,`16`],[1,`bx-swipe-action-region`,3,`inert`],[1,`bx-swipe-page-slot`,3,`inert`],[`role`,`group`,1,`bx-swipe-lane`,3,`scroll`],[`bxTooltipTouch`,`none`,1,`bx-swipe-action`,3,`bxTooltipDwell`,`bxTooltip`,`is-edge`,`inert`,`is-unavailable`],[1,`bx-swipe-page-slot`,3,`pointerdown`,`inert`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,1,`bx-swipe-page`,3,`click`,`disabled`],[`name`,`chevron-left`,`size`,`16`],[`bxTooltipTouch`,`none`,1,`bx-swipe-action`,3,`bxTooltipDwell`,`bxTooltip`,`inert`],[1,`bx-swipe-action-visual`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`shape`,`capsule`,`data-bx-selection-exclude`,``,3,`click`,`id`,`color`,`disabled`,`loading`],[`data-bx-swipe-glyph`,``,3,`name`,`contentTemplate`,`size`],[`bxTooltipTouch`,`none`,`bxTruncate`,``,1,`bx-swipe-retry-label`,3,`bxTooltip`],[`dir`,`auto`,`bxTooltipTouch`,`none`,1,`bx-swipe-action-label`,3,`bxTruncate`,`hidden`,`bxTooltip`,`for`],[`name`,`chevron-right`,`size`,`16`],[1,`bx-swipe-context-actions`],[3,`label`,`ariaLabel`,`wrapLabel`,`icon`,`iconTemplate`,`danger`,`disabled`,`loading`,`--%NS%bx-menu-item-color`],[3,`action`,`label`,`ariaLabel`,`wrapLabel`,`icon`,`iconTemplate`,`danger`,`disabled`,`loading`]],template:function(e,n){if(e&1&&(Oa(0,`span`,11,0),hr$2(2,`span`,12,1),zA(4,`M`),$r$1(),Oa(5,`span`,13,2)(7,`span`,14,3)(9,`span`,15,4)(11,`span`,16,5)(13,`span`,17,6),hr$2(15,`div`,18),Ra(16,sc,2,7,`button`,19),Eb$1(17,pc,7,23,`div`,20,lA),$r$1(),fd$1(19,mc,3,0,`ng-template`,null,7,uR),hr$2(21,`span`,21),zA(22),$r$1()),e&2){let o=gA(20);cd$1(15),zo$1(`bxContextMenu`,o)(`bxContextMenuLongPress`,!1),cd$1(),Na(n.menuText()?16:-1),cd$1(),Cb$1(n.groups()),cd$1(5),qk(n.statusText())}},dependencies:[we,r_,hr$1,gr$1,br,Wt,xt,_n],styles:[`
[_nghost-%COMP%] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: clip;
  border-radius: inherit;
}
.bx-swipe-menu-trigger[_ngcontent-%COMP%] {
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--%NS%bx-space-1, 0.25rem);
  margin-block: auto;
  inline-size: var(--%NS%bx-geometry-control-sm, 2rem);
  block-size: var(--%NS%bx-geometry-control-sm, 2rem);
  pointer-events: auto;
}
.bx-swipe-menu-trigger[hidden][_ngcontent-%COMP%] {
  display: none;
}
.bx-swipe-wide-probe[_ngcontent-%COMP%], 
.bx-swipe-probe[_ngcontent-%COMP%], 
.bx-swipe-close-probe[_ngcontent-%COMP%], 
.bx-swipe-full-probe[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inline-size: var(--%NS%bx-swipe-action-width, calc(var(--%NS%bx-swipe-capsule-height, var(--%NS%bx-space-10, 2.5rem)) * var(--%NS%bx-swipe-capsule-ratio, 2.5) + var(--%NS%bx-space-2, 0.5rem)));
  block-size: var(--%NS%bx-swipe-action-height, var(--%NS%bx-space-10, 2.5rem));
}
.bx-swipe-wide-probe[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-swipe-action-width, calc(var(--%NS%bx-swipe-capsule-height, var(--%NS%bx-space-10, 2.5rem)) * 2.5 + var(--%NS%bx-space-2, 0.5rem)));
}
.bx-swipe-close-probe[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-swipe-content-min-width, 50%);
}
.bx-swipe-full-probe[_ngcontent-%COMP%] {
  inline-size: min(100%, var(--%NS%bx-swipe-full-max-width, calc(var(--%NS%bx-space-12, 3rem) * 12)));
}
.bx-swipe-action-region[_ngcontent-%COMP%] {
  position: absolute;
  inset-block: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  pointer-events: auto;
  direction: ltr;
  box-sizing: border-box;
}
.bx-swipe-action-region.has-overflow[_ngcontent-%COMP%] {
  grid-template-columns: var(--%NS%bx-space-6, 1.5rem) minmax(0, 1fr) var(--%NS%bx-space-6, 1.5rem);
  gap: var(--%NS%bx-swipe-overflow-gap, var(--%NS%bx-space-1, 0.25rem));
  padding-inline: var(--%NS%bx-swipe-overflow-padding, var(--%NS%bx-space-1, 0.25rem));
  box-sizing: border-box;
}
.bx-swipe-left[_ngcontent-%COMP%] {
  padding-left: var(--%NS%bx-swipe-content-gap, var(--%NS%bx-space-2, 0.5rem));
  right: 0;
  clip-path: inset(0 0 0 max(0px, 100% - var(--%NS%bx-action-reveal, 0px)));
}
.bx-swipe-right[_ngcontent-%COMP%] {
  padding-right: var(--%NS%bx-swipe-content-gap, var(--%NS%bx-space-2, 0.5rem));
  left: 0;
  clip-path: inset(0 max(0px, 100% - var(--%NS%bx-action-reveal, 0px)) 0 0);
}
.bx-swipe-lane[_ngcontent-%COMP%] {
  touch-action: pan-y pinch-zoom;
  display: flex;
  align-items: stretch;
  block-size: 100%;
  overflow: auto hidden;
  overscroll-behavior-inline: contain;
  scroll-padding-inline: var(--%NS%bx-swipe-overflow-fade, var(--%NS%bx-space-3, 0.75rem));
}
.bx-swipe-action[_ngcontent-%COMP%] {
  --%NS%bx-button-capsule-height: var(--%NS%bx-swipe-capsule-height);
  --%NS%bx-button-capsule-width: calc(var(--%NS%bx-swipe-capsule-height) * var(--%NS%bx-swipe-capsule-ratio, 2.5) + var(--%NS%bx-swipe-stretch-extra, 0px));
  --%NS%bx-button-capsule-min-height: 0;
  --%NS%bx-button-capsule-min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: none;
  gap: var(--%NS%bx-space-1, 0.25rem);
  inline-size: calc(var(--%NS%bx-swipe-action-width, calc(var(--%NS%bx-swipe-capsule-height) * var(--%NS%bx-swipe-capsule-ratio, 2.5) + var(--%NS%bx-space-2, 0.5rem))) + var(--%NS%bx-swipe-stretch-extra, 0px));
  padding-inline: var(--%NS%bx-space-1, 0.25rem);
  box-sizing: border-box;
  overflow: clip;
}
.bx-swipe-action-visual[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  inline-size: 100%;
  block-size: 100%;
  gap: inherit;
  transform-origin: center;
}
.bx-swipe-action-label[_ngcontent-%COMP%], 
.bx-swipe-caption-probe[_ngcontent-%COMP%] {
  display: block;
  max-inline-size: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  line-height: 1.3;
  text-align: center;
  cursor: pointer;
}
.bx-swipe-page-slot[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  align-self: center;
  block-size: var(--%NS%bx-space-8, 2rem);
}
.bx-swipe-page[_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-pill, 9999px);
  inline-size: var(--%NS%bx-space-8, 2rem);
  block-size: var(--%NS%bx-space-8, 2rem);
  align-self: center;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.bx-swipe-pager-probe[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inline-size: calc(2 * var(--%NS%bx-space-6, 1.5rem) + 2 * var(--%NS%bx-swipe-overflow-gap, var(--%NS%bx-space-1, 0.25rem)) + 2 * var(--%NS%bx-swipe-overflow-padding, var(--%NS%bx-space-1, 0.25rem)));
}
.bx-swipe-context-actions[_ngcontent-%COMP%] {
  display: block;
  max-inline-size: calc(100vw - var(--%NS%bx-space-4, 1rem));
  max-block-size: calc(100dvh - var(--%NS%bx-space-8, 2rem));
  overflow: auto;
}
.bx-swipe-action.is-unavailable[_ngcontent-%COMP%]   .bx-swipe-action-label[_ngcontent-%COMP%] {
  opacity: 0.6;
  cursor: not-allowed;
}
.bx-swipe-caption-probe[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
}
.bx-swipe-action-label[hidden][_ngcontent-%COMP%] {
  display: none;
}
.has-overflow[_ngcontent-%COMP%]   .bx-swipe-lane[_ngcontent-%COMP%] {
  --%NS%bx-swipe-fade-start: 0px;
  --%NS%bx-swipe-fade-end: 0px;
  -webkit-mask-image:
    linear-gradient(
      to right,
      transparent,
      #000000 var(--%NS%bx-swipe-fade-start),
      #000000 calc(100% - var(--%NS%bx-swipe-fade-end)),
      transparent);
  mask-image:
    linear-gradient(
      to right,
      transparent,
      #000000 var(--%NS%bx-swipe-fade-start),
      #000000 calc(100% - var(--%NS%bx-swipe-fade-end)),
      transparent);
}
.can-scroll-before[_ngcontent-%COMP%]   .bx-swipe-lane[_ngcontent-%COMP%] {
  --%NS%bx-swipe-fade-start: var(--%NS%bx-swipe-overflow-fade, var(--%NS%bx-space-3, 0.75rem));
}
.can-scroll-after[_ngcontent-%COMP%]   .bx-swipe-lane[_ngcontent-%COMP%] {
  --%NS%bx-swipe-fade-end: var(--%NS%bx-swipe-overflow-fade, var(--%NS%bx-space-3, 0.75rem));
}
@media (forced-colors: active) {
  .has-overflow[_ngcontent-%COMP%]   .bx-swipe-lane[_ngcontent-%COMP%] {
    -webkit-mask-image: none;
    mask-image: none;
  }
}
.is-stretching[_ngcontent-%COMP%]   .bx-swipe-page-slot[_ngcontent-%COMP%] {
  opacity: 0;
  pointer-events: none;
}
.is-stretching[_ngcontent-%COMP%]   .bx-swipe-lane[_ngcontent-%COMP%] {
  -webkit-mask-image: none;
  mask-image: none;
  overflow-x: hidden;
}
.bx-swipe-status[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.bx-swipe-retry-label[_ngcontent-%COMP%] {
  margin-inline-start: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  max-inline-size: calc(100% - var(--%NS%bx-space-12, 3rem));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-swipe-gap-probe[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inline-size: var(--%NS%bx-swipe-content-gap, var(--%NS%bx-space-2, 0.5rem));
}
.bx-swipe-action-region.has-overflow.bx-swipe-left[_ngcontent-%COMP%] {
  padding-left: calc(var(--%NS%bx-swipe-overflow-padding, var(--%NS%bx-space-1, 0.25rem)) + var(--%NS%bx-swipe-content-gap, var(--%NS%bx-space-2, 0.5rem)));
}
.bx-swipe-action-region.has-overflow.bx-swipe-right[_ngcontent-%COMP%] {
  padding-right: calc(var(--%NS%bx-swipe-overflow-padding, var(--%NS%bx-space-1, 0.25rem)) + var(--%NS%bx-swipe-content-gap, var(--%NS%bx-space-2, 0.5rem)));
}`]})};function Go(i,t,e,n=0,o=.4){let a=Math.max(0,Math.min(.35,n)),r=Math.max(0,t*Math.max(a+.01,Math.min(1,o)));if(r===0)return i;let u=a*t,m=Math.min(i,u),f=r-u,O=Math.max(0,Math.min(i-u,f))/f;return i+(e-1)*(m+f*(O-O*O+O*O*O/3))}function is(i,t,e,n=0,o=.4){let a=0,r=i;for(let u=0;u<28;u++){let m=(a+r)/2;Go(m,t,e,n,o)<i?a=m:r=m}return(a+r)/2}function Ko(i,t,e){return 1+(i-1)*(t>0?Math.min(1,Math.max(0,e)/t):1)}var ki=class i{owner;dismiss;activate(t,e){this.owner!==t&&this.dismiss?.(),this.owner=t,this.dismiss=e}release(t){this.owner===t&&(this.owner=void 0,this.dismiss=void 0)}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};var Tt=class i{nativeElement=h(Ce).nativeElement;viewContainerRef=h(go$1);destroyRef=h(ge);bxA11yService=h(Uo$1);menuItem=h(gr$1,{self:!0,optional:!0});contextMenuDirective=h(br,{optional:!0,self:!0});swipeActionsService=h(ki);phase=X(`closed`);pending=X([]);working=X([]);completed=X(null);failed=X([]);fullOperation=X(null);originalStyles=/* @__PURE__ */ new Map;swipeState=this.phase.asReadonly();swipeContent=re(void 0);swipeDisabled=re(!1);swipeLoading=re(!1);leftSwipeActions=re([]);rightSwipeActions=re([]);swipeMenuLabel=re(void 0);swipePreviousLabel=re(`Previous actions`);swipeNextLabel=re(`Next actions`);swipeTooltipDwell=re(Pi);swipeFullAction=re(!0);swipeCompletion=re(`collapse`);swipeDismissFocus=re(void 0);swipeRetryLabel=re(`Retry`);swipeLoadingLabel=re(`Working`);swipeCompletedLabel=re(`Done`);swipeDismissed=vw();swipeAction=vw();swipeActionError=vw();dismissal;panel;row;originalRowActive=null;movable;motion;listeners;gestureListeners;visibilityObserver;gesture;wheelGesture;completeAfterWheel;wheelTimer;layout={left:0,right:0,full:0,column:0};stretchSide=null;stretchPermitted=!1;position=0;destination=0;motionSide=null;settleMinimum=0;settleMaximum=0;suppressClick=!1;commandRevision=0;leftConfiguration;rightConfiguration;constructor(){Ew(()=>{let t=this.leftSwipeActions(),e=this.rightSwipeActions(),n=this.swipeDisabled()||this.swipeLoading()||!!this.menuItem?.disabled()||!!this.menuItem?.loading(),o=this.bxA11yService.isReducedMotion(),a=this.swipePreviousLabel(),r=this.swipeNextLabel(),u=this.swipeMenuLabel(),m=this.swipeTooltipDwell(),f=this.working(),P=this.completed(),O=this.swipeCompletedLabel(),R=this.failed(),F=this.fullOperation(),K=this.swipeRetryLabel(),te=this.swipeLoadingLabel(),k=this.swipeContent(),z=this.fullOptions();fe(()=>{let X=t!==this.leftConfiguration||e!==this.rightConfiguration;if(this.leftConfiguration=t,this.rightConfiguration=e,!t.length&&!e.length){this.teardown();return}k&&this.movable&&k!==this.movable&&this.teardown(),this.mount(),this.panel?.setInput(`left`,t),this.panel?.setInput(`right`,e),this.panel?.setInput(`disabled`,n),this.panel?.setInput(`previousLabel`,a),this.panel?.setInput(`nextLabel`,r),this.panel?.setInput(`menuLabel`,u),this.panel?.setInput(`tooltipDwell`,m),this.panel?.setInput(`pending`,f),this.panel?.setInput(`completedAction`,P),this.panel?.setInput(`completedLabel`,O),this.panel?.setInput(`failed`,R),this.panel?.setInput(`fullActionId`,F?.id??null),this.panel?.setInput(`retryLabel`,K),this.panel?.setInput(`loadingLabel`,te),this.panel?.setInput(`readyLabel`,z.readyLabel),this.panel?.setInput(`armThreshold`,z.armThreshold),this.panel?.setInput(`commitThreshold`,z.commitThreshold),!z.enabled&&(this.gesture||this.wheelGesture)&&(this.cancelGesture(),this.cancelWheel()),n&&(this.closeSwipeActions(),this.panel?.instance.closeContext()),X&&!this.wheelGesture?.committed&&!this.fullOperation()&&(this.cancelGesture(),this.cancelWheel()),o&&this.dismissal?.finish(),o&&!this.gesture&&!this.wheelGesture&&this.motion?.retarget([this.destination],!0),this.panel?.changeDetectorRef.detectChanges()})}),this.destroyRef.onDestroy(()=>this.teardown())}closeSwipeActions(){if(!(this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`)){if(this.fullOperation.set(null),!this.motion){this.phase.set(`closed`);return}this.cancelGesture(),this.cancelWheel(),this.settle(0)}}restoreSwipeRow(){this.phase()===`dismissed`&&(this.dismissal?.restore(),this.fullOperation.set(null),this.stretchSide=null,this.position=0,this.destination=0,this.motionSide=null,this.phase.set(`closed`),this.motion?.track([0],[0]),this.panel?.setInput(`interactive`,!1))}mount(){if(this.panel)return;let t=this.swipeContent()??this.nativeElement.querySelector(`[bxSwipeContent]`)??this.nativeElement.querySelector(`.bx-menu-item-btn`),e=this.menuItem?this.nativeElement.querySelector(`.bx-menu-item-btn`):t?.closest(`button,a[href],[tabindex]`)??t,n=this.nativeElement.ownerDocument.defaultView;if(!e||!t||!n||e===this.nativeElement||t===this.nativeElement||!this.nativeElement.contains(t))return;this.row=e,this.originalRowActive=e.getAttribute(`data-bx-swipe-active`),this.movable=t,this.style(this.nativeElement,`position`,`relative`),this.style(this.nativeElement,`overflow`,`clip`),this.style(this.nativeElement,`overscroll-behavior-x`,`contain`),this.style(this.nativeElement,`touch-action`,`pan-y pinch-zoom`),this.style(e,`touch-action`,`pan-y pinch-zoom`),this.style(e,`position`,`relative`),this.style(t,`position`,`relative`);let o=this.viewContainerRef.createComponent(Ii);this.panel=o,o.setInput(`origin`,this.focusOrigin()),e.getAttribute(`role`)===`gridcell`&&o.location.nativeElement.setAttribute(`role`,`gridcell`),this.nativeElement.append(o.location.nativeElement),this.dismissal=new wi(this.nativeElement,[e,o.location.nativeElement]),o.instance.selected.subscribe(u=>this.invoke(u)),o.instance.layoutChange.subscribe(u=>this.updateLayout(u)),this.motion=es$1([0],([u],[m])=>{this.motionSide===null&&this.destination!==0&&u*this.destination>=0&&(this.motionSide=this.destination<0?`left`:`right`);let f=this.phase()===`settling`?Math.max(this.settleMinimum,Math.min(this.settleMaximum,u)):u;this.position=this.clampPosition(f,this.motionSide),Jn(e,{transform:`translate3d(${this.position}px, 0, 0)`},!0),this.paint(),this.phase()===`settling`&&Math.abs(u-this.destination)<.1&&Math.abs(m)<.1&&(this.phase.set(this.destination===0?`closed`:this.destination<0?`left`:`right`),this.destination===0&&(this.motionSide=null),this.stretchSide=null,this.panel?.setInput(`stretch`,0),this.panel?.setInput(`armed`,!1))},wo$1.smooth),this.style(e,`transform`,`translate3d(0, 0, 0)`),this.listeners=new AbortController;let a={signal:this.listeners.signal},r$4=this.nativeElement.ownerDocument;this.nativeElement.addEventListener(`wheel`,u=>this.onWheel(u),s(r({},a),{passive:!1,capture:!0})),this.nativeElement.addEventListener(`pointerdown`,u=>this.onDown(u),a),e.addEventListener(`lostpointercapture`,u=>{u.target===e&&u.pointerId===this.gesture?.pointerId&&!e.hasPointerCapture(u.pointerId)&&this.cancelGesture()},a),this.nativeElement.addEventListener(`click`,u=>{if(this.suppressClick||this.destination!==0&&this.row?.contains(u.target)||this.gesture?.claimed){u.preventDefault(),u.stopImmediatePropagation();let m=this.suppressClick;this.suppressClick=!1,m||this.closeSwipeActions()}},s(r({},a),{capture:!0})),this.nativeElement.addEventListener(`contextmenu`,u=>{!this.contextMenuDirective&&!u.defaultPrevented&&this.openContext(u)},a),this.nativeElement.addEventListener(`keydown`,u=>{!this.contextMenuDirective&&(u.key===`ContextMenu`||u.shiftKey&&u.key===`F10`)&&(u.preventDefault(),u.stopPropagation(),this.openContext(u))},a),r$4.addEventListener(`keydown`,u=>{u.key===`Escape`&&(this.gesture||this.wheelGesture||this.destination!==0)&&(u.preventDefault(),u.stopImmediatePropagation(),this.closeSwipeActions())},s(r({},a),{capture:!0})),r$4.addEventListener(`pointerdown`,u=>{this.nativeElement.contains(u.target)||this.closeSwipeActions()},s(r({},a),{capture:!0,passive:!0})),r$4.addEventListener(`focusin`,u=>{this.nativeElement.contains(u.target)||this.closeSwipeActions()},a),r$4.addEventListener(`visibilitychange`,()=>{r$4.hidden&&(this.closeSwipeActions(),this.panel?.instance.closeContext())},a),n.addEventListener(`blur`,()=>this.closeSwipeActions(),a),this.visibilityObserver=new MutationObserver(()=>{this.nativeElement.closest(`[inert], [hidden], [aria-hidden="true"]`)&&(this.closeSwipeActions(),this.panel?.instance.closeContext())});for(let u=this.nativeElement.parentElement;u;u=u.parentElement)this.visibilityObserver.observe(u,{attributes:!0,attributeFilter:[`inert`,`hidden`,`aria-hidden`]})}onWheel(t){if(!this.nativeElement.contains(t.target))return;if(this.wheelGesture?.committed){if(t.ctrlKey||Math.abs(t.deltaY)>Math.abs(t.deltaX)){this.finishWheel(!1);return}if(t.deltaX===0)return;t.preventDefault(),t.stopPropagation();let f=this.nativeElement.ownerDocument.defaultView;f?.clearTimeout(this.wheelTimer),this.wheelTimer=f?.setTimeout(()=>this.finishWheel(!1),Ti);return}if(t.ctrlKey){this.cancelWheel();return}if(this.operationBlocksGesture()||this.gesture||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||t.deltaX===0&&t.deltaY===0)return;if(Math.abs(t.deltaX)<=Math.abs(t.deltaY)){this.wheelGesture&&this.finishWheel(!1);return}let e=t.deltaMode===WheelEvent.DOM_DELTA_LINE?parseFloat(this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.row??this.nativeElement).lineHeight??`16`)||16:t.deltaMode===WheelEvent.DOM_DELTA_PAGE?this.nativeElement.clientWidth:1,n=-t.deltaX*e;if(!this.wheelGesture&&(n<0&&this.layout.left===0&&this.position<=0||n>0&&this.layout.right===0&&this.position>=0))return;t.preventDefault(),t.stopPropagation();let o=this.nativeElement.ownerDocument.defaultView;if(!o)return;if(this.wheelGesture?.collapsed){let f=this.wheelGesture.lastDelta;if(!(Math.sign(n)!==Math.sign(f)||Math.abs(n)>Math.abs(f)+Math.max(1,Math.abs(f)*.25))){this.wheelGesture.lastDelta=n,o.clearTimeout(this.wheelTimer),this.wheelTimer=o.setTimeout(()=>this.finishWheel(!1),Ti);return}this.wheelGesture=void 0,o.clearTimeout(this.wheelTimer),this.wheelTimer=void 0}if(!this.wheelGesture){this.completed.set(null),this.swipeActionsService.activate(this,()=>this.closeSwipeActions());let f=this.initialSide(n);this.stretchPermitted=this.canBeginStretch(f),this.wheelGesture={destination:this.destination,lastDelta:n,collapsed:!1,committed:!1,stretchIntent:this.stretchPermitted,revealDeltaPeak:Math.abs(n),continuationDelta:null,velocity:new Yh(this.position,t.timeStamp),side:f,position:this.position,rawPosition:this.rawPosition(this.position,f),start:this.position,event:t},this.motionSide=this.destination===0&&(this.position<0?`left`:`right`)!==f?null:f,this.motion?.track([this.position]),this.phase.set(`dragging`),this.panel?.setInput(`interactive`,!1)}let a=this.canBeginStretch(this.wheelGesture.side);this.updateWheelStretchIntent(this.wheelGesture,n,a),this.stretchPermitted=a&&this.wheelGesture.stretchIntent,this.wheelGesture.lastDelta=n,this.prepareStretch(this.wheelGesture.side);let r=this.clampGesturePosition(this.visualPosition(this.wheelGesture.rawPosition+n,this.wheelGesture.side),this.wheelGesture.side,this.wheelGesture.start,this.wheelGesture.destination),u=this.wheelGesture.position;this.wheelGesture.event=t,this.wheelGesture.position=r,this.wheelGesture.rawPosition=this.rawPosition(r,this.wheelGesture.side),this.updateArmed(r,this.wheelGesture.side),this.wheelGesture.velocity.update(r,t.timeStamp),this.motion?.track([r],[this.wheelGesture.velocity.velocity(t.timeStamp)]),Math.abs(r)<.1&&u*n<0&&(this.wheelGesture.collapsed=!0,this.destination=0,this.motionSide=null,this.stretchSide=null,this.swipeActionsService.release(this)),o.clearTimeout(this.wheelTimer),this.wheelTimer=o.setTimeout(()=>this.finishWheel(),Ti);let m=this.edgeAction(this.wheelGesture.side);m&&this.fullOptions(this.wheelGesture.side).enabled&&m.fullSwipe!==!1&&this.stretchProgress(r,this.wheelGesture.side)>=this.fullOptions(this.wheelGesture.side).commitThreshold&&(this.wheelGesture.committed=!0,this.invoke({action:m,source:`full-swipe`,event:t}))}updateWheelStretchIntent(t,e,n){if(t.stretchIntent||e*(t.side===`left`?-1:1)<=0)return;let o=Math.abs(e);if(t.revealDeltaPeak=Math.max(t.revealDeltaPeak,o),!n){t.continuationDelta=null;return}if(t.continuationDelta===null){o<Math.abs(t.lastDelta)&&o<=t.revealDeltaPeak*.5&&(t.continuationDelta=o);return}o>t.continuationDelta+Math.max(2,t.continuationDelta*.5)?t.stretchIntent=!0:t.continuationDelta=Math.min(t.continuationDelta,o)}finishWheel(t=!0){let e=this.wheelGesture,n=this.nativeElement.ownerDocument.defaultView;if(!e||!n)return;let o=e.velocity.velocity(n.performance.now());if(this.wheelGesture=void 0,n.clearTimeout(this.wheelTimer),this.wheelTimer=void 0,e.committed){let a=this.completeAfterWheel;this.completeAfterWheel=void 0,a?.();return}this.motion?.track([this.position],[o]),t?this.finishRelease(o,e.side,e.position,e.event):this.settle(this.releaseDestination(o,e.side,e.position))}cancelWheel(){if(this.wheelGesture?.committed){this.finishWheel(!1);return}let t=this.wheelGesture;this.nativeElement.ownerDocument.defaultView?.clearTimeout(this.wheelTimer),this.wheelTimer=void 0,this.wheelGesture=void 0,t&&(this.motion?.track([this.position],[0]),this.settle(t.collapsed?0:t.destination))}releaseDestination(t,e,n=this.position){let o=pO(n,t,Math.max(this.layout.left,this.layout.right));return e!==`right`&&o<-this.layout.left/2&&this.layout.left>0?-this.layout.left:e!==`left`&&o>this.layout.right/2&&this.layout.right>0?this.layout.right:0}initialSide(t){return this.destination<0?`left`:this.destination>0?`right`:t<0?`left`:`right`}extent(t){return this.stretchSide===t?Math.max(this.layout[t],this.layout.full):this.layout[t]}clampPosition(t,e){return e===`left`?Math.max(-this.extent(`left`),Math.min(0,t)):e===`right`?Math.max(0,Math.min(this.extent(`right`),t)):Math.max(-this.extent(`left`),Math.min(this.extent(`right`),t))}clampGesturePosition(t,e,n,o){let a=e===`right`?o===0?Math.min(0,n):0:-(this.stretchPermitted?this.extent(`left`):this.layout.left),r=e===`left`?o===0?Math.max(0,n):0:this.stretchPermitted?this.extent(`right`):this.layout.right;return Math.max(a,Math.min(r,t))}fullOptions(t=null){let e=this.swipeFullAction(),n=t?this.edgeAction(t):void 0,o=r(r({},typeof e==`boolean`?{enabled:e}:e),n?.fullSwipeConfig),a=n?.role===`destructive`,r$5=a?rt.destructiveCommitThreshold:rt.commitThreshold,u=a?rt.destructiveResistance:rt.resistance,m=o.armThreshold??rt.armThreshold,f=o.commitThreshold??r$5,P=o.resistance??u,O=a?rt.destructivePlateau:0,R=a?rt.destructiveResistanceEnd:rt.resistanceEnd,F=o.resistancePlateau??O,K=o.resistanceEnd??R,te=Number.isFinite(F)?Math.max(0,Math.min(.35,F)):O,k=Number.isFinite(m)?Math.max(0,Math.min(.95,m)):rt.armThreshold;return{enabled:e!==!1&&(o.enabled??!0),resistance:Number.isFinite(P)?Math.max(1,Math.min(12,P)):u,resistancePlateau:te,resistanceEnd:Math.max(te+.01,Number.isFinite(K)?Math.min(1,K):R),armThreshold:k,commitThreshold:Number.isFinite(f)?Math.max(k+.01,Math.min(1,f)):Math.max(k+.01,r$5),readyLabel:o.readyLabel??`Release to activate`}}edgeAction(t){let e=t===`left`?this.leftSwipeActions():this.rightSwipeActions();return t===`left`?e[e.length-1]:e[0]}rawPosition(t,e){if(!e)return t;let n=e===`left`?-1:1,o=t*n,a=this.layout[e],r=this.fullOptions(e),u=Ko(r.resistance,this.layout.full-a,this.layout.column*2);return o>a?n*(a+Go(o-a,this.layout.full-a,u,r.resistancePlateau,r.resistanceEnd)):t}visualPosition(t,e){if(!e)return t;let n=e===`left`?-1:1,o=t*n,a=this.layout[e],r=this.fullOptions(e),u=Ko(r.resistance,this.layout.full-a,this.layout.column*2);return o>a?n*(a+is(o-a,this.layout.full-a,u,r.resistancePlateau,r.resistanceEnd)):t}canBeginStretch(t){return(t===`left`?this.leftSwipeActions():this.rightSwipeActions()).length===1||!!this.panel?.instance.isEntranceComplete(t)}prepareStretch(t){if(!t||!this.stretchPermitted||this.stretchSide===t||!this.fullOptions(t).enabled)return;let e=this.edgeAction(t);e&&e.fullSwipe!==!1&&!e.disabled&&!e.loading&&!this.pending().includes(e.id)&&this.panel?.instance.canFullSwipe(t)&&(this.stretchSide=t)}stretchProgress(t,e){if(!e||this.stretchSide!==e||t*(e===`left`?-1:1)<=0)return 0;let n=this.layout.full-this.layout[e];return n>0?Math.max(0,Math.min(1,(Math.abs(t)-this.layout[e])/n)):0}updateArmed(t,e){this.panel?.setInput(`armed`,this.stretchProgress(t,e)>=this.fullOptions(e).commitThreshold)}finishRelease(t,e,n,o){let a=e?this.edgeAction(e):void 0,r=this.fullOptions(e),u=!!e&&!!a&&r.enabled&&a.fullSwipe!==!1&&this.stretchProgress(n,e)>=r.commitThreshold,f=!!e&&this.stretchProgress(n,e)>0&&e?this.layout[e]*(e===`left`?-1:1):this.releaseDestination(t,e,n);u&&a?this.invoke({action:a,source:`full-swipe`,event:o}):this.settle(f)}focusOrigin(){let t=this.row??this.nativeElement,e=this.nativeElement.ownerDocument.activeElement;return e instanceof HTMLElement&&t.contains(e)&&e.tabIndex>=0?e:t.matches(`button,a[href],[tabindex]`)?t:t.querySelector(`button,a[href],[tabindex]`)??t}onDown(t){if(t.target.closest(`input,textarea,select,[contenteditable="true"]`)||this.operationBlocksGesture()||!t.isPrimary||t.button!==0||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading())return;this.suppressClick=this.destination===0&&Math.abs(this.position)>.1,this.cancelWheel(),this.cancelGesture(),this.motion?.track([this.position]),this.gesture={pointerId:t.pointerId,x:t.clientX,y:t.clientY,start:this.position,destination:this.destination,velocity:new Yh(t.clientX,t.timeStamp),claimed:!1,side:this.destination!==0?this.initialSide(0):null},this.gestureListeners=new AbortController;let e={signal:this.gestureListeners.signal},n=this.nativeElement.ownerDocument;t.pointerType===`touch`&&(n.addEventListener(`touchmove`,o=>{o.touches.length!==1?this.cancelGesture():this.gesture?.claimed&&o.cancelable&&o.preventDefault()},s(r({},e),{passive:!1})),n.addEventListener(`touchstart`,o=>{o.touches.length>1&&this.cancelGesture()},s(r({},e),{passive:!0}))),n.addEventListener(`pointermove`,o=>this.onMove(o),s(r({},e),{passive:!1})),n.addEventListener(`pointerup`,o=>this.onUp(o),e),n.addEventListener(`pointercancel`,o=>{o.pointerId===this.gesture?.pointerId&&this.cancelGesture()},e),n.addEventListener(`pointerdown`,o=>{o.pointerId!==this.gesture?.pointerId&&this.cancelGesture()},s(r({},e),{passive:!0}))}onMove(t){let e=this.gesture;if(!e||t.pointerId!==e.pointerId)return;let n=t.clientX-e.x,o=t.clientY-e.y;if(!e.claimed){if(Math.max(Math.abs(n),Math.abs(o))<8)return;if(Math.abs(o)>=Math.abs(n)||n<0&&!this.layout.left&&e.start<=0||n>0&&!this.layout.right&&e.start>=0){this.cancelGesture();return}this.completed.set(null),this.swipeActionsService.activate(this,()=>this.closeSwipeActions()),e.claimed=!0,e.side??=n<0?`left`:`right`,this.stretchPermitted=this.canBeginStretch(e.side),this.motionSide=e.destination===0&&(e.start<0?`left`:`right`)!==e.side?null:e.side,this.row?.setPointerCapture(t.pointerId),this.phase.set(`dragging`),this.panel?.setInput(`interactive`,!1)}t.preventDefault(),this.prepareStretch(e.side),e.velocity.update(t.clientX,t.timeStamp);let a=this.clampGesturePosition(e.start+n,e.side,e.start,e.destination);this.updateArmed(a,e.side),this.motion?.track([a],[e.velocity.velocity(t.timeStamp)])}onUp(t){let e=this.gesture;if(!e||t.pointerId!==e.pointerId)return;if(!e.claimed){this.releaseGesture(),this.settle(e.destination);return}e.velocity.update(t.clientX,t.timeStamp);let n=e.velocity.velocity(t.timeStamp);this.suppressClick=!0,this.releaseGesture(),this.motion?.track([this.position],[n]),this.finishRelease(n,e.side,this.position,t)}releaseGesture(){let t=this.gesture;this.gesture=void 0,this.gestureListeners?.abort(),this.gestureListeners=void 0,t&&this.row?.hasPointerCapture(t.pointerId)&&this.row.releasePointerCapture(t.pointerId)}cancelGesture(){let t=this.gesture;t&&(this.releaseGesture(),t.claimed&&(this.suppressClick=!0,this.motion?.track([this.position],[0]),this.settle(t.destination)))}settle(t){if(this.destination=Math.max(-this.layout.left,Math.min(this.layout.right,t)),this.destination!==0?this.motionSide=this.position*this.destination<0?null:this.destination<0?`left`:`right`:Math.abs(this.position)>.1&&(this.motionSide=this.position<0?`left`:`right`),this.settleMinimum=Math.min(0,this.position,this.destination),this.settleMaximum=Math.max(0,this.position,this.destination),this.panel?.setInput(`armed`,!1),this.phase.set(`settling`),this.panel?.setInput(`interactive`,this.destination!==0),this.destination===0){let e=this.nativeElement.ownerDocument.activeElement;e?.closest(`.bx-swipe-action-region`)&&this.panel?.location.nativeElement.contains(e)&&this.focusOrigin().focus({preventScroll:!0}),this.swipeActionsService.release(this)}this.motion?.retarget([this.destination],this.bxA11yService.isReducedMotion())}paint(){let t=this.position<-.1?`left`:this.position>.1?`right`:null,e=t?`true`:`false`;this.nativeElement.dataset.bxSwipeActive=e,this.row?.getAttribute(`data-bx-swipe-active`)!==e&&this.row?.setAttribute(`data-bx-swipe-active`,e);let n=this.fullOptions(t);this.panel?.setInput(`armThreshold`,n.armThreshold),this.panel?.setInput(`commitThreshold`,n.commitThreshold),this.panel?.setInput(`readyLabel`,n.readyLabel),this.panel?.setInput(`side`,t),this.panel?.setInput(`reveal`,Math.abs(this.position)),this.panel?.setInput(`stretch`,t&&this.stretchSide===t?Math.max(0,Math.abs(this.position)-this.layout[t]):0)}updateLayout(t){let e=t.left!==this.layout.left||t.right!==this.layout.right||t.full!==this.layout.full;if(this.layout=t,this.phase()===`dismissing`||this.phase()===`dismissed`)return;let n=this.fullOperation();if(n){e&&this.holdFullAction(n.side,n.status);return}e&&(this.cancelGesture(),this.cancelWheel(),this.settle(this.destination<0?-t.left:this.destination>0?t.right:0))}openContext(t){this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||(t.preventDefault(),t.stopPropagation(),this.closeSwipeActions(),this.completed.set(null),this.panel?.setInput(`origin`,this.focusOrigin()),this.panel?.instance.openContext(t))}operationBlocksGesture(){return this.pending().length>0||!!this.fullOperation()||this.phase()===`dismissing`||this.phase()===`dismissed`}holdFullAction(t,e){this.stretchSide=t,this.motionSide=t,this.destination=Math.max(this.layout.full,this.layout[t])*(t===`left`?-1:1),this.phase.set(e),this.panel?.setInput(`interactive`,!0),this.panel?.setInput(`armed`,!1),this.motion?.track([this.position],[0]),this.motion?.retarget([this.destination],this.bxA11yService.isReducedMotion())}invoke(t){let e=[...this.leftSwipeActions(),...this.rightSwipeActions()].find(u=>u.id===t.action.id);if(!e||this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||e.disabled||e.loading)return;let n=++this.commandRevision,o=s(r({},t),{action:e,retry:this.failed().includes(e.id)}),a=e.completion??this.swipeCompletion(),r$6=t.source===`full-swipe`?this.stretchSide:this.fullOperation()?.id===e.id?this.fullOperation()?.side:null;if(this.completed.set(null),this.failed.update(u=>u.filter(m=>m!==e.id)),this.pending.set([e.id]),r$6&&(this.fullOperation.set({id:e.id,side:r$6,status:`pending`}),this.holdFullAction(r$6,`pending`)),t.source===`context`?this.panel?.instance.closeContext(!0):this.focusOrigin().focus({preventScroll:!0}),this.swipeAction.emit(o),!this.destroyRef.destroyed)try{let u=e.handler?.(o);u?(this.working.set([e.id]),u.then(()=>this.completeAction(o,a,n),m=>this.failAction(e,m,n))):this.completeAction(o,a,n)}catch(u){this.failAction(e,u,n)}}completeAction(t,e,n){if(!(this.destroyRef.destroyed||n!==this.commandRevision)){if(this.working.set([]),this.completed.set(t.action),this.wheelGesture?.committed){this.completeAfterWheel=()=>this.completeAction(t,e,n);return}if(this.pending.set([]),this.panel?.instance.closeContext(),e===`dismiss`){this.dismissRow(t);return}this.fullOperation.set(null),this.motion?.track([this.position],[0]),this.settle(0)}}failAction(t,e,n){if(this.destroyRef.destroyed||n!==this.commandRevision)return;this.pending.set([]),this.working.set([]),this.failed.update(a=>[...a,t.id]);let o=this.fullOperation();o&&(this.fullOperation.set(s(r({},o),{status:`error`})),this.holdFullAction(o.side,`error`)),this.swipeActionError.emit({action:t,error:e})}dismissRow(t){this.phase.set(`dismissing`),this.motion?.track([this.position],[0]),this.panel?.setInput(`interactive`,!1),this.swipeActionsService.release(this),this.moveDismissedFocus(),this.dismissal?.start(this.fullOperation()?.side??this.motionSide,this.bxA11yService.isReducedMotion(),()=>{this.destroyRef.destroyed||(this.phase.set(`dismissed`),this.swipeDismissed.emit(t))})}moveDismissedFocus(){if(!this.nativeElement.contains(this.nativeElement.ownerDocument.activeElement))return;let t=this.swipeDismissFocus();if(t&&!this.nativeElement.contains(t)){(t.tabIndex>=0?t:t.querySelector(`button:not(:disabled),a[href],[tabindex="0"],input:not(:disabled)`)??t).focus({preventScroll:!0});return}let e=Array.from(this.nativeElement.parentElement?.children??[]),n=e.indexOf(this.nativeElement),o=[...e.slice(n+1),...e.slice(0,n).reverse()];for(let a of o){let r=a.querySelector(`button:not(:disabled),a[href],[tabindex="0"]`);if(r&&!r.closest(`[inert],[hidden],[aria-hidden="true"]`)&&r.getClientRects().length){r.focus({preventScroll:!0});return}}this.focusOrigin().blur()}style(t,e,n){let o=this.originalStyles.get(t);o||(o=/* @__PURE__ */ new Map,this.originalStyles.set(t,o)),o.has(e)||o.set(e,t.style.getPropertyValue(e)),t.style.getPropertyValue(e)!==n&&t.style.setProperty(e,n)}teardown(){++this.commandRevision,this.completeAfterWheel=void 0,this.dismissal?.restore(),this.dismissal=void 0,this.fullOperation.set(null),this.pending.set([]),this.working.update(t=>t.length?[]:t),this.completed.set(null),this.releaseGesture(),this.cancelWheel(),this.swipeActionsService.release(this),this.motion?.destroy(),this.motion=void 0,this.listeners?.abort(),this.listeners=void 0,this.visibilityObserver?.disconnect(),this.visibilityObserver=void 0,this.panel?.instance.closeContext(),this.panel?.destroy(),this.panel=void 0;for(let[t,e]of this.originalStyles)for(let[n,o]of e)o?t.style.setProperty(n,o):t.style.removeProperty(n);this.originalStyles.clear(),this.originalRowActive===null?this.row?.removeAttribute(`data-bx-swipe-active`):this.row?.setAttribute(`data-bx-swipe-active`,this.originalRowActive),this.originalRowActive=null,this.row=void 0,this.movable=void 0,delete this.nativeElement.dataset.bxSwipeActive,delete this.nativeElement.dataset.bxSwipeHover,delete this.nativeElement.dataset.bxSwipeFocus,this.position=0,this.destination=0,this.motionSide=null,this.stretchSide=null,this.stretchPermitted=!1,this.suppressClick=!1,this.phase.set(`closed`)}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxSwipeActions`,``]],inputs:{swipeContent:[1,`swipeContent`],swipeDisabled:[1,`swipeDisabled`],swipeLoading:[1,`swipeLoading`],leftSwipeActions:[1,`leftSwipeActions`],rightSwipeActions:[1,`rightSwipeActions`],swipeMenuLabel:[1,`swipeMenuLabel`],swipePreviousLabel:[1,`swipePreviousLabel`],swipeNextLabel:[1,`swipeNextLabel`],swipeTooltipDwell:[1,`swipeTooltipDwell`],swipeFullAction:[1,`swipeFullAction`],swipeCompletion:[1,`swipeCompletion`],swipeDismissFocus:[1,`swipeDismissFocus`],swipeRetryLabel:[1,`swipeRetryLabel`],swipeLoadingLabel:[1,`swipeLoadingLabel`],swipeCompletedLabel:[1,`swipeCompletedLabel`]},outputs:{swipeDismissed:`swipeDismissed`,swipeAction:`swipeAction`,swipeActionError:`swipeActionError`},exportAs:[`bxSwipeActions`]})};function Di(i){let t=Number(i);return Number.isFinite(t)?Math.max(1,Math.floor(t)):1}var fc=[`searchInput`];var xc=[`origin`];var vc=[`valueOverflow`];var yc=[`labelOverflow`];var fn=class i extends Pe{bxA11yService=h(Uo$1);ngZone=h(ce);overlay=h(Wd$1);overlayContext=h($e,{optional:!0});i18n=h(yD,{optional:!0});scrollLockService=h(xE);scrollLockId=FX();debouncing=X(!1);searchRequest=X(!1);knownOptions=X([]);connectedOverlay=Yq($N);searchInputRef=Yq(`searchInput`);originRef=Yq(`origin`,{read:Ce});hasOptionActions=B$1(()=>this.options().some(t=>!!(t.leftSwipeActions?.length||t.rightSwipeActions?.length)));hasSelection=B$1(()=>this.internalValue()!==null&&this.internalValue()!==void 0);showClear=B$1(()=>this.clearable()&&this.hasSelection()&&!this.isReadonly());resolvedClearLabel=B$1(()=>zee(this.clearLabel(),this.i18n));resolvedClearTooltip=B$1(()=>zee(this.clearTooltip()??this.clearLabel(),this.i18n));panelScrollStrategy=this.overlay.scrollStrategies.noop();isPanelAttached=X(!1);searchTerm=B$1(()=>this.searchValue());truncatedSelectionTooltip=B$1(()=>!this.resolvedTooltipOnTruncate()||this.isOpen()?``:mr(this.selectedOptionLabel()||this.resolvedPlaceholder(),this.valueOverflow()?.truncated()??!1)||mr(this.resolvedLabel(),this.labelOverflow()?.truncated()??!1));overlayPositions=[new Go$1({originX:`start`,originY:`bottom`},{overlayX:`start`,overlayY:`top`},0,4),new Go$1({originX:`start`,originY:`top`},{overlayX:`start`,overlayY:`bottom`},0,-4)];resolvedOptions=B$1(()=>this.options().map(t=>s(r({},t),{resolvedStr:zee(t.label,this.i18n),resolvedGroup:zee(t.group,this.i18n)})));filteredOptions=B$1(()=>{let t=this.searchTerm().trim().toLocaleLowerCase();return this.externalFiltering()||!t?this.resolvedOptions():this.resolvedOptions().filter(e=>e.resolvedStr.toLocaleLowerCase().includes(t))});selectedOptions=B$1(()=>this.knownOptions().filter(t=>this.isSelected(t.value)));selectedOptionLabel=B$1(()=>this.selectedOptions().map(t=>zee(t.label,this.i18n)).join(`, `));isFloating=B$1(()=>this.isOpen()||this.value()!==null&&(!Array.isArray(this.value())||this.value().length>0)||this.resolvedFloatLabel()===`always`);resolvedSearchPlaceholder=B$1(()=>zee(this.searchPlaceholder(),this.i18n));resolvedEmptyMessage=B$1(()=>zee(this.emptyMessage(),this.i18n));triggerContext=B$1(()=>({$implicit:this.value(),labels:this.selectedOptions().map(t=>zee(t.label,this.i18n))}));visibleTags=B$1(()=>this.selectedOptions().slice(0,this.visibleTagCount()));overflowTagLabel=B$1(()=>{let t=Math.max(0,this.selectedOptions().length-this.visibleTagCount());return zee(this.tagOverflowText(),this.i18n,{count:t}).replaceAll(`{count}`,String(t))});overflowTagTooltip=B$1(()=>this.selectedOptions().slice(this.visibleTagCount()).map(t=>zee(t.label,this.i18n)).join(`, `));resolvedLoadingAriaLabel=B$1(()=>zee(this.loadingAriaLabel(),this.i18n));resolvedLoadingLabel=B$1(()=>zee(this.loadingLabel(),this.i18n));valueOverflow=Yq(`valueOverflow`);labelOverflow=Yq(`labelOverflow`);isSearching=B$1(()=>this.debouncing()||this.searchRequest());isOpen=X(!1);clearable=re(!0);clearLabel=re(`Clear selection`);clearTooltip=re(void 0);selectionDisplay=re(`text`);tagConfig=re({});overflowTagConfig=re({});visibleTagCount=re(1,{transform:Di});tagOverflowText=re(`+{count}`);options=re.required();compareWith=re(Object.is);isSearchable=re(!1);externalFiltering=re(!1);searchValue=Wq(``);searchDebounce=re(300);searchPlaceholder=re(`Search...`);emptyMessage=re(`No results found.`);loadingLabel=re(void 0);loadingAriaLabel=re(`Loading`);hasMore=re(!1);loadError=re(void 0);loadMoreConfig=re({});loadMoreTemplate=re(void 0);panelWidth=re(void 0);optionStartTemplate=re(void 0);optionEndTemplate=re(void 0);panelClass=re(``);optionTemplate=re(void 0);triggerTemplate=re(void 0);search=vw();loadMore=vw();openedChange=vw();transition;selectionMotion;disconnectTheme;disconnectLighting;disconnectOrigin;transitionRevision=0;focusOnOpen=null;searchTimeout;typeaheadTimeout;typeaheadText=``;constructor(){super(),$e$1(()=>{let t=this.bxA11yService.isReducedMotion();this.selectionMotion?.update({reducedMotion:t})}),$e$1(()=>{this.searchRequest()&&!this.loading()&&!this.debouncing()&&this.searchRequest.set(!1)}),$e$1(()=>{let t=this.resolvedOptions(),e=fe(this.knownOptions).filter(n=>this.isSelected(n.value)&&!t.some(o=>this.compareWith()(o.value,n.value)));this.knownOptions.set([...e,...t])}),$e$1(()=>{(this.disabled()||this.isReadonly())&&this.isOpen()&&this.close()}),h(ge).onDestroy(()=>{clearTimeout(this.searchTimeout),clearTimeout(this.typeaheadTimeout)})}ngOnDestroy(){++this.transitionRevision,this.onPanelDetach(),this.scrollLockService.enableScroll(this.scrollLockId)}toggleOpen(){this.disabled()||this.isReadonly()||(this.isOpen()?this.close():this.open())}open(){if(this.disabled()||this.isReadonly()||this.isOpen())return;++this.transitionRevision,this.isOpen.set(!0),this.openedChange.emit(!0),this.isPanelAttached.set(!0),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.originRef()?.nativeElement});let t=this.connectedOverlay()?.overlayRef?.overlayElement;t&&(t.inert=!1);let e=this.transition;e&&this.ngZone.runOutsideAngular(()=>e.enter()),this.connectedOverlay()?.overlayRef?.hasAttached()&&this.isSearchable()&&queueMicrotask(()=>this.searchInputRef()?.focus())}close(){let t=this.isOpen();this.isOpen.set(!1),this.scrollLockService.enableScroll(this.scrollLockId),t&&(this.openedChange.emit(!1),this.markAsTouched());let e=++this.transitionRevision,n=this.connectedOverlay()?.overlayRef?.overlayElement;n?.contains(n.ownerDocument.activeElement)&&this.originRef()?.nativeElement.focus({preventScroll:!0}),n&&(n.inert=!0);let o=this.transition;o&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>o.exit()).then(()=>{e===this.transitionRevision&&!this.isOpen()&&this.detachPanel()}).catch(()=>{e===this.transitionRevision&&this.detachPanel()}):this.detachPanel()}onPanelAttach(t){let e=this.transitionRevision,n=this.originRef()?.nativeElement,o=t.overlayRef;n&&o?.hasAttached()&&(this.disconnectLighting?.(),this.disconnectLighting=iO(o.overlayElement,n),this.disconnectOrigin?.(),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>IX(o,n))),queueMicrotask(()=>{let a=t.overlayRef,r=this.originRef()?.nativeElement;if(!a?.hasAttached()||!r||!this.isOpen()||e!==this.transitionRevision)return;this.disconnectTheme?.(),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>jX(r,a.overlayElement)),a.updatePosition();let u=a.overlayElement.querySelector(`[role="listbox"], [role="grid"]`);if(this.selectionMotion?.destroy(),this.selectionMotion=u?this.ngZone.runOutsideAngular(()=>uO(u,{selector:`.bx-select-option`,reducedMotion:this.bxA11yService.isReducedMotion()})):void 0,!this.bxA11yService.isReducedMotion()){this.transition?.destroy(),this.transition=this.ngZone.runOutsideAngular(()=>dO(r,a.overlayElement));let m=this.transition;this.ngZone.runOutsideAngular(()=>m.enter()).catch(()=>{e===this.transitionRevision&&(this.transition?.destroy(),this.transition=void 0)})}if(this.isSearchable())this.searchInputRef()?.focus();else{let m=this.panelItems();(m.find(f=>f.getAttribute(`aria-selected`)===`true`)??(this.focusOnOpen===`last`?m[m.length-1]:m[0]))?.focus()}this.focusOnOpen=null})}onPanelDetach(){this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.transition?.destroy(),this.transition=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0}overlayPopoverLocation(t){return!!this.overlayContext?.useTopLayer||!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)?`global`:null}refreshPanel(){this.transition?.refresh()}panelInlineSize(t){let e=this.panelWidth();return`min(${typeof e==`number`?`${e}px`:e??`${t}px`}, calc(100vw - 16px))`}onTriggerKey(t){if(!(this.disabled()||this.isReadonly())){if(t.key===`Escape`||t.altKey&&t.key===`ArrowUp`){t.preventDefault(),this.close();return}[`ArrowDown`,`ArrowUp`,`Enter`,` `].includes(t.key)?(t.preventDefault(),this.focusOnOpen=t.key===`ArrowUp`?`last`:`first`,this.open()):t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&(this.open(),this.typeahead(t.key))}}onPanelKey(t){if(t.key===`Escape`||t.key===`Tab`||t.altKey&&t.key===`ArrowUp`){t.key!==`Tab`&&t.preventDefault(),t.stopPropagation(),this.close();return}let e=t.target;if(t.key===`ArrowLeft`||t.key===`ArrowRight`){let m=e.closest(`.bx-select-option-row`),f=m?.querySelector(`.bx-swipe-menu-trigger:not(:disabled, [hidden])`),P=m?.querySelector(`.bx-select-option:not(:disabled)`);if(f&&P&&(e===P||e===f)){let O=e.ownerDocument.defaultView?.getComputedStyle(e).direction===`rtl`,R=t.key===`ArrowRight`!==O?f:P;R!==e&&(t.preventDefault(),R.focus());return}}if(e.closest(`bx-swipe-action-panel`)&&![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key))return;let n=e.matches(`input,textarea`);if(n&&![`ArrowDown`,`ArrowUp`].includes(t.key))return;if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key)){!n&&t.key.length===1&&t.key!==` `&&this.typeahead(t.key);return}let o=this.panelItems();if(!o.length)return;let a=o[0].ownerDocument.activeElement,r=o.findIndex(m=>m===a||m.closest(`.bx-select-option-row`)?.contains(a)),u=t.key===`Home`?0:t.key===`End`?o.length-1:t.key===`ArrowDown`?(r+1)%o.length:r<0?o.length-1:(r-1+o.length)%o.length;t.preventDefault(),o[u].focus()}onTriggerBlur(){this.isOpen()||this.markAsTouched()}onOutsideClick(t){if(t.type===`auxclick`&&t.button===2)return;let e=t.target,n=this.connectedOverlay()?.overlayRef?.overlayElement,o=this.originRef()?.nativeElement;o&&oj(o,e)||n&&oj(n,e)||this.close()}clearSelectedValue(t){return this.disabled()||this.isReadonly()?!1:(this.updateValue(t),this.close(),this.markAsTouched(),this.focus({preventScroll:!0}),!0)}onSearchChange(t){clearTimeout(this.searchTimeout),this.debouncing.set(!0),this.searchTimeout=setTimeout(()=>{this.debouncing.set(!1),this.searchRequest.set(this.externalFiltering()),this.searchValue.set(t),this.search.emit(t)},this.searchDebounce())}selectionTagConfig(t){return r(r({},this.tagConfig()),t.tagConfig)}requestMore(t){this.loadMore.emit(r({},t))}detachPanel(){this.onPanelDetach(),this.isPanelAttached.set(!1),this.connectedOverlay()?.detachOverlay(),this.scrollLockService.enableScroll(this.scrollLockId)}typeahead(t){clearTimeout(this.typeaheadTimeout),this.typeaheadText+=t.toLocaleLowerCase(),this.typeaheadTimeout=setTimeout(()=>{this.typeaheadText=``},700),queueMicrotask(()=>this.panelItems().find(e=>e.textContent?.trim().toLocaleLowerCase().startsWith(this.typeaheadText))?.focus())}panelItems(){return Array.from(this.connectedOverlay()?.overlayRef?.overlayElement.querySelectorAll(`.bx-select-option:not(:disabled)`)??[])}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,viewQuery:function(e,n){e&1&&Ak(n.connectedOverlay,$N,5)(n.searchInputRef,fc,5)(n.originRef,xc,5,Ce)(n.valueOverflow,vc,5)(n.labelOverflow,yc,5),e&2&&Mb$1(5)},inputs:{clearable:[1,`clearable`],clearLabel:[1,`clearLabel`],clearTooltip:[1,`clearTooltip`],selectionDisplay:[1,`selectionDisplay`],tagConfig:[1,`tagConfig`],overflowTagConfig:[1,`overflowTagConfig`],visibleTagCount:[1,`visibleTagCount`],tagOverflowText:[1,`tagOverflowText`],options:[1,`options`],compareWith:[1,`compareWith`],isSearchable:[1,`isSearchable`],externalFiltering:[1,`externalFiltering`],searchValue:[1,`searchValue`],searchDebounce:[1,`searchDebounce`],searchPlaceholder:[1,`searchPlaceholder`],emptyMessage:[1,`emptyMessage`],loadingLabel:[1,`loadingLabel`],loadingAriaLabel:[1,`loadingAriaLabel`],hasMore:[1,`hasMore`],loadError:[1,`loadError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],panelWidth:[1,`panelWidth`],optionStartTemplate:[1,`optionStartTemplate`],optionEndTemplate:[1,`optionEndTemplate`],panelClass:[1,`panelClass`],optionTemplate:[1,`optionTemplate`],triggerTemplate:[1,`triggerTemplate`]},outputs:{searchValue:`searchValueChange`,search:`search`,loadMore:`loadMore`,openedChange:`openedChange`},features:[vt$1]})};var _c=[[[``,`bxIconStart`,``],[``,`bxPrefix`,``]],[[``,`bxSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Cc=[`[bxIconStart], [bxPrefix]`,`[bxSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var Mc=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Nc=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var os=()=>[];var Zo=(i,t,e)=>({$implicit:i,selected:t,index:e});var as=(i,t)=>t.value;function wc(i,t){i&1&&(hr$2(0,`span`,20),zA(1,`*`),$r$1())}function Tc(i,t){if(i&1&&(hr$2(0,`span`,11)(1,`span`,19,2),zA(3),$r$1(),Ra(4,wc,2,0,`span`,20),$r$1()),i&2){let e=qo$1();cd$1(),zo$1(`bxTruncate`,!0),cd$1(2),qk(e.resolvedLabel()),cd$1(),Na(e.required()&&!e.resolvedHideRequiredMarker()?4:-1)}}function Pc(i,t){if(i&1&&ti(0,13),i&2){let e=qo$1();zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.triggerContext())}}function Oc(i,t){if(i&1&&Oa(0,`bx-tag`,21),i&2){let e=t.$implicit,n=qo$1(2);zo$1(`text`,e.label)(`config`,n.selectionTagConfig(e))(`disabled`,n.disabled()||!!e.disabled)(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function Ic(i,t){if(i&1&&Oa(0,`bx-tag`,22),i&2){let e=qo$1(2);zo$1(`text`,e.overflowTagLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowTagTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function kc(i,t){if(i&1&&(hr$2(0,`span`,14),Eb$1(1,Oc,1,5,`bx-tag`,21,as),Ra(3,Ic,1,5,`bx-tag`,22),$r$1()),i&2){let e=qo$1();cd$1(),Cb$1(e.visibleTags()),cd$1(2),Na(e.selectedOptions().length>e.visibleTagCount()?3:-1)}}function Dc(i,t){if(i&1&&zA(0),i&2){let e=qo$1();Tb$1(` `,e.selectedOptionLabel()||(e.isFloating()||!e.label()?e.resolvedPlaceholder():``),` `)}}function Ec(i,t){i&1&&Oa(0,`bx-loading-spinner`,23),i&2&&zo$1(`size`,16)(`decorative`,!0)}function Rc(i,t){i&1&&Oa(0,`bx-icon`,24)}function Lc(i,t){if(i&1&&Ra(0,Ec,1,2,`bx-loading-spinner`,23)(1,Rc,1,0,`bx-icon`,24),i&2){let e=t.$implicit;Na(e?0:1)}}function Ac(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,25),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clearSelection())}),Oa(1,`bx-icon`,26),$r$1()}if(i&2){let e=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,e.disabled())(`bxTooltip`,e.resolvedClearTooltip()),xr$1(`aria-label`,e.resolvedClearLabel())}}function Fc(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,29)(1,`bx-search-input`,34,5),xo$1(`search`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onSearchChange(o))})(`keydown.enter`,function(o){return o.preventDefault()}),$r$1()()}if(i&2){let e=qo$1(3);cd$1(),zo$1(`value`,e.searchValue())(`compact`,!0)(`placeholder`,e.resolvedSearchPlaceholder())(`ariaLabel`,e.resolvedSearchPlaceholder())}}function Vc(i,t){if(i&1&&(hr$2(0,`div`,35)(1,`span`),zA(2),$r$1()()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);zo$1(`id`,a.controlId()+`-group-`+o),xr$1(`role`,a.hasOptionActions()?`row`:null),cd$1(),xr$1(`role`,a.hasOptionActions()?`columnheader`:null),cd$1(),qk(n.resolvedGroup)}}function zc(i,t){i&1&&Oa(0,`bx-icon`,40)}function Bc(i,t){if(i&1&&(hr$2(0,`span`,41),ti(1,13),$r$1()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);cd$1(),zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Zo,n,a.isSelected(n.value),o))}}function Hc(i,t){if(i&1&&Oa(0,`bx-icon`,42),i&2){let e=qo$1().$implicit;zo$1(`name`,e.icon)}}function jc(i,t){if(i&1&&ti(0,13),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Zo,n,a.isSelected(n.value),o))}}function Wc(i,t){if(i&1&&zA(0),i&2){let e=qo$1().$implicit;Tb$1(` `,e.resolvedStr,` `)}}function qc(i,t){if(i&1&&(hr$2(0,`span`,44),ti(1,13),$r$1()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);cd$1(),zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Zo,n,a.isSelected(n.value),o))}}function $c(i,t){if(i&1&&Oa(0,`bx-icon`,45),i&2){let e=qo$1().$implicit;zo$1(`name`,e.endIcon)}}function Uc(i,t){if(i&1){let e=Ib$1();Ra(0,Vc,3,4,`div`,35),hr$2(1,`div`,36)(2,`button`,37),xo$1(`click`,function(){let o=hl$1(e).$implicit,a=qo$1(3);return gl$1(a.selectOption(o))}),hr$2(3,`span`,38)(4,`span`,39),Ra(5,zc,1,0,`bx-icon`,40),$r$1(),Ra(6,Bc,2,6,`span`,41)(7,Hc,1,1,`bx-icon`,42),hr$2(8,`span`,43,6),Ra(10,jc,1,6,`ng-container`,13)(11,Wc,1,1),$r$1(),Ra(12,qc,2,6,`span`,44)(13,$c,1,1,`bx-icon`,45),$r$1()()()}if(i&2){let e,n,o,a=t.$implicit,r=t.$index,u=gA(9),m=qo$1(3);Na(a.resolvedGroup&&(r===0||m.filteredOptions()[r-1].resolvedGroup!==a.resolvedGroup)?0:-1),cd$1(),eo(`has-swipe-menu`,a.swipeMenuLabel&&(a.leftSwipeActions?.length||a.rightSwipeActions?.length)),zo$1(`leftSwipeActions`,a.leftSwipeActions??tR(18,os))(`rightSwipeActions`,a.rightSwipeActions??tR(19,os))(`swipeMenuLabel`,a.swipeMenuLabel)(`swipeFullAction`,a.swipeFullAction??!0)(`swipeDisabled`,m.disabled()||m.isReadonly()||!!a.disabled||!!a.groupDisabled),xr$1(`role`,m.hasOptionActions()?`row`:`none`),cd$1(),zo$1(`bxTooltip`,m.resolvedTooltipOnTruncate()&&u.truncated()?a.resolvedStr:``)(`disabled`,a.disabled||a.groupDisabled||!1),xr$1(`role`,m.hasOptionActions()?`gridcell`:`option`)(`aria-selected`,m.isSelected(a.value)),cd$1(3),Na(m.isSelected(a.value)?5:-1),cd$1(),Na((e=a.startTemplate??m.optionStartTemplate())?6:a.icon?7:-1,e),cd$1(2),zo$1(`bxTruncate`,!m.optionTemplate()),cd$1(2),Na((n=m.optionTemplate())?10:11,n),cd$1(2),Na((o=a.endTemplate??m.optionEndTemplate())?12:a.endIcon?13:-1,o)}}function Gc(i,t){if(i&1&&(hr$2(0,`div`,46),zA(1),$r$1()),i&2){let e=qo$1(4);cd$1(),qk(e.resolvedEmptyMessage())}}function Kc(i,t){if(i&1&&Ra(0,Gc,2,1,`div`,46),i&2){let e=qo$1(3);Na(e.loading()?-1:0)}}function Zc(i,t){if(i&1&&(hr$2(0,`span`),zA(1),$r$1()),i&2){let e=qo$1(4);cd$1(),qk(e.resolvedLoadingLabel())}}function Xc(i,t){i&1&&Oa(0,`bx-loading-spinner`,23),i&2&&zo$1(`size`,20)(`decorative`,!0)}function Yc(i,t){if(i&1&&(hr$2(0,`div`,32),Ra(1,Zc,2,1,`span`)(2,Xc,1,2,`bx-loading-spinner`,23),$r$1()),i&2){let e=qo$1(3);xr$1(`aria-label`,e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel()),cd$1(),Na(e.resolvedLoadingLabel()?1:2)}}function Qc(i,t){if(i&1&&(hr$2(0,`div`,33),Oa(1,`bx-loading-indicator`,47),$r$1()),i&2){let e=qo$1(3);cd$1(),zo$1(`size`,16)(`label`,e.loadingLabel()??e.loadingAriaLabel())}}function Jc(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,28),xo$1(`keydown`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onPanelKey(o))}),Ra(1,Fc,3,4,`div`,29),hr$2(2,`div`,30,4),xo$1(`loadMore`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.requestMore(o))}),hr$2(4,`div`,31),Eb$1(5,Uc,14,20,null,null,as,!1,Kc,1,1),$r$1(),Ra(8,Yc,3,2,`div`,32)(9,Qc,2,2,`div`,33),$r$1()()}if(i&2){let e=gA(3),n=qo$1(2);RA(n.panelClass()),zo$1(`bxSurfaceInteractive`,!1),cd$1(),Na(n.isSearchable()?1:-1),cd$1(),zo$1(`loadMoreHasMore`,n.hasMore())(`loadMoreSuppressed`,n.isSearching())(`loadMoreLoading`,n.loading())(`loadMoreDisabled`,n.disabled()||n.isReadonly())(`loadMoreError`,n.loadError())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.options()),cd$1(2),zo$1(`hidden`,n.isSearching())(`id`,n.controlId()+`-options`),xr$1(`role`,n.hasOptionActions()?`grid`:`listbox`)(`aria-label`,n.ariaLabel()||n.resolvedLabel()),cd$1(),Cb$1(n.filteredOptions()),cd$1(3),Na(n.isSearching()?8:n.loading()&&!e.actionVisible()?9:-1)}}function eu(i,t){if(i&1){let e=Ib$1();fd$1(0,Jc,10,18,`ng-template`,27,3,uR),xo$1(`overlayOutsideClick`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onOutsideClick(o))})(`attach`,function(){hl$1(e);let o=gA(1),a=qo$1();return gl$1(a.onPanelAttach(o))})(`detach`,function(){hl$1(e);let o=qo$1();return gl$1(o.onPanelDetach())})(`positionChange`,function(){hl$1(e);let o=qo$1();return gl$1(o.refreshPanel())})}if(i&2){let e=qo$1(),n=gA(3);zo$1(`cdkConnectedOverlayOrigin`,n)(`cdkConnectedOverlayOpen`,!0)(`cdkConnectedOverlayPositions`,e.overlayPositions)(`cdkConnectedOverlayHasBackdrop`,!1)(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayViewportMargin`,8)(`cdkConnectedOverlayScrollStrategy`,e.panelScrollStrategy)(`cdkConnectedOverlayUsePopover`,e.overlayPopoverLocation(n.elementRef.nativeElement))(`cdkConnectedOverlayWidth`,e.panelInlineSize(n.elementRef.nativeElement.offsetWidth))}}var Ei=class i extends fn{borderConfig=re(void 0);selectionChange=vw();clearSelection(){this.clearSelectedValue(null)&&this.selectionChange.emit({value:null,source:`clear`})}isSelected(t){let e=this.internalValue();return e!==null&&this.compareWith()(e,t)}selectOption(t){t.disabled||t.groupDisabled||this.disabled()||this.isReadonly()||(this.updateValue(t.value),this.selectionChange.emit({value:t.value,source:`user`}),this.close())}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-select`]],inputs:{borderConfig:[1,`borderConfig`]},outputs:{selectionChange:`selectionChange`},features:[vt$1],ngContentSelectors:Cc,decls:20,vars:50,consts:[[`origin`,`cdkOverlayOrigin`],[`valueOverflow`,`bxTruncate`],[`labelOverflow`,`bxTruncate`],[`panelOverlay`,`cdkConnectedOverlay`],[`pagination`,`bxLoadMore`],[`searchInput`,``],[`optionText`,`bxTruncate`],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-select-control`],[`type`,`button`,`role`,`combobox`,`cdkOverlayOrigin`,``,`bxSurface`,``,1,`bx-select-trigger`,3,`click`,`keydown`,`blur`,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`,`bxTooltipHover`,`bxTooltipTouch`,`id`,`disabled`],[1,`bx-select-container`],[1,`bx-floating-label`],[1,`bx-select-value`,3,`bxTruncate`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`bx-selected-tags`],[`aria-hidden`,`true`,1,`bx-select-caret`],[3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`cdkConnectedOverlay`,``,3,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[3,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-field-required`],[3,`text`,`config`,`disabled`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`attach`,`detach`,`positionChange`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`tabindex`,`-1`,1,`bx-select-panel`,3,`keydown`,`bxSurfaceInteractive`],[1,`bx-select-search-container`],[`bxLoadMore`,``,1,`bx-select-menu-container`,3,`loadMore`,`loadMoreHasMore`,`loadMoreSuppressed`,`loadMoreLoading`,`loadMoreDisabled`,`loadMoreError`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[3,`hidden`,`id`],[`role`,`status`,1,`bx-select-search-state`],[1,`bx-select-loading`],[3,`search`,`keydown.enter`,`value`,`compact`,`placeholder`,`ariaLabel`],[1,`bx-select-group`,3,`id`],[`bxSwipeActions`,``,1,`bx-select-option-row`,3,`leftSwipeActions`,`rightSwipeActions`,`swipeMenuLabel`,`swipeFullAction`,`swipeDisabled`],[`type`,`button`,`tabindex`,`-1`,`bxTooltipTouch`,`longpress`,1,`bx-select-option`,3,`click`,`bxTooltip`,`disabled`],[`bxSwipeContent`,``,1,`bx-select-item-inner`],[`aria-hidden`,`true`,1,`bx-select-check-placeholder`],[`name`,`check`,`size`,`16`],[1,`bx-select-adornment`],[`size`,`16`,3,`name`],[1,`bx-select-option-label`,3,`bxTruncate`],[1,`bx-select-adornment`,`bx-select-adornment-end`],[`size`,`16`,1,`bx-select-adornment-end`,3,`name`],[`role`,`status`,1,`bx-select-empty`],[3,`size`,`label`]],template:function(e,n){if(e&1&&(xd$1(_c),hr$2(0,`bx-form-field`,7)(1,`div`,8)(2,`button`,9,0),xo$1(`click`,function(){return n.toggleOpen()})(`keydown`,function(a){return n.onTriggerKey(a)})(`blur`,function(){return n.onTriggerBlur()}),yd$1(4),hr$2(5,`div`,10),Ra(6,Tc,5,3,`span`,11),hr$2(7,`span`,12,1),Ra(9,Pc,1,2,`ng-container`,13)(10,kc,4,1,`span`,14)(11,Dc,1,1),$r$1()(),yd$1(12,1),hr$2(13,`span`,15)(14,`bx-visual-transition`,16),fd$1(15,Lc,2,1,`ng-template`),$r$1()()(),Ra(16,Ac,2,4,`button`,17),$r$1(),Ra(17,eu,2,9,null,18),yd$1(18,2,Mc),yd$1(19,3,Nc),$r$1()),e&2){let o;zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`has-clear`,n.showClear()),cd$1(),eo(`has-label`,!!n.label())(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),zo$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,n.resolvedTooltipOnTruncate()?n.selectionDisplay()===`tags`?n.selectedOptionLabel():n.truncatedSelectionTooltip():``)(`bxTooltipHover`,n.selectionDisplay()!==`tags`)(`bxTooltipTouch`,n.selectionDisplay()===`tags`?`none`:`longpress`)(`id`,n.controlId())(`disabled`,n.disabled()),xr$1(`aria-haspopup`,n.hasOptionActions()?`grid`:`listbox`)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.required())(`aria-readonly`,n.isReadonly())(`aria-busy`,n.loading()||n.pending()||n.isSearching())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isPanelAttached()?n.controlId()+`-options`:null),cd$1(4),Na(n.label()?6:-1),cd$1(),eo(`is-placeholder`,!n.selectedOptionLabel()),zo$1(`bxTruncate`,!(n.selectionDisplay()===`tags`&&n.selectedOptions().length)&&!n.triggerTemplate()),cd$1(2),Na((o=n.triggerTemplate())?9:n.selectionDisplay()===`tags`&&n.selectedOptions().length?10:11,o),cd$1(5),zo$1(`value`,n.loading()||n.pending()||n.isSearching()),cd$1(2),Na(n.showClear()?16:-1),cd$1(),Na(n.isPanelAttached()?17:-1)}},dependencies:[CD,Ve,Ju$1,JD,GN,$N,gh,he,we,r_,hn,at,Tt,Ua,vr$1,$t,pl$1,Wt,xt],styles:[`
.bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-select-trigger.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
    transition: none;
  }
}
[_nghost-%COMP%] {
  display: block;
  width: 100%;
}
.bx-select-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-block-size: 3.85rem;
  box-sizing: border-box;
  background-color: var(--%NS%bx-bg-neutral);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  border: none;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  padding: 0;
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  outline: none;
}
.bx-select-trigger[_ngcontent-%COMP%]:hover:not(:disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-select-trigger[_ngcontent-%COMP%]:disabled {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
  cursor: not-allowed;
}
.bx-select-trigger.is-readonly[_ngcontent-%COMP%] {
  cursor: default;
}
.bx-select-trigger[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  transform-origin: center;
  z-index: 2;
}
.bx-select-trigger.is-open[_ngcontent-%COMP%]::after, 
.bx-select-trigger[_ngcontent-%COMP%]:focus-visible:not(:disabled)::after {
  transform: scaleX(1);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-select-container[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bx-select-value[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 3.85rem;
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: var(--%NS%bx-text-heading);
  line-height: 1.4;
  z-index: 1;
}
.bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.bx-floating-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: baseline;
  position: absolute;
  left: var(--%NS%bx-space-3, 0.75rem);
  right: 0;
  min-inline-size: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  pointer-events: none;
  z-index: 2;
  transition:
    top 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-select-trigger.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-select-trigger.is-floating.is-open[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-select-trigger.is-floating[_ngcontent-%COMP%]:focus-visible:not(.is-readonly)   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger) !important;
}
.bx-field-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  margin-left: 0.125rem;
}
.bx-select-caret[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-space-4, 1rem);
  block-size: var(--%NS%bx-space-4, 1rem);
  margin-inline-start: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
  transition: transform 0.2s ease;
  transform-origin: center;
}
.is-open[_ngcontent-%COMP%]   .bx-select-caret[_ngcontent-%COMP%] {
  transform: rotate(180deg);
}
.bx-select-panel[_ngcontent-%COMP%] {
  --%NS%bx-option-radius: max(0px, var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (calc(var(--%NS%bx-select-panel-padding, var(--%NS%bx-space-1, 0.25rem)) + var(--%NS%bx-border-width, 1px))));
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 100%;
  width: 100%;
  max-width: 100%;
  background-color: var(--%NS%bx-glass-surface, var(--%NS%bx-bg-surface));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  border-radius: var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  overflow: hidden;
  max-height: 18rem;
}
.bx-select-search-container[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  padding: var(--%NS%bx-space-1, 0.25rem);
  flex-shrink: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  min-height: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  padding: var(--%NS%bx-select-panel-padding, var(--%NS%bx-space-1, 0.25rem));
  scrollbar-color: var(--%NS%bx-scroll-thumb) var(--%NS%bx-scroll-bg);
}
.bx-select-option[_ngcontent-%COMP%] {
  display: flex;
  width: 100%;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: var(--%NS%bx-select-option-radius, var(--%NS%bx-option-radius, var(--%NS%bx-rounded-sm, 0.25rem)));
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  font-size: 0.875rem;
  line-height: 1.4;
  text-align: start;
  cursor: pointer;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-option[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-select-option[aria-selected=true][_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-select-option[_ngcontent-%COMP%]:hover:not(:disabled), 
.bx-select-option[_ngcontent-%COMP%]:active:not(:disabled) {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-select-option[aria-selected=true][_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-select-option[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: -2px;
}
.bx-select-option[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.bx-select-item-inner[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  width: 100%;
}
.bx-select-check-placeholder[_ngcontent-%COMP%] {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--%NS%bx-text-accent);
}
.bx-select-empty[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem);
  text-align: center;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  font-style: italic;
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-shadow: none;
}
.bx-select-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
}
.bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-select-panel[data-bx-surface][data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-surface: var(--%NS%bx-select-panel-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-select-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-select-trigger[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-select-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-select-trigger[_ngcontent-%COMP%]:not(.is-floating)   .bx-floating-label[_ngcontent-%COMP%] {
  right: 0;
}
.bx-select-item-inner[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child:not(.bx-select-adornment, .bx-truncate) {
  flex: 1 1 auto;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
}
.bx-select-group[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  font-weight: 600;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
}
.bx-select-option[_ngcontent-%COMP%] {
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bx-select-panel[_ngcontent-%COMP%] {
  max-block-size: min(var(--%NS%bx-select-panel-height, 22rem), 70dvh);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  flex: 1 1 auto;
}
.bx-select-trigger.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
.bx-select-trigger.is-outline.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-select-panel[_ngcontent-%COMP%] {
  background: var(--%NS%bx-select-panel-background, var(--%NS%bx-bg-surface));
  border-color: var(--%NS%bx-select-panel-border, var(--%NS%bx-border-strong));
  box-shadow: var(--%NS%bx-select-panel-shadow, var(--%NS%bx-shadow-lg, 0 12px 20px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)));
  isolation: isolate;
}
.bx-select-measure[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inset-inline: 0;
  box-sizing: border-box;
  padding-inline-start: var(--%NS%bx-space-3, 0.75rem);
  font: inherit;
  font-size: 1rem;
}
.bx-select-loading[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  --%NS%bx-load-more-padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-search-state[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  min-block-size: 4rem;
  padding: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-secondary);
}
[_ngcontent-%COMP%]:is([role=listbox], [role=grid])[hidden] {
  display: none;
}
.bx-selected-tags[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-select-tag-gap, var(--%NS%bx-space-1, 0.25rem));
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow: hidden;
}
.bx-selected-tags[_ngcontent-%COMP%]    > bx-tag[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.bx-selected-tags[_ngcontent-%COMP%]    > .bx-overflow-tag[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
:is([role=listbox][_ngcontent-%COMP%], [role=grid][_ngcontent-%COMP%]) {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-select-option-gap, var(--%NS%bx-space-1, 0.25rem));
}
.bx-select-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
[data-bx-selection-surface=true][_ngcontent-%COMP%]   .bx-select-option[_ngcontent-%COMP%]:is(:hover, :active):not([aria-selected=true]) {
  background: transparent;
}
.bx-select-control[_ngcontent-%COMP%] {
  position: relative;
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-select-control.has-clear[_ngcontent-%COMP%]   .bx-select-container[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-8, 2rem);
}
.bx-select-control.has-clear[_ngcontent-%COMP%]   .bx-select-measure[_ngcontent-%COMP%] {
  inset-inline-end: var(--%NS%bx-space-8, 2rem);
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-clear.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-select-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-select-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-end: calc(1px + var(--%NS%bx-space-3, 0.75rem) + var(--%NS%bx-space-4, 1rem) + var(--%NS%bx-space-2, 0.5rem));
  transform: translateY(-50%);
  z-index: 3;
}
.bx-select-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-select-value[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-option-row[_ngcontent-%COMP%] {
  min-inline-size: 0;
  border-radius: var(--%NS%bx-select-option-radius, var(--%NS%bx-option-radius, var(--%NS%bx-rounded-sm, 0.25rem)));
}
.bx-select-option-row.has-swipe-menu[_ngcontent-%COMP%]   .bx-select-option[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-geometry-control-sm, 2rem);
  padding-inline-end: calc(var(--%NS%bx-geometry-control-sm, 2rem) + var(--%NS%bx-space-2, 0.5rem));
}
.bx-select-adornment[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  flex: none;
}
.bx-select-adornment-end[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
.bx-select-option-label[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-inline-size: 0;
}`]})};var tu=[`nativeInput`];var nu=[`thumb`];var iu=[`track`];var ou=[`*`,[[`bx-error`]],[[`bx-hint`]]];var au=[`*`,`bx-error`,`bx-hint`];var ru=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var su=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function lu(i,t){i&1&&(hr$2(0,`span`,10),zA(1,`*`),$r$1())}var rs=class i extends cn{bxA11yService=h(Uo$1);nativeInput=Yq(`nativeInput`);thumb=Yq(`thumb`);track=Yq(`track`);motion;drag;paintedPosition=0;suppressTrackClick=!1;constructor(){super(),Ew(()=>{let t=this.track()?.nativeElement,e=this.displayedChecked()?1:0,n=this.bxA11yService.isReducedMotion(),o=!this.disabled()&&!this.isReadonly();if(!t)return;this.drag&&(this.drag.checked!==!!e||!o)&&this.finishDrag();let a=!this.motion;this.motion??=es$1([e],([r],[u])=>{let m=this.bxA11yService.isReducedMotion(),f=m?0:Math.abs(u),O=!m&&t.hasAttribute(`data-bx-toggle-lifted`)?Math.min(1,Math.max(f*.2,Math.abs(r-Number(this.displayedChecked()))*2)):0;this.paintedPosition=r,Jn(t,{"--bx-toggle-position":String(r),"--bx-toggle-motion":String(O)}),O===0&&!this.drag&&t.removeAttribute(`data-bx-toggle-lifted`)},wo$1.elastic),this.drag||this.motion.retarget([e],a||n)}),this.destroyRef.onDestroy(()=>{this.motion?.destroy(),this.drag?.cleanup()})}onTrackPointerDown(t){if(this.drag||!t.isPrimary||t.button!==0||this.disabled()||this.isReadonly())return;this.suppressTrackClick=!1;let e=this.track()?.nativeElement,n=this.thumb()?.nativeElement,o=e?.ownerDocument,a=o?.defaultView;if(!e||!n||!o||!a||!(t.target instanceof a.Node))return;let r=a.getComputedStyle(n),u=e.getBoundingClientRect().width/e.offsetWidth,m=Number.parseFloat(r.getPropertyValue(`--bx-toggle-travel`))*u;if(!Number.isFinite(m)||m<=0)return;let f=t.pointerId,P=n.contains(t.target)?n:e,O=()=>this.finishDrag(),R=()=>{o.hidden&&O()},F=K=>{K.key===`Escape`&&(K.preventDefault(),K.stopPropagation(),O())};this.drag={pointerId:f,startX:t.clientX,startY:t.clientY,startPosition:this.paintedPosition,travel:r.direction===`rtl`?-m:m,checked:this.displayedChecked(),velocity:new Yh(this.paintedPosition,t.timeStamp),cleanup:()=>{a.removeEventListener(`blur`,O),o.removeEventListener(`visibilitychange`,R),o.removeEventListener(`keydown`,F,!0),e.style.removeProperty(`--bx-toggle-grab`),P.hasPointerCapture(f)&&P.releasePointerCapture(f)},moved:!1},P.setPointerCapture(f),this.motion?.track([this.paintedPosition]),e.setAttribute(`data-bx-toggle-lifted`,``),e.style.setProperty(`--bx-toggle-grab`,`1`),a.addEventListener(`blur`,O),o.addEventListener(`visibilitychange`,R),o.addEventListener(`keydown`,F,!0)}onTrackPointerMove(t){let e=this.drag;if(!e||t.pointerId!==e.pointerId)return;let n=Math.abs(t.clientX-e.startX),o=Math.abs(t.clientY-e.startY);if(!e.moved&&o>=3&&o>n){this.finishDrag();return}!e.moved&&n<3||(e.moved||(e.moved=!0,this.nativeInput()?.nativeElement.focus({preventScroll:!0})),this.previewDrag(e,t))}onTrackPointerEnd(t,e){let n=this.drag;if(!n||t.pointerId!==n.pointerId)return;if(e){this.finishDrag();return}if(this.disabled()||this.isReadonly()||n.checked!==this.displayedChecked()){this.finishDrag();return}if(!n.moved){this.nativeInput()?.nativeElement.focus({preventScroll:!0}),this.finishDrag(!n.checked);return}let o=this.previewDrag(n,t),a=pO(o,n.velocity.velocity(t.timeStamp),.14),r=n.checked?o>.58&&a>=.5:o>=.42||a>.5;this.finishDrag(r)}onTrackClick(t){!this.suppressTrackClick||t.detail===0||(t.preventDefault(),this.suppressTrackClick=!1)}previewDrag(t,e){let n=t.startPosition+(e.clientX-t.startX)/t.travel,o=Math.max(0,Math.min(1,n)),a=this.track()?.nativeElement;t.velocity.update(n,e.timeStamp),a?.style.setProperty(`--bx-toggle-preview`,String(o));let r=t.velocity.velocity(e.timeStamp),u=o===0||o===1?0:Math.max(-8,Math.min(8,r));return this.motion?.track([o],[u]),n}finishDrag(t){let e=this.drag,n=this.track()?.nativeElement;e&&(this.drag=void 0,this.suppressTrackClick=!0,e.cleanup(),n?.style.removeProperty(`--bx-toggle-preview`),(t===void 0||!e.moved)&&n?.removeAttribute(`data-bx-toggle-lifted`),t!==void 0&&t!==this.displayedChecked()&&(this.nativeInput()?.nativeElement.click(),e.moved||this.motion?.track([this.paintedPosition],[(Number(this.displayedChecked())-this.paintedPosition)*2])),this.motion?.retarget([this.displayedChecked()?1:0],this.bxA11yService.isReducedMotion()))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-slide-toggle`]],viewQuery:function(e,n){e&1&&Ak(n.nativeInput,tu,5)(n.thumb,nu,5)(n.track,iu,5),e&2&&Mb$1(3)},features:[vt$1],ngContentSelectors:au,decls:15,vars:40,consts:[[`nativeInput`,``],[`track`,``],[`thumb`,``],[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-inline-wrapper`],[`type`,`checkbox`,`role`,`switch`,1,`bx-visually-hidden`,3,`click`,`change`,`blur`,`id`,`disabled`,`required`,`checked`],[1,`bx-slide-toggle-track`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`lostpointercapture`,`click`],[`bxSurface`,``,`aria-hidden`,`true`,1,`bx-slide-toggle-rail`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceEmissionStrength`],[`bxSurface`,``,`bxSurfaceLocalRefraction`,``,`aria-hidden`,`true`,1,`bx-slide-toggle-thumb`,`bx-glass-lens`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[1,`bx-inline-label`],[`aria-hidden`,`true`,1,`bx-inline-required`]],template:function(e,n){e&1&&(xd$1(ou),hr$2(0,`bx-form-field`,3)(1,`label`,4)(2,`input`,5,0),xo$1(`click`,function(a){return n.onReadonlyClick(a)})(`change`,function(a){return n.onToggle(a)})(`blur`,function(){return n.onBlur()}),$r$1(),hr$2(4,`div`,6,1),xo$1(`pointerdown`,function(a){return n.onTrackPointerDown(a)})(`pointermove`,function(a){return n.onTrackPointerMove(a)})(`pointerup`,function(a){return n.onTrackPointerEnd(a,!1)})(`pointercancel`,function(a){return n.onTrackPointerEnd(a,!0)})(`lostpointercapture`,function(a){return n.onTrackPointerEnd(a,!0)})(`click`,function(a){return n.onTrackClick(a)}),Oa(6,`span`,7)(7,`div`,8,2),$r$1(),hr$2(9,`span`,9),yd$1(10),zA(11),Ra(12,lu,2,0,`span`,10),$r$1()(),yd$1(13,1,ru),yd$1(14,2,su),$r$1()),e&2&&(zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),cd$1(),zo$1(`id`,n.controlId())(`disabled`,n.disabled())(`required`,n.effectiveRequired())(`checked`,n.displayedChecked()),xr$1(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-readonly`,n.isReadonly())(`aria-checked`,n.displayedChecked()),cd$1(2),eo(`is-checked`,n.displayedChecked())(`is-invalid`,n.showError()),cd$1(2),zo$1(`bxSurfaceInteractive`,!n.disabled()&&!n.isReadonly())(`bxSurfaceEmission`,n.showError()?`var(--bx-text-danger)`:`var(--bx-accent)`)(`bxSurfaceEmissionStrength`,n.displayedChecked()?1.1:.35),cd$1(),zo$1(`bxSurfaceGlassiness`,n.showError()||n.disabled()||n.isReadonly()?`off`:`auto`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1),cd$1(4),Tb$1(``,n.resolvedLabel(),` `),cd$1(),Na(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?12:-1))},dependencies:[JD,he],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-field-support-padding: 0;
  display: block;
}
.bx-visually-hidden[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.bx-inline-wrapper[_ngcontent-%COMP%] {
  display: inline-flex;
  inline-size: var(--%NS%bx-toggle-inline-size, auto);
  align-items: center;
  justify-content: var(--%NS%bx-toggle-justify-content, start);
  gap: var(--%NS%bx-space-2, 0.5rem);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.bx-inline-wrapper.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-inline-wrapper.is-readonly[_ngcontent-%COMP%]:not(.is-disabled) {
  cursor: default;
}
.bx-inline-label[_ngcontent-%COMP%] {
  min-inline-size: 0;
  font-size: 0.875rem;
  color: var(--%NS%bx-text-primary);
  overflow-wrap: anywhere;
}
.bx-inline-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.bx-inline-tooltip-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: inline-flex;
  color: var(--%NS%bx-text-secondary);
  cursor: help;
  outline: none;
}
.bx-inline-tooltip-trigger[_ngcontent-%COMP%]:hover, 
.bx-inline-tooltip-trigger[_ngcontent-%COMP%]:focus-visible {
  color: var(--%NS%bx-text-accent);
}
.bx-inline-tooltip-trigger[_ngcontent-%COMP%]   bx-tooltip[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 8px;
}
.bx-slide-toggle-track[_ngcontent-%COMP%] {
  --%NS%bx-toggle-position: 0;
  --%NS%bx-toggle-travel: 18px;
  --%NS%bx-toggle-lift: clamp(0, max(var(--%NS%bx-toggle-grab, 0), var(--%NS%bx-toggle-motion, 0)), 1);
  --%NS%bx-toggle-selected: 0;
  --%NS%bx-toggle-tint: calc(var(--%NS%bx-toggle-preview, var(--%NS%bx-toggle-selected)) * 100%);
  position: relative;
  flex-shrink: 0;
  width: 42px;
  height: 24px;
  touch-action: pan-y pinch-zoom;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  transition: border-color 0.2s ease;
}
.bx-slide-toggle-track.is-checked[_ngcontent-%COMP%] {
  --%NS%bx-toggle-position: 1;
  --%NS%bx-toggle-selected: 1;
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-readonly)   input[_ngcontent-%COMP%]:focus-visible    ~ .bx-slide-toggle-track[_ngcontent-%COMP%], 
.bx-inline-wrapper.is-readonly.is-keyboard-focused[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus-visible    ~ .bx-slide-toggle-track[_ngcontent-%COMP%] {
  box-shadow: 0 0 0 3px var(--%NS%bx-accent-subtle);
}
.bx-slide-toggle-thumb[_ngcontent-%COMP%] {
  transition-property: scale;
  transition-duration: calc(0.14s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease-out;
  --%NS%bx-glass-surface: color-mix( in srgb, var(--%NS%bx-toggle-thumb-surface, var(--%NS%bx-text-secondary)) calc((1 - var(--%NS%bx-toggle-lift)) * 100%), color-mix(in srgb, var(--%NS%bx-accent) var(--%NS%bx-toggle-tint), white) );
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-toggle-thumb-surface, var(--%NS%bx-text-secondary));
  --%NS%bx-glass-edge: color-mix( in srgb, var(--%NS%bx-toggle-thumb-edge, color-mix(in srgb, var(--%NS%bx-text-primary) 18%, transparent)) calc((1 - var(--%NS%bx-toggle-lift)) * 100%), transparent );
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-opacity: calc(1 - var(--%NS%bx-toggle-lift) * 0.9);
  --%NS%bx-glass-rim-visibility: calc(var(--%NS%bx-toggle-lift) * 0.6);
  --%NS%bx-lens-rim-width: 0.8px;
  --%NS%bx-lens-rim-color: color-mix(in srgb, white 76%, color-mix(in srgb, var(--%NS%bx-accent) var(--%NS%bx-toggle-tint), var(--%NS%bx-bg-neutral)));
  --%NS%bx-refraction-depth-scale: 0.82;
  --%NS%bx-refraction-strength: var(--%NS%bx-toggle-refraction-strength, 0.58);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-toggle-refraction-dispersion, 0);
  --%NS%bx-refraction-magnification: var(--%NS%bx-toggle-magnification, 1.18);
  --%NS%bx-refraction-saturation: 1.35;
  --%NS%bx-refraction-material-opacity: 0;
  --%NS%bx-refraction-min-blur: 0px;
  --%NS%bx-refraction-contrast: 1;
  --%NS%bx-glass-blur: 0px;
  position: absolute;
  top: 3px;
  inset-inline-start: 3px;
  width: 18px;
  height: 18px;
  background: var(--%NS%bx-text-secondary);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  box-sizing: border-box;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  translate: calc(var(--%NS%bx-toggle-position, 0) * var(--%NS%bx-toggle-travel) * var(--%NS%bx-toggle-direction, 1));
  scale: calc(1 + var(--%NS%bx-toggle-lift) * 0.95);
  box-shadow: var(--%NS%bx-shadow-sm);
}
.bx-slide-toggle-track[_ngcontent-%COMP%]:dir(rtl) {
  --%NS%bx-toggle-direction: -1;
}
.bx-slide-toggle-thumb[data-bx-reduced-motion=true][_ngcontent-%COMP%] {
  scale: none;
  transition: none;
}
.bx-slide-toggle-rail[_ngcontent-%COMP%] {
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-surface: color-mix(in srgb, var(--%NS%bx-accent) var(--%NS%bx-toggle-tint), var(--%NS%bx-toggle-rail-neutral, var(--%NS%bx-bg-neutral)));
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-primary) 18%, transparent);
  --%NS%bx-glass-min-opacity: calc(0.65 + var(--%NS%bx-toggle-preview, var(--%NS%bx-toggle-selected)) * 0.35);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  box-sizing: border-box;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
}
.bx-slide-toggle-track.is-invalid[_ngcontent-%COMP%]    > .bx-slide-toggle-rail[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-danger-subtle);
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
  --%NS%bx-glass-text: var(--%NS%bx-text-danger);
}
.bx-inline-wrapper[_ngcontent-%COMP%]:not(.is-disabled, .is-readonly):hover   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%] {
  --%NS%bx-toggle-rail-neutral: var(--%NS%bx-bg-neutral-hover);
}
.bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%] {
  --%NS%bx-glass-rim-visibility: 0.25;
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--%NS%bx-color-accent-50) 6%, var(--%NS%bx-glass-surface)),
      var(--%NS%bx-glass-surface) 55%,
      color-mix(in srgb, var(--%NS%bx-border-strong) 6%, var(--%NS%bx-glass-surface))) !important;
  border-color: var(--%NS%bx-glass-edge);
}
.high-contrast[_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%], 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%], .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%] {
  background-image: none !important;
  border-color: var(--%NS%bx-glass-edge);
}
@media (forced-colors: active) {
  .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)    > .bx-slide-toggle-rail[_ngcontent-%COMP%] {
    background-image: none !important;
    border-color: ButtonText;
  }
}
.bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
  --%NS%bx-toggle-thumb-surface: var(--%NS%bx-color-neutral-200);
}
.high-contrast[_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%], 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%], .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
  background-image: none !important;
  border-color: var(--%NS%bx-glass-edge);
}
@media (forced-colors: active) {
  .bx-slide-toggle-track[_ngcontent-%COMP%]:not(.is-invalid)   .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
    background-image: none !important;
    border-color: ButtonText;
  }
}
.bx-slide-toggle-track[_ngcontent-%COMP%]    > .bx-slide-toggle-thumb[data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-color-neutral-200);
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-primary) 24%, transparent);
  --%NS%bx-glass-opacity: calc(0.78 - var(--%NS%bx-toggle-lift) * 0.34);
  --%NS%bx-glass-rim-visibility: calc(0.22 + var(--%NS%bx-toggle-lift) * 0.18);
  --%NS%bx-lens-rim-color: white;
  --%NS%bx-refraction-min-blur: 3px;
  --%NS%bx-refraction-saturation: 1.05;
  -webkit-backdrop-filter: var(--%NS%bx-refraction-backdrop);
  backdrop-filter: var(--%NS%bx-refraction-backdrop);
  border-color: var(--%NS%bx-glass-edge);
}
.bx-slide-toggle-track[_ngcontent-%COMP%]:not([data-bx-toggle-lifted])    > .bx-slide-toggle-thumb[data-bx-refraction][_ngcontent-%COMP%] {
  --%NS%bx-refraction-layer-visibility: hidden;
  background: var(--%NS%bx-glass-opaque-surface) !important;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.high-contrast[_nghost-%COMP%]   .bx-slide-toggle-track.is-checked[_ngcontent-%COMP%]   .bx-slide-toggle-thumb[_ngcontent-%COMP%], .high-contrast   [_nghost-%COMP%]   .bx-slide-toggle-track.is-checked[_ngcontent-%COMP%]   .bx-slide-toggle-thumb[_ngcontent-%COMP%], 
.bx-high-contrast-scope[_nghost-%COMP%]   .bx-slide-toggle-track.is-checked[_ngcontent-%COMP%]   .bx-slide-toggle-thumb[_ngcontent-%COMP%], .bx-high-contrast-scope   [_nghost-%COMP%]   .bx-slide-toggle-track.is-checked[_ngcontent-%COMP%]   .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-on-accent);
}
@media (forced-colors: active) {
  .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
    background: ButtonText !important;
  }
  .is-checked[_ngcontent-%COMP%]   .bx-slide-toggle-thumb[_ngcontent-%COMP%] {
    background: Highlight !important;
  }
}
.bx-field-tooltip-trigger[_ngcontent-%COMP%], 
.bx-inline-tooltip-trigger[_ngcontent-%COMP%] {
  border: 0;
  padding: 0.25rem;
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  cursor: help;
}
.bx-inline-wrapper.label-before[_ngcontent-%COMP%]   .bx-inline-label[_ngcontent-%COMP%] {
  order: -1;
}`]})};var Ri=class i{elementRef=h(Ce);bxA11yService=h(Uo$1);glassiness=re();discrete=re(!1);displayWith=re(String);showTickMarks=re(!1);shell;valueLabel;tickMarks;tickList;thumb;motion;opticSurface;releaseGesture;pressed=!1;lastPosition=0;lastInputTime=0;trackWidth=0;thumbWidth=0;pointerId=null;constructor(){h(bi$1),$e$1(()=>{let n=this.bxA11yService.isReducedMotion(),o=this.glassiness()??`auto`;this.opticSurface?.update({glassiness:o,quality:`auto`,localRefraction:!0,interactive:!1,emission:!1,reducedMotion:n}),n&&this.motion?.retarget([0,0],!0)}),vM(()=>this.sync());let t=h(ce),e=h(ge);Jt(()=>{let n=this.elementRef.nativeElement,o=n.ownerDocument.createElement(`span`);o.className=`bx-slider-shell`;let a=n.ownerDocument.createElement(`span`);a.className=`bx-slider-thumb`,a.setAttribute(`aria-hidden`,`true`);let r=n.ownerDocument.createElement(`span`);r.className=`bx-slider-lens`,a.append(r);let u=n.ownerDocument.createElement(`span`);u.className=`bx-slider-optic`,u.hidden=!0,a.append(u),n.before(o),o.append(n,a),this.shell=o,this.thumb=a,this.motion=es$1([0,0],([k,z])=>{let X=this.bxA11yService.isReducedMotion(),me=k<.01;u.hidden!==me&&(u.hidden=me),Jn(a,{"--bx-slider-pressure":String(X?0:k),"--bx-slider-stretch":String(X?0:Math.max(0,z))})},wo$1.elastic);let m=k=>{k?.type===`visibilitychange`&&!n.ownerDocument.hidden||k&&`pointerId`in k&&k.pointerId!==this.pointerId||(this.pressed=!1,this.pointerId=null,this.motion?.retarget([0,0],this.bxA11yService.isReducedMotion()),n.ownerDocument.defaultView?.removeEventListener(`pointerup`,m,!0),n.ownerDocument.defaultView?.removeEventListener(`pointercancel`,m,!0),n.ownerDocument.defaultView?.removeEventListener(`blur`,m),n.ownerDocument.removeEventListener(`visibilitychange`,m),this.releaseGesture=void 0)},f=k=>{!k.isPrimary||k.button!==0||n.disabled||n.hasAttribute(`readonly`)||n.getAttribute(`aria-readonly`)===`true`||(this.opticSurface??=t.runOutsideAngular(()=>Qn(u,{glassiness:this.glassiness()??`auto`,quality:`auto`,localRefraction:!0,interactive:!1,emission:!1,reducedMotion:this.bxA11yService.isReducedMotion()})),this.pressed=!0,this.pointerId=k.pointerId,this.lastInputTime=0,this.motion?.retarget([1,0],this.bxA11yService.isReducedMotion()),n.ownerDocument.defaultView?.addEventListener(`pointerup`,m,!0),n.ownerDocument.defaultView?.addEventListener(`pointercancel`,m,!0),n.ownerDocument.defaultView?.addEventListener(`blur`,m),n.ownerDocument.addEventListener(`visibilitychange`,m),this.releaseGesture=m)};n.addEventListener(`pointerdown`,f),n.addEventListener(`blur`,m);let P=n.ownerDocument.createElement(`span`);P.className=`bx-slider-value-label`,P.setAttribute(`aria-hidden`,`true`),o.append(P),this.valueLabel=P;let O=n.ownerDocument.createElement(`datalist`);O.id=`bx-slider-ticks-${n.id||Math.random().toString(36).slice(2)}`,o.append(O),this.tickList=O;let R=n.ownerDocument.createElement(`span`);R.className=`bx-slider-ticks`,R.setAttribute(`aria-hidden`,`true`),o.append(R),this.tickMarks=R,this.sync();let F=()=>{this.trackWidth=n.offsetWidth,this.thumbWidth=a.offsetWidth;let k=n.offsetTop+n.offsetHeight/2,z=n.offsetLeft;o.style.setProperty(`--bx-slider-center-y`,`${k}px`),o.style.setProperty(`--bx-slider-track-start`,`${z}px`),o.style.setProperty(`--bx-slider-track-width`,`${this.trackWidth}px`),Xn(a),this.sync()},K=new ResizeObserver(F);t.runOutsideAngular(()=>{K.observe(n),K.observe(o),K.observe(a),F()});let te=t.runOutsideAngular(()=>aO(a,k=>{let z=k.reflectionStrength>k.strength,X=z?k.reflectionStrength:k.strength;X<=.04?(a.style.removeProperty(`--bx-slider-light-color`),a.style.removeProperty(`--bx-slider-light-strength`)):(a.style.setProperty(`--bx-slider-light-color`,z?k.reflection:k.color),a.style.setProperty(`--bx-slider-light-strength`,String(X))),a.style.setProperty(`--bx-slider-light-x`,`${z?k.reflectionX:k.x}%`),a.style.setProperty(`--bx-slider-light-y`,`${z?k.reflectionY:k.y}%`),Jn(o,{"--bx-slider-light-color":z?k.reflection:k.color,"--bx-slider-light-strength":String(Math.max(.04,X))})},n));e.onDestroy(()=>{K.disconnect(),te(),m(),n.removeEventListener(`pointerdown`,f),n.removeEventListener(`blur`,m),this.motion?.destroy(),this.opticSurface?.destroy(),this.opticSurface=void 0,n.parentNode===o?o.replaceWith(n):o.remove(),this.shell=this.thumb=void 0})})}onInput(t){let e=this.elementRef.nativeElement,n=(e.max===``?100:Number(e.max))-(e.min===``?0:Number(e.min)),o=n>0?e.valueAsNumber/n:0,a=Math.max(.008,(t.timeStamp-this.lastInputTime)/1e3),r=this.pressed&&this.lastInputTime>0?Math.min(.065,Math.abs(o-this.lastPosition)/a*.015):0;this.lastPosition=o,this.lastInputTime=t.timeStamp,this.motion?.retarget([this.pressed?1:0,r],this.bxA11yService.isReducedMotion()),this.sync()}sync(){let t=this.elementRef.nativeElement;(t.disabled||t.hasAttribute(`readonly`)||t.getAttribute(`aria-readonly`)===`true`)&&this.releaseGesture?.();let e=t.min===``?0:Number(t.min),n=t.max===``?100:Number(t.max),o=n>e?Math.max(0,Math.min(100,(t.valueAsNumber-e)/(n-e)*100)):0;if(this.shell&&this.thumbWidth>0&&this.trackWidth>0){let r=t.hasAttribute(`aria-valuemax`)?Number(t.getAttribute(`aria-valuemax`)):t.hasAttribute(`aria-valuemin`)?Number(t.getAttribute(`aria-valuemin`)):null;if(r!==null&&Number.isFinite(r)&&n>e){let u=Math.abs(r-t.valueAsNumber)/(n-e)*(this.trackWidth-this.thumbWidth),m=String(Math.max(0,Math.min(.45,u*2/this.thumbWidth-2)));this.shell.style.getPropertyValue(`--bx-slider-neighbor-limit`)!==m&&Jn(this.shell,{"--bx-slider-neighbor-limit":m})}}if(this.valueLabel){let r=!this.discrete(),u=this.displayWith()(t.valueAsNumber);this.valueLabel.hidden!==r&&(this.valueLabel.hidden=r),this.valueLabel.textContent!==u&&(this.valueLabel.textContent=u)}if(this.tickList){let r=Math.min(1e3,Math.floor((n-e)/(Number(t.step)||1))),u=`${e}:${n}:${t.step}:${this.showTickMarks()}`;if(this.tickList.dataset.range!==u&&(this.tickList.replaceChildren(),this.tickMarks?.replaceChildren(),this.tickList.dataset.range=u,this.showTickMarks()&&r>0))for(let f=0;f<=r;f++){let P=t.ownerDocument.createElement(`option`);P.value=String(e+f*(Number(t.step)||1)),this.tickList.append(P);let O=t.ownerDocument.createElement(`span`);O.className=`bx-slider-tick`,O.style.setProperty(`--bx-slider-tick-position`,String(f/r)),this.tickMarks?.append(O)}let m=t.getAttribute(`list`);this.showTickMarks()?m!==this.tickList.id&&t.setAttribute(`list`,this.tickList.id):m===this.tickList.id&&t.removeAttribute(`list`)}let a=`${Number.isFinite(o)?o:0}%`;if(t.style.getPropertyValue(`--bx-slider-progress`)!==a&&Jn(t,{"--bx-slider-progress":a}),this.shell){let r=String((Number.isFinite(o)?o:0)/100);this.shell.style.getPropertyValue(`--bx-slider-position`)!==r&&(Jn(this.shell,{"--bx-slider-position":r}),this.thumb&&Xn(this.thumb))}}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[`input`,`type`,`range`,`bxSlider`,``]],hostAttrs:[1,`bx-slider`],hostBindings:function(e,n){e&1&&xo$1(`input`,function(a){return n.onInput(a)})},inputs:{glassiness:[1,`glassiness`],discrete:[1,`discrete`],displayWith:[1,`displayWith`],showTickMarks:[1,`showTickMarks`]}})};var du=[`*`,[[`bx-error`]],[[`bx-hint`]]];var cu=[`*`,`bx-error`,`bx-hint`];var uu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var pu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var ss=class i extends Pe{groupName=B$1(()=>this.name()||this.controlId());focus(t){let e=this.nativeElement.querySelector(`input:checked:not(:disabled)`);e?e.focus(t):super.focus(t)}select(t){this.updateValue(t)}markTouched(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-radio-group`]],features:[to([{provide:Mi,useExisting:jt(()=>i)}]),vt$1],ngContentSelectors:cu,decls:5,vars:15,consts:[[3,`control`,`label`,`hint`,`hintEnd`,`tooltip`,`hideRequiredMarker`,`subscriptSizing`,`forId`],[`role`,`radiogroup`,3,`id`]],template:function(e,n){e&1&&(xd$1(du),hr$2(0,`bx-form-field`,0)(1,`div`,1),yd$1(2),$r$1(),yd$1(3,1,uu),yd$1(4,2,pu),$r$1()),e&2&&(zo$1(`control`,n.fieldControl)(`label`,n.label())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),zo$1(`id`,n.controlId()),xr$1(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.effectiveRequired())(`aria-readonly`,n.isReadonly()))},dependencies:[he],styles:[`
[_nghost-%COMP%] {
  display: block;
}
[role=radiogroup][_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-radio-group-gap, 0.5rem);
  --%NS%bx-field-subscript-height: 0;
}`]})};var Li=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxPrefix`,``]],hostAttrs:[1,`bx-field-prefix`]})};var ls=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxSuffix`,``]],hostAttrs:[1,`bx-field-suffix`]})};function ds(i){let t=Number(i);return Number.isFinite(t)?Math.max(2,Math.floor(t)):2}var bu=[`summaryOverflow`];var mu=[[[``,`bxIconStart`,``],[``,`bxPrefix`,``]],[[``,`bxSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var gu=[`[bxIconStart], [bxPrefix]`,`[bxSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var hu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var fu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var cs=()=>[];var Xo=(i,t,e)=>({$implicit:i,selected:t,index:e});var ps=(i,t)=>t.value;function xu(i,t){i&1&&(hr$2(0,`span`,22),zA(1,`*`),$r$1())}function vu(i,t){if(i&1&&(hr$2(0,`span`,12)(1,`span`,21,3),zA(3),$r$1(),Ra(4,xu,2,0,`span`,22),$r$1()),i&2){let e=qo$1();cd$1(),zo$1(`bxTruncate`,!0),cd$1(2),qk(e.resolvedLabel()),cd$1(),Na(e.required()&&!e.resolvedHideRequiredMarker()?4:-1)}}function yu(i,t){if(i&1&&ti(0,14),i&2){let e=qo$1();zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.triggerContext())}}function Su(i,t){if(i&1&&Oa(0,`bx-tag`,23),i&2){let e=qo$1(2);zo$1(`text`,e.allSelectedText())(`config`,e.tagConfig())(`focusable`,!1)(`tooltipOnTruncate`,!1)}}function _u(i,t){if(i&1&&Oa(0,`bx-tag`,24),i&2){let e=t.$implicit,n=qo$1(3);zo$1(`text`,e.label)(`config`,n.selectionTagConfig(e))(`disabled`,n.disabled()||!!e.disabled)(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function Cu(i,t){if(i&1&&Oa(0,`bx-tag`,25),i&2){let e=qo$1(3);zo$1(`text`,e.overflowTagLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowTagTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function Mu(i,t){if(i&1&&(Eb$1(0,_u,1,5,`bx-tag`,24,ps),Ra(2,Cu,1,5,`bx-tag`,25)),i&2){let e=qo$1(2);Cb$1(e.visibleTags()),cd$1(2),Na(e.selectedOptions().length>e.visibleTagCount()?2:-1)}}function Nu(i,t){if(i&1&&(hr$2(0,`span`,15),Ra(1,Su,1,4,`bx-tag`,23)(2,Mu,3,1),$r$1()),i&2){let e=qo$1();cd$1(),Na(e.selectAll()&&e.allSelectedText()?1:2)}}function wu(i,t){if(i&1&&zA(0),i&2){let e=qo$1();Tb$1(` `,e.displayedSelection()||(e.isFloating()||!e.label()?e.resolvedPlaceholder():``),` `)}}function Tu(i,t){i&1&&Oa(0,`bx-loading-spinner`,26),i&2&&zo$1(`size`,16)(`decorative`,!0)}function Pu(i,t){i&1&&Oa(0,`bx-icon`,27)}function Ou(i,t){if(i&1&&Ra(0,Tu,1,2,`bx-loading-spinner`,26)(1,Pu,1,0,`bx-icon`,27),i&2){let e=t.$implicit;Na(e?0:1)}}function Iu(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,28),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clearSelection())}),Oa(1,`bx-icon`,29),$r$1()}if(i&2){let e=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,e.disabled())(`bxTooltip`,e.resolvedClearTooltip()),xr$1(`aria-label`,e.resolvedClearLabel())}}function ku(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,32)(1,`bx-search-input`,38,6),xo$1(`search`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onSearchChange(o))})(`keydown.enter`,function(o){return o.preventDefault()}),$r$1()()}if(i&2){let e=qo$1(3);cd$1(),zo$1(`value`,e.searchValue())(`compact`,!0)(`placeholder`,e.resolvedSearchPlaceholder())(`ariaLabel`,e.resolvedSearchPlaceholder())}}function Du(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,39),xo$1(`click`,function(){hl$1(e);let o=qo$1(3);return gl$1(o.toggleSelectAll())}),Oa(1,`bx-checkbox-indicator`,40),zA(2),$r$1()}if(i&2){let e=qo$1(3);zo$1(`disabled`,e.disabled()||e.isReadonly()),xr$1(`aria-checked`,e.selectAllChecked()?`true`:e.someSelected()?`mixed`:`false`),cd$1(),zo$1(`checked`,e.selectAllChecked())(`indeterminate`,!e.selectAllChecked()&&e.someSelected())(`disabled`,e.disabled()),cd$1(),Tb$1(` `,e.resolvedSelectAllLabel(),` `)}}function Eu(i,t){if(i&1&&(hr$2(0,`div`,41)(1,`span`),zA(2),$r$1()()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);zo$1(`id`,a.controlId()+`-group-`+o),xr$1(`role`,a.hasOptionActions()?`row`:null),cd$1(),xr$1(`role`,a.hasOptionActions()?`columnheader`:null),cd$1(),qk(n.resolvedGroup)}}function Ru(i,t){if(i&1&&(hr$2(0,`span`,46),ti(1,14),$r$1()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);cd$1(),zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Xo,n,a.isSelected(n.value),o))}}function Lu(i,t){if(i&1&&Oa(0,`bx-icon`,47),i&2){let e=qo$1().$implicit;zo$1(`name`,e.icon)}}function Au(i,t){if(i&1&&ti(0,14),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Xo,n,a.isSelected(n.value),o))}}function Fu(i,t){if(i&1&&zA(0),i&2){let e=qo$1().$implicit;Tb$1(` `,e.resolvedStr,` `)}}function Vu(i,t){if(i&1&&(hr$2(0,`span`,49),ti(1,14),$r$1()),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);cd$1(),zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,rR(2,Xo,n,a.isSelected(n.value),o))}}function zu(i,t){if(i&1&&Oa(0,`bx-icon`,50),i&2){let e=qo$1().$implicit;zo$1(`name`,e.endIcon)}}function Bu(i,t){if(i&1){let e=Ib$1();Ra(0,Eu,3,4,`div`,41),hr$2(1,`div`,42)(2,`button`,43),xo$1(`click`,function(){let o=hl$1(e).$implicit,a=qo$1(3);return gl$1(a.selectOption(o))}),hr$2(3,`span`,44),Oa(4,`bx-checkbox-indicator`,45),Ra(5,Ru,2,6,`span`,46)(6,Lu,1,1,`bx-icon`,47),hr$2(7,`span`,48,7),Ra(9,Au,1,6,`ng-container`,14)(10,Fu,1,1),$r$1(),Ra(11,Vu,2,6,`span`,49)(12,zu,1,1,`bx-icon`,50),$r$1()()()}if(i&2){let e,n,o,a=t.$implicit,r=t.$index,u=gA(8),m=qo$1(3);Na(a.resolvedGroup&&(r===0||m.filteredOptions()[r-1].resolvedGroup!==a.resolvedGroup)?0:-1),cd$1(),eo(`has-swipe-menu`,a.swipeMenuLabel&&(a.leftSwipeActions?.length||a.rightSwipeActions?.length)),zo$1(`leftSwipeActions`,a.leftSwipeActions??tR(19,cs))(`rightSwipeActions`,a.rightSwipeActions??tR(20,cs))(`swipeMenuLabel`,a.swipeMenuLabel)(`swipeFullAction`,a.swipeFullAction??!0)(`swipeDisabled`,m.disabled()||m.isReadonly()||!!a.disabled||!!a.groupDisabled),xr$1(`role`,m.hasOptionActions()?`row`:`none`),cd$1(),zo$1(`bxTooltip`,m.resolvedTooltipOnTruncate()&&u.truncated()?a.resolvedStr:``)(`disabled`,a.disabled||a.groupDisabled||!1),xr$1(`role`,m.hasOptionActions()?`gridcell`:`option`)(`aria-selected`,m.isSelected(a.value)),cd$1(2),zo$1(`checked`,m.isSelected(a.value))(`disabled`,m.disabled()||!!a.disabled||!!a.groupDisabled),cd$1(),Na((e=a.startTemplate??m.optionStartTemplate())?5:a.icon?6:-1,e),cd$1(2),zo$1(`bxTruncate`,!m.optionTemplate()),cd$1(2),Na((n=m.optionTemplate())?9:10,n),cd$1(2),Na((o=a.endTemplate??m.optionEndTemplate())?11:a.endIcon?12:-1,o)}}function Hu(i,t){if(i&1&&(hr$2(0,`div`,51),zA(1),$r$1()),i&2){let e=qo$1(4);cd$1(),qk(e.resolvedEmptyMessage())}}function ju(i,t){if(i&1&&Ra(0,Hu,2,1,`div`,51),i&2){let e=qo$1(3);Na(e.loading()?-1:0)}}function Wu(i,t){if(i&1&&(hr$2(0,`span`),zA(1),$r$1()),i&2){let e=qo$1(4);cd$1(),qk(e.resolvedLoadingLabel())}}function qu(i,t){i&1&&Oa(0,`bx-loading-spinner`,26),i&2&&zo$1(`size`,20)(`decorative`,!0)}function $u(i,t){if(i&1&&(hr$2(0,`div`,36),Ra(1,Wu,2,1,`span`)(2,qu,1,2,`bx-loading-spinner`,26),$r$1()),i&2){let e=qo$1(3);xr$1(`aria-label`,e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel()),cd$1(),Na(e.resolvedLoadingLabel()?1:2)}}function Uu(i,t){if(i&1&&(hr$2(0,`div`,37),Oa(1,`bx-loading-indicator`,52),$r$1()),i&2){let e=qo$1(3);cd$1(),zo$1(`size`,16)(`label`,e.loadingLabel()??e.loadingAriaLabel())}}function Gu(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,31),xo$1(`keydown`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onPanelKey(o))}),Ra(1,ku,3,4,`div`,32),Ra(2,Du,3,6,`button`,33),hr$2(3,`div`,34,5),xo$1(`loadMore`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.requestMore(o))}),hr$2(5,`div`,35),Eb$1(6,Bu,13,21,null,null,ps,!1,ju,1,1),$r$1(),Ra(9,$u,3,2,`div`,36)(10,Uu,2,2,`div`,37),$r$1()()}if(i&2){let e=gA(4),n=qo$1(2);RA(n.panelClass()),zo$1(`bxSurfaceInteractive`,!1),cd$1(),Na(n.isSearchable()?1:-1),cd$1(),Na(n.showSelectAll()?2:-1),cd$1(),zo$1(`loadMoreHasMore`,n.hasMore())(`loadMoreSuppressed`,n.isSearching())(`loadMoreLoading`,n.loading())(`loadMoreDisabled`,n.disabled()||n.isReadonly())(`loadMoreError`,n.loadError())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.options()),cd$1(2),zo$1(`hidden`,n.isSearching())(`id`,n.controlId()+`-options`),xr$1(`role`,n.hasOptionActions()?`grid`:`listbox`)(`aria-multiselectable`,!0)(`aria-label`,n.ariaLabel()||n.resolvedLabel()),cd$1(),Cb$1(n.filteredOptions()),cd$1(3),Na(n.isSearching()?9:n.loading()&&!e.actionVisible()?10:-1)}}function Ku(i,t){if(i&1){let e=Ib$1();fd$1(0,Gu,11,20,`ng-template`,30,4,uR),xo$1(`overlayOutsideClick`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onOutsideClick(o))})(`attach`,function(){hl$1(e);let o=gA(1),a=qo$1();return gl$1(a.onPanelAttach(o))})(`detach`,function(){hl$1(e);let o=qo$1();return gl$1(o.onPanelDetach())})(`positionChange`,function(){hl$1(e);let o=qo$1();return gl$1(o.refreshPanel())})}if(i&2){let e=qo$1(),n=gA(3);zo$1(`cdkConnectedOverlayOrigin`,n)(`cdkConnectedOverlayOpen`,!0)(`cdkConnectedOverlayPositions`,e.overlayPositions)(`cdkConnectedOverlayHasBackdrop`,!1)(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayViewportMargin`,8)(`cdkConnectedOverlayScrollStrategy`,e.panelScrollStrategy)(`cdkConnectedOverlayUsePopover`,e.overlayPopoverLocation(n.elementRef.nativeElement))(`cdkConnectedOverlayWidth`,e.panelInlineSize(n.elementRef.nativeElement.offsetWidth))}}var us=class i extends fn{labelsAdapter=h(yD,{optional:!0});summaryOverflow=Yq(`summaryOverflow`);hasSelection=B$1(()=>!!this.internalValue()?.length||this.selectAll());resolvedSelectAllLabel=B$1(()=>zee(this.selectAllLabel(),this.labelsAdapter));selectableOptions=B$1(()=>this.filteredOptions().filter(t=>!t.disabled&&!t.groupDisabled));allLoadedSelected=B$1(()=>{let t=this.selectableOptions();return t.length>0&&t.every(e=>this.isSelected(e.value))});selectAllChecked=B$1(()=>this.selectAll()||this.allLoadedSelected());someSelected=B$1(()=>this.selectableOptions().some(t=>this.isSelected(t.value)));usesSummary=B$1(()=>{let t=this.internalValue()?.length??0;return this.selectionDisplay()===`tags`&&this.selectedOptions().length>this.visibleTagCount()||!!(this.selectAll()&&this.allSelectedText())||t>this.summaryThreshold()||t>=2&&(this.summaryOverflow()?.truncated()??!1)});displayedSelection=B$1(()=>{if(this.selectAll()&&this.allSelectedText())return zee(this.allSelectedText(),this.labelsAdapter);if(!this.usesSummary())return this.selectedOptionLabel();let t=this.internalValue()?.length??0;return zee(this.selectedCountText(),this.labelsAdapter,{count:t}).replaceAll(`{count}`,String(t))});resolvedAllSelectedTooltip=B$1(()=>{let t=this.allSelectedTooltip();return t===!1?``:t===void 0?this.resolvedTooltipOnTruncate()?this.selectedOptionLabel():``:zee(t,this.labelsAdapter)});selectionTooltip=B$1(()=>this.isOpen()?``:this.selectAll()?this.resolvedAllSelectedTooltip():this.resolvedTooltipOnTruncate()?this.selectionDisplay()===`tags`||this.usesSummary()?this.selectedOptionLabel():this.truncatedSelectionTooltip():``);borderConfig=re(void 0);allSelectedTooltip=re(void 0);allSelectedText=re(void 0);selectedCountText=re(`{count} selected`);summaryThreshold=re(2,{transform:ds});showSelectAll=re(!0);selectAllLabel=re(`Select all`);selectionScope=re(void 0);selectAll=Wq(!1);selectionChange=vw();selectAllIntentChange=vw();scope;constructor(){super(),$e$1(()=>{let t=this.selectionScope()??this.searchTerm(),e=this.filteredOptions(),n=this.selectAll(),o=fe(this.internalValue)??[];if(this.scope!==void 0&&t!==this.scope&&n)this.selectAll.set(!1),this.emitIntent(!1,`scope-change`,t);else if(n&&!this.disabled()&&!this.isReadonly()){let a=e.filter(r=>!r.disabled&&!r.groupDisabled&&!o.some(u=>this.compareWith()(u,r.value))).map(r=>r.value);if(a.length){let r=[...o,...a];this.updateValue(r),this.selectionChange.emit({value:r,source:`page`})}}this.scope=t})}clearSelection(){if(this.disabled()||this.isReadonly())return;let t=this.selectAll();this.selectAll.set(!1),this.clearSelectedValue([]),this.selectionChange.emit({value:[],source:`clear`}),t&&this.emitIntent(!1,`clear`)}isSelected(t){return(this.internalValue()??[]).some(e=>this.compareWith()(e,t))}toggleSelectAll(){if(this.disabled()||this.isReadonly())return;let t=!this.selectAllChecked(),e=this.selectableOptions(),n=this.internalValue()??[],o=t?[...n,...e.filter(a=>!this.isSelected(a.value)).map(a=>a.value)]:n.filter(a=>!e.some(r=>this.compareWith()(a,r.value)));this.selectAll.set(t),this.updateValue(o),this.selectionChange.emit({value:o,source:`select-all`}),this.emitIntent(t,`toggle`)}reset(){super.reset(),this.selectAll()&&(this.selectAll.set(!1),this.emitIntent(!1,`reset`))}selectOption(t){if(t.disabled||t.groupDisabled||this.disabled()||this.isReadonly())return;let e=this.isSelected(t.value),n=e?(this.internalValue()??[]).filter(o=>!this.compareWith()(o,t.value)):[...this.internalValue()??[],t.value];this.updateValue(n),this.selectionChange.emit({value:n,source:`user`}),e&&this.selectAll()&&(this.selectAll.set(!1),this.emitIntent(!1,`item-deselected`))}emitIntent(t,e,n=this.selectionScope()??this.searchTerm()){this.selectAllIntentChange.emit({selected:t,scope:n,values:this.internalValue()??[],reason:e})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-multi-select`]],viewQuery:function(e,n){e&1&&Ak(n.summaryOverflow,bu,5),e&2&&Mb$1()},inputs:{borderConfig:[1,`borderConfig`],allSelectedTooltip:[1,`allSelectedTooltip`],allSelectedText:[1,`allSelectedText`],selectedCountText:[1,`selectedCountText`],summaryThreshold:[1,`summaryThreshold`],showSelectAll:[1,`showSelectAll`],selectAllLabel:[1,`selectAllLabel`],selectionScope:[1,`selectionScope`],selectAll:[1,`selectAll`]},outputs:{selectAll:`selectAllChange`,selectionChange:`selectionChange`,selectAllIntentChange:`selectAllIntentChange`},features:[vt$1],ngContentSelectors:gu,decls:23,vars:51,consts:[[`origin`,`cdkOverlayOrigin`],[`valueOverflow`,`bxTruncate`],[`summaryOverflow`,`bxTruncate`],[`labelOverflow`,`bxTruncate`],[`panelOverlay`,`cdkConnectedOverlay`],[`pagination`,`bxLoadMore`],[`searchInput`,``],[`optionText`,`bxTruncate`],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-select-control`],[`type`,`button`,`role`,`combobox`,`cdkOverlayOrigin`,``,`bxSurface`,``,1,`bx-select-trigger`,3,`click`,`keydown`,`blur`,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`,`bxTooltipHover`,`bxTooltipTouch`,`id`,`disabled`],[1,`bx-select-container`],[1,`bx-floating-label`],[1,`bx-select-value`,3,`bxTruncate`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`bx-selected-tags`],[`bxTruncate`,``,`aria-hidden`,`true`,1,`bx-select-measure`],[`aria-hidden`,`true`,1,`bx-select-caret`],[3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`cdkConnectedOverlay`,``,3,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[3,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-field-required`],[`tooltip`,``,3,`text`,`config`,`focusable`,`tooltipOnTruncate`],[3,`text`,`config`,`disabled`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`attach`,`detach`,`positionChange`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`tabindex`,`-1`,1,`bx-select-panel`,3,`keydown`,`bxSurfaceInteractive`],[1,`bx-select-search-container`],[`type`,`button`,`role`,`checkbox`,1,`bx-select-all`,3,`disabled`],[`bxLoadMore`,``,1,`bx-select-menu-container`,3,`loadMore`,`loadMoreHasMore`,`loadMoreSuppressed`,`loadMoreLoading`,`loadMoreDisabled`,`loadMoreError`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[3,`hidden`,`id`],[`role`,`status`,1,`bx-select-search-state`],[1,`bx-select-loading`],[3,`search`,`keydown.enter`,`value`,`compact`,`placeholder`,`ariaLabel`],[`type`,`button`,`role`,`checkbox`,1,`bx-select-all`,3,`click`,`disabled`],[3,`checked`,`indeterminate`,`disabled`],[1,`bx-select-group`,3,`id`],[`bxSwipeActions`,``,1,`bx-select-option-row`,3,`leftSwipeActions`,`rightSwipeActions`,`swipeMenuLabel`,`swipeFullAction`,`swipeDisabled`],[`type`,`button`,`tabindex`,`-1`,`bxTooltipTouch`,`longpress`,1,`bx-select-option`,3,`click`,`bxTooltip`,`disabled`],[`bxSwipeContent`,``,1,`bx-select-item-inner`],[3,`checked`,`disabled`],[1,`bx-select-adornment`],[`size`,`16`,3,`name`],[1,`bx-select-option-label`,3,`bxTruncate`],[1,`bx-select-adornment`,`bx-select-adornment-end`],[`size`,`16`,1,`bx-select-adornment-end`,3,`name`],[`role`,`status`,1,`bx-select-empty`],[3,`size`,`label`]],template:function(e,n){if(e&1&&(xd$1(mu),hr$2(0,`bx-form-field`,8)(1,`div`,9)(2,`button`,10,0),xo$1(`click`,function(){return n.toggleOpen()})(`keydown`,function(a){return n.onTriggerKey(a)})(`blur`,function(){return n.onTriggerBlur()}),yd$1(4),hr$2(5,`div`,11),Ra(6,vu,5,3,`span`,12),hr$2(7,`span`,13,1),Ra(9,yu,1,2,`ng-container`,14)(10,Nu,3,1,`span`,15)(11,wu,1,1),$r$1(),hr$2(12,`span`,16,2),zA(14),$r$1()(),yd$1(15,1),hr$2(16,`span`,17)(17,`bx-visual-transition`,18),fd$1(18,Ou,2,1,`ng-template`),$r$1()()(),Ra(19,Iu,2,4,`button`,19),$r$1(),Ra(20,Ku,2,9,null,20),yd$1(21,2,hu),yd$1(22,3,fu),$r$1()),e&2){let o;zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`has-clear`,n.showClear()),cd$1(),eo(`has-label`,!!n.label())(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),zo$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,n.selectionTooltip())(`bxTooltipHover`,n.selectionDisplay()!==`tags`||n.selectAll()&&!!n.allSelectedText())(`bxTooltipTouch`,n.selectionDisplay()===`tags`&&!(n.selectAll()&&n.allSelectedText())?`none`:`longpress`)(`id`,n.controlId())(`disabled`,n.disabled()),xr$1(`aria-haspopup`,n.hasOptionActions()?`grid`:`listbox`)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.required())(`aria-readonly`,n.isReadonly())(`aria-busy`,n.loading()||n.pending()||n.isSearching())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isPanelAttached()?n.controlId()+`-options`:null),cd$1(4),Na(n.label()?6:-1),cd$1(),eo(`is-placeholder`,!n.selectedOptionLabel()),zo$1(`bxTruncate`,!(n.selectionDisplay()===`tags`&&n.selectedOptions().length)&&!n.triggerTemplate()),cd$1(2),Na((o=n.triggerTemplate())?9:n.selectionDisplay()===`tags`&&n.selectedOptions().length?10:11,o),cd$1(5),qk(n.selectedOptionLabel()),cd$1(3),zo$1(`value`,n.loading()||n.pending()||n.isSearching()),cd$1(2),Na(n.showClear()?19:-1),cd$1(),Na(n.isPanelAttached()?20:-1)}},dependencies:[CD,Ve,Ju$1,JD,GN,$N,gh,he,we,ln,r_,hn,at,Tt,Ua,vr$1,$t,Wt,xt,pl$1],styles:[`
.bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-select-trigger.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-select-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-select-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-select-value.is-placeholder[_ngcontent-%COMP%] {
    transition: none;
  }
}
[_nghost-%COMP%] {
  display: block;
  width: 100%;
}
.bx-select-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-block-size: 3.85rem;
  box-sizing: border-box;
  background-color: var(--%NS%bx-bg-neutral);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  border: none;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  padding: 0;
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  outline: none;
}
.bx-select-trigger[_ngcontent-%COMP%]:hover:not(:disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-select-trigger[_ngcontent-%COMP%]:disabled {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
  cursor: not-allowed;
}
.bx-select-trigger.is-readonly[_ngcontent-%COMP%] {
  cursor: default;
}
.bx-select-trigger[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  transform-origin: center;
  z-index: 2;
}
.bx-select-trigger.is-open[_ngcontent-%COMP%]::after, 
.bx-select-trigger[_ngcontent-%COMP%]:focus-visible:not(:disabled)::after {
  transform: scaleX(1);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-select-container[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bx-select-value[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 3.85rem;
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: var(--%NS%bx-text-heading);
  line-height: 1.4;
  z-index: 1;
}
.bx-select-value.is-placeholder[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.bx-floating-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: baseline;
  position: absolute;
  left: var(--%NS%bx-space-3, 0.75rem);
  right: 0;
  min-inline-size: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  pointer-events: none;
  z-index: 2;
  transition:
    top 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-select-trigger.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-select-trigger.is-floating.is-open[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-select-trigger.is-floating[_ngcontent-%COMP%]:focus-visible:not(.is-readonly)   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-select-trigger.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger) !important;
}
.bx-field-required[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  margin-left: 0.125rem;
}
.bx-select-caret[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-space-4, 1rem);
  block-size: var(--%NS%bx-space-4, 1rem);
  margin-inline-start: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
  transition: transform 0.2s ease;
  transform-origin: center;
}
.is-open[_ngcontent-%COMP%]   .bx-select-caret[_ngcontent-%COMP%] {
  transform: rotate(180deg);
}
.bx-select-panel[_ngcontent-%COMP%] {
  --%NS%bx-option-radius: max(0px, var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (calc(var(--%NS%bx-select-panel-padding, var(--%NS%bx-space-1, 0.25rem)) + var(--%NS%bx-border-width, 1px))));
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 100%;
  width: 100%;
  max-width: 100%;
  background-color: var(--%NS%bx-glass-surface, var(--%NS%bx-bg-surface));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  border-radius: var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  overflow: hidden;
  max-height: 18rem;
}
.bx-select-search-container[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  padding: var(--%NS%bx-space-1, 0.25rem);
  flex-shrink: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  min-height: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  padding: var(--%NS%bx-select-panel-padding, var(--%NS%bx-space-1, 0.25rem));
  scrollbar-color: var(--%NS%bx-scroll-thumb) var(--%NS%bx-scroll-bg);
}
.bx-select-option[_ngcontent-%COMP%] {
  display: flex;
  width: 100%;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: var(--%NS%bx-select-option-radius, var(--%NS%bx-option-radius, var(--%NS%bx-rounded-sm, 0.25rem)));
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  font-size: 0.875rem;
  line-height: 1.4;
  text-align: start;
  cursor: pointer;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-option[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-select-option[aria-selected=true][_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-select-option[_ngcontent-%COMP%]:hover:not(:disabled), 
.bx-select-option[_ngcontent-%COMP%]:active:not(:disabled) {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-select-option[aria-selected=true][_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-select-option[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: -2px;
}
.bx-select-option[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.bx-select-item-inner[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  width: 100%;
}
.bx-select-check-placeholder[_ngcontent-%COMP%] {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--%NS%bx-text-accent);
}
.bx-select-empty[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem);
  text-align: center;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  font-style: italic;
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-shadow: none;
}
.bx-select-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
}
.bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-select-panel[data-bx-surface][data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-select-panel[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-select-panel-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-surface: var(--%NS%bx-select-panel-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-select-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-select-trigger[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-select-trigger[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-select-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-select-trigger[_ngcontent-%COMP%]:not(.is-floating)   .bx-floating-label[_ngcontent-%COMP%] {
  right: 0;
}
.bx-select-item-inner[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child:not(.bx-select-adornment, .bx-truncate) {
  flex: 1 1 auto;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
}
.bx-select-group[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  font-weight: 600;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
}
.bx-select-option[_ngcontent-%COMP%] {
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bx-select-panel[_ngcontent-%COMP%] {
  max-block-size: min(var(--%NS%bx-select-panel-height, 22rem), 70dvh);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  flex: 1 1 auto;
}
.bx-select-trigger.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
.bx-select-trigger.is-outline.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-select-panel[_ngcontent-%COMP%] {
  background: var(--%NS%bx-select-panel-background, var(--%NS%bx-bg-surface));
  border-color: var(--%NS%bx-select-panel-border, var(--%NS%bx-border-strong));
  box-shadow: var(--%NS%bx-select-panel-shadow, var(--%NS%bx-shadow-lg, 0 12px 20px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)));
  isolation: isolate;
}
.bx-select-measure[_ngcontent-%COMP%] {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inset-inline: 0;
  box-sizing: border-box;
  padding-inline-start: var(--%NS%bx-space-3, 0.75rem);
  font: inherit;
  font-size: 1rem;
}
.bx-select-loading[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-menu-container[_ngcontent-%COMP%] {
  --%NS%bx-load-more-padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-search-state[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  min-block-size: 4rem;
  padding: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-secondary);
}
[_ngcontent-%COMP%]:is([role=listbox], [role=grid])[hidden] {
  display: none;
}
.bx-selected-tags[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-select-tag-gap, var(--%NS%bx-space-1, 0.25rem));
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow: hidden;
}
.bx-selected-tags[_ngcontent-%COMP%]    > bx-tag[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.bx-selected-tags[_ngcontent-%COMP%]    > .bx-overflow-tag[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
:is([role=listbox][_ngcontent-%COMP%], [role=grid][_ngcontent-%COMP%]) {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-select-option-gap, var(--%NS%bx-space-1, 0.25rem));
}
.bx-select-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
[data-bx-selection-surface=true][_ngcontent-%COMP%]   .bx-select-option[_ngcontent-%COMP%]:is(:hover, :active):not([aria-selected=true]) {
  background: transparent;
}
.bx-select-control[_ngcontent-%COMP%] {
  position: relative;
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-select-control.has-clear[_ngcontent-%COMP%]   .bx-select-container[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-8, 2rem);
}
.bx-select-control.has-clear[_ngcontent-%COMP%]   .bx-select-measure[_ngcontent-%COMP%] {
  inset-inline-end: var(--%NS%bx-space-8, 2rem);
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-select-clear.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-select-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-select-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-select-clear.bx-btn[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-end: calc(1px + var(--%NS%bx-space-3, 0.75rem) + var(--%NS%bx-space-4, 1rem) + var(--%NS%bx-space-2, 0.5rem));
  transform: translateY(-50%);
  z-index: 3;
}
.bx-select-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-select-value[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-select-option-row[_ngcontent-%COMP%] {
  min-inline-size: 0;
  border-radius: var(--%NS%bx-select-option-radius, var(--%NS%bx-option-radius, var(--%NS%bx-rounded-sm, 0.25rem)));
}
.bx-select-option-row.has-swipe-menu[_ngcontent-%COMP%]   .bx-select-option[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-geometry-control-sm, 2rem);
  padding-inline-end: calc(var(--%NS%bx-geometry-control-sm, 2rem) + var(--%NS%bx-space-2, 0.5rem));
}
.bx-select-adornment[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  flex: none;
}
.bx-select-adornment-end[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
.bx-select-option-label[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-inline-size: 0;
}
.bx-select-all[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.bx-select-all[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}`]})};var Ai=class i extends Ct{focus(t){this.nativeElement.focus(t)}onReadonlyInteraction(t){!this.isReadonly()||this.nativeElement.tagName!==`SELECT`||`key`in t&&t.key===`Tab`||t.preventDefault()}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵdir=ue({type:i,selectors:[[`input`,`bxInput`,``],[`textarea`,`bxInput`,``],[`select`,`bxInput`,``]],hostAttrs:[1,`bx-native-control`],hostVars:12,hostBindings:function(e,n){e&1&&xo$1(`blur`,function(){return n.markAsTouched()})(`pointerdown`,function(a){return n.onReadonlyInteraction(a)})(`click`,function(a){return n.onReadonlyInteraction(a)})(`keydown`,function(a){return n.onReadonlyInteraction(a)}),e&2&&(Sk(`id`,n.controlId())(`disabled`,n.effectiveDisabled())(`required`,n.effectiveRequired()),xr$1(`readonly`,n.isReadonly()?``:null)(`aria-readonly`,n.isReadonly())(`placeholder`,n.resolvedPlaceholder())(`name`,n.name()||null)(`aria-invalid`,n.showError())(`aria-required`,n.effectiveRequired())(`aria-describedby`,n.describedBy())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy()))},exportAs:[`bxInput`],features:[to([{provide:wn,useExisting:jt(()=>i)}]),vt$1]})};var Zu=[[[`bx-error`]],[[`bx-hint`]]];var Xu=[`bx-error`,`bx-hint`];var Yu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Qu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Ju(i,t){if(i&1&&Oa(0,`span`),i&2){let e=t.$implicit;zn(`inset-inline-start`,e,`%`)}}function ep(i,t){if(i&1&&(hr$2(0,`output`,8),zA(1),$r$1()),i&2){let e=qo$1();cd$1(),Uk(``,e.displayWith()(e.start()),` – `,e.displayWith()(e.end()))}}var bs=class i extends Pe{i18n=h(yD,{optional:!0});start=B$1(()=>Math.max(this.min(),Math.min(this.max(),this.value()?.[0]??this.min())));end=B$1(()=>Math.max(this.start(),Math.min(this.max(),this.value()?.[1]??this.max())));startPercent=B$1(()=>this.max()>this.min()?(this.start()-this.min())/(this.max()-this.min())*100:0);endPercent=B$1(()=>this.max()>this.min()?(this.end()-this.min())/(this.max()-this.min())*100:100);resolvedStartLabel=B$1(()=>zee(this.startLabel(),this.i18n));resolvedEndLabel=B$1(()=>zee(this.endLabel(),this.i18n));ticks=B$1(()=>{let t=this.max()-this.min(),e=this.step();if(!this.showTickMarks()||!Number.isFinite(t)||!Number.isFinite(e)||t<=0||e<=0)return[];let n=Math.floor(t/e),o=Math.min(1e3,n);return o>0?Array.from({length:o+1},(a,r)=>Math.round(r*n/o)*e/t*100):[]});min=re(0);max=re(100);step=re(1);discrete=re(!1);showTickMarks=re(!1);displayWith=re(String);startLabel=re(`Minimum value`);endLabel=re(`Maximum value`);onRangeInput(t,e){let n=t.target;if(this.effectiveDisabled()||this.isReadonly()){n.value=String(e===`start`?this.start():this.end());return}let o=n.valueAsNumber,a=e===`start`?[Math.min(this.end(),o),this.end()]:[this.start(),Math.max(this.start(),o)];n.value=String(e===`start`?a[0]:a[1]),this.updateValue(a)}onReadonlyPointerDown(t){this.isReadonly()&&(t.preventDefault(),t.target.focus({preventScroll:!0}))}onReadonlyKeyDown(t){this.isReadonly()&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`,`PageUp`,`PageDown`].includes(t.key)&&t.preventDefault()}onBlur(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-range-slider`]],inputs:{min:[1,`min`],max:[1,`max`],step:[1,`step`],discrete:[1,`discrete`],showTickMarks:[1,`showTickMarks`],displayWith:[1,`displayWith`],startLabel:[1,`startLabel`],endLabel:[1,`endLabel`]},features:[vt$1],ngContentSelectors:Xu,decls:13,vars:35,consts:[[3,`control`,`label`,`hint`,`hintEnd`,`tooltip`,`forId`],[`role`,`group`,1,`bx-range-slider`],[`aria-hidden`,`true`,1,`bx-range-track`],[1,`bx-range-input`],[`bxSlider`,``,`type`,`range`,3,`pointerdown`,`keydown`,`input`,`blur`,`id`,`min`,`max`,`step`,`value`,`disabled`],[`bxSlider`,``,`type`,`range`,3,`pointerdown`,`keydown`,`input`,`blur`,`min`,`max`,`step`,`value`,`disabled`],[`aria-hidden`,`true`,1,`bx-range-ticks`],[3,`inset-inline-start`],[1,`bx-range-values`]],template:function(e,n){e&1&&(xd$1(Zu),hr$2(0,`bx-form-field`,0)(1,`div`,1),Oa(2,`div`,2),hr$2(3,`div`,3)(4,`input`,4),xo$1(`pointerdown`,function(a){return n.onReadonlyPointerDown(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`input`,function(a){return n.onRangeInput(a,`start`)})(`blur`,function(){return n.onBlur()}),$r$1()(),hr$2(5,`div`,3)(6,`input`,5),xo$1(`pointerdown`,function(a){return n.onReadonlyPointerDown(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`input`,function(a){return n.onRangeInput(a,`end`)})(`blur`,function(){return n.onBlur()}),$r$1()(),hr$2(7,`div`,6),Eb$1(8,Ju,1,2,`span`,7,lA),$r$1()(),Ra(10,ep,2,2,`output`,8),yd$1(11,0,Yu),yd$1(12,1,Qu),$r$1()),e&2&&(zo$1(`control`,n.fieldControl)(`label`,n.label())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`forId`,n.controlId()),cd$1(),zn(`--%NS%bx-range-start`,n.startPercent()/100)(`--%NS%bx-range-end`,n.endPercent()/100),eo(`is-readonly`,n.isReadonly()&&!n.disabled()),xr$1(`aria-label`,n.ariaLabel()||n.resolvedLabel()),cd$1(3),zo$1(`id`,n.controlId())(`min`,n.min())(`max`,n.max())(`step`,n.step())(`value`,n.start())(`disabled`,n.effectiveDisabled()),xr$1(`aria-valuemax`,n.end())(`aria-readonly`,n.isReadonly())(`aria-label`,n.resolvedStartLabel())(`aria-valuetext`,n.displayWith()(n.start()))(`aria-describedby`,n.describedBy()),cd$1(2),zo$1(`min`,n.min())(`max`,n.max())(`step`,n.step())(`value`,n.end())(`disabled`,n.effectiveDisabled()),xr$1(`aria-valuemin`,n.start())(`aria-readonly`,n.isReadonly())(`aria-label`,n.resolvedEndLabel())(`aria-valuetext`,n.displayWith()(n.end()))(`aria-describedby`,n.describedBy()),cd$1(2),Cb$1(n.ticks()),cd$1(2),Na(n.discrete()?10:-1))},dependencies:[he,Ri],styles:[`
[_nghost-%COMP%] {
  display: block;
}
.bx-range-slider[_ngcontent-%COMP%] {
  --%NS%bx-slider-lens-start: var(--%NS%bx-range-start);
  --%NS%bx-slider-lens-start-inset: 1;
  --%NS%bx-slider-lens-end: var(--%NS%bx-range-end);
  --%NS%bx-slider-lens-track-color: var(--%NS%bx-bg-neutral);
  --%NS%bx-slider-fill-display: none;
  --%NS%bx-slider-stretch-limit: clamp(0, (var(--%NS%bx-range-end) - var(--%NS%bx-range-start)) * 0.5, 0.065);
  position: relative;
  block-size: calc(max(var(--%NS%bx-space-10, 2.5rem), var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem)) * 1.25) + var(--%NS%bx-slider-vertical-padding, var(--%NS%bx-space-2, 0.5rem)) * 2);
  inline-size: 100%;
}
.bx-range-track[_ngcontent-%COMP%] {
  box-sizing: border-box;
  height: var(--%NS%bx-space-2, 0.5rem);
  border: 1px solid var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-bg-neutral);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.16);
  position: absolute;
  inset-block-start: 50%;
  inset-inline: 0;
  transform: translateY(-50%);
}
.bx-range-track[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline: calc(var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem)) / 2 - 1px + var(--%NS%bx-range-start) * (100% + 2px - var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem)))) calc(var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem)) / 2 - 1px + (1 - var(--%NS%bx-range-end)) * (100% + 2px - var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem))));
  background: var(--%NS%bx-accent);
  border-radius: inherit;
}
.bx-range-input[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.bx-range-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  pointer-events: none;
}
.bx-range-slider.is-readonly[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-range-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.bx-range-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-moz-range-track {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.bx-range-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-slider-thumb {
  pointer-events: auto;
}
.bx-range-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-moz-range-thumb {
  pointer-events: auto;
}
.bx-range-ticks[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: calc(var(--%NS%bx-slider-thumb-size, var(--%NS%bx-space-6, 1.5rem)) / 2);
  inset-block-start: 50%;
  pointer-events: none;
  z-index: 3;
}
.bx-range-ticks[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 2px;
  block-size: 4px;
  background: var(--%NS%bx-text-primary);
  transform: translate(-50%, -50%);
}
.bx-range-ticks[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:dir(rtl) {
  transform: translate(50%, -50%);
}
.bx-range-values[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}`]})};var tp=[`panelTemplate`];var np=[`anchor`];var ip=[`nativeInput`];var op=[[[`bx-error`]],[[`bx-hint`]]];var ap=[`bx-error`,`bx-hint`];var rp=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var sp=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var lp=(i,t,e,n)=>({$implicit:i,label:t,active:e,index:n});var dp=(i,t)=>t.value;function cp(i,t){i&1&&(hr$2(0,`span`,16),zA(1,`*`),$r$1())}function up(i,t){if(i&1&&(hr$2(0,`label`,7)(1,`span`,15),zA(2),$r$1(),Ra(3,cp,2,0,`span`,16),$r$1()),i&2){let e=qo$1();xr$1(`for`,e.controlId()),cd$1(2),qk(e.resolvedLabel()),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?3:-1)}}function pp(i,t){if(i&1&&(hr$2(0,`span`,17)(1,`span`,18),zA(2),$r$1(),hr$2(3,`span`),zA(4),$r$1()()),i&2){let e=qo$1();zn(`transform`,`translateX(`+-e.inputScroll()+`px)`),cd$1(2),qk(e.internalValue()),cd$1(2),qk(e.completionSuffix())}}function bp(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,19),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clear())})(`keydown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onClearKey(o))})(`blur`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onBlur(o))}),Oa(1,`bx-icon`,20),$r$1()}if(i&2){let e=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),xr$1(`aria-label`,e.resolvedClearLabel())}}function mp(i,t){i&1&&Oa(0,`bx-loading-spinner`,13),i&2&&zo$1(`size`,16)(`decorative`,!0)}function gp(i,t){i&1&&Oa(0,`bx-icon`,14)}function hp(i,t){if(i&1&&ti(0,28),i&2){let e=qo$1(),n=e.$implicit,o=e.$index,a=qo$1(3);zo$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,nR(2,lp,n,n.labelText,a.activeIndex()===o,o))}}function fp(i,t){if(i&1&&zA(0),i&2){let e=qo$1().$implicit;Tb$1(` `,e.labelText,` `)}}function xp(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,27),xo$1(`mousedown`,function(o){return o.preventDefault()})(`click`,function(){let o=hl$1(e).$implicit,a=qo$1(3);return gl$1(a.selectOption(o))}),Ra(1,hp,1,7,`ng-container`,28)(2,fp,1,1),$r$1()}if(i&2){let e,n=t.$implicit,o=t.$index,a=qo$1(3);eo(`is-active`,a.activeIndex()===o),zo$1(`id`,a.controlId()+`-option-`+o)(`disabled`,n.disabled??!1),xr$1(`aria-selected`,a.activeIndex()===o),cd$1(),Na((e=a.optionTemplate())?1:2,e)}}function vp(i,t){if(i&1&&Eb$1(0,xp,3,6,`button`,26,dp),i&2){let e=qo$1(2);Cb$1(e.filteredOptions())}}function yp(i,t){if(i&1&&(hr$2(0,`div`,24),Oa(1,`bx-loading-indicator`,29),$r$1()),i&2){let e=qo$1(2);cd$1(),zo$1(`size`,16)(`label`,e.loadingText())}}function Sp(i,t){if(i&1&&(hr$2(0,`div`,25),zA(1),$r$1()),i&2){let e=qo$1(2);cd$1(),qk(e.resolvedEmptyText())}}function _p(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,21)(1,`div`,22,3),xo$1(`focusout`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onBlur(o))})(`loadMore`,function(o){hl$1(e);let a=qo$1();return gl$1(a.requestMore(o))}),hr$2(3,`div`,23),Ra(4,vp,2,0),$r$1(),Ra(5,yp,2,2,`div`,24)(6,Sp,2,1,`div`,25),$r$1()()}if(i&2){let e=gA(2),n=qo$1();zo$1(`bxSurfaceInteractive`,!1),cd$1(),zo$1(`loadMoreHasMore`,n.hasMore())(`loadMoreLoading`,n.loading())(`loadMoreError`,n.loadError())(`loadMoreSuppressed`,n.searching())(`loadMoreDisabled`,n.effectiveDisabled()||n.isReadonly())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.loadMoreRevision()??n.options()),cd$1(2),zo$1(`id`,n.controlId()+`-listbox`),xr$1(`aria-label`,n.ariaLabel()||n.resolvedLabel()||n.resolvedPlaceholder())(`aria-busy`,n.searching()||n.loading()),cd$1(),Na(n.searching()?-1:4),cd$1(),Na(n.searching()||n.loading()&&!e.actionVisible()?5:!n.loading()&&!n.loadError()&&!n.filteredOptions().length?6:-1)}}var ms=class i extends Pe{i18n=h(yD,{optional:!0});bxA11yService=h(Uo$1);overlay=h(Wd$1);bxOverlayPositionService=h(lE);viewContainerRef=h(go$1);ngZone=h(ce);context=h($e,{optional:!0});scrollLockService=h(xE);browser=pt$1(h(Ue));scrollLockId=FX();opened=X(!1);inputFocused=X(!1);composing=X(!1);caretAtEnd=X(!1);panelTemplate=Yq.required(`panelTemplate`);anchor=Yq.required(`anchor`);nativeInput=Yq.required(`nativeInput`);pagination=Yq(at);labelText=Yq(xt);activeIndex=X(-1);autofilled=X(!1);labelTruncated=B$1(()=>this.labelText()?.truncated()??!1);isBusy=B$1(()=>this.searching()||this.loading()||this.pending());showClear=B$1(()=>this.clearable()&&!!this.internalValue()&&!this.isReadonly());resolvedClearLabel=B$1(()=>zee(this.clearLabel(),this.i18n));resolvedClearTooltip=B$1(()=>zee(this.clearTooltip()??this.clearLabel(),this.i18n));isFloating=B$1(()=>this.resolvedFloatLabel()===`always`||this.inputFocused()||this.isOpen()||this.autofilled()||!!this.internalValue());inputScroll=X(0);resolvedEmptyText=B$1(()=>zee(this.emptyText(),this.i18n));resolvedOptions=B$1(()=>this.options().map(t=>s(r({},t),{labelText:zee(t.label??t.value,this.i18n)})));filteredOptions=B$1(()=>{let t=(this.internalValue()??``).toLocaleLowerCase();return this.externalFiltering()||!t?this.resolvedOptions():this.resolvedOptions().filter(e=>e.labelText.toLocaleLowerCase().includes(t)||e.value.toLocaleLowerCase().includes(t))});activeId=B$1(()=>this.isOpen()&&!this.searching()&&this.filteredOptions()[this.activeIndex()]&&!this.filteredOptions()[this.activeIndex()].disabled?this.controlId()+`-option-`+this.activeIndex():null);completionOption=B$1(()=>{let t=this.internalValue()??``;if(!this.inlineCompletion()||!this.isOpen()||!this.inputFocused()||!this.caretAtEnd()||this.composing()||this.searching()||this.effectiveDisabled()||this.isReadonly()||!t)return;let e=this.filteredOptions(),n=this.activeIndex()>=0?e[this.activeIndex()]:e.find(o=>!o.disabled&&o.value.length>t.length&&o.value.toLocaleLowerCase().startsWith(t.toLocaleLowerCase()));return n&&!n.disabled&&n.value.length>t.length&&n.value.toLocaleLowerCase().startsWith(t.toLocaleLowerCase())?n:void 0});completionSuffix=B$1(()=>this.completionOption()?.value.slice((this.internalValue()??``).length)??``);isOpen=this.opened.asReadonly();options=re([]);inlineCompletion=re(!0);clearable=re(!0);clearLabel=re(`Clear selection`);clearTooltip=re(void 0);externalFiltering=re(!1);searching=re(!1);hasMore=re(!1);loadError=re(void 0);loadMoreConfig=re({});loadMoreTemplate=re(void 0);loadMoreRevision=re(void 0);optionTemplate=re(void 0);emptyText=re(`No suggestions. You can enter your own value.`);loadingText=re(`Loading suggestions`);autocomplete=re(`off`);queryChange=vw();optionSelected=vw();loadMore=vw();openedChange=vw();overlayRef;subscriptions=new Re;disconnectTheme;disconnectLighting;selectionMotion;transition;presentationRevision=0;constructor(){super(),$e$1(()=>{let t=this.bxA11yService.isReducedMotion();this.selectionMotion?.update({reducedMotion:t})}),this.destroyRef.onDestroy(()=>this.dispose()),$e$1(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.isOpen()&&this.close()}),$e$1(()=>{this.options(),this.searching(),fe(()=>this.activeIndex.set(-1))})}open(){if(!this.browser||this.destroyRef.destroyed||this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;this.overlayRef&&this.dispose();let t=this.anchor().nativeElement,e=this.overlay.create({width:t.getBoundingClientRect().width,maxWidth:`calc(100vw - 16px)`,positionStrategy:this.bxOverlayPositionService.getElementStrategy(t,`bottom`,4),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.context?.useTopLayer||!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)});this.overlayRef=e,this.opened.set(!0),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.anchor().nativeElement}),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>jX(t,e.overlayElement)),this.disconnectLighting=iO(e.overlayElement,t),this.subscriptions.add(this.ngZone.runOutsideAngular(()=>IX(e,t,{onOriginHidden:()=>this.ngZone.run(()=>this.close()),onPosition:()=>{let a=t.getBoundingClientRect().width;e.getConfig().width!==a&&e.updateSize({width:a})}}))),this.subscriptions.add(e.outsidePointerEvents().subscribe(a=>{t.contains(a.target)||this.close()})),this.subscriptions.add(e.keydownEvents().subscribe(a=>this.onPanelKey(a))),e.attach(new Xa(this.panelTemplate(),this.viewContainerRef)).detectChanges(),e.updatePosition();let o=e.overlayElement.querySelector(`[role="listbox"]`);o&&(this.selectionMotion=this.ngZone.runOutsideAngular(()=>uO(o,{reducedMotion:this.bxA11yService.isReducedMotion()}))),this.transition=this.ngZone.runOutsideAngular(()=>dO(t,e.overlayElement)),this.ngZone.runOutsideAngular(()=>this.transition?.enter()),this.openedChange.emit(!0)}close(){if(!this.isOpen())return;let t=this.overlayRef?.overlayElement;t?.contains(t.ownerDocument.activeElement)&&this.focus({preventScroll:!0});let e=++this.presentationRevision;this.opened.set(!1),this.scrollLockService.enableScroll(this.scrollLockId),t&&(t.inert=!0);let n=()=>{e===this.presentationRevision&&this.dispose()},o=this.transition;o&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>o.exit()).then(n,n):n(),this.openedChange.emit(!1)}completeLoadMore(){this.pagination()?.complete()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.composing.set(!1),this.updateValue(``),this.activeIndex.set(-1),this.markAsTouched(),this.focus({preventScroll:!0}),this.queryChange.emit(``))}onInput(t){if(this.composing()||this.effectiveDisabled()||this.isReadonly())return;let e=t.target.value;this.updateValue(e),this.activeIndex.set(-1),this.updateCompletionPosition(),this.open(),this.queryChange.emit(e)}onCompositionStart(){this.composing.set(!0)}onCompositionEnd(t){this.composing.set(!1),this.onInput(t)}onFocus(){this.inputFocused.set(!0),this.updateCompletionPosition(),this.open()}updateCompletionPosition(){let t=this.nativeInput().nativeElement;this.caretAtEnd.set(t.selectionStart===t.value.length&&t.selectionEnd===t.value.length),this.inputScroll.set(t.scrollLeft)}onBlur(t){t.target===this.nativeInput().nativeElement&&this.inputFocused.set(!1);let e=t.relatedTarget;e&&(this.nativeElement.contains(e)||this.overlayRef?.overlayElement.contains(e))||queueMicrotask(()=>{if(this.destroyRef.destroyed)return;let n=this.nativeElement.ownerDocument.activeElement;this.nativeElement.contains(n)||this.overlayRef?.overlayElement.contains(n)||(this.close(),this.markAsTouched())})}onInputKey(t){if(this.composing()||t.isComposing||this.effectiveDisabled()||this.isReadonly())return;this.updateCompletionPosition();let e=this.completionOption(),o=this.nativeInput().nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeInput().nativeElement).direction===`rtl`?`ArrowLeft`:`ArrowRight`;if(e&&!t.altKey&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&(t.key===o||t.key===`End`||t.key===`Enter`&&!this.activeId()))t.preventDefault(),this.selectOption(e);else if(t.key===`Escape`&&this.isOpen())t.preventDefault(),t.stopPropagation(),this.close();else if(t.key===`ArrowDown`||t.key===`ArrowUp`){if(t.preventDefault(),this.open(),this.searching())return;let r=this.filteredOptions().map((f,P)=>f.disabled?-1:P).filter(f=>f>=0),u=r.indexOf(this.activeIndex()),m=t.key===`ArrowDown`?(u+1)%r.length:u<0?r.length-1:(u-1+r.length)%r.length;this.activeIndex.set(r[m]??-1),this.overlayRef?.overlayElement.querySelector(`#`+this.activeId())?.scrollIntoView({block:`nearest`})}else if(t.key===`Enter`&&this.isOpen()&&this.activeId())t.preventDefault(),this.selectOption(this.filteredOptions()[this.activeIndex()]);else if(t.key===`Tab`&&this.isOpen()){if(!t.shiftKey&&this.showClear())return;this.tabToPanel(t)}}onClearKey(t){t.key===`Tab`&&!t.shiftKey&&this.isOpen()&&this.tabToPanel(t)}selectOption(t){t.disabled||this.searching()||this.effectiveDisabled()||this.isReadonly()||(this.updateValue(t.value),this.optionSelected.emit(t),this.close(),this.focus({preventScroll:!0}))}requestMore(t){let e=this.overlayRef?.overlayElement;e?.contains(e.ownerDocument.activeElement)&&this.focus({preventScroll:!0}),this.loadMore.emit(t)}onPanelKey(t){let e=t.target;t.defaultPrevented||!e||!this.overlayRef?.overlayElement.contains(e)||(t.key===`Escape`?(t.preventDefault(),t.stopPropagation(),this.close()):t.key===`Tab`&&(t.shiftKey?(t.preventDefault(),this.focus({preventScroll:!0})):this.close()))}panelAction(){return Array.from(this.overlayRef?.overlayElement.querySelectorAll(`button:not(:disabled)`)??[]).find(t=>t.tabIndex>=0&&t.getClientRects().length>0)}tabToPanel(t){let e=this.panelAction();!t.shiftKey&&e?(t.preventDefault(),e.focus()):this.close()}dispose(){++this.presentationRevision,this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.transition?.destroy(),this.transition=void 0,this.opened.set(!1),this.activeIndex.set(-1),this.subscriptions.unsubscribe(),this.subscriptions=new Re,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.overlayRef?.dispose(),this.overlayRef=void 0,this.scrollLockService.enableScroll(this.scrollLockId)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-autocomplete`]],viewQuery:function(e,n){e&1&&Ak(n.panelTemplate,tp,5)(n.anchor,np,5)(n.nativeInput,ip,5)(n.pagination,at,5)(n.labelText,xt,5),e&2&&Mb$1(5)},inputs:{options:[1,`options`],inlineCompletion:[1,`inlineCompletion`],clearable:[1,`clearable`],clearLabel:[1,`clearLabel`],clearTooltip:[1,`clearTooltip`],externalFiltering:[1,`externalFiltering`],searching:[1,`searching`],hasMore:[1,`hasMore`],loadError:[1,`loadError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],loadMoreRevision:[1,`loadMoreRevision`],optionTemplate:[1,`optionTemplate`],emptyText:[1,`emptyText`],loadingText:[1,`loadingText`],autocomplete:[1,`autocomplete`]},outputs:{queryChange:`queryChange`,optionSelected:`optionSelected`,loadMore:`loadMore`,openedChange:`openedChange`},features:[vt$1],ngContentSelectors:ap,decls:18,vars:53,consts:[[`anchor`,``],[`nativeInput`,``],[`panelTemplate`,``],[`pagination`,`bxLoadMore`],[3,`control`,`inline`,`tooltip`,`hint`,`hintEnd`,`hideRequiredMarker`,`subscriptSizing`,`forId`,`showLoadingIndicator`],[`bxSurface`,``,1,`bx-input-wrapper`,`bx-autocomplete-control`,3,`bxSurfaceGlassiness`],[`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-input-container`,`bx-autocomplete-text`,3,`bxTooltip`],[1,`bx-floating-label`],[`aria-hidden`,`true`,1,`bx-native-input`,`bx-autocomplete-completion`,3,`transform`],[`type`,`text`,`role`,`combobox`,`aria-haspopup`,`listbox`,`cdkAutofill`,``,1,`bx-native-input`,3,`input`,`focus`,`click`,`blur`,`select`,`scroll`,`keyup`,`cdkAutofill`,`keydown`,`compositionstart`,`compositionend`,`id`,`placeholder`,`value`,`disabled`,`readOnly`,`required`],[1,`bx-input-actions`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-autocomplete-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-autocomplete-caret`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bxTruncate`,``,1,`bx-input-label-text`],[`aria-hidden`,`true`,1,`bx-field-required`],[`aria-hidden`,`true`,1,`bx-native-input`,`bx-autocomplete-completion`],[1,`bx-autocomplete-prefix`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-autocomplete-clear`,3,`click`,`keydown`,`blur`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,1,`bx-autocomplete-panel`,3,`bxSurfaceInteractive`],[`bxLoadMore`,``,`tabindex`,`-1`,1,`bx-autocomplete-scroll`,3,`focusout`,`loadMore`,`loadMoreHasMore`,`loadMoreLoading`,`loadMoreError`,`loadMoreSuppressed`,`loadMoreDisabled`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[`role`,`listbox`,3,`id`],[1,`bx-autocomplete-feedback`],[`role`,`status`,1,`bx-autocomplete-feedback`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-autocomplete-option`,3,`id`,`is-active`,`disabled`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-autocomplete-option`,3,`mousedown`,`click`,`id`,`disabled`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`size`,`label`]],template:function(e,n){if(e&1){let o=Ib$1();xd$1(op),hr$2(0,`bx-form-field`,4)(1,`div`,5,0)(3,`div`,6),iR(4,`bxTruncatedText`),Ra(5,up,4,3,`label`,7),Ra(6,pp,5,4,`span`,8),hr$2(7,`input`,9,1),xo$1(`input`,function(r){return n.onInput(r)})(`focus`,function(){return n.onFocus()})(`click`,function(){return hl$1(o),n.open(),gl$1(n.updateCompletionPosition())})(`blur`,function(r){return n.onBlur(r)})(`select`,function(){return n.updateCompletionPosition()})(`scroll`,function(){return n.updateCompletionPosition()})(`keyup`,function(){return n.updateCompletionPosition()})(`cdkAutofill`,function(r){return n.autofilled.set(r.isAutofilled)})(`keydown`,function(r){return n.onInputKey(r)})(`compositionstart`,function(){return n.onCompositionStart()})(`compositionend`,function(r){return n.onCompositionEnd(r)}),$r$1()(),hr$2(9,`div`,10),Ra(10,bp,2,4,`button`,11),hr$2(11,`span`,12),Ra(12,mp,1,2,`bx-loading-spinner`,13)(13,gp,1,0,`bx-icon`,14),$r$1()()(),yd$1(14,0,rp),yd$1(15,1,sp),$r$1(),fd$1(16,_p,7,14,`ng-template`,null,2,uR)}e&2&&(zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId())(`showLoadingIndicator`,!1),cd$1(),eo(`is-invalid`,n.showError())(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-floating`,n.isFloating())(`is-keyboard-focused`,n.keyboardFocused())(`is-open`,n.isOpen())(`has-clear`,n.showClear()),zo$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),cd$1(2),zo$1(`bxTooltip`,dR(4,49,n.resolvedLabel(),n.labelTruncated(),n.resolvedTooltipOnTruncate())),cd$1(2),Na(n.label()?5:-1),cd$1(),Na(n.completionSuffix()?6:-1),cd$1(),zo$1(`id`,n.controlId())(`placeholder`,n.isFloating()||!n.label()?n.resolvedPlaceholder():``)(`value`,n.internalValue()??``)(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly())(`required`,n.effectiveRequired()),xr$1(`aria-autocomplete`,n.inlineCompletion()?`both`:`list`)(`name`,n.name()||null)(`autocomplete`,n.autocomplete())(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isOpen()?n.controlId()+`-listbox`:null)(`aria-activedescendant`,n.activeId())(`aria-busy`,n.isBusy()),cd$1(3),Na(n.showClear()?10:-1),cd$1(2),Na(n.isBusy()?12:13))},dependencies:[Ve,he,JD,r_,vr$1,$t,we,at,Ua,_i,Wt,xt,_n],styles:[`
.bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder, .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-input-wrapper[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-input-wrapper[_ngcontent-%COMP%]:has(.bx-floating-label)   .bx-native-input[_ngcontent-%COMP%]::placeholder {
    transition: none;
  }
}
[_nghost-%COMP%] {
  --%NS%bx-field-content-inset: var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  display: block;
  width: 100%;
  min-inline-size: 0;
}
.bx-input-wrapper[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex: 1;
  min-inline-size: 0;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--%NS%bx-bg-neutral);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
}
.bx-input-wrapper[_ngcontent-%COMP%]:hover:not(.is-disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-input-wrapper.is-disabled[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
}
.bx-input-wrapper[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  transform-origin: center;
  z-index: 2;
}
.bx-input-wrapper[_ngcontent-%COMP%]:focus-within:not(.is-disabled, .is-readonly)::after {
  transform: scaleX(1);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-input-container[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
}
.bx-native-input[_ngcontent-%COMP%] {
  width: 100%;
  min-inline-size: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem)) var(--%NS%bx-space-2, 0.5rem);
  min-block-size: var(--%NS%bx-input-min-block-size, calc(var(--%NS%bx-geometry-control-xl, 3.5rem) + var(--%NS%bx-space-1, 0.25rem)));
  background: transparent;
  border: none;
  outline: none;
  font-family: inherit;
  font-size: 1rem;
  line-height: inherit;
  color: var(--%NS%bx-text-heading);
  z-index: 1;
}
.bx-native-input[_ngcontent-%COMP%]::placeholder {
  color: var(--%NS%bx-text-secondary);
}
.bx-native-input[_ngcontent-%COMP%]:disabled {
  color: var(--%NS%bx-text-secondary);
  cursor: not-allowed;
}
.bx-native-input[readonly][_ngcontent-%COMP%]:not(:disabled) {
  cursor: default;
}
.bx-native-input[_ngcontent-%COMP%] {
  appearance: textfield;
}
.bx-native-input[_ngcontent-%COMP%]::-webkit-outer-spin-button, 
.bx-native-input[_ngcontent-%COMP%]::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}
.bx-floating-label[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: var(--%NS%bx-input-padding-inline, var(--%NS%bx-space-3, 0.75rem));
  display: flex;
  align-items: baseline;
  min-inline-size: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  z-index: 2;
  transition:
    top 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-input-wrapper.is-floating[_ngcontent-%COMP%]:focus-within:not(.is-readonly)   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-input-wrapper.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.bx-field-required[_ngcontent-%COMP%] {
  flex: none;
  color: var(--%NS%bx-text-secondary);
  margin-inline-start: 0.125rem;
}
.bx-input-actions[_ngcontent-%COMP%] {
  display: flex;
  flex: 0 0 auto;
  justify-content: flex-end;
  align-items: center;
  align-self: stretch;
  margin-inline-start: auto;
  border-radius: inherit;
}
.bx-input-actions[_ngcontent-%COMP%]:empty {
  display: none;
}
.bx-spinners-group[_ngcontent-%COMP%] {
  display: flex;
  flex: 0 0 auto;
  justify-content: flex-end;
  align-items: center;
  align-self: stretch;
  z-index: 1;
}
.bx-spin-btn[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--%NS%bx-geometry-control-md, 2.5rem);
  flex: 0 0 var(--%NS%bx-geometry-control-md, 2.5rem);
  align-self: stretch;
  background: transparent;
  border: none;
  border-inline-start: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  outline: none;
  transition: background-color 0.1s ease, color 0.1s ease;
}
.bx-spin-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-color: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-primary);
}
.bx-spin-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  background-color: var(--%NS%bx-bg-element-active);
}
.bx-spin-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.3;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-shadow: none;
}
.bx-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-border-danger);
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-input-wrapper[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-input-wrapper[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-input-wrapper[data-bx-surface][_ngcontent-%COMP%]   .bx-input-actions[_ngcontent-%COMP%] {
  border-radius: max(0px, var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem)) - (var(--%NS%bx-border-width, 1px)));
}
.bx-input-wrapper[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-spinners-group[_ngcontent-%COMP%] {
  border-radius: inherit;
  border-start-start-radius: var(--%NS%bx-rounded-none, 0);
  border-end-start-radius: var(--%NS%bx-rounded-none, 0);
  overflow: hidden;
}
.bx-spin-btn[_ngcontent-%COMP%]:last-child {
  border-start-end-radius: inherit;
  border-end-end-radius: inherit;
}
textarea.bx-native-input[_ngcontent-%COMP%] {
  height: auto;
  min-block-size: calc(var(--%NS%bx-geometry-control-xl, 3.5rem) + var(--%NS%bx-space-6, 1.5rem));
  resize: vertical;
}
.bx-spin-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-input-wrapper.is-readonly[_ngcontent-%COMP%]:not(.is-disabled)   .bx-spin-btn[_ngcontent-%COMP%]:disabled {
  cursor: default;
}
.bx-native-input[_ngcontent-%COMP%]:-webkit-autofill    + .bx-floating-label[_ngcontent-%COMP%] {
  top: var(--%NS%bx-space-2, 0.5rem);
}
.bx-input-wrapper.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem));
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-input-wrapper.is-outline[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-input-wrapper.is-outline.is-invalid[_ngcontent-%COMP%] {
  border-color: var(--%NS%bx-border-danger);
}
.bx-input-wrapper.is-outline[_ngcontent-%COMP%]   .bx-input-actions[_ngcontent-%COMP%] {
  border-radius: max(0px, var(--%NS%bx-field-radius, var(--%NS%bx-rounded-md, 0.5rem)) - (var(--%NS%bx-border-width, 1px)));
}
.bx-input-actions[_ngcontent-%COMP%]:has(> .bx-input-action) {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem));
  padding-inline-end: max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2);
}
.bx-input-action[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-input-action[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-input-action[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-input-action[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-input-action[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-input-action[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-input-action[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-input-action[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-input-action[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-input-copy-status[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.bx-native-input[type=color][_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: var(--%NS%bx-geometry-control-md, 2.5rem);
  cursor: pointer;
}
@media (pointer: coarse) {
  .bx-spin-btn[_ngcontent-%COMP%] {
    inline-size: var(--%NS%bx-geometry-control-lg, 3rem);
    flex-basis: var(--%NS%bx-geometry-control-lg, 3rem);
  }
}
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  inline-size: 100%;
}
.bx-autocomplete-control[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  position: relative;
  letter-spacing: inherit;
}
.bx-autocomplete-control[_ngcontent-%COMP%]   .bx-native-input[_ngcontent-%COMP%] {
  padding-inline-end: 0;
}
.bx-autocomplete-control.has-clear[_ngcontent-%COMP%]   .bx-native-input[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-2, 0.5rem);
}
.bx-autocomplete-control[_ngcontent-%COMP%]   .bx-input-actions[_ngcontent-%COMP%] {
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
}
.bx-autocomplete-caret[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  inline-size: var(--%NS%bx-space-4, 1rem);
  block-size: var(--%NS%bx-space-4, 1rem);
  margin-inline-start: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
  flex: 0 0 auto;
}
.bx-autocomplete-caret[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  transition-property: transform;
  transition-duration: calc(0.2s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.is-open[_ngcontent-%COMP%]   .bx-autocomplete-caret[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  transform: rotate(180deg);
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-autocomplete-clear.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-autocomplete-text[_ngcontent-%COMP%] {
  position: relative;
  flex: 1 1 0;
  min-inline-size: 0;
  overflow: hidden;
}
.bx-autocomplete-completion[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  color: var(--%NS%bx-autocomplete-completion-color, var(--%NS%bx-text-secondary));
  letter-spacing: inherit;
  white-space: pre;
  pointer-events: none;
}
.bx-autocomplete-prefix[_ngcontent-%COMP%] {
  visibility: hidden;
}
.bx-autocomplete-panel[_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-autocomplete-panel[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-autocomplete-panel[data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-autocomplete-panel[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-autocomplete-background, var(--%NS%bx-bg-surface));
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-radius: var(--%NS%bx-autocomplete-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-lg, 0 12px 20px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1));
  inline-size: 100%;
  min-inline-size: 0;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
  box-shadow: var(--%NS%bx-glass-shadow);
  overflow: hidden;
}
.bx-autocomplete-scroll[_ngcontent-%COMP%] {
  --%NS%bx-load-more-padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
  max-block-size: min(var(--%NS%bx-autocomplete-panel-height, 18rem), 50dvh);
  padding: var(--%NS%bx-autocomplete-panel-padding, var(--%NS%bx-space-1, 0.25rem));
  overflow: auto;
  overscroll-behavior: contain;
}
.bx-autocomplete-option[_ngcontent-%COMP%] {
  display: block;
  box-sizing: border-box;
  inline-size: 100%;
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: var(--%NS%bx-autocomplete-option-radius, max(0px, var(--%NS%bx-autocomplete-radius, var(--%NS%bx-rounded-lg, 0.75rem)) - (calc(var(--%NS%bx-autocomplete-panel-padding, var(--%NS%bx-space-1, 0.25rem)) + var(--%NS%bx-border-width, 1px)))));
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.bx-autocomplete-option[_ngcontent-%COMP%]:hover:not(:disabled), 
.bx-autocomplete-option.is-active[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-element-hover);
  outline: 1px solid var(--%NS%bx-border-strong);
  outline-offset: -1px;
}
.bx-autocomplete-option[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.bx-autocomplete-feedback[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  box-sizing: border-box;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}
[data-bx-selection-surface=true][_ngcontent-%COMP%]   .bx-autocomplete-option[_ngcontent-%COMP%]:is(:hover, .is-active) {
  background: transparent;
}
@media (forced-colors: active) {
  .bx-autocomplete-control[_ngcontent-%COMP%]:focus-within, 
   .bx-autocomplete-option.is-active[_ngcontent-%COMP%] {
    outline: 2px solid Highlight;
  }
  .bx-autocomplete-option[_ngcontent-%COMP%]:disabled {
    color: GrayText;
    opacity: 1;
  }
}`]})};var Cp=(i,t)=>t.label;var Mp=(i,t)=>t.preset.id;function Np(i,t){if(i&1&&(hr$2(0,`div`,2),zA(1),$r$1()),i&2){let e=qo$1().$implicit;cd$1(),qk(e.label)}}function wp(i,t){if(i&1&&Oa(0,`bx-icon`,6),i&2){let e=qo$1().$implicit,n=qo$1(2);zo$1(`name`,e.icon?n.iconName(e.icon):void 0)(`contentTemplate`,e.preset.iconTemplate)(`decorative`,!0)}}function Tp(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,5),xo$1(`click`,function(){let o=hl$1(e).$implicit,a=qo$1(2);return gl$1(a.onSelect(o.preset,o.disabled))}),Ra(1,wp,1,3,`bx-icon`,6),hr$2(2,`span`,7),zA(3),$r$1()()}if(i&2){let e=t.$implicit;eo(`is-active`,e.active),zo$1(`disabled`,e.disabled),xr$1(`aria-pressed`,e.active)(`aria-label`,e.description?e.label+`. `+e.description:e.label),cd$1(),Na(e.icon||e.preset.iconTemplate?1:-1),cd$1(2),qk(e.label)}}function Pp(i,t){if(i&1&&(hr$2(0,`div`,1),Ra(1,Np,2,1,`div`,2),hr$2(2,`div`,3),Eb$1(3,Tp,4,7,`button`,4,Mp),$r$1()()),i&2){let e=t.$implicit;cd$1(),Na(e.label?1:-1),cd$1(2),Cb$1(e.items)}}var Fi=class i{i18n=h(yD,{optional:!0});groups=B$1(()=>{let t=this.context(),e=this.activeValue()??this.activeRange(),n=/* @__PURE__ */ new Map;for(let o of this.presets()){let a=zee(o.label,this.i18n),r=zee(o.group,this.i18n),u=this.resolvePreset(o,t),m={preset:o,label:a,description:zee(o.description,this.i18n),icon:o.icon,active:u!==null&&this.sameSelection(u,e),disabled:o.disabled===!0};n.has(r)||n.set(r,{label:r,items:[]}),n.get(r)?.items.push(m)}return[...n.values()]});resolvedAriaLabel=B$1(()=>zee(this.ariaLabel(),this.i18n));presets=re.required();context=re.required();activeValue=re(null);activeRange=re(null);horizontal=re(!1,{transform:Ge});ariaLabel=re(`Quick select`);presetSelect=vw();iconName(t){return t}onSelect(t,e){e||this.presetSelect.emit(t)}sameSelection(t,e){return Array.isArray(t)&&Array.isArray(e)?aJ([...t].sort())===aJ([...e].sort()):ED(t)&&ED(e)?t.start===e.start&&t.end===e.end&&(!wD(t)||wD(e)&&t.kind===e.kind):aJ(t)===aJ(e)}resolvePreset(t,e){try{return t.resolve(e)}catch{return null}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-date-preset-list`]],inputs:{presets:[1,`presets`],context:[1,`context`],activeValue:[1,`activeValue`],activeRange:[1,`activeRange`],horizontal:[1,`horizontal`],ariaLabel:[1,`ariaLabel`]},outputs:{presetSelect:`presetSelect`},decls:3,vars:3,consts:[[1,`bx-preset-list`],[1,`bx-preset-group`],[1,`bx-preset-group-label`],[1,`bx-preset-items`],[`type`,`button`,1,`bx-preset-item`,3,`is-active`,`disabled`],[`type`,`button`,1,`bx-preset-item`,3,`click`,`disabled`],[`size`,`16`,1,`bx-preset-icon`,3,`name`,`contentTemplate`,`decorative`],[1,`bx-preset-label`]],template:function(e,n){e&1&&(hr$2(0,`nav`,0),Eb$1(1,Pp,5,1,`div`,1,Cp),$r$1()),e&2&&(eo(`is-horizontal`,n.horizontal()),xr$1(`aria-label`,n.resolvedAriaLabel()),cd$1(),Cb$1(n.groups()))},dependencies:[r_],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
  flex: 1 1 auto;
  overflow: hidden;
}
.bx-preset-list[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
  flex: 1 1 auto;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--%NS%bx-space-1, 0.25rem);
}
.bx-preset-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
}
.bx-preset-group-label[_ngcontent-%COMP%] {
  padding-inline: var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--%NS%bx-text-tertiary);
}
.bx-preset-items[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-inline-size: 0;
}
.bx-preset-item[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  inline-size: 100%;
  min-inline-size: 0;
  padding: var(--%NS%bx-space-2, 0.5rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) transparent;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  font: inherit;
  font-size: 0.8125rem;
  text-align: start;
  cursor: pointer;
}
.bx-preset-item[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-preset-item[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
}
.bx-preset-item.is-active[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  border-color: var(--%NS%bx-border-accent);
  color: var(--%NS%bx-text-accent);
  font-weight: 600;
}
.bx-preset-item[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-preset-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
.bx-preset-label[_ngcontent-%COMP%] {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%] {
  flex-direction: row;
  align-items: center;
  gap: 2px;
  overflow: auto hidden;
  padding-block: var(--%NS%bx-space-1, 0.25rem);
  scrollbar-width: thin;
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%]   .bx-preset-group[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  flex-direction: row;
  align-items: center;
  gap: 2px;
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%]   .bx-preset-group-label[_ngcontent-%COMP%] {
  display: none;
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%]   .bx-preset-items[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  flex-direction: row;
  gap: 2px;
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%]   .bx-preset-item[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  inline-size: auto;
  white-space: nowrap;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  border-color: var(--%NS%bx-border-subtle);
  background: var(--%NS%bx-bg-element);
}
.bx-preset-list.is-horizontal[_ngcontent-%COMP%]   .bx-preset-item.is-active[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  border-color: var(--%NS%bx-border-accent);
  color: var(--%NS%bx-text-accent);
}`]})};function Op(i,t){if(i&1&&(hr$2(0,`div`,1),ti(1,2),$r$1()),i&2){let e=qo$1(2);zo$1(`id`,e.panelId()),xr$1(`aria-label`,e.resolvedAriaLabel()),cd$1(),zo$1(`ngTemplateOutlet`,t)}}function Ip(i,t){if(i&1&&Ra(0,Op,2,3,`div`,1),i&2){let e,n=qo$1();Na((e=n.content())?0:-1,e)}}function kp(i,t){i&1&&ti(0,2),i&2&&zo$1(`ngTemplateOutlet`,t)}function Dp(i,t){if(i&1){let e=Ib$1();hr$2(0,`bx-bottom-drawer`,3),Zk(`openChange`,function(o){hl$1(e);let a=qo$1();return ZA(a.open,o)||(a.open=o),gl$1(o)}),xo$1(`closed`,function(){hl$1(e);let o=qo$1();return gl$1(o.onDrawerClosed())}),Ra(1,kp,1,1,`ng-container`,2),$r$1()}if(i&2){let e,n=qo$1();zo$1(`surfaceId`,n.panelId())(`ariaLabel`,n.resolvedAriaLabel())(`showHandle`,!0)(`showCloseButton`,!1)(`headerVisible`,!1)(`panelClass`,n.drawerClasses()),Yk(`open`,n.open),cd$1(),Na((e=n.content())?1:-1,e)}}var xn=class i{overlay=h(Wd$1);bxOverlayPositionService=h(lE);viewContainerRef=h(go$1);ngZone=h(ce);destroyRef=h(ge);scrollLockService=h(xE);i18n=h(yD,{optional:!0});platformId=h(Ue);overlaySubscriptions=[];browser=pt$1(this.platformId);scrollLockId=FX();resolvedAriaLabel=B$1(()=>zee(this.ariaLabel(),this.i18n));isDrawer=B$1(()=>this.presentation()===`drawer`);isInline=B$1(()=>this.presentation()===`inline`);drawerClasses=B$1(()=>`bx-picker-drawer ${this.panelClass()}`.trim());open=Wq(!1);presentation=re(`popover`);origin=re(null);content=re(null);ariaLabel=re(`Picker`);panelId=re(``);panelClass=re(``);panelWidth=re(``);autoFocus=re(!0,{transform:Ge});dismissOnOutside=re(!0,{transform:Ge});dismissOnEscape=re(!0,{transform:Ge});dismiss=vw();openedChange=vw();focusTimer;disconnectTheme;disconnectLighting;disconnectOrigin;overlayRef;transition;presentationRevision=0;restoreTarget;constructor(){$e$1(()=>{let t=this.open(),e=this.presentation();if(this.browser)if(e===`popover`)if(t){this.attachPopover();let n=this.overlayRef?.overlayElement;n&&(n.setAttribute(`aria-label`,this.resolvedAriaLabel()),n.id=this.panelId(),n.style.inlineSize=this.panelWidth(),n.style.maxInlineSize=this.panelWidth(),this.disconnectOrigin?.reposition())}else this.detachPopover();else this.overlayRef&&this.disposePopover()}),this.destroyRef.onDestroy(()=>this.disposePopover())}onDrawerClosed(){this.dismiss.emit(),this.openedChange.emit(!1)}attachPopover(){if(this.overlayRef?.overlayElement.inert&&this.disposePopover(!1),this.overlayRef)return;let t=this.origin(),e=this.content();if(!t||!e)return;this.restoreTarget=t.ownerDocument.activeElement instanceof HTMLElement?t.ownerDocument.activeElement:t;let n=this.overlay.create({positionStrategy:this.bxOverlayPositionService.getElementStrategy(t,`bottom`,6).withFlexibleDimensions(!1),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)});this.overlayRef=n,this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:t});let o=n.overlayElement;o.id=this.panelId(),o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,this.resolvedAriaLabel()),o.tabIndex=-1,o.classList.add(`bx-picker-overlay-pane`),this.panelClass()&&o.classList.add(...this.panelClass().split(/\s+/).filter(Boolean)),this.panelWidth()&&(o.style.inlineSize=this.panelWidth(),o.style.maxInlineSize=this.panelWidth()),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>jX(t,o)),this.disconnectLighting=iO(o,t),n.attach(new Xa(e,this.viewContainerRef)).detectChanges(),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>IX(n,t)),this.openedChange.emit(!0),this.transition=this.ngZone.runOutsideAngular(()=>dO(t,o)),this.ngZone.runOutsideAngular(()=>this.transition?.enter());let r=n.outsidePointerEvents().subscribe(m=>{this.dismissOnOutside()&&!t.contains(m.target)&&this.dismiss.emit()}),u=n.keydownEvents().subscribe(m=>{m.key!==`Escape`||!this.dismissOnEscape()||m.defaultPrevented||(m.preventDefault(),m.stopPropagation(),this.dismiss.emit())});n.overlayElement.addEventListener(`pointerdown`,m=>m.stopPropagation()),this.overlaySubscriptions.push(r,u),this.focusTimer=setTimeout(()=>{if(!this.autoFocus()||!this.open()||this.overlayRef!==n||o.inert)return;(o.querySelector(`[data-picker-initial-focus], [data-focus-date][tabindex="0"], bx-time-wheel [role="listbox"]`)??o.querySelector(`button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])`)??o).focus({preventScroll:!0})})}detachPopover(){let t=this.overlayRef;if(!t)return;let e=t.overlayElement,n=++this.presentationRevision,o=this.transition;clearTimeout(this.focusTimer),this.restoreOwnedFocus(),e.inert=!0,this.scrollLockService.enableScroll(this.scrollLockId);let a=()=>{n===this.presentationRevision&&this.disposePopover()};o?this.ngZone.runOutsideAngular(()=>o.exit()).then(a,a):a(),this.openedChange.emit(!1)}disposePopover(t=!0){clearTimeout(this.focusTimer),t&&this.restoreOwnedFocus();for(let e of this.overlaySubscriptions.splice(0))e.unsubscribe();++this.presentationRevision,this.transition?.destroy(),this.transition=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0,this.overlayRef?.dispose(),this.overlayRef=void 0,this.scrollLockService.enableScroll(this.scrollLockId),this.restoreTarget=void 0}restoreOwnedFocus(){let t=this.overlayRef?.overlayElement;t?.contains(t.ownerDocument.activeElement)&&this.restoreTarget?.isConnected&&this.restoreTarget.focus({preventScroll:!0})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-picker-surface`]],inputs:{open:[1,`open`],presentation:[1,`presentation`],origin:[1,`origin`],content:[1,`content`],ariaLabel:[1,`ariaLabel`],panelId:[1,`panelId`],panelClass:[1,`panelClass`],panelWidth:[1,`panelWidth`],autoFocus:[1,`autoFocus`],dismissOnOutside:[1,`dismissOnOutside`],dismissOnEscape:[1,`dismissOnEscape`]},outputs:{open:`openChange`,dismiss:`dismiss`,openedChange:`openedChange`},decls:2,vars:2,consts:[[`panelStyle`,`--bx-drawer-body-padding: 0; --bx-drawer-width: 100%;`,`size`,`lg`,`maxHeight`,`92dvh`,3,`surfaceId`,`ariaLabel`,`showHandle`,`showCloseButton`,`headerVisible`,`panelClass`,`open`],[`role`,`dialog`,`tabindex`,`-1`,1,`bx-picker-inline`,3,`id`],[3,`ngTemplateOutlet`],[`panelStyle`,`--bx-drawer-body-padding: 0; --bx-drawer-width: 100%;`,`size`,`lg`,`maxHeight`,`92dvh`,3,`openChange`,`closed`,`surfaceId`,`ariaLabel`,`showHandle`,`showCloseButton`,`headerVisible`,`panelClass`,`open`]],template:function(e,n){e&1&&(Ra(0,Ip,1,1),Ra(1,Dp,2,8,`bx-bottom-drawer`,0)),e&2&&(Na(n.isInline()?0:-1),cd$1(),Na(n.isDrawer()?1:-1))},dependencies:[Fl$1,Ua],styles:[`
[_nghost-%COMP%] {
  display: contents;
}
.bx-picker-inline[_ngcontent-%COMP%] {
  display: block;
  min-inline-size: 0;
  outline: none;
}
.bx-picker-drawer[_ngcontent-%COMP%] {
  display: block;
  min-inline-size: 0;
}`]})};var gs={dateParse:({params:i})=>`Enter a date in the ${i.format} format.`,dateMin:({params:i})=>`The date cannot be before ${i.minFormatted}.`,dateMax:({params:i})=>`The date cannot be after ${i.maxFormatted}.`,dateOrder:({params:i})=>`The end date cannot be before the start date (${i.startFormatted}).`,dateDisabled:`This date is not selectable. Choose another date.`,dateAvailability:`Availability for this date has not been confirmed. Wait for loading to finish or retry.`,dateMinLength:({params:i})=>`Select a range of at least ${i.minLength} days.`,dateMaxLength:({params:i})=>`Select a range of at most ${i.maxLength} days.`,dateSameDay:`The start and end dates must be different.`,dateLimit:({params:i})=>`Select no more than ${i.limit} dates.`,dateIncomplete:`Enter both a start date and an end date.`,dateCrossing:`This range includes a date that cannot be selected. Choose another range.`};var hs={parse:`dateParse`,min:`dateMin`,max:`dateMax`,order:`dateOrder`,unknown:`dateAvailability`,"min-length":`dateMinLength`,"max-length":`dateMaxLength`,"same-day":`dateSameDay`,limit:`dateLimit`,incomplete:`dateIncomplete`,crossing:`dateCrossing`};function fs(i,t,e){let n=new Map(i?.filter(o=>!e.start||!e.end||o.date<e.start||o.date>e.end).map(o=>[o.date,o]));for(let o of t)n.set(o.date,o);return[...n.values()]}function Yo(i,t){if(i==null||typeof i==`string`)return i;if(Array.isArray(i)){let e=[...i].sort();return(t===`min`?e[0]:e.at(-1))??null}return ED(i)?t===`min`?i.start:i.end:null}var Rp=[`panelTemplate`];var Lp=[[[`bx-error`]],[[`bx-hint`]]];var Ap=[`bx-error`,`bx-hint`];var Fp=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Vp=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var zp=()=>[`start`,`end`];function Bp(i,t){i&1&&(hr$2(0,`span`,14),zA(1,`*`),$r$1())}function Hp(i,t){if(i&1){let e=Ib$1();hr$2(0,`input`,19),xo$1(`input`,function(o){hl$1(e);let a=qo$1().$implicit,r=qo$1(2);return gl$1(a===`start`?r.onRangeStartInput(o):r.onRangeEndInput(o))})(`blur`,function(){hl$1(e);let o=qo$1().$implicit,a=qo$1(2);return gl$1(o===`start`?a.onRangeStartBlur():a.onRangeEndBlur())})(`keydown`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onEscape(o))}),$r$1()}if(i&2){let e=qo$1().$implicit,n=qo$1(2);zo$1(`id`,e===`start`?n.controlId():n.controlId()+`-end`)(`value`,e===`start`?n.typedStart():n.typedEnd())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly()),xr$1(`aria-expanded`,n.isOpen())(`aria-controls`,n.isOpen()?n.controlId()+`-panel`:null)(`placeholder`,n.isFloating()?n.resolvedDatePlaceholder():``)(`aria-label`,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError()||!!n.parseError())(`aria-required`,n.effectiveRequired())}}function jp(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,20),xo$1(`click`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onTriggerClick(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onEscape(o))}),zA(1),$r$1()}if(i&2){let e=qo$1().$implicit,n=qo$1(2);zo$1(`id`,e===`start`?n.controlId():n.controlId()+`-end`)(`disabled`,n.effectiveDisabled()),xr$1(`aria-label`,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel())(`aria-expanded`,n.isOpen())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError()||!!n.parseError())(`aria-readonly`,n.isReadonly()),cd$1(),Tb$1(` `,e===`start`?n.displayStart():n.displayEnd(),` `)}}function Wp(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,12)(1,`label`,13),zA(2),Ra(3,Bp,2,0,`span`,14),$r$1(),Ra(4,Hp,1,11,`input`,15)(5,jp,2,8,`button`,16),hr$2(6,`button`,17),xo$1(`click`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onTriggerClick(o))}),Oa(7,`bx-icon`,18),$r$1()()}if(i&2){let e=t.$implicit,n=qo$1(2);eo(`is-open`,n.isOpen())(`is-floating`,n.editable()?n.isFloating():e===`start`?!!n.displayStart():!!n.displayEnd())(`is-invalid`,n.showError()||!!n.parseError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-readonly`,n.isReadonly())(`is-disabled`,n.effectiveDisabled())(`is-keyboard-focused`,n.keyboardFocused()),zo$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),cd$1(),xr$1(`for`,e===`start`?n.controlId():n.controlId()+`-end`),cd$1(),Tb$1(` `,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel(),` `),cd$1(),Na(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?3:-1),cd$1(),Na(n.editable()?4:5),cd$1(2),zo$1(`disabled`,n.effectiveDisabled()||n.isReadonly()),xr$1(`aria-label`,n.resolvedOpenPickerLabel()),cd$1(),zo$1(`name`,n.pickerIcon())(`contentTemplate`,n.pickerIconTemplate())(`decorative`,!0)}}function qp(i,t){if(i&1&&(hr$2(0,`div`,5),Eb$1(1,Wp,8,24,`div`,11,lA),$r$1()),i&2){let e=qo$1();xr$1(`aria-label`,e.resolvedLabel()||e.resolvedDatePlaceholder()),cd$1(),Cb$1(tR(1,zp))}}function $p(i,t){i&1&&(hr$2(0,`span`,14),zA(1,`*`),$r$1())}function Up(i,t){if(i&1&&(hr$2(0,`span`,13),zA(1),Ra(2,$p,2,0,`span`,14),$r$1()),i&2){let e=qo$1(2);cd$1(),Tb$1(``,e.resolvedLabel(),` `),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Gp(i,t){i&1&&Oa(0,`bx-loading-spinner`,26),i&2&&zo$1(`size`,16)(`decorative`,!0)}function Kp(i,t){if(i&1&&Oa(0,`bx-icon`,18),i&2){let e=qo$1(3);zo$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function Zp(i,t){if(i&1&&Ra(0,Gp,1,2,`bx-loading-spinner`,26)(1,Kp,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Na(e?0:1)}}function Xp(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,21),Ra(1,Up,3,2,`span`,13),hr$2(2,`input`,22),xo$1(`input`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onRangeStartInput(o))})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.onRangeStartBlur())})(`keydown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onEscape(o))}),$r$1(),hr$2(3,`span`,23),zA(4),$r$1(),hr$2(5,`input`,24),xo$1(`input`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onRangeEndInput(o))})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.onRangeEndBlur())})(`keydown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onEscape(o))}),$r$1(),hr$2(6,`button`,17),xo$1(`click`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onTriggerClick(o))}),hr$2(7,`bx-visual-transition`,25),fd$1(8,Zp,2,1,`ng-template`),$r$1()()()}if(i&2){let e=qo$1();eo(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),zo$1(`bxSurfaceGlassiness`,e.resolvedGlassiness()),cd$1(),Na(e.label()?1:-1),cd$1(),zo$1(`value`,e.typedStart())(`id`,e.controlId())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),xr$1(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedStartLabel():``)(`aria-describedby`,e.describedBy())(`aria-required`,e.effectiveRequired())(`aria-label`,(e.label()?e.resolvedLabel()+`, `:``)+e.resolvedStartLabel())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-readonly`,e.isReadonly()),cd$1(),eo(`is-concealed`,e.label()&&!e.isFloating()),cd$1(),qk(e.settings().rangeSeparator),cd$1(),zo$1(`value`,e.typedEnd())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),xr$1(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedEndLabel():``)(`aria-describedby`,e.describedBy())(`aria-required`,e.effectiveRequired())(`aria-label`,(e.label()?e.resolvedLabel()+`, `:``)+e.resolvedEndLabel())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-readonly`,e.isReadonly()),cd$1(),zo$1(`disabled`,e.effectiveDisabled()||e.isReadonly()||e.isLoading()),xr$1(`aria-label`,e.resolvedOpenPickerLabel()),cd$1(),zo$1(`value`,e.isLoading())}}function Yp(i,t){i&1&&(hr$2(0,`span`,14),zA(1,`*`),$r$1())}function Qp(i,t){if(i&1&&(hr$2(0,`span`,13),zA(1),Ra(2,Yp,2,0,`span`,14),$r$1()),i&2){let e=qo$1(2);cd$1(),Tb$1(``,e.resolvedLabel(),` `),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Jp(i,t){i&1&&Oa(0,`bx-loading-spinner`,26),i&2&&zo$1(`size`,16)(`decorative`,!0)}function eb(i,t){if(i&1&&Oa(0,`bx-icon`,18),i&2){let e=qo$1(3);zo$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function tb(i,t){if(i&1&&Ra(0,Jp,1,2,`bx-loading-spinner`,26)(1,eb,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Na(e?0:1)}}function nb(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,27),Ra(1,Qp,3,2,`span`,13),hr$2(2,`input`,28),xo$1(`input`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onTypedInput(o))})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.onTypedBlur())})(`keydown`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onTypedKeydown(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onEscape(o))}),$r$1(),hr$2(3,`button`,17),xo$1(`click`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onTriggerClick(o))}),hr$2(4,`bx-visual-transition`,25),fd$1(5,tb,2,1,`ng-template`),$r$1()()()}if(i&2){let e=qo$1();eo(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),zo$1(`bxSurfaceGlassiness`,e.resolvedGlassiness()),cd$1(),Na(e.label()?1:-1),cd$1(),zo$1(`id`,e.controlId())(`value`,e.typedText())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),xr$1(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedDatePlaceholder():``)(`aria-label`,e.ariaLabel()||e.resolvedLabel()||e.resolvedDatePlaceholder())(`aria-describedby`,e.describedBy())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-required`,e.effectiveRequired())(`aria-readonly`,e.isReadonly())(`data-testid`,e.dataTestId()),cd$1(),zo$1(`disabled`,e.effectiveDisabled()||e.isReadonly()||e.isLoading()),xr$1(`aria-label`,e.resolvedOpenPickerLabel()),cd$1(),zo$1(`value`,e.isLoading())}}function ib(i,t){i&1&&(hr$2(0,`span`,14),zA(1,`*`),$r$1())}function ob(i,t){if(i&1&&(hr$2(0,`span`,13),zA(1),Ra(2,ib,2,0,`span`,14),$r$1()),i&2){let e=qo$1(2);cd$1(),Tb$1(` `,e.resolvedLabel(),` `),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function ab(i,t){if(i&1&&Oa(0,`bx-tag`,34),i&2){let e=t.$implicit,n=qo$1(3);zo$1(`text`,n.formatChipLabel(e))(`config`,n.tagConfig())(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function rb(i,t){if(i&1&&Oa(0,`bx-tag`,35),i&2){let e=qo$1(3);zo$1(`text`,e.overflowDatesLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowDatesTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function sb(i,t){if(i&1&&(hr$2(0,`span`,31),Eb$1(1,ab,1,4,`bx-tag`,34,lA),Ra(3,rb,1,5,`bx-tag`,35),$r$1()),i&2){let e=qo$1(2);xr$1(`aria-label`,e.resolvedSelectedDatesLabel()),cd$1(),Cb$1(e.visibleDates()),cd$1(2),Na(e.multipleDates().length>e.visibleTagCount()?3:-1)}}function lb(i,t){if(i&1&&(hr$2(0,`span`,32),zA(1),$r$1()),i&2){let e=qo$1(2);zo$1(`bxTooltip`,e.resolvedTooltipOnTruncate()?e.displayValue():``),cd$1(),qk(e.displayValue()||(e.label()?``:e.resolvedTriggerText()))}}function db(i,t){i&1&&Oa(0,`bx-loading-spinner`,26),i&2&&zo$1(`size`,16)(`decorative`,!0)}function cb(i,t){if(i&1&&Oa(0,`bx-icon`,18),i&2){let e=qo$1(3);zo$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function ub(i,t){if(i&1&&Ra(0,db,1,2,`bx-loading-spinner`,26)(1,cb,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Na(e?0:1)}}function pb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,29,2),xo$1(`click`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onTriggerClick(o))})(`keydown.arrowdown`,function(o){hl$1(e);let a=qo$1();return o.preventDefault(),gl$1(a.onTriggerClick(o))})(`keydown.escape`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onEscape(o))})(`blur`,function(){hl$1(e);let o=qo$1();return gl$1(o.markAsTouched())}),Ra(2,ob,3,2,`span`,13),hr$2(3,`span`,30),Ra(4,sb,4,2,`span`,31)(5,lb,2,2,`span`,32),$r$1(),hr$2(6,`bx-visual-transition`,33),fd$1(7,ub,2,1,`ng-template`),$r$1()()}if(i&2){let e=qo$1();eo(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),zo$1(`bxSurfaceGlassiness`,e.resolvedGlassiness())(`id`,e.controlId())(`disabled`,e.effectiveDisabled()),xr$1(`aria-label`,e.ariaLabel()||e.resolvedLabel()||e.resolvedDatePlaceholder())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-haspopup`,`dialog`)(`aria-expanded`,e.isOpen())(`aria-invalid`,e.showError()||!!e.parseError())(`aria-required`,e.effectiveRequired())(`aria-readonly`,e.isReadonly())(`aria-busy`,e.isLoading())(`data-testid`,e.dataTestId()),cd$1(2),Na(e.label()?2:-1),cd$1(),eo(`is-placeholder`,!e.displayValue()),cd$1(),Na(e.mode()===`multiple`&&e.multipleDates().length?4:5),cd$1(2),zo$1(`value`,e.isLoading())}}function bb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,36),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clear())}),Oa(1,`bx-icon`,37),$r$1()}if(i&2){let e=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),xr$1(`aria-label`,e.resolvedClearLabel()),cd$1(),zo$1(`decorative`,!0)}}function mb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,38),xo$1(`click`,function(){let o=hl$1(e).retry;return gl$1(o())}),Oa(1,`bx-icon`,39),zA(2),$r$1()}if(i&2){let e=t.label;cd$1(),zo$1(`decorative`,!0),cd$1(),Tb$1(``,e,` `)}}function gb(i,t){if(i&1){let e=Ib$1();hr$2(0,`aside`,42)(1,`bx-date-preset-list`,45),xo$1(`presetSelect`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onPeriodPresetSelect(o))}),$r$1()()}if(i&2){let e=qo$1(2);cd$1(),zo$1(`presets`,e.effectivePresets())(`context`,e.presetContext())(`activeValue`,e.draftValue())(`horizontal`,e.presetsHorizontal())(`ariaLabel`,e.resolvedPresetsLabel())}}function hb(i,t){if(i&1){let e=Ib$1();hr$2(0,`aside`,42)(1,`bx-date-preset-list`,45),xo$1(`presetSelect`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onPeriodPresetSelect(o))}),$r$1()()}if(i&2){let e=qo$1(2);cd$1(),zo$1(`presets`,e.effectivePresets())(`context`,e.presetContext())(`activeValue`,e.draftValue())(`horizontal`,e.presetsHorizontal())(`ariaLabel`,e.resolvedPresetsLabel())}}function fb(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,40)(1,`div`,41),Ra(2,gb,2,5,`aside`,42),hr$2(3,`div`,43)(4,`bx-calendar`,44),xo$1(`visibleRangeChange`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onVisibleRange(o))})(`viewChange`,function(o){hl$1(e);let a=qo$1();return gl$1(a.viewChange.emit(o))})(`monthSelected`,function(o){hl$1(e);let a=qo$1();return gl$1(a.monthSelected.emit(o))})(`yearSelected`,function(o){hl$1(e);let a=qo$1();return gl$1(a.yearSelected.emit(o))})(`rangeStart`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onCalendarRangeStart(o))})(`valueChange`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onCalendarValueChange(o))})(`selectionRejected`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onSelectionRejected(o))})(`requestAvailability`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onAvailabilityRequest(o))})(`retryAvailability`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onAvailabilityRequest(o))}),$r$1()(),Ra(5,hb,2,5,`aside`,42),$r$1()()}if(i&2){let e=qo$1(),n=gA(9);eo(`is-drawer`,e.isDrawer()),zo$1(`bxSurfaceGlassiness`,e.isDrawer()?`off`:`auto`)(`bxSurfaceInteractive`,!1),cd$1(2),Na(e.showPresets()&&e.presetsPlacement()===`start`?2:-1),cd$1(2),zo$1(`startView`,e.startView())(`mode`,e.mode())(`value`,e.draftValue())(`viewDate`,e.viewDate())(`months`,e.calendarMonths())(`retryTemplate`,n)(`weekdayNameFormat`,e.weekdayNameFormat())(`monthNameFormat`,e.monthNameFormat())(`locale`,e.settings().locale)(`calendarId`,e.settings().calendar)(`timeZone`,e.settings().timeZone)(`weekStartsOn`,e.settings().weekStartsOn)(`minimalDaysInFirstWeek`,e.settings().minimalDaysInFirstWeek)(`min`,e.min())(`max`,e.max())(`disabledDates`,e.disabledDates())(`disabledIntervals`,e.disabledIntervals())(`disabledWeekdays`,e.disabledWeekdays())(`dateFilter`,e.dateFilter())(`crossingPolicy`,e.crossingPolicy())(`minRangeLength`,e.minRangeLength())(`maxRangeLength`,e.maxRangeLength())(`allowSameDay`,e.allowSameDay())(`selectionLimit`,e.selectionLimit())(`readOnly`,e.isReadonly()||e.effectiveDisabled())(`availability`,e.availabilityForCalendar())(`dayTemplate`,e.dayTemplate())(`showToday`,e.showToday())(`showTodayButton`,e.showTodayButton())(`todayLabel`,e.todayLabel())(`loadingLabel`,e.loadingLabel())(`retryLabel`,e.retryLabel()),cd$1(),Na(e.showPresets()&&e.presetsPlacement()===`end`?5:-1)}}var xs=class i extends Pe{bxDateTimeConfigService=h(kD);clock=h(vD);i18n=h(yD,{optional:!0});windowDimensionsService=h(Yd$1);originElement=X(null);availabilityState=X(void 0);lastDraftSignature=X(``);fieldFocused=X(!1);textEdited=X(!1);isOpen=X(!1);draftValue=X(null);viewDate=X(null);typedText=X(``);typedStart=X(``);typedEnd=X(``);parseError=X(null);settings=B$1(()=>this.bxDateTimeConfigService.resolve({locale:this.locale(),calendar:this.calendarId(),timeZone:this.timeZone(),weekStartsOn:this.weekStartsOn(),minimalDaysInFirstWeek:this.minimalDaysInFirstWeek(),dateFormat:this.dateFormat(),allowNaturalLanguage:this.allowNaturalLanguage()}));adapter=B$1(()=>this.bxDateTimeConfigService.adapter(this.settings().calendar));modeInfo=B$1(()=>wg(this.mode()));formatContext=B$1(()=>({locale:this.settings().locale,calendar:this.adapter(),weekStartsOn:this.settings().weekStartsOn,minimalDaysInFirstWeek:this.settings().minimalDaysInFirstWeek}));presetContext=B$1(()=>({now:this.clock.now(),today:this.todayIso(),locale:this.settings().locale,calendar:this.adapter(),timeZone:this.settings().timeZone,weekStartsOn:this.settings().weekStartsOn,minimalDaysInFirstWeek:this.settings().minimalDaysInFirstWeek}));isDrawer=B$1(()=>this.surfacePresentation()===`drawer`);surfacePresentation=B$1(()=>{let t=this.presentation();return t!==`auto`?t:this.windowDimensionsService.isMobile()?`drawer`:`popover`});displayValue=B$1(()=>this.formatValue(this.isOpen()&&this.mode()!==`multiple`?this.draftValue():this.internalValue()));displayStart=B$1(()=>this.formatEndpoint(this.rangeStart(this.isOpen()?this.draftValue():this.internalValue())));displayEnd=B$1(()=>this.formatEndpoint(this.rangeEnd(this.isOpen()?this.draftValue():this.internalValue())));isRangeMode=B$1(()=>this.modeInfo().selection===`range`);rangeFieldLayout=B$1(()=>this.separateFields()&&this.isRangeMode()?`separate`:`combined`);effectivePresets=B$1(()=>(this.presets()??this.defaultPresets()).map(e=>s(r({},e),{resolve:n=>this.normalizePresetValue(e.resolve(n))})));showPresets=B$1(()=>this.presetsPlacement()!==`hidden`&&this.effectivePresets().length>0);presetsHorizontal=B$1(()=>this.isDrawer());calendarMonths=B$1(()=>{let t=this.months();return t>0?t:this.isRangeMode()&&!this.isDrawer()?2:1});availabilityForCalendar=B$1(()=>this.availability()??(this.resolver()?this.availabilityState():void 0));resolvedDatePlaceholder=B$1(()=>zee(this.placeholder()??this.defaultPlaceholder(),this.i18n));resolvedInvalidLabel=B$1(()=>this.dateValidationMessage(this.parseError()??`endpoint`));resolvedTriggerText=B$1(()=>zee(this.placeholder()??this.openPickerLabel(),this.i18n));resolvedOpenPickerLabel=B$1(()=>zee(this.openPickerLabel(),this.i18n));resolvedClearLabel=B$1(()=>zee(this.clearLabel(),this.i18n));resolvedPresetsLabel=B$1(()=>zee(this.presetsLabel(),this.i18n));resolvedStartLabel=B$1(()=>zee(this.startLabel(),this.i18n));resolvedEndLabel=B$1(()=>zee(this.endLabel(),this.i18n));resolvedMoreDatesLabel=B$1(()=>zee(this.moreDatesLabel(),this.i18n));resolvedSelectedDatesLabel=B$1(()=>zee(this.selectedDatesLabel(),this.i18n));availableDates=B$1(()=>this.availabilityForCalendar()?.dates??[]);showClear=B$1(()=>{let t=this.internalValue(),e=Array.isArray(t)?t.length>0:!!t;return this.clearable()&&(e||this.textEdited())&&!this.isReadonly()});isFloating=B$1(()=>!!this.displayValue()||this.editable()&&this.mode()!==`multiple`&&(this.fieldFocused()||this.isOpen()||!!this.typedText()||!!this.typedStart()||!!this.typedEnd()||this.resolvedFloatLabel()===`always`));isLoading=B$1(()=>this.loading()||this.availabilityForCalendar()?.loading===!0);multipleDates=B$1(()=>{let t=this.internalValue();return Array.isArray(t)?t:[]});visibleDates=B$1(()=>this.multipleDates().slice(0,this.visibleTagCount()));overflowDatesLabel=B$1(()=>`+${Math.max(0,this.multipleDates().length-this.visibleTagCount())}`);overflowDatesTooltip=B$1(()=>this.multipleDates().slice(this.visibleTagCount()).map(t=>this.formatEndpoint(t)).join(`, `));resolvedClearTooltip=B$1(()=>zee(this.clearTooltip()??this.clearLabel(),this.i18n));restrictionConfig=B$1(()=>({min:this.min(),max:this.max(),disabledDates:this.disabledDates(),disabledIntervals:this.disabledIntervals(),disabledWeekdays:this.disabledWeekdays(),metadata:this.availableDates(),isDateDisabled:t=>!!this.dateFilter()?.(t)||(!!this.resolver()||!!this.availability())&&(!this.availabilityForCalendar()||!!this.availabilityForCalendar()?.loading||!!this.availabilityForCalendar()?.error||!this.availableDates().some(e=>e.date===t))}));panelClass=B$1(()=>`bx-date-panel ${this.isDrawer()?`is-drawer`:`is-popover`}`);panelWidth=B$1(()=>{if(this.isDrawer())return`100%`;let t=this.calendarMonths(),e=this.showPresets();return t===1?e?`min(94vw, 32rem)`:`min(94vw, 20rem)`:e?`min(94vw, 46rem)`:`min(94vw, 38rem)`});panelOrigin=B$1(()=>this.originElement());panelTemplate=Yq(`panelTemplate`);mode=re(`single`);pickerIconTemplate=re(void 0);pickerIcon=re(`calendar`);openPickerLabel=re(`Choose date`);startAt=re(null);startView=re(void 0);parseFormats=re([]);locale=re(void 0);calendarId=re(void 0);timeZone=re(void 0);weekStartsOn=re(void 0);minimalDaysInFirstWeek=re(void 0);dateFormat=re(void 0);allowNaturalLanguage=re(void 0,{transform:t=>t==null?void 0:Ge(t)});editable=re(!0,{transform:Ge});presentation=re(`auto`);weekdayNameFormat=re(`narrow`);monthNameFormat=re(`short`);months=re(0,{transform:t=>Math.trunc(Number(t))||0});separateFields=re(!1,{transform:Ge});commitPolicy=re(`auto`);closeOnSelect=re(!0,{transform:Ge});clearable=re(!0,{transform:Ge});presets=re(void 0);presetsPlacement=re(`start`);min=re(void 0,{transform:t=>Yo(t,`min`)});max=re(void 0,{transform:t=>Yo(t,`max`)});disabledDates=re([]);disabledIntervals=re([]);disabledWeekdays=re([]);dateFilter=re(void 0);crossingPolicy=re(`reject`);minRangeLength=re(1);maxRangeLength=re(null);allowSameDay=re(!0,{transform:Ge});selectionLimit=re(null);availability=re(void 0);resolver=re(void 0);loadingLabel=re(void 0);retryLabel=re(`Retry request`);loadErrorMessage=re(`Dates could not be loaded.`);invalidSelectionLabel=re(void 0);applyLabel=re(`Apply`);cancelLabel=re(`Cancel`);clearLabel=re(`Clear selection`);todayLabel=re(void 0);presetsLabel=re(`Quick select`);showToday=re(!0,{transform:Ge});showTodayButton=re(!0,{transform:Ge});startLabel=re(`Start date`);endLabel=re(`End date`);moreDatesLabel=re(`more`);selectedDatesLabel=re(`Selected dates`);clearTooltip=re(void 0);visibleTagCount=re(1,{transform:Di});tagConfig=re({});overflowTagConfig=re({});dayTemplate=re(void 0);viewChange=vw();monthSelected=vw();yearSelected=vw();valueCommit=vw();draftChange=vw();openChange=vw();visibleRangeChange=vw();request=vw();retry=vw();parseFailed=vw();resolverContext=``;resolverToken=0;lastRequest;closeTimer;constructor(){super(),$e$1(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.close()}),$e$1(()=>{let t=this.draftValue(),e=JSON.stringify(t??null);e!==this.lastDraftSignature()&&(this.lastDraftSignature.set(e),fe(()=>this.draftChange.emit(t)))}),$e$1(()=>{this.resolver(),this.availability(),fe(()=>{++this.resolverToken,this.availabilityState.set(void 0),this.resolverContext=``;let t=this.lastRequest;this.isOpen()&&t&&this.runResolver(s(r({},t),{revision:t.revision+1}))})}),$e$1(()=>{let t=this.internalValue();this.fieldFocused()||this.isOpen()||this.textEdited()||(this.typedText.set(this.formatValue(t)),this.typedStart.set(this.displayStart()),this.typedEnd.set(this.displayEnd()))}),this.destroyRef.onDestroy(()=>{++this.resolverToken,this.clearScheduledClose()})}reset(){let t=this.isOpen();this.clearScheduledClose(),this.isOpen.set(!1),super.reset(),this.clearPendingEdit(),this.fieldFocused.set(!1),this.draftValue.set(this.internalValue()),this.typedText.set(this.formatValue(this.internalValue())),this.typedStart.set(this.displayStart()),this.typedEnd.set(this.displayEnd()),t&&this.openChange.emit(!1)}open(){if(this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;this.clearScheduledClose(),this.draftValue.set(this.internalValue()),this.viewDate.set(this.startAt());let t=this.originElement();this.originElement.set(t?.isConnected&&this.nativeElement.contains(t)?t:this.nativeElement.querySelector(`.bx-date-trigger`)),this.isOpen.set(!0),this.openChange.emit(!0)}close(){this.isOpen()&&(this.clearScheduledClose(),this.isOpen.set(!1),this.markAsTouched(),this.openChange.emit(!1))}apply(){let t=this.draftValue();this.effectiveDisabled()||this.isReadonly()||t!==null&&!Array.isArray(t)&&!this.isDraftComplete(t)||this.commitDraft(t)&&this.close()}cancel(){this.draftValue.set(this.internalValue()),this.parseError()||(this.textEdited.set(!1),this.typedText.set(this.formatValue(this.internalValue())),this.typedStart.set(this.formatEndpoint(this.rangeStart(this.internalValue()))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(this.internalValue())))),this.close()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.draftValue.set(null),this.clearPendingEdit(),this.parseError.set(null),this.updateValue(null),this.valueCommit.emit(null),this.close(),this.focus({preventScroll:!0}))}goToToday(){this.viewDate.set(this.todayIso())}reloadAvailability(){this.effectiveDisabled()||this.isReadonly()||this.availabilityForCalendar()?.loading||(this.isOpen()?this.lastRequest&&this.onAvailabilityRequest(s(r({},this.lastRequest),{revision:this.lastRequest.revision+1,source:`initial`})):this.open())}retryAvailability(){if(!this.lastRequest)return;let t=s(r({},this.lastRequest),{revision:this.lastRequest.revision+1,source:`retry`});this.retry.emit(t),this.runResolver(t)}clearPendingEdit(){super.clearPendingEdit(),this.typedText.set(``),this.typedStart.set(``),this.typedEnd.set(``),this.textEdited.set(!1),this.parseError.set(null)}onFieldFocus(){this.fieldFocused.set(!0)}onFieldBlur(t){t.relatedTarget instanceof Node&&this.nativeElement.contains(t.relatedTarget)||(this.fieldFocused.set(!1),this.markAsTouched())}onEscape(t){this.isOpen()&&(t.preventDefault(),this.cancel())}onTriggerClick(t){if(this.isReadonly())return;let e=t.currentTarget;e instanceof HTMLElement&&this.originElement.set(e.closest(`.bx-date-field`)??e),this.isOpen()?this.close():this.open()}onCalendarRangeStart(t){this.clearScheduledClose(),this.draftValue.set({start:t,end:null}),this.typedStart.set(this.formatEndpoint(t)),this.typedEnd.set(``),this.parseError.set(null)}onCalendarValueChange(t){this.draftValue.set(t),this.textEdited.set(!1),this.parseError.set(null),this.editable()&&(this.typedText.set(this.formatValue(t)),ED(t)&&(this.typedStart.set(this.formatEndpoint(t.start)),this.typedEnd.set(this.formatEndpoint(t.end)))),this.maybeImmediateCommit(t)}onPeriodPresetSelect(t){let e=this.safeResolvePreset(t);e&&(this.draftValue.set(e),this.editable()&&this.typedText.set(this.formatValue(e)),this.onCalendarValueChange(e))}onTypedInput(t){let e=t.target;this.textEdited.set(!0),this.typedText.set(e.value),this.parseError.set(null)}onTypedBlur(){this.commitTypedValue(),this.markAsTouched()}onTypedKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitTypedValue()):t.key===`ArrowDown`&&!this.isOpen()&&(t.preventDefault(),this.open())}onRangeStartInput(t){let e=t.target;this.textEdited.set(!0),this.typedStart.set(e.value),this.parseError.set(null)}onRangeEndInput(t){let e=t.target;this.textEdited.set(!0),this.typedEnd.set(e.value),this.parseError.set(null)}onRangeStartBlur(){this.commitRangeEndpoint(`start`),this.markAsTouched()}onRangeEndBlur(){this.commitRangeEndpoint(`end`),this.markAsTouched()}onRangeKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitRangeEndpoint(`start`),this.commitRangeEndpoint(`end`)):t.key===`ArrowDown`&&!this.isOpen()&&(t.preventDefault(),this.open())}formatChipLabel(t){return this.formatEndpoint(t)}onSelectionRejected(t){this.parseError.set(t)}onVisibleRange(t){this.visibleRangeChange.emit(t)}onAvailabilityRequest(t){this.lastRequest=t,t.source===`retry`?this.retry.emit(t):this.request.emit(t),this.runResolver(t)}todayIso(){let t=new Intl.DateTimeFormat(`en-CA`,{timeZone:this.settings().timeZone,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(this.clock.now()),e=n=>t.find(o=>o.type===n)?.value??``;return`${e(`year`)}-${e(`month`)}-${e(`day`)}`}defaultPlaceholder(){return this.parseFormats()[0]??this.patternForMode(this.modeInfo().period)}formatValue(t){if(!t)return``;if(typeof t==`string`)return this.formatEndpoint(t);if(Array.isArray(t)){if(!t.length)return``;let e=this.formatEndpoint(t[0]),n=t.length-1;return n>0?`${e} +${n} ${this.resolvedMoreDatesLabel()}`:e}if(wD(t)){let e=this.formatEndpoint(t.start),n=this.formatEndpoint(t.end);return t.start===t.end?e:`${e} ${this.settings().rangeSeparator} ${n}`}if(ED(t)){let e=t.start?this.formatEndpoint(t.start):``,n=t.end?this.formatEndpoint(t.end):``;return e&&n?`${e} ${this.settings().rangeSeparator} ${n}`:e||n}return``}formatEndpoint(t){if(!t)return``;let e=this.modeInfo(),n=this.patternForMode(e.period);if(e.period===`week`){let o=sJ(this.mode(),t,this.settings().weekStartsOn);return o?.start&&o.end?`${nD(o.start,n,this.formatContext())} ${this.settings().rangeSeparator} ${nD(o.end,n,this.formatContext())}`:nD(t,n,this.formatContext())}return nD(t,n,this.formatContext())}patternForMode(t){return t===`month`?this.settings().monthFormat:t===`quarter`?this.settings().quarterFormat:t===`year`?this.settings().yearFormat:this.settings().dateFormat}rangeOf(t){return sJ(this.mode(),t,this.settings().weekStartsOn)}rangeStart(t){return this.rangeOf(t)?.start??null}rangeEnd(t){return this.rangeOf(t)?.end??null}isDraftComplete(t){return t?typeof t==`string`||Array.isArray(t)?!0:wD(t)||ED(t)?!!t.start&&!!t.end:!1:!1}maybeImmediateCommit(t){this.isDraftComplete(t)&&this.commitDraft(t)&&this.mode()!==`multiple`&&this.closeOnSelect()&&this.scheduleClose()}scheduleClose(){this.clearScheduledClose(),this.closeTimer=setTimeout(()=>{this.closeTimer=void 0,this.close()},120)}clearScheduledClose(){this.closeTimer!==void 0&&(clearTimeout(this.closeTimer),this.closeTimer=void 0)}commitDraft(t){if(this.effectiveDisabled()||this.isReadonly())return!1;let e=this.validateDraft(t);if(!e.valid)return this.parseError.set(e.message),this.parseFailed.emit(this.dateValidationMessage(e.message)),!1;let n=e.value??t;return this.parseError.set(null),this.textEdited.set(!1),this.draftValue.set(n),this.editable()&&(this.typedText.set(this.formatValue(n)),this.typedStart.set(this.formatEndpoint(this.rangeStart(n))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(n)))),JSON.stringify(n)!==JSON.stringify(this.internalValue())&&(this.updateValue(n),this.valueCommit.emit(n)),!0}validateDraft(t){if(t===null||Array.isArray(t)&&t.length===0)return{valid:!0,message:``};if(!this.isDraftComplete(t))return{valid:!1,message:`incomplete`};let e=typeof t==`string`&&this.modeInfo().period===`week`?Qr$1(t,`week`,this.settings().weekStartsOn):null,n=e?sj(e.start,e.end):typeof t==`string`?[t]:Array.isArray(t)?t:[],o=this.selectionLimit();for(let a of n){if(!Se(a))return{valid:!1,message:`parse`};let r=Ng(a,this.restrictionConfig());if(r.disabled)return{valid:!1,message:r.reason??`endpoint`}}if(Array.isArray(t)&&o!==null&&t.length>o)return{valid:!1,message:`limit`};if(ED(t)&&t.start&&t.end){if(t.start>t.end)return{valid:!1,message:`order`};let a=this.modeInfo().period===`week`?Qr$1(t.end,`week`,this.settings().weekStartsOn).end:t.end,r$7=cte(t.start,a,this.restrictionConfig(),{crossingPolicy:this.crossingPolicy(),minLength:this.minRangeLength(),maxLength:this.maxRangeLength(),allowSameDay:this.allowSameDay()});if(!r$7.valid){let u=Ng(t.start,this.restrictionConfig()).reason??Ng(a,this.restrictionConfig()).reason;return{valid:!1,message:r$7.reason===`endpoint`?u??`endpoint`:r$7.reason??`endpoint`}}return this.modeInfo().period===`week`&&r$7.range.end!==a?{valid:!1,message:`crossing`}:{valid:!0,message:``,value:wD(t)?t:s(r({},t),{start:r$7.range.start,end:r$7.range.end})}}return{valid:!0,message:``}}dateValidationMessage(t){let e=this.invalidSelectionLabel();if(e!==void 0)return zee(e,this.i18n);let n=this.draftValue(),o=ED(n)?n.start:null,a={format:this.defaultPlaceholder(),min:this.min(),max:this.max(),start:o,minFormatted:this.formatEndpoint(this.min()??null),maxFormatted:this.formatEndpoint(this.max()??null),startFormatted:this.formatEndpoint(o),minLength:this.minRangeLength(),maxLength:this.maxRangeLength(),limit:this.selectionLimit()};return _t({kind:hs[t]??`dateDisabled`,context:a},this.errorMessages(),r(r({},gs),this.formSettingsService.settings().errorMessages),this.i18n)}defaultPresets(){let t=this.modeInfo(),e=t.period;return t.isRange?nte():[-1,0,1].map(n=>({id:`relative-${n}`,label:e?`${n<0?`Previous`:n>0?`Next`:`This`} ${e}`:n<0?`Yesterday`:n>0?`Tomorrow`:`Today`,resolve:o=>e===`year`?o.calendar.addYears(o.today,n,o.locale):e===`month`||e===`quarter`?o.calendar.addMonths(o.today,n*(e===`quarter`?3:1),o.locale):me(o.today,n*(e===`week`?7:1))}))}normalizePresetValue(t){if(!t)return null;let e=this.modeInfo(),n=nJ(this.mode(),t),o=n.start,a=n.end??o;if(!o||!a)return null;if(e.selection===`multiple`)return Array.isArray(t)?t:sj(o,a);let r=u=>e.period?Qr$1(u,e.period,this.settings().weekStartsOn).start:u;return e.isRange?iJ(this.mode(),r(o),r(a),this.settings().weekStartsOn):r(a)}safeResolvePreset(t){try{return this.normalizePresetValue(t.resolve(this.presetContext()))}catch{return null}}commitTypedValue(){if(!this.editable()||!this.textEdited()||this.effectiveDisabled()||this.isReadonly())return;let t=this.typedText().trim();if(!t){this.commitDraft(null);return}let e=this.parseTypedText(t);if(!e){this.parseError.set(`parse`),this.parseFailed.emit(t);return}this.draftValue.set(e),this.commitDraft(e)}commitRangeEndpoint(t){if(!this.textEdited()||!this.editable()||this.effectiveDisabled()||this.isReadonly())return;let e=this.typedStart().trim(),n=this.typedEnd().trim();if(!e&&!n){this.commitDraft(null);return}let o=e?this.parseSingleDate(e):null,a=n?this.parseSingleDate(n):null;if(e&&!o||n&&!a){this.parseError.set(`parse`),this.parseFailed.emit(t===`start`?e:n);return}let r=this.modeInfo().period,u=r&&o&&a?{start:o,end:a,kind:r}:{start:o,end:a};this.draftValue.set(u),o&&a&&this.commitDraft(u)?(this.typedStart.set(this.formatEndpoint(this.rangeStart(this.draftValue()))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(this.draftValue())))):(!o||!a)&&this.parseError.set(`incomplete`)}parseTypedText(t){let e=this.mode(),n=this.settings().rangeSeparator,o=this.modeInfo();if(o.selection===`range`){let a=t.split(n).map(m=>m.trim());if(a.length<2)return null;let r=this.parseSingleDate(a[0]),u=this.parseSingleDate(a[1]);return!r||!u?null:e===`range`?{start:r,end:u}:{start:r,end:u,kind:o.period??`month`}}if(e===`multiple`){let a=t.split(`,`).map(r=>this.parseSingleDate(r.trim()));return a.length&&a.every(r=>r!==null)?[...new Set(a)].sort():null}return this.parseSingleDate(t)}parseSingleDate(t){if(this.settings().allowNaturalLanguage){let o=kQ(t,{now:this.clock.now(),timeZone:this.settings().timeZone,locale:this.settings().locale,calendar:this.adapter(),weekStartsOn:this.settings().weekStartsOn});if(o.value)return this.modeInfo().period===`week`?Qr$1(o.value,`week`,this.settings().weekStartsOn).start:o.value}let e={locale:this.settings().locale,calendar:this.adapter()};if(this.modeInfo().period===`week`){let o=t.split(this.settings().rangeSeparator),a=o.length===2?ete(o[1].trim(),this.settings().dateFormat,e).value:null,r=a?Qr$1(a,`week`,this.settings().weekStartsOn).start:null;if(r&&this.formatEndpoint(r)===t.trim())return r}let n=this.parseFormats().length?this.parseFormats():this.modeInfo().period?[this.patternForMode(this.modeInfo().period),this.settings().dateFormat]:[this.settings().dateFormat,`yyyy-MM-dd`];for(let o of n){let a=ete(t,o,e,this.modeInfo().period??void 0);if(a.value)return this.modeInfo().period===`week`?Qr$1(a.value,`week`,this.settings().weekStartsOn).start:a.value}return null}async runResolver(t){let e=this.resolver();if(!e||this.availability())return;let n=++this.resolverToken,o=`${t.calendar}|${t.locale}|${t.timeZone}`;o!==this.resolverContext&&this.availabilityState.set(void 0),this.resolverContext=o,this.availabilityState.set({dates:this.availabilityState()?.dates??[],loading:!0,revision:t.revision});try{let a=await e(t);if(n!==this.resolverToken)return;this.availabilityState.set({dates:fs(this.availabilityState()?.dates,a?.dates??[],t),loading:!1,revision:t.revision,retryable:!0})}catch{if(n!==this.resolverToken)return;this.availabilityState.set({dates:this.availabilityState()?.dates??[],loading:!1,error:this.loadErrorMessage(),retryable:!0,revision:t.revision})}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-date-picker`]],viewQuery:function(e,n){e&1&&Ak(n.panelTemplate,Rp,5),e&2&&Mb$1()},inputs:{mode:[1,`mode`],pickerIconTemplate:[1,`pickerIconTemplate`],pickerIcon:[1,`pickerIcon`],openPickerLabel:[1,`openPickerLabel`],startAt:[1,`startAt`],startView:[1,`startView`],parseFormats:[1,`parseFormats`],locale:[1,`locale`],calendarId:[1,`calendarId`],timeZone:[1,`timeZone`],weekStartsOn:[1,`weekStartsOn`],minimalDaysInFirstWeek:[1,`minimalDaysInFirstWeek`],dateFormat:[1,`dateFormat`],allowNaturalLanguage:[1,`allowNaturalLanguage`],editable:[1,`editable`],presentation:[1,`presentation`],weekdayNameFormat:[1,`weekdayNameFormat`],monthNameFormat:[1,`monthNameFormat`],months:[1,`months`],separateFields:[1,`separateFields`],commitPolicy:[1,`commitPolicy`],closeOnSelect:[1,`closeOnSelect`],clearable:[1,`clearable`],presets:[1,`presets`],presetsPlacement:[1,`presetsPlacement`],min:[1,`min`],max:[1,`max`],disabledDates:[1,`disabledDates`],disabledIntervals:[1,`disabledIntervals`],disabledWeekdays:[1,`disabledWeekdays`],dateFilter:[1,`dateFilter`],crossingPolicy:[1,`crossingPolicy`],minRangeLength:[1,`minRangeLength`],maxRangeLength:[1,`maxRangeLength`],allowSameDay:[1,`allowSameDay`],selectionLimit:[1,`selectionLimit`],availability:[1,`availability`],resolver:[1,`resolver`],loadingLabel:[1,`loadingLabel`],retryLabel:[1,`retryLabel`],loadErrorMessage:[1,`loadErrorMessage`],invalidSelectionLabel:[1,`invalidSelectionLabel`],applyLabel:[1,`applyLabel`],cancelLabel:[1,`cancelLabel`],clearLabel:[1,`clearLabel`],todayLabel:[1,`todayLabel`],presetsLabel:[1,`presetsLabel`],showToday:[1,`showToday`],showTodayButton:[1,`showTodayButton`],startLabel:[1,`startLabel`],endLabel:[1,`endLabel`],moreDatesLabel:[1,`moreDatesLabel`],selectedDatesLabel:[1,`selectedDatesLabel`],clearTooltip:[1,`clearTooltip`],visibleTagCount:[1,`visibleTagCount`],tagConfig:[1,`tagConfig`],overflowTagConfig:[1,`overflowTagConfig`],dayTemplate:[1,`dayTemplate`]},outputs:{viewChange:`viewChange`,monthSelected:`monthSelected`,yearSelected:`yearSelected`,valueCommit:`valueCommit`,draftChange:`draftChange`,openChange:`openChange`,visibleRangeChange:`visibleRangeChange`,request:`request`,retry:`retry`,parseFailed:`parseFailed`},features:[vt$1],ngContentSelectors:Ap,decls:14,vars:21,consts:[[`retryAction`,``],[`panelTemplate`,``],[`trigger`,``],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`error`,`subscriptSizing`,`forId`],[1,`bx-date-field`,3,`focusin`,`focusout`],[`role`,`group`,1,`bx-date-range-fields`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,`is-range`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`type`,`button`,`bxSurface`,``,1,`bx-date-trigger`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`,`id`,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-date-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[3,`dismiss`,`panelId`,`panelWidth`,`open`,`presentation`,`origin`,`content`,`ariaLabel`,`panelClass`],[`bxSurface`,``,1,`bx-date-trigger`,`is-range-endpoint`,`has-label`,3,`bxSurfaceGlassiness`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`bxSurface`,``,1,`bx-date-trigger`,`is-range-endpoint`,`has-label`,3,`bxSurfaceGlassiness`],[1,`bx-floating-label`],[`aria-hidden`,`true`,1,`bx-field-required`],[`role`,`combobox`,`aria-autocomplete`,`none`,`aria-haspopup`,`dialog`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`aria-haspopup`,`dialog`,1,`bx-date-endpoint-value`,`bx-date-value`,3,`id`,`disabled`],[`type`,`button`,`bxFieldAction`,``,1,`bx-date-trigger-icon-button`,3,`click`,`disabled`],[`size`,`16`,3,`name`,`contentTemplate`,`decorative`],[`role`,`combobox`,`aria-autocomplete`,`none`,`aria-haspopup`,`dialog`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`aria-haspopup`,`dialog`,1,`bx-date-endpoint-value`,`bx-date-value`,3,`click`,`keydown.escape`,`id`,`disabled`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,`is-range`,3,`bxSurfaceGlassiness`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`value`,`id`,`disabled`,`readOnly`],[`aria-hidden`,`true`,1,`bx-date-range-separator`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`value`,`disabled`,`readOnly`],[`aria-hidden`,`true`,3,`value`],[3,`size`,`decorative`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,3,`bxSurfaceGlassiness`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`bxSurface`,``,1,`bx-date-trigger`,3,`click`,`keydown.arrowdown`,`keydown.escape`,`blur`,`bxSurfaceGlassiness`,`id`,`disabled`],[1,`bx-date-value`],[1,`bx-selected-tags`],[`bxTruncate`,``,3,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-date-trigger-icon`,3,`value`],[3,`text`,`config`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-date-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`,3,`decorative`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`rotate-cw`,`size`,`16`,3,`decorative`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`bx-date-panel-content`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`],[1,`bx-date-panel-body`],[1,`bx-date-presets`],[1,`bx-date-calendar-column`],[3,`visibleRangeChange`,`viewChange`,`monthSelected`,`yearSelected`,`rangeStart`,`valueChange`,`selectionRejected`,`requestAvailability`,`retryAvailability`,`startView`,`mode`,`value`,`viewDate`,`months`,`retryTemplate`,`weekdayNameFormat`,`monthNameFormat`,`locale`,`calendarId`,`timeZone`,`weekStartsOn`,`minimalDaysInFirstWeek`,`min`,`max`,`disabledDates`,`disabledIntervals`,`disabledWeekdays`,`dateFilter`,`crossingPolicy`,`minRangeLength`,`maxRangeLength`,`allowSameDay`,`selectionLimit`,`readOnly`,`availability`,`dayTemplate`,`showToday`,`showTodayButton`,`todayLabel`,`loadingLabel`,`retryLabel`],[3,`presetSelect`,`presets`,`context`,`activeValue`,`horizontal`,`ariaLabel`]],template:function(e,n){if(e&1&&(xd$1(Lp),hr$2(0,`bx-form-field`,3)(1,`div`,4),xo$1(`focusin`,function(){return n.onFieldFocus()})(`focusout`,function(a){return n.onFieldBlur(a)}),Ra(2,qp,3,2,`div`,5)(3,Xp,9,49,`div`,6)(4,nb,6,35,`div`,7)(5,pb,8,34,`button`,8),Ra(6,bb,2,5,`button`,9),$r$1(),hr$2(7,`bx-picker-surface`,10),xo$1(`dismiss`,function(){return n.cancel()}),$r$1(),fd$1(8,mb,3,2,`ng-template`,null,0,uR)(10,fb,6,38,`ng-template`,null,1,uR),yd$1(12,0,Fp),yd$1(13,1,Vp),$r$1()),e&2){let o=gA(11);zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`error`,n.parseError()?n.resolvedInvalidLabel():n.error())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`has-clear`,n.showClear()),cd$1(),Na(n.rangeFieldLayout()===`separate`?2:n.editable()&&n.isRangeMode()&&!n.modeInfo().isPeriod?3:n.editable()&&!n.isRangeMode()&&n.mode()!==`multiple`?4:5),cd$1(4),Na(n.showClear()?6:-1),cd$1(),zo$1(`panelId`,n.controlId()+`-panel`)(`panelWidth`,n.panelWidth())(`open`,n.isOpen())(`presentation`,n.surfacePresentation())(`origin`,n.panelOrigin())(`content`,o)(`ariaLabel`,n.resolvedLabel()||n.resolvedDatePlaceholder())(`panelClass`,n.panelClass())}},dependencies:[Ve,Ju$1,JD,we,jl$1,Fi,he,r_,$t,xn,pl$1,Wt,xt],styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 100%;
}
.bx-date-field[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: stretch;
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-date-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: 3.85rem;
  box-sizing: border-box;
  padding: 0;
  padding-inline-end: max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2);
  border: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  background-color: var(--%NS%bx-bg-neutral);
  color: var(--%NS%bx-text-heading);
  font: inherit;
  font-size: 1rem;
  text-align: start;
  cursor: pointer;
  outline: none;
}
.bx-date-trigger[_ngcontent-%COMP%]:hover:not(:disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-date-trigger[_ngcontent-%COMP%]:disabled {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
  cursor: not-allowed;
}
.bx-date-trigger.is-readonly[_ngcontent-%COMP%] {
  cursor: default;
}
.bx-date-trigger[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-end: -1px;
  block-size: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  z-index: 2;
}
.bx-date-trigger[_ngcontent-%COMP%]:focus-within:not(.is-disabled, .is-readonly)::after, 
.bx-date-trigger.is-open[_ngcontent-%COMP%]::after, 
.bx-date-trigger[_ngcontent-%COMP%]:focus-visible:not(:disabled)::after {
  transform: scaleX(1);
}
.bx-date-trigger.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-date-trigger.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-date-trigger.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background-color: transparent;
}
.bx-date-trigger.is-range-endpoint[_ngcontent-%COMP%] {
  min-inline-size: 0;
  flex: 1 1 0;
}
.bx-date-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-date-trigger[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-date-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-date-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-date-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-date-trigger[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-date-trigger[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-date-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled) {
  outline: none;
}
.bx-date-trigger[data-bx-surface].is-readonly[_ngcontent-%COMP%] {
  border-bottom-style: dashed;
  color: var(--%NS%bx-text-secondary);
}
.bx-date-trigger[data-bx-surface].is-disabled[_ngcontent-%COMP%] {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
  cursor: not-allowed;
}
.bx-date-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-date-value[_ngcontent-%COMP%] {
  block-size: 3.85rem;
  flex: 1;
  min-inline-size: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 3.85rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.4;
}
.bx-date-value.is-placeholder[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.bx-date-trigger-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
  color: var(--%NS%bx-text-secondary);
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-date-trigger-icon-button[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-date-trigger-icon-button[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-date-trigger-icon-button[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-date-trigger-icon-button[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-date-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-date-trigger.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-date-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-date-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-date-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder, .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-date-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-date-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-date-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
    transition: none;
  }
}
.bx-floating-label[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-10, 2.5rem);
  inset-block-start: 50%;
  display: flex;
  align-items: baseline;
  min-inline-size: 0;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  pointer-events: none;
  z-index: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    inset-block-start 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-date-trigger.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  inset-block-start: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-date-trigger[_ngcontent-%COMP%]:focus-within:not(.is-readonly, .is-disabled)   .bx-floating-label[_ngcontent-%COMP%], 
.bx-date-trigger.is-open[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-date-trigger.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
@media (prefers-reduced-motion: reduce) {
  .bx-floating-label[_ngcontent-%COMP%] {
    transition: none;
  }
}
.bx-field-required[_ngcontent-%COMP%] {
  margin-inline-start: 0.125rem;
  color: var(--%NS%bx-text-secondary);
}
.bx-date-input[_ngcontent-%COMP%] {
  flex: 1 1 0;
  inline-size: 0;
  min-inline-size: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 3.85rem;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  outline: none;
}
.bx-date-input[_ngcontent-%COMP%]::placeholder {
  color: var(--%NS%bx-text-secondary);
}
.bx-date-field.has-clear[_ngcontent-%COMP%]   .bx-date-input[_ngcontent-%COMP%], 
.bx-date-field.has-clear[_ngcontent-%COMP%]   .bx-date-value[_ngcontent-%COMP%] {
  padding-inline-end: calc(var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) + var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem)));
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-date-clear.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-date-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-date-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-date-clear.bx-btn[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-end: calc(var(--%NS%bx-border-width, 1px) + max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2) + var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) + var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem)));
  transform: translateY(-50%);
  z-index: 3;
}
.bx-date-range-fields[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  inline-size: 100%;
  min-inline-size: 0;
}
.bx-date-range-separator[_ngcontent-%COMP%] {
  flex-shrink: 0;
  color: var(--%NS%bx-text-secondary);
}
.bx-date-trigger.is-editable.is-range[_ngcontent-%COMP%]   .bx-date-input[_ngcontent-%COMP%] {
  flex: 1 1 0;
  min-inline-size: 0;
}
.bx-date-trigger.is-editable.is-range[_ngcontent-%COMP%]   .bx-date-range-separator[_ngcontent-%COMP%] {
  padding-inline: var(--%NS%bx-space-1, 0.25rem);
}
.bx-date-trigger.is-editable.is-range[_ngcontent-%COMP%]   .bx-date-input[_ngcontent-%COMP%]:nth-of-type(2) {
  padding-inline-start: var(--%NS%bx-space-1, 0.25rem);
}
.bx-date-panel[_ngcontent-%COMP%] {
  display: block;
  inline-size: min(94vw, 44rem);
  max-inline-size: 100%;
  box-sizing: border-box;
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-date-panel.is-drawer[_ngcontent-%COMP%] {
  inline-size: 100%;
}
.bx-date-panel-content[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-date-panel-content[data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-date-panel-content[data-bx-surface][data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-date-panel-content[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
}
.bx-date-panel-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  inline-size: 100%;
  box-sizing: border-box;
  background: var(--%NS%bx-glass-surface, var(--%NS%bx-bg-surface));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  overflow: hidden;
  max-block-size: min(86dvh, 48rem);
}
.bx-date-panel-content.is-drawer[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-opaque-surface: transparent;
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  background: transparent;
  max-block-size: min(82dvh, 44rem);
}
.bx-date-panel-body[_ngcontent-%COMP%] {
  display: flex;
  align-items: stretch;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  flex: 1 1 auto;
  min-block-size: 0;
  overflow: hidden;
}
.bx-date-presets[_ngcontent-%COMP%] {
  contain: size;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-1, 0.25rem);
  inline-size: 11.5rem;
  flex-shrink: 0;
  border-inline-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
  padding-inline-end: var(--%NS%bx-space-2, 0.5rem);
  min-block-size: 0;
  max-block-size: 100%;
  overflow: hidden;
}
.bx-date-calendar-column[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  flex: 1;
  min-inline-size: 0;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}
@media (max-width: 768px) {
  .bx-date-panel-body[_ngcontent-%COMP%] {
    flex-direction: column;
    padding: var(--%NS%bx-space-2, 0.5rem);
    overflow-y: auto;
  }
  .bx-date-presets[_ngcontent-%COMP%] {
    contain: none;
    inline-size: 100%;
    max-block-size: none;
    overflow: visible;
    border-inline-end: 0;
    border-block-end: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-subtle);
    padding-inline-end: 0;
    padding-block-end: var(--%NS%bx-space-2, 0.5rem);
  }
  .bx-date-calendar-column[_ngcontent-%COMP%] {
    overflow: visible;
  }
}
.bx-date-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-date-value[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-date-trigger[_ngcontent-%COMP%]:disabled, 
.bx-date-trigger.is-disabled[_ngcontent-%COMP%] {
  pointer-events: none;
}
.bx-date-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-date-input[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-date-range-separator.is-concealed[_ngcontent-%COMP%] {
  visibility: hidden;
}
.bx-selected-tags[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  max-inline-size: 100%;
  min-inline-size: 0;
  overflow: hidden;
}
.bx-selected-tags[_ngcontent-%COMP%]   bx-tag[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  min-inline-size: 0;
  max-inline-size: 100%;
}
.bx-selected-tags[_ngcontent-%COMP%]   .bx-overflow-tag[_ngcontent-%COMP%] {
  flex: 0 0 auto;
}
.bx-date-panel-footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border-block-start: 1px solid var(--%NS%bx-border-subtle);
  flex-shrink: 0;
}
.bx-date-endpoint-value[_ngcontent-%COMP%] {
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: inherit;
}
.bx-date-range-fields[_ngcontent-%COMP%]   .bx-date-trigger-icon-button[_ngcontent-%COMP%] {
  margin-inline-end: var(--%NS%bx-space-1, 0.25rem);
}`]})};var vs=(i,t)=>t.value+`-`+i;function Sb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,11),xo$1(`mousedown`,function(o){return o.preventDefault()})(`click`,function(o){let a=hl$1(e).$index,r=qo$1();return gl$1(r.onOptionClick(a,o))}),zA(1),$r$1()}if(i&2){let e=t.$implicit,n=t.$index,o=qo$1();zn(`height`,o.itemHeight(),`px`),eo(`is-selected`,o.isSelectedAt(n))(`is-disabled`,e.disabled),zo$1(`id`,o.wheelId+`-`+n),xr$1(`aria-hidden`,o.loopOffset()>0&&(n<o.loopOffset()||n>=o.loopOffset()*2)?!0:null)(`aria-selected`,o.isSelectedAt(n))(`aria-disabled`,e.disabled),cd$1(),Tb$1(` `,e.label,` `)}}function _b(i,t){if(i&1&&(hr$2(0,`span`,12),zA(1),$r$1()),i&2){let e=t.$implicit,n=t.$index,o=qo$1();zn(`height`,o.itemHeight(),`px`),eo(`is-selected`,o.isSelectedAt(n))(`is-disabled`,e.disabled),cd$1(),qk(e.label)}}var Vi=class i{i18n=h(yD,{optional:!0});bxA11yService=h(Uo$1);destroyRef=h(ge);position=X(0);dragging=X(!1);wheelId=`bx-time-wheel-${FX()}`;resolvedLabel=B$1(()=>zee(this.label(),this.i18n));logicalIndex=B$1(()=>{let t=this.options().findIndex(e=>e.value===this.value());return t<0?0:t});displayOptions=B$1(()=>{let t=this.options();return!this.loop()||t.length<2?t:[...t,...t,...t]});loopOffset=B$1(()=>this.loop()&&this.options().length>1?this.options().length:0);centerOffset=B$1(()=>(this.visibleItems()-1)/2*this.itemHeight());viewportHeight=B$1(()=>this.visibleItems()*this.itemHeight());trackTransform=B$1(()=>`translateY(${this.centerOffset()-this.position()*this.itemHeight()}px)`);lensTransform=B$1(()=>`translateY(${-this.position()*this.itemHeight()}px)`);options=re.required();value=Wq(null);label=re(`Time`);type=re(`minute`);loop=re(!0,{transform:Ge});disabled=re(!1,{transform:Ge});itemHeight=re(40);visibleItems=re(5);activated=vw();cancelGesture;motion;wheelTimer;wheelVelocity;wheelOptions;wheelCoordinate=0;motionPosition=0;motionVelocity=0;committedIndex=null;initialized=!1;constructor(){$e$1(()=>{let t=this.logicalIndex(),e=this.bxA11yService.isReducedMotion();if(!this.dragging()){if(this.committedIndex===t&&!e){this.committedIndex=null;return}this.animateTo(this.targetPhysicalIndex(t),!this.initialized),this.initialized=!0}}),this.destroyRef.onDestroy(()=>{this.cancelGesture?.(),clearTimeout(this.wheelTimer),this.motion?.destroy()})}step(t){if(this.disabled())return;this.cancelWheel();let e=this.options(),n=e.length;if(!n)return;let o=this.logicalIndex()+t,a=0;for(this.loop()?o=(o%n+n)%n:o=Math.max(0,Math.min(n-1,o));e[o]?.disabled&&a<n;)o=this.loop()?((o+Math.sign(t||1))%n+n)%n:Math.max(0,Math.min(n-1,o+Math.sign(t||1))),a+=1;this.commitIndex(o)}onOptionClick(t,e){this.disabled()||e.detail>0||this.commitIndex(this.wrapIndex(t))}isSelectedAt(t){return this.wrapIndex(t)===this.logicalIndex()}onKeydown(t){if(t.key===`Escape`&&(this.cancelGesture||this.wheelTimer)){t.preventDefault(),t.stopPropagation(),this.cancelGesture?.(),this.cancelWheel();return}if(this.disabled())return;let e=Math.max(1,Math.round(this.visibleItems()/2));if(t.key===`ArrowUp`)this.step(-1);else if(t.key===`ArrowDown`)this.step(1);else if(t.key===`PageUp`)this.step(-e);else if(t.key===`PageDown`)this.step(e);else if(t.key===`Home`)this.commitIndex(0);else if(t.key===`End`)this.commitIndex(this.options().length-1);else if(t.key===`Enter`||t.key===` `)this.activated.emit(this.value()??``);else return;t.preventDefault()}onWheel(t){if(this.disabled()||!this.options().length||t.ctrlKey||Math.abs(t.deltaX)>Math.abs(t.deltaY))return;t.preventDefault(),t.stopPropagation(),this.wheelTimer||(this.cancelGesture?.(),this.motion?.destroy(),this.motion=void 0,this.wheelOptions=this.options(),this.wheelCoordinate=0,this.wheelVelocity=new Yh(0,t.timeStamp),this.dragging.set(!0));let e=t.deltaY*(t.deltaMode===1?this.itemHeight():t.deltaMode===2?this.viewportHeight():1);this.wheelCoordinate+=e,this.wheelVelocity?.update(this.wheelCoordinate,t.timeStamp),this.position.set(this.constrainPosition(this.position()+e/this.itemHeight())),clearTimeout(this.wheelTimer),this.wheelTimer=setTimeout(()=>{let n=(this.wheelVelocity?.velocity(performance.now())??0)/this.itemHeight(),o=this.disabled()||this.options()!==this.wheelOptions;if(this.wheelTimer=void 0,this.wheelVelocity=void 0,this.wheelOptions=void 0,this.dragging.set(!1),o){this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1);return}this.settlePosition(this.position(),n)},80)}onPointerDown(t){if(!t.isPrimary||t.button!==0||this.disabled()||!this.options().length)return;let e=t.currentTarget;if(!(e instanceof HTMLElement))return;this.cancelGesture?.(),this.cancelWheel();let n=this.options(),o=t.clientY,a=this.position(),r=new Yh(t.clientY,t.timeStamp),u=t.pointerId,m=!1;this.motion?.destroy(),this.motion=void 0,this.dragging.set(!0),e.setPointerCapture(u);let f=F=>{if(F.pointerId!==u)return;r.update(F.clientY,F.timeStamp),Math.abs(F.clientY-o)>4&&(m=!0),F.preventDefault();let K=a+(o-F.clientY)/this.itemHeight(),te=this.constrainPosition(K);this.loop()&&(a+=te-K),this.position.set(te)},P=()=>{u=-1,e.removeEventListener(`pointermove`,f),e.removeEventListener(`pointerup`,O),e.removeEventListener(`pointercancel`,R),e.removeEventListener(`lostpointercapture`,R),this.cancelGesture=void 0,this.dragging.set(!1),e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId)},O=F=>{if(F.pointerId!==u)return;if(this.disabled()||this.options()!==n){R();return}let K=-r.velocity(F.timeStamp)/this.itemHeight(),te=this.position(),k=e.getBoundingClientRect(),z=te+(F.clientY-(k.top+k.height/2))/this.itemHeight();if(P(),!m&&this.options()[this.wrapIndex(z)]?.disabled){this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1);return}this.settlePosition(m?te:z,m?K:0)},R=()=>{P(),this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1)};this.cancelGesture=R,e.addEventListener(`pointermove`,f,{passive:!1}),e.addEventListener(`pointerup`,O),e.addEventListener(`pointercancel`,R),e.addEventListener(`lostpointercapture`,R)}commitIndex(t,e,n){let o=this.options()[t];!o||o.disabled||(this.committedIndex=t,this.animateTo(n??this.targetPhysicalIndex(t),!1,e),this.value.set(o.value),this.activated.emit(o.value))}animateTo(t,e,n){if(e||this.bxA11yService.isReducedMotion()){this.motion?.destroy(),this.motion=void 0,this.position.set(this.recenterValue(t));return}this.motion||(this.motion=es$1([this.position()],([o],[a])=>{this.motionPosition=o,this.motionVelocity=a,this.position.set(this.recenterValue(o))},wo$1.soft),this.motion.track([this.position()],[n??0])),n!==void 0&&this.motion.track([this.position()],[n]),this.motion.retarget([t],!1)}targetPhysicalIndex(t){if(!this.loop())return t;let e=this.options().length,n=this.loopOffset(),o=this.recenterValue(this.position());(this.motionPosition!==o||o!==this.position())&&(this.motion?.track([o],[this.motionVelocity]),this.position.set(o));let a=n+t,r=a;for(let u of[a-e,a+e])Math.abs(o-u)<Math.abs(o-r)&&(r=u);return r}recenterValue(t){let e=this.options().length;if(!this.loop()||e<2)return t;let n=this.loopOffset();return t>=n+e||t<n?n+((t-n)%e+e)%e:t}nearestEnabledPosition(t,e){let n=this.options().length,o=Math.round(t);for(let a=0;a<n;a++){let r=a===0?[o]:[o+a*(e||1),o-a*(e||1)];for(let u of r){let m=this.wrapIndex(u);if(!this.options()[m]?.disabled)return this.loop()?u:m}}return null}wrapIndex(t){let e=this.options().length;if(!e)return 0;let n=this.loopOffset();return this.loop()?((Math.round(t)-n)%e+e)%e:Math.max(0,Math.min(e-1,Math.round(t)-n))}constrainPosition(t){if(this.loop())return this.recenterValue(t);let e=Math.max(0,this.options().length-1),n=t<0?0:e;if(t>=0&&t<=e)return t;let o=t-n;return n+o/(1+Math.abs(o))*.75}settlePosition(t,e){let n=Math.min(12,Math.max(0,this.options().length-1)),o=t+Math.max(-n,Math.min(n,e*.24)),a=this.nearestEnabledPosition(o,Math.sign(e));a!==null?this.commitIndex(this.wrapIndex(a),e,a):this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1)}cancelWheel(){this.wheelTimer&&(clearTimeout(this.wheelTimer),this.wheelTimer=void 0,this.wheelVelocity=void 0,this.wheelOptions=void 0,this.dragging.set(!1),this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-time-wheel`]],inputs:{options:[1,`options`],value:[1,`value`],label:[1,`label`],type:[1,`type`],loop:[1,`loop`],disabled:[1,`disabled`],itemHeight:[1,`itemHeight`],visibleItems:[1,`visibleItems`]},outputs:{value:`valueChange`,activated:`activated`},decls:13,vars:24,consts:[[`viewport`,``],[1,`bx-wheel`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-wheel-viewport`,3,`keydown`,`wheel`,`pointerdown`],[1,`bx-wheel-base`],[1,`bx-wheel-track`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-wheel-option`,3,`id`,`is-selected`,`is-disabled`,`height`],[`aria-hidden`,`true`,`inert`,``,1,`bx-wheel-magnifier`],[1,`bx-wheel-lens-content`],[1,`bx-wheel-lens-track`],[1,`bx-wheel-lens-option`,3,`is-selected`,`is-disabled`,`height`],[`bxSurface`,``,`data-bx-surface`,`glass`,`bxSurfaceGlassiness`,`auto`,`bxSurfaceQuality`,`auto`,`bxSurfaceLocalRefraction`,``,`aria-hidden`,`true`,1,`bx-wheel-band`,3,`bxSurfaceLightingTarget`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-wheel-option`,3,`mousedown`,`click`,`id`],[1,`bx-wheel-lens-option`]],template:function(e,n){if(e&1&&(hr$2(0,`div`,1)(1,`div`,2,0),xo$1(`keydown`,function(a){return n.onKeydown(a)})(`wheel`,function(a){return n.onWheel(a)})(`pointerdown`,function(a){return n.onPointerDown(a)}),hr$2(3,`div`,3)(4,`div`,4),Eb$1(5,Sb,2,11,`button`,5,vs),$r$1()(),hr$2(7,`div`,6)(8,`div`,7)(9,`div`,8),Eb$1(10,_b,2,7,`span`,9,vs),$r$1()()(),Oa(12,`div`,10),$r$1()()),e&2){let o=gA(2);zn(`--%NS%bx-wheel-item-height`,n.itemHeight(),`px`)(`--%NS%bx-wheel-center-offset`,n.centerOffset(),`px`),eo(`is-dragging`,n.dragging())(`is-disabled`,n.disabled()),cd$1(),zn(`height`,n.viewportHeight(),`px`),xr$1(`aria-label`,n.resolvedLabel())(`aria-activedescendant`,n.options().length?n.wheelId+`-`+(n.loopOffset()+n.logicalIndex()):null)(`aria-disabled`,n.disabled()),cd$1(3),zn(`transform`,n.trackTransform()),cd$1(),Cb$1(n.displayOptions()),cd$1(2),zn(`height`,n.itemHeight(),`px`),cd$1(2),zn(`transform`,n.lensTransform()),cd$1(),Cb$1(n.displayOptions()),cd$1(2),zn(`height`,n.itemHeight(),`px`),zo$1(`bxSurfaceLightingTarget`,o)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)}},dependencies:[JD],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  flex: 1 1 0;
}
.bx-wheel[_ngcontent-%COMP%] {
  position: relative;
  display: block;
  min-inline-size: 0;
  -webkit-user-select: none;
  user-select: none;
  border: 0;
}
.bx-wheel-viewport[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  outline: none;
  cursor: grab;
  touch-action: pan-x;
  perspective: 48rem;
}
.bx-wheel-viewport[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-wheel.is-dragging[_ngcontent-%COMP%]   .bx-wheel-viewport[_ngcontent-%COMP%] {
  cursor: grabbing;
}
.bx-wheel.is-disabled[_ngcontent-%COMP%]   .bx-wheel-viewport[_ngcontent-%COMP%] {
  cursor: default;
  opacity: 0.6;
}
.bx-wheel-base[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  -webkit-mask-image:
    linear-gradient(
      to bottom,
      transparent 0%,
      black 24%,
      black 76%,
      transparent 100%),
    linear-gradient(
      to bottom,
      black var(--%NS%bx-wheel-center-offset),
      transparent var(--%NS%bx-wheel-center-offset),
      transparent calc(var(--%NS%bx-wheel-center-offset) + var(--%NS%bx-wheel-item-height)),
      black calc(var(--%NS%bx-wheel-center-offset) + var(--%NS%bx-wheel-item-height)));
  mask-image:
    linear-gradient(
      to bottom,
      transparent 0%,
      black 24%,
      black 76%,
      transparent 100%),
    linear-gradient(
      to bottom,
      black var(--%NS%bx-wheel-center-offset),
      transparent var(--%NS%bx-wheel-center-offset),
      transparent calc(var(--%NS%bx-wheel-center-offset) + var(--%NS%bx-wheel-item-height)),
      black calc(var(--%NS%bx-wheel-center-offset) + var(--%NS%bx-wheel-item-height)));
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
.bx-wheel-track[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  transition: none;
  will-change: transform;
  transform-style: preserve-3d;
}
.bx-wheel-option[_ngcontent-%COMP%], 
.bx-wheel-lens-option[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--%NS%bx-text-secondary);
  font: inherit;
  font-size: 1.125rem;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.bx-wheel-option.is-selected[_ngcontent-%COMP%], 
.bx-wheel-lens-option.is-selected[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-primary);
  font-weight: 600;
  opacity: 1;
}
.bx-wheel-option.is-disabled[_ngcontent-%COMP%], 
.bx-wheel-lens-option.is-disabled[_ngcontent-%COMP%] {
  opacity: 0.25;
  cursor: not-allowed;
  text-decoration: line-through;
}
.bx-wheel-band[_ngcontent-%COMP%] {
  --%NS%bx-refraction-strength: var(--%NS%bx-wheel-refraction-strength, 0.46);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-wheel-refraction-dispersion, 0.22);
  --%NS%bx-refraction-depth-scale: var(--%NS%bx-wheel-refraction-depth-scale, 1.5);
  --%NS%bx-refraction-default-max-displacement: var(--%NS%bx-space-8, 2rem);
  --%NS%bx-refraction-reflection-opacity: 0;
  --%NS%bx-refraction-saturation: 1;
  --%NS%bx-refraction-contrast: 1;
  --%NS%bx-glass-surface: var(--%NS%bx-wheel-band-background, var(--%NS%bx-bg-element));
  --%NS%bx-glass-opaque-surface: var(--%NS%bx-bg-element);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: transparent;
  --%NS%bx-glass-opacity: var(--%NS%bx-wheel-band-opacity, 0.12);
  --%NS%bx-refraction-min-blur: 0.25px;
  --%NS%bx-glass-blur: 0px;
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-wheel-band-opacity, 0.12);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-md, 0.5rem);
  --%NS%bx-glass-decoration-opacity: 1;
  --%NS%bx-glass-rim-visibility: 0.55;
  --%NS%bx-glass-rim-opacity: 1;
  --%NS%bx-glass-shadow: none;
  position: absolute;
  inset-inline: var(--%NS%bx-space-1, 0.25rem);
  inset-block-start: 50%;
  block-size: 2.5rem;
  translate: 0 -50%;
  border-radius: var(--%NS%bx-glass-radius);
  border: 0;
  background: var(--%NS%bx-glass-opaque-surface);
  outline: 1px solid var(--%NS%bx-wheel-band-border, color-mix(in srgb, var(--%NS%bx-text-primary) 14%, transparent));
  outline-offset: -1px;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.bx-wheel-band[data-bx-refraction=true][_ngcontent-%COMP%] {
  z-index: 3;
}
.bx-wheel.is-disabled[_ngcontent-%COMP%]   .bx-wheel-band[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-element);
  --%NS%bx-glass-edge: var(--%NS%bx-border-subtle);
  background: var(--%NS%bx-bg-element);
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  .bx-wheel-band[_ngcontent-%COMP%] {
    background: var(--%NS%bx-bg-element);
    border-color: var(--%NS%bx-border-strong);
  }
}
.bx-wheel-magnifier[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: var(--%NS%bx-space-1, 0.25rem);
  inset-block-start: 50%;
  translate: 0 -50%;
  overflow: hidden;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  pointer-events: none;
  z-index: 2;
}
.bx-wheel-lens-content[_ngcontent-%COMP%] {
  block-size: 100%;
  transform: scale(var(--%NS%bx-wheel-magnification, 1.3));
  transform-origin: center;
}
.bx-wheel-lens-track[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.bx-wheel-lens-option[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  opacity: 1;
}
@media (forced-colors: active) {
  .bx-wheel-band[_ngcontent-%COMP%] {
    z-index: 0;
  }
}`]})};var ys={timeFormat:({params:i})=>`Enter a time in the ${i.format} format.`,timeRange:({params:i})=>i.hourCycle===12?`Use an hour from 1 to 12 with AM or PM, and minutes and seconds from 00 to 59.`:`Use an hour from 00 to 23, and minutes and seconds from 00 to 59.`,timeMin:({params:i})=>`The time cannot be before ${i.minFormatted}.`,timeMax:({params:i})=>`The time cannot be after ${i.maxFormatted}.`,timeDisabled:`This time is unavailable. Choose another time.`,timeAvailability:`This time has not been confirmed as available. Retry loading the available times.`,timeLoading:`Wait for the available times to finish loading.`,timeStep:({params:i})=>`Use increments of ${i.minuteStep} minutes, ${i.secondStep} seconds and ${i.millisecondStep} milliseconds.`};function Ln(i){return String(i).padStart(2,`0`)}function Ss(i){let t=i<0?`-`:`+`,e=Math.abs(i);return`GMT${t}${Ln(Math.floor(e/60))}:${Ln(e%60)}`}function _s(i,t){let e=Math.max(1,t)*60;if(i===void 0)return e;if(typeof i==`number`)return Number.isFinite(i)&&i>0?i*60:e;let n=/^\s*(\d+(?:\.\d+)?)\s*(h|hours?|m|mins?|minutes?|s|seconds?)?\s*$/i.exec(i);if(!n||Number(n[1])<=0)return e;let o=n[2]?.toLowerCase()??`m`,a=o.startsWith(`h`)?3600:o.startsWith(`s`)?1:60;return Number(n[1])*a}var Cb=[`listViewport`];var Mb=[`collection`];var Nb=[`panelTemplate`];var wb=[[[`bx-error`]],[[`bx-hint`]]];var Tb=[`bx-error`,`bx-hint`];var Pb=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Ob=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Ib(i,t){i&1&&(hr$2(0,`span`,12),zA(1,`*`),$r$1())}function kb(i,t){if(i&1&&(hr$2(0,`label`,6),zA(1),Ra(2,Ib,2,0,`span`,12),$r$1()),i&2){let e=qo$1();xr$1(`for`,e.controlId()),cd$1(),Tb$1(``,e.resolvedLabel(),` `),cd$1(),Na(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Db(i,t){i&1&&Oa(0,`bx-loading-spinner`,13),i&2&&zo$1(`size`,16)(`decorative`,!0)}function Eb(i,t){if(i&1&&Oa(0,`bx-icon`,14),i&2){let e=qo$1(2);zo$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function Rb(i,t){if(i&1&&Ra(0,Db,1,2,`bx-loading-spinner`,13)(1,Eb,1,3,`bx-icon`,14),i&2){let e=t.$implicit;Na(e?0:1)}}function Lb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,15),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clear())}),Oa(1,`bx-icon`,16),$r$1()}if(i&2){let e=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),xr$1(`aria-label`,e.resolvedClearLabel()),cd$1(),zo$1(`decorative`,!0)}}function Ab(i,t){if(i&1){let e=Ib$1();hr$2(0,`span`,27),zA(1,`:`),$r$1(),hr$2(2,`bx-time-wheel`,30),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onWheelChange(`second`,o))}),$r$1()}if(i&2){let e=qo$1(3);cd$1(2),zo$1(`options`,e.wheelColumns().seconds)(`value`,e.wheelValue(`second`))(`label`,e.resolvedSecondLabel())(`loop`,e.loopColumns())}}function Fb(i,t){if(i&1){let e=Ib$1();hr$2(0,`span`,27),zA(1,`.`),$r$1(),hr$2(2,`bx-time-wheel`,31),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onWheelChange(`millisecond`,o))}),$r$1()}if(i&2){let e=qo$1(3);cd$1(2),zo$1(`options`,e.wheelColumns().milliseconds)(`value`,e.wheelValue(`millisecond`))(`label`,e.resolvedMillisecondLabel())(`loop`,e.loopColumns())}}function Vb(i,t){if(i&1){let e=Ib$1();hr$2(0,`bx-time-wheel`,32),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(3);return gl$1(a.onWheelChange(`period`,o))}),$r$1()}if(i&2){let e=qo$1(3);zo$1(`options`,e.wheelColumns().periods)(`value`,e.wheelValue(`period`))(`label`,e.resolvedPeriodLabel())(`loop`,!1)}}function zb(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,21)(1,`bx-time-wheel`,26),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onWheelChange(`hour`,o))}),$r$1(),hr$2(2,`span`,27),zA(3,`:`),$r$1(),hr$2(4,`bx-time-wheel`,28),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onWheelChange(`minute`,o))}),$r$1(),Ra(5,Ab,3,4),Ra(6,Fb,3,4),Ra(7,Vb,1,4,`bx-time-wheel`,29),$r$1()}if(i&2){let e=qo$1(2);cd$1(),zo$1(`options`,e.wheelColumns().hours)(`value`,e.wheelValue(`hour`))(`label`,e.resolvedHourLabel())(`loop`,e.loopColumns()),cd$1(3),zo$1(`options`,e.wheelColumns().minutes)(`value`,e.wheelValue(`minute`))(`label`,e.resolvedMinuteLabel())(`loop`,e.loopColumns()),cd$1(),Na(e.showSeconds()?5:-1),cd$1(),Na(e.showMilliseconds()?6:-1),cd$1(),Na(e.showPeriod()?7:-1)}}function Bb(i,t){i&1&&Oa(0,`bx-icon`,37),i&2&&zo$1(`decorative`,!0)}function Hb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,36),xo$1(`click`,function(){let o=hl$1(e).$implicit,a=qo$1(3);return gl$1(a.onListSelect(o.value))}),hr$2(1,`span`),zA(2),$r$1(),Ra(3,Bb,1,1,`bx-icon`,37),$r$1()}if(i&2){let e=t.$implicit,n=t.index,o=t.count,a=qo$1(3);eo(`is-selected`,a.internalValue()===e.value)(`is-active`,a.listFocusValue()===e.value),zo$1(`id`,a.controlId()+`-`+e.value)(`disabled`,e.disabled),xr$1(`aria-posinset`,n+1)(`aria-setsize`,o)(`aria-selected`,a.internalValue()===e.value)(`aria-disabled`,e.disabled)(`data-time-value`,e.value),cd$1(2),qk(e.label),cd$1(),Na(a.internalValue()===e.value?3:-1)}}function jb(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,33,1),xo$1(`keydown`,function(o){hl$1(e);let a=gA(3),r=qo$1(2);return gl$1(r.onListKeydown(o,a))}),hr$2(2,`bx-virtual-collection`,34,2),fd$1(4,Hb,4,13,`ng-template`,35),$r$1()()}if(i&2){let e=gA(1),n=gA(3),o=qo$1(2);xr$1(`aria-activedescendant`,o.listActiveId())(`aria-label`,o.resolvedLabel()||o.resolvedOpenPickerLabel()),cd$1(2),zo$1(`items`,o.listOptions())(`trackBy`,o.listTrackBy)(`config`,o.listConfig)(`scrollContainer`,e),xr$1(`role`,`presentation`),cd$1(2),zo$1(`bxVirtualItem`,n)}}function Wb(i,t){if(i&1&&Oa(0,`bx-loading-indicator`,38),i&2){let e=qo$1(3);zo$1(`size`,20)(`label`,e.resolvedLoadingLabel())}}function qb(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,42),xo$1(`click`,function(){hl$1(e);let o=qo$1(4);return gl$1(o.retrySlots())}),Oa(1,`bx-icon`,43),zA(2),$r$1()}if(i&2){let e=qo$1(4);cd$1(),zo$1(`decorative`,!0),cd$1(),Tb$1(``,e.resolvedRetryLabel(),` `)}}function $b(i,t){if(i&1&&(hr$2(0,`div`,40),zA(1),$r$1(),Ra(2,qb,3,2,`button`,41)),i&2){let e=qo$1(3);cd$1(),qk(e.availabilityError()),cd$1(),Na(e.availabilityForPanel()?.retryable!==!1?2:-1)}}function Ub(i,t){if(i&1&&(hr$2(0,`span`,39),zA(1),$r$1()),i&2){let e=qo$1(3);cd$1(),qk(e.resolvedEmptyLabel())}}function Gb(i,t){if(i&1&&(hr$2(0,`div`,23),Ra(1,Wb,1,2,`bx-loading-indicator`,38)(2,$b,3,2)(3,Ub,2,1,`span`,39),$r$1()),i&2){let e=qo$1(2);cd$1(),Na(e.availabilityLoading()?1:e.availabilityError()?2:3)}}function Kb(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,24)(1,`button`,44),xo$1(`click`,function(){hl$1(e);let o=qo$1(2);return gl$1(o.selectNow())}),zA(2),$r$1()()}if(i&2){let e=qo$1(2);cd$1(),zo$1(`disabled`,!e.canSelectNow()),cd$1(),qk(e.resolvedNowLabel())}}function Zb(i,t){if(i&1){let e=Ib$1();hr$2(0,`bx-select`,45),xo$1(`valueChange`,function(o){hl$1(e);let a=qo$1(2);return gl$1(a.onTimeZoneSelect(o))}),$r$1()}if(i&2){let e=qo$1(2);zo$1(`label`,e.resolvedTimeZoneLabel())(`options`,e.timeZoneOptions())(`value`,e.selectedTimeZone()??e.settings().timeZone)(`isSearchable`,!0)}}function Xb(i,t){if(i&1&&(hr$2(0,`div`,17)(1,`div`,18)(2,`div`,19)(3,`div`,20),Ra(4,zb,8,11,`div`,21)(5,jb,5,8,`div`,22),$r$1(),Ra(6,Gb,4,1,`div`,23),$r$1(),Ra(7,Kb,3,2,`div`,24),Ra(8,Zb,1,4,`bx-select`,25),$r$1()()),i&2){let e=qo$1();eo(`is-drawer`,e.isDrawer()),zo$1(`bxSurfaceGlassiness`,e.isDrawer()?`off`:`auto`)(`bxSurfaceInteractive`,!1),cd$1(2),xr$1(`aria-busy`,e.availabilityLoading()),cd$1(),xr$1(`inert`,e.panelFeedback()?``:null)(`aria-hidden`,e.panelFeedback()?!0:null),cd$1(),Na(e.timePresentation()===`wheel`?4:5),cd$1(2),Na(e.panelFeedback()?6:-1),cd$1(),Na(e.resolvedNowLabel()?7:-1),cd$1(),Na(e.showTimeZone()?8:-1)}}var Cs=class i extends Pe{injector=h(de);bxA11yService=h(Uo$1);ngZone=h(ce);bxDateTimeConfigService=h(kD);clock=h(vD);i18n=h(yD,{optional:!0});windowDimensionsService=h(Yd$1);originElement=X(null);availabilityState=X(void 0);selectedTimeZone=Dd$1({source:B$1(()=>this.timeZone()??this.bxDateTimeConfigService.defaults().timeZone),computation:()=>null});usesExternalAvailability=B$1(()=>this.availability()!==void 0);slotContext=B$1(()=>`${this.settings().locale}|${this.settings().timeZone}|${this.settings().precision}`);listViewport=Yq(`listViewport`);listCollection=Yq(`collection`);typedText=X(``);textEdited=X(!1);typedError=X(null);fieldFocused=X(!1);selectionEdited=X(!1);isOpen=X(!1);draftTime=X(`09:00`);listFocusValue=X(null);settings=B$1(()=>{let t=this.hourCycle();return this.bxDateTimeConfigService.resolve({locale:this.locale(),timeZone:this.selectedTimeZone()??this.timeZone()??void 0,hourCycle:t===`auto`?void 0:t,precision:this.precision(),minuteStep:this.minuteStep(),secondStep:this.secondStep(),millisecondStep:this.millisecondStep(),timeFormat:this.timeFormat(),showTimeZoneLabel:this.showTimeZoneLabel()})});surfacePresentation=B$1(()=>{let t=this.presentation();return t!==`auto`?t:this.windowDimensionsService.isMobile()?`drawer`:`popover`});isDrawer=B$1(()=>this.surfacePresentation()===`drawer`);displayValue=B$1(()=>this.formatValue(this.internalValue()));resolvedTimePlaceholder=B$1(()=>zee(this.placeholder()??this.parseFormats()[0]??this.settings().timeFormat,this.i18n));resolvedOpenPickerLabel=B$1(()=>zee(this.openPickerLabel(),this.i18n));resolvedClearTooltip=B$1(()=>zee(this.clearTooltip()??this.clearLabel(),this.i18n));resolvedClearLabel=B$1(()=>zee(this.clearLabel(),this.i18n));resolvedNowLabel=B$1(()=>zee(this.nowLabel(),this.i18n));resolvedHourLabel=B$1(()=>zee(this.hourLabel(),this.i18n));resolvedMinuteLabel=B$1(()=>zee(this.minuteLabel(),this.i18n));resolvedSecondLabel=B$1(()=>zee(this.secondLabel(),this.i18n));resolvedMillisecondLabel=B$1(()=>zee(this.millisecondLabel(),this.i18n));resolvedPeriodLabel=B$1(()=>zee(this.periodLabel(),this.i18n));resolvedTimeZoneLabel=B$1(()=>zee(this.timeZoneLabel(),this.i18n));resolvedLoadingLabel=B$1(()=>zee(this.loadingLabel(),this.i18n));resolvedRetryLabel=B$1(()=>zee(this.retryLabel(),this.i18n));showClear=B$1(()=>this.clearable()&&(!!this.internalValue()||!!this.typedText())&&!this.isReadonly());isFloating=B$1(()=>this.fieldFocused()||this.keyboardFocused()||this.isOpen()||!!this.typedText()||!!this.displayValue()||this.resolvedFloatLabel()===`always`);timeZoneOptions=B$1(()=>eQ().map(t=>({value:t,label:this.timeZoneLabelFor(t),description:JX(t,this.settings().locale).offsetMinutes===null?void 0:String(JX(t,this.settings().locale).offsetMinutes)})));availabilityForPanel=B$1(()=>this.availability()??(this.resolver()?this.availabilityState():void 0));availabilityLoading=B$1(()=>this.availabilityForPanel()?.loading===!0);availabilityError=B$1(()=>zee(this.availabilityForPanel()?.error,this.i18n));availabilityTimes=B$1(()=>this.availabilityForPanel()?.times??null);panelFeedback=B$1(()=>this.availabilityLoading()||!!this.availabilityError()||this.availabilityTimes()?.length===0||this.isListMode()&&!this.listOptions().length);listConfig={layout:`list`,estimatedRowHeight:40,overscan:160};listTrackBy=t=>t.value;listOptions=B$1(()=>{let t=this.options();if(t)return t.map(P=>({value:P.value,label:zee(P.label,this.i18n)||sD(P.value,this.settings().timeFormat,this.settings().locale),disabled:!!P.disabled||!this.isTimeAllowed(P.value)}));let e=this.settings().precision===`hour`?3600:this.settings().precision===`minute`?60:1,n=Math.max(e,Math.ceil(_s(this.interval(),this.settings().minuteStep)/e)*e),o=this.min(),a=this.max(),r=o?Math.ceil(this.timeNumber(o)/1e3/e)*e:0,u=a?this.timeNumber(a)/1e3:86400-e,m=[],f=r;for(;f<=u;){let P=Math.round(f*1e3),O=co({hour:Math.floor(P/36e5),minute:Math.floor(P/6e4)%60,second:Math.floor(P/1e3)%60,millisecond:P%1e3},this.settings().precision);if(pte(O,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep))break;f+=e}for(let P=f;P<=u;P+=n){let O=Math.round(P*1e3),R=co({hour:Math.floor(O/36e5),minute:Math.floor(O/6e4)%60,second:Math.floor(O/1e3)%60,millisecond:O%1e3},this.settings().precision);this.isTimeAllowed(R)&&m.push({value:R,label:sD(R,this.settings().timeFormat,this.settings().locale),disabled:!1})}return m});canSelectNow=B$1(()=>this.isTimeAllowed(this.normalizeTime(tQ(this.clock.now(),this.settings().timeZone,this.settings().precision))));canApply=B$1(()=>this.isDraftValid()&&!this.availabilityLoading()&&!this.availabilityError());wheelColumns=B$1(()=>this.buildColumnsFor(this.draftTime()));errorText=B$1(()=>{let t=this.typedError();return t?this.validationMessage(t===`range`?`timeRange`:`timeFormat`):this.selectionEdited()?this.validationError():``});panelOrigin=B$1(()=>this.originElement());panelTemplate=Yq(`panelTemplate`);options=re(void 0);interval=re(void 0);parseFormats=re([]);pickerIconTemplate=re(void 0);pickerIcon=re(`clock`);openPickerLabel=re(`Choose time`);timePresentation=re(`wheel`);presentation=re(`auto`);locale=re(void 0);timeZone=re(void 0);hourCycle=re(`auto`);precision=re(void 0);minuteStep=re(void 0);secondStep=re(void 0);millisecondStep=re(void 0);timeFormat=re(void 0);loopColumns=re(!0,{transform:Ge});min=re(void 0);max=re(void 0);disabledTimes=re([]);disabledIntervals=re([]);timeFilter=re(void 0);commitPolicy=re(`auto`);closeOnSelect=re(void 0,{transform:t=>t==null?void 0:Ge(t)});clearable=re(!0,{transform:Ge});showTimeZone=re(!1,{transform:Ge});showTimeZoneLabel=re(void 0,{transform:t=>t==null?void 0:Ge(t)});availability=re(void 0);resolver=re(void 0);loadingLabel=re(void 0);retryLabel=re(`Retry request`);applyLabel=re(`Apply`);cancelLabel=re(`Cancel`);clearLabel=re(`Clear selection`);nowLabel=re(void 0);clearTooltip=re(void 0);hourLabel=re(`Hour`);minuteLabel=re(`Minute`);secondLabel=re(`Second`);millisecondLabel=re(`Millisecond`);periodLabel=re(`AM or PM`);timeZoneLabel=re(`Time zone`);loadErrorMessage=re(`Times could not be loaded.`);invalidSelectionLabel=re(void 0);emptyLabel=re(`No times available.`);errorWrap=re(!1,{transform:Ge});valueCommit=vw();openChange=vw();timeZoneChange=vw();slotRequest=vw();slotRetry=vw();listSelectionMotion;resolverToken=0;lastSlotContext=``;requestRevision=0;constructor(){super(),$e$1(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.close()}),$e$1(()=>{let t=this.internalValue(),e=this.formatValue(t);this.textEdited()||this.typedText.set(e)}),$e$1(()=>{let t=this.internalValue();t&&this.draftTime.set(this.normalizeTime(t))}),$e$1(()=>{this.resolver(),this.usesExternalAvailability();let t=this.slotContext();fe(()=>{let e=this.lastSlotContext;this.lastSlotContext=t,++this.resolverToken,this.availabilityState.set(void 0),this.isOpen()&&this.emitSlotRequest(e&&e.split(`|`)[1]!==t.split(`|`)[1]?`timezone`:`initial`)})}),$e$1(()=>{let t=this.listCollection(),e=this.listOptions(),n=this.isOpen();t&&n&&e.length&&fe(()=>{let o=this.internalValue()??this.draftTime(),a=e.find(r=>!r.disabled&&this.timeNumber(r.value)>=this.timeNumber(o))??e.find(r=>!r.disabled);this.listFocusValue.set(a?.value??null),a&&t.scrollToItem(a.value)})}),$e$1(t=>{let e=this.listViewport()?.nativeElement;if(!e||!this.isOpen())return;let n=fe(()=>this.ngZone.runOutsideAngular(()=>uO(e,{reducedMotion:this.bxA11yService.isReducedMotion()})));this.listSelectionMotion=n,t(()=>{n.destroy(),this.listSelectionMotion===n&&(this.listSelectionMotion=void 0)})}),$e$1(()=>{let t=this.bxA11yService.isReducedMotion();this.listSelectionMotion?.update({reducedMotion:t})}),this.destroyRef.onDestroy(()=>++this.resolverToken)}reset(){let t=this.isOpen();this.isOpen.set(!1),super.reset(),this.clearPendingEdit(),this.fieldFocused.set(!1),t&&this.openChange.emit(!1)}open(){if(this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;let t=(this.textEdited()?this.parseTypedTime(this.typedText()).value:null)??this.internalValue();this.draftTime.set(this.normalizeTime(t??tQ(this.clock.now(),this.settings().timeZone,this.settings().precision))),this.alignEmptyDraft(),!this.textEdited()&&!this.typedError()&&this.selectionEdited.set(!1),this.originElement.set(this.nativeElement.querySelector(`.bx-time-field`)),this.textEdited()||this.typedText.set(this.formatValue(this.internalValue())),this.isOpen.set(!0),this.openChange.emit(!0),this.emitSlotRequest(`initial`)}close(){this.isOpen()&&(this.isOpen.set(!1),this.markAsTouched(),this.openChange.emit(!1))}apply(){if(this.effectiveDisabled()||this.isReadonly()||!this.canApply())return;let t=this.composedValue();this.updateValue(t),this.valueCommit.emit(t),this.close()}cancel(){let t=this.internalValue();t&&this.draftTime.set(t),this.close()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.selectionEdited.set(!1),this.textEdited.set(!1),this.typedError.set(null),this.typedText.set(``),this.updateValue(null),this.valueCommit.emit(null),this.close(),this.focus({preventScroll:!0}))}selectNow(){if(this.effectiveDisabled()||this.isReadonly())return;let t=this.normalizeTime(tQ(this.clock.now(),this.settings().timeZone,this.settings().precision));this.draftTime.set(t),this.maybeCommitImmediately()}reloadSlots(){this.effectiveDisabled()||this.isReadonly()||this.availabilityLoading()||(this.isOpen()?this.emitSlotRequest(`initial`):this.open())}retrySlots(){this.emitSlotRequest(`retry`)}clearPendingEdit(){super.clearPendingEdit(),this.textEdited.set(!1),this.typedError.set(null),this.selectionEdited.set(!1),this.typedText.set(this.formatValue(this.internalValue()))}onFieldFocus(){this.fieldFocused.set(!0)}onFieldBlur(t){t.relatedTarget instanceof Node&&this.nativeElement.contains(t.relatedTarget)||(this.fieldFocused.set(!1),this.markAsTouched())}onTypedInput(t){this.onTypedValue(t.target.value)}onTypedValue(t){this.typedText.set(t===null?``:String(t)),this.textEdited.set(!0),this.typedError.set(null);let e=this.parseTypedTime(this.typedText()).value;e&&this.draftTime.set(e)}onTypedBlur(t){let e=t?.relatedTarget instanceof HTMLElement&&!!t.relatedTarget.closest(`.bx-time-panel-content`);this.textEdited()&&this.commitTypedTime(!e),this.markAsTouched()}onTypedKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitTypedTime()):t.key===`ArrowDown`?(t.preventDefault(),this.isOpen()||this.onTriggerClick(t),Jt(()=>{if(!this.isOpen())return;let e=this.nativeElement.ownerDocument.getElementById(this.controlId()+`-panel`);((this.isListMode()&&this.listFocusValue()?this.nativeElement.ownerDocument.getElementById(`${this.controlId()}-${this.listFocusValue()}`):null)??e?.querySelector(`[role="listbox"], .bx-time-feedback button`))?.focus({preventScroll:!0})},{injector:this.injector})):t.key===`Escape`&&this.isOpen()&&(t.preventDefault(),this.cancel())}onTriggerClick(t){this.isReadonly()||(this.isOpen()?this.close():this.open())}onWheelChange(t,e){if(!e)return;let n=this.draftTime(),o=this.wheelCandidate(n,t,e);o&&this.setTime(o)}onListKeydown(t,e){let n=this.listOptions().filter(u=>!u.disabled),o=n.findIndex(u=>u.value===(this.listFocusValue()??this.draftTime()));if(!n.length)return;if(t.key===`Enter`||t.key===` `){t.preventDefault(),this.onListSelect(n[Math.max(0,o)].value);return}let a=t.key===`ArrowDown`?1:t.key===`ArrowUp`?-1:0,r=t.key===`Home`?0:t.key===`End`?n.length-1:Math.max(0,Math.min(n.length-1,o+a));!a&&t.key!==`Home`&&t.key!==`End`||(t.preventDefault(),t.currentTarget.focus(),this.listFocusValue.set(n[r].value),e.scrollToItem(n[r].value),Jt(()=>{if(!this.isOpen())return;let u=this.nativeElement.ownerDocument.getElementById(`${this.controlId()}-${n[r].value}`);u&&this.listViewport()?.nativeElement.contains(u)&&u.focus({preventScroll:!0})},{injector:this.injector}))}onListSelect(t){this.isTimeAllowed(t)&&(this.listFocusValue.set(t),this.setTime(t))}onTimeZoneSelect(t){t&&(this.selectedTimeZone.set(t),this.timeZoneChange.emit(t))}showSeconds(){return this.settings().precision===`second`||this.settings().precision===`millisecond`}showMilliseconds(){return this.settings().precision===`millisecond`}showPeriod(){return this.settings().hourCycle===12}resolvedEmptyLabel(){return zee(this.emptyLabel(),this.i18n)}wheelValue(t){let e=ao(this.draftTime())??{hour:0,minute:0,second:0,millisecond:0};return t===`hour`?String(this.settings().hourCycle===12?e.hour%12===0?12:e.hour%12:e.hour):t===`minute`?Ln(e.minute):t===`second`?Ln(e.second):t===`millisecond`?String(e.millisecond).padStart(3,`0`):rs$1(this.settings().locale)[e.hour>=12?1:0]??``}isListMode(){return this.timePresentation()===`list`}listActiveId(){let t=this.listFocusValue()??this.draftTime();return this.listOptions().some(e=>e.value===t)?`${this.controlId()}-${t}`:null}timeZoneLabelFor(t){let e=JX(t,this.settings().locale);return e.offsetMinutes===null?t:`${t} \xB7 ${Ss(e.offsetMinutes)}`}parseTypedTime(t){let e=t.trim(),n=` \xB7 ${this.settings().timeZone}`,o=this.showTimeZone()&&this.settings().showTimeZoneLabel&&e.endsWith(n)?e.slice(0,-n.length).trimEnd():e,a=this.options()?.find(m=>zee(m.label,this.i18n).toLocaleLowerCase(this.settings().locale)===o.toLocaleLowerCase(this.settings().locale));if(a)return{value:a.value,error:null,message:null};let r=this.parseFormats().length?this.parseFormats():[this.settings().timeFormat],u={value:null,error:`format`,message:null};for(let m of r){let f=tte(o,m,this.settings().locale,this.settings().precision);if(f.value)return f;(f.error===`range`||u.error!==`range`)&&(u=f)}return u}commitTypedTime(t=!0){if(this.effectiveDisabled()||this.isReadonly())return;if(!this.typedText().trim()){this.clear();return}let e=this.parseTypedTime(this.typedText()),n=e.value;if(!n){this.typedError.set(e.error),t&&this.close();return}this.draftTime.set(n),this.maybeCommitImmediately(),t&&!this.canApply()&&this.close()}normalizeTime(t){return fte(t,this.settings().precision,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep)}formatValue(t){if(!t)return``;let e=this.options()?.find(a=>this.timeNumber(a.value)===this.timeNumber(t));return`${zee(e?.label,this.i18n)||sD(t,this.settings().timeFormat,this.settings().locale)}${this.showTimeZone()&&this.settings().showTimeZoneLabel?` \xB7 ${this.settings().timeZone}`:``}`}buildColumnsFor(t){let e=ute(t,this.settings().precision,this.settings().hourCycle,this.settings().locale,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep),n=(o,a)=>a.map(r$8=>s(r({},r$8),{disabled:!this.wheelCandidate(t,o,r$8.value)}));return{hours:n(`hour`,e.hours),minutes:n(`minute`,e.minutes),seconds:n(`second`,e.seconds),milliseconds:n(`millisecond`,e.milliseconds),periods:n(`period`,e.periods)}}wheelCandidate(t,e,n){let o=ao(t);if(!o)return null;let a=e===`hour`?this.settings().hourCycle===12?Number(n)%12+(o.hour>=12?12:0):Number(n):e===`period`?o.hour%12+Math.max(0,rs$1(this.settings().locale).indexOf(n))*12:o.hour,r$9=s(r({},o),{hour:a,minute:e===`minute`?Number(n):o.minute,second:e===`second`?Number(n):o.second,millisecond:e===`millisecond`?Number(n):o.millisecond}),u=co(r$9,this.settings().precision);if(this.isTimeAllowed(u))return u;let m=this.availabilityTimes()??this.options()?.filter(O=>!O.disabled).map(O=>O.value);if(m)return m.filter(R=>{let F=ao(R);return!F||!this.isTimeAllowed(R)?!1:e===`period`?F.hour>=12==r$9.hour>=12:F.hour!==r$9.hour?!1:e===`hour`?!0:F.minute!==r$9.minute?!1:e===`minute`||F.second===r$9.second&&(e===`second`||F.millisecond===r$9.millisecond)}).sort((R,F)=>Math.abs(this.timeNumber(R)-this.timeNumber(u))-Math.abs(this.timeNumber(F)-this.timeNumber(u)))[0]??null;if(e!==`hour`&&e!==`period`)return null;let f=e===`hour`?[a]:Array.from({length:12},(O,R)=>R+(a>=12?12:0)),P=Array.from({length:Math.ceil(60/Math.max(1,this.settings().minuteStep))},(O,R)=>R*Math.max(1,this.settings().minuteStep));f.sort((O,R)=>Math.abs(O-a)-Math.abs(R-a)),P.sort((O,R)=>Math.abs(O-r$9.minute)-Math.abs(R-r$9.minute));for(let O of f)for(let R of P){let F=co(s(r({},r$9),{hour:O,minute:R}),this.settings().precision);if(this.isTimeAllowed(F))return F}return null}setTime(t){this.draftTime.set(t),this.maybeCommitImmediately()}maybeCommitImmediately(){if(this.effectiveDisabled()||this.isReadonly()||(this.selectionEdited.set(!0),this.textEdited.set(!this.canApply()),this.typedError.set(null),this.typedText.set(this.formatValue(this.draftTime())),!this.canApply()))return;let t=this.composedValue();JSON.stringify(t)!==JSON.stringify(this.internalValue())&&(this.updateValue(t),this.valueCommit.emit(t)),(this.closeOnSelect()??this.isListMode())&&this.close()}isDraftValid(){return this.isTimeAllowed(this.draftTime())}validationError(){let t=this.timeRestrictionReason(this.draftTime());return t?this.validationMessage(t):``}validationMessage(t){let e=this.invalidSelectionLabel();if(e!==void 0)return zee(e,this.i18n);return _t({kind:t,context:{format:this.parseFormats().length?this.parseFormats().join(` or `):this.settings().timeFormat,hourCycle:this.settings().hourCycle,minFormatted:this.min()?sD(this.min()??`00:00`,this.settings().timeFormat,this.settings().locale):``,maxFormatted:this.max()?sD(this.max()??`23:59`,this.settings().timeFormat,this.settings().locale):``,minuteStep:this.settings().minuteStep,secondStep:this.settings().secondStep,millisecondStep:this.settings().millisecondStep}},this.errorMessages(),r(r({},ys),this.formSettingsService.settings().errorMessages),this.i18n)}composedValue(){return this.isDraftValid()?this.draftTime():null}isTimeAllowed(t){return this.timeRestrictionReason(t)===null}timeNumber(t){let e=ao(t);return e?((e.hour*60+e.minute)*60+e.second)*1e3+e.millisecond:NaN}timeRestrictionReason(t){if(!ao(t))return`timeRange`;if(this.availabilityLoading())return`timeLoading`;if(this.availabilityError()||(this.resolver()||this.availability())&&!this.availabilityTimes())return`timeAvailability`;let e=this.timeNumber(t),n=this.availabilityTimes(),o=this.options(),a=this.min(),r=this.max();return a&&e<this.timeNumber(a)?`timeMin`:r&&e>this.timeNumber(r)?`timeMax`:n&&!n.some(u=>this.timeNumber(u)===e)||o&&!o.some(u=>!u.disabled&&this.timeNumber(u.value)===e)||this.disabledTimes().some(u=>this.timeNumber(u)===e)||this.disabledIntervals().some(u=>{let m=this.timeNumber(u.start),f=this.timeNumber(u.end);return m>f?e>=m||e<=f:e>=m&&e<=f})||this.timeFilter()?.(t)?`timeDisabled`:pte(t,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep)?null:`timeStep`}alignEmptyDraft(){if(this.internalValue()||this.textEdited()||this.selectionEdited()||this.isTimeAllowed(this.draftTime()))return;let t=(this.availabilityTimes()??this.listOptions().filter(o=>!o.disabled).map(o=>o.value)).filter(o=>this.isTimeAllowed(o)),e=this.timeNumber(this.draftTime()),n=[...t].sort((o,a)=>Math.abs(this.timeNumber(o)-e)-Math.abs(this.timeNumber(a)-e))[0];n&&this.draftTime.set(n)}emitSlotRequest(t){if(!this.isOpen()||this.availabilityLoading())return;let e={date:null,timeZone:this.settings().timeZone,locale:this.settings().locale,revision:++this.requestRevision,source:t};t===`retry`?this.slotRetry.emit(e):this.slotRequest.emit(e),this.runResolver(e)}async runResolver(t){let e=this.resolver();if(!e||this.availability())return;let n=++this.resolverToken;this.availabilityState.set({times:this.availabilityState()?.times,loading:!0});try{let o=await e(t);if(n!==this.resolverToken)return;this.availabilityState.set({times:o?.times??[],loading:!1,retryable:!0}),this.alignEmptyDraft()}catch{if(n!==this.resolverToken)return;this.availabilityState.set({times:this.availabilityState()?.times,loading:!1,error:this.loadErrorMessage(),retryable:!0})}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-time-picker`]],viewQuery:function(e,n){e&1&&Ak(n.listViewport,Cb,5)(n.listCollection,Mb,5)(n.panelTemplate,Nb,5),e&2&&Mb$1(3)},inputs:{options:[1,`options`],interval:[1,`interval`],parseFormats:[1,`parseFormats`],pickerIconTemplate:[1,`pickerIconTemplate`],pickerIcon:[1,`pickerIcon`],openPickerLabel:[1,`openPickerLabel`],timePresentation:[1,`timePresentation`],presentation:[1,`presentation`],locale:[1,`locale`],timeZone:[1,`timeZone`],hourCycle:[1,`hourCycle`],precision:[1,`precision`],minuteStep:[1,`minuteStep`],secondStep:[1,`secondStep`],millisecondStep:[1,`millisecondStep`],timeFormat:[1,`timeFormat`],loopColumns:[1,`loopColumns`],min:[1,`min`],max:[1,`max`],disabledTimes:[1,`disabledTimes`],disabledIntervals:[1,`disabledIntervals`],timeFilter:[1,`timeFilter`],commitPolicy:[1,`commitPolicy`],closeOnSelect:[1,`closeOnSelect`],clearable:[1,`clearable`],showTimeZone:[1,`showTimeZone`],showTimeZoneLabel:[1,`showTimeZoneLabel`],availability:[1,`availability`],resolver:[1,`resolver`],loadingLabel:[1,`loadingLabel`],retryLabel:[1,`retryLabel`],applyLabel:[1,`applyLabel`],cancelLabel:[1,`cancelLabel`],clearLabel:[1,`clearLabel`],nowLabel:[1,`nowLabel`],clearTooltip:[1,`clearTooltip`],hourLabel:[1,`hourLabel`],minuteLabel:[1,`minuteLabel`],secondLabel:[1,`secondLabel`],millisecondLabel:[1,`millisecondLabel`],periodLabel:[1,`periodLabel`],timeZoneLabel:[1,`timeZoneLabel`],loadErrorMessage:[1,`loadErrorMessage`],invalidSelectionLabel:[1,`invalidSelectionLabel`],emptyLabel:[1,`emptyLabel`],errorWrap:[1,`errorWrap`]},outputs:{valueCommit:`valueCommit`,openChange:`openChange`,timeZoneChange:`timeZoneChange`,slotRequest:`slotRequest`,slotRetry:`slotRetry`},features:[vt$1],ngContentSelectors:Tb,decls:14,vars:54,consts:[[`panelTemplate`,``],[`listViewport`,``],[`collection`,``],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`error`,`subscriptSizing`,`forId`],[1,`bx-time-field`,3,`focusin`,`focusout`],[`bxSurface`,``,1,`bx-time-trigger`,`is-editable`,3,`bxSurfaceGlassiness`],[1,`bx-floating-label`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,`aria-haspopup`,`dialog`,1,`bx-time-input`,3,`input`,`blur`,`keydown`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`bxFieldAction`,``,1,`bx-time-icon-button`,3,`click`,`disabled`],[`aria-hidden`,`true`,3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-time-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`panelClass`,`bx-time-panel`,3,`dismiss`,`panelId`,`panelWidth`,`open`,`autoFocus`,`presentation`,`origin`,`content`,`ariaLabel`],[`aria-hidden`,`true`,1,`bx-field-required`],[3,`size`,`decorative`],[`size`,`16`,3,`name`,`contentTemplate`,`decorative`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-time-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`,3,`decorative`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`bx-time-panel-content`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`],[1,`bx-time-panel-body`],[1,`bx-time-editor`],[1,`bx-time-editor-content`],[1,`bx-time-wheels`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-time-list`],[1,`bx-time-feedback`],[1,`bx-picker-shortcuts`],[`appearance`,`outline`,3,`label`,`options`,`value`,`isSearchable`],[`type`,`hour`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`aria-hidden`,`true`,1,`bx-time-wheel-separator`],[`type`,`minute`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`period`,1,`bx-time-period-wheel`,3,`options`,`value`,`label`,`loop`],[`type`,`second`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`millisecond`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`period`,1,`bx-time-period-wheel`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-time-list`,3,`keydown`],[`itemRole`,`presentation`,3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-time-list-option`,3,`click`,`id`,`disabled`],[`name`,`check`,`size`,`16`,3,`decorative`],[3,`size`,`label`],[`role`,`status`],[`role`,`alert`,1,`bx-time-feedback-message`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`rotate-cw`,`size`,`16`,3,`decorative`],[`type`,`button`,1,`bx-picker-shortcut`,3,`click`,`disabled`],[`appearance`,`outline`,3,`valueChange`,`label`,`options`,`value`,`isSearchable`]],template:function(e,n){if(e&1&&(xd$1(wb),hr$2(0,`bx-form-field`,3)(1,`div`,4),xo$1(`focusin`,function(){return n.onFieldFocus()})(`focusout`,function(a){return n.onFieldBlur(a)}),hr$2(2,`div`,5),Ra(3,kb,3,3,`label`,6),hr$2(4,`input`,7),xo$1(`input`,function(a){return n.onTypedInput(a)})(`blur`,function(a){return n.onTypedBlur(a)})(`keydown`,function(a){return n.onTypedKeydown(a)}),$r$1(),hr$2(5,`button`,8),xo$1(`click`,function(a){return n.onTriggerClick(a)}),hr$2(6,`bx-visual-transition`,9),fd$1(7,Rb,2,1,`ng-template`),$r$1()()(),Ra(8,Lb,2,5,`button`,10),$r$1(),hr$2(9,`bx-picker-surface`,11),xo$1(`dismiss`,function(){return n.cancel()}),$r$1(),fd$1(10,Xb,9,11,`ng-template`,null,0,uR),yd$1(12,0,Pb),yd$1(13,1,Ob),$r$1()),e&2){let o=gA(11);zo$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`error`,n.errorText()||n.error())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),cd$1(),eo(`has-clear`,n.showClear()),cd$1(),eo(`has-label`,!!n.label())(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-invalid`,n.showError()||!!n.errorText())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-readonly`,n.isReadonly())(`is-disabled`,n.effectiveDisabled())(`is-keyboard-focused`,n.keyboardFocused()),zo$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),cd$1(),Na(n.label()?3:-1),cd$1(),zo$1(`id`,n.controlId())(`value`,n.typedText())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly()),xr$1(`aria-controls`,n.isOpen()?n.controlId()+`-panel`:null)(`placeholder`,n.isFloating()||!n.label()?n.resolvedTimePlaceholder():``)(`aria-label`,n.ariaLabel()||n.resolvedLabel()||n.resolvedTimePlaceholder())(`aria-describedby`,n.describedBy())(`aria-expanded`,n.isOpen())(`aria-invalid`,n.showError()||!!n.errorText())(`aria-required`,n.effectiveRequired())(`aria-busy`,n.availabilityLoading())(`data-testid`,n.dataTestId()),cd$1(),zo$1(`disabled`,n.effectiveDisabled()||n.isReadonly()||n.availabilityLoading()),xr$1(`aria-label`,n.resolvedOpenPickerLabel()),cd$1(),zo$1(`value`,n.availabilityLoading()),cd$1(2),Na(n.showClear()?8:-1),cd$1(),zo$1(`panelId`,n.controlId()+`-panel`)(`panelWidth`,n.showMilliseconds()?`min(94vw, 30rem)`:`min(94vw, 22rem)`)(`open`,n.isOpen())(`autoFocus`,!1)(`presentation`,n.surfacePresentation())(`origin`,n.panelOrigin())(`content`,o)(`ariaLabel`,n.resolvedLabel()||n.resolvedTimePlaceholder())}},dependencies:[Ve,Ju$1,JD,we,he,r_,vr$1,$t,xn,Ei,Vi,Wt,Al$1,si$1],styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 100%;
}
.bx-time-field[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  inline-size: 100%;
}
.bx-time-trigger[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: 3.85rem;
  box-sizing: border-box;
  padding: 0;
  padding-inline-end: max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2);
  border: 0;
  border-bottom: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem) var(--%NS%bx-rounded-sm, 0.25rem) 0 0;
  background-color: var(--%NS%bx-bg-neutral);
  color: var(--%NS%bx-text-heading);
  font: inherit;
  font-size: 1rem;
  text-align: start;
  cursor: pointer;
  outline: none;
}
.bx-time-trigger[_ngcontent-%COMP%]:hover:not(:disabled, .is-readonly) {
  background-color: var(--%NS%bx-bg-neutral-hover);
}
.bx-time-trigger[_ngcontent-%COMP%]:disabled {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  cursor: not-allowed;
}
.bx-time-trigger[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-end: -1px;
  block-size: 2px;
  background-color: var(--%NS%bx-primary);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1);
  z-index: 2;
}
.bx-time-trigger[_ngcontent-%COMP%]:focus-within:not(.is-disabled, .is-readonly)::after, 
.bx-time-trigger.is-open[_ngcontent-%COMP%]::after, 
.bx-time-trigger[_ngcontent-%COMP%]:focus-visible:not(:disabled)::after {
  transform: scaleX(1);
}
.bx-time-trigger.is-invalid[_ngcontent-%COMP%] {
  border-bottom-color: var(--%NS%bx-border-danger);
}
.bx-time-trigger.is-invalid[_ngcontent-%COMP%]::after {
  background-color: var(--%NS%bx-border-danger);
  transform: scaleX(1);
}
.bx-time-trigger.is-outline[_ngcontent-%COMP%] {
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background-color: transparent;
}
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-border-default) 35%, transparent);
  --%NS%bx-glass-shadow: var(--%NS%bx-field-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%]::after {
  display: none;
}
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-within:not(.is-disabled, :disabled, .is-readonly, [readonly], [aria-readonly=true], :has([readonly], [aria-readonly=true])), 
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%]:focus-visible:not(:disabled, [readonly], [aria-readonly=true]), 
.bx-time-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled), 
.bx-time-trigger[data-bx-surface].is-readonly.is-keyboard-focused[_ngcontent-%COMP%]:focus-within, 
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%]:has(.bx-readonly.is-keyboard-focused):focus-within {
  --%NS%bx-glass-edge: var(--%NS%bx-border-brand);
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: -2px;
  --%NS%bx-glass-shadow: none;
}
.bx-time-trigger[data-bx-surface].is-open[_ngcontent-%COMP%]:not(:disabled) {
  outline: none;
}
.bx-time-trigger[data-bx-surface].is-readonly[_ngcontent-%COMP%] {
  border-bottom-style: dashed;
  color: var(--%NS%bx-text-secondary);
}
.bx-time-trigger[data-bx-surface][_ngcontent-%COMP%]:disabled {
  background-color: var(--%NS%bx-bg-element);
  opacity: 0.7;
  border-bottom-style: dotted;
  cursor: not-allowed;
}
.bx-time-trigger[data-bx-surface].is-invalid[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-min-opacity: 0;
  --%NS%bx-glass-edge: color-mix(in srgb, var(--%NS%bx-text-danger) 40%, var(--%NS%bx-border-default));
  border-block-end-color: var(--%NS%bx-glass-edge);
  --%NS%bx-glass-shadow: 0 6px 12px -8px color-mix(in srgb, var(--%NS%bx-text-danger) 32%, transparent);
  outline-color: var(--%NS%bx-border-danger);
}
.bx-time-value[_ngcontent-%COMP%] {
  flex: 1;
  min-inline-size: 0;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 3.85rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bx-time-value.is-placeholder[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.bx-time-trigger-icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
  color: var(--%NS%bx-text-secondary);
}
.bx-time-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  opacity: 0;
  transition-property: opacity;
  transition-duration: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
}
.bx-time-trigger.is-floating[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  opacity: 1;
  transition-delay: calc(0.1s * (1 - var(--%NS%bx-reduced-motion, 0)));
}
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-time-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-time-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
.bx-reduce-motion-forced[_nghost-%COMP%]   .bx-time-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder, .bx-reduce-motion-forced   [_nghost-%COMP%]   .bx-time-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .bx-time-trigger[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%], 
   .bx-time-trigger[_ngcontent-%COMP%]:has(.bx-floating-label)   input[_ngcontent-%COMP%]::placeholder {
    transition: none;
  }
}
.bx-floating-label[_ngcontent-%COMP%] {
  position: absolute;
  inset-inline: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-10, 2.5rem);
  inset-block-start: 50%;
  display: flex;
  align-items: baseline;
  min-inline-size: 0;
  transform: translateY(-50%);
  font-size: 1rem;
  color: var(--%NS%bx-text-secondary);
  pointer-events: none;
  z-index: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    inset-block-start 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    transform 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    font-size 0.2s linear(0, 0.18 12%, 0.58 32%, 0.87 56%, 0.98 78%, 1),
    color 0.15s ease;
}
.bx-time-trigger.is-floating[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  inset-block-start: var(--%NS%bx-space-2, 0.5rem);
  transform: translateY(0);
  font-size: 0.75rem;
  font-weight: 500;
}
.bx-time-trigger[_ngcontent-%COMP%]:focus-within:not(.is-readonly, .is-disabled)   .bx-floating-label[_ngcontent-%COMP%], 
.bx-time-trigger.is-open[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-primary);
}
.bx-time-trigger.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
@media (prefers-reduced-motion: reduce) {
  .bx-floating-label[_ngcontent-%COMP%] {
    transition: none;
  }
}
.bx-field-required[_ngcontent-%COMP%] {
  margin-inline-start: 0.125rem;
  color: var(--%NS%bx-text-secondary);
}
.bx-time-trigger.is-invalid[_ngcontent-%COMP%]   .bx-floating-label[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
}
.bx-time-field.has-clear[_ngcontent-%COMP%]   .bx-time-value[_ngcontent-%COMP%] {
  padding-inline-end: calc(var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) + var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem)));
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-time-clear.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-time-clear.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-time-clear.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-time-clear.bx-btn[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-end: calc(var(--%NS%bx-border-width, 1px) + max(0px, var(--%NS%bx-field-content-inset, var(--%NS%bx-space-3, 0.75rem)) - (var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) - var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem))) / 2) + var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) + var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem)));
  transform: translateY(-50%);
  z-index: 3;
}
.bx-time-panel[_ngcontent-%COMP%] {
  inline-size: 100%;
}
.bx-time-panel-content[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: var(--%NS%bx-dropdown-min-opacity, 0);
  --%NS%bx-glass-opacity: var(--%NS%bx-dropdown-opacity, var(--%NS%bx-glass-material-opacity, 0.4));
  --%NS%bx-refraction-min-opacity: var(--%NS%bx-dropdown-refraction-opacity, 0);
  --%NS%bx-refraction-strength: var(--%NS%bx-dropdown-refraction-strength, 1);
  --%NS%bx-refraction-dispersion: var(--%NS%bx-dropdown-refraction-dispersion, 0.26);
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-time-panel-content[data-bx-surface][_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.bx-time-panel-content[data-bx-surface][data-bx-refraction=fallback][_ngcontent-%COMP%] {
  --%NS%bx-glass-min-opacity: max(var(--%NS%bx-dropdown-min-opacity, 0), var(--%NS%bx-refraction-min-opacity));
}
.bx-time-panel-content[data-bx-surface][_ngcontent-%COMP%] {
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  --%NS%bx-glass-surface: var(--%NS%bx-bg-surface);
  --%NS%bx-glass-text: var(--%NS%bx-text-primary);
  --%NS%bx-glass-edge: var(--%NS%bx-border-default);
  --%NS%bx-glass-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
}
.bx-time-panel-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  inline-size: 100%;
  box-sizing: border-box;
  background: var(--%NS%bx-glass-surface, var(--%NS%bx-bg-surface));
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-glass-edge, var(--%NS%bx-border-default));
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  overflow: hidden;
  max-block-size: min(86dvh, 48rem);
}
.bx-time-panel-content.is-drawer[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: transparent;
  --%NS%bx-glass-opaque-surface: transparent;
  --%NS%bx-glass-shadow: none;
  --%NS%bx-glass-rim-visibility: 0;
  --%NS%bx-glass-decoration-opacity: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  background: transparent;
  max-block-size: min(82dvh, 44rem);
}
.bx-time-panel-body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  flex: 1 1 auto;
  min-block-size: 0;
  overflow: hidden;
}
.bx-time-wheels[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
  padding-block: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
}
.bx-time-wheel-separator[_ngcontent-%COMP%] {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--%NS%bx-text-secondary);
  padding-block-start: var(--%NS%bx-space-1, 0.25rem);
}
.bx-time-period-wheel[_ngcontent-%COMP%] {
  flex: 0 0 4.25rem;
  max-inline-size: 4.5rem;
}
.bx-time-list[_ngcontent-%COMP%] {
  --%NS%bx-option-radius: max(0px, var(--%NS%bx-rounded-lg, 0.75rem) - (calc(var(--%NS%bx-space-3, 0.75rem) + var(--%NS%bx-space-1, 0.25rem) + var(--%NS%bx-border-width, 1px))));
  block-size: min(14rem, 50dvh);
  min-block-size: 6rem;
  box-sizing: border-box;
  overflow-anchor: none;
  overflow-y: auto;
  padding: var(--%NS%bx-space-1, 0.25rem);
}
.bx-time-list[_ngcontent-%COMP%]   bx-virtual-collection[_ngcontent-%COMP%] {
  --%NS%bx-virtual-row-gap: var(--%NS%bx-select-option-gap, var(--%NS%bx-space-1, 0.25rem));
}
.bx-time-list-option[_ngcontent-%COMP%] {
  display: flex;
  width: 100%;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  border-radius: var(--%NS%bx-select-option-radius, var(--%NS%bx-option-radius, var(--%NS%bx-rounded-sm, 0.25rem)));
  background: transparent;
  color: var(--%NS%bx-text-primary);
  font: inherit;
  font-size: 0.875rem;
  line-height: 1.4;
  text-align: start;
  cursor: pointer;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-time-list-option[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.bx-time-list-option[aria-selected=true][_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent-subtle);
  color: var(--%NS%bx-text-accent);
}
.bx-time-list-option[_ngcontent-%COMP%]:hover:not(:disabled), 
.bx-time-list-option[_ngcontent-%COMP%]:active:not(:disabled) {
  background: var(--%NS%bx-bg-element-hover);
}
.bx-time-list-option[aria-selected=true][_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-time-list-option[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: -2px;
}
.bx-time-list-option[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.bx-time-list-option[_ngcontent-%COMP%] {
  align-items: center;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.bx-time-list-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.bx-time-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-time-value[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-time-trigger[_ngcontent-%COMP%]:disabled, 
.bx-time-trigger.is-disabled[_ngcontent-%COMP%] {
  pointer-events: none;
}
.bx-picker-shortcuts[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-start;
}
.bx-picker-shortcut[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  border: 0;
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: transparent;
  color: var(--%NS%bx-text-accent);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
}
.bx-picker-shortcut[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--%NS%bx-accent-subtle);
}
.bx-picker-shortcut[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: 2px;
}
.bx-picker-shortcut[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bx-time-input[_ngcontent-%COMP%] {
  flex: 1;
  min-inline-size: 0;
  min-block-size: 3.85rem;
  box-sizing: border-box;
  padding: var(--%NS%bx-space-6, 1.5rem) 0 var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-3, 0.75rem);
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
}
.bx-time-input[_ngcontent-%COMP%]::placeholder {
  color: var(--%NS%bx-text-secondary);
}
.bx-time-field.has-clear[_ngcontent-%COMP%]   .bx-time-input[_ngcontent-%COMP%] {
  padding-inline-end: calc(var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem)) + var(--%NS%bx-field-action-gap, var(--%NS%bx-space-1, 0.25rem)));
}
.bx-time-icon-button[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.bx-time-icon-button[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .bx-time-icon-button[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.bx-time-icon-button[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.bx-time-icon-button[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.bx-time-icon-button[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .bx-time-icon-button[_ngcontent-%COMP%]:hover:not(:disabled), 
   .bx-time-icon-button[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.bx-time-icon-button[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.bx-time-trigger[_ngcontent-%COMP%]:not(.has-label)   .bx-time-input[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-3, 0.75rem);
}
.bx-time-editor[_ngcontent-%COMP%] {
  position: relative;
  min-block-size: 0;
  min-inline-size: 0;
}
.bx-time-editor-content[inert][_ngcontent-%COMP%] {
  opacity: 0.2;
  pointer-events: none;
}
.bx-time-feedback[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  text-align: center;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  overflow-y: auto;
}
.bx-time-feedback-message[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger);
  overflow-wrap: anywhere;
}
[data-bx-selection-surface=true][_ngcontent-%COMP%]   .bx-time-list-option[_ngcontent-%COMP%]:is(:hover, :active):not([aria-selected=true]) {
  background: transparent;
}
.bx-time-list[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-accent);
  outline-offset: -2px;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
}
@media (max-width: 768px) {
  .bx-time-panel-body[_ngcontent-%COMP%] {
    padding: var(--%NS%bx-space-2, 0.5rem);
    overflow-y: auto;
  }
}`]})};var Qo=Object.freeze([`application/pdf`,`image/jpeg`,`image/png`,`image/webp`,`.pdf`,`.jpg`,`.jpeg`,`.png`,`.webp`]);var st={drop:`Drag files here`,browse:`Browse files`,upload:`Upload`,readOnly:`Read only`,queued:`Ready to upload`,uploading:`Uploading`,paused:`Paused`,pause:`Pause`,resume:`Resume`,pauseFailed:`Could not change upload state`,uploaded:`Uploaded`,failed:`Upload failed`,canceled:`Canceled`,retry:`Retry`,retryAll:`Retry all`,cancel:`Cancel`,remove:`Remove`,clearAll:`Clear all`,invalidType:`Unsupported file type`,invalidSize:`File is too large`,invalidCount:`File limit reached`,reviewFiles:`Review files`,filenameSeparator:`, `};function zi(i){let t=i.acceptedTypes??Qo;return t.length?[...new Set([...t,...i.additionalTypes??[]].map(e=>e.trim().toLowerCase()).filter(Boolean))]:[]}function Ms(i,t){let e=i.name.toLowerCase(),n=i.type.toLowerCase();return!t.length||t.some(o=>o.startsWith(`.`)?e.endsWith(o):o.endsWith(`/*`)?n.startsWith(o.slice(0,-1)):n===o)}function Bi(i){let t=i.maxFiles??1/0,e=Number.isNaN(t)?1/0:Math.max(0,Math.floor(t));return i.multiple?e:Math.min(e,1)}var Yb=[`fileInput`];var Qb=[`browseTarget`];var Jb=[`row`];var em=[`retryTarget`];var tm=[[[``,`bxIconStart`,``]],[[``,`bxIconEnd`,``]]];var nm=[`[bxIconStart]`,`[bxIconEnd]`];var An=i=>({$implicit:i});var im=(i,t)=>({$implicit:i,batchId:t});var Jo=(i,t)=>t.id;function om(i,t){if(i&1&&(hr$2(0,`p`,14),zA(1),$r$1()),i&2){let e=qo$1();cd$1(),qk(e.text().hint)}}function am(i,t){i&1&&ti(0)}function rm(i,t){if(i&1&&fd$1(0,am,1,0,`ng-container`,25),i&2){qo$1();let e=gA(20);zo$1(`ngTemplateOutlet`,e)(`ngTemplateOutletContext`,Ab$1(2,An,t))}}function sm(i,t){i&1&&ti(0)}function lm(i,t){if(i&1&&fd$1(0,sm,1,0,`ng-container`,25),i&2){qo$1();let e=gA(22);zo$1(`ngTemplateOutlet`,e)(`ngTemplateOutletContext`,Ab$1(2,An,t))}}function dm(i,t){i&1&&ti(0)}function cm(i,t){if(i&1&&(hr$2(0,`span`,17),fd$1(1,dm,1,0,`ng-container`,25),$r$1()),i&2){let e=qo$1(2),n=gA(20);cd$1(),zo$1(`ngTemplateOutlet`,n)(`ngTemplateOutletContext`,Ab$1(2,An,e.uploadButton()))}}function um(i,t){i&1&&ti(0)}function pm(i,t){if(i&1&&(hr$2(0,`span`,19),fd$1(1,um,1,0,`ng-container`,25),$r$1()),i&2){let e=qo$1(2),n=gA(22);cd$1(),zo$1(`ngTemplateOutlet`,n)(`ngTemplateOutletContext`,Ab$1(2,An,e.uploadButton()))}}function bm(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,26),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.start())}),Ra(1,cm,2,4,`span`,17),hr$2(2,`span`,18),zA(3),$r$1(),Ra(4,pm,2,4,`span`,19),$r$1()}if(i&2){let e=qo$1();zo$1(`disabled`,!e.editable()||e.uploading()||!e.session().staged().length)(`loading`,e.uploading())(`bxTooltip`,(e.uploadButton()?e.buttonLabel():``)||e.text().upload)(`bxTooltipDwell`,e.tooltipDwell),cd$1(),Na(e.uploadButton()?.iconStart||e.uploadButton()&&e.hasStartIcon()?1:-1),cd$1(2),qk((e.uploadButton()?e.buttonLabel():``)||e.text().upload),cd$1(),Na(e.uploadButton()?.iconEnd||e.uploadButton()&&e.hasEndIcon()?4:-1)}}function mm(i,t){if(i&1&&Oa(0,`bx-icon`,28),i&2){let e=qo$1().$implicit;zo$1(`name`,e.iconStart)}}function gm(i,t){if(i&1&&(hr$2(0,`span`,27),yd$1(1),$r$1(),Ra(2,mm,1,1,`bx-icon`,28)),i&2){let e=t.$implicit;cd$1(2),Na(e.iconStart?2:-1)}}function hm(i,t){if(i&1&&Oa(0,`bx-icon`,28),i&2){let e=qo$1().$implicit;zo$1(`name`,e.iconEnd)}}function fm(i,t){if(i&1&&(hr$2(0,`span`,27),yd$1(1,1),$r$1(),Ra(2,hm,1,1,`bx-icon`,28)),i&2){let e=t.$implicit;cd$1(2),Na(e.iconEnd?2:-1)}}function xm(i,t){if(i&1&&zA(0),i&2){let e=qo$1(3);Tb$1(` `,e.text().invalidType,` `)}}function vm(i,t){if(i&1&&zA(0),i&2){let e=qo$1(3);Tb$1(` `,e.text().invalidSize,` `)}}function ym(i,t){if(i&1&&zA(0),i&2){let e=qo$1(3);Tb$1(` `,e.text().invalidCount,` `)}}function Sm(i,t){if(i&1&&(hr$2(0,`li`),zA(1),Ra(2,xm,1,1)(3,vm,1,1)(4,ym,1,1),$r$1()),i&2){let e,n=t.$implicit;cd$1(),Tb$1(` `,n.file.name,` — `),cd$1(),Na((e=n.reason)===`type`?2:e===`size`?3:e===`count`?4:-1)}}function _m(i,t){if(i&1&&(hr$2(0,`ul`,22),Eb$1(1,Sm,5,2,`li`,null,cA),$r$1()),i&2){let e=qo$1();cd$1(),Cb$1(e.rejections())}}function Cm(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,31),xo$1(`click`,function(){hl$1(e);let o=qo$1(2);return gl$1(o.retryAll())}),zA(1),$r$1()}if(i&2){let e=qo$1(2);zo$1(`disabled`,!e.editable())(`bxTooltip`,e.text().retryAll)(`bxTooltipDwell`,e.tooltipDwell),cd$1(),Tb$1(` `,e.text().retryAll,` `)}}function Mm(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,23),Ra(1,Cm,2,4,`button`,29),hr$2(2,`button`,30),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.clearAll())}),zA(3),$r$1()()}if(i&2){let e=qo$1();cd$1(),Na(e.hasFailed()?1:-1),cd$1(),zo$1(`disabled`,!e.canClear())(`bxTooltip`,e.text().clearAll)(`bxTooltipDwell`,e.tooltipDwell),cd$1(),Tb$1(` `,e.text().clearAll,` `)}}function Nm(i,t){i&1&&ti(0)}function wm(i,t){if(i&1){let e=Ib$1();hr$2(0,`li`,33),xo$1(`swipeDismissed`,function(){let o=hl$1(e).$implicit,a=qo$1(2);return gl$1(a.finishSwipe(o.id))}),fd$1(1,Nm,1,0,`ng-container`,25),$r$1()}if(i&2){let e=t.$implicit,n=qo$1(2),o=gA(9),a=gA(28);zo$1(`leftSwipeActions`,n.removeActions())(`swipeDisabled`,!n.editable())(`swipeDismissFocus`,o)(`swipeTooltipDwell`,n.tooltipDwell),cd$1(),zo$1(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,Ab$1(6,An,e))}}function Tm(i,t){i&1&&ti(0)}function Pm(i,t){if(i&1&&(hr$2(0,`li`),fd$1(1,Tm,1,0,`ng-container`,25),$r$1()),i&2){let e=t.$implicit,n=qo$1().$implicit;qo$1(2);let o=gA(28);cd$1(),zo$1(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,oR(2,im,e,n.id))}}function Om(i,t){if(i&1&&Eb$1(0,Pm,2,5,`li`,null,Jo),i&2){let e=t.$implicit;Cb$1(e.files)}}function Im(i,t){if(i&1&&(hr$2(0,`ul`,24),Eb$1(1,wm,2,8,`li`,32,Jo),Eb$1(3,Om,2,0,null,null,Jo),$r$1()),i&2){let e=qo$1();cd$1(),Cb$1(e.session().staged()),cd$1(2),Cb$1(e.session().batches())}}function km(i,t){if(i&1&&zA(0),i&2){let e=qo$1(2);Tb$1(` `,e.text().queued,` `)}}function Dm(i,t){if(i&1&&zA(0),i&2){let e=qo$1().$implicit,n=qo$1();Tb$1(` `,e.paused?n.text().paused:n.text().uploading,` `)}}function Em(i,t){if(i&1&&zA(0),i&2){let e=qo$1(2);Tb$1(` `,e.text().uploaded,` `)}}function Rm(i,t){if(i&1&&zA(0),i&2){let e=qo$1().$implicit,n=qo$1();Tb$1(` `,n.errors().get(e.id),` `)}}function Lm(i,t){if(i&1&&zA(0),i&2){let e=qo$1(2);Tb$1(` `,e.text().canceled,` `)}}function Am(i,t){if(i&1&&(hr$2(0,`span`,39),zA(1),$r$1()),i&2){let e=qo$1(2);cd$1(),qk(e.text().pauseFailed)}}function Fm(i,t){if(i&1&&Oa(0,`bx-progress-bar`,40),i&2){let e=qo$1().$implicit,n=qo$1();zo$1(`mode`,e.progress===void 0?`indeterminate`:`determinate`)(`value`,e.progress??0)(`failed`,e.status===`failed`)(`emissionIntensity`,.08)(`emissionRadius`,120)(`failureText`,n.errors().get(e.id)||n.text().failed)(`label`,n.fileLabel()(e.status===`failed`?n.text().failed:e.paused?n.text().paused:n.text().uploading,e.file.name))}}function Vm(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,46,9),xo$1(`click`,function(){hl$1(e);let o=qo$1(2),a=o.$implicit,r=o.batchId,u=gA(1),m=qo$1();return gl$1(m.retry(r,a.id,u))}),Oa(2,`bx-icon`,47),$r$1()}if(i&2){let e=qo$1(2),n=e.$implicit,o=e.batchId,a=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,!a.editable())(`bxTooltip`,a.text().retry)(`bxTooltipDwell`,a.tooltipDwell),xr$1(`data-batch`,o)(`aria-label`,a.fileLabel()(a.text().retry,n.file.name))}}function zm(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,48),xo$1(`click`,function(){hl$1(e);let o=qo$1(2),a=o.$implicit,r=o.batchId,u=qo$1();return gl$1(u.togglePause(a,r))}),Oa(1,`bx-icon`,49),$r$1()}if(i&2){let e=qo$1(2).$implicit,n=qo$1();zo$1(`surfaceEffects`,!1)(`disabled`,!n.editable())(`loading`,e.pausePending)(`bxTooltip`,e.paused?n.text().resume:n.text().pause)(`bxTooltipDwell`,n.tooltipDwell),xr$1(`aria-label`,n.fileLabel()(e.paused?n.text().resume:n.text().pause,e.file.name)),cd$1(),zo$1(`name`,e.paused?`play`:`pause`)}}function Bm(i,t){if(i&1){let e=Ib$1();hr$2(0,`div`,41),Ra(1,Vm,3,6,`button`,42),Ra(2,zm,2,7,`button`,43),hr$2(3,`button`,44),xo$1(`click`,function(){hl$1(e);let o=qo$1(),a=o.$implicit,r=o.batchId,u=gA(1),m=qo$1();return gl$1(m.activateRowAction(a,u,r))}),Oa(4,`bx-icon`,45),$r$1()()}if(i&2){let e=qo$1().$implicit,n=qo$1();cd$1(),Na(e.status===`failed`?1:-1),cd$1(),Na(e.status===`uploading`&&e.pausable?2:-1),cd$1(),zo$1(`surfaceEffects`,!1)(`disabled`,!n.canRemove(e))(`bxTooltip`,e.status===`uploading`?n.text().cancel:n.text().remove)(`bxTooltipDwell`,n.tooltipDwell),xr$1(`aria-label`,n.fileLabel()(e.status===`uploading`?n.text().cancel:n.text().remove,e.file.name))}}function Hm(i,t){if(i&1&&(hr$2(0,`div`,34,7),Oa(2,`bx-icon`,35),hr$2(3,`div`,36)(4,`span`,37,8),iR(6,`bxTruncatedText`),hr$2(7,`bdi`),zA(8),$r$1()(),hr$2(9,`span`,38),Ra(10,km,1,1)(11,Dm,1,1)(12,Em,1,1)(13,Rm,1,1)(14,Lm,1,1),$r$1(),Ra(15,Am,2,1,`span`,39),Ra(16,Fm,1,7,`bx-progress-bar`,40),$r$1(),Ra(17,Bm,5,7,`div`,41),$r$1()),i&2){let e,n=t.$implicit,o=gA(5),a=qo$1();eo(`is-failed`,n.status===`failed`),zo$1(`bxSurfaceInteractive`,!1),xr$1(`data-file-id`,n.id)(`aria-label`,n.file.name),cd$1(2),zo$1(`name`,a.fileIcon(n)),cd$1(2),zo$1(`bxTooltipTouch`,o.truncated()?`tap`:`none`)(`bxTooltip`,lR(6,15,n.file.name,o.truncated()))(`bxTooltipDwell`,a.tooltipDwell),xr$1(`tabindex`,o.truncated()?0:null),cd$1(4),qk(n.file.name),cd$1(2),Na((e=n.status)===`queued`?10:e===`uploading`?11:e===`uploaded`?12:e===`failed`?13:e===`canceled`?14:-1),cd$1(5),Na(n.pauseFailed?15:-1),cd$1(),Na(n.status===`failed`||n.status===`uploading`&&(!n.paused||n.progress!==void 0)?16:-1),cd$1(),Na(n.status!==`canceled`?17:-1)}}var Ns=class i{document=h(Y);i18n=h(yD,{optional:!0});submittedIds=X([]);fileInput=Yq.required(`fileInput`);browseTarget=Yq.required(`browseTarget`,{read:Ce});iconSlots=Kq(ni);rows=Zq(`row`,{read:Ce});retryTargets=Zq(`retryTarget`,{read:Ce});tooltipDwell=600;validationId=`bx-upload-validation-`+FX();dragging=X(!1);rejections=X([]);uploading=B$1(()=>this.session().batches().some(t=>t.files.some(e=>e.status===`uploading`&&this.submittedIds().includes(e.id))));hasStartIcon=B$1(()=>this.iconSlots().some(t=>t.elementRef.nativeElement.hasAttribute(`bxIconStart`)));hasEndIcon=B$1(()=>this.iconSlots().some(t=>t.elementRef.nativeElement.hasAttribute(`bxIconEnd`)));hasFailed=B$1(()=>this.errors().size>0);readOnlyState=B$1(()=>this.readonly()||this.readOnly());editable=B$1(()=>!this.disabled()&&!this.readOnlyState());accept=B$1(()=>zi(this.selection()).join(`,`)||null);manual=B$1(()=>this.selection().startMode!==`automatic`);browseButton=B$1(()=>{let t=this.button();return t&&t.action!==`upload`?t:void 0});uploadButton=B$1(()=>{let t=this.button();return t&&t.action===`upload`&&this.manual()?t:void 0});text=B$1(()=>{let t=this.session().labels,e=this.selection(),n=s(r({},st),{hint:zee(t.hint,this.i18n)});for(let o of Object.keys(st))n[o]=zee(t[o]??st[o],this.i18n,{maxFileSize:e.maxFileSize,maxFiles:Bi(e)});return n});fileLabel=B$1(()=>{let t=this.session().labels.fileLabel;return this.i18n?.version?.(),(e,n)=>zee(t??`${e} ${n}`,this.i18n,{action:e,fileName:n})});browseDescription=B$1(()=>this.readOnlyState()?[this.text().readOnly,this.text().hint].filter(Boolean).join(`. `):this.text().hint);errors=B$1(()=>{let t=/* @__PURE__ */ new Map;for(let e of this.session().batches())for(let n of e.files)n.status===`failed`&&t.set(n.id,zee(n.error,this.i18n)||this.text().failed);return t});buttonLabel=B$1(()=>zee(this.browseButton()?.label??this.uploadButton()?.label,this.i18n));removeActions=B$1(()=>[{id:`remove`,label:this.text().remove,icon:`trash-2`,role:`destructive`,completion:`dismiss`}]);canClear=B$1(()=>{if(!this.editable())return!1;let t=this.session();return!!(this.rejections().length||t.staged().length||t.batches().some(e=>e.files.some(n=>t.canRemove(n))))});session=re.required();selection=re({});button=re();focusBatch=re();disabled=re(!1,{transform:Ge});readonly=re(!1,{transform:Ge});readOnly=re(!1,{transform:Ge});filesRejected=vw();focusedBatch;constructor(){$e$1(()=>{this.uploading()||this.submittedIds.set([])}),Ew(t=>{let e=this.session(),n=this.rows(),o=this.document.defaultView;if(!o||!(`IntersectionObserver`in o))return;let a=/* @__PURE__ */ new Set,r=()=>e.setVisibleFiles(this,this.document.hidden?[]:[...a]),u=new IntersectionObserver(m=>{for(let f of m){let P=f.target.dataset.fileId;P&&(f.isIntersecting&&f.intersectionRatio>=.99?a.add(P):a.delete(P))}r()},{threshold:[0,.99,1]});for(let m of n)u.observe(m.nativeElement);this.document.addEventListener(`visibilitychange`,r),t(()=>{u.disconnect(),this.document.removeEventListener(`visibilitychange`,r),e.setVisibleFiles(this,[])})}),Ew(()=>{let t=this.focusBatch();if(this.focusedBatch===t||(this.focusedBatch=void 0,!t||!this.editable()))return;let e=this.retryTargets().find(({nativeElement:n})=>n.dataset.batch===t);e&&(this.focusedBatch=t,e.nativeElement.focus())})}browse(){this.editable()&&this.fileInput().nativeElement.click()}choose(t){let e=Array.from(t.files??[]);t.value=``,this.select(e)}dragOver(t){let e=t.dataTransfer;e?.types.includes(`Files`)&&(t.preventDefault(),e.dropEffect=this.editable()?`copy`:`none`,this.dragging.set(this.editable()))}dragLeave(t,e){(!(t.relatedTarget instanceof Node)||!e.contains(t.relatedTarget))&&this.dragging.set(!1)}drop(t){let e=t.dataTransfer;e?.types.includes(`Files`)&&(t.preventDefault(),this.dragging.set(!1),this.select(Array.from(e.files)))}start(){!this.editable()||this.uploading()||!this.session().staged().length||(this.browseTarget().nativeElement.focus(),this.submittedIds.set(this.session().staged().map(t=>t.id)),this.session().start())}canRemove(t){return this.editable()&&this.session().canRemove(t)}activateRowAction(t,e,n){if(this.canRemove(t)){if(t.status===`uploading`&&n!==void 0){e.focus(),this.session().cancel(n,t.id);return}this.browseTarget().nativeElement.focus(),this.session().remove(t.id,n)}}fileIcon(t){if(t.status===`canceled`)return`file-x`;if(t.status===`failed`)return`file-warning`;let e=t.file.type.toLowerCase();return e.startsWith(`image/`)?`file-image`:e.startsWith(`audio/`)?`file-audio`:e.startsWith(`video/`)?`file-video`:/zip|archive|compressed/.test(e)?`file-archive`:e.startsWith(`text/`)||/pdf|document|sheet/.test(e)?`file-text`:`file`}finishSwipe(t){this.session().remove(t)}togglePause(t,e){this.editable()&&this.session().setPaused(e,t.id,!t.paused)}clearAll(){this.canClear()&&(this.browseTarget().nativeElement.focus(),this.rejections.set([]),this.session().clearAll())}retryAll(){!this.editable()||!this.hasFailed()||(this.browseTarget().nativeElement.focus(),this.session().retryAll())}retry(t,e,n){this.editable()&&(n.focus(),this.session().retry(t,e))}select(t){if(!this.editable()||!t.length)return;let e=this.session().select(t,this.selection());this.rejections.set(e),e.length&&this.filesRejected.emit(e)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ho$1({type:i,selectors:[[`bx-file-upload`]],contentQueries:function(e,n,o){e&1&&kd$1(o,n.iconSlots,ni,4),e&2&&Mb$1()},viewQuery:function(e,n){e&1&&Ak(n.fileInput,Yb,5)(n.browseTarget,Qb,5,Ce)(n.rows,Jb,5,Ce)(n.retryTargets,em,5,Ce),e&2&&Mb$1(4)},inputs:{session:[1,`session`],selection:[1,`selection`],button:[1,`button`],focusBatch:[1,`focusBatch`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`]},outputs:{filesRejected:`filesRejected`},ngContentSelectors:nm,decls:29,vars:25,consts:[[`zone`,``],[`fileInput`,``],[`dropActions`,``],[`browseTarget`,``],[`startIcon`,``],[`endIcon`,``],[`fileRow`,``],[`row`,``],[`filenameOverflow`,`bxTruncate`],[`retryTarget`,``],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`drop-zone`,3,`dragover`,`dragleave`,`drop`,`bxSurfaceInteractive`],[`type`,`file`,`hidden`,``,3,`change`,`multiple`,`disabled`],[`name`,`cloud-upload`,`size`,`28`,`aria-hidden`,`true`,1,`drop-icon`],[1,`drop-label`],[1,`drop-hint`],[1,`drop-actions`],[`type`,`button`,`bx-button`,``,3,`click`,`variant`,`disabled`,`interactive`,`bxTooltip`,`bxTooltipDwell`],[`bxIconStart`,``,`aria-hidden`,`true`,1,`action-adornment`],[1,`action-label`],[`bxIconEnd`,``,`aria-hidden`,`true`,1,`action-adornment`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`role`,`status`,1,`validation`,3,`id`],[1,`rejections`],[1,`list-actions`],[1,`files`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[1,`projected-icon`],[`size`,`16`,1,`action-icon`,3,`name`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`bxSwipeActions`,``,3,`leftSwipeActions`,`swipeDisabled`,`swipeDismissFocus`,`swipeTooltipDwell`],[`bxSwipeActions`,``,3,`swipeDismissed`,`leftSwipeActions`,`swipeDisabled`,`swipeDismissFocus`,`swipeTooltipDwell`],[`bxSwipeContent`,``,`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`role`,`group`,`tabindex`,`-1`,1,`file`,3,`bxSurfaceInteractive`],[`size`,`24`,`aria-hidden`,`true`,1,`file-type-icon`,3,`name`],[1,`file-copy`],[`bxTruncate`,``,1,`file-name`,3,`bxTooltipTouch`,`bxTooltip`,`bxTooltipDwell`],[`aria-live`,`polite`,1,`file-state`],[`role`,`status`,1,`file-state`,`pause-error`],[3,`mode`,`value`,`failed`,`emissionIntensity`,`emissionRadius`,`failureText`,`label`],[1,`file-controls`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`file-icon`,`is-retry`,3,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`surfaceEffects`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`name`,`x`,`size`,`20`,`aria-hidden`,`true`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`file-icon`,`is-retry`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`name`,`rotate-cw`,`size`,`20`,`aria-hidden`,`true`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`click`,`surfaceEffects`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`size`,`20`,`aria-hidden`,`true`,3,`name`]],template:function(e,n){if(e&1){let o=Ib$1();xd$1(tm),hr$2(0,`div`,10,0),xo$1(`dragover`,function(r){return n.dragOver(r)})(`dragleave`,function(r){hl$1(o);let u=gA(1);return gl$1(n.dragLeave(r,u))})(`drop`,function(r){return n.drop(r)}),hr$2(2,`input`,11,1),xo$1(`change`,function(){hl$1(o);let r=gA(3);return gl$1(n.choose(r))}),$r$1(),Oa(4,`bx-icon`,12),hr$2(5,`p`,13),zA(6),$r$1(),Ra(7,om,2,1,`p`,14),hr$2(8,`div`,15,2)(10,`button`,16,3),xo$1(`click`,function(){return n.browse()}),hr$2(12,`span`,17),Ra(13,rm,1,4,`ng-container`),$r$1(),hr$2(14,`span`,18),zA(15),$r$1(),hr$2(16,`span`,19),Ra(17,lm,1,4,`ng-container`),$r$1()(),Ra(18,bm,5,7,`button`,20),$r$1()(),fd$1(19,gm,3,1,`ng-template`,null,4,uR)(21,fm,3,1,`ng-template`,null,5,uR),hr$2(23,`div`,21),Ra(24,_m,3,0,`ul`,22),$r$1(),Ra(25,Mm,4,5,`div`,23),Ra(26,Im,5,0,`ul`,24),fd$1(27,Hm,18,18,`ng-template`,null,6,uR)}if(e&2){let o,a;eo(`is-dragging`,n.dragging()&&n.editable())(`is-disabled`,n.disabled()),zo$1(`bxSurfaceInteractive`,!1),cd$1(2),zo$1(`multiple`,n.selection().multiple===!0)(`disabled`,!n.editable()),xr$1(`accept`,n.accept()),cd$1(4),qk(n.text().drop),cd$1(),Na(n.text().hint?7:-1),cd$1(3),zo$1(`variant`,n.browseButton()?`tonal`:`text`)(`disabled`,n.disabled())(`interactive`,n.editable())(`bxTooltip`,(n.browseButton()?n.buttonLabel():``)||n.text().browse)(`bxTooltipDwell`,n.tooltipDwell),xr$1(`aria-description`,n.browseDescription()||null)(`aria-describedby`,n.rejections().length?n.validationId:null),cd$1(3),Na((o=n.browseButton())?13:-1,o),cd$1(2),qk((n.browseButton()?n.buttonLabel():``)||n.text().browse),cd$1(2),Na((a=n.browseButton())?17:-1,a),cd$1(),Na(n.session().staged().length||n.uploading()?18:-1),cd$1(5),zo$1(`id`,n.validationId),cd$1(),Na(n.rejections().length?24:-1),cd$1(),Na(n.rejections().length||n.session().staged().length||n.session().batches().length?25:-1),cd$1(),Na(n.session().staged().length||n.session().batches().length?26:-1)}},dependencies:[we,JD,r_,ni,Ua,cl$1,Tt,Wt,xt,_n],styles:[`
[_nghost-%COMP%] {
  --%NS%bx-glass-decoration-opacity: var(--%NS%bx-file-upload-light-opacity, 0.4);
  display: block;
  min-inline-size: 0;
}
.drop-zone[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-file-upload-background, var(--%NS%bx-bg-neutral));
  --%NS%bx-glass-text: var(--%NS%bx-text-heading);
  --%NS%bx-glass-edge: var(--%NS%bx-file-upload-border, var(--%NS%bx-border-strong));
  --%NS%bx-glass-radius: var(--%NS%bx-file-upload-radius, var(--%NS%bx-rounded-lg, 0.75rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-file-upload-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  padding: var(--%NS%bx-file-upload-padding, var(--%NS%bx-space-5, 1.25rem));
  border: var(--%NS%bx-file-upload-border-width, var(--%NS%bx-border-width, 1px)) dashed var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
}
@supports (corner-shape: superellipse(1.5)) {
  .drop-zone[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.drop-zone[_ngcontent-%COMP%] {
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-text-heading);
  text-align: center;
  overflow-wrap: anywhere;
}
.drop-zone[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: calc(-1 * var(--%NS%bx-file-upload-border-width, var(--%NS%bx-border-width, 1px)));
  z-index: 2;
  border: inherit;
  border-radius: inherit;
  corner-shape: inherit;
  pointer-events: none;
}
.drop-zone.is-dragging[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral-active);
  --%NS%bx-glass-edge: var(--%NS%bx-text-brand);
  border-color: var(--%NS%bx-text-brand);
  border-style: solid;
  background: var(--%NS%bx-bg-neutral-active);
}
.drop-zone.is-disabled[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
}
.drop-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-brand);
}
.drop-label[_ngcontent-%COMP%], 
.drop-hint[_ngcontent-%COMP%] {
  margin: 0;
}
.drop-label[_ngcontent-%COMP%], 
.file-name[_ngcontent-%COMP%] {
  font-weight: 600;
}
.drop-hint[_ngcontent-%COMP%], 
.file-state[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.drop-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  max-inline-size: 100%;
}
.drop-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], 
.list-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-geometry-control-lg, 3rem);
  max-inline-size: 100%;
  white-space: normal;
}
.action-adornment[_ngcontent-%COMP%] {
  align-items: center;
  flex: none;
}
.action-adornment[_ngcontent-%COMP%]:empty, 
.action-adornment[_ngcontent-%COMP%]:has(.projected-icon:empty):not(:has(.action-icon)) {
  display: none;
}
.projected-icon[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
}
.projected-icon[_ngcontent-%COMP%]:empty, 
.projected-icon[_ngcontent-%COMP%]:not(:empty)    + .action-icon[_ngcontent-%COMP%] {
  display: none;
}
.action-label[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.files[_ngcontent-%COMP%], 
.rejections[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin: var(--%NS%bx-space-3, 0.75rem) 0 0;
  padding: 0;
  list-style: none;
  overflow-wrap: anywhere;
}
.rejections[_ngcontent-%COMP%], 
.pause-error[_ngcontent-%COMP%], 
.is-failed[_ngcontent-%COMP%]   .file-state[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
}
.list-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
  justify-content: flex-end;
  margin-block-start: var(--%NS%bx-space-2, 0.5rem);
}
.file[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-file-upload-row-background, var(--%NS%bx-bg-neutral));
  --%NS%bx-glass-text: var(--%NS%bx-text-heading);
  --%NS%bx-glass-edge: var(--%NS%bx-border-subtle);
  --%NS%bx-glass-radius: var(--%NS%bx-file-upload-row-radius, var(--%NS%bx-rounded-md, 0.5rem));
  --%NS%bx-glass-shadow: var(--%NS%bx-file-upload-row-shadow, var(--%NS%bx-shadow-control, 0 2px 4px rgba(0, 0, 0, 0.08)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  border: var(--%NS%bx-border-width, 1px) solid var(--%NS%bx-glass-edge);
  border-radius: var(--%NS%bx-glass-radius);
}
@supports (corner-shape: superellipse(1.5)) {
  .file[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.15));
  }
}
.file[_ngcontent-%COMP%] {
  background: var(--%NS%bx-glass-surface);
  color: var(--%NS%bx-glass-text);
}
.file.is-failed[_ngcontent-%COMP%] {
  --%NS%bx-glass-edge: var(--%NS%bx-file-upload-failed-border, color-mix(in srgb, var(--%NS%bx-border-danger) 35%, var(--%NS%bx-border-subtle)));
  --%NS%bx-glass-surface: var(--%NS%bx-file-upload-row-background, color-mix(in srgb, var(--%NS%bx-bg-neutral) 98%, var(--%NS%bx-text-danger)));
}
.file[_ngcontent-%COMP%]:focus {
  outline: 2px solid var(--%NS%bx-text-brand);
  outline-offset: -2px;
}
.file-type-icon[_ngcontent-%COMP%] {
  flex: none;
  color: var(--%NS%bx-text-secondary);
}
.is-failed[_ngcontent-%COMP%]   .file-type-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
}
.file-controls[_ngcontent-%COMP%] {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--%NS%bx-space-1, 0.25rem);
}
.file-icon.bx-btn[_ngcontent-%COMP%] {
  transition-property: color;
  transition-duration: calc(0.15s * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  background: transparent;
  border: none;
  padding: 0;
  inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-inline-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  min-block-size: var(--%NS%bx-field-action-size, var(--%NS%bx-geometry-control-sm, 2rem));
  --%NS%bx-icon-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  color: var(--%NS%bx-text-secondary);
  cursor: pointer;
  flex-shrink: 0;
}
.file-icon.bx-btn[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  block-size: var(--%NS%bx-field-action-icon-size, var(--%NS%bx-geometry-icon-sm, 1rem));
  pointer-events: none;
}
@supports (corner-shape: superellipse(1.5)) {
  .file-icon.bx-btn[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.35));
  }
}
.file-icon.bx-btn[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 0;
}
.file-icon.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-hover);
}
.file-icon.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
  color: var(--%NS%bx-text-primary);
  background: var(--%NS%bx-bg-element-active);
}
@media (forced-colors: active) {
  .file-icon.bx-btn[_ngcontent-%COMP%]:hover:not(:disabled), 
   .file-icon.bx-btn[_ngcontent-%COMP%]:active:not(:disabled) {
    color: HighlightText;
    background: Highlight;
    forced-color-adjust: none;
  }
}
.file-icon.bx-btn[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.file-icon.bx-btn[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-geometry-control-sm, 2rem);
  block-size: var(--%NS%bx-geometry-control-sm, 2rem);
}
.file-icon.bx-btn.is-retry[_ngcontent-%COMP%]:not(:disabled) {
  color: var(--%NS%bx-text-danger-readable, var(--%NS%bx-text-danger));
}
.file-name[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.file-copy[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  flex: 1 1 7rem;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
}
@media (forced-colors: active) {
  .drop-zone.is-dragging[_ngcontent-%COMP%] {
    border-color: Highlight;
  }
}`]})};var ws=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxTextPrefix`,``]],hostAttrs:[1,`bx-field-prefix`,`bx-field-text-adornment`]})};var Ts=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxTextSuffix`,``]],hostAttrs:[1,`bx-field-suffix`,`bx-field-text-adornment`]})};var Ps={parse:i=>{let t=i.trim().match(/^(.*?)(?:\s*(?:ext\.?|x|#)\s*(\d+))?$/i),e=t?.[1].replace(/[\s().-]/g,``)??``;return/^\+[1-9]\d{1,14}$/.test(e)?r({e164:e},t?.[2]?{extension:t[2]}:{}):null},format:i=>`${i.e164}${i.extension?` ext. ${i.extension}`:``}`};var Os=new M(`BX_PHONE_NUMBER_ADAPTER`);var jm=[[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Wm=[`[bxSuffix], [bxTextSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var qm=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var $m=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var Um=(i,t)=>t.code;function Gm(i,t){if(i&1&&(hr$2(0,`option`,4),zA(1),$r$1()),i&2){let e=t.$implicit,n=qo$1(2);zo$1(`value`,e.code),cd$1(),qk(n.countryText(e))}}function Km(i,t){if(i&1){let e=Ib$1();hr$2(0,`span`,1)(1,`select`,2),xo$1(`change`,function(o){hl$1(e);let a=qo$1();return gl$1(a.onCountryChange(o))}),hr$2(2,`option`,3),zA(3),$r$1(),Eb$1(4,Gm,2,2,`option`,4,Um),$r$1()()}if(i&2){let e=qo$1();cd$1(),zo$1(`id`,e.controlId()+`-country`)(`ariaLabel`,e.resolvedCountryLabel())(`value`,e.country()??``)(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),cd$1(2),qk(e.resolvedCountryLabel()),cd$1(),Cb$1(e.countries())}}var Is=class i extends Pe{i18n=h(yD,{optional:!0});sharedAdapter=h(Os,{optional:!0});draft=X(void 0);inputField=Yq(gn);effectiveAdapter=B$1(()=>this.adapter()??this.sharedAdapter??Ps);rawValue=yi(this.value,{parse:t=>{if(!t)return{value:null};let e=this.effectiveAdapter().parse(t,this.country()),n=this.value();return e?{value:n?.e164===e.e164&&n.extension===e.extension?n:e}:{error:{kind:`phone`}}},format:t=>t?this.effectiveAdapter().format(t,this.country()):``});displayValue=B$1(()=>this.draft()??this.rawValue());resolvedCountryLabel=B$1(()=>zee(this.countryLabel(),this.i18n));invalidDraft=B$1(()=>!!this.displayValue()&&!this.effectiveAdapter().parse(this.displayValue(),this.country()));adapter=re(void 0);country=Wq(void 0);countries=re([]);countryLabel=re(`Phone country`);autocomplete=re(`tel`);reset(){super.reset(),this.draft.set(void 0);let t=this.value();this.rawValue.set(t?this.effectiveAdapter().format(t,this.country()):``),this.inputField()?.reset()}focus(t){this.inputField()?.focus(t)}controlValidationErrors(){return!this.displayValue()&&this.effectiveRequired()?[{kind:`required`}]:this.invalidDraft()?[{kind:`phone`}]:[]}clearPendingEdit(){super.clearPendingEdit(),this.draft.set(void 0)}onPhoneInput(t){if(this.effectiveDisabled()||this.isReadonly())return;let e=String(t??``),n=this.ngControl?.control?.updateOn;n===`blur`||n===`submit`?this.draft.set(e):this.rawValue.set(e)}commitPendingValue(t){let e=this.draft();e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||this.effectiveDisabled()||this.isReadonly()||(this.rawValue.set(e),this.draft.set(void 0))}onPhoneBlur(){if(this.markAsTouched(),!this.invalidDraft()&&this.ngControl?.control?.updateOn!==`submit`){let t=this.value();this.rawValue.set(t?this.effectiveAdapter().format(t,this.country()):``),this.draft.set(void 0)}}onCountryChange(t){let e=t.target;if(this.effectiveDisabled()||this.isReadonly()){e.value=this.country()??``;return}this.country.set(e.value||void 0)}countryText(t){return zee(t.label,this.i18n)}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-phone-input`]],viewQuery:function(e,n){e&1&&Ak(n.inputField,gn,5),e&2&&Mb$1()},hostVars:1,hostBindings:function(e,n){e&2&&xr$1(`id`,null)},inputs:{adapter:[1,`adapter`],country:[1,`country`],countries:[1,`countries`],countryLabel:[1,`countryLabel`],autocomplete:[1,`autocomplete`]},outputs:{country:`countryChange`},features:[vt$1],ngContentSelectors:Wm,decls:5,vars:27,consts:[[`type`,`tel`,3,`valueChange`,`touch`,`glassiness`,`id`,`name`,`value`,`label`,`placeholder`,`autocomplete`,`hint`,`hintEnd`,`tooltip`,`error`,`errorPolicy`,`required`,`disabled`,`readOnly`,`loading`,`pending`,`ariaLabel`,`ariaLabelledBy`,`ariaDescribedBy`,`dataTestId`,`appearance`,`floatLabel`,`hideRequiredMarker`,`subscriptSizing`,`tooltipOnTruncate`],[`bxPrefix`,``,1,`bx-phone-country`],[`bxInput`,``,3,`change`,`id`,`ariaLabel`,`value`,`disabled`,`readOnly`],[`value`,``,`disabled`,``],[3,`value`]],template:function(e,n){e&1&&(xd$1(jm),hr$2(0,`bx-input-field`,0),xo$1(`valueChange`,function(a){return n.onPhoneInput(a)})(`touch`,function(){return n.onPhoneBlur()}),Ra(1,Km,6,6,`span`,1),yd$1(2),yd$1(3,1,qm),yd$1(4,2,$m),$r$1()),e&2&&(zo$1(`glassiness`,n.resolvedGlassiness())(`id`,n.controlId())(`name`,n.name())(`value`,n.displayValue())(`label`,n.label())(`placeholder`,n.placeholder())(`autocomplete`,n.autocomplete())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`error`,n.showError()?n.errorTexts().join(`
`):void 0)(`errorPolicy`,n.showError()?`always`:`submitted`)(`required`,n.effectiveRequired())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly())(`loading`,n.loading())(`pending`,n.pending())(`ariaLabel`,n.ariaLabel())(`ariaLabelledBy`,n.ariaLabelledBy())(`ariaDescribedBy`,n.describedBy())(`dataTestId`,n.dataTestId())(`appearance`,n.resolvedAppearance())(`floatLabel`,n.resolvedFloatLabel())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()),cd$1(),Na(n.countries().length?1:-1))},dependencies:[gn,Ai,Li],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.bx-phone-country[_ngcontent-%COMP%] {
  max-inline-size: var(--%NS%bx-phone-country-max-inline-size, 40%);
  min-inline-size: 0;
}
.bx-phone-country[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
  min-inline-size: 0;
  max-inline-size: 100%;
  border: 0;
  background: transparent;
  padding-inline: var(--%NS%bx-space-1, 0.25rem);
}`]})};function Zm(i,t){i&1&&Oa(0,`bx-loading-spinner`,14),i&2&&zo$1(`size`,24)(`decorative`,!0)}function Xm(i,t){if(i&1&&Oa(0,`bx-icon`,15),i&2){let e=qo$1().$implicit;zo$1(`name`,e===`success`?`check`:e===`failure`?`circle-alert`:`pause`)}}function Ym(i,t){if(i&1&&Ra(0,Zm,1,2,`bx-loading-spinner`,14)(1,Xm,1,1,`bx-icon`,15),i&2){let e=t.$implicit;Na(e===`loading`?0:1)}}function Qm(i,t){if(i&1&&(hr$2(0,`bdi`),zA(1),$r$1()),i&2){let e=qo$1(3);cd$1(),qk(e.failedCount())}}function Jm(i,t){if(i&1&&(hr$2(0,`bdi`),zA(1),$r$1()),i&2){let e=qo$1(3);cd$1(),qk(e.canceledCount())}}function eg(i,t){if(i&1&&(hr$2(0,`div`,7)(1,`bdi`),zA(2),$r$1(),Ra(3,Qm,2,1,`bdi`),Ra(4,Jm,2,1,`bdi`),$r$1()),i&2){let e=qo$1(),n=qo$1();cd$1(2),qk(n.uploadedCount()),cd$1(),Na(e.failed?3:-1),cd$1(),Na(e.canceled?4:-1)}}function tg(i,t){if(i&1&&(hr$2(0,`p`,8),zA(1),$r$1()),i&2){let e=qo$1(2);cd$1(),qk(e.contextTitle())}}function ng(i,t){if(i&1&&(hr$2(0,`span`),zA(1),$r$1()),i&2){let e=qo$1(3);cd$1(),qk(e.filenameSeparator())}}function ig(i,t){if(i&1&&(Ra(0,ng,2,1,`span`),hr$2(1,`bdi`),zA(2),$r$1()),i&2){let e=t.$implicit,n=t.$index;Na(n!==0?0:-1),cd$1(2),qk(e)}}function og(i,t){if(i&1){let e=Ib$1();hr$2(0,`button`,16),xo$1(`click`,function(){hl$1(e);let o=qo$1();return gl$1(o.retry())}),Oa(1,`bx-icon`,17),$r$1()}if(i&2){let e=qo$1(2);zo$1(`surfaceEffects`,!1)(`bxTooltip`,e.retry())(`bxTooltipDwell`,400),xr$1(`aria-label`,e.retry())(`aria-describedby`,e.summaryId)}}function ag(i,t){if(i&1&&Oa(0,`bx-progress-bar`,12),i&2){let e=qo$1(),n=qo$1();zo$1(`mode`,e.progress===null?`indeterminate`:`determinate`)(`value`,e.progress??0)(`label`,e.paused?n.paused():n.uploading())}}function rg(i,t){if(i&1&&(hr$2(0,`a`,13),zA(1),$r$1()),i&2){let e=qo$1(),n=qo$1();zo$1(`routerLink`,e.returnUrl)(`bxTooltip`,n.reviewFiles())(`bxTooltipDwell`,400),xr$1(`aria-describedby`,n.summaryId),cd$1(),Tb$1(` `,n.reviewFiles(),` `)}}function sg(i,t){if(i&1&&(hr$2(0,`div`,1)(1,`span`,2)(2,`bx-visual-transition`,3),fd$1(3,Ym,2,1,`ng-template`),$r$1()(),hr$2(4,`div`,4)(5,`div`,5)(6,`h4`,6)(7,`bdi`),zA(8),$r$1()(),Ra(9,eg,5,3,`div`,7),$r$1(),Ra(10,tg,2,1,`p`,8),hr$2(11,`div`,9)(12,`p`,10,0),iR(14,`bxTruncatedText`),Eb$1(15,ig,3,2,null,null,cA),$r$1(),Ra(17,og,2,5,`button`,11),$r$1(),Ra(18,ag,1,3,`bx-progress-bar`,12),Ra(19,rg,2,5,`a`,13),$r$1()()),i&2){let e=t,n=gA(13),o=qo$1();xr$1(`data-kind`,e.kind),cd$1(2),zo$1(`value`,e.kind===`progress`&&!e.paused?`loading`:e.kind),cd$1(4),zo$1(`id`,o.summaryId),cd$1(2),qk(e.kind===`progress`?e.paused?o.paused():o.uploading():o.outcomeMessage()),cd$1(),Na(e.kind===`progress`?9:-1),cd$1(),Na(o.contextTitle()?10:-1),cd$1(2),zo$1(`bxTooltipTouch`,n.truncated()?`tap`:`none`)(`bxTooltip`,lR(14,13,o.filenames(),n.truncated()))(`bxTooltipDwell`,400),xr$1(`tabindex`,n.truncated()?0:null),cd$1(3),Cb$1(e.filenames),cd$1(2),Na(e.kind===`failure`&&e.retry?17:-1),cd$1(),Na(e.kind===`progress`&&(!e.paused||e.progress!==null)?18:-1),cd$1(),Na(e.kind===`failure`&&e.returnUrl?19:-1)}}var Hi=class i extends yt{i18n=h(yD,{optional:!0});summaryId=`bx-upload-toast-`+FX();contextTitle=B$1(()=>zee(this.data()?.labels?.toastTitle,this.i18n));uploading=B$1(()=>zee(this.data()?.labels?.uploading??st.uploading,this.i18n));paused=B$1(()=>zee(this.data()?.labels?.paused??st.paused,this.i18n));retry=B$1(()=>zee(this.data()?.labels?.retry??st.retry,this.i18n));uploadedCount=B$1(()=>this.count(`uploaded`,this.data()?.labels?.uploadedCount));failedCount=B$1(()=>this.count(`failed`,this.data()?.labels?.failedCount));canceledCount=B$1(()=>this.count(`canceled`,this.data()?.labels?.canceledCount));reviewFiles=B$1(()=>zee(this.data()?.labels?.reviewFiles??st.reviewFiles,this.i18n));filenameSeparator=B$1(()=>zee(this.data()?.labels?.filenameSeparator??st.filenameSeparator,this.i18n));filenames=B$1(()=>this.data()?.filenames.join(this.filenameSeparator())??``);outcomeMessage=B$1(()=>{let t=this.data();if(!t||t.kind===`progress`)return``;let e=t.kind===`success`,n=e?t.uploaded:t.failed,o=e?t.labels?.successMessage:t.labels?.failureMessage,a=e?`${n} ${n===1?`file`:`files`} successfully uploaded`:`${n} ${n===1?`upload`:`uploads`} failed`;return zee(o??a,this.i18n,{count:n,total:t.total})});count(t,e){let n=this.data(),o=n?.[t]??0,a=n?.total??0;return zee(e??`${o} / ${a} ${t}`,this.i18n,{count:o,total:a})}static ɵfac=(()=>{let t;return function(n){return(t||(t=gr$2(i)))(n||i)}})();static ɵcmp=Ho$1({type:i,selectors:[[`bx-file-upload-toast`]],features:[vt$1],decls:1,vars:1,consts:[[`filenamesOverflow`,`bxTruncate`],[1,`toast-content`],[`aria-hidden`,`true`,1,`toast-icon`],[3,`value`],[1,`toast-copy`],[`role`,`status`,`aria-atomic`,`true`,1,`toast-summary`],[3,`id`],[1,`counts`],[1,`toast-context`],[1,`toast-details`],[`bxTruncate`,``,1,`toast-filenames`,3,`bxTooltipTouch`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`toast-retry`,3,`surfaceEffects`,`bxTooltip`,`bxTooltipDwell`],[3,`mode`,`value`,`label`],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,1,`toast-action`,3,`routerLink`,`bxTooltip`,`bxTooltipDwell`],[3,`size`,`decorative`],[`size`,`24`,3,`name`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`toast-retry`,3,`click`,`surfaceEffects`,`bxTooltip`,`bxTooltipDwell`],[`name`,`rotate-cw`,`size`,`20`,`aria-hidden`,`true`]],template:function(e,n){if(e&1&&Ra(0,sg,20,16,`div`,1),e&2){let o;Na((o=n.data())?0:-1,o)}},dependencies:[we,r_,$t,cl$1,ur,Wt,xt,Ju$1,_n],styles:[`
.toast-content[_ngcontent-%COMP%] {
  --%NS%upload-toast-icon: var(--%NS%bx-text-info);
  display: flex;
  align-items: flex-start;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding: var(--%NS%bx-space-4, 1rem);
  padding-inline-end: var(--%NS%bx-space-10, 2.5rem);
}
.toast-content[data-kind=success][_ngcontent-%COMP%] {
  --%NS%upload-toast-icon: var(--%NS%bx-text-success);
}
.toast-content[data-kind=failure][_ngcontent-%COMP%] {
  --%NS%upload-toast-icon: var(--%NS%bx-text-danger);
}
.toast-icon[_ngcontent-%COMP%] {
  display: inline-grid;
  flex: none;
  place-items: center;
  min-inline-size: var(--%NS%bx-space-6, 1.5rem);
  min-block-size: var(--%NS%bx-space-6, 1.5rem);
  color: var(--%NS%upload-toast-icon);
}
.toast-copy[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  flex: 1;
  gap: var(--%NS%bx-space-1, 0.25rem);
  min-inline-size: 0;
  color: var(--%NS%bx-text-secondary);
  overflow-wrap: anywhere;
}
.toast-copy[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
}
.toast-copy[_ngcontent-%COMP%]   bx-progress-bar[_ngcontent-%COMP%] {
  --%NS%bx-progress-color: var(--%NS%upload-toast-icon);
  margin-block-start: var(--%NS%bx-space-2, 0.5rem);
}
.toast-context[_ngcontent-%COMP%], 
.toast-filenames[_ngcontent-%COMP%], 
.counts[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.4;
}
.toast-details[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  column-gap: var(--%NS%bx-space-2, 0.5rem);
  inline-size: 100%;
}
.toast-filenames[_ngcontent-%COMP%] {
  flex: 1;
  min-inline-size: 0;
}
.toast-filenames[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.counts[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--%NS%bx-space-3, 0.75rem);
  margin-block-start: var(--%NS%bx-space-1, 0.25rem);
  font-variant-numeric: tabular-nums;
}
.toast-action[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-2, 0.5rem);
  min-block-size: 2.75rem;
  max-inline-size: 100%;
  text-align: start;
  white-space: normal;
}
.toast-retry.bx-btn[_ngcontent-%COMP%] {
  flex: none;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  padding: 0;
}`]})};var ji=class{constructor(t,e,n,o){this.options=t;this.toastrService=e;this.toastrGlobalSettingsService=n;this.router=o;this.labels=r({},t.labels),this.cancelable=t.cancelable??!1,t.notifications&&t.notifications.returnTo&&o&&(this.navigation=o.events.pipe(So$1(a=>a instanceof rt$1)).subscribe(()=>{for(let[a,r]of this.batchRuns)for(let u of r)this.syncToast(a,u)}))}options;toastrService;toastrGlobalSettingsService;router;staging=X([]);transfers=X([]);visibleFiles=/* @__PURE__ */ new Map;attempts=/* @__PURE__ */ new Map;batchRuns=/* @__PURE__ */ new Map;fileRuns=/* @__PURE__ */ new Map;destinations=/* @__PURE__ */ new Map;navigation;staged=this.staging.asReadonly();batches=this.transfers.asReadonly();files=B$1(()=>[...this.staged().map(t=>this.createFileControl(t)),...this.batches().flatMap(t=>t.files.map(e=>this.createFileControl(e,t.id)))]);labels;cancelable;nextId=0;disposed=!1;select(t,e={}){if(this.disposed)return[];let n=e.startMode===`automatic`,o=e.multiple&&!n?this.staging():[],a=zi(e),r=Bi(e),u=e.maxFileSize??1/0,m=[],f=[];for(let P of t)Ms(P,a)?P.size>Math.max(0,u)?f.push({file:P,reason:`size`}):o.length+m.length>=r?f.push({file:P,reason:`count`}):m.push({id:`file-${++this.nextId}`,file:P,status:`queued`}):f.push({file:P,reason:`type`});return m.length&&(n?this.startBatch(m):this.staging.set([...o,...m])),f}canRemove(t){return!this.disposed&&(t.status!==`uploading`||this.cancelable)}remove(t,e){if(this.disposed)return;if(e===void 0){this.staging.update(o=>o.filter(a=>a.id!==t));return}let n=this.transfers().find(o=>o.id===e);n&&this.removeBatchFiles(n,n.files.filter(o=>o.id===t&&this.canRemove(o)))}clearAll(){if(this.disposed)return;let t=this.transfers().map(e=>e.id);this.staging.set([]);for(let e of t){let n=this.transfers().find(o=>o.id===e);n&&this.removeBatchFiles(n,n.files.filter(o=>this.canRemove(o)))}}start(){let t=this.staging();this.disposed||!t.length||(this.staging.set([]),this.startBatch(t))}retry(t,e){let n=this.transfers().find(a=>a.id===t),o=n?.files.find(a=>a.id===e);!this.disposed&&n&&o?.status===`failed`&&this.request(n,[o],!0)}retryAll(){if(!this.disposed)for(let t of this.transfers()){let e=t.files.filter(n=>n.status===`failed`);e.length&&this.request(t,e,!0)}}setVisibleFiles(t,e){if(!this.disposed){e.length?this.visibleFiles.set(t,new Set(e)):this.visibleFiles.delete(t);for(let[n,o]of this.batchRuns)for(let a of o)this.syncToast(n,a)}}setPaused(t,e,n){let o=this.transfers().find(f=>f.id===t)?.files.find(f=>f.id===e),a=this.attempts.get(e),r=a?.pauseHandler;if(!o||!r||!a||!this.isCurrent(e,a)||o.pausePending||n===(o.paused??!1))return;let u=()=>{this.isCurrent(e,a)&&this.updateFile(t,e,{pausePending:!1,pauseFailed:!0})},m=()=>{this.isCurrent(e,a)&&this.updateFile(t,e,{paused:n,pausePending:!1})};this.updateFile(t,e,{pausePending:!0,pauseFailed:!1});try{let f=r(n,a.abortController.signal);f?f.then(m,u):m()}catch{u()}}cancel(t,e){let n=this.transfers().find(a=>a.id===t),o=this.attempts.get(e);!this.cancelable||!o||!n?.files.some(a=>a.id===e)||(this.attempts.delete(e),o.abortController.abort(),this.updateFile(t,e,{status:`canceled`,progress:void 0,pausable:!1,paused:!1,pausePending:!1,pauseFailed:!1}))}clearBatch(t){let e=this.transfers().find(n=>n.id===t);!e||e.files.some(n=>n.status===`uploading`||n.status===`queued`)||this.forgetBatch(t)}destroy(){if(!this.disposed){this.disposed=!0,this.navigation?.unsubscribe();for(let t of this.attempts.values())t.abortController.abort();for(let t of this.batchRuns.values())for(let e of t)for(let n of e.toasts.values())n.close();this.visibleFiles.clear(),this.attempts.clear(),this.batchRuns.clear(),this.fileRuns.clear(),this.destinations.clear(),this.staging.set([]),this.transfers.set([])}}createFileControl(t,e){let n=t.status===`uploading`,o=n&&!!t.pausable&&!t.pausePending,a=r=>{e!==void 0&&this.setPaused(e,t.id,r)};return s(r({},t),{batchId:e,canPause:o&&!t.paused,canResume:o&&!!t.paused,canRetry:t.status===`failed`,canCancel:n&&this.cancelable,canRemove:this.canRemove(t),pause:()=>a(!0),resume:()=>a(!1),retry:()=>{e!==void 0&&this.retry(e,t.id)},cancel:()=>{e!==void 0&&this.cancel(e,t.id)},remove:()=>this.remove(t.id,e)})}startBatch(t){let e={id:FX(),total:t.length,files:t};if(this.options.notifications&&this.options.notifications.returnTo&&this.router){let n=this.options.notifications.returnTo(e.id);this.destinations.set(e.id,[n,os$1(n,this.router,{paths:`exact`,queryParams:`ignored`,fragment:`ignored`})])}this.transfers.update(n=>[e,...n]),this.request(e,t,!1)}request(t,e,n){let o=new Set(e.map(m=>m.id)),a=s(r({},t),{files:t.files.map(m=>o.has(m.id)?s(r({},m),{status:`uploading`,progress:n&&m.progress!==void 0?0:void 0,error:void 0}):m)}),r$10=e.map(m=>this.createAttempt(t.id,m));this.replaceBatch(a),this.startRun(t.id,e);let u=()=>r$10.forEach(m=>m.fail());try{let m=this.options.upload({batchId:t.id,retry:n,files:r$10});m&&m.then(()=>r$10.forEach(f=>f.complete()),u)}catch{u()}}startRun(t,e){if(this.options.notifications===!1)return;let n={files:/* @__PURE__ */ new Map,toasts:/* @__PURE__ */ new Map},o=/* @__PURE__ */ new Set,a=this.batchRuns.get(t)??[];for(let r$11 of e){let u=this.fileRuns.get(r$11.id),m=u?.files.get(r$11.id);u&&m&&(u.files.set(r$11.id,s(r({},m),{availability:`retried`})),o.add(u)),n.files.set(r$11.id,{name:r$11.file.name,status:`uploading`}),this.fileRuns.set(r$11.id,n)}a.push(n),this.batchRuns.set(t,a);for(let r of o)this.syncToast(t,r),!r.toasts.size&&[...r.files.values()].every(u=>u.availability===`retried`)&&a.splice(a.indexOf(r),1);this.syncToast(t,n)}createAttempt(t,e){let n={abortController:new AbortController};return this.attempts.set(e.id,n),{id:e.id,file:e.file,signal:n.abortController.signal,reportProgress:o=>{if(!this.isCurrent(e.id,n)||o!==void 0&&!Number.isFinite(o))return;this.transfers().find(r=>r.id===t)?.files.find(r=>r.id===e.id)?.paused||this.updateFile(t,e.id,{progress:o===void 0?void 0:Math.max(0,Math.min(100,o))})},setPauseHandler:o=>{this.isCurrent(e.id,n)&&(n.pauseHandler=o,this.updateFile(t,e.id,{pausable:!0}))},complete:()=>this.finish(t,e.id,n,`uploaded`),fail:o=>this.finish(t,e.id,n,`failed`,o)}}isCurrent(t,e){return!this.disposed&&this.attempts.get(t)===e}finish(t,e,n,o,a){this.isCurrent(e,n)&&(this.attempts.delete(e),this.updateFile(t,e,{status:o,error:a,progress:o===`uploaded`?100:this.transfers().find(r=>r.id===t)?.files.find(r=>r.id===e)?.progress,pausable:!1,paused:!1,pausePending:!1,pauseFailed:!1}))}updateFile(t,e,n){let o=this.transfers().find(f=>f.id===t),a=o?.files.find(f=>f.id===e);if(!o||!a)return;let r$12=r(r({},a),n),u=this.fileRuns.get(e),m=u?.files.get(e);this.replaceBatch(s(r({},o),{files:o.files.map(f=>f.id===e?r$12:f)})),u&&m&&(u.files.set(e,s(r({},m),{status:r$12.status,progress:r$12.progress,paused:r$12.paused})),this.syncToast(t,u))}replaceBatch(t){this.transfers.update(e=>e.map(n=>n.id===t.id?t:n))}removeBatchFiles(t,e){if(!e.length)return;let n=new Set(e.map(u=>u.id)),o=t.files.filter(u=>!n.has(u.id)),a=/* @__PURE__ */ new Set,r$13=[];for(let u of e){let m=this.attempts.get(u.id),f=this.fileRuns.get(u.id),P=f?.files.get(u.id);m&&(this.attempts.delete(u.id),r$13.push(m.abortController)),f&&P&&(f.files.set(u.id,s(r({},P),{availability:`removed`,status:u.status===`uploading`?`canceled`:u.status})),this.fileRuns.delete(u.id),a.add(f))}if(o.length){this.replaceBatch(s(r({},t),{files:o}));for(let u of a)this.syncToast(t.id,u)}else this.forgetBatch(t.id);for(let u of r$13)u.abort()}forgetBatch(t){this.transfers.update(e=>e.filter(n=>n.id!==t));for(let e of this.batchRuns.get(t)??[]){for(let n of e.toasts.values())n.close();for(let n of e.files.keys())this.fileRuns.delete(n)}this.batchRuns.delete(t),this.destinations.delete(t)}syncToast(t,e){let n=this.options.notifications;if(n===!1||this.disposed)return;let[o,a]=this.destinations.get(t)??[],r$14=[...e.files.values()],u=r$14.length,m=r$14.filter(de=>de.status===`uploading`),f=m.length>0,P=f&&m.every(de=>de.paused),O=r$14.filter(de=>de.status===`uploaded`),R=r$14.filter(de=>de.status===`failed`&&de.availability!==`retried`),F=R.some(de=>de.availability===void 0),K=[...e.files].filter(([,de])=>de.status===`failed`&&de.availability===void 0).map(([de])=>de),te=K.length>0&&K.every(de=>[...this.visibleFiles.values()].some(Wi=>Wi.has(de))),k=r$14.filter(de=>de.status===`canceled`).length,z=m.some(de=>de.progress===void 0)?null:(u-m.length+m.reduce((de,Wi)=>de+(Wi.progress??0)/100,0))/u*100,X=F?o??null:null,me=F&&!X?()=>this.retryFailed(t,e):null,Se={total:u,uploaded:O.length,failed:R.length,canceled:k,paused:P,progress:z,returnUrl:X,retry:me,labels:this.labels},{toasts:le}=e,Qe=n?.durationInMs??this.toastrGlobalSettingsService.durationInMs();if(te&&(le.get(`failure`)?.close(),le.delete(`failure`)),f){(le.has(`progress`)||a&&!a())&&this.showToast(le,s(r({},Se),{kind:`progress`,filenames:r$14.map(de=>de.name)}),0);return}let De=le.get(`progress`),Fn=Se.uploaded>0&&n?.success!==!1&&le.get(`success`)?.data()?.uploaded!==Se.uploaded;le.delete(`progress`),Fn&&De&&(De.state()===`queued`||De.state()===`open`)?le.set(`success`,De):De?.close(),Fn&&this.showToast(le,s(r({},Se),{kind:`success`,filenames:O.map(de=>de.name)}),Qe,!0),Se.failed>0&&!te?this.showToast(le,s(r({},Se),{kind:`failure`,filenames:R.map(de=>de.name)}),F?0:Qe):(le.get(`failure`)?.close(),le.delete(`failure`))}showToast(t,e,n,o=!1){let a=t.get(e.kind),r=e.kind===`failure`?`text-danger`:e.kind===`success`?`text-success`:`text-info`,u=e.kind===`success`&&this.toastrGlobalSettingsService.showProgressBar();if(a&&(!o||a.state()!==`closed`&&a.state()!==`closing`)){let P=a.config().durationInMs!==n||o;a.patch({data:e,durationInMs:P?n:void 0,closeButtonColor:r,progressBarColor:r,showProgressBar:u});return}let m=this.options.notifications,f=this.toastrService.queueToast(Hi,{data:e,position:m?m.position:void 0,durationInMs:n,closeButtonColor:r,progressBarColor:r,showProgressBar:u});t.set(e.kind,f)}retryFailed(t,e){let n=this.transfers().find(a=>a.id===t),o=n?.files.filter(a=>a.status===`failed`&&this.fileRuns.get(a.id)===e)??[];!this.disposed&&n&&o.length&&this.request(n,o,!0)}};var ks=class i{router=h(yt$1,{optional:!0});toastrGlobalSettingsService=h(vt);toastrService=h(sn);createSession(t,e){let n=new ji(t,this.toastrService,this.toastrGlobalSettingsService,this.router);return e?.onDestroy(()=>n.destroy()),n}static ɵfac=function(e){return new(e||i)};static ɵprov=H({token:i,factory:i.ɵfac,providedIn:`root`})};export{lv as A,ss as B,gr as C,ks as D,hn as E,pv as F,we as G,us as H,ri as I,xs as J,wr as K,rs as L,mv as M,nt as N,ln as O,pt as P,rv as R,gn as S,he as T,uv as U,sv as V,vt as W,yt as Y,bs as _,Gl as a,dv as b,Mn as c,Ri as d,Rn as f,av as g,at as h,Et as i,ms as j,ls as k,Nn as l,Tt as m,Cs as n,Is as o,Ts as p,ws as q,Ei as r,Li as s,Ai as t,Ns as u,bv as v,gv as w,es as x,cv as y,sn as z};