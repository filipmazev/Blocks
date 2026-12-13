import{t as i}from"./main-U2ONR3X7.js";import{G as we,N as nt,W as vt,Y as yt,z as sn}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{U as ii,it as ur}from"./chunk-C_aPgau2.js";import{Do as vw,Eo as vt$1,Fn as X,Io as xo,La as r_,Lt as Oa,Mr as cd,Na as qk,Qo as zo,Ti as h,Yo as zA,c as $e,d as $r,gi as ge,ki as hr,tt as Ho,xi as gr,yn as Uk,yt as Ld,za as re}from"./chunk-D30htLlX.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var g=class p extends yt{updateMessage(){this.toast.patch({data:{message:`Updated from inside this notification.`}})}dismiss(){this.toast?.close({openedCount:(this.data()?.openedCount??0)+1})}static ɵfac=(()=>{let e;return function(t){return(e||(e=gr(p)))(t||p)}})();static ɵcmp=Ho({type:p,selectors:[[`app-demo-toast`]],features:[vt$1],decls:11,vars:2,consts:[[1,`notification`],[1,`notification-content`],[1,`notification-title`],[1,`notification-message`],[1,`notification-actions`],[`type`,`button`,`bx-button`,``,`variant`,`text`,3,`click`]],template:function(n,t){n&1&&(hr(0,`div`,0)(1,`div`,1)(2,`h4`,2),zA(3),$r(),hr(4,`p`,3),zA(5),$r(),hr(6,`div`,4)(7,`button`,5),xo(`click`,function(){return t.updateMessage()}),zA(8,`Patch message inside`),$r(),hr(9,`button`,5),xo(`click`,function(){return t.dismiss()}),zA(10,`Dismiss with result`),$r()()()()),n&2&&(cd(3),qk(t.data()?.title),cd(2),qk(t.data()?.message))},dependencies:[we],styles:[`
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
}`]})};var L={position:`top-right`,glassiness:`auto`,glassQuality:`enhanced`,wrapperClass:``,closeLabel:``,title:`Workspace update`,message:`Your preferences have been saved.`,durationInMs:5e3,maxOpened:4,animate:!0,swipeToDismiss:!0,type:`info`,icon:`info`,loading:!1,showCloseButton:!0,showProgressBar:!0,hasDefaultBackground:!0,language:`en`};var N=class p{destroyRef=h(ge);toastrService=h(sn);toastrGlobalSettingsService=h(vt);overlayDemoI18nService=h(i);demoToasts=/* @__PURE__ */ new Set;customToasts=/* @__PURE__ */ new Set;transitionTimeouts=/* @__PURE__ */ new Map;previousMaxOpened=this.toastrGlobalSettingsService.maxOpened();previousLanguage=this.overlayDemoI18nService.language();liveToast=X(null);customToast=X(null);args=re(L);action=vw();openedCount=0;constructor(){$e(()=>{let e=this.args();this.toastrGlobalSettingsService.maxOpened.set(e.maxOpened),this.overlayDemoI18nService.setLanguage(e.language)}),this.destroyRef.onDestroy(()=>{for(let e of this.transitionTimeouts.values())clearTimeout(e);for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.toastrGlobalSettingsService.maxOpened.set(this.previousMaxOpened),this.overlayDemoI18nService.setLanguage(this.previousLanguage)})}queueToast(){let e=this.args(),n=this.toastrService.queueToast(g,{position:e.position,glassiness:e.glassiness,glassQuality:e.glassQuality,wrapperClass:e.wrapperClass,durationInMs:e.durationInMs,animate:e.animate,swipeToDismiss:e.swipeToDismiss,hasDefaultBackground:e.hasDefaultBackground,border:e.borderConfig,showCloseButton:e.showCloseButton,showProgressBar:e.showProgressBar,closeLabel:e.closeLabel||{key:`overlay.closeToast`},data:{title:e.title,message:e.message,openedCount:this.openedCount}});this.customToast.set(n),this.customToasts.add(n),this.action.emit({name:`queueCustomToast`,payload:e}),n.afterClosed$.pipe(Ld(this.destroyRef)).subscribe(t=>{this.openedCount=t?.openedCount??this.openedCount,this.customToasts.delete(n),this.customToast()===n&&this.customToast.set(null),this.action.emit({name:`customToastClosed`,payload:t})})}openLiveToast(e=this.args().type,n=!1){let t=this.args(),s$1=this.toastrService.queueToast(nt,{position:t.position,glassiness:t.glassiness,glassQuality:t.glassQuality,wrapperClass:t.wrapperClass,durationInMs:n?0:t.durationInMs,animate:t.animate,swipeToDismiss:t.swipeToDismiss,border:t.borderConfig,showCloseButton:t.showCloseButton,showProgressBar:t.showProgressBar,hasDefaultBackground:t.hasDefaultBackground,closeButtonColor:`text-${e}`,progressBarColor:`text-${e}`,closeLabel:t.closeLabel||{key:`overlay.closeToast`},data:{title:t.title,message:t.message,type:e,icon:t.icon?{name:t.icon}:null,loading:t.loading}});this.trackToast(s$1),this.liveToast.set(s$1),this.action.emit({name:`queueSimpleToast`,payload:s(r({},t),{type:e,durationInMs:n?0:t.durationInMs})})}patchLiveToast(e=!1){let n=this.args();this.liveToast()?.patch({border:n.borderConfig??null,data:{title:n.title,message:n.message,type:n.type,icon:n.icon?{name:n.icon}:null,loading:n.loading},showCloseButton:n.showCloseButton,showProgressBar:n.showProgressBar,closeButtonColor:`text-${n.type}`,progressBarColor:`text-${n.type}`,hasDefaultBackground:n.hasDefaultBackground,durationInMs:e?n.durationInMs:void 0}),this.action.emit({name:`patch`,payload:s(r({},n),{resetLifetime:e})})}patchCustomToast(){let e=this.args().message;this.customToast()?.patch({data:{message:e}}),this.action.emit({name:`patchCustomToast`,payload:{message:e}})}pauseToast(){this.liveToast()?.pause(),this.action.emit({name:`pause`,payload:void 0})}resumeToast(){this.liveToast()?.resume(),this.action.emit({name:`resume`,payload:void 0})}dismissToast(){this.liveToast()?.close(),this.action.emit({name:`dismiss`,payload:void 0})}loadingToSuccess(){let e=this.toastrService.queueInfo({title:`File upload`,message:`Uploading your file…`,icon:{name:`upload`},loading:!0,durationInMs:0});this.trackToast(e),this.liveToast.set(e),this.action.emit({name:`uploadStarted`,payload:void 0});let n=setTimeout(()=>{this.transitionTimeouts.delete(e),e.patch({data:{message:`Upload complete`,type:`success`,icon:{name:`check`},loading:!1},closeButtonColor:`text-success`,progressBarColor:`text-success`,durationInMs:4e3}),this.action.emit({name:`uploadCompleted`,payload:{durationInMs:4e3}})},1800);this.transitionTimeouts.set(e,n)}releaseQueueDemo(){for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.action.emit({name:`dismissAllExampleToasts`,payload:void 0})}trackToast(e){this.demoToasts.add(e),e.afterClosed$.pipe(Ld(this.destroyRef)).subscribe(()=>{let n=this.transitionTimeouts.get(e);n!==void 0&&clearTimeout(n),this.transitionTimeouts.delete(e),this.demoToasts.delete(e),this.liveToast()===e&&this.liveToast.set(null),this.action.emit({name:`afterClosed`,payload:void 0})})}static ɵfac=function(n){return new(n||p)};static ɵcmp=Ho({type:p,selectors:[[`app-toastr-demo`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:59,vars:9,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`bell`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`timer-off`,`size`,`16`],[`role`,`status`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`timer-reset`,`size`,`16`],[`name`,`pause`,`size`,`16`],[`name`,`play`,`size`,`16`],[`name`,`x`,`size`,`16`],[`title`,`More examples`,3,`headingLevel`],[1,`additional-examples`],[`name`,`panels-top-left`,`size`,`16`],[`name`,`pencil`,`size`,`16`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`routerLink`,`/components/file-upload`],[`name`,`list-x`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`info`,3,`click`],[`name`,`info`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`success`,3,`click`],[`name`,`circle-check`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`warn`,3,`click`],[`name`,`triangle-alert`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`],[`name`,`circle-alert`,`size`,`16`]],template:function(n,t){n&1&&(hr(0,`div`,0)(1,`button`,1),xo(`click`,function(){return t.openLiveToast()}),Oa(2,`bx-icon`,2),zA(3,`Show notification`),$r(),hr(4,`button`,3),xo(`click`,function(){return t.openLiveToast(t.args().type,!0)}),Oa(5,`bx-icon`,4),zA(6,`Persistent notification `),$r()(),hr(7,`p`,5),zA(8),$r(),hr(9,`div`,0)(10,`button`,6),xo(`click`,function(){return t.patchLiveToast()}),Oa(11,`bx-icon`,7),zA(12,`Apply changes `),$r(),hr(13,`button`,6),xo(`click`,function(){return t.patchLiveToast(!0)}),Oa(14,`bx-icon`,8),zA(15,`Restart timer `),$r(),hr(16,`button`,6),xo(`click`,function(){return t.pauseToast()}),Oa(17,`bx-icon`,9),zA(18,`Pause`),$r(),hr(19,`button`,6),xo(`click`,function(){return t.resumeToast()}),Oa(20,`bx-icon`,10),zA(21,`Resume`),$r(),hr(22,`button`,6),xo(`click`,function(){return t.dismissToast()}),Oa(23,`bx-icon`,11),zA(24,`Dismiss`),$r()(),hr(25,`p`),zA(26,`Changes apply to new notifications. Use Apply changes to update the selected notification.`),$r(),hr(27,`bx-collapsible`,12)(28,`div`,13)(29,`div`,0)(30,`button`,3),xo(`click`,function(){return t.queueToast()}),Oa(31,`bx-icon`,14),zA(32,`Custom notification`),$r(),hr(33,`button`,6),xo(`click`,function(){return t.patchCustomToast()}),Oa(34,`bx-icon`,15),zA(35,`Update custom notification `),$r(),hr(36,`button`,3),xo(`click`,function(){return t.loadingToSuccess()}),Oa(37,`bx-icon`,16),zA(38,`Upload example`),$r(),hr(39,`a`,17),zA(40,`File upload playground`),$r(),hr(41,`button`,3),xo(`click`,function(){return t.releaseQueueDemo()}),Oa(42,`bx-icon`,18),zA(43,`Dismiss all`),$r()(),hr(44,`div`,0)(45,`button`,19),xo(`click`,function(){return t.openLiveToast(`info`)}),Oa(46,`bx-icon`,20),zA(47,`Info`),$r(),hr(48,`button`,21),xo(`click`,function(){return t.openLiveToast(`success`)}),Oa(49,`bx-icon`,22),zA(50,`Success `),$r(),hr(51,`button`,23),xo(`click`,function(){return t.openLiveToast(`warn`)}),Oa(52,`bx-icon`,24),zA(53,`Warning `),$r(),hr(54,`button`,25),xo(`click`,function(){return t.openLiveToast(`danger`)}),Oa(55,`bx-icon`,26),zA(56,`Error `),$r()(),hr(57,`p`),zA(58,`Open more notifications than maxOpened to inspect queueing. Hover, keyboard focus and Pause independently pause timed notifications.`),$r()()()),n&2&&(cd(8),Uk(`Selected notification: `,t.liveToast()?.state()??`none`,`. `,t.liveToast()?.paused()?`Paused`:``),cd(2),zo(`disabled`,!t.liveToast()),cd(3),zo(`disabled`,!t.liveToast()),cd(3),zo(`disabled`,!t.liveToast()),cd(3),zo(`disabled`,!t.liveToast()),cd(3),zo(`disabled`,!t.liveToast()),cd(5),zo(`headingLevel`,3),cd(6),zo(`disabled`,!t.customToast()))},dependencies:[we,r_,ii,ur],styles:[`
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