import{o as Me}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{R as el,_ as Qs,ct as rl,u as Ks,ut as sl}from"./chunk-CKcB48DR.js";import{Aa as q,Bi as jr,Co as vi,Io as yd,Nn as V,Oa as pr,Qt as Oo,Vr as cr,W as Gs,Wn as Wt,bi as he,fa as nk,jr as b,kn as Ul,ln as Ql,ui as fo,vn as T1,wn as U}from"./chunk-BaxAIo72.js";var k=class p{destroyRef=b(he);deviceTypeService=b(Gs);document=b(V);deviceState=q(this.deviceTypeService.getDeviceState());deviceCategory=U(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=U(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){Wt(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&vi(o,`change`).pipe(yd(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Oo({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(cr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),T1(5),jr(),Ql(6,`bx-tag`,4),cr(7,`dl`)(8,`div`)(9,`dt`),T1(10,`Desktop OS`),jr(),cr(11,`dd`),T1(12),jr()(),cr(13,`div`)(14,`dt`),T1(15,`Mobile OS`),jr(),cr(16,`dd`),T1(17),jr()()(),cr(18,`bx-stack`,5)(19,`button`,6),fo(`click`,function(){return a.refreshDevice()}),T1(20,`Refresh detection`),jr()()()(),cr(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),T1(25,`Apple device`),jr(),cr(26,`dd`),T1(27),jr()(),cr(28,`div`)(29,`dt`),T1(30,`Android device`),jr(),cr(31,`dd`),T1(32),jr()(),cr(33,`div`)(34,`dt`),T1(35,`Windows desktop`),jr(),cr(36,`dd`),T1(37),jr()(),cr(38,`div`)(39,`dt`),T1(40,`Linux or Unix desktop`),jr(),cr(41,`dd`),T1(42),jr()(),cr(43,`div`)(44,`dt`),T1(45,`Unknown mobile OS`),jr(),cr(46,`dd`),T1(47),jr()()()()(),Ql(48,`bx-alert`,8),jr()),d&2&&(pr(`gap`,5),Ul(3),pr(`gap`,4),Ul(2),nk(a.deviceCategory()),Ul(),pr(`text`,a.orientation()+` screen`)(`focusable`,!1),Ul(6),nk(a.deviceState().desktopOS??`Not detected`),Ul(5),nk(a.deviceState().mobileOS??`Not detected`),Ul(10),nk(a.deviceState().isAppleDevice?`Yes`:`No`),Ul(5),nk(a.deviceState().isAndroidDevice?`Yes`:`No`),Ul(5),nk(a.deviceState().isWindowsDesktop?`Yes`:`No`),Ul(5),nk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),Ul(5),nk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[Qs,Me,el,rl,sl,Ks],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
bx-card[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-5, 1.25rem);
}
h3[_ngcontent-%COMP%], 
p[_ngcontent-%COMP%], 
dl[_ngcontent-%COMP%] {
  margin: 0;
}
h3[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
  font-size: 1rem;
}
p[_ngcontent-%COMP%], 
dt[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  line-height: 1.65;
}
dl[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-4, 1rem);
}
dd[_ngcontent-%COMP%] {
  margin: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.metric[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-heading);
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 600;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
}
.preview-cell[_ngcontent-%COMP%] {
  display: block;
  padding: var(--%NS%bx-space-5, 1.25rem);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-element);
  color: var(--%NS%bx-text-brand);
  text-align: center;
  font-weight: 600;
}
.identifier[_ngcontent-%COMP%] {
  display: block;
  font-family:
    ui-monospace,
    SFMono-Regular,
    monospace;
  overflow-wrap: anywhere;
}
.token-swatch[_ngcontent-%COMP%] {
  block-size: calc(var(--%NS%bx-space-8, 2rem) * 2);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  forced-color-adjust: none;
}
.utility-overlay[_ngcontent-%COMP%] {
  display: block;
  inline-size: min(22rem, 100vw - var(--%NS%bx-space-8, 2rem));
  max-inline-size: 100%;
  overflow: clip;
}
.utility-overlay-content[_ngcontent-%COMP%] {
  max-block-size: calc(100dvh - var(--%NS%bx-space-8, 2rem) - var(--%NS%bx-space-5, 1.25rem) * 2 - var(--%NS%bx-border-width, 1px) * 2);
  overflow: hidden auto;
  overscroll-behavior: contain;
}
.overlay-position-controls[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-4, 1rem);
  align-items: stretch;
}
.overlay-position-controls[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
}
@media (min-width: 640px) {
  .overlay-position-controls[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
.utility-form[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
.utility-results[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding-inline-start: 1.25rem;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.utility-result[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
  font-size: 0.875rem;
}`]})};export{k as Device};