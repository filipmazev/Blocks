import{D as Ws,J as js,M as Ys,U as el,d as Gs}from"./chunk-BmcYL5SB.js";import{Eo as wo,Fo as yA,Hr as bk,Lr as b,O as Cb,Sa as pd,_i as gb,_r as W,b as Br,do as vb,dt as HT,go as vo,i as $d,kr as Zo,kt as Ko,ua as nd}from"./chunk-F3bNGpzU.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&pd(0,`bx-tag`,7),o&2){let a=l.$implicit,r=Zo();wo(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(vo(0,`span`,10),yA(1),Ko()),o&2){let a=l.$implicit;nd(),bk(a)}}var k=class o{windowDimensionsService=b($d);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=W(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=Br({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(vo(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),yA(4,`Viewport width`),Ko(),vo(5,`p`,2),yA(6),vo(7,`small`),yA(8,`px`),Ko()(),vo(9,`p`),yA(10,`CSS pixels`),Ko()(),vo(11,`bx-card`)(12,`p`),yA(13,`Viewport height`),Ko(),vo(14,`p`,3),yA(15),vo(16,`small`),yA(17,`px`),Ko()(),vo(18,`p`),yA(19,`CSS pixels`),Ko()(),vo(20,`bx-card`)(21,`p`),yA(22,`Current breakpoint`),Ko(),vo(23,`p`,4),yA(24),Ko(),vo(25,`p`),yA(26),Ko()()(),vo(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),yA(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),Ko(),vo(31,`bx-stack`,6),gb(32,N,1,5,`bx-tag`,7,M),Ko(),vo(34,`dl`)(35,`div`)(36,`dt`),yA(37,`Mobile viewport (below md)`),Ko(),vo(38,`dd`),yA(39),Ko()(),vo(40,`div`)(41,`dt`),yA(42,`Between md and xl`),Ko(),vo(43,`dd`),yA(44),Ko()(),vo(45,`div`)(46,`dt`),yA(47,`At least lg`),Ko(),vo(48,`dd`),yA(49),Ko()()()()(),vo(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),yA(54),Ko(),yA(55),Ko(),vo(56,`bx-grid`,9),gb(57,O,2,1,`span`,10,HT),Ko()()(),pd(59,`bx-alert`,11),Ko()),a&2&&(wo(`gap`,5),nd(6),Cb(``,r.windowDimensionsService.dimensions().width,` `),nd(9),Cb(``,r.windowDimensionsService.dimensions().height,` `),nd(9),bk(r.windowDimensionsService.currentBreakpoint()??`SSR`),nd(2),Cb(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),nd(2),wo(`gap`,4),nd(3),wo(`wrap`,!0)(`gap`,2),nd(),vb(r.breakpointEntries),nd(7),bk(r.windowDimensionsService.isMobile()?`Yes`:`No`),nd(5),bk(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),nd(5),bk(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),nd(2),wo(`gap`,4),nd(3),Cb(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),nd(),Cb(` selects `,r.columns(),` columns. `),nd(),wo(`columns`,r.columns())(`gap`,3),nd(),vb(r.previewItems))},dependencies:[Ws,Gs,Ys,el,js],styles:[`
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
}`]})};export{k as Viewport};