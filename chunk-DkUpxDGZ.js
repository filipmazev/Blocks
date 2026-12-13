import{G as we}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{V as hl,Z as pl,at as vl,lt as wl,o as Cl}from"./chunk-C_aPgau2.js";import{Fn as X,Gn as Y,Io as xo,Lt as Oa,Mr as cd,Na as qk,Qo as zo,Ti as h,Yo as zA,d as $r,ft as Jt,g as B,gi as ge,jt as Ni,ki as hr,tt as Ho,yr as ai,yt as Ld}from"./chunk-D30htLlX.js";var k=class p{destroyRef=h(ge);deviceTypeService=h(ai);document=h(Y);deviceState=X(this.deviceTypeService.getDeviceState());deviceCategory=B(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=B(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){Jt(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&Ni(o,`change`).pipe(Ld(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Ho({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(hr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),zA(5),$r(),Oa(6,`bx-tag`,4),hr(7,`dl`)(8,`div`)(9,`dt`),zA(10,`Desktop OS`),$r(),hr(11,`dd`),zA(12),$r()(),hr(13,`div`)(14,`dt`),zA(15,`Mobile OS`),$r(),hr(16,`dd`),zA(17),$r()()(),hr(18,`bx-stack`,5)(19,`button`,6),xo(`click`,function(){return a.refreshDevice()}),zA(20,`Refresh detection`),$r()()()(),hr(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),zA(25,`Apple device`),$r(),hr(26,`dd`),zA(27),$r()(),hr(28,`div`)(29,`dt`),zA(30,`Android device`),$r(),hr(31,`dd`),zA(32),$r()(),hr(33,`div`)(34,`dt`),zA(35,`Windows desktop`),$r(),hr(36,`dd`),zA(37),$r()(),hr(38,`div`)(39,`dt`),zA(40,`Linux or Unix desktop`),$r(),hr(41,`dd`),zA(42),$r()(),hr(43,`div`)(44,`dt`),zA(45,`Unknown mobile OS`),$r(),hr(46,`dd`),zA(47),$r()()()()(),Oa(48,`bx-alert`,8),$r()),d&2&&(zo(`gap`,5),cd(3),zo(`gap`,4),cd(2),qk(a.deviceCategory()),cd(),zo(`text`,a.orientation()+` screen`)(`focusable`,!1),cd(6),qk(a.deviceState().desktopOS??`Not detected`),cd(5),qk(a.deviceState().mobileOS??`Not detected`),cd(10),qk(a.deviceState().isAppleDevice?`Yes`:`No`),cd(5),qk(a.deviceState().isAndroidDevice?`Yes`:`No`),cd(5),qk(a.deviceState().isWindowsDesktop?`Yes`:`No`),cd(5),qk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),cd(5),qk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[hl,we,vl,Cl,wl,pl],styles:[`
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