import{o as i}from"./main-OX3CDPJ5.js";import{c as _e,d as vn,f as xn,n as Cn,u as hn}from"./chunk-oyNs81hx.js";import{h as _e$1,j as nr,s as Ir,z as vi}from"./chunk-JiB5hUfR.js";import{C as Xi,T as Yi,p as Ki,x as Vs}from"./chunk-C6kU8PfA.js";import{$ as Fd,$r as bk,Ai as ge$1,Ba as qo,F as Dt,Fo as xr,Gr as b,Gt as MN,In as RZ,Ki as j1,Kn as SN,Li as hd,Mo as xl,O as Cb,Or as Yr,Pr as Zr,Qi as jZ,T as CM,_o as vr,aa as kN,ai as cd,ba as nD,bi as fd,da as ko,fi as ee,ho as vl,ir as Uk,nt as Fu,ot as GT,rn as NZ,s as AA,sr as VA,t as $,wi as gA,wo as wr,xo as wb,ya as nC,yo as wM,zi as hk,zt as LZ}from"./chunk-DGJKZNg7.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function ye(s,e){if(s&1){let n=wb();vr(0,`div`,1)(1,`button`,2),ko(`click`,function(){vl(n);let l=Zr();return xl(l.confirm())}),gA(2,`Confirm`),Yr(),vr(3,`button`,3),ko(`click`,function(){vl(n);let l=Zr();return xl(l.close())}),gA(4,`Cancel`),Yr()()}}var P=class s extends Cn{confirm(){this.modal?.close(`confirm`)}static ɵfac=(()=>{let e;return function(t){return(e||(e=xr(s)))(t||s)}})();static ɵcmp=qo({type:s,selectors:[[`app-confirm-close`]],features:[Dt],decls:3,vars:1,consts:[[`class`,`button-container`,4,`appModalFooter`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){n&1&&(vr(0,`div`),gA(1),Yr(),fd(2,ye,5,0,`div`,0)),n&2&&(cd(),Cb(` `,t.data,`
`))},dependencies:[vn,_e$1],styles:[`
.button-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 1rem;
}
.button-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  cursor: pointer;
}`]})};var ge=(s,e)=>({"side-modal":s,"center-modal":e});function fe(s,e){if(s&1&&(vr(0,`div`),gA(1),Yr()),s&2){let n=Zr();cd(),Cb(` `,n.data.title,`
`)}}function be(s,e){if(s&1){let n=wb();vr(0,`bx-menu`)(1,`bx-menu-item`,27),ko(`action`,function(){vl(n);let l=Zr();return xl(l.selectAction(`Edit details`))}),Yr(),vr(2,`bx-menu-item`,28),ko(`action`,function(){vl(n);let l=Zr();return xl(l.selectAction(`Duplicate`))}),Yr()()}}function he(s,e){if(s&1){let n=wb();vr(0,`bx-menu`)(1,`bx-menu-item`,29),ko(`action`,function(){vl(n);let l=Zr();return xl(l.selectAction(`Copy link`))}),Yr(),vr(2,`bx-menu-item`,30),ko(`action`,function(){vl(n);let l=Zr();return xl(l.selectAction(`Archive`))}),Yr(),vr(3,`bx-menu-item`,31),ko(`action`,function(){vl(n);let l=Zr();return xl(l.selectAction(`Delete`))}),Yr()()}s&2&&(cd(3),wr(`danger`,!0))}function ve(s,e){if(s&1){let n=wb();vr(0,`div`,32)(1,`button`,33),ko(`click`,function(){vl(n);let l=Zr();return xl(l.confirm())}),gA(2,`Confirm`),Yr(),vr(3,`button`,34),ko(`click`,function(){vl(n);let l=Zr();return xl(l.close())}),gA(4,`Cancel`),Yr()()}}var E=class s$1 extends Cn{modalService=b(_e);destroyRef=b(ge$1);overlayDemoI18nService=b(i);liveForm=new Fu({text:new nC(`Workspace settings`,{nonNullable:!0}),icon:new nC(`info`),loading:new nC(!1,{nonNullable:!0}),disableClose:new nC(!1,{nonNullable:!0}),showCloseButton:new nC(!0,{nonNullable:!0}),emphasize:new nC(!1,{nonNullable:!0})});iconOptions=[{label:`Info`,value:`info`},{label:`Edit`,value:`pencil`},{label:`Done`,value:`check`}];draftNote=new nC(``,{nonNullable:!0});wizardStep=$(1);saving=$(!1);menuStatus=$(`Try either menu. Actions keep this modal open.`);isSideModal=$(!1);isCenteredModal=$(!1);saveTimeout;constructor(){super(),this.destroyRef.onDestroy(()=>clearTimeout(this.saveTimeout))}onModalInit(){let e=this.modal.config().style.layout,n=this.modal.config();this.liveForm.patchValue({text:typeof n.header?.text==`string`?n.header.text:``,icon:n.header?.icon?.name??null,loading:n.header?.loading??!1,disableClose:n.disableClose,showCloseButton:n.style.showCloseButton??!0}),this.isSideModal.set(e===`right`||e===`left`),this.isCenteredModal.set(e===`center`)}setCloseLanguage(e){this.overlayDemoI18nService.setLanguage(e),this.modal.patch({closeLabel:{key:`overlay.closeDialog`}})}applyLivePatch(){let e=this.liveForm.getRawValue();this.modal.patch({header:{text:e.text,icon:e.icon?{name:e.icon}:null,loading:e.loading},disableClose:e.disableClose,style:{showCloseButton:e.showCloseButton,wrapperStyles:e.emphasize?`--bx-modal-text: var(--bx-text-accent)`:null}})}advanceWizard(){if(!this.saving()){if(this.wizardStep()===1){this.wizardStep.set(2),this.modal.patch({header:{text:`Step 2: Review your changes`,icon:{name:`pencil`},loading:!1}});return}this.saving.set(!0),this.modal.patch({header:{text:`Saving your changes…`,loading:!0},disableClose:!0}),this.saveTimeout=setTimeout(()=>{this.saving.set(!1),this.wizardStep.set(3),this.modal.patch({header:{text:`Changes saved`,icon:{name:`check`,color:`text-success`},loading:!1},disableClose:!1})},1800)}}confirm(){this.modal?.close(`confirm`,{openedCount:this.data.openedCount+1})}selectAction(e){this.menuStatus.set(`${e} selected. The modal is still open.`)}openNested(){this.modalService.open(s$1,{data:s(r({},this.data),{title:`Nested dialog`,body:`The first nested dialog uses at least 90% material opacity. Open another to see a fully opaque surface. Closing returns to the unchanged parent.`}),header:{text:`Nested dialog`,icon:{name:`layers`,color:`accent`,bgColor:`auto`}},style:{layout:`center`,hasBackdrop:!0,animate:this.modal.config().style.animate??!0}})}static ɵfac=function(n){return new(n||s$1)};static ɵcmp=qo({type:s$1,selectors:[[`app-demo-modal`]],features:[Dt],decls:49,vars:20,consts:[[`dropdownActions`,``],[`contextActions`,``],[4,`appModalHeader`],[1,`demo-modal-content-class`,3,`ngClass`],[`aria-label`,`Live modal configuration`,1,`modal-patch-demo`],[`label`,`Close action language`,3,`valueChange`,`options`,`clearable`,`value`],[`label`,`Draft note (retained across patches)`,`subscriptSizing`,`dynamic`,3,`formControl`],[1,`live-patch-form`,3,`formGroup`],[`label`,`Live heading`,`formControlName`,`text`,`subscriptSizing`,`dynamic`],[`label`,`Live icon (clear to remove)`,`formControlName`,`icon`,`subscriptSizing`,`dynamic`,3,`options`],[`label`,`Icon loading`,`formControlName`,`loading`,`subscriptSizing`,`dynamic`],[`label`,`Prevent user dismissal`,`formControlName`,`disableClose`,`subscriptSizing`,`dynamic`],[`label`,`Show close button`,`formControlName`,`showCloseButton`,`subscriptSizing`,`dynamic`],[`label`,`Accent heading appearance`,`formControlName`,`emphasize`,`subscriptSizing`,`dynamic`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`role`,`status`],[`type`,`button`,`bx-button`,``,3,`click`,`disabled`,`loading`],[`aria-label`,`Menus inside this modal`,1,`modal-menu-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`placement`,`bottom`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,1,`modal-context-target`,3,`bxContextMenu`],[`name`,`mouse-pointer-2`,`size`,`16`],[1,`menu-hint`],[`role`,`status`,1,`menu-status`],[`aria-label`,`Nested dialogs`,1,`modal-nesting-demo`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`accent`,3,`click`],[`class`,`button-container`,4,`appModalFooter`],[`label`,`Edit details`,`icon`,`pencil`,3,`action`],[`label`,`Duplicate`,`icon`,`copy`,3,`action`],[`label`,`Copy link`,`icon`,`link`,3,`action`],[`label`,`Archive`,`icon`,`archive`,3,`action`],[`label`,`Delete`,`icon`,`trash-2`,3,`action`,`danger`],[1,`button-container`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`success`,3,`click`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`danger`,3,`click`]],template:function(n,t){if(n&1&&(fd(0,fe,2,1,`div`,2),vr(1,`div`,3)(2,`div`),gA(3),Yr(),vr(4,`section`,4)(5,`h3`),gA(6,`Patch this open modal`),Yr(),vr(7,`bx-select`,5),ko(`valueChange`,function(T){return t.setCloseLanguage(T)}),Yr(),vr(8,`p`),gA(9,`Apply changes without replacing this content. The draft note and wizard step stay intact.`),Yr(),vr(10,`bx-input-field`,6),wM(),Yr(),vr(11,`form`,7)(12,`bx-input-field`,8),wM(),Yr(),vr(13,`bx-select`,9),wM(),Yr(),vr(14,`bx-checkbox`,10),wM(),Yr(),vr(15,`bx-checkbox`,11),wM(),Yr(),vr(16,`bx-checkbox`,12),wM(),Yr(),vr(17,`bx-checkbox`,13),wM(),Yr(),vr(18,`button`,14),ko(`click`,function(){return t.applyLivePatch()}),gA(19,`Apply live patch`),Yr()(),vr(20,`p`,15),gA(21),Yr(),vr(22,`button`,16),ko(`click`,function(){return t.advanceWizard()}),gA(23),Yr()(),vr(24,`section`,17)(25,`h3`),gA(26,`Menus inside the modal`),Yr(),vr(27,`button`,18),gA(28,` Open actions`),hd(29,`bx-icon`,19),Yr(),vr(30,`button`,20),hd(31,`bx-icon`,21),gA(32,`Right-click or hold for more actions `),Yr(),vr(33,`p`,22),gA(34,` On touch screens, touch and hold for more actions. With a keyboard, focus the example and press Shift + F10. Escape closes the menu first. `),Yr(),vr(35,`p`,23),gA(36),Yr()(),vr(37,`section`,24)(38,`h3`),gA(39,`Nested dialogs`),Yr(),vr(40,`p`),gA(41,`Compare independent backdrops and increasing material opacity while the parent stays open.`),Yr(),vr(42,`button`,25),ko(`click`,function(){return t.openNested()}),gA(43,`Open nested dialog`),Yr()()(),fd(44,be,3,0,`ng-template`,null,0,VA)(46,he,4,1,`ng-template`,null,1,VA)(48,ve,5,0,`div`,26)),n&2){let l=GT(45),T=GT(47);cd(),wr(`ngClass`,AA(17,ge,t.isSideModal(),t.isCenteredModal())),cd(2),Cb(` `,t.data.body,` `),cd(4),wr(`options`,t.overlayDemoI18nService.languages)(`clearable`,!1)(`value`,t.overlayDemoI18nService.language()),cd(3),wr(`formControl`,t.draftNote),CM(),cd(),wr(`formGroup`,t.liveForm),cd(),CM(),cd(),wr(`options`,t.iconOptions),CM(),cd(),CM(),cd(),CM(),cd(),CM(),cd(),CM(),cd(),wr(`disabled`,t.saving()),cd(3),hk(`Wizard step `,t.wizardStep(),` of 3. `,t.saving()?`Saving…`:`Your draft is retained.`),cd(),wr(`disabled`,t.saving()||t.wizardStep()===3)(`loading`,t.saving()),cd(),Cb(` `,t.wizardStep()===1?`Review draft`:t.wizardStep()===2?`Save draft`:`Saved`,` `),cd(4),wr(`bxDropdown`,l),cd(3),wr(`bxContextMenu`,T),cd(6),bk(t.menuStatus())}},dependencies:[LZ,jZ,RZ,NZ,SN,kN,MN,nr,Ir,vi,xn,vn,j1,_e$1,Ki,Vs,Yi,Xi,nD],styles:[`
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
}`]})};var pe={layout:`center`,closeLabel:`Close dialog`,disableCloseOnNavigation:!1,closeGuardOnlyOnCancel:!0,closeDelay:175,contentWrapper:!0,wrapperStyles:``,wrapperClasses:``,contentStyles:``,overrideFullHeight:!1,animate:!0,hasBackdrop:!0,showCloseButton:!0,title:`Review your changes`,headerText:`Workspace settings`,disableClose:!1,disableCloseOnBackdropClick:!1,hasConfirmCloseGuard:!0,breakpoints:{sm:`bottom-sheet`,xl:`center`}};var ue=class s{destroyRef=b(ge$1);modalService=b(_e);modals=/* @__PURE__ */ new Set;activeModal=$(null);args=ee(pe);action=Uk();openedCount=0;constructor(){this.destroyRef.onDestroy(()=>{for(let e of this.modals)e.close(`cancel`,void 0,!0)})}openModal(){let e=this.args(),n=this.modalService.open(E,{ariaLabel:e.headerText?void 0:e.title,header:{text:e.headerText,icon:{name:`info`,color:`text-info`,bgColor:`auto`}},closeLabel:e.closeLabel,disableCloseOnNavigation:e.disableCloseOnNavigation,closeGuardOnlyOnCancel:e.closeGuardOnlyOnCancel,contentStyles:e.contentStyles,data:{title:e.title,body:`Confirm to apply the example, or cancel to return to the playground. The nested menus, live heading controls and wizard remain interactive.`,openedCount:this.openedCount},style:{layout:e.layout,closeDelay:e.closeDelay,contentWrapper:e.contentWrapper,wrapperStyles:e.wrapperStyles,wrapperClasses:e.wrapperClasses,overrideFullHeight:e.overrideFullHeight,animate:e.animate,hasBackdrop:e.hasBackdrop,showCloseButton:e.showCloseButton,breakpoints:e.breakpoints},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,closeGuard:e.hasConfirmCloseGuard?new hn(P,{data:`Are you sure you want to close the modal?`,header:{text:`Unsaved changes`},style:{showCloseButton:!1}}):void 0});this.modals.add(n),this.activeModal.set(n),this.action.emit({name:`open`,payload:e}),n.modalState$().pipe(Fd(this.destroyRef)).subscribe(t=>this.action.emit({name:`modalState`,payload:t})),n.afterClosed().pipe(Fd(this.destroyRef)).subscribe(t=>{this.modals.delete(n),this.activeModal()===n&&this.activeModal.set(null),t.state===`confirm`&&t.data&&(this.openedCount=t.data.openedCount),this.action.emit({name:`afterClosed`,payload:t})})}patchOpenModal(){let e=this.args(),n={header:{text:e.headerText,icon:{name:`pencil`}},disableClose:e.disableClose,disableCloseOnBackdropClick:e.disableCloseOnBackdropClick,style:{showCloseButton:e.showCloseButton}};this.activeModal()?.patch(n),this.action.emit({name:`patch`,payload:n})}closeModal(){this.activeModal()?.close(),this.action.emit({name:`closeRequested`,payload:void 0})}static ɵfac=function(n){return new(n||s)};static ɵcmp=qo({type:s,selectors:[[`app-modal`]],inputs:{args:[1,`args`]},outputs:{action:`action`},decls:14,vars:2,consts:[[1,`story-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,3,`click`],[`name`,`app-window`,`size`,`16`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`,`disabled`],[`name`,`check`,`size`,`16`],[`name`,`x`,`size`,`16`]],template:function(n,t){n&1&&(vr(0,`div`,0)(1,`button`,1),ko(`click`,function(){return t.openModal()}),hd(2,`bx-icon`,2),gA(3,`Open modal`),Yr(),vr(4,`button`,3),ko(`click`,function(){return t.patchOpenModal()}),hd(5,`bx-icon`,4),gA(6,`Apply changes `),Yr(),vr(7,`button`,3),ko(`click`,function(){return t.closeModal()}),hd(8,`bx-icon`,5),gA(9,`Close modal`),Yr()(),vr(10,`p`),gA(11,`Controls configure the next opening. Apply changes updates the current dialog. Layout, animation and responsive layouts apply when opening.`),Yr(),vr(12,`p`),gA(13,`The dialog preserves nested modals, menus, projected header/footer content, translated close actions, live patches and the asynchronous wizard.`),Yr()),n&2&&(cd(4),wr(`disabled`,!t.activeModal()),cd(3),wr(`disabled`,!t.activeModal()))},dependencies:[_e$1,nD],styles:[`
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