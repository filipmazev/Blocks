import{t as S}from"./chunk-DQ57v1lq.js";import{t as n}from"./chunk-BDrlE4OR.js";import{t as j}from"./chunk-CTwJKXXQ.js";import{_ as pt$1,g as pi$1,i,m as dt$1,p as bi$1,r as e,u as Jn$1}from"./main-U2ONR3X7.js";import{B as ss,E as hn,G as we,H as us,I as ri$1,J as xs,K as wr,L as rs,N as nt$1,O as ln,P as pt$2,S as gn,T as he,_ as bs,d as Ri$1,h as at$1,j as ms,k as ls,n as Cs,r as Ei$1,s as Li,t as Ai,x as es}from"./chunk-DLYSIgPk.js";import{c as X,f as z,l as Y,s as R,t as $,u as Z}from"./chunk-DHkwtOVi.js";import{A as Wt$1,B as gr,F as br,G as jl,H as hr,I as cl,K as kl,L as dl,N as ai$1,P as bl,Q as pr,S as Rl,U as ii$1,V as hl,Z as pl,_ as Mn,a as Al,at as vl,b as Ol,d as Fl,dt as xr,ft as xt$1,h as Ll,i as $t$1,it as ur,j as _l,l as Dn,lt as wl,nt as ti$1,o as Cl,ot as vr,rt as ul,tt as si$1,u as El,ut as xl,v as Nl,w as Sl,x as Pl,z as ft$1}from"./chunk-C_aPgau2.js";import{Di as hd,Dr as bi$2,Fn as X$1,I as Ew,Io as xo,K as Gh,Kr as de,L as FX,La as r_,Lo as xr$1,Lt as Oa,M as Dk,Mr as cd,Na as qk,Oi as hl$1,P as Eb,Pa as qo,Po as xd,Qo as zo,S as Ce,St as Mb,Ti as h,Vo as yd,Wr as dX,Xi as lA,Yo as zA,Zn as Yq,Zo as zn,Zt as Ra,b as CT,bi as go,ca as mX,cr as _T,d as $r,da as mt$1,do as uR,f as Ab,ft as Jt$1,g as B,gi as ge,h as Ak,hi as gd,io as ti$2,it as Id,j as Dd,ki as hr$1,kt as Na,mr as aN,oo as to,ot as JD,pi as gA,rt as Ib,t as $$,ti as eo,to as tR,tr as ZO,tt as Ho,ui as fd,x as Cb,xn as Uo,yi as gl,yn as Uk,za as re,zr as cy}from"./chunk-D30htLlX.js";var tt=[`*`];var J=class e{nativeElement=h(Ce).nativeElement;destroyRef=h(ge);availableWidth=X$1(0);availableHeight=X$1(0);scale=B(()=>Math.min(1,this.availableWidth()/this.width(),this.availableHeight()/this.height()));viewportWidth=B(()=>this.fill()&&this.scale()>0?this.availableWidth()/this.scale():this.width());viewportHeight=B(()=>this.fill()&&this.scale()>0?this.availableHeight()/this.scale():this.height());fill=re(!1);width=re(480);height=re(320);constructor(){Jt$1(()=>{let t=()=>{this.availableWidth.set(this.nativeElement.clientWidth),this.availableHeight.set(this.nativeElement.clientHeight)},n=new ResizeObserver(t);n.observe(this.nativeElement),t(),this.destroyRef.onDestroy(()=>n.disconnect())})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Ho({type:e,selectors:[[`app-preview-frame`]],inputs:{fill:[1,`fill`],width:[1,`width`],height:[1,`height`]},ngContentSelectors:tt,decls:2,vars:6,consts:[[1,`preview-frame-viewport`]],template:function(n,l){n&1&&(xd(),hd(0,`div`,0),yd(1),gd()),n&2&&zn(`inline-size`,l.viewportWidth(),`px`)(`block-size`,l.viewportHeight(),`px`)(`transform`,`translate(-50%, -50%) scale(`+l.scale()+`)`)},styles:[`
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
}`]})};var it=[`source`];var ne=class e{nativeElement=h(Ce).nativeElement;destroyRef=h(ge);themingService=h(bi$2);source=Yq.required(`source`);lightingTarget=X$1(void 0);scene;constructor(){Ew(()=>{this.themingService.activeTheme(),this.themingService.palette(),this.themingService.appearance(),this.scene?.refresh()}),Jt$1(()=>{let t=this.nativeElement.closest(`article`)??this.nativeElement;this.lightingTarget.set(t);let n=Gh(this.nativeElement);this.scene=n;let l=()=>{let f=this.source().nativeElement.getBoundingClientRect(),M=t.getBoundingClientRect();n.update({lights:[{element:t,offsetX:M.width?(f.left+f.width/2-M.left)/M.width:.8,offsetY:M.height?(f.top+f.height/2-M.top)/M.height:.2,color:`var(--bx-accent)`,intensity:1.4,radius:320,z:100}]})},s=new ResizeObserver(l);s.observe(this.nativeElement),l(),this.destroyRef.onDestroy(()=>{s.disconnect(),n.destroy()})})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Ho({type:e,selectors:[[`app-surface-preview`]],viewQuery:function(n,l){n&1&&Ak(l.source,it,5),n&2&&Mb()},decls:6,vars:3,consts:[[`source`,``],[1,`surface-copy`],[1,`surface-light`],[`name`,`sun`,`size`,`20`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`surface-pane`,3,`bxSurfaceLocalRefraction`,`bxSurfaceLightingTarget`,`bxSurfaceInteractive`]],template:function(n,l){n&1&&(hr$1(0,`strong`,1),zA(1,`Glass.`),$r(),hr$1(2,`span`,2,0),Oa(4,`bx-icon`,3),$r(),Oa(5,`div`,4)),n&2&&(cd(5),zo(`bxSurfaceLocalRefraction`,!0)(`bxSurfaceLightingTarget`,l.lightingTarget())(`bxSurfaceInteractive`,!1))},dependencies:[JD,r_],styles:[`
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
}`]})};function Qn(){return new pt$2({data:{title:`Saved`,message:`Your changes are ready.`,type:`success`,icon:{name:`circle-check`}},animate:!1,durationInMs:0,swipeToDismiss:!1,showProgressBar:!1,showCloseButton:!0})}var ot=[`content`];var te=class e{environmentInjector=h(mt$1);injector=h(de);toastRef=h(pt$2);content=Yq.required(`content`,{read:go});core=re(!1);data=re();duration=re(0);progress=re(!1);progressColor=re(`text-info`);constructor(){Jt$1(()=>{this.toastRef.patch({data:this.data(),durationInMs:this.duration(),showProgressBar:this.progress(),progressBarColor:this.progressColor()}),this.toastRef.pause();let t=this.content();if(!this.core()){t.createComponent(nt$1);return}let n=Id(nt$1,{environmentInjector:this.environmentInjector,elementInjector:this.injector}),l=t.createComponent(ri$1);l.instance.componentRef=n,l.instance.isVisible.set(!0)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=Ho({type:e,selectors:[[`app-toast-preview`]],viewQuery:function(n,l){n&1&&Ak(l.content,ot,5,go),n&2&&Mb()},inputs:{core:[1,`core`],data:[1,`data`],duration:[1,`duration`],progress:[1,`progress`],progressColor:[1,`progressColor`]},features:[to([{provide:pt$2,useFactory:Qn}])],decls:2,vars:0,consts:[[`content`,``]],template:function(n,l){n&1&&Dk(0,null,0)},styles:[`
[_nghost-%COMP%] {
  display: block;
  inline-size: 24rem;
  max-inline-size: 100%;
  min-inline-size: 0;
}
[_nghost-%COMP%]     bx-toast-core .toast-animator {
  margin-block: 0;
}`]})};var Un={isReducedMotion:X$1(!0).asReadonly()};function m(e,t={}){return{component:e,inputs:t}}var Xn={alert:m(hl,{tone:`success`,title:`Saved`,message:`Your changes are ready.`,emissive:!0}),autocomplete:m(ms,{label:`City`,value:`Berlin`,subscriptSizing:`dynamic`,options:[{value:`Berlin`},{value:`Bern`},{value:`Bergen`}]}),breadcrumbs:m(Jn$1,{items:[{label:`Home`,route:`/`},{label:`Components`,route:`/components`},{label:`Button`,route:`/components/button`}]}),calendar:m(jl,{viewDate:`2026-02-01`,value:`2026-02-21`,locale:`en-GB`,fixedWeeks:!1,showToday:!1,showTodayButton:!1}),"date-picker":m(xs,{label:`Due date`,value:`2026-04-21`,locale:`en-GB`,subscriptSizing:`dynamic`}),field:m(gn,{label:`Project name`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),"field-hint":m(gn,{label:`Reference`,value:`PR-1042`,hint:`Your public reference`,hintEnd:`Optional`}),"input-field":m(gn,{label:`Project name`,floatLabel:`always`,value:`Blocks library`,hint:`Shown in the workspace switcher`}),loading:m($t$1,{size:40,decorative:!0}),"loading-indicator":m(vr,{label:`Fetching results…`}),multiselect:m(us,{label:`Teams`,subscriptSizing:`dynamic`,value:[`design`,`forms`],options:[{label:`Design`,value:`design`},{label:`Forms`,value:`forms`},{label:`Icons`,value:`icons`}]}),"range-slider":m(bs,{value:[20,80],min:0,max:100,discrete:!0}),search:m(hn,{ariaLabel:`Search components`,placeholder:`Search components`,subscriptSizing:`dynamic`}),select:m(Ei$1,{label:`Color`,value:`accent`,subscriptSizing:`dynamic`,options:[{label:`Accent`,value:`accent`},{label:`Primary`,value:`primary`},{label:`Success`,value:`success`}]}),time:m(Cs,{label:`Meeting time`,value:`10:45`,hourCycle:24,subscriptSizing:`dynamic`}),tooltip:m(pr,{text:`Saves this project`})};var at=()=>[1,2,3,4,5,6];var rt=()=>[`mod`,`shift`,`v`];var lt=()=>({name:`info`});var pt=e=>({text:`Project information`,icon:e});var ct=()=>({layout:`list`,estimatedRowHeight:44,overscan:100});function st(e,t){e&1&&ti$2(0)}function dt(e,t){if(e&1&&(hr$1(0,`div`,13),fd(1,st,1,0,`ng-container`,14),$r()),e&2){let n=t,l=qo();eo(`preview-centered`,l.kind()===`loading`)(`preview-calendar`,l.kind()===`calendar`)(`preview-tooltip`,l.kind()===`tooltip`)(`bx-overlay-pos-top`,l.kind()===`tooltip`),cd(),zo(`ngComponentOutlet`,n.component)(`ngComponentOutletInputs`,n.inputs)}}function mt(e,t){e&1&&(hr$1(0,`bx-accordion`,15)(1,`bx-accordion-item`,50)(2,`p`),zA(3,`Project settings and shared preferences.`),$r()(),Oa(4,`bx-accordion-item`,51)(5,`bx-accordion-item`,52),$r()),e&2&&(zo(`multiple`,!0),cd(),zo(`expanded`,!0))}function ut(e,t){e&1&&(hr$1(0,`div`,16)(1,`button`,53),zA(2,`Save`),$r(),hr$1(3,`button`,54),zA(4,`Cancel`),$r(),hr$1(5,`button`,55),Oa(6,`bx-icon`,56),$r()())}function vt(e,t){e&1&&(hr$1(0,`bx-card`,17)(1,`p`),zA(2,`Shared components for your next workspace.`),$r(),hr$1(3,`div`,57)(4,`button`,58),zA(5,`Open`),$r()()())}function gt(e,t){e&1&&(hr$1(0,`div`,18),Oa(1,`bx-checkbox`,59)(2,`bx-checkbox`,60)(3,`bx-checkbox`,61),$r()),e&2&&(cd(),zo(`checked`,!0),cd(),zo(`checked`,!0),cd(),zo(`indeterminate`,!0))}function bt(e,t){e&1&&(hr$1(0,`div`,19)(1,`span`,62),Oa(2,`bx-checkbox-indicator`,63),hr$1(3,`span`),zA(4,`On`),$r()(),hr$1(5,`span`,62),Oa(6,`bx-checkbox-indicator`,64),hr$1(7,`span`),zA(8,`Some`),$r()(),hr$1(9,`span`,62),Oa(10,`bx-checkbox-indicator`,63),hr$1(11,`span`),zA(12,`Off`),$r()()()),e&2&&(cd(2),zo(`checked`,!0),cd(4),zo(`indeterminate`,!0),cd(4),zo(`checked`,!1))}function ft(e,t){e&1&&(hr$1(0,`div`,20),Oa(1,`bx-chip`,65)(2,`bx-chip`,66)(3,`bx-chip`,67)(4,`bx-chip`,68),$r()),e&2&&(cd(),zo(`selected`,!0),cd(),zo(`removable`,!0))}function xt(e,t){e&1&&(hr$1(0,`bx-container`,21)(1,`bx-card`,69)(2,`p`),zA(3,`Responsive page gutters.`),$r()()())}function yt(e,t){e&1&&(hr$1(0,`bx-menu`),Oa(1,`bx-menu-item`,70)(2,`bx-menu-item`,71),$r())}function _t(e,t){if(e&1&&(hr$1(0,`div`,22)(1,`bx-menu`),Oa(2,`bx-menu-item`,70)(3,`bx-menu-item`,71)(4,`bx-menu-item`,72),$r(),fd(5,yt,3,0,`ng-template`,null,6,uR),$r()),e&2){let n=gA(6);zo(`bxContextMenu`,n)}}function wt(e,t){e&1&&(hr$1(0,`bx-collapsible`,23)(1,`p`),zA(2,`Shared components for your workspace.`),$r()()),e&2&&zo(`expanded`,!0)(`headingLevel`,3)}function Ct(e,t){e&1&&(hr$1(0,`div`,24)(1,`span`,73),zA(2,`Contact 1`),$r(),Oa(3,`bx-divider`,74),hr$1(4,`span`,73),zA(5,`Contact 2`),$r(),Oa(6,`bx-divider`,74),hr$1(7,`span`,73),zA(8,`Contact 3`),$r()()),e&2&&(cd(3),zo(`decorative`,!0),cd(3),zo(`decorative`,!0))}function ht(e,t){e&1&&(hr$1(0,`app-preview-frame`,25)(1,`div`,75)(2,`bx-bottom-drawer`,76),Oa(3,`bx-checkbox`,77),hr$1(4,`div`,78)(5,`button`,58),zA(6,`Reset`),$r(),hr$1(7,`button`,53),zA(8,`Apply`),$r()()()()()),e&2&&(zo(`width`,480)(`height`,320)(`fill`,!0),cd(2),zo(`embedded`,!0)(`open`,!0)(`modal`,!1)(`showBackdrop`,!1)(`animationDuration`,0),cd(),zo(`checked`,!0))}function St(e,t){e&1&&(hr$1(0,`bx-menu`),Oa(1,`bx-menu-item`,81)(2,`bx-menu-item`,82),$r()),e&2&&(cd(2),zo(`danger`,!0))}function Pt(e,t){if(e&1&&(hr$1(0,`div`,26)(1,`button`,79),zA(2,`Actions`),Oa(3,`bx-icon`,80),$r(),hr$1(4,`bx-menu`),Oa(5,`bx-menu-item`,81)(6,`bx-menu-item`,82),$r(),fd(7,St,3,1,`ng-template`,null,7,uR),$r()),e&2){let n=gA(8);cd(),zo(`bxDropdown`,n),cd(5),zo(`danger`,!0)}}function Mt(e,t){if(e&1&&(hr$1(0,`bx-form-field`,27),Oa(1,`input`,83),$r()),e&2){let n=qo(2);zo(`forId`,n.previewId+`-error`),cd(),zo(`id`,n.previewId+`-error`)}}function Et(e,t){e&1&&(hr$1(0,`div`,28),Oa(1,`bx-icon`,84),hr$1(2,`strong`),zA(3,`Drag files here`),$r(),hr$1(4,`button`,58),zA(5,`Browse files`),$r()())}function kt(e,t){e&1&&(hr$1(0,`div`,29)(1,`strong`,85),zA(2,`Create workspace`),$r(),Oa(3,`bx-input-field`,86)(4,`bx-input-field`,87),hr$1(5,`div`,88)(6,`button`,54),zA(7,`Cancel`),$r(),hr$1(8,`button`,53),zA(9,`Create`),$r()()())}function Tt(e,t){if(e&1&&(hr$1(0,`bx-card`,89),zA(1),$r()),e&2){let n=t.$implicit;cd(),qk(n)}}function zt(e,t){e&1&&(hr$1(0,`bx-grid`,30),Eb(1,Tt,2,1,`bx-card`,89,lA),$r()),e&2&&(zo(`columns`,3)(`gap`,2),cd(),Cb(tR(2,at)))}function Ot(e,t){e&1&&(hr$1(0,`div`,31),Oa(1,`bx-icon`,90),$r())}function Nt(e,t){e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-page-container`,91),Oa(2,`bx-page-header`,92),hr$1(3,`bx-page-content`)(4,`bx-grid`,93)(5,`bx-card`),zA(6,`Design`),$r(),hr$1(7,`bx-card`),zA(8,`Engineering`),$r()()(),hr$1(9,`bx-page-footer`),zA(10,`Updated today`),$r()()()),e&2&&(zo(`width`,520)(`height`,320),cd(),zo(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),cd(),zo(`autoResolveTitlesFromNavigation`,!1),cd(2),zo(`columns`,2)(`gap`,2))}function Dt(e,t){if(e&1&&(hr$1(0,`div`,94),Oa(1,`bx-icon`,95),hr$1(2,`span`),zA(3),$r()()),e&2){let n=t.$implicit;cd(3),qk(n)}}function It(e,t){if(e&1&&(hr$1(0,`div`,33),Eb(1,Dt,4,1,`div`,94,lA),$r()),e&2){let n=qo(2);zo(`infiniteScrollDisabled`,!0),cd(),Cb(n.sampleRows)}}function Rt(e,t){if(e&1&&(hr$1(0,`div`,94),Oa(1,`bx-icon`,95),hr$1(2,`span`),zA(3),$r()()),e&2){let n=t.$implicit;cd(3),qk(n)}}function Bt(e,t){if(e&1&&(hr$1(0,`div`,34),Eb(1,Rt,4,1,`div`,94,lA),$r()),e&2){let n=qo(2);zo(`loadMoreHasMore`,!0)(`loadMoreRevision`,n.sampleRows),cd(),Cb(n.sampleRows.slice(0,2))}}function Ft(e,t){e&1&&(hr$1(0,`button`,35),Oa(1,`bx-icon`,96),zA(2,`Save changes`),$r()),e&2&&zo(`loading`,!0)}function At(e,t){e&1&&(hr$1(0,`bx-menu`),Oa(1,`bx-menu-item`,97)(2,`bx-menu-item`,98)(3,`bx-menu-item`,99),$r())}function Lt(e,t){e&1&&(hr$1(0,`bx-menu`),Oa(1,`bx-menu-item`,100),$r()),e&2&&(cd(),zo(`shortcut`,tR(1,rt)))}function Wt(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101),Oa(2,`bx-input-field`,102),$r()()),e&2){let n=qo(2),l=gA(3);zo(`width`,480)(`height`,320),cd(),zo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function jt(e,t){e&1&&(hr$1(0,`app-preview-frame`,36)(1,`div`,103)(2,`h3`),zA(3,`Workspace`),$r(),hr$1(4,`p`),zA(5,`Project overview`),$r(),hr$1(6,`bx-grid`,93)(7,`bx-card`),zA(8,`Design`),$r(),hr$1(9,`bx-card`),zA(10,`Engineering`),$r()()(),Oa(11,`bx-modal-backdrop`,104),$r()),e&2&&(zo(`width`,480)(`height`,320)(`fill`,!0),cd(6),zo(`columns`,2)(`gap`,3),cd(5),zo(`isOpen`,!0)(`isAnimated`,!1))}function Ht(e,t){e&1&&(hr$1(0,`app-preview-frame`,32)(1,`div`,105),Oa(2,`bx-modal-banner`,106),$r()()),e&2&&(zo(`width`,480)(`height`,220),cd(2),zo(`header`,Ab(5,pt,tR(4,lt)))(`showCloseButton`,!0))}function Vt(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`p`),zA(3,`This draft has unsaved changes.`),$r()()()),e&2){let n=qo(2),l=gA(5);zo(`width`,480)(`height`,320),cd(),zo(`config`,n.confirmConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0)}}function Gt(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`h3`),zA(3,`Review changes`),$r(),hr$1(4,`p`),zA(5,`Your workspace settings are ready.`),$r()()()),e&2){let n=qo(2),l=gA(7);zo(`width`,480)(`height`,240),cd(),zo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!1)}}function Kt(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-modal-centered`,101)(2,`p`),zA(3,`Choose who can access this workspace.`),$r()()()),e&2){let n=qo(2),l=gA(9);zo(`width`,480)(`height`,260),cd(),zo(`config`,n.modalConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,l)(`footerTemplate`,null)(`hasBanner`,!1)}}function $t(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,25)(1,`bx-modal-bottom-sheet`,107)(2,`bx-stack`,108)(3,`button`,58),Oa(4,`bx-icon`,109),zA(5,`Share`),$r(),hr$1(6,`button`,58),Oa(7,`bx-icon`,110),zA(8,`Copy link`),$r()()()()),e&2){let n=qo(2),l=gA(13);zo(`width`,480)(`height`,320)(`fill`,!0),cd(),zo(`config`,n.sheetConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),cd(),zo(`gap`,3)}}function qt(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,25)(1,`bx-modal-side`,111)(2,`bx-stack`,112)(3,`strong`),zA(4,`Alex Morgan`),$r(),Oa(5,`bx-tag`,113),hr$1(6,`p`),zA(7,`Manage this member's access and permissions.`),$r()()()()),e&2){let n=qo(2),l=gA(11);zo(`width`,480)(`height`,320)(`fill`,!0),cd(),zo(`config`,n.sideConfig)(`id`,n.previewId)(`isOpen`,!0)(`isAnimated`,!1)(`animationDuration`,0)(`isBottomSheetModalActive`,!1)(`hasDefaultContentWrapperClass`,!0)(`headerTemplate`,null)(`footerTemplate`,l)(`hasBanner`,!0),cd(),zo(`gap`,4)}}function Yt(e,t){e&1&&(hr$1(0,`app-preview-frame`,25)(1,`bx-side-panel-layout`,41)(2,`bx-side-panel`,114)(3,`h3`,115),zA(4,`Inspector`),$r(),hr$1(5,`bx-stack`,112)(6,`p`),zA(7,`Selected project`),$r(),Oa(8,`bx-tag`,116),hr$1(9,`p`),zA(10,`Workspace settings and details.`),$r()()(),hr$1(11,`div`,103),zA(12,`Workspace`),$r()()()),e&2&&(zo(`width`,480)(`height`,320)(`fill`,!0),cd(2),zo(`open`,!0)(`width`,300)(`autoFocus`,!1)(`restoreFocus`,!1)(`closeOnEscape`,!1)(`animationDuration`,0),cd(3),zo(`gap`,4))}function Qt(e,t){e&1&&(hr$1(0,`bx-popover`,37)(1,`strong`),zA(2,`Project information`),$r(),hr$1(3,`p`),zA(4,`Project information and preferences.`),$r(),hr$1(5,`div`,88)(6,`button`,58),zA(7,`Open`),$r()()())}function Ut(e,t){e&1&&(hr$1(0,`bx-input-field`,38)(1,`span`,117),zA(2,`$`),$r()())}function Xt(e,t){e&1&&(hr$1(0,`div`,39),Oa(1,`bx-progress-bar`,118)(2,`bx-progress-bar`,119),$r()),e&2&&(cd(),zo(`value`,64),cd(),zo(`value`,32))}function Jt(e,t){e&1&&(hr$1(0,`div`,40)(1,`bx-radio-group`,120),Oa(2,`bx-radio`,121),$r()())}function Zt(e,t){e&1&&(hr$1(0,`div`,40)(1,`bx-radio-group`,122),Oa(2,`bx-radio`,123)(3,`bx-radio`,124)(4,`bx-radio`,125),$r()())}function ei(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,25)(1,`div`,126,8)(3,`section`,127,9)(5,`h3`),zA(6,`Files`),$r(),hr$1(7,`p`),zA(8,`Components`),$r(),hr$1(9,`p`),zA(10,`Styles`),$r(),hr$1(11,`p`),zA(12,`Assets`),$r()(),Oa(13,`div`,128),hr$1(14,`section`,129)(15,`h3`),zA(16,`Preview`),$r(),Oa(17,`bx-icon`,130),hr$1(18,`p`),zA(19,`Shared workspace`),$r()()()()),e&2){let n=gA(2),l=gA(4),s=qo(2);zo(`width`,480)(`height`,320)(`fill`,!0),cd(3),zn(`inline-size`,s.resizePreviewWidth,`px`),cd(10),zn(`inset-inline-start`,s.resizePreviewWidth,`px`),zo(`resizeTarget`,l)(`resizeContainer`,n)(`resizeValue`,s.resizePreviewWidth)(`resizeMinSize`,120)(`resizeMaxSize`,320)(`resizeIdleDelay`,0)(`resizeDisableShrink`,!1)}}function ni(e,t){if(e&1&&(hr$1(0,`div`,41),Oa(1,`bx-side-nav`,131),$r()),e&2){let n=qo(2);cd(),zo(`config`,n.sideNavConfig)(`groups`,n.navigationGroups)}}function ti(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`div`,132),Oa(2,`app-toast-preview`,133),$r()()),e&2){let n=qo(2);zo(`width`,440)(`height`,220),cd(2),zo(`core`,!0)(`data`,n.savedToast)}}function ii(e,t){e&1&&(hr$1(0,`div`,42)(1,`div`,134),Oa(2,`bx-skeleton`,135),$r(),Oa(3,`bx-skeleton`,136),$r()),e&2&&(cd(2),zo(`animated`,!1),cd(),zo(`lines`,3)(`animated`,!1))}function oi(e,t){e&1&&(hr$1(0,`div`,43),Oa(1,`input`,137),hr$1(2,`span`,138)(3,`span`),zA(4,`Volume`),$r(),hr$1(5,`span`),zA(6,`64%`),$r()()()),e&2&&(cd(),zo(`value`,64))}function ai(e,t){e&1&&(hr$1(0,`bx-stack`,44)(1,`bx-card`),zA(2,`Design`),$r(),hr$1(3,`bx-card`),zA(4,`Engineering`),$r(),hr$1(5,`bx-card`),zA(6,`Research`),$r()()),e&2&&zo(`gap`,2)}function ri(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32),Oa(1,`bx-stepper`,139),$r()),e&2){let n=qo(2);zo(`width`,480)(`height`,220),cd(),zo(`steps`,n.gallerySteps)(`linear`,!1)}}function li(e,t){e&1&&(hr$1(0,`bx-input-field`,45)(1,`span`,140),zA(2,`kg`),$r()())}function pi(e,t){e&1&&Oa(0,`app-surface-preview`)}function ci(e,t){e&1&&(hr$1(0,`app-preview-frame`,32)(1,`bx-tabs`,141)(2,`bx-tab`,142)(3,`p`),zA(4,`Project overview`),$r()(),hr$1(5,`bx-tab`,143)(6,`p`),zA(7,`Recent activity`),$r()(),hr$1(8,`bx-tab`,144)(9,`p`),zA(10,`Project settings`),$r()()()()),e&2&&(zo(`width`,360)(`height`,144),cd(),zo(`dragSelection`,!1))}function si(e,t){e&1&&(hr$1(0,`div`,20),Oa(1,`bx-tag`,145)(2,`bx-tag`,146)(3,`bx-tag`,147),$r()),e&2&&(cd(),zo(`focusable`,!1),cd(),zo(`focusable`,!1),cd(),zo(`focusable`,!1))}function di(e,t){if(e&1&&(hr$1(0,`bx-form-field`,46)(1,`textarea`,148),zA(2,`Ship the catalog refinements.`),$r()()),e&2){let n=qo(2);zo(`forId`,n.previewId+`-notes`),cd(),zo(`id`,n.previewId+`-notes`)}}function mi(e,t){if(e&1&&(hr$1(0,`app-preview-frame`,32)(1,`div`,132)(2,`bx-stack`,112),Oa(3,`app-toast-preview`,149)(4,`app-toast-preview`,133),$r()()()),e&2){let n=qo(2);zo(`width`,440)(`height`,280),cd(2),zo(`gap`,3),cd(),zo(`core`,!0)(`data`,n.uploadToast)(`duration`,6e3)(`progress`,!0),cd(),zo(`core`,!0)(`data`,n.connectionToast)}}function ui(e,t){e&1&&(hr$1(0,`div`,18),Oa(1,`bx-slide-toggle`,150)(2,`bx-slide-toggle`,151),$r()),e&2&&(cd(),zo(`checked`,!0),cd(),zo(`checked`,!1))}function vi(e,t){e&1&&(hr$1(0,`div`,47),Oa(1,`bx-tooltip`,152),hr$1(2,`button`,153),zA(3,`Save`),$r()())}function gi(e,t){e&1&&Oa(0,`bx-icon`,155)}function bi(e,t){if(e&1&&(hr$1(0,`div`,48)(1,`bx-top-nav`,131),fd(2,gi,1,0,`ng-template`,154),$r()()),e&2){let n=qo(2);cd(),zo(`config`,n.topNavConfig)(`groups`,n.navigationGroups)}}function fi(e,t){e&1&&(hr$1(0,`div`,18)(1,`p`),zA(2,`Project notes`),$r(),hr$1(3,`span`,156),zA(4,`Quarterly planning notes for the design team and engineering review`),$r()())}function xi(e,t){if(e&1&&(hr$1(0,`div`,94),Oa(1,`bx-icon`,95),hr$1(2,`span`),zA(3),$r()()),e&2){let n=t.$implicit;cd(3),qk(n)}}function yi(e,t){if(e&1&&(hr$1(0,`div`,49,10)(2,`bx-virtual-collection`,157,11),fd(4,xi,4,1,`ng-template`,158),$r()()),e&2){let n=gA(1),l=gA(3),s=qo(2);cd(2),zo(`items`,s.sampleRows)(`trackBy`,s.trackRow)(`scrollContainer`,n)(`config`,tR(5,ct)),cd(2),zo(`bxVirtualItem`,l)}}function _i(e,t){e&1&&(hr$1(0,`div`,31),Oa(1,`bx-icon`,159),$r())}function wi(e,t){if(e&1&&Ra(0,mt,6,2,`bx-accordion`,15)(1,ut,7,0,`div`,16)(2,vt,6,0,`bx-card`,17)(3,gt,4,3,`div`,18)(4,bt,13,3,`div`,19)(5,ft,5,2,`div`,20)(6,xt,4,0,`bx-container`,21)(7,_t,7,1,`div`,22)(8,wt,3,2,`bx-collapsible`,23)(9,Ct,9,2,`div`,24)(10,ht,9,9,`app-preview-frame`,25)(11,Pt,9,2,`div`,26)(12,Mt,2,2,`bx-form-field`,27)(13,Et,6,0,`div`,28)(14,kt,10,0,`div`,29)(15,zt,3,3,`bx-grid`,30)(16,Ot,2,0,`div`,31)(17,Nt,11,7,`app-preview-frame`,32)(18,It,3,1,`div`,33)(19,Bt,3,2,`div`,34)(20,Ft,3,1,`button`,35)(21,At,4,0,`bx-menu`)(22,Lt,2,2,`bx-menu`)(23,Wt,3,12,`app-preview-frame`,32)(24,jt,12,7,`app-preview-frame`,36)(25,Ht,3,7,`app-preview-frame`,32)(26,Vt,4,12,`app-preview-frame`,32)(27,Gt,6,12,`app-preview-frame`,32)(28,Kt,4,12,`app-preview-frame`,32)(29,$t,9,12,`app-preview-frame`,25)(30,qt,8,14,`app-preview-frame`,25)(31,Yt,13,10,`app-preview-frame`,25)(32,Qt,8,0,`bx-popover`,37)(33,Ut,3,0,`bx-input-field`,38)(34,Xt,3,2,`div`,39)(35,Jt,3,0,`div`,40)(36,Zt,5,0,`div`,40)(37,ei,20,14,`app-preview-frame`,25)(38,ni,2,2,`div`,41)(39,ti,3,4,`app-preview-frame`,32)(40,ii,4,3,`div`,42)(41,oi,7,1,`div`,43)(42,ai,7,1,`bx-stack`,44)(43,ri,2,4,`app-preview-frame`,32)(44,li,3,0,`bx-input-field`,45)(45,pi,1,0,`app-surface-preview`)(46,ci,11,3,`app-preview-frame`,32)(47,si,4,3,`div`,20)(48,di,3,2,`bx-form-field`,46)(49,mi,5,9,`app-preview-frame`,32)(50,ui,3,2,`div`,18)(51,vi,4,0,`div`,47)(52,bi,3,2,`div`,48)(53,fi,5,0,`div`,18)(54,yi,5,6,`div`,49)(55,_i,2,0,`div`,31),e&2){let n,l=qo();Na((n=l.kind())===`accordion`?0:n===`button`?1:n===`card`?2:n===`checkbox`?3:n===`checkbox-indicator`?4:n===`chips`?5:n===`container`?6:n===`context-menu`?7:n===`disclosure`?8:n===`divider`?9:n===`drawer`?10:n===`dropdown`?11:n===`error`?12:n===`file-upload`?13:n===`form`?14:n===`grid`?15:n===`icon`?16:n===`layout`?17:n===`list`?18:n===`load-more`?19:n===`loading-button`?20:n===`menu`?21:n===`menu-item`?22:n===`modal`?23:n===`modal-backdrop`?24:n===`modal-banner`?25:n===`modal-centered`?26:n===`modal-footer`?27:n===`modal-header`?28:n===`modal-sheet`?29:n===`modal-side`?30:n===`panel`?31:n===`popover`?32:n===`prefix`?33:n===`progress`?34:n===`radio`?35:n===`radio-group`?36:n===`resize`?37:n===`side-nav`?38:n===`simple-toast`?39:n===`skeleton`?40:n===`slider`?41:n===`stack`?42:n===`stepper`?43:n===`suffix`?44:n===`surface`?45:n===`tabs`?46:n===`tags`?47:n===`textarea`?48:n===`toast-core`?49:n===`toggle`?50:n===`tooltip-trigger`?51:n===`top-nav`?52:n===`truncate`?53:n===`virtual-list`?54:55)}}function Ci(e,t){e&1&&(hr$1(0,`button`,53),zA(1,`Send invite`),$r())}function hi(e,t){e&1&&(hr$1(0,`div`,88)(1,`button`,58),zA(2,`Keep editing`),$r(),hr$1(3,`button`,160),zA(4,`Discard`),$r()())}function Si(e,t){e&1&&(hr$1(0,`div`,161)(1,`button`,162),zA(2,`Back`),$r(),hr$1(3,`div`,134)(4,`button`,58),zA(5,`Cancel`),$r(),hr$1(6,`button`,53),zA(7,`Continue`),$r()()())}function Pi(e,t){e&1&&(hr$1(0,`div`,163),Oa(1,`bx-icon`,164),hr$1(2,`div`)(3,`h3`),zA(4,`New workspace`),$r(),hr$1(5,`p`),zA(6,`Custom header content`),$r()()())}function Mi(e,t){e&1&&(hr$1(0,`button`,53),zA(1,`Done`),$r())}function Ei(e,t){e&1&&(hr$1(0,`button`,58),zA(1,`Close actions`),$r())}var ie=class e{resizePreviewWidth=210;edgeToEdge=B(()=>[`drawer`,`modal-backdrop`,`modal-side`,`modal-sheet`,`panel`,`resize`].includes(this.kind()));savedToast={title:`Changes saved`,message:`Your workspace is up to date.`,type:`success`,icon:{name:`circle-check`}};uploadToast={title:`Uploading assets`,message:`Keep working while your files sync.`,type:`info`,loading:!0};connectionToast={title:null,message:`Connection restored`,type:`info`,icon:{name:`wifi`}};gallerySteps=S;previewId=`catalog-${FX()}`;sampleRows=[`Design system`,`Form controls`,`Navigation`,`Overlays`,`Layouts`,`Accessibility`];trackRow=t=>t;sideNavConfig={position:`inline`,mobile:!1,collapsible:!1,searchable:!1,width:`100%`,persistenceKey:``};topNavConfig={position:`inline`,compact:!1,searchable:!1,showItemIcons:!1};navigationGroups=[{id:`preview`,title:``,items:[{id:`home`,route:`/`,label:`Home`,icon:{name:`house`},visible:!0},{id:`library`,route:`/components`,label:`Library`,icon:{name:`layers`},visible:!0},{id:`settings`,route:`/appearance`,label:`Settings`,icon:{name:`settings-2`},visible:!0}]}];modalConfig=new Y({header:{text:`Workspace access`,icon:{name:`users`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 22rem; max-inline-size: 100%;`}});confirmConfig=new Y({header:{text:`Discard draft?`,icon:{name:`triangle-alert`,color:`text-danger`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 21rem; max-inline-size: 100%;`}});sideConfig=new Y({header:{text:`Member details`,icon:{name:`user`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`inline-size: 19rem; max-inline-size: 100%;`}});sheetConfig=new Y({header:{text:`Quick actions`,icon:{name:`ellipsis`}},style:{animate:!1,hasBackdrop:!1,wrapperStyles:`--bx-drawer-min-height: 0; --bx-drawer-footer-background: transparent; inline-size: 100%;`}});recipe=B(()=>Xn[this.kind()]);kind=re.required();static ɵfac=function(n){return new(n||e)};static ɵcmp=Ho({type:e,selectors:[[`app-component-preview`]],hostAttrs:[`aria-hidden`,`true`,`inert`,``],hostVars:3,hostBindings:function(n,l){n&2&&(xr$1(`data-preview-kind`,l.kind()),eo(`is-edge-preview`,l.edgeToEdge()))},inputs:{kind:[1,`kind`]},features:[to([{provide:Uo,useValue:Un}])],decls:14,vars:1,consts:[[`inviteFooter`,``],[`confirmFooter`,``],[`reviewFooter`,``],[`customHeader`,``],[`doneFooter`,``],[`sheetFooter`,``],[`contextMenu`,``],[`dropdownMenu`,``],[`split`,``],[`resizePane`,``],[`virtualScroll`,``],[`collection`,``],[1,`preview-component`,3,`preview-centered`,`preview-calendar`,`preview-tooltip`,`bx-overlay-pos-top`],[1,`preview-component`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[3,`multiple`],[1,`preview-row`,`preview-row-center`],[`title`,`Project`,`subtitle`,`Updated today`,1,`preview-card`],[1,`preview-stack`],[1,`preview-row`,`preview-row-center`,`preview-indicator-row`],[1,`preview-chip-row`],[`size`,`full`,1,`preview-container`],[1,`preview-context`,3,`bxContextMenu`],[`title`,`Project details`,3,`expanded`,`headingLevel`],[1,`preview-list-surface`],[3,`width`,`height`,`fill`],[1,`preview-dropdown`],[`label`,`Reference`,`error`,`Enter at least three characters.`,3,`forId`],[1,`preview-upload`],[1,`preview-form-preview`],[1,`preview-grid`,3,`columns`,`gap`],[1,`preview-icon-halo`],[3,`width`,`height`],[`bxInfiniteScroll`,``,1,`preview-list`,3,`infiniteScrollDisabled`],[`bxLoadMore`,``,1,`preview-list`,3,`loadMoreHasMore`,`loadMoreRevision`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,3,`loading`],[1,`preview-backdrop-frame`,3,`width`,`height`,`fill`],[1,`preview-popover-panel`],[`label`,`Amount`,`value`,`1,250.00`],[1,`preview-stack`,`preview-progress-preview`],[1,`preview-center-row`],[1,`preview-viewport`],[1,`preview-skeleton-preview`],[1,`preview-stack`,`preview-slider-preview`],[1,`preview-stack`,3,`gap`],[`label`,`Weight`,`value`,`12`],[`label`,`Notes`,`hint`,`Visible to teammates`,3,`forId`],[1,`preview-tooltip-stage`],[1,`preview-navigation`],[1,`preview-list`],[`title`,`Details`,3,`expanded`],[`title`,`Permissions`],[`title`,`Billing`],[`bx-button`,``,`type`,`button`,`variant`,`filled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`],[`bx-button`,``,`type`,`button`,`variant`,`mini-fab`,`aria-label`,`Add`],[`name`,`plus`,`size`,`20`],[`bxCardFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`],[`label`,`Draft`,3,`checked`],[`label`,`In review`,3,`checked`],[`label`,`Published`,3,`indeterminate`],[1,`preview-indicator`],[3,`checked`],[3,`indeterminate`],[`label`,`Design`,3,`selected`],[`label`,`Engineering`,3,`removable`],[`label`,`Research`],[`label`,`Marketing`],[`title`,`Centered content`],[`label`,`Copy`,`icon`,`copy`],[`label`,`Paste`,`icon`,`clipboard`],[`label`,`Quote`,`icon`,`quote`],[1,`preview-item`],[3,`decorative`],[1,`preview-viewport`,`preview-bottom`],[`title`,`Filters`,`maxHeight`,`100%`,`panelStyle`,`--bx-drawer-footer-background: transparent; --bx-glass-min-opacity: 0.72;`,3,`embedded`,`open`,`modal`,`showBackdrop`,`animationDuration`],[`label`,`Active projects`,3,`checked`],[`bxDrawerFooter`,``,1,`preview-row`,`preview-row-end`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`bxDropdown`],[`name`,`chevron-down`,`size`,`16`],[`label`,`Duplicate`,`icon`,`copy`],[`label`,`Archive`,`icon`,`archive`,3,`danger`],[`bxInput`,``,`value`,`AB`,`aria-invalid`,`true`,3,`id`],[`name`,`cloud-upload`,`size`,`28`],[1,`preview-form-title`],[`label`,`Workspace`,`value`,`Blocks library`,`subscriptSizing`,`dynamic`],[`label`,`Owner email`,`placeholder`,`name@company.com`,`subscriptSizing`,`dynamic`],[1,`preview-row`,`preview-row-end`],[1,`preview-cell`],[`name`,`sparkles`,`size`,`40`,`color`,`accent`,`bgColor`,`auto`],[`size`,`full`,1,`preview-page-layout`,3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[`pageTitle`,`Workspace`,3,`autoResolveTitlesFromNavigation`],[3,`columns`,`gap`],[1,`preview-list-row`],[`name`,`file-text`,`size`,`18`],[`name`,`save`,`size`,`20`],[`label`,`Duplicate`,`icon`,`copy`,`endIcon`,`chevron-right`],[`label`,`Share`,`icon`,`share-2`,`endIcon`,`chevron-right`],[`label`,`Archive`,`icon`,`archive`],[`label`,`Open view`,`icon`,`external-link`,3,`shortcut`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`label`,`Email address`,`value`,`alex@workspace.dev`,`subscriptSizing`,`dynamic`],[1,`preview-backdrop-content`],[3,`isOpen`,`isAnimated`],[1,`preview-banner-stage`],[3,`header`,`showCloseButton`],[3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`headerTemplate`,`footerTemplate`,`hasBanner`],[`direction`,`horizontal`,3,`gap`],[`name`,`share-2`,`size`,`18`],[`name`,`copy`,`size`,`18`],[`layout`,`right`,3,`config`,`id`,`isOpen`,`isAnimated`,`animationDuration`,`isBottomSheetModalActive`,`hasDefaultContentWrapperClass`,`headerTemplate`,`footerTemplate`,`hasBanner`],[3,`gap`],[`text`,`Workspace admin`,`color`,`accent`],[`layoutMode`,`push`,3,`open`,`width`,`autoFocus`,`restoreFocus`,`closeOnEscape`,`animationDuration`],[`bxSidePanelHeader`,``],[`text`,`Design system`,`color`,`accent`],[`bxPrefix`,``],[`label`,`Upload progress`,3,`value`],[`label`,`Import progress`,3,`value`],[`label`,`Frequency`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio`,`value`,`daily`],[`label`,`Frequency`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Daily`,`name`,`preview-radio-group`,`value`,`daily`],[`label`,`Weekly`,`name`,`preview-radio-group`,`value`,`weekly`],[`label`,`Monthly`,`name`,`preview-radio-group`,`value`,`monthly`],[1,`preview-split`],[1,`preview-resize-pane`],[`bxResizeHandle`,``,`resizeLabel`,`Resize file browser`,1,`preview-resize-handle`,3,`resizeTarget`,`resizeContainer`,`resizeValue`,`resizeMinSize`,`resizeMaxSize`,`resizeIdleDelay`,`resizeDisableShrink`],[1,`preview-split-content`],[`name`,`file-code`,`size`,`40`],[3,`config`,`groups`],[1,`preview-toast-stage`],[3,`core`,`data`],[1,`preview-row`],[`shape`,`circle`,`width`,`40px`,`height`,`40px`,3,`animated`],[3,`lines`,`animated`],[`bxSlider`,``,`type`,`range`,`min`,`0`,`max`,`100`,`aria-label`,`Volume`,3,`value`],[1,`preview-row`,`preview-row-between`,`preview-caption`],[`mode`,`wizard`,`selectionMode`,`internal`,`readOnly`,`true`,3,`steps`,`linear`],[`bxSuffix`,``],[`selectedValue`,`overview`,3,`dragSelection`],[`label`,`Overview`,`value`,`overview`],[`label`,`Activity`,`value`,`activity`],[`label`,`Settings`,`value`,`settings`],[`text`,`Skopje`,`leadingIcon`,`map-pin`,`trailingNumber`,`2`,`size`,`small`,3,`focusable`],[`text`,`Design`,`color`,`accent`,`size`,`small`,3,`focusable`],[`text`,`Archived`,`size`,`small`,3,`focusable`],[`bxInput`,``,`rows`,`2`,3,`id`],[3,`core`,`data`,`duration`,`progress`],[`label`,`Notifications`,3,`checked`],[`label`,`Weekly digest`,3,`checked`],[`text`,`Saves this project`,1,`bx-overlay-pos-top`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,`bxTooltip`,`Saves this project`],[`bxTopNavBrand`,``],[`name`,`blocks`,`size`,`20`],[`bxTruncate`,``],[3,`items`,`trackBy`,`scrollContainer`,`config`],[3,`bxVirtualItem`],[`name`,`blocks`,`size`,`32`,`color`,`accent`,`bgColor`,`auto`],[`bx-button`,``,`type`,`button`,`variant`,`filled`,`color`,`danger`],[1,`preview-row`,`preview-row-between`],[`bx-button`,``,`type`,`button`],[1,`preview-custom-header`],[`name`,`folder-plus`,`size`,`24`]],template:function(n,l){if(n&1&&(Ra(0,dt,2,10,`div`,12)(1,wi,56,1),fd(2,Ci,2,0,`ng-template`,null,0,uR)(4,hi,5,0,`ng-template`,null,1,uR)(6,Si,8,0,`ng-template`,null,2,uR)(8,Pi,7,0,`ng-template`,null,3,uR)(10,Mi,2,0,`ng-template`,null,4,uR)(12,Ei,2,0,`ng-template`,null,5,uR)),n&2){let s;Na((s=l.recipe())?0:1,s)}},dependencies:[aN,we,wr,ln,he,gn,at$1,Ai,Li,es,ss,Ri$1,rs,ls,r_,pi$1,bl,Fl,xr,br,ul,Cl,kl,Rl,El,Pl,Mn,Ol,ai$1,Ll,_l,wl,Al,si$1,vl,xl,ii$1,Sl,hr,gr,Nl,cl,Dn,pl,dl,ti$1,pr,Wt$1,xt$1,$,z,R,X,Z,dt$1,pt$1,bi$1,te,J,ne],styles:[`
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
}`]})};var Jn={"page-container":`layout`,container:`container`,stack:`stack`,grid:`grid`,divider:`divider`,icon:`icon`,surface:`surface`,tag:`tags`,chip:`chips`,skeleton:`skeleton`,"loading-spinner":`loading`,"loading-indicator":`loading-indicator`,"progress-bar":`progress`,alert:`alert`,card:`card`,collapsible:`disclosure`,accordion:`accordion`,stepper:`stepper`,tabs:`tabs`,tooltip:`tooltip`,"tooltip-directive":`tooltip-trigger`,truncate:`truncate`,"swipe-actions":`menu-item`,"menu-item":`menu-item`,menu:`menu`,dropdown:`dropdown`,"context-menu":`context-menu`,popover:`popover`,"resize-handle":`resize`,"side-panel":`panel`,"infinite-scroll":`list`,"virtual-collection":`virtual-list`,button:`button`,"button-loading":`loading-button`,"form-field":`field`,"native-control":`textarea`,"input-field":`input-field`,"phone-input":`input-field`,"date-picker":`date-picker`,"time-picker":`time`,"search-input":`search`,"checkbox-indicator":`checkbox-indicator`,checkbox:`checkbox`,radio:`radio`,"radio-group":`radio-group`,"slide-toggle":`toggle`,slider:`slider`,"range-slider":`range-slider`,"file-upload":`file-upload`,select:`select`,"multi-select":`multiselect`,autocomplete:`autocomplete`,"signal-forms":`form`,hint:`field-hint`,error:`error`,prefix:`prefix`,suffix:`suffix`,"load-more":`load-more`,breadcrumbs:`breadcrumbs`,"top-nav":`top-nav`,"side-nav":`side-nav`,"modal-backdrop":`modal-backdrop`,"modal-banner":`modal-banner`,"modal-header":`modal-header`,"modal-footer":`modal-footer`,"modal-core":`modal`,"modal-centered":`modal-centered`,"modal-side":`modal-side`,"modal-bottom-sheet":`modal-sheet`,"toast-core":`toast-core`,"simple-toast":`simple-toast`,"bottom-drawer":`drawer`,calendar:`calendar`};function Zn(e){return Jn[e.id]??`surface`}function et(e){return e.layout?[`/components/layout`,e.id]:[`/components`,e.id]}var ki=[`catalogScroll`];var Ti=[`results`];var zi=(e,t)=>t.title;var Oi=(e,t)=>t.id;function Ni(e,t){if(e&1){let n=Ib();hr$1(0,`bx-multi-select`,18),CT(),xo(`ngModelChange`,function(s){hl$1(n);let f=qo();return gl(f.updateCategories(s))}),$r()}if(e&2){let n=qo();zo(`clearable`,!0)(`showSelectAll`,!1)(`options`,n.categories())(`ngModel`,n.selectedCategories()),_T()}}function Di(e,t){if(e&1&&(hr$1(0,`article`,21)(1,`div`,22),Oa(2,`app-component-preview`,23),$r(),hr$1(3,`div`,24)(4,`h3`)(5,`a`,25),zA(6),$r()(),hr$1(7,`p`),zA(8),$r(),hr$1(9,`code`,26),zA(10),$r()()()),e&2){let n=t.$implicit,l=qo(2);cd(2),zo(`kind`,l.previewKind(n)),cd(3),zo(`routerLink`,l.componentRoute(n)),cd(),qk(n.title),cd(2),qk(n.description),cd(2),qk(n.selector)}}function Ii(e,t){if(e&1&&(hr$1(0,`section`,14)(1,`div`,19)(2,`h2`),zA(3),$r()(),hr$1(4,`div`,20),Eb(5,Di,11,5,`article`,21,Oi),$r()()),e&2){let n=t.$implicit;cd(3),qk(n.title),cd(),xr$1(`aria-label`,n.title),cd(),Cb(n.entries)}}function Ri(e,t){e&1&&(hr$1(0,`bx-card`,15)(1,`h2`),zA(2,`No components found`),$r(),hr$1(3,`p`),zA(4,`Try fewer words or clear the category filter to show the whole catalog.`),$r()()),e&2&&zo(`surfaceEffects`,!1)}function Bi(e,t){if(e&1){let n=Ib();hr$1(0,`div`,16)(1,`button`,27),xo(`click`,function(){hl$1(n);let s=qo();return gl(s.renderMore())}),zA(2,`Load more components`),$r()()}}var nt=class e$1{activatedRoute=h(ft$1);routeData=$$(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});groupOrder=i.map(t=>t.section);batchSize=12;baseEntries=B(()=>e.filter(t=>(!this.layoutOnly()||t.layout)&&(!this.category()||t.group===this.category())));catalogScrollRef=Yq(`catalogScroll`);resultsRef=Yq(`results`);figmaLibraryUrl=n;componentRoute=et;previewKind=Zn;layoutOnly=B(()=>this.routeData().layout===!0);category=B(()=>{let t=this.routeData().category;return typeof t==`string`?t:void 0});categories=B(()=>{let t=new Set(this.baseEntries().map(n=>n.group));return this.groupOrder.filter(n=>t.has(n)).map(n=>({label:n,value:n}))});filtered=B(()=>{let t=this.query().toLowerCase().trim().split(/\s+/).filter(Boolean),n=this.selectedCategories();return this.baseEntries().filter(l=>(!n.length||n.includes(l.group))&&t.every(s=>`${l.title} ${l.group} ${l.description} ${l.selector} ${l.symbol}`.toLowerCase().includes(s))).toSorted((l,s)=>this.groupRank(l)-this.groupRank(s))});visibleEntries=B(()=>this.filtered().slice(0,this.renderedCount()));groups=B(()=>{let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;for(let l of this.filtered())t.set(l.group,(t.get(l.group)??0)+1);for(let l of this.visibleEntries()){let s=n.get(l.group)??[];s.push(l),n.set(l.group,s)}return[...n].map(([l,s])=>({title:l,entries:s,total:t.get(l)??s.length}))});hasMore=B(()=>this.visibleEntries().length<this.filtered().length);query=X$1(``);selectedCategories=X$1([]);renderedCount=Dd({source:this.filtered,computation:()=>this.batchSize});updateSearch(t){this.query.set(t),this.resetScroll()}updateCategories(t){this.selectedCategories.set(t??[]),this.resetScroll()}renderMore(){this.hasMore()&&this.renderedCount.update(t=>Math.min(t+this.batchSize,this.filtered().length))}groupRank(t){let n=this.groupOrder.indexOf(t.group);return n<0?this.groupOrder.length:n}resetScroll(){let t=this.catalogScrollRef()?.nativeElement,n=this.resultsRef()?.nativeElement;if(!t||!n)return;let l=t.getBoundingClientRect().top+t.clientTop,s=n.getBoundingClientRect().top-l;s<0&&t.scrollTo({top:Math.max(0,t.scrollTop+s),behavior:`instant`})}static ɵfac=function(n){return new(n||e$1)};static ɵcmp=Ho({type:e$1,selectors:[[`app-component-index`]],viewQuery:function(n,l){n&1&&Ak(l.catalogScrollRef,ki,5)(l.resultsRef,Ti,5),n&2&&Mb(2)},decls:31,vars:19,consts:[[`catalogRegion`,``],[`catalogScroll`,``],[`results`,``],[`tabindex`,`-1`,1,`catalog-region`],[`tabindex`,`-1`,1,`catalog-scroll`],[3,`sectionTitle`,`pageTitle`,`pageDescription`],[`routerLink`,`/utilities`],[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[1,`catalog-summary`],[`role`,`status`],[1,`catalog-filters`,`catalog-toolbar`],[`glassiness`,`auto`,`ariaLabel`,`Search components`,`placeholder`,`Search names, purposes, or selectors…`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`clearable`,`showSelectAll`,`options`,`ngModel`],[`tabindex`,`-1`,`bxInfiniteScroll`,``,1,`catalog-results`,3,`scrollEnd`,`infiniteScrollContainer`,`infiniteScrollDisabled`,`infiniteScrollRevision`,`infiniteScrollCheckOnRender`,`infiniteScrollThreshold`],[1,`playground-content-section`,`catalog-category`],[1,`empty-results`,3,`surfaceEffects`],[1,`catalog-more`],[3,`container`,`boundary`],[`glassiness`,`auto`,`label`,`Categories`,`placeholder`,`All categories`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,`clearLabel`,`Show all categories`,3,`ngModelChange`,`clearable`,`showSelectAll`,`options`,`ngModel`],[1,`catalog-category-heading`],[1,`catalog-grid`],[1,`component-card`],[`aria-hidden`,`true`,`inert`,``,1,`component-preview`],[3,`kind`],[1,`component-body`],[1,`component-link`,3,`routerLink`],[1,`component-selector`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(n,l){if(n&1&&(hr$1(0,`div`,3,0)(2,`div`,4,1)(4,`bx-page-container`)(5,`bx-page-header`,5)(6,`p`),zA(7,` For viewport signals, device detection, scroll locking and shared helpers, explore the `),hr$1(8,`a`,6),zA(9,`Utilities playground`),$r(),zA(10,`. `),$r(),hr$1(11,`p`),zA(12,` Designing a screen? `),hr$1(13,`a`,7),zA(14,`Open the Blocks Figma library`),$r(),zA(15,` for components, tokens and responsive examples. `),$r(),hr$1(16,`div`,8)(17,`p`,9),zA(18),$r(),hr$1(19,`p`),zA(20),$r()()(),hr$1(21,`div`,10)(22,`bx-search-input`,11),CT(),xo(`ngModelChange`,function(f){return l.updateSearch(f??``)}),$r(),Ra(23,Ni,1,4,`bx-multi-select`,12),$r(),hr$1(24,`div`,13,2),xo(`scrollEnd`,function(){return l.renderMore()}),Eb(26,Ii,7,2,`section`,14,zi,!1,Ri,5,1,`bx-card`,15),Ra(29,Bi,3,0,`div`,16),$r()()(),Oa(30,`app-scroll-to-top`,17),$r()),n&2){let s=gA(3),f=gA(25);cd(5),zo(`sectionTitle`,l.layoutOnly()?`Primitives`:l.category()?`Components`:`Blocks reference`)(`pageTitle`,l.layoutOnly()?`Layout`:l.category()??`Components`)(`pageDescription`,l.layoutOnly()?`Compose consistent pages with containers, sections, responsive stacks, grids, and dividers.`:`Explore the controls, surfaces and interactions that make up Blocks. Every example follows your active theme and global appearance configuration.`),cd(8),zo(`href`,l.figmaLibraryUrl,cy),cd(5),Uk(`Showing `,l.visibleEntries().length,` of `,l.filtered().length,` components and directives`),cd(2),Uk(``,l.groups().length,` `,l.groups().length===1?`category`:`categories`),cd(2),zo(`ngModel`,l.query()),_T(),cd(),Na(l.categories().length>1?23:-1),cd(),zo(`infiniteScrollContainer`,s)(`infiniteScrollDisabled`,!l.hasMore())(`infiniteScrollRevision`,l.visibleEntries())(`infiniteScrollCheckOnRender`,!0)(`infiniteScrollThreshold`,600),cd(2),Cb(l.groups()),cd(3),Na(l.hasMore()?29:-1),cd(),zo(`container`,s)(`boundary`,f)}},dependencies:[Rl,Mn,ur,mX,dX,ZO,hn,us,we,vl,kl,j,ie],styles:[`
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