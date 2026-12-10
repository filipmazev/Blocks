import{r as i}from"./main-UGAC7E2K.js";import{G as un,d as Sr,o as Me,r as Ii}from"./chunk-0O52cVfW.js";import{c as _e,d as vn,f as xn,n as Cn,u as hn}from"./chunk-CBks36Dn.js";import{E as Zi,T as Yi,g as Qi,o as Gs}from"./chunk-CKcB48DR.js";import{Aa as q,Ba as rC,Bi as jr,Fi as jM,Gr as dK,Ii as jN,Io as yd,Ka as s1,Oa as pr,Pa as qN,Pr as bt,Qa as sk,Qt as Oo,Sa as pK,Tn as U1,Vr as cr,Wa as re,Wt as Nk,Y as HN,Yi as lK,ao as tb,ar as YA,bi as he$1,fa as nk,ht as Jm,jr as b,jt as LM,kn as Ul,ln as Ql,lo as tl,lt as J1,ra as mK,ri as el,sa as mu,si as fD,ta as lr,tn as Pr,ui as fo,vn as T1,vr as Zl}from"./chunk-BaxAIo72.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function ye(s,e){if(s&1){let n=Jm();cr(0,`div`,1)(1,`button`,2),fo(`click`,function(){el(n);let l=Pr();return tl(l.confirm())}),T1(2,`Confirm`),jr(),cr(3,`button`,3),fo(`click`,function(){el(n);let l=Pr();return tl(l.close())}),T1(4,`Cancel`),jr()()}}var P=class s extends Cn{confirm(){this.modal?.close(`confirm`)}static ɵfac=(()=>{let e;return function(t){return(e||(e=lr(s)))(t||s)}})();static ɵcmp=Oo({type:s,selectors:[[`app-confirm-close`]],features:[bt],decls:3,vars:1,consts:[[`class`,`button-container`,4,`appModalFooter`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){n&1&&(cr(0,`div`),T1(1),jr(),Zl(2,ye,5,0,`div`,0)),n&2&&(Ul(),tb(` `,t.data,`
`))},dependencies:[vn,Me],styles:[`
.button-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 1rem;
}
.button-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  cursor: pointer;
}`]})};var ge=(s,e)=>({"side-modal":s,"center-modal":e});function fe(s,e){if(s&1&&(cr(0,`div`),T1(1),jr()),s&2){let n=Pr();Ul(),tb(` `,n.data.title,`
`)}}function be(s,e){if(s&1){let n=Jm();cr(0,`bx-menu`)(1,`bx-menu-item`,27),fo(`action`,function(){el(n);let l=Pr();return tl(l.selectAction(`Edit details`))}),jr(),cr(2,`bx-menu-item`,28),fo(`action`,function(){el(n);let l=Pr();return tl(l.selectAction(`Duplicate`))}),jr()()}}function he(s,e){if(s&1){let n=Jm();cr(0,`bx-menu`)(1,`bx-menu-item`,29),fo(`action`,function(){el(n);let l=Pr();return tl(l.selectAction(`Copy link`))}),jr(),cr(2,`bx-menu-item`,30),fo(`action`,function(){el(n);let l=Pr();return tl(l.selectAction(`Archive`))}),jr(),cr(3,`bx-menu-item`,31),fo(`action`,function(){el(n);let l=Pr();return tl(l.selectAction(`Delete`))}),jr()()}s&2&&(Ul(3),pr(`danger`,!0))}function ve(s,e){if(s&1){let n=Jm();cr(0,`div`,32)(1,`button`,33),fo(`click`,function(){el(n);let l=Pr();return tl(l.confirm())}),T1(2,`Confirm`),jr(),cr(3,`button`,34),fo(`click`,function(){el(n);let l=Pr();return tl(l.close())}),T1(4,`Cancel`),jr()()}}var E=class s$1 extends Cn{modalService=b(_e);destroyRef=b(he$1);overlayDemoI18nService=b(i);liveForm=new mu({text:new rC(`Workspace settings`,{nonNullable:!0}),icon:new rC(`info`),loading:new rC(!1,{nonNullable:!0}),disableClose:new rC(!1,{nonNullable:!0}),showCloseButton:new rC(!0,{nonNullable:!0}),emphasize:new rC(!1,{nonNullable:!0})});iconOptions=[{label:`Info`,value:`info`},{label:`Edit`,value:`pencil`},{label:`Done`,value:`check`}];draftNote=new rC(``,{nonNullable:!0});wizardStep=q(1);saving=q(!1);menuStatus=q(`Try either menu. Actions keep this modal open.`);isSideModal=q(!1);isCenteredModal=q(!1);saveTimeout;constructor(){super(),this.destroyRef.onDestroy(()=>clearTimeout(this.saveTimeout))}onModalInit(){let e=this.modal.config().style.layout,n=this.modal.config();this.liveForm.patchValue({text:typeof n.header?.text==`string`?n.header.text:``,icon:n.header?.icon?.name??null,loading:n.header?.loading??!1,disableClose:n.disableClose,showCloseButton:n.style.showCloseButton??!0}),this.isSideModal.set(e===`right`||e===`left`),this.isCenteredModal.set(e===`center`)}setCloseLanguage(e){this.overlayDemoI18nService.setLanguage(e),this.modal.patch({closeLabel:{key:`overlay.closeDialog`}})}applyLivePatch(){let e=this.liveForm.getRawValue();this.modal.patch({header:{text:e.text,icon:e.icon?{name:e.icon}:null,loading:e.loading},disableClose:e.disableClose,style:{showCloseButton:e.showCloseButton,wrapperStyles:e.emphasize?`--bx-modal-text: var(--bx-text-accent)`:null}})}advanceWizard(){if(!this.saving()){if(this.wizardStep()===1){this.wizardStep.set(2),this.modal.patch({header:{text:`Step 2: Review your changes`,icon:{name:`pencil`},loading:!1}});return}this.saving.set(!0),this.modal.patch({header:{text:`Saving your changes…`,loading:!0},disableClose:!0}),this.saveTimeout=setTimeout(()=>{this.saving.set(!1),this.wizardStep.set(3),this.modal.patch({header:{text:`Changes saved`,icon:{name:`check`,color:`text-success`},loading:!1},disableClose:!1})},1800)}}confirm(){this.modal?.close(`confirm`,{openedCount:this.data.openedCount+1})}selectAction(e){this.menuStatus.set(`${e} selected. The modal is still open.`)}openNested(){this.modalService.open(s$1,{data:s(r({},this.data),{title:`Nested dialog`,body:`The first nested dialog uses at least 90% material opacity. Open another to see a fully opaque surface. Closing returns to the unchanged parent.`}),header:{text:`Nested dialog`,icon:{name:`layers`,color:`accent`,bgColor:`auto`}},style:{layout:`center`,hasBackdrop:!0,animate:this.modal.config().style.animate??!0}})}static ɵfac=function(n){return new(n||s$1)};static ɵcmp=Oo({type:s$1,selectors:[[`app-demo-modal`]],features:[bt],decls:49,vars:20,consts:[[`dropdownActions`,``],[`contextActions`,``],[4,`appModalHeader`],[1,`demo-modal-content-class`,3,`ngClass`],[`aria-label`,`Live modal configuration`,1,`modal-patch-demo`],[`label`,`Close action language`,3,`valueChange`,`options`,`clearable`,`value`],[`label`,`Draft note (retained across patches)`,`subscriptSizing`,`dynamic`,3,`formControl`],[1,`live-patch-form`,3,`formGroup`],[`label`,`Live heading`,`formControlName`,`text`,`subscriptSizing`,`dynamic`],[`label`,`Live icon (clear to remove)`,`formControlName`,`icon`,`subscriptSizing`,`dynamic`,3,`options`],[`label`,`Icon loading`,`formControlName`,`loading`,`subscriptSizing`,`dynamic`],[`label`,`Prevent user dismissal`,`formControlName`,`disableClose`,`subscriptSizing`,`dynamic`],[`label`,`Show close button`,`formControlName`,`showCloseButton`,`subscriptSizing`,`dynamic`],[`label`,`Accent heading appearance`,`formControlName`,`emphasize`,`subscriptSizing`,`dynamic`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`role`,`status`],[`type`,`button`,`bx-button`,``,3,`click`,`disabled`,`loading`],[`aria-label`,`Menus inside this modal`,1,`modal-menu-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`placement`,`bottom`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`modal-context-target`,3,`bxContextMenu`],[`name`,`mouse-pointer-2`,`size`,`16`],[1,`menu-hint`],[`role`,`status`,1,`menu-status`],[`aria-label`,`Nested dialogs`,1,`modal-nesting-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`class`,`button-container`,4,`appModalFooter`],[`label`,`Edit details`,`icon`,`pencil`,3,`action`],[`label`,`Duplicate`,`icon`,`copy`,3,`action`],[`label`,`Copy link`,`icon`,`link`,3,`action`],[`label`,`Archive`,`icon`,`archive`,3,`action`],[`label`,`Delete`,`icon`,`trash-2`,3,`action`,`danger`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){if(n&1&&(Zl(0,fe,2,1,`div`,2),cr(1,`div`,3)(2,`div`),T1(3),jr(),cr(4,`section`,4)(5,`h3`),T1(6,`Patch this open modal`),jr(),cr(7,`bx-select`,5),fo(`valueChange`,function(T){return t.setCloseLanguage(T)}),jr(),cr(8,`p`),T1(9,`Apply changes without replacing this content. The draft note and wizard step stay intact.`),jr(),cr(10,`bx-input-field`,6),jM(),jr(),cr(11,`form`,7)(12,`bx-input-field`,8),jM(),jr(),cr(13,`bx-select`,9),jM(),jr(),cr(14,`bx-checkbox`,10),jM(),jr(),cr(15,`bx-checkbox`,11),jM(),jr(),cr(16,`bx-checkbox`,12),jM(),jr(),cr(17,`bx-checkbox`,13),jM(),jr(),cr(18,`button`,14),fo(`click`,function(){return t.applyLivePatch()}),T1(19,`Apply live patch`),jr()(),cr(20,`p`,15),T1(21),jr(),cr(22,`button`,16),fo(`click`,function(){return t.advanceWizard()}),T1(23),jr()(),cr(24,`section`,17)(25,`h3`),T1(26,`Menus inside the modal`),jr(),cr(27,`button`,18),T1(28,` Open actions`),Ql(29,`bx-icon`,19),jr(),cr(30,`button`,20),Ql(31,`bx-icon`,21),T1(32,`Right-click or hold for more actions `),jr(),cr(33,`p`,22),T1(34,` On touch screens, touch and hold for more actions. With a keyboard, focus the example and press Shift + F10. Escape closes the menu first. `),jr(),cr(35,`p`,23),T1(36),jr()(),cr(37,`section`,24)(38,`h3`),T1(39,`Nested dialogs`),jr(),cr(40,`p`),T1(41,`Compare independent backdrops and increasing material opacity while the parent stays open.`),jr(),cr(42,`button`,25),fo(`click`,function(){return t.openNested()}),T1(43,`Open nested dialog`),jr()()(),Zl(44,be,3,0,`ng-template`,null,0,J1)(46,he,4,1,`ng-template`,null,1,J1)(48,ve,5,0,`div`,26)),n&2){let l=s1(45),T=s1(47);Ul(),pr(`ngClass`,U1(17,ge,t.isSideModal(),t.isCenteredModal())),Ul(2),tb(` `,t.data.body,` `),Ul(4),pr(`options`,t.overlayDemoI18nService.languages)(`clearable`,!1)(`value`,t.overlayDemoI18nService.language()),Ul(3),pr(`formControl`,t.draftNote),LM(),Ul(),pr(`formGroup`,t.liveForm),Ul(),LM(),Ul(),pr(`options`,t.iconOptions),LM(),Ul(),LM(),Ul(),LM(),Ul(),LM(),Ul(),LM(),Ul(),pr(`disabled`,t.saving()),Ul(3),sk(`Wizard step `,t.wizardStep(),` of 3. `,t.saving()?`Saving…`:`Your draft is retained.`),Ul(),pr(`disabled`,t.saving()||t.wizardStep()===3)(`loading`,t.saving()),Ul(),tb(` `,t.wizardStep()===1?`Review draft`:t.wizardStep()===2?`Save draft`:`Saved`,` `),Ul(4),pr(`bxDropdown`,l),Ul(3),pr(`bxContextMenu`,T),Ul(6),nk(t.menuStatus())}},dependencies:[mK,pK,lK,dK,HN,jN,qN,Sr,un,Ii,xn,vn,YA,Me,Zi,Gs,Qi,Yi,fD],styles:[`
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
}`]})};var pe={layout:`center`,closeLabel:`Close dialog`,disableCloseOnNavigation:!1,closeGuardOnlyOnCancel:!0,closeDelay:175,contentWrapper:!0,wrapperStyles:``,wrapperClasses:``,contentStyles:``,overrideFullHeight:!1,animate:!0,hasBackdrop:!0,showCloseButton:!0,title:`Review your changes`,headerText:`Workspace settings`,disableClose:!1,disableCloseOnBackdropClick:!1,hasConfirmCloseGuard:!0,breakpoints:{sm:`bottom-sheet`,xl:`center`}};var ue=class s{destroyRef=b(he$1);modalService=b(_e);modals=/* @__PURE__ */ new Set;activeModal=q(null);args=re(pe);action=Nk();openedCount=0;constructor(){this.destroyRef.onDestroy(()=>{for(let e of this.modals)e.close(`cancel`,void 0,!0)})}openModal(){let e=this.args(),n=this.modalService.open(E,{ariaLabel:e.headerText?void 0:e.title,header:{text:e.headerText,icon:{name:`info`,color:`text-info`,bgColor:`auto`}},closeLabel:e.closeLabel,disableCloseOnNavigation:e.disableCloseOnNavigation,closeGuardOnlyOnCancel:e.closeGuardOnlyOnCancel,contentStyles:e.contentStyles,data:{title:e.title,body:`Confirm to apply the example, or cancel to return to the playground. The nested menus, live heading controls and wizard remain interactive.`,openedCount:this.openedCount},style:{layout:e.layout,closeDelay:e.closeDelay,contentWrapper:e.contentWrapper,wrapperStyles:e.wrapperStyles,wrapperClasses:e.wrapperClasses,overrideFullHeight:e.overrideFullHeight,animate:e.animate,hasBackdrop:e.hasBackdrop,showCloseButton:e.showCloseButton,breakpoints:e.breakpoints},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,closeGuard:e.hasConfirmCloseGuard?new hn(P,{data:`Are you sure you want to close the modal?`,header:{text:`Unsaved changes`},style:{showCloseButton:!1}}):void 0});this.modals.add(n),this.activeModal.set(n),this.action.emit({name:`open`,payload:e}),n.modalState$().pipe(yd(this.destroyRef)).subscribe(t=>this.action.emit({name:`modalState`,payload:t})),n.afterClosed().pipe(yd(this.destroyRef)).subscribe(t=>{this.modals.delete(n),this.activeModal()===n&&this.activeModal.set(null),t.state===`confirm`&&t.data&&(this.openedCount=t.data.openedCount),this.action.emit({name:`afterClosed`,payload:t})})}patchOpenModal(){let e=this.args(),n={header:{text:e.headerText,icon:{name:`pencil`}},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,style:{showCloseButton:e.showCloseButton}};this.activeModal()?.patch(n),this.action.emit({name:`patch`,payload:n})}closeModal(){this.activeModal()?.close(),this.action.emit({name:`closeRequested`,payload:void 0})}static ɵfac=function(n){return new(n||s)};static ɵcmp=Oo({type:s,selectors:[[`app-modal`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:14,vars:2,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`app-window`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`x`,`size`,`16`]],template:function(n,t){n&1&&(cr(0,`div`,0)(1,`button`,1),fo(`click`,function(){return t.openModal()}),Ql(2,`bx-icon`,2),T1(3,`Open modal`),jr(),cr(4,`button`,3),fo(`click`,function(){return t.patchOpenModal()}),Ql(5,`bx-icon`,4),T1(6,`Apply changes `),jr(),cr(7,`button`,3),fo(`click`,function(){return t.closeModal()}),Ql(8,`bx-icon`,5),T1(9,`Close modal`),jr()(),cr(10,`p`),T1(11,`Controls configure the next opening. Apply changes updates the current dialog. Layout, animation and responsive layouts apply when opening.`),jr(),cr(12,`p`),T1(13,`The dialog preserves nested modals, menus, projected header/footer content, translated close actions, live patches and the asynchronous wizard.`),jr()),n&2&&(Ul(4),pr(`disabled`,!t.activeModal()),Ul(3),pr(`disabled`,!t.activeModal()))},dependencies:[Me,fD],styles:[`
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