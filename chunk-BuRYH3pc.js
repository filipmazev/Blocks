import{t as S}from"./chunk-DQ57v1lq.js";import{t as n}from"./chunk-BDrlE4OR.js";import{t as F}from"./chunk-rGf4C4D8.js";import{A as ut$1,E as li$1,h as i,j as vt$1,k as ui$1,m as e,w as Qn$1}from"./main-MEEFEWGM.js";import{A as ls,C as ge,D as hn,F as pt$1,J as xs,K as wr,L as ri$1,M as ms,P as nt$1,R as rs,S as es,U as us,V as ss,f as Ri$1,g as at$1,k as ln,l as Ne,n as Cs,r as Ei$1,s as Li,t as Ai,v as bs,w as gn}from"./chunk-D2L1ZTWt.js";import{c as ee,f as z,i as L,l as ne$1,r as J$1,s as Z}from"./chunk-BWddZ0rk.js";import{C as Zn$1,D as ar,E as al,F as ft$1,I as gl,J as mt$1,K as ml,M as er,N as fl,Q as ol,R as hl,S as Ys,T as _l,V as ir,W as ll,X as nr,Y as nl,at as sr,b as Xs,ct as vl,d as Ks,dt as yl,ft as zt$1,it as sl,j as el,k as dl,l as Ji,lt as vn,m as Qi,n as At$1,o as Gn,r as Cl,s as Gs,tt as rl,ut as xl,v as Wn,w as Zs,x as Yn,z as hn$1}from"./chunk-DZJgBHVi.js";import{Ca as oi$1,Ci as he,Cr as b,Et as Kt$1,Fn as WK,Go as yh,H as Fo,Hn as Wy,Hr as e$,Ii as jn,Jn as Xm,Ka as rb,Ki as le,Lr as dd,Mt as Lo,N as EK,Na as qM,Ni as ik,No as xD,Or as br,Pa as qN,Pn as W,Po as xK,Qt as P1,R as F$1,Ra as r1,Sa as oe,Ti as hr,U as Fr,Uo as ye,Xa as rl$1,Y as Gl,Yn as Xt$1,Yr as ed,Zo as zs,ao as sd,b as Bk,ba as ob,cn as Ql,d as A0,eo as sA,fo as tR,go as u1,gt as Jl,io as sb,ka as pr,la as nd,ln as Qm,nr as Z1,po as td,qn as Xl,ra as mo,si as ft$2,so as sk,st as Hy,ti as fd,tt as HM,un as Qt$1,wa as ol$1,wi as ho,wr as bD,x as Br,xa as od,za as r4}from"./chunk-CYvHp0iB.js";var tt=[`*`];var J=class e{nativeElement=b(ye).nativeElement;destroyRef=b(he);availableWidth=W(0);availableHeight=W(0);scale=F$1(()=>Math.min(1,this.availableWidth()/this.width(),this.availableHeight()/this.height()));viewportWidth=F$1(()=>this.fill()&&this.scale()>0?this.availableWidth()/this.scale():this.width());viewportHeight=F$1(()=>this.fill()&&this.scale()>0?this.availableHeight()/this.scale():this.height());fill=oe(!1);width=oe(480);height=oe(320);constructor(){Kt$1(()=>{let t=()=>{this.availableWidth.set(this.nativeElement.clientWidth),this.availableHeight.set(this.nativeElement.clientHeight)},n=new ResizeObserver(t);n.observe(this.nativeElement),t(),this.destroyRef.onDestroy(()=>n.disconnect())})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Lo({type:e,selectors:[[`app-preview-frame`]],inputs:{fill:[1,`fill`],width:[1,`width`],height:[1,`height`]},ngContentSelectors:tt,decls:2,vars:6,consts:[[1,`preview-frame-viewport`]],template:function(n,l){n&1&&(nd(),td(0,`div`,0),sd(1),od()),n&2&&jn(`inline-size`,l.viewportWidth(),`px`)(`block-size`,l.viewportHeight(),`px`)(`transform`,`translate(-50%, -50%) scale(`+l.scale()+`)`)},styles:[`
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
}`]})};var it=[`source`];var ne=class e{nativeElement=b(ye).nativeElement;destroyRef=b(he);themingService=b(oi$1);source=r4.required(`source`);lightingTarget=W(void 0);scene;constructor(){Bk(()=>{this.themingService.activeTheme(),this.themingService.palette(),this.themingService.appearance(),this.scene?.refresh()}),Kt$1(()=>{let t=this.nativeElement.closest(`article`)??this.nativeElement;this.lightingTarget.set(t);let n=yh(this.nativeElement);this.scene=n;let l=()=>{let f=this.source().nativeElement.getBoundingClientRect(),M=t.getBoundingClientRect();n.update({lights:[{element:t,offsetX:M.width?(f.left+f.width/2-M.left)/M.width:.8,offsetY:M.height?(f.top+f.height/2-M.top)/M.height:.2,color:`var(--bx-accent)`,intensity:1.4,radius:320,z:100}]})},s=new ResizeObserver(l);s.observe(this.nativeElement),l(),this.destroyRef.onDestroy(()=>{s.disconnect(),n.destroy()})})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Lo({type:e,selectors:[[`app-surface-preview`]],viewQuery:function(n,l){n&1&&Wy(l.source,it,5),n&2&&rb()},decls:6,vars:3,consts:[[`source`,``],[1,`surface-copy`],[1,`surface-light`],[`name`,`sun`,`size`,`20`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`surface-pane`,3,`bxSurfaceLocalRefraction`,`bxSurfaceLightingTarget`,`bxSurfaceInteractive`]],template:function(n,l){n&1&&(pr(0,`strong`,1),P1(1,`Glass.`),Fr(),pr(2,`span`,2,0),ed(4,`bx-icon`,3),Fr(),ed(5,`div`,4)),n&2&&(Gl(5),hr(`bxSurfaceLocalRefraction`,!0)(`bxSurfaceLightingTarget`,l.lightingTarget())(`bxSurfaceInteractive`,!1))},dependencies:[bD,xD],styles:[`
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
}`]})};function Qn(){return new pt$1({data:{title:`Saved`,message:`Your changes are ready.`,type:`success`,icon:{name:`circle-check`}},animate:!1,durationInMs:0,swipeToDismiss:!1,showProgressBar:!1,showCloseButton:!0})}var ot=[`content`];var te=class e{environmentInjector=b(ft$2);injector=b(le);toastRef=b(pt$1);content=r4.required(`content`,{read:mo});core=oe(!1);data=oe();duration=oe(0);progress=oe(!1);progressColor=oe(`text-info`);constructor(){Kt$1(()=>{this.toastRef.patch({data:this.data(),durationInMs:this.duration(),showProgressBar:this.progress(),progressBarColor:this.progressColor()}),this.toastRef.pause();let t=this.content();if(!this.core()){t.createComponent(nt$1);return}let n=fd(nt$1,{environmentInjector:this.environmentInjector,elementInjector:this.injector}),l=t.createComponent(ri$1);l.instance.componentRef=n,l.instance.isVisible.set(!0)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Lo({type:e,selectors:[[`app-toast-preview`]],viewQuery:function(n,l){n&1&&Wy(l.content,ot,5,mo),n&2&&rb()},inputs:{core:[1,`core`],data:[1,`data`],duration:[1,`duration`],progress:[1,`progress`],progressColor:[1,`progressColor`]},features:[Qt$1([{provide:pt$1,useFactory:Qn}])],decls:2,vars:0,consts:[[`content`,``]],template:function(n,l){n&1&&Hy(0,null,0)},styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 24rem;
  max-inline-size: 100%;
  min-inline-size: 0;
}
[_nghost-%COMP%]     bx-toast-core .toast-animator {
  margin-block: 0;
}`]})};var Un={isReducedMotion:W(!0).asReadonly()};function m(e,t={}){return{component:e,inputs:t}}var Xn={alert:m(el,{tone:`success`,title:`Saved`,message:`Your changes are ready.`,emissive:!0}),autocomplete:m(ms,{label:`City`,value:`Berlin`,subscriptSizing:`dynamic`,options:[{value:`Berlin`},{value:`Bern`},{value:`Bergen`}]}),breadcrumbs:m(Qn$1,{items:[{label:`Home`,route:`/`},{label:`Components`,route:`/components`},{label:`Button`,route:`/components/button`}]}),calendar:m(_l,{viewDate:`2026-02-01`,value:`2026-02-21`,locale:`en-GB`,fixedWeeks:!1,showToday:!1,showTodayButton:!1}),"date-picker":m(xs,{label:`Due date`,value:`2026-04-21`,locale:`en-GB`,subscriptSizing:`dynamic`}),field:m(gn,{label:`Project name`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),"field-hint":m(gn,{label:`Reference`,value:`PR-1042`,hint:`Your public reference`,hintEnd:`Optional`}),"input-field":m(gn,{label:`Project name`,floatLabel:`always`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),loading:m(zt$1,{size:40,decorative:!0}),"loading-indicator":m(ar,{label:`Fetching results…`}),multiselect:m(us,{label:`Teams`,subscriptSizing:`dynamic`,value:[`design`,`forms`],options:[{label:`Design`,value:`design`},{label:`Forms`,value:`forms`},{label:`Icons`,value:`icons`}]}),"range-slider":m(bs,{value:[20,80],min:0,max:100,discrete:!0}),search:m(hn,{ariaLabel:`Search components`,placeholder:`Search components`,subscriptSizing:`dynamic`}),select:m(Ei$1,{label:`Color`,value:`accent`,subscriptSizing:`dynamic`,options:[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Success`,value:`success`}]}),time:m(Cs,{label:`Meeting time`,value:`10:45`,hourCycle:24,subscriptSizing:`dynamic`}),tooltip:m(Ji,{text:`Saves this project`})};var at=()=>[1,2,3,4,5,6];var rt=()=>[`mod`,`shift`,`v`];var lt=()=>({name:`info`});var pt=e=>({text:`Project information`,icon:e});var ct=()=>({layout:`list`,estimatedRowHeight:44,overscan:100});function st(e,t){e&1&&zs(0)}function dt(e,t){if(e&1&&(pr(0,`div`,13),Xl(1,st,1,0,`ng-container`,14),Fr()),e&2){let n=t,l=Br();Xt$1(`preview-centered`,l.kind()===`loading`)(`preview-calendar`,l.kind()===`calendar`)(`preview-tooltip`,l.kind()===`tooltip`)(`bx-overlay-pos-top`,l.kind()===`tooltip`),Gl(),hr(`ngComponentOutlet`,n.component)(`ngComponentOutletInputs`,n.inputs)}}function mt(e,t){e&1&&(pr(0,`bx-accordion`,15)(1,`bx-accordion-item`,50)(2,`p`),P1(3,`Project settings and shared preferences.`),Fr()(),ed(4,`bx-accordion-item`,51)(5,`bx-accordion-item`,52),Fr()),e&2&&(hr(`multiple`,!0),Gl(),hr(`expanded`,!0))}function ut(e,t){e&1&&(pr(0,`div`,16)(1,`button`,53),P1(2,`Save`),Fr(),pr(3,`button`,54),P1(4,`Cancel`),Fr(),pr(5,`button`,55),ed(6,`bx-icon`,56),Fr()())}function vt(e,t){e&1&&(pr(0,`bx-card`,17)(1,`p`),P1(2,`Shared components for your next workspace.`),Fr(),pr(3,`div`,57)(4,`button`,58),P1(5,`Open`),Fr()()())}function gt(e,t){e&1&&(pr(0,`div`,18),ed(1,`bx-checkbox`,59)(2,`bx-checkbox`,60)(3,`bx-checkbox`,61),Fr()),e&2&&(Gl(),hr(`checked`,!0),Gl(),hr(`checked`,!0),Gl(),hr(`indeterminate`,!0))}function bt(e,t){e&1&&(pr(0,`div`,19)(1,`span`,62),ed(2,`bx-checkbox-indicator`,63),pr(3,`span`),P1(4,`On`),Fr()(),pr(5,`span`,62),ed(6,`bx-checkbox-indicator`,64),pr(7,`span`),P1(8,`Some`),Fr()(),pr(9,`span`,62),ed(10,`bx-checkbox-indicator`,63),pr(11,`span`),P1(12,`Off`),Fr()()()),e&2&&(Gl(2),hr(`checked`,!0),Gl(4),hr(`indeterminate`,!0),Gl(4),hr(`checked`,!1))}function ft(e,t){e&1&&(pr(0,`div`,20),ed(1,`bx-chip`,65)(2,`bx-chip`,66)(3,`bx-chip`,67)(4,`bx-chip`,68),Fr()),e&2&&(Gl(),hr(`selected`,!0),Gl(),hr(`removable`,!0))}function xt(e,t){e&1&&(pr(0,`bx-container`,21)(1,`bx-card`,69)(2,`p`),P1(3,`Responsive page gutters.`),Fr()()())}function yt(e,t){e&1&&(pr(0,`bx-menu`),ed(1,`bx-menu-item`,70)(2,`bx-menu-item`,71),Fr())}function _t(e,t){if(e&1&&(pr(0,`div`,22)(1,`bx-menu`),ed(2,`bx-menu-item`,70)(3,`bx-menu-item`,71)(4,`bx-menu-item`,72),Fr(),Xl(5,yt,3,0,`ng-template`,null,6,sA),Fr()),e&2){let n=u1(6);hr(`bxContextMenu`,n)}}function wt(e,t){e&1&&(pr(0,`bx-collapsible`,23)(1,`p`),P1(2,`Shared components for your workspace.`),Fr()()),e&2&&hr(`expanded`,!0)(`headingLevel`,3)}function Ct(e,t){e&1&&(pr(0,`div`,24)(1,`span`,73),P1(2,`Contact 1`),Fr(),ed(3,`bx-divider`,74),pr(4,`span`,73),P1(5,`Contact 2`),Fr(),ed(6,`bx-divider`,74),pr(7,`span`,73),P1(8,`Contact 3`),Fr()()),e&2&&(Gl(3),hr(`decorative`,!0),Gl(3),hr(`decorative`,!0))}function ht(e,t){e&1&&(pr(0,`app-preview-frame`,25)(1,`div`,75)(2,`bx-bottom-drawer`,76),ed(3,`bx-checkbox`,77),pr(4,`div`,78)(5,`button`,58),P1(6,`Reset`),Fr(),pr(7,`button`,53),P1(8,`Apply`),Fr()()()()()),e&2&&(hr(`width`,480)(`height`,320)(`fill`,!0),Gl(2),hr(`embedded`,!0)(`open`,!0)(`modal`,!1)(`showBackdrop`,!1)(`animationDuration`,0),Gl(),hr(`checked`,!0))}function St(e,t){e&1&&(pr(0,`bx-menu`),ed(1,`bx-menu-item`,81)(2,`bx-menu-item`,82),Fr()),e&2&&(Gl(2),hr(`danger`,!0))}function Pt(e,t){if(e&1&&(pr(0,`div`,26)(1,`button`,79),P1(2,`Actions`),ed(3,`bx-icon`,80),Fr(),pr(4,`bx-menu`),ed(5,`bx-menu-item`,81)(6,`bx-menu-item`,82),Fr(),Xl(7,St,3,1,`ng-template`,null,7,sA),Fr()),e&2){let n=u1(8);Gl(),hr(`bxDropdown`,n),Gl(5),hr(`danger`,!0)}}function Mt(e,t){if(e&1&&(pr(0,`bx-form-field`,27),ed(1,`input`,83),Fr()),e&2){let n=Br(2);hr(`forId`,n.previewId+`-error`),Gl(),hr(`id`,n.previewId+`-error`)}}function Et(e,t){e&1&&(pr(0,`div`,28),ed(1,`bx-icon`,84),pr(2,`strong`),P1(3,`Drag files here`),Fr(),pr(4,`button`,58),P1(5,`Browse files`),Fr()())}function kt(e,t){e&1&&(pr(0,`div`,29)(1,`strong`,85),P1(2,`Create workspace`),Fr(),ed(3,`bx-input-field`,86)(4,`bx-input-field`,87),pr(5,`div`,88)(6,`button`,54),P1(7,`Cancel`),Fr(),pr(8,`button`,53),P1(9,`Create`),Fr()()())}function Tt(e,t){if(e&1&&(pr(0,`bx-card`,89),P1(1),Fr()),e&2){let n=t.$implicit;Gl(),sk(n)}}function zt(e,t){e&1&&(pr(0,`bx-grid`,30),Xm(1,Tt,2,1,`bx-card`,89,r1),Fr()),e&2&&(hr(`columns`,3)(`gap`,2),Gl(),Qm(Z1(2,at)))}function Ot(e,t){e&1&&(pr(0,`div`,31),ed(1,`bx-icon`,90),Fr())}function Nt(e,t){e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-page-container`,91),ed(2,`bx-page-header`,92),pr(3,`bx-page-content`)(4,`bx-grid`,93)(5,`bx-card`),P1(6,`Design`),Fr(),pr(7,`bx-card`),P1(8,`Engineering`),Fr()()(),pr(9,`bx-page-footer`),P1(10,`Updated today`),Fr()()()),e&2&&(hr(`width`,520)(`height`,320),Gl(),hr(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),Gl(),hr(`autoResolveTitlesFromNavigation`,!1),Gl(2),hr(`columns`,2)(`gap`,2))}function Dt(e,t){if(e&1&&(pr(0,`div`,94),ed(1,`bx-icon`,95),pr(2,`span`),P1(3),Fr()()),e&2){let n=t.$implicit;Gl(3),sk(n)}}function It(e,t){if(e&1&&(pr(0,`div`,33),Xm(1,Dt,4,1,`div`,94,r1),Fr()),e&2){let n=Br(2);hr(`infiniteScrollDisabled`,!0),Gl(),Qm(n.sampleRows)}}function Rt(e,t){if(e&1&&(pr(0,`div`,94),ed(1,`bx-icon`,95),pr(2,`span`),P1(3),Fr()()),e&2){let n=t.$implicit;Gl(3),sk(n)}}function Bt(e,t){if(e&1&&(pr(0,`div`,34),Xm(1,Rt,4,1,`div`,94,r1),Fr()),e&2){let n=Br(2);hr(`loadMoreHasMore`,!0)(`loadMoreRevision`,n.sampleRows),Gl(),Qm(n.sampleRows.slice(0,2))}}function Ft(e,t){e&1&&(pr(0,`button`,35),ed(1,`bx-icon`,96),P1(2,`Save changes`),Fr()),e&2&&hr(`loading`,!0)}function At(e,t){e&1&&(pr(0,`bx-menu`),ed(1,`bx-menu-item`,97)(2,`bx-menu-item`,98)(3,`bx-menu-item`,99),Fr())}function Lt(e,t){e&1&&(pr(0,`bx-menu`),ed(1,`bx-menu-item`,100),Fr()),e&2&&(Gl(),hr(`shortcut`,Z1(1,rt)))}function Wt(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101),ed(2,`bx-input-field`,102),Fr()()),e&2){let n=Br(2),l=u1(3);hr(`width`,480)(`height`,320),Gl(),hr(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function jt(e,t){e&1&&(pr(0,`app-preview-frame`,36)(1,`div`,103)(2,`h3`),P1(3,`Workspace`),Fr(),pr(4,`p`),P1(5,`Project overview`),Fr(),pr(6,`bx-grid`,93)(7,`bx-card`),P1(8,`Design`),Fr(),pr(9,`bx-card`),P1(10,`Engineering`),Fr()()(),ed(11,`bx-modal-backdrop`,104),Fr()),e&2&&(hr(`width`,480)(`height`,320)(`fill`,!0),Gl(6),hr(`columns`,2)(`gap`,3),Gl(5),hr(`isOpen`,!0)(`isAnimated`,!1))}function Ht(e,t){e&1&&(pr(0,`app-preview-frame`,32)(1,`div`,105),ed(2,`bx-modal-banner`,106),Fr()()),e&2&&(hr(`width`,480)(`height`,220),Gl(2),hr(`header`,sb(5,pt,Z1(4,lt)))(`showCloseButton`,!0))}function Vt(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`p`),P1(3,`This draft has unsaved changes.`),Fr()()()),e&2){let n=Br(2),l=u1(5);hr(`width`,480)(`height`,320),Gl(),hr(`config`,n.confirmConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function Gt(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`h3`),P1(3,`Review changes`),Fr(),pr(4,`p`),P1(5,`Your workspace settings are ready.`),Fr()()()),e&2){let n=Br(2),l=u1(7);hr(`width`,480)(`height`,240),Gl(),hr(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!1)}}function Kt(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`p`),P1(3,`Choose who can access this workspace.`),Fr()()()),e&2){let n=Br(2),l=u1(9);hr(`width`,480)(`height`,260),Gl(),hr(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,l)(`footerTemplate`,null)(`hasBanner`,!1)}}function $t(e,t){if(e&1&&(pr(0,`app-preview-frame`,25)(1,`bx-modal-bottom-sheet`,107)(2,`bx-stack`,108)(3,`button`,58),ed(4,`bx-icon`,109),P1(5,`Share`),Fr(),pr(6,`button`,58),ed(7,`bx-icon`,110),P1(8,`Copy link`),Fr()()()()),e&2){let n=Br(2),l=u1(13);hr(`width`,480)(`height`,320)(`fill`,!0),Gl(),hr(`config`,n.sheetConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),Gl(),hr(`gap`,3)}}function qt(e,t){if(e&1&&(pr(0,`app-preview-frame`,25)(1,`bx-modal-side`,111)(2,`bx-stack`,112)(3,`strong`),P1(4,`Alex Morgan`),Fr(),ed(5,`bx-tag`,113),pr(6,`p`),P1(7,`Manage this member's access and permissions.`),Fr()()()()),e&2){let n=Br(2),l=u1(11);hr(`width`,480)(`height`,320)(`fill`,!0),Gl(),hr(`config`,n.sideConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),Gl(),hr(`gap`,4)}}function Yt(e,t){e&1&&(pr(0,`app-preview-frame`,25)(1,`bx-side-panel-layout`,41)(2,`bx-side-panel`,114)(3,`h3`,115),P1(4,`Inspector`),Fr(),pr(5,`bx-stack`,112)(6,`p`),P1(7,`Selected project`),Fr(),ed(8,`bx-tag`,116),pr(9,`p`),P1(10,`Workspace settings and details.`),Fr()()(),pr(11,`div`,103),P1(12,`Workspace`),Fr()()()),e&2&&(hr(`width`,480)(`height`,320)(`fill`,!0),Gl(2),hr(`open`,!0)(`width`,300)(`autoFocus`,!1)(`restoreFocus`,!1)(`closeOnEscape`,!1)(`animationDuration`,0),Gl(3),hr(`gap`,4))}function Qt(e,t){e&1&&(pr(0,`bx-popover`,37)(1,`strong`),P1(2,`Project information`),Fr(),pr(3,`p`),P1(4,`Project information and preferences.`),Fr(),pr(5,`div`,88)(6,`button`,58),P1(7,`Open`),Fr()()())}function Ut(e,t){e&1&&(pr(0,`bx-input-field`,38)(1,`span`,117),P1(2,`$`),Fr()())}function Xt(e,t){e&1&&(pr(0,`div`,39),ed(1,`bx-progress-bar`,118)(2,`bx-progress-bar`,119),Fr()),e&2&&(Gl(),hr(`value`,64),Gl(),hr(`value`,32))}function Jt(e,t){e&1&&(pr(0,`div`,40)(1,`bx-radio-group`,120),ed(2,`bx-radio`,121),Fr()())}function Zt(e,t){e&1&&(pr(0,`div`,40)(1,`bx-radio-group`,122),ed(2,`bx-radio`,123)(3,`bx-radio`,124)(4,`bx-radio`,125),Fr()())}function ei(e,t){if(e&1&&(pr(0,`app-preview-frame`,25)(1,`div`,126,8)(3,`section`,127,9)(5,`h3`),P1(6,`Files`),Fr(),pr(7,`p`),P1(8,`Components`),Fr(),pr(9,`p`),P1(10,`Styles`),Fr(),pr(11,`p`),P1(12,`Assets`),Fr()(),ed(13,`div`,128),pr(14,`section`,129)(15,`h3`),P1(16,`Preview`),Fr(),ed(17,`bx-icon`,130),pr(18,`p`),P1(19,`Shared workspace`),Fr()()()()),e&2){let n=u1(2),l=u1(4),s=Br(2);hr(`width`,480)(`height`,320)(`fill`,!0),Gl(3),jn(`inline-size`,s.resizePreviewWidth,`px`),Gl(10),jn(`inset-inline-start`,s.resizePreviewWidth,`px`),hr(`resizeTarget`,l)(`resizeContainer`,n)(`resizeValue`,s.resizePreviewWidth)(`resizeMinSize`,120)(`resizeMaxSize`,320)(`resizeIdleDelay`,0)(`resizeDisableShrink`,!1)}}function ni(e,t){if(e&1&&(pr(0,`div`,41),ed(1,`bx-side-nav`,131),Fr()),e&2){let n=Br(2);Gl(),hr(`config`,n.sideNavConfig)(`groups`,n.navigationGroups)}}function ti(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`div`,132),ed(2,`app-toast-preview`,133),Fr()()),e&2){let n=Br(2);hr(`width`,440)(`height`,220),Gl(2),hr(`core`,!0)(`data`,n.savedToast)}}function ii(e,t){e&1&&(pr(0,`div`,42)(1,`div`,134),ed(2,`bx-skeleton`,135),Fr(),ed(3,`bx-skeleton`,136),Fr()),e&2&&(Gl(2),hr(`animated`,!1),Gl(),hr(`lines`,3)(`animated`,!1))}function oi(e,t){e&1&&(pr(0,`div`,43),ed(1,`input`,137),pr(2,`span`,138)(3,`span`),P1(4,`Volume`),Fr(),pr(5,`span`),P1(6,`64%`),Fr()()()),e&2&&(Gl(),hr(`value`,64))}function ai(e,t){e&1&&(pr(0,`bx-stack`,44)(1,`bx-card`),P1(2,`Design`),Fr(),pr(3,`bx-card`),P1(4,`Engineering`),Fr(),pr(5,`bx-card`),P1(6,`Research`),Fr()()),e&2&&hr(`gap`,2)}function ri(e,t){if(e&1&&(pr(0,`app-preview-frame`,32),ed(1,`bx-stepper`,139),Fr()),e&2){let n=Br(2);hr(`width`,480)(`height`,220),Gl(),hr(`steps`,n.gallerySteps)(`linear`,!1)}}function li(e,t){e&1&&(pr(0,`bx-input-field`,45)(1,`span`,140),P1(2,`kg`),Fr()())}function pi(e,t){e&1&&ed(0,`app-surface-preview`)}function ci(e,t){e&1&&(pr(0,`app-preview-frame`,32)(1,`bx-tabs`,141)(2,`bx-tab`,142)(3,`p`),P1(4,`Project overview`),Fr()(),pr(5,`bx-tab`,143)(6,`p`),P1(7,`Recent activity`),Fr()(),pr(8,`bx-tab`,144)(9,`p`),P1(10,`Project settings`),Fr()()()()),e&2&&(hr(`width`,360)(`height`,144),Gl(),hr(`dragSelection`,!1))}function si(e,t){e&1&&(pr(0,`div`,20),ed(1,`bx-tag`,145)(2,`bx-tag`,146)(3,`bx-tag`,147),Fr()),e&2&&(Gl(),hr(`focusable`,!1),Gl(),hr(`focusable`,!1),Gl(),hr(`focusable`,!1))}function di(e,t){if(e&1&&(pr(0,`bx-form-field`,46)(1,`textarea`,148),P1(2,`Ship the catalog refinements.`),Fr()()),e&2){let n=Br(2);hr(`forId`,n.previewId+`-notes`),Gl(),hr(`id`,n.previewId+`-notes`)}}function mi(e,t){if(e&1&&(pr(0,`app-preview-frame`,32)(1,`div`,132)(2,`bx-stack`,112),ed(3,`app-toast-preview`,149)(4,`app-toast-preview`,133),Fr()()()),e&2){let n=Br(2);hr(`width`,440)(`height`,280),Gl(2),hr(`gap`,3),Gl(),hr(`core`,!0)(`data`,n.uploadToast)(`duration`,6e3)(`progress`,!0),Gl(),hr(`core`,!0)(`data`,n.connectionToast)}}function ui(e,t){e&1&&(pr(0,`div`,18),ed(1,`bx-slide-toggle`,150)(2,`bx-slide-toggle`,151),Fr()),e&2&&(Gl(),hr(`checked`,!0),Gl(),hr(`checked`,!1))}function vi(e,t){e&1&&(pr(0,`div`,47),ed(1,`bx-tooltip`,152),pr(2,`button`,153),P1(3,`Save`),Fr()())}function gi(e,t){e&1&&ed(0,`bx-icon`,155)}function bi(e,t){if(e&1&&(pr(0,`div`,48)(1,`bx-top-nav`,131),Xl(2,gi,1,0,`ng-template`,154),Fr()()),e&2){let n=Br(2);Gl(),hr(`config`,n.topNavConfig)(`groups`,n.navigationGroups)}}function fi(e,t){e&1&&(pr(0,`div`,18)(1,`p`),P1(2,`Project notes`),Fr(),pr(3,`span`,156),P1(4,`Quarterly planning notes for the design team and engineering review`),Fr()())}function xi(e,t){if(e&1&&(pr(0,`div`,94),ed(1,`bx-icon`,95),pr(2,`span`),P1(3),Fr()()),e&2){let n=t.$implicit;Gl(3),sk(n)}}function yi(e,t){if(e&1&&(pr(0,`div`,49,10)(2,`bx-virtual-collection`,157,11),Xl(4,xi,4,1,`ng-template`,158),Fr()()),e&2){let n=u1(1),l=u1(3),s=Br(2);Gl(2),hr(`items`,s.sampleRows)(`trackBy`,s.trackRow)(`scrollContainer`,n)(`config`,Z1(5,ct)),Gl(2),hr(`bxVirtualItem`,l)}}function _i(e,t){e&1&&(pr(0,`div`,31),ed(1,`bx-icon`,159),Fr())}function wi(e,t){if(e&1&&Ql(0,mt,6,2,`bx-accordion`,15)(1,ut,7,0,`div`,16)(2,vt,6,0,`bx-card`,17)(3,gt,4,3,`div`,18)(4,bt,13,3,`div`,19)(5,ft,5,2,`div`,20)(6,xt,4,0,`bx-container`,21)(7,_t,7,1,`div`,22)(8,wt,3,2,`bx-collapsible`,23)(9,Ct,9,2,`div`,24)(10,ht,9,9,`app-preview-frame`,25)(11,Pt,9,2,`div`,26)(12,Mt,2,2,`bx-form-field`,27)(13,Et,6,0,`div`,28)(14,kt,10,0,`div`,29)(15,zt,3,3,`bx-grid`,30)(16,Ot,2,0,`div`,31)(17,Nt,11,7,`app-preview-frame`,32)(18,It,3,1,`div`,33)(19,Bt,3,2,`div`,34)(20,Ft,3,1,`button`,35)(21,At,4,0,`bx-menu`)(22,Lt,2,2,`bx-menu`)(23,Wt,3,12,`app-preview-frame`,32)(24,jt,12,7,`app-preview-frame`,36)(25,Ht,3,7,`app-preview-frame`,32)(26,Vt,4,12,`app-preview-frame`,32)(27,Gt,6,12,`app-preview-frame`,32)(28,Kt,4,12,`app-preview-frame`,32)(29,$t,9,12,`app-preview-frame`,25)(30,qt,8,14,`app-preview-frame`,25)(31,Yt,13,10,`app-preview-frame`,25)(32,Qt,8,0,`bx-popover`,37)(33,Ut,3,0,`bx-input-field`,38)(34,Xt,3,2,`div`,39)(35,Jt,3,0,`div`,40)(36,Zt,5,0,`div`,40)(37,ei,20,14,`app-preview-frame`,25)(38,ni,2,2,`div`,41)(39,ti,3,4,`app-preview-frame`,32)(40,ii,4,3,`div`,42)(41,oi,7,1,`div`,43)(42,ai,7,1,`bx-stack`,44)(43,ri,2,4,`app-preview-frame`,32)(44,li,3,0,`bx-input-field`,45)(45,pi,1,0,`app-surface-preview`)(46,ci,11,3,`app-preview-frame`,32)(47,si,4,3,`div`,20)(48,di,3,2,`bx-form-field`,46)(49,mi,5,9,`app-preview-frame`,32)(50,ui,3,2,`div`,18)(51,vi,4,0,`div`,47)(52,bi,3,2,`div`,48)(53,fi,5,0,`div`,18)(54,yi,5,6,`div`,49)(55,_i,2,0,`div`,31),e&2){let n,l=Br();Jl((n=l.kind())===`accordion`?0:n===`button`?1:n===`card`?2:n===`checkbox`?3:n===`checkbox-indicator`?4:n===`chips`?5:n===`container`?6:n===`context-menu`?7:n===`disclosure`?8:n===`divider`?9:n===`drawer`?10:n===`dropdown`?11:n===`error`?12:n===`file-upload`?13:n===`form`?14:n===`grid`?15:n===`icon`?16:n===`layout`?17:n===`list`?18:n===`load-more`?19:n===`loading-button`?20:n===`menu`?21:n===`menu-item`?22:n===`modal`?23:n===`modal-backdrop`?24:n===`modal-banner`?25:n===`modal-centered`?26:n===`modal-footer`?27:n===`modal-header`?28:n===`modal-sheet`?29:n===`modal-side`?30:n===`panel`?31:n===`popover`?32:n===`prefix`?33:n===`progress`?34:n===`radio`?35:n===`radio-group`?36:n===`resize`?37:n===`side-nav`?38:n===`simple-toast`?39:n===`skeleton`?40:n===`slider`?41:n===`stack`?42:n===`stepper`?43:n===`suffix`?44:n===`surface`?45:n===`tabs`?46:n===`tags`?47:n===`textarea`?48:n===`toast-core`?49:n===`toggle`?50:n===`tooltip-trigger`?51:n===`top-nav`?52:n===`truncate`?53:n===`virtual-list`?54:55)}}function Ci(e,t){e&1&&(pr(0,`button`,53),P1(1,`Send invite`),Fr())}function hi(e,t){e&1&&(pr(0,`div`,88)(1,`button`,58),P1(2,`Keep editing`),Fr(),pr(3,`button`,160),P1(4,`Discard`),Fr()())}function Si(e,t){e&1&&(pr(0,`div`,161)(1,`button`,162),P1(2,`Back`),Fr(),pr(3,`div`,134)(4,`button`,58),P1(5,`Cancel`),Fr(),pr(6,`button`,53),P1(7,`Continue`),Fr()()())}function Pi(e,t){e&1&&(pr(0,`div`,163),ed(1,`bx-icon`,164),pr(2,`div`)(3,`h3`),P1(4,`New workspace`),Fr(),pr(5,`p`),P1(6,`Custom header content`),Fr()()())}function Mi(e,t){e&1&&(pr(0,`button`,53),P1(1,`Done`),Fr())}function Ei(e,t){e&1&&(pr(0,`button`,58),P1(1,`Close actions`),Fr())}var ie=class e{resizePreviewWidth=210;edgeToEdge=F$1(()=>[`drawer`,`modal-backdrop`,`modal-side`,`modal-sheet`,`panel`,`resize`].includes(this.kind()));savedToast={title:`Changes saved`,message:`Your workspace is up to date.`,type:`success`,icon:{name:`circle-check`}};uploadToast={title:`Uploading assets`,message:`Keep working while your files sync.`,type:`info`,loading:!0};connectionToast={title:null,message:`Connection restored`,type:`info`,icon:{name:`wifi`}};gallerySteps=S;previewId=`catalog-${WK()}`;sampleRows=[`Design system`,`Form controls`,`Navigation`,`Overlays`,`Layouts`,`Accessibility`];trackRow=t=>t;sideNavConfig={position:`inline`,mobile:!1,collapsible:!1,searchable:!1,width:`100%`,persistenceKey:``};topNavConfig={position:`inline`,compact:!1,searchable:!1,showItemIcons:!1};navigationGroups=[{id:`preview`,title:``,items:[{id:`home`,route:`/`,label:`Home`,icon:{name:`house`},visible:!0},{id:`library`,route:`/components`,label:`Library`,icon:{name:`layers`},visible:!0},{id:`settings`,route:`/appearance`,label:`Settings`,icon:{name:`settings-2`},visible:!0}]}];modalConfig=new J$1({header:{text:`Workspace access`,icon:{name:`users`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 22rem; max-inline-size: 100%;`}});confirmConfig=new J$1({header:{text:`Discard draft?`,icon:{name:`triangle-alert`,color:`text-danger`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 21rem; max-inline-size: 100%;`}});sideConfig=new J$1({header:{text:`Member details`,icon:{name:`user`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 19rem; max-inline-size: 100%;`}});sheetConfig=new J$1({header:{text:`Quick actions`,icon:{name:`ellipsis`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`--bx-drawer-min-height: 0; --bx-drawer-footer-background: transparent; inline-size: 100%;`}});recipe=F$1(()=>Xn[this.kind()]);kind=oe.required();static ɵfac=function(n){return new(n||e)};static ɵcmp=Lo({type:e,selectors:[[`app-component-preview`]],hostAttrs:[`aria-hidden`,`true`,`inert`,``],hostVars:3,hostBindings:function(n,l){n&2&&(br(`data-preview-kind`,l.kind()),Xt$1(`is-edge-preview`,l.edgeToEdge()))},inputs:{kind:[1,`kind`]},features:[Qt$1([{provide:Fo,useValue:Un}])],decls:14,vars:1,consts:[[`inviteFooter`,``],[`confirmFooter`,``],[`reviewFooter`,``],[`customHeader`,``],[`doneFooter`,``],[`sheetFooter`,``],[`contextMenu`,``],[`dropdownMenu`,``],[`split`,``],[`resizePane`,``],[`virtualScroll`,``],[`collection`,``],[1,`preview-component`,3,`preview-centered`,`preview-calendar`,`preview-tooltip`,`bx-overlay-pos-top`],[1,`preview-component`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[3,`multiple`],[1,`preview-row`,`preview-row-center`],[`title`,`Project`,`subtitle`,`Updated today`,1,`preview-card`],[1,`preview-stack`],[1,`preview-row`,`preview-row-center`,`preview-indicator-row`],[1,`preview-chip-row`],[`size`,`full`,1,`preview-container`],[1,`preview-context`,3,`bxContextMenu`],[`title`,`Project details`,3,`expanded`,`headingLevel`],[1,`preview-list-surface`],[3,`width`,`height`,`fill`],[1,`preview-dropdown`],[`label`,`Reference`,`error`,`Enter at least three characters.`,3,`forId`],[1,`preview-upload`],[1,`preview-form-preview`],[1,`preview-grid`,3,`columns`,`gap`],[1,`preview-icon-halo`],[3,`width`,`height`],[`bxInfiniteScroll`,``,1,`preview-list`,3,`infiniteScrollDisabled`],[`bxLoadMore`,``,1,`preview-list`,3,`loadMoreHasMore`,`loadMoreRevision`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`loading`],[1,`preview-backdrop-frame`,3,`width`,`height`,`fill`],[1,`preview-popover-panel`],[`label`,`Amount`,`value`,`1,250.00`],[1,`preview-stack`,`preview-progress-preview`],[1,`preview-center-row`],[1,`preview-viewport`],[1,`preview-skeleton-preview`],[1,`preview-stack`,`preview-slider-preview`],[1,`preview-stack`,3,`gap`],[`label`,`Weight`,`value`,`12`],[`label`,`Notes`,`hint`,`Visible to teammates`,3,`forId`],[1,`preview-tooltip-stage`],[1,`preview-navigation`],[1,`preview-list`],[`title`,`Details`,3,`expanded`],[`title`,`Permissions`],[`title`,`Billing`],[`bx-button`,``,`type`,`button`,`variant`,`filled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`],[`bx-button`,``,`type`,`button`,`variant`,`mini-fab`,`aria-label`,`Add`],[`name`,`plus`,`size`,`20`],[`bxCardFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`label`,`Draft`,3,`checked`],[`label`,`In review`,3,`checked`],[`label`,`Published`,3,`indeterminate`],[1,`preview-indicator`],[3,`checked`],[3,`indeterminate`],[`label`,`Design`,3,`selected`],[`label`,`Engineering`,3,`removable`],[`label`,`Research`],[`label`,`Marketing`],[`title`,`Centered content`],[`label`,`Copy`,`icon`,`copy`],[`label`,`Paste`,`icon`,`clipboard`],[`label`,`Quote`,`icon`,`quote`],[1,`preview-item`],[3,`decorative`],[1,`preview-viewport`,`preview-bottom`],[`title`,`Filters`,`maxHeight`,`100%`,`panelStyle`,`--bx-drawer-footer-background: transparent; --bx-glass-min-opacity: 0.72;`,3,`embedded`,`open`,`modal`,`showBackdrop`,`animationDuration`],[`label`,`Active projects`,3,`checked`],[`bxDrawerFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`label`,`Duplicate`,`icon`,`copy`],[`label`,`Archive`,`icon`,`archive`,3,`danger`],[`bxInput`,``,`value`,`AB`,`aria-invalid`,`true`,3,`id`],[`name`,`cloud-upload`,`size`,`28`],[1,`preview-form-title`],[`label`,`Workspace`,`value`,`Blocks library`,`subscriptSizing`,`dynamic`],[`label`,`Owner email`,`placeholder`,`name@company.com`,`subscriptSizing`,`dynamic`],[1,`preview-row`,`preview-row-end`],[1,`preview-cell`],[`name`,`sparkles`,`size`,`40`,`color`,`accent`,`bgColor`,`auto`],[`size`,`full`,1,`preview-page-layout`,3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageTitle`,`Workspace`,3,`autoResolveTitlesFromNavigation`],[3,`columns`,`gap`],[1,`preview-list-row`],[`name`,`file-text`,`size`,`18`],[`name`,`save`,`size`,`20`],[`label`,`Duplicate`,`icon`,`copy`,`endIcon`,`chevron-right`],[`label`,`Share`,`icon`,`share-2`,`endIcon`,`chevron-right`],[`label`,`Archive`,`icon`,`archive`],[`label`,`Open view`,`icon`,`external-link`,3,`shortcut`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`label`,`Email address`,`value`,`alex@workspace.dev`,`subscriptSizing`,`dynamic`],[1,`preview-backdrop-content`],[3,`isOpen`,`isAnimated`],[1,`preview-banner-stage`],[3,`header`,`showCloseButton`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`direction`,`horizontal`,3,`gap`],[`name`,`share-2`,`size`,`18`],[`name`,`copy`,`size`,`18`],[`layout`,`right`,3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[3,`gap`],[`text`,`Workspace admin`,`color`,`accent`],[`layoutMode`,`push`,3,`open`,`width`,`autoFocus`,`restoreFocus`,`closeOnEscape`,`animationDuration`],[`bxSidePanelHeader`,``],[`text`,`Design system`,`color`,`accent`],[`bxPrefix`,``],[`label`,`Upload progress`,3,`value`],[`label`,`Import progress`,3,`value`],[`label`,`Frequency`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Frequency`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Weekly`,`name`,`preview-radio-group`,`value`,`weekly`],[`label`,`Monthly`,`name`,`preview-radio-group`,`value`,`monthly`],[1,`preview-split`],[1,`preview-resize-pane`],[`bxResizeHandle`,``,`resizeLabel`,`Resize file browser`,1,`preview-resize-handle`,3,`resizeTarget`,`resizeContainer`,`resizeValue`,`resizeMinSize`,`resizeMaxSize`,`resizeIdleDelay`,`resizeDisableShrink`],[1,`preview-split-content`],[`name`,`file-code`,`size`,`40`],[3,`config`,`groups`],[1,`preview-toast-stage`],[3,`core`,`data`],[1,`preview-row`],[`shape`,`circle`,`width`,`40px`,`height`,`40px`,3,`animated`],[3,`lines`,`animated`],[`bxSlider`,``,`type`,`range`,`min`,`0`,`max`,`100`,`aria-label`,`Volume`,3,`value`],[1,`preview-row`,`preview-row-between`,`preview-caption`],[`mode`,`wizard`,`selectionMode`,`internal`,`readOnly`,`true`,3,`steps`,`linear`],[`bxSuffix`,``],[`selectedValue`,`overview`,3,`dragSelection`],[`label`,`Overview`,`value`,`overview`],[`label`,`Activity`,`value`,`activity`],[`label`,`Settings`,`value`,`settings`],[`text`,`Skopje`,`leadingIcon`,`map-pin`,`trailingNumber`,`2`,`size`,`small`,3,`focusable`],[`text`,`Design`,`color`,`accent`,`size`,`small`,3,`focusable`],[`text`,`Archived`,`size`,`small`,3,`focusable`],[`bxInput`,``,`rows`,`2`,3,`id`],[3,`core`,`data`,`duration`,`progress`],[`label`,`Notifications`,3,`checked`],[`label`,`Weekly digest`,3,`checked`],[`text`,`Saves this project`,1,`bx-overlay-pos-top`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`bxTooltip`,`Saves this project`],[`bxTopNavBrand`,``],[`name`,`blocks`,`size`,`20`],[`bxTruncate`,``],[3,`items`,`trackBy`,`scrollContainer`,`config`],[3,`bxVirtualItem`],[`name`,`blocks`,`size`,`32`,`color`,`accent`,`bgColor`,`auto`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`color`,`danger`],[1,`preview-row`,`preview-row-between`],[`bx-button`,``,`type`,`button`],[1,`preview-custom-header`],[`name`,`folder-plus`,`size`,`24`]],template:function(n,l){if(n&1&&(Ql(0,dt,2,10,`div`,12)(1,wi,56,1),Xl(2,Ci,2,0,`ng-template`,null,0,sA)(4,hi,5,0,`ng-template`,null,1,sA)(6,Si,8,0,`ng-template`,null,2,sA)(8,Pi,7,0,`ng-template`,null,3,sA)(10,Mi,2,0,`ng-template`,null,4,sA)(12,Ei,2,0,`ng-template`,null,5,sA)),n&2){let s;Jl((s=l.recipe())?0:1,s)}},dependencies:[tR,Ne,wr,ln,ge,gn,at$1,Ai,Li,es,ss,Ri$1,rs,ls,xD,li$1,Ys,Cl,sr,er,Zs,ol,vl,ml,gl,hl,hn$1,fl,Zn$1,yl,ll,dl,xl,Yn,nl,rl,Gn,al,ir,nr,sl,Ks,vn,Xs,Gs,Wn,Ji,At$1,ft$1,Z,z,L,ee,ne$1,ut$1,vt$1,ui$1,te,J,ne],styles:[`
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
}`]})};var Jn={"page-container":`layout`,container:`container`,stack:`stack`,grid:`grid`,divider:`divider`,icon:`icon`,surface:`surface`,tag:`tags`,chip:`chips`,skeleton:`skeleton`,"loading-spinner":`loading`,"loading-indicator":`loading-indicator`,"progress-bar":`progress`,alert:`alert`,card:`card`,collapsible:`disclosure`,accordion:`accordion`,stepper:`stepper`,tabs:`tabs`,tooltip:`tooltip`,"tooltip-directive":`tooltip-trigger`,truncate:`truncate`,"swipe-actions":`menu-item`,"menu-item":`menu-item`,menu:`menu`,dropdown:`dropdown`,"context-menu":`context-menu`,popover:`popover`,"resize-handle":`resize`,"side-panel":`panel`,"infinite-scroll":`list`,"virtual-collection":`virtual-list`,button:`button`,"button-loading":`loading-button`,"form-field":`field`,"native-control":`textarea`,"input-field":`input-field`,"phone-input":`input-field`,"date-picker":`date-picker`,"time-picker":`time`,"search-input":`search`,"checkbox-indicator":`checkbox-indicator`,checkbox:`checkbox`,radio:`radio`,"radio-group":`radio-group`,"slide-toggle":`toggle`,slider:`slider`,"range-slider":`range-slider`,"file-upload":`file-upload`,select:`select`,"multi-select":`multiselect`,autocomplete:`autocomplete`,"signal-forms":`form`,hint:`field-hint`,error:`error`,prefix:`prefix`,suffix:`suffix`,"load-more":`load-more`,breadcrumbs:`breadcrumbs`,"top-nav":`top-nav`,"side-nav":`side-nav`,"modal-backdrop":`modal-backdrop`,"modal-banner":`modal-banner`,"modal-header":`modal-header`,"modal-footer":`modal-footer`,"modal-core":`modal`,"modal-centered":`modal-centered`,"modal-side":`modal-side`,"modal-bottom-sheet":`modal-sheet`,"toast-core":`toast-core`,"simple-toast":`simple-toast`,"bottom-drawer":`drawer`,calendar:`calendar`};function Zn(e){return Jn[e.id]??`surface`}function et(e){return e.layout?[`/components/layout`,e.id]:[`/components`,e.id]}var ki=[`catalogScroll`];var Ti=[`results`];var zi=(e,t)=>t.title;var Oi=(e,t)=>t.id;function Ni(e,t){if(e&1){let n=ob();pr(0,`bx-multi-select`,18),HM(),ho(`ngModelChange`,function(s){ol$1(n);let f=Br();return rl$1(f.updateCategories(s))}),Fr()}if(e&2){let n=Br();hr(`clearable`,!0)(`showSelectAll`,!1)(`options`,n.categories())(`ngModel`,n.selectedCategories()),qM()}}function Di(e,t){if(e&1&&(pr(0,`article`,21)(1,`div`,22),ed(2,`app-component-preview`,23),Fr(),pr(3,`div`,24)(4,`h3`)(5,`a`,25),P1(6),Fr()(),pr(7,`p`),P1(8),Fr(),pr(9,`code`,26),P1(10),Fr()()()),e&2){let n=t.$implicit,l=Br(2);Gl(2),hr(`kind`,l.previewKind(n)),Gl(3),hr(`routerLink`,l.componentRoute(n)),Gl(),sk(n.title),Gl(2),sk(n.description),Gl(2),sk(n.selector)}}function Ii(e,t){if(e&1&&(pr(0,`section`,14)(1,`div`,19)(2,`h2`),P1(3),Fr()(),pr(4,`div`,20),Xm(5,Di,11,5,`article`,21,Oi),Fr()()),e&2){let n=t.$implicit;Gl(3),sk(n.title),Gl(),br(`aria-label`,n.title),Gl(),Qm(n.entries)}}function Ri(e,t){e&1&&(pr(0,`bx-card`,15)(1,`h2`),P1(2,`No components found`),Fr(),pr(3,`p`),P1(4,`Try fewer words or clear the category filter to show the whole catalog.`),Fr()()),e&2&&hr(`surfaceEffects`,!1)}function Bi(e,t){if(e&1){let n=ob();pr(0,`div`,16)(1,`button`,27),ho(`click`,function(){ol$1(n);let s=Br();return rl$1(s.renderMore())}),P1(2,`Load more components`),Fr()()}}var nt=class e$1{activatedRoute=b(mt$1);routeData=e$(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});groupOrder=i.map(t=>t.section);batchSize=12;baseEntries=F$1(()=>e.filter(t=>(!this.layoutOnly()||t.layout)&&(!this.category()||t.group===this.category())));catalogScrollRef=r4(`catalogScroll`);resultsRef=r4(`results`);figmaLibraryUrl=n;componentRoute=et;previewKind=Zn;layoutOnly=F$1(()=>this.routeData().layout===!0);category=F$1(()=>{let t=this.routeData().category;return typeof t==`string`?t:void 0});categories=F$1(()=>{let t=new Set(this.baseEntries().map(n=>n.group));return this.groupOrder.filter(n=>t.has(n)).map(n=>({label:n,value:n}))});filtered=F$1(()=>{let t=this.query().toLowerCase().trim().split(/\s+/).filter(Boolean),n=this.selectedCategories();return this.baseEntries().filter(l=>(!n.length||n.includes(l.group))&&t.every(s=>`${l.title} ${l.group} ${l.description} ${l.selector} ${l.symbol}`.toLowerCase().includes(s))).toSorted((l,s)=>this.groupRank(l)-this.groupRank(s))});visibleEntries=F$1(()=>this.filtered().slice(0,this.renderedCount()));groups=F$1(()=>{let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;for(let l of this.filtered())t.set(l.group,(t.get(l.group)??0)+1);for(let l of this.visibleEntries()){let s=n.get(l.group)??[];s.push(l),n.set(l.group,s)}return[...n].map(([l,s])=>({title:l,entries:s,total:t.get(l)??s.length}))});hasMore=F$1(()=>this.visibleEntries().length<this.filtered().length);query=W(``);selectedCategories=W([]);renderedCount=dd({source:this.filtered,computation:()=>this.batchSize});updateSearch(t){this.query.set(t),this.resetScroll()}updateCategories(t){this.selectedCategories.set(t??[]),this.resetScroll()}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filtered().length))}groupRank(t){let n=this.groupOrder.indexOf(t.group);return n<0?this.groupOrder.length:n}resetScroll(){let t=this.catalogScrollRef()?.nativeElement,n=this.resultsRef()?.nativeElement;if(!t||!n)return;let l=t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-l;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||e$1)};static ɵcmp=Lo({type:e$1,selectors:[[`app-component-index`]],viewQuery:function(n,l){n&1&&Wy(l.catalogScrollRef,ki,5)(l.resultsRef,Ti,5),n&2&&rb(2)},decls:31,vars:19,consts:[[`catalogRegion`,``],[`catalogScroll`,``],[`results`,``],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`sectionTitle`,`pageTitle`,`pageDescription`],[`routerLink`,`/utilities`],[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[1,`catalog-summary`],[`role`,`status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search components`,`placeholder`,`Search names, purposes, or selectors…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`clearable`,`showSelectAll`,`options`,`ngModel`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,1,`catalog-results`,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[1,`playground-content-section`,`catalog-category`],[1,`empty-results`,3,`surfaceEffects`],[1,`catalog-more`],[3,`container`,`boundary`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`ngModel`],[1,`catalog-category-heading`],[1,`catalog-grid`],[1,`component-card`],[`aria-hidden`,`true`,`inert`,``,1,`component-preview`],[3,`kind`],[1,`component-body`],[1,`component-link`,3,`routerLink`],[1,`component-selector`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(n,l){if(n&1&&(pr(0,`div`,3,0)(2,`div`,4,1)(4,`bx-page-container`)(5,`bx-page-header`,5)(6,`p`),P1(7,` For viewport signals, device detection, scroll locking and shared helpers, explore the `),pr(8,`a`,6),P1(9,`Utilities playground`),Fr(),P1(10,`. `),Fr(),pr(11,`p`),P1(12,` Designing a screen? `),pr(13,`a`,7),P1(14,`Open the Blocks Figma library`),Fr(),P1(15,` for components, tokens and responsive examples. `),Fr(),pr(16,`div`,8)(17,`p`,9),P1(18),Fr(),pr(19,`p`),P1(20),Fr()()(),pr(21,`div`,10)(22,`bx-search-input`,11),HM(),ho(`ngModelChange`,function(f){return l.updateSearch(f??``)}),Fr(),Ql(23,Ni,1,4,`bx-multi-select`,12),Fr(),pr(24,`div`,13,2),ho(`scrollEnd`,function(){return l.renderMore()}),Xm(26,Ii,7,2,`section`,14,zi,!1,Ri,5,1,`bx-card`,15),Ql(29,Bi,3,0,`div`,16),Fr()()(),ed(30,`app-scroll-to-top`,17),Fr()),n&2){let s=u1(3),f=u1(25);Gl(5),hr(`sectionTitle`,l.layoutOnly()?`Primitives`:l.category()?`Components`:`Blocks reference`)(`pageTitle`,l.layoutOnly()?`Layout`:l.category()??`Components`)(`pageDescription`,l.layoutOnly()?`Compose consistent pages with containers, sections, responsive stacks, grids, and dividers.`:`Explore the controls, surfaces and interactions that make up Blocks. Every example follows your active theme and global appearance configuration.`),Gl(8),hr(`href`,l.figmaLibraryUrl,A0),Gl(5),ik(`Showing `,l.visibleEntries().length,` of `,l.filtered().length,` components and directives`),Gl(2),ik(``,l.groups().length,` `,l.groups().length===1?`category`:`categories`),Gl(2),hr(`ngModel`,l.query()),qM(),Gl(),Jl(l.categories().length>1?23:-1),Gl(),hr(`infiniteScrollContainer`,s)(`infiniteScrollDisabled`,!l.hasMore())(`infiniteScrollRevision`,l.visibleEntries())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),Gl(2),Qm(l.groups()),Gl(3),Jl(l.hasMore()?29:-1),Gl(),hr(`container`,s)(`boundary`,f)}},dependencies:[ml,hn$1,Qi,EK,xK,qN,hn,us,Ne,nl,vl,F,ie],styles:[`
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
  display: grid;
  gap: var(--%NS%bx-space-6, 1.5rem);
  outline: none;
}
.catalog-category-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
  margin-block: 0 var(--%NS%bx-space-3, 0.75rem);
}
.catalog-category-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  flex: 0 1 auto;
  min-inline-size: 0;
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 1.125rem;
  overflow-wrap: anywhere;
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
  border: var(--%NS%bx-border-width) var(--%NS%bx-border-style) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
}
@supports (corner-shape: superellipse(1.5)) {
  .component-card[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.component-card[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-surface);
  color: inherit;
  text-decoration: none;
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