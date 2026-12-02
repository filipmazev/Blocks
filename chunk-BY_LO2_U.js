import{g as _e}from"./chunk-Xs0YH_Si.js";import{D as Ws,J as js,M as Ys,U as el,d as Gs}from"./chunk-CVrnVlZ5.js";import{Co as vr,Gn as Si,Pt as Ko,Ra as ri,Ro as yA,Ur as bk,Xn as U,b as Br,et as G,fa as nd,fn as Od,gr as W,ko as wo,va as or,wa as pd,wi as he,xo as vo,zr as b}from"./chunk-DMbKGKSa.js";var k=class p{destroyRef=b(he);deviceTypeService=b(ri);document=b(U);deviceState=G(this.deviceTypeService.getDeviceState());deviceCategory=W(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=W(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){or(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&Si(o,`change`).pipe(Od(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Br({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(vo(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),yA(5),Ko(),pd(6,`bx-tag`,4),vo(7,`dl`)(8,`div`)(9,`dt`),yA(10,`Desktop OS`),Ko(),vo(11,`dd`),yA(12),Ko()(),vo(13,`div`)(14,`dt`),yA(15,`Mobile OS`),Ko(),vo(16,`dd`),yA(17),Ko()()(),vo(18,`bx-stack`,5)(19,`button`,6),vr(`click`,function(){return a.refreshDevice()}),yA(20,`Refresh detection`),Ko()()()(),vo(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),yA(25,`Apple device`),Ko(),vo(26,`dd`),yA(27),Ko()(),vo(28,`div`)(29,`dt`),yA(30,`Android device`),Ko(),vo(31,`dd`),yA(32),Ko()(),vo(33,`div`)(34,`dt`),yA(35,`Windows desktop`),Ko(),vo(36,`dd`),yA(37),Ko()(),vo(38,`div`)(39,`dt`),yA(40,`Linux or Unix desktop`),Ko(),vo(41,`dd`),yA(42),Ko()(),vo(43,`div`)(44,`dt`),yA(45,`Unknown mobile OS`),Ko(),vo(46,`dd`),yA(47),Ko()()()()(),pd(48,`bx-alert`,8),Ko()),d&2&&(wo(`gap`,5),nd(3),wo(`gap`,4),nd(2),bk(a.deviceCategory()),nd(),wo(`text`,a.orientation()+` screen`)(`focusable`,!1),nd(6),bk(a.deviceState().desktopOS??`Not detected`),nd(5),bk(a.deviceState().mobileOS??`Not detected`),nd(10),bk(a.deviceState().isAppleDevice?`Yes`:`No`),nd(5),bk(a.deviceState().isAndroidDevice?`Yes`:`No`),nd(5),bk(a.deviceState().isWindowsDesktop?`Yes`:`No`),nd(5),bk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),nd(5),bk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[Ws,_e,Gs,Ys,el,js],styles:[`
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