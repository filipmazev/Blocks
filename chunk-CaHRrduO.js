import{l as i}from"./main-MEEFEWGM.js";import{B as sn,G as vt,P as nt,Y as yt,l as Ne}from"./chunk-D2L1ZTWt.js";import"./chunk-BWddZ0rk.js";import{m as Qi,o as Gn}from"./chunk-DZJgBHVi.js";import{Ci as he,Cr as b,Ei as ht,Mt as Lo,Ni as ik,No as xD,Pn as W,Qt as P1,Sa as oe,Ti as hr,U as Fr,Y as Gl,Yr as ed,Zt as Ok,a as $e,ka as pr,ko as wd,oi as fr,so as sk,wi as ho}from"./chunk-CYvHp0iB.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";var g=class p extends yt{updateMessage(){this.toast.patch({data:{message:`Updated from inside this notification.`}})}dismiss(){this.toast?.close({openedCount:(this.data()?.openedCount??0)+1})}static ɵfac=(()=>{let e;return function(t){return(e||(e=fr(p)))(t||p)}})();static ɵcmp=Lo({type:p,selectors:[[`app-demo-toast`]],features:[ht],decls:11,vars:2,consts:[[1,`notification`],[1,`notification-content`],[1,`notification-title`],[1,`notification-message`],[1,`notification-actions`],[`type`,`button`,`bx-button`,``,`variant`,`text`,3,`click`]],template:function(n,t){n&1&&(pr(0,`div`,0)(1,`div`,1)(2,`h4`,2),P1(3),Fr(),pr(4,`p`,3),P1(5),Fr(),pr(6,`div`,4)(7,`button`,5),ho(`click`,function(){return t.updateMessage()}),P1(8,`Patch message inside`),Fr(),pr(9,`button`,5),ho(`click`,function(){return t.dismiss()}),P1(10,`Dismiss with result`),Fr()()()()),n&2&&(Gl(3),sk(t.data()?.title),Gl(2),sk(t.data()?.message))},dependencies:[Ne],styles:[`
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
}`]})};var L={position:`top-right`,glassiness:`auto`,glassQuality:`enhanced`,wrapperClass:``,closeLabel:``,title:`Workspace update`,message:`Your preferences have been saved.`,durationInMs:5e3,maxOpened:4,animate:!0,swipeToDismiss:!0,type:`info`,icon:`info`,loading:!1,showCloseButton:!0,showProgressBar:!0,hasDefaultBackground:!0,language:`en`};var N=class p{destroyRef=b(he);toastrService=b(sn);toastrGlobalSettingsService=b(vt);overlayDemoI18nService=b(i);demoToasts=/* @__PURE__ */ new Set;customToasts=/* @__PURE__ */ new Set;transitionTimeouts=/* @__PURE__ */ new Map;previousMaxOpened=this.toastrGlobalSettingsService.maxOpened();previousLanguage=this.overlayDemoI18nService.language();liveToast=W(null);customToast=W(null);args=oe(L);action=Ok();openedCount=0;constructor(){$e(()=>{let e=this.args();this.toastrGlobalSettingsService.maxOpened.set(e.maxOpened),this.overlayDemoI18nService.setLanguage(e.language)}),this.destroyRef.onDestroy(()=>{for(let e of this.transitionTimeouts.values())clearTimeout(e);for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.toastrGlobalSettingsService.maxOpened.set(this.previousMaxOpened),this.overlayDemoI18nService.setLanguage(this.previousLanguage)})}queueToast(){let e=this.args(),n=this.toastrService.queueToast(g,{position:e.position,glassiness:e.glassiness,glassQuality:e.glassQuality,wrapperClass:e.wrapperClass,durationInMs:e.durationInMs,animate:e.animate,swipeToDismiss:e.swipeToDismiss,hasDefaultBackground:e.hasDefaultBackground,border:e.borderConfig,showCloseButton:e.showCloseButton,showProgressBar:e.showProgressBar,closeLabel:e.closeLabel||{key:`overlay.closeToast`},data:{title:e.title,message:e.message,openedCount:this.openedCount}});this.customToast.set(n),this.customToasts.add(n),this.action.emit({name:`queueCustomToast`,payload:e}),n.afterClosed$.pipe(wd(this.destroyRef)).subscribe(t=>{this.openedCount=t?.openedCount??this.openedCount,this.customToasts.delete(n),this.customToast()===n&&this.customToast.set(null),this.action.emit({name:`customToastClosed`,payload:t})})}openLiveToast(e=this.args().type,n=!1){let t=this.args(),s$1=this.toastrService.queueToast(nt,{position:t.position,glassiness:t.glassiness,glassQuality:t.glassQuality,wrapperClass:t.wrapperClass,durationInMs:n?0:t.durationInMs,animate:t.animate,swipeToDismiss:t.swipeToDismiss,border:t.borderConfig,showCloseButton:t.showCloseButton,showProgressBar:t.showProgressBar,hasDefaultBackground:t.hasDefaultBackground,closeButtonColor:`text-${e}`,progressBarColor:`text-${e}`,closeLabel:t.closeLabel||{key:`overlay.closeToast`},data:{title:t.title,message:t.message,type:e,icon:t.icon?{name:t.icon}:null,loading:t.loading}});this.trackToast(s$1),this.liveToast.set(s$1),this.action.emit({name:`queueSimpleToast`,payload:s(r({},t),{type:e,durationInMs:n?0:t.durationInMs})})}patchLiveToast(e=!1){let n=this.args();this.liveToast()?.patch({border:n.borderConfig??null,data:{title:n.title,message:n.message,type:n.type,icon:n.icon?{name:n.icon}:null,loading:n.loading},showCloseButton:n.showCloseButton,showProgressBar:n.showProgressBar,closeButtonColor:`text-${n.type}`,progressBarColor:`text-${n.type}`,hasDefaultBackground:n.hasDefaultBackground,durationInMs:e?n.durationInMs:void 0}),this.action.emit({name:`patch`,payload:s(r({},n),{resetLifetime:e})})}patchCustomToast(){let e=this.args().message;this.customToast()?.patch({data:{message:e}}),this.action.emit({name:`patchCustomToast`,payload:{message:e}})}pauseToast(){this.liveToast()?.pause(),this.action.emit({name:`pause`,payload:void 0})}resumeToast(){this.liveToast()?.resume(),this.action.emit({name:`resume`,payload:void 0})}dismissToast(){this.liveToast()?.close(),this.action.emit({name:`dismiss`,payload:void 0})}loadingToSuccess(){let e=this.toastrService.queueInfo({title:`File upload`,message:`Uploading your file…`,icon:{name:`upload`},loading:!0,durationInMs:0});this.trackToast(e),this.liveToast.set(e),this.action.emit({name:`uploadStarted`,payload:void 0});let n=setTimeout(()=>{this.transitionTimeouts.delete(e),e.patch({data:{message:`Upload complete`,type:`success`,icon:{name:`check`},loading:!1},closeButtonColor:`text-success`,progressBarColor:`text-success`,durationInMs:4e3}),this.action.emit({name:`uploadCompleted`,payload:{durationInMs:4e3}})},1800);this.transitionTimeouts.set(e,n)}releaseQueueDemo(){for(let e of this.demoToasts)e.close();for(let e of this.customToasts)e.close();this.action.emit({name:`dismissAllExampleToasts`,payload:void 0})}trackToast(e){this.demoToasts.add(e),e.afterClosed$.pipe(wd(this.destroyRef)).subscribe(()=>{let n=this.transitionTimeouts.get(e);n!==void 0&&clearTimeout(n),this.transitionTimeouts.delete(e),this.demoToasts.delete(e),this.liveToast()===e&&this.liveToast.set(null),this.action.emit({name:`afterClosed`,payload:void 0})})}static ɵfac=function(n){return new(n||p)};static ɵcmp=Lo({type:p,selectors:[[`app-toastr-demo`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:59,vars:9,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`bell`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`timer-off`,`size`,`16`],[`role`,`status`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`timer-reset`,`size`,`16`],[`name`,`pause`,`size`,`16`],[`name`,`play`,`size`,`16`],[`name`,`x`,`size`,`16`],[`title`,`More examples`,3,`headingLevel`],[1,`additional-examples`],[`name`,`panels-top-left`,`size`,`16`],[`name`,`pencil`,`size`,`16`],[`name`,`upload`,`size`,`16`],[`bx-button`,``,`routerLink`,`/components/file-upload`],[`name`,`list-x`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`info`,3,`click`],[`name`,`info`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`success`,3,`click`],[`name`,`circle-check`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`warn`,3,`click`],[`name`,`triangle-alert`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`danger`,3,`click`],[`name`,`circle-alert`,`size`,`16`]],template:function(n,t){n&1&&(pr(0,`div`,0)(1,`button`,1),ho(`click`,function(){return t.openLiveToast()}),ed(2,`bx-icon`,2),P1(3,`Show notification`),Fr(),pr(4,`button`,3),ho(`click`,function(){return t.openLiveToast(t.args().type,!0)}),ed(5,`bx-icon`,4),P1(6,`Persistent notification `),Fr()(),pr(7,`p`,5),P1(8),Fr(),pr(9,`div`,0)(10,`button`,6),ho(`click`,function(){return t.patchLiveToast()}),ed(11,`bx-icon`,7),P1(12,`Apply changes `),Fr(),pr(13,`button`,6),ho(`click`,function(){return t.patchLiveToast(!0)}),ed(14,`bx-icon`,8),P1(15,`Restart timer `),Fr(),pr(16,`button`,6),ho(`click`,function(){return t.pauseToast()}),ed(17,`bx-icon`,9),P1(18,`Pause`),Fr(),pr(19,`button`,6),ho(`click`,function(){return t.resumeToast()}),ed(20,`bx-icon`,10),P1(21,`Resume`),Fr(),pr(22,`button`,6),ho(`click`,function(){return t.dismissToast()}),ed(23,`bx-icon`,11),P1(24,`Dismiss`),Fr()(),pr(25,`p`),P1(26,`Changes apply to new notifications. Use Apply changes to update the selected notification.`),Fr(),pr(27,`bx-collapsible`,12)(28,`div`,13)(29,`div`,0)(30,`button`,3),ho(`click`,function(){return t.queueToast()}),ed(31,`bx-icon`,14),P1(32,`Custom notification`),Fr(),pr(33,`button`,6),ho(`click`,function(){return t.patchCustomToast()}),ed(34,`bx-icon`,15),P1(35,`Update custom notification `),Fr(),pr(36,`button`,3),ho(`click`,function(){return t.loadingToSuccess()}),ed(37,`bx-icon`,16),P1(38,`Upload example`),Fr(),pr(39,`a`,17),P1(40,`File upload playground`),Fr(),pr(41,`button`,3),ho(`click`,function(){return t.releaseQueueDemo()}),ed(42,`bx-icon`,18),P1(43,`Dismiss all`),Fr()(),pr(44,`div`,0)(45,`button`,19),ho(`click`,function(){return t.openLiveToast(`info`)}),ed(46,`bx-icon`,20),P1(47,`Info`),Fr(),pr(48,`button`,21),ho(`click`,function(){return t.openLiveToast(`success`)}),ed(49,`bx-icon`,22),P1(50,`Success `),Fr(),pr(51,`button`,23),ho(`click`,function(){return t.openLiveToast(`warn`)}),ed(52,`bx-icon`,24),P1(53,`Warning `),Fr(),pr(54,`button`,25),ho(`click`,function(){return t.openLiveToast(`danger`)}),ed(55,`bx-icon`,26),P1(56,`Error `),Fr()(),pr(57,`p`),P1(58,`Open more notifications than maxOpened to inspect queueing. Hover, keyboard focus and Pause independently pause timed notifications.`),Fr()()()),n&2&&(Gl(8),ik(`Selected notification: `,t.liveToast()?.state()??`none`,`. `,t.liveToast()?.paused()?`Paused`:``),Gl(2),hr(`disabled`,!t.liveToast()),Gl(3),hr(`disabled`,!t.liveToast()),Gl(3),hr(`disabled`,!t.liveToast()),Gl(3),hr(`disabled`,!t.liveToast()),Gl(3),hr(`disabled`,!t.liveToast()),Gl(5),hr(`headingLevel`,3),Gl(6),hr(`disabled`,!t.customToast()))},dependencies:[Ne,xD,Gn,Qi],styles:[`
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