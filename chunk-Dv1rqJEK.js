import{r as i}from"./main-UGAC7E2K.js";import{C as ft,P as nn,T as ht,o as Me,x as et}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{i as Gi,x as Wn}from"./chunk-CKcB48DR.js";import{Aa as q,Bi as jr,Io as yd,Oa as pr,Pr as bt,Qa as sk,Qt as Oo,Vr as cr,Wa as re,Wt as Nk,bi as he,fa as nk,jr as b,kn as Ul,ln as Ql,r as $e,si as fD,ta as lr,ui as fo,vn as T1}from"./chunk-BaxAIo72.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var T=class p extends ft{updateMessage(){this.toast.patch({data:{message:`Updated from inside this notification.`}})}dismiss(){this.toast?.close({openedCount:(this.data()?.openedCount??0)+1})}static ɵfac=(()=>{let e;return function(t){return(e||(e=lr(p)))(t||p)}})();static ɵcmp=Oo({type:p,selectors:[[`app-demo-toast`]],features:[bt],decls:11,vars:2,consts:[[1,`notification`],[1,`notification-content`],[1,`notification-title`],[1,`notification-message`],[1,`notification-actions`],[`type`,`button`,`bx-button`,``,`variant`,`text`,3,`click`]],template:function(n,t){n&1&&(cr(0,`div`,0)(1,`div`,1)(2,`h4`,2),T1(3),jr(),cr(4,`p`,3),T1(5),jr(),cr(6,`div`,4)(7,`button`,5),fo(`click`,function(){return t.updateMessage()}),T1(8,`Patch message inside`),jr(),cr(9,`button`,5),fo(`click`,function(){return t.dismiss()}),T1(10,`Dismiss with result`),jr()()()()),n&2&&(Ul(3),nk(t.data()?.title),Ul(2),nk(t.data()?.message))},dependencies:[Me],styles:[`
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
}`]})};var L={position:`top-right`,glassiness:`auto`,glassQuality:`enhanced`,wrapperClass:``,closeLabel:``,title:`Workspace update`,message:`Your preferences have been saved.`,durationInMs:5e3,maxOpened:4,animate:!0,swipeToDismiss:!0,type:`info`,icon:`info`,loading:!1,showCloseButton:!0,showProgressBar:!0,hasDefaultBackground:!0,language:`en`};var N=class p{destroyRef=b(he);toastrService=b(nn);toastrGlobalSettingsService=b(ht);overlayDemoI18nService=b(i);demoToasts=/* @__PURE__ */ new Set;customToasts=/* @__PURE__ */ new Set;transitionTimeouts=/* @__PURE__ */ new Map;previousMaxOpened=this.toastrGlobalSettingsService.maxOpened();previousLanguage=this.overlayDemoI18nService.language();liveToast=q(null);customToast=q(null);args=re(L);action=Nk();openedCount=0;constructor(){$e(()=>{let e=this.args();this.toastrGlobalSettingsService.maxOpened.set(e.maxOpened),this.overlayDemoI18nService.setLanguage(e.language)}),this.destroyRef.onDestroy(()=>{for(let e of this.transitionTimeouts.values())clearTimeout(e);for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.toastrGlobalSettingsService.maxOpened.set(this.previousMaxOpened),this.overlayDemoI18nService.setLanguage(this.previousLanguage)})}queueToast(){let e=this.args(),n=this.toastrService.queueToast(T,{position:e.position,glassiness:e.glassiness,glassQuality:e.glassQuality,wrapperClass:e.wrapperClass,durationInMs:e.durationInMs,animate:e.animate,swipeToDismiss:e.swipeToDismiss,hasDefaultBackground:e.hasDefaultBackground,showCloseButton:e.showCloseButton,showProgressBar:e.showProgressBar,closeLabel:e.closeLabel||{key:`overlay.closeToast`},data:{title:e.title,message:e.message,openedCount:this.openedCount}});this.customToast.set(n),this.customToasts.add(n),this.action.emit({name:`queueCustomToast`,payload:e}),n.afterClosed$.pipe(yd(this.destroyRef)).subscribe(t=>{this.openedCount=t?.openedCount??this.openedCount,this.customToasts.delete(n),this.customToast()===n&&this.customToast.set(null),this.action.emit({name:`customToastClosed`,payload:t})})}openLiveToast(e=this.args().type,n=!1){let t=this.args(),s$1=this.toastrService.queueToast(et,{position:t.position,glassiness:t.glassiness,glassQuality:t.glassQuality,wrapperClass:t.wrapperClass,durationInMs:n?0:t.durationInMs,animate:t.animate,swipeToDismiss:t.swipeToDismiss,showCloseButton:t.showCloseButton,showProgressBar:t.showProgressBar,hasDefaultBackground:t.hasDefaultBackground,closeButtonColor:`text-${e}`,progressBarColor:`text-${e}`,closeLabel:t.closeLabel||{key:`overlay.closeToast`},data:{title:t.title,message:t.message,type:e,icon:t.icon?{name:t.icon}:null,loading:t.loading}});this.trackToast(s$1),this.liveToast.set(s$1),this.action.emit({name:`queueSimpleToast`,payload:s(r({},t),{type:e,durationInMs:n?0:t.durationInMs})})}patchLiveToast(e=!1){let n=this.args();this.liveToast()?.patch({data:{title:n.title,message:n.message,type:n.type,icon:n.icon?{name:n.icon}:null,loading:n.loading},showCloseButton:n.showCloseButton,showProgressBar:n.showProgressBar,closeButtonColor:`text-${n.type}`,progressBarColor:`text-${n.type}`,hasDefaultBackground:n.hasDefaultBackground,durationInMs:e?n.durationInMs:void 0}),this.action.emit({name:`patch`,payload:s(r({},n),{resetLifetime:e})})}patchCustomToast(){let e=this.args().message;this.customToast()?.patch({data:{message:e}}),this.action.emit({name:`patchCustomToast`,payload:{message:e}})}pauseToast(){this.liveToast()?.pause(),this.action.emit({name:`pause`,payload:void 0})}resumeToast(){this.liveToast()?.resume(),this.action.emit({name:`resume`,payload:void 0})}dismissToast(){this.liveToast()?.close(),this.action.emit({name:`dismiss`,payload:void 0})}loadingToSuccess(){let e=this.toastrService.queueInfo({title:`File upload`,message:`Uploading your file…`,icon:{name:`upload`},loading:!0,durationInMs:0});this.trackToast(e),this.liveToast.set(e),this.action.emit({name:`uploadStarted`,payload:void 0});let n=setTimeout(()=>{this.transitionTimeouts.delete(e),e.patch({data:{message:`Upload complete`,type:`success`,icon:{name:`check`},loading:!1},closeButtonColor:`text-success`,progressBarColor:`text-success`,durationInMs:4e3}),this.action.emit({name:`uploadCompleted`,payload:{durationInMs:4e3}})},1800);this.transitionTimeouts.set(e,n)}releaseQueueDemo(){for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.action.emit({name:`dismissAllExampleToasts`,payload:void 0})}trackToast(e){this.demoToasts.add(e),e.afterClosed$.pipe(yd(this.destroyRef)).subscribe(()=>{let n=this.transitionTimeouts.get(e);n!==void 0&&clearTimeout(n),this.transitionTimeouts.delete(e),this.demoToasts.delete(e),this.liveToast()===e&&this.liveToast.set(null),this.action.emit({name:`afterClosed`,payload:void 0})})}static ɵfac=function(n){return new(n||p)};static ɵcmp=Oo({type:p,selectors:[[`app-toastr-demo`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:59,vars:9,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`bell`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`timer-off`,`size`,`16`],[`role`,`status`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`timer-reset`,`size`,`16`],[`name`,`pause`,`size`,`16`],[`name`,`play`,`size`,`16`],[`name`,`x`,`size`,`16`],[`title`,`More examples`,3,`headingLevel`],[1,`additional-examples`],[`name`,`panels-top-left`,`size`,`16`],[`name`,`pencil`,`size`,`16`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`routerLink`,`/components/file-upload`],[`name`,`list-x`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`info`,3,`click`],[`name`,`info`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`success`,3,`click`],[`name`,`circle-check`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`warn`,3,`click`],[`name`,`triangle-alert`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`],[`name`,`circle-alert`,`size`,`16`]],template:function(n,t){n&1&&(cr(0,`div`,0)(1,`button`,1),fo(`click`,function(){return t.openLiveToast()}),Ql(2,`bx-icon`,2),T1(3,`Show notification`),jr(),cr(4,`button`,3),fo(`click`,function(){return t.openLiveToast(t.args().type,!0)}),Ql(5,`bx-icon`,4),T1(6,`Persistent notification `),jr()(),cr(7,`p`,5),T1(8),jr(),cr(9,`div`,0)(10,`button`,6),fo(`click`,function(){return t.patchLiveToast()}),Ql(11,`bx-icon`,7),T1(12,`Apply changes `),jr(),cr(13,`button`,6),fo(`click`,function(){return t.patchLiveToast(!0)}),Ql(14,`bx-icon`,8),T1(15,`Restart timer `),jr(),cr(16,`button`,6),fo(`click`,function(){return t.pauseToast()}),Ql(17,`bx-icon`,9),T1(18,`Pause`),jr(),cr(19,`button`,6),fo(`click`,function(){return t.resumeToast()}),Ql(20,`bx-icon`,10),T1(21,`Resume`),jr(),cr(22,`button`,6),fo(`click`,function(){return t.dismissToast()}),Ql(23,`bx-icon`,11),T1(24,`Dismiss`),jr()(),cr(25,`p`),T1(26,`Changes apply to new notifications. Use Apply changes to update the selected notification.`),jr(),cr(27,`bx-collapsible`,12)(28,`div`,13)(29,`div`,0)(30,`button`,3),fo(`click`,function(){return t.queueToast()}),Ql(31,`bx-icon`,14),T1(32,`Custom notification`),jr(),cr(33,`button`,6),fo(`click`,function(){return t.patchCustomToast()}),Ql(34,`bx-icon`,15),T1(35,`Update custom notification `),jr(),cr(36,`button`,3),fo(`click`,function(){return t.loadingToSuccess()}),Ql(37,`bx-icon`,16),T1(38,`Upload example`),jr(),cr(39,`a`,17),T1(40,`File upload playground`),jr(),cr(41,`button`,3),fo(`click`,function(){return t.releaseQueueDemo()}),Ql(42,`bx-icon`,18),T1(43,`Dismiss all`),jr()(),cr(44,`div`,0)(45,`button`,19),fo(`click`,function(){return t.openLiveToast(`info`)}),Ql(46,`bx-icon`,20),T1(47,`Info`),jr(),cr(48,`button`,21),fo(`click`,function(){return t.openLiveToast(`success`)}),Ql(49,`bx-icon`,22),T1(50,`Success `),jr(),cr(51,`button`,23),fo(`click`,function(){return t.openLiveToast(`warn`)}),Ql(52,`bx-icon`,24),T1(53,`Warning `),jr(),cr(54,`button`,25),fo(`click`,function(){return t.openLiveToast(`danger`)}),Ql(55,`bx-icon`,26),T1(56,`Error `),jr()(),cr(57,`p`),T1(58,`Open more notifications than maxOpened to inspect queueing. Hover, keyboard focus and Pause independently pause timed notifications.`),jr()()()),n&2&&(Ul(8),sk(`Selected notification: `,t.liveToast()?.state()??`none`,`. `,t.liveToast()?.paused()?`Paused`:``),Ul(2),pr(`disabled`,!t.liveToast()),Ul(3),pr(`disabled`,!t.liveToast()),Ul(3),pr(`disabled`,!t.liveToast()),Ul(3),pr(`disabled`,!t.liveToast()),Ul(3),pr(`disabled`,!t.liveToast()),Ul(5),pr(`headingLevel`,3),Ul(6),pr(`disabled`,!t.customToast()))},dependencies:[Me,fD,Wn,Gi],styles:[`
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