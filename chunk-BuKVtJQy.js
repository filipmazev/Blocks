import{t as i}from"./main-U2ONR3X7.js";import{G as we,K as wr,S as gn,r as Ei}from"./chunk-DLYSIgPk.js";import{a as In,d as xe,i as En,o as Ln,r as Bn}from"./chunk-DHkwtOVi.js";import{B as gr,F as br,H as hr,rt as ul}from"./chunk-C_aPgau2.js";import{B as GC,Do as vw,Eo as vt,Fn as X,Io as xo,La as r_,Lt as Oa,Mr as cd,Na as qk,Ni as iN,Oi as hl,On as WO,Pa as qo,Qo as zo,Ti as h,Wr as dX,Yo as zA,_a as oR,ao as tj,b as CT,ci as fX,cr as _T,ct as JO,d as $r,dn as Tb,do as uR,fo as uX,gi as ge$1,ki as hr$1,nn as Ru,pi as gA,rt as Ib,tt as Ho,ui as fd,wr as bX,xi as gr$1,yi as gl,yn as Uk,yt as Ld,za as re}from"./chunk-D30htLlX.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function ge(s,e){if(s&1){let n=Ib();hr$1(0,`div`,1)(1,`button`,2),xo(`click`,function(){hl(n);let l=qo();return gl(l.close())}),zA(2,`Cancel`),$r(),hr$1(3,`button`,3),xo(`click`,function(){hl(n);let l=qo();return gl(l.confirm())}),zA(4,`Discard changes`),$r()()}}var E=class s extends In{confirm(){this.modal?.close(`confirm`)}static ɵfac=(()=>{let e;return function(t){return(e||(e=gr$1(s)))(t||s)}})();static ɵcmp=Ho({type:s,selectors:[[`app-confirm-close`]],features:[vt],decls:3,vars:1,consts:[[`class`,`button-container`,4,`appModalFooter`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`grayscale`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){n&1&&(hr$1(0,`p`),zA(1),$r(),fd(2,ge,5,0,`div`,0)),n&2&&(cd(),qk(t.data))},dependencies:[Bn,we],styles:[`
p[_ngcontent-%COMP%] {
  margin: 0;
  max-inline-size: 36ch;
  color: var(--%NS%bx-text-secondary);
}
.button-container[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--%NS%bx-space-3, 0.75rem);
  inline-size: 100%;
}`]})};var ye=(s,e)=>({"side-modal":s,"center-modal":e});function be(s,e){if(s&1&&(hr$1(0,`div`),zA(1),$r()),s&2){let n=qo();cd(),Tb(` `,n.data.title,`
`)}}function fe(s,e){if(s&1){let n=Ib();hr$1(0,`bx-menu`)(1,`bx-menu-item`,27),xo(`action`,function(){hl(n);let l=qo();return gl(l.selectAction(`Edit details`))}),$r(),hr$1(2,`bx-menu-item`,28),xo(`action`,function(){hl(n);let l=qo();return gl(l.selectAction(`Duplicate`))}),$r()()}}function he(s,e){if(s&1){let n=Ib();hr$1(0,`bx-menu`)(1,`bx-menu-item`,29),xo(`action`,function(){hl(n);let l=qo();return gl(l.selectAction(`Copy link`))}),$r(),hr$1(2,`bx-menu-item`,30),xo(`action`,function(){hl(n);let l=qo();return gl(l.selectAction(`Archive`))}),$r(),hr$1(3,`bx-menu-item`,31),xo(`action`,function(){hl(n);let l=qo();return gl(l.selectAction(`Delete`))}),$r()()}s&2&&(cd(3),zo(`danger`,!0))}function ve(s,e){if(s&1){let n=Ib();hr$1(0,`div`,32)(1,`button`,33),xo(`click`,function(){hl(n);let l=qo();return gl(l.confirm())}),zA(2,`Confirm`),$r(),hr$1(3,`button`,34),xo(`click`,function(){hl(n);let l=qo();return gl(l.close())}),zA(4,`Cancel`),$r()()}}var z=class s$1 extends In{modalService=h(xe);destroyRef=h(ge$1);overlayDemoI18nService=h(i);liveForm=new Ru({text:new GC(`Workspace settings`,{nonNullable:!0}),icon:new GC(`info`),loading:new GC(!1,{nonNullable:!0}),disableClose:new GC(!1,{nonNullable:!0}),showCloseButton:new GC(!0,{nonNullable:!0}),emphasize:new GC(!1,{nonNullable:!0})});iconOptions=[{label:`Info`,value:`info`},{label:`Edit`,value:`pencil`},{label:`Done`,value:`check`}];draftNote=new GC(``,{nonNullable:!0});wizardStep=X(1);saving=X(!1);menuStatus=X(`Try either menu. Actions keep this modal open.`);isSideModal=X(!1);isCenteredModal=X(!1);saveTimeout;constructor(){super(),this.destroyRef.onDestroy(()=>clearTimeout(this.saveTimeout))}onModalInit(){let e=this.modal.config().style.layout,n=this.modal.config();this.liveForm.patchValue({text:typeof n.header?.text==`string`?n.header.text:``,icon:n.header?.icon?.name??null,loading:n.header?.loading??!1,disableClose:n.disableClose,showCloseButton:n.style.showCloseButton??!0}),this.isSideModal.set(e===`right`||e===`left`),this.isCenteredModal.set(e===`center`)}setCloseLanguage(e){this.overlayDemoI18nService.setLanguage(e),this.modal.patch({closeLabel:{key:`overlay.closeDialog`}})}applyLivePatch(){let e=this.liveForm.getRawValue();this.modal.patch({header:{text:e.text,icon:e.icon?{name:e.icon}:null,loading:e.loading},disableClose:e.disableClose,style:{showCloseButton:e.showCloseButton,wrapperStyles:e.emphasize?`--bx-modal-text: var(--bx-text-accent)`:null}})}advanceWizard(){if(!this.saving()){if(this.wizardStep()===1){this.wizardStep.set(2),this.modal.patch({header:{text:`Step 2: Review your changes`,icon:{name:`pencil`},loading:!1}});return}this.saving.set(!0),this.modal.patch({header:{text:`Saving your changes…`,loading:!0},disableClose:!0}),this.saveTimeout=setTimeout(()=>{this.saving.set(!1),this.wizardStep.set(3),this.modal.patch({header:{text:`Changes saved`,icon:{name:`check`,color:`text-success`},loading:!1},disableClose:!1})},1800)}}confirm(){this.modal?.close(`confirm`,{openedCount:this.data.openedCount+1})}selectAction(e){this.menuStatus.set(`${e} selected. The modal is still open.`)}openNested(){this.modalService.open(s$1,{data:s(r({},this.data),{title:`Nested dialog`,body:`Each dialog has its own backdrop. Close this dialog to return to your unchanged draft.`}),header:{text:`Nested dialog`,icon:{name:`layers`,color:`accent`,bgColor:`auto`}},style:{layout:`center`,hasBackdrop:!0,animate:this.modal.config().style.animate??!0}})}static ɵfac=function(n){return new(n||s$1)};static ɵcmp=Ho({type:s$1,selectors:[[`app-demo-modal`]],features:[vt],decls:49,vars:20,consts:[[`dropdownActions`,``],[`contextActions`,``],[4,`appModalHeader`],[1,`demo-modal-content-class`,3,`ngClass`],[`aria-label`,`Live modal configuration`,1,`modal-patch-demo`],[`label`,`Close action language`,3,`valueChange`,`options`,`clearable`,`value`],[`label`,`Draft note (retained across patches)`,`subscriptSizing`,`dynamic`,3,`formControl`],[1,`live-patch-form`,3,`formGroup`],[`label`,`Live heading`,`formControlName`,`text`,`subscriptSizing`,`dynamic`],[`label`,`Live icon (clear to remove)`,`formControlName`,`icon`,`subscriptSizing`,`dynamic`,3,`options`],[`label`,`Icon loading`,`formControlName`,`loading`,`subscriptSizing`,`dynamic`],[`label`,`Prevent user dismissal`,`formControlName`,`disableClose`,`subscriptSizing`,`dynamic`],[`label`,`Show close button`,`formControlName`,`showCloseButton`,`subscriptSizing`,`dynamic`],[`label`,`Accent heading appearance`,`formControlName`,`emphasize`,`subscriptSizing`,`dynamic`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`role`,`status`],[`type`,`button`,`bx-button`,``,3,`click`,`disabled`,`loading`],[`aria-label`,`Menus inside this modal`,1,`modal-menu-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`placement`,`bottom`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`modal-context-target`,3,`bxContextMenu`],[`name`,`mouse-pointer-2`,`size`,`16`],[1,`menu-hint`],[`role`,`status`,1,`menu-status`],[`aria-label`,`Nested dialogs`,1,`modal-nesting-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`class`,`button-container`,4,`appModalFooter`],[`label`,`Edit details`,`icon`,`pencil`,3,`action`],[`label`,`Duplicate`,`icon`,`copy`,3,`action`],[`label`,`Copy link`,`icon`,`link`,3,`action`],[`label`,`Archive`,`icon`,`archive`,3,`action`],[`label`,`Delete`,`icon`,`trash-2`,3,`action`,`danger`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){if(n&1&&(fd(0,be,2,1,`div`,2),hr$1(1,`div`,3)(2,`div`),zA(3),$r(),hr$1(4,`section`,4)(5,`h3`),zA(6,`Patch this open modal`),$r(),hr$1(7,`bx-select`,5),xo(`valueChange`,function(T){return t.setCloseLanguage(T)}),$r(),hr$1(8,`p`),zA(9,`Apply changes without replacing this content. The draft note and wizard step stay intact.`),$r(),hr$1(10,`bx-input-field`,6),CT(),$r(),hr$1(11,`form`,7)(12,`bx-input-field`,8),CT(),$r(),hr$1(13,`bx-select`,9),CT(),$r(),hr$1(14,`bx-checkbox`,10),CT(),$r(),hr$1(15,`bx-checkbox`,11),CT(),$r(),hr$1(16,`bx-checkbox`,12),CT(),$r(),hr$1(17,`bx-checkbox`,13),CT(),$r(),hr$1(18,`button`,14),xo(`click`,function(){return t.applyLivePatch()}),zA(19,`Apply live patch`),$r()(),hr$1(20,`p`,15),zA(21),$r(),hr$1(22,`button`,16),xo(`click`,function(){return t.advanceWizard()}),zA(23),$r()(),hr$1(24,`section`,17)(25,`h3`),zA(26,`Menus inside the modal`),$r(),hr$1(27,`button`,18),zA(28,` Open actions`),Oa(29,`bx-icon`,19),$r(),hr$1(30,`button`,20),Oa(31,`bx-icon`,21),zA(32,`Right-click or hold for more actions `),$r(),hr$1(33,`p`,22),zA(34,` On touch screens, touch and hold for more actions. With a keyboard, focus the example and press Shift + F10. Escape closes the menu first. `),$r(),hr$1(35,`p`,23),zA(36),$r()(),hr$1(37,`section`,24)(38,`h3`),zA(39,`Nested dialogs`),$r(),hr$1(40,`p`),zA(41,`Open another dialog and return without losing your draft.`),$r(),hr$1(42,`button`,25),xo(`click`,function(){return t.openNested()}),zA(43,`Open nested dialog`),$r()()(),fd(44,fe,3,0,`ng-template`,null,0,uR)(46,he,4,1,`ng-template`,null,1,uR)(48,ve,5,0,`div`,26)),n&2){let l=gA(45),T=gA(47);cd(),zo(`ngClass`,oR(17,ye,t.isSideModal(),t.isCenteredModal())),cd(2),Tb(` `,t.data.body,` `),cd(4),zo(`options`,t.overlayDemoI18nService.languages)(`clearable`,!1)(`value`,t.overlayDemoI18nService.language()),cd(3),zo(`formControl`,t.draftNote),_T(),cd(),zo(`formGroup`,t.liveForm),cd(),_T(),cd(),zo(`options`,t.iconOptions),_T(),cd(),_T(),cd(),_T(),cd(),_T(),cd(),_T(),cd(),zo(`disabled`,t.saving()),cd(3),Uk(`Wizard step `,t.wizardStep(),` of 3. `,t.saving()?`Saving…`:`Your draft is retained.`),cd(),zo(`disabled`,t.saving()||t.wizardStep()===3)(`loading`,t.saving()),cd(),Tb(` `,t.wizardStep()===1?`Review draft`:t.wizardStep()===2?`Save draft`:`Saved`,` `),cd(4),zo(`bxDropdown`,l),cd(3),zo(`bxContextMenu`,T),cd(6),qk(t.menuStatus())}},dependencies:[bX,fX,dX,uX,JO,WO,tj,wr,gn,Ei,Ln,Bn,iN,we,br,ul,hr,gr,r_],styles:[`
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
}`]})};var pe={layout:`center`,closeLabel:`Close dialog`,disableCloseOnNavigation:!1,closeGuardOnlyOnCancel:!0,closeDelay:175,contentWrapper:!0,wrapperStyles:``,wrapperClasses:``,contentStyles:``,overrideFullHeight:!1,animate:!0,hasBackdrop:!0,showCloseButton:!0,title:`Review your changes`,headerText:`Workspace settings`,disableClose:!1,disableCloseOnBackdropClick:!1,hasConfirmCloseGuard:!0,breakpoints:{sm:`bottom-sheet`,xl:`center`}};var ue=class s{destroyRef=h(ge$1);modalService=h(xe);modals=/* @__PURE__ */ new Set;activeModal=X(null);args=re(pe);action=vw();openedCount=0;constructor(){this.destroyRef.onDestroy(()=>{for(let e of this.modals)e.close(`cancel`,void 0,!0)})}openModal(){let e=this.args(),n=this.modalService.open(z,{ariaLabel:e.headerText?void 0:e.title,header:{text:e.headerText,icon:{name:`info`,color:`text-info`,bgColor:`auto`}},closeLabel:e.closeLabel,disableCloseOnNavigation:e.disableCloseOnNavigation,closeGuardOnlyOnCancel:e.closeGuardOnlyOnCancel,contentStyles:e.contentStyles,data:{title:e.title,body:`Confirm to apply the example, or cancel to return to the playground. The nested menus, live heading controls and wizard remain interactive.`,openedCount:this.openedCount},style:{border:e.borderConfig,layout:e.layout,mobileConfig:e.mobileConfig,closeDelay:e.closeDelay,contentWrapper:e.contentWrapper,wrapperStyles:e.wrapperStyles,wrapperClasses:e.wrapperClasses,overrideFullHeight:e.overrideFullHeight,animate:e.animate,hasBackdrop:e.hasBackdrop,showCloseButton:e.showCloseButton,breakpoints:e.breakpoints},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,closeGuard:e.hasConfirmCloseGuard?new En(E,{data:`Closing this dialog will discard your unsaved changes.`,header:{text:`Discard changes?`},style:{showCloseButton:!1}}):void 0});this.modals.add(n),this.activeModal.set(n),this.action.emit({name:`open`,payload:e}),n.modalState$().pipe(Ld(this.destroyRef)).subscribe(t=>this.action.emit({name:`modalState`,payload:t})),n.afterClosed().pipe(Ld(this.destroyRef)).subscribe(t=>{this.modals.delete(n),this.activeModal()===n&&this.activeModal.set(null),t.state===`confirm`&&t.data&&(this.openedCount=t.data.openedCount),this.action.emit({name:`afterClosed`,payload:t})})}patchOpenModal(){let e=this.args(),n={header:{text:e.headerText,icon:{name:`pencil`}},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,style:{showCloseButton:e.showCloseButton,border:e.borderConfig??null}};this.activeModal()?.patch(n),this.action.emit({name:`patch`,payload:n})}closeModal(){this.activeModal()?.close(),this.action.emit({name:`closeRequested`,payload:void 0})}static ɵfac=function(n){return new(n||s)};static ɵcmp=Ho({type:s,selectors:[[`app-modal`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:14,vars:2,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`app-window`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`x`,`size`,`16`]],template:function(n,t){n&1&&(hr$1(0,`div`,0)(1,`button`,1),xo(`click`,function(){return t.openModal()}),Oa(2,`bx-icon`,2),zA(3,`Open modal`),$r(),hr$1(4,`button`,3),xo(`click`,function(){return t.patchOpenModal()}),Oa(5,`bx-icon`,4),zA(6,`Apply changes `),$r(),hr$1(7,`button`,3),xo(`click`,function(){return t.closeModal()}),Oa(8,`bx-icon`,5),zA(9,`Close modal`),$r()(),hr$1(10,`p`),zA(11,`Controls configure the next opening. Apply changes updates the current dialog. Layout, animation and responsive layouts apply when opening.`),$r(),hr$1(12,`p`),zA(13,`The dialog preserves nested modals, menus, projected header/footer content, translated close actions, live patches and the asynchronous wizard.`),$r()),n&2&&(cd(4),zo(`disabled`,!t.activeModal()),cd(3),zo(`disabled`,!t.activeModal()))},dependencies:[we,r_],styles:[`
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