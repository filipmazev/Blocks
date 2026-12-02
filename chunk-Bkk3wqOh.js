import{o as i}from"./main-P4KDDUZS.js";import{d as xn,f as yn,n as Cn,s as _e,u as vn}from"./chunk-Pcli0FC9.js";import{R as tr,V as vi,c as Or,g as _e$1}from"./chunk-Xs0YH_Si.js";import{N as Zi,l as Fs,nt as qi,v as Ki}from"./chunk-CVrnVlZ5.js";import{A as DM,At as KT,Co as vr,Ct as J,D as Cb,Di as hk,Fr as aC,Ir as aD,Jt as MN,K as F1,Ko as zA,L as EN,O as Ct,Po as xo,Pt as Ko,Q as Fu,Ro as yA,To as wb,Un as SM,Ur as bk,Wr as bl,Y as FK,_n as PK,b as Br,ea as ld,en as NK,er as Uk,et as G,fa as nd,fn as Od,ko as wo,kr as Zo,l as AN,ln as OK,sa as ml,sn as OA,wa as pd,wi as he$1,xo as vo,zr as b}from"./chunk-DMbKGKSa.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function ye(s,e){if(s&1){let n=wb();vo(0,`div`,1)(1,`button`,2),vr(`click`,function(){ml(n);let l=Zo();return bl(l.confirm())}),yA(2,`Confirm`),Ko(),vo(3,`button`,3),vr(`click`,function(){ml(n);let l=Zo();return bl(l.close())}),yA(4,`Cancel`),Ko()()}}var P=class s extends Cn{confirm(){this.modal?.close(`confirm`)}static ɵfac=(()=>{let e;return function(t){return(e||(e=xo(s)))(t||s)}})();static ɵcmp=Br({type:s,selectors:[[`app-confirm-close`]],features:[Ct],decls:3,vars:1,consts:[[`class`,`button-container`,4,`appModalFooter`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){n&1&&(vo(0,`div`),yA(1),Ko(),ld(2,ye,5,0,`div`,0)),n&2&&(nd(),Cb(` `,t.data,`
`))},dependencies:[vn,_e$1],styles:[`
.button-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 1rem;
}
.button-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  cursor: pointer;
}`]})};var ge=(s,e)=>({"side-modal":s,"center-modal":e});function fe(s,e){if(s&1&&(vo(0,`div`),yA(1),Ko()),s&2){let n=Zo();nd(),Cb(` `,n.data.title,`
`)}}function be(s,e){if(s&1){let n=wb();vo(0,`bx-menu`)(1,`bx-menu-item`,27),vr(`action`,function(){ml(n);let l=Zo();return bl(l.selectAction(`Edit details`))}),Ko(),vo(2,`bx-menu-item`,28),vr(`action`,function(){ml(n);let l=Zo();return bl(l.selectAction(`Duplicate`))}),Ko()()}}function he(s,e){if(s&1){let n=wb();vo(0,`bx-menu`)(1,`bx-menu-item`,29),vr(`action`,function(){ml(n);let l=Zo();return bl(l.selectAction(`Copy link`))}),Ko(),vo(2,`bx-menu-item`,30),vr(`action`,function(){ml(n);let l=Zo();return bl(l.selectAction(`Archive`))}),Ko(),vo(3,`bx-menu-item`,31),vr(`action`,function(){ml(n);let l=Zo();return bl(l.selectAction(`Delete`))}),Ko()()}s&2&&(nd(3),wo(`danger`,!0))}function ve(s,e){if(s&1){let n=wb();vo(0,`div`,32)(1,`button`,33),vr(`click`,function(){ml(n);let l=Zo();return bl(l.confirm())}),yA(2,`Confirm`),Ko(),vo(3,`button`,34),vr(`click`,function(){ml(n);let l=Zo();return bl(l.close())}),yA(4,`Cancel`),Ko()()}}var E=class s$1 extends Cn{modalService=b(_e);destroyRef=b(he$1);overlayDemoI18nService=b(i);liveForm=new Fu({text:new aC(`Workspace settings`,{nonNullable:!0}),icon:new aC(`info`),loading:new aC(!1,{nonNullable:!0}),disableClose:new aC(!1,{nonNullable:!0}),showCloseButton:new aC(!0,{nonNullable:!0}),emphasize:new aC(!1,{nonNullable:!0})});iconOptions=[{label:`Info`,value:`info`},{label:`Edit`,value:`pencil`},{label:`Done`,value:`check`}];draftNote=new aC(``,{nonNullable:!0});wizardStep=G(1);saving=G(!1);menuStatus=G(`Try either menu. Actions keep this modal open.`);isSideModal=G(!1);isCenteredModal=G(!1);saveTimeout;constructor(){super(),this.destroyRef.onDestroy(()=>clearTimeout(this.saveTimeout))}onModalInit(){let e=this.modal.config().style.layout,n=this.modal.config();this.liveForm.patchValue({text:typeof n.header?.text==`string`?n.header.text:``,icon:n.header?.icon?.name??null,loading:n.header?.loading??!1,disableClose:n.disableClose,showCloseButton:n.style.showCloseButton??!0}),this.isSideModal.set(e===`right`||e===`left`),this.isCenteredModal.set(e===`center`)}setCloseLanguage(e){this.overlayDemoI18nService.setLanguage(e),this.modal.patch({closeLabel:{key:`overlay.closeDialog`}})}applyLivePatch(){let e=this.liveForm.getRawValue();this.modal.patch({header:{text:e.text,icon:e.icon?{name:e.icon}:null,loading:e.loading},disableClose:e.disableClose,style:{showCloseButton:e.showCloseButton,wrapperStyles:e.emphasize?`--bx-modal-text: var(--bx-text-accent)`:null}})}advanceWizard(){if(!this.saving()){if(this.wizardStep()===1){this.wizardStep.set(2),this.modal.patch({header:{text:`Step 2: Review your changes`,icon:{name:`pencil`},loading:!1}});return}this.saving.set(!0),this.modal.patch({header:{text:`Saving your changes…`,loading:!0},disableClose:!0}),this.saveTimeout=setTimeout(()=>{this.saving.set(!1),this.wizardStep.set(3),this.modal.patch({header:{text:`Changes saved`,icon:{name:`check`,color:`text-success`},loading:!1},disableClose:!1})},1800)}}confirm(){this.modal?.close(`confirm`,{openedCount:this.data.openedCount+1})}selectAction(e){this.menuStatus.set(`${e} selected. The modal is still open.`)}openNested(){this.modalService.open(s$1,{data:s(r({},this.data),{title:`Nested dialog`,body:`The first nested dialog uses at least 90% material opacity. Open another to see a fully opaque surface. Closing returns to the unchanged parent.`}),header:{text:`Nested dialog`,icon:{name:`layers`,color:`accent`,bgColor:`auto`}},style:{layout:`center`,hasBackdrop:!0,animate:this.modal.config().style.animate??!0}})}static ɵfac=function(n){return new(n||s$1)};static ɵcmp=Br({type:s$1,selectors:[[`app-demo-modal`]],features:[Ct],decls:49,vars:20,consts:[[`dropdownActions`,``],[`contextActions`,``],[4,`appModalHeader`],[1,`demo-modal-content-class`,3,`ngClass`],[`aria-label`,`Live modal configuration`,1,`modal-patch-demo`],[`label`,`Close action language`,3,`valueChange`,`options`,`clearable`,`value`],[`label`,`Draft note (retained across patches)`,`subscriptSizing`,`dynamic`,3,`formControl`],[1,`live-patch-form`,3,`formGroup`],[`label`,`Live heading`,`formControlName`,`text`,`subscriptSizing`,`dynamic`],[`label`,`Live icon (clear to remove)`,`formControlName`,`icon`,`subscriptSizing`,`dynamic`,3,`options`],[`label`,`Icon loading`,`formControlName`,`loading`,`subscriptSizing`,`dynamic`],[`label`,`Prevent user dismissal`,`formControlName`,`disableClose`,`subscriptSizing`,`dynamic`],[`label`,`Show close button`,`formControlName`,`showCloseButton`,`subscriptSizing`,`dynamic`],[`label`,`Accent heading appearance`,`formControlName`,`emphasize`,`subscriptSizing`,`dynamic`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`role`,`status`],[`type`,`button`,`bx-button`,``,3,`click`,`disabled`,`loading`],[`aria-label`,`Menus inside this modal`,1,`modal-menu-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`placement`,`bottom`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`modal-context-target`,3,`bxContextMenu`],[`name`,`mouse-pointer-2`,`size`,`16`],[1,`menu-hint`],[`role`,`status`,1,`menu-status`],[`aria-label`,`Nested dialogs`,1,`modal-nesting-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`class`,`button-container`,4,`appModalFooter`],[`label`,`Edit details`,`icon`,`pencil`,3,`action`],[`label`,`Duplicate`,`icon`,`copy`,3,`action`],[`label`,`Copy link`,`icon`,`link`,3,`action`],[`label`,`Archive`,`icon`,`archive`,3,`action`],[`label`,`Delete`,`icon`,`trash-2`,3,`action`,`danger`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){if(n&1&&(ld(0,fe,2,1,`div`,2),vo(1,`div`,3)(2,`div`),yA(3),Ko(),vo(4,`section`,4)(5,`h3`),yA(6,`Patch this open modal`),Ko(),vo(7,`bx-select`,5),vr(`valueChange`,function(T){return t.setCloseLanguage(T)}),Ko(),vo(8,`p`),yA(9,`Apply changes without replacing this content. The draft note and wizard step stay intact.`),Ko(),vo(10,`bx-input-field`,6),DM(),Ko(),vo(11,`form`,7)(12,`bx-input-field`,8),DM(),Ko(),vo(13,`bx-select`,9),DM(),Ko(),vo(14,`bx-checkbox`,10),DM(),Ko(),vo(15,`bx-checkbox`,11),DM(),Ko(),vo(16,`bx-checkbox`,12),DM(),Ko(),vo(17,`bx-checkbox`,13),DM(),Ko(),vo(18,`button`,14),vr(`click`,function(){return t.applyLivePatch()}),yA(19,`Apply live patch`),Ko()(),vo(20,`p`,15),yA(21),Ko(),vo(22,`button`,16),vr(`click`,function(){return t.advanceWizard()}),yA(23),Ko()(),vo(24,`section`,17)(25,`h3`),yA(26,`Menus inside the modal`),Ko(),vo(27,`button`,18),yA(28,` Open actions`),pd(29,`bx-icon`,19),Ko(),vo(30,`button`,20),pd(31,`bx-icon`,21),yA(32,`Right-click or hold for more actions `),Ko(),vo(33,`p`,22),yA(34,` On touch screens, touch and hold for more actions. With a keyboard, focus the example and press Shift + F10. Escape closes the menu first. `),Ko(),vo(35,`p`,23),yA(36),Ko()(),vo(37,`section`,24)(38,`h3`),yA(39,`Nested dialogs`),Ko(),vo(40,`p`),yA(41,`Compare independent backdrops and increasing material opacity while the parent stays open.`),Ko(),vo(42,`button`,25),vr(`click`,function(){return t.openNested()}),yA(43,`Open nested dialog`),Ko()()(),ld(44,be,3,0,`ng-template`,null,0,zA)(46,he,4,1,`ng-template`,null,1,zA)(48,ve,5,0,`div`,26)),n&2){let l=KT(45),T=KT(47);nd(),wo(`ngClass`,OA(17,ge,t.isSideModal(),t.isCenteredModal())),nd(2),Cb(` `,t.data.body,` `),nd(4),wo(`options`,t.overlayDemoI18nService.languages)(`clearable`,!1)(`value`,t.overlayDemoI18nService.language()),nd(3),wo(`formControl`,t.draftNote),SM(),nd(),wo(`formGroup`,t.liveForm),nd(),SM(),nd(),wo(`options`,t.iconOptions),SM(),nd(),SM(),nd(),SM(),nd(),SM(),nd(),SM(),nd(),wo(`disabled`,t.saving()),nd(3),hk(`Wizard step `,t.wizardStep(),` of 3. `,t.saving()?`Saving…`:`Your draft is retained.`),nd(),wo(`disabled`,t.saving()||t.wizardStep()===3)(`loading`,t.saving()),nd(),Cb(` `,t.wizardStep()===1?`Review draft`:t.wizardStep()===2?`Save draft`:`Saved`,` `),nd(4),wo(`bxDropdown`,l),nd(3),wo(`bxContextMenu`,T),nd(6),bk(t.menuStatus())}},dependencies:[FK,PK,NK,OK,MN,EN,AN,tr,Or,vi,xn,vn,F1,_e$1,qi,Fs,Zi,Ki,aD],styles:[`
.demo-modal-content-class[_ngcontent-%COMP%] {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-4, 1rem);
  min-inline-size: 0;
  overflow-y: auto;
}
@media (min-width: 1280px) {
  .demo-modal-content-class.side-modal[_ngcontent-%COMP%] {
    max-width: 30vw;
    max-width: 30dvw;
  }
  .demo-modal-content-class.center-modal[_ngcontent-%COMP%] {
    max-width: 50vw;
    max-width: 50dvw;
  }
}
.button-container[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.button-container[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%], 
.modal-patch-demo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], 
.modal-menu-demo[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%], 
.modal-nesting-demo[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  max-inline-size: 100%;
  overflow-wrap: anywhere;
}
.modal-patch-demo[_ngcontent-%COMP%], 
.modal-menu-demo[_ngcontent-%COMP%], 
.modal-nesting-demo[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
  padding-block-start: var(--%NS%bx-space-4, 1rem);
  border-block-start: 1px solid var(--%NS%bx-border-default);
}
.modal-menu-demo[_ngcontent-%COMP%], 
.modal-nesting-demo[_ngcontent-%COMP%] {
  justify-items: start;
}
.modal-patch-demo[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.modal-patch-demo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
.modal-menu-demo[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.modal-menu-demo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
.modal-nesting-demo[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.modal-nesting-demo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.modal-context-target[_ngcontent-%COMP%] {
  border-style: dashed;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.menu-hint[_ngcontent-%COMP%], 
.menu-status[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.menu-status[_ngcontent-%COMP%] {
  min-height: 2.5em;
}
.live-patch-form[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
}
.modal-patch-demo[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%], 
.live-patch-form[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  justify-self: start;
}`]})};var pe={layout:`center`,closeLabel:`Close dialog`,disableCloseOnNavigation:!1,closeGuardOnlyOnCancel:!0,closeDelay:175,contentWrapper:!0,wrapperStyles:``,wrapperClasses:``,contentStyles:``,overrideFullHeight:!1,animate:!0,hasBackdrop:!0,showCloseButton:!0,title:`Review your changes`,headerText:`Workspace settings`,disableClose:!1,disableCloseOnBackdropClick:!1,hasConfirmCloseGuard:!0,breakpoints:{sm:`bottom-sheet`,xl:`center`}};var ue=class s{destroyRef=b(he$1);modalService=b(_e);modals=/* @__PURE__ */ new Set;activeModal=G(null);args=J(pe);action=Uk();openedCount=0;constructor(){this.destroyRef.onDestroy(()=>{for(let e of this.modals)e.close(`cancel`,void 0,!0)})}openModal(){let e=this.args(),n=this.modalService.open(E,{ariaLabel:e.headerText?void 0:e.title,header:{text:e.headerText,icon:{name:`info`,color:`text-info`,bgColor:`auto`}},closeLabel:e.closeLabel,disableCloseOnNavigation:e.disableCloseOnNavigation,closeGuardOnlyOnCancel:e.closeGuardOnlyOnCancel,contentStyles:e.contentStyles,data:{title:e.title,body:`Confirm to apply the example, or cancel to return to the playground. The nested menus, live heading controls and wizard remain interactive.`,openedCount:this.openedCount},style:{layout:e.layout,closeDelay:e.closeDelay,contentWrapper:e.contentWrapper,wrapperStyles:e.wrapperStyles,wrapperClasses:e.wrapperClasses,overrideFullHeight:e.overrideFullHeight,animate:e.animate,hasBackdrop:e.hasBackdrop,showCloseButton:e.showCloseButton,breakpoints:e.breakpoints},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,closeGuard:e.hasConfirmCloseGuard?new yn(P,{data:`Are you sure you want to close the modal?`,header:{text:`Unsaved changes`},style:{showCloseButton:!1}}):void 0});this.modals.add(n),this.activeModal.set(n),this.action.emit({name:`open`,payload:e}),n.modalState$().pipe(Od(this.destroyRef)).subscribe(t=>this.action.emit({name:`modalState`,payload:t})),n.afterClosed().pipe(Od(this.destroyRef)).subscribe(t=>{this.modals.delete(n),this.activeModal()===n&&this.activeModal.set(null),t.state===`confirm`&&t.data&&(this.openedCount=t.data.openedCount),this.action.emit({name:`afterClosed`,payload:t})})}patchOpenModal(){let e=this.args(),n={header:{text:e.headerText,icon:{name:`pencil`}},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,style:{showCloseButton:e.showCloseButton}};this.activeModal()?.patch(n),this.action.emit({name:`patch`,payload:n})}closeModal(){this.activeModal()?.close(),this.action.emit({name:`closeRequested`,payload:void 0})}static ɵfac=function(n){return new(n||s)};static ɵcmp=Br({type:s,selectors:[[`app-modal`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:14,vars:2,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`app-window`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`x`,`size`,`16`]],template:function(n,t){n&1&&(vo(0,`div`,0)(1,`button`,1),vr(`click`,function(){return t.openModal()}),pd(2,`bx-icon`,2),yA(3,`Open modal`),Ko(),vo(4,`button`,3),vr(`click`,function(){return t.patchOpenModal()}),pd(5,`bx-icon`,4),yA(6,`Apply changes `),Ko(),vo(7,`button`,3),vr(`click`,function(){return t.closeModal()}),pd(8,`bx-icon`,5),yA(9,`Close modal`),Ko()(),vo(10,`p`),yA(11,`Controls configure the next opening. Apply changes updates the current dialog. Layout, animation and responsive layouts apply when opening.`),Ko(),vo(12,`p`),yA(13,`The dialog preserves nested modals, menus, projected header/footer content, translated close actions, live patches and the asynchronous wizard.`),Ko()),n&2&&(nd(4),wo(`disabled`,!t.activeModal()),nd(3),wo(`disabled`,!t.activeModal()))},dependencies:[_e$1,aD],styles:[`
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
}`]})};export{ue as Modal};