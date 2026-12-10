import{o as Me}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{R as el,_ as Qs,ct as rl,u as Ks,ut as sl}from"./chunk-BNXUTiF9.js";import{$ as Gs,Cn as V1,Et as Lo,Ho as z,J as G,Ln as Xt,Ni as ki,To as ve,Wn as Yl,Wr as dk,_r as b,di as ho,pa as od,q as Fr,t as $,w as Cd,wr as br,xo as ur}from"./chunk-DtCsjIPm.js";var k=class p{destroyRef=b(ve);deviceTypeService=b(Gs);document=b(z);deviceState=$(this.deviceTypeService.getDeviceState());deviceCategory=G(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=G(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){Xt(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&ki(o,`change`).pipe(Cd(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Lo({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(ur(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),V1(5),Fr(),od(6,`bx-tag`,4),ur(7,`dl`)(8,`div`)(9,`dt`),V1(10,`Desktop OS`),Fr(),ur(11,`dd`),V1(12),Fr()(),ur(13,`div`)(14,`dt`),V1(15,`Mobile OS`),Fr(),ur(16,`dd`),V1(17),Fr()()(),ur(18,`bx-stack`,5)(19,`button`,6),ho(`click`,function(){return a.refreshDevice()}),V1(20,`Refresh detection`),Fr()()()(),ur(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),V1(25,`Apple device`),Fr(),ur(26,`dd`),V1(27),Fr()(),ur(28,`div`)(29,`dt`),V1(30,`Android device`),Fr(),ur(31,`dd`),V1(32),Fr()(),ur(33,`div`)(34,`dt`),V1(35,`Windows desktop`),Fr(),ur(36,`dd`),V1(37),Fr()(),ur(38,`div`)(39,`dt`),V1(40,`Linux or Unix desktop`),Fr(),ur(41,`dd`),V1(42),Fr()(),ur(43,`div`)(44,`dt`),V1(45,`Unknown mobile OS`),Fr(),ur(46,`dd`),V1(47),Fr()()()()(),od(48,`bx-alert`,8),Fr()),d&2&&(br(`gap`,5),Yl(3),br(`gap`,4),Yl(2),dk(a.deviceCategory()),Yl(),br(`text`,a.orientation()+` screen`)(`focusable`,!1),Yl(6),dk(a.deviceState().desktopOS??`Not detected`),Yl(5),dk(a.deviceState().mobileOS??`Not detected`),Yl(10),dk(a.deviceState().isAppleDevice?`Yes`:`No`),Yl(5),dk(a.deviceState().isAndroidDevice?`Yes`:`No`),Yl(5),dk(a.deviceState().isWindowsDesktop?`Yes`:`No`),Yl(5),dk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),Yl(5),dk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[Qs,Me,el,rl,sl,Ks],styles:[`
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