import{l as Ne}from"./chunk-D2L1ZTWt.js";import"./chunk-BWddZ0rk.js";import{Q as ol,Y as nl,b as Xs,j as el,k as dl}from"./chunk-DZJgBHVi.js";import{Aa as q,Ci as he,Cr as b,Et as Kt,Ko as yi,Mt as Lo,Pn as W,Qt as P1,R as F,Ti as hr,U as Fr,Y as Gl,Yr as ed,ka as pr,ko as wd,so as sk,tr as Ys,wi as ho}from"./chunk-CYvHp0iB.js";var k=class p{destroyRef=b(he);deviceTypeService=b(Ys);document=b(q);deviceState=W(this.deviceTypeService.getDeviceState());deviceCategory=F(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=F(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){Kt(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&yi(o,`change`).pipe(wd(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Lo({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(pr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),P1(5),Fr(),ed(6,`bx-tag`,4),pr(7,`dl`)(8,`div`)(9,`dt`),P1(10,`Desktop OS`),Fr(),pr(11,`dd`),P1(12),Fr()(),pr(13,`div`)(14,`dt`),P1(15,`Mobile OS`),Fr(),pr(16,`dd`),P1(17),Fr()()(),pr(18,`bx-stack`,5)(19,`button`,6),ho(`click`,function(){return a.refreshDevice()}),P1(20,`Refresh detection`),Fr()()()(),pr(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),P1(25,`Apple device`),Fr(),pr(26,`dd`),P1(27),Fr()(),pr(28,`div`)(29,`dt`),P1(30,`Android device`),Fr(),pr(31,`dd`),P1(32),Fr()(),pr(33,`div`)(34,`dt`),P1(35,`Windows desktop`),Fr(),pr(36,`dd`),P1(37),Fr()(),pr(38,`div`)(39,`dt`),P1(40,`Linux or Unix desktop`),Fr(),pr(41,`dd`),P1(42),Fr()(),pr(43,`div`)(44,`dt`),P1(45,`Unknown mobile OS`),Fr(),pr(46,`dd`),P1(47),Fr()()()()(),ed(48,`bx-alert`,8),Fr()),d&2&&(hr(`gap`,5),Gl(3),hr(`gap`,4),Gl(2),sk(a.deviceCategory()),Gl(),hr(`text`,a.orientation()+` screen`)(`focusable`,!1),Gl(6),sk(a.deviceState().desktopOS??`Not detected`),Gl(5),sk(a.deviceState().mobileOS??`Not detected`),Gl(10),sk(a.deviceState().isAppleDevice?`Yes`:`No`),Gl(5),sk(a.deviceState().isAndroidDevice?`Yes`:`No`),Gl(5),sk(a.deviceState().isWindowsDesktop?`Yes`:`No`),Gl(5),sk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),Gl(5),sk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[el,Ne,nl,ol,dl,Xs],styles:[`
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