import{t as A}from"./chunk-BWddZ0rk.js";import{B as ht,D as ar,F as ft,M as er,T as _l$1,V as ir,X as nr,a as Fe,b as Xs$1,c as Je,d as Ks$1,et as qn,ft as zt,m as Qi,n as At,ot as tr,q as mn$1,r as Cl$1,t as $o$1,ut as xl$1,x as Yn}from"./chunk-DZJgBHVi.js";import{$a as s4,$i as ls$1,$n as Ya,$r as fD,$t as PC,Aa as q,An as VC,Ao as wee,At as LN,Ba as rA,Bi as kee,Bn as Wr$1,Bo as yC,Br as dk,Ca as oi,Ci as he,Cn as UK,Co as vK,Cr as b,Ct as Kh,D as Ce,Da as pD,Dn as Un,Dr as bo$1,Ea as ot$1,Ei as ht$1,Et as Kt,Fi as jh,Fn as WK,Fr as cs$1,G as Fu$1,Gi as lX,Gr as eN,Gt as OC,H as Fo$1,Hn as Wy,Ht as Nd$1,I as Ek,Ii as jn,Io as xa,Ir as dX,It as Ma,J as Gk,Ja as ree,Jn as Xm$1,Jo as z,K as Ge,Ka as rb$1,Ki as le,Kr as eR,Kt as OI,La as qy,Li as jw,Lr as dd$1,M as Dw,Mi as ii,Mn as VT,Mr as cX,Mt as Lo$1,Ni as ik,Nn as Vo$1,No as xD,Nt as Lu$1,O as Co$1,Oa as pb$1,Or as br,Ot as LC,P as EN,Pi as j,Pn as W,Q as Gs$1,Qa as ro,Qi as lre,Qt as P1,R as F,Ra as r1,Ri as kC,Rr as de,Sa as oe,Sn as U1,So as uu$1,St as Ka,T as CN,Ti as hr$1,Tr as bQ,Tt as Ko$1,U as Fr$1,Ui as kt,Un as X1,Uo as ye,Ur as eA,V as Fn,Vi as kh,Vr as dt,Wn as XJ,Wo as yee,X as Gn,Xa as rl$1,Y as Gl$1,Ya as rg$1,Yn as Xt,Yr as ed$1,Zo as zs$1,Zr as eo,Zt as Ok,_ as BC,_n as Ss$1,_o as uC,a as $e,aa as nA,ai as fk,ao as sd$1,b as Bk,ba as ob$1,bi as hQ,bn as Te,bo as uk,br as ai,c as $n,ca as nb$1,cn as Ql$1,co as so,da as nee,di as gK,dn as Rd$1,do as tN,dr as _i$1,dt as It,ei as fQ,en as Pa,eo as sA,er as Yc$1,fa as no,fn as Re,ft as Iw,gi as gr$1,go as u1,gt as Jl$1,h as At$1,hi as gee,hn as SO,ht as JN,i as $b$1,ia as n4,in as Q1,io as sb$1,ja as q1,ji as id$1,jn as VR,jo as wh,ka as pr,ki as iN,ko as wd$1,kr as c4,kt as LK,la as nd$1,ln as Qm$1,lr as _1,lt as IR,ma as o4,mi as ge$1,mn as SN,na as me,ni as fe,nn as Pk,nr as Z1,nt as HN,oi as fr$1,oo as si$1,p as Ao$1,pa as o1,qi as lee,qn as Xl$1,qt as ON,ra as mo$1,ri as fee,ro as sN,rt as He,sa as nN,si as ft$1,so as sk,t as $1,ta as mQ,ti as fd$1,u as A$1,ua as ne,un as Qt,v as BR,vi as hD,vo as ue,wa as ol$1,wi as ho$1,wn as Ue,wr as bD,wt as Kn,x as Br$1,xt as KN,yn as TX,yr as ag$1,yt as K1,z as FC,za as r4,zn as Wn,zo as xo$1,zr as dee}from"./chunk-CYvHp0iB.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var bo=class{_document;_textarea;constructor(t,e){this._document=e;let n=this._textarea=this._document.createElement(`textarea`),o=n.style;o.position=`fixed`,o.top=o.opacity=`0`,o.left=`-999em`,n.setAttribute(`aria-hidden`,`true`),n.value=t,n.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(n)}copy(){let t=this._textarea,e=!1;try{if(t){let n=this._document.activeElement;t.select(),t.setSelectionRange(0,t.value.length),e=this._document.execCommand(`copy`),n&&n.focus()}}catch{}return e}destroy(){let t=this._textarea;t&&(t.remove(),this._textarea=void 0)}};var gr=(()=>{class i{_document=b(q);copy(e){let n=this.beginCopy(e),o=n.copy();return n.destroy(),o}beginCopy(e){return new bo(e,this._document)}static ɵfac=function(n){return new(n||i)};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var vt=class i{position=W(`top-right`);animate=W(!0);wrapperClass=W(void 0);durationInMs=W(5e3);swipeToDismiss=W(!0);maxOpened=W(4);glassiness=W(`auto`);glassQuality=W(`enhanced`);closeLabel=W(`Close toast`);showCloseButton=W(!0);closeButtonColor=W(`text-primary`);showProgressBar=W(!0);progressBarColor=W(`text-primary`);update(t){t.position!==void 0&&this.position.set(t.position),t.animate!==void 0&&this.animate.set(t.animate),t.wrapperClass!==void 0&&this.wrapperClass.set(t.wrapperClass),t.durationInMs!==void 0&&this.durationInMs.set(t.durationInMs),t.swipeToDismiss!==void 0&&this.swipeToDismiss.set(t.swipeToDismiss),t.maxOpened!==void 0&&this.maxOpened.set(t.maxOpened),t.glassiness!==void 0&&this.glassiness.set(t.glassiness),t.glassQuality!==void 0&&this.glassQuality.set(t.glassQuality),t.closeLabel!==void 0&&this.closeLabel.set(t.closeLabel),t.showCloseButton!==void 0&&this.showCloseButton.set(t.showCloseButton),t.closeButtonColor!==void 0&&this.closeButtonColor.set(t.closeButtonColor),t.showProgressBar!==void 0&&this.showProgressBar.set(t.showProgressBar),t.progressBarColor!==void 0&&this.progressBarColor.set(t.progressBarColor)}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var pt=class{configuration;lifecycle=W(`queued`);pauseReasons=/* @__PURE__ */ new Set;isPaused=W(!1);afterClosedSubject=new ge$1;pauseSubject=new ge$1;resumeSubject=new ge$1;durationSubject=new ge$1;config;data=F(()=>this.config().data);state=this.lifecycle.asReadonly();paused=this.isPaused.asReadonly();afterClosed$=this.afterClosedSubject.asObservable();onPause$=this.pauseSubject.asObservable();onResume$=this.resumeSubject.asObservable();durationChanges$=this.durationSubject.asObservable();closeHandler;constructor(t={}){this.configuration=W(r({},t)),this.config=this.configuration.asReadonly()}patch(t){this.state()===`closing`||this.state()===`closed`||(this.configuration.update(e=>s(r({},e),{border:t.border===void 0?e.border:t.border===null?void 0:r(r({},e.border),t.border),data:t.data===void 0?e.data:this.patchData(e.data,t.data),durationInMs:t.durationInMs===void 0?e.durationInMs:Math.max(0,Number.isFinite(t.durationInMs)?t.durationInMs:0),closeLabel:t.closeLabel??e.closeLabel,showCloseButton:t.showCloseButton??e.showCloseButton,closeButtonColor:t.closeButtonColor===void 0?e.closeButtonColor:t.closeButtonColor??void 0,showProgressBar:t.showProgressBar??e.showProgressBar,progressBarColor:t.progressBarColor===void 0?e.progressBarColor:t.progressBarColor??void 0,wrapperClass:t.wrapperClass===void 0?e.wrapperClass:t.wrapperClass??void 0,hasDefaultBackground:t.hasDefaultBackground??e.hasDefaultBackground,glassiness:t.glassiness??e.glassiness,glassQuality:t.glassQuality??e.glassQuality})),t.durationInMs!==void 0&&this.durationSubject.next(this.config().durationInMs??0))}close(t){this.state()===`closing`||this.state()===`closed`||(this.beginClose(),this.closeHandler?this.closeHandler(t):this.completeClose(t))}pause(){this.setPauseReason(`explicit`,!0)}resume(){this.setPauseReason(`explicit`,!1)}setPauseReason(t,e){if(this.state()===`closing`||this.state()===`closed`)return;e?this.pauseReasons.add(t):this.pauseReasons.delete(t);let n=this.pauseReasons.size>0;n!==this.paused()&&(this.isPaused.set(n),n?this.pauseSubject.next():this.resumeSubject.next())}attach(t){this.state()===`queued`&&(this.closeHandler=t,this.lifecycle.set(`open`))}beginClose(){this.state()!==`closed`&&this.lifecycle.set(`closing`)}completeClose(t){this.state()!==`closed`&&(this.lifecycle.set(`closed`),this.closeHandler=void 0,this.afterClosedSubject.next(t),this.afterClosedSubject.complete(),this.pauseSubject.complete(),this.resumeSubject.complete(),this.durationSubject.complete())}patchData(t,e){if(!this.isPlainObject(e))return e;let n=Object.fromEntries(Object.entries(e).filter(([,o])=>o!==void 0));return r(r({},this.isPlainObject(t)?t:{}),n)}isPlainObject(t){if(t===null||typeof t!=`object`)return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}};var yt=class i{toastRef=b(pt);toast=this.toastRef;data=this.toast.data;onToastInit(){}close(t){this.toast?.close(t)}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac})};function Rs(i,t){if(i&1&&ed$1(0,`bx-loading-spinner`,6),i&2){let e=Br$1(3),n=$1(0);hr$1(`size`,e.iconSize())(`label`,n?.loadingLabel??`Loading`)}}function Ls(i,t){if(i&1&&ed$1(0,`bx-icon`,7),i&2){let e=Br$1().$implicit,n=Br$1(2);hr$1(`name`,e.name)(`size`,n.iconSize())(`color`,e.color)(`bgColor`,e.bgColor)(`strokeWidth`,e.strokeWidth)}}function As(i,t){if(i&1&&Ql$1(0,Rs,1,2,`bx-loading-spinner`,6)(1,Ls,1,5,`bx-icon`,7),i&2){let e=t.$implicit;Jl$1(e===`loading`?0:e?1:-1)}}function Fs(i,t){if(i&1&&(pr(0,`span`,4)(1,`bx-visual-transition`,5),Xl$1(2,As,2,1,`ng-template`),Fr$1()()),i&2){let e=Br$1(),n=$1(0);jn(`min-inline-size`,e.iconSize(),`px`)(`min-block-size`,e.iconSize(),`px`),Gl$1(),hr$1(`value`,n?.loading?`loading`:n?.icon)}}function Vs(i,t){if(i&1&&(pr(0,`h4`,8),P1(1),Fr$1(),pr(2,`p`,9),P1(3),Fr$1()),i&2){let e=Br$1();Gl$1(),sk(e.resolvedTitle()),Gl$1(2),sk(e.resolvedMessage())}}function zs(i,t){if(i&1&&(pr(0,`p`,3),P1(1),Fr$1()),i&2){let e=Br$1();Gl$1(),sk(e.resolvedMessage())}}var nt=class i extends yt{i18n=b(PC,{optional:!0});resolvedTitle=F(()=>XJ(this.data()?.title??void 0,this.i18n));resolvedMessage=F(()=>XJ(this.data()?.message,this.i18n));iconSize=F(()=>{let t=Number(this.data()?.icon?.size??24);return Number.isFinite(t)&&t>0?t:24});static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-simple-toast`]],features:[ht$1],decls:6,vars:4,consts:[[1,`simple-toast`,3,`ngClass`],[1,`simple-toast-icon-area`,3,`min-inline-size`,`min-block-size`],[`aria-live`,`polite`,`aria-atomic`,`true`,1,`simple-toast-content`],[1,`simple-toast-message`,`large-message`],[1,`simple-toast-icon-area`],[3,`value`],[3,`size`,`label`],[3,`name`,`size`,`color`,`bgColor`,`strokeWidth`],[1,`simple-toast-title`],[1,`simple-toast-message`]],template:function(e,n){if(e&1&&(fk(0),pr(1,`div`,0),Ql$1(2,Fs,3,5,`span`,1),pr(3,`div`,2),Ql$1(4,Vs,4,2)(5,zs,2,1,`p`,3),Fr$1()()),e&2){let o=U1(n.data());Gl$1(),hr$1(`ngClass`,o?.type??`info`),Gl$1(),Jl$1(o?.icon||o?.loading!==void 0?2:-1),Gl$1(2),Jl$1(n.resolvedTitle()?4:5)}},dependencies:[eR,xD,zt,Fu$1],styles:[`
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
}`]})};var Bs=[`dynamicContainer`];var Hs=[`toastSwipeTarget`];var js=[`animatorWrapper`];var Ws=[`progressBar`];function qs(i,t){if(i&1){let e=ob$1();pr(0,`button`,9),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.closeToast())}),ed$1(1,`bx-icon`,10),Fr$1()}if(i&2){let e=Br$1();br(`aria-label`,e.resolvedCloseLabel()),Gl$1(),hr$1(`color`,e.closeButtonColor())}}function $s(i,t){if(i&1&&(pr(0,`div`,11),ed$1(1,`div`,12,3),Fr$1()),i&2){let e=Br$1();jn(`background`,e.progressBarBgCssVar()),Gl$1(),jn(`background`,e.progressBarCssVar())}}var ri=class i{i18n=b(PC,{optional:!0});elementRef=b(ye);themingService=b(oi);ngZone=b(de);platformId=b(Ue);bxGlassLightingService=b(hD);bxA11yService=b(Fo$1);toastrGlobalSettingsService=b(vt);toastRef=b(pt);swipeMotion=Wn([0],([t])=>this.currentTranslateY.set(t));gestureActive=W(!1);resolvedCloseLabel=F(()=>XJ(this.config().closeLabel??`Close toast`,this.i18n));showCloseButton=F(()=>this.config().showCloseButton??this.toastrGlobalSettingsService.showCloseButton());closeButtonColor=F(()=>this.config().closeButtonColor??this.toastrGlobalSettingsService.closeButtonColor());showProgressBar=F(()=>this.config().showProgressBar===!1?!1:this.config().showProgressBar===!0||this.config().progressBarColor!==void 0);progressBarColor=F(()=>{if(!this.showProgressBar())return;let t=this.config().progressBarColor??this.toastrGlobalSettingsService.progressBarColor();return jh(t)?this.themingService.activeTheme()===`dark`?t.dark??t.light:t.light:t});progressBarCssVar=F(()=>{let t=this.progressBarColor();return t?Ka(t):void 0});progressBarBgCssVar=F(()=>{let t=this.progressBarColor();return t?Ka(uC(t)):void 0});isAnimated=F(()=>!this.bxA11yService.isReducedMotion()&&this.config().animate!==!1);isBottom=F(()=>(this.config().position??this.toastrGlobalSettingsService.position()).includes(`bottom`));simpleToastSurface=F(()=>{let t=this.componentRef?.instance;return t instanceof nt?`color-mix(in srgb, var(--bx-bg-surface) 92%, var(--bx-bg-${t.data()?.type??`info`}))`:null});emissionColor=F(()=>{let t=this.componentRef?.instance;return t instanceof nt?`var(--bx-text-${t.data()?.type??`info`})`:this.progressBarCssVar()});wrapperClasses=F(()=>{return`${this.isBottom()?`anim-dir-bottom`:`anim-dir-top`} ${this.config().wrapperClass??`default-wrapper`}${this.config().hasDefaultBackground===!1?` no-bg`:``}`});toastrTransform=F(()=>this.isSwipingFinished()?this.isBottom()?`translateY(150px)`:`translateY(-150px)`:this.currentTranslateY()!==0?`translateY(${this.currentTranslateY()}px)`:null);dynamicContainer=r4.required(`dynamicContainer`,{read:mo$1});toastSwipeTarget=r4.required(`toastSwipeTarget`);animatorWrapper=r4.required(`animatorWrapper`);progressBar=r4(`progressBar`);config=this.toastRef.config;isVisible=W(!1);currentTranslateY=W(0);isSwipingFinished=W(!1);isCollapsing=W(!1);componentRef;originElement;cancelSwipe;light;lightFrame;lastLightProgress=-1;lastLightColor;destroyed=!1;progressAnimation;subs=new Te;remainingMs=0;timerStartTime=0;lifetimeMs=0;viewReady=!1;closing=!1;progressElement;progressStart=1;entranceTimeout;collapseTimeout;closeResult;isTrackingSwipe=!1;isTouchActive=!1;autoCloseTimeout;hasEmittedClose=!1;cleanupListeners=[];swipeCleanupListeners=null;globalResizeCleanup=null;constructor(){$e(()=>{this.isAnimated()||this.swipeMotion.retarget([this.currentTranslateY()],!0)}),Bk(()=>{let t=this.progressBar()?.nativeElement,e=this.isAnimated(),n=this.toastRef.state();this.config(),this.emissionColor(),fe(()=>{if(!(this.destroyed||!this.viewReady)){if(n===`closing`){e||this.finishClose();return}this.syncProgressAnimation(t),this.lastLightProgress=-1,e&&!this.toastRef.paused()?this.startLightFrame():(this.stopLightFrame(),this.paintLight())}})})}ngOnInit(){this.subs.add(this.toastRef.durationChanges$.subscribe(()=>{this.viewReady&&!this.closing&&this.resetLifetime()})),this.subs.add(this.toastRef.onPause$.subscribe(()=>{this.pauseTimer(),this.progressAnimation?.pause(),this.paintLight(),this.stopLightFrame()})),this.subs.add(this.toastRef.onResume$.subscribe(()=>{this.startTimer(),this.progressAnimation?.play(),this.startLightFrame()}))}ngAfterViewInit(){if(this.dynamicContainer().insert(this.componentRef.hostView),this.viewReady=!0,this.originElement=this.elementRef.nativeElement.ownerDocument.activeElement,!dt(this.platformId))return;this.entranceTimeout=setTimeout(()=>{!this.destroyed&&!this.closing&&this.isVisible.set(!0)},10),this.config().swipeToDismiss!==!1&&(this.startVerticalSwipeDetection(),this.monitorInputType());let t=this.animatorWrapper().nativeElement,e=n=>{n.target!==t||n.propertyName!==`grid-template-rows`||this.isCollapsing()&&!this.hasEmittedClose&&(this.hasEmittedClose=!0,this.toastRef.completeClose(this.closeResult))};t.addEventListener(`transitionend`,e),this.cleanupListeners.push(()=>t.removeEventListener(`transitionend`,e)),this.resetLifetime()}ngOnDestroy(){this.destroyed=!0,this.stopLightFrame(),this.light?.destroy(),clearTimeout(this.autoCloseTimeout),clearTimeout(this.entranceTimeout),clearTimeout(this.collapseTimeout),this.stopVerticalSwipeDetection(),this.swipeMotion.destroy(),this.globalResizeCleanup?.(),this.cleanupListeners.forEach(t=>t()),this.cleanupListeners=[],this.progressAnimation?.cancel(),this.subs.unsubscribe(),this.componentRef&&!this.componentRef.hostView.destroyed&&this.componentRef.destroy(),this.toastRef.completeClose(this.closeResult)}closeToast(t,e=!1){if(!(this.destroyed||this.closing)){if(this.restoreFocus(),this.cancelSwipe?.(),this.closing=!0,this.toastRef.beginClose(),this.closeResult=t,clearTimeout(this.autoCloseTimeout),clearTimeout(this.entranceTimeout),this.autoCloseTimeout=void 0,this.progressAnimation?.pause(),this.stopLightFrame(),this.light?.destroy(),this.light=void 0,!this.viewReady||!this.isVisible()||!this.isAnimated()){this.finishClose();return}this.isVisible.set(!1),this.isCollapsing.set(!0),e&&this.isSwipingFinished.set(!0),this.collapseTimeout=setTimeout(()=>this.finishClose(),450)}}onMouseEnter(){!this.isTouchActive&&!this.closing&&this.toastRef.setPauseReason(`hover`,!0)}onMouseLeave(){this.closing||this.toastRef.setPauseReason(`hover`,!1)}onFocusIn(){this.toastRef.setPauseReason(`focus`,!0)}onFocusOut(t){(!(t.relatedTarget instanceof Node)||!this.elementRef.nativeElement.contains(t.relatedTarget))&&this.toastRef.setPauseReason(`focus`,!1)}restoreFocus(){let t=this.elementRef.nativeElement;t.contains(t.ownerDocument.activeElement)&&(this.originElement?.isConnected&&!this.originElement.closest(`[inert], :disabled, [aria-disabled="true"]`)?this.originElement.focus():t.ownerDocument.querySelector(`bx-toast-core:not(:focus-within) button:not(:disabled)`)?.focus())}paintLight(){if(!this.viewReady||this.destroyed||this.closing)return;let t=this.toastSwipeTarget().nativeElement,e=this.emissionColor(),n=t.closest(`.toast-container`);if(!e||!n||this.destroyed)return;let o=this.progressAnimation?.effect?.getComputedTiming().progress??0,a=this.progressElement?this.progressStart*(1-o):.5;if(Math.abs(a-this.lastLightProgress)<.01&&e===this.lastLightColor)return;this.lastLightProgress=a,this.lastLightColor=e;let r={element:t,offsetX:a,offsetY:1,excludeElement:t,color:e,z:48,intensity:1.1,radius:360};this.light?this.light.update(r):this.light=this.bxGlassLightingService.register(n,r)}startLightFrame(){!this.viewReady||this.destroyed||this.closing||!this.emissionColor()||(this.paintLight(),!this.lightFrame&&this.progressAnimation?.playState===`running`&&this.isAnimated()&&(this.lightFrame=this.ngZone.runOutsideAngular(()=>eo(()=>this.destroyed||this.closing||!this.isAnimated()||this.progressAnimation?.playState!==`running`?(this.lightFrame=void 0,!1):(this.paintLight(),!0)))))}stopLightFrame(){this.lightFrame?.(),this.lightFrame=void 0}startVerticalSwipeDetection(){if(this.isTrackingSwipe||!(typeof window<`u`&&(window.matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0)))return;this.isTrackingSwipe=!0;let e=this.toastSwipeTarget().nativeElement,n=e.ownerDocument,o=0,a,r,u=0,m=()=>{let k=a;a=void 0,this.gestureActive.set(!1),k!==void 0&&e.hasPointerCapture(k)&&e.releasePointerCapture(k),this.toastRef.setPauseReason(`gesture`,!1)},f=()=>{a!==void 0&&(m(),this.swipeMotion.retarget([0],!this.isAnimated()))},P=k=>{if(this.closing||a!==void 0||!k.isPrimary||k.button!==0||k.pointerType!==`touch`)return;let B=k.target;B instanceof Element&&B.closest(`button, a, input, select, textarea, [role="button"], [contenteditable="true"]`)||(u=e.offsetHeight/3,a=k.pointerId,o=k.clientY-this.currentTranslateY(),this.gestureActive.set(!0),r=new wh(o,k.timeStamp),this.swipeMotion.track([this.currentTranslateY()]),this.toastRef.setPauseReason(`gesture`,!0),e.setPointerCapture(a))},O=k=>{if(k.pointerId!==a)return;r?.update(k.clientY,k.timeStamp);let B=k.clientY-o,X=this.isBottom()?1:-1,ve=Math.max(0,B*X)*X;ve&&k.cancelable&&k.preventDefault(),this.swipeMotion.track([ve],[r?.velocity(k.timeStamp)??0])},R=k=>{if(k.pointerId!==a)return;r?.update(k.clientY,k.timeStamp);let B=k.clientY-o,X=r?.velocity(k.timeStamp)??0,ve=this.isBottom()?1:-1,ye=iN(B,X,u),le=B*ve>0&&X*ve>=0&&ye*ve>u;m(),le?this.closeToast(void 0,!0):this.swipeMotion.retarget([0],!this.isAnimated())},F=k=>{k.pointerId===a&&f()},K=k=>{k.key===`Escape`&&a!==void 0&&(k.preventDefault(),f())},te=()=>{n.hidden&&f()};this.cancelSwipe=f,e.addEventListener(`pointerdown`,P,{passive:!1}),e.addEventListener(`pointermove`,O,{passive:!1}),e.addEventListener(`pointerup`,R),e.addEventListener(`pointercancel`,F),e.addEventListener(`lostpointercapture`,F),n.addEventListener(`keydown`,K),n.addEventListener(`visibilitychange`,te),n.defaultView?.addEventListener(`blur`,f),this.swipeCleanupListeners=()=>{f(),this.cancelSwipe=void 0,e.removeEventListener(`pointerdown`,P),e.removeEventListener(`pointermove`,O),e.removeEventListener(`pointerup`,R),e.removeEventListener(`pointercancel`,F),e.removeEventListener(`lostpointercapture`,F),n.removeEventListener(`keydown`,K),n.removeEventListener(`visibilitychange`,te),n.defaultView?.removeEventListener(`blur`,f)}}stopVerticalSwipeDetection(){this.isTrackingSwipe&&(this.isTrackingSwipe=!1,this.swipeCleanupListeners&&(this.swipeCleanupListeners(),this.swipeCleanupListeners=null))}monitorInputType(){if(this.globalResizeCleanup)return;let t=e=>{let n=e.pointerType===`touch`;n&&!this.isTouchActive?(this.isTouchActive=!0,this.toastRef.setPauseReason(`hover`,!1),this.startVerticalSwipeDetection()):!n&&this.isTouchActive&&(this.isTouchActive=!1,this.stopVerticalSwipeDetection())};window.addEventListener(`pointerdown`,t),this.globalResizeCleanup=()=>window.removeEventListener(`pointerdown`,t)}resetLifetime(){clearTimeout(this.autoCloseTimeout),this.autoCloseTimeout=void 0,this.progressAnimation?.cancel(),this.progressAnimation=void 0,this.progressElement=void 0,this.stopLightFrame();let t=this.config().durationInMs??0;this.lifetimeMs=Number.isFinite(t)?Math.max(0,t):0,this.remainingMs=this.lifetimeMs,this.startTimer()}startTimer(){if(!(!this.viewReady||this.destroyed||this.closing||this.toastRef.paused()||this.lifetimeMs<=0||this.autoCloseTimeout!==void 0)){if(this.remainingMs<=0){this.closeToast();return}this.timerStartTime=Date.now(),this.autoCloseTimeout=setTimeout(()=>{this.autoCloseTimeout=void 0,this.remainingMs=0,this.closeToast()},this.remainingMs)}}pauseTimer(){this.autoCloseTimeout!==void 0&&(clearTimeout(this.autoCloseTimeout),this.autoCloseTimeout=void 0,this.remainingMs=Math.max(0,this.remainingMs-(Date.now()-this.timerStartTime)))}syncProgressAnimation(t){if(t===this.progressElement&&this.progressAnimation)return;this.progressAnimation?.cancel(),this.progressAnimation=void 0,this.progressElement=t;let e=this.toastSwipeTarget().nativeElement;if(!t||this.lifetimeMs<=0){this.progressStart=1,e.style.removeProperty(`--bx-toast-progress`);return}let n=Math.max(0,this.remainingMs-(this.autoCloseTimeout===void 0?0:Date.now()-this.timerStartTime));if(this.progressStart=n/this.lifetimeMs,e.style.setProperty(`--bx-toast-progress`,String(this.progressStart)),typeof e.animate!=`function`||n<=0)return;let o={duration:n,fill:`forwards`};this.progressAnimation=e.ownerDocument.defaultView?.CSS?.registerProperty?e.animate([{"--bx-toast-progress":this.progressStart},{"--bx-toast-progress":0}],o):t.animate([{transform:`scaleX(${this.progressStart})`},{transform:`scaleX(0)`}],o),this.toastRef.paused()&&this.progressAnimation.pause()}finishClose(){this.hasEmittedClose||(this.hasEmittedClose=!0,clearTimeout(this.collapseTimeout),this.toastRef.completeClose(this.closeResult))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-toast-core`]],viewQuery:function(e,n){e&1&&Wy(n.dynamicContainer,Bs,5,mo$1)(n.toastSwipeTarget,Hs,5)(n.animatorWrapper,js,5)(n.progressBar,Ws,5),e&2&&rb$1(4)},hostBindings:function(e,n){e&1&&ho$1(`mouseenter`,function(){return n.onMouseEnter()})(`mouseleave`,function(){return n.onMouseLeave()})(`focusin`,function(){return n.onFocusIn()})(`focusout`,function(a){return n.onFocusOut(a)})},decls:9,vars:27,consts:[[`animatorWrapper`,``],[`toastSwipeTarget`,``],[`dynamicContainer`,``],[`progressBar`,``],[1,`toast-animator`],[1,`toast-slot`],[`bxSurface`,``,1,`toast-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`,`bxSurfaceQuality`,`ngClass`,`inert`],[`type`,`button`,1,`toast-close-button`],[1,`toast-progress-container`,3,`background`],[`type`,`button`,1,`toast-close-button`,3,`click`],[`name`,`x`,`size`,`20`,3,`color`],[1,`toast-progress-container`],[1,`toast-progress-bar`]],template:function(e,n){e&1&&(pr(0,`div`,4,0)(2,`div`,5)(3,`div`,6,1),Ql$1(5,qs,2,2,`button`,7),zs$1(6,null,2),Ql$1(8,$s,3,4,`div`,8),Fr$1()()()),e&2&&(Xt(`collapsing`,n.isCollapsing())(`is-bottom`,n.isBottom()),Gl$1(3),jn(`touch-action`,n.config().swipeToDismiss!==!1?`pan-x pinch-zoom`:null)(`transform`,n.toastrTransform())(`--%NS%bx-toast-bg`,n.simpleToastSurface())(`--%NS%bx-toast-emission`,n.emissionColor()),Xt(`show`,n.isVisible())(`no-animate`,!n.isAnimated())(`is-manipulating`,!n.isSwipingFinished()&&(n.gestureActive()||n.currentTranslateY()!==0))(`has-emission`,!!n.emissionColor()),hr$1(`bxBorder`,n.config().border)(`bxSurfaceGlassiness`,n.config().hasDefaultBackground===!1?`off`:n.config().glassiness??`auto`)(`bxSurfaceQuality`,n.config().glassQuality??`enhanced`)(`ngClass`,n.wrapperClasses())(`inert`,!n.isVisible()),Gl$1(2),Jl$1(n.showCloseButton()?5:-1),Gl$1(3),Jl$1(n.config().durationInMs&&n.showProgressBar()&&n.progressBarCssVar()&&n.progressBarBgCssVar()?8:-1))},dependencies:[VC,bD,eR,xD],styles:[`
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
}`],changeDetection:1})};var hr=new A$1(`TOAST_DATA`);var sn=class i{injector=b(le);applicationRef=b(bo$1);environmentInjector=b(ft$1);document=b(q);toastrGlobalSettingsService=b(vt);toastQueue=[];activeToasts=/* @__PURE__ */ new Set;containers=/* @__PURE__ */ new WeakMap;activePauses=0;isProcessingQueue=!1;queueToast(t,e){let n=this.resolveConfig(e),o=new pt(n),a=n.modal,r=a?a.modalContainerElement:this.document.body,u=new Te;if(!r)return o.completeClose(),o;let m=()=>{if(u.unsubscribe(),o.state()!==`closed`){if(a&&a.modalContainerElement!==r){o.completeClose();return}this.buildAndAttachToast(t,o,r)}};return u.add(o.afterClosed$.pipe(ls$1(1)).subscribe(()=>{let f=this.toastQueue.indexOf(m);f!==-1&&this.toastQueue.splice(f,1),this.processQueue()})),a?.afterClosed().pipe(ls$1(1),Ko$1(o.afterClosed$)).subscribe(()=>o.completeClose()),this.toastQueue.push(m),this.processQueue(),o}queueSuccess(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`success`},closeButtonColor:`text-success`,progressBarColor:`text-success`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueInfo(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`info`},closeButtonColor:`text-info`,progressBarColor:`text-info`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueWarning(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`warn`},closeButtonColor:`text-warn`,progressBarColor:`text-warn`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}queueDanger(t){return this.queueToast(nt,{position:t.position??this.toastrGlobalSettingsService.position(),modal:t.modal,data:{title:t.title,icon:t.icon,loading:t.loading,loadingLabel:t.loadingLabel,message:t.message,type:`danger`},closeButtonColor:`text-danger`,progressBarColor:`text-danger`,hasDefaultBackground:!0,durationInMs:t.durationInMs??this.toastrGlobalSettingsService.durationInMs(),animate:t.animate??this.toastrGlobalSettingsService.animate(),showProgressBar:t.showProgessBar??this.toastrGlobalSettingsService.showProgressBar(),showCloseButton:t.showCloseButton??this.toastrGlobalSettingsService.showCloseButton()})}processQueue(){if(!(this.isProcessingQueue||this.activePauses>0)){this.isProcessingQueue=!0;try{for(;this.activePauses===0&&this.activeToasts.size<this.toastrGlobalSettingsService.maxOpened()&&this.toastQueue.length>0;)this.toastQueue.shift()?.()}finally{this.isProcessingQueue=!1}}}buildAndAttachToast(t,e,n){let o=le.create({providers:[{provide:hr,useValue:e.config().data},{provide:pt,useValue:e}],parent:this.injector}),a=fd$1(ri,{environmentInjector:this.environmentInjector,elementInjector:o}),r=fd$1(t,{environmentInjector:this.environmentInjector,elementInjector:o}),u=new Te,m=e.paused();if(a.instance.componentRef=r,e.state()===`closed`){a.destroy();return}this.activeToasts.add(a),m&&this.activePauses++,u.add(e.onPause$.subscribe(()=>{m||(m=!0,this.activePauses++)})),u.add(e.onResume$.subscribe(()=>{m&&(m=!1,this.activePauses=Math.max(0,this.activePauses-1),this.activePauses===0&&this.processQueue())})),u.add(e.afterClosed$.pipe(ls$1(1)).subscribe(()=>{m&&(m=!1,this.activePauses=Math.max(0,this.activePauses-1)),this.finalizeToast(a)})),a.onDestroy(()=>{e.completeClose(),u.unsubscribe()}),e.attach(f=>a.instance.closeToast(f)),this.applicationRef.attachView(a.hostView),this.getContainer(n,e.config().position??`top-right`).appendChild(a.location.nativeElement),r.instance.onToastInit?.()}finalizeToast(t){this.activeToasts.delete(t)&&(this.applicationRef.detachView(t.hostView),t.location.nativeElement.remove(),t.hostView.destroyed||t.destroy(),this.processQueue())}getContainer(t,e){let n=this.containers.get(t)??/* @__PURE__ */ new Map,o=n.get(e);if(o)return o;let a=this.document.createElement(`div`);return a.classList.add(`toast-container`,`toast-container-${e}`),t.appendChild(a),n.set(e,a),this.containers.set(t,n),a}resolveConfig(t){let e=t?.animate??this.toastrGlobalSettingsService.animate();return s(r({},t),{position:t?.position??this.toastrGlobalSettingsService.position(),glassiness:t?.glassiness??this.toastrGlobalSettingsService.glassiness(),glassQuality:t?.glassQuality??this.toastrGlobalSettingsService.glassQuality(),animate:e,border:t?.border?r({},t.border):void 0,wrapperClass:t?.wrapperClass??this.toastrGlobalSettingsService.wrapperClass(),durationInMs:t?.durationInMs??this.toastrGlobalSettingsService.durationInMs(),swipeToDismiss:t?.swipeToDismiss??this.toastrGlobalSettingsService.swipeToDismiss(),showCloseButton:t?.showCloseButton??this.toastrGlobalSettingsService.showCloseButton(),closeLabel:t?.closeLabel??this.toastrGlobalSettingsService.closeLabel(),closeButtonColor:t?.closeButtonColor??this.toastrGlobalSettingsService.closeButtonColor(),showProgressBar:t?.showProgressBar??this.toastrGlobalSettingsService.showProgressBar(),progressBarColor:t?.progressBarColor??this.toastrGlobalSettingsService?.progressBarColor()})}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var fr={text:0,icon:.45,outlined:.45,tonal:.95,filled:1.1};var xr={primary:1,accent:1,success:1,info:1,warn:1.04,danger:1.1,grayscale:.35};var vr={z:32,intensity:1.2,radius:152};var St={inlineStretch:.025,blockCompression:.08,peakPressure:1.1,maxFillVelocity:4,lensOpacity:1,lensVisibilityThreshold:.025};var Et=class i{elementRef=b(ye);static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxButtonIcon`,``]]})};function yr(i,t,e){return fr[i===`text`?`text`:t?`outlined`:i===`tonal`?`tonal`:i===`icon`?`icon`:`filled`]*xr[e]}function Sr(i,t,e){let n=e.createElement(`canvas`);n.width=n.height=1;let o=n.getContext(`2d`,{willReadFrequently:!0});if(!o)return;let a=B=>(o.clearRect(0,0,1,1),o.fillStyle=B,o.fillRect(0,0,1,1),Array.from(o.getImageData(0,0,1,1).data)),r=a(i),u=a(t);if(u[3]!==255||r[3]===0)return;let m=r[3]/255,f=B=>B.slice(0,3).reduce((X,ve,ye)=>{let le=ve/255;return X+(le<=.04045?le/12.92:((le+.055)/1.055)**2.4)*[.2126,.7152,.0722][ye]},0),P=(B,X,ve)=>B.slice(0,3).map((ye,le)=>ye+(X[le]-ye)*ve),O=B=>{let X=f(P(B,r,m)),ve=f(B);return(Math.max(X,ve)+.05)/(Math.min(X,ve)+.05)},R=O([0,0,0])>O([255,255,255])?[0,0,0]:[255,255,255],F=Math.min(5.5,O(R)),K=u.slice(0,3);if(O(K)<F){let B=0,X=1;for(let ve=0;ve<16;ve++){let ye=(B+X)/2;O(P(K,R,ye))<F?B=ye:X=ye}K=P(K,R,X)}let te=0,k=.32;for(let B=0;B<16;B++){let X=(te+k)/2;O(P(K,r,X))>=F?te=X:k=X}return`rgb(${P(K,r,te).map(B=>B.toFixed(3)).join(` `)})`}function mo(i){let e=2*(Number.isFinite(i)?Math.max(0,Math.min(1,i)):0)-1;return(Math.asin(e)+e*Math.sqrt(Math.max(0,1-e*e))+Math.PI/2)/Math.PI}function _r(i){let t=Number.isFinite(i)?Math.max(0,Math.min(1,i)):0;return 8*Math.sqrt(t*(1-t))/Math.PI}function Cr(i,t){let e=i.ownerDocument.createTreeWalker(i,NodeFilter.SHOW_TEXT),n=!1,o=!1,a=e.nextNode();for(;a;){if(!t.contains(a)&&a.textContent?.trim()&&Us(a,i)&&(t.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_PRECEDING?n=!0:o=!0,n&&o))return null;a=e.nextNode()}return n?`end`:o?`start`:null}function Us(i,t){let e=i.parentElement;for(;e&&e!==t;){let n=getComputedStyle(e);if(n.display===`none`||n.visibility===`hidden`)return!1;e=e.parentElement}return!0}function Gs(i,t){if(i&1&&ed$1(0,`bx-icon`,1),i&2){let e=Br$1();hr$1(`name`,e.data()?.icon??`check`)}}var si=class i extends yt{i18n=b(PC,{optional:!0});message=F(()=>XJ(this.data()?.content,this.i18n));static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-button-feedback-toast`]],features:[ht$1],decls:4,vars:4,consts:[[1,`button-feedback`],[`aria-hidden`,`true`,3,`name`],[`role`,`status`]],template:function(e,n){e&1&&(pr(0,`div`,0),Ql$1(1,Gs,1,1,`bx-icon`,1),pr(2,`span`,2),P1(3),Fr$1()()),e&2&&(Xt(`icon-end`,n.data()?.iconPlacement===`end`),Gl$1(),Jl$1(n.data()?.showIcon!==!1?1:-1),Gl$1(2),sk(n.message()))},dependencies:[xD],styles:[`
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
}`]})};var Mr=new A$1(`BX_BUTTON_DEFAULTS`,{providedIn:`root`,factory:()=>({})});var Cn=class i{liveAnnouncer=b(SO);clipboard=b(gr);document=b(q);elementRef=b(ye);defaults=b(Mr);i18n=b(PC,{optional:!0});modalRef=b(A,{optional:!0});toastrService=b(sn);source=W(void 0);config=F(()=>{let t=this.buttonType()===`copy`?this.defaults.copy:this.defaults.confirm,e=this.buttonType()===`copy`?this.source()?.copy():this.source()?.confirm(),n=e?.toast??t?.toast;return s(r(r({},t),e),{toast:typeof n==`object`?r(r({},typeof t?.toast==`object`?t.toast:{}),n):n})});succeeded=W(!1);holding=W(!1);progress=W(0);blocked=F(()=>this.source()?.blocked()??!1);requiresHold=F(()=>this.buttonType()===`confirm`&&!!this.config().holdToConfirm);holdDurationMs=F(()=>{let t=this.config().holdDurationMs??1e3;return Number.isFinite(t)?Math.max(0,t):1e3});holdDescription=F(()=>this.requiresHold()?XJ(this.config().holdLabel??`Hold to confirm`,this.i18n):null);buttonType=F(()=>this.source()?.type()??`default`);previousType=`default`;pointerId;holdKey;holdStarted;holdConfig;stopFrame;resetTimer;armedTimer;armed=!1;constructor(){let t=this.elementRef.nativeElement,e=a=>this.activate(a),n=new AbortController,o={signal:n.signal};this.document.defaultView&&(t.addEventListener(`click`,e,s(r({},o),{capture:!0})),t.addEventListener(`pointerdown`,a=>this.pointerDown(a),o),t.addEventListener(`pointermove`,a=>this.pointerMove(a),o),t.addEventListener(`pointerup`,a=>this.pointerUp(a),o),t.addEventListener(`pointercancel`,a=>this.pointerCancel(a),o),t.addEventListener(`lostpointercapture`,a=>this.pointerCancel(a),o),t.addEventListener(`keydown`,a=>this.keyDown(a),o),t.addEventListener(`keyup`,a=>this.keyUp(a),o),t.addEventListener(`blur`,()=>this.blur(),o),this.document.defaultView.addEventListener(`blur`,()=>this.blur(),o),this.document.addEventListener(`visibilitychange`,()=>this.visibilityChanged(),o),this.document.addEventListener(`keydown`,a=>{a.key===`Escape`&&this.blur()},o)),$e(()=>{let a=this.buttonType();this.config(),this.blocked(),a!==this.previousType&&(this.previousType=a,clearTimeout(this.resetTimer),this.succeeded.set(!1)),this.cancelHold(),this.clearArmed()}),b(he).onDestroy(()=>{n.abort(),this.cancelHold(),clearTimeout(this.resetTimer),clearTimeout(this.armedTimer)})}connect(t){this.source.set(t)}pointerDown(t){!this.requiresHold()||this.blocked()||this.succeeded()||t.button!==0||!t.isPrimary||this.holdStarted!==void 0||(this.pointerId=t.pointerId,this.elementRef.nativeElement.setPointerCapture?.(t.pointerId),this.startHold())}pointerMove(t){if(t.pointerId!==this.pointerId)return;let e=this.elementRef.nativeElement.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&this.cancelHold()}pointerUp(t){t.pointerId===this.pointerId&&this.cancelHold()}pointerCancel(t){t.pointerId===this.pointerId&&this.cancelHold()}keyDown(t){if(t.key===`Escape`){this.cancelHold(),this.clearArmed();return}if([` `,`Enter`].includes(t.key)){if(t.repeat&&this.buttonType()!=="default"){t.preventDefault();return}this.requiresHold()&&(t.preventDefault(),!(this.blocked()||this.succeeded()||this.holdStarted!==void 0)&&(this.holdKey=t.key,this.startHold()))}}keyUp(t){!this.requiresHold()||![` `,`Enter`].includes(t.key)||(t.preventDefault(),t.key===this.holdKey&&this.cancelHold())}blur(){this.cancelHold(),this.clearArmed()}visibilityChanged(){this.document.hidden&&this.blur()}activate(t){if(this.buttonType()!=="default"&&(t.preventDefault(),t.stopImmediatePropagation(),!(this.blocked()||this.succeeded()))){if(this.buttonType()===`copy`){this.copy();return}if(!this.requiresHold()){this.complete();return}t.detail===0&&(this.armed?(this.clearArmed(),this.complete()):(this.armed=!0,this.liveAnnouncer.announce(XJ(this.config().armedLabel??`Activate again to confirm`,this.i18n),`polite`),this.armedTimer=setTimeout(()=>this.clearArmed(),5e3)))}}copy(){let t=this.config().text??``,e=!1;try{e=this.clipboard.copy(typeof t==`function`?t():t)}catch{e=!1}e?this.complete():(this.liveAnnouncer.announce(XJ(this.config().errorLabel??`Copy failed`,this.i18n),`polite`),this.source()?.copyFailed())}startHold(){this.clearArmed(),this.holdStarted=performance.now(),this.holdConfig=this.config(),this.holding.set(!0),this.progress.set(0);let t=this.config().holdingText;t!==void 0&&this.liveAnnouncer.announce(XJ(t,this.i18n),`polite`),this.stopFrame=eo(()=>{if(this.holdStarted===void 0||this.config()!==this.holdConfig||!this.requiresHold()||this.blocked()||this.document.hidden)return this.cancelHold(),!1;let e=this.holdFraction();return this.progress.set(e),e>=1?(this.cancelHold(),this.complete(),!1):!0})}holdFraction(){let t=this.holdDurationMs();return this.holdStarted===void 0?0:t===0?1:Math.min(1,(performance.now()-this.holdStarted)/t)}cancelHold(){let t=this.pointerId,e=this.elementRef.nativeElement;this.pointerId=void 0,this.holdKey=void 0,this.holdStarted=void 0,this.holdConfig=void 0,this.holding.set(!1),this.stopFrame?.(),this.stopFrame=void 0,this.progress.set(0),t!==void 0&&e.hasPointerCapture?.(t)&&e.releasePointerCapture(t)}clearArmed(){this.armed=!1,clearTimeout(this.armedTimer),this.armedTimer=void 0}complete(){let t=this.config(),e=t.successLabel??t.successText??(this.buttonType()===`copy`?`Copied to clipboard`:`Confirmed`),n=t.resetAfterMs??1600,o=t.toast;if(this.succeeded.set(!0),o||this.liveAnnouncer.announce(XJ(e,this.i18n),`polite`),clearTimeout(this.resetTimer),this.resetTimer=setTimeout(()=>{this.succeeded.set(!1)},Number.isFinite(n)?Math.max(0,n):1600),o){let a=typeof o==`object`?o:{};this.toastrService.queueToast(si,{position:a.position??`bottom-right`,modal:this.modalRef??void 0,durationInMs:a.durationInMs??2400,showCloseButton:a.durationInMs===0,showProgressBar:!1,data:s(r({},a),{content:a.content??e})})}this.buttonType()===`copy`?this.source()?.copied():this.source()?.confirmed()}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac})};var Ks=[`holdLens`];var Zs=[`holdFill`];var Xs=[`actionIcon`];var Ys=[`contentWrapper`];var Qs=[`label`];var Js=[[[``,`bxIconStart`,``]],`*`,[[``,`bxIconEnd`,``]]];var el=[`[bxIconStart]`,`*`,`[bxIconEnd]`];function tl(i,t){if(i&1&&(pr(0,`span`,16),ed$1(1,`span`,17,3),Fr$1()),i&2){let e=Br$1(2);Gl$1(),hr$1(`bxSurfaceGlassiness`,e.glassiness()??`auto`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)(`bxSurfaceLightingTarget`,e.elementRef.nativeElement)}}function nl(i,t){if(i&1&&(pr(0,`span`,14),ed$1(1,`span`,15,2),Fr$1(),Ql$1(3,tl,3,4,`span`,16)),i&2){let e=Br$1();Gl$1(3),Jl$1(e.surfaceEffects()?3:-1)}}function il(i,t){if(i&1&&ed$1(0,`bx-loading-spinner`,8),i&2){let e=Br$1();hr$1(`size`,e.spinnerSize())(`decorative`,!0)}}function ol(i,t){if(i&1&&ed$1(0,`bx-icon`,10,4),i&2){let e=Br$1();hr$1(`name`,e.buttonActionService.succeeded()?e.buttonActionService.config().successIcon??`check`:e.buttonActionService.config().icon??(e.buttonActionService.buttonType()===`copy`?`copy`:`shield-check`))}}function al(i,t){if(i&1&&(pr(0,`span`,18),P1(1),Fr$1()),i&2){let e=Br$1();Xt(`is-active`,e.buttonActionService.holding()&&!e.buttonActionService.succeeded()),br(`aria-hidden`,e.buttonActionService.holding()&&!e.buttonActionService.succeeded()?null:!0),Gl$1(),sk(e.holdingText())}}function rl(i,t){if(i&1&&(pr(0,`span`,18),P1(1),Fr$1()),i&2){let e=Br$1();Xt(`is-active`,e.buttonActionService.succeeded()),br(`aria-hidden`,e.buttonActionService.succeeded()?null:!0),Gl$1(),sk(e.successText())}}function sl(i,t){if(i&1&&ed$1(0,`bx-icon`,10,4),i&2){let e=Br$1();hr$1(`name`,e.buttonActionService.succeeded()?e.buttonActionService.config().successIcon??`check`:e.buttonActionService.config().icon??(e.buttonActionService.buttonType()===`copy`?`copy`:`shield-check`))}}var Ne=class i{bxBorderDirective=b(VC);bxA11yService=b(Fo$1);i18n=b(PC,{optional:!0});bxGlassLightingService=b(hD);buttonActionService=b(Cn);elementRef=b(ye);visualSlots=F(()=>{let t=/* @__PURE__ */ new Map;for(let e of[...this.projectedVisuals(),...this.markedVisuals(),...this.buttonIconVisuals()])t.set(e.nativeElement,e);return[...t.values()]});projectedIcon=Pk(xD);iconElement=Pk(xD,{read:ye});iconContent=Pk(qn);customIcon=Pk(Et);holdLens=r4(`holdLens`);holdFill=r4(`holdFill`);actionIconElement=r4(`actionIcon`,{read:ye});contentWrapper=r4.required(`contentWrapper`);label=r4.required(`label`);projectedVisuals=s4(xD,{read:ye});markedVisuals=s4(qn,{read:ye});buttonIconVisuals=s4(Et,{read:ye});configuredRadius=F(()=>{let t=this.bxBorderDirective.bxBorder()?.radius;return t!==void 0?`var(--bx-rounded-${t}, ${Iw[t]})`:null});holdingText=F(()=>{let t=this.buttonActionService.config().holdingText;return t===void 0?void 0:XJ(t,this.i18n)});successText=F(()=>{let t=this.buttonActionService.config().successText;return t===void 0?void 0:XJ(t,this.i18n)});hasStateTexts=F(()=>this.holdingText()!==void 0||this.successText()!==void 0);showActionIcon=F(()=>this.buttonActionService.buttonType()!=="default"&&this.buttonActionService.config().showIcon!==!1);hasProjectedIcon=F(()=>!!this.iconContent()||!!this.customIcon()||!!this.projectedIcon());spinnerSize=W(20);spinnerLeft=W(null);retainSpinner=W(!1);hasLeadingIcon=W(!1);hasTrailingIcon=W(!1);activeText=F(()=>this.buttonActionService.succeeded()?this.successText():this.buttonActionService.holding()?this.holdingText():void 0);isAnimated=F(()=>!this.bxA11yService.isReducedMotion());isDisabled=F(()=>this.disabled()||this.loading()||this.buttonActionService.succeeded());borderConfig=this.bxBorderDirective.bxBorder;buttonType=oe(`default`);copyConfig=oe();confirmConfig=oe();variant=oe(`text`);shape=oe(`default`);color=oe(`primary`);outlined=oe(!1);elevated=oe(!1);disabled=oe(!1,{transform:Ge});loading=oe(!1,{transform:Ge});interactive=oe(!0,{transform:Ge});surfaceEffects=oe(!0,{transform:Ge});glassiness=oe(`auto`);copied=Ok();copyFailed=Ok();confirmed=Ok();holdMaterialColors=``;holdLight;holdMotionLens;holdMotionElement;holdWidthMotion;holdPressureMotion;presence;presenceElement;constructor(){this.buttonActionService.connect({type:this.buttonType,copy:this.copyConfig,confirm:this.confirmConfig,blocked:F(()=>this.disabled()||this.loading()),copied:()=>this.copied.emit(void 0),copyFailed:()=>this.copyFailed.emit(void 0),confirmed:()=>this.confirmed.emit(void 0)}),lre(()=>({glassiness:this.glassiness(),emissionStrength:yr(this.variant(),this.outlined(),this.color()),emissionSpill:this.variant()===`tonal`&&this.color()!==`grayscale`?`tinted`:void 0,emissionSpillTint:this.color()===`grayscale`?0:this.variant()===`tonal`?.95:[`danger`,`success`,`warn`].includes(this.color())?.18:.88,interactive:this.variant()===`text`||!this.interactive()||this.isDisabled()?!1:void 0,emission:this.variant()!==`text`&&this.interactive()&&!this.isDisabled()?this.color()===`primary`||this.color()===`grayscale`?`var(--bx-primary)`:this.color()===`accent`?`var(--bx-accent)`:`var(--bx-text-${this.color()})`:void 0}),()=>this.surfaceEffects()),Bk(t=>{let e=this.iconContent()?.elementRef.nativeElement??this.customIcon()?.elementRef.nativeElement??this.iconElement()?.nativeElement??this.actionIconElement()?.nativeElement;if(this.projectedIcon()?.size(),this.measureSpinner(e),this.syncVisualSlots(),!e||typeof ResizeObserver>`u`)return;let n=new ResizeObserver(()=>{this.measureSpinner(e),this.syncVisualSlots()});n.observe(this.contentWrapper().nativeElement),n.observe(e),t(()=>n.disconnect())}),Bk(()=>{let t=this.iconContent()?.elementRef.nativeElement??this.customIcon()?.elementRef.nativeElement??this.iconElement()?.nativeElement??this.actionIconElement()?.nativeElement,e=this.loading(),n=this.bxA11yService.isReducedMotion(),o=t!==this.presenceElement;e&&this.retainSpinner.set(!0),o&&(this.presence?.destroy(),this.presenceElement=t,this.presence=t?kh(t,{initiallyVisible:!e}):void 0),this.presence?.update(!e,n||o)}),Bk(()=>this.syncHoldMotion()),Bk(()=>this.syncHoldLight()),b(he).onDestroy(()=>{this.presence?.destroy(),this.holdWidthMotion?.destroy(),this.holdPressureMotion?.destroy(),this.holdLight?.destroy()})}releaseSpinner(){this.loading()||this.retainSpinner.set(!1)}onClick(t){this.isDisabled()&&(t.preventDefault(),t.stopImmediatePropagation())}syncHoldLight(){let t=this.holdLens()?.nativeElement,e=this.buttonActionService.progress(),n=this.bxA11yService.isReducedMotion()?e:mo(e);if(!t||!this.buttonActionService.holding()||!this.surfaceEffects()){this.holdLight?.destroy(),this.holdLight=void 0;return}let o=this.elementRef.nativeElement,a=s(r({},vr),{element:o,offsetX:o.matches(`:dir(rtl)`)?1-n:n,excludeElement:o,color:`var(--bx-button-hold-emission)`});this.holdLight?this.holdLight.update(a):this.holdLight=this.bxGlassLightingService.register(o,a)}syncHoldMaterial(t){if(this.outlined()||![`filled`,`fab`,`mini-fab`,`extended-fab`].includes(this.variant())){this.holdMaterialColors=``,Gn(t,{"--bx-button-hold-resolved-fill":``});return}let e=getComputedStyle(t),n=`${e.color}/${e.backgroundColor}`;if(n===this.holdMaterialColors)return;this.holdMaterialColors=n;let o=Sr(e.color,e.backgroundColor,t.ownerDocument);Gn(t,{"--bx-button-hold-resolved-fill":o??``})}syncHoldMotion(){let t=this.holdFill()?.nativeElement,e=this.holdLens()?.nativeElement,n=this.buttonActionService.holding(),o=this.buttonActionService.progress(),a=this.buttonActionService.succeeded(),r$1=this.bxA11yService.isReducedMotion(),u=this.surfaceEffects(),m=r$1?o:mo(o),f=r$1?1:_r(o);t&&n&&this.syncHoldMaterial(this.elementRef.nativeElement),(t!==this.holdMotionElement||e!==this.holdMotionLens)&&(this.holdWidthMotion?.destroy(),this.holdPressureMotion?.destroy(),this.holdMotionElement=t,this.holdMotionLens=e,this.holdWidthMotion=t?Wn([0],([P])=>{let O={"--bx-button-hold-progress":String(Math.max(0,Math.min(1,P)))};Gn(t,O),e&&Gn(e,O,!0)},xo$1.fluid):void 0,this.holdPressureMotion=t?Wn([0],([P])=>{let O=Math.max(-St.peakPressure,Math.min(St.peakPressure,P)),R={"--bx-button-hold-inline-scale":String(1+O*St.inlineStretch),"--bx-button-hold-block-scale":String(1-O*St.blockCompression)};Gn(t,R),e&&Gn(e,s(r({},R),{"--bx-button-hold-lens-opacity":String(Math.max(0,Math.min(1,O))*St.lensOpacity),"--bx-button-hold-lens-visibility":O>St.lensVisibilityThreshold?`visible`:`hidden`}),!0)},xo$1.elastic):void 0),n?this.holdWidthMotion?.track([m],[Math.min(St.maxFillVelocity,f*1e3/Math.max(1,this.buttonActionService.holdDurationMs()))]):this.holdWidthMotion?.retarget([a?1:0],r$1||!u),this.holdPressureMotion?.retarget([n&&!r$1&&u?1:0],r$1||!u)}syncVisualSlots(){let t=this.visualSlots(),e=t.length===1?Cr(this.label().nativeElement,t[0].nativeElement):null;this.hasLeadingIcon.set(e===`start`),this.hasTrailingIcon.set(e===`end`)}measureSpinner(t){let e=this.contentWrapper().nativeElement,n=e.getBoundingClientRect(),o=t?.getBoundingClientRect(),a=t?`offsetWidth`in t?t.offsetWidth:t.clientWidth:0,r=Number(this.projectedIcon()?.size()),u=Number.parseFloat(getComputedStyle(e).width),m=u>0?n.width/u:1;this.spinnerSize.set(a||(Number.isFinite(r)&&r>0?r:20)),this.spinnerLeft.set(o&&m>0?(o.left+o.width/2-n.left)/m:null)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-button`],[`button`,`bx-button`,``],[`a`,`bx-button`,``]],contentQueries:function(e,n,o){e&1&&id$1(o,n.projectedIcon,xD,5)(o,n.iconElement,xD,5,ye)(o,n.iconContent,qn,5)(o,n.customIcon,Et,5)(o,n.projectedVisuals,xD,4,ye)(o,n.markedVisuals,qn,4,ye)(o,n.buttonIconVisuals,Et,4,ye),e&2&&rb$1(7)},viewQuery:function(e,n){e&1&&Wy(n.holdLens,Ks,5)(n.holdFill,Zs,5)(n.actionIconElement,Xs,5,ye)(n.contentWrapper,Ys,5)(n.label,Qs,5),e&2&&rb$1(5)},hostVars:27,hostBindings:function(e,n){e&1&&ho$1(`click`,function(a){return n.onClick(a)}),e&2&&(br(`aria-description`,n.buttonActionService.holdDescription())(`disabled`,n.disabled()||n.loading()?!0:null)(`aria-disabled`,n.isDisabled())(`aria-busy`,n.loading()?`true`:null)(`tabindex`,n.disabled()||n.loading()?`-1`:null),_1(`bx-btn bx-btn-`+n.variant()+` bx-btn-color-`+n.color()),jn(`--%NS%bx-button-radius`,n.configuredRadius()),Xt(`bx-btn-hold`,n.buttonActionService.requiresHold())(`bx-btn-succeeded`,n.buttonActionService.succeeded())(`bx-btn-capsule`,n.shape()===`capsule`)(`bx-btn-is-outlined`,n.outlined())(`bx-btn-is-elevated`,n.elevated())(`bx-btn-animated`,n.isAnimated())(`bx-btn-non-interactive`,!n.interactive())(`bx-btn-has-icon-start`,n.hasLeadingIcon()||n.showActionIcon()&&n.buttonActionService.config().iconPlacement!==`end`)(`bx-btn-has-icon-end`,n.hasTrailingIcon()||n.showActionIcon()&&n.buttonActionService.config().iconPlacement===`end`))},inputs:{buttonType:[1,`buttonType`],copyConfig:[1,`copyConfig`],confirmConfig:[1,`confirmConfig`],variant:[1,`variant`],shape:[1,`shape`],color:[1,`color`],outlined:[1,`outlined`],elevated:[1,`elevated`],disabled:[1,`disabled`],loading:[1,`loading`],interactive:[1,`interactive`],surfaceEffects:[1,`surfaceEffects`],glassiness:[1,`glassiness`]},outputs:{copied:`copied`,copyFailed:`copyFailed`,confirmed:`confirmed`},features:[Qt([Cn]),VT([{directive:VC,inputs:[`bxBorder`,`borderConfig`]}])],ngContentSelectors:el,decls:17,vars:18,consts:[[`contentWrapper`,``],[`label`,``],[`holdFill`,``],[`holdLens`,``],[`actionIcon`,``],[1,`bx-btn-content-wrapper`],[`aria-hidden`,`true`,1,`bx-btn-spinner`],[1,`bx-btn-spinner-visual`,3,`presenceHidden`,`bxVisualPresence`],[3,`size`,`decorative`],[1,`bx-btn-label`,3,`bxVisualPresence`,`bxVisualPresenceScale`],[`aria-hidden`,`true`,1,`bx-btn-action-icon`,3,`name`],[1,`bx-btn-action-content`],[1,`bx-btn-default-content`],[1,`bx-btn-state-text`,3,`is-active`],[`aria-hidden`,`true`,1,`bx-btn-hold-track`],[1,`bx-btn-hold-fill`],[`aria-hidden`,`true`,1,`bx-btn-hold-track`,`bx-btn-hold-lens-track`],[`bxSurface`,``,`bxSurfaceLocalRefraction`,``,1,`bx-btn-hold-lens`,`bx-glass-lens`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceLightingTarget`],[1,`bx-btn-state-text`]],template:function(e,n){e&1&&(nd$1(Js),Ql$1(0,nl,4,1),pr(1,`span`,5,0)(3,`span`,6)(4,`span`,7),ho$1(`presenceHidden`,function(){return n.releaseSpinner()}),Ql$1(5,il,1,2,`bx-loading-spinner`,8),Fr$1()(),pr(6,`span`,9,1),Ql$1(8,ol,2,1,`bx-icon`,10),sd$1(9),pr(10,`span`,11)(11,`span`,12),sd$1(12,1),Fr$1(),Ql$1(13,al,2,4,`span`,13),Ql$1(14,rl,2,4,`span`,13),Fr$1(),sd$1(15,2),Ql$1(16,sl,2,1,`bx-icon`,10),Fr$1()()),e&2&&(Jl$1(n.buttonActionService.requiresHold()?0:-1),Gl$1(),Xt(`has-icon`,n.hasProjectedIcon()||n.showActionIcon()),Gl$1(2),jn(`left`,n.spinnerLeft(),`px`),Gl$1(),hr$1(`bxVisualPresence`,n.loading()),Gl$1(),Jl$1(n.loading()||n.retainSpinner()?5:-1),Gl$1(),hr$1(`bxVisualPresence`,!n.loading()||n.hasProjectedIcon()||n.showActionIcon())(`bxVisualPresenceScale`,1),Gl$1(2),Jl$1(n.showActionIcon()&&n.buttonActionService.config().iconPlacement!==`end`?8:-1),Gl$1(2),Xt(`has-state-texts`,n.hasStateTexts()),Gl$1(),Xt(`is-state-hidden`,n.activeText()!==void 0),br(`aria-hidden`,n.activeText()!==void 0?!0:null),Gl$1(2),Jl$1(n.holdingText()!==void 0?13:-1),Gl$1(),Jl$1(n.successText()!==void 0?14:-1),Gl$1(2),Jl$1(n.showActionIcon()&&n.buttonActionService.config().iconPlacement===`end`?16:-1))},dependencies:[zt,Lu$1,xD,bD],styles:[`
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
}`]})};function ll(i,t){i&1&&ed$1(0,`bx-icon`,1)}function dl(i,t){i&1&&ed$1(0,`bx-icon`,2)}var ln=class i{checked=oe(!1);indeterminate=oe(!1);invalid=oe(!1);disabled=oe(!1);emissive=oe(!1);static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-checkbox-indicator`]],hostAttrs:[`aria-hidden`,`true`],hostVars:2,hostBindings:function(e,n){e&2&&Xt(`is-emissive`,n.emissive())},inputs:{checked:[1,`checked`],indeterminate:[1,`indeterminate`],invalid:[1,`invalid`],disabled:[1,`disabled`],emissive:[1,`emissive`]},decls:3,vars:9,consts:[[`bxSurface`,``,1,`bx-checkbox-box`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`name`,`minus`,`size`,`16`],[`name`,`check`,`size`,`16`]],template:function(e,n){e&1&&(pr(0,`span`,0),Ql$1(1,ll,1,0,`bx-icon`,1)(2,dl,1,0,`bx-icon`,2),Fr$1()),e&2&&(Xt(`is-checked`,n.checked()||n.indeterminate())(`is-invalid`,n.invalid())(`is-disabled`,n.disabled()),hr$1(`bxSurfaceInteractive`,n.emissive())(`bxSurfaceEmission`,n.invalid()?`var(--bx-text-danger)`:`var(--bx-accent)`),Gl$1(),Jl$1(n.indeterminate()?1:n.checked()?2:-1))},dependencies:[bD,xD],styles:[`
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
}`]})};var cl=[`*`];var Mn=class i{static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-error`]],hostAttrs:[`aria-live`,`polite`],ngContentSelectors:cl,decls:1,vars:0,template:function(e,n){e&1&&(nd$1(),sd$1(0))},encapsulation:2})};var ul=[`*`];var Nn=class i{align=oe(`start`);static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-hint`]],hostVars:2,hostBindings:function(e,n){e&2&&jn(`margin-inline-start`,n.align()===`end`?`auto`:null)},inputs:{align:[1,`align`]},ngContentSelectors:ul,decls:1,vars:0,template:function(e,n){e&1&&(nd$1(),sd$1(0))},encapsulation:2})};var wn=new A$1(`BX_FORM_FIELD_CONTROL`);var pl=[[[``,`bxPrefix`,``],[``,`bxTextPrefix`,``]],`*`,[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``]],[[`bx-error`]],[[`bx-hint`]]];var bl=[`[bxPrefix], [bxTextPrefix]`,`*`,`[bxSuffix], [bxTextSuffix]`,`bx-error`,`bx-hint`];var ml=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var gl=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function hl(i,t){i&1&&(pr(0,`span`,11),P1(1,`*`),Fr$1())}function fl(i,t){if(i&1&&(pr(0,`div`,1)(1,`label`,10),P1(2),Ql$1(3,hl,2,0,`span`,11),Fr$1()()),i&2){let e=Br$1();Gl$1(),br(`for`,e.controlId()),Gl$1(),nb$1(``,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.isRequired()&&!e.hideRequiredMarker()?3:-1)}}function xl(i,t){i&1&&ed$1(0,`bx-loading-spinner`,3),i&2&&hr$1(`size`,16)(`decorative`,!0)}function vl(i,t){if(i&1&&(pr(0,`button`,4),ed$1(1,`bx-icon`,12),Fr$1()),i&2){let e=Br$1();hr$1(`bxTooltip`,e.tooltip()),br(`aria-label`,e.resolvedTooltipLabel())}}function yl(i,t){i&1&&ed$1(0,`bx-icon`,14)}function Sl(i,t){if(i&1&&(pr(0,`div`,15),P1(1),Fr$1()),i&2){let e=t.$implicit;Gl$1(),sk(e)}}function _l(i,t){if(i&1&&(pr(0,`div`,13),Ql$1(1,yl,1,0,`bx-icon`,14),pr(2,`div`),Xm$1(3,Sl,2,1,`div`,15,o1),Fr$1()()),i&2){let e=Br$1();Xt(`bx-animated`,e.isAnimated()),Gl$1(),Jl$1(e.messages().length?1:-1),Gl$1(2),Qm$1(e.messages())}}var ge=class i{i18n=b(PC,{optional:!0});bxA11yService=b(Fo$1);bxGlassLightingService=b(hD);nativeElement=b(ye).nativeElement;themingService=b(oi);generatedId=`bx-field-${WK()}`;projectedControl=Pk(wn);activeControl=F(()=>this.control()??this.projectedControl());controlId=F(()=>this.forId()||this.activeControl()?.controlId()||this.generatedId);resolvedLabel=F(()=>XJ(this.label()??(this.inline()?void 0:this.activeControl()?.label()),this.i18n));resolvedError=F(()=>XJ(this.error(),this.i18n));resolvedHint=F(()=>XJ(this.hint(),this.i18n));resolvedHintEnd=F(()=>XJ(this.hintEnd(),this.i18n));resolvedTooltipLabel=F(()=>XJ(this.tooltipLabel(),this.i18n));showErrors=F(()=>!!this.error()||!!this.projectedError()||this.errors().length>0||(this.activeControl()?.showError()??!1));messages=F(()=>this.resolvedError()?[this.resolvedError()]:this.activeControl()?.errorTexts()??this.errors());isRequired=F(()=>this.required()||this.activeControl()?.required());isLoading=F(()=>this.loading()||this.activeControl()?.pending());hideSubscript=F(()=>this.subscriptSizing()===`dynamic`&&!this.showErrors()&&!this.resolvedHint()&&!this.resolvedHintEnd()&&!this.projectedHint());projectedError=Pk(Mn);projectedHint=Pk(Nn);isAnimated=F(()=>!this.bxA11yService.isReducedMotion());inline=oe(!1);control=oe(void 0);label=oe(void 0);tooltip=oe(void 0);tooltipLabel=oe(`More information`);error=oe(void 0);errors=oe([]);hint=oe(void 0);hintEnd=oe(void 0);required=oe(!1);hideRequiredMarker=oe(!1);loading=oe(!1);showLoadingIndicator=oe(!0);forId=oe(``);subscriptSizing=oe(`fixed`);constructor(){Bk(()=>{let t=this.activeControl(),e={invalid:this.showErrors(),required:!!this.isRequired()};if(t?.setDescribedByIds?.([`${this.controlId()}-description`]),t?.setFieldAriaState){t.setFieldAriaState(e);return}let n=Array.from(this.nativeElement.querySelectorAll(`input,textarea,select,button[role="combobox"]`)),o=n.find(r=>r.id===this.controlId())??(!t&&!this.forId()?n[0]:void 0);if(!o)return;let a=new Set((o.getAttribute(`aria-describedby`)??``).split(` `).filter(Boolean));a.add(`${this.controlId()}-description`),o.setAttribute(`aria-describedby`,[...a].join(` `)),o.setAttribute(`aria-invalid`,String(e.invalid)),o.setAttribute(`aria-required`,String(e.required))}),Bk(t=>{if(!this.showErrors()||this.themingService.highContrast())return;let n=this.nativeElement.querySelector(`:scope > .bx-field-wrapper > .bx-field-control`)?.querySelector(`:scope > [data-bx-surface], :scope > label [data-bx-surface]`),o=this.nativeElement.closest(`form, fieldset, [data-bx-light-scope]`)??this.nativeElement.parentElement;if(!n||!o)return;let a=this.bxGlassLightingService.register(o,{element:n,edge:`bottom`,excludeSource:!0,z:32,color:`var(--bx-text-danger)`,intensity:.49,radius:152});t(()=>a.destroy())})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-form-field`]],contentQueries:function(e,n,o){e&1&&id$1(o,n.projectedControl,wn,5)(o,n.projectedError,Mn,5)(o,n.projectedHint,Nn,5),e&2&&rb$1(3)},inputs:{inline:[1,`inline`],control:[1,`control`],label:[1,`label`],tooltip:[1,`tooltip`],tooltipLabel:[1,`tooltipLabel`],error:[1,`error`],errors:[1,`errors`],hint:[1,`hint`],hintEnd:[1,`hintEnd`],required:[1,`required`],hideRequiredMarker:[1,`hideRequiredMarker`],loading:[1,`loading`],showLoadingIndicator:[1,`showLoadingIndicator`],forId:[1,`forId`],subscriptSizing:[1,`subscriptSizing`]},ngContentSelectors:bl,decls:18,vars:17,consts:[[1,`bx-field-wrapper`],[1,`bx-field-header`],[1,`bx-field-control`],[3,`size`,`decorative`],[`type`,`button`,`bxTooltipTouch`,`tap`,`placement`,`top`,1,`bx-field-tooltip-trigger`,3,`bxTooltip`],[1,`bx-field-subscript`,3,`hidden`,`id`],[1,`bx-field-error-projected`,3,`hidden`],[`aria-live`,`polite`,1,`bx-field-error`,3,`bx-animated`],[1,`bx-field-hints`,3,`hidden`],[1,`bx-field-hint-end`],[1,`bx-field-label`],[`aria-hidden`,`true`,1,`bx-field-required`],[`name`,`help-circle`,`size`,`16`],[`aria-live`,`polite`,1,`bx-field-error`],[`name`,`alert-circle`,`size`,`16`],[1,`bx-field-error-text`]],template:function(e,n){e&1&&(nd$1(pl),pr(0,`div`,0),Ql$1(1,fl,4,3,`div`,1),pr(2,`div`,2),sd$1(3),sd$1(4,1),sd$1(5,2),Ql$1(6,xl,1,2,`bx-loading-spinner`,3),Ql$1(7,vl,2,2,`button`,4),Fr$1(),pr(8,`div`,5)(9,`div`,6),sd$1(10,3,ml),Fr$1(),Ql$1(11,_l,5,3,`div`,7),pr(12,`div`,8)(13,`span`),P1(14),Fr$1(),sd$1(15,4,gl),pr(16,`span`,9),P1(17),Fr$1()()()()),e&2&&(Xt(`is-invalid`,n.showErrors())(`dynamic-subscript`,n.subscriptSizing()===`dynamic`),br(`data-bx-field-invalid`,n.showErrors()),Gl$1(),Jl$1(n.resolvedLabel()?1:-1),Gl$1(),Xt(`bx-field-control-inline`,n.inline()),Gl$1(4),Jl$1(n.showLoadingIndicator()&&n.isLoading()?6:-1),Gl$1(),Jl$1(n.tooltip()?7:-1),Gl$1(),hr$1(`hidden`,n.hideSubscript())(`id`,n.controlId()+`-description`),Gl$1(),hr$1(`hidden`,!n.showErrors()),Gl$1(2),Jl$1(n.showErrors()&&!n.projectedError()?11:-1),Gl$1(),hr$1(`hidden`,n.showErrors()),Gl$1(2),sk(n.resolvedHint()),Gl$1(3),sk(n.resolvedHintEnd()))},dependencies:[xD,At,zt],styles:[`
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
}`]})};var Nr={errorPolicy:`touched`,errorMode:`first`,errorMessages:{required:`This field is required.`,email:`Enter a valid email address.`,url:`Enter a valid URL.`,phone:`Enter a valid phone number.`,step:`Enter a value matching the required increment.`,minLength:({params:i})=>`Enter at least ${i.minLength??i.requiredLength} characters.`,maxLength:({params:i})=>`Enter no more than ${i.maxLength??i.requiredLength} characters.`,min:({params:i})=>`Enter a value of at least ${i.min}.`,max:({params:i})=>`Enter a value of no more than ${i.max}.`,pattern:`Enter a value in the required format.`,parse:`Enter a valid value.`,invalid:`Invalid value.`},appearance:`fill`,floatLabel:`auto`,hideRequiredMarker:!1,subscriptSizing:`fixed`,tooltipOnTruncate:!0};var Tn={minlength:`minLength`,maxlength:`maxLength`};function _t(i,t,e,n){let o=Tn[i.kind]??i.kind,a=`context`in i?i.context:void 0,r$2=a!==null&&typeof a==`object`?r({},a):r({},i),u=t[i.kind]??t[o],m=i.message??(typeof a==`string`?a:typeof r$2.message==`string`?r$2.message:void 0),f=u??m??e[i.kind]??e[o]??e.invalid??`Invalid value.`;return XJ(typeof f==`function`?f({kind:o,error:i,params:r$2}):f,n,r$2)}var dn=class i{state=W(r({},Nr));settings=this.state.asReadonly();update(t){this.state.update(e=>s(r(r({},e),t),{errorMessages:r(r({},e.errorMessages),t.errorMessages)}))}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var Ct=class i{textAdapter=b(PC,{optional:!0});formGroupDirective=b(HN,{optional:!0,skipSelf:!0});ngForm=b(LN,{optional:!0,skipSelf:!0});focusMonitor=b(rg$1);formSettingsService=b(dn);destroyRef=b(he);nativeElement=b(ye).nativeElement;ngControl=b(ro,{optional:!0,self:!0});generatedId=`bx-field-${WK()}`;submittedByParent=W(!1);extraDescriptions=W([]);localTouched=W(!1);controlVersion=W(0);currentErrors=F(()=>{this.controlVersion();let t=this.errors().length?this.errors():Object.entries(this.ngControl?.errors??{}).map(([n,o])=>({kind:n,context:o})),e=new Set(t.map(n=>Tn[n.kind]??n.kind));return[...t,...this.controlValidationErrors().filter(n=>!e.has(Tn[n.kind]??n.kind))]});keyboardFocused=W(!1);isReadonly=F(()=>this.readonly()||this.readOnly());controlId=F(()=>this.id()??this.generatedId);resolvedLabel=F(()=>XJ(this.label(),this.textAdapter));resolvedPlaceholder=F(()=>XJ(this.placeholder(),this.textAdapter));resolvedAppearance=F(()=>this.appearance()??this.formSettingsService.settings().appearance);resolvedGlassiness=F(()=>this.glassiness()??this.formSettingsService.settings().glassiness??`off`);resolvedFloatLabel=F(()=>this.floatLabel()??this.formSettingsService.settings().floatLabel);resolvedHideRequiredMarker=F(()=>this.hideRequiredMarker()??this.formSettingsService.settings().hideRequiredMarker);resolvedSubscriptSizing=F(()=>this.subscriptSizing()??this.formSettingsService.settings().subscriptSizing);resolvedTooltipOnTruncate=F(()=>this.tooltipOnTruncate()??this.formSettingsService.settings().tooltipOnTruncate??!0);describedBy=F(()=>[...new Set([this.ariaDescribedBy(),`${this.controlId()}-description`,...this.extraDescriptions()].filter(Boolean))].join(` `));effectiveDisabled=F(()=>(this.controlVersion(),this.disabled()||this.ngControl?.disabled===!0));effectiveRequired=F(()=>{this.controlVersion();let t=this.ngControl?.control;return this.required()||!!t?.hasValidator?.(si$1.required)||!!t?.hasValidator?.(si$1.requiredTrue)});showError=F(()=>{this.controlVersion();let t={invalid:this.invalid()||this.currentErrors().length>0||!!this.error(),touched:this.ngControl?.touched??(this.touched()||this.localTouched()),dirty:this.ngControl?.dirty??this.dirty(),submitted:this.submitted()||this.submittedByParent(),disabled:this.effectiveDisabled(),pending:this.pending()},e=this.errorPolicy()??this.formSettingsService.settings().errorPolicy;return t.disabled||!t.invalid?!1:typeof e==`function`?e(t):e===`always`||t.submitted||(e===`dirty`?t.dirty:e===`touched`?t.touched:!1)});errorTexts=F(()=>{if(!this.showError())return[];if(this.error())return[XJ(this.error(),this.textAdapter)];let t=this.errorPriority(),e=[...this.currentErrors()].sort((o,a)=>{let r=t.indexOf(o.kind),u=t.indexOf(a.kind);return(r<0?t.length:r)-(u<0?t.length:u)});return((this.errorMode()??this.formSettingsService.settings().errorMode)===`all`?e:e.slice(0,1)).map(o=>_t(o,this.errorMessages(),this.formSettingsService.settings().errorMessages,this.textAdapter))});fieldControl;id=oe(void 0);label=oe(void 0);placeholder=oe(void 0);tooltip=oe(void 0);hint=oe(void 0);hintEnd=oe(void 0);error=oe(void 0);ariaLabel=oe(void 0);ariaLabelledBy=oe(void 0);ariaDescribedBy=oe(void 0);dataTestId=oe(void 0);name=oe(``);errors=oe([]);invalid=oe(!1);pending=oe(!1);touched=oe(!1);dirty=oe(!1);disabled=oe(!1,{transform:Ge});readonly=oe(!1,{transform:Ge});readOnly=oe(!1,{transform:Ge});hidden=oe(!1,{transform:Ge});required=oe(!1,{transform:Ge});loading=oe(!1,{transform:Ge});disabledReasons=oe([]);submitted=oe(!1);errorMessages=oe({});errorPriority=oe([]);errorPolicy=oe(void 0);errorMode=oe(void 0);appearance=oe(void 0);glassiness=oe();floatLabel=oe(void 0);hideRequiredMarker=oe(void 0);subscriptSizing=oe(void 0);tooltipOnTruncate=oe(void 0);touch=Ok();constructor(){this.fieldControl={controlId:this.controlId,label:this.label,showError:this.showError,errorTexts:this.errorTexts,required:this.effectiveRequired,disabled:this.effectiveDisabled,pending:this.pending,focus:e=>this.focus(e),setDescribedByIds:e=>this.setDescribedByIds(e),setFieldAriaState:e=>this.setFieldAriaState(e)},Kt(()=>{this.focusMonitor.monitor(this.nativeElement,!0).pipe(wd$1(this.destroyRef)).subscribe(o=>this.keyboardFocused.set(o===`keyboard`)),this.destroyRef.onDestroy(()=>this.focusMonitor.stopMonitoring(this.nativeElement));let e=this.nativeElement.closest(`form`),n=()=>{this.submittedByParent.set(!0),this.commitPendingValue()};e?.addEventListener(`submit`,n,{capture:!0}),this.destroyRef.onDestroy(()=>e?.removeEventListener(`submit`,n,{capture:!0}))}),(this.formGroupDirective??this.ngForm)?.ngSubmit.pipe(wd$1(b(he))).subscribe(()=>{this.submittedByParent.set(!0),this.commitPendingValue()})}ngOnInit(){this.ngControl?.control?.events?.pipe(wd$1(this.destroyRef)).subscribe(()=>{this.controlVersion.update(e=>e+1)}),this.ngControl?.control?.valueChanges?.pipe(wd$1(this.destroyRef)).subscribe(()=>this.clearPendingEdit()),(this.formGroupDirective??this.ngForm)?.form.events.pipe(wd$1(this.destroyRef)).subscribe(e=>{e instanceof ii&&this.reset()})}focus(t){this.nativeElement.querySelector(`input:not(:disabled), textarea:not(:disabled), select:not(:disabled), button:not(:disabled)`)?.focus(t)}setDescribedByIds(t){this.extraDescriptions().join(` `)!==t.join(` `)&&this.extraDescriptions.set(t)}setFieldAriaState(t){let e=Array.from(this.nativeElement.querySelectorAll(`[id]`)).find(n=>n.id===this.controlId())??(this.nativeElement.matches(`input,textarea,select,button`)&&this.nativeElement.id===this.controlId()?this.nativeElement:void 0);e?.setAttribute(`aria-invalid`,String(t.invalid)),e?.setAttribute(`aria-required`,String(t.required))}reset(){this.localTouched.set(!1),this.submittedByParent.set(!1)}markAsTouched(){this.localTouched.set(!0),this.commitPendingValue(`blur`),this.touch.emit()}onControlPointerDown(){this.isReadonly()&&this.keyboardFocused.set(!1)}controlValidationErrors(){return[]}commitPendingValue(t){}clearPendingEdit(){}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,hostVars:7,hostBindings:function(e,n){e&1&&ho$1(`pointerdown`,function(){return n.onControlPointerDown()}),e&2&&(qy(`hidden`,n.hidden()),jn(`display`,n.hidden()?`none`:null),Xt(`bx-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()))},inputs:{id:[1,`id`],label:[1,`label`],placeholder:[1,`placeholder`],tooltip:[1,`tooltip`],hint:[1,`hint`],hintEnd:[1,`hintEnd`],error:[1,`error`],ariaLabel:[1,`ariaLabel`],ariaLabelledBy:[1,`ariaLabelledBy`],ariaDescribedBy:[1,`ariaDescribedBy`],dataTestId:[1,`dataTestId`],name:[1,`name`],errors:[1,`errors`],invalid:[1,`invalid`],pending:[1,`pending`],touched:[1,`touched`],dirty:[1,`dirty`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`],hidden:[1,`hidden`],required:[1,`required`],loading:[1,`loading`],disabledReasons:[1,`disabledReasons`],submitted:[1,`submitted`],errorMessages:[1,`errorMessages`],errorPriority:[1,`errorPriority`],errorPolicy:[1,`errorPolicy`],errorMode:[1,`errorMode`],appearance:[1,`appearance`],glassiness:[1,`glassiness`],floatLabel:[1,`floatLabel`],hideRequiredMarker:[1,`hideRequiredMarker`],subscriptSizing:[1,`subscriptSizing`],tooltipOnTruncate:[1,`tooltipOnTruncate`]},outputs:{touch:`touch`}})};var cn=class i extends Ct{draft=W(void 0);displayedChecked=F(()=>this.draft()??this.checked());checked=o4(!1);labelPosition=oe(`after`);reset(){super.reset(),this.draft.set(void 0)}clearPendingEdit(){this.draft.set(void 0)}commitPendingValue(t){let e=this.draft();e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.checked.set(e),this.draft.set(void 0))}onToggle(t){let e=t.target;if(this.disabled()||this.isReadonly()){e.checked=this.checked();return}let n=this.ngControl?.control?.updateOn;n===`blur`||n===`submit`?this.draft.set(e.checked):this.checked.set(e.checked)}onReadonlyClick(t){this.isReadonly()&&t.preventDefault()}onBlur(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵdir=ue({type:i,inputs:{checked:[1,`checked`],labelPosition:[1,`labelPosition`]},outputs:{checked:`checkedChange`},features:[ht$1]})};var Cl=[`*`,[[`bx-error`]],[[`bx-hint`]]];var Ml=[`*`,`bx-error`,`bx-hint`];var Nl=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var wl=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Tl(i,t){i&1&&(pr(0,`span`,5),P1(1,`*`),Fr$1())}var wr=class i extends cn{indeterminate=o4(!1);clickAction=oe(`check-indeterminate`);emissive=oe(!0);onToggle(t){if(this.clickAction()===`noop`){t.target.checked=this.displayedChecked(),t.target.indeterminate=this.indeterminate();return}super.onToggle(t),this.clickAction()===`check`&&(t.target.indeterminate=this.indeterminate()),!this.disabled()&&!this.isReadonly()&&this.clickAction()===`check-indeterminate`&&this.indeterminate.set(!1)}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-checkbox`]],inputs:{indeterminate:[1,`indeterminate`],clickAction:[1,`clickAction`],emissive:[1,`emissive`]},outputs:{indeterminate:`indeterminateChange`},features:[ht$1],ngContentSelectors:Ml,decls:10,vars:35,consts:[[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-inline-wrapper`],[`type`,`checkbox`,1,`bx-visually-hidden`,3,`click`,`change`,`blur`,`id`,`disabled`,`required`,`checked`,`indeterminate`],[3,`checked`,`indeterminate`,`invalid`,`disabled`,`emissive`],[1,`bx-inline-label`],[`aria-hidden`,`true`,1,`bx-inline-required`]],template:function(e,n){e&1&&(nd$1(Cl),pr(0,`bx-form-field`,0)(1,`label`,1)(2,`input`,2),ho$1(`click`,function(a){return n.onReadonlyClick(a)})(`change`,function(a){return n.onToggle(a)})(`blur`,function(){return n.onBlur()}),Fr$1(),ed$1(3,`bx-checkbox-indicator`,3),pr(4,`span`,4),sd$1(5),P1(6),Ql$1(7,Tl,2,0,`span`,5),Fr$1()(),sd$1(8,1,Nl),sd$1(9,2,wl),Fr$1()),e&2&&(hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),Gl$1(),hr$1(`id`,n.controlId())(`disabled`,n.disabled())(`required`,n.effectiveRequired())(`checked`,n.displayedChecked())(`indeterminate`,n.indeterminate()),br(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-readonly`,n.isReadonly()),Gl$1(),hr$1(`checked`,n.displayedChecked())(`indeterminate`,n.indeterminate())(`invalid`,n.showError())(`disabled`,n.disabled())(`emissive`,n.emissive()),Gl$1(3),nb$1(``,n.resolvedLabel(),` `),Gl$1(),Jl$1(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?7:-1))},dependencies:[ge,ln],styles:[`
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
}`]})};var kr=Symbol(`FIELD_TREE`);var go=0;function Pl(){return go}function Mt(i,t){return(...e)=>{try{return go=t,i(...e)}finally{go=0}}}function Ol(i){return!i}function Tr(i){return i}function it(i){return Array.isArray(i)}function di(i){return(typeof i==`object`||typeof i==`function`)&&i!=null}var Rt=Symbol();var fi=Symbol();var On=class{predicates;fns=[];constructor(t){this.predicates=t}push(t){this.fns.push(Pr(this.predicates,t))}mergeIn(t){let e=this.predicates?t.fns.map(n=>Pr(this.predicates,n)):t.fns;this.fns.push(...e)}hasRules(){return this.fns.length>0}};var ci=class extends On{get defaultValue(){return!1}compute(t){return this.fns.some(e=>{let n=e(t);return n&&n!==fi})}};var pn=class i extends On{ignore;static ignoreNull(t){return new i(t,e=>e===null)}constructor(t,e){super(t),this.ignore=e}get defaultValue(){return[]}compute(t){return this.fns.reduce((e,n)=>{let o=n(t);return o===void 0||o===fi?e:it(o)?[...e,...this.ignore?o.filter(a=>!this.ignore(a)):o]:this.ignore&&this.ignore(o)?e:[...e,o]},[])}};var ho=class extends pn{constructor(t){super(t,void 0)}};var fo=class extends On{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(t,e){super(t),this.key=e}compute(t){if(this.fns.length===0)return this.key.reducer.getInitial();let e=this.key.reducer.getInitial();for(let n=0;n<this.fns.length;n++){let o=this.fns[n](t);o!==fi&&(e=this.key.reducer.reduce(e,o))}return e}};function Pr(i,t){return i.length===0?t:e=>{for(let n of i){let o=e.stateOf(n.path),a=fe(o.structure.pathKeys).length-n.depth;for(let r=0;r<a;r++)o=o.structure.parent;if(!n.fn(o.context))return fi}return t(e)}}var bn=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(t){this.predicates=t,this.hidden=new ci(t),this.disabledReasons=new ho(t),this.readonly=new ci(t),this.syncErrors=pn.ignoreNull(t),this.syncTreeErrors=pn.ignoreNull(t),this.asyncErrors=pn.ignoreNull(t)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(t){return this.metadata.has(t)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(t){return this.metadata.has(t)||this.metadata.set(t,new fo(this.predicates,t)),this.metadata.get(t)}mergeIn(t){this.hidden.mergeIn(t.hidden),this.disabledReasons.mergeIn(t.disabledReasons),this.readonly.mergeIn(t.readonly),this.syncErrors.mergeIn(t.syncErrors),this.syncTreeErrors.mergeIn(t.syncTreeErrors),this.asyncErrors.mergeIn(t.asyncErrors);for(let e of t.getMetadataKeys()){let n=t.metadata.get(e);this.getMetadata(e).mergeIn(n)}}};var ui=class{depth;constructor(t){this.depth=t}build(){return new pi(this,[],0)}};var mn=class i extends ui{constructor(t){super(t)}current;all=[];addHiddenRule(t){this.getCurrent().addHiddenRule(t)}addDisabledReasonRule(t){this.getCurrent().addDisabledReasonRule(t)}addReadonlyRule(t){this.getCurrent().addReadonlyRule(t)}addSyncErrorRule(t){this.getCurrent().addSyncErrorRule(t)}addSyncTreeErrorRule(t){this.getCurrent().addSyncTreeErrorRule(t)}addAsyncErrorRule(t){this.getCurrent().addAsyncErrorRule(t)}addMetadataRule(t,e){this.getCurrent().addMetadataRule(t,e)}getChild(t){if(t===Rt){let e=this.getCurrent().children;e.size>(e.has(Rt)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(t)}hasLogic(t){return this===t?!0:this.all.some(({builder:e})=>e.hasLogic(t))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:t})=>t.anyChildHasLogic())}mergeIn(t,e){e?this.all.push({builder:t,predicate:{fn:Mt(e.fn,this.depth),path:e.path}}):this.all.push({builder:t}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new In(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new i(0)}};var In=class extends ui{logic=new bn([]);children=/* @__PURE__ */ new Map;constructor(t){super(t)}addHiddenRule(t){this.logic.hidden.push(Mt(t,this.depth))}addDisabledReasonRule(t){this.logic.disabledReasons.push(Mt(t,this.depth))}addReadonlyRule(t){this.logic.readonly.push(Mt(t,this.depth))}addSyncErrorRule(t){this.logic.syncErrors.push(Mt(t,this.depth))}addSyncTreeErrorRule(t){this.logic.syncTreeErrors.push(Mt(t,this.depth))}addAsyncErrorRule(t){this.logic.asyncErrors.push(Mt(t,this.depth))}addMetadataRule(t,e){this.logic.getMetadata(t).push(Mt(e,this.depth))}getChild(t){return this.children.has(t)||this.children.set(t,new mn(this.depth+1)),this.children.get(t)}hasLogic(t){return this===t}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let t of this.children.values())if(t.hasRules())return!0;return!1}};var pi=class i{builder;predicates;depth;logic;constructor(t,e,n){this.builder=t,this.predicates=e,this.depth=n,this.logic=t?Il(t,e,n):new bn([])}getChild(t){let e=this.builder?Dr(this.builder,t):[];if(e.length===0)return new i(void 0,[],this.depth+1);if(e.length===1){let{builder:n,predicates:o}=e[0];return new i(n,[...this.predicates,...o.map(a=>vo(a,this.depth))],this.depth+1)}else return new xo(e.map(({builder:o,predicates:a})=>new i(o,[...this.predicates,...a.map(r=>vo(r,this.depth))],this.depth+1)))}hasLogic(t){return this.builder?this.builder.hasLogic(t):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var xo=class i{all;logic;constructor(t){this.all=t,this.logic=new bn([]);for(let e of t)this.logic.mergeIn(e.logic)}getChild(t){return new i(this.all.flatMap(e=>e.getChild(t)))}hasLogic(t){return this.all.some(e=>e.hasLogic(t))}hasRules(){return this.all.some(t=>t.hasRules())}anyChildHasLogic(){return this.all.some(t=>t.anyChildHasLogic())}};function Dr(i,t){if(i instanceof mn)return i.all.flatMap(({builder:e,predicate:n})=>{let o=Dr(e,t);return n?o.map(({builder:a,predicates:r})=>({builder:a,predicates:[...r,n]})):o});if(i instanceof In)return[...t!==Rt&&i.children.has(Rt)?[{builder:i.getChild(Rt),predicates:[]}]:[],...i.children.has(t)?[{builder:i.getChild(t),predicates:[]}]:[]];throw new j(1909,!1)}function Il(i,t,e){let n=new bn(t);if(i instanceof mn){let o=i.all.map(({builder:a,predicate:r})=>new pi(a,r?[...t,vo(r,e)]:t,e));for(let a of o)n.mergeIn(a.logic)}else if(i instanceof In)n.mergeIn(i.logic);else throw new j(1909,!1);return n}function vo(i,t){return s(r({},i),{depth:t})}var Er=Symbol(`PATH`);var We=class i{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,kl);logicBuilder;constructor(t,e,n,o){this.keys=t,this.parent=n,this.keyInParent=o,this.root=e??this,n||(this.logicBuilder=mn.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(t){return this.children.has(t)||this.children.set(t,new i([...this.keys,t],this.root,this,t)),this.children.get(t)}mergeIn(t,e){let n=t.compile();this.builder.mergeIn(n.builder,e)}static unwrapFieldPath(t){return t[Er]}static newRoot(){return new i([],void 0,void 0,void 0)}};var kl={get(i,t){return t===Er?i:i.getChild(t).fieldPathProxy}};var li;var Pn=/* @__PURE__ */ new Map;var bi=class i{schemaFn;constructor(t){this.schemaFn=t}compile(){if(Pn.has(this))return Pn.get(this);let t=We.newRoot();Pn.set(this,t);let e=li;try{li=t,this.schemaFn(t.fieldPathProxy)}finally{li=e}return t}static create(t){return t instanceof i?t:new i(t)}static rootCompile(t){try{return Pn.clear(),t===void 0?We.newRoot():t instanceof i?t.compile():new i(t).compile()}finally{Pn.clear()}}};function Dl(i){return i instanceof bi||typeof i==`function`}function Lt(i){if(li!==We.unwrapFieldPath(i).root)throw new j(1908,!1)}function Ke(i,t,e){return Lt(i),We.unwrapFieldPath(i).builder.addMetadataRule(t,e),t}var bt={list(){return{reduce:(i,t)=>t===void 0?i:[...i,t],getInitial:()=>[]}},min(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t<i?t:i,getInitial:()=>{}}},max(){return{reduce:(i,t)=>i===void 0||t===void 0?i??t:t>i?t:i,getInitial:()=>{}}},or(){return{reduce:(i,t)=>i||t,getInitial:()=>!1}},and(){return{reduce:(i,t)=>i&&t,getInitial:()=>!0}},override:El};function El(i){return{reduce:(t,e)=>e,getInitial:()=>i?.()}}var xi=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var kn=class{reducer;create;brand;[xi];constructor(t,e){this.reducer=t,this.create=e}};function qe(i){return new kn(i??bt.override())}function Rr(i,t){return new kn(t??bt.override(),i)}function Oo(){return qe()}var Io=qe(bt.or());var ko=Oo();var Do=qe(bt.max());var Eo=Oo();var Ro=qe(bt.min());var Lo=qe(bt.max());var Lr=qe(bt.min());var Ar=qe(bt.list());function je(i,t){if(i===t)return!0;if(!i||!t||i.length!==t.length)return!1;for(let e=0;e<i.length;e++)if(!Object.is(i[e],t[e]))return!1;return!0}function Rl(i){return i.errors().length>0?`invalid`:i.pending()?`unknown`:`valid`}var yo=class{node;constructor(t){this.node=t}rawSyncTreeErrors=F(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:je});syncErrors=F(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...Ll(this.node.submitState.submissionErrors())],{equal:je});syncValid=F(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(t,e)=>e&&t.validationState.syncValid(),Ol));syncTreeErrors=F(()=>this.rawSyncTreeErrors().filter(t=>t.fieldTree===this.node.fieldTree),{equal:je});rawAsyncErrors=F(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:je});asyncErrors=F(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(t=>t===`pending`||t.fieldTree===this.node.fieldTree),{equal:je});parseErrors=F(()=>this.node.formFieldBindings().flatMap(t=>t.parseErrors()),{equal:je});errors=F(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(t=>t!==`pending`)],{equal:je});errorSummary=F(()=>{let t=this.node.structure.reduceChildren(this.errors(),(e,n)=>[...n,...e.errorSummary()]);return fe(()=>t.sort(Al)),t},{equal:je});pending=F(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(t,e)=>e||t.validationState.pending()));status=F(()=>{if(this.shouldSkipValidation())return`valid`;let t=Rl(this);return this.node.structure.reduceChildren(t,(e,n)=>n===`invalid`||e.validationState.status()===`invalid`?`invalid`:n===`unknown`||e.validationState.status()===`unknown`?`unknown`:`valid`,e=>e===`invalid`)});valid=F(()=>this.status()===`valid`);invalid=F(()=>this.status()===`invalid`);shouldSkipValidation=F(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function Ll(i){return i===void 0?[]:it(i)?i:[i]}function En(i,t){if(it(i))for(let e of i)e.fieldTree??=t;else i&&(i.fieldTree??=t);return i}function Or(i){return i.formField?i.formField.element:i.fieldTree().formFieldBindings().reduce((t,e)=>!t||!e.element?t??e.element:t.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e.element:t,void 0)}function Al(i,t){let e=Or(i),n=Or(t);return e===n?0:e===void 0||n===void 0?e===void 0?1:-1:e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var mi=qe();var So=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(t){this.node=t,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(t){if(!this.cache.has(t)){let e=F(()=>{let n=We.unwrapFieldPath(t),o=this.node,a=Pl();for(;a>0||!o.structure.logic.hasLogic(n.root.builder);)if(a--,o=o.structure.parent,o===void 0)throw new j(1900,!1);for(let r of n.keys)if(o=o.structure.getChild(r),o===void 0)throw new j(1901,!1);return o.fieldTree});this.cache.set(t,e)}return this.cache.get(t)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=F(()=>{let t=this.key();if(!it(fe(this.node.structure.parent.value)))throw new j(1906,!1);return Number(t)});fieldTreeOf(t){return this.resolve(t)}stateOf(t){return this.resolve(t)()}valueOf=t=>{let e=this.resolve(t)().value();if(e instanceof uu$1)throw new j(1907,!1);return e}};var _o=class{node;metadata=/* @__PURE__ */ new Map;constructor(t){this.node=t}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let t=pb$1();t&&gr$1(!1);try{fe(()=>Yc$1(this.node.structure.injector,()=>{for(let e of this.node.logicNode.logic.getMetadataKeys())if(e.create){let n=this.node.logicNode.logic.getMetadata(e),o=e.create(this.node,F(()=>n.compute(this.node.context)));this.metadata.set(e,o)}}))}finally{t&&gr$1(!0)}}get(t){if(this.has(t)&&!this.metadata.has(t)){if(t.create)throw new j(1912,!1);let e=this.node.logicNode.logic.getMetadata(t);this.metadata.set(t,F(()=>e.compute(this.node.context)))}return this.metadata.get(t)}has(t){return this.node.logicNode.logic.hasMetadata(t)}};var Fl={get(i,t,e){if(t===kr)return!0;let n=i(),o=n.structure.getChild(t);if(o!==void 0)return o.fieldTree;let a=fe(n.value);if(it(a)){if(t===`length`)return n.value().length;if(t===Symbol.iterator)return()=>(n.value(),Array.prototype[Symbol.iterator].apply(n.fieldTree))}if(di(a)&&t===Symbol.iterator)return function*(){for(let r in e)yield[r,e[r]]}},getOwnPropertyDescriptor(i,t){let e=fe(i().value),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&!n.configurable&&(n.configurable=!0),n},ownKeys(i){let t=fe(i().value);return typeof t==`object`&&t!==null?Reflect.ownKeys(t):[]}};function Vl(i,t){let e=F(()=>i()[t()]);return e[He]=i[He],e.set=n=>{Object.is(fe(e),n)||i.update(o=>zl(o,n,t()))},e.update=n=>{e.set(n(fe(e)))},e.asReadonly=()=>e,e}function zl(i,t,e){if(it(i)){let n=[...i];return n[e]=t,n}else return s(r({},i),{[e]:t})}var un=Symbol(``);var Fr=F(()=>!1);var gi=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=le.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(t,e,n){this.logic=t,this.node=e,this.createChildNode=n}children(){this.ensureChildrenMap();let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>fe(e.reader))}materializedChildren(){let t=this.childrenMap();return t===void 0?[]:Array.from(t.byPropertyKey.values()).map(e=>e.node)}_areChildrenMaterialized(){return fe(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||fe(()=>{this.childrenMap.update(t=>this.computeChildrenMap(this.value(),t,!0))})}getChild(t){this.ensureChildrenMap();let e=t.toString(),n=fe(this.childrenMap)?.byPropertyKey.get(e)?.reader;return n||(n=this.createReader(e)),n()}reduceChildren(t,e,n){let o=this.childrenMap();if(!o)return t;let a=t;for(let r of o.byPropertyKey.values()){if(n?.(a))break;a=e(fe(r.reader),a)}return a}destroy(){this.injector.destroy()}createKeyOrOrphanSignals(t,e,n){if(t===`root`)return{keyInParent:Vr,isOrphaned:Fr};let o=this.parent,a=n,r=F(()=>{if(o.structure.isOrphaned())return un;let f=o.structure.childrenMap();if(!f)return un;let P=f.byPropertyKey.get(a);if(P&&P.node===this.node)return a;if(e===void 0)return un;for(let[O,R]of f.byPropertyKey)if(R.node===this.node)return a=O;return un}),u=F(()=>r()===un);return{keyInParent:F(()=>{let f=r();if(f===un)throw e===void 0?new j(-1902,!1):new j(1904,!1);return f}),isOrphaned:u}}createChildrenMap(){return dd$1({source:this.value,computation:(t,e)=>this.computeChildrenMap(t,e?.value,!1)})}computeChildrenMap(t,e,n){if(!di(t)||!n&&e===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;e??={byPropertyKey:/* @__PURE__ */ new Map};let o,a=it(t);e!==void 0&&(a?o=Hl(e,t,this.identitySymbol):o=jl(e,t));for(let r$3 of Object.keys(t)){let u,m=t[r$3];if(m===void 0){e.byPropertyKey.has(r$3)&&(o??=r({},e),o.byPropertyKey.delete(r$3));continue}a&&di(m)&&!it(m)&&(u=m[this.identitySymbol]??=Symbol(``));let f;u&&(e.byTrackingKey?.has(u)||(o??=r({},e),o.byTrackingKey??=/* @__PURE__ */ new Map,o.byTrackingKey.set(u,this.createChildNode(r$3,u,a))),f=(o??e).byTrackingKey.get(u));let P=e.byPropertyKey.get(r$3);P===void 0?(o??=r({},e),o.byPropertyKey.set(r$3,{reader:this.createReader(r$3),node:f??this.createChildNode(r$3,u,a)})):f&&f!==P.node&&(o??=r({},e),P.node=f)}return o??e}createReader(t){return F(()=>this.childrenMap()?.byPropertyKey.get(t)?.node)}};var Co=class extends gi{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return Bl}get keyInParent(){return Vr}isOrphaned=Fr;childrenMap;constructor(t,e,n,o,a){super(e,t,a),this.fieldManager=n,this.value=o,this.childrenMap=this.createChildrenMap()}};var Mo=class extends gi{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(t,e,n,o,a,r){super(e,t,r),this.logic=e,this.parent=n,this.root=this.parent.structure.root;let u=this.createKeyOrOrphanSignals(`child`,o,a);this.isOrphaned=u.isOrphaned,this.keyInParent=u.keyInParent,this.pathKeys=F(()=>[...n.structure.pathKeys(),this.keyInParent()]),this.value=Vl(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var Bl=F(()=>[]);var Vr=F(()=>{throw new j(1905,!1)});function Hl(i,t,e){let n,o=new Set(i.byPropertyKey.keys()),a=i.byTrackingKey&&new Set(i.byTrackingKey.keys());for(let r=0;r<t.length;r++){let u=t[r];o.delete(r.toString()),a&&di(u)&&Object.hasOwn(u,e)&&a.delete(u[e])}if(o.size>0){n??=r({},i);for(let r of o)n.byPropertyKey.delete(r)}if(a&&a.size>0){n??=r({},i);for(let r of a)n.byTrackingKey.delete(r)}return n}function jl(i,t){let e;for(let n of i.byPropertyKey.keys())Object.hasOwn(t,n)||(e??=r({},i),e.byPropertyKey.delete(n));return e}var No=class{node;selfSubmitting=W(!1);submissionErrors;constructor(t){this.node=t,this.submissionErrors=dd$1({source:this.node.structure.value,computation:()=>[]})}submitting=F(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var Dn=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new So(this)}fieldProxy=new Proxy(()=>this,Fl);pathNode;constructor(t){this.pathNode=t.pathNode,this.fieldAdapter=t.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,t),this.validationState=this.fieldAdapter.createValidationState(this,t),this.nodeState=this.fieldAdapter.createNodeState(this,t),this.metadataState=new _o(this),this.submitState=new No(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(t){this.getBindingForFocus()?.focus(t)}getBindingForFocus(){return this.formFieldBindings().filter(e=>e.focus!==void 0).reduce(Ir,void 0)||this.structure.children().map(e=>e.getBindingForFocus()).reduce(Ir,void 0)}pendingSync=dd$1({source:()=>this.value(),computation:(t,e)=>{e?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let t=this.metadata(Eo)?.();return t?this.metadata(t):void 0}get maxLength(){return this.metadata(Lr)}get min(){let t=this.metadata(ko)?.();return t?this.metadata(t):void 0}get minLength(){return this.metadata(Lo)}get pattern(){return this.metadata(Ar)??Wl}get required(){return this.metadata(Io)??ql}metadata(t){return this.metadataState.get(t)}getError(t){return this.errors().find(e=>e.kind===t)}hasMetadata(t){return this.metadataState.has(t)}markAsTouched(t){this.structure.isOrphaned()||fe(()=>{this.markAsTouchedInternal(t),this.flushSync()})}markAsTouchedInternal(t){if(!this.structure.isOrphaned()&&!this.validationState.shouldSkipValidation()&&(this.nodeState.markAsTouched(),!t?.skipDescendants))for(let e of this.structure.children())e.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(t){fe(()=>this._reset(t))}_reset(t){this.pendingSync()?.abort(),t!==void 0&&this.value.set(t),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let e of this.formFieldBindings())e.reset();for(let e of this.structure.materializedChildren())e._reset()}reloadValidation(){fe(()=>this._reloadValidation())}_reloadValidation(){let t=this.logicNode.logic.getMetadataKeys();for(let e of t)e[xi]&&this.metadata(e).reload?.();for(let e of this.structure.children())e._reloadValidation()}controlValueSignal(){let t=dd$1(this.value);t.rawSet=t.set,t.set=n=>{t.rawSet(n),this.markAsDirty(),this.debounceSync()};let e=t.update;return t.update=n=>{e(n),this.markAsDirty(),this.debounceSync()},t}sync(){this.value.set(this.controlValue())}flushSync(){let t=this.pendingSync();t&&!t.signal.aborted&&(t.abort(),this.sync())}async debounceSync(){let t=fe(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(t){let e=new AbortController,n=t(e.signal);if(n&&(this.pendingSync.set(e),await n,e.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(t,e,n,o){return o.newRoot(t,e,n,o)}createStructure(t){return t.kind===`root`?new Co(this,t.logic,t.fieldManager,t.value,this.newChild.bind(this)):new Mo(this,t.logic,t.parent,t.identityInParent,t.initialKeyInParent,this.newChild.bind(this))}newChild(t,e,n){let o,a;return n?(o=this.pathNode.getChild(Rt),a=this.structure.logic.getChild(Rt)):(o=this.pathNode.getChild(t),a=this.structure.logic.getChild(t)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:o,logic:a,initialKeyInParent:t,identityInParent:e,fieldAdapter:this.fieldAdapter})}};var Wl=F(()=>[]);var ql=F(()=>!1);function Ir(i,t){return i?t&&i.element.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t:i:t}var wo=class{node;selfTouched=W(!1);selfDirty=W(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=W([]);constructor(t){this.node=t}dirty=F(()=>{let t=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.dirty(),Tr)});touched=F(()=>{let t=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(t,(e,n)=>n||e.nodeState.touched(),Tr)});disabledReasons=F(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:je});disabled=F(()=>!!this.disabledReasons().length);readonly=F(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=F(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=F(()=>{let t=this.node.structure.parent;return t?`${t.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=F(()=>{if(this.node.logicNode.logic.hasMetadata(mi)){let e=this.node.logicNode.logic.getMetadata(mi).compute(this.node.context);if(e)return n=>e(this.node.context,n)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=F(()=>this.hidden()||this.disabled()||this.readonly())};var To=class{newRoot(t,e,n,o){return new Dn({kind:`root`,fieldManager:t,value:e,pathNode:n,logic:n.builder.build(),fieldAdapter:o})}newChild(t){return new Dn(t)}createNodeState(t){return new wo(t)}createValidationState(t){return new yo(t)}createStructure(t,e){return t.createStructure(e)}};var Po=class{injector;rootName;submitOptions;constructor(t,e,n){this.injector=t,this.rootName=e??`${this.injector.get(Ao$1)}.form${$l++}`,this.submitOptions=n}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(t){$e(()=>{let e=/* @__PURE__ */ new Set;this.markStructuresLive(t,e);for(let n of this.structures)e.has(n)||(this.structures.delete(n),fe(()=>n.destroy()))},{injector:this.injector})}markStructuresLive(t,e){e.add(t);for(let n of t.children())this.markStructuresLive(n.structure,e)}};var $l=0;var zr=new A$1(``);function Ul(i){let t,e,n;return i.length===3?[t,e,n]=i:i.length===2?Dl(i[1])?[t,e]=i:[t,n]=i:[t]=i,[t,e,n]}function Gl(...i){let[t,e,n]=Ul(i),o=n?.injector??b(le),a=Yc$1(o,()=>bi.rootCompile(e)),r=new Po(o,n?.name,n?.submission),u=n?.adapter??new To,m=Dn.newRoot(r,t,a,u);r.createFieldManagementEffect(m.structure);let{experimentalWebMcpTool:f}=n??{};if(f){let P=Yc$1(o,()=>b(zr,{optional:!0}));P&&Yc$1(o,()=>P(m.fieldTree,{name:f.name,description:f.description,annotations:f.annotations}))}return m.fieldTree}async function Br(i,t){let e=fe(i);if(fe(e.submitState.submitting))return!1;let n=t===void 0?e.structure.root.fieldProxy:i,o={root:e.structure.root.fieldProxy,submitted:i};t=typeof t==`function`?{action:t}:t??e.structure.fieldManager.submitOptions;let a=t?.action;if(!a)throw new j(1915,!1);e.markAsTouched();let r=t?.onInvalid,u=Kl(e,t?.ignoreValidators);try{if(u){e.submitState.selfSubmitting.set(!0);let m=await fe(()=>a?.(n,o));return m&&Zl(e,m),!m||it(m)&&m.length===0}else fe(()=>r?.(n,o));return!1}finally{e.submitState.selfSubmitting.set(!1)}}function Kl(i,t){switch(t){case`all`:return!0;case`none`:return fe(i.valid);default:return!fe(i.invalid)}}function Zl(i,t){it(t)||(t=[t]);let e=/* @__PURE__ */ new Map;for(let n of t){let o=En(n,i.fieldTree),a=o.fieldTree(),r=e.get(a);r||(r=[],e.set(a,r)),r.push(o)}for(let[n,o]of e)n.submitState.submissionErrors.set(o)}var hi=class{kind=`compat`;control;fieldTree;context;message;constructor({context:t,kind:e,control:n}){this.context=t,this.kind=e,this.control=n}};function Hr(i){if(i.length===0)return null;let t={};for(let e of i)t[e.kind]=e instanceof hi?e.context:e;return t}function jr(i,t){return i===null?[]:Object.entries(i).map(([e,n])=>new hi({context:n,kind:e,control:t}))}var Xl=new A$1(``);function av(i,t){Lt(i);let e=We.unwrapFieldPath(i),n;typeof t==`function`||typeof t==`string`?n=t:n=t?.when,e.builder.addDisabledReasonRule(o=>{let a=!0;return typeof n==`string`?a=n:n&&(a=n(o)),typeof a==`string`?{fieldTree:o.fieldTree,message:a}:a?{fieldTree:o.fieldTree}:void 0})}function rv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=typeof t==`function`?t:t?.when??(()=>!0);e.builder.addReadonlyRule(n)}function Yl(i){let t=i;return typeof t.length==`number`?t.length:t.size}function ot(i,t){return i instanceof Function?i(t):i}function Wo(i){return typeof i==`number`?isNaN(i):i===``||i===!1||i==null}function Wr(i){return i===void 0?[]:Array.isArray(i)?i:[i]}function Rn(i,t){Lt(i),We.unwrapFieldPath(i).builder.addSyncErrorRule(n=>En(t(n),n.fieldTree))}function Ql(i){return new Ao(i)}function Jl(i,t){return new Fo(i,t)}function ed(i,t){return new Vo(i,t)}function td(i,t){return new zo(i,t)}function nd(i){return new Bo(i)}var wt=class{__brand=void 0;kind=``;fieldTree;message;constructor(t){t&&Object.assign(this,t)}};var Ao=class extends wt{kind=`required`};var Fo=class extends wt{min;kind=`min`;constructor(t,e){super(e),this.min=t}};var Vo=class extends wt{max;kind=`max`;constructor(t,e){super(e),this.max=t}};var zo=class extends wt{minLength;kind=`minLength`;constructor(t,e){super(e),this.minLength=t}};var Bo=class extends wt{kind=`email`};var vi=class extends wt{kind=`parse`};var id=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;function sv(i,t){Rn(i,e=>{if(!(t?.when&&!t.when(e))&&!Wo(e.value())&&!id.test(e.value()))return t?.error?ot(t.error,e):nd({message:ot(t?.message,e)})})}function lv(i,t,e){let n=qe();Ke(i,n,o=>{if(!(e?.when&&!e.when(o)))return typeof t==`function`?t(o):t}),Ke(i,Ro,({state:o})=>o.metadata(n)()),Ke(i,Eo,()=>Ro),Rn(i,o=>{let a=o.value();if(a===null||Number.isNaN(a))return;let r=o.state.metadata(n)();if(!(r===void 0||Number.isNaN(r))&&a>r)return e?.error?ot(e.error,o):ed(r,{message:ot(e?.message,o)})})}function dv(i,t,e){let n=qe();Ke(i,n,o=>{if(!(e?.when&&!e.when(o)))return typeof t==`function`?t(o):t}),Ke(i,Do,({state:o})=>o.metadata(n)()),Ke(i,ko,()=>Do),Rn(i,o=>{let a=o.value();if(a===null||Number.isNaN(a))return;let r=o.state.metadata(n)();if(!(r===void 0||Number.isNaN(r))&&a<r)return e?.error?ot(e.error,o):Jl(r,{message:ot(e?.message,o)})})}function cv(i,t,e){let n=Ke(i,qe(),o=>{if(!(e?.when&&!e.when(o)))return typeof t==`number`?t:t(o)});Ke(i,Lo,({state:o})=>o.metadata(n)()),Rn(i,o=>{if(Wo(o.value()))return;let a=o.state.metadata(n)();if(a!==void 0&&Yl(o.value())<a)return e?.error?ot(e.error,o):td(a,{message:ot(e?.message,o)})})}function uv(i,t){let e=Ke(i,qe(),n=>t?.when?t.when(n):!0);Ke(i,Io,({state:n})=>n.metadata(e)()),Rn(i,n=>{if(n.state.metadata(e)()&&Wo(n.value()))return t?.error?ot(t.error,n):Ql({message:ot(t?.message,n)})})}function pv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=Rr((o,a)=>{if(t.debounce!==void 0){let r=c4(()=>a(),t.debounce),u=F(()=>Ek(r));return t.factory(u)}return t.factory(a)});n[xi]=!0,Ke(i,n,o=>{let r=o.stateOf(i).validationState;if(!(r.shouldSkipValidation()||!r.syncValid())&&!(t.when&&!t.when(o)))return t.params(o)}),e.builder.addAsyncErrorRule(o=>{let a=o.state.metadata(n),r;switch(a.status()){case`idle`:return;case`loading`:case`reloading`:return`pending`;case`resolved`:case`local`:return a.hasValue()?(r=t.onSuccess(a.value(),o),En(r,o.fieldTree)):void 0;case`error`:return r=t.onError(a.error(),o),En(r,o.fieldTree)}})}function bv(i,t){Lt(i);let e=We.unwrapFieldPath(i),n=od(t);e.builder.addMetadataRule(mi,()=>n)}function od(i){return typeof i==`function`?i:i===`blur`?rd():i>0?ad(i):sd}function ad(i){return(t,e)=>new Promise(n=>{let o,a=()=>{clearTimeout(o),n()};o=setTimeout(()=>{e.removeEventListener(`abort`,a),n()},i),e.addEventListener(`abort`,a,{once:!0})})}function rd(){return(i,t)=>new Promise(e=>{t.addEventListener(`abort`,()=>e(),{once:!0})})}function sd(){}function Gr(i,t,e){let n=dd$1({source:i,computation:()=>[],equal:je}),o=r=>{let u=e(r);n.set(Wr(u.error)),u.value!==void 0&&t(u.value),n.set(Wr(u.error))},a=()=>{n.set([])};return{errors:n.asReadonly(),setRawValue:o,reset:a}}function yi(i,t){let{parse:e,format:n}=t,o=Gr(i,i.set,e),a=dd$1(()=>n(i())),r=a;r.parseErrors=o.errors;let u=r.set.bind(r),m=b(SN,{self:!0,optional:!0});return m&&(m.setParseErrors(o.errors),m.onReset=f=>{o.reset();let P=f!==void 0?f:i();u(n(P))}),r.set=f=>{o.setRawValue(f),u(f)},r.update=f=>{r.set(f(a()))},r}var Ho=class{field;constructor(t){this.field=t}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return Hr(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new j(1910,!1)}valueAccessor=null;hasValidator(t){return t===si$1.required?this.field().required():!1}updateValueAndValidity(){}};var jo={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var ld=(()=>{let i={};for(let t of Object.keys(jo))i[jo[t]]=t;return i})();function qo(i,t){return i[ld[t]]?.()}var $o=Object.values(jo);function Si(){return{}}function Nt(i,t,e){return Object.is(i[t],e)?!1:(i[t]=e,!0)}function dd(i,t,e){let n;if(Kr(i)&&e.isBadInput(i))return{error:new vi};switch(i.type){case`checkbox`:return{value:i.checked};case`number`:case`range`:case`datetime-local`:if(n=fe(t),typeof n==`number`||n===null)return{value:i.value===``?null:i.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(n=fe(t),n===null||n instanceof Date)return{value:i.valueAsDate};if(typeof n==`number`)return{value:i.valueAsNumber}}if(i.tagName===`INPUT`&&i.type===`text`&&(n??=fe(t),typeof n==`number`||n===null)){if(i.value===``)return{value:null};let o=Number(i.value);return Number.isNaN(o)?{error:new vi}:{value:o}}return{value:i.value}}function qr(i,t){switch(i.type){case`checkbox`:i.checked=t;return;case`radio`:i.checked=t===i.value;return;case`number`:case`range`:case`datetime-local`:if(typeof t==`number`){$r(i,t);return}else if(t===null){i.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(t===null||t instanceof Date){i.valueAsDate=t;return}else if(typeof t==`number`){$r(i,t);return}}if(i.tagName===`INPUT`&&i.type===`text`){if(typeof t==`number`){i.value=isNaN(t)?``:String(t);return}if(t===null){i.value=``;return}}i.value=t}function $r(i,t){isNaN(t)?i.value=``:i.valueAsNumber=t}function Kr(i){return i.tagName===`INPUT`}function cd(i){return i.type===`date`||i.type===`datetime-local`||i.type===`month`||i.type===`time`||i.type===`week`}function ud(i,t){let e=i.getUTCFullYear(),n=String(i.getUTCMonth()+1).padStart(2,`0`);if(t===`month`)return`${e}-${n}`;return`${e}-${n}-${String(i.getUTCDate()).padStart(2,`0`)}`}function Zr(i,t,e){return t instanceof Date&&(i===`min`||i===`max`)&&(e===`date`||e===`month`)?ud(t,e):t}function pd(i,t){i.listenToCustomControlModel(n=>t.state().controlValue.set(n)),i.listenToCustomControlOutput(`touch`,()=>t.state().markAsTouched()),t.registerAsBinding(i.customControl);let e=Si();return()=>{let n=t.state(),o=n.controlValue();Nt(e,`controlValue`,o)&&i.setCustomControlModelInput(o);for(let a of $o){let r;if(a===`errors`?r=t.errors():r=qo(n,a),Nt(e,a,r)&&(i.setInputOnDirectives(a,r),t.elementAcceptsNativeProperty(a)&&!i.customControlHasInput(a))){let u=Zr(a,r,t.nativeFormElement.type);CN(t.renderer,t.nativeFormElement,a,u)}}}}function bd(i){return typeof i==`object`&&i!==null}function md(i,t){let e=Si();t.controlValueAccessor.registerOnChange(o=>{e.controlValue=o,t.state().controlValue.set(o)}),t.controlValueAccessor.registerOnTouched(()=>t.state().markAsTouched());let n=t.injector.get(ai,null,{optional:!0,self:!0});if(n){let o;for(let m of n)bd(m)&&m.registerOnValidatorChange&&(o??=W(0),m.registerOnValidatorChange(()=>{o.update(f=>f+1)}));let a=n.map(m=>typeof m==`function`?m:m.validate.bind(m)),r=si$1.compose(a),u=F(()=>{o?.();return jr(r?r(t.interopNgControl.control):null,t.interopNgControl.control)});t.parseErrorsSource.set(u)}return t.registerAsBinding({reset:()=>{let o=t.state().value();e.controlValue=o,fe(()=>t.controlValueAccessor.writeValue(o))}}),()=>{let o=t.state(),a=o.controlValue();Nt(e,`controlValue`,a)&&fe(()=>t.controlValueAccessor.writeValue(a));for(let r of $o){let u=qo(o,r);if(Nt(e,r,u)){let m=i.setInputOnDirectives(r,u,r===`name`?gd:void 0);r===`disabled`&&t.controlValueAccessor.setDisabledState?fe(()=>t.controlValueAccessor.setDisabledState(u)):!m&&t.elementAcceptsNativeProperty(r)&&CN(t.renderer,t.nativeFormElement,r,u)}}}}function gd(i){return i==null}function hd(i,t,e){if(typeof MutationObserver!=`function`)return;let n=new MutationObserver(o=>{o.some(a=>fd(a))&&t()});n.observe(i,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),e.onDestroy(()=>n.disconnect())}function fd(i){if(i.type===`childList`||i.type===`characterData`){if(i.target instanceof Comment)return!1;for(let t of i.addedNodes)if(!(t instanceof Comment))return!0;for(let t of i.removedNodes)if(!(t instanceof Comment))return!0;return!1}return i.type===`attributes`&&i.target instanceof HTMLOptionElement}function xd(i,t,e,n){let o=!1,a=t.nativeFormElement,r=Gr(()=>t.state().value(),O=>t.state().controlValue.set(O),O=>dd(a,t.state().value,n));e.set(r.errors),t.onReset=()=>{r.reset();let O=t.state().value();P.controlValue=O,qr(a,O)};let u=i.nativeElement,m=()=>r.setRawValue(void 0);u.addEventListener(`input`,m);let f=()=>t.state().markAsTouched();u.addEventListener(`blur`,f),t.destroyRef.onDestroy(()=>{u.removeEventListener(`input`,m),u.removeEventListener(`blur`,f)}),Kr(a)&&cd(a)&&n.watchValidity(t.destroyRef,a,()=>r.setRawValue(void 0)),t.registerAsBinding(),a.tagName===`SELECT`&&hd(a,()=>{o&&(a.value=t.state().controlValue())},t.destroyRef);let P=Si();return()=>{let O=t.state();for(let te of $o){let k=qo(O,te);if(Nt(P,te,k)&&(i.setInputOnDirectives(te,k),t.elementAcceptsNativeProperty(te))){let B=Zr(te,k,a.type);CN(t.renderer,a,te,B)}}let R=O.controlValue(),F=Nt(P,`controlValue`,R),K=a.type===`radio`&&Nt(P,`radioValue`,a.value);(F||K)&&qr(a,R),o=!0}}var Xr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵprov=z({token:i,factory:e=>vd.ɵfac(e),providedIn:`root`})}return i})();var vd=(()=>{class i extends Xr{document=b(q);cspNonce=b(Ss$1,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(e,n,o){let a=n.getRootNode();this.injectedStyles.has(a)||this.injectedStyles.set(a,this.createAnimationStyle(a));let r=u=>{let m=u;(m.animationName===`ng-valid`||m.animationName===`ng-invalid`)&&o()};n.addEventListener(`animationstart`,r),e.onDestroy(()=>{n.removeEventListener(`animationstart`,r)})}isBadInput(e){return e.validity?.badInput??!1}createAnimationStyle(e){let n=this.document.createElement(`style`);return this.cspNonce&&(n.nonce=this.cspNonce),n.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,e.nodeType===9?e.head?.appendChild(n):e.appendChild(n),n}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let e;return function(o){return(e||(e=fr$1(i)))(o||i)}})();static ɵprov=z({token:i,factory:i.ɵfac})}return i})();var yd=Symbol();var Ur=new A$1(``);var mv=(()=>{class i{field=oe.required({alias:`formField`});state=F(()=>this.field()());renderer=b(It);destroyRef=b(he);injector=b(le);element=b(ye).nativeElement;elementIsNativeFormElement=EN(this.element);elementAcceptsTextualValues=vK(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=e=>this.element.focus(e);controlValueAccessors=b(Ya,{optional:!0,self:!0});config=b(Xl,{optional:!0});validityMonitor=b(Xr);parseErrorsSource=W(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new Ho(this.state)}parseErrors=F(()=>this.parseErrorsSource()?.().map(e=>s(r({},e),{fieldTree:fe(this.state).fieldTree,formField:this}))??[],{equal:je});errors=F(()=>this.state().errors().filter(e=>!e.formField||e.formField===this),{equal:je});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(e){this.parseErrorsSource.set(e)}set onReset(e){this.parseErrorsResetCallback=e}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:ON(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let e=Object.entries(this.config?.classes??{}).map(([o,a])=>[o,F(()=>a(this))]);if(e.length===0)return;let n=Si();Bk({write:()=>{if(!this.state().structure.isOrphaned())for(let[o,a]of e){let r=a();Nt(n,o,r)&&(r?this.renderer.addClass(this.element,o):this.renderer.removeClass(this.element,o))}}},{injector:this.injector})}focus(e){this.focuser(e)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(e){if(this.isFieldBinding)throw new j(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),e?.focus&&(this.focuser=n=>e.focus(n)),e?.reset&&(this.resetter=()=>e.reset()),$e(n=>{let o=this.state();o.nodeState.formFieldBindings.update(a=>[...a,this]),n(()=>{let a=o.nodeState.formFieldBindings().filter(r=>r!==this);o.nodeState.formFieldBindings.set(a),a.length===0&&!o.structure.isOrphaned()&&o.flushSync()})},{injector:this.injector})}[yd];ɵngControlCreate(e){if(!e.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=md(e,this);else if(e.customControl)this.ɵngControlUpdate=pd(e,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=xd(e,this,this.parseErrorsSource,this.validityMonitor);else throw new j(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(e){if(!this.elementIsNativeFormElement)return!1;switch(e){case`min`:case`max`:return this._elementAcceptsMinMax??=gK(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[Qt([{provide:Ur,useExisting:i},{provide:ro,useFactory:()=>b(i).interopNgControl},{provide:SN,useFactory:()=>b(Ur,{self:!0})}]),xa(`formField`)]})}return i})();var gv=(()=>{class i{fieldTree=oe.required({alias:`formRoot`});onSubmit(e){e.preventDefault(),fe(()=>{let n=this.fieldTree();n().structure.fieldManager.submitOptions&&Br(n)})}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[`form`,`formRoot`,``]],hostAttrs:[`novalidate`,``],hostBindings:function(n,o){n&1&&ho$1(`submit`,function(r){return o.onSubmit(r)})},inputs:{fieldTree:[1,`formRoot`,`fieldTree`]}})}return i})();var Yr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=Lo$1({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return i})();var Sd={passive:!0};var _d=(()=>{class i{_platform=b(ot$1);_ngZone=b(de);_renderer=b(kt).createRenderer(null,null);_styleLoader=b(Fn);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return _i$1;this._styleLoader.load(Yr);let n=Gs$1(e),o=this._monitoredElements.get(n);if(o)return o.subject;let a=new ge$1,r=`cdk-text-field-autofilled`,u=f=>{f.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(r)?(n.classList.add(r),this._ngZone.run(()=>a.next({target:f.target,isAutofilled:!0}))):f.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(r)&&(n.classList.remove(r),this._ngZone.run(()=>a.next({target:f.target,isAutofilled:!1})))},m=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,u,Sd)));return this._monitoredElements.set(n,{subject:a,unlisten:m}),a}stopMonitoring(e){let n=Gs$1(e),o=this._monitoredElements.get(n);o&&(o.unlisten(),o.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||i)};static ɵprov=ne({token:i,factory:i.ɵfac})}return i})();var _i=(()=>{class i{_elementRef=b(ye);_autofillMonitor=b(_d);cdkAutofill=new Re;ngOnInit(){this._autofillMonitor.monitor(this._elementRef).subscribe(e=>this.cdkAutofill.emit(e))}ngOnDestroy(){this._autofillMonitor.stopMonitoring(this._elementRef)}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[``,`cdkAutofill`,``]],outputs:{cdkAutofill:`cdkAutofill`}})}return i})();var Qr=(()=>{class i{_elementRef=b(ye);_platform=b(ot$1);_ngZone=b(de);_renderer=b(It);_resizeEvents=new ge$1;_previousValue;_initialHeight;_destroyed=new ge$1;_listenerCleanups;_minRows;_maxRows;_enabled=!0;_previousMinRows=-1;_textareaElement;get minRows(){return this._minRows}set minRows(e){this._minRows=IR(e),this._setMinHeight()}get maxRows(){return this._maxRows}set maxRows(e){this._maxRows=IR(e),this._setMaxHeight()}get enabled(){return this._enabled}set enabled(e){this._enabled!==e&&((this._enabled=e)?this.resizeToFitContent(!0):this.reset())}get placeholder(){return this._textareaElement.placeholder}set placeholder(e){this._cachedPlaceholderHeight=void 0,e?this._textareaElement.setAttribute(`placeholder`,e):this._textareaElement.removeAttribute(`placeholder`),this._cacheTextareaPlaceholderHeight()}_cachedLineHeight;_cachedPlaceholderHeight;_document=b(q);_hasFocus=!1;_isViewInited=!1;constructor(){b(Fn).load(Yr),this._textareaElement=this._elementRef.nativeElement}_setMinHeight(){let e=this.minRows&&this._cachedLineHeight?`${this.minRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.minHeight=e)}_setMaxHeight(){let e=this.maxRows&&this._cachedLineHeight?`${this.maxRows*this._cachedLineHeight}px`:null;e&&(this._textareaElement.style.maxHeight=e)}ngAfterViewInit(){this._platform.isBrowser&&(this._initialHeight=this._textareaElement.style.height,this.resizeToFitContent(),this._ngZone.runOutsideAngular(()=>{this._listenerCleanups=[this._renderer.listen(`window`,`resize`,()=>this._resizeEvents.next()),this._renderer.listen(this._textareaElement,`focus`,this._handleFocusEvent),this._renderer.listen(this._textareaElement,`blur`,this._handleFocusEvent)],this._resizeEvents.pipe(cs$1(16)).subscribe(()=>{this._cachedLineHeight=this._cachedPlaceholderHeight=void 0,this.resizeToFitContent(!0)})}),this._isViewInited=!0,this.resizeToFitContent(!0))}ngOnDestroy(){this._listenerCleanups?.forEach(e=>e()),this._resizeEvents.complete(),this._destroyed.next(),this._destroyed.complete()}_cacheTextareaLineHeight(){if(this._cachedLineHeight)return;let e=this._textareaElement.cloneNode(!1),n=e.style;e.rows=1,n.position=`absolute`,n.visibility=`hidden`,n.border=`none`,n.padding=`0`,n.height=``,n.minHeight=``,n.maxHeight=``,n.top=n.bottom=n.left=n.right=`auto`,n.overflow=`hidden`,this._textareaElement.parentNode.appendChild(e),this._cachedLineHeight=e.clientHeight,e.remove(),this._setMinHeight(),this._setMaxHeight()}_measureScrollHeight(){let e=this._textareaElement,n=e.style.marginBottom||``,o=this._platform.FIREFOX,a=this._hasFocus,r=o?`cdk-textarea-autosize-measuring-firefox`:`cdk-textarea-autosize-measuring`;a&&(e.style.marginBottom=`${e.clientHeight}px`),e.classList.add(r);let u=e.scrollHeight-4;return e.classList.remove(r),a&&(e.style.marginBottom=n),u}_cacheTextareaPlaceholderHeight(){if(!this._isViewInited||this._cachedPlaceholderHeight!=null)return;if(!this.placeholder){this._cachedPlaceholderHeight=0;return}let e=this._textareaElement.value;this._textareaElement.value=this._textareaElement.placeholder,this._cachedPlaceholderHeight=this._measureScrollHeight(),this._textareaElement.value=e}_handleFocusEvent=e=>{this._hasFocus=e.type===`focus`};ngDoCheck(){this._platform.isBrowser&&this.resizeToFitContent()}resizeToFitContent(e=!1){if(!this._enabled||(this._cacheTextareaLineHeight(),this._cacheTextareaPlaceholderHeight(),!this._cachedLineHeight))return;let n=this._elementRef.nativeElement,o=n.value;if(!e&&this._minRows===this._previousMinRows&&o===this._previousValue)return;let a=this._measureScrollHeight(),r=Math.max(a,this._cachedPlaceholderHeight||0);n.style.height=`${r}px`,this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame<`u`?requestAnimationFrame(()=>this._scrollToCaretPosition(n)):setTimeout(()=>this._scrollToCaretPosition(n))}),this._previousValue=o,this._previousMinRows=this._minRows}reset(){this._initialHeight!==void 0&&(this._textareaElement.style.height=this._initialHeight)}_noopInputHandler(){}_scrollToCaretPosition(e){let{selectionStart:n,selectionEnd:o}=e;!this._destroyed.isStopped&&this._hasFocus&&e.setSelectionRange(n,o)}static ɵfac=function(n){return new(n||i)};static ɵdir=ue({type:i,selectors:[[`textarea`,`cdkTextareaAutosize`,``]],hostAttrs:[`rows`,`1`,1,`cdk-textarea-autosize`],hostBindings:function(n,o){n&1&&ho$1(`input`,function(){return o._noopInputHandler()})},inputs:{minRows:[0,`cdkAutosizeMinRows`,`minRows`],maxRows:[0,`cdkAutosizeMaxRows`,`maxRows`],enabled:[2,`cdkTextareaAutosize`,`enabled`,Ge],placeholder:`placeholder`},exportAs:[`cdkTextareaAutosize`]})}return i})();var Pe=class i extends Ct{edit=W(void 0);internalValue=F(()=>{let t=this.edit();return t?t.value:this.value()});value=o4(null);reset(){super.reset(),this.edit.set(void 0)}clearPendingEdit(){this.edit.set(void 0)}updateValue(t){if(this.disabled()||this.isReadonly())return;let e=this.ngControl?.control?.updateOn;e===`blur`||e===`submit`?this.edit.set({value:t}):this.value.set(t)}commitPendingValue(t){let e=this.edit();!e||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.value.set(e.value),this.edit.set(void 0))}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵdir=ue({type:i,inputs:{value:[1,`value`]},outputs:{value:`valueChange`},features:[ht$1]})};var Ve=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[`button`,`bxFieldAction`,``]],hostAttrs:[1,`bx-field-action`]})};function Uo(i){return i===``||typeof i==`number`&&!Number.isFinite(i)?void 0:i}function Jr(i,t){let e=i.validity,n=i.value,o=[];return e.valueMissing&&o.push({kind:`required`}),e.badInput&&o.push({kind:`parse`}),e.typeMismatch&&o.push({kind:i.type===`email`?`email`:`url`}),e.rangeUnderflow&&o.push({kind:`min`,context:{min:i.getAttribute(`min`)}}),e.rangeOverflow&&o.push({kind:`max`,context:{max:i.getAttribute(`max`)}}),e.stepMismatch&&o.push({kind:`step`,context:{step:i.getAttribute(`step`)}}),n&&i.minLength>=0&&n.length<i.minLength&&o.push({kind:`minLength`,context:{minLength:i.minLength}}),n&&i.maxLength>=0&&n.length>i.maxLength&&o.push({kind:`maxLength`,context:{maxLength:i.maxLength}}),n&&t.some(a=>!new RegExp(a.source,a.flags).test(n))&&o.push({kind:`pattern`}),o}var Cd=[`editor`];var Md=[[[``,`bxPrefix`,``],[``,`bxTextPrefix`,``],[``,`bxIconStart`,``]],[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Nd=[`[bxPrefix], [bxTextPrefix], [bxIconStart]`,`[bxSuffix], [bxTextSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var wd=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Td=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Pd(i,t){i&1&&(pr(0,`span`,12),P1(1,`*`),Fr$1())}function Od(i,t){if(i&1&&(pr(0,`label`,4)(1,`span`,11),P1(2),Fr$1(),Ql$1(3,Pd,2,0,`span`,12),Fr$1()),i&2){let e=Br$1();br(`for`,e.controlId()),Gl$1(2),sk(e.resolvedLabel()),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?3:-1)}}function Id(i,t){if(i&1){let e=ob$1();pr(0,`textarea`,13,0),ho$1(`input`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onInput(o))})(`focus`,function(){ol$1(e);let o=Br$1();return rl$1(o.onFocus())})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.onBlur())})(`compositionstart`,function(){ol$1(e);let o=Br$1();return rl$1(o.onCompositionStart())})(`compositionend`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onCompositionEnd(o))})(`cdkAutofill`,function(o){ol$1(e);let a=Br$1();return rl$1(a.autofilled.set(o.isAutofilled))}),Fr$1()}if(i&2){let e=Br$1();hr$1(`required`,e.effectiveRequired())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly())(`value`,e.displayedValue())(`spellcheck`,e.resolvedSpellcheck())(`rows`,e.rows())(`cdkTextareaAutosize`,e.autosize())(`cdkAutosizeMinRows`,e.minRows())(`cdkAutosizeMaxRows`,e.maxRows()),br(`id`,e.controlId())(`name`,e.name()||null)(`data-testid`,e.dataTestId())(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-invalid`,e.showError())(`aria-busy`,e.pending()||e.loading())(`autocomplete`,e.autocomplete())(`inputmode`,e.resolvedInputmode())(`autocapitalize`,e.resolvedAutocapitalize())(`autocorrect`,e.resolvedAutocorrect())(`enterkeyhint`,e.enterkeyhint())(`minlength`,e.minLength())(`maxlength`,e.maxLength())(`placeholder`,e.isFloating()||!e.label()?e.resolvedPlaceholder():``)}}function kd(i,t){if(i&1){let e=ob$1();pr(0,`input`,14,0),ho$1(`pointerdown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onNativeInteraction(o))})(`click`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onNativeInteraction(o))})(`keydown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onNativeInteraction(o))})(`input`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onInput(o))})(`focus`,function(){ol$1(e);let o=Br$1();return rl$1(o.onFocus())})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.onBlur())})(`compositionstart`,function(){ol$1(e);let o=Br$1();return rl$1(o.onCompositionStart())})(`compositionend`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onCompositionEnd(o))})(`cdkAutofill`,function(o){ol$1(e);let a=Br$1();return rl$1(a.autofilled.set(o.isAutofilled))}),Fr$1()}if(i&2){let e=Br$1();hr$1(`type`,e.nativeType())(`required`,e.effectiveRequired())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly())(`value`,e.displayedValue())(`spellcheck`,e.resolvedSpellcheck())(`multiple`,e.type()===`email`&&e.multiple()),br(`id`,e.controlId())(`name`,e.name()||null)(`data-testid`,e.dataTestId())(`aria-label`,e.ariaLabel())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-invalid`,e.showError())(`aria-busy`,e.pending()||e.loading())(`autocomplete`,e.autocomplete())(`inputmode`,e.resolvedInputmode())(`autocapitalize`,e.resolvedAutocapitalize())(`autocorrect`,e.resolvedAutocorrect())(`enterkeyhint`,e.enterkeyhint())(`minlength`,e.minLength())(`maxlength`,e.maxLength())(`placeholder`,e.isFloating()||!e.label()?e.resolvedPlaceholder():``)(`min`,e.min())(`max`,e.max())(`step`,e.step())(`pattern`,e.nativePattern())}}function Dd(i,t){if(i&1){let e=ob$1();pr(0,`button`,15),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.togglePassword())}),ed$1(1,`bx-icon`,16),Fr$1()}if(i&2){let e=Br$1();hr$1(`disabled`,e.effectiveDisabled()),br(`aria-label`,e.resolvedVisibilityLabel()),Gl$1(),hr$1(`name`,e.passwordVisible()?`eye-off`:`eye`)}}function Ed(i,t){if(i&1){let e=ob$1();pr(0,`button`,15),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.copyValue())}),ed$1(1,`bx-icon`,17),Fr$1()}if(i&2){let e=Br$1();hr$1(`disabled`,e.effectiveDisabled()||e.copying()||!e.displayedValue()),br(`aria-label`,e.resolvedCopyLabel())}}function Rd(i,t){if(i&1){let e=ob$1();pr(0,`div`,9)(1,`button`,18),ho$1(`pointerdown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.startSpin(-1,o))})(`pointerup`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`pointercancel`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`pointerleave`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`click`,function(o){ol$1(e);let a=Br$1();return o.detail===0&&a.startSpin(-1,o),rl$1(a.stopSpin())}),ed$1(2,`bx-icon`,19),Fr$1(),pr(3,`button`,18),ho$1(`pointerdown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.startSpin(1,o))})(`pointerup`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`pointercancel`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`pointerleave`,function(){ol$1(e);let o=Br$1();return rl$1(o.stopSpin())})(`click`,function(o){ol$1(e);let a=Br$1();return o.detail===0&&a.startSpin(1,o),rl$1(a.stopSpin())}),ed$1(4,`bx-icon`,20),Fr$1()()}if(i&2){let e=Br$1();Gl$1(),hr$1(`disabled`,e.isSpinDownDisabled()),br(`aria-label`,e.resolvedDecreaseLabel()),Gl$1(2),hr$1(`disabled`,e.isSpinUpDisabled()),br(`aria-label`,e.resolvedIncreaseLabel())}}var gn=class i extends Pe{i18n=b(PC,{optional:!0});editingRaw=W(void 0);nativeErrors=W([]);badInput=W(!1);editor=r4(`editor`);labelText=r4(ft);labelTruncated=F(()=>this.labelText()?.truncated()??!1);passwordVisible=W(!1);copying=W(!1);copyStatus=W(void 0);isFocused=W(!1);autofilled=W(!1);rawValue=yi(this.value,{parse:t=>{if(this.multiline()||this.type()!==`number`)return{value:t};let e=t===``?null:Number(t);return this.badInput()||e!==null&&!Number.isFinite(e)?{error:{kind:`parse`}}:{value:e}},format:t=>t?.toString()??``});displayedValue=F(()=>this.editingRaw()??this.rawValue());isSpinDownDisabled=F(()=>this.effectiveDisabled()||this.isReadonly()||Number(this.displayedValue()||0)<=Number(this.min()??-1/0));isSpinUpDisabled=F(()=>this.effectiveDisabled()||this.isReadonly()||Number(this.displayedValue()||0)>=Number(this.max()??1/0));isFloating=F(()=>this.resolvedFloatLabel()===`always`||this.isFocused()||this.autofilled()||!!this.displayedValue()||this.multiline()||[`date`,`time`,`datetime-local`,`color`].includes(this.type()));resolvedDecreaseLabel=F(()=>XJ(this.decreaseLabel(),this.i18n));resolvedIncreaseLabel=F(()=>XJ(this.increaseLabel(),this.i18n));nativeType=F(()=>this.type()===`password`&&this.passwordVisible()?`text`:this.type());resolvedInputmode=F(()=>this.inputmode()??(this.multiline()?void 0:{email:`email`,tel:`tel`,url:`url`,search:`search`}[this.type()]));resolvedSpellcheck=F(()=>this.spellcheck()??(this.multiline()||[`text`,`search`].includes(this.type())));resolvedAutocapitalize=F(()=>this.autocapitalize()??(this.multiline()||[`text`,`search`].includes(this.type())?`sentences`:`none`));resolvedAutocorrect=F(()=>this.autocorrect()??(this.multiline()||[`text`,`search`].includes(this.type())?`on`:`off`));resolvedVisibilityLabel=F(()=>XJ(this.passwordVisible()?this.hidePasswordLabel():this.showPasswordLabel(),this.i18n));resolvedCopyLabel=F(()=>XJ(this.copyLabel(),this.i18n));resolvedCopyStatus=F(()=>XJ(this.copyStatus()===`success`?this.copiedLabel():this.copyStatus()===`error`?this.copyErrorLabel():void 0,this.i18n));nativePattern=F(()=>this.pattern().length===1&&!this.pattern()[0].flags&&this.pattern()[0].source.startsWith(`^`)&&this.pattern()[0].source.endsWith(`$`)?this.pattern()[0].source:void 0);borderConfig=oe(void 0);type=oe(`text`);min=oe(void 0,{transform:Uo});max=oe(void 0,{transform:Uo});minLength=oe(void 0);maxLength=oe(void 0);pattern=oe([]);step=oe(void 0);autocomplete=oe(void 0);inputmode=oe(void 0);spellcheck=oe(void 0);autocapitalize=oe(void 0);autocorrect=oe(void 0);enterkeyhint=oe(void 0);multiple=oe(!1,{transform:Ge});passwordToggle=oe(!0,{transform:Ge});showPasswordLabel=oe(`Show password`);hidePasswordLabel=oe(`Hide password`);copyable=oe(!1,{transform:Ge});copyLabel=oe(`Copy value`);copiedLabel=oe(`Value copied`);copyErrorLabel=oe(`Could not copy value`);multiline=oe(!1);rows=oe(3);autosize=oe(!0);minRows=oe(2);maxRows=oe(8);decreaseLabel=oe(`Decrease value`);increaseLabel=oe(`Increase value`);copyResult=Ok();composing=!1;copyRevision=0;spinTimeout;spinInterval;constructor(){super(),this.destroyRef.onDestroy(()=>this.stopSpin()),$e(()=>{(this.type()!==`password`||this.multiline()||!this.passwordToggle()||this.effectiveDisabled())&&this.passwordVisible.set(!1),(this.effectiveDisabled()||this.isReadonly())&&(this.stopSpin(),this.editingRaw.set(void 0))}),Bk(()=>{let t=this.editor()?.nativeElement,e=this.pattern();if(this.displayedValue(),this.type(),this.multiline(),this.min(),this.max(),this.step(),this.minLength(),this.maxLength(),this.effectiveRequired(),this.effectiveDisabled(),this.isReadonly(),this.multiple(),!t)return;let n=Jr(t,e),o=n.find(a=>a.kind===`pattern`);t.setCustomValidity(o?_t(o,this.errorMessages(),this.formSettingsService.settings().errorMessages,this.i18n):``),JSON.stringify(n)!==JSON.stringify(this.nativeErrors())&&this.nativeErrors.set(n)})}reset(){super.reset(),this.editingRaw.set(void 0),this.badInput.set(!1),this.nativeErrors.set([]),this.stopSpin(),this.passwordVisible.set(!1),this.copyStatus.set(void 0),this.copying.set(!1),this.copyRevision++}startSpin(t,e){e.preventDefault(),this.stopSpin(),!(this.effectiveDisabled()||this.isReadonly()||this.type()!==`number`||this.multiline())&&(this.applyStep(t),this.spinTimeout=setTimeout(()=>{this.spinInterval=setInterval(()=>this.applyStep(t),80)},400))}stopSpin(){clearTimeout(this.spinTimeout),clearInterval(this.spinInterval),this.spinTimeout=void 0,this.spinInterval=void 0}focus(t){this.effectiveDisabled()||this.editor()?.nativeElement.focus(t)}togglePassword(){if(this.effectiveDisabled()||this.type()!==`password`||this.multiline()||!this.passwordToggle())return;let t=this.editor()?.nativeElement,e=t?.selectionStart,n=t?.selectionEnd,o=t?.selectionDirection;this.passwordVisible.update(a=>!a),t?.tagName===`INPUT`&&(t.type=this.passwordVisible()?`text`:`password`,e!=null&&n!=null&&t.setSelectionRange(e,n,o??void 0))}async copyValue(){if(!this.copyable()||this.effectiveDisabled()||this.copying()||!this.displayedValue())return;let t=this.editor()?.nativeElement.ownerDocument.defaultView?.navigator.clipboard,e=++this.copyRevision,n=this.displayedValue();this.copying.set(!0),this.copyStatus.set(void 0);try{if(!t)throw new Error(`Clipboard unavailable`);await t.writeText(n),!this.destroyRef.destroyed&&e===this.copyRevision&&n===this.displayedValue()&&this.copyable()&&!this.effectiveDisabled()&&(this.copyStatus.set(`success`),this.copyResult.emit(`success`))}catch{!this.destroyRef.destroyed&&e===this.copyRevision&&n===this.displayedValue()&&this.copyable()&&!this.effectiveDisabled()&&(this.copyStatus.set(`error`),this.copyResult.emit(`error`))}finally{!this.destroyRef.destroyed&&e===this.copyRevision&&this.copying.set(!1)}}controlValidationErrors(){return this.nativeErrors()}clearPendingEdit(){super.clearPendingEdit(),this.editingRaw.set(void 0),this.badInput.set(!1)}onInput(t){let e=t.target;if(this.effectiveDisabled()||this.isReadonly()){e.value=this.displayedValue();return}this.composing||(this.copyStatus.set(void 0),this.badInput.set(e.validity.badInput),this.setRawValue(e.value))}onNativeInteraction(t){this.isReadonly()&&this.type()===`color`&&!this.multiline()&&!(t instanceof KeyboardEvent&&t.key===`Tab`)&&t.preventDefault()}onCompositionStart(){this.composing=!0}onCompositionEnd(t){this.composing=!1,this.onInput(t)}onFocus(){this.isFocused.set(!0)}onBlur(){this.isFocused.set(!1),this.stopSpin(),this.markAsTouched()}commitPendingValue(t){let e=this.editingRaw();this.effectiveDisabled()||this.isReadonly()||e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||(this.rawValue.set(e),this.editingRaw.set(void 0))}applyStep(t){let e=this.editor()?.nativeElement;if(e?.tagName!==`INPUT`||this.effectiveDisabled()||this.isReadonly()||this.type()!==`number`)return;let n=e,o=n.step;o===`any`&&(n.step=`1`);try{t>0?n.stepUp():n.stepDown(),this.badInput.set(!1),this.setRawValue(n.value)}finally{n.step=o,n.value=this.displayedValue()}}setRawValue(t){let e=this.ngControl?.control?.updateOn;e===`blur`||e===`submit`?this.editingRaw.set(t):this.rawValue.set(t)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-input-field`]],viewQuery:function(e,n){e&1&&Wy(n.editor,Cd,5)(n.labelText,ft,5),e&2&&rb$1(2)},hostVars:1,hostBindings:function(e,n){e&2&&br(`id`,null)},inputs:{borderConfig:[1,`borderConfig`],type:[1,`type`],min:[1,`min`],max:[1,`max`],minLength:[1,`minLength`],maxLength:[1,`maxLength`],pattern:[1,`pattern`],step:[1,`step`],autocomplete:[1,`autocomplete`],inputmode:[1,`inputmode`],spellcheck:[1,`spellcheck`],autocapitalize:[1,`autocapitalize`],autocorrect:[1,`autocorrect`],enterkeyhint:[1,`enterkeyhint`],multiple:[1,`multiple`],passwordToggle:[1,`passwordToggle`],showPasswordLabel:[1,`showPasswordLabel`],hidePasswordLabel:[1,`hidePasswordLabel`],copyable:[1,`copyable`],copyLabel:[1,`copyLabel`],copiedLabel:[1,`copiedLabel`],copyErrorLabel:[1,`copyErrorLabel`],multiline:[1,`multiline`],rows:[1,`rows`],autosize:[1,`autosize`],minRows:[1,`minRows`],maxRows:[1,`maxRows`],decreaseLabel:[1,`decreaseLabel`],increaseLabel:[1,`increaseLabel`]},outputs:{copyResult:`copyResult`},features:[ht$1],ngContentSelectors:Nd,decls:17,vars:35,consts:[[`editor`,``],[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[`bxSurface`,``,1,`bx-input-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`],[`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-input-container`,3,`bxTooltip`],[1,`bx-floating-label`],[`cdkAutofill`,``,1,`bx-native-input`,3,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`rows`,`cdkTextareaAutosize`,`cdkAutosizeMinRows`,`cdkAutosizeMaxRows`],[`cdkAutofill`,``,1,`bx-native-input`,3,`type`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`multiple`],[1,`bx-input-actions`],[`type`,`button`,`bxFieldAction`,``,1,`bx-input-action`,3,`disabled`],[1,`bx-spinners-group`],[`role`,`status`,`aria-live`,`polite`,`aria-atomic`,`true`,1,`bx-input-copy-status`],[`bxTruncate`,``,1,`bx-input-label-text`],[`aria-hidden`,`true`,1,`bx-field-required`],[`cdkAutofill`,``,1,`bx-native-input`,3,`input`,`focus`,`blur`,`compositionstart`,`compositionend`,`cdkAutofill`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`rows`,`cdkTextareaAutosize`,`cdkAutosizeMinRows`,`cdkAutosizeMaxRows`],[`cdkAutofill`,``,1,`bx-native-input`,3,`pointerdown`,`click`,`keydown`,`input`,`focus`,`blur`,`compositionstart`,`compositionend`,`cdkAutofill`,`type`,`required`,`disabled`,`readOnly`,`value`,`spellcheck`,`multiple`],[`type`,`button`,`bxFieldAction`,``,1,`bx-input-action`,3,`click`,`disabled`],[`size`,`16`,3,`name`],[`name`,`copy`,`size`,`16`],[`type`,`button`,1,`bx-spin-btn`,3,`pointerdown`,`pointerup`,`pointercancel`,`pointerleave`,`click`,`disabled`],[`name`,`minus`,`size`,`16`],[`name`,`plus`,`size`,`16`]],template:function(e,n){e&1&&(nd$1(Md),pr(0,`bx-form-field`,1)(1,`div`,2),sd$1(2),pr(3,`div`,3),eA(4,`bxTruncatedText`),Ql$1(5,Od,4,3,`label`,4),Ql$1(6,Id,2,25,`textarea`,5)(7,kd,2,27,`input`,6),Fr$1(),pr(8,`div`,7),sd$1(9,1),Ql$1(10,Dd,2,3,`button`,8),Ql$1(11,Ed,2,2,`button`,8),Ql$1(12,Rd,5,4,`div`,9),Fr$1()(),pr(13,`span`,10),P1(14),Fr$1(),sd$1(15,2,wd),sd$1(16,3,Td),Fr$1()),e&2&&(hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`has-spinners`,n.type()===`number`&&!n.multiline())(`is-floating`,n.isFloating()),hr$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness()),Gl$1(2),hr$1(`bxTooltip`,nA(4,31,n.resolvedLabel(),n.labelTruncated(),n.resolvedTooltipOnTruncate())),Gl$1(2),Jl$1(n.label()?5:-1),Gl$1(),Jl$1(n.multiline()?6:7),Gl$1(4),Jl$1(n.type()===`password`&&!n.multiline()&&n.passwordToggle()?10:-1),Gl$1(),Jl$1(n.copyable()?11:-1),Gl$1(),Jl$1(n.type()===`number`&&!n.multiline()?12:-1),Gl$1(2),sk(n.resolvedCopyStatus()))},dependencies:[VC,Ve,bD,ge,xD,_i,Qr,At,ft,mn$1],styles:[`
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
}`]})};var Ci=class i{radios=/* @__PURE__ */ new Set;select(t){for(let e of this.radios)e!==t&&e.sharesGroup(t)&&e.writeValue(t.value())}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var Mi=new A$1(`BX_RADIO_GROUP`);var Ld=[`*`];function Ad(i,t){i&1&&(pr(0,`span`,7),P1(1,`*`),Fr$1())}function Fd(i,t){if(i&1&&(pr(0,`span`,5),sd$1(1),P1(2),Ql$1(3,Ad,2,0,`span`,7),Fr$1()),i&2){let e=Br$1();Gl$1(2),nb$1(``,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.isFieldRequired()||e.group?.required()?3:-1)}}function Vd(i,t){if(i&1&&(pr(0,`span`,6),P1(1),Fr$1()),i&2){let e=Br$1();hr$1(`id`,e.inputId()+`-readonly`),Gl$1(),sk(e.resolvedReadonlyDescription())}}var es=class i extends pD{radioRegistry=b(Ci);formSettingsService=b(dn);i18n=b(PC,{optional:!0});group=b(Mi,{optional:!0});inputId=F(()=>`bx-radio-${WK()}`);resolvedLabel=F(()=>{this.i18n?.version?.();let t=this.label();if(t)return fD(t)?this.i18n?.translate(t.key)??t.key:t});effectiveDisabled=F(()=>this.isDisabled()||!!this.group?.disabled());effectiveName=F(()=>this.group?.groupName()??this.name());resolvedReadonlyDescription=F(()=>XJ(this.readonlyDescription(),this.i18n));radioDescribedBy=F(()=>[this.group?.describedBy(),this.isReadonly()||this.group?.isReadonly()?`${this.inputId()}-readonly`:void 0].filter(Boolean).join(` `)||null);selected=F(()=>(this.group?this.group.value():this.internalValue())===this.value());resolvedSubscriptSizing=F(()=>this.subscriptSizing()??this.formSettingsService.settings().subscriptSizing);readonlyDescription=oe(`Read only`);labelPosition=oe(`after`);subscriptSizing=oe(void 0);value=oe.required();name=oe(``);showTooltip=!1;constructor(){super(),this.radioRegistry.radios.add(this),b(he).onDestroy(()=>this.radioRegistry.radios.delete(this))}sharesGroup(t){let e=this.ngControl?.control;return e&&e===t.ngControl?.control?!0:!!this.name()&&this.name()===t.name()&&this.nativeElement.closest(`form`)===t.nativeElement.closest(`form`)&&e?.parent===t.ngControl?.control?.parent}onSelect(){if(this.effectiveDisabled()||this.isReadonly()||this.group?.isReadonly()){for(let t of this.radioRegistry.radios){if(t!==this&&(this.group?t.group!==this.group:!this.sharesGroup(t)))continue;let e=t.nativeElement.querySelector(`input[type="radio"]`);e&&(e.checked=t.selected())}return}this.group?this.group.select(this.value()):(this.updateValue(this.value()),this.radioRegistry.select(this))}onReadonlyClick(t){(this.isReadonly()||this.group?.isReadonly())&&t.preventDefault()}onControlPointerDown(){(this.isReadonly()||this.group?.isReadonly())&&this.keyboardFocused.set(!1)}onReadonlyKeyDown(t){if(!(this.isReadonly()||this.group?.isReadonly())||![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,` `].includes(t.key)||(t.preventDefault(),t.key===` `))return;let e=t.target,n=(e.name?Array.from(e.ownerDocument.querySelectorAll(`input[type="radio"]`)):[e]).filter(a=>!a.disabled&&a.name===e.name&&a.form===e.form&&(!this.group||a.closest(`[role="radiogroup"]`)===e.closest(`[role="radiogroup"]`))),o=t.key===`ArrowLeft`||t.key===`ArrowUp`?-1:1;n[(n.indexOf(e)+o+n.length)%n.length]?.focus()}onBlur(){this.group?this.group.markTouched():this.markAsTouched()}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-radio`]],inputs:{readonlyDescription:[1,`readonlyDescription`],labelPosition:[1,`labelPosition`],subscriptSizing:[1,`subscriptSizing`],value:[1,`value`],name:[1,`name`]},features:[ht$1],ngContentSelectors:Ld,decls:7,vars:29,consts:[[3,`inline`,`tooltip`,`error`,`loading`,`forId`,`subscriptSizing`],[1,`bx-inline-wrapper`],[`type`,`radio`,1,`bx-visually-hidden`,3,`click`,`keydown`,`change`,`blur`,`required`,`disabled`,`checked`],[`bxSurface`,``,1,`bx-radio-circle`,3,`bxSurfaceEmission`],[1,`bx-radio-inner`],[1,`bx-inline-label`],[1,`bx-visually-hidden`,3,`id`],[1,`bx-inline-required`]],template:function(e,n){e&1&&(nd$1(),pr(0,`bx-form-field`,0)(1,`label`,1)(2,`input`,2),ho$1(`click`,function(a){return n.onReadonlyClick(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`change`,function(){return n.onSelect()})(`blur`,function(){return n.onBlur()}),Fr$1(),pr(3,`div`,3),ed$1(4,`div`,4),Fr$1(),Ql$1(5,Fd,4,2,`span`,5),Fr$1(),Ql$1(6,Vd,2,2,`span`,6),Fr$1()),e&2&&(hr$1(`inline`,!0)(`tooltip`,n.tooltip())(`error`,n.errorMessage)(`loading`,n.loading())(`forId`,n.inputId())(`subscriptSizing`,n.resolvedSubscriptSizing()),Gl$1(),Xt(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly()||!!n.group?.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),Gl$1(),hr$1(`required`,n.required()||!!n.group?.required())(`disabled`,n.effectiveDisabled())(`checked`,n.selected()),br(`id`,n.inputId())(`name`,n.effectiveName()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-describedby`,n.radioDescribedBy()),Gl$1(),Xt(`is-checked`,n.selected())(`is-invalid`,!!n.errorMessage),hr$1(`bxSurfaceEmission`,n.errorMessage?`var(--bx-text-danger)`:`var(--bx-accent)`),Gl$1(2),Jl$1(n.resolvedLabel()?5:-1),Gl$1(),Jl$1(n.isReadonly()||n.group?.isReadonly()?6:-1))},dependencies:[bD,Gk,ge],styles:[`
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
}`],changeDetection:1})};var zd=[[[`bx-error`]],[[`bx-hint`]],[[``,`bxIconStart`,``]]];var Bd=[`bx-error`,`bx-hint`,`[bxIconStart]`];var Hd=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var jd=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Wd(i,t){i&1&&ed$1(0,`bx-loading-spinner`,11),i&2&&hr$1(`size`,16)(`decorative`,!0)}function qd(i,t){i&1&&ed$1(0,`bx-icon`,12)}function $d(i,t){i&1&&sd$1(0,2,null,qd,1,0)}function Ud(i,t){if(i&1&&Ql$1(0,Wd,1,2,`bx-loading-spinner`,11)(1,$d,2,0),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function Gd(i,t){if(i&1){let e=ob$1();pr(0,`button`,13),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clear())}),ed$1(1,`bx-icon`,14),Fr$1()}if(i&2){let e=Br$1();hr$1(`disabled`,e.disabled()||e.isReadonly()),br(`aria-label`,e.resolvedClearLabel())}}function Kd(i,t){if(i&1&&(pr(0,`span`,15),P1(1),Fr$1(),pr(2,`span`,15),P1(3),Fr$1()),i&2){let e=Br$1();Gl$1(),sk(e.resolvedRetainedError()),Gl$1(2),sk(e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel())}}function Zd(i,t){if(i&1){let e=ob$1();pr(0,`button`,16),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.retrySearch())}),ed$1(1,`bx-icon`,17),P1(2),Fr$1()}if(i&2){let e=Br$1();_1(e.retryConfig().buttonClass??``),hr$1(`variant`,e.retryConfig().variant??`text`)(`color`,e.retryConfig().color??`primary`)(`outlined`,e.retryConfig().outlined??!1)(`disabled`,e.disabled()||e.isReadonly())(`loading`,e.isBusy()),br(`aria-label`,e.resolvedRetryAriaLabel()),Gl$1(2),nb$1(``,e.resolvedRetryLabel(),` `)}}var hn=class i extends Pe{i18n=b(PC,{optional:!0});retryError=W(void 0);retrying=F(()=>this.retryError()!==void 0);resolvedClearLabel=F(()=>XJ(this.clearLabel(),this.i18n));resolvedLoadError=F(()=>XJ(this.loadError(),this.i18n));resolvedLoadingLabel=F(()=>XJ(this.loadingLabel(),this.i18n));resolvedLoadingAriaLabel=F(()=>XJ(this.loadingAriaLabel(),this.i18n));resolvedRetryLabel=F(()=>XJ(this.retryLabel(),this.i18n));resolvedRetryAriaLabel=F(()=>XJ(this.retryConfig().ariaLabel,this.i18n)||this.resolvedRetryLabel());resolvedRetainedError=F(()=>XJ(this.retryError()??this.loadError(),this.i18n));isBusy=F(()=>this.loading()||this.pending());showRetry=F(()=>!!this.loadError()||this.retrying());showStatus=F(()=>!!this.resolvedLoadError()||this.isBusy()&&(!!this.resolvedLoadingLabel()||this.showRetry()));searchDescribedBy=F(()=>`${this.describedBy()} ${this.controlId()}-search-status`);isCompact=F(()=>!!this.label()||this.compact());borderConfig=oe(void 0);clearLabel=oe(`Clear search`);autocomplete=oe(`off`);loadError=oe(void 0);loadingLabel=oe(void 0);loadingAriaLabel=oe(`Searching`);retryLabel=oe(`Retry search`);retryConfig=oe({});compact=oe(!1);search=Ok();retry=Ok();composing=!1;constructor(){super(),$e(()=>{this.retrying()&&!this.loading()&&this.retryError.set(void 0)})}clear(){this.disabled()||this.isReadonly()||(this.retryError.set(void 0),this.updateValue(``),this.search.emit(``),this.focus())}retrySearch(){this.disabled()||this.isReadonly()||this.isBusy()||this.retrying()||!this.loadError()||(this.retryError.set(this.loadError()),this.focus(),this.retry.emit(this.internalValue()??``))}onInput(t){if(this.composing||this.disabled()||this.isReadonly())return;let e=t.target.value;this.retryError.set(void 0),this.updateValue(e),this.search.emit(e)}onCompositionStart(){this.composing=!0}onCompositionEnd(t){this.composing=!1,this.onInput(t)}onBlur(){this.markAsTouched()}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-search-input`]],inputs:{borderConfig:[1,`borderConfig`],clearLabel:[1,`clearLabel`],autocomplete:[1,`autocomplete`],loadError:[1,`loadError`],loadingLabel:[1,`loadingLabel`],loadingAriaLabel:[1,`loadingAriaLabel`],retryLabel:[1,`retryLabel`],retryConfig:[1,`retryConfig`],compact:[1,`compact`]},outputs:{search:`search`,retry:`retry`},features:[ht$1],ngContentSelectors:Bd,decls:17,vars:52,consts:[[`searchOverflow`,`bxTruncate`],[3,`control`,`label`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`hideRequiredMarker`,`subscriptSizing`,`forId`],[`bxSurface`,``,`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-search-input-wrapper`,3,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-search-icon-left`],[3,`value`],[`type`,`search`,`bxTruncate`,``,1,`bx-native-search-input`,3,`input`,`blur`,`compositionstart`,`compositionend`,`id`,`placeholder`,`required`,`readOnly`,`disabled`,`value`],[`type`,`button`,`bxFieldAction`,``,1,`bx-search-clear-btn`,3,`disabled`],[1,`bx-search-feedback`],[1,`bx-search-status`],[`role`,`status`,3,`id`],[`bx-button`,``,`type`,`button`,3,`variant`,`color`,`outlined`,`class`,`disabled`,`loading`],[3,`size`,`decorative`],[`name`,`search`,`size`,`16`],[`type`,`button`,`bxFieldAction`,``,1,`bx-search-clear-btn`,3,`click`,`disabled`],[`name`,`x`,`size`,`16`],[`aria-hidden`,`true`,1,`bx-search-status-reserve`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`,`outlined`,`disabled`,`loading`],[`name`,`rotate-cw`,`size`,`16`]],template:function(e,n){if(e&1&&(nd$1(zd),pr(0,`bx-form-field`,1)(1,`div`,2),eA(2,`bxTruncatedText`),pr(3,`span`,3)(4,`bx-visual-transition`,4),Xl$1(5,Ud,2,1,`ng-template`),Fr$1()(),pr(6,`input`,5,0),ho$1(`input`,function(a){return n.onInput(a)})(`blur`,function(){return n.onBlur()})(`compositionstart`,function(){return n.onCompositionStart()})(`compositionend`,function(a){return n.onCompositionEnd(a)}),Fr$1(),Ql$1(8,Gd,2,2,`button`,6),Fr$1(),pr(9,`div`,7)(10,`div`,8),Ql$1(11,Kd,4,2),pr(12,`span`,9),P1(13),Fr$1()(),Ql$1(14,Zd,3,9,`button`,10),Fr$1(),sd$1(15,0,Hd),sd$1(16,1,jd),Fr$1()),e&2){let o=u1(7);hr$1(`control`,n.fieldControl)(`label`,n.label())(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`is-compact`,n.isCompact())(`is-invalid`,n.showError())(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),hr$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,nA(2,48,o.text(),o.truncated(),n.resolvedTooltipOnTruncate())),Gl$1(3),hr$1(`value`,n.isBusy()&&!n.showRetry()),Gl$1(2),hr$1(`id`,n.controlId())(`placeholder`,n.resolvedPlaceholder())(`required`,n.effectiveRequired())(`readOnly`,n.isReadonly())(`disabled`,n.disabled())(`value`,n.internalValue()??``),br(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`autocomplete`,n.autocomplete())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.searchDescribedBy())(`aria-busy`,n.isBusy())(`aria-invalid`,n.showError()),Gl$1(2),Jl$1(n.internalValue()&&!n.isReadonly()?8:-1),Gl$1(),Xt(`has-status`,n.showStatus()),Gl$1(),Xt(`cdk-visually-hidden`,!n.showStatus()),Gl$1(),Jl$1(n.showRetry()?11:-1),Gl$1(),Xt(`bx-search-error`,!n.isBusy()&&!!n.resolvedLoadError()),hr$1(`id`,n.controlId()+`-search-status`),Gl$1(),sk(n.isBusy()?n.resolvedLoadingLabel()||n.resolvedLoadingAriaLabel():n.resolvedLoadError()),Gl$1(),Jl$1(n.showRetry()?14:-1)}},dependencies:[VC,Ve,Fu$1,bD,ge,xD,zt,Ne,At,ft,mn$1],styles:[`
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
}`]})};function Xd(i,t){if(i&1&&(pr(0,`span`,1),P1(1),Fr$1()),i&2){let e=Br$1();Gl$1(),sk(e.errorText())}}function Yd(i,t){if(i&1&&zs$1(0,2),i&2){let e=Br$1();hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.context())}}function Qd(i,t){i&1&&ed$1(0,`bx-icon`,5)}function Jd(i,t){if(i&1){let e=ob$1();pr(0,`button`,4),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.request.emit())}),Ql$1(1,Qd,1,0,`bx-icon`,5),P1(2),Fr$1()}if(i&2){let e=Br$1();_1(e.config().buttonClass??``),hr$1(`variant`,e.config().variant??`text`)(`color`,e.config().color??`primary`)(`outlined`,e.config().outlined??!1)(`disabled`,e.disabled())(`loading`,e.loading()),br(`aria-label`,e.accessibleLabel()),Gl$1(),Jl$1(e.retry()?1:-1),Gl$1(),nb$1(` `,e.text(),` `)}}var Ni=class i{i18n=b(PC,{optional:!0});text=F(()=>{let t=this.config(),e=XJ(t.text??`Load more`,this.i18n),n=t.retryText,o=XJ(n,this.i18n),a=!!n&&(!fD(n)||o!==n.key);return this.loading()?XJ(t.loadingText??`Loading`,this.i18n):this.retry()&&a?o:e});accessibleLabel=F(()=>XJ(this.config().ariaLabel,this.i18n)||this.text());errorText=F(()=>XJ(this.error(),this.i18n));context=F(()=>({$implicit:this.text(),loading:this.loading(),disabled:this.disabled()||this.loading(),request:()=>this.request.emit()}));retry=oe(!1);visible=oe(!1);loading=oe(!1);disabled=oe(!1);error=oe(void 0);config=oe({});buttonTemplate=oe(void 0);request=Ok();static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-load-more-footer`]],hostVars:2,hostBindings:function(e,n){e&2&&(qy(`hidden`,!n.visible()),br(`aria-busy`,n.loading()?`true`:null))},inputs:{retry:[1,`retry`],visible:[1,`visible`],loading:[1,`loading`],disabled:[1,`disabled`],error:[1,`error`],config:[1,`config`],buttonTemplate:[1,`buttonTemplate`]},outputs:{request:`request`},decls:4,vars:4,consts:[[1,`bx-load-more-footer`],[`role`,`status`,1,`bx-load-more-error`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`bx-button`,``,`type`,`button`,3,`variant`,`color`,`outlined`,`class`,`disabled`,`loading`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`,`color`,`outlined`,`disabled`,`loading`],[`name`,`rotate-cw`,`size`,`16`]],template:function(e,n){if(e&1&&(pr(0,`div`,0),Ql$1(1,Xd,2,1,`span`,1),Ql$1(2,Yd,1,2,`ng-container`,2)(3,Jd,3,10,`button`,3),Fr$1()),e&2){let o;_1(n.config().footerClass??``),Gl$1(),Jl$1(n.errorText()?1:-1),Gl$1(),Jl$1((o=n.buttonTemplate())?2:3,o)}},dependencies:[Ne,Ma,xD],styles:[`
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
}`]})};var at=class i{nativeElement=b(ye).nativeElement;viewContainerRef=b(mo$1);ngZone=b(de);destroyRef=b(he);overflowing=W(!1);requested=W(!1);retrying=W(!1);keepVisible=W(!1);actionVisible=F(()=>!this.loadMoreSuppressed()&&(this.loadMoreHasMore()||!!this.loadMoreError()||this.keepVisible()&&this.loadMoreLoading())&&(this.loadMoreConfig().buttonMode===`always`||!this.overflowing()||this.keepVisible()||!!this.loadMoreError()));loadMoreHasMore=oe(!1);loadMoreLoading=oe(!1);loadMoreSuppressed=oe(!1);loadMoreDisabled=oe(!1);loadMoreError=oe(void 0);loadMoreConfig=oe({});loadMoreTemplate=oe(void 0);loadMoreRevision=oe(void 0);loadMore=Ok();footer;wasLoading=!1;previousRevision;constructor(){Kt(()=>this.mount()),Bk(()=>{let t=this.loadMoreLoading(),e=this.loadMoreRevision();(this.wasLoading&&!t||!t&&this.previousRevision!==e)&&this.complete(),this.wasLoading=t,this.previousRevision=e,this.updateFooter()})}complete(){this.requested.set(!1),this.retrying.set(!1),this.keepVisible.set(!1)}request(t=`button`){this.canRequest(t)&&(this.requested.set(!0),this.retrying.set(!!this.loadMoreError()),this.keepVisible.set(t!==`scroll`),this.loadMore.emit({source:this.loadMoreError()?`retry`:t}))}canRequest(t){return!this.loadMoreSuppressed()&&(this.loadMoreHasMore()||!!this.loadMoreError())&&!this.loadMoreDisabled()&&!this.loadMoreLoading()&&!this.requested()&&(t!==`scroll`||!this.loadMoreError())}mount(){this.footer=this.viewContainerRef.createComponent(Ni),this.nativeElement.append(this.footer.location.nativeElement),this.footer.instance.request.subscribe(()=>this.request()),this.ngZone.runOutsideAngular(()=>{let t=nee(this.nativeElement,this.nativeElement,()=>{let e=this.footer?.location.nativeElement?.offsetHeight??0;ree(this.nativeElement,this.nativeElement,e).distance<=(this.loadMoreConfig().threshold??32)&&this.canRequest(`scroll`)&&this.ngZone.run(()=>this.request(`scroll`))},()=>this.measure());this.destroyRef.onDestroy(()=>{t(),this.footer?.destroy()})}),this.measure(),this.updateFooter()}measure(){let t=this.footer?.location.nativeElement?.offsetHeight??0,{overflowing:e}=ree(this.nativeElement,this.nativeElement,t);e!==this.overflowing()&&this.ngZone.run(()=>this.overflowing.set(e))}updateFooter(){if(!this.footer)return;let t=this.actionVisible(),e=this.footer.location.nativeElement;!t&&e.contains(this.nativeElement.ownerDocument.activeElement)&&(this.nativeElement.hasAttribute(`tabindex`)||this.nativeElement.setAttribute(`tabindex`,`-1`),this.nativeElement.focus({preventScroll:!0})),this.footer.setInput(`visible`,t),this.footer.setInput(`loading`,this.loadMoreLoading()),this.footer.setInput(`disabled`,this.loadMoreDisabled()||this.requested()&&!this.loadMoreLoading()),this.footer.setInput(`retry`,!!this.loadMoreError()||this.retrying()),this.footer.setInput(`error`,this.loadMoreError()),this.footer.setInput(`config`,this.loadMoreConfig()),this.footer.setInput(`buttonTemplate`,this.loadMoreTemplate())}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxLoadMore`,``]],inputs:{loadMoreHasMore:[1,`loadMoreHasMore`],loadMoreLoading:[1,`loadMoreLoading`],loadMoreSuppressed:[1,`loadMoreSuppressed`],loadMoreDisabled:[1,`loadMoreDisabled`],loadMoreError:[1,`loadMoreError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],loadMoreRevision:[1,`loadMoreRevision`]},outputs:{loadMore:`loadMore`},exportAs:[`bxLoadMore`]})};var wi=class{constructor(t,e){this.element=t;this.contents=e}element;contents;styles=/* @__PURE__ */ new Map;motion;completion;originalInert=null;originalHidden=null;captured=!1;start(t,e,n){this.restore();let o=this.element.ownerDocument.defaultView?.getComputedStyle(this.element),a=this.element.parentElement,r=a&&this.element.ownerDocument.defaultView?.getComputedStyle(a),m=(a?Array.from(a.children).filter(X=>X!==this.element&&X.getClientRects().length>0):[]).length&&parseFloat(r?.rowGap??`0`)||0,f=this.element.offsetHeight,P=this.element.clientWidth*(t===`right`?.3:-.3),O=parseFloat(o?.paddingBlockStart??`0`)||0,R=parseFloat(o?.paddingBlockEnd??`0`)||0,F=parseFloat(o?.borderBlockStartWidth??`0`)||0,K=parseFloat(o?.borderBlockEndWidth??`0`)||0,te=parseFloat(o?.marginBlockStart??`0`)||0,k=parseFloat(o?.marginBlockEnd??`0`)||0,B=parseFloat(o?.opacity??`1`);this.completion=n,this.originalInert=this.element.getAttribute(`inert`),this.originalHidden=this.element.getAttribute(`aria-hidden`),this.captured=!0,this.element.setAttribute(`inert`,``),this.element.setAttribute(`aria-hidden`,`true`),this.style(this.element,`overflow`,`clip`),this.style(this.element,`box-sizing`,`border-box`),this.style(this.element,`min-block-size`,`0`);for(let X of this.contents)this.style(X,`block-size`,`${X.offsetHeight}px`);if(e){this.finish();return}this.motion=Wn([0],([X],[ve])=>{let ye=Math.max(0,Math.min(1,X/1e3)),le=Math.min(1,ye/.55),Qe=Math.max(0,(ye-.15)/.85),De=1-Qe;this.style(this.element,`opacity`,String(B*(1-le))),this.style(this.element,`block-size`,`${f*De}px`),this.style(this.element,`padding-block-start`,`${O*De}px`),this.style(this.element,`padding-block-end`,`${R*De}px`),this.style(this.element,`border-block-start-width`,`${F*De}px`),this.style(this.element,`border-block-end-width`,`${K*De}px`),this.style(this.element,`margin-block-start`,`${te*De}px`),this.style(this.element,`margin-block-end`,`${k*De-m*Qe}px`);for(let Fn of this.contents)this.style(Fn,`translate`,`${P*le}px 0`);Math.abs(1e3-X)<1&&Math.abs(ve)<10&&this.finish()},xo$1.snappy),this.motion.retarget([1e3])}finish(){let t=this.completion;t&&(this.completion=void 0,this.motion?.destroy(),this.motion=void 0,this.style(this.element,`display`,`none`),t())}restore(){this.completion=void 0,this.motion?.destroy(),this.motion=void 0;for(let[t,e]of this.styles)for(let[n,o]of e)o?t.style.setProperty(n,o):t.style.removeProperty(n);this.styles.clear(),this.captured&&(this.originalInert===null?this.element.removeAttribute(`inert`):this.element.setAttribute(`inert`,this.originalInert),this.originalHidden===null?this.element.removeAttribute(`aria-hidden`):this.element.setAttribute(`aria-hidden`,this.originalHidden)),this.captured=!1}style(t,e,n){let o=this.styles.get(t);o||(o=/* @__PURE__ */ new Map,this.styles.set(t,o)),o.has(e)||o.set(e,t.style.getPropertyValue(e)),Gn(t,{[e]:n})}};var ts={primary:`var(--bx-text-brand)`,accent:`var(--bx-text-accent)`,success:`var(--bx-text-success-readable, var(--bx-text-success))`,danger:`var(--bx-text-danger-readable, var(--bx-text-danger))`,info:`var(--bx-text-info-readable, var(--bx-text-info))`,warn:`var(--bx-text-warn-readable, var(--bx-text-warn))`,grayscale:`var(--bx-text-primary)`};var Ti=80;var Pi=400;var Oi={staggerMs:50,maxStaggerMs:150,hiddenScale:.72,singleHiddenScale:.97,pop:.16,singlePop:.015,strain:.025,singleStrain:.008,velocityWeight:.1,travel:.12};var rt={armThreshold:.65,commitThreshold:.78,destructiveCommitThreshold:.94,resistance:1.25,destructiveResistance:8,destructivePlateau:.15,resistanceEnd:.4,destructiveResistanceEnd:.9};var ec=[`wideProbe`];var tc=[`probe`];var nc=[`pagerProbe`];var ic=[`captionProbe`];var oc=[`fullProbe`];var ac=[`gapProbe`];var rc=[`closeProbe`];var ns=(i,t)=>t.id;function sc(i,t){if(i&1){let e=ob$1();pr(0,`button`,22),ho$1(`pointerdown`,function(o){return o.stopPropagation()})(`click`,function(o){ol$1(e);let a=Br$1();return rl$1(a.openActions(o))}),ed$1(1,`bx-icon`,23),Fr$1()}if(i&2){let e=Br$1();hr$1(`hidden`,e.side()!==null)(`disabled`,e.disabled())(`id`,e.instanceId+`-menu-trigger`)(`bxTooltip`,e.contextMenuDirective().isOpen()?``:e.menuText()),br(`tabindex`,e.origin().getAttribute(`role`)===`gridcell`?-1:null)(`aria-label`,e.menuText())(`aria-expanded`,e.contextMenuDirective().isOpen())}}function lc(i,t){if(i&1){let e=ob$1();pr(0,`span`,28),ho$1(`pointerdown`,function(o){ol$1(e);let a=Br$1().$implicit,r=Br$1();return rl$1(!r.canScroll(a,-1)&&o.preventDefault())}),pr(1,`button`,29),ho$1(`click`,function(o){ol$1(e);let a=Br$1().$implicit,r=Br$1();return o.stopPropagation(),rl$1(r.scrollActions(a,-1))}),ed$1(2,`bx-icon`,30),Fr$1()()}if(i&2){let e=Br$1().$implicit,n=Br$1();hr$1(`inert`,n.fullActionId()!==null),Gl$1(),hr$1(`disabled`,!n.canScroll(e,-1)),br(`tabindex`,n.interactive()?null:-1)(`aria-label`,n.previousText())}}function dc(i,t){if(i&1&&(pr(0,`span`,35,10),eA(2,`bxTruncatedText`),P1(3),Fr$1()),i&2){let e=u1(1),n=Br$1().$implicit,o=Br$1(2);hr$1(`bxTooltip`,rA(2,2,o.actionText(n),e.truncated())),Gl$1(3),sk(o.actionText(n))}}function cc(i,t){if(i&1){let e=ob$1();pr(0,`div`,31)(1,`div`,32)(2,`button`,33),ho$1(`click`,function(o){let a=ol$1(e).$implicit,r=Br$1(2);return rl$1(r.invoke(a,`swipe`,o))}),ed$1(3,`bx-icon`,34),Ql$1(4,dc,4,5,`span`,35),Fr$1(),pr(5,`label`,36,9),eA(7,`bxTruncatedText`),P1(8),Fr$1()()()}if(i&2){let e=t.$implicit,n=u1(6),o=Br$1().$implicit,a=Br$1();Xt(`is-edge`,a.edge(o,e))(`is-unavailable`,a.disabled()||!!e.disabled||a.busy(e)),hr$1(`bxTooltipDwell`,a.tooltipDwell())(`bxTooltip`,a.compact()?a.actionText(e):``)(`inert`,a.fullActionId()!==null&&a.fullActionId()!==e.id),Gl$1(2),hr$1(`id`,a.actionId(o,e))(`color`,e.color??(e.role===`destructive`?`danger`:`primary`))(`disabled`,a.disabled()||!!e.disabled)(`loading`,a.busy(e)),br(`tabindex`,a.interactive()?null:-1)(`role`,a.origin().getAttribute(`role`)===`menuitem`?`menuitem`:null)(`aria-label`,a.failed().includes(e.id)?a.actionText(e):a.text(e.ariaLabel??e.label)),Gl$1(),hr$1(`name`,a.failed().includes(e.id)?e.retryIcon??`rotate-cw`:a.completedAction()?.id===e.id?`check`:e.icon)(`contentTemplate`,!a.failed().includes(e.id)&&a.completedAction()?.id!==e.id?e.iconTemplate:void 0)(`size`,a.iconSize()),Gl$1(),Jl$1(a.fullActionId()===e.id&&a.failed().includes(e.id)?4:-1),Gl$1(),hr$1(`bxTruncate`,!a.compact())(`hidden`,a.compact())(`bxTooltip`,rA(7,23,a.actionText(e),n.truncated()))(`for`,a.actionId(o,e)),Gl$1(3),sk(a.actionText(e))}}function uc(i,t){if(i&1){let e=ob$1();pr(0,`span`,28),ho$1(`pointerdown`,function(o){ol$1(e);let a=Br$1().$implicit,r=Br$1();return rl$1(!r.canScroll(a,1)&&o.preventDefault())}),pr(1,`button`,29),ho$1(`click`,function(o){ol$1(e);let a=Br$1().$implicit,r=Br$1();return o.stopPropagation(),rl$1(r.scrollActions(a,1))}),ed$1(2,`bx-icon`,37),Fr$1()()}if(i&2){let e=Br$1().$implicit,n=Br$1();hr$1(`inert`,n.fullActionId()!==null),Gl$1(),hr$1(`disabled`,!n.canScroll(e,1)),br(`tabindex`,n.interactive()?null:-1)(`aria-label`,n.nextText())}}function pc(i,t){if(i&1){let e=ob$1();pr(0,`div`,24),Ql$1(1,lc,3,4,`span`,25),pr(2,`div`,26,8),ho$1(`scroll`,function(){ol$1(e);let o=Br$1();return rl$1(o.updateScroll())}),Xm$1(4,cc,9,26,`div`,27,ns),Fr$1(),Ql$1(6,uc,3,4,`span`,25),Fr$1()}if(i&2){let e=t.$implicit,n=Br$1();jn(`visibility`,n.side()===e?`visible`:`hidden`)(`--%NS%bx-action-reveal`,n.reveal()+`px`)(`inline-size`,n.laneWidth(e),`px`),Xt(`has-overflow`,n.overflows(e))(`is-stretching`,n.side()===e&&n.stretch()>0)(`can-scroll-before`,n.canScroll(e,-1))(`can-scroll-after`,n.canScroll(e,1))(`bx-swipe-left`,e===`left`)(`bx-swipe-right`,e===`right`),hr$1(`inert`,n.side()!==e),br(`aria-hidden`,n.side()!==e||!n.interactive()?!0:null),Gl$1(),Jl$1(n.overflows(e)?1:-1),Gl$1(),br(`data-side`,e),Gl$1(2),Qm$1(n.actions(e)),Gl$1(2),Jl$1(n.overflows(e)?6:-1)}}function bc(i,t){if(i&1){let e=ob$1();pr(0,`bx-menu-item`,40),ho$1(`action`,function(o){let a=ol$1(e).$implicit,r=Br$1(2);return rl$1(r.invoke(a,`context`,o))}),Fr$1()}if(i&2){let e=t.$implicit,n=Br$1(2);jn(`--%NS%bx-menu-item-color`,n.foreground(e)),hr$1(`label`,n.actionText(e))(`ariaLabel`,n.failed().includes(e.id)?n.actionText(e):e.ariaLabel)(`wrapLabel`,!0)(`icon`,n.failed().includes(e.id)?e.retryIcon??`rotate-cw`:n.completedAction()?.id===e.id?`check`:e.icon)(`iconTemplate`,!n.failed().includes(e.id)&&n.completedAction()?.id!==e.id?e.iconTemplate:void 0)(`danger`,e.role===`destructive`)(`disabled`,n.disabled()||!!e.disabled)(`loading`,n.busy(e))}}function mc(i,t){if(i&1&&(pr(0,`bx-menu`,38),Xm$1(1,bc,1,10,`bx-menu-item`,39,ns),Fr$1()),i&2){let e=Br$1();Gl$1(),Qm$1(e.allActions())}}var Ii=class i{nativeElement=b(ye).nativeElement;i18n=b(PC,{optional:!0});bxA11yService=b(Fo$1);measured=W({left:0,right:0,full:0,column:0});wideProbe=r4.required(`wideProbe`);probe=r4.required(`probe`);pagerProbe=r4.required(`pagerProbe`);captionProbe=r4.required(`captionProbe`);fullProbe=r4.required(`fullProbe`);gapProbe=r4.required(`gapProbe`);closeProbe=r4.required(`closeProbe`);instanceId=WK();iconSize=W(20);scrollRevision=W(0);compact=W(!1);capacity=W(1);allActions=F(()=>[...this.left(),...this.right()]);previousText=F(()=>this.text(this.previousLabel()));nextText=F(()=>this.text(this.nextLabel()));menuText=F(()=>this.text(this.menuLabel()??``));groups=F(()=>[`left`,`right`]);contextMenuDirective=r4.required(er);left=oe([]);right=oe([]);side=oe(null);reveal=oe(0);stretch=oe(0);armed=oe(!1);armThreshold=oe(.65);commitThreshold=oe(.78);readyLabel=oe(`Release to activate`);interactive=oe(!1);pending=oe([]);failed=oe([]);fullActionId=oe(null);retryLabel=oe(`Retry`);loadingLabel=oe(`Working`);completedAction=oe(null);completedLabel=oe(`Done`);disabled=oe(!1);previousLabel=oe(`Previous actions`);nextLabel=oe(`Next actions`);menuLabel=oe(void 0);tooltipDwell=oe(Pi);origin=oe.required();selected=Ok();layoutChange=Ok();pagingMotion;pagingLane;pagingTarget=0;measuredColumn=0;stretchMotion;stretchIntent=0;entranceMotions=[];entranceTimers=[];entranceStarted=/* @__PURE__ */ new Set;entranceSettled=/* @__PURE__ */ new Set;entranceSide=null;entranceSignature=``;entranceNodes=[];constructor(){Bk(()=>{let t=this.side(),e=this.bxA11yService.isReducedMotion(),n=JSON.stringify(t?this.actions(t).map(o=>o.id):[]);t?((this.entranceSide!==t||this.entranceSignature!==n)&&this.startEntrance(t,n),this.reveal(),this.advanceEntrance(t,e)):this.resetEntrance()}),Bk(()=>{let t=this.side(),e=this.stretch();this.failed(),this.fullActionId();let n=this.bxA11yService.isReducedMotion(),o=t?this.measured().full-this.measured()[t]:0,a=o>0?Math.max(0,Math.min(1,e/o)):0,r=Math.max(0,Math.min(1,(a-this.armThreshold())/Math.max(.01,this.commitThreshold()-this.armThreshold())));if(this.stretchMotion??=Wn([0],([u])=>this.paintStretchIntent(u),xo$1.snappy),this.stretchMotion.retarget([r],n),this.paintStretchIntent(this.stretchIntent),t&&e>0){let u=this.nativeElement.querySelector(`[data-side="${t}"]`);this.stopPaging(),u&&(u.scrollLeft=t===`left`?u.scrollWidth-u.clientWidth:0)}}),Bk(()=>{let t=this.bxA11yService.isReducedMotion();this.side()===null?this.stopPaging():t&&this.pagingMotion?.retarget([this.pagingTarget],!0)}),Bk(t=>{let e=new AbortController,n=o=>{o.target instanceof Node&&this.pagingLane?.contains(o.target)&&this.stopPaging()};for(let o of[`pointerdown`,`wheel`,`focusin`])this.nativeElement.addEventListener(o,n,{signal:e.signal,capture:!0,passive:!0});t(()=>e.abort())}),b(he).onDestroy(()=>{this.stopPaging(),this.resetEntrance(),this.stretchMotion?.destroy()}),Bk(t=>{this.left(),this.right(),this.previousText(),this.nextText(),this.i18n?.version?.();let e=()=>this.measure(),n=new ResizeObserver(e);n.observe(this.nativeElement),n.observe(this.probe().nativeElement),n.observe(this.captionProbe().nativeElement),n.observe(this.gapProbe().nativeElement),n.observe(this.pagerProbe().nativeElement),n.observe(this.fullProbe().nativeElement),n.observe(this.closeProbe().nativeElement),e(),t(()=>n.disconnect())})}openContext(t){this.contextMenuDirective().openFrom(this.origin(),t)}closeContext(t=!1){this.contextMenuDirective().close(t)}isEntranceComplete(t){if(this.entranceSide!==t||this.reveal()<this.measured()[t]-.5)return!1;let n=this.nativeElement.querySelector(`[data-side="${t}"]`)?.getBoundingClientRect();if(!n)return!1;let o=this.entranceNodes.filter(a=>{let r=a.parentElement?.getBoundingClientRect();return r&&Math.min(r.right,n.right)-Math.max(r.left,n.left)>1});return o.length>0&&o.every(a=>this.entranceSettled.has(a))}canFullSwipe(t){let e=this.nativeElement.querySelector(`[data-side="${t}"]`),n=e?.querySelectorAll(`.bx-swipe-action`),o=t===`left`?n?.[n.length-1]:n?.[0];if(!e||!o||this.measured().full<=this.measured()[t]+this.measured().column*.4)return!1;let a=e.getBoundingClientRect(),r=o.getBoundingClientRect();return r.left>=a.left-1&&r.right<=a.right+1}text(t){return this.i18n?.version?.(),XJ(t,this.i18n)}openActions(t){t.currentTarget instanceof HTMLElement&&this.contextMenuDirective().openFrom(t.currentTarget,t)}actions(t){return t===`left`?this.left():this.right()}laneWidth(t){return this.measured()[t]+(this.side()===t?this.stretch():0)}edge(t,e){let n=this.actions(t);return e.id===(t===`left`?n[n.length-1]?.id:n[0]?.id)}overflows(t){return this.actions(t).length>this.capacity()}actionId(t,e){return`${this.instanceId}-${t}-${encodeURIComponent(e.id)}`}updateScroll(){this.scrollRevision.update(t=>t+1)}canScroll(t,e){this.scrollRevision();let n=this.nativeElement.querySelector(`[data-side="${t}"]`);return!!n&&(e<0?n.scrollLeft>1:n.scrollLeft+n.clientWidth<n.scrollWidth-1)}scrollActions(t,e){let n=this.nativeElement.querySelector(`[data-side="${t}"]`);if(!n)return;this.pagingLane!==n&&(this.stopPaging(),this.pagingLane=n,this.pagingTarget=n.scrollLeft);let o=this.probe().nativeElement.getBoundingClientRect().width,a=Math.max(1,Math.floor(n.clientWidth/Math.max(1,o))),r=n.getBoundingClientRect().left+n.clientLeft,u=parseFloat(n.ownerDocument.defaultView?.getComputedStyle(n).scrollPaddingLeft??`0`)||0,m=n.scrollWidth-n.clientWidth,f=[...new Set(Array.from(n.querySelectorAll(`.bx-swipe-action`)).map(O=>Math.max(0,Math.min(m,O.getBoundingClientRect().left-r+n.scrollLeft-u))))];if(!f.length)return;let P=f.reduce((O,R,F)=>Math.abs(R-this.pagingTarget)<Math.abs(f[O]-this.pagingTarget)?F:O,0);this.pagingTarget=f[Math.max(0,Math.min(f.length-1,P+e*a))],n.classList.add(`is-paging`),this.pagingMotion??=Wn([n.scrollLeft],([O],[R])=>{n.scrollLeft=Math.max(0,Math.min(n.scrollWidth-n.clientWidth,O)),this.updateScroll(),Math.abs(O-this.pagingTarget)<.1&&Math.abs(R)<.1&&n.classList.remove(`is-paging`)},xo$1.snappy),this.pagingMotion.retarget([this.pagingTarget],this.bxA11yService.isReducedMotion())}busy(t){return!!t.loading||this.pending().includes(t.id)}foreground(t){return ts[t.color??(t.role===`destructive`?`danger`:`primary`)]}invoke(t,e,n){n.stopPropagation(),!(this.disabled()||t.disabled||this.busy(t))&&this.selected.emit({action:t,source:e,event:n})}actionText(t){return this.failed().includes(t.id)?t.retryLabel?this.text(t.retryLabel):`${this.text(this.retryLabel())} ${this.text(t.label)}`:this.text(t.label)}statusText(){let t=this.completedAction();if(t)return`${this.text(t.label)}: ${this.text(this.completedLabel())}`;let e=this.allActions().find(n=>n.id===this.fullActionId());return e&&this.busy(e)?`${this.text(e.label)}: ${this.text(this.loadingLabel())}`:e&&this.failed().includes(e.id)?this.actionText(e):this.armed()?this.text(this.readyLabel()):``}paintStretchIntent(t){this.stretchIntent=Math.max(0,Math.min(1,t));let e=this.side();for(let n of this.groups()){let o=this.nativeElement.querySelector(`[data-side="${n}"]`),a=Array.from(o?.querySelectorAll(`.bx-swipe-action`)??[]),r=n===`left`?a[a.length-1]:a[0],u=n===e?this.stretch():0,m=this.measured().full-this.measured()[n],f=u>0&&m>0?Math.max(0,Math.min(1,u/m)):0;for(let P of a){let O=P===r,R=P.querySelector(`[data-bx-swipe-glyph]`),F=P.querySelector(`.bx-swipe-action-label`),K=P.querySelector(`button`);if(P.style.setProperty(`--bx-swipe-stretch-extra`,`${O?u:0}px`),P.style.opacity=O?`1`:String(1-f),R){let te=P.querySelector(`.bx-swipe-retry-label`),k=O&&u>0&&K&&!te?Math.max(0,(K.clientWidth-R.clientWidth)/2-this.iconSize()):0,B=K?.querySelector(`.bx-btn-content-wrapper`);B&&(B.style.translate=`${k*this.stretchIntent*(n===`left`?-1:1)}px 0`)}F&&(F.style.opacity=O&&u>0?String(1-this.stretchIntent):``)}}}startEntrance(t,e){this.resetEntrance();let n=Array.from(this.nativeElement.querySelectorAll(`[data-side="${t}"] .bx-swipe-action-visual`)),o=this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeElement).direction===`rtl`;this.entranceNodes=o?n.reverse():n,this.entranceSide=t,this.entranceSignature=e,this.entranceMotions=this.entranceNodes.map((a,r)=>{let u=Wn([0],([m],[f])=>{if((m!==1e3||f!==0)&&Math.abs(m-1e3)<2&&Math.abs(f)<20){this.entranceMotions[r]?.retarget([1e3],!0);return}this.paintEntrance(a,m/1e3,f/1e3,o)},xo$1.elastic);return u.track([0]),u})}advanceEntrance(t,e){let n=this.nativeElement.ownerDocument.defaultView,o=this.nativeElement.getBoundingClientRect(),a=t===`right`?o.left+this.reveal():o.right-this.reveal();this.entranceNodes.forEach((r,u)=>{if(e){this.entranceStarted.add(u),this.entranceMotions[u].retarget([1e3],!0);return}if(this.entranceStarted.has(u)||!n)return;let m=r.parentElement?.getBoundingClientRect();m&&(t===`right`?a>m.left+m.width*.2:a<m.right-m.width*.2)&&(this.entranceStarted.add(u),this.entranceTimers.push(n.setTimeout(()=>this.entranceMotions[u]?.retarget([1e3],this.bxA11yService.isReducedMotion()),Math.min(Oi.maxStaggerMs,u*Oi.staggerMs))))})}paintEntrance(t,e,n,o){e===1&&n===0?this.entranceSettled.add(t):this.entranceSettled.delete(t);let a=this.bxA11yService.isReducedMotion(),r=this.entranceNodes.length===1,u=Oi,m=Math.max(0,Math.min(1,e)),f=r?u.singleHiddenScale:u.hiddenScale,P=r?u.singlePop:u.pop,O=a?1:f+(1-f)*Math.max(0,Math.min(1.15,e))+P*Math.sin(Math.PI*m),F=1+(a?0:(r?u.singleStrain:u.strain)*Math.max(-1,Math.min(1,n*u.velocityWeight))),K=a?0:(o?1:-1)*t.clientWidth*u.travel*(1-m);Gn(t,{opacity:`1`,transform:`translate3d(${K}px, 0, 0) scale(${O*F}, ${O/F})`},!0);for(let te of t.querySelectorAll(`[data-bx-swipe-glyph], .bx-swipe-action-label`))Gn(te,{transform:`scale(${1/F}, ${F})`})}resetEntrance(){for(let t of this.entranceTimers)this.nativeElement.ownerDocument.defaultView?.clearTimeout(t);for(let t of this.entranceMotions)t.destroy();this.entranceTimers=[],this.entranceMotions=[],this.entranceStarted.clear(),this.entranceSettled.clear();for(let t of this.entranceNodes){Gn(t,{opacity:`1`,transform:`none`},!0);for(let e of t.querySelectorAll(`[data-bx-swipe-glyph], .bx-swipe-action-label`))Gn(e,{transform:`none`})}this.entranceNodes=[],this.entranceSide=null,this.entranceSignature=``}stopPaging(){this.pagingMotion?.destroy(),this.pagingMotion=void 0,this.pagingLane?.classList.remove(`is-paging`),this.pagingLane=void 0}measure(){let t=this.probe().nativeElement,e=this.captionProbe().nativeElement.getBoundingClientRect().height,n=this.nativeElement.querySelector(`.bx-swipe-action`),o=n?parseFloat(this.nativeElement.ownerDocument.defaultView?.getComputedStyle(n).rowGap??`0`):0,a=t.getBoundingClientRect().height,r=this.nativeElement.clientHeight<a+e+o,u=Math.max(0,Math.min(a,this.nativeElement.clientHeight-(r?o:e+o))),m=`${u}px`;this.nativeElement.style.getPropertyValue(`--bx-swipe-capsule-height`)!==m&&this.nativeElement.style.setProperty(`--bx-swipe-capsule-height`,m),this.iconSize.set(Math.max(12,Math.min(20,Math.floor(u*.65))));let f=this.gapProbe().nativeElement.getBoundingClientRect().width,P=this.closeProbe().nativeElement.getBoundingClientRect().width,O=Math.max(0,this.nativeElement.clientWidth-P),R=Math.max(0,this.nativeElement.clientWidth-Math.min(P,a)),F=this.wideProbe().nativeElement.getBoundingClientRect().width,K=Math.max(this.left().length,this.right().length)*F+f>R,te=r||K;this.compact()!==te&&this.compact.set(te);let k=K?`1`:`2.5`;this.nativeElement.style.getPropertyValue(`--bx-swipe-capsule-ratio`)!==k&&this.nativeElement.style.setProperty(`--bx-swipe-capsule-ratio`,k);let B=t.getBoundingClientRect().width,X=K?Math.max(1,Math.floor((O-f)/Math.max(1,B))):Math.max(1,this.left().length,this.right().length),ve=this.pagerProbe().nativeElement.getBoundingClientRect().width,ye=Qe=>{if(!Qe)return 0;let De=Qe*B+f;return K?De<=O?De:R<B+ve+f?0:Math.min(R,Math.max(O,B+ve+f)):Math.min(De,R)},le={left:ye(this.left().length),right:ye(this.right().length),full:this.fullProbe().nativeElement.getBoundingClientRect().width,column:B};X!==this.capacity()&&this.capacity.set(X),(le.left!==this.measured().left||le.right!==this.measured().right||le.full!==this.measured().full||B!==this.measuredColumn)&&(this.stopPaging(),this.measuredColumn=B,this.measured.set(le)),this.layoutChange.emit(le)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-swipe-action-panel`]],viewQuery:function(e,n){e&1&&Wy(n.wideProbe,ec,5)(n.probe,tc,5)(n.pagerProbe,nc,5)(n.captionProbe,ic,5)(n.fullProbe,oc,5)(n.gapProbe,ac,5)(n.closeProbe,rc,5)(n.contextMenuDirective,er,5),e&2&&rb$1(8)},inputs:{left:[1,`left`],right:[1,`right`],side:[1,`side`],reveal:[1,`reveal`],stretch:[1,`stretch`],armed:[1,`armed`],armThreshold:[1,`armThreshold`],commitThreshold:[1,`commitThreshold`],readyLabel:[1,`readyLabel`],interactive:[1,`interactive`],pending:[1,`pending`],failed:[1,`failed`],fullActionId:[1,`fullActionId`],retryLabel:[1,`retryLabel`],loadingLabel:[1,`loadingLabel`],completedAction:[1,`completedAction`],completedLabel:[1,`completedLabel`],disabled:[1,`disabled`],previousLabel:[1,`previousLabel`],nextLabel:[1,`nextLabel`],menuLabel:[1,`menuLabel`],tooltipDwell:[1,`tooltipDwell`],origin:[1,`origin`]},outputs:{selected:`selected`,layoutChange:`layoutChange`},decls:23,vars:4,consts:[[`pagerProbe`,``],[`captionProbe`,``],[`fullProbe`,``],[`gapProbe`,``],[`wideProbe`,``],[`probe`,``],[`closeProbe`,``],[`contextTemplate`,``],[`lane`,``],[`caption`,`bxTruncate`],[`retryCaption`,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-swipe-pager-probe`],[`aria-hidden`,`true`,1,`bx-swipe-caption-probe`],[`aria-hidden`,`true`,1,`bx-swipe-full-probe`],[`aria-hidden`,`true`,1,`bx-swipe-gap-probe`],[`aria-hidden`,`true`,1,`bx-swipe-wide-probe`],[`aria-hidden`,`true`,1,`bx-swipe-probe`],[`aria-hidden`,`true`,1,`bx-swipe-close-probe`],[3,`bxContextMenu`,`bxContextMenuLongPress`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`menu`,`data-bx-selection-exclude`,``,`bxTooltipTouch`,`none`,1,`bx-swipe-menu-trigger`,3,`hidden`,`disabled`,`id`,`bxTooltip`],[1,`bx-swipe-action-region`,3,`has-overflow`,`is-stretching`,`can-scroll-before`,`can-scroll-after`,`bx-swipe-left`,`bx-swipe-right`,`visibility`,`--%NS%bx-action-reveal`,`inline-size`,`inert`],[`role`,`status`,1,`bx-swipe-status`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,`aria-haspopup`,`menu`,`data-bx-selection-exclude`,``,`bxTooltipTouch`,`none`,1,`bx-swipe-menu-trigger`,3,`pointerdown`,`click`,`hidden`,`disabled`,`id`,`bxTooltip`],[`name`,`ellipsis`,`size`,`16`],[1,`bx-swipe-action-region`,3,`inert`],[1,`bx-swipe-page-slot`,3,`inert`],[`role`,`group`,1,`bx-swipe-lane`,3,`scroll`],[`bxTooltipTouch`,`none`,1,`bx-swipe-action`,3,`bxTooltipDwell`,`bxTooltip`,`is-edge`,`inert`,`is-unavailable`],[1,`bx-swipe-page-slot`,3,`pointerdown`,`inert`],[`bx-button`,``,`type`,`button`,`variant`,`icon`,`color`,`grayscale`,1,`bx-swipe-page`,3,`click`,`disabled`],[`name`,`chevron-left`,`size`,`16`],[`bxTooltipTouch`,`none`,1,`bx-swipe-action`,3,`bxTooltipDwell`,`bxTooltip`,`inert`],[1,`bx-swipe-action-visual`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`shape`,`capsule`,`data-bx-selection-exclude`,``,3,`click`,`id`,`color`,`disabled`,`loading`],[`data-bx-swipe-glyph`,``,3,`name`,`contentTemplate`,`size`],[`bxTooltipTouch`,`none`,`bxTruncate`,``,1,`bx-swipe-retry-label`,3,`bxTooltip`],[`dir`,`auto`,`bxTooltipTouch`,`none`,1,`bx-swipe-action-label`,3,`bxTruncate`,`hidden`,`bxTooltip`,`for`],[`name`,`chevron-right`,`size`,`16`],[1,`bx-swipe-context-actions`],[3,`label`,`ariaLabel`,`wrapLabel`,`icon`,`iconTemplate`,`danger`,`disabled`,`loading`,`--%NS%bx-menu-item-color`],[3,`action`,`label`,`ariaLabel`,`wrapLabel`,`icon`,`iconTemplate`,`danger`,`disabled`,`loading`]],template:function(e,n){if(e&1&&(ed$1(0,`span`,11,0),pr(2,`span`,12,1),P1(4,`M`),Fr$1(),ed$1(5,`span`,13,2)(7,`span`,14,3)(9,`span`,15,4)(11,`span`,16,5)(13,`span`,17,6),pr(15,`div`,18),Ql$1(16,sc,2,7,`button`,19),Xm$1(17,pc,7,23,`div`,20,r1),Fr$1(),Xl$1(19,mc,3,0,`ng-template`,null,7,sA),pr(21,`span`,21),P1(22),Fr$1()),e&2){let o=u1(20);Gl$1(15),hr$1(`bxContextMenu`,o)(`bxContextMenuLongPress`,!1),Gl$1(),Jl$1(n.menuText()?16:-1),Gl$1(),Qm$1(n.groups()),Gl$1(5),sk(n.statusText())}},dependencies:[Ne,xD,ir,nr,er,At,ft,mn$1],styles:[`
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
  scrollbar-width: none;
  overscroll-behavior-inline: contain;
  scroll-padding-inline: var(--%NS%bx-swipe-overflow-fade, var(--%NS%bx-space-3, 0.75rem));
}
.bx-swipe-lane[_ngcontent-%COMP%]::-webkit-scrollbar {
  display: none;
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
}`]})};function Go(i,t,e,n=0,o=.4){let a=Math.max(0,Math.min(.35,n)),r=Math.max(0,t*Math.max(a+.01,Math.min(1,o)));if(r===0)return i;let u=a*t,m=Math.min(i,u),f=r-u,O=Math.max(0,Math.min(i-u,f))/f;return i+(e-1)*(m+f*(O-O*O+O*O*O/3))}function is(i,t,e,n=0,o=.4){let a=0,r=i;for(let u=0;u<28;u++){let m=(a+r)/2;Go(m,t,e,n,o)<i?a=m:r=m}return(a+r)/2}function Ko(i,t,e){return 1+(i-1)*(t>0?Math.min(1,Math.max(0,e)/t):1)}var ki=class i{owner;dismiss;activate(t,e){this.owner!==t&&this.dismiss?.(),this.owner=t,this.dismiss=e}release(t){this.owner===t&&(this.owner=void 0,this.dismiss=void 0)}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};var Tt=class i{nativeElement=b(ye).nativeElement;viewContainerRef=b(mo$1);destroyRef=b(he);bxA11yService=b(Fo$1);menuItem=b(nr,{self:!0,optional:!0});contextMenuDirective=b(er,{optional:!0,self:!0});swipeActionsService=b(ki);phase=W(`closed`);pending=W([]);working=W([]);completed=W(null);failed=W([]);fullOperation=W(null);originalStyles=/* @__PURE__ */ new Map;swipeState=this.phase.asReadonly();swipeContent=oe(void 0);swipeDisabled=oe(!1);swipeLoading=oe(!1);leftSwipeActions=oe([]);rightSwipeActions=oe([]);swipeMenuLabel=oe(void 0);swipePreviousLabel=oe(`Previous actions`);swipeNextLabel=oe(`Next actions`);swipeTooltipDwell=oe(Pi);swipeFullAction=oe(!0);swipeCompletion=oe(`collapse`);swipeDismissFocus=oe(void 0);swipeRetryLabel=oe(`Retry`);swipeLoadingLabel=oe(`Working`);swipeCompletedLabel=oe(`Done`);swipeDismissed=Ok();swipeAction=Ok();swipeActionError=Ok();dismissal;panel;row;originalRowActive=null;movable;motion;listeners;gestureListeners;visibilityObserver;gesture;wheelGesture;completeAfterWheel;wheelTimer;layout={left:0,right:0,full:0,column:0};stretchSide=null;stretchPermitted=!1;position=0;destination=0;motionSide=null;settleMinimum=0;settleMaximum=0;suppressClick=!1;commandRevision=0;leftConfiguration;rightConfiguration;constructor(){Bk(()=>{let t=this.leftSwipeActions(),e=this.rightSwipeActions(),n=this.swipeDisabled()||this.swipeLoading()||!!this.menuItem?.disabled()||!!this.menuItem?.loading(),o=this.bxA11yService.isReducedMotion(),a=this.swipePreviousLabel(),r=this.swipeNextLabel(),u=this.swipeMenuLabel(),m=this.swipeTooltipDwell(),f=this.working(),P=this.completed(),O=this.swipeCompletedLabel(),R=this.failed(),F=this.fullOperation(),K=this.swipeRetryLabel(),te=this.swipeLoadingLabel(),k=this.swipeContent(),B=this.fullOptions();fe(()=>{let X=t!==this.leftConfiguration||e!==this.rightConfiguration;if(this.leftConfiguration=t,this.rightConfiguration=e,!t.length&&!e.length){this.teardown();return}k&&this.movable&&k!==this.movable&&this.teardown(),this.mount(),this.panel?.setInput(`left`,t),this.panel?.setInput(`right`,e),this.panel?.setInput(`disabled`,n),this.panel?.setInput(`previousLabel`,a),this.panel?.setInput(`nextLabel`,r),this.panel?.setInput(`menuLabel`,u),this.panel?.setInput(`tooltipDwell`,m),this.panel?.setInput(`pending`,f),this.panel?.setInput(`completedAction`,P),this.panel?.setInput(`completedLabel`,O),this.panel?.setInput(`failed`,R),this.panel?.setInput(`fullActionId`,F?.id??null),this.panel?.setInput(`retryLabel`,K),this.panel?.setInput(`loadingLabel`,te),this.panel?.setInput(`readyLabel`,B.readyLabel),this.panel?.setInput(`armThreshold`,B.armThreshold),this.panel?.setInput(`commitThreshold`,B.commitThreshold),!B.enabled&&(this.gesture||this.wheelGesture)&&(this.cancelGesture(),this.cancelWheel()),n&&(this.closeSwipeActions(),this.panel?.instance.closeContext()),X&&!this.wheelGesture?.committed&&!this.fullOperation()&&(this.cancelGesture(),this.cancelWheel()),o&&this.dismissal?.finish(),o&&!this.gesture&&!this.wheelGesture&&this.motion?.retarget([this.destination],!0),this.panel?.changeDetectorRef.detectChanges()})}),this.destroyRef.onDestroy(()=>this.teardown())}closeSwipeActions(){if(!(this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`)){if(this.fullOperation.set(null),!this.motion){this.phase.set(`closed`);return}this.cancelGesture(),this.cancelWheel(),this.settle(0)}}restoreSwipeRow(){this.phase()===`dismissed`&&(this.dismissal?.restore(),this.fullOperation.set(null),this.stretchSide=null,this.position=0,this.destination=0,this.motionSide=null,this.phase.set(`closed`),this.motion?.track([0],[0]),this.panel?.setInput(`interactive`,!1))}mount(){if(this.panel)return;let t=this.swipeContent()??this.nativeElement.querySelector(`[bxSwipeContent]`)??this.nativeElement.querySelector(`.bx-menu-item-btn`),e=this.menuItem?this.nativeElement.querySelector(`.bx-menu-item-btn`):t?.closest(`button,a[href],[tabindex]`)??t,n=this.nativeElement.ownerDocument.defaultView;if(!e||!t||!n||e===this.nativeElement||t===this.nativeElement||!this.nativeElement.contains(t))return;this.row=e,this.originalRowActive=e.getAttribute(`data-bx-swipe-active`),this.movable=t,this.style(this.nativeElement,`position`,`relative`),this.style(this.nativeElement,`overflow`,`clip`),this.style(this.nativeElement,`overscroll-behavior-x`,`contain`),this.style(this.nativeElement,`touch-action`,`pan-y pinch-zoom`),this.style(e,`touch-action`,`pan-y pinch-zoom`),this.style(e,`position`,`relative`),this.style(t,`position`,`relative`);let o=this.viewContainerRef.createComponent(Ii);this.panel=o,o.setInput(`origin`,this.focusOrigin()),e.getAttribute(`role`)===`gridcell`&&o.location.nativeElement.setAttribute(`role`,`gridcell`),this.nativeElement.append(o.location.nativeElement),this.dismissal=new wi(this.nativeElement,[e,o.location.nativeElement]),o.instance.selected.subscribe(u=>this.invoke(u)),o.instance.layoutChange.subscribe(u=>this.updateLayout(u)),this.motion=Wn([0],([u],[m])=>{this.motionSide===null&&this.destination!==0&&u*this.destination>=0&&(this.motionSide=this.destination<0?`left`:`right`);let f=this.phase()===`settling`?Math.max(this.settleMinimum,Math.min(this.settleMaximum,u)):u;this.position=this.clampPosition(f,this.motionSide),Gn(e,{transform:`translate3d(${this.position}px, 0, 0)`},!0),this.paint(),this.phase()===`settling`&&Math.abs(u-this.destination)<.1&&Math.abs(m)<.1&&(this.phase.set(this.destination===0?`closed`:this.destination<0?`left`:`right`),this.destination===0&&(this.motionSide=null),this.stretchSide=null,this.panel?.setInput(`stretch`,0),this.panel?.setInput(`armed`,!1))},xo$1.smooth),this.style(e,`transform`,`translate3d(0, 0, 0)`),this.listeners=new AbortController;let a={signal:this.listeners.signal},r$4=this.nativeElement.ownerDocument;this.nativeElement.addEventListener(`wheel`,u=>this.onWheel(u),s(r({},a),{passive:!1,capture:!0})),this.nativeElement.addEventListener(`pointerdown`,u=>this.onDown(u),a),e.addEventListener(`lostpointercapture`,u=>{u.target===e&&u.pointerId===this.gesture?.pointerId&&!e.hasPointerCapture(u.pointerId)&&this.cancelGesture()},a),this.nativeElement.addEventListener(`click`,u=>{if(this.suppressClick||this.destination!==0&&this.row?.contains(u.target)||this.gesture?.claimed){u.preventDefault(),u.stopImmediatePropagation();let m=this.suppressClick;this.suppressClick=!1,m||this.closeSwipeActions()}},s(r({},a),{capture:!0})),this.nativeElement.addEventListener(`contextmenu`,u=>{!this.contextMenuDirective&&!u.defaultPrevented&&this.openContext(u)},a),this.nativeElement.addEventListener(`keydown`,u=>{!this.contextMenuDirective&&(u.key===`ContextMenu`||u.shiftKey&&u.key===`F10`)&&(u.preventDefault(),u.stopPropagation(),this.openContext(u))},a),r$4.addEventListener(`keydown`,u=>{u.key===`Escape`&&(this.gesture||this.wheelGesture||this.destination!==0)&&(u.preventDefault(),u.stopImmediatePropagation(),this.closeSwipeActions())},s(r({},a),{capture:!0})),r$4.addEventListener(`pointerdown`,u=>{this.nativeElement.contains(u.target)||this.closeSwipeActions()},s(r({},a),{capture:!0,passive:!0})),r$4.addEventListener(`focusin`,u=>{this.nativeElement.contains(u.target)||this.closeSwipeActions()},a),r$4.addEventListener(`visibilitychange`,()=>{r$4.hidden&&(this.closeSwipeActions(),this.panel?.instance.closeContext())},a),n.addEventListener(`blur`,()=>this.closeSwipeActions(),a),this.visibilityObserver=new MutationObserver(()=>{this.nativeElement.closest(`[inert], [hidden], [aria-hidden="true"]`)&&(this.closeSwipeActions(),this.panel?.instance.closeContext())});for(let u=this.nativeElement.parentElement;u;u=u.parentElement)this.visibilityObserver.observe(u,{attributes:!0,attributeFilter:[`inert`,`hidden`,`aria-hidden`]})}onWheel(t){if(!this.nativeElement.contains(t.target))return;if(this.wheelGesture?.committed){if(t.ctrlKey||Math.abs(t.deltaY)>Math.abs(t.deltaX)){this.finishWheel(!1);return}if(t.deltaX===0)return;t.preventDefault(),t.stopPropagation();let f=this.nativeElement.ownerDocument.defaultView;f?.clearTimeout(this.wheelTimer),this.wheelTimer=f?.setTimeout(()=>this.finishWheel(!1),Ti);return}if(t.ctrlKey){this.cancelWheel();return}if(this.operationBlocksGesture()||this.gesture||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||t.deltaX===0&&t.deltaY===0)return;if(Math.abs(t.deltaX)<=Math.abs(t.deltaY)){this.wheelGesture&&this.finishWheel(!1);return}let e=t.deltaMode===WheelEvent.DOM_DELTA_LINE?parseFloat(this.nativeElement.ownerDocument.defaultView?.getComputedStyle(this.row??this.nativeElement).lineHeight??`16`)||16:t.deltaMode===WheelEvent.DOM_DELTA_PAGE?this.nativeElement.clientWidth:1,n=-t.deltaX*e;if(!this.wheelGesture&&(n<0&&this.layout.left===0&&this.position<=0||n>0&&this.layout.right===0&&this.position>=0))return;t.preventDefault(),t.stopPropagation();let o=this.nativeElement.ownerDocument.defaultView;if(!o)return;if(this.wheelGesture?.collapsed){let f=this.wheelGesture.lastDelta;if(!(Math.sign(n)!==Math.sign(f)||Math.abs(n)>Math.abs(f)+Math.max(1,Math.abs(f)*.25))){this.wheelGesture.lastDelta=n,o.clearTimeout(this.wheelTimer),this.wheelTimer=o.setTimeout(()=>this.finishWheel(!1),Ti);return}this.wheelGesture=void 0,o.clearTimeout(this.wheelTimer),this.wheelTimer=void 0}if(!this.wheelGesture){this.completed.set(null),this.swipeActionsService.activate(this,()=>this.closeSwipeActions());let f=this.initialSide(n);this.stretchPermitted=this.canBeginStretch(f),this.wheelGesture={destination:this.destination,lastDelta:n,collapsed:!1,committed:!1,stretchIntent:this.stretchPermitted,revealDeltaPeak:Math.abs(n),continuationDelta:null,velocity:new wh(this.position,t.timeStamp),side:f,position:this.position,rawPosition:this.rawPosition(this.position,f),start:this.position,event:t},this.motionSide=this.destination===0&&(this.position<0?`left`:`right`)!==f?null:f,this.motion?.track([this.position]),this.phase.set(`dragging`),this.panel?.setInput(`interactive`,!1)}let a=this.canBeginStretch(this.wheelGesture.side);this.updateWheelStretchIntent(this.wheelGesture,n,a),this.stretchPermitted=a&&this.wheelGesture.stretchIntent,this.wheelGesture.lastDelta=n,this.prepareStretch(this.wheelGesture.side);let r=this.clampGesturePosition(this.visualPosition(this.wheelGesture.rawPosition+n,this.wheelGesture.side),this.wheelGesture.side,this.wheelGesture.start,this.wheelGesture.destination),u=this.wheelGesture.position;this.wheelGesture.event=t,this.wheelGesture.position=r,this.wheelGesture.rawPosition=this.rawPosition(r,this.wheelGesture.side),this.updateArmed(r,this.wheelGesture.side),this.wheelGesture.velocity.update(r,t.timeStamp),this.motion?.track([r],[this.wheelGesture.velocity.velocity(t.timeStamp)]),Math.abs(r)<.1&&u*n<0&&(this.wheelGesture.collapsed=!0,this.destination=0,this.motionSide=null,this.stretchSide=null,this.swipeActionsService.release(this)),o.clearTimeout(this.wheelTimer),this.wheelTimer=o.setTimeout(()=>this.finishWheel(),Ti);let m=this.edgeAction(this.wheelGesture.side);m&&this.fullOptions(this.wheelGesture.side).enabled&&m.fullSwipe!==!1&&this.stretchProgress(r,this.wheelGesture.side)>=this.fullOptions(this.wheelGesture.side).commitThreshold&&(this.wheelGesture.committed=!0,this.invoke({action:m,source:`full-swipe`,event:t}))}updateWheelStretchIntent(t,e,n){if(t.stretchIntent||e*(t.side===`left`?-1:1)<=0)return;let o=Math.abs(e);if(t.revealDeltaPeak=Math.max(t.revealDeltaPeak,o),!n){t.continuationDelta=null;return}if(t.continuationDelta===null){o<Math.abs(t.lastDelta)&&o<=t.revealDeltaPeak*.5&&(t.continuationDelta=o);return}o>t.continuationDelta+Math.max(2,t.continuationDelta*.5)?t.stretchIntent=!0:t.continuationDelta=Math.min(t.continuationDelta,o)}finishWheel(t=!0){let e=this.wheelGesture,n=this.nativeElement.ownerDocument.defaultView;if(!e||!n)return;let o=e.velocity.velocity(n.performance.now());if(this.wheelGesture=void 0,n.clearTimeout(this.wheelTimer),this.wheelTimer=void 0,e.committed){let a=this.completeAfterWheel;this.completeAfterWheel=void 0,a?.();return}this.motion?.track([this.position],[o]),t?this.finishRelease(o,e.side,e.position,e.event):this.settle(this.releaseDestination(o,e.side,e.position))}cancelWheel(){if(this.wheelGesture?.committed){this.finishWheel(!1);return}let t=this.wheelGesture;this.nativeElement.ownerDocument.defaultView?.clearTimeout(this.wheelTimer),this.wheelTimer=void 0,this.wheelGesture=void 0,t&&(this.motion?.track([this.position],[0]),this.settle(t.collapsed?0:t.destination))}releaseDestination(t,e,n=this.position){let o=iN(n,t,Math.max(this.layout.left,this.layout.right));return e!==`right`&&o<-this.layout.left/2&&this.layout.left>0?-this.layout.left:e!==`left`&&o>this.layout.right/2&&this.layout.right>0?this.layout.right:0}initialSide(t){return this.destination<0?`left`:this.destination>0?`right`:t<0?`left`:`right`}extent(t){return this.stretchSide===t?Math.max(this.layout[t],this.layout.full):this.layout[t]}clampPosition(t,e){return e===`left`?Math.max(-this.extent(`left`),Math.min(0,t)):e===`right`?Math.max(0,Math.min(this.extent(`right`),t)):Math.max(-this.extent(`left`),Math.min(this.extent(`right`),t))}clampGesturePosition(t,e,n,o){let a=e===`right`?o===0?Math.min(0,n):0:-(this.stretchPermitted?this.extent(`left`):this.layout.left),r=e===`left`?o===0?Math.max(0,n):0:this.stretchPermitted?this.extent(`right`):this.layout.right;return Math.max(a,Math.min(r,t))}fullOptions(t=null){let e=this.swipeFullAction(),n=t?this.edgeAction(t):void 0,o=r(r({},typeof e==`boolean`?{enabled:e}:e),n?.fullSwipeConfig),a=n?.role===`destructive`,r$5=a?rt.destructiveCommitThreshold:rt.commitThreshold,u=a?rt.destructiveResistance:rt.resistance,m=o.armThreshold??rt.armThreshold,f=o.commitThreshold??r$5,P=o.resistance??u,O=a?rt.destructivePlateau:0,R=a?rt.destructiveResistanceEnd:rt.resistanceEnd,F=o.resistancePlateau??O,K=o.resistanceEnd??R,te=Number.isFinite(F)?Math.max(0,Math.min(.35,F)):O,k=Number.isFinite(m)?Math.max(0,Math.min(.95,m)):rt.armThreshold;return{enabled:e!==!1&&(o.enabled??!0),resistance:Number.isFinite(P)?Math.max(1,Math.min(12,P)):u,resistancePlateau:te,resistanceEnd:Math.max(te+.01,Number.isFinite(K)?Math.min(1,K):R),armThreshold:k,commitThreshold:Number.isFinite(f)?Math.max(k+.01,Math.min(1,f)):Math.max(k+.01,r$5),readyLabel:o.readyLabel??`Release to activate`}}edgeAction(t){let e=t===`left`?this.leftSwipeActions():this.rightSwipeActions();return t===`left`?e[e.length-1]:e[0]}rawPosition(t,e){if(!e)return t;let n=e===`left`?-1:1,o=t*n,a=this.layout[e],r=this.fullOptions(e),u=Ko(r.resistance,this.layout.full-a,this.layout.column*2);return o>a?n*(a+Go(o-a,this.layout.full-a,u,r.resistancePlateau,r.resistanceEnd)):t}visualPosition(t,e){if(!e)return t;let n=e===`left`?-1:1,o=t*n,a=this.layout[e],r=this.fullOptions(e),u=Ko(r.resistance,this.layout.full-a,this.layout.column*2);return o>a?n*(a+is(o-a,this.layout.full-a,u,r.resistancePlateau,r.resistanceEnd)):t}canBeginStretch(t){return(t===`left`?this.leftSwipeActions():this.rightSwipeActions()).length===1||!!this.panel?.instance.isEntranceComplete(t)}prepareStretch(t){if(!t||!this.stretchPermitted||this.stretchSide===t||!this.fullOptions(t).enabled)return;let e=this.edgeAction(t);e&&e.fullSwipe!==!1&&!e.disabled&&!e.loading&&!this.pending().includes(e.id)&&this.panel?.instance.canFullSwipe(t)&&(this.stretchSide=t)}stretchProgress(t,e){if(!e||this.stretchSide!==e||t*(e===`left`?-1:1)<=0)return 0;let n=this.layout.full-this.layout[e];return n>0?Math.max(0,Math.min(1,(Math.abs(t)-this.layout[e])/n)):0}updateArmed(t,e){this.panel?.setInput(`armed`,this.stretchProgress(t,e)>=this.fullOptions(e).commitThreshold)}finishRelease(t,e,n,o){let a=e?this.edgeAction(e):void 0,r=this.fullOptions(e),u=!!e&&!!a&&r.enabled&&a.fullSwipe!==!1&&this.stretchProgress(n,e)>=r.commitThreshold,f=!!e&&this.stretchProgress(n,e)>0&&e?this.layout[e]*(e===`left`?-1:1):this.releaseDestination(t,e,n);u&&a?this.invoke({action:a,source:`full-swipe`,event:o}):this.settle(f)}focusOrigin(){let t=this.row??this.nativeElement,e=this.nativeElement.ownerDocument.activeElement;return e instanceof HTMLElement&&t.contains(e)&&e.tabIndex>=0?e:t.matches(`button,a[href],[tabindex]`)?t:t.querySelector(`button,a[href],[tabindex]`)??t}onDown(t){if(t.target.closest(`input,textarea,select,[contenteditable="true"]`)||this.operationBlocksGesture()||!t.isPrimary||t.button!==0||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading())return;this.suppressClick=this.destination===0&&Math.abs(this.position)>.1,this.cancelWheel(),this.cancelGesture(),this.motion?.track([this.position]),this.gesture={pointerId:t.pointerId,x:t.clientX,y:t.clientY,start:this.position,destination:this.destination,velocity:new wh(t.clientX,t.timeStamp),claimed:!1,side:this.destination!==0?this.initialSide(0):null},this.gestureListeners=new AbortController;let e={signal:this.gestureListeners.signal},n=this.nativeElement.ownerDocument;t.pointerType===`touch`&&(n.addEventListener(`touchmove`,o=>{o.touches.length!==1?this.cancelGesture():this.gesture?.claimed&&o.cancelable&&o.preventDefault()},s(r({},e),{passive:!1})),n.addEventListener(`touchstart`,o=>{o.touches.length>1&&this.cancelGesture()},s(r({},e),{passive:!0}))),n.addEventListener(`pointermove`,o=>this.onMove(o),s(r({},e),{passive:!1})),n.addEventListener(`pointerup`,o=>this.onUp(o),e),n.addEventListener(`pointercancel`,o=>{o.pointerId===this.gesture?.pointerId&&this.cancelGesture()},e),n.addEventListener(`pointerdown`,o=>{o.pointerId!==this.gesture?.pointerId&&this.cancelGesture()},s(r({},e),{passive:!0}))}onMove(t){let e=this.gesture;if(!e||t.pointerId!==e.pointerId)return;let n=t.clientX-e.x,o=t.clientY-e.y;if(!e.claimed){if(Math.max(Math.abs(n),Math.abs(o))<8)return;if(Math.abs(o)>=Math.abs(n)||n<0&&!this.layout.left&&e.start<=0||n>0&&!this.layout.right&&e.start>=0){this.cancelGesture();return}this.completed.set(null),this.swipeActionsService.activate(this,()=>this.closeSwipeActions()),e.claimed=!0,e.side??=n<0?`left`:`right`,this.stretchPermitted=this.canBeginStretch(e.side),this.motionSide=e.destination===0&&(e.start<0?`left`:`right`)!==e.side?null:e.side,this.row?.setPointerCapture(t.pointerId),this.phase.set(`dragging`),this.panel?.setInput(`interactive`,!1)}t.preventDefault(),this.prepareStretch(e.side),e.velocity.update(t.clientX,t.timeStamp);let a=this.clampGesturePosition(e.start+n,e.side,e.start,e.destination);this.updateArmed(a,e.side),this.motion?.track([a],[e.velocity.velocity(t.timeStamp)])}onUp(t){let e=this.gesture;if(!e||t.pointerId!==e.pointerId)return;if(!e.claimed){this.releaseGesture(),this.settle(e.destination);return}e.velocity.update(t.clientX,t.timeStamp);let n=e.velocity.velocity(t.timeStamp);this.suppressClick=!0,this.releaseGesture(),this.motion?.track([this.position],[n]),this.finishRelease(n,e.side,this.position,t)}releaseGesture(){let t=this.gesture;this.gesture=void 0,this.gestureListeners?.abort(),this.gestureListeners=void 0,t&&this.row?.hasPointerCapture(t.pointerId)&&this.row.releasePointerCapture(t.pointerId)}cancelGesture(){let t=this.gesture;t&&(this.releaseGesture(),t.claimed&&(this.suppressClick=!0,this.motion?.track([this.position],[0]),this.settle(t.destination)))}settle(t){if(this.destination=Math.max(-this.layout.left,Math.min(this.layout.right,t)),this.destination!==0?this.motionSide=this.position*this.destination<0?null:this.destination<0?`left`:`right`:Math.abs(this.position)>.1&&(this.motionSide=this.position<0?`left`:`right`),this.settleMinimum=Math.min(0,this.position,this.destination),this.settleMaximum=Math.max(0,this.position,this.destination),this.panel?.setInput(`armed`,!1),this.phase.set(`settling`),this.panel?.setInput(`interactive`,this.destination!==0),this.destination===0){let e=this.nativeElement.ownerDocument.activeElement;e?.closest(`.bx-swipe-action-region`)&&this.panel?.location.nativeElement.contains(e)&&this.focusOrigin().focus({preventScroll:!0}),this.swipeActionsService.release(this)}this.motion?.retarget([this.destination],this.bxA11yService.isReducedMotion())}paint(){let t=this.position<-.1?`left`:this.position>.1?`right`:null,e=t?`true`:`false`;this.nativeElement.dataset.bxSwipeActive=e,this.row?.getAttribute(`data-bx-swipe-active`)!==e&&this.row?.setAttribute(`data-bx-swipe-active`,e);let n=this.fullOptions(t);this.panel?.setInput(`armThreshold`,n.armThreshold),this.panel?.setInput(`commitThreshold`,n.commitThreshold),this.panel?.setInput(`readyLabel`,n.readyLabel),this.panel?.setInput(`side`,t),this.panel?.setInput(`reveal`,Math.abs(this.position)),this.panel?.setInput(`stretch`,t&&this.stretchSide===t?Math.max(0,Math.abs(this.position)-this.layout[t]):0)}updateLayout(t){let e=t.left!==this.layout.left||t.right!==this.layout.right||t.full!==this.layout.full;if(this.layout=t,this.phase()===`dismissing`||this.phase()===`dismissed`)return;let n=this.fullOperation();if(n){e&&this.holdFullAction(n.side,n.status);return}e&&(this.cancelGesture(),this.cancelWheel(),this.settle(this.destination<0?-t.left:this.destination>0?t.right:0))}openContext(t){this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||(t.preventDefault(),t.stopPropagation(),this.closeSwipeActions(),this.completed.set(null),this.panel?.setInput(`origin`,this.focusOrigin()),this.panel?.instance.openContext(t))}operationBlocksGesture(){return this.pending().length>0||!!this.fullOperation()||this.phase()===`dismissing`||this.phase()===`dismissed`}holdFullAction(t,e){this.stretchSide=t,this.motionSide=t,this.destination=Math.max(this.layout.full,this.layout[t])*(t===`left`?-1:1),this.phase.set(e),this.panel?.setInput(`interactive`,!0),this.panel?.setInput(`armed`,!1),this.motion?.track([this.position],[0]),this.motion?.retarget([this.destination],this.bxA11yService.isReducedMotion())}invoke(t){let e=[...this.leftSwipeActions(),...this.rightSwipeActions()].find(u=>u.id===t.action.id);if(!e||this.pending().length||this.phase()===`dismissing`||this.phase()===`dismissed`||this.swipeDisabled()||this.swipeLoading()||this.menuItem?.disabled()||this.menuItem?.loading()||e.disabled||e.loading)return;let n=++this.commandRevision,o=s(r({},t),{action:e,retry:this.failed().includes(e.id)}),a=e.completion??this.swipeCompletion(),r$6=t.source===`full-swipe`?this.stretchSide:this.fullOperation()?.id===e.id?this.fullOperation()?.side:null;if(this.completed.set(null),this.failed.update(u=>u.filter(m=>m!==e.id)),this.pending.set([e.id]),r$6&&(this.fullOperation.set({id:e.id,side:r$6,status:`pending`}),this.holdFullAction(r$6,`pending`)),t.source===`context`?this.panel?.instance.closeContext(!0):this.focusOrigin().focus({preventScroll:!0}),this.swipeAction.emit(o),!this.destroyRef.destroyed)try{let u=e.handler?.(o);u?(this.working.set([e.id]),u.then(()=>this.completeAction(o,a,n),m=>this.failAction(e,m,n))):this.completeAction(o,a,n)}catch(u){this.failAction(e,u,n)}}completeAction(t,e,n){if(!(this.destroyRef.destroyed||n!==this.commandRevision)){if(this.working.set([]),this.completed.set(t.action),this.wheelGesture?.committed){this.completeAfterWheel=()=>this.completeAction(t,e,n);return}if(this.pending.set([]),this.panel?.instance.closeContext(),e===`dismiss`){this.dismissRow(t);return}this.fullOperation.set(null),this.motion?.track([this.position],[0]),this.settle(0)}}failAction(t,e,n){if(this.destroyRef.destroyed||n!==this.commandRevision)return;this.pending.set([]),this.working.set([]),this.failed.update(a=>[...a,t.id]);let o=this.fullOperation();o&&(this.fullOperation.set(s(r({},o),{status:`error`})),this.holdFullAction(o.side,`error`)),this.swipeActionError.emit({action:t,error:e})}dismissRow(t){this.phase.set(`dismissing`),this.motion?.track([this.position],[0]),this.panel?.setInput(`interactive`,!1),this.swipeActionsService.release(this),this.moveDismissedFocus(),this.dismissal?.start(this.fullOperation()?.side??this.motionSide,this.bxA11yService.isReducedMotion(),()=>{this.destroyRef.destroyed||(this.phase.set(`dismissed`),this.swipeDismissed.emit(t))})}moveDismissedFocus(){if(!this.nativeElement.contains(this.nativeElement.ownerDocument.activeElement))return;let t=this.swipeDismissFocus();if(t&&!this.nativeElement.contains(t)){(t.tabIndex>=0?t:t.querySelector(`button:not(:disabled),a[href],[tabindex="0"],input:not(:disabled)`)??t).focus({preventScroll:!0});return}let e=Array.from(this.nativeElement.parentElement?.children??[]),n=e.indexOf(this.nativeElement),o=[...e.slice(n+1),...e.slice(0,n).reverse()];for(let a of o){let r=a.querySelector(`button:not(:disabled),a[href],[tabindex="0"]`);if(r&&!r.closest(`[inert],[hidden],[aria-hidden="true"]`)&&r.getClientRects().length){r.focus({preventScroll:!0});return}}this.focusOrigin().blur()}style(t,e,n){let o=this.originalStyles.get(t);o||(o=/* @__PURE__ */ new Map,this.originalStyles.set(t,o)),o.has(e)||o.set(e,t.style.getPropertyValue(e)),t.style.getPropertyValue(e)!==n&&t.style.setProperty(e,n)}teardown(){++this.commandRevision,this.completeAfterWheel=void 0,this.dismissal?.restore(),this.dismissal=void 0,this.fullOperation.set(null),this.pending.set([]),this.working.update(t=>t.length?[]:t),this.completed.set(null),this.releaseGesture(),this.cancelWheel(),this.swipeActionsService.release(this),this.motion?.destroy(),this.motion=void 0,this.listeners?.abort(),this.listeners=void 0,this.visibilityObserver?.disconnect(),this.visibilityObserver=void 0,this.panel?.instance.closeContext(),this.panel?.destroy(),this.panel=void 0;for(let[t,e]of this.originalStyles)for(let[n,o]of e)o?t.style.setProperty(n,o):t.style.removeProperty(n);this.originalStyles.clear(),this.originalRowActive===null?this.row?.removeAttribute(`data-bx-swipe-active`):this.row?.setAttribute(`data-bx-swipe-active`,this.originalRowActive),this.originalRowActive=null,this.row=void 0,this.movable=void 0,delete this.nativeElement.dataset.bxSwipeActive,delete this.nativeElement.dataset.bxSwipeHover,delete this.nativeElement.dataset.bxSwipeFocus,this.position=0,this.destination=0,this.motionSide=null,this.stretchSide=null,this.stretchPermitted=!1,this.suppressClick=!1,this.phase.set(`closed`)}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxSwipeActions`,``]],inputs:{swipeContent:[1,`swipeContent`],swipeDisabled:[1,`swipeDisabled`],swipeLoading:[1,`swipeLoading`],leftSwipeActions:[1,`leftSwipeActions`],rightSwipeActions:[1,`rightSwipeActions`],swipeMenuLabel:[1,`swipeMenuLabel`],swipePreviousLabel:[1,`swipePreviousLabel`],swipeNextLabel:[1,`swipeNextLabel`],swipeTooltipDwell:[1,`swipeTooltipDwell`],swipeFullAction:[1,`swipeFullAction`],swipeCompletion:[1,`swipeCompletion`],swipeDismissFocus:[1,`swipeDismissFocus`],swipeRetryLabel:[1,`swipeRetryLabel`],swipeLoadingLabel:[1,`swipeLoadingLabel`],swipeCompletedLabel:[1,`swipeCompletedLabel`]},outputs:{swipeDismissed:`swipeDismissed`,swipeAction:`swipeAction`,swipeActionError:`swipeActionError`},exportAs:[`bxSwipeActions`]})};function Di(i){let t=Number(i);return Number.isFinite(t)?Math.max(1,Math.floor(t)):1}var fc=[`searchInput`];var xc=[`origin`];var vc=[`valueOverflow`];var yc=[`labelOverflow`];var fn=class i extends Pe{bxA11yService=b(Fo$1);ngZone=b(de);overlay=b(Rd$1);overlayContext=b(Fe,{optional:!0});i18n=b(PC,{optional:!0});scrollLockService=b(jw);scrollLockId=WK();debouncing=W(!1);searchRequest=W(!1);knownOptions=W([]);connectedOverlay=r4(BR);searchInputRef=r4(`searchInput`);originRef=r4(`origin`,{read:ye});hasOptionActions=F(()=>this.options().some(t=>!!(t.leftSwipeActions?.length||t.rightSwipeActions?.length)));hasSelection=F(()=>this.internalValue()!==null&&this.internalValue()!==void 0);showClear=F(()=>this.clearable()&&this.hasSelection()&&!this.isReadonly());resolvedClearLabel=F(()=>XJ(this.clearLabel(),this.i18n));resolvedClearTooltip=F(()=>XJ(this.clearTooltip()??this.clearLabel(),this.i18n));panelScrollStrategy=this.overlay.scrollStrategies.noop();isPanelAttached=W(!1);searchTerm=F(()=>this.searchValue());truncatedSelectionTooltip=F(()=>!this.resolvedTooltipOnTruncate()||this.isOpen()?``:tr(this.selectedOptionLabel()||this.resolvedPlaceholder(),this.valueOverflow()?.truncated()??!1)||tr(this.resolvedLabel(),this.labelOverflow()?.truncated()??!1));overlayPositions=[new Vo$1({originX:`start`,originY:`bottom`},{overlayX:`start`,overlayY:`top`},0,4),new Vo$1({originX:`start`,originY:`top`},{overlayX:`start`,overlayY:`bottom`},0,-4)];resolvedOptions=F(()=>this.options().map(t=>s(r({},t),{resolvedStr:XJ(t.label,this.i18n),resolvedGroup:XJ(t.group,this.i18n)})));filteredOptions=F(()=>{let t=this.searchTerm().trim().toLocaleLowerCase();return this.externalFiltering()||!t?this.resolvedOptions():this.resolvedOptions().filter(e=>e.resolvedStr.toLocaleLowerCase().includes(t))});selectedOptions=F(()=>this.knownOptions().filter(t=>this.isSelected(t.value)));selectedOptionLabel=F(()=>this.selectedOptions().map(t=>XJ(t.label,this.i18n)).join(`, `));isFloating=F(()=>this.isOpen()||this.value()!==null&&(!Array.isArray(this.value())||this.value().length>0)||this.resolvedFloatLabel()===`always`);resolvedSearchPlaceholder=F(()=>XJ(this.searchPlaceholder(),this.i18n));resolvedEmptyMessage=F(()=>XJ(this.emptyMessage(),this.i18n));triggerContext=F(()=>({$implicit:this.value(),labels:this.selectedOptions().map(t=>XJ(t.label,this.i18n))}));visibleTags=F(()=>this.selectedOptions().slice(0,this.visibleTagCount()));overflowTagLabel=F(()=>{let t=Math.max(0,this.selectedOptions().length-this.visibleTagCount());return XJ(this.tagOverflowText(),this.i18n,{count:t}).replaceAll(`{count}`,String(t))});overflowTagTooltip=F(()=>this.selectedOptions().slice(this.visibleTagCount()).map(t=>XJ(t.label,this.i18n)).join(`, `));resolvedLoadingAriaLabel=F(()=>XJ(this.loadingAriaLabel(),this.i18n));resolvedLoadingLabel=F(()=>XJ(this.loadingLabel(),this.i18n));valueOverflow=r4(`valueOverflow`);labelOverflow=r4(`labelOverflow`);isSearching=F(()=>this.debouncing()||this.searchRequest());isOpen=W(!1);clearable=oe(!0);clearLabel=oe(`Clear selection`);clearTooltip=oe(void 0);selectionDisplay=oe(`text`);tagConfig=oe({});overflowTagConfig=oe({});visibleTagCount=oe(1,{transform:Di});tagOverflowText=oe(`+{count}`);options=oe.required();compareWith=oe(Object.is);isSearchable=oe(!1);externalFiltering=oe(!1);searchValue=o4(``);searchDebounce=oe(300);searchPlaceholder=oe(`Search...`);emptyMessage=oe(`No results found.`);loadingLabel=oe(void 0);loadingAriaLabel=oe(`Loading`);hasMore=oe(!1);loadError=oe(void 0);loadMoreConfig=oe({});loadMoreTemplate=oe(void 0);panelWidth=oe(void 0);optionStartTemplate=oe(void 0);optionEndTemplate=oe(void 0);panelClass=oe(``);optionTemplate=oe(void 0);triggerTemplate=oe(void 0);search=Ok();loadMore=Ok();openedChange=Ok();transition;selectionMotion;disconnectTheme;disconnectLighting;disconnectOrigin;transitionRevision=0;focusOnOpen=null;searchTimeout;typeaheadTimeout;typeaheadText=``;constructor(){super(),$e(()=>{let t=this.bxA11yService.isReducedMotion();this.selectionMotion?.update({reducedMotion:t})}),$e(()=>{this.searchRequest()&&!this.loading()&&!this.debouncing()&&this.searchRequest.set(!1)}),$e(()=>{let t=this.resolvedOptions(),e=fe(this.knownOptions).filter(n=>this.isSelected(n.value)&&!t.some(o=>this.compareWith()(o.value,n.value)));this.knownOptions.set([...e,...t])}),$e(()=>{(this.disabled()||this.isReadonly())&&this.isOpen()&&this.close()}),b(he).onDestroy(()=>{clearTimeout(this.searchTimeout),clearTimeout(this.typeaheadTimeout)})}ngOnDestroy(){++this.transitionRevision,this.onPanelDetach(),this.scrollLockService.enableScroll(this.scrollLockId)}toggleOpen(){this.disabled()||this.isReadonly()||(this.isOpen()?this.close():this.open())}open(){if(this.disabled()||this.isReadonly()||this.isOpen())return;++this.transitionRevision,this.isOpen.set(!0),this.openedChange.emit(!0),this.isPanelAttached.set(!0),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.originRef()?.nativeElement});let t=this.connectedOverlay()?.overlayRef?.overlayElement;t&&(t.inert=!1);let e=this.transition;e&&this.ngZone.runOutsideAngular(()=>e.enter()),this.connectedOverlay()?.overlayRef?.hasAttached()&&this.isSearchable()&&queueMicrotask(()=>this.searchInputRef()?.focus())}close(){let t=this.isOpen();this.isOpen.set(!1),this.scrollLockService.enableScroll(this.scrollLockId),t&&(this.openedChange.emit(!1),this.markAsTouched());let e=++this.transitionRevision,n=this.connectedOverlay()?.overlayRef?.overlayElement;n?.contains(n.ownerDocument.activeElement)&&this.originRef()?.nativeElement.focus({preventScroll:!0}),n&&(n.inert=!0);let o=this.transition;o&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>o.exit()).then(()=>{e===this.transitionRevision&&!this.isOpen()&&this.detachPanel()}).catch(()=>{e===this.transitionRevision&&this.detachPanel()}):this.detachPanel()}onPanelAttach(t){let e=this.transitionRevision,n=this.originRef()?.nativeElement,o=t.overlayRef;n&&o?.hasAttached()&&(this.disconnectLighting?.(),this.disconnectLighting=eN(o.overlayElement,n),this.disconnectOrigin?.(),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>LK(o,n))),queueMicrotask(()=>{let a=t.overlayRef,r=this.originRef()?.nativeElement;if(!a?.hasAttached()||!r||!this.isOpen()||e!==this.transitionRevision)return;this.disconnectTheme?.(),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>UK(r,a.overlayElement)),a.updatePosition();let u=a.overlayElement.querySelector(`[role="listbox"], [role="grid"]`);if(this.selectionMotion?.destroy(),this.selectionMotion=u?this.ngZone.runOutsideAngular(()=>sN(u,{selector:`.bx-select-option`,reducedMotion:this.bxA11yService.isReducedMotion()})):void 0,!this.bxA11yService.isReducedMotion()){this.transition?.destroy(),this.transition=this.ngZone.runOutsideAngular(()=>nN(r,a.overlayElement));let m=this.transition;this.ngZone.runOutsideAngular(()=>m.enter()).catch(()=>{e===this.transitionRevision&&(this.transition?.destroy(),this.transition=void 0)})}if(this.isSearchable())this.searchInputRef()?.focus();else{let m=this.panelItems();(m.find(f=>f.getAttribute(`aria-selected`)===`true`)??(this.focusOnOpen===`last`?m[m.length-1]:m[0]))?.focus()}this.focusOnOpen=null})}onPanelDetach(){this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.transition?.destroy(),this.transition=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0}overlayPopoverLocation(t){return!!this.overlayContext?.useTopLayer||!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)?`global`:null}refreshPanel(){this.transition?.refresh()}panelInlineSize(t){let e=this.panelWidth();return`min(${typeof e==`number`?`${e}px`:e??`${t}px`}, calc(100vw - 16px))`}onTriggerKey(t){if(!(this.disabled()||this.isReadonly())){if(t.key===`Escape`||t.altKey&&t.key===`ArrowUp`){t.preventDefault(),this.close();return}[`ArrowDown`,`ArrowUp`,`Enter`,` `].includes(t.key)?(t.preventDefault(),this.focusOnOpen=t.key===`ArrowUp`?`last`:`first`,this.open()):t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&(this.open(),this.typeahead(t.key))}}onPanelKey(t){if(t.key===`Escape`||t.key===`Tab`||t.altKey&&t.key===`ArrowUp`){t.key!==`Tab`&&t.preventDefault(),t.stopPropagation(),this.close();return}let e=t.target;if(t.key===`ArrowLeft`||t.key===`ArrowRight`){let m=e.closest(`.bx-select-option-row`),f=m?.querySelector(`.bx-swipe-menu-trigger:not(:disabled, [hidden])`),P=m?.querySelector(`.bx-select-option:not(:disabled)`);if(f&&P&&(e===P||e===f)){let O=e.ownerDocument.defaultView?.getComputedStyle(e).direction===`rtl`,R=t.key===`ArrowRight`!==O?f:P;R!==e&&(t.preventDefault(),R.focus());return}}if(e.closest(`bx-swipe-action-panel`)&&![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key))return;let n=e.matches(`input,textarea`);if(n&&![`ArrowDown`,`ArrowUp`].includes(t.key))return;if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key)){!n&&t.key.length===1&&t.key!==` `&&this.typeahead(t.key);return}let o=this.panelItems();if(!o.length)return;let a=o[0].ownerDocument.activeElement,r=o.findIndex(m=>m===a||m.closest(`.bx-select-option-row`)?.contains(a)),u=t.key===`Home`?0:t.key===`End`?o.length-1:t.key===`ArrowDown`?(r+1)%o.length:r<0?o.length-1:(r-1+o.length)%o.length;t.preventDefault(),o[u].focus()}onTriggerBlur(){this.isOpen()||this.markAsTouched()}onOutsideClick(t){if(t.type===`auxclick`&&t.button===2)return;let e=t.target,n=this.connectedOverlay()?.overlayRef?.overlayElement,o=this.originRef()?.nativeElement;o&&KN(o,e)||n&&KN(n,e)||this.close()}clearSelectedValue(t){return this.disabled()||this.isReadonly()?!1:(this.updateValue(t),this.close(),this.markAsTouched(),this.focus({preventScroll:!0}),!0)}onSearchChange(t){clearTimeout(this.searchTimeout),this.debouncing.set(!0),this.searchTimeout=setTimeout(()=>{this.debouncing.set(!1),this.searchRequest.set(this.externalFiltering()),this.searchValue.set(t),this.search.emit(t)},this.searchDebounce())}selectionTagConfig(t){return r(r({},this.tagConfig()),t.tagConfig)}requestMore(t){this.loadMore.emit(r({},t))}detachPanel(){this.onPanelDetach(),this.isPanelAttached.set(!1),this.connectedOverlay()?.detachOverlay(),this.scrollLockService.enableScroll(this.scrollLockId)}typeahead(t){clearTimeout(this.typeaheadTimeout),this.typeaheadText+=t.toLocaleLowerCase(),this.typeaheadTimeout=setTimeout(()=>{this.typeaheadText=``},700),queueMicrotask(()=>this.panelItems().find(e=>e.textContent?.trim().toLocaleLowerCase().startsWith(this.typeaheadText))?.focus())}panelItems(){return Array.from(this.connectedOverlay()?.overlayRef?.overlayElement.querySelectorAll(`.bx-select-option:not(:disabled)`)??[])}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,viewQuery:function(e,n){e&1&&Wy(n.connectedOverlay,BR,5)(n.searchInputRef,fc,5)(n.originRef,xc,5,ye)(n.valueOverflow,vc,5)(n.labelOverflow,yc,5),e&2&&rb$1(5)},inputs:{clearable:[1,`clearable`],clearLabel:[1,`clearLabel`],clearTooltip:[1,`clearTooltip`],selectionDisplay:[1,`selectionDisplay`],tagConfig:[1,`tagConfig`],overflowTagConfig:[1,`overflowTagConfig`],visibleTagCount:[1,`visibleTagCount`],tagOverflowText:[1,`tagOverflowText`],options:[1,`options`],compareWith:[1,`compareWith`],isSearchable:[1,`isSearchable`],externalFiltering:[1,`externalFiltering`],searchValue:[1,`searchValue`],searchDebounce:[1,`searchDebounce`],searchPlaceholder:[1,`searchPlaceholder`],emptyMessage:[1,`emptyMessage`],loadingLabel:[1,`loadingLabel`],loadingAriaLabel:[1,`loadingAriaLabel`],hasMore:[1,`hasMore`],loadError:[1,`loadError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],panelWidth:[1,`panelWidth`],optionStartTemplate:[1,`optionStartTemplate`],optionEndTemplate:[1,`optionEndTemplate`],panelClass:[1,`panelClass`],optionTemplate:[1,`optionTemplate`],triggerTemplate:[1,`triggerTemplate`]},outputs:{searchValue:`searchValueChange`,search:`search`,loadMore:`loadMore`,openedChange:`openedChange`},features:[ht$1]})};var _c=[[[``,`bxIconStart`,``],[``,`bxPrefix`,``]],[[``,`bxSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Cc=[`[bxIconStart], [bxPrefix]`,`[bxSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var Mc=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Nc=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var os=()=>[];var Zo=(i,t,e)=>({$implicit:i,selected:t,index:e});var as=(i,t)=>t.value;function wc(i,t){i&1&&(pr(0,`span`,20),P1(1,`*`),Fr$1())}function Tc(i,t){if(i&1&&(pr(0,`span`,11)(1,`span`,19,2),P1(3),Fr$1(),Ql$1(4,wc,2,0,`span`,20),Fr$1()),i&2){let e=Br$1();Gl$1(),hr$1(`bxTruncate`,!0),Gl$1(2),sk(e.resolvedLabel()),Gl$1(),Jl$1(e.required()&&!e.resolvedHideRequiredMarker()?4:-1)}}function Pc(i,t){if(i&1&&zs$1(0,13),i&2){let e=Br$1();hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.triggerContext())}}function Oc(i,t){if(i&1&&ed$1(0,`bx-tag`,21),i&2){let e=t.$implicit,n=Br$1(2);hr$1(`text`,e.label)(`config`,n.selectionTagConfig(e))(`disabled`,n.disabled()||!!e.disabled)(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function Ic(i,t){if(i&1&&ed$1(0,`bx-tag`,22),i&2){let e=Br$1(2);hr$1(`text`,e.overflowTagLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowTagTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function kc(i,t){if(i&1&&(pr(0,`span`,14),Xm$1(1,Oc,1,5,`bx-tag`,21,as),Ql$1(3,Ic,1,5,`bx-tag`,22),Fr$1()),i&2){let e=Br$1();Gl$1(),Qm$1(e.visibleTags()),Gl$1(2),Jl$1(e.selectedOptions().length>e.visibleTagCount()?3:-1)}}function Dc(i,t){if(i&1&&P1(0),i&2){let e=Br$1();nb$1(` `,e.selectedOptionLabel()||(e.isFloating()||!e.label()?e.resolvedPlaceholder():``),` `)}}function Ec(i,t){i&1&&ed$1(0,`bx-loading-spinner`,23),i&2&&hr$1(`size`,16)(`decorative`,!0)}function Rc(i,t){i&1&&ed$1(0,`bx-icon`,24)}function Lc(i,t){if(i&1&&Ql$1(0,Ec,1,2,`bx-loading-spinner`,23)(1,Rc,1,0,`bx-icon`,24),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function Ac(i,t){if(i&1){let e=ob$1();pr(0,`button`,25),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clearSelection())}),ed$1(1,`bx-icon`,26),Fr$1()}if(i&2){let e=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,e.disabled())(`bxTooltip`,e.resolvedClearTooltip()),br(`aria-label`,e.resolvedClearLabel())}}function Fc(i,t){if(i&1){let e=ob$1();pr(0,`div`,29)(1,`bx-search-input`,34,5),ho$1(`search`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onSearchChange(o))})(`keydown.enter`,function(o){return o.preventDefault()}),Fr$1()()}if(i&2){let e=Br$1(3);Gl$1(),hr$1(`value`,e.searchValue())(`compact`,!0)(`placeholder`,e.resolvedSearchPlaceholder())(`ariaLabel`,e.resolvedSearchPlaceholder())}}function Vc(i,t){if(i&1&&(pr(0,`div`,35)(1,`span`),P1(2),Fr$1()()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);hr$1(`id`,a.controlId()+`-group-`+o),br(`role`,a.hasOptionActions()?`row`:null),Gl$1(),br(`role`,a.hasOptionActions()?`columnheader`:null),Gl$1(),sk(n.resolvedGroup)}}function zc(i,t){i&1&&ed$1(0,`bx-icon`,40)}function Bc(i,t){if(i&1&&(pr(0,`span`,41),zs$1(1,13),Fr$1()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);Gl$1(),hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Zo,n,a.isSelected(n.value),o))}}function Hc(i,t){if(i&1&&ed$1(0,`bx-icon`,42),i&2){let e=Br$1().$implicit;hr$1(`name`,e.icon)}}function jc(i,t){if(i&1&&zs$1(0,13),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Zo,n,a.isSelected(n.value),o))}}function Wc(i,t){if(i&1&&P1(0),i&2){let e=Br$1().$implicit;nb$1(` `,e.resolvedStr,` `)}}function qc(i,t){if(i&1&&(pr(0,`span`,44),zs$1(1,13),Fr$1()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);Gl$1(),hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Zo,n,a.isSelected(n.value),o))}}function $c(i,t){if(i&1&&ed$1(0,`bx-icon`,45),i&2){let e=Br$1().$implicit;hr$1(`name`,e.endIcon)}}function Uc(i,t){if(i&1){let e=ob$1();Ql$1(0,Vc,3,4,`div`,35),pr(1,`div`,36)(2,`button`,37),ho$1(`click`,function(){let o=ol$1(e).$implicit,a=Br$1(3);return rl$1(a.selectOption(o))}),pr(3,`span`,38)(4,`span`,39),Ql$1(5,zc,1,0,`bx-icon`,40),Fr$1(),Ql$1(6,Bc,2,6,`span`,41)(7,Hc,1,1,`bx-icon`,42),pr(8,`span`,43,6),Ql$1(10,jc,1,6,`ng-container`,13)(11,Wc,1,1),Fr$1(),Ql$1(12,qc,2,6,`span`,44)(13,$c,1,1,`bx-icon`,45),Fr$1()()()}if(i&2){let e,n,o,a=t.$implicit,r=t.$index,u=u1(9),m=Br$1(3);Jl$1(a.resolvedGroup&&(r===0||m.filteredOptions()[r-1].resolvedGroup!==a.resolvedGroup)?0:-1),Gl$1(),Xt(`has-swipe-menu`,a.swipeMenuLabel&&(a.leftSwipeActions?.length||a.rightSwipeActions?.length)),hr$1(`leftSwipeActions`,a.leftSwipeActions??Z1(18,os))(`rightSwipeActions`,a.rightSwipeActions??Z1(19,os))(`swipeMenuLabel`,a.swipeMenuLabel)(`swipeFullAction`,a.swipeFullAction??!0)(`swipeDisabled`,m.disabled()||m.isReadonly()||!!a.disabled||!!a.groupDisabled),br(`role`,m.hasOptionActions()?`row`:`none`),Gl$1(),hr$1(`bxTooltip`,m.resolvedTooltipOnTruncate()&&u.truncated()?a.resolvedStr:``)(`disabled`,a.disabled||a.groupDisabled||!1),br(`role`,m.hasOptionActions()?`gridcell`:`option`)(`aria-selected`,m.isSelected(a.value)),Gl$1(3),Jl$1(m.isSelected(a.value)?5:-1),Gl$1(),Jl$1((e=a.startTemplate??m.optionStartTemplate())?6:a.icon?7:-1,e),Gl$1(2),hr$1(`bxTruncate`,!m.optionTemplate()),Gl$1(2),Jl$1((n=m.optionTemplate())?10:11,n),Gl$1(2),Jl$1((o=a.endTemplate??m.optionEndTemplate())?12:a.endIcon?13:-1,o)}}function Gc(i,t){if(i&1&&(pr(0,`div`,46),P1(1),Fr$1()),i&2){let e=Br$1(4);Gl$1(),sk(e.resolvedEmptyMessage())}}function Kc(i,t){if(i&1&&Ql$1(0,Gc,2,1,`div`,46),i&2){let e=Br$1(3);Jl$1(e.loading()?-1:0)}}function Zc(i,t){if(i&1&&(pr(0,`span`),P1(1),Fr$1()),i&2){let e=Br$1(4);Gl$1(),sk(e.resolvedLoadingLabel())}}function Xc(i,t){i&1&&ed$1(0,`bx-loading-spinner`,23),i&2&&hr$1(`size`,20)(`decorative`,!0)}function Yc(i,t){if(i&1&&(pr(0,`div`,32),Ql$1(1,Zc,2,1,`span`)(2,Xc,1,2,`bx-loading-spinner`,23),Fr$1()),i&2){let e=Br$1(3);br(`aria-label`,e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel()),Gl$1(),Jl$1(e.resolvedLoadingLabel()?1:2)}}function Qc(i,t){if(i&1&&(pr(0,`div`,33),ed$1(1,`bx-loading-indicator`,47),Fr$1()),i&2){let e=Br$1(3);Gl$1(),hr$1(`size`,16)(`label`,e.loadingLabel()??e.loadingAriaLabel())}}function Jc(i,t){if(i&1){let e=ob$1();pr(0,`div`,28),ho$1(`keydown`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onPanelKey(o))}),Ql$1(1,Fc,3,4,`div`,29),pr(2,`div`,30,4),ho$1(`loadMore`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.requestMore(o))}),pr(4,`div`,31),Xm$1(5,Uc,14,20,null,null,as,!1,Kc,1,1),Fr$1(),Ql$1(8,Yc,3,2,`div`,32)(9,Qc,2,2,`div`,33),Fr$1()()}if(i&2){let e=u1(3),n=Br$1(2);_1(n.panelClass()),hr$1(`bxSurfaceInteractive`,!1),Gl$1(),Jl$1(n.isSearchable()?1:-1),Gl$1(),hr$1(`loadMoreHasMore`,n.hasMore())(`loadMoreSuppressed`,n.isSearching())(`loadMoreLoading`,n.loading())(`loadMoreDisabled`,n.disabled()||n.isReadonly())(`loadMoreError`,n.loadError())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.options()),Gl$1(2),hr$1(`hidden`,n.isSearching())(`id`,n.controlId()+`-options`),br(`role`,n.hasOptionActions()?`grid`:`listbox`)(`aria-label`,n.ariaLabel()||n.resolvedLabel()),Gl$1(),Qm$1(n.filteredOptions()),Gl$1(3),Jl$1(n.isSearching()?8:n.loading()&&!e.actionVisible()?9:-1)}}function eu(i,t){if(i&1){let e=ob$1();Xl$1(0,Jc,10,18,`ng-template`,27,3,sA),ho$1(`overlayOutsideClick`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onOutsideClick(o))})(`attach`,function(){ol$1(e);let o=u1(1),a=Br$1();return rl$1(a.onPanelAttach(o))})(`detach`,function(){ol$1(e);let o=Br$1();return rl$1(o.onPanelDetach())})(`positionChange`,function(){ol$1(e);let o=Br$1();return rl$1(o.refreshPanel())})}if(i&2){let e=Br$1(),n=u1(3);hr$1(`cdkConnectedOverlayOrigin`,n)(`cdkConnectedOverlayOpen`,!0)(`cdkConnectedOverlayPositions`,e.overlayPositions)(`cdkConnectedOverlayHasBackdrop`,!1)(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayViewportMargin`,8)(`cdkConnectedOverlayScrollStrategy`,e.panelScrollStrategy)(`cdkConnectedOverlayUsePopover`,e.overlayPopoverLocation(n.elementRef.nativeElement))(`cdkConnectedOverlayWidth`,e.panelInlineSize(n.elementRef.nativeElement.offsetWidth))}}var Ei=class i extends fn{borderConfig=oe(void 0);selectionChange=Ok();clearSelection(){this.clearSelectedValue(null)&&this.selectionChange.emit({value:null,source:`clear`})}isSelected(t){let e=this.internalValue();return e!==null&&this.compareWith()(e,t)}selectOption(t){t.disabled||t.groupDisabled||this.disabled()||this.isReadonly()||(this.updateValue(t.value),this.selectionChange.emit({value:t.value,source:`user`}),this.close())}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-select`]],inputs:{borderConfig:[1,`borderConfig`]},outputs:{selectionChange:`selectionChange`},features:[ht$1],ngContentSelectors:Cc,decls:20,vars:50,consts:[[`origin`,`cdkOverlayOrigin`],[`valueOverflow`,`bxTruncate`],[`labelOverflow`,`bxTruncate`],[`panelOverlay`,`cdkConnectedOverlay`],[`pagination`,`bxLoadMore`],[`searchInput`,``],[`optionText`,`bxTruncate`],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-select-control`],[`type`,`button`,`role`,`combobox`,`cdkOverlayOrigin`,``,`bxSurface`,``,1,`bx-select-trigger`,3,`click`,`keydown`,`blur`,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`,`bxTooltipHover`,`bxTooltipTouch`,`id`,`disabled`],[1,`bx-select-container`],[1,`bx-floating-label`],[1,`bx-select-value`,3,`bxTruncate`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`bx-selected-tags`],[`aria-hidden`,`true`,1,`bx-select-caret`],[3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`cdkConnectedOverlay`,``,3,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[3,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-field-required`],[3,`text`,`config`,`disabled`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`attach`,`detach`,`positionChange`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`tabindex`,`-1`,1,`bx-select-panel`,3,`keydown`,`bxSurfaceInteractive`],[1,`bx-select-search-container`],[`bxLoadMore`,``,1,`bx-select-menu-container`,3,`loadMore`,`loadMoreHasMore`,`loadMoreSuppressed`,`loadMoreLoading`,`loadMoreDisabled`,`loadMoreError`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[3,`hidden`,`id`],[`role`,`status`,1,`bx-select-search-state`],[1,`bx-select-loading`],[3,`search`,`keydown.enter`,`value`,`compact`,`placeholder`,`ariaLabel`],[1,`bx-select-group`,3,`id`],[`bxSwipeActions`,``,1,`bx-select-option-row`,3,`leftSwipeActions`,`rightSwipeActions`,`swipeMenuLabel`,`swipeFullAction`,`swipeDisabled`],[`type`,`button`,`tabindex`,`-1`,`bxTooltipTouch`,`longpress`,1,`bx-select-option`,3,`click`,`bxTooltip`,`disabled`],[`bxSwipeContent`,``,1,`bx-select-item-inner`],[`aria-hidden`,`true`,1,`bx-select-check-placeholder`],[`name`,`check`,`size`,`16`],[1,`bx-select-adornment`],[`size`,`16`,3,`name`],[1,`bx-select-option-label`,3,`bxTruncate`],[1,`bx-select-adornment`,`bx-select-adornment-end`],[`size`,`16`,1,`bx-select-adornment-end`,3,`name`],[`role`,`status`,1,`bx-select-empty`],[3,`size`,`label`]],template:function(e,n){if(e&1&&(nd$1(_c),pr(0,`bx-form-field`,7)(1,`div`,8)(2,`button`,9,0),ho$1(`click`,function(){return n.toggleOpen()})(`keydown`,function(a){return n.onTriggerKey(a)})(`blur`,function(){return n.onTriggerBlur()}),sd$1(4),pr(5,`div`,10),Ql$1(6,Tc,5,3,`span`,11),pr(7,`span`,12,1),Ql$1(9,Pc,1,2,`ng-container`,13)(10,kc,4,1,`span`,14)(11,Dc,1,1),Fr$1()(),sd$1(12,1),pr(13,`span`,15)(14,`bx-visual-transition`,16),Xl$1(15,Lc,2,1,`ng-template`),Fr$1()()(),Ql$1(16,Ac,2,4,`button`,17),Fr$1(),Ql$1(17,eu,2,9,null,18),sd$1(18,2,Mc),sd$1(19,3,Nc),Fr$1()),e&2){let o;hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`has-clear`,n.showClear()),Gl$1(),Xt(`has-label`,!!n.label())(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),hr$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,n.resolvedTooltipOnTruncate()?n.selectionDisplay()===`tags`?n.selectedOptionLabel():n.truncatedSelectionTooltip():``)(`bxTooltipHover`,n.selectionDisplay()!==`tags`)(`bxTooltipTouch`,n.selectionDisplay()===`tags`?`none`:`longpress`)(`id`,n.controlId())(`disabled`,n.disabled()),br(`aria-haspopup`,n.hasOptionActions()?`grid`:`listbox`)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.required())(`aria-readonly`,n.isReadonly())(`aria-busy`,n.loading()||n.pending()||n.isSearching())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isPanelAttached()?n.controlId()+`-options`:null),Gl$1(4),Jl$1(n.label()?6:-1),Gl$1(),Xt(`is-placeholder`,!n.selectedOptionLabel()),hr$1(`bxTruncate`,!(n.selectionDisplay()===`tags`&&n.selectedOptions().length)&&!n.triggerTemplate()),Gl$1(2),Jl$1((o=n.triggerTemplate())?9:n.selectionDisplay()===`tags`&&n.selectedOptions().length?10:11,o),Gl$1(5),hr$1(`value`,n.loading()||n.pending()||n.isSearching()),Gl$1(2),Jl$1(n.showClear()?16:-1),Gl$1(),Jl$1(n.isPanelAttached()?17:-1)}},dependencies:[VC,Ve,Fu$1,bD,VR,BR,$b$1,ge,Ne,xD,hn,at,Tt,Ma,ar,zt,Xs$1,At,ft],styles:[`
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
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 6px;
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  background: var(--%NS%bx-scroll-bg);
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: var(--%NS%bx-scroll-thumb);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {
  background: var(--%NS%bx-scroll-thumb-hover);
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
}`]})};var tu=[`nativeInput`];var nu=[`thumb`];var iu=[`track`];var ou=[`*`,[[`bx-error`]],[[`bx-hint`]]];var au=[`*`,`bx-error`,`bx-hint`];var ru=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var su=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function lu(i,t){i&1&&(pr(0,`span`,10),P1(1,`*`),Fr$1())}var rs=class i extends cn{bxA11yService=b(Fo$1);nativeInput=r4(`nativeInput`);thumb=r4(`thumb`);track=r4(`track`);motion;drag;paintedPosition=0;suppressTrackClick=!1;constructor(){super(),Bk(()=>{let t=this.track()?.nativeElement,e=this.displayedChecked()?1:0,n=this.bxA11yService.isReducedMotion(),o=!this.disabled()&&!this.isReadonly();if(!t)return;this.drag&&(this.drag.checked!==!!e||!o)&&this.finishDrag();let a=!this.motion;this.motion??=Wn([e],([r],[u])=>{let m=this.bxA11yService.isReducedMotion(),f=m?0:Math.abs(u),O=!m&&t.hasAttribute(`data-bx-toggle-lifted`)?Math.min(1,Math.max(f*.2,Math.abs(r-Number(this.displayedChecked()))*2)):0;this.paintedPosition=r,Gn(t,{"--bx-toggle-position":String(r),"--bx-toggle-motion":String(O)}),O===0&&!this.drag&&t.removeAttribute(`data-bx-toggle-lifted`)},xo$1.elastic),this.drag||this.motion.retarget([e],a||n)}),this.destroyRef.onDestroy(()=>{this.motion?.destroy(),this.drag?.cleanup()})}onTrackPointerDown(t){if(this.drag||!t.isPrimary||t.button!==0||this.disabled()||this.isReadonly())return;this.suppressTrackClick=!1;let e=this.track()?.nativeElement,n=this.thumb()?.nativeElement,o=e?.ownerDocument,a=o?.defaultView;if(!e||!n||!o||!a||!(t.target instanceof a.Node))return;let r=a.getComputedStyle(n),u=e.getBoundingClientRect().width/e.offsetWidth,m=Number.parseFloat(r.getPropertyValue(`--bx-toggle-travel`))*u;if(!Number.isFinite(m)||m<=0)return;let f=t.pointerId,P=n.contains(t.target)?n:e,O=()=>this.finishDrag(),R=()=>{o.hidden&&O()},F=K=>{K.key===`Escape`&&(K.preventDefault(),K.stopPropagation(),O())};this.drag={pointerId:f,startX:t.clientX,startY:t.clientY,startPosition:this.paintedPosition,travel:r.direction===`rtl`?-m:m,checked:this.displayedChecked(),velocity:new wh(this.paintedPosition,t.timeStamp),cleanup:()=>{a.removeEventListener(`blur`,O),o.removeEventListener(`visibilitychange`,R),o.removeEventListener(`keydown`,F,!0),e.style.removeProperty(`--bx-toggle-grab`),P.hasPointerCapture(f)&&P.releasePointerCapture(f)},moved:!1},P.setPointerCapture(f),this.motion?.track([this.paintedPosition]),e.setAttribute(`data-bx-toggle-lifted`,``),e.style.setProperty(`--bx-toggle-grab`,`1`),a.addEventListener(`blur`,O),o.addEventListener(`visibilitychange`,R),o.addEventListener(`keydown`,F,!0)}onTrackPointerMove(t){let e=this.drag;if(!e||t.pointerId!==e.pointerId)return;let n=Math.abs(t.clientX-e.startX),o=Math.abs(t.clientY-e.startY);if(!e.moved&&o>=3&&o>n){this.finishDrag();return}!e.moved&&n<3||(e.moved||(e.moved=!0,this.nativeInput()?.nativeElement.focus({preventScroll:!0})),this.previewDrag(e,t))}onTrackPointerEnd(t,e){let n=this.drag;if(!n||t.pointerId!==n.pointerId)return;if(e){this.finishDrag();return}if(this.disabled()||this.isReadonly()||n.checked!==this.displayedChecked()){this.finishDrag();return}if(!n.moved){this.nativeInput()?.nativeElement.focus({preventScroll:!0}),this.finishDrag(!n.checked);return}let o=this.previewDrag(n,t),a=iN(o,n.velocity.velocity(t.timeStamp),.14),r=n.checked?o>.58&&a>=.5:o>=.42||a>.5;this.finishDrag(r)}onTrackClick(t){!this.suppressTrackClick||t.detail===0||(t.preventDefault(),this.suppressTrackClick=!1)}previewDrag(t,e){let n=t.startPosition+(e.clientX-t.startX)/t.travel,o=Math.max(0,Math.min(1,n)),a=this.track()?.nativeElement;t.velocity.update(n,e.timeStamp),a?.style.setProperty(`--bx-toggle-preview`,String(o));let r=t.velocity.velocity(e.timeStamp),u=o===0||o===1?0:Math.max(-8,Math.min(8,r));return this.motion?.track([o],[u]),n}finishDrag(t){let e=this.drag,n=this.track()?.nativeElement;e&&(this.drag=void 0,this.suppressTrackClick=!0,e.cleanup(),n?.style.removeProperty(`--bx-toggle-preview`),(t===void 0||!e.moved)&&n?.removeAttribute(`data-bx-toggle-lifted`),t!==void 0&&t!==this.displayedChecked()&&(this.nativeInput()?.nativeElement.click(),e.moved||this.motion?.track([this.paintedPosition],[(Number(this.displayedChecked())-this.paintedPosition)*2])),this.motion?.retarget([this.displayedChecked()?1:0],this.bxA11yService.isReducedMotion()))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-slide-toggle`]],viewQuery:function(e,n){e&1&&Wy(n.nativeInput,tu,5)(n.thumb,nu,5)(n.track,iu,5),e&2&&rb$1(3)},features:[ht$1],ngContentSelectors:au,decls:15,vars:40,consts:[[`nativeInput`,``],[`track`,``],[`thumb`,``],[3,`control`,`inline`,`tooltip`,`loading`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-inline-wrapper`],[`type`,`checkbox`,`role`,`switch`,1,`bx-visually-hidden`,3,`click`,`change`,`blur`,`id`,`disabled`,`required`,`checked`],[1,`bx-slide-toggle-track`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`lostpointercapture`,`click`],[`bxSurface`,``,`aria-hidden`,`true`,1,`bx-slide-toggle-rail`,3,`bxSurfaceInteractive`,`bxSurfaceEmission`,`bxSurfaceEmissionStrength`],[`bxSurface`,``,`bxSurfaceLocalRefraction`,``,`aria-hidden`,`true`,1,`bx-slide-toggle-thumb`,`bx-glass-lens`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[1,`bx-inline-label`],[`aria-hidden`,`true`,1,`bx-inline-required`]],template:function(e,n){e&1&&(nd$1(ou),pr(0,`bx-form-field`,3)(1,`label`,4)(2,`input`,5,0),ho$1(`click`,function(a){return n.onReadonlyClick(a)})(`change`,function(a){return n.onToggle(a)})(`blur`,function(){return n.onBlur()}),Fr$1(),pr(4,`div`,6,1),ho$1(`pointerdown`,function(a){return n.onTrackPointerDown(a)})(`pointermove`,function(a){return n.onTrackPointerMove(a)})(`pointerup`,function(a){return n.onTrackPointerEnd(a,!1)})(`pointercancel`,function(a){return n.onTrackPointerEnd(a,!0)})(`lostpointercapture`,function(a){return n.onTrackPointerEnd(a,!0)})(`click`,function(a){return n.onTrackClick(a)}),ed$1(6,`span`,7)(7,`div`,8,2),Fr$1(),pr(9,`span`,9),sd$1(10),P1(11),Ql$1(12,lu,2,0,`span`,10),Fr$1()(),sd$1(13,1,ru),sd$1(14,2,su),Fr$1()),e&2&&(hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`loading`,n.loading())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`is-disabled`,n.disabled())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused())(`label-before`,n.labelPosition()===`before`),Gl$1(),hr$1(`id`,n.controlId())(`disabled`,n.disabled())(`required`,n.effectiveRequired())(`checked`,n.displayedChecked()),br(`name`,n.name()||null)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-readonly`,n.isReadonly())(`aria-checked`,n.displayedChecked()),Gl$1(2),Xt(`is-checked`,n.displayedChecked())(`is-invalid`,n.showError()),Gl$1(2),hr$1(`bxSurfaceInteractive`,!n.disabled()&&!n.isReadonly())(`bxSurfaceEmission`,n.showError()?`var(--bx-text-danger)`:`var(--bx-accent)`)(`bxSurfaceEmissionStrength`,n.displayedChecked()?1.1:.35),Gl$1(),hr$1(`bxSurfaceGlassiness`,n.showError()||n.disabled()||n.isReadonly()?`off`:`auto`)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1),Gl$1(4),nb$1(``,n.resolvedLabel(),` `),Gl$1(),Jl$1(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?12:-1))},dependencies:[bD,ge],styles:[`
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
}`]})};var Ri=class i{elementRef=b(ye);bxA11yService=b(Fo$1);glassiness=oe();discrete=oe(!1);displayWith=oe(String);showTickMarks=oe(!1);shell;valueLabel;tickMarks;tickList;thumb;motion;opticSurface;releaseGesture;pressed=!1;lastPosition=0;lastInputTime=0;trackWidth=0;thumbWidth=0;pointerId=null;constructor(){b(oi),$e(()=>{let n=this.bxA11yService.isReducedMotion(),o=this.glassiness()??`auto`;this.opticSurface?.update({glassiness:o,quality:`auto`,localRefraction:!0,interactive:!1,emission:!1,reducedMotion:n}),n&&this.motion?.retarget([0,0],!0)}),OI(()=>this.sync());let t=b(de),e=b(he);Kt(()=>{let n=this.elementRef.nativeElement,o=n.ownerDocument.createElement(`span`);o.className=`bx-slider-shell`;let a=n.ownerDocument.createElement(`span`);a.className=`bx-slider-thumb`,a.setAttribute(`aria-hidden`,`true`);let r=n.ownerDocument.createElement(`span`);r.className=`bx-slider-lens`,a.append(r);let u=n.ownerDocument.createElement(`span`);u.className=`bx-slider-optic`,u.hidden=!0,a.append(u),n.before(o),o.append(n,a),this.shell=o,this.thumb=a,this.motion=Wn([0,0],([k,B])=>{let X=this.bxA11yService.isReducedMotion();u.hidden=k<.01,Gn(a,{"--bx-slider-pressure":String(X?0:k),"--bx-slider-stretch":String(X?0:Math.max(0,B))})},xo$1.elastic);let m=k=>{k?.type===`visibilitychange`&&!n.ownerDocument.hidden||k&&`pointerId`in k&&k.pointerId!==this.pointerId||(this.pressed=!1,this.pointerId=null,this.motion?.retarget([0,0],this.bxA11yService.isReducedMotion()),n.ownerDocument.defaultView?.removeEventListener(`pointerup`,m,!0),n.ownerDocument.defaultView?.removeEventListener(`pointercancel`,m,!0),n.ownerDocument.defaultView?.removeEventListener(`blur`,m),n.ownerDocument.removeEventListener(`visibilitychange`,m),this.releaseGesture=void 0)},f=k=>{!k.isPrimary||k.button!==0||n.disabled||n.hasAttribute(`readonly`)||n.getAttribute(`aria-readonly`)===`true`||(this.opticSurface??=t.runOutsideAngular(()=>$n(u,{glassiness:this.glassiness()??`auto`,quality:`auto`,localRefraction:!0,interactive:!1,emission:!1,reducedMotion:this.bxA11yService.isReducedMotion()})),this.pressed=!0,this.pointerId=k.pointerId,this.lastInputTime=0,this.motion?.retarget([1,0],this.bxA11yService.isReducedMotion()),n.ownerDocument.defaultView?.addEventListener(`pointerup`,m,!0),n.ownerDocument.defaultView?.addEventListener(`pointercancel`,m,!0),n.ownerDocument.defaultView?.addEventListener(`blur`,m),n.ownerDocument.addEventListener(`visibilitychange`,m),this.releaseGesture=m)};n.addEventListener(`pointerdown`,f),n.addEventListener(`blur`,m);let P=n.ownerDocument.createElement(`span`);P.className=`bx-slider-value-label`,P.setAttribute(`aria-hidden`,`true`),o.append(P),this.valueLabel=P;let O=n.ownerDocument.createElement(`datalist`);O.id=`bx-slider-ticks-${n.id||Math.random().toString(36).slice(2)}`,o.append(O),this.tickList=O;let R=n.ownerDocument.createElement(`span`);R.className=`bx-slider-ticks`,R.setAttribute(`aria-hidden`,`true`),o.append(R),this.tickMarks=R,this.sync();let F=()=>{this.trackWidth=n.offsetWidth,this.thumbWidth=a.offsetWidth,o.style.setProperty(`--bx-slider-center-y`,`${n.offsetTop+n.offsetHeight/2}px`),o.style.setProperty(`--bx-slider-track-start`,`${n.offsetLeft}px`),o.style.setProperty(`--bx-slider-track-width`,`${n.offsetWidth}px`),Un(a),this.sync()},K=new ResizeObserver(F);t.runOutsideAngular(()=>{K.observe(n),K.observe(o),K.observe(a),F()});let te=t.runOutsideAngular(()=>tN(a,k=>{let B=k.reflectionStrength>k.strength,X=B?k.reflectionStrength:k.strength;X<=.04?(a.style.removeProperty(`--bx-slider-light-color`),a.style.removeProperty(`--bx-slider-light-strength`)):(a.style.setProperty(`--bx-slider-light-color`,B?k.reflection:k.color),a.style.setProperty(`--bx-slider-light-strength`,String(X))),a.style.setProperty(`--bx-slider-light-x`,`${B?k.reflectionX:k.x}%`),a.style.setProperty(`--bx-slider-light-y`,`${B?k.reflectionY:k.y}%`),Gn(o,{"--bx-slider-light-color":B?k.reflection:k.color,"--bx-slider-light-strength":String(Math.max(.04,X))})},n));e.onDestroy(()=>{K.disconnect(),te(),m(),n.removeEventListener(`pointerdown`,f),n.removeEventListener(`blur`,m),this.motion?.destroy(),this.opticSurface?.destroy(),this.opticSurface=void 0,n.parentNode===o?o.replaceWith(n):o.remove(),this.shell=this.thumb=void 0})})}onInput(t){let e=this.elementRef.nativeElement,n=(e.max===``?100:Number(e.max))-(e.min===``?0:Number(e.min)),o=n>0?e.valueAsNumber/n:0,a=Math.max(.008,(t.timeStamp-this.lastInputTime)/1e3),r=this.pressed&&this.lastInputTime>0?Math.min(.065,Math.abs(o-this.lastPosition)/a*.015):0;this.lastPosition=o,this.lastInputTime=t.timeStamp,this.motion?.retarget([this.pressed?1:0,r],this.bxA11yService.isReducedMotion()),this.sync()}sync(){let t=this.elementRef.nativeElement;(t.disabled||t.hasAttribute(`readonly`)||t.getAttribute(`aria-readonly`)===`true`)&&this.releaseGesture?.();let e=t.min===``?0:Number(t.min),n=t.max===``?100:Number(t.max),o=n>e?Math.max(0,Math.min(100,(t.valueAsNumber-e)/(n-e)*100)):0;if(this.shell&&this.thumbWidth>0&&this.trackWidth>0){let r=t.hasAttribute(`aria-valuemax`)?Number(t.getAttribute(`aria-valuemax`)):t.hasAttribute(`aria-valuemin`)?Number(t.getAttribute(`aria-valuemin`)):null;if(r!==null&&Number.isFinite(r)&&n>e){let u=Math.abs(r-t.valueAsNumber)/(n-e)*(this.trackWidth-this.thumbWidth),m=String(Math.max(0,Math.min(.45,u*2/this.thumbWidth-2)));this.shell.style.getPropertyValue(`--bx-slider-neighbor-limit`)!==m&&this.shell.style.setProperty(`--bx-slider-neighbor-limit`,m)}}if(this.valueLabel&&(this.valueLabel.hidden=!this.discrete(),this.valueLabel.textContent=this.displayWith()(t.valueAsNumber)),this.tickList){let r=Math.min(1e3,Math.floor((n-e)/(Number(t.step)||1))),u=`${e}:${n}:${t.step}:${this.showTickMarks()}`;if(this.tickList.dataset.range!==u&&(this.tickList.replaceChildren(),this.tickMarks?.replaceChildren(),this.tickList.dataset.range=u,this.showTickMarks()&&r>0))for(let m=0;m<=r;m++){let f=t.ownerDocument.createElement(`option`);f.value=String(e+m*(Number(t.step)||1)),this.tickList.append(f);let P=t.ownerDocument.createElement(`span`);P.className=`bx-slider-tick`,P.style.setProperty(`--bx-slider-tick-position`,String(m/r)),this.tickMarks?.append(P)}this.showTickMarks()?t.setAttribute(`list`,this.tickList.id):t.getAttribute(`list`)===this.tickList.id&&t.removeAttribute(`list`)}let a=`${Number.isFinite(o)?o:0}%`;if(t.style.getPropertyValue(`--bx-slider-progress`)!==a&&t.style.setProperty(`--bx-slider-progress`,a),this.shell){let r=String((Number.isFinite(o)?o:0)/100);this.shell.style.getPropertyValue(`--bx-slider-position`)!==r&&(this.shell.style.setProperty(`--bx-slider-position`,r),this.thumb&&Un(this.thumb))}}static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[`input`,`type`,`range`,`bxSlider`,``]],hostAttrs:[1,`bx-slider`],hostBindings:function(e,n){e&1&&ho$1(`input`,function(a){return n.onInput(a)})},inputs:{glassiness:[1,`glassiness`],discrete:[1,`discrete`],displayWith:[1,`displayWith`],showTickMarks:[1,`showTickMarks`]}})};var du=[`*`,[[`bx-error`]],[[`bx-hint`]]];var cu=[`*`,`bx-error`,`bx-hint`];var uu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var pu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var ss=class i extends Pe{groupName=F(()=>this.name()||this.controlId());focus(t){let e=this.nativeElement.querySelector(`input:checked:not(:disabled)`);e?e.focus(t):super.focus(t)}select(t){this.updateValue(t)}markTouched(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-radio-group`]],features:[Qt([{provide:Mi,useExisting:At$1(()=>i)}]),ht$1],ngContentSelectors:cu,decls:5,vars:15,consts:[[3,`control`,`label`,`hint`,`hintEnd`,`tooltip`,`hideRequiredMarker`,`subscriptSizing`,`forId`],[`role`,`radiogroup`,3,`id`]],template:function(e,n){e&1&&(nd$1(du),pr(0,`bx-form-field`,0)(1,`div`,1),sd$1(2),Fr$1(),sd$1(3,1,uu),sd$1(4,2,pu),Fr$1()),e&2&&(hr$1(`control`,n.fieldControl)(`label`,n.label())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),hr$1(`id`,n.controlId()),br(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.effectiveRequired())(`aria-readonly`,n.isReadonly()))},dependencies:[ge],styles:[`
[_nghost-%COMP%] {
  display: block;
}
[role=radiogroup][_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-radio-group-gap, 0.5rem);
  --%NS%bx-field-subscript-height: 0;
}`]})};var Li=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxPrefix`,``]],hostAttrs:[1,`bx-field-prefix`]})};var ls=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxSuffix`,``]],hostAttrs:[1,`bx-field-suffix`]})};function ds(i){let t=Number(i);return Number.isFinite(t)?Math.max(2,Math.floor(t)):2}var bu=[`summaryOverflow`];var mu=[[[``,`bxIconStart`,``],[``,`bxPrefix`,``]],[[``,`bxSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var gu=[`[bxIconStart], [bxPrefix]`,`[bxSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var hu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var fu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var cs=()=>[];var Xo=(i,t,e)=>({$implicit:i,selected:t,index:e});var ps=(i,t)=>t.value;function xu(i,t){i&1&&(pr(0,`span`,22),P1(1,`*`),Fr$1())}function vu(i,t){if(i&1&&(pr(0,`span`,12)(1,`span`,21,3),P1(3),Fr$1(),Ql$1(4,xu,2,0,`span`,22),Fr$1()),i&2){let e=Br$1();Gl$1(),hr$1(`bxTruncate`,!0),Gl$1(2),sk(e.resolvedLabel()),Gl$1(),Jl$1(e.required()&&!e.resolvedHideRequiredMarker()?4:-1)}}function yu(i,t){if(i&1&&zs$1(0,14),i&2){let e=Br$1();hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,e.triggerContext())}}function Su(i,t){if(i&1&&ed$1(0,`bx-tag`,23),i&2){let e=Br$1(2);hr$1(`text`,e.allSelectedText())(`config`,e.tagConfig())(`focusable`,!1)(`tooltipOnTruncate`,!1)}}function _u(i,t){if(i&1&&ed$1(0,`bx-tag`,24),i&2){let e=t.$implicit,n=Br$1(3);hr$1(`text`,e.label)(`config`,n.selectionTagConfig(e))(`disabled`,n.disabled()||!!e.disabled)(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function Cu(i,t){if(i&1&&ed$1(0,`bx-tag`,25),i&2){let e=Br$1(3);hr$1(`text`,e.overflowTagLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowTagTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function Mu(i,t){if(i&1&&(Xm$1(0,_u,1,5,`bx-tag`,24,ps),Ql$1(2,Cu,1,5,`bx-tag`,25)),i&2){let e=Br$1(2);Qm$1(e.visibleTags()),Gl$1(2),Jl$1(e.selectedOptions().length>e.visibleTagCount()?2:-1)}}function Nu(i,t){if(i&1&&(pr(0,`span`,15),Ql$1(1,Su,1,4,`bx-tag`,23)(2,Mu,3,1),Fr$1()),i&2){let e=Br$1();Gl$1(),Jl$1(e.selectAll()&&e.allSelectedText()?1:2)}}function wu(i,t){if(i&1&&P1(0),i&2){let e=Br$1();nb$1(` `,e.displayedSelection()||(e.isFloating()||!e.label()?e.resolvedPlaceholder():``),` `)}}function Tu(i,t){i&1&&ed$1(0,`bx-loading-spinner`,26),i&2&&hr$1(`size`,16)(`decorative`,!0)}function Pu(i,t){i&1&&ed$1(0,`bx-icon`,27)}function Ou(i,t){if(i&1&&Ql$1(0,Tu,1,2,`bx-loading-spinner`,26)(1,Pu,1,0,`bx-icon`,27),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function Iu(i,t){if(i&1){let e=ob$1();pr(0,`button`,28),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clearSelection())}),ed$1(1,`bx-icon`,29),Fr$1()}if(i&2){let e=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,e.disabled())(`bxTooltip`,e.resolvedClearTooltip()),br(`aria-label`,e.resolvedClearLabel())}}function ku(i,t){if(i&1){let e=ob$1();pr(0,`div`,32)(1,`bx-search-input`,38,6),ho$1(`search`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onSearchChange(o))})(`keydown.enter`,function(o){return o.preventDefault()}),Fr$1()()}if(i&2){let e=Br$1(3);Gl$1(),hr$1(`value`,e.searchValue())(`compact`,!0)(`placeholder`,e.resolvedSearchPlaceholder())(`ariaLabel`,e.resolvedSearchPlaceholder())}}function Du(i,t){if(i&1){let e=ob$1();pr(0,`button`,39),ho$1(`click`,function(){ol$1(e);let o=Br$1(3);return rl$1(o.toggleSelectAll())}),ed$1(1,`bx-checkbox-indicator`,40),P1(2),Fr$1()}if(i&2){let e=Br$1(3);hr$1(`disabled`,e.disabled()||e.isReadonly()),br(`aria-checked`,e.selectAllChecked()?`true`:e.someSelected()?`mixed`:`false`),Gl$1(),hr$1(`checked`,e.selectAllChecked())(`indeterminate`,!e.selectAllChecked()&&e.someSelected())(`disabled`,e.disabled()),Gl$1(),nb$1(` `,e.resolvedSelectAllLabel(),` `)}}function Eu(i,t){if(i&1&&(pr(0,`div`,41)(1,`span`),P1(2),Fr$1()()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);hr$1(`id`,a.controlId()+`-group-`+o),br(`role`,a.hasOptionActions()?`row`:null),Gl$1(),br(`role`,a.hasOptionActions()?`columnheader`:null),Gl$1(),sk(n.resolvedGroup)}}function Ru(i,t){if(i&1&&(pr(0,`span`,46),zs$1(1,14),Fr$1()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);Gl$1(),hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Xo,n,a.isSelected(n.value),o))}}function Lu(i,t){if(i&1&&ed$1(0,`bx-icon`,47),i&2){let e=Br$1().$implicit;hr$1(`name`,e.icon)}}function Au(i,t){if(i&1&&zs$1(0,14),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Xo,n,a.isSelected(n.value),o))}}function Fu(i,t){if(i&1&&P1(0),i&2){let e=Br$1().$implicit;nb$1(` `,e.resolvedStr,` `)}}function Vu(i,t){if(i&1&&(pr(0,`span`,49),zs$1(1,14),Fr$1()),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);Gl$1(),hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,X1(2,Xo,n,a.isSelected(n.value),o))}}function zu(i,t){if(i&1&&ed$1(0,`bx-icon`,50),i&2){let e=Br$1().$implicit;hr$1(`name`,e.endIcon)}}function Bu(i,t){if(i&1){let e=ob$1();Ql$1(0,Eu,3,4,`div`,41),pr(1,`div`,42)(2,`button`,43),ho$1(`click`,function(){let o=ol$1(e).$implicit,a=Br$1(3);return rl$1(a.selectOption(o))}),pr(3,`span`,44),ed$1(4,`bx-checkbox-indicator`,45),Ql$1(5,Ru,2,6,`span`,46)(6,Lu,1,1,`bx-icon`,47),pr(7,`span`,48,7),Ql$1(9,Au,1,6,`ng-container`,14)(10,Fu,1,1),Fr$1(),Ql$1(11,Vu,2,6,`span`,49)(12,zu,1,1,`bx-icon`,50),Fr$1()()()}if(i&2){let e,n,o,a=t.$implicit,r=t.$index,u=u1(8),m=Br$1(3);Jl$1(a.resolvedGroup&&(r===0||m.filteredOptions()[r-1].resolvedGroup!==a.resolvedGroup)?0:-1),Gl$1(),Xt(`has-swipe-menu`,a.swipeMenuLabel&&(a.leftSwipeActions?.length||a.rightSwipeActions?.length)),hr$1(`leftSwipeActions`,a.leftSwipeActions??Z1(19,cs))(`rightSwipeActions`,a.rightSwipeActions??Z1(20,cs))(`swipeMenuLabel`,a.swipeMenuLabel)(`swipeFullAction`,a.swipeFullAction??!0)(`swipeDisabled`,m.disabled()||m.isReadonly()||!!a.disabled||!!a.groupDisabled),br(`role`,m.hasOptionActions()?`row`:`none`),Gl$1(),hr$1(`bxTooltip`,m.resolvedTooltipOnTruncate()&&u.truncated()?a.resolvedStr:``)(`disabled`,a.disabled||a.groupDisabled||!1),br(`role`,m.hasOptionActions()?`gridcell`:`option`)(`aria-selected`,m.isSelected(a.value)),Gl$1(2),hr$1(`checked`,m.isSelected(a.value))(`disabled`,m.disabled()||!!a.disabled||!!a.groupDisabled),Gl$1(),Jl$1((e=a.startTemplate??m.optionStartTemplate())?5:a.icon?6:-1,e),Gl$1(2),hr$1(`bxTruncate`,!m.optionTemplate()),Gl$1(2),Jl$1((n=m.optionTemplate())?9:10,n),Gl$1(2),Jl$1((o=a.endTemplate??m.optionEndTemplate())?11:a.endIcon?12:-1,o)}}function Hu(i,t){if(i&1&&(pr(0,`div`,51),P1(1),Fr$1()),i&2){let e=Br$1(4);Gl$1(),sk(e.resolvedEmptyMessage())}}function ju(i,t){if(i&1&&Ql$1(0,Hu,2,1,`div`,51),i&2){let e=Br$1(3);Jl$1(e.loading()?-1:0)}}function Wu(i,t){if(i&1&&(pr(0,`span`),P1(1),Fr$1()),i&2){let e=Br$1(4);Gl$1(),sk(e.resolvedLoadingLabel())}}function qu(i,t){i&1&&ed$1(0,`bx-loading-spinner`,26),i&2&&hr$1(`size`,20)(`decorative`,!0)}function $u(i,t){if(i&1&&(pr(0,`div`,36),Ql$1(1,Wu,2,1,`span`)(2,qu,1,2,`bx-loading-spinner`,26),Fr$1()),i&2){let e=Br$1(3);br(`aria-label`,e.resolvedLoadingLabel()||e.resolvedLoadingAriaLabel()),Gl$1(),Jl$1(e.resolvedLoadingLabel()?1:2)}}function Uu(i,t){if(i&1&&(pr(0,`div`,37),ed$1(1,`bx-loading-indicator`,52),Fr$1()),i&2){let e=Br$1(3);Gl$1(),hr$1(`size`,16)(`label`,e.loadingLabel()??e.loadingAriaLabel())}}function Gu(i,t){if(i&1){let e=ob$1();pr(0,`div`,31),ho$1(`keydown`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onPanelKey(o))}),Ql$1(1,ku,3,4,`div`,32),Ql$1(2,Du,3,6,`button`,33),pr(3,`div`,34,5),ho$1(`loadMore`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.requestMore(o))}),pr(5,`div`,35),Xm$1(6,Bu,13,21,null,null,ps,!1,ju,1,1),Fr$1(),Ql$1(9,$u,3,2,`div`,36)(10,Uu,2,2,`div`,37),Fr$1()()}if(i&2){let e=u1(4),n=Br$1(2);_1(n.panelClass()),hr$1(`bxSurfaceInteractive`,!1),Gl$1(),Jl$1(n.isSearchable()?1:-1),Gl$1(),Jl$1(n.showSelectAll()?2:-1),Gl$1(),hr$1(`loadMoreHasMore`,n.hasMore())(`loadMoreSuppressed`,n.isSearching())(`loadMoreLoading`,n.loading())(`loadMoreDisabled`,n.disabled()||n.isReadonly())(`loadMoreError`,n.loadError())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.options()),Gl$1(2),hr$1(`hidden`,n.isSearching())(`id`,n.controlId()+`-options`),br(`role`,n.hasOptionActions()?`grid`:`listbox`)(`aria-multiselectable`,!0)(`aria-label`,n.ariaLabel()||n.resolvedLabel()),Gl$1(),Qm$1(n.filteredOptions()),Gl$1(3),Jl$1(n.isSearching()?9:n.loading()&&!e.actionVisible()?10:-1)}}function Ku(i,t){if(i&1){let e=ob$1();Xl$1(0,Gu,11,20,`ng-template`,30,4,sA),ho$1(`overlayOutsideClick`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onOutsideClick(o))})(`attach`,function(){ol$1(e);let o=u1(1),a=Br$1();return rl$1(a.onPanelAttach(o))})(`detach`,function(){ol$1(e);let o=Br$1();return rl$1(o.onPanelDetach())})(`positionChange`,function(){ol$1(e);let o=Br$1();return rl$1(o.refreshPanel())})}if(i&2){let e=Br$1(),n=u1(3);hr$1(`cdkConnectedOverlayOrigin`,n)(`cdkConnectedOverlayOpen`,!0)(`cdkConnectedOverlayPositions`,e.overlayPositions)(`cdkConnectedOverlayHasBackdrop`,!1)(`cdkConnectedOverlayPush`,!0)(`cdkConnectedOverlayViewportMargin`,8)(`cdkConnectedOverlayScrollStrategy`,e.panelScrollStrategy)(`cdkConnectedOverlayUsePopover`,e.overlayPopoverLocation(n.elementRef.nativeElement))(`cdkConnectedOverlayWidth`,e.panelInlineSize(n.elementRef.nativeElement.offsetWidth))}}var us=class i extends fn{labelsAdapter=b(PC,{optional:!0});summaryOverflow=r4(`summaryOverflow`);hasSelection=F(()=>!!this.internalValue()?.length||this.selectAll());resolvedSelectAllLabel=F(()=>XJ(this.selectAllLabel(),this.labelsAdapter));selectableOptions=F(()=>this.filteredOptions().filter(t=>!t.disabled&&!t.groupDisabled));allLoadedSelected=F(()=>{let t=this.selectableOptions();return t.length>0&&t.every(e=>this.isSelected(e.value))});selectAllChecked=F(()=>this.selectAll()||this.allLoadedSelected());someSelected=F(()=>this.selectableOptions().some(t=>this.isSelected(t.value)));usesSummary=F(()=>{let t=this.internalValue()?.length??0;return this.selectionDisplay()===`tags`&&this.selectedOptions().length>this.visibleTagCount()||!!(this.selectAll()&&this.allSelectedText())||t>this.summaryThreshold()||t>=2&&(this.summaryOverflow()?.truncated()??!1)});displayedSelection=F(()=>{if(this.selectAll()&&this.allSelectedText())return XJ(this.allSelectedText(),this.labelsAdapter);if(!this.usesSummary())return this.selectedOptionLabel();let t=this.internalValue()?.length??0;return XJ(this.selectedCountText(),this.labelsAdapter,{count:t}).replaceAll(`{count}`,String(t))});resolvedAllSelectedTooltip=F(()=>{let t=this.allSelectedTooltip();return t===!1?``:t===void 0?this.resolvedTooltipOnTruncate()?this.selectedOptionLabel():``:XJ(t,this.labelsAdapter)});selectionTooltip=F(()=>this.isOpen()?``:this.selectAll()?this.resolvedAllSelectedTooltip():this.resolvedTooltipOnTruncate()?this.selectionDisplay()===`tags`||this.usesSummary()?this.selectedOptionLabel():this.truncatedSelectionTooltip():``);borderConfig=oe(void 0);allSelectedTooltip=oe(void 0);allSelectedText=oe(void 0);selectedCountText=oe(`{count} selected`);summaryThreshold=oe(2,{transform:ds});showSelectAll=oe(!0);selectAllLabel=oe(`Select all`);selectionScope=oe(void 0);selectAll=o4(!1);selectionChange=Ok();selectAllIntentChange=Ok();scope;constructor(){super(),$e(()=>{let t=this.selectionScope()??this.searchTerm(),e=this.filteredOptions(),n=this.selectAll(),o=fe(this.internalValue)??[];if(this.scope!==void 0&&t!==this.scope&&n)this.selectAll.set(!1),this.emitIntent(!1,`scope-change`,t);else if(n&&!this.disabled()&&!this.isReadonly()){let a=e.filter(r=>!r.disabled&&!r.groupDisabled&&!o.some(u=>this.compareWith()(u,r.value))).map(r=>r.value);if(a.length){let r=[...o,...a];this.updateValue(r),this.selectionChange.emit({value:r,source:`page`})}}this.scope=t})}clearSelection(){if(this.disabled()||this.isReadonly())return;let t=this.selectAll();this.selectAll.set(!1),this.clearSelectedValue([]),this.selectionChange.emit({value:[],source:`clear`}),t&&this.emitIntent(!1,`clear`)}isSelected(t){return(this.internalValue()??[]).some(e=>this.compareWith()(e,t))}toggleSelectAll(){if(this.disabled()||this.isReadonly())return;let t=!this.selectAllChecked(),e=this.selectableOptions(),n=this.internalValue()??[],o=t?[...n,...e.filter(a=>!this.isSelected(a.value)).map(a=>a.value)]:n.filter(a=>!e.some(r=>this.compareWith()(a,r.value)));this.selectAll.set(t),this.updateValue(o),this.selectionChange.emit({value:o,source:`select-all`}),this.emitIntent(t,`toggle`)}reset(){super.reset(),this.selectAll()&&(this.selectAll.set(!1),this.emitIntent(!1,`reset`))}selectOption(t){if(t.disabled||t.groupDisabled||this.disabled()||this.isReadonly())return;let e=this.isSelected(t.value),n=e?(this.internalValue()??[]).filter(o=>!this.compareWith()(o,t.value)):[...this.internalValue()??[],t.value];this.updateValue(n),this.selectionChange.emit({value:n,source:`user`}),e&&this.selectAll()&&(this.selectAll.set(!1),this.emitIntent(!1,`item-deselected`))}emitIntent(t,e,n=this.selectionScope()??this.searchTerm()){this.selectAllIntentChange.emit({selected:t,scope:n,values:this.internalValue()??[],reason:e})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-multi-select`]],viewQuery:function(e,n){e&1&&Wy(n.summaryOverflow,bu,5),e&2&&rb$1()},inputs:{borderConfig:[1,`borderConfig`],allSelectedTooltip:[1,`allSelectedTooltip`],allSelectedText:[1,`allSelectedText`],selectedCountText:[1,`selectedCountText`],summaryThreshold:[1,`summaryThreshold`],showSelectAll:[1,`showSelectAll`],selectAllLabel:[1,`selectAllLabel`],selectionScope:[1,`selectionScope`],selectAll:[1,`selectAll`]},outputs:{selectAll:`selectAllChange`,selectionChange:`selectionChange`,selectAllIntentChange:`selectAllIntentChange`},features:[ht$1],ngContentSelectors:gu,decls:23,vars:51,consts:[[`origin`,`cdkOverlayOrigin`],[`valueOverflow`,`bxTruncate`],[`summaryOverflow`,`bxTruncate`],[`labelOverflow`,`bxTruncate`],[`panelOverlay`,`cdkConnectedOverlay`],[`pagination`,`bxLoadMore`],[`searchInput`,``],[`optionText`,`bxTruncate`],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`subscriptSizing`,`forId`],[1,`bx-select-control`],[`type`,`button`,`role`,`combobox`,`cdkOverlayOrigin`,``,`bxSurface`,``,1,`bx-select-trigger`,3,`click`,`keydown`,`blur`,`bxBorder`,`bxSurfaceGlassiness`,`bxTooltip`,`bxTooltipHover`,`bxTooltipTouch`,`id`,`disabled`],[1,`bx-select-container`],[1,`bx-floating-label`],[1,`bx-select-value`,3,`bxTruncate`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`bx-selected-tags`],[`bxTruncate`,``,`aria-hidden`,`true`,1,`bx-select-measure`],[`aria-hidden`,`true`,1,`bx-select-caret`],[3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`cdkConnectedOverlay`,``,3,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[3,`bxTruncate`],[`aria-hidden`,`true`,1,`bx-field-required`],[`tooltip`,``,3,`text`,`config`,`focusable`,`tooltipOnTruncate`],[3,`text`,`config`,`disabled`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-select-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`cdkConnectedOverlay`,``,3,`overlayOutsideClick`,`attach`,`detach`,`positionChange`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayOpen`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayHasBackdrop`,`cdkConnectedOverlayPush`,`cdkConnectedOverlayViewportMargin`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayUsePopover`,`cdkConnectedOverlayWidth`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,`tabindex`,`-1`,1,`bx-select-panel`,3,`keydown`,`bxSurfaceInteractive`],[1,`bx-select-search-container`],[`type`,`button`,`role`,`checkbox`,1,`bx-select-all`,3,`disabled`],[`bxLoadMore`,``,1,`bx-select-menu-container`,3,`loadMore`,`loadMoreHasMore`,`loadMoreSuppressed`,`loadMoreLoading`,`loadMoreDisabled`,`loadMoreError`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[3,`hidden`,`id`],[`role`,`status`,1,`bx-select-search-state`],[1,`bx-select-loading`],[3,`search`,`keydown.enter`,`value`,`compact`,`placeholder`,`ariaLabel`],[`type`,`button`,`role`,`checkbox`,1,`bx-select-all`,3,`click`,`disabled`],[3,`checked`,`indeterminate`,`disabled`],[1,`bx-select-group`,3,`id`],[`bxSwipeActions`,``,1,`bx-select-option-row`,3,`leftSwipeActions`,`rightSwipeActions`,`swipeMenuLabel`,`swipeFullAction`,`swipeDisabled`],[`type`,`button`,`tabindex`,`-1`,`bxTooltipTouch`,`longpress`,1,`bx-select-option`,3,`click`,`bxTooltip`,`disabled`],[`bxSwipeContent`,``,1,`bx-select-item-inner`],[3,`checked`,`disabled`],[1,`bx-select-adornment`],[`size`,`16`,3,`name`],[1,`bx-select-option-label`,3,`bxTruncate`],[1,`bx-select-adornment`,`bx-select-adornment-end`],[`size`,`16`,1,`bx-select-adornment-end`,3,`name`],[`role`,`status`,1,`bx-select-empty`],[3,`size`,`label`]],template:function(e,n){if(e&1&&(nd$1(mu),pr(0,`bx-form-field`,8)(1,`div`,9)(2,`button`,10,0),ho$1(`click`,function(){return n.toggleOpen()})(`keydown`,function(a){return n.onTriggerKey(a)})(`blur`,function(){return n.onTriggerBlur()}),sd$1(4),pr(5,`div`,11),Ql$1(6,vu,5,3,`span`,12),pr(7,`span`,13,1),Ql$1(9,yu,1,2,`ng-container`,14)(10,Nu,3,1,`span`,15)(11,wu,1,1),Fr$1(),pr(12,`span`,16,2),P1(14),Fr$1()(),sd$1(15,1),pr(16,`span`,17)(17,`bx-visual-transition`,18),Xl$1(18,Ou,2,1,`ng-template`),Fr$1()()(),Ql$1(19,Iu,2,4,`button`,19),Fr$1(),Ql$1(20,Ku,2,9,null,20),sd$1(21,2,hu),sd$1(22,3,fu),Fr$1()),e&2){let o;hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`has-clear`,n.showClear()),Gl$1(),Xt(`has-label`,!!n.label())(`is-invalid`,n.showError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-readonly`,n.isReadonly())(`is-keyboard-focused`,n.keyboardFocused()),hr$1(`bxBorder`,n.borderConfig())(`bxSurfaceGlassiness`,n.resolvedGlassiness())(`bxTooltip`,n.selectionTooltip())(`bxTooltipHover`,n.selectionDisplay()!==`tags`||n.selectAll()&&!!n.allSelectedText())(`bxTooltipTouch`,n.selectionDisplay()===`tags`&&!(n.selectAll()&&n.allSelectedText())?`none`:`longpress`)(`id`,n.controlId())(`disabled`,n.disabled()),br(`aria-haspopup`,n.hasOptionActions()?`grid`:`listbox`)(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel()||n.resolvedLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-required`,n.required())(`aria-readonly`,n.isReadonly())(`aria-busy`,n.loading()||n.pending()||n.isSearching())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isPanelAttached()?n.controlId()+`-options`:null),Gl$1(4),Jl$1(n.label()?6:-1),Gl$1(),Xt(`is-placeholder`,!n.selectedOptionLabel()),hr$1(`bxTruncate`,!(n.selectionDisplay()===`tags`&&n.selectedOptions().length)&&!n.triggerTemplate()),Gl$1(2),Jl$1((o=n.triggerTemplate())?9:n.selectionDisplay()===`tags`&&n.selectedOptions().length?10:11,o),Gl$1(5),sk(n.selectedOptionLabel()),Gl$1(3),hr$1(`value`,n.loading()||n.pending()||n.isSearching()),Gl$1(2),Jl$1(n.showClear()?19:-1),Gl$1(),Jl$1(n.isPanelAttached()?20:-1)}},dependencies:[VC,Ve,Fu$1,bD,VR,BR,$b$1,ge,Ne,ln,xD,hn,at,Tt,Ma,ar,zt,At,ft,Xs$1],styles:[`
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
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 6px;
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  background: var(--%NS%bx-scroll-bg);
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: var(--%NS%bx-scroll-thumb);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.bx-select-menu-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {
  background: var(--%NS%bx-scroll-thumb-hover);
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
}`]})};var Ai=class i extends Ct{focus(t){this.nativeElement.focus(t)}onReadonlyInteraction(t){!this.isReadonly()||this.nativeElement.tagName!==`SELECT`||`key`in t&&t.key===`Tab`||t.preventDefault()}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵdir=ue({type:i,selectors:[[`input`,`bxInput`,``],[`textarea`,`bxInput`,``],[`select`,`bxInput`,``]],hostAttrs:[1,`bx-native-control`],hostVars:12,hostBindings:function(e,n){e&1&&ho$1(`blur`,function(){return n.markAsTouched()})(`pointerdown`,function(a){return n.onReadonlyInteraction(a)})(`click`,function(a){return n.onReadonlyInteraction(a)})(`keydown`,function(a){return n.onReadonlyInteraction(a)}),e&2&&(qy(`id`,n.controlId())(`disabled`,n.effectiveDisabled())(`required`,n.effectiveRequired()),br(`readonly`,n.isReadonly()?``:null)(`aria-readonly`,n.isReadonly())(`placeholder`,n.resolvedPlaceholder())(`name`,n.name()||null)(`aria-invalid`,n.showError())(`aria-required`,n.effectiveRequired())(`aria-describedby`,n.describedBy())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy()))},exportAs:[`bxInput`],features:[Qt([{provide:wn,useExisting:At$1(()=>i)}]),ht$1]})};var Zu=[[[`bx-error`]],[[`bx-hint`]]];var Xu=[`bx-error`,`bx-hint`];var Yu=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Qu=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Ju(i,t){if(i&1&&ed$1(0,`span`),i&2){let e=t.$implicit;jn(`inset-inline-start`,e,`%`)}}function ep(i,t){if(i&1&&(pr(0,`output`,8),P1(1),Fr$1()),i&2){let e=Br$1();Gl$1(),ik(``,e.displayWith()(e.start()),` – `,e.displayWith()(e.end()))}}var bs=class i extends Pe{i18n=b(PC,{optional:!0});start=F(()=>Math.max(this.min(),Math.min(this.max(),this.value()?.[0]??this.min())));end=F(()=>Math.max(this.start(),Math.min(this.max(),this.value()?.[1]??this.max())));startPercent=F(()=>this.max()>this.min()?(this.start()-this.min())/(this.max()-this.min())*100:0);endPercent=F(()=>this.max()>this.min()?(this.end()-this.min())/(this.max()-this.min())*100:100);resolvedStartLabel=F(()=>XJ(this.startLabel(),this.i18n));resolvedEndLabel=F(()=>XJ(this.endLabel(),this.i18n));ticks=F(()=>{let t=this.max()-this.min(),e=this.step();if(!this.showTickMarks()||!Number.isFinite(t)||!Number.isFinite(e)||t<=0||e<=0)return[];let n=Math.floor(t/e),o=Math.min(1e3,n);return o>0?Array.from({length:o+1},(a,r)=>Math.round(r*n/o)*e/t*100):[]});min=oe(0);max=oe(100);step=oe(1);discrete=oe(!1);showTickMarks=oe(!1);displayWith=oe(String);startLabel=oe(`Minimum value`);endLabel=oe(`Maximum value`);onRangeInput(t,e){let n=t.target;if(this.effectiveDisabled()||this.isReadonly()){n.value=String(e===`start`?this.start():this.end());return}let o=n.valueAsNumber,a=e===`start`?[Math.min(this.end(),o),this.end()]:[this.start(),Math.max(this.start(),o)];n.value=String(e===`start`?a[0]:a[1]),this.updateValue(a)}onReadonlyPointerDown(t){this.isReadonly()&&(t.preventDefault(),t.target.focus({preventScroll:!0}))}onReadonlyKeyDown(t){this.isReadonly()&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`,`PageUp`,`PageDown`].includes(t.key)&&t.preventDefault()}onBlur(){this.markAsTouched()}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-range-slider`]],inputs:{min:[1,`min`],max:[1,`max`],step:[1,`step`],discrete:[1,`discrete`],showTickMarks:[1,`showTickMarks`],displayWith:[1,`displayWith`],startLabel:[1,`startLabel`],endLabel:[1,`endLabel`]},features:[ht$1],ngContentSelectors:Xu,decls:13,vars:35,consts:[[3,`control`,`label`,`hint`,`hintEnd`,`tooltip`,`forId`],[`role`,`group`,1,`bx-range-slider`],[`aria-hidden`,`true`,1,`bx-range-track`],[1,`bx-range-input`],[`bxSlider`,``,`type`,`range`,3,`pointerdown`,`keydown`,`input`,`blur`,`id`,`min`,`max`,`step`,`value`,`disabled`],[`bxSlider`,``,`type`,`range`,3,`pointerdown`,`keydown`,`input`,`blur`,`min`,`max`,`step`,`value`,`disabled`],[`aria-hidden`,`true`,1,`bx-range-ticks`],[3,`inset-inline-start`],[1,`bx-range-values`]],template:function(e,n){e&1&&(nd$1(Zu),pr(0,`bx-form-field`,0)(1,`div`,1),ed$1(2,`div`,2),pr(3,`div`,3)(4,`input`,4),ho$1(`pointerdown`,function(a){return n.onReadonlyPointerDown(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`input`,function(a){return n.onRangeInput(a,`start`)})(`blur`,function(){return n.onBlur()}),Fr$1()(),pr(5,`div`,3)(6,`input`,5),ho$1(`pointerdown`,function(a){return n.onReadonlyPointerDown(a)})(`keydown`,function(a){return n.onReadonlyKeyDown(a)})(`input`,function(a){return n.onRangeInput(a,`end`)})(`blur`,function(){return n.onBlur()}),Fr$1()(),pr(7,`div`,6),Xm$1(8,Ju,1,2,`span`,7,r1),Fr$1()(),Ql$1(10,ep,2,2,`output`,8),sd$1(11,0,Yu),sd$1(12,1,Qu),Fr$1()),e&2&&(hr$1(`control`,n.fieldControl)(`label`,n.label())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`forId`,n.controlId()),Gl$1(),jn(`--%NS%bx-range-start`,n.startPercent()/100)(`--%NS%bx-range-end`,n.endPercent()/100),Xt(`is-readonly`,n.isReadonly()&&!n.disabled()),br(`aria-label`,n.ariaLabel()||n.resolvedLabel()),Gl$1(3),hr$1(`id`,n.controlId())(`min`,n.min())(`max`,n.max())(`step`,n.step())(`value`,n.start())(`disabled`,n.effectiveDisabled()),br(`aria-valuemax`,n.end())(`aria-readonly`,n.isReadonly())(`aria-label`,n.resolvedStartLabel())(`aria-valuetext`,n.displayWith()(n.start()))(`aria-describedby`,n.describedBy()),Gl$1(2),hr$1(`min`,n.min())(`max`,n.max())(`step`,n.step())(`value`,n.end())(`disabled`,n.effectiveDisabled()),br(`aria-valuemin`,n.start())(`aria-readonly`,n.isReadonly())(`aria-label`,n.resolvedEndLabel())(`aria-valuetext`,n.displayWith()(n.end()))(`aria-describedby`,n.describedBy()),Gl$1(2),Qm$1(n.ticks()),Gl$1(2),Jl$1(n.discrete()?10:-1))},dependencies:[ge,Ri],styles:[`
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
}`]})};var tp=[`panelTemplate`];var np=[`anchor`];var ip=[`nativeInput`];var op=[[[`bx-error`]],[[`bx-hint`]]];var ap=[`bx-error`,`bx-hint`];var rp=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var sp=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var lp=(i,t,e,n)=>({$implicit:i,label:t,active:e,index:n});var dp=(i,t)=>t.value;function cp(i,t){i&1&&(pr(0,`span`,16),P1(1,`*`),Fr$1())}function up(i,t){if(i&1&&(pr(0,`label`,7)(1,`span`,15),P1(2),Fr$1(),Ql$1(3,cp,2,0,`span`,16),Fr$1()),i&2){let e=Br$1();br(`for`,e.controlId()),Gl$1(2),sk(e.resolvedLabel()),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?3:-1)}}function pp(i,t){if(i&1&&(pr(0,`span`,17)(1,`span`,18),P1(2),Fr$1(),pr(3,`span`),P1(4),Fr$1()()),i&2){let e=Br$1();jn(`transform`,`translateX(`+-e.inputScroll()+`px)`),Gl$1(2),sk(e.internalValue()),Gl$1(2),sk(e.completionSuffix())}}function bp(i,t){if(i&1){let e=ob$1();pr(0,`button`,19),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clear())})(`keydown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onClearKey(o))})(`blur`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onBlur(o))}),ed$1(1,`bx-icon`,20),Fr$1()}if(i&2){let e=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),br(`aria-label`,e.resolvedClearLabel())}}function mp(i,t){i&1&&ed$1(0,`bx-loading-spinner`,13),i&2&&hr$1(`size`,16)(`decorative`,!0)}function gp(i,t){i&1&&ed$1(0,`bx-icon`,14)}function hp(i,t){if(i&1&&zs$1(0,28),i&2){let e=Br$1(),n=e.$implicit,o=e.$index,a=Br$1(3);hr$1(`ngTemplateOutlet`,t)(`ngTemplateOutletContext`,Q1(2,lp,n,n.labelText,a.activeIndex()===o,o))}}function fp(i,t){if(i&1&&P1(0),i&2){let e=Br$1().$implicit;nb$1(` `,e.labelText,` `)}}function xp(i,t){if(i&1){let e=ob$1();pr(0,`button`,27),ho$1(`mousedown`,function(o){return o.preventDefault()})(`click`,function(){let o=ol$1(e).$implicit,a=Br$1(3);return rl$1(a.selectOption(o))}),Ql$1(1,hp,1,7,`ng-container`,28)(2,fp,1,1),Fr$1()}if(i&2){let e,n=t.$implicit,o=t.$index,a=Br$1(3);Xt(`is-active`,a.activeIndex()===o),hr$1(`id`,a.controlId()+`-option-`+o)(`disabled`,n.disabled??!1),br(`aria-selected`,a.activeIndex()===o),Gl$1(),Jl$1((e=a.optionTemplate())?1:2,e)}}function vp(i,t){if(i&1&&Xm$1(0,xp,3,6,`button`,26,dp),i&2){let e=Br$1(2);Qm$1(e.filteredOptions())}}function yp(i,t){if(i&1&&(pr(0,`div`,24),ed$1(1,`bx-loading-indicator`,29),Fr$1()),i&2){let e=Br$1(2);Gl$1(),hr$1(`size`,16)(`label`,e.loadingText())}}function Sp(i,t){if(i&1&&(pr(0,`div`,25),P1(1),Fr$1()),i&2){let e=Br$1(2);Gl$1(),sk(e.resolvedEmptyText())}}function _p(i,t){if(i&1){let e=ob$1();pr(0,`div`,21)(1,`div`,22,3),ho$1(`focusout`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onBlur(o))})(`loadMore`,function(o){ol$1(e);let a=Br$1();return rl$1(a.requestMore(o))}),pr(3,`div`,23),Ql$1(4,vp,2,0),Fr$1(),Ql$1(5,yp,2,2,`div`,24)(6,Sp,2,1,`div`,25),Fr$1()()}if(i&2){let e=u1(2),n=Br$1();hr$1(`bxSurfaceInteractive`,!1),Gl$1(),hr$1(`loadMoreHasMore`,n.hasMore())(`loadMoreLoading`,n.loading())(`loadMoreError`,n.loadError())(`loadMoreSuppressed`,n.searching())(`loadMoreDisabled`,n.effectiveDisabled()||n.isReadonly())(`loadMoreConfig`,n.loadMoreConfig())(`loadMoreTemplate`,n.loadMoreTemplate())(`loadMoreRevision`,n.loadMoreRevision()??n.options()),Gl$1(2),hr$1(`id`,n.controlId()+`-listbox`),br(`aria-label`,n.ariaLabel()||n.resolvedLabel()||n.resolvedPlaceholder())(`aria-busy`,n.searching()||n.loading()),Gl$1(),Jl$1(n.searching()?-1:4),Gl$1(),Jl$1(n.searching()||n.loading()&&!e.actionVisible()?5:!n.loading()&&!n.loadError()&&!n.filteredOptions().length?6:-1)}}var ms=class i extends Pe{i18n=b(PC,{optional:!0});bxA11yService=b(Fo$1);overlay=b(Rd$1);bxOverlayPositionService=b(Dw);viewContainerRef=b(mo$1);ngZone=b(de);context=b(Fe,{optional:!0});scrollLockService=b(jw);browser=dt(b(Ue));scrollLockId=WK();opened=W(!1);inputFocused=W(!1);composing=W(!1);caretAtEnd=W(!1);panelTemplate=r4.required(`panelTemplate`);anchor=r4.required(`anchor`);nativeInput=r4.required(`nativeInput`);pagination=r4(at);labelText=r4(ft);activeIndex=W(-1);autofilled=W(!1);labelTruncated=F(()=>this.labelText()?.truncated()??!1);isBusy=F(()=>this.searching()||this.loading()||this.pending());showClear=F(()=>this.clearable()&&!!this.internalValue()&&!this.isReadonly());resolvedClearLabel=F(()=>XJ(this.clearLabel(),this.i18n));resolvedClearTooltip=F(()=>XJ(this.clearTooltip()??this.clearLabel(),this.i18n));isFloating=F(()=>this.resolvedFloatLabel()===`always`||this.inputFocused()||this.isOpen()||this.autofilled()||!!this.internalValue());inputScroll=W(0);resolvedEmptyText=F(()=>XJ(this.emptyText(),this.i18n));resolvedOptions=F(()=>this.options().map(t=>s(r({},t),{labelText:XJ(t.label??t.value,this.i18n)})));filteredOptions=F(()=>{let t=(this.internalValue()??``).toLocaleLowerCase();return this.externalFiltering()||!t?this.resolvedOptions():this.resolvedOptions().filter(e=>e.labelText.toLocaleLowerCase().includes(t)||e.value.toLocaleLowerCase().includes(t))});activeId=F(()=>this.isOpen()&&!this.searching()&&this.filteredOptions()[this.activeIndex()]&&!this.filteredOptions()[this.activeIndex()].disabled?this.controlId()+`-option-`+this.activeIndex():null);completionOption=F(()=>{let t=this.internalValue()??``;if(!this.inlineCompletion()||!this.isOpen()||!this.inputFocused()||!this.caretAtEnd()||this.composing()||this.searching()||this.effectiveDisabled()||this.isReadonly()||!t)return;let e=this.filteredOptions(),n=this.activeIndex()>=0?e[this.activeIndex()]:e.find(o=>!o.disabled&&o.value.length>t.length&&o.value.toLocaleLowerCase().startsWith(t.toLocaleLowerCase()));return n&&!n.disabled&&n.value.length>t.length&&n.value.toLocaleLowerCase().startsWith(t.toLocaleLowerCase())?n:void 0});completionSuffix=F(()=>this.completionOption()?.value.slice((this.internalValue()??``).length)??``);isOpen=this.opened.asReadonly();options=oe([]);inlineCompletion=oe(!0);clearable=oe(!0);clearLabel=oe(`Clear selection`);clearTooltip=oe(void 0);externalFiltering=oe(!1);searching=oe(!1);hasMore=oe(!1);loadError=oe(void 0);loadMoreConfig=oe({});loadMoreTemplate=oe(void 0);loadMoreRevision=oe(void 0);optionTemplate=oe(void 0);emptyText=oe(`No suggestions. You can enter your own value.`);loadingText=oe(`Loading suggestions`);autocomplete=oe(`off`);queryChange=Ok();optionSelected=Ok();loadMore=Ok();openedChange=Ok();overlayRef;subscriptions=new Te;disconnectTheme;disconnectLighting;selectionMotion;transition;presentationRevision=0;constructor(){super(),$e(()=>{let t=this.bxA11yService.isReducedMotion();this.selectionMotion?.update({reducedMotion:t})}),this.destroyRef.onDestroy(()=>this.dispose()),$e(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.isOpen()&&this.close()}),$e(()=>{this.options(),this.searching(),fe(()=>this.activeIndex.set(-1))})}open(){if(!this.browser||this.destroyRef.destroyed||this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;this.overlayRef&&this.dispose();let t=this.anchor().nativeElement,e=this.overlay.create({width:t.getBoundingClientRect().width,maxWidth:`calc(100vw - 16px)`,positionStrategy:this.bxOverlayPositionService.getElementStrategy(t,`bottom`,4),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!this.context?.useTopLayer||!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)});this.overlayRef=e,this.opened.set(!0),this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:this.anchor().nativeElement}),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>UK(t,e.overlayElement)),this.disconnectLighting=eN(e.overlayElement,t),this.subscriptions.add(this.ngZone.runOutsideAngular(()=>LK(e,t,{onOriginHidden:()=>this.ngZone.run(()=>this.close()),onPosition:()=>{let a=t.getBoundingClientRect().width;e.getConfig().width!==a&&e.updateSize({width:a})}}))),this.subscriptions.add(e.outsidePointerEvents().subscribe(a=>{t.contains(a.target)||this.close()})),this.subscriptions.add(e.keydownEvents().subscribe(a=>this.onPanelKey(a))),e.attach(new Pa(this.panelTemplate(),this.viewContainerRef)).detectChanges(),e.updatePosition();let o=e.overlayElement.querySelector(`[role="listbox"]`);o&&(this.selectionMotion=this.ngZone.runOutsideAngular(()=>sN(o,{reducedMotion:this.bxA11yService.isReducedMotion()}))),this.transition=this.ngZone.runOutsideAngular(()=>nN(t,e.overlayElement)),this.ngZone.runOutsideAngular(()=>this.transition?.enter()),this.openedChange.emit(!0)}close(){if(!this.isOpen())return;let t=this.overlayRef?.overlayElement;t?.contains(t.ownerDocument.activeElement)&&this.focus({preventScroll:!0});let e=++this.presentationRevision;this.opened.set(!1),this.scrollLockService.enableScroll(this.scrollLockId),t&&(t.inert=!0);let n=()=>{e===this.presentationRevision&&this.dispose()},o=this.transition;o&&!this.bxA11yService.isReducedMotion()?this.ngZone.runOutsideAngular(()=>o.exit()).then(n,n):n(),this.openedChange.emit(!1)}completeLoadMore(){this.pagination()?.complete()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.composing.set(!1),this.updateValue(``),this.activeIndex.set(-1),this.markAsTouched(),this.focus({preventScroll:!0}),this.queryChange.emit(``))}onInput(t){if(this.composing()||this.effectiveDisabled()||this.isReadonly())return;let e=t.target.value;this.updateValue(e),this.activeIndex.set(-1),this.updateCompletionPosition(),this.open(),this.queryChange.emit(e)}onCompositionStart(){this.composing.set(!0)}onCompositionEnd(t){this.composing.set(!1),this.onInput(t)}onFocus(){this.inputFocused.set(!0),this.updateCompletionPosition(),this.open()}updateCompletionPosition(){let t=this.nativeInput().nativeElement;this.caretAtEnd.set(t.selectionStart===t.value.length&&t.selectionEnd===t.value.length),this.inputScroll.set(t.scrollLeft)}onBlur(t){t.target===this.nativeInput().nativeElement&&this.inputFocused.set(!1);let e=t.relatedTarget;e&&(this.nativeElement.contains(e)||this.overlayRef?.overlayElement.contains(e))||queueMicrotask(()=>{if(this.destroyRef.destroyed)return;let n=this.nativeElement.ownerDocument.activeElement;this.nativeElement.contains(n)||this.overlayRef?.overlayElement.contains(n)||(this.close(),this.markAsTouched())})}onInputKey(t){if(this.composing()||t.isComposing||this.effectiveDisabled()||this.isReadonly())return;this.updateCompletionPosition();let e=this.completionOption(),o=this.nativeInput().nativeElement.ownerDocument.defaultView?.getComputedStyle(this.nativeInput().nativeElement).direction===`rtl`?`ArrowLeft`:`ArrowRight`;if(e&&!t.altKey&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&(t.key===o||t.key===`End`||t.key===`Enter`&&!this.activeId()))t.preventDefault(),this.selectOption(e);else if(t.key===`Escape`&&this.isOpen())t.preventDefault(),t.stopPropagation(),this.close();else if(t.key===`ArrowDown`||t.key===`ArrowUp`){if(t.preventDefault(),this.open(),this.searching())return;let r=this.filteredOptions().map((f,P)=>f.disabled?-1:P).filter(f=>f>=0),u=r.indexOf(this.activeIndex()),m=t.key===`ArrowDown`?(u+1)%r.length:u<0?r.length-1:(u-1+r.length)%r.length;this.activeIndex.set(r[m]??-1),this.overlayRef?.overlayElement.querySelector(`#`+this.activeId())?.scrollIntoView({block:`nearest`})}else if(t.key===`Enter`&&this.isOpen()&&this.activeId())t.preventDefault(),this.selectOption(this.filteredOptions()[this.activeIndex()]);else if(t.key===`Tab`&&this.isOpen()){if(!t.shiftKey&&this.showClear())return;this.tabToPanel(t)}}onClearKey(t){t.key===`Tab`&&!t.shiftKey&&this.isOpen()&&this.tabToPanel(t)}selectOption(t){t.disabled||this.searching()||this.effectiveDisabled()||this.isReadonly()||(this.updateValue(t.value),this.optionSelected.emit(t),this.close(),this.focus({preventScroll:!0}))}requestMore(t){let e=this.overlayRef?.overlayElement;e?.contains(e.ownerDocument.activeElement)&&this.focus({preventScroll:!0}),this.loadMore.emit(t)}onPanelKey(t){let e=t.target;t.defaultPrevented||!e||!this.overlayRef?.overlayElement.contains(e)||(t.key===`Escape`?(t.preventDefault(),t.stopPropagation(),this.close()):t.key===`Tab`&&(t.shiftKey?(t.preventDefault(),this.focus({preventScroll:!0})):this.close()))}panelAction(){return Array.from(this.overlayRef?.overlayElement.querySelectorAll(`button:not(:disabled)`)??[]).find(t=>t.tabIndex>=0&&t.getClientRects().length>0)}tabToPanel(t){let e=this.panelAction();!t.shiftKey&&e?(t.preventDefault(),e.focus()):this.close()}dispose(){++this.presentationRevision,this.selectionMotion?.destroy(),this.selectionMotion=void 0,this.transition?.destroy(),this.transition=void 0,this.opened.set(!1),this.activeIndex.set(-1),this.subscriptions.unsubscribe(),this.subscriptions=new Te,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.overlayRef?.dispose(),this.overlayRef=void 0,this.scrollLockService.enableScroll(this.scrollLockId)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-autocomplete`]],viewQuery:function(e,n){e&1&&Wy(n.panelTemplate,tp,5)(n.anchor,np,5)(n.nativeInput,ip,5)(n.pagination,at,5)(n.labelText,ft,5),e&2&&rb$1(5)},inputs:{options:[1,`options`],inlineCompletion:[1,`inlineCompletion`],clearable:[1,`clearable`],clearLabel:[1,`clearLabel`],clearTooltip:[1,`clearTooltip`],externalFiltering:[1,`externalFiltering`],searching:[1,`searching`],hasMore:[1,`hasMore`],loadError:[1,`loadError`],loadMoreConfig:[1,`loadMoreConfig`],loadMoreTemplate:[1,`loadMoreTemplate`],loadMoreRevision:[1,`loadMoreRevision`],optionTemplate:[1,`optionTemplate`],emptyText:[1,`emptyText`],loadingText:[1,`loadingText`],autocomplete:[1,`autocomplete`]},outputs:{queryChange:`queryChange`,optionSelected:`optionSelected`,loadMore:`loadMore`,openedChange:`openedChange`},features:[ht$1],ngContentSelectors:ap,decls:18,vars:53,consts:[[`anchor`,``],[`nativeInput`,``],[`panelTemplate`,``],[`pagination`,`bxLoadMore`],[3,`control`,`inline`,`tooltip`,`hint`,`hintEnd`,`hideRequiredMarker`,`subscriptSizing`,`forId`,`showLoadingIndicator`],[`bxSurface`,``,1,`bx-input-wrapper`,`bx-autocomplete-control`,3,`bxSurfaceGlassiness`],[`bxTooltipTouch`,`longpress`,`placement`,`top`,1,`bx-input-container`,`bx-autocomplete-text`,3,`bxTooltip`],[1,`bx-floating-label`],[`aria-hidden`,`true`,1,`bx-native-input`,`bx-autocomplete-completion`,3,`transform`],[`type`,`text`,`role`,`combobox`,`aria-haspopup`,`listbox`,`cdkAutofill`,``,1,`bx-native-input`,3,`input`,`focus`,`click`,`blur`,`select`,`scroll`,`keyup`,`cdkAutofill`,`keydown`,`compositionstart`,`compositionend`,`id`,`placeholder`,`value`,`disabled`,`readOnly`,`required`],[1,`bx-input-actions`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-autocomplete-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-autocomplete-caret`],[3,`size`,`decorative`],[`name`,`chevron-down`,`size`,`16`],[`bxTruncate`,``,1,`bx-input-label-text`],[`aria-hidden`,`true`,1,`bx-field-required`],[`aria-hidden`,`true`,1,`bx-native-input`,`bx-autocomplete-completion`],[1,`bx-autocomplete-prefix`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-autocomplete-clear`,3,`click`,`keydown`,`blur`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`data-bx-surface`,`glass`,1,`bx-autocomplete-panel`,3,`bxSurfaceInteractive`],[`bxLoadMore`,``,`tabindex`,`-1`,1,`bx-autocomplete-scroll`,3,`focusout`,`loadMore`,`loadMoreHasMore`,`loadMoreLoading`,`loadMoreError`,`loadMoreSuppressed`,`loadMoreDisabled`,`loadMoreConfig`,`loadMoreTemplate`,`loadMoreRevision`],[`role`,`listbox`,3,`id`],[1,`bx-autocomplete-feedback`],[`role`,`status`,1,`bx-autocomplete-feedback`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-autocomplete-option`,3,`id`,`is-active`,`disabled`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-autocomplete-option`,3,`mousedown`,`click`,`id`,`disabled`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`size`,`label`]],template:function(e,n){if(e&1){let o=ob$1();nd$1(op),pr(0,`bx-form-field`,4)(1,`div`,5,0)(3,`div`,6),eA(4,`bxTruncatedText`),Ql$1(5,up,4,3,`label`,7),Ql$1(6,pp,5,4,`span`,8),pr(7,`input`,9,1),ho$1(`input`,function(r){return n.onInput(r)})(`focus`,function(){return n.onFocus()})(`click`,function(){return ol$1(o),n.open(),rl$1(n.updateCompletionPosition())})(`blur`,function(r){return n.onBlur(r)})(`select`,function(){return n.updateCompletionPosition()})(`scroll`,function(){return n.updateCompletionPosition()})(`keyup`,function(){return n.updateCompletionPosition()})(`cdkAutofill`,function(r){return n.autofilled.set(r.isAutofilled)})(`keydown`,function(r){return n.onInputKey(r)})(`compositionstart`,function(){return n.onCompositionStart()})(`compositionend`,function(r){return n.onCompositionEnd(r)}),Fr$1()(),pr(9,`div`,10),Ql$1(10,bp,2,4,`button`,11),pr(11,`span`,12),Ql$1(12,mp,1,2,`bx-loading-spinner`,13)(13,gp,1,0,`bx-icon`,14),Fr$1()()(),sd$1(14,0,rp),sd$1(15,1,sp),Fr$1(),Xl$1(16,_p,7,14,`ng-template`,null,2,sA)}e&2&&(hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId())(`showLoadingIndicator`,!1),Gl$1(),Xt(`is-invalid`,n.showError())(`is-disabled`,n.effectiveDisabled())(`is-readonly`,n.isReadonly())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-floating`,n.isFloating())(`is-keyboard-focused`,n.keyboardFocused())(`is-open`,n.isOpen())(`has-clear`,n.showClear()),hr$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),Gl$1(2),hr$1(`bxTooltip`,nA(4,49,n.resolvedLabel(),n.labelTruncated(),n.resolvedTooltipOnTruncate())),Gl$1(2),Jl$1(n.label()?5:-1),Gl$1(),Jl$1(n.completionSuffix()?6:-1),Gl$1(),hr$1(`id`,n.controlId())(`placeholder`,n.isFloating()||!n.label()?n.resolvedPlaceholder():``)(`value`,n.internalValue()??``)(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly())(`required`,n.effectiveRequired()),br(`aria-autocomplete`,n.inlineCompletion()?`both`:`list`)(`name`,n.name()||null)(`autocomplete`,n.autocomplete())(`data-testid`,n.dataTestId())(`aria-label`,n.ariaLabel())(`aria-labelledby`,n.ariaLabelledBy())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError())(`aria-expanded`,n.isOpen())(`aria-controls`,n.isOpen()?n.controlId()+`-listbox`:null)(`aria-activedescendant`,n.activeId())(`aria-busy`,n.isBusy()),Gl$1(3),Jl$1(n.showClear()?10:-1),Gl$1(2),Jl$1(n.isBusy()?12:13))},dependencies:[Ve,ge,bD,xD,ar,zt,Ne,at,Ma,_i,At,ft,mn$1],styles:[`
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
}`]})};var Cp=(i,t)=>t.label;var Mp=(i,t)=>t.preset.id;function Np(i,t){if(i&1&&(pr(0,`div`,2),P1(1),Fr$1()),i&2){let e=Br$1().$implicit;Gl$1(),sk(e.label)}}function wp(i,t){if(i&1&&ed$1(0,`bx-icon`,6),i&2){let e=Br$1().$implicit,n=Br$1(2);hr$1(`name`,e.icon?n.iconName(e.icon):void 0)(`contentTemplate`,e.preset.iconTemplate)(`decorative`,!0)}}function Tp(i,t){if(i&1){let e=ob$1();pr(0,`button`,5),ho$1(`click`,function(){let o=ol$1(e).$implicit,a=Br$1(2);return rl$1(a.onSelect(o.preset,o.disabled))}),Ql$1(1,wp,1,3,`bx-icon`,6),pr(2,`span`,7),P1(3),Fr$1()()}if(i&2){let e=t.$implicit;Xt(`is-active`,e.active),hr$1(`disabled`,e.disabled),br(`aria-pressed`,e.active)(`aria-label`,e.description?e.label+`. `+e.description:e.label),Gl$1(),Jl$1(e.icon||e.preset.iconTemplate?1:-1),Gl$1(2),sk(e.label)}}function Pp(i,t){if(i&1&&(pr(0,`div`,1),Ql$1(1,Np,2,1,`div`,2),pr(2,`div`,3),Xm$1(3,Tp,4,7,`button`,4,Mp),Fr$1()()),i&2){let e=t.$implicit;Gl$1(),Jl$1(e.label?1:-1),Gl$1(2),Qm$1(e.items)}}var Fi=class i{i18n=b(PC,{optional:!0});groups=F(()=>{let t=this.context(),e=this.activeValue()??this.activeRange(),n=/* @__PURE__ */ new Map;for(let o of this.presets()){let a=XJ(o.label,this.i18n),r=XJ(o.group,this.i18n),u=this.resolvePreset(o,t),m={preset:o,label:a,description:XJ(o.description,this.i18n),icon:o.icon,active:u!==null&&this.sameSelection(u,e),disabled:o.disabled===!0};n.has(r)||n.set(r,{label:r,items:[]}),n.get(r)?.items.push(m)}return[...n.values()]});resolvedAriaLabel=F(()=>XJ(this.ariaLabel(),this.i18n));presets=oe.required();context=oe.required();activeValue=oe(null);activeRange=oe(null);horizontal=oe(!1,{transform:Ge});ariaLabel=oe(`Quick select`);presetSelect=Ok();iconName(t){return t}onSelect(t,e){e||this.presetSelect.emit(t)}sameSelection(t,e){return Array.isArray(t)&&Array.isArray(e)?hQ([...t].sort())===hQ([...e].sort()):BC(t)&&BC(e)?t.start===e.start&&t.end===e.end&&(!FC(t)||FC(e)&&t.kind===e.kind):hQ(t)===hQ(e)}resolvePreset(t,e){try{return t.resolve(e)}catch{return null}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-date-preset-list`]],inputs:{presets:[1,`presets`],context:[1,`context`],activeValue:[1,`activeValue`],activeRange:[1,`activeRange`],horizontal:[1,`horizontal`],ariaLabel:[1,`ariaLabel`]},outputs:{presetSelect:`presetSelect`},decls:3,vars:3,consts:[[1,`bx-preset-list`],[1,`bx-preset-group`],[1,`bx-preset-group-label`],[1,`bx-preset-items`],[`type`,`button`,1,`bx-preset-item`,3,`is-active`,`disabled`],[`type`,`button`,1,`bx-preset-item`,3,`click`,`disabled`],[`size`,`16`,1,`bx-preset-icon`,3,`name`,`contentTemplate`,`decorative`],[1,`bx-preset-label`]],template:function(e,n){e&1&&(pr(0,`nav`,0),Xm$1(1,Pp,5,1,`div`,1,Cp),Fr$1()),e&2&&(Xt(`is-horizontal`,n.horizontal()),br(`aria-label`,n.resolvedAriaLabel()),Gl$1(),Qm$1(n.groups()))},dependencies:[xD],styles:[`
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
}`]})};function Op(i,t){if(i&1&&(pr(0,`div`,1),zs$1(1,2),Fr$1()),i&2){let e=Br$1(2);hr$1(`id`,e.panelId()),br(`aria-label`,e.resolvedAriaLabel()),Gl$1(),hr$1(`ngTemplateOutlet`,t)}}function Ip(i,t){if(i&1&&Ql$1(0,Op,2,3,`div`,1),i&2){let e,n=Br$1();Jl$1((e=n.content())?0:-1,e)}}function kp(i,t){i&1&&zs$1(0,2),i&2&&hr$1(`ngTemplateOutlet`,t)}function Dp(i,t){if(i&1){let e=ob$1();pr(0,`bx-bottom-drawer`,3),uk(`openChange`,function(o){ol$1(e);let a=Br$1();return q1(a.open,o)||(a.open=o),rl$1(o)}),ho$1(`closed`,function(){ol$1(e);let o=Br$1();return rl$1(o.onDrawerClosed())}),Ql$1(1,kp,1,1,`ng-container`,2),Fr$1()}if(i&2){let e,n=Br$1();hr$1(`surfaceId`,n.panelId())(`ariaLabel`,n.resolvedAriaLabel())(`showHandle`,!0)(`showCloseButton`,!1)(`headerVisible`,!1)(`panelClass`,n.drawerClasses()),dk(`open`,n.open),Gl$1(),Jl$1((e=n.content())?1:-1,e)}}var xn=class i{overlay=b(Rd$1);bxOverlayPositionService=b(Dw);viewContainerRef=b(mo$1);ngZone=b(de);destroyRef=b(he);scrollLockService=b(jw);i18n=b(PC,{optional:!0});platformId=b(Ue);overlaySubscriptions=[];browser=dt(this.platformId);scrollLockId=WK();resolvedAriaLabel=F(()=>XJ(this.ariaLabel(),this.i18n));isDrawer=F(()=>this.presentation()===`drawer`);isInline=F(()=>this.presentation()===`inline`);drawerClasses=F(()=>`bx-picker-drawer ${this.panelClass()}`.trim());open=o4(!1);presentation=oe(`popover`);origin=oe(null);content=oe(null);ariaLabel=oe(`Picker`);panelId=oe(``);panelClass=oe(``);panelWidth=oe(``);autoFocus=oe(!0,{transform:Ge});dismissOnOutside=oe(!0,{transform:Ge});dismissOnEscape=oe(!0,{transform:Ge});dismiss=Ok();openedChange=Ok();focusTimer;disconnectTheme;disconnectLighting;disconnectOrigin;overlayRef;transition;presentationRevision=0;restoreTarget;constructor(){$e(()=>{let t=this.open(),e=this.presentation();if(this.browser)if(e===`popover`)if(t){this.attachPopover();let n=this.overlayRef?.overlayElement;n&&(n.setAttribute(`aria-label`,this.resolvedAriaLabel()),n.id=this.panelId(),n.style.inlineSize=this.panelWidth(),n.style.maxInlineSize=this.panelWidth(),this.disconnectOrigin?.reposition())}else this.detachPopover();else this.overlayRef&&this.disposePopover()}),this.destroyRef.onDestroy(()=>this.disposePopover())}onDrawerClosed(){this.dismiss.emit(),this.openedChange.emit(!1)}attachPopover(){if(this.overlayRef?.overlayElement.inert&&this.disposePopover(!1),this.overlayRef)return;let t=this.origin(),e=this.content();if(!t||!e)return;this.restoreTarget=t.ownerDocument.activeElement instanceof HTMLElement?t.ownerDocument.activeElement:t;let n=this.overlay.create({positionStrategy:this.bxOverlayPositionService.getElementStrategy(t,`bottom`,6).withFlexibleDimensions(!1),scrollStrategy:this.overlay.scrollStrategies.noop(),usePopover:!!t.closest(`dialog, [role="dialog"], [role="alertdialog"], bx-modal, bx-modal-core, [popover]`)});this.overlayRef=n,this.scrollLockService.disableScroll(this.scrollLockId,{handleTouchInput:!0,origin:t});let o=n.overlayElement;o.id=this.panelId(),o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,this.resolvedAriaLabel()),o.tabIndex=-1,o.classList.add(`bx-picker-overlay-pane`),this.panelClass()&&o.classList.add(...this.panelClass().split(/\s+/).filter(Boolean)),this.panelWidth()&&(o.style.inlineSize=this.panelWidth(),o.style.maxInlineSize=this.panelWidth()),this.disconnectTheme=this.ngZone.runOutsideAngular(()=>UK(t,o)),this.disconnectLighting=eN(o,t),n.attach(new Pa(e,this.viewContainerRef)).detectChanges(),this.disconnectOrigin=this.ngZone.runOutsideAngular(()=>LK(n,t)),this.openedChange.emit(!0),this.transition=this.ngZone.runOutsideAngular(()=>nN(t,o)),this.ngZone.runOutsideAngular(()=>this.transition?.enter());let r=n.outsidePointerEvents().subscribe(m=>{this.dismissOnOutside()&&!t.contains(m.target)&&this.dismiss.emit()}),u=n.keydownEvents().subscribe(m=>{m.key!==`Escape`||!this.dismissOnEscape()||m.defaultPrevented||(m.preventDefault(),m.stopPropagation(),this.dismiss.emit())});n.overlayElement.addEventListener(`pointerdown`,m=>m.stopPropagation()),this.overlaySubscriptions.push(r,u),this.focusTimer=setTimeout(()=>{if(!this.autoFocus()||!this.open()||this.overlayRef!==n||o.inert)return;(o.querySelector(`[data-picker-initial-focus], [data-focus-date][tabindex="0"], bx-time-wheel [role="listbox"]`)??o.querySelector(`button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])`)??o).focus({preventScroll:!0})})}detachPopover(){let t=this.overlayRef;if(!t)return;let e=t.overlayElement,n=++this.presentationRevision,o=this.transition;clearTimeout(this.focusTimer),this.restoreOwnedFocus(),e.inert=!0,this.scrollLockService.enableScroll(this.scrollLockId);let a=()=>{n===this.presentationRevision&&this.disposePopover()};o?this.ngZone.runOutsideAngular(()=>o.exit()).then(a,a):a(),this.openedChange.emit(!1)}disposePopover(t=!0){clearTimeout(this.focusTimer),t&&this.restoreOwnedFocus();for(let e of this.overlaySubscriptions.splice(0))e.unsubscribe();++this.presentationRevision,this.transition?.destroy(),this.transition=void 0,this.disconnectTheme?.(),this.disconnectTheme=void 0,this.disconnectLighting?.(),this.disconnectLighting=void 0,this.disconnectOrigin?.(),this.disconnectOrigin=void 0,this.overlayRef?.dispose(),this.overlayRef=void 0,this.scrollLockService.enableScroll(this.scrollLockId),this.restoreTarget=void 0}restoreOwnedFocus(){let t=this.overlayRef?.overlayElement;t?.contains(t.ownerDocument.activeElement)&&this.restoreTarget?.isConnected&&this.restoreTarget.focus({preventScroll:!0})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-picker-surface`]],inputs:{open:[1,`open`],presentation:[1,`presentation`],origin:[1,`origin`],content:[1,`content`],ariaLabel:[1,`ariaLabel`],panelId:[1,`panelId`],panelClass:[1,`panelClass`],panelWidth:[1,`panelWidth`],autoFocus:[1,`autoFocus`],dismissOnOutside:[1,`dismissOnOutside`],dismissOnEscape:[1,`dismissOnEscape`]},outputs:{open:`openChange`,dismiss:`dismiss`,openedChange:`openedChange`},decls:2,vars:2,consts:[[`panelStyle`,`--bx-drawer-body-padding: 0; --bx-drawer-width: 100%;`,`size`,`lg`,`maxHeight`,`92dvh`,3,`surfaceId`,`ariaLabel`,`showHandle`,`showCloseButton`,`headerVisible`,`panelClass`,`open`],[`role`,`dialog`,`tabindex`,`-1`,1,`bx-picker-inline`,3,`id`],[3,`ngTemplateOutlet`],[`panelStyle`,`--bx-drawer-body-padding: 0; --bx-drawer-width: 100%;`,`size`,`lg`,`maxHeight`,`92dvh`,3,`openChange`,`closed`,`surfaceId`,`ariaLabel`,`showHandle`,`showCloseButton`,`headerVisible`,`panelClass`,`open`]],template:function(e,n){e&1&&(Ql$1(0,Ip,1,1),Ql$1(1,Dp,2,8,`bx-bottom-drawer`,0)),e&2&&(Jl$1(n.isInline()?0:-1),Gl$1(),Jl$1(n.isDrawer()?1:-1))},dependencies:[Cl$1,Ma],styles:[`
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
}`]})};var gs={dateParse:({params:i})=>`Enter a date in the ${i.format} format.`,dateMin:({params:i})=>`The date cannot be before ${i.minFormatted}.`,dateMax:({params:i})=>`The date cannot be after ${i.maxFormatted}.`,dateOrder:({params:i})=>`The end date cannot be before the start date (${i.startFormatted}).`,dateDisabled:`This date is not selectable. Choose another date.`,dateAvailability:`Availability for this date has not been confirmed. Wait for loading to finish or retry.`,dateMinLength:({params:i})=>`Select a range of at least ${i.minLength} days.`,dateMaxLength:({params:i})=>`Select a range of at most ${i.maxLength} days.`,dateSameDay:`The start and end dates must be different.`,dateLimit:({params:i})=>`Select no more than ${i.limit} dates.`,dateIncomplete:`Enter both a start date and an end date.`,dateCrossing:`This range includes a date that cannot be selected. Choose another range.`};var hs={parse:`dateParse`,min:`dateMin`,max:`dateMax`,order:`dateOrder`,unknown:`dateAvailability`,"min-length":`dateMinLength`,"max-length":`dateMaxLength`,"same-day":`dateSameDay`,limit:`dateLimit`,incomplete:`dateIncomplete`,crossing:`dateCrossing`};function fs(i,t,e){let n=new Map(i?.filter(o=>!e.start||!e.end||o.date<e.start||o.date>e.end).map(o=>[o.date,o]));for(let o of t)n.set(o.date,o);return[...n.values()]}function Yo(i,t){if(i==null||typeof i==`string`)return i;if(Array.isArray(i)){let e=[...i].sort();return(t===`min`?e[0]:e.at(-1))??null}return BC(i)?t===`min`?i.start:i.end:null}var Rp=[`panelTemplate`];var Lp=[[[`bx-error`]],[[`bx-hint`]]];var Ap=[`bx-error`,`bx-hint`];var Fp=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Vp=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var zp=()=>[`start`,`end`];function Bp(i,t){i&1&&(pr(0,`span`,14),P1(1,`*`),Fr$1())}function Hp(i,t){if(i&1){let e=ob$1();pr(0,`input`,19),ho$1(`input`,function(o){ol$1(e);let a=Br$1().$implicit,r=Br$1(2);return rl$1(a===`start`?r.onRangeStartInput(o):r.onRangeEndInput(o))})(`blur`,function(){ol$1(e);let o=Br$1().$implicit,a=Br$1(2);return rl$1(o===`start`?a.onRangeStartBlur():a.onRangeEndBlur())})(`keydown`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onEscape(o))}),Fr$1()}if(i&2){let e=Br$1().$implicit,n=Br$1(2);hr$1(`id`,e===`start`?n.controlId():n.controlId()+`-end`)(`value`,e===`start`?n.typedStart():n.typedEnd())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly()),br(`aria-expanded`,n.isOpen())(`aria-controls`,n.isOpen()?n.controlId()+`-panel`:null)(`placeholder`,n.isFloating()?n.resolvedDatePlaceholder():``)(`aria-label`,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError()||!!n.parseError())(`aria-required`,n.effectiveRequired())}}function jp(i,t){if(i&1){let e=ob$1();pr(0,`button`,20),ho$1(`click`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onTriggerClick(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onEscape(o))}),P1(1),Fr$1()}if(i&2){let e=Br$1().$implicit,n=Br$1(2);hr$1(`id`,e===`start`?n.controlId():n.controlId()+`-end`)(`disabled`,n.effectiveDisabled()),br(`aria-label`,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel())(`aria-expanded`,n.isOpen())(`aria-describedby`,n.describedBy())(`aria-invalid`,n.showError()||!!n.parseError())(`aria-readonly`,n.isReadonly()),Gl$1(),nb$1(` `,e===`start`?n.displayStart():n.displayEnd(),` `)}}function Wp(i,t){if(i&1){let e=ob$1();pr(0,`div`,12)(1,`label`,13),P1(2),Ql$1(3,Bp,2,0,`span`,14),Fr$1(),Ql$1(4,Hp,1,11,`input`,15)(5,jp,2,8,`button`,16),pr(6,`button`,17),ho$1(`click`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onTriggerClick(o))}),ed$1(7,`bx-icon`,18),Fr$1()()}if(i&2){let e=t.$implicit,n=Br$1(2);Xt(`is-open`,n.isOpen())(`is-floating`,n.editable()?n.isFloating():e===`start`?!!n.displayStart():!!n.displayEnd())(`is-invalid`,n.showError()||!!n.parseError())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-readonly`,n.isReadonly())(`is-disabled`,n.effectiveDisabled())(`is-keyboard-focused`,n.keyboardFocused()),hr$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),Gl$1(),br(`for`,e===`start`?n.controlId():n.controlId()+`-end`),Gl$1(),nb$1(` `,e===`start`?n.resolvedStartLabel():n.resolvedEndLabel(),` `),Gl$1(),Jl$1(n.effectiveRequired()&&!n.resolvedHideRequiredMarker()?3:-1),Gl$1(),Jl$1(n.editable()?4:5),Gl$1(2),hr$1(`disabled`,n.effectiveDisabled()||n.isReadonly()),br(`aria-label`,n.resolvedOpenPickerLabel()),Gl$1(),hr$1(`name`,n.pickerIcon())(`contentTemplate`,n.pickerIconTemplate())(`decorative`,!0)}}function qp(i,t){if(i&1&&(pr(0,`div`,5),Xm$1(1,Wp,8,24,`div`,11,r1),Fr$1()),i&2){let e=Br$1();br(`aria-label`,e.resolvedLabel()||e.resolvedDatePlaceholder()),Gl$1(),Qm$1(Z1(1,zp))}}function $p(i,t){i&1&&(pr(0,`span`,14),P1(1,`*`),Fr$1())}function Up(i,t){if(i&1&&(pr(0,`span`,13),P1(1),Ql$1(2,$p,2,0,`span`,14),Fr$1()),i&2){let e=Br$1(2);Gl$1(),nb$1(``,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Gp(i,t){i&1&&ed$1(0,`bx-loading-spinner`,26),i&2&&hr$1(`size`,16)(`decorative`,!0)}function Kp(i,t){if(i&1&&ed$1(0,`bx-icon`,18),i&2){let e=Br$1(3);hr$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function Zp(i,t){if(i&1&&Ql$1(0,Gp,1,2,`bx-loading-spinner`,26)(1,Kp,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function Xp(i,t){if(i&1){let e=ob$1();pr(0,`div`,21),Ql$1(1,Up,3,2,`span`,13),pr(2,`input`,22),ho$1(`input`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onRangeStartInput(o))})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.onRangeStartBlur())})(`keydown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onEscape(o))}),Fr$1(),pr(3,`span`,23),P1(4),Fr$1(),pr(5,`input`,24),ho$1(`input`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onRangeEndInput(o))})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.onRangeEndBlur())})(`keydown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onRangeKeydown(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onEscape(o))}),Fr$1(),pr(6,`button`,17),ho$1(`click`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onTriggerClick(o))}),pr(7,`bx-visual-transition`,25),Xl$1(8,Zp,2,1,`ng-template`),Fr$1()()()}if(i&2){let e=Br$1();Xt(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),hr$1(`bxSurfaceGlassiness`,e.resolvedGlassiness()),Gl$1(),Jl$1(e.label()?1:-1),Gl$1(),hr$1(`value`,e.typedStart())(`id`,e.controlId())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),br(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedStartLabel():``)(`aria-describedby`,e.describedBy())(`aria-required`,e.effectiveRequired())(`aria-label`,(e.label()?e.resolvedLabel()+`, `:``)+e.resolvedStartLabel())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-readonly`,e.isReadonly()),Gl$1(),Xt(`is-concealed`,e.label()&&!e.isFloating()),Gl$1(),sk(e.settings().rangeSeparator),Gl$1(),hr$1(`value`,e.typedEnd())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),br(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedEndLabel():``)(`aria-describedby`,e.describedBy())(`aria-required`,e.effectiveRequired())(`aria-label`,(e.label()?e.resolvedLabel()+`, `:``)+e.resolvedEndLabel())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-readonly`,e.isReadonly()),Gl$1(),hr$1(`disabled`,e.effectiveDisabled()||e.isReadonly()||e.isLoading()),br(`aria-label`,e.resolvedOpenPickerLabel()),Gl$1(),hr$1(`value`,e.isLoading())}}function Yp(i,t){i&1&&(pr(0,`span`,14),P1(1,`*`),Fr$1())}function Qp(i,t){if(i&1&&(pr(0,`span`,13),P1(1),Ql$1(2,Yp,2,0,`span`,14),Fr$1()),i&2){let e=Br$1(2);Gl$1(),nb$1(``,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Jp(i,t){i&1&&ed$1(0,`bx-loading-spinner`,26),i&2&&hr$1(`size`,16)(`decorative`,!0)}function eb(i,t){if(i&1&&ed$1(0,`bx-icon`,18),i&2){let e=Br$1(3);hr$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function tb(i,t){if(i&1&&Ql$1(0,Jp,1,2,`bx-loading-spinner`,26)(1,eb,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function nb(i,t){if(i&1){let e=ob$1();pr(0,`div`,27),Ql$1(1,Qp,3,2,`span`,13),pr(2,`input`,28),ho$1(`input`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onTypedInput(o))})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.onTypedBlur())})(`keydown`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onTypedKeydown(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onEscape(o))}),Fr$1(),pr(3,`button`,17),ho$1(`click`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onTriggerClick(o))}),pr(4,`bx-visual-transition`,25),Xl$1(5,tb,2,1,`ng-template`),Fr$1()()()}if(i&2){let e=Br$1();Xt(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),hr$1(`bxSurfaceGlassiness`,e.resolvedGlassiness()),Gl$1(),Jl$1(e.label()?1:-1),Gl$1(),hr$1(`id`,e.controlId())(`value`,e.typedText())(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),br(`aria-controls`,e.isOpen()?e.controlId()+`-panel`:null)(`placeholder`,e.isFloating()||!e.label()?e.resolvedDatePlaceholder():``)(`aria-label`,e.ariaLabel()||e.resolvedLabel()||e.resolvedDatePlaceholder())(`aria-describedby`,e.describedBy())(`aria-expanded`,e.isOpen())(`aria-haspopup`,`dialog`)(`aria-invalid`,e.showError()||!!e.parseError())(`aria-required`,e.effectiveRequired())(`aria-readonly`,e.isReadonly())(`data-testid`,e.dataTestId()),Gl$1(),hr$1(`disabled`,e.effectiveDisabled()||e.isReadonly()||e.isLoading()),br(`aria-label`,e.resolvedOpenPickerLabel()),Gl$1(),hr$1(`value`,e.isLoading())}}function ib(i,t){i&1&&(pr(0,`span`,14),P1(1,`*`),Fr$1())}function ob(i,t){if(i&1&&(pr(0,`span`,13),P1(1),Ql$1(2,ib,2,0,`span`,14),Fr$1()),i&2){let e=Br$1(2);Gl$1(),nb$1(` `,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function ab(i,t){if(i&1&&ed$1(0,`bx-tag`,34),i&2){let e=t.$implicit,n=Br$1(3);hr$1(`text`,n.formatChipLabel(e))(`config`,n.tagConfig())(`focusable`,!1)(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()?void 0:!1)}}function rb(i,t){if(i&1&&ed$1(0,`bx-tag`,35),i&2){let e=Br$1(3);hr$1(`text`,e.overflowDatesLabel())(`config`,e.overflowTagConfig())(`tooltip`,e.overflowDatesTooltip())(`focusable`,!1)(`tooltipOnTruncate`,e.resolvedTooltipOnTruncate()?void 0:!1)}}function sb(i,t){if(i&1&&(pr(0,`span`,31),Xm$1(1,ab,1,4,`bx-tag`,34,r1),Ql$1(3,rb,1,5,`bx-tag`,35),Fr$1()),i&2){let e=Br$1(2);br(`aria-label`,e.resolvedSelectedDatesLabel()),Gl$1(),Qm$1(e.visibleDates()),Gl$1(2),Jl$1(e.multipleDates().length>e.visibleTagCount()?3:-1)}}function lb(i,t){if(i&1&&(pr(0,`span`,32),P1(1),Fr$1()),i&2){let e=Br$1(2);hr$1(`bxTooltip`,e.resolvedTooltipOnTruncate()?e.displayValue():``),Gl$1(),sk(e.displayValue()||(e.label()?``:e.resolvedTriggerText()))}}function db(i,t){i&1&&ed$1(0,`bx-loading-spinner`,26),i&2&&hr$1(`size`,16)(`decorative`,!0)}function cb(i,t){if(i&1&&ed$1(0,`bx-icon`,18),i&2){let e=Br$1(3);hr$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function ub(i,t){if(i&1&&Ql$1(0,db,1,2,`bx-loading-spinner`,26)(1,cb,1,3,`bx-icon`,18),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function pb(i,t){if(i&1){let e=ob$1();pr(0,`button`,29,2),ho$1(`click`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onTriggerClick(o))})(`keydown.arrowdown`,function(o){ol$1(e);let a=Br$1();return o.preventDefault(),rl$1(a.onTriggerClick(o))})(`keydown.escape`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onEscape(o))})(`blur`,function(){ol$1(e);let o=Br$1();return rl$1(o.markAsTouched())}),Ql$1(2,ob,3,2,`span`,13),pr(3,`span`,30),Ql$1(4,sb,4,2,`span`,31)(5,lb,2,2,`span`,32),Fr$1(),pr(6,`bx-visual-transition`,33),Xl$1(7,ub,2,1,`ng-template`),Fr$1()()}if(i&2){let e=Br$1();Xt(`has-label`,!!e.label())(`is-open`,e.isOpen())(`is-floating`,e.isFloating())(`is-invalid`,e.showError()||!!e.parseError())(`is-outline`,e.resolvedAppearance()===`outline`)(`is-readonly`,e.isReadonly())(`is-disabled`,e.effectiveDisabled())(`is-keyboard-focused`,e.keyboardFocused()),hr$1(`bxSurfaceGlassiness`,e.resolvedGlassiness())(`id`,e.controlId())(`disabled`,e.effectiveDisabled()),br(`aria-label`,e.ariaLabel()||e.resolvedLabel()||e.resolvedDatePlaceholder())(`aria-labelledby`,e.ariaLabelledBy())(`aria-describedby`,e.describedBy())(`aria-haspopup`,`dialog`)(`aria-expanded`,e.isOpen())(`aria-invalid`,e.showError()||!!e.parseError())(`aria-required`,e.effectiveRequired())(`aria-readonly`,e.isReadonly())(`aria-busy`,e.isLoading())(`data-testid`,e.dataTestId()),Gl$1(2),Jl$1(e.label()?2:-1),Gl$1(),Xt(`is-placeholder`,!e.displayValue()),Gl$1(),Jl$1(e.mode()===`multiple`&&e.multipleDates().length?4:5),Gl$1(2),hr$1(`value`,e.isLoading())}}function bb(i,t){if(i&1){let e=ob$1();pr(0,`button`,36),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clear())}),ed$1(1,`bx-icon`,37),Fr$1()}if(i&2){let e=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),br(`aria-label`,e.resolvedClearLabel()),Gl$1(),hr$1(`decorative`,!0)}}function mb(i,t){if(i&1){let e=ob$1();pr(0,`button`,38),ho$1(`click`,function(){let o=ol$1(e).retry;return rl$1(o())}),ed$1(1,`bx-icon`,39),P1(2),Fr$1()}if(i&2){let e=t.label;Gl$1(),hr$1(`decorative`,!0),Gl$1(),nb$1(``,e,` `)}}function gb(i,t){if(i&1){let e=ob$1();pr(0,`aside`,42)(1,`bx-date-preset-list`,45),ho$1(`presetSelect`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onPeriodPresetSelect(o))}),Fr$1()()}if(i&2){let e=Br$1(2);Gl$1(),hr$1(`presets`,e.effectivePresets())(`context`,e.presetContext())(`activeValue`,e.draftValue())(`horizontal`,e.presetsHorizontal())(`ariaLabel`,e.resolvedPresetsLabel())}}function hb(i,t){if(i&1){let e=ob$1();pr(0,`aside`,42)(1,`bx-date-preset-list`,45),ho$1(`presetSelect`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onPeriodPresetSelect(o))}),Fr$1()()}if(i&2){let e=Br$1(2);Gl$1(),hr$1(`presets`,e.effectivePresets())(`context`,e.presetContext())(`activeValue`,e.draftValue())(`horizontal`,e.presetsHorizontal())(`ariaLabel`,e.resolvedPresetsLabel())}}function fb(i,t){if(i&1){let e=ob$1();pr(0,`div`,40)(1,`div`,41),Ql$1(2,gb,2,5,`aside`,42),pr(3,`div`,43)(4,`bx-calendar`,44),ho$1(`visibleRangeChange`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onVisibleRange(o))})(`viewChange`,function(o){ol$1(e);let a=Br$1();return rl$1(a.viewChange.emit(o))})(`monthSelected`,function(o){ol$1(e);let a=Br$1();return rl$1(a.monthSelected.emit(o))})(`yearSelected`,function(o){ol$1(e);let a=Br$1();return rl$1(a.yearSelected.emit(o))})(`rangeStart`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onCalendarRangeStart(o))})(`valueChange`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onCalendarValueChange(o))})(`selectionRejected`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onSelectionRejected(o))})(`requestAvailability`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onAvailabilityRequest(o))})(`retryAvailability`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onAvailabilityRequest(o))}),Fr$1()(),Ql$1(5,hb,2,5,`aside`,42),Fr$1()()}if(i&2){let e=Br$1(),n=u1(9);Xt(`is-drawer`,e.isDrawer()),hr$1(`bxSurfaceGlassiness`,e.isDrawer()?`off`:`auto`)(`bxSurfaceInteractive`,!1),Gl$1(2),Jl$1(e.showPresets()&&e.presetsPlacement()===`start`?2:-1),Gl$1(2),hr$1(`startView`,e.startView())(`mode`,e.mode())(`value`,e.draftValue())(`viewDate`,e.viewDate())(`months`,e.calendarMonths())(`retryTemplate`,n)(`weekdayNameFormat`,e.weekdayNameFormat())(`monthNameFormat`,e.monthNameFormat())(`locale`,e.settings().locale)(`calendarId`,e.settings().calendar)(`timeZone`,e.settings().timeZone)(`weekStartsOn`,e.settings().weekStartsOn)(`minimalDaysInFirstWeek`,e.settings().minimalDaysInFirstWeek)(`min`,e.min())(`max`,e.max())(`disabledDates`,e.disabledDates())(`disabledIntervals`,e.disabledIntervals())(`disabledWeekdays`,e.disabledWeekdays())(`dateFilter`,e.dateFilter())(`crossingPolicy`,e.crossingPolicy())(`minRangeLength`,e.minRangeLength())(`maxRangeLength`,e.maxRangeLength())(`allowSameDay`,e.allowSameDay())(`selectionLimit`,e.selectionLimit())(`readOnly`,e.isReadonly()||e.effectiveDisabled())(`availability`,e.availabilityForCalendar())(`dayTemplate`,e.dayTemplate())(`showToday`,e.showToday())(`showTodayButton`,e.showTodayButton())(`todayLabel`,e.todayLabel())(`loadingLabel`,e.loadingLabel())(`retryLabel`,e.retryLabel()),Gl$1(),Jl$1(e.showPresets()&&e.presetsPlacement()===`end`?5:-1)}}var xs=class i extends Pe{bxDateTimeConfigService=b(LC);clock=b(OC);i18n=b(PC,{optional:!0});windowDimensionsService=b(Nd$1);originElement=W(null);availabilityState=W(void 0);lastDraftSignature=W(``);fieldFocused=W(!1);textEdited=W(!1);isOpen=W(!1);draftValue=W(null);viewDate=W(null);typedText=W(``);typedStart=W(``);typedEnd=W(``);parseError=W(null);settings=F(()=>this.bxDateTimeConfigService.resolve({locale:this.locale(),calendar:this.calendarId(),timeZone:this.timeZone(),weekStartsOn:this.weekStartsOn(),minimalDaysInFirstWeek:this.minimalDaysInFirstWeek(),dateFormat:this.dateFormat(),allowNaturalLanguage:this.allowNaturalLanguage()}));adapter=F(()=>this.bxDateTimeConfigService.adapter(this.settings().calendar));modeInfo=F(()=>Kh(this.mode()));formatContext=F(()=>({locale:this.settings().locale,calendar:this.adapter(),weekStartsOn:this.settings().weekStartsOn,minimalDaysInFirstWeek:this.settings().minimalDaysInFirstWeek}));presetContext=F(()=>({now:this.clock.now(),today:this.todayIso(),locale:this.settings().locale,calendar:this.adapter(),timeZone:this.settings().timeZone,weekStartsOn:this.settings().weekStartsOn,minimalDaysInFirstWeek:this.settings().minimalDaysInFirstWeek}));isDrawer=F(()=>this.surfacePresentation()===`drawer`);surfacePresentation=F(()=>{let t=this.presentation();return t!==`auto`?t:this.windowDimensionsService.isMobile()?`drawer`:`popover`});displayValue=F(()=>this.formatValue(this.isOpen()&&this.mode()!==`multiple`?this.draftValue():this.internalValue()));displayStart=F(()=>this.formatEndpoint(this.rangeStart(this.isOpen()?this.draftValue():this.internalValue())));displayEnd=F(()=>this.formatEndpoint(this.rangeEnd(this.isOpen()?this.draftValue():this.internalValue())));isRangeMode=F(()=>this.modeInfo().selection===`range`);rangeFieldLayout=F(()=>this.separateFields()&&this.isRangeMode()?`separate`:`combined`);effectivePresets=F(()=>(this.presets()??this.defaultPresets()).map(e=>s(r({},e),{resolve:n=>this.normalizePresetValue(e.resolve(n))})));showPresets=F(()=>this.presetsPlacement()!==`hidden`&&this.effectivePresets().length>0);presetsHorizontal=F(()=>this.isDrawer());calendarMonths=F(()=>{let t=this.months();return t>0?t:this.isRangeMode()&&!this.isDrawer()?2:1});availabilityForCalendar=F(()=>this.availability()??(this.resolver()?this.availabilityState():void 0));resolvedDatePlaceholder=F(()=>XJ(this.placeholder()??this.defaultPlaceholder(),this.i18n));resolvedInvalidLabel=F(()=>this.dateValidationMessage(this.parseError()??`endpoint`));resolvedTriggerText=F(()=>XJ(this.placeholder()??this.openPickerLabel(),this.i18n));resolvedOpenPickerLabel=F(()=>XJ(this.openPickerLabel(),this.i18n));resolvedClearLabel=F(()=>XJ(this.clearLabel(),this.i18n));resolvedPresetsLabel=F(()=>XJ(this.presetsLabel(),this.i18n));resolvedStartLabel=F(()=>XJ(this.startLabel(),this.i18n));resolvedEndLabel=F(()=>XJ(this.endLabel(),this.i18n));resolvedMoreDatesLabel=F(()=>XJ(this.moreDatesLabel(),this.i18n));resolvedSelectedDatesLabel=F(()=>XJ(this.selectedDatesLabel(),this.i18n));availableDates=F(()=>this.availabilityForCalendar()?.dates??[]);showClear=F(()=>{let t=this.internalValue(),e=Array.isArray(t)?t.length>0:!!t;return this.clearable()&&(e||this.textEdited())&&!this.isReadonly()});isFloating=F(()=>!!this.displayValue()||this.editable()&&this.mode()!==`multiple`&&(this.fieldFocused()||this.isOpen()||!!this.typedText()||!!this.typedStart()||!!this.typedEnd()||this.resolvedFloatLabel()===`always`));isLoading=F(()=>this.loading()||this.availabilityForCalendar()?.loading===!0);multipleDates=F(()=>{let t=this.internalValue();return Array.isArray(t)?t:[]});visibleDates=F(()=>this.multipleDates().slice(0,this.visibleTagCount()));overflowDatesLabel=F(()=>`+${Math.max(0,this.multipleDates().length-this.visibleTagCount())}`);overflowDatesTooltip=F(()=>this.multipleDates().slice(this.visibleTagCount()).map(t=>this.formatEndpoint(t)).join(`, `));resolvedClearTooltip=F(()=>XJ(this.clearTooltip()??this.clearLabel(),this.i18n));restrictionConfig=F(()=>({min:this.min(),max:this.max(),disabledDates:this.disabledDates(),disabledIntervals:this.disabledIntervals(),disabledWeekdays:this.disabledWeekdays(),metadata:this.availableDates(),isDateDisabled:t=>!!this.dateFilter()?.(t)||(!!this.resolver()||!!this.availability())&&(!this.availabilityForCalendar()||!!this.availabilityForCalendar()?.loading||!!this.availabilityForCalendar()?.error||!this.availableDates().some(e=>e.date===t))}));panelClass=F(()=>`bx-date-panel ${this.isDrawer()?`is-drawer`:`is-popover`}`);panelWidth=F(()=>{if(this.isDrawer())return`100%`;let t=this.calendarMonths(),e=this.showPresets();return t===1?e?`min(94vw, 32rem)`:`min(94vw, 20rem)`:e?`min(94vw, 46rem)`:`min(94vw, 38rem)`});panelOrigin=F(()=>this.originElement());panelTemplate=r4(`panelTemplate`);mode=oe(`single`);pickerIconTemplate=oe(void 0);pickerIcon=oe(`calendar`);openPickerLabel=oe(`Choose date`);startAt=oe(null);startView=oe(void 0);parseFormats=oe([]);locale=oe(void 0);calendarId=oe(void 0);timeZone=oe(void 0);weekStartsOn=oe(void 0);minimalDaysInFirstWeek=oe(void 0);dateFormat=oe(void 0);allowNaturalLanguage=oe(void 0,{transform:t=>t==null?void 0:Ge(t)});editable=oe(!0,{transform:Ge});presentation=oe(`auto`);weekdayNameFormat=oe(`narrow`);monthNameFormat=oe(`short`);months=oe(0,{transform:t=>Math.trunc(Number(t))||0});separateFields=oe(!1,{transform:Ge});commitPolicy=oe(`auto`);closeOnSelect=oe(!0,{transform:Ge});clearable=oe(!0,{transform:Ge});presets=oe(void 0);presetsPlacement=oe(`start`);min=oe(void 0,{transform:t=>Yo(t,`min`)});max=oe(void 0,{transform:t=>Yo(t,`max`)});disabledDates=oe([]);disabledIntervals=oe([]);disabledWeekdays=oe([]);dateFilter=oe(void 0);crossingPolicy=oe(`reject`);minRangeLength=oe(1);maxRangeLength=oe(null);allowSameDay=oe(!0,{transform:Ge});selectionLimit=oe(null);availability=oe(void 0);resolver=oe(void 0);loadingLabel=oe(void 0);retryLabel=oe(`Retry request`);loadErrorMessage=oe(`Dates could not be loaded.`);invalidSelectionLabel=oe(void 0);applyLabel=oe(`Apply`);cancelLabel=oe(`Cancel`);clearLabel=oe(`Clear selection`);todayLabel=oe(void 0);presetsLabel=oe(`Quick select`);showToday=oe(!0,{transform:Ge});showTodayButton=oe(!0,{transform:Ge});startLabel=oe(`Start date`);endLabel=oe(`End date`);moreDatesLabel=oe(`more`);selectedDatesLabel=oe(`Selected dates`);clearTooltip=oe(void 0);visibleTagCount=oe(1,{transform:Di});tagConfig=oe({});overflowTagConfig=oe({});dayTemplate=oe(void 0);viewChange=Ok();monthSelected=Ok();yearSelected=Ok();valueCommit=Ok();draftChange=Ok();openChange=Ok();visibleRangeChange=Ok();request=Ok();retry=Ok();parseFailed=Ok();resolverContext=``;resolverToken=0;lastRequest;closeTimer;constructor(){super(),$e(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.close()}),$e(()=>{let t=this.draftValue(),e=JSON.stringify(t??null);e!==this.lastDraftSignature()&&(this.lastDraftSignature.set(e),fe(()=>this.draftChange.emit(t)))}),$e(()=>{this.resolver(),this.availability(),fe(()=>{++this.resolverToken,this.availabilityState.set(void 0),this.resolverContext=``;let t=this.lastRequest;this.isOpen()&&t&&this.runResolver(s(r({},t),{revision:t.revision+1}))})}),$e(()=>{let t=this.internalValue();this.fieldFocused()||this.isOpen()||this.textEdited()||(this.typedText.set(this.formatValue(t)),this.typedStart.set(this.displayStart()),this.typedEnd.set(this.displayEnd()))}),this.destroyRef.onDestroy(()=>{++this.resolverToken,this.clearScheduledClose()})}reset(){let t=this.isOpen();this.clearScheduledClose(),this.isOpen.set(!1),super.reset(),this.clearPendingEdit(),this.fieldFocused.set(!1),this.draftValue.set(this.internalValue()),this.typedText.set(this.formatValue(this.internalValue())),this.typedStart.set(this.displayStart()),this.typedEnd.set(this.displayEnd()),t&&this.openChange.emit(!1)}open(){if(this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;this.clearScheduledClose(),this.draftValue.set(this.internalValue()),this.viewDate.set(this.startAt());let t=this.originElement();this.originElement.set(t?.isConnected&&this.nativeElement.contains(t)?t:this.nativeElement.querySelector(`.bx-date-trigger`)),this.isOpen.set(!0),this.openChange.emit(!0)}close(){this.isOpen()&&(this.clearScheduledClose(),this.isOpen.set(!1),this.markAsTouched(),this.openChange.emit(!1))}apply(){let t=this.draftValue();this.effectiveDisabled()||this.isReadonly()||t!==null&&!Array.isArray(t)&&!this.isDraftComplete(t)||this.commitDraft(t)&&this.close()}cancel(){this.draftValue.set(this.internalValue()),this.parseError()||(this.textEdited.set(!1),this.typedText.set(this.formatValue(this.internalValue())),this.typedStart.set(this.formatEndpoint(this.rangeStart(this.internalValue()))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(this.internalValue())))),this.close()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.draftValue.set(null),this.clearPendingEdit(),this.parseError.set(null),this.updateValue(null),this.valueCommit.emit(null),this.close(),this.focus({preventScroll:!0}))}goToToday(){this.viewDate.set(this.todayIso())}reloadAvailability(){this.effectiveDisabled()||this.isReadonly()||this.availabilityForCalendar()?.loading||(this.isOpen()?this.lastRequest&&this.onAvailabilityRequest(s(r({},this.lastRequest),{revision:this.lastRequest.revision+1,source:`initial`})):this.open())}retryAvailability(){if(!this.lastRequest)return;let t=s(r({},this.lastRequest),{revision:this.lastRequest.revision+1,source:`retry`});this.retry.emit(t),this.runResolver(t)}clearPendingEdit(){super.clearPendingEdit(),this.typedText.set(``),this.typedStart.set(``),this.typedEnd.set(``),this.textEdited.set(!1),this.parseError.set(null)}onFieldFocus(){this.fieldFocused.set(!0)}onFieldBlur(t){t.relatedTarget instanceof Node&&this.nativeElement.contains(t.relatedTarget)||(this.fieldFocused.set(!1),this.markAsTouched())}onEscape(t){this.isOpen()&&(t.preventDefault(),this.cancel())}onTriggerClick(t){if(this.isReadonly())return;let e=t.currentTarget;e instanceof HTMLElement&&this.originElement.set(e.closest(`.bx-date-field`)??e),this.isOpen()?this.close():this.open()}onCalendarRangeStart(t){this.clearScheduledClose(),this.draftValue.set({start:t,end:null}),this.typedStart.set(this.formatEndpoint(t)),this.typedEnd.set(``),this.parseError.set(null)}onCalendarValueChange(t){this.draftValue.set(t),this.textEdited.set(!1),this.parseError.set(null),this.editable()&&(this.typedText.set(this.formatValue(t)),BC(t)&&(this.typedStart.set(this.formatEndpoint(t.start)),this.typedEnd.set(this.formatEndpoint(t.end)))),this.maybeImmediateCommit(t)}onPeriodPresetSelect(t){let e=this.safeResolvePreset(t);e&&(this.draftValue.set(e),this.editable()&&this.typedText.set(this.formatValue(e)),this.onCalendarValueChange(e))}onTypedInput(t){let e=t.target;this.textEdited.set(!0),this.typedText.set(e.value),this.parseError.set(null)}onTypedBlur(){this.commitTypedValue(),this.markAsTouched()}onTypedKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitTypedValue()):t.key===`ArrowDown`&&!this.isOpen()&&(t.preventDefault(),this.open())}onRangeStartInput(t){let e=t.target;this.textEdited.set(!0),this.typedStart.set(e.value),this.parseError.set(null)}onRangeEndInput(t){let e=t.target;this.textEdited.set(!0),this.typedEnd.set(e.value),this.parseError.set(null)}onRangeStartBlur(){this.commitRangeEndpoint(`start`),this.markAsTouched()}onRangeEndBlur(){this.commitRangeEndpoint(`end`),this.markAsTouched()}onRangeKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitRangeEndpoint(`start`),this.commitRangeEndpoint(`end`)):t.key===`ArrowDown`&&!this.isOpen()&&(t.preventDefault(),this.open())}formatChipLabel(t){return this.formatEndpoint(t)}onSelectionRejected(t){this.parseError.set(t)}onVisibleRange(t){this.visibleRangeChange.emit(t)}onAvailabilityRequest(t){this.lastRequest=t,t.source===`retry`?this.retry.emit(t):this.request.emit(t),this.runResolver(t)}todayIso(){let t=new Intl.DateTimeFormat(`en-CA`,{timeZone:this.settings().timeZone,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(this.clock.now()),e=n=>t.find(o=>o.type===n)?.value??``;return`${e(`year`)}-${e(`month`)}-${e(`day`)}`}defaultPlaceholder(){return this.parseFormats()[0]??this.patternForMode(this.modeInfo().period)}formatValue(t){if(!t)return``;if(typeof t==`string`)return this.formatEndpoint(t);if(Array.isArray(t)){if(!t.length)return``;let e=this.formatEndpoint(t[0]),n=t.length-1;return n>0?`${e} +${n} ${this.resolvedMoreDatesLabel()}`:e}if(FC(t)){let e=this.formatEndpoint(t.start),n=this.formatEndpoint(t.end);return t.start===t.end?e:`${e} ${this.settings().rangeSeparator} ${n}`}if(BC(t)){let e=t.start?this.formatEndpoint(t.start):``,n=t.end?this.formatEndpoint(t.end):``;return e&&n?`${e} ${this.settings().rangeSeparator} ${n}`:e||n}return``}formatEndpoint(t){if(!t)return``;let e=this.modeInfo(),n=this.patternForMode(e.period);if(e.period===`week`){let o=mQ(this.mode(),t,this.settings().weekStartsOn);return o?.start&&o.end?`${yC(o.start,n,this.formatContext())} ${this.settings().rangeSeparator} ${yC(o.end,n,this.formatContext())}`:yC(t,n,this.formatContext())}return yC(t,n,this.formatContext())}patternForMode(t){return t===`month`?this.settings().monthFormat:t===`quarter`?this.settings().quarterFormat:t===`year`?this.settings().yearFormat:this.settings().dateFormat}rangeOf(t){return mQ(this.mode(),t,this.settings().weekStartsOn)}rangeStart(t){return this.rangeOf(t)?.start??null}rangeEnd(t){return this.rangeOf(t)?.end??null}isDraftComplete(t){return t?typeof t==`string`||Array.isArray(t)?!0:FC(t)||BC(t)?!!t.start&&!!t.end:!1:!1}maybeImmediateCommit(t){this.isDraftComplete(t)&&this.commitDraft(t)&&this.mode()!==`multiple`&&this.closeOnSelect()&&this.scheduleClose()}scheduleClose(){this.clearScheduledClose(),this.closeTimer=setTimeout(()=>{this.closeTimer=void 0,this.close()},120)}clearScheduledClose(){this.closeTimer!==void 0&&(clearTimeout(this.closeTimer),this.closeTimer=void 0)}commitDraft(t){if(this.effectiveDisabled()||this.isReadonly())return!1;let e=this.validateDraft(t);if(!e.valid)return this.parseError.set(e.message),this.parseFailed.emit(this.dateValidationMessage(e.message)),!1;let n=e.value??t;return this.parseError.set(null),this.textEdited.set(!1),this.draftValue.set(n),this.editable()&&(this.typedText.set(this.formatValue(n)),this.typedStart.set(this.formatEndpoint(this.rangeStart(n))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(n)))),JSON.stringify(n)!==JSON.stringify(this.internalValue())&&(this.updateValue(n),this.valueCommit.emit(n)),!0}validateDraft(t){if(t===null||Array.isArray(t)&&t.length===0)return{valid:!0,message:``};if(!this.isDraftComplete(t))return{valid:!1,message:`incomplete`};let e=typeof t==`string`&&this.modeInfo().period===`week`?Wr$1(t,`week`,this.settings().weekStartsOn):null,n=e?JN(e.start,e.end):typeof t==`string`?[t]:Array.isArray(t)?t:[],o=this.selectionLimit();for(let a of n){if(!Ce(a))return{valid:!1,message:`parse`};let r=ag$1(a,this.restrictionConfig());if(r.disabled)return{valid:!1,message:r.reason??`endpoint`}}if(Array.isArray(t)&&o!==null&&t.length>o)return{valid:!1,message:`limit`};if(BC(t)&&t.start&&t.end){if(t.start>t.end)return{valid:!1,message:`order`};let a=this.modeInfo().period===`week`?Wr$1(t.end,`week`,this.settings().weekStartsOn).end:t.end,r$7=gee(t.start,a,this.restrictionConfig(),{crossingPolicy:this.crossingPolicy(),minLength:this.minRangeLength(),maxLength:this.maxRangeLength(),allowSameDay:this.allowSameDay()});if(!r$7.valid){let u=ag$1(t.start,this.restrictionConfig()).reason??ag$1(a,this.restrictionConfig()).reason;return{valid:!1,message:r$7.reason===`endpoint`?u??`endpoint`:r$7.reason??`endpoint`}}return this.modeInfo().period===`week`&&r$7.range.end!==a?{valid:!1,message:`crossing`}:{valid:!0,message:``,value:FC(t)?t:s(r({},t),{start:r$7.range.start,end:r$7.range.end})}}return{valid:!0,message:``}}dateValidationMessage(t){let e=this.invalidSelectionLabel();if(e!==void 0)return XJ(e,this.i18n);let n=this.draftValue(),o=BC(n)?n.start:null,a={format:this.defaultPlaceholder(),min:this.min(),max:this.max(),start:o,minFormatted:this.formatEndpoint(this.min()??null),maxFormatted:this.formatEndpoint(this.max()??null),startFormatted:this.formatEndpoint(o),minLength:this.minRangeLength(),maxLength:this.maxRangeLength(),limit:this.selectionLimit()};return _t({kind:hs[t]??`dateDisabled`,context:a},this.errorMessages(),r(r({},gs),this.formSettingsService.settings().errorMessages),this.i18n)}defaultPresets(){let t=this.modeInfo(),e=t.period;return t.isRange?fee():[-1,0,1].map(n=>({id:`relative-${n}`,label:e?`${n<0?`Previous`:n>0?`Next`:`This`} ${e}`:n<0?`Yesterday`:n>0?`Tomorrow`:`Today`,resolve:o=>e===`year`?o.calendar.addYears(o.today,n,o.locale):e===`month`||e===`quarter`?o.calendar.addMonths(o.today,n*(e===`quarter`?3:1),o.locale):me(o.today,n*(e===`week`?7:1))}))}normalizePresetValue(t){if(!t)return null;let e=this.modeInfo(),n=fQ(this.mode(),t),o=n.start,a=n.end??o;if(!o||!a)return null;if(e.selection===`multiple`)return Array.isArray(t)?t:JN(o,a);let r=u=>e.period?Wr$1(u,e.period,this.settings().weekStartsOn).start:u;return e.isRange?bQ(this.mode(),r(o),r(a),this.settings().weekStartsOn):r(a)}safeResolvePreset(t){try{return this.normalizePresetValue(t.resolve(this.presetContext()))}catch{return null}}commitTypedValue(){if(!this.editable()||!this.textEdited()||this.effectiveDisabled()||this.isReadonly())return;let t=this.typedText().trim();if(!t){this.commitDraft(null);return}let e=this.parseTypedText(t);if(!e){this.parseError.set(`parse`),this.parseFailed.emit(t);return}this.draftValue.set(e),this.commitDraft(e)}commitRangeEndpoint(t){if(!this.textEdited()||!this.editable()||this.effectiveDisabled()||this.isReadonly())return;let e=this.typedStart().trim(),n=this.typedEnd().trim();if(!e&&!n){this.commitDraft(null);return}let o=e?this.parseSingleDate(e):null,a=n?this.parseSingleDate(n):null;if(e&&!o||n&&!a){this.parseError.set(`parse`),this.parseFailed.emit(t===`start`?e:n);return}let r=this.modeInfo().period,u=r&&o&&a?{start:o,end:a,kind:r}:{start:o,end:a};this.draftValue.set(u),o&&a&&this.commitDraft(u)?(this.typedStart.set(this.formatEndpoint(this.rangeStart(this.draftValue()))),this.typedEnd.set(this.formatEndpoint(this.rangeEnd(this.draftValue())))):(!o||!a)&&this.parseError.set(`incomplete`)}parseTypedText(t){let e=this.mode(),n=this.settings().rangeSeparator,o=this.modeInfo();if(o.selection===`range`){let a=t.split(n).map(m=>m.trim());if(a.length<2)return null;let r=this.parseSingleDate(a[0]),u=this.parseSingleDate(a[1]);return!r||!u?null:e===`range`?{start:r,end:u}:{start:r,end:u,kind:o.period??`month`}}if(e===`multiple`){let a=t.split(`,`).map(r=>this.parseSingleDate(r.trim()));return a.length&&a.every(r=>r!==null)?[...new Set(a)].sort():null}return this.parseSingleDate(t)}parseSingleDate(t){if(this.settings().allowNaturalLanguage){let o=TX(t,{now:this.clock.now(),timeZone:this.settings().timeZone,locale:this.settings().locale,calendar:this.adapter(),weekStartsOn:this.settings().weekStartsOn});if(o.value)return this.modeInfo().period===`week`?Wr$1(o.value,`week`,this.settings().weekStartsOn).start:o.value}let e={locale:this.settings().locale,calendar:this.adapter()};if(this.modeInfo().period===`week`){let o=t.split(this.settings().rangeSeparator),a=o.length===2?lee(o[1].trim(),this.settings().dateFormat,e).value:null,r=a?Wr$1(a,`week`,this.settings().weekStartsOn).start:null;if(r&&this.formatEndpoint(r)===t.trim())return r}let n=this.parseFormats().length?this.parseFormats():this.modeInfo().period?[this.patternForMode(this.modeInfo().period),this.settings().dateFormat]:[this.settings().dateFormat,`yyyy-MM-dd`];for(let o of n){let a=lee(t,o,e,this.modeInfo().period??void 0);if(a.value)return this.modeInfo().period===`week`?Wr$1(a.value,`week`,this.settings().weekStartsOn).start:a.value}return null}async runResolver(t){let e=this.resolver();if(!e||this.availability())return;let n=++this.resolverToken,o=`${t.calendar}|${t.locale}|${t.timeZone}`;o!==this.resolverContext&&this.availabilityState.set(void 0),this.resolverContext=o,this.availabilityState.set({dates:this.availabilityState()?.dates??[],loading:!0,revision:t.revision});try{let a=await e(t);if(n!==this.resolverToken)return;this.availabilityState.set({dates:fs(this.availabilityState()?.dates,a?.dates??[],t),loading:!1,revision:t.revision,retryable:!0})}catch{if(n!==this.resolverToken)return;this.availabilityState.set({dates:this.availabilityState()?.dates??[],loading:!1,error:this.loadErrorMessage(),retryable:!0,revision:t.revision})}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-date-picker`]],viewQuery:function(e,n){e&1&&Wy(n.panelTemplate,Rp,5),e&2&&rb$1()},inputs:{mode:[1,`mode`],pickerIconTemplate:[1,`pickerIconTemplate`],pickerIcon:[1,`pickerIcon`],openPickerLabel:[1,`openPickerLabel`],startAt:[1,`startAt`],startView:[1,`startView`],parseFormats:[1,`parseFormats`],locale:[1,`locale`],calendarId:[1,`calendarId`],timeZone:[1,`timeZone`],weekStartsOn:[1,`weekStartsOn`],minimalDaysInFirstWeek:[1,`minimalDaysInFirstWeek`],dateFormat:[1,`dateFormat`],allowNaturalLanguage:[1,`allowNaturalLanguage`],editable:[1,`editable`],presentation:[1,`presentation`],weekdayNameFormat:[1,`weekdayNameFormat`],monthNameFormat:[1,`monthNameFormat`],months:[1,`months`],separateFields:[1,`separateFields`],commitPolicy:[1,`commitPolicy`],closeOnSelect:[1,`closeOnSelect`],clearable:[1,`clearable`],presets:[1,`presets`],presetsPlacement:[1,`presetsPlacement`],min:[1,`min`],max:[1,`max`],disabledDates:[1,`disabledDates`],disabledIntervals:[1,`disabledIntervals`],disabledWeekdays:[1,`disabledWeekdays`],dateFilter:[1,`dateFilter`],crossingPolicy:[1,`crossingPolicy`],minRangeLength:[1,`minRangeLength`],maxRangeLength:[1,`maxRangeLength`],allowSameDay:[1,`allowSameDay`],selectionLimit:[1,`selectionLimit`],availability:[1,`availability`],resolver:[1,`resolver`],loadingLabel:[1,`loadingLabel`],retryLabel:[1,`retryLabel`],loadErrorMessage:[1,`loadErrorMessage`],invalidSelectionLabel:[1,`invalidSelectionLabel`],applyLabel:[1,`applyLabel`],cancelLabel:[1,`cancelLabel`],clearLabel:[1,`clearLabel`],todayLabel:[1,`todayLabel`],presetsLabel:[1,`presetsLabel`],showToday:[1,`showToday`],showTodayButton:[1,`showTodayButton`],startLabel:[1,`startLabel`],endLabel:[1,`endLabel`],moreDatesLabel:[1,`moreDatesLabel`],selectedDatesLabel:[1,`selectedDatesLabel`],clearTooltip:[1,`clearTooltip`],visibleTagCount:[1,`visibleTagCount`],tagConfig:[1,`tagConfig`],overflowTagConfig:[1,`overflowTagConfig`],dayTemplate:[1,`dayTemplate`]},outputs:{viewChange:`viewChange`,monthSelected:`monthSelected`,yearSelected:`yearSelected`,valueCommit:`valueCommit`,draftChange:`draftChange`,openChange:`openChange`,visibleRangeChange:`visibleRangeChange`,request:`request`,retry:`retry`,parseFailed:`parseFailed`},features:[ht$1],ngContentSelectors:Ap,decls:14,vars:21,consts:[[`retryAction`,``],[`panelTemplate`,``],[`trigger`,``],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`error`,`subscriptSizing`,`forId`],[1,`bx-date-field`,3,`focusin`,`focusout`],[`role`,`group`,1,`bx-date-range-fields`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,`is-range`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`type`,`button`,`bxSurface`,``,1,`bx-date-trigger`,3,`bxSurfaceGlassiness`,`has-label`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`,`id`,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-date-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[3,`dismiss`,`panelId`,`panelWidth`,`open`,`presentation`,`origin`,`content`,`ariaLabel`,`panelClass`],[`bxSurface`,``,1,`bx-date-trigger`,`is-range-endpoint`,`has-label`,3,`bxSurfaceGlassiness`,`is-open`,`is-floating`,`is-invalid`,`is-outline`,`is-readonly`,`is-disabled`,`is-keyboard-focused`],[`bxSurface`,``,1,`bx-date-trigger`,`is-range-endpoint`,`has-label`,3,`bxSurfaceGlassiness`],[1,`bx-floating-label`],[`aria-hidden`,`true`,1,`bx-field-required`],[`role`,`combobox`,`aria-autocomplete`,`none`,`aria-haspopup`,`dialog`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`aria-haspopup`,`dialog`,1,`bx-date-endpoint-value`,`bx-date-value`,3,`id`,`disabled`],[`type`,`button`,`bxFieldAction`,``,1,`bx-date-trigger-icon-button`,3,`click`,`disabled`],[`size`,`16`,3,`name`,`contentTemplate`,`decorative`],[`role`,`combobox`,`aria-autocomplete`,`none`,`aria-haspopup`,`dialog`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`aria-haspopup`,`dialog`,1,`bx-date-endpoint-value`,`bx-date-value`,3,`click`,`keydown.escape`,`id`,`disabled`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,`is-range`,3,`bxSurfaceGlassiness`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`value`,`id`,`disabled`,`readOnly`],[`aria-hidden`,`true`,1,`bx-date-range-separator`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`value`,`disabled`,`readOnly`],[`aria-hidden`,`true`,3,`value`],[3,`size`,`decorative`],[`bxSurface`,``,1,`bx-date-trigger`,`is-editable`,3,`bxSurfaceGlassiness`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,1,`bx-date-input`,3,`input`,`blur`,`keydown`,`keydown.escape`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`bxSurface`,``,1,`bx-date-trigger`,3,`click`,`keydown.arrowdown`,`keydown.escape`,`blur`,`bxSurfaceGlassiness`,`id`,`disabled`],[1,`bx-date-value`],[1,`bx-selected-tags`],[`bxTruncate`,``,3,`bxTooltip`],[`aria-hidden`,`true`,1,`bx-date-trigger-icon`,3,`value`],[3,`text`,`config`,`focusable`,`tooltipOnTruncate`],[1,`bx-overflow-tag`,3,`text`,`config`,`tooltip`,`focusable`,`tooltipOnTruncate`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-date-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`,3,`decorative`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`rotate-cw`,`size`,`16`,3,`decorative`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`bx-date-panel-content`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`],[1,`bx-date-panel-body`],[1,`bx-date-presets`],[1,`bx-date-calendar-column`],[3,`visibleRangeChange`,`viewChange`,`monthSelected`,`yearSelected`,`rangeStart`,`valueChange`,`selectionRejected`,`requestAvailability`,`retryAvailability`,`startView`,`mode`,`value`,`viewDate`,`months`,`retryTemplate`,`weekdayNameFormat`,`monthNameFormat`,`locale`,`calendarId`,`timeZone`,`weekStartsOn`,`minimalDaysInFirstWeek`,`min`,`max`,`disabledDates`,`disabledIntervals`,`disabledWeekdays`,`dateFilter`,`crossingPolicy`,`minRangeLength`,`maxRangeLength`,`allowSameDay`,`selectionLimit`,`readOnly`,`availability`,`dayTemplate`,`showToday`,`showTodayButton`,`todayLabel`,`loadingLabel`,`retryLabel`],[3,`presetSelect`,`presets`,`context`,`activeValue`,`horizontal`,`ariaLabel`]],template:function(e,n){if(e&1&&(nd$1(Lp),pr(0,`bx-form-field`,3)(1,`div`,4),ho$1(`focusin`,function(){return n.onFieldFocus()})(`focusout`,function(a){return n.onFieldBlur(a)}),Ql$1(2,qp,3,2,`div`,5)(3,Xp,9,49,`div`,6)(4,nb,6,35,`div`,7)(5,pb,8,34,`button`,8),Ql$1(6,bb,2,5,`button`,9),Fr$1(),pr(7,`bx-picker-surface`,10),ho$1(`dismiss`,function(){return n.cancel()}),Fr$1(),Xl$1(8,mb,3,2,`ng-template`,null,0,sA)(10,fb,6,38,`ng-template`,null,1,sA),sd$1(12,0,Fp),sd$1(13,1,Vp),Fr$1()),e&2){let o=u1(11);hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`error`,n.parseError()?n.resolvedInvalidLabel():n.error())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`has-clear`,n.showClear()),Gl$1(),Jl$1(n.rangeFieldLayout()===`separate`?2:n.editable()&&n.isRangeMode()&&!n.modeInfo().isPeriod?3:n.editable()&&!n.isRangeMode()&&n.mode()!==`multiple`?4:5),Gl$1(4),Jl$1(n.showClear()?6:-1),Gl$1(),hr$1(`panelId`,n.controlId()+`-panel`)(`panelWidth`,n.panelWidth())(`open`,n.isOpen())(`presentation`,n.surfacePresentation())(`origin`,n.panelOrigin())(`content`,o)(`ariaLabel`,n.resolvedLabel()||n.resolvedDatePlaceholder())(`panelClass`,n.panelClass())}},dependencies:[Ve,Fu$1,bD,Ne,_l$1,Fi,ge,xD,zt,xn,Xs$1,At,ft],styles:[`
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
}`]})};var vs=(i,t)=>t.value+`-`+i;function Sb(i,t){if(i&1){let e=ob$1();pr(0,`button`,11),ho$1(`mousedown`,function(o){return o.preventDefault()})(`click`,function(o){let a=ol$1(e).$index,r=Br$1();return rl$1(r.onOptionClick(a,o))}),P1(1),Fr$1()}if(i&2){let e=t.$implicit,n=t.$index,o=Br$1();jn(`height`,o.itemHeight(),`px`),Xt(`is-selected`,o.isSelectedAt(n))(`is-disabled`,e.disabled),hr$1(`id`,o.wheelId+`-`+n),br(`aria-hidden`,o.loopOffset()>0&&(n<o.loopOffset()||n>=o.loopOffset()*2)?!0:null)(`aria-selected`,o.isSelectedAt(n))(`aria-disabled`,e.disabled),Gl$1(),nb$1(` `,e.label,` `)}}function _b(i,t){if(i&1&&(pr(0,`span`,12),P1(1),Fr$1()),i&2){let e=t.$implicit,n=t.$index,o=Br$1();jn(`height`,o.itemHeight(),`px`),Xt(`is-selected`,o.isSelectedAt(n))(`is-disabled`,e.disabled),Gl$1(),sk(e.label)}}var Vi=class i{i18n=b(PC,{optional:!0});bxA11yService=b(Fo$1);destroyRef=b(he);position=W(0);dragging=W(!1);wheelId=`bx-time-wheel-${WK()}`;resolvedLabel=F(()=>XJ(this.label(),this.i18n));logicalIndex=F(()=>{let t=this.options().findIndex(e=>e.value===this.value());return t<0?0:t});displayOptions=F(()=>{let t=this.options();return!this.loop()||t.length<2?t:[...t,...t,...t]});loopOffset=F(()=>this.loop()&&this.options().length>1?this.options().length:0);centerOffset=F(()=>(this.visibleItems()-1)/2*this.itemHeight());viewportHeight=F(()=>this.visibleItems()*this.itemHeight());trackTransform=F(()=>`translateY(${this.centerOffset()-this.position()*this.itemHeight()}px)`);lensTransform=F(()=>`translateY(${-this.position()*this.itemHeight()}px)`);options=oe.required();value=o4(null);label=oe(`Time`);type=oe(`minute`);loop=oe(!0,{transform:Ge});disabled=oe(!1,{transform:Ge});itemHeight=oe(40);visibleItems=oe(5);activated=Ok();cancelGesture;motion;wheelTimer;wheelVelocity;wheelOptions;wheelCoordinate=0;motionPosition=0;motionVelocity=0;committedIndex=null;initialized=!1;constructor(){$e(()=>{let t=this.logicalIndex(),e=this.bxA11yService.isReducedMotion();if(!this.dragging()){if(this.committedIndex===t&&!e){this.committedIndex=null;return}this.animateTo(this.targetPhysicalIndex(t),!this.initialized),this.initialized=!0}}),this.destroyRef.onDestroy(()=>{this.cancelGesture?.(),clearTimeout(this.wheelTimer),this.motion?.destroy()})}step(t){if(this.disabled())return;this.cancelWheel();let e=this.options(),n=e.length;if(!n)return;let o=this.logicalIndex()+t,a=0;for(this.loop()?o=(o%n+n)%n:o=Math.max(0,Math.min(n-1,o));e[o]?.disabled&&a<n;)o=this.loop()?((o+Math.sign(t||1))%n+n)%n:Math.max(0,Math.min(n-1,o+Math.sign(t||1))),a+=1;this.commitIndex(o)}onOptionClick(t,e){this.disabled()||e.detail>0||this.commitIndex(this.wrapIndex(t))}isSelectedAt(t){return this.wrapIndex(t)===this.logicalIndex()}onKeydown(t){if(t.key===`Escape`&&(this.cancelGesture||this.wheelTimer)){t.preventDefault(),t.stopPropagation(),this.cancelGesture?.(),this.cancelWheel();return}if(this.disabled())return;let e=Math.max(1,Math.round(this.visibleItems()/2));if(t.key===`ArrowUp`)this.step(-1);else if(t.key===`ArrowDown`)this.step(1);else if(t.key===`PageUp`)this.step(-e);else if(t.key===`PageDown`)this.step(e);else if(t.key===`Home`)this.commitIndex(0);else if(t.key===`End`)this.commitIndex(this.options().length-1);else if(t.key===`Enter`||t.key===` `)this.activated.emit(this.value()??``);else return;t.preventDefault()}onWheel(t){if(this.disabled()||!this.options().length||t.ctrlKey||Math.abs(t.deltaX)>Math.abs(t.deltaY))return;t.preventDefault(),t.stopPropagation(),this.wheelTimer||(this.cancelGesture?.(),this.motion?.destroy(),this.motion=void 0,this.wheelOptions=this.options(),this.wheelCoordinate=0,this.wheelVelocity=new wh(0,t.timeStamp),this.dragging.set(!0));let e=t.deltaY*(t.deltaMode===1?this.itemHeight():t.deltaMode===2?this.viewportHeight():1);this.wheelCoordinate+=e,this.wheelVelocity?.update(this.wheelCoordinate,t.timeStamp),this.position.set(this.constrainPosition(this.position()+e/this.itemHeight())),clearTimeout(this.wheelTimer),this.wheelTimer=setTimeout(()=>{let n=(this.wheelVelocity?.velocity(performance.now())??0)/this.itemHeight(),o=this.disabled()||this.options()!==this.wheelOptions;if(this.wheelTimer=void 0,this.wheelVelocity=void 0,this.wheelOptions=void 0,this.dragging.set(!1),o){this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1);return}this.settlePosition(this.position(),n)},80)}onPointerDown(t){if(!t.isPrimary||t.button!==0||this.disabled()||!this.options().length)return;let e=t.currentTarget;if(!(e instanceof HTMLElement))return;this.cancelGesture?.(),this.cancelWheel();let n=this.options(),o=t.clientY,a=this.position(),r=new wh(t.clientY,t.timeStamp),u=t.pointerId,m=!1;this.motion?.destroy(),this.motion=void 0,this.dragging.set(!0),e.setPointerCapture(u);let f=F=>{if(F.pointerId!==u)return;r.update(F.clientY,F.timeStamp),Math.abs(F.clientY-o)>4&&(m=!0),F.preventDefault();let K=a+(o-F.clientY)/this.itemHeight(),te=this.constrainPosition(K);this.loop()&&(a+=te-K),this.position.set(te)},P=()=>{u=-1,e.removeEventListener(`pointermove`,f),e.removeEventListener(`pointerup`,O),e.removeEventListener(`pointercancel`,R),e.removeEventListener(`lostpointercapture`,R),this.cancelGesture=void 0,this.dragging.set(!1),e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId)},O=F=>{if(F.pointerId!==u)return;if(this.disabled()||this.options()!==n){R();return}let K=-r.velocity(F.timeStamp)/this.itemHeight(),te=this.position(),k=e.getBoundingClientRect(),B=te+(F.clientY-(k.top+k.height/2))/this.itemHeight();if(P(),!m&&this.options()[this.wrapIndex(B)]?.disabled){this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1);return}this.settlePosition(m?te:B,m?K:0)},R=()=>{P(),this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1)};this.cancelGesture=R,e.addEventListener(`pointermove`,f,{passive:!1}),e.addEventListener(`pointerup`,O),e.addEventListener(`pointercancel`,R),e.addEventListener(`lostpointercapture`,R)}commitIndex(t,e,n){let o=this.options()[t];!o||o.disabled||(this.committedIndex=t,this.animateTo(n??this.targetPhysicalIndex(t),!1,e),this.value.set(o.value),this.activated.emit(o.value))}animateTo(t,e,n){if(e||this.bxA11yService.isReducedMotion()){this.motion?.destroy(),this.motion=void 0,this.position.set(this.recenterValue(t));return}this.motion||(this.motion=Wn([this.position()],([o],[a])=>{this.motionPosition=o,this.motionVelocity=a,this.position.set(this.recenterValue(o))},xo$1.soft),this.motion.track([this.position()],[n??0])),n!==void 0&&this.motion.track([this.position()],[n]),this.motion.retarget([t],!1)}targetPhysicalIndex(t){if(!this.loop())return t;let e=this.options().length,n=this.loopOffset(),o=this.recenterValue(this.position());(this.motionPosition!==o||o!==this.position())&&(this.motion?.track([o],[this.motionVelocity]),this.position.set(o));let a=n+t,r=a;for(let u of[a-e,a+e])Math.abs(o-u)<Math.abs(o-r)&&(r=u);return r}recenterValue(t){let e=this.options().length;if(!this.loop()||e<2)return t;let n=this.loopOffset();return t>=n+e||t<n?n+((t-n)%e+e)%e:t}nearestEnabledPosition(t,e){let n=this.options().length,o=Math.round(t);for(let a=0;a<n;a++){let r=a===0?[o]:[o+a*(e||1),o-a*(e||1)];for(let u of r){let m=this.wrapIndex(u);if(!this.options()[m]?.disabled)return this.loop()?u:m}}return null}wrapIndex(t){let e=this.options().length;if(!e)return 0;let n=this.loopOffset();return this.loop()?((Math.round(t)-n)%e+e)%e:Math.max(0,Math.min(e-1,Math.round(t)-n))}constrainPosition(t){if(this.loop())return this.recenterValue(t);let e=Math.max(0,this.options().length-1),n=t<0?0:e;if(t>=0&&t<=e)return t;let o=t-n;return n+o/(1+Math.abs(o))*.75}settlePosition(t,e){let n=Math.min(12,Math.max(0,this.options().length-1)),o=t+Math.max(-n,Math.min(n,e*.24)),a=this.nearestEnabledPosition(o,Math.sign(e));a!==null?this.commitIndex(this.wrapIndex(a),e,a):this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1)}cancelWheel(){this.wheelTimer&&(clearTimeout(this.wheelTimer),this.wheelTimer=void 0,this.wheelVelocity=void 0,this.wheelOptions=void 0,this.dragging.set(!1),this.animateTo(this.targetPhysicalIndex(this.logicalIndex()),!1))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-time-wheel`]],inputs:{options:[1,`options`],value:[1,`value`],label:[1,`label`],type:[1,`type`],loop:[1,`loop`],disabled:[1,`disabled`],itemHeight:[1,`itemHeight`],visibleItems:[1,`visibleItems`]},outputs:{value:`valueChange`,activated:`activated`},decls:13,vars:24,consts:[[`viewport`,``],[1,`bx-wheel`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-wheel-viewport`,3,`keydown`,`wheel`,`pointerdown`],[1,`bx-wheel-base`],[1,`bx-wheel-track`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-wheel-option`,3,`id`,`is-selected`,`is-disabled`,`height`],[`aria-hidden`,`true`,`inert`,``,1,`bx-wheel-magnifier`],[1,`bx-wheel-lens-content`],[1,`bx-wheel-lens-track`],[1,`bx-wheel-lens-option`,3,`is-selected`,`is-disabled`,`height`],[`bxSurface`,``,`data-bx-surface`,`glass`,`bxSurfaceGlassiness`,`auto`,`bxSurfaceQuality`,`auto`,`bxSurfaceLocalRefraction`,``,`aria-hidden`,`true`,1,`bx-wheel-band`,3,`bxSurfaceLightingTarget`,`bxSurfaceInteractive`,`bxSurfaceEmission`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-wheel-option`,3,`mousedown`,`click`,`id`],[1,`bx-wheel-lens-option`]],template:function(e,n){if(e&1&&(pr(0,`div`,1)(1,`div`,2,0),ho$1(`keydown`,function(a){return n.onKeydown(a)})(`wheel`,function(a){return n.onWheel(a)})(`pointerdown`,function(a){return n.onPointerDown(a)}),pr(3,`div`,3)(4,`div`,4),Xm$1(5,Sb,2,11,`button`,5,vs),Fr$1()(),pr(7,`div`,6)(8,`div`,7)(9,`div`,8),Xm$1(10,_b,2,7,`span`,9,vs),Fr$1()()(),ed$1(12,`div`,10),Fr$1()()),e&2){let o=u1(2);jn(`--%NS%bx-wheel-item-height`,n.itemHeight(),`px`)(`--%NS%bx-wheel-center-offset`,n.centerOffset(),`px`),Xt(`is-dragging`,n.dragging())(`is-disabled`,n.disabled()),Gl$1(),jn(`height`,n.viewportHeight(),`px`),br(`aria-label`,n.resolvedLabel())(`aria-activedescendant`,n.options().length?n.wheelId+`-`+(n.loopOffset()+n.logicalIndex()):null)(`aria-disabled`,n.disabled()),Gl$1(3),jn(`transform`,n.trackTransform()),Gl$1(),Qm$1(n.displayOptions()),Gl$1(2),jn(`height`,n.itemHeight(),`px`),Gl$1(2),jn(`transform`,n.lensTransform()),Gl$1(),Qm$1(n.displayOptions()),Gl$1(2),jn(`height`,n.itemHeight(),`px`),hr$1(`bxSurfaceLightingTarget`,o)(`bxSurfaceInteractive`,!1)(`bxSurfaceEmission`,!1)}},dependencies:[bD],styles:[`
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
}`]})};var ys={timeFormat:({params:i})=>`Enter a time in the ${i.format} format.`,timeRange:({params:i})=>i.hourCycle===12?`Use an hour from 1 to 12 with AM or PM, and minutes and seconds from 00 to 59.`:`Use an hour from 00 to 23, and minutes and seconds from 00 to 59.`,timeMin:({params:i})=>`The time cannot be before ${i.minFormatted}.`,timeMax:({params:i})=>`The time cannot be after ${i.maxFormatted}.`,timeDisabled:`This time is unavailable. Choose another time.`,timeAvailability:`This time has not been confirmed as available. Retry loading the available times.`,timeLoading:`Wait for the available times to finish loading.`,timeStep:({params:i})=>`Use increments of ${i.minuteStep} minutes, ${i.secondStep} seconds and ${i.millisecondStep} milliseconds.`};function Ln(i){return String(i).padStart(2,`0`)}function Ss(i){let t=i<0?`-`:`+`,e=Math.abs(i);return`GMT${t}${Ln(Math.floor(e/60))}:${Ln(e%60)}`}function _s(i,t){let e=Math.max(1,t)*60;if(i===void 0)return e;if(typeof i==`number`)return Number.isFinite(i)&&i>0?i*60:e;let n=/^\s*(\d+(?:\.\d+)?)\s*(h|hours?|m|mins?|minutes?|s|seconds?)?\s*$/i.exec(i);if(!n||Number(n[1])<=0)return e;let o=n[2]?.toLowerCase()??`m`,a=o.startsWith(`h`)?3600:o.startsWith(`s`)?1:60;return Number(n[1])*a}var Cb=[`listViewport`];var Mb=[`collection`];var Nb=[`panelTemplate`];var wb=[[[`bx-error`]],[[`bx-hint`]]];var Tb=[`bx-error`,`bx-hint`];var Pb=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var Ob=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];function Ib(i,t){i&1&&(pr(0,`span`,12),P1(1,`*`),Fr$1())}function kb(i,t){if(i&1&&(pr(0,`label`,6),P1(1),Ql$1(2,Ib,2,0,`span`,12),Fr$1()),i&2){let e=Br$1();br(`for`,e.controlId()),Gl$1(),nb$1(``,e.resolvedLabel(),` `),Gl$1(),Jl$1(e.effectiveRequired()&&!e.resolvedHideRequiredMarker()?2:-1)}}function Db(i,t){i&1&&ed$1(0,`bx-loading-spinner`,13),i&2&&hr$1(`size`,16)(`decorative`,!0)}function Eb(i,t){if(i&1&&ed$1(0,`bx-icon`,14),i&2){let e=Br$1(2);hr$1(`name`,e.pickerIcon())(`contentTemplate`,e.pickerIconTemplate())(`decorative`,!0)}}function Rb(i,t){if(i&1&&Ql$1(0,Db,1,2,`bx-loading-spinner`,13)(1,Eb,1,3,`bx-icon`,14),i&2){let e=t.$implicit;Jl$1(e?0:1)}}function Lb(i,t){if(i&1){let e=ob$1();pr(0,`button`,15),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clear())}),ed$1(1,`bx-icon`,16),Fr$1()}if(i&2){let e=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,e.effectiveDisabled())(`bxTooltip`,e.resolvedClearTooltip()),br(`aria-label`,e.resolvedClearLabel()),Gl$1(),hr$1(`decorative`,!0)}}function Ab(i,t){if(i&1){let e=ob$1();pr(0,`span`,27),P1(1,`:`),Fr$1(),pr(2,`bx-time-wheel`,30),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onWheelChange(`second`,o))}),Fr$1()}if(i&2){let e=Br$1(3);Gl$1(2),hr$1(`options`,e.wheelColumns().seconds)(`value`,e.wheelValue(`second`))(`label`,e.resolvedSecondLabel())(`loop`,e.loopColumns())}}function Fb(i,t){if(i&1){let e=ob$1();pr(0,`span`,27),P1(1,`.`),Fr$1(),pr(2,`bx-time-wheel`,31),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onWheelChange(`millisecond`,o))}),Fr$1()}if(i&2){let e=Br$1(3);Gl$1(2),hr$1(`options`,e.wheelColumns().milliseconds)(`value`,e.wheelValue(`millisecond`))(`label`,e.resolvedMillisecondLabel())(`loop`,e.loopColumns())}}function Vb(i,t){if(i&1){let e=ob$1();pr(0,`bx-time-wheel`,32),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(3);return rl$1(a.onWheelChange(`period`,o))}),Fr$1()}if(i&2){let e=Br$1(3);hr$1(`options`,e.wheelColumns().periods)(`value`,e.wheelValue(`period`))(`label`,e.resolvedPeriodLabel())(`loop`,!1)}}function zb(i,t){if(i&1){let e=ob$1();pr(0,`div`,21)(1,`bx-time-wheel`,26),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onWheelChange(`hour`,o))}),Fr$1(),pr(2,`span`,27),P1(3,`:`),Fr$1(),pr(4,`bx-time-wheel`,28),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onWheelChange(`minute`,o))}),Fr$1(),Ql$1(5,Ab,3,4),Ql$1(6,Fb,3,4),Ql$1(7,Vb,1,4,`bx-time-wheel`,29),Fr$1()}if(i&2){let e=Br$1(2);Gl$1(),hr$1(`options`,e.wheelColumns().hours)(`value`,e.wheelValue(`hour`))(`label`,e.resolvedHourLabel())(`loop`,e.loopColumns()),Gl$1(3),hr$1(`options`,e.wheelColumns().minutes)(`value`,e.wheelValue(`minute`))(`label`,e.resolvedMinuteLabel())(`loop`,e.loopColumns()),Gl$1(),Jl$1(e.showSeconds()?5:-1),Gl$1(),Jl$1(e.showMilliseconds()?6:-1),Gl$1(),Jl$1(e.showPeriod()?7:-1)}}function Bb(i,t){i&1&&ed$1(0,`bx-icon`,37),i&2&&hr$1(`decorative`,!0)}function Hb(i,t){if(i&1){let e=ob$1();pr(0,`button`,36),ho$1(`click`,function(){let o=ol$1(e).$implicit,a=Br$1(3);return rl$1(a.onListSelect(o.value))}),pr(1,`span`),P1(2),Fr$1(),Ql$1(3,Bb,1,1,`bx-icon`,37),Fr$1()}if(i&2){let e=t.$implicit,n=t.index,o=t.count,a=Br$1(3);Xt(`is-selected`,a.internalValue()===e.value)(`is-active`,a.listFocusValue()===e.value),hr$1(`id`,a.controlId()+`-`+e.value)(`disabled`,e.disabled),br(`aria-posinset`,n+1)(`aria-setsize`,o)(`aria-selected`,a.internalValue()===e.value)(`aria-disabled`,e.disabled)(`data-time-value`,e.value),Gl$1(2),sk(e.label),Gl$1(),Jl$1(a.internalValue()===e.value?3:-1)}}function jb(i,t){if(i&1){let e=ob$1();pr(0,`div`,33,1),ho$1(`keydown`,function(o){ol$1(e);let a=u1(3),r=Br$1(2);return rl$1(r.onListKeydown(o,a))}),pr(2,`bx-virtual-collection`,34,2),Xl$1(4,Hb,4,13,`ng-template`,35),Fr$1()()}if(i&2){let e=u1(1),n=u1(3),o=Br$1(2);br(`aria-activedescendant`,o.listActiveId())(`aria-label`,o.resolvedLabel()||o.resolvedOpenPickerLabel()),Gl$1(2),hr$1(`items`,o.listOptions())(`trackBy`,o.listTrackBy)(`config`,o.listConfig)(`scrollContainer`,e),br(`role`,`presentation`),Gl$1(2),hr$1(`bxVirtualItem`,n)}}function Wb(i,t){if(i&1&&ed$1(0,`bx-loading-indicator`,38),i&2){let e=Br$1(3);hr$1(`size`,20)(`label`,e.resolvedLoadingLabel())}}function qb(i,t){if(i&1){let e=ob$1();pr(0,`button`,42),ho$1(`click`,function(){ol$1(e);let o=Br$1(4);return rl$1(o.retrySlots())}),ed$1(1,`bx-icon`,43),P1(2),Fr$1()}if(i&2){let e=Br$1(4);Gl$1(),hr$1(`decorative`,!0),Gl$1(),nb$1(``,e.resolvedRetryLabel(),` `)}}function $b(i,t){if(i&1&&(pr(0,`div`,40),P1(1),Fr$1(),Ql$1(2,qb,3,2,`button`,41)),i&2){let e=Br$1(3);Gl$1(),sk(e.availabilityError()),Gl$1(),Jl$1(e.availabilityForPanel()?.retryable!==!1?2:-1)}}function Ub(i,t){if(i&1&&(pr(0,`span`,39),P1(1),Fr$1()),i&2){let e=Br$1(3);Gl$1(),sk(e.resolvedEmptyLabel())}}function Gb(i,t){if(i&1&&(pr(0,`div`,23),Ql$1(1,Wb,1,2,`bx-loading-indicator`,38)(2,$b,3,2)(3,Ub,2,1,`span`,39),Fr$1()),i&2){let e=Br$1(2);Gl$1(),Jl$1(e.availabilityLoading()?1:e.availabilityError()?2:3)}}function Kb(i,t){if(i&1){let e=ob$1();pr(0,`div`,24)(1,`button`,44),ho$1(`click`,function(){ol$1(e);let o=Br$1(2);return rl$1(o.selectNow())}),P1(2),Fr$1()()}if(i&2){let e=Br$1(2);Gl$1(),hr$1(`disabled`,!e.canSelectNow()),Gl$1(),sk(e.resolvedNowLabel())}}function Zb(i,t){if(i&1){let e=ob$1();pr(0,`bx-select`,45),ho$1(`valueChange`,function(o){ol$1(e);let a=Br$1(2);return rl$1(a.onTimeZoneSelect(o))}),Fr$1()}if(i&2){let e=Br$1(2);hr$1(`label`,e.resolvedTimeZoneLabel())(`options`,e.timeZoneOptions())(`value`,e.selectedTimeZone()??e.settings().timeZone)(`isSearchable`,!0)}}function Xb(i,t){if(i&1&&(pr(0,`div`,17)(1,`div`,18)(2,`div`,19)(3,`div`,20),Ql$1(4,zb,8,11,`div`,21)(5,jb,5,8,`div`,22),Fr$1(),Ql$1(6,Gb,4,1,`div`,23),Fr$1(),Ql$1(7,Kb,3,2,`div`,24),Ql$1(8,Zb,1,4,`bx-select`,25),Fr$1()()),i&2){let e=Br$1();Xt(`is-drawer`,e.isDrawer()),hr$1(`bxSurfaceGlassiness`,e.isDrawer()?`off`:`auto`)(`bxSurfaceInteractive`,!1),Gl$1(2),br(`aria-busy`,e.availabilityLoading()),Gl$1(),br(`inert`,e.panelFeedback()?``:null)(`aria-hidden`,e.panelFeedback()?!0:null),Gl$1(),Jl$1(e.timePresentation()===`wheel`?4:5),Gl$1(2),Jl$1(e.panelFeedback()?6:-1),Gl$1(),Jl$1(e.resolvedNowLabel()?7:-1),Gl$1(),Jl$1(e.showTimeZone()?8:-1)}}var Cs=class i extends Pe{injector=b(le);bxA11yService=b(Fo$1);ngZone=b(de);bxDateTimeConfigService=b(LC);clock=b(OC);i18n=b(PC,{optional:!0});windowDimensionsService=b(Nd$1);originElement=W(null);availabilityState=W(void 0);selectedTimeZone=dd$1({source:F(()=>this.timeZone()??this.bxDateTimeConfigService.defaults().timeZone),computation:()=>null});usesExternalAvailability=F(()=>this.availability()!==void 0);slotContext=F(()=>`${this.settings().locale}|${this.settings().timeZone}|${this.settings().precision}`);listViewport=r4(`listViewport`);listCollection=r4(`collection`);typedText=W(``);textEdited=W(!1);typedError=W(null);fieldFocused=W(!1);selectionEdited=W(!1);isOpen=W(!1);draftTime=W(`09:00`);listFocusValue=W(null);settings=F(()=>{let t=this.hourCycle();return this.bxDateTimeConfigService.resolve({locale:this.locale(),timeZone:this.selectedTimeZone()??this.timeZone()??void 0,hourCycle:t===`auto`?void 0:t,precision:this.precision(),minuteStep:this.minuteStep(),secondStep:this.secondStep(),millisecondStep:this.millisecondStep(),timeFormat:this.timeFormat(),showTimeZoneLabel:this.showTimeZoneLabel()})});surfacePresentation=F(()=>{let t=this.presentation();return t!==`auto`?t:this.windowDimensionsService.isMobile()?`drawer`:`popover`});isDrawer=F(()=>this.surfacePresentation()===`drawer`);displayValue=F(()=>this.formatValue(this.internalValue()));resolvedTimePlaceholder=F(()=>XJ(this.placeholder()??this.parseFormats()[0]??this.settings().timeFormat,this.i18n));resolvedOpenPickerLabel=F(()=>XJ(this.openPickerLabel(),this.i18n));resolvedClearTooltip=F(()=>XJ(this.clearTooltip()??this.clearLabel(),this.i18n));resolvedClearLabel=F(()=>XJ(this.clearLabel(),this.i18n));resolvedNowLabel=F(()=>XJ(this.nowLabel(),this.i18n));resolvedHourLabel=F(()=>XJ(this.hourLabel(),this.i18n));resolvedMinuteLabel=F(()=>XJ(this.minuteLabel(),this.i18n));resolvedSecondLabel=F(()=>XJ(this.secondLabel(),this.i18n));resolvedMillisecondLabel=F(()=>XJ(this.millisecondLabel(),this.i18n));resolvedPeriodLabel=F(()=>XJ(this.periodLabel(),this.i18n));resolvedTimeZoneLabel=F(()=>XJ(this.timeZoneLabel(),this.i18n));resolvedLoadingLabel=F(()=>XJ(this.loadingLabel(),this.i18n));resolvedRetryLabel=F(()=>XJ(this.retryLabel(),this.i18n));showClear=F(()=>this.clearable()&&(!!this.internalValue()||!!this.typedText())&&!this.isReadonly());isFloating=F(()=>this.fieldFocused()||this.keyboardFocused()||this.isOpen()||!!this.typedText()||!!this.displayValue()||this.resolvedFloatLabel()===`always`);timeZoneOptions=F(()=>lX().map(t=>({value:t,label:this.timeZoneLabelFor(t),description:cX(t,this.settings().locale).offsetMinutes===null?void 0:String(cX(t,this.settings().locale).offsetMinutes)})));availabilityForPanel=F(()=>this.availability()??(this.resolver()?this.availabilityState():void 0));availabilityLoading=F(()=>this.availabilityForPanel()?.loading===!0);availabilityError=F(()=>XJ(this.availabilityForPanel()?.error,this.i18n));availabilityTimes=F(()=>this.availabilityForPanel()?.times??null);panelFeedback=F(()=>this.availabilityLoading()||!!this.availabilityError()||this.availabilityTimes()?.length===0||this.isListMode()&&!this.listOptions().length);listConfig={layout:`list`,estimatedRowHeight:40,overscan:160};listTrackBy=t=>t.value;listOptions=F(()=>{let t=this.options();if(t)return t.map(P=>({value:P.value,label:XJ(P.label,this.i18n)||kC(P.value,this.settings().timeFormat,this.settings().locale),disabled:!!P.disabled||!this.isTimeAllowed(P.value)}));let e=this.settings().precision===`hour`?3600:this.settings().precision===`minute`?60:1,n=Math.max(e,Math.ceil(_s(this.interval(),this.settings().minuteStep)/e)*e),o=this.min(),a=this.max(),r=o?Math.ceil(this.timeNumber(o)/1e3/e)*e:0,u=a?this.timeNumber(a)/1e3:86400-e,m=[],f=r;for(;f<=u;){let P=Math.round(f*1e3),O=so({hour:Math.floor(P/36e5),minute:Math.floor(P/6e4)%60,second:Math.floor(P/1e3)%60,millisecond:P%1e3},this.settings().precision);if(kee(O,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep))break;f+=e}for(let P=f;P<=u;P+=n){let O=Math.round(P*1e3),R=so({hour:Math.floor(O/36e5),minute:Math.floor(O/6e4)%60,second:Math.floor(O/1e3)%60,millisecond:O%1e3},this.settings().precision);this.isTimeAllowed(R)&&m.push({value:R,label:kC(R,this.settings().timeFormat,this.settings().locale),disabled:!1})}return m});canSelectNow=F(()=>this.isTimeAllowed(this.normalizeTime(dX(this.clock.now(),this.settings().timeZone,this.settings().precision))));canApply=F(()=>this.isDraftValid()&&!this.availabilityLoading()&&!this.availabilityError());wheelColumns=F(()=>this.buildColumnsFor(this.draftTime()));errorText=F(()=>{let t=this.typedError();return t?this.validationMessage(t===`range`?`timeRange`:`timeFormat`):this.selectionEdited()?this.validationError():``});panelOrigin=F(()=>this.originElement());panelTemplate=r4(`panelTemplate`);options=oe(void 0);interval=oe(void 0);parseFormats=oe([]);pickerIconTemplate=oe(void 0);pickerIcon=oe(`clock`);openPickerLabel=oe(`Choose time`);timePresentation=oe(`wheel`);presentation=oe(`auto`);locale=oe(void 0);timeZone=oe(void 0);hourCycle=oe(`auto`);precision=oe(void 0);minuteStep=oe(void 0);secondStep=oe(void 0);millisecondStep=oe(void 0);timeFormat=oe(void 0);loopColumns=oe(!0,{transform:Ge});min=oe(void 0);max=oe(void 0);disabledTimes=oe([]);disabledIntervals=oe([]);timeFilter=oe(void 0);commitPolicy=oe(`auto`);closeOnSelect=oe(void 0,{transform:t=>t==null?void 0:Ge(t)});clearable=oe(!0,{transform:Ge});showTimeZone=oe(!1,{transform:Ge});showTimeZoneLabel=oe(void 0,{transform:t=>t==null?void 0:Ge(t)});availability=oe(void 0);resolver=oe(void 0);loadingLabel=oe(void 0);retryLabel=oe(`Retry request`);applyLabel=oe(`Apply`);cancelLabel=oe(`Cancel`);clearLabel=oe(`Clear selection`);nowLabel=oe(void 0);clearTooltip=oe(void 0);hourLabel=oe(`Hour`);minuteLabel=oe(`Minute`);secondLabel=oe(`Second`);millisecondLabel=oe(`Millisecond`);periodLabel=oe(`AM or PM`);timeZoneLabel=oe(`Time zone`);loadErrorMessage=oe(`Times could not be loaded.`);invalidSelectionLabel=oe(void 0);emptyLabel=oe(`No times available.`);errorWrap=oe(!1,{transform:Ge});valueCommit=Ok();openChange=Ok();timeZoneChange=Ok();slotRequest=Ok();slotRetry=Ok();listSelectionMotion;resolverToken=0;lastSlotContext=``;requestRevision=0;constructor(){super(),$e(()=>{(this.effectiveDisabled()||this.isReadonly())&&this.close()}),$e(()=>{let t=this.internalValue(),e=this.formatValue(t);this.textEdited()||this.typedText.set(e)}),$e(()=>{let t=this.internalValue();t&&this.draftTime.set(this.normalizeTime(t))}),$e(()=>{this.resolver(),this.usesExternalAvailability();let t=this.slotContext();fe(()=>{let e=this.lastSlotContext;this.lastSlotContext=t,++this.resolverToken,this.availabilityState.set(void 0),this.isOpen()&&this.emitSlotRequest(e&&e.split(`|`)[1]!==t.split(`|`)[1]?`timezone`:`initial`)})}),$e(()=>{let t=this.listCollection(),e=this.listOptions(),n=this.isOpen();t&&n&&e.length&&fe(()=>{let o=this.internalValue()??this.draftTime(),a=e.find(r=>!r.disabled&&this.timeNumber(r.value)>=this.timeNumber(o))??e.find(r=>!r.disabled);this.listFocusValue.set(a?.value??null),a&&t.scrollToItem(a.value)})}),$e(t=>{let e=this.listViewport()?.nativeElement;if(!e||!this.isOpen())return;let n=fe(()=>this.ngZone.runOutsideAngular(()=>sN(e,{reducedMotion:this.bxA11yService.isReducedMotion()})));this.listSelectionMotion=n,t(()=>{n.destroy(),this.listSelectionMotion===n&&(this.listSelectionMotion=void 0)})}),$e(()=>{let t=this.bxA11yService.isReducedMotion();this.listSelectionMotion?.update({reducedMotion:t})}),this.destroyRef.onDestroy(()=>++this.resolverToken)}reset(){let t=this.isOpen();this.isOpen.set(!1),super.reset(),this.clearPendingEdit(),this.fieldFocused.set(!1),t&&this.openChange.emit(!1)}open(){if(this.isOpen()||this.effectiveDisabled()||this.isReadonly())return;let t=(this.textEdited()?this.parseTypedTime(this.typedText()).value:null)??this.internalValue();this.draftTime.set(this.normalizeTime(t??dX(this.clock.now(),this.settings().timeZone,this.settings().precision))),this.alignEmptyDraft(),!this.textEdited()&&!this.typedError()&&this.selectionEdited.set(!1),this.originElement.set(this.nativeElement.querySelector(`.bx-time-field`)),this.textEdited()||this.typedText.set(this.formatValue(this.internalValue())),this.isOpen.set(!0),this.openChange.emit(!0),this.emitSlotRequest(`initial`)}close(){this.isOpen()&&(this.isOpen.set(!1),this.markAsTouched(),this.openChange.emit(!1))}apply(){if(this.effectiveDisabled()||this.isReadonly()||!this.canApply())return;let t=this.composedValue();this.updateValue(t),this.valueCommit.emit(t),this.close()}cancel(){let t=this.internalValue();t&&this.draftTime.set(t),this.close()}clear(){this.effectiveDisabled()||this.isReadonly()||(this.selectionEdited.set(!1),this.textEdited.set(!1),this.typedError.set(null),this.typedText.set(``),this.updateValue(null),this.valueCommit.emit(null),this.close(),this.focus({preventScroll:!0}))}selectNow(){if(this.effectiveDisabled()||this.isReadonly())return;let t=this.normalizeTime(dX(this.clock.now(),this.settings().timeZone,this.settings().precision));this.draftTime.set(t),this.maybeCommitImmediately()}reloadSlots(){this.effectiveDisabled()||this.isReadonly()||this.availabilityLoading()||(this.isOpen()?this.emitSlotRequest(`initial`):this.open())}retrySlots(){this.emitSlotRequest(`retry`)}clearPendingEdit(){super.clearPendingEdit(),this.textEdited.set(!1),this.typedError.set(null),this.selectionEdited.set(!1),this.typedText.set(this.formatValue(this.internalValue()))}onFieldFocus(){this.fieldFocused.set(!0)}onFieldBlur(t){t.relatedTarget instanceof Node&&this.nativeElement.contains(t.relatedTarget)||(this.fieldFocused.set(!1),this.markAsTouched())}onTypedInput(t){this.onTypedValue(t.target.value)}onTypedValue(t){this.typedText.set(t===null?``:String(t)),this.textEdited.set(!0),this.typedError.set(null);let e=this.parseTypedTime(this.typedText()).value;e&&this.draftTime.set(e)}onTypedBlur(t){let e=t?.relatedTarget instanceof HTMLElement&&!!t.relatedTarget.closest(`.bx-time-panel-content`);this.textEdited()&&this.commitTypedTime(!e),this.markAsTouched()}onTypedKeydown(t){t.key===`Enter`?(t.preventDefault(),this.commitTypedTime()):t.key===`ArrowDown`?(t.preventDefault(),this.isOpen()||this.onTriggerClick(t),Kt(()=>{if(!this.isOpen())return;let e=this.nativeElement.ownerDocument.getElementById(this.controlId()+`-panel`);((this.isListMode()&&this.listFocusValue()?this.nativeElement.ownerDocument.getElementById(`${this.controlId()}-${this.listFocusValue()}`):null)??e?.querySelector(`[role="listbox"], .bx-time-feedback button`))?.focus({preventScroll:!0})},{injector:this.injector})):t.key===`Escape`&&this.isOpen()&&(t.preventDefault(),this.cancel())}onTriggerClick(t){this.isReadonly()||(this.isOpen()?this.close():this.open())}onWheelChange(t,e){if(!e)return;let n=this.draftTime(),o=this.wheelCandidate(n,t,e);o&&this.setTime(o)}onListKeydown(t,e){let n=this.listOptions().filter(u=>!u.disabled),o=n.findIndex(u=>u.value===(this.listFocusValue()??this.draftTime()));if(!n.length)return;if(t.key===`Enter`||t.key===` `){t.preventDefault(),this.onListSelect(n[Math.max(0,o)].value);return}let a=t.key===`ArrowDown`?1:t.key===`ArrowUp`?-1:0,r=t.key===`Home`?0:t.key===`End`?n.length-1:Math.max(0,Math.min(n.length-1,o+a));!a&&t.key!==`Home`&&t.key!==`End`||(t.preventDefault(),t.currentTarget.focus(),this.listFocusValue.set(n[r].value),e.scrollToItem(n[r].value),Kt(()=>{if(!this.isOpen())return;let u=this.nativeElement.ownerDocument.getElementById(`${this.controlId()}-${n[r].value}`);u&&this.listViewport()?.nativeElement.contains(u)&&u.focus({preventScroll:!0})},{injector:this.injector}))}onListSelect(t){this.isTimeAllowed(t)&&(this.listFocusValue.set(t),this.setTime(t))}onTimeZoneSelect(t){t&&(this.selectedTimeZone.set(t),this.timeZoneChange.emit(t))}showSeconds(){return this.settings().precision===`second`||this.settings().precision===`millisecond`}showMilliseconds(){return this.settings().precision===`millisecond`}showPeriod(){return this.settings().hourCycle===12}resolvedEmptyLabel(){return XJ(this.emptyLabel(),this.i18n)}wheelValue(t){let e=no(this.draftTime())??{hour:0,minute:0,second:0,millisecond:0};return t===`hour`?String(this.settings().hourCycle===12?e.hour%12===0?12:e.hour%12:e.hour):t===`minute`?Ln(e.minute):t===`second`?Ln(e.second):t===`millisecond`?String(e.millisecond).padStart(3,`0`):Kn(this.settings().locale)[e.hour>=12?1:0]??``}isListMode(){return this.timePresentation()===`list`}listActiveId(){let t=this.listFocusValue()??this.draftTime();return this.listOptions().some(e=>e.value===t)?`${this.controlId()}-${t}`:null}timeZoneLabelFor(t){let e=cX(t,this.settings().locale);return e.offsetMinutes===null?t:`${t} \xB7 ${Ss(e.offsetMinutes)}`}parseTypedTime(t){let e=t.trim(),n=` \xB7 ${this.settings().timeZone}`,o=this.showTimeZone()&&this.settings().showTimeZoneLabel&&e.endsWith(n)?e.slice(0,-n.length).trimEnd():e,a=this.options()?.find(m=>XJ(m.label,this.i18n).toLocaleLowerCase(this.settings().locale)===o.toLocaleLowerCase(this.settings().locale));if(a)return{value:a.value,error:null,message:null};let r=this.parseFormats().length?this.parseFormats():[this.settings().timeFormat],u={value:null,error:`format`,message:null};for(let m of r){let f=dee(o,m,this.settings().locale,this.settings().precision);if(f.value)return f;(f.error===`range`||u.error!==`range`)&&(u=f)}return u}commitTypedTime(t=!0){if(this.effectiveDisabled()||this.isReadonly())return;if(!this.typedText().trim()){this.clear();return}let e=this.parseTypedTime(this.typedText()),n=e.value;if(!n){this.typedError.set(e.error),t&&this.close();return}this.draftTime.set(n),this.maybeCommitImmediately(),t&&!this.canApply()&&this.close()}normalizeTime(t){return wee(t,this.settings().precision,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep)}formatValue(t){if(!t)return``;let e=this.options()?.find(a=>this.timeNumber(a.value)===this.timeNumber(t));return`${XJ(e?.label,this.i18n)||kC(t,this.settings().timeFormat,this.settings().locale)}${this.showTimeZone()&&this.settings().showTimeZoneLabel?` \xB7 ${this.settings().timeZone}`:``}`}buildColumnsFor(t){let e=yee(t,this.settings().precision,this.settings().hourCycle,this.settings().locale,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep),n=(o,a)=>a.map(r$8=>s(r({},r$8),{disabled:!this.wheelCandidate(t,o,r$8.value)}));return{hours:n(`hour`,e.hours),minutes:n(`minute`,e.minutes),seconds:n(`second`,e.seconds),milliseconds:n(`millisecond`,e.milliseconds),periods:n(`period`,e.periods)}}wheelCandidate(t,e,n){let o=no(t);if(!o)return null;let a=e===`hour`?this.settings().hourCycle===12?Number(n)%12+(o.hour>=12?12:0):Number(n):e===`period`?o.hour%12+Math.max(0,Kn(this.settings().locale).indexOf(n))*12:o.hour,r$9=s(r({},o),{hour:a,minute:e===`minute`?Number(n):o.minute,second:e===`second`?Number(n):o.second,millisecond:e===`millisecond`?Number(n):o.millisecond}),u=so(r$9,this.settings().precision);if(this.isTimeAllowed(u))return u;let m=this.availabilityTimes()??this.options()?.filter(O=>!O.disabled).map(O=>O.value);if(m)return m.filter(R=>{let F=no(R);return!F||!this.isTimeAllowed(R)?!1:e===`period`?F.hour>=12==r$9.hour>=12:F.hour!==r$9.hour?!1:e===`hour`?!0:F.minute!==r$9.minute?!1:e===`minute`||F.second===r$9.second&&(e===`second`||F.millisecond===r$9.millisecond)}).sort((R,F)=>Math.abs(this.timeNumber(R)-this.timeNumber(u))-Math.abs(this.timeNumber(F)-this.timeNumber(u)))[0]??null;if(e!==`hour`&&e!==`period`)return null;let f=e===`hour`?[a]:Array.from({length:12},(O,R)=>R+(a>=12?12:0)),P=Array.from({length:Math.ceil(60/Math.max(1,this.settings().minuteStep))},(O,R)=>R*Math.max(1,this.settings().minuteStep));f.sort((O,R)=>Math.abs(O-a)-Math.abs(R-a)),P.sort((O,R)=>Math.abs(O-r$9.minute)-Math.abs(R-r$9.minute));for(let O of f)for(let R of P){let F=so(s(r({},r$9),{hour:O,minute:R}),this.settings().precision);if(this.isTimeAllowed(F))return F}return null}setTime(t){this.draftTime.set(t),this.maybeCommitImmediately()}maybeCommitImmediately(){if(this.effectiveDisabled()||this.isReadonly()||(this.selectionEdited.set(!0),this.textEdited.set(!this.canApply()),this.typedError.set(null),this.typedText.set(this.formatValue(this.draftTime())),!this.canApply()))return;let t=this.composedValue();JSON.stringify(t)!==JSON.stringify(this.internalValue())&&(this.updateValue(t),this.valueCommit.emit(t)),(this.closeOnSelect()??this.isListMode())&&this.close()}isDraftValid(){return this.isTimeAllowed(this.draftTime())}validationError(){let t=this.timeRestrictionReason(this.draftTime());return t?this.validationMessage(t):``}validationMessage(t){let e=this.invalidSelectionLabel();if(e!==void 0)return XJ(e,this.i18n);return _t({kind:t,context:{format:this.parseFormats().length?this.parseFormats().join(` or `):this.settings().timeFormat,hourCycle:this.settings().hourCycle,minFormatted:this.min()?kC(this.min()??`00:00`,this.settings().timeFormat,this.settings().locale):``,maxFormatted:this.max()?kC(this.max()??`23:59`,this.settings().timeFormat,this.settings().locale):``,minuteStep:this.settings().minuteStep,secondStep:this.settings().secondStep,millisecondStep:this.settings().millisecondStep}},this.errorMessages(),r(r({},ys),this.formSettingsService.settings().errorMessages),this.i18n)}composedValue(){return this.isDraftValid()?this.draftTime():null}isTimeAllowed(t){return this.timeRestrictionReason(t)===null}timeNumber(t){let e=no(t);return e?((e.hour*60+e.minute)*60+e.second)*1e3+e.millisecond:NaN}timeRestrictionReason(t){if(!no(t))return`timeRange`;if(this.availabilityLoading())return`timeLoading`;if(this.availabilityError()||(this.resolver()||this.availability())&&!this.availabilityTimes())return`timeAvailability`;let e=this.timeNumber(t),n=this.availabilityTimes(),o=this.options(),a=this.min(),r=this.max();return a&&e<this.timeNumber(a)?`timeMin`:r&&e>this.timeNumber(r)?`timeMax`:n&&!n.some(u=>this.timeNumber(u)===e)||o&&!o.some(u=>!u.disabled&&this.timeNumber(u.value)===e)||this.disabledTimes().some(u=>this.timeNumber(u)===e)||this.disabledIntervals().some(u=>{let m=this.timeNumber(u.start),f=this.timeNumber(u.end);return m>f?e>=m||e<=f:e>=m&&e<=f})||this.timeFilter()?.(t)?`timeDisabled`:kee(t,this.settings().minuteStep,this.settings().secondStep,this.settings().millisecondStep)?null:`timeStep`}alignEmptyDraft(){if(this.internalValue()||this.textEdited()||this.selectionEdited()||this.isTimeAllowed(this.draftTime()))return;let t=(this.availabilityTimes()??this.listOptions().filter(o=>!o.disabled).map(o=>o.value)).filter(o=>this.isTimeAllowed(o)),e=this.timeNumber(this.draftTime()),n=[...t].sort((o,a)=>Math.abs(this.timeNumber(o)-e)-Math.abs(this.timeNumber(a)-e))[0];n&&this.draftTime.set(n)}emitSlotRequest(t){if(!this.isOpen()||this.availabilityLoading())return;let e={date:null,timeZone:this.settings().timeZone,locale:this.settings().locale,revision:++this.requestRevision,source:t};t===`retry`?this.slotRetry.emit(e):this.slotRequest.emit(e),this.runResolver(e)}async runResolver(t){let e=this.resolver();if(!e||this.availability())return;let n=++this.resolverToken;this.availabilityState.set({times:this.availabilityState()?.times,loading:!0});try{let o=await e(t);if(n!==this.resolverToken)return;this.availabilityState.set({times:o?.times??[],loading:!1,retryable:!0}),this.alignEmptyDraft()}catch{if(n!==this.resolverToken)return;this.availabilityState.set({times:this.availabilityState()?.times,loading:!1,error:this.loadErrorMessage(),retryable:!0})}}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-time-picker`]],viewQuery:function(e,n){e&1&&Wy(n.listViewport,Cb,5)(n.listCollection,Mb,5)(n.panelTemplate,Nb,5),e&2&&rb$1(3)},inputs:{options:[1,`options`],interval:[1,`interval`],parseFormats:[1,`parseFormats`],pickerIconTemplate:[1,`pickerIconTemplate`],pickerIcon:[1,`pickerIcon`],openPickerLabel:[1,`openPickerLabel`],timePresentation:[1,`timePresentation`],presentation:[1,`presentation`],locale:[1,`locale`],timeZone:[1,`timeZone`],hourCycle:[1,`hourCycle`],precision:[1,`precision`],minuteStep:[1,`minuteStep`],secondStep:[1,`secondStep`],millisecondStep:[1,`millisecondStep`],timeFormat:[1,`timeFormat`],loopColumns:[1,`loopColumns`],min:[1,`min`],max:[1,`max`],disabledTimes:[1,`disabledTimes`],disabledIntervals:[1,`disabledIntervals`],timeFilter:[1,`timeFilter`],commitPolicy:[1,`commitPolicy`],closeOnSelect:[1,`closeOnSelect`],clearable:[1,`clearable`],showTimeZone:[1,`showTimeZone`],showTimeZoneLabel:[1,`showTimeZoneLabel`],availability:[1,`availability`],resolver:[1,`resolver`],loadingLabel:[1,`loadingLabel`],retryLabel:[1,`retryLabel`],applyLabel:[1,`applyLabel`],cancelLabel:[1,`cancelLabel`],clearLabel:[1,`clearLabel`],nowLabel:[1,`nowLabel`],clearTooltip:[1,`clearTooltip`],hourLabel:[1,`hourLabel`],minuteLabel:[1,`minuteLabel`],secondLabel:[1,`secondLabel`],millisecondLabel:[1,`millisecondLabel`],periodLabel:[1,`periodLabel`],timeZoneLabel:[1,`timeZoneLabel`],loadErrorMessage:[1,`loadErrorMessage`],invalidSelectionLabel:[1,`invalidSelectionLabel`],emptyLabel:[1,`emptyLabel`],errorWrap:[1,`errorWrap`]},outputs:{valueCommit:`valueCommit`,openChange:`openChange`,timeZoneChange:`timeZoneChange`,slotRequest:`slotRequest`,slotRetry:`slotRetry`},features:[ht$1],ngContentSelectors:Tb,decls:14,vars:54,consts:[[`panelTemplate`,``],[`listViewport`,``],[`collection`,``],[3,`control`,`inline`,`tooltip`,`showLoadingIndicator`,`hint`,`hintEnd`,`error`,`subscriptSizing`,`forId`],[1,`bx-time-field`,3,`focusin`,`focusout`],[`bxSurface`,``,1,`bx-time-trigger`,`is-editable`,3,`bxSurfaceGlassiness`],[1,`bx-floating-label`],[`role`,`combobox`,`aria-autocomplete`,`none`,`type`,`text`,`autocomplete`,`off`,`aria-haspopup`,`dialog`,1,`bx-time-input`,3,`input`,`blur`,`keydown`,`id`,`value`,`disabled`,`readOnly`],[`type`,`button`,`bxFieldAction`,``,1,`bx-time-icon-button`,3,`click`,`disabled`],[`aria-hidden`,`true`,3,`value`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-time-clear`,3,`surfaceEffects`,`disabled`,`bxTooltip`],[`panelClass`,`bx-time-panel`,3,`dismiss`,`panelId`,`panelWidth`,`open`,`autoFocus`,`presentation`,`origin`,`content`,`ariaLabel`],[`aria-hidden`,`true`,1,`bx-field-required`],[3,`size`,`decorative`],[`size`,`16`,3,`name`,`contentTemplate`,`decorative`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`bxFieldAction`,``,1,`bx-time-clear`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`],[`name`,`x`,`size`,`16`,3,`decorative`],[`bxSurface`,``,`data-bx-surface`,`glass`,1,`bx-time-panel-content`,3,`bxSurfaceGlassiness`,`bxSurfaceInteractive`],[1,`bx-time-panel-body`],[1,`bx-time-editor`],[1,`bx-time-editor-content`],[1,`bx-time-wheels`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-time-list`],[1,`bx-time-feedback`],[1,`bx-picker-shortcuts`],[`appearance`,`outline`,3,`label`,`options`,`value`,`isSearchable`],[`type`,`hour`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`aria-hidden`,`true`,1,`bx-time-wheel-separator`],[`type`,`minute`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`period`,1,`bx-time-period-wheel`,3,`options`,`value`,`label`,`loop`],[`type`,`second`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`millisecond`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`type`,`period`,1,`bx-time-period-wheel`,3,`valueChange`,`options`,`value`,`label`,`loop`],[`role`,`listbox`,`tabindex`,`0`,1,`bx-time-list`,3,`keydown`],[`itemRole`,`presentation`,3,`items`,`trackBy`,`config`,`scrollContainer`],[3,`bxVirtualItem`],[`type`,`button`,`role`,`option`,`tabindex`,`-1`,1,`bx-time-list-option`,3,`click`,`id`,`disabled`],[`name`,`check`,`size`,`16`,3,`decorative`],[3,`size`,`label`],[`role`,`status`],[`role`,`alert`,1,`bx-time-feedback-message`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`rotate-cw`,`size`,`16`,3,`decorative`],[`type`,`button`,1,`bx-picker-shortcut`,3,`click`,`disabled`],[`appearance`,`outline`,3,`valueChange`,`label`,`options`,`value`,`isSearchable`]],template:function(e,n){if(e&1&&(nd$1(wb),pr(0,`bx-form-field`,3)(1,`div`,4),ho$1(`focusin`,function(){return n.onFieldFocus()})(`focusout`,function(a){return n.onFieldBlur(a)}),pr(2,`div`,5),Ql$1(3,kb,3,3,`label`,6),pr(4,`input`,7),ho$1(`input`,function(a){return n.onTypedInput(a)})(`blur`,function(a){return n.onTypedBlur(a)})(`keydown`,function(a){return n.onTypedKeydown(a)}),Fr$1(),pr(5,`button`,8),ho$1(`click`,function(a){return n.onTriggerClick(a)}),pr(6,`bx-visual-transition`,9),Xl$1(7,Rb,2,1,`ng-template`),Fr$1()()(),Ql$1(8,Lb,2,5,`button`,10),Fr$1(),pr(9,`bx-picker-surface`,11),ho$1(`dismiss`,function(){return n.cancel()}),Fr$1(),Xl$1(10,Xb,9,11,`ng-template`,null,0,sA),sd$1(12,0,Pb),sd$1(13,1,Ob),Fr$1()),e&2){let o=u1(11);hr$1(`control`,n.fieldControl)(`inline`,!0)(`tooltip`,n.tooltip())(`showLoadingIndicator`,!1)(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`error`,n.errorText()||n.error())(`subscriptSizing`,n.resolvedSubscriptSizing())(`forId`,n.controlId()),Gl$1(),Xt(`has-clear`,n.showClear()),Gl$1(),Xt(`has-label`,!!n.label())(`is-open`,n.isOpen())(`is-floating`,n.isFloating())(`is-invalid`,n.showError()||!!n.errorText())(`is-outline`,n.resolvedAppearance()===`outline`)(`is-readonly`,n.isReadonly())(`is-disabled`,n.effectiveDisabled())(`is-keyboard-focused`,n.keyboardFocused()),hr$1(`bxSurfaceGlassiness`,n.resolvedGlassiness()),Gl$1(),Jl$1(n.label()?3:-1),Gl$1(),hr$1(`id`,n.controlId())(`value`,n.typedText())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly()),br(`aria-controls`,n.isOpen()?n.controlId()+`-panel`:null)(`placeholder`,n.isFloating()||!n.label()?n.resolvedTimePlaceholder():``)(`aria-label`,n.ariaLabel()||n.resolvedLabel()||n.resolvedTimePlaceholder())(`aria-describedby`,n.describedBy())(`aria-expanded`,n.isOpen())(`aria-invalid`,n.showError()||!!n.errorText())(`aria-required`,n.effectiveRequired())(`aria-busy`,n.availabilityLoading())(`data-testid`,n.dataTestId()),Gl$1(),hr$1(`disabled`,n.effectiveDisabled()||n.isReadonly()||n.availabilityLoading()),br(`aria-label`,n.resolvedOpenPickerLabel()),Gl$1(),hr$1(`value`,n.availabilityLoading()),Gl$1(2),Jl$1(n.showClear()?8:-1),Gl$1(),hr$1(`panelId`,n.controlId()+`-panel`)(`panelWidth`,n.showMilliseconds()?`min(94vw, 30rem)`:`min(94vw, 22rem)`)(`open`,n.isOpen())(`autoFocus`,!1)(`presentation`,n.surfacePresentation())(`origin`,n.panelOrigin())(`content`,o)(`ariaLabel`,n.resolvedLabel()||n.resolvedTimePlaceholder())}},dependencies:[Ve,Fu$1,bD,Ne,ge,xD,ar,zt,xn,Ei,Vi,At,xl$1,Yn],styles:[`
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
}`]})};var Qo=Object.freeze([`application/pdf`,`image/jpeg`,`image/png`,`image/webp`,`.pdf`,`.jpg`,`.jpeg`,`.png`,`.webp`]);var st={drop:`Drag files here`,browse:`Browse files`,upload:`Upload`,readOnly:`Read only`,queued:`Ready to upload`,uploading:`Uploading`,paused:`Paused`,pause:`Pause`,resume:`Resume`,pauseFailed:`Could not change upload state`,uploaded:`Uploaded`,failed:`Upload failed`,canceled:`Canceled`,retry:`Retry`,retryAll:`Retry all`,cancel:`Cancel`,remove:`Remove`,clearAll:`Clear all`,invalidType:`Unsupported file type`,invalidSize:`File is too large`,invalidCount:`File limit reached`,reviewFiles:`Review files`,filenameSeparator:`, `};function zi(i){let t=i.acceptedTypes??Qo;return t.length?[...new Set([...t,...i.additionalTypes??[]].map(e=>e.trim().toLowerCase()).filter(Boolean))]:[]}function Ms(i,t){let e=i.name.toLowerCase(),n=i.type.toLowerCase();return!t.length||t.some(o=>o.startsWith(`.`)?e.endsWith(o):o.endsWith(`/*`)?n.startsWith(o.slice(0,-1)):n===o)}function Bi(i){let t=i.maxFiles??1/0,e=Number.isNaN(t)?1/0:Math.max(0,Math.floor(t));return i.multiple?e:Math.min(e,1)}var Yb=[`fileInput`];var Qb=[`browseTarget`];var Jb=[`row`];var em=[`retryTarget`];var tm=[[[``,`bxIconStart`,``]],[[``,`bxIconEnd`,``]]];var nm=[`[bxIconStart]`,`[bxIconEnd]`];var An=i=>({$implicit:i});var im=(i,t)=>({$implicit:i,batchId:t});var Jo=(i,t)=>t.id;function om(i,t){if(i&1&&(pr(0,`p`,14),P1(1),Fr$1()),i&2){let e=Br$1();Gl$1(),sk(e.text().hint)}}function am(i,t){i&1&&zs$1(0)}function rm(i,t){if(i&1&&Xl$1(0,am,1,0,`ng-container`,25),i&2){Br$1();let e=u1(20);hr$1(`ngTemplateOutlet`,e)(`ngTemplateOutletContext`,sb$1(2,An,t))}}function sm(i,t){i&1&&zs$1(0)}function lm(i,t){if(i&1&&Xl$1(0,sm,1,0,`ng-container`,25),i&2){Br$1();let e=u1(22);hr$1(`ngTemplateOutlet`,e)(`ngTemplateOutletContext`,sb$1(2,An,t))}}function dm(i,t){i&1&&zs$1(0)}function cm(i,t){if(i&1&&(pr(0,`span`,17),Xl$1(1,dm,1,0,`ng-container`,25),Fr$1()),i&2){let e=Br$1(2),n=u1(20);Gl$1(),hr$1(`ngTemplateOutlet`,n)(`ngTemplateOutletContext`,sb$1(2,An,e.uploadButton()))}}function um(i,t){i&1&&zs$1(0)}function pm(i,t){if(i&1&&(pr(0,`span`,19),Xl$1(1,um,1,0,`ng-container`,25),Fr$1()),i&2){let e=Br$1(2),n=u1(22);Gl$1(),hr$1(`ngTemplateOutlet`,n)(`ngTemplateOutletContext`,sb$1(2,An,e.uploadButton()))}}function bm(i,t){if(i&1){let e=ob$1();pr(0,`button`,26),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.start())}),Ql$1(1,cm,2,4,`span`,17),pr(2,`span`,18),P1(3),Fr$1(),Ql$1(4,pm,2,4,`span`,19),Fr$1()}if(i&2){let e=Br$1();hr$1(`disabled`,!e.editable()||e.uploading()||!e.session().staged().length)(`loading`,e.uploading())(`bxTooltip`,(e.uploadButton()?e.buttonLabel():``)||e.text().upload)(`bxTooltipDwell`,e.tooltipDwell),Gl$1(),Jl$1(e.uploadButton()?.iconStart||e.uploadButton()&&e.hasStartIcon()?1:-1),Gl$1(2),sk((e.uploadButton()?e.buttonLabel():``)||e.text().upload),Gl$1(),Jl$1(e.uploadButton()?.iconEnd||e.uploadButton()&&e.hasEndIcon()?4:-1)}}function mm(i,t){if(i&1&&ed$1(0,`bx-icon`,28),i&2){let e=Br$1().$implicit;hr$1(`name`,e.iconStart)}}function gm(i,t){if(i&1&&(pr(0,`span`,27),sd$1(1),Fr$1(),Ql$1(2,mm,1,1,`bx-icon`,28)),i&2){let e=t.$implicit;Gl$1(2),Jl$1(e.iconStart?2:-1)}}function hm(i,t){if(i&1&&ed$1(0,`bx-icon`,28),i&2){let e=Br$1().$implicit;hr$1(`name`,e.iconEnd)}}function fm(i,t){if(i&1&&(pr(0,`span`,27),sd$1(1,1),Fr$1(),Ql$1(2,hm,1,1,`bx-icon`,28)),i&2){let e=t.$implicit;Gl$1(2),Jl$1(e.iconEnd?2:-1)}}function xm(i,t){if(i&1&&P1(0),i&2){let e=Br$1(3);nb$1(` `,e.text().invalidType,` `)}}function vm(i,t){if(i&1&&P1(0),i&2){let e=Br$1(3);nb$1(` `,e.text().invalidSize,` `)}}function ym(i,t){if(i&1&&P1(0),i&2){let e=Br$1(3);nb$1(` `,e.text().invalidCount,` `)}}function Sm(i,t){if(i&1&&(pr(0,`li`),P1(1),Ql$1(2,xm,1,1)(3,vm,1,1)(4,ym,1,1),Fr$1()),i&2){let e,n=t.$implicit;Gl$1(),nb$1(` `,n.file.name,` — `),Gl$1(),Jl$1((e=n.reason)===`type`?2:e===`size`?3:e===`count`?4:-1)}}function _m(i,t){if(i&1&&(pr(0,`ul`,22),Xm$1(1,Sm,5,2,`li`,null,o1),Fr$1()),i&2){let e=Br$1();Gl$1(),Qm$1(e.rejections())}}function Cm(i,t){if(i&1){let e=ob$1();pr(0,`button`,31),ho$1(`click`,function(){ol$1(e);let o=Br$1(2);return rl$1(o.retryAll())}),P1(1),Fr$1()}if(i&2){let e=Br$1(2);hr$1(`disabled`,!e.editable())(`bxTooltip`,e.text().retryAll)(`bxTooltipDwell`,e.tooltipDwell),Gl$1(),nb$1(` `,e.text().retryAll,` `)}}function Mm(i,t){if(i&1){let e=ob$1();pr(0,`div`,23),Ql$1(1,Cm,2,4,`button`,29),pr(2,`button`,30),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.clearAll())}),P1(3),Fr$1()()}if(i&2){let e=Br$1();Gl$1(),Jl$1(e.hasFailed()?1:-1),Gl$1(),hr$1(`disabled`,!e.canClear())(`bxTooltip`,e.text().clearAll)(`bxTooltipDwell`,e.tooltipDwell),Gl$1(),nb$1(` `,e.text().clearAll,` `)}}function Nm(i,t){i&1&&zs$1(0)}function wm(i,t){if(i&1){let e=ob$1();pr(0,`li`,33),ho$1(`swipeDismissed`,function(){let o=ol$1(e).$implicit,a=Br$1(2);return rl$1(a.finishSwipe(o.id))}),Xl$1(1,Nm,1,0,`ng-container`,25),Fr$1()}if(i&2){let e=t.$implicit,n=Br$1(2),o=u1(9),a=u1(28);hr$1(`leftSwipeActions`,n.removeActions())(`swipeDisabled`,!n.editable())(`swipeDismissFocus`,o)(`swipeTooltipDwell`,n.tooltipDwell),Gl$1(),hr$1(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,sb$1(6,An,e))}}function Tm(i,t){i&1&&zs$1(0)}function Pm(i,t){if(i&1&&(pr(0,`li`),Xl$1(1,Tm,1,0,`ng-container`,25),Fr$1()),i&2){let e=t.$implicit,n=Br$1().$implicit;Br$1(2);let o=u1(28);Gl$1(),hr$1(`ngTemplateOutlet`,o)(`ngTemplateOutletContext`,K1(2,im,e,n.id))}}function Om(i,t){if(i&1&&Xm$1(0,Pm,2,5,`li`,null,Jo),i&2){let e=t.$implicit;Qm$1(e.files)}}function Im(i,t){if(i&1&&(pr(0,`ul`,24),Xm$1(1,wm,2,8,`li`,32,Jo),Xm$1(3,Om,2,0,null,null,Jo),Fr$1()),i&2){let e=Br$1();Gl$1(),Qm$1(e.session().staged()),Gl$1(2),Qm$1(e.session().batches())}}function km(i,t){if(i&1&&P1(0),i&2){let e=Br$1(2);nb$1(` `,e.text().queued,` `)}}function Dm(i,t){if(i&1&&P1(0),i&2){let e=Br$1().$implicit,n=Br$1();nb$1(` `,e.paused?n.text().paused:n.text().uploading,` `)}}function Em(i,t){if(i&1&&P1(0),i&2){let e=Br$1(2);nb$1(` `,e.text().uploaded,` `)}}function Rm(i,t){if(i&1&&P1(0),i&2){let e=Br$1().$implicit,n=Br$1();nb$1(` `,n.errors().get(e.id),` `)}}function Lm(i,t){if(i&1&&P1(0),i&2){let e=Br$1(2);nb$1(` `,e.text().canceled,` `)}}function Am(i,t){if(i&1&&(pr(0,`span`,39),P1(1),Fr$1()),i&2){let e=Br$1(2);Gl$1(),sk(e.text().pauseFailed)}}function Fm(i,t){if(i&1&&ed$1(0,`bx-progress-bar`,40),i&2){let e=Br$1().$implicit,n=Br$1();hr$1(`mode`,e.progress===void 0?`indeterminate`:`determinate`)(`value`,e.progress??0)(`failed`,e.status===`failed`)(`emissionIntensity`,.08)(`emissionRadius`,120)(`failureText`,n.errors().get(e.id)||n.text().failed)(`label`,n.fileLabel()(e.status===`failed`?n.text().failed:e.paused?n.text().paused:n.text().uploading,e.file.name))}}function Vm(i,t){if(i&1){let e=ob$1();pr(0,`button`,46,9),ho$1(`click`,function(){ol$1(e);let o=Br$1(2),a=o.$implicit,r=o.batchId,u=u1(1),m=Br$1();return rl$1(m.retry(r,a.id,u))}),ed$1(2,`bx-icon`,47),Fr$1()}if(i&2){let e=Br$1(2),n=e.$implicit,o=e.batchId,a=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,!a.editable())(`bxTooltip`,a.text().retry)(`bxTooltipDwell`,a.tooltipDwell),br(`data-batch`,o)(`aria-label`,a.fileLabel()(a.text().retry,n.file.name))}}function zm(i,t){if(i&1){let e=ob$1();pr(0,`button`,48),ho$1(`click`,function(){ol$1(e);let o=Br$1(2),a=o.$implicit,r=o.batchId,u=Br$1();return rl$1(u.togglePause(a,r))}),ed$1(1,`bx-icon`,49),Fr$1()}if(i&2){let e=Br$1(2).$implicit,n=Br$1();hr$1(`surfaceEffects`,!1)(`disabled`,!n.editable())(`loading`,e.pausePending)(`bxTooltip`,e.paused?n.text().resume:n.text().pause)(`bxTooltipDwell`,n.tooltipDwell),br(`aria-label`,n.fileLabel()(e.paused?n.text().resume:n.text().pause,e.file.name)),Gl$1(),hr$1(`name`,e.paused?`play`:`pause`)}}function Bm(i,t){if(i&1){let e=ob$1();pr(0,`div`,41),Ql$1(1,Vm,3,6,`button`,42),Ql$1(2,zm,2,7,`button`,43),pr(3,`button`,44),ho$1(`click`,function(){ol$1(e);let o=Br$1(),a=o.$implicit,r=o.batchId,u=u1(1),m=Br$1();return rl$1(m.activateRowAction(a,u,r))}),ed$1(4,`bx-icon`,45),Fr$1()()}if(i&2){let e=Br$1().$implicit,n=Br$1();Gl$1(),Jl$1(e.status===`failed`?1:-1),Gl$1(),Jl$1(e.status===`uploading`&&e.pausable?2:-1),Gl$1(),hr$1(`surfaceEffects`,!1)(`disabled`,!n.canRemove(e))(`bxTooltip`,e.status===`uploading`?n.text().cancel:n.text().remove)(`bxTooltipDwell`,n.tooltipDwell),br(`aria-label`,n.fileLabel()(e.status===`uploading`?n.text().cancel:n.text().remove,e.file.name))}}function Hm(i,t){if(i&1&&(pr(0,`div`,34,7),ed$1(2,`bx-icon`,35),pr(3,`div`,36)(4,`span`,37,8),eA(6,`bxTruncatedText`),pr(7,`bdi`),P1(8),Fr$1()(),pr(9,`span`,38),Ql$1(10,km,1,1)(11,Dm,1,1)(12,Em,1,1)(13,Rm,1,1)(14,Lm,1,1),Fr$1(),Ql$1(15,Am,2,1,`span`,39),Ql$1(16,Fm,1,7,`bx-progress-bar`,40),Fr$1(),Ql$1(17,Bm,5,7,`div`,41),Fr$1()),i&2){let e,n=t.$implicit,o=u1(5),a=Br$1();Xt(`is-failed`,n.status===`failed`),hr$1(`bxSurfaceInteractive`,!1),br(`data-file-id`,n.id)(`aria-label`,n.file.name),Gl$1(2),hr$1(`name`,a.fileIcon(n)),Gl$1(2),hr$1(`bxTooltipTouch`,o.truncated()?`tap`:`none`)(`bxTooltip`,rA(6,15,n.file.name,o.truncated()))(`bxTooltipDwell`,a.tooltipDwell),br(`tabindex`,o.truncated()?0:null),Gl$1(4),sk(n.file.name),Gl$1(2),Jl$1((e=n.status)===`queued`?10:e===`uploading`?11:e===`uploaded`?12:e===`failed`?13:e===`canceled`?14:-1),Gl$1(5),Jl$1(n.pauseFailed?15:-1),Gl$1(),Jl$1(n.status===`failed`||n.status===`uploading`&&(!n.paused||n.progress!==void 0)?16:-1),Gl$1(),Jl$1(n.status!==`canceled`?17:-1)}}var Ns=class i{document=b(q);i18n=b(PC,{optional:!0});submittedIds=W([]);fileInput=r4.required(`fileInput`);browseTarget=r4.required(`browseTarget`,{read:ye});iconSlots=s4(qn);rows=n4(`row`,{read:ye});retryTargets=n4(`retryTarget`,{read:ye});tooltipDwell=600;validationId=`bx-upload-validation-`+WK();dragging=W(!1);rejections=W([]);uploading=F(()=>this.session().batches().some(t=>t.files.some(e=>e.status===`uploading`&&this.submittedIds().includes(e.id))));hasStartIcon=F(()=>this.iconSlots().some(t=>t.elementRef.nativeElement.hasAttribute(`bxIconStart`)));hasEndIcon=F(()=>this.iconSlots().some(t=>t.elementRef.nativeElement.hasAttribute(`bxIconEnd`)));hasFailed=F(()=>this.errors().size>0);readOnlyState=F(()=>this.readonly()||this.readOnly());editable=F(()=>!this.disabled()&&!this.readOnlyState());accept=F(()=>zi(this.selection()).join(`,`)||null);manual=F(()=>this.selection().startMode!==`automatic`);browseButton=F(()=>{let t=this.button();return t&&t.action!==`upload`?t:void 0});uploadButton=F(()=>{let t=this.button();return t&&t.action===`upload`&&this.manual()?t:void 0});text=F(()=>{let t=this.session().labels,e=this.selection(),n=s(r({},st),{hint:XJ(t.hint,this.i18n)});for(let o of Object.keys(st))n[o]=XJ(t[o]??st[o],this.i18n,{maxFileSize:e.maxFileSize,maxFiles:Bi(e)});return n});fileLabel=F(()=>{let t=this.session().labels.fileLabel;return this.i18n?.version?.(),(e,n)=>XJ(t??`${e} ${n}`,this.i18n,{action:e,fileName:n})});browseDescription=F(()=>this.readOnlyState()?[this.text().readOnly,this.text().hint].filter(Boolean).join(`. `):this.text().hint);errors=F(()=>{let t=/* @__PURE__ */ new Map;for(let e of this.session().batches())for(let n of e.files)n.status===`failed`&&t.set(n.id,XJ(n.error,this.i18n)||this.text().failed);return t});buttonLabel=F(()=>XJ(this.browseButton()?.label??this.uploadButton()?.label,this.i18n));removeActions=F(()=>[{id:`remove`,label:this.text().remove,icon:`trash-2`,role:`destructive`,completion:`dismiss`}]);canClear=F(()=>{if(!this.editable())return!1;let t=this.session();return!!(this.rejections().length||t.staged().length||t.batches().some(e=>e.files.some(n=>t.canRemove(n))))});session=oe.required();selection=oe({});button=oe();focusBatch=oe();disabled=oe(!1,{transform:Ge});readonly=oe(!1,{transform:Ge});readOnly=oe(!1,{transform:Ge});filesRejected=Ok();focusedBatch;constructor(){$e(()=>{this.uploading()||this.submittedIds.set([])}),Bk(t=>{let e=this.session(),n=this.rows(),o=this.document.defaultView;if(!o||!(`IntersectionObserver`in o))return;let a=/* @__PURE__ */ new Set,r=()=>e.setVisibleFiles(this,this.document.hidden?[]:[...a]),u=new IntersectionObserver(m=>{for(let f of m){let P=f.target.dataset.fileId;P&&(f.isIntersecting&&f.intersectionRatio>=.99?a.add(P):a.delete(P))}r()},{threshold:[0,.99,1]});for(let m of n)u.observe(m.nativeElement);this.document.addEventListener(`visibilitychange`,r),t(()=>{u.disconnect(),this.document.removeEventListener(`visibilitychange`,r),e.setVisibleFiles(this,[])})}),Bk(()=>{let t=this.focusBatch();if(this.focusedBatch===t||(this.focusedBatch=void 0,!t||!this.editable()))return;let e=this.retryTargets().find(({nativeElement:n})=>n.dataset.batch===t);e&&(this.focusedBatch=t,e.nativeElement.focus())})}browse(){this.editable()&&this.fileInput().nativeElement.click()}choose(t){let e=Array.from(t.files??[]);t.value=``,this.select(e)}dragOver(t){let e=t.dataTransfer;e?.types.includes(`Files`)&&(t.preventDefault(),e.dropEffect=this.editable()?`copy`:`none`,this.dragging.set(this.editable()))}dragLeave(t,e){(!(t.relatedTarget instanceof Node)||!e.contains(t.relatedTarget))&&this.dragging.set(!1)}drop(t){let e=t.dataTransfer;e?.types.includes(`Files`)&&(t.preventDefault(),this.dragging.set(!1),this.select(Array.from(e.files)))}start(){!this.editable()||this.uploading()||!this.session().staged().length||(this.browseTarget().nativeElement.focus(),this.submittedIds.set(this.session().staged().map(t=>t.id)),this.session().start())}canRemove(t){return this.editable()&&this.session().canRemove(t)}activateRowAction(t,e,n){if(this.canRemove(t)){if(t.status===`uploading`&&n!==void 0){e.focus(),this.session().cancel(n,t.id);return}this.browseTarget().nativeElement.focus(),this.session().remove(t.id,n)}}fileIcon(t){if(t.status===`canceled`)return`file-x`;if(t.status===`failed`)return`file-warning`;let e=t.file.type.toLowerCase();return e.startsWith(`image/`)?`file-image`:e.startsWith(`audio/`)?`file-audio`:e.startsWith(`video/`)?`file-video`:/zip|archive|compressed/.test(e)?`file-archive`:e.startsWith(`text/`)||/pdf|document|sheet/.test(e)?`file-text`:`file`}finishSwipe(t){this.session().remove(t)}togglePause(t,e){this.editable()&&this.session().setPaused(e,t.id,!t.paused)}clearAll(){this.canClear()&&(this.browseTarget().nativeElement.focus(),this.rejections.set([]),this.session().clearAll())}retryAll(){!this.editable()||!this.hasFailed()||(this.browseTarget().nativeElement.focus(),this.session().retryAll())}retry(t,e,n){this.editable()&&(n.focus(),this.session().retry(t,e))}select(t){if(!this.editable()||!t.length)return;let e=this.session().select(t,this.selection());this.rejections.set(e),e.length&&this.filesRejected.emit(e)}static ɵfac=function(e){return new(e||i)};static ɵcmp=Lo$1({type:i,selectors:[[`bx-file-upload`]],contentQueries:function(e,n,o){e&1&&id$1(o,n.iconSlots,qn,4),e&2&&rb$1()},viewQuery:function(e,n){e&1&&Wy(n.fileInput,Yb,5)(n.browseTarget,Qb,5,ye)(n.rows,Jb,5,ye)(n.retryTargets,em,5,ye),e&2&&rb$1(4)},inputs:{session:[1,`session`],selection:[1,`selection`],button:[1,`button`],focusBatch:[1,`focusBatch`],disabled:[1,`disabled`],readonly:[1,`readonly`],readOnly:[1,`readOnly`]},outputs:{filesRejected:`filesRejected`},ngContentSelectors:nm,decls:29,vars:25,consts:[[`zone`,``],[`fileInput`,``],[`dropActions`,``],[`browseTarget`,``],[`startIcon`,``],[`endIcon`,``],[`fileRow`,``],[`row`,``],[`filenameOverflow`,`bxTruncate`],[`retryTarget`,``],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`drop-zone`,3,`dragover`,`dragleave`,`drop`,`bxSurfaceInteractive`],[`type`,`file`,`hidden`,``,3,`change`,`multiple`,`disabled`],[`name`,`cloud-upload`,`size`,`28`,`aria-hidden`,`true`,1,`drop-icon`],[1,`drop-label`],[1,`drop-hint`],[1,`drop-actions`],[`type`,`button`,`bx-button`,``,3,`click`,`variant`,`disabled`,`interactive`,`bxTooltip`,`bxTooltipDwell`],[`bxIconStart`,``,`aria-hidden`,`true`,1,`action-adornment`],[1,`action-label`],[`bxIconEnd`,``,`aria-hidden`,`true`,1,`action-adornment`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`role`,`status`,1,`validation`,3,`id`],[1,`rejections`],[1,`list-actions`],[1,`files`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[1,`projected-icon`],[`size`,`16`,1,`action-icon`,3,`name`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`bxSwipeActions`,``,3,`leftSwipeActions`,`swipeDisabled`,`swipeDismissFocus`,`swipeTooltipDwell`],[`bxSwipeActions`,``,3,`swipeDismissed`,`leftSwipeActions`,`swipeDisabled`,`swipeDismissFocus`,`swipeTooltipDwell`],[`bxSwipeContent`,``,`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,`role`,`group`,`tabindex`,`-1`,1,`file`,3,`bxSurfaceInteractive`],[`size`,`24`,`aria-hidden`,`true`,1,`file-type-icon`,3,`name`],[1,`file-copy`],[`bxTruncate`,``,1,`file-name`,3,`bxTooltipTouch`,`bxTooltip`,`bxTooltipDwell`],[`aria-live`,`polite`,1,`file-state`],[`role`,`status`,1,`file-state`,`pause-error`],[3,`mode`,`value`,`failed`,`emissionIntensity`,`emissionRadius`,`failureText`,`label`],[1,`file-controls`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`file-icon`,`is-retry`,3,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`surfaceEffects`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`name`,`x`,`size`,`20`,`aria-hidden`,`true`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`file-icon`,`is-retry`,3,`click`,`surfaceEffects`,`disabled`,`bxTooltip`,`bxTooltipDwell`],[`name`,`rotate-cw`,`size`,`20`,`aria-hidden`,`true`],[`type`,`button`,`bx-button`,``,`variant`,`text`,1,`file-icon`,3,`click`,`surfaceEffects`,`disabled`,`loading`,`bxTooltip`,`bxTooltipDwell`],[`size`,`20`,`aria-hidden`,`true`,3,`name`]],template:function(e,n){if(e&1){let o=ob$1();nd$1(tm),pr(0,`div`,10,0),ho$1(`dragover`,function(r){return n.dragOver(r)})(`dragleave`,function(r){ol$1(o);let u=u1(1);return rl$1(n.dragLeave(r,u))})(`drop`,function(r){return n.drop(r)}),pr(2,`input`,11,1),ho$1(`change`,function(){ol$1(o);let r=u1(3);return rl$1(n.choose(r))}),Fr$1(),ed$1(4,`bx-icon`,12),pr(5,`p`,13),P1(6),Fr$1(),Ql$1(7,om,2,1,`p`,14),pr(8,`div`,15,2)(10,`button`,16,3),ho$1(`click`,function(){return n.browse()}),pr(12,`span`,17),Ql$1(13,rm,1,4,`ng-container`),Fr$1(),pr(14,`span`,18),P1(15),Fr$1(),pr(16,`span`,19),Ql$1(17,lm,1,4,`ng-container`),Fr$1()(),Ql$1(18,bm,5,7,`button`,20),Fr$1()(),Xl$1(19,gm,3,1,`ng-template`,null,4,sA)(21,fm,3,1,`ng-template`,null,5,sA),pr(23,`div`,21),Ql$1(24,_m,3,0,`ul`,22),Fr$1(),Ql$1(25,Mm,4,5,`div`,23),Ql$1(26,Im,5,0,`ul`,24),Xl$1(27,Hm,18,18,`ng-template`,null,6,sA)}if(e&2){let o,a;Xt(`is-dragging`,n.dragging()&&n.editable())(`is-disabled`,n.disabled()),hr$1(`bxSurfaceInteractive`,!1),Gl$1(2),hr$1(`multiple`,n.selection().multiple===!0)(`disabled`,!n.editable()),br(`accept`,n.accept()),Gl$1(4),sk(n.text().drop),Gl$1(),Jl$1(n.text().hint?7:-1),Gl$1(3),hr$1(`variant`,n.browseButton()?`tonal`:`text`)(`disabled`,n.disabled())(`interactive`,n.editable())(`bxTooltip`,(n.browseButton()?n.buttonLabel():``)||n.text().browse)(`bxTooltipDwell`,n.tooltipDwell),br(`aria-description`,n.browseDescription()||null)(`aria-describedby`,n.rejections().length?n.validationId:null),Gl$1(3),Jl$1((o=n.browseButton())?13:-1,o),Gl$1(2),sk((n.browseButton()?n.buttonLabel():``)||n.text().browse),Gl$1(2),Jl$1((a=n.browseButton())?17:-1,a),Gl$1(),Jl$1(n.session().staged().length||n.uploading()?18:-1),Gl$1(5),hr$1(`id`,n.validationId),Gl$1(),Jl$1(n.rejections().length?24:-1),Gl$1(),Jl$1(n.rejections().length||n.session().staged().length||n.session().batches().length?25:-1),Gl$1(),Jl$1(n.session().staged().length||n.session().batches().length?26:-1)}},dependencies:[Ne,bD,xD,qn,Ma,Ks$1,Tt,At,ft,mn$1],styles:[`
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
}`]})};var ws=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxTextPrefix`,``]],hostAttrs:[1,`bx-field-prefix`,`bx-field-text-adornment`]})};var Ts=class i{static ɵfac=function(e){return new(e||i)};static ɵdir=ue({type:i,selectors:[[``,`bxTextSuffix`,``]],hostAttrs:[1,`bx-field-suffix`,`bx-field-text-adornment`]})};var Ps={parse:i=>{let t=i.trim().match(/^(.*?)(?:\s*(?:ext\.?|x|#)\s*(\d+))?$/i),e=t?.[1].replace(/[\s().-]/g,``)??``;return/^\+[1-9]\d{1,14}$/.test(e)?r({e164:e},t?.[2]?{extension:t[2]}:{}):null},format:i=>`${i.e164}${i.extension?` ext. ${i.extension}`:``}`};var Os=new A$1(`BX_PHONE_NUMBER_ADAPTER`);var jm=[[[``,`bxSuffix`,``],[``,`bxTextSuffix`,``],[``,`bxIconEnd`,``]],[[`bx-error`]],[[`bx-hint`]]];var Wm=[`[bxSuffix], [bxTextSuffix], [bxIconEnd]`,`bx-error`,`bx-hint`];var qm=[`ngProjectAs`,`bx-error`,5,[`bx-error`]];var $m=[`ngProjectAs`,`bx-hint`,5,[`bx-hint`]];var Um=(i,t)=>t.code;function Gm(i,t){if(i&1&&(pr(0,`option`,4),P1(1),Fr$1()),i&2){let e=t.$implicit,n=Br$1(2);hr$1(`value`,e.code),Gl$1(),sk(n.countryText(e))}}function Km(i,t){if(i&1){let e=ob$1();pr(0,`span`,1)(1,`select`,2),ho$1(`change`,function(o){ol$1(e);let a=Br$1();return rl$1(a.onCountryChange(o))}),pr(2,`option`,3),P1(3),Fr$1(),Xm$1(4,Gm,2,2,`option`,4,Um),Fr$1()()}if(i&2){let e=Br$1();Gl$1(),hr$1(`id`,e.controlId()+`-country`)(`ariaLabel`,e.resolvedCountryLabel())(`value`,e.country()??``)(`disabled`,e.effectiveDisabled())(`readOnly`,e.isReadonly()),Gl$1(2),sk(e.resolvedCountryLabel()),Gl$1(),Qm$1(e.countries())}}var Is=class i extends Pe{i18n=b(PC,{optional:!0});sharedAdapter=b(Os,{optional:!0});draft=W(void 0);inputField=r4(gn);effectiveAdapter=F(()=>this.adapter()??this.sharedAdapter??Ps);rawValue=yi(this.value,{parse:t=>{if(!t)return{value:null};let e=this.effectiveAdapter().parse(t,this.country()),n=this.value();return e?{value:n?.e164===e.e164&&n.extension===e.extension?n:e}:{error:{kind:`phone`}}},format:t=>t?this.effectiveAdapter().format(t,this.country()):``});displayValue=F(()=>this.draft()??this.rawValue());resolvedCountryLabel=F(()=>XJ(this.countryLabel(),this.i18n));invalidDraft=F(()=>!!this.displayValue()&&!this.effectiveAdapter().parse(this.displayValue(),this.country()));adapter=oe(void 0);country=o4(void 0);countries=oe([]);countryLabel=oe(`Phone country`);autocomplete=oe(`tel`);reset(){super.reset(),this.draft.set(void 0);let t=this.value();this.rawValue.set(t?this.effectiveAdapter().format(t,this.country()):``),this.inputField()?.reset()}focus(t){this.inputField()?.focus(t)}controlValidationErrors(){return!this.displayValue()&&this.effectiveRequired()?[{kind:`required`}]:this.invalidDraft()?[{kind:`phone`}]:[]}clearPendingEdit(){super.clearPendingEdit(),this.draft.set(void 0)}onPhoneInput(t){if(this.effectiveDisabled()||this.isReadonly())return;let e=String(t??``),n=this.ngControl?.control?.updateOn;n===`blur`||n===`submit`?this.draft.set(e):this.rawValue.set(e)}commitPendingValue(t){let e=this.draft();e===void 0||t===`blur`&&this.ngControl?.control?.updateOn===`submit`||this.effectiveDisabled()||this.isReadonly()||(this.rawValue.set(e),this.draft.set(void 0))}onPhoneBlur(){if(this.markAsTouched(),!this.invalidDraft()&&this.ngControl?.control?.updateOn!==`submit`){let t=this.value();this.rawValue.set(t?this.effectiveAdapter().format(t,this.country()):``),this.draft.set(void 0)}}onCountryChange(t){let e=t.target;if(this.effectiveDisabled()||this.isReadonly()){e.value=this.country()??``;return}this.country.set(e.value||void 0)}countryText(t){return XJ(t.label,this.i18n)}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-phone-input`]],viewQuery:function(e,n){e&1&&Wy(n.inputField,gn,5),e&2&&rb$1()},hostVars:1,hostBindings:function(e,n){e&2&&br(`id`,null)},inputs:{adapter:[1,`adapter`],country:[1,`country`],countries:[1,`countries`],countryLabel:[1,`countryLabel`],autocomplete:[1,`autocomplete`]},outputs:{country:`countryChange`},features:[ht$1],ngContentSelectors:Wm,decls:5,vars:27,consts:[[`type`,`tel`,3,`valueChange`,`touch`,`glassiness`,`id`,`name`,`value`,`label`,`placeholder`,`autocomplete`,`hint`,`hintEnd`,`tooltip`,`error`,`errorPolicy`,`required`,`disabled`,`readOnly`,`loading`,`pending`,`ariaLabel`,`ariaLabelledBy`,`ariaDescribedBy`,`dataTestId`,`appearance`,`floatLabel`,`hideRequiredMarker`,`subscriptSizing`,`tooltipOnTruncate`],[`bxPrefix`,``,1,`bx-phone-country`],[`bxInput`,``,3,`change`,`id`,`ariaLabel`,`value`,`disabled`,`readOnly`],[`value`,``,`disabled`,``],[3,`value`]],template:function(e,n){e&1&&(nd$1(jm),pr(0,`bx-input-field`,0),ho$1(`valueChange`,function(a){return n.onPhoneInput(a)})(`touch`,function(){return n.onPhoneBlur()}),Ql$1(1,Km,6,6,`span`,1),sd$1(2),sd$1(3,1,qm),sd$1(4,2,$m),Fr$1()),e&2&&(hr$1(`glassiness`,n.resolvedGlassiness())(`id`,n.controlId())(`name`,n.name())(`value`,n.displayValue())(`label`,n.label())(`placeholder`,n.placeholder())(`autocomplete`,n.autocomplete())(`hint`,n.hint())(`hintEnd`,n.hintEnd())(`tooltip`,n.tooltip())(`error`,n.showError()?n.errorTexts().join(`
`):void 0)(`errorPolicy`,n.showError()?`always`:`submitted`)(`required`,n.effectiveRequired())(`disabled`,n.effectiveDisabled())(`readOnly`,n.isReadonly())(`loading`,n.loading())(`pending`,n.pending())(`ariaLabel`,n.ariaLabel())(`ariaLabelledBy`,n.ariaLabelledBy())(`ariaDescribedBy`,n.describedBy())(`dataTestId`,n.dataTestId())(`appearance`,n.resolvedAppearance())(`floatLabel`,n.resolvedFloatLabel())(`hideRequiredMarker`,n.resolvedHideRequiredMarker())(`subscriptSizing`,n.resolvedSubscriptSizing())(`tooltipOnTruncate`,n.resolvedTooltipOnTruncate()),Gl$1(),Jl$1(n.countries().length?1:-1))},dependencies:[gn,Ai,Li],styles:[`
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
}`]})};function Zm(i,t){i&1&&ed$1(0,`bx-loading-spinner`,14),i&2&&hr$1(`size`,24)(`decorative`,!0)}function Xm(i,t){if(i&1&&ed$1(0,`bx-icon`,15),i&2){let e=Br$1().$implicit;hr$1(`name`,e===`success`?`check`:e===`failure`?`circle-alert`:`pause`)}}function Ym(i,t){if(i&1&&Ql$1(0,Zm,1,2,`bx-loading-spinner`,14)(1,Xm,1,1,`bx-icon`,15),i&2){let e=t.$implicit;Jl$1(e===`loading`?0:1)}}function Qm(i,t){if(i&1&&(pr(0,`bdi`),P1(1),Fr$1()),i&2){let e=Br$1(3);Gl$1(),sk(e.failedCount())}}function Jm(i,t){if(i&1&&(pr(0,`bdi`),P1(1),Fr$1()),i&2){let e=Br$1(3);Gl$1(),sk(e.canceledCount())}}function eg(i,t){if(i&1&&(pr(0,`div`,7)(1,`bdi`),P1(2),Fr$1(),Ql$1(3,Qm,2,1,`bdi`),Ql$1(4,Jm,2,1,`bdi`),Fr$1()),i&2){let e=Br$1(),n=Br$1();Gl$1(2),sk(n.uploadedCount()),Gl$1(),Jl$1(e.failed?3:-1),Gl$1(),Jl$1(e.canceled?4:-1)}}function tg(i,t){if(i&1&&(pr(0,`p`,8),P1(1),Fr$1()),i&2){let e=Br$1(2);Gl$1(),sk(e.contextTitle())}}function ng(i,t){if(i&1&&(pr(0,`span`),P1(1),Fr$1()),i&2){let e=Br$1(3);Gl$1(),sk(e.filenameSeparator())}}function ig(i,t){if(i&1&&(Ql$1(0,ng,2,1,`span`),pr(1,`bdi`),P1(2),Fr$1()),i&2){let e=t.$implicit,n=t.$index;Jl$1(n!==0?0:-1),Gl$1(2),sk(e)}}function og(i,t){if(i&1){let e=ob$1();pr(0,`button`,16),ho$1(`click`,function(){ol$1(e);let o=Br$1();return rl$1(o.retry())}),ed$1(1,`bx-icon`,17),Fr$1()}if(i&2){let e=Br$1(2);hr$1(`surfaceEffects`,!1)(`bxTooltip`,e.retry())(`bxTooltipDwell`,400),br(`aria-label`,e.retry())(`aria-describedby`,e.summaryId)}}function ag(i,t){if(i&1&&ed$1(0,`bx-progress-bar`,12),i&2){let e=Br$1(),n=Br$1();hr$1(`mode`,e.progress===null?`indeterminate`:`determinate`)(`value`,e.progress??0)(`label`,e.paused?n.paused():n.uploading())}}function rg(i,t){if(i&1&&(pr(0,`a`,13),P1(1),Fr$1()),i&2){let e=Br$1(),n=Br$1();hr$1(`routerLink`,e.returnUrl)(`bxTooltip`,n.reviewFiles())(`bxTooltipDwell`,400),br(`aria-describedby`,n.summaryId),Gl$1(),nb$1(` `,n.reviewFiles(),` `)}}function sg(i,t){if(i&1&&(pr(0,`div`,1)(1,`span`,2)(2,`bx-visual-transition`,3),Xl$1(3,Ym,2,1,`ng-template`),Fr$1()(),pr(4,`div`,4)(5,`div`,5)(6,`h4`,6)(7,`bdi`),P1(8),Fr$1()(),Ql$1(9,eg,5,3,`div`,7),Fr$1(),Ql$1(10,tg,2,1,`p`,8),pr(11,`div`,9)(12,`p`,10,0),eA(14,`bxTruncatedText`),Xm$1(15,ig,3,2,null,null,o1),Fr$1(),Ql$1(17,og,2,5,`button`,11),Fr$1(),Ql$1(18,ag,1,3,`bx-progress-bar`,12),Ql$1(19,rg,2,5,`a`,13),Fr$1()()),i&2){let e=t,n=u1(13),o=Br$1();br(`data-kind`,e.kind),Gl$1(2),hr$1(`value`,e.kind===`progress`&&!e.paused?`loading`:e.kind),Gl$1(4),hr$1(`id`,o.summaryId),Gl$1(2),sk(e.kind===`progress`?e.paused?o.paused():o.uploading():o.outcomeMessage()),Gl$1(),Jl$1(e.kind===`progress`?9:-1),Gl$1(),Jl$1(o.contextTitle()?10:-1),Gl$1(2),hr$1(`bxTooltipTouch`,n.truncated()?`tap`:`none`)(`bxTooltip`,rA(14,13,o.filenames(),n.truncated()))(`bxTooltipDwell`,400),br(`tabindex`,n.truncated()?0:null),Gl$1(3),Qm$1(e.filenames),Gl$1(2),Jl$1(e.kind===`failure`&&e.retry?17:-1),Gl$1(),Jl$1(e.kind===`progress`&&(!e.paused||e.progress!==null)?18:-1),Gl$1(),Jl$1(e.kind===`failure`&&e.returnUrl?19:-1)}}var Hi=class i extends yt{i18n=b(PC,{optional:!0});summaryId=`bx-upload-toast-`+WK();contextTitle=F(()=>XJ(this.data()?.labels?.toastTitle,this.i18n));uploading=F(()=>XJ(this.data()?.labels?.uploading??st.uploading,this.i18n));paused=F(()=>XJ(this.data()?.labels?.paused??st.paused,this.i18n));retry=F(()=>XJ(this.data()?.labels?.retry??st.retry,this.i18n));uploadedCount=F(()=>this.count(`uploaded`,this.data()?.labels?.uploadedCount));failedCount=F(()=>this.count(`failed`,this.data()?.labels?.failedCount));canceledCount=F(()=>this.count(`canceled`,this.data()?.labels?.canceledCount));reviewFiles=F(()=>XJ(this.data()?.labels?.reviewFiles??st.reviewFiles,this.i18n));filenameSeparator=F(()=>XJ(this.data()?.labels?.filenameSeparator??st.filenameSeparator,this.i18n));filenames=F(()=>this.data()?.filenames.join(this.filenameSeparator())??``);outcomeMessage=F(()=>{let t=this.data();if(!t||t.kind===`progress`)return``;let e=t.kind===`success`,n=e?t.uploaded:t.failed,o=e?t.labels?.successMessage:t.labels?.failureMessage,a=e?`${n} ${n===1?`file`:`files`} successfully uploaded`:`${n} ${n===1?`upload`:`uploads`} failed`;return XJ(o??a,this.i18n,{count:n,total:t.total})});count(t,e){let n=this.data(),o=n?.[t]??0,a=n?.total??0;return XJ(e??`${o} / ${a} ${t}`,this.i18n,{count:o,total:a})}static ɵfac=(()=>{let t;return function(n){return(t||(t=fr$1(i)))(n||i)}})();static ɵcmp=Lo$1({type:i,selectors:[[`bx-file-upload-toast`]],features:[ht$1],decls:1,vars:1,consts:[[`filenamesOverflow`,`bxTruncate`],[1,`toast-content`],[`aria-hidden`,`true`,1,`toast-icon`],[3,`value`],[1,`toast-copy`],[`role`,`status`,`aria-atomic`,`true`,1,`toast-summary`],[3,`id`],[1,`counts`],[1,`toast-context`],[1,`toast-details`],[`bxTruncate`,``,1,`toast-filenames`,3,`bxTooltipTouch`,`bxTooltip`,`bxTooltipDwell`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`toast-retry`,3,`surfaceEffects`,`bxTooltip`,`bxTooltipDwell`],[3,`mode`,`value`,`label`],[`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,1,`toast-action`,3,`routerLink`,`bxTooltip`,`bxTooltipDwell`],[3,`size`,`decorative`],[`size`,`24`,3,`name`],[`type`,`button`,`bx-button`,``,`variant`,`text`,`color`,`danger`,1,`toast-retry`,3,`click`,`surfaceEffects`,`bxTooltip`,`bxTooltipDwell`],[`name`,`rotate-cw`,`size`,`20`,`aria-hidden`,`true`]],template:function(e,n){if(e&1&&Ql$1(0,sg,20,16,`div`,1),e&2){let o;Jl$1((o=n.data())?0:-1,o)}},dependencies:[Ne,xD,zt,Ks$1,Qi,At,ft,Fu$1,mn$1],styles:[`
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
}`]})};var ji=class{constructor(t,e,n,o){this.options=t;this.toastrService=e;this.toastrGlobalSettingsService=n;this.router=o;this.labels=r({},t.labels),this.cancelable=t.cancelable??!1,t.notifications&&t.notifications.returnTo&&o&&(this.navigation=o.events.pipe(Co$1(a=>a instanceof Je)).subscribe(()=>{for(let[a,r]of this.batchRuns)for(let u of r)this.syncToast(a,u)}))}options;toastrService;toastrGlobalSettingsService;router;staging=W([]);transfers=W([]);visibleFiles=/* @__PURE__ */ new Map;attempts=/* @__PURE__ */ new Map;batchRuns=/* @__PURE__ */ new Map;fileRuns=/* @__PURE__ */ new Map;destinations=/* @__PURE__ */ new Map;navigation;staged=this.staging.asReadonly();batches=this.transfers.asReadonly();files=F(()=>[...this.staged().map(t=>this.createFileControl(t)),...this.batches().flatMap(t=>t.files.map(e=>this.createFileControl(e,t.id)))]);labels;cancelable;nextId=0;disposed=!1;select(t,e={}){if(this.disposed)return[];let n=e.startMode===`automatic`,o=e.multiple&&!n?this.staging():[],a=zi(e),r=Bi(e),u=e.maxFileSize??1/0,m=[],f=[];for(let P of t)Ms(P,a)?P.size>Math.max(0,u)?f.push({file:P,reason:`size`}):o.length+m.length>=r?f.push({file:P,reason:`count`}):m.push({id:`file-${++this.nextId}`,file:P,status:`queued`}):f.push({file:P,reason:`type`});return m.length&&(n?this.startBatch(m):this.staging.set([...o,...m])),f}canRemove(t){return!this.disposed&&(t.status!==`uploading`||this.cancelable)}remove(t,e){if(this.disposed)return;if(e===void 0){this.staging.update(o=>o.filter(a=>a.id!==t));return}let n=this.transfers().find(o=>o.id===e);n&&this.removeBatchFiles(n,n.files.filter(o=>o.id===t&&this.canRemove(o)))}clearAll(){if(this.disposed)return;let t=this.transfers().map(e=>e.id);this.staging.set([]);for(let e of t){let n=this.transfers().find(o=>o.id===e);n&&this.removeBatchFiles(n,n.files.filter(o=>this.canRemove(o)))}}start(){let t=this.staging();this.disposed||!t.length||(this.staging.set([]),this.startBatch(t))}retry(t,e){let n=this.transfers().find(a=>a.id===t),o=n?.files.find(a=>a.id===e);!this.disposed&&n&&o?.status===`failed`&&this.request(n,[o],!0)}retryAll(){if(!this.disposed)for(let t of this.transfers()){let e=t.files.filter(n=>n.status===`failed`);e.length&&this.request(t,e,!0)}}setVisibleFiles(t,e){if(!this.disposed){e.length?this.visibleFiles.set(t,new Set(e)):this.visibleFiles.delete(t);for(let[n,o]of this.batchRuns)for(let a of o)this.syncToast(n,a)}}setPaused(t,e,n){let o=this.transfers().find(f=>f.id===t)?.files.find(f=>f.id===e),a=this.attempts.get(e),r=a?.pauseHandler;if(!o||!r||!a||!this.isCurrent(e,a)||o.pausePending||n===(o.paused??!1))return;let u=()=>{this.isCurrent(e,a)&&this.updateFile(t,e,{pausePending:!1,pauseFailed:!0})},m=()=>{this.isCurrent(e,a)&&this.updateFile(t,e,{paused:n,pausePending:!1})};this.updateFile(t,e,{pausePending:!0,pauseFailed:!1});try{let f=r(n,a.abortController.signal);f?f.then(m,u):m()}catch{u()}}cancel(t,e){let n=this.transfers().find(a=>a.id===t),o=this.attempts.get(e);!this.cancelable||!o||!n?.files.some(a=>a.id===e)||(this.attempts.delete(e),o.abortController.abort(),this.updateFile(t,e,{status:`canceled`,progress:void 0,pausable:!1,paused:!1,pausePending:!1,pauseFailed:!1}))}clearBatch(t){let e=this.transfers().find(n=>n.id===t);!e||e.files.some(n=>n.status===`uploading`||n.status===`queued`)||this.forgetBatch(t)}destroy(){if(!this.disposed){this.disposed=!0,this.navigation?.unsubscribe();for(let t of this.attempts.values())t.abortController.abort();for(let t of this.batchRuns.values())for(let e of t)for(let n of e.toasts.values())n.close();this.visibleFiles.clear(),this.attempts.clear(),this.batchRuns.clear(),this.fileRuns.clear(),this.destinations.clear(),this.staging.set([]),this.transfers.set([])}}createFileControl(t,e){let n=t.status===`uploading`,o=n&&!!t.pausable&&!t.pausePending,a=r=>{e!==void 0&&this.setPaused(e,t.id,r)};return s(r({},t),{batchId:e,canPause:o&&!t.paused,canResume:o&&!!t.paused,canRetry:t.status===`failed`,canCancel:n&&this.cancelable,canRemove:this.canRemove(t),pause:()=>a(!0),resume:()=>a(!1),retry:()=>{e!==void 0&&this.retry(e,t.id)},cancel:()=>{e!==void 0&&this.cancel(e,t.id)},remove:()=>this.remove(t.id,e)})}startBatch(t){let e={id:WK(),total:t.length,files:t};if(this.options.notifications&&this.options.notifications.returnTo&&this.router){let n=this.options.notifications.returnTo(e.id);this.destinations.set(e.id,[n,$o$1(n,this.router,{paths:`exact`,queryParams:`ignored`,fragment:`ignored`})])}this.transfers.update(n=>[e,...n]),this.request(e,t,!1)}request(t,e,n){let o=new Set(e.map(m=>m.id)),a=s(r({},t),{files:t.files.map(m=>o.has(m.id)?s(r({},m),{status:`uploading`,progress:n&&m.progress!==void 0?0:void 0,error:void 0}):m)}),r$10=e.map(m=>this.createAttempt(t.id,m));this.replaceBatch(a),this.startRun(t.id,e);let u=()=>r$10.forEach(m=>m.fail());try{let m=this.options.upload({batchId:t.id,retry:n,files:r$10});m&&m.then(()=>r$10.forEach(f=>f.complete()),u)}catch{u()}}startRun(t,e){if(this.options.notifications===!1)return;let n={files:/* @__PURE__ */ new Map,toasts:/* @__PURE__ */ new Map},o=/* @__PURE__ */ new Set,a=this.batchRuns.get(t)??[];for(let r$11 of e){let u=this.fileRuns.get(r$11.id),m=u?.files.get(r$11.id);u&&m&&(u.files.set(r$11.id,s(r({},m),{availability:`retried`})),o.add(u)),n.files.set(r$11.id,{name:r$11.file.name,status:`uploading`}),this.fileRuns.set(r$11.id,n)}a.push(n),this.batchRuns.set(t,a);for(let r of o)this.syncToast(t,r),!r.toasts.size&&[...r.files.values()].every(u=>u.availability===`retried`)&&a.splice(a.indexOf(r),1);this.syncToast(t,n)}createAttempt(t,e){let n={abortController:new AbortController};return this.attempts.set(e.id,n),{id:e.id,file:e.file,signal:n.abortController.signal,reportProgress:o=>{if(!this.isCurrent(e.id,n)||o!==void 0&&!Number.isFinite(o))return;this.transfers().find(r=>r.id===t)?.files.find(r=>r.id===e.id)?.paused||this.updateFile(t,e.id,{progress:o===void 0?void 0:Math.max(0,Math.min(100,o))})},setPauseHandler:o=>{this.isCurrent(e.id,n)&&(n.pauseHandler=o,this.updateFile(t,e.id,{pausable:!0}))},complete:()=>this.finish(t,e.id,n,`uploaded`),fail:o=>this.finish(t,e.id,n,`failed`,o)}}isCurrent(t,e){return!this.disposed&&this.attempts.get(t)===e}finish(t,e,n,o,a){this.isCurrent(e,n)&&(this.attempts.delete(e),this.updateFile(t,e,{status:o,error:a,progress:o===`uploaded`?100:this.transfers().find(r=>r.id===t)?.files.find(r=>r.id===e)?.progress,pausable:!1,paused:!1,pausePending:!1,pauseFailed:!1}))}updateFile(t,e,n){let o=this.transfers().find(f=>f.id===t),a=o?.files.find(f=>f.id===e);if(!o||!a)return;let r$12=r(r({},a),n),u=this.fileRuns.get(e),m=u?.files.get(e);this.replaceBatch(s(r({},o),{files:o.files.map(f=>f.id===e?r$12:f)})),u&&m&&(u.files.set(e,s(r({},m),{status:r$12.status,progress:r$12.progress,paused:r$12.paused})),this.syncToast(t,u))}replaceBatch(t){this.transfers.update(e=>e.map(n=>n.id===t.id?t:n))}removeBatchFiles(t,e){if(!e.length)return;let n=new Set(e.map(u=>u.id)),o=t.files.filter(u=>!n.has(u.id)),a=/* @__PURE__ */ new Set,r$13=[];for(let u of e){let m=this.attempts.get(u.id),f=this.fileRuns.get(u.id),P=f?.files.get(u.id);m&&(this.attempts.delete(u.id),r$13.push(m.abortController)),f&&P&&(f.files.set(u.id,s(r({},P),{availability:`removed`,status:u.status===`uploading`?`canceled`:u.status})),this.fileRuns.delete(u.id),a.add(f))}if(o.length){this.replaceBatch(s(r({},t),{files:o}));for(let u of a)this.syncToast(t.id,u)}else this.forgetBatch(t.id);for(let u of r$13)u.abort()}forgetBatch(t){this.transfers.update(e=>e.filter(n=>n.id!==t));for(let e of this.batchRuns.get(t)??[]){for(let n of e.toasts.values())n.close();for(let n of e.files.keys())this.fileRuns.delete(n)}this.batchRuns.delete(t),this.destinations.delete(t)}syncToast(t,e){let n=this.options.notifications;if(n===!1||this.disposed)return;let[o,a]=this.destinations.get(t)??[],r$14=[...e.files.values()],u=r$14.length,m=r$14.filter(de=>de.status===`uploading`),f=m.length>0,P=f&&m.every(de=>de.paused),O=r$14.filter(de=>de.status===`uploaded`),R=r$14.filter(de=>de.status===`failed`&&de.availability!==`retried`),F=R.some(de=>de.availability===void 0),K=[...e.files].filter(([,de])=>de.status===`failed`&&de.availability===void 0).map(([de])=>de),te=K.length>0&&K.every(de=>[...this.visibleFiles.values()].some(Wi=>Wi.has(de))),k=r$14.filter(de=>de.status===`canceled`).length,B=m.some(de=>de.progress===void 0)?null:(u-m.length+m.reduce((de,Wi)=>de+(Wi.progress??0)/100,0))/u*100,X=F?o??null:null,ve=F&&!X?()=>this.retryFailed(t,e):null,ye={total:u,uploaded:O.length,failed:R.length,canceled:k,paused:P,progress:B,returnUrl:X,retry:ve,labels:this.labels},{toasts:le}=e,Qe=n?.durationInMs??this.toastrGlobalSettingsService.durationInMs();if(te&&(le.get(`failure`)?.close(),le.delete(`failure`)),f){(le.has(`progress`)||a&&!a())&&this.showToast(le,s(r({},ye),{kind:`progress`,filenames:r$14.map(de=>de.name)}),0);return}let De=le.get(`progress`),Fn=ye.uploaded>0&&n?.success!==!1&&le.get(`success`)?.data()?.uploaded!==ye.uploaded;le.delete(`progress`),Fn&&De&&(De.state()===`queued`||De.state()===`open`)?le.set(`success`,De):De?.close(),Fn&&this.showToast(le,s(r({},ye),{kind:`success`,filenames:O.map(de=>de.name)}),Qe,!0),ye.failed>0&&!te?this.showToast(le,s(r({},ye),{kind:`failure`,filenames:R.map(de=>de.name)}),F?0:Qe):(le.get(`failure`)?.close(),le.delete(`failure`))}showToast(t,e,n,o=!1){let a=t.get(e.kind),r=e.kind===`failure`?`text-danger`:e.kind===`success`?`text-success`:`text-info`,u=e.kind===`success`&&this.toastrGlobalSettingsService.showProgressBar();if(a&&(!o||a.state()!==`closed`&&a.state()!==`closing`)){let P=a.config().durationInMs!==n||o;a.patch({data:e,durationInMs:P?n:void 0,closeButtonColor:r,progressBarColor:r,showProgressBar:u});return}let m=this.options.notifications,f=this.toastrService.queueToast(Hi,{data:e,position:m?m.position:void 0,durationInMs:n,closeButtonColor:r,progressBarColor:r,showProgressBar:u});t.set(e.kind,f)}retryFailed(t,e){let n=this.transfers().find(a=>a.id===t),o=n?.files.filter(a=>a.status===`failed`&&this.fileRuns.get(a.id)===e)??[];!this.disposed&&n&&o.length&&this.request(n,o,!0)}};var ks=class i{router=b(ht,{optional:!0});toastrGlobalSettingsService=b(vt);toastrService=b(sn);createSession(t,e){let n=new ji(t,this.toastrService,this.toastrGlobalSettingsService,this.router);return e?.onDestroy(()=>n.destroy()),n}static ɵfac=function(e){return new(e||i)};static ɵprov=z({token:i,factory:i.ɵfac,providedIn:`root`})};export{ls as A,sn as B,ge as C,hn as D,gv as E,pt as F,vt as G,sv as H,pv as I,xs as J,wr as K,ri as L,ms as M,mv as N,ks as O,nt as P,rs as R,es as S,gr as T,us as U,ss as V,uv as W,yt as Y,av as _,Gl as a,cv as b,Mn as c,Ns as d,Ri as f,at as g,Tt as h,Et as i,lv as j,ln as k,Ne as l,Ts as m,Cs as n,Is as o,Rn as p,ws as q,Ei as r,Li as s,Ai as t,Nn as u,bs as v,gn as w,dv as x,bv as y,rv as z};