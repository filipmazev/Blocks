import{R as el,_ as Qs,ct as rl,u as Ks,ut as sl}from"./chunk-BNXUTiF9.js";import{Cn as V1,Ei as jd,Et as Lo,J as G,Ra as rb,Vr as db,Wn as Yl,Wr as dk,_r as b,ir as a1,pa as od,q as Fr,ta as nb,wr as br,x as Br,xo as ur}from"./chunk-DtCsjIPm.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&od(0,`bx-tag`,7),o&2){let a=l.$implicit,r=Br();br(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(ur(0,`span`,10),V1(1),Fr()),o&2){let a=l.$implicit;Yl(),dk(a)}}var k=class o{windowDimensionsService=b(jd);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=G(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=Lo({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(ur(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),V1(4,`Viewport width`),Fr(),ur(5,`p`,2),V1(6),ur(7,`small`),V1(8,`px`),Fr()(),ur(9,`p`),V1(10,`CSS pixels`),Fr()(),ur(11,`bx-card`)(12,`p`),V1(13,`Viewport height`),Fr(),ur(14,`p`,3),V1(15),ur(16,`small`),V1(17,`px`),Fr()(),ur(18,`p`),V1(19,`CSS pixels`),Fr()(),ur(20,`bx-card`)(21,`p`),V1(22,`Current breakpoint`),Fr(),ur(23,`p`,4),V1(24),Fr(),ur(25,`p`),V1(26),Fr()()(),ur(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),V1(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),Fr(),ur(31,`bx-stack`,6),rb(32,N,1,5,`bx-tag`,7,M),Fr(),ur(34,`dl`)(35,`div`)(36,`dt`),V1(37,`Mobile viewport (below md)`),Fr(),ur(38,`dd`),V1(39),Fr()(),ur(40,`div`)(41,`dt`),V1(42,`Between md and xl`),Fr(),ur(43,`dd`),V1(44),Fr()(),ur(45,`div`)(46,`dt`),V1(47,`At least lg`),Fr(),ur(48,`dd`),V1(49),Fr()()()()(),ur(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),V1(54),Fr(),V1(55),Fr(),ur(56,`bx-grid`,9),rb(57,O,2,1,`span`,10,a1),Fr()()(),od(59,`bx-alert`,11),Fr()),a&2&&(br(`gap`,5),Yl(6),db(``,r.windowDimensionsService.dimensions().width,` `),Yl(9),db(``,r.windowDimensionsService.dimensions().height,` `),Yl(9),dk(r.windowDimensionsService.currentBreakpoint()??`SSR`),Yl(2),db(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),Yl(2),br(`gap`,4),Yl(3),br(`wrap`,!0)(`gap`,2),Yl(),nb(r.breakpointEntries),Yl(7),dk(r.windowDimensionsService.isMobile()?`Yes`:`No`),Yl(5),dk(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),Yl(5),dk(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),Yl(2),br(`gap`,4),Yl(3),db(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),Yl(),db(` selects `,r.columns(),` columns. `),Yl(),br(`columns`,r.columns())(`gap`,3),Yl(),nb(r.previewItems))},dependencies:[Qs,el,rl,sl,Ks],styles:[`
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