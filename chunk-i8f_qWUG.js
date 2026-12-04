import{o as i}from"./main-QFS7H3X6.js";import{H as xt,b as dn,c as Mi,h as _e,x as et}from"./chunk-BGU01457.js";import{Y as qi,t as $n}from"./chunk-BqaHTH1U.js";import{$ as Fd,$r as bk,Ai as ge,Ba as qo,F as Dt,Fo as xr,Gr as b,Li as hd,Or as Yr,_o as vr,_r as We,ai as cd,ba as nD,da as ko,fi as ee,ir as Uk,t as $,wi as gA,wo as wr,zi as hk}from"./chunk-BYREE6oR.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var T=class p extends dn{updateMessage(){this.toast.patch({data:{message:`Updated from inside this notification.`}})}dismiss(){this.toast?.close({openedCount:(this.data()?.openedCount??0)+1})}static ɵfac=(()=>{let e;return function(t){return(e||(e=xr(p)))(t||p)}})();static ɵcmp=qo({type:p,selectors:[[`app-demo-toast`]],features:[Dt],decls:11,vars:2,consts:[[1,`notification`],[1,`notification-content`],[1,`notification-title`],[1,`notification-message`],[1,`notification-actions`],[`type`,`button`,`bx-button`,``,`variant`,`text`,3,`click`]],template:function(n,t){n&1&&(vr(0,`div`,0)(1,`div`,1)(2,`h4`,2),gA(3),Yr(),vr(4,`p`,3),gA(5),Yr(),vr(6,`div`,4)(7,`button`,5),ko(`click`,function(){return t.updateMessage()}),gA(8,`Patch message inside`),Yr(),vr(9,`button`,5),ko(`click`,function(){return t.dismiss()}),gA(10,`Dismiss with result`),Yr()()()()),n&2&&(cd(3),bk(t.data()?.title),cd(2),bk(t.data()?.message))},dependencies:[_e],styles:[`
.notification[_ngcontent-%COMP%] {
  display: flex;
  position: relative;
  padding: var(--%NS%bx-space-4, 1rem);
  min-block-size: 2.5rem;
  color: var(--%NS%bx-text-primary);
}
.notification-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  flex: 1;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  padding-inline-end: var(--%NS%bx-space-6, 1.5rem);
  overflow-wrap: anywhere;
}
.notification-title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}
.notification-message[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}
.notification-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  max-inline-size: 100%;
  padding-block-start: var(--%NS%bx-space-2, 0.5rem);
}
.notification-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  max-inline-size: 100%;
  overflow-wrap: anywhere;
}`]})};var L={position:`top-right`,glassiness:`auto`,glassQuality:`enhanced`,wrapperClass:``,closeLabel:``,title:`Workspace update`,message:`Your preferences have been saved.`,durationInMs:5e3,maxOpened:4,animate:!0,swipeToDismiss:!0,type:`info`,icon:`info`,loading:!1,showCloseButton:!0,showProgressBar:!0,hasDefaultBackground:!0,language:`en`};var N=class p{destroyRef=b(ge);toastrService=b(Mi);toastrGlobalSettingsService=b(xt);overlayDemoI18nService=b(i);demoToasts=/* @__PURE__ */ new Set;customToasts=/* @__PURE__ */ new Set;transitionTimeouts=/* @__PURE__ */ new Map;previousMaxOpened=this.toastrGlobalSettingsService.maxOpened();previousLanguage=this.overlayDemoI18nService.language();liveToast=$(null);customToast=$(null);args=ee(L);action=Uk();openedCount=0;constructor(){We(()=>{let e=this.args();this.toastrGlobalSettingsService.maxOpened.set(e.maxOpened),this.overlayDemoI18nService.setLanguage(e.language)}),this.destroyRef.onDestroy(()=>{for(let e of this.transitionTimeouts.values())clearTimeout(e);for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.toastrGlobalSettingsService.maxOpened.set(this.previousMaxOpened),this.overlayDemoI18nService.setLanguage(this.previousLanguage)})}queueToast(){let e=this.args(),n=this.toastrService.queueToast(T,{position:e.position,glassiness:e.glassiness,glassQuality:e.glassQuality,wrapperClass:e.wrapperClass,durationInMs:e.durationInMs,animate:e.animate,swipeToDismiss:e.swipeToDismiss,hasDefaultBackground:e.hasDefaultBackground,showCloseButton:e.showCloseButton,showProgressBar:e.showProgressBar,closeLabel:e.closeLabel||{key:`overlay.closeToast`},data:{title:e.title,message:e.message,openedCount:this.openedCount}});this.customToast.set(n),this.customToasts.add(n),this.action.emit({name:`queueCustomToast`,payload:e}),n.afterClosed$.pipe(Fd(this.destroyRef)).subscribe(t=>{this.openedCount=t?.openedCount??this.openedCount,this.customToasts.delete(n),this.customToast()===n&&this.customToast.set(null),this.action.emit({name:`customToastClosed`,payload:t})})}openLiveToast(e=this.args().type,n=!1){let t=this.args(),s$1=this.toastrService.queueToast(et,{position:t.position,glassiness:t.glassiness,glassQuality:t.glassQuality,wrapperClass:t.wrapperClass,durationInMs:n?0:t.durationInMs,animate:t.animate,swipeToDismiss:t.swipeToDismiss,showCloseButton:t.showCloseButton,showProgressBar:t.showProgressBar,hasDefaultBackground:t.hasDefaultBackground,closeButtonColor:`text-${e}`,progressBarColor:`text-${e}`,closeLabel:t.closeLabel||{key:`overlay.closeToast`},data:{title:t.title,message:t.message,type:e,icon:t.icon?{name:t.icon}:null,loading:t.loading}});this.trackToast(s$1),this.liveToast.set(s$1),this.action.emit({name:`queueSimpleToast`,payload:s(r({},t),{type:e,durationInMs:n?0:t.durationInMs})})}patchLiveToast(e=!1){let n=this.args();this.liveToast()?.patch({data:{title:n.title,message:n.message,type:n.type,icon:n.icon?{name:n.icon}:null,loading:n.loading},showCloseButton:n.showCloseButton,showProgressBar:n.showProgressBar,closeButtonColor:`text-${n.type}`,progressBarColor:`text-${n.type}`,hasDefaultBackground:n.hasDefaultBackground,durationInMs:e?n.durationInMs:void 0}),this.action.emit({name:`patch`,payload:s(r({},n),{resetLifetime:e})})}patchCustomToast(){let e=this.args().message;this.customToast()?.patch({data:{message:e}}),this.action.emit({name:`patchCustomToast`,payload:{message:e}})}pauseToast(){this.liveToast()?.pause(),this.action.emit({name:`pause`,payload:void 0})}resumeToast(){this.liveToast()?.resume(),this.action.emit({name:`resume`,payload:void 0})}dismissToast(){this.liveToast()?.close(),this.action.emit({name:`dismiss`,payload:void 0})}loadingToSuccess(){let e=this.toastrService.queueInfo({title:`File upload`,message:`Uploading your file…`,icon:{name:`upload`},loading:!0,durationInMs:0});this.trackToast(e),this.liveToast.set(e),this.action.emit({name:`uploadStarted`,payload:void 0});let n=setTimeout(()=>{this.transitionTimeouts.delete(e),e.patch({data:{message:`Upload complete`,type:`success`,icon:{name:`check`},loading:!1},closeButtonColor:`text-success`,progressBarColor:`text-success`,durationInMs:4e3}),this.action.emit({name:`uploadCompleted`,payload:{durationInMs:4e3}})},1800);this.transitionTimeouts.set(e,n)}releaseQueueDemo(){for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.action.emit({name:`dismissAllExampleToasts`,payload:void 0})}trackToast(e){this.demoToasts.add(e),e.afterClosed$.pipe(Fd(this.destroyRef)).subscribe(()=>{let n=this.transitionTimeouts.get(e);n!==void 0&&clearTimeout(n),this.transitionTimeouts.delete(e),this.demoToasts.delete(e),this.liveToast()===e&&this.liveToast.set(null),this.action.emit({name:`afterClosed`,payload:void 0})})}static ɵfac=function(n){return new(n||p)};static ɵcmp=qo({type:p,selectors:[[`app-toastr-demo`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:59,vars:9,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`bell`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`timer-off`,`size`,`16`],[`role`,`status`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`timer-reset`,`size`,`16`],[`name`,`pause`,`size`,`16`],[`name`,`play`,`size`,`16`],[`name`,`x`,`size`,`16`],[`title`,`More examples`,3,`headingLevel`],[1,`additional-examples`],[`name`,`panels-top-left`,`size`,`16`],[`name`,`pencil`,`size`,`16`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`routerLink`,`/components/file-upload`],[`name`,`list-x`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`info`,3,`click`],[`name`,`info`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`success`,3,`click`],[`name`,`circle-check`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`warn`,3,`click`],[`name`,`triangle-alert`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`],[`name`,`circle-alert`,`size`,`16`]],template:function(n,t){n&1&&(vr(0,`div`,0)(1,`button`,1),ko(`click`,function(){return t.openLiveToast()}),hd(2,`bx-icon`,2),gA(3,`Show notification`),Yr(),vr(4,`button`,3),ko(`click`,function(){return t.openLiveToast(t.args().type,!0)}),hd(5,`bx-icon`,4),gA(6,`Persistent notification `),Yr()(),vr(7,`p`,5),gA(8),Yr(),vr(9,`div`,0)(10,`button`,6),ko(`click`,function(){return t.patchLiveToast()}),hd(11,`bx-icon`,7),gA(12,`Apply changes `),Yr(),vr(13,`button`,6),ko(`click`,function(){return t.patchLiveToast(!0)}),hd(14,`bx-icon`,8),gA(15,`Restart timer `),Yr(),vr(16,`button`,6),ko(`click`,function(){return t.pauseToast()}),hd(17,`bx-icon`,9),gA(18,`Pause`),Yr(),vr(19,`button`,6),ko(`click`,function(){return t.resumeToast()}),hd(20,`bx-icon`,10),gA(21,`Resume`),Yr(),vr(22,`button`,6),ko(`click`,function(){return t.dismissToast()}),hd(23,`bx-icon`,11),gA(24,`Dismiss`),Yr()(),vr(25,`p`),gA(26,`Changes apply to new notifications. Use Apply changes to update the selected notification.`),Yr(),vr(27,`bx-collapsible`,12)(28,`div`,13)(29,`div`,0)(30,`button`,3),ko(`click`,function(){return t.queueToast()}),hd(31,`bx-icon`,14),gA(32,`Custom notification`),Yr(),vr(33,`button`,6),ko(`click`,function(){return t.patchCustomToast()}),hd(34,`bx-icon`,15),gA(35,`Update custom notification `),Yr(),vr(36,`button`,3),ko(`click`,function(){return t.loadingToSuccess()}),hd(37,`bx-icon`,16),gA(38,`Upload example`),Yr(),vr(39,`a`,17),gA(40,`File upload playground`),Yr(),vr(41,`button`,3),ko(`click`,function(){return t.releaseQueueDemo()}),hd(42,`bx-icon`,18),gA(43,`Dismiss all`),Yr()(),vr(44,`div`,0)(45,`button`,19),ko(`click`,function(){return t.openLiveToast(`info`)}),hd(46,`bx-icon`,20),gA(47,`Info`),Yr(),vr(48,`button`,21),ko(`click`,function(){return t.openLiveToast(`success`)}),hd(49,`bx-icon`,22),gA(50,`Success `),Yr(),vr(51,`button`,23),ko(`click`,function(){return t.openLiveToast(`warn`)}),hd(52,`bx-icon`,24),gA(53,`Warning `),Yr(),vr(54,`button`,25),ko(`click`,function(){return t.openLiveToast(`danger`)}),hd(55,`bx-icon`,26),gA(56,`Error `),Yr()(),vr(57,`p`),gA(58,`Open more notifications than maxOpened to inspect queueing. Hover, keyboard focus and Pause independently pause timed notifications.`),Yr()()()),n&2&&(cd(8),hk(`Selected notification: `,t.liveToast()?.state()??`none`,`. `,t.liveToast()?.paused()?`Paused`:``),cd(2),wr(`disabled`,!t.liveToast()),cd(3),wr(`disabled`,!t.liveToast()),cd(3),wr(`disabled`,!t.liveToast()),cd(3),wr(`disabled`,!t.liveToast()),cd(3),wr(`disabled`,!t.liveToast()),cd(5),wr(`headingLevel`,3),cd(6),wr(`disabled`,!t.customToast()))},dependencies:[_e,nD,$n,qi],styles:[`
[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--%NS%bx-space-4, 1rem);
  inline-size: 100%;
  min-inline-size: 0;
  max-inline-size: 100%;
}
.story-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-3, 0.75rem);
  max-inline-size: 100%;
}
.story-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  max-inline-size: 100%;
  white-space: normal;
  overflow-wrap: anywhere;
  text-align: start;
}
p[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
bx-collapsible[_ngcontent-%COMP%] {
  inline-size: 100%;
}
.additional-examples[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  min-inline-size: 0;
}`]})};export{N as Toastr};