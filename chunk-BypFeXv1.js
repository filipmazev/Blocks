import{t as F}from"./chunk-D_jvKcxt.js";import{t as S}from"./chunk-DQ57v1lq.js";import{t as n}from"./chunk-BDrlE4OR.js";import{S as e,a as $n,c as Tn,k as i,m as it$1,o as Bn,u as at$1}from"./main-AEQ2AJXX.js";import{a as L,c as ee$1,i as J,o as Z,t as $,u as j}from"./chunk-BLm8LqG_.js";import{A as jr,C as ce,P as nn,R as qr,U as vi$1,W as xi$1,_ as _e,c as Jr,d as Lr,f as Pr,g as Ye,h as Wr,i as Fr,l as Kr,m as Tr,n as Br,o as Ja,p as Rr,s as Je,t as Ar,u as Kt$1,v as _i$1,x as at$2}from"./chunk-Cj9aNBtS.js";import{B as dl,C as Un$1,D as Ws,E as Wi,F as al,I as bl,J as js,L as cl,M as Ys,N as Zi,P as Zs,R as cn,S as Qs,T as Vs,U as el,X as ln,Y as ll,Z as ml,_ as Js,b as Pt$1,d as Gs,et as ol,f as Hn,h as Ji,it as st$1,j as Yi,k as Xs,l as Fs,n as An,nt as qi,o as Bs,ot as ul,p as Hs,q as jn,rt as sl,s as Et$1,t as $i,v as Ki,z as ct$1}from"./chunk-BmcYL5SB.js";import{$i as ld,A as DM,Ai as hk,Ar as Zs$1,Co as wd,Cr as Xy,Di as he,Ei as hd,Eo as wo,Fo as yA,Fr as aD,Hr as bk,Ii as iZ,Ir as ae$1,Lr as b,Mi as hr,Mn as RK,N as Db,Ot as Kk,P as Dd,Sa as pd,So as wb,Tt as KT,Ur as bl$1,V as Eb,Vi as jK,Wa as sr,Wn as SM,Wo as zA,X as Fz,Yi as ko,Yt as NA,Z as G,Zi as kt$1,_a as or,_i as gb,_r as W,at as H0,b as Br$1,da as nr,di as fd,do as vb,dt as HT,ei as dd,fa as oD,gn as PU,go as vo,gt as Ia,ha as ok,ia as md,io as ud,j as DN,kr as Zo,kt as Ko,oa as ml$1,oo as ui$1,p as B1,pr as Vr,ua as nd,v as Bh,vi as gd,vo as vr,vt as J$1,wo as we}from"./chunk-F3bNGpzU.js";var tt=[`*`];var ee=class e{nativeElement=b(we).nativeElement;destroyRef=b(he);availableWidth=G(0);availableHeight=G(0);scale=W(()=>Math.min(1,this.availableWidth()/this.width(),this.availableHeight()/this.height()));viewportWidth=W(()=>this.fill()&&this.scale()>0?this.availableWidth()/this.scale():this.width());viewportHeight=W(()=>this.fill()&&this.scale()>0?this.availableHeight()/this.scale():this.height());fill=J$1(!1);width=J$1(480);height=J$1(320);constructor(){or(()=>{let t=()=>{this.availableWidth.set(this.nativeElement.clientWidth),this.availableHeight.set(this.nativeElement.clientHeight)},n=new ResizeObserver(t);n.observe(this.nativeElement),t(),this.destroyRef.onDestroy(()=>n.disconnect())})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Br$1({type:e,selectors:[[`app-preview-frame`]],inputs:{fill:[1,`fill`],width:[1,`width`],height:[1,`height`]},ngContentSelectors:tt,decls:2,vars:6,consts:[[1,`preview-frame-viewport`]],template:function(n,l){n&1&&(hd(),fd(0,`div`,0),gd(1),md()),n&2&&Ia(`inline-size`,l.viewportWidth(),`px`)(`block-size`,l.viewportHeight(),`px`)(`transform`,`translate(-50%, -50%) scale(`+l.scale()+`)`)},styles:[`
[_nghost-%COMP%] {
  --%NS%bx-modal-side-height: 100%;
  display: block;
  position: absolute;
  inset: 0;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: clip;
}
.preview-frame-viewport[_ngcontent-%COMP%] {
  position: absolute;
  left: 50%;
  inset-block-start: 50%;
  transform-origin: center;
  contain: layout paint;
  isolation: isolate;
  overflow: clip;
  box-sizing: border-box;
}`]})};var it=[`source`];var ie=class e{nativeElement=b(we).nativeElement;destroyRef=b(he);themingService=b(ui$1);source=Fz.required(`source`);lightingTarget=G(void 0);scene;constructor(){Kk(()=>{this.themingService.activeTheme(),this.themingService.palette(),this.themingService.appearance(),this.scene?.refresh()}),or(()=>{let t=this.nativeElement.closest(`article`)??this.nativeElement;this.lightingTarget.set(t);let n=Bh(this.nativeElement);this.scene=n;let l=()=>{let f=this.source().nativeElement.getBoundingClientRect(),M=t.getBoundingClientRect();n.update({lights:[{element:t,offsetX:M.width?(f.left+f.width/2-M.left)/M.width:.8,offsetY:M.height?(f.top+f.height/2-M.top)/M.height:.2,color:`var(--bx-accent)`,intensity:1.4,radius:320,z:100}]})},s=new ResizeObserver(l);s.observe(this.nativeElement),l(),this.destroyRef.onDestroy(()=>{s.disconnect(),n.destroy()})})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Br$1({type:e,selectors:[[`app-surface-preview`]],viewQuery:function(n,l){n&1&&ok(l.source,it,5),n&2&&Eb()},decls:6,vars:3,consts:[[`source`,``],[1,`surface-copy`],[1,`surface-light`],[`name`,`sun`,`size`,`20`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`surface-pane`,3,`bxSurfaceLocalRefraction`,`bxSurfaceLightingTarget`,`bxSurfaceInteractive`]],template:function(n,l){n&1&&(vo(0,`strong`,1),yA(1,`Glass.`),Ko(),vo(2,`span`,2,0),pd(4,`bx-icon`,3),Ko(),pd(5,`div`,4)),n&2&&(nd(5),wo(`bxSurfaceLocalRefraction`,!0)(`bxSurfaceLightingTarget`,l.lightingTarget())(`bxSurfaceInteractive`,!1))},dependencies:[oD,aD],styles:[`
[_nghost-%COMP%] {
  display: grid;
  position: absolute;
  inset: 0;
  place-items: center;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  isolation: isolate;
}
.surface-copy[_ngcontent-%COMP%] {
  font-size: clamp(3.5rem, 6vw, 5rem);
  font-weight: 700;
  color: var(--%NS%bx-text-heading);
  letter-spacing: -0.06em;
}
.surface-light[_ngcontent-%COMP%] {
  position: absolute;
  inset-block-start: var(--%NS%bx-space-2, 0.5rem);
  inset-inline-end: var(--%NS%bx-space-4, 1rem);
  color: var(--%NS%bx-accent);
}
.surface-pane[_ngcontent-%COMP%] {
  position: absolute;
  inline-size: min(80%, 15rem);
  block-size: calc(var(--%NS%bx-space-8, 2rem) * 2);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  transform: translateY(var(--%NS%bx-space-2, 0.5rem)) rotate(-8deg);
}`]})};function Qn(){return new at$2({data:{title:`Saved`,message:`Your changes are ready.`,type:`success`,icon:{name:`circle-check`}},animate:!1,durationInMs:0,swipeToDismiss:!1,showProgressBar:!1,showCloseButton:!0})}var ot=[`content`];var oe=class e{environmentInjector=b(kt$1);injector=b(ae$1);toastRef=b(at$2);content=Fz.required(`content`,{read:hr});core=J$1(!1);data=J$1();duration=J$1(0);progress=J$1(!1);progressColor=J$1(`text-info`);constructor(){or(()=>{this.toastRef.patch({data:this.data(),durationInMs:this.duration(),showProgressBar:this.progress(),progressBarColor:this.progressColor()}),this.toastRef.pause();let t=this.content();if(!this.core()){t.createComponent(Je);return}let n=Dd(Je,{environmentInjector:this.environmentInjector,elementInjector:this.injector}),l=t.createComponent(_i$1);l.instance.componentRef=n,l.instance.isVisible.set(!0)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Br$1({type:e,selectors:[[`app-toast-preview`]],viewQuery:function(n,l){n&1&&ok(l.content,ot,5,hr),n&2&&Eb()},inputs:{core:[1,`core`],data:[1,`data`],duration:[1,`duration`],progress:[1,`progress`],progressColor:[1,`progressColor`]},features:[sr([{provide:at$2,useFactory:Qn}])],decls:2,vars:0,consts:[[`content`,``]],template:function(n,l){n&1&&Xy(0,null,0)},styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 24rem;
  max-inline-size: 100%;
  min-inline-size: 0;
}
[_nghost-%COMP%]     bx-toast-core .toast-animator {
  margin-block: 0;
}`]})};var Un={isReducedMotion:G(!0).asReadonly()};function m(e,t={}){return{component:e,inputs:t}}var Xn={alert:m(Ws,{tone:`success`,title:`Saved`,message:`Your changes are ready.`,emissive:!0}),autocomplete:m(qr,{label:`City`,value:`Berlin`,subscriptSizing:`dynamic`,options:[{value:`Berlin`},{value:`Bern`},{value:`Bergen`}]}),breadcrumbs:m(Tn,{items:[{label:`Home`,route:`/`},{label:`Components`,route:`/components`},{label:`Button`,route:`/components/button`}]}),calendar:m(bl,{viewDate:`2026-02-01`,value:`2026-02-21`,locale:`en-GB`,fixedWeeks:!1,showToday:!1,showTodayButton:!1}),"date-picker":m(Kr,{label:`Due date`,value:`2026-04-21`,locale:`en-GB`,subscriptSizing:`dynamic`}),field:m(Tr,{label:`Project name`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),"field-hint":m(Tr,{label:`Reference`,value:`PR-1042`,hint:`Your public reference`,hintEnd:`Optional`}),"input-field":m(Tr,{label:`Project name`,floatLabel:`always`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),loading:m(Et$1,{size:40,decorative:!0}),"loading-indicator":m(Yi,{label:`Fetching results…`}),multiselect:m(Br,{label:`Teams`,subscriptSizing:`dynamic`,value:[`design`,`forms`],options:[{label:`Design`,value:`design`},{label:`Forms`,value:`forms`},{label:`Icons`,value:`icons`}]}),"range-slider":m(jr,{value:[20,80],min:0,max:100,discrete:!0}),search:m(nn,{ariaLabel:`Search components`,placeholder:`Search components`,subscriptSizing:`dynamic`}),select:m(xi$1,{label:`Color`,value:`accent`,subscriptSizing:`dynamic`,options:[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Success`,value:`success`}]}),time:m(Jr,{label:`Meeting time`,value:`10:45`,hourCycle:24,subscriptSizing:`dynamic`}),tooltip:m(Wi,{text:`Saves this project`})};var at=()=>[1,2,3,4,5,6];var rt=()=>[`mod`,`shift`,`v`];var lt=()=>({name:`info`});var pt=e=>({text:`Project information`,icon:e});var ct=()=>({layout:`list`,estimatedRowHeight:44,overscan:100});function st(e,t){e&1&&Zs$1(0)}function dt(e,t){if(e&1&&(vo(0,`div`,13),ld(1,st,1,0,`ng-container`,14),Ko()),e&2){let n=t,l=Zo();nr(`preview-centered`,l.kind()===`loading`)(`preview-calendar`,l.kind()===`calendar`)(`preview-tooltip`,l.kind()===`tooltip`)(`bx-overlay-pos-top`,l.kind()===`tooltip`),nd(),wo(`ngComponentOutlet`,n.component)(`ngComponentOutletInputs`,n.inputs)}}function mt(e,t){e&1&&(vo(0,`bx-accordion`,15)(1,`bx-accordion-item`,52)(2,`p`),yA(3,`Project settings and shared preferences.`),Ko()(),pd(4,`bx-accordion-item`,53)(5,`bx-accordion-item`,54),Ko()),e&2&&(wo(`multiple`,!0),nd(),wo(`expanded`,!0))}function ut(e,t){e&1&&(vo(0,`div`,16)(1,`button`,55),yA(2,`Save`),Ko(),vo(3,`button`,56),yA(4,`Cancel`),Ko(),vo(5,`button`,57),pd(6,`bx-icon`,58),Ko()())}function vt(e,t){e&1&&(vo(0,`bx-card`,17)(1,`p`),yA(2,`Shared components for your next workspace.`),Ko(),vo(3,`div`,59)(4,`button`,60),yA(5,`Open`),Ko()()())}function gt(e,t){e&1&&(vo(0,`div`,18),pd(1,`bx-checkbox`,61)(2,`bx-checkbox`,62)(3,`bx-checkbox`,63),Ko()),e&2&&(nd(),wo(`checked`,!0),nd(),wo(`checked`,!0),nd(),wo(`indeterminate`,!0))}function bt(e,t){e&1&&(vo(0,`div`,19)(1,`span`,64),pd(2,`bx-checkbox-indicator`,65),vo(3,`span`),yA(4,`On`),Ko()(),vo(5,`span`,64),pd(6,`bx-checkbox-indicator`,66),vo(7,`span`),yA(8,`Some`),Ko()(),vo(9,`span`,64),pd(10,`bx-checkbox-indicator`,65),vo(11,`span`),yA(12,`Off`),Ko()()()),e&2&&(nd(2),wo(`checked`,!0),nd(4),wo(`indeterminate`,!0),nd(4),wo(`checked`,!1))}function ft(e,t){e&1&&(vo(0,`div`,20),pd(1,`bx-chip`,67)(2,`bx-chip`,68)(3,`bx-chip`,69)(4,`bx-chip`,70),Ko()),e&2&&(nd(),wo(`selected`,!0),nd(),wo(`removable`,!0))}function xt(e,t){e&1&&(vo(0,`bx-container`,21)(1,`bx-card`,71)(2,`p`),yA(3,`Responsive page gutters.`),Ko()()())}function yt(e,t){e&1&&(vo(0,`bx-menu`),pd(1,`bx-menu-item`,72)(2,`bx-menu-item`,73),Ko())}function _t(e,t){if(e&1&&(vo(0,`div`,22)(1,`bx-menu`),pd(2,`bx-menu-item`,72)(3,`bx-menu-item`,73)(4,`bx-menu-item`,74),Ko(),ld(5,yt,3,0,`ng-template`,null,6,zA),Ko()),e&2){let n=KT(6);wo(`bxContextMenu`,n)}}function wt(e,t){e&1&&(vo(0,`bx-collapsible`,23)(1,`p`),yA(2,`Shared components for your workspace.`),Ko()()),e&2&&wo(`expanded`,!0)(`headingLevel`,3)}function Ct(e,t){e&1&&(vo(0,`div`,24)(1,`span`,75),yA(2,`Contact 1`),Ko(),pd(3,`bx-divider`,76),vo(4,`span`,75),yA(5,`Contact 2`),Ko(),pd(6,`bx-divider`,76),vo(7,`span`,75),yA(8,`Contact 3`),Ko()()),e&2&&(nd(3),wo(`decorative`,!0),nd(3),wo(`decorative`,!0))}function ht(e,t){e&1&&(vo(0,`app-preview-frame`,25)(1,`div`,77)(2,`bx-bottom-drawer`,78),pd(3,`bx-checkbox`,79),vo(4,`div`,80)(5,`button`,60),yA(6,`Reset`),Ko(),vo(7,`button`,55),yA(8,`Apply`),Ko()()()()()),e&2&&(wo(`width`,480)(`height`,320)(`fill`,!0),nd(2),wo(`embedded`,!0)(`open`,!0)(`modal`,!1)(`showBackdrop`,!1)(`animationDuration`,0),nd(),wo(`checked`,!0))}function St(e,t){e&1&&(vo(0,`bx-menu`),pd(1,`bx-menu-item`,83)(2,`bx-menu-item`,84),Ko()),e&2&&(nd(2),wo(`danger`,!0))}function Pt(e,t){if(e&1&&(vo(0,`div`,26)(1,`button`,81),yA(2,`Actions`),pd(3,`bx-icon`,82),Ko(),vo(4,`bx-menu`),pd(5,`bx-menu-item`,83)(6,`bx-menu-item`,84),Ko(),ld(7,St,3,1,`ng-template`,null,7,zA),Ko()),e&2){let n=KT(8);nd(),wo(`bxDropdown`,n),nd(5),wo(`danger`,!0)}}function Mt(e,t){if(e&1&&(vo(0,`bx-form-field`,27),pd(1,`input`,85),Ko()),e&2){let n=Zo(2);wo(`forId`,n.previewId+`-error`),nd(),wo(`id`,n.previewId+`-error`)}}function Et(e,t){e&1&&(vo(0,`div`,28),pd(1,`bx-icon`,86),vo(2,`strong`),yA(3,`Drag files here`),Ko(),vo(4,`button`,60),yA(5,`Browse files`),Ko()())}function kt(e,t){e&1&&(vo(0,`div`,29)(1,`strong`,87),yA(2,`Create workspace`),Ko(),pd(3,`bx-input-field`,88)(4,`bx-input-field`,89),vo(5,`div`,90)(6,`button`,56),yA(7,`Cancel`),Ko(),vo(8,`button`,55),yA(9,`Create`),Ko()()())}function Tt(e,t){if(e&1&&(vo(0,`bx-card`,91),yA(1),Ko()),e&2){let n=t.$implicit;nd(),bk(n)}}function zt(e,t){e&1&&(vo(0,`bx-grid`,30),gb(1,Tt,2,1,`bx-card`,91,HT),Ko()),e&2&&(wo(`columns`,3)(`gap`,2),nd(),vb(NA(2,at)))}function Ot(e,t){e&1&&(vo(0,`div`,31),pd(1,`bx-icon`,92),Ko())}function Nt(e,t){e&1&&(vo(0,`app-preview-frame`,32)(1,`bx-page-container`,93),pd(2,`bx-page-header`,94),vo(3,`bx-page-content`)(4,`bx-grid`,95)(5,`bx-card`),yA(6,`Design`),Ko(),vo(7,`bx-card`),yA(8,`Engineering`),Ko()()(),vo(9,`bx-page-footer`),yA(10,`Updated today`),Ko()()()),e&2&&(wo(`width`,520)(`height`,320),nd(),wo(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),nd(),wo(`autoResolveTitlesFromNavigation`,!1),nd(2),wo(`columns`,2)(`gap`,2))}function Dt(e,t){if(e&1&&(vo(0,`div`,96),pd(1,`bx-icon`,97),vo(2,`span`),yA(3),Ko()()),e&2){let n=t.$implicit;nd(3),bk(n)}}function It(e,t){if(e&1&&(vo(0,`div`,33),gb(1,Dt,4,1,`div`,96,HT),Ko()),e&2){let n=Zo(2);wo(`infiniteScrollDisabled`,!0),nd(),vb(n.sampleRows)}}function Rt(e,t){if(e&1&&(vo(0,`div`,96),pd(1,`bx-icon`,97),vo(2,`span`),yA(3),Ko()()),e&2){let n=t.$implicit;nd(3),bk(n)}}function Bt(e,t){if(e&1&&(vo(0,`div`,34),gb(1,Rt,4,1,`div`,96,HT),Ko()),e&2){let n=Zo(2);wo(`loadMoreHasMore`,!0)(`loadMoreRevision`,n.sampleRows),nd(),vb(n.sampleRows.slice(0,2))}}function Ft(e,t){e&1&&(vo(0,`button`,35),pd(1,`bx-icon`,98),yA(2,`Save changes`),Ko()),e&2&&wo(`loading`,!0)}function At(e,t){e&1&&(vo(0,`bx-menu`),pd(1,`bx-menu-item`,99)(2,`bx-menu-item`,100)(3,`bx-menu-item`,101),Ko())}function Lt(e,t){e&1&&(vo(0,`bx-menu`),pd(1,`bx-menu-item`,102),Ko()),e&2&&(nd(),wo(`shortcut`,NA(1,rt)))}function Wt(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`bx-modal-centered`,103),pd(2,`bx-input-field`,104),Ko()()),e&2){let n=Zo(2),l=KT(3);wo(`width`,480)(`height`,320),nd(),wo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function jt(e,t){e&1&&(vo(0,`app-preview-frame`,36)(1,`div`,105)(2,`h3`),yA(3,`Workspace`),Ko(),vo(4,`p`),yA(5,`Project overview`),Ko(),vo(6,`bx-grid`,95)(7,`bx-card`),yA(8,`Design`),Ko(),vo(9,`bx-card`),yA(10,`Engineering`),Ko()()(),pd(11,`bx-modal-backdrop`,106),Ko()),e&2&&(wo(`width`,480)(`height`,320)(`fill`,!0),nd(6),wo(`columns`,2)(`gap`,3),nd(5),wo(`isOpen`,!0)(`isAnimated`,!1))}function Ht(e,t){e&1&&(vo(0,`app-preview-frame`,32)(1,`div`,107),pd(2,`bx-modal-banner`,108),Ko()()),e&2&&(wo(`width`,480)(`height`,220),nd(2),wo(`header`,Db(5,pt,NA(4,lt)))(`showCloseButton`,!0))}function Vt(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`bx-modal-centered`,103)(2,`p`),yA(3,`This draft has unsaved changes.`),Ko()()()),e&2){let n=Zo(2),l=KT(5);wo(`width`,480)(`height`,320),nd(),wo(`config`,n.confirmConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function Gt(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`bx-modal-centered`,103)(2,`h3`),yA(3,`Review changes`),Ko(),vo(4,`p`),yA(5,`Your workspace settings are ready.`),Ko()()()),e&2){let n=Zo(2),l=KT(7);wo(`width`,480)(`height`,240),nd(),wo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!1)}}function Kt(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`bx-modal-centered`,103)(2,`p`),yA(3,`Choose who can access this workspace.`),Ko()()()),e&2){let n=Zo(2),l=KT(9);wo(`width`,480)(`height`,260),nd(),wo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,l)(`footerTemplate`,null)(`hasBanner`,!1)}}function $t(e,t){if(e&1&&(vo(0,`app-preview-frame`,25)(1,`bx-modal-bottom-sheet`,109)(2,`bx-stack`,110)(3,`button`,60),pd(4,`bx-icon`,111),yA(5,`Share`),Ko(),vo(6,`button`,60),pd(7,`bx-icon`,112),yA(8,`Copy link`),Ko()()()()),e&2){let n=Zo(2),l=KT(13);wo(`width`,480)(`height`,320)(`fill`,!0),nd(),wo(`config`,n.sheetConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),nd(),wo(`gap`,3)}}function qt(e,t){if(e&1&&(vo(0,`app-preview-frame`,25)(1,`bx-modal-side`,113)(2,`bx-stack`,114)(3,`strong`),yA(4,`Alex Morgan`),Ko(),pd(5,`bx-tag`,115),vo(6,`p`),yA(7,`Manage this member's access and permissions.`),Ko()()()()),e&2){let n=Zo(2),l=KT(11);wo(`width`,480)(`height`,320)(`fill`,!0),nd(),wo(`config`,n.sideConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),nd(),wo(`gap`,4)}}function Yt(e,t){e&1&&(vo(0,`app-preview-frame`,25)(1,`bx-side-panel-layout`,41)(2,`bx-side-panel`,116)(3,`h3`,117),yA(4,`Inspector`),Ko(),vo(5,`bx-stack`,114)(6,`p`),yA(7,`Selected project`),Ko(),pd(8,`bx-tag`,118),vo(9,`p`),yA(10,`Workspace settings and details.`),Ko()()(),vo(11,`div`,105),yA(12,`Workspace`),Ko()()()),e&2&&(wo(`width`,480)(`height`,320)(`fill`,!0),nd(2),wo(`open`,!0)(`width`,300)(`autoFocus`,!1)(`restoreFocus`,!1)(`closeOnEscape`,!1)(`animationDuration`,0),nd(3),wo(`gap`,4))}function Qt(e,t){e&1&&(vo(0,`bx-popover`,37)(1,`strong`),yA(2,`Project information`),Ko(),vo(3,`p`),yA(4,`Project information and preferences.`),Ko(),vo(5,`div`,90)(6,`button`,60),yA(7,`Open`),Ko()()())}function Ut(e,t){e&1&&(vo(0,`bx-input-field`,38)(1,`span`,119),yA(2,`$`),Ko()())}function Xt(e,t){e&1&&(vo(0,`div`,39),pd(1,`bx-progress-bar`,120)(2,`bx-progress-bar`,121),Ko()),e&2&&(nd(),wo(`value`,64),nd(),wo(`value`,32))}function Jt(e,t){e&1&&(vo(0,`div`,40)(1,`bx-radio-group`,122),pd(2,`bx-radio`,123),Ko()())}function Zt(e,t){e&1&&(vo(0,`div`,40)(1,`bx-radio-group`,124),pd(2,`bx-radio`,125)(3,`bx-radio`,126)(4,`bx-radio`,127),Ko()())}function ei(e,t){if(e&1&&(vo(0,`app-preview-frame`,25)(1,`div`,128,8)(3,`section`,129,9)(5,`h3`),yA(6,`Files`),Ko(),vo(7,`p`),yA(8,`Components`),Ko(),vo(9,`p`),yA(10,`Styles`),Ko(),vo(11,`p`),yA(12,`Assets`),Ko()(),pd(13,`div`,130),vo(14,`section`,131)(15,`h3`),yA(16,`Preview`),Ko(),pd(17,`bx-icon`,132),vo(18,`p`),yA(19,`Shared workspace`),Ko()()()()),e&2){let n=KT(2),l=KT(4),s=Zo(2);wo(`width`,480)(`height`,320)(`fill`,!0),nd(3),Ia(`inline-size`,s.resizePreviewWidth,`px`),nd(10),Ia(`inset-inline-start`,s.resizePreviewWidth,`px`),wo(`resizeTarget`,l)(`resizeContainer`,n)(`resizeValue`,s.resizePreviewWidth)(`resizeMinSize`,120)(`resizeMaxSize`,320)(`resizeIdleDelay`,0)(`resizeDisableShrink`,!1)}}function ni(e,t){if(e&1&&(vo(0,`div`,41),pd(1,`bx-side-nav`,133),Ko()),e&2){let n=Zo(2);nd(),wo(`config`,n.sideNavConfig)(`groups`,n.navigationGroups)}}function ti(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`div`,134),pd(2,`app-toast-preview`,135),Ko()()),e&2){let n=Zo(2);wo(`width`,440)(`height`,220),nd(2),wo(`core`,!0)(`data`,n.savedToast)}}function ii(e,t){e&1&&(vo(0,`div`,42)(1,`div`,136),pd(2,`bx-skeleton`,137),Ko(),pd(3,`bx-skeleton`,138),Ko()),e&2&&(nd(2),wo(`animated`,!1),nd(),wo(`lines`,3)(`animated`,!1))}function oi(e,t){e&1&&(vo(0,`div`,43),pd(1,`input`,139),vo(2,`span`,140)(3,`span`),yA(4,`Volume`),Ko(),vo(5,`span`),yA(6,`64%`),Ko()()()),e&2&&(nd(),wo(`value`,64))}function ai(e,t){e&1&&(vo(0,`bx-stack`,44)(1,`bx-card`),yA(2,`Design`),Ko(),vo(3,`bx-card`),yA(4,`Engineering`),Ko(),vo(5,`bx-card`),yA(6,`Research`),Ko()()),e&2&&wo(`gap`,2)}function ri(e,t){if(e&1&&pd(0,`bx-stepper`,45),e&2){let n=Zo(2);wo(`steps`,n.gallerySteps)(`linear`,!1)}}function li(e,t){e&1&&(vo(0,`bx-input-field`,46)(1,`span`,141),yA(2,`kg`),Ko()())}function pi(e,t){e&1&&pd(0,`app-surface-preview`)}function ci(e,t){e&1&&(vo(0,`bx-tabs`,47)(1,`bx-tab`,142)(2,`p`),yA(3,`Project overview`),Ko()(),vo(4,`bx-tab`,143)(5,`p`),yA(6,`Recent activity`),Ko()(),vo(7,`bx-tab`,144)(8,`p`),yA(9,`Project settings`),Ko()()()),e&2&&wo(`dragSelection`,!1)}function si(e,t){e&1&&(vo(0,`div`,20),pd(1,`bx-tag`,145)(2,`bx-tag`,146)(3,`bx-tag`,147),Ko()),e&2&&(nd(),wo(`focusable`,!1),nd(),wo(`focusable`,!1),nd(),wo(`focusable`,!1))}function di(e,t){if(e&1&&(vo(0,`bx-form-field`,48)(1,`textarea`,148),yA(2,`Ship the catalog refinements.`),Ko()()),e&2){let n=Zo(2);wo(`forId`,n.previewId+`-notes`),nd(),wo(`id`,n.previewId+`-notes`)}}function mi(e,t){if(e&1&&(vo(0,`app-preview-frame`,32)(1,`div`,134)(2,`bx-stack`,114),pd(3,`app-toast-preview`,149)(4,`app-toast-preview`,135),Ko()()()),e&2){let n=Zo(2);wo(`width`,440)(`height`,280),nd(2),wo(`gap`,3),nd(),wo(`core`,!0)(`data`,n.uploadToast)(`duration`,6e3)(`progress`,!0),nd(),wo(`core`,!0)(`data`,n.connectionToast)}}function ui(e,t){e&1&&(vo(0,`div`,18),pd(1,`bx-slide-toggle`,150)(2,`bx-slide-toggle`,151),Ko()),e&2&&(nd(),wo(`checked`,!0),nd(),wo(`checked`,!1))}function vi(e,t){e&1&&(vo(0,`div`,49),pd(1,`bx-tooltip`,152),vo(2,`button`,153),yA(3,`Save`),Ko()())}function gi(e,t){e&1&&pd(0,`bx-icon`,155)}function bi(e,t){if(e&1&&(vo(0,`div`,50)(1,`bx-top-nav`,133),ld(2,gi,1,0,`ng-template`,154),Ko()()),e&2){let n=Zo(2);nd(),wo(`config`,n.topNavConfig)(`groups`,n.navigationGroups)}}function fi(e,t){e&1&&(vo(0,`div`,18)(1,`p`),yA(2,`Project notes`),Ko(),vo(3,`span`,156),yA(4,`Quarterly planning notes for the design team and engineering review`),Ko()())}function xi(e,t){if(e&1&&(vo(0,`div`,96),pd(1,`bx-icon`,97),vo(2,`span`),yA(3),Ko()()),e&2){let n=t.$implicit;nd(3),bk(n)}}function yi(e,t){if(e&1&&(vo(0,`div`,51,10)(2,`bx-virtual-collection`,157,11),ld(4,xi,4,1,`ng-template`,158),Ko()()),e&2){let n=KT(1),l=KT(3),s=Zo(2);nd(2),wo(`items`,s.sampleRows)(`trackBy`,s.trackRow)(`scrollContainer`,n)(`config`,NA(5,ct)),nd(2),wo(`bxVirtualItem`,l)}}function _i(e,t){e&1&&(vo(0,`div`,31),pd(1,`bx-icon`,159),Ko())}function wi(e,t){if(e&1&&dd(0,mt,6,2,`bx-accordion`,15)(1,ut,7,0,`div`,16)(2,vt,6,0,`bx-card`,17)(3,gt,4,3,`div`,18)(4,bt,13,3,`div`,19)(5,ft,5,2,`div`,20)(6,xt,4,0,`bx-container`,21)(7,_t,7,1,`div`,22)(8,wt,3,2,`bx-collapsible`,23)(9,Ct,9,2,`div`,24)(10,ht,9,9,`app-preview-frame`,25)(11,Pt,9,2,`div`,26)(12,Mt,2,2,`bx-form-field`,27)(13,Et,6,0,`div`,28)(14,kt,10,0,`div`,29)(15,zt,3,3,`bx-grid`,30)(16,Ot,2,0,`div`,31)(17,Nt,11,7,`app-preview-frame`,32)(18,It,3,1,`div`,33)(19,Bt,3,2,`div`,34)(20,Ft,3,1,`button`,35)(21,At,4,0,`bx-menu`)(22,Lt,2,2,`bx-menu`)(23,Wt,3,12,`app-preview-frame`,32)(24,jt,12,7,`app-preview-frame`,36)(25,Ht,3,7,`app-preview-frame`,32)(26,Vt,4,12,`app-preview-frame`,32)(27,Gt,6,12,`app-preview-frame`,32)(28,Kt,4,12,`app-preview-frame`,32)(29,$t,9,12,`app-preview-frame`,25)(30,qt,8,14,`app-preview-frame`,25)(31,Yt,13,10,`app-preview-frame`,25)(32,Qt,8,0,`bx-popover`,37)(33,Ut,3,0,`bx-input-field`,38)(34,Xt,3,2,`div`,39)(35,Jt,3,0,`div`,40)(36,Zt,5,0,`div`,40)(37,ei,20,14,`app-preview-frame`,25)(38,ni,2,2,`div`,41)(39,ti,3,4,`app-preview-frame`,32)(40,ii,4,3,`div`,42)(41,oi,7,1,`div`,43)(42,ai,7,1,`bx-stack`,44)(43,ri,1,2,`bx-stepper`,45)(44,li,3,0,`bx-input-field`,46)(45,pi,1,0,`app-surface-preview`)(46,ci,10,1,`bx-tabs`,47)(47,si,4,3,`div`,20)(48,di,3,2,`bx-form-field`,48)(49,mi,5,9,`app-preview-frame`,32)(50,ui,3,2,`div`,18)(51,vi,4,0,`div`,49)(52,bi,3,2,`div`,50)(53,fi,5,0,`div`,18)(54,yi,5,6,`div`,51)(55,_i,2,0,`div`,31),e&2){let n,l=Zo();ud((n=l.kind())===`accordion`?0:n===`button`?1:n===`card`?2:n===`checkbox`?3:n===`checkbox-indicator`?4:n===`chips`?5:n===`container`?6:n===`context-menu`?7:n===`disclosure`?8:n===`divider`?9:n===`drawer`?10:n===`dropdown`?11:n===`error`?12:n===`file-upload`?13:n===`form`?14:n===`grid`?15:n===`icon`?16:n===`layout`?17:n===`list`?18:n===`load-more`?19:n===`loading-button`?20:n===`menu`?21:n===`menu-item`?22:n===`modal`?23:n===`modal-backdrop`?24:n===`modal-banner`?25:n===`modal-centered`?26:n===`modal-footer`?27:n===`modal-header`?28:n===`modal-sheet`?29:n===`modal-side`?30:n===`panel`?31:n===`popover`?32:n===`prefix`?33:n===`progress`?34:n===`radio`?35:n===`radio-group`?36:n===`resize`?37:n===`side-nav`?38:n===`simple-toast`?39:n===`skeleton`?40:n===`slider`?41:n===`stack`?42:n===`stepper`?43:n===`suffix`?44:n===`surface`?45:n===`tabs`?46:n===`tags`?47:n===`textarea`?48:n===`toast-core`?49:n===`toggle`?50:n===`tooltip-trigger`?51:n===`top-nav`?52:n===`truncate`?53:n===`virtual-list`?54:55)}}function Ci(e,t){e&1&&(vo(0,`button`,55),yA(1,`Send invite`),Ko())}function hi(e,t){e&1&&(vo(0,`div`,90)(1,`button`,60),yA(2,`Keep editing`),Ko(),vo(3,`button`,160),yA(4,`Discard`),Ko()())}function Si(e,t){e&1&&(vo(0,`div`,161)(1,`button`,162),yA(2,`Back`),Ko(),vo(3,`div`,136)(4,`button`,60),yA(5,`Cancel`),Ko(),vo(6,`button`,55),yA(7,`Continue`),Ko()()())}function Pi(e,t){e&1&&(vo(0,`div`,163),pd(1,`bx-icon`,164),vo(2,`div`)(3,`h3`),yA(4,`New workspace`),Ko(),vo(5,`p`),yA(6,`Custom header content`),Ko()()())}function Mi(e,t){e&1&&(vo(0,`button`,55),yA(1,`Done`),Ko())}function Ei(e,t){e&1&&(vo(0,`button`,60),yA(1,`Close actions`),Ko())}var ae=class e{resizePreviewWidth=210;edgeToEdge=W(()=>[`drawer`,`modal-backdrop`,`modal-side`,`modal-sheet`,`panel`,`resize`].includes(this.kind()));savedToast={title:`Changes saved`,message:`Your workspace is up to date.`,type:`success`,icon:{name:`circle-check`}};uploadToast={title:`Uploading assets`,message:`Keep working while your files sync.`,type:`info`,loading:!0};connectionToast={title:null,message:`Connection restored`,type:`info`,icon:{name:`wifi`}};gallerySteps=S;previewId=`catalog-${iZ()}`;sampleRows=[`Design system`,`Form controls`,`Navigation`,`Overlays`,`Layouts`,`Accessibility`];trackRow=t=>t;sideNavConfig={position:`inline`,mobile:!1,collapsible:!1,searchable:!1,width:`100%`,persistenceKey:``};topNavConfig={position:`inline`,compact:!1,searchable:!1,showItemIcons:!1};navigationGroups=[{id:`preview`,title:``,items:[{id:`home`,route:`/`,label:`Home`,icon:{name:`house`},visible:!0},{id:`library`,route:`/components`,label:`Library`,icon:{name:`layers`},visible:!0},{id:`settings`,route:`/appearance`,label:`Settings`,icon:{name:`settings-2`},visible:!0}]}];modalConfig=new $({header:{text:`Workspace access`,icon:{name:`users`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 22rem; max-inline-size: 100%;`}});confirmConfig=new $({header:{text:`Discard draft?`,icon:{name:`triangle-alert`,color:`text-danger`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 21rem; max-inline-size: 100%;`}});sideConfig=new $({header:{text:`Member details`,icon:{name:`user`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 19rem; max-inline-size: 100%;`}});sheetConfig=new $({header:{text:`Quick actions`,icon:{name:`ellipsis`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`--bx-drawer-min-height: 0; --bx-drawer-footer-background: transparent; inline-size: 100%;`}});recipe=W(()=>Xn[this.kind()]);kind=J$1.required();static ɵfac=function(n){return new(n||e)};static ɵcmp=Br$1({type:e,selectors:[[`app-component-preview`]],hostAttrs:[`aria-hidden`,`true`,`inert`,``],hostVars:3,hostBindings:function(n,l){n&2&&(ko(`data-preview-kind`,l.kind()),nr(`is-edge-preview`,l.edgeToEdge()))},inputs:{kind:[1,`kind`]},features:[sr([{provide:Vr,useValue:Un}])],decls:14,vars:1,consts:[[`inviteFooter`,``],[`confirmFooter`,``],[`reviewFooter`,``],[`customHeader`,``],[`doneFooter`,``],[`sheetFooter`,``],[`contextMenu`,``],[`dropdownMenu`,``],[`split`,``],[`resizePane`,``],[`virtualScroll`,``],[`collection`,``],[1,`preview-component`,3,`preview-centered`,`preview-calendar`,`preview-tooltip`,`bx-overlay-pos-top`],[1,`preview-component`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[3,`multiple`],[1,`preview-row`,`preview-row-center`],[`title`,`Project`,`subtitle`,`Updated today`,1,`preview-card`],[1,`preview-stack`],[1,`preview-row`,`preview-row-center`,`preview-indicator-row`],[1,`preview-chip-row`],[`size`,`full`,1,`preview-container`],[1,`preview-context`,3,`bxContextMenu`],[`title`,`Project details`,3,`expanded`,`headingLevel`],[1,`preview-list-surface`],[3,`width`,`height`,`fill`],[1,`preview-dropdown`],[`label`,`Reference`,`error`,`Enter at least three characters.`,3,`forId`],[1,`preview-upload`],[1,`preview-form-preview`],[1,`preview-grid`,3,`columns`,`gap`],[1,`preview-icon-halo`],[3,`width`,`height`],[`bxInfiniteScroll`,``,1,`preview-list`,3,`infiniteScrollDisabled`],[`bxLoadMore`,``,1,`preview-list`,3,`loadMoreHasMore`,`loadMoreRevision`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`loading`],[1,`preview-backdrop-frame`,3,`width`,`height`,`fill`],[1,`preview-popover-panel`],[`label`,`Amount`,`value`,`1,250.00`],[1,`preview-stack`,`preview-progress-preview`],[1,`preview-center-row`],[1,`preview-viewport`],[1,`preview-skeleton-preview`],[1,`preview-stack`,`preview-slider-preview`],[1,`preview-stack`,3,`gap`],[`mode`,`wizard`,`selectionMode`,`internal`,`readOnly`,`true`,3,`steps`,`linear`],[`label`,`Weight`,`value`,`12`],[`selectedValue`,`overview`,3,`dragSelection`],[`label`,`Notes`,`hint`,`Visible to teammates`,3,`forId`],[1,`preview-tooltip-stage`],[1,`preview-navigation`],[1,`preview-list`],[`title`,`Details`,3,`expanded`],[`title`,`Permissions`],[`title`,`Billing`],[`bx-button`,``,`type`,`button`,`variant`,`filled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`],[`bx-button`,``,`type`,`button`,`variant`,`mini-fab`,`aria-label`,`Add`],[`name`,`plus`,`size`,`20`],[`bxCardFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`label`,`Draft`,3,`checked`],[`label`,`In review`,3,`checked`],[`label`,`Published`,3,`indeterminate`],[1,`preview-indicator`],[3,`checked`],[3,`indeterminate`],[`label`,`Design`,3,`selected`],[`label`,`Engineering`,3,`removable`],[`label`,`Research`],[`label`,`Marketing`],[`title`,`Centered content`],[`label`,`Copy`,`icon`,`copy`],[`label`,`Paste`,`icon`,`clipboard`],[`label`,`Quote`,`icon`,`quote`],[1,`preview-item`],[3,`decorative`],[1,`preview-viewport`,`preview-bottom`],[`title`,`Filters`,`maxHeight`,`100%`,`panelStyle`,`--bx-drawer-footer-background: transparent; --bx-glass-min-opacity: 0.72;`,3,`embedded`,`open`,`modal`,`showBackdrop`,`animationDuration`],[`label`,`Active projects`,3,`checked`],[`bxDrawerFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`label`,`Duplicate`,`icon`,`copy`],[`label`,`Archive`,`icon`,`archive`,3,`danger`],[`bxInput`,``,`value`,`AB`,`aria-invalid`,`true`,3,`id`],[`name`,`cloud-upload`,`size`,`28`],[1,`preview-form-title`],[`label`,`Workspace`,`value`,`Blocks library`,`subscriptSizing`,`dynamic`],[`label`,`Owner email`,`placeholder`,`name@company.com`,`subscriptSizing`,`dynamic`],[1,`preview-row`,`preview-row-end`],[1,`preview-cell`],[`name`,`sparkles`,`size`,`40`,`color`,`accent`,`bgColor`,`auto`],[`size`,`full`,1,`preview-page-layout`,3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageTitle`,`Workspace`,3,`autoResolveTitlesFromNavigation`],[3,`columns`,`gap`],[1,`preview-list-row`],[`name`,`file-text`,`size`,`18`],[`name`,`save`,`size`,`20`],[`label`,`Duplicate`,`icon`,`copy`,`endIcon`,`chevron-right`],[`label`,`Share`,`icon`,`share-2`,`endIcon`,`chevron-right`],[`label`,`Archive`,`icon`,`archive`],[`label`,`Open view`,`icon`,`external-link`,3,`shortcut`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`label`,`Email address`,`value`,`alex@workspace.dev`,`subscriptSizing`,`dynamic`],[1,`preview-backdrop-content`],[3,`isOpen`,`isAnimated`],[1,`preview-banner-stage`],[3,`header`,`showCloseButton`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`direction`,`horizontal`,3,`gap`],[`name`,`share-2`,`size`,`18`],[`name`,`copy`,`size`,`18`],[`layout`,`right`,3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[3,`gap`],[`text`,`Workspace admin`,`color`,`accent`],[`layoutMode`,`push`,3,`open`,`width`,`autoFocus`,`restoreFocus`,`closeOnEscape`,`animationDuration`],[`bxSidePanelHeader`,``],[`text`,`Design system`,`color`,`accent`],[`bxPrefix`,``],[`label`,`Upload progress`,3,`value`],[`label`,`Import progress`,3,`value`],[`label`,`Frequency`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Frequency`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Weekly`,`name`,`preview-radio-group`,`value`,`weekly`],[`label`,`Monthly`,`name`,`preview-radio-group`,`value`,`monthly`],[1,`preview-split`],[1,`preview-resize-pane`],[`bxResizeHandle`,``,`resizeLabel`,`Resize file browser`,1,`preview-resize-handle`,3,`resizeTarget`,`resizeContainer`,`resizeValue`,`resizeMinSize`,`resizeMaxSize`,`resizeIdleDelay`,`resizeDisableShrink`],[1,`preview-split-content`],[`name`,`file-code`,`size`,`40`],[3,`config`,`groups`],[1,`preview-toast-stage`],[3,`core`,`data`],[1,`preview-row`],[`shape`,`circle`,`width`,`40px`,`height`,`40px`,3,`animated`],[3,`lines`,`animated`],[`bxSlider`,``,`type`,`range`,`min`,`0`,`max`,`100`,`aria-label`,`Volume`,3,`value`],[1,`preview-row`,`preview-row-between`,`preview-caption`],[`bxSuffix`,``],[`label`,`Overview`,`value`,`overview`],[`label`,`Activity`,`value`,`activity`],[`label`,`Settings`,`value`,`settings`],[`text`,`Skopje`,`leadingIcon`,`map-pin`,`trailingNumber`,`2`,`size`,`small`,3,`focusable`],[`text`,`Design`,`color`,`accent`,`size`,`small`,3,`focusable`],[`text`,`Archived`,`size`,`small`,3,`focusable`],[`bxInput`,``,`rows`,`2`,3,`id`],[3,`core`,`data`,`duration`,`progress`],[`label`,`Notifications`,3,`checked`],[`label`,`Weekly digest`,3,`checked`],[`text`,`Saves this project`,1,`bx-overlay-pos-top`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`bxTooltip`,`Saves this project`],[`bxTopNavBrand`,``],[`name`,`blocks`,`size`,`20`],[`bxTruncate`,``],[3,`items`,`trackBy`,`scrollContainer`,`config`],[3,`bxVirtualItem`],[`name`,`blocks`,`size`,`32`,`color`,`accent`,`bgColor`,`auto`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`color`,`danger`],[1,`preview-row`,`preview-row-between`],[`bx-button`,``,`type`,`button`],[1,`preview-custom-header`],[`name`,`folder-plus`,`size`,`24`]],template:function(n,l){if(n&1&&(dd(0,dt,2,10,`div`,12)(1,wi,56,1),ld(2,Ci,2,0,`ng-template`,null,0,zA)(4,hi,5,0,`ng-template`,null,1,zA)(6,Si,8,0,`ng-template`,null,2,zA)(8,Pi,7,0,`ng-template`,null,3,zA)(10,Mi,2,0,`ng-template`,null,4,zA)(12,Ei,2,0,`ng-template`,null,5,zA)),n&2){let s;ud((s=l.recipe())?0:1,s)}},dependencies:[B1,_e,Ja,Kt$1,ce,Tr,Ye,Wr,Ar,Pr,Lr,vi$1,Rr,Fr,aD,Bn,Vs,ml,Ji,qi,Fs,Ys,dl,al,ol,sl,ln,ll,jn,cl,Js,el,ul,Un$1,Gs,Zs,Hn,Xs,Zi,Ki,Qs,Hs,cn,js,Bs,An,Wi,Pt$1,ct$1,J,j,L,Z,ee$1,it$1,at$1,$n,oe,ee,ie],styles:[`
[_nghost-%COMP%] {
  display: grid;
  position: relative;
  place-items: center;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
}
[_nghost-%COMP%]     *, 
[_nghost-%COMP%]     *::before, 
[_nghost-%COMP%]     *::after {
  animation: none !important;
  transition: none !important;
}
.preview-component[_ngcontent-%COMP%], 
.preview-card[_ngcontent-%COMP%], 
.preview-container[_ngcontent-%COMP%], 
.preview-stack[_ngcontent-%COMP%], 
.preview-grid[_ngcontent-%COMP%], 
.preview-navigation[_ngcontent-%COMP%], 
.preview-context[_ngcontent-%COMP%], 
.preview-form-preview[_ngcontent-%COMP%], 
.preview-list-surface[_ngcontent-%COMP%], 
.preview-skeleton-preview[_ngcontent-%COMP%] {
  inline-size: min(100%, 18rem);
  min-inline-size: 0;
}
.preview-tooltip[_ngcontent-%COMP%] {
  inline-size: fit-content;
}
.preview-centered[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
}
.preview-calendar[_ngcontent-%COMP%] {
  inline-size: min(100%, 18rem);
  zoom: 0.72;
}
.preview-viewport[_ngcontent-%COMP%] {
  --%NS%bx-modal-side-height: 100%;
  display: block;
  position: relative;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: clip;
  isolation: isolate;
  contain: layout paint;
}
.preview-scaled[_ngcontent-%COMP%] {
  zoom: 0.7;
}
.preview-bottom[_ngcontent-%COMP%] {
  display: grid;
  align-items: end;
}
div.preview-stack[_ngcontent-%COMP%], 
.preview-form-preview[_ngcontent-%COMP%], 
.preview-skeleton-preview[_ngcontent-%COMP%], 
.preview-list-surface[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.preview-row[_ngcontent-%COMP%], 
.preview-chip-row[_ngcontent-%COMP%], 
.preview-center-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.preview-row-center[_ngcontent-%COMP%], 
.preview-center-row[_ngcontent-%COMP%], 
.preview-chip-row[_ngcontent-%COMP%] {
  justify-content: center;
}
.preview-row-between[_ngcontent-%COMP%] {
  justify-content: space-between;
}
.preview-row-end[_ngcontent-%COMP%] {
  justify-content: flex-end;
}
.preview-chip-row[_ngcontent-%COMP%] {
  flex-wrap: wrap;
  max-inline-size: 18rem;
}
.preview-indicator-row[_ngcontent-%COMP%] {
  gap: var(--%NS%bx-space-5, 1.25rem);
}
.preview-indicator[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.75rem;
}
.preview-dropdown[_ngcontent-%COMP%], 
.preview-tooltip-stage[_ngcontent-%COMP%], 
.preview-popover-panel[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.preview-dropdown[_ngcontent-%COMP%], 
.preview-tooltip-stage[_ngcontent-%COMP%] {
  align-items: center;
}
.preview-dropdown[_ngcontent-%COMP%]   bx-menu[_ngcontent-%COMP%] {
  inline-size: 12rem;
}
.preview-popover-panel[_ngcontent-%COMP%] {
  inline-size: min(100%, 16rem);
}
.preview-list[_ngcontent-%COMP%] {
  inline-size: min(100%, 18rem);
  max-block-size: 11rem;
  min-inline-size: 0;
  overflow: auto;
}
.preview-list-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-block-size: 2.75rem;
}
.preview-surface[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: var(--%NS%bx-space-2, 0.5rem);
  inline-size: min(100%, 16rem);
  padding: var(--%NS%bx-space-5, 1.25rem);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
.preview-grid[_ngcontent-%COMP%]   .preview-cell[_ngcontent-%COMP%] {
  text-align: center;
}
.preview-caption[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
}
.preview-progress-preview[_ngcontent-%COMP%] {
  gap: var(--%NS%bx-space-4, 1rem);
}
.preview-slider-preview[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  inline-size: 100%;
}
.preview-list-surface[_ngcontent-%COMP%]   bx-divider[_ngcontent-%COMP%] {
  --%NS%bx-divider-margin: 0;
}
.preview-form-title[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
  font-size: 1rem;
}
p[_ngcontent-%COMP%], 
h3[_ngcontent-%COMP%] {
  margin-block: 0 var(--%NS%bx-space-2, 0.5rem);
}
.preview-page-layout[_ngcontent-%COMP%] {
  --%NS%bx-page-title-size: 2rem;
  --%NS%bx-page-padding-inline: var(--%NS%bx-space-6, 1.5rem);
  --%NS%bx-page-padding-block: var(--%NS%bx-space-6, 1.5rem);
  --%NS%bx-page-gap: var(--%NS%bx-space-6, 1.5rem);
}
.preview-backdrop-content[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-8, 2rem);
}
.preview-backdrop-frame[_ngcontent-%COMP%] {
  --%NS%bx-modal-backdrop-blur: 2px;
}
bx-side-panel-layout.preview-viewport[_ngcontent-%COMP%] {
  display: flex;
}
.preview-toast-stage[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  inline-size: 100%;
  block-size: 100%;
}
.preview-banner-stage[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-8, 2rem);
}
.preview-custom-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.preview-split[_ngcontent-%COMP%] {
  display: flex;
  position: relative;
  inline-size: 100%;
  block-size: 100%;
}
.preview-resize-pane[_ngcontent-%COMP%], 
.preview-split-content[_ngcontent-%COMP%] {
  box-sizing: border-box;
  min-inline-size: 0;
  padding: var(--%NS%bx-space-6, 1.5rem);
}
.preview-resize-pane[_ngcontent-%COMP%] {
  flex: none;
  border-inline-end: var(--%NS%bx-border-width, 1px) solid var(--%NS%bx-border-default);
}
.preview-split-content[_ngcontent-%COMP%] {
  flex: 1;
}
.preview-resize-handle[_ngcontent-%COMP%] {
  outline: none;
}
.preview-resize-handle[_ngcontent-%COMP%]::before, 
.preview-resize-handle[_ngcontent-%COMP%]::after {
  transition-property:
    opacity,
    background-color,
    color;
  transition-duration: calc(var(--%NS%bx-resize-grip-duration, 150ms) * (1 - var(--%NS%bx-reduced-motion, 0)));
  transition-timing-function: ease;
  content: "";
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
}
.preview-resize-handle[_ngcontent-%COMP%]::before {
  background: var(--%NS%bx-resize-rail-color, var(--%NS%bx-resize-grip-background, var(--%NS%bx-bg-element)));
}
.preview-resize-handle[_ngcontent-%COMP%]::after {
  left: 50%;
  top: 50%;
  inline-size: var(--%NS%bx-space-2, 0.5rem);
  block-size: var(--%NS%bx-space-6, 1.5rem);
  box-sizing: border-box;
  transform: translate(-50%, -50%);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-resize-grip-border, var(--%NS%bx-border-default));
  color: var(--%NS%bx-resize-grip-color, var(--%NS%bx-text-secondary));
  background-color: var(--%NS%bx-resize-grip-background, var(--%NS%bx-bg-element));
  background-image:
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px),
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px),
    radial-gradient(
      circle,
      currentcolor 1px,
      transparent 1.25px);
  background-size: 3px 3px;
  background-position:
    center calc(50% - 4px),
    center,
    center calc(50% + 4px);
  background-repeat: no-repeat;
}
.preview-resize-handle[data-bx-resize-axis=horizontal][_ngcontent-%COMP%]::before {
  inset-block: var(--%NS%bx-space-2, 0.5rem);
  left: 50%;
  inline-size: var(--%NS%bx-space-1, 0.25rem);
  transform: translateX(-50%);
}
.preview-resize-handle[data-bx-resize-axis=vertical][_ngcontent-%COMP%]::before {
  inset-inline: var(--%NS%bx-space-2, 0.5rem);
  top: 50%;
  block-size: var(--%NS%bx-space-1, 0.25rem);
  transform: translateY(-50%);
}
.preview-resize-handle[data-bx-resize-axis=vertical][_ngcontent-%COMP%]::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.preview-resize-handle.bx-resize-visible[_ngcontent-%COMP%]::after, 
.preview-resize-handle[_ngcontent-%COMP%]:focus-visible::before, 
.preview-resize-handle[_ngcontent-%COMP%]:focus-visible::after {
  opacity: 1;
}
.preview-resize-handle[_ngcontent-%COMP%]:hover::before, 
.preview-resize-handle.bx-resizing[_ngcontent-%COMP%]::before {
  opacity: 1;
}
.preview-resize-handle[_ngcontent-%COMP%]:hover::after, 
.preview-resize-handle.bx-resizing[_ngcontent-%COMP%]::after {
  opacity: 0;
}
.preview-resize-handle[_ngcontent-%COMP%]:focus-visible::before {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: var(--%NS%bx-space-1, 0.25rem);
}
.preview-resize-handle.bx-resize-reduced-motion[_ngcontent-%COMP%]::before, 
.preview-resize-handle.bx-resize-reduced-motion[_ngcontent-%COMP%]::after {
  transition-duration: 0s;
}
@media (hover: none), (pointer: coarse), (forced-colors: active) {
  .preview-resize-handle[_ngcontent-%COMP%]::after {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .preview-resize-handle[_ngcontent-%COMP%]::before, 
   .preview-resize-handle[_ngcontent-%COMP%]::after {
    transition-duration: 0s;
  }
}
@media (forced-colors: active) {
  .preview-resize-handle[_ngcontent-%COMP%]::before {
    background: CanvasText;
  }
  .preview-resize-handle[_ngcontent-%COMP%]::after {
    forced-color-adjust: none;
    background-color: Canvas;
    border-color: CanvasText;
    color: CanvasText;
  }
  .preview-resize-handle[_ngcontent-%COMP%]:focus-visible::before {
    outline-color: Highlight;
  }
}
.preview-resize-handle[_ngcontent-%COMP%] {
  position: absolute;
  inset-block: 0;
  margin-inline-start: calc(var(--%NS%bx-space-6, 1.5rem) / -2 - var(--%NS%bx-border-width, 1px) / 2);
  inline-size: var(--%NS%bx-space-6, 1.5rem);
  block-size: 100%;
}
.preview-upload[_ngcontent-%COMP%] {
  display: grid;
  justify-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-4, 1rem);
  border: 1px dashed var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  background: var(--%NS%bx-bg-neutral);
  text-align: center;
}`]})};var Jn={"page-container":`layout`,container:`container`,stack:`stack`,grid:`grid`,divider:`divider`,icon:`icon`,surface:`surface`,tag:`tags`,chip:`chips`,skeleton:`skeleton`,"loading-spinner":`loading`,"loading-indicator":`loading-indicator`,"progress-bar":`progress`,alert:`alert`,card:`card`,collapsible:`disclosure`,accordion:`accordion`,stepper:`stepper`,tabs:`tabs`,tooltip:`tooltip`,"tooltip-directive":`tooltip-trigger`,truncate:`truncate`,"swipe-actions":`menu-item`,"menu-item":`menu-item`,menu:`menu`,dropdown:`dropdown`,"context-menu":`context-menu`,popover:`popover`,"resize-handle":`resize`,"side-panel":`panel`,"infinite-scroll":`list`,"virtual-collection":`virtual-list`,button:`button`,"button-loading":`loading-button`,"form-field":`field`,"native-control":`textarea`,"input-field":`input-field`,"date-picker":`date-picker`,"time-picker":`time`,"search-input":`search`,"checkbox-indicator":`checkbox-indicator`,checkbox:`checkbox`,radio:`radio`,"radio-group":`radio-group`,"slide-toggle":`toggle`,slider:`slider`,"range-slider":`range-slider`,"file-upload":`file-upload`,select:`select`,"multi-select":`multiselect`,autocomplete:`autocomplete`,"signal-forms":`form`,hint:`field-hint`,error:`error`,prefix:`prefix`,suffix:`suffix`,"load-more":`load-more`,breadcrumbs:`breadcrumbs`,"top-nav":`top-nav`,"side-nav":`side-nav`,"modal-backdrop":`modal-backdrop`,"modal-banner":`modal-banner`,"modal-header":`modal-header`,"modal-footer":`modal-footer`,"modal-core":`modal`,"modal-centered":`modal-centered`,"modal-side":`modal-side`,"modal-bottom-sheet":`modal-sheet`,"toast-core":`toast-core`,"simple-toast":`simple-toast`,"bottom-drawer":`drawer`,calendar:`calendar`};function Zn(e){return Jn[e.id]??`surface`}function et(e){return e.layout?[`/components/layout`,e.id]:[`/components`,e.id]}var ki=[`catalogScroll`];var Ti=[`results`];var zi=(e,t)=>t.title;var Oi=(e,t)=>t.id;function Ni(e,t){if(e&1){let n=wb();vo(0,`bx-multi-select`,17),DM(),vr(`ngModelChange`,function(s){ml$1(n);let f=Zo();return bl$1(f.updateCategories(s))}),Ko()}if(e&2){let n=Zo();wo(`clearable`,!0)(`showSelectAll`,!1)(`options`,n.categories())(`ngModel`,n.selectedCategories()),SM()}}function Di(e,t){if(e&1&&(vo(0,`article`,21)(1,`div`,22),pd(2,`app-component-preview`,23),Ko(),vo(3,`div`,24)(4,`h3`)(5,`a`,25),yA(6),Ko()(),vo(7,`p`),yA(8),Ko(),vo(9,`code`,26),yA(10),Ko()()()),e&2){let n=t.$implicit,l=Zo(2);nd(2),wo(`kind`,l.previewKind(n)),nd(3),wo(`routerLink`,l.componentRoute(n)),nd(),bk(n.title),nd(2),bk(n.description),nd(2),bk(n.selector)}}function Ii(e,t){if(e&1&&(vo(0,`div`,18)(1,`h2`),yA(2),Ko(),pd(3,`bx-divider`,19),Ko(),vo(4,`div`,20),gb(5,Di,11,5,`article`,21,Oi),Ko()),e&2){let n=t.$implicit;nd(2),bk(n.title),nd(),wo(`decorative`,!0),nd(),ko(`aria-label`,n.title),nd(),vb(n.entries)}}function Ri(e,t){e&1&&(vo(0,`bx-card`,14)(1,`h2`),yA(2,`No components found`),Ko(),vo(3,`p`),yA(4,`Try fewer words or clear the category filter to show the whole catalog.`),Ko()()),e&2&&wo(`surfaceEffects`,!1)}function Bi(e,t){if(e&1){let n=wb();vo(0,`div`,15)(1,`button`,27),vr(`click`,function(){ml$1(n);let s=Zo();return bl$1(s.renderMore())}),yA(2,`Load more components`),Ko()()}}var nt=class e$1{activatedRoute=b(st$1);routeData=PU(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});groupOrder=i.map(t=>t.section);batchSize=12;baseEntries=W(()=>e.filter(t=>(!this.layoutOnly()||t.layout)&&(!this.category()||t.group===this.category())));catalogScrollRef=Fz(`catalogScroll`);resultsRef=Fz(`results`);figmaLibraryUrl=n;componentRoute=et;previewKind=Zn;layoutOnly=W(()=>this.routeData().layout===!0);category=W(()=>{let t=this.routeData().category;return typeof t==`string`?t:void 0});categories=W(()=>{let t=new Set(this.baseEntries().map(n=>n.group));return this.groupOrder.filter(n=>t.has(n)).map(n=>({label:n,value:n}))});filtered=W(()=>{let t=this.query().toLowerCase().trim().split(/\s+/).filter(Boolean),n=this.selectedCategories();return this.baseEntries().filter(l=>(!n.length||n.includes(l.group))&&t.every(s=>`${l.title} ${l.group} ${l.description} ${l.selector} ${l.symbol}`.toLowerCase().includes(s))).toSorted((l,s)=>this.groupRank(l)-this.groupRank(s))});visibleEntries=W(()=>this.filtered().slice(0,this.renderedCount()));groups=W(()=>{let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;for(let l of this.filtered())t.set(l.group,(t.get(l.group)??0)+1);for(let l of this.visibleEntries()){let s=n.get(l.group)??[];s.push(l),n.set(l.group,s)}return[...n].map(([l,s])=>({title:l,entries:s,total:t.get(l)??s.length}))});hasMore=W(()=>this.visibleEntries().length<this.filtered().length);query=G(``);selectedCategories=G([]);renderedCount=wd({source:this.filtered,computation:()=>this.batchSize});updateSearch(t){this.query.set(t),this.resetScroll()}updateCategories(t){this.selectedCategories.set(t??[]),this.resetScroll()}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filtered().length))}groupRank(t){let n=this.groupOrder.indexOf(t.group);return n<0?this.groupOrder.length:n}resetScroll(){let t=this.catalogScrollRef()?.nativeElement,n=this.resultsRef()?.nativeElement;if(!t||!n)return;let l=t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-l;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||e$1)};static ɵcmp=Br$1({type:e$1,selectors:[[`app-component-index`]],viewQuery:function(n,l){n&1&&ok(l.catalogScrollRef,ki,5)(l.resultsRef,Ti,5),n&2&&Eb(2)},decls:31,vars:19,consts:[[`catalogRegion`,``],[`catalogScroll`,``],[`results`,``],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`sectionTitle`,`pageTitle`,`pageDescription`],[`routerLink`,`/utilities`],[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[1,`catalog-filters`],[`ariaLabel`,`Search components`,`placeholder`,`Search names, purposes, or selectors…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`clearable`,`showSelectAll`,`options`,`ngModel`],[1,`catalog-summary`],[`role`,`status`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,1,`catalog-results`,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[1,`empty-results`,3,`surfaceEffects`],[1,`catalog-more`],[3,`container`,`boundary`],[`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`ngModel`],[1,`catalog-category-heading`],[3,`decorative`],[1,`catalog-grid`],[`bxSurface`,``,1,`component-card`],[`bxSurface`,``,`aria-hidden`,`true`,`inert`,``,1,`component-preview`],[3,`kind`],[1,`component-body`],[1,`component-link`,3,`routerLink`],[1,`component-selector`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(n,l){if(n&1&&(vo(0,`div`,3,0)(2,`div`,4,1)(4,`bx-page-container`)(5,`bx-page-header`,5)(6,`p`),yA(7,` For viewport signals, device detection, scroll locking and shared helpers, explore the `),vo(8,`a`,6),yA(9,`Utilities playground`),Ko(),yA(10,`. `),Ko(),vo(11,`p`),yA(12,` Designing a screen? `),vo(13,`a`,7),yA(14,`Open the Blocks Figma library`),Ko(),yA(15,` for components, tokens and responsive examples. `),Ko()(),vo(16,`div`,8)(17,`bx-search-input`,9),DM(),vr(`ngModelChange`,function(f){return l.updateSearch(f??``)}),Ko(),dd(18,Ni,1,4,`bx-multi-select`,10),Ko(),vo(19,`div`,11)(20,`p`,12),yA(21),Ko(),vo(22,`p`),yA(23),Ko()(),vo(24,`div`,13,2),vr(`scrollEnd`,function(){return l.renderMore()}),gb(26,Ii,7,3,null,null,zi,!1,Ri,5,1,`bx-card`,14),dd(29,Bi,3,0,`div`,15),Ko()()(),pd(30,`app-scroll-to-top`,16),Ko()),n&2){let s=KT(3),f=KT(25);nd(5),wo(`sectionTitle`,l.layoutOnly()?`Primitives`:l.category()?`Components`:`Blocks reference`)(`pageTitle`,l.layoutOnly()?`Layout`:l.category()??`Components`)(`pageDescription`,l.layoutOnly()?`Compose consistent pages with containers, sections, responsive stacks, grids, and dividers.`:`Explore the controls, surfaces and interactions that make up Blocks. Every example follows your active theme and global appearance configuration.`),nd(8),wo(`href`,l.figmaLibraryUrl,H0),nd(4),wo(`ngModel`,l.query()),SM(),nd(),ud(l.categories().length>1?18:-1),nd(3),hk(`Showing `,l.visibleEntries().length,` of `,l.filtered().length,` components and directives`),nd(2),hk(``,l.groups().length,` `,l.groups().length===1?`category`:`categories`),nd(),wo(`infiniteScrollContainer`,s)(`infiniteScrollDisabled`,!l.hasMore())(`infiniteScrollRevision`,l.visibleEntries())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),nd(2),vb(l.groups()),nd(3),ud(l.hasMore()?29:-1),nd(),wo(`container`,s)(`boundary`,f)}},dependencies:[al,ln,$i,oD,jK,RK,DN,nn,Br,_e,Gs,Xs,dl,F,ae],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  min-block-size: 0;
  block-size: 100%;
}
.catalog-region[_ngcontent-%COMP%], 
.catalog-scroll[_ngcontent-%COMP%] {
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
}
.catalog-region[_ngcontent-%COMP%] {
  position: relative;
  outline: none;
}
.catalog-scroll[_ngcontent-%COMP%] {
  overflow: auto;
  overflow-anchor: none;
  overscroll-behavior: contain;
  outline: none;
}
.catalog-filters[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--%NS%bx-space-3, 0.75rem);
  align-items: end;
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.catalog-filters[_ngcontent-%COMP%]   bx-search-input[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.catalog-summary[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-4, 1rem);
  margin-block: var(--%NS%bx-space-4, 1rem);
}
.catalog-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.catalog-results[_ngcontent-%COMP%] {
  outline: none;
}
.catalog-category-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
  margin-block: var(--%NS%bx-space-6, 1.5rem) var(--%NS%bx-space-3, 0.75rem);
}
.catalog-category-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  min-inline-size: 0;
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 1.125rem;
  overflow-wrap: anywhere;
}
.catalog-category-heading[_ngcontent-%COMP%]   bx-divider[_ngcontent-%COMP%] {
  --%NS%bx-divider-margin: 0;
  flex: 1 1 0;
}
.catalog-heading-count[_ngcontent-%COMP%] {
  flex: none;
  padding-inline: var(--%NS%bx-space-2, 0.5rem);
  border: 1px solid var(--%NS%bx-border-subtle);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  line-height: 1.6;
}
.catalog-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16.5rem), 1fr));
  gap: var(--%NS%bx-space-4, 1rem);
  margin-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.component-card[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow: hidden;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  color: inherit;
  text-decoration: none;
}
.component-card[_ngcontent-%COMP%]:hover {
  border-color: var(--%NS%bx-border-strong);
}
.component-card[_ngcontent-%COMP%]:focus-within {
  outline: 2px solid var(--%NS%bx-border-brand);
  outline-offset: 3px;
}
.component-preview[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  place-items: center;
  block-size: 15rem;
  padding: var(--%NS%bx-space-4, 1rem);
  overflow: hidden;
  border-block-end: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem) var(--%NS%bx-rounded-lg, 0.75rem) 0 0;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
}
.component-preview[_ngcontent-%COMP%]:has(app-component-preview.is-edge-preview) {
  padding: 0;
}
.component-body[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
  padding: var(--%NS%bx-space-4, 1rem);
}
.component-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 0.9375rem;
  line-height: 1.4;
}
.component-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  flex: 1;
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.8125rem;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.component-selector[_ngcontent-%COMP%] {
  align-self: flex-start;
  max-inline-size: 100%;
  padding: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-2, 0.5rem);
  overflow: hidden;
  border: 1px solid var(--%NS%bx-border-subtle);
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: var(--%NS%bx-bg-surface-alt);
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.catalog-more[_ngcontent-%COMP%] {
  padding-block: var(--%NS%bx-space-4, 1rem) var(--%NS%bx-space-8, 2rem);
}
.empty-results[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-6, 1.5rem);
  text-align: center;
}
.empty-results[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-3, 0.75rem);
  font-size: 1.125rem;
}
.empty-results[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
}
@media (prefers-reduced-motion: no-preference) {
  .component-card[_ngcontent-%COMP%] {
    transition:
      border-color 160ms ease,
      transform 160ms ease,
      box-shadow 160ms ease;
  }
  .component-card[_ngcontent-%COMP%]:hover {
    transform: translateY(-2px);
    box-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
  }
}
@media (min-width: 640px) {
  .catalog-filters[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 20rem);
  }
}
.component-link[_ngcontent-%COMP%] {
  color: inherit;
  text-decoration: none;
}
.component-link[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  z-index: 1;
  inset: 0;
}
.component-link[_ngcontent-%COMP%]:focus-visible {
  outline: none;
}`]})};export{nt as ComponentIndex};