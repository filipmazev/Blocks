import{r as i}from"./main-5NW4XECT.js";import{C as ft,P as nn,T as ht,o as Me,x as et}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{i as Gi,x as Wn}from"./chunk-BNXUTiF9.js";import{An as We,Cn as V1,Et as Lo,F as ED,Sa as pr,To as ve,Wn as Yl,Wr as dk,_r as b,b as Bk,bo as uk,di as ho,ko as vt,ma as oe,pa as od,q as Fr,t as $,w as Cd,wr as br,xo as ur}from"./chunk-DtCsjIPm.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var T=class p extends ft{updateMessage(){this.toast.patch({data:{message:`Updated from inside this notification.`}})}dismiss(){this.toast?.close({openedCount:(this.data()?.openedCount??0)+1})}static ɵfac=(()=>{let e;return function(t){return(e||(e=pr(p)))(t||p)}})();static ɵcmp=Lo({type:p,selectors:[[`app-demo-toast`]],features:[vt],decls:11,vars:2,consts:[[1,`notification`],[1,`notification-content`],[1,`notification-title`],[1,`notification-message`],[1,`notification-actions`],[`type`,`button`,`bx-button`,``,`variant`,`text`,3,`click`]],template:function(n,t){n&1&&(ur(0,`div`,0)(1,`div`,1)(2,`h4`,2),V1(3),Fr(),ur(4,`p`,3),V1(5),Fr(),ur(6,`div`,4)(7,`button`,5),ho(`click`,function(){return t.updateMessage()}),V1(8,`Patch message inside`),Fr(),ur(9,`button`,5),ho(`click`,function(){return t.dismiss()}),V1(10,`Dismiss with result`),Fr()()()()),n&2&&(Yl(3),dk(t.data()?.title),Yl(2),dk(t.data()?.message))},dependencies:[Me],styles:[`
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
}`]})};var L={position:`top-right`,glassiness:`auto`,glassQuality:`enhanced`,wrapperClass:``,closeLabel:``,title:`Workspace update`,message:`Your preferences have been saved.`,durationInMs:5e3,maxOpened:4,animate:!0,swipeToDismiss:!0,type:`info`,icon:`info`,loading:!1,showCloseButton:!0,showProgressBar:!0,hasDefaultBackground:!0,language:`en`};var N=class p{destroyRef=b(ve);toastrService=b(nn);toastrGlobalSettingsService=b(ht);overlayDemoI18nService=b(i);demoToasts=/* @__PURE__ */ new Set;customToasts=/* @__PURE__ */ new Set;transitionTimeouts=/* @__PURE__ */ new Map;previousMaxOpened=this.toastrGlobalSettingsService.maxOpened();previousLanguage=this.overlayDemoI18nService.language();liveToast=$(null);customToast=$(null);args=oe(L);action=Bk();openedCount=0;constructor(){We(()=>{let e=this.args();this.toastrGlobalSettingsService.maxOpened.set(e.maxOpened),this.overlayDemoI18nService.setLanguage(e.language)}),this.destroyRef.onDestroy(()=>{for(let e of this.transitionTimeouts.values())clearTimeout(e);for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.toastrGlobalSettingsService.maxOpened.set(this.previousMaxOpened),this.overlayDemoI18nService.setLanguage(this.previousLanguage)})}queueToast(){let e=this.args(),n=this.toastrService.queueToast(T,{position:e.position,glassiness:e.glassiness,glassQuality:e.glassQuality,wrapperClass:e.wrapperClass,durationInMs:e.durationInMs,animate:e.animate,swipeToDismiss:e.swipeToDismiss,hasDefaultBackground:e.hasDefaultBackground,showCloseButton:e.showCloseButton,showProgressBar:e.showProgressBar,closeLabel:e.closeLabel||{key:`overlay.closeToast`},data:{title:e.title,message:e.message,openedCount:this.openedCount}});this.customToast.set(n),this.customToasts.add(n),this.action.emit({name:`queueCustomToast`,payload:e}),n.afterClosed$.pipe(Cd(this.destroyRef)).subscribe(t=>{this.openedCount=t?.openedCount??this.openedCount,this.customToasts.delete(n),this.customToast()===n&&this.customToast.set(null),this.action.emit({name:`customToastClosed`,payload:t})})}openLiveToast(e=this.args().type,n=!1){let t=this.args(),s$1=this.toastrService.queueToast(et,{position:t.position,glassiness:t.glassiness,glassQuality:t.glassQuality,wrapperClass:t.wrapperClass,durationInMs:n?0:t.durationInMs,animate:t.animate,swipeToDismiss:t.swipeToDismiss,showCloseButton:t.showCloseButton,showProgressBar:t.showProgressBar,hasDefaultBackground:t.hasDefaultBackground,closeButtonColor:`text-${e}`,progressBarColor:`text-${e}`,closeLabel:t.closeLabel||{key:`overlay.closeToast`},data:{title:t.title,message:t.message,type:e,icon:t.icon?{name:t.icon}:null,loading:t.loading}});this.trackToast(s$1),this.liveToast.set(s$1),this.action.emit({name:`queueSimpleToast`,payload:s(r({},t),{type:e,durationInMs:n?0:t.durationInMs})})}patchLiveToast(e=!1){let n=this.args();this.liveToast()?.patch({data:{title:n.title,message:n.message,type:n.type,icon:n.icon?{name:n.icon}:null,loading:n.loading},showCloseButton:n.showCloseButton,showProgressBar:n.showProgressBar,closeButtonColor:`text-${n.type}`,progressBarColor:`text-${n.type}`,hasDefaultBackground:n.hasDefaultBackground,durationInMs:e?n.durationInMs:void 0}),this.action.emit({name:`patch`,payload:s(r({},n),{resetLifetime:e})})}patchCustomToast(){let e=this.args().message;this.customToast()?.patch({data:{message:e}}),this.action.emit({name:`patchCustomToast`,payload:{message:e}})}pauseToast(){this.liveToast()?.pause(),this.action.emit({name:`pause`,payload:void 0})}resumeToast(){this.liveToast()?.resume(),this.action.emit({name:`resume`,payload:void 0})}dismissToast(){this.liveToast()?.close(),this.action.emit({name:`dismiss`,payload:void 0})}loadingToSuccess(){let e=this.toastrService.queueInfo({title:`File upload`,message:`Uploading your file…`,icon:{name:`upload`},loading:!0,durationInMs:0});this.trackToast(e),this.liveToast.set(e),this.action.emit({name:`uploadStarted`,payload:void 0});let n=setTimeout(()=>{this.transitionTimeouts.delete(e),e.patch({data:{message:`Upload complete`,type:`success`,icon:{name:`check`},loading:!1},closeButtonColor:`text-success`,progressBarColor:`text-success`,durationInMs:4e3}),this.action.emit({name:`uploadCompleted`,payload:{durationInMs:4e3}})},1800);this.transitionTimeouts.set(e,n)}releaseQueueDemo(){for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.action.emit({name:`dismissAllExampleToasts`,payload:void 0})}trackToast(e){this.demoToasts.add(e),e.afterClosed$.pipe(Cd(this.destroyRef)).subscribe(()=>{let n=this.transitionTimeouts.get(e);n!==void 0&&clearTimeout(n),this.transitionTimeouts.delete(e),this.demoToasts.delete(e),this.liveToast()===e&&this.liveToast.set(null),this.action.emit({name:`afterClosed`,payload:void 0})})}static ɵfac=function(n){return new(n||p)};static ɵcmp=Lo({type:p,selectors:[[`app-toastr-demo`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:59,vars:9,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`bell`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`timer-off`,`size`,`16`],[`role`,`status`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`timer-reset`,`size`,`16`],[`name`,`pause`,`size`,`16`],[`name`,`play`,`size`,`16`],[`name`,`x`,`size`,`16`],[`title`,`More examples`,3,`headingLevel`],[1,`additional-examples`],[`name`,`panels-top-left`,`size`,`16`],[`name`,`pencil`,`size`,`16`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`routerLink`,`/components/file-upload`],[`name`,`list-x`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`info`,3,`click`],[`name`,`info`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`success`,3,`click`],[`name`,`circle-check`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`warn`,3,`click`],[`name`,`triangle-alert`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`],[`name`,`circle-alert`,`size`,`16`]],template:function(n,t){n&1&&(ur(0,`div`,0)(1,`button`,1),ho(`click`,function(){return t.openLiveToast()}),od(2,`bx-icon`,2),V1(3,`Show notification`),Fr(),ur(4,`button`,3),ho(`click`,function(){return t.openLiveToast(t.args().type,!0)}),od(5,`bx-icon`,4),V1(6,`Persistent notification `),Fr()(),ur(7,`p`,5),V1(8),Fr(),ur(9,`div`,0)(10,`button`,6),ho(`click`,function(){return t.patchLiveToast()}),od(11,`bx-icon`,7),V1(12,`Apply changes `),Fr(),ur(13,`button`,6),ho(`click`,function(){return t.patchLiveToast(!0)}),od(14,`bx-icon`,8),V1(15,`Restart timer `),Fr(),ur(16,`button`,6),ho(`click`,function(){return t.pauseToast()}),od(17,`bx-icon`,9),V1(18,`Pause`),Fr(),ur(19,`button`,6),ho(`click`,function(){return t.resumeToast()}),od(20,`bx-icon`,10),V1(21,`Resume`),Fr(),ur(22,`button`,6),ho(`click`,function(){return t.dismissToast()}),od(23,`bx-icon`,11),V1(24,`Dismiss`),Fr()(),ur(25,`p`),V1(26,`Changes apply to new notifications. Use Apply changes to update the selected notification.`),Fr(),ur(27,`bx-collapsible`,12)(28,`div`,13)(29,`div`,0)(30,`button`,3),ho(`click`,function(){return t.queueToast()}),od(31,`bx-icon`,14),V1(32,`Custom notification`),Fr(),ur(33,`button`,6),ho(`click`,function(){return t.patchCustomToast()}),od(34,`bx-icon`,15),V1(35,`Update custom notification `),Fr(),ur(36,`button`,3),ho(`click`,function(){return t.loadingToSuccess()}),od(37,`bx-icon`,16),V1(38,`Upload example`),Fr(),ur(39,`a`,17),V1(40,`File upload playground`),Fr(),ur(41,`button`,3),ho(`click`,function(){return t.releaseQueueDemo()}),od(42,`bx-icon`,18),V1(43,`Dismiss all`),Fr()(),ur(44,`div`,0)(45,`button`,19),ho(`click`,function(){return t.openLiveToast(`info`)}),od(46,`bx-icon`,20),V1(47,`Info`),Fr(),ur(48,`button`,21),ho(`click`,function(){return t.openLiveToast(`success`)}),od(49,`bx-icon`,22),V1(50,`Success `),Fr(),ur(51,`button`,23),ho(`click`,function(){return t.openLiveToast(`warn`)}),od(52,`bx-icon`,24),V1(53,`Warning `),Fr(),ur(54,`button`,25),ho(`click`,function(){return t.openLiveToast(`danger`)}),od(55,`bx-icon`,26),V1(56,`Error `),Fr()(),ur(57,`p`),V1(58,`Open more notifications than maxOpened to inspect queueing. Hover, keyboard focus and Pause independently pause timed notifications.`),Fr()()()),n&2&&(Yl(8),uk(`Selected notification: `,t.liveToast()?.state()??`none`,`. `,t.liveToast()?.paused()?`Paused`:``),Yl(2),br(`disabled`,!t.liveToast()),Yl(3),br(`disabled`,!t.liveToast()),Yl(3),br(`disabled`,!t.liveToast()),Yl(3),br(`disabled`,!t.liveToast()),Yl(3),br(`disabled`,!t.liveToast()),Yl(5),br(`headingLevel`,3),Yl(6),br(`disabled`,!t.customToast()))},dependencies:[Me,ED,Wn,Gi],styles:[`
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