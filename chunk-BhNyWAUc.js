import{o as Me}from"./chunk-gHPaGVRc.js";import"./chunk-oENCvbHP.js";import{L as el,_ as Qs,ct as sl,l as Ks,st as rl}from"./chunk-DA6C_2zG.js";import{Ar as b,B as G,Ci as he,Ct as Kt,Ki as kd,Mn as W,Na as pr,No as xi,Nr as bo,Pa as q,R as Fr,Yt as Po,dt as Jl,fa as nk,hn as T1,o as $l,wi as hr,zn as Ws}from"./chunk-Cgwd0_gM.js";var k=class p{destroyRef=b(he);deviceTypeService=b(Ws);document=b(q);deviceState=G(this.deviceTypeService.getDeviceState());deviceCategory=W(()=>{let o=this.deviceState();return o.isTablet?`Tablet`:o.isMobile?`Mobile`:`Desktop`});orientation=W(()=>this.deviceState().isLandscapeOrientation()?`Landscape`:`Portrait`);constructor(){Kt(()=>{let o=this.document.defaultView?.screen.orientation;this.refreshDevice(),o&&xi(o,`change`).pipe(kd(this.destroyRef)).subscribe(()=>this.refreshDevice())})}refreshDevice(){this.deviceState.set(this.deviceTypeService.getDeviceState())}static ɵfac=function(d){return new(d||p)};static ɵcmp=Po({type:p,selectors:[[`app-device`]],decls:49,vars:12,consts:[[3,`gap`],[`minColumnWidth`,`16rem`],[`title`,`Device snapshot`],[`data-device-category`,``,1,`metric`],[`leadingIcon`,`smartphone`,`data-orientation`,``,3,`text`,`focusable`],[`direction`,`horizontal`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`title`,`Platform hints`],[`title`,`Device identity and viewport size are separate`,`message`,`Resizing a desktop window changes its viewport, while its device category stays desktop. This demo refreshes on screen orientation changes; you can also refresh it manually.`]],template:function(d,a){d&1&&(pr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`p`,3),T1(5),Fr(),Jl(6,`bx-tag`,4),pr(7,`dl`)(8,`div`)(9,`dt`),T1(10,`Desktop OS`),Fr(),pr(11,`dd`),T1(12),Fr()(),pr(13,`div`)(14,`dt`),T1(15,`Mobile OS`),Fr(),pr(16,`dd`),T1(17),Fr()()(),pr(18,`bx-stack`,5)(19,`button`,6),bo(`click`,function(){return a.refreshDevice()}),T1(20,`Refresh detection`),Fr()()()(),pr(21,`bx-card`,7)(22,`dl`)(23,`div`)(24,`dt`),T1(25,`Apple device`),Fr(),pr(26,`dd`),T1(27),Fr()(),pr(28,`div`)(29,`dt`),T1(30,`Android device`),Fr(),pr(31,`dd`),T1(32),Fr()(),pr(33,`div`)(34,`dt`),T1(35,`Windows desktop`),Fr(),pr(36,`dd`),T1(37),Fr()(),pr(38,`div`)(39,`dt`),T1(40,`Linux or Unix desktop`),Fr(),pr(41,`dd`),T1(42),Fr()(),pr(43,`div`)(44,`dt`),T1(45,`Unknown mobile OS`),Fr(),pr(46,`dd`),T1(47),Fr()()()()(),Jl(48,`bx-alert`,8),Fr()),d&2&&(hr(`gap`,5),$l(3),hr(`gap`,4),$l(2),nk(a.deviceCategory()),$l(),hr(`text`,a.orientation()+` screen`)(`focusable`,!1),$l(6),nk(a.deviceState().desktopOS??`Not detected`),$l(5),nk(a.deviceState().mobileOS??`Not detected`),$l(10),nk(a.deviceState().isAppleDevice?`Yes`:`No`),$l(5),nk(a.deviceState().isAndroidDevice?`Yes`:`No`),$l(5),nk(a.deviceState().isWindowsDesktop?`Yes`:`No`),$l(5),nk(a.deviceState().isLinuxOrUnixDesktop?`Yes`:`No`),$l(5),nk(a.deviceState().isUnknownMobileDevice?`Yes`:`No`))},dependencies:[Qs,Me,el,rl,sl,Ks],styles:[`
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