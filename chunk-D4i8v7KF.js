import{V as hl,Z as pl,at as vl,lt as wl,o as Cl}from"./chunk-C_aPgau2.js";import{Lt as Oa,Mr as cd,Na as qk,P as Eb,Pa as qo,Qo as zo,Ti as h,Xi as lA,Yo as zA,d as $r,dn as Tb,g as B,ki as hr,qn as Yd,tt as Ho,x as Cb}from"./chunk-D30htLlX.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&Oa(0,`bx-tag`,7),o&2){let a=l.$implicit,r=qo();zo(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(hr(0,`span`,10),zA(1),$r()),o&2){let a=l.$implicit;cd(),qk(a)}}var k=class o{windowDimensionsService=h(Yd);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=B(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=Ho({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(hr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),zA(4,`Viewport width`),$r(),hr(5,`p`,2),zA(6),hr(7,`small`),zA(8,`px`),$r()(),hr(9,`p`),zA(10,`CSS pixels`),$r()(),hr(11,`bx-card`)(12,`p`),zA(13,`Viewport height`),$r(),hr(14,`p`,3),zA(15),hr(16,`small`),zA(17,`px`),$r()(),hr(18,`p`),zA(19,`CSS pixels`),$r()(),hr(20,`bx-card`)(21,`p`),zA(22,`Current breakpoint`),$r(),hr(23,`p`,4),zA(24),$r(),hr(25,`p`),zA(26),$r()()(),hr(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),zA(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),$r(),hr(31,`bx-stack`,6),Eb(32,N,1,5,`bx-tag`,7,M),$r(),hr(34,`dl`)(35,`div`)(36,`dt`),zA(37,`Mobile viewport (below md)`),$r(),hr(38,`dd`),zA(39),$r()(),hr(40,`div`)(41,`dt`),zA(42,`Between md and xl`),$r(),hr(43,`dd`),zA(44),$r()(),hr(45,`div`)(46,`dt`),zA(47,`At least lg`),$r(),hr(48,`dd`),zA(49),$r()()()()(),hr(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),zA(54),$r(),zA(55),$r(),hr(56,`bx-grid`,9),Eb(57,O,2,1,`span`,10,lA),$r()()(),Oa(59,`bx-alert`,11),$r()),a&2&&(zo(`gap`,5),cd(6),Tb(``,r.windowDimensionsService.dimensions().width,` `),cd(9),Tb(``,r.windowDimensionsService.dimensions().height,` `),cd(9),qk(r.windowDimensionsService.currentBreakpoint()??`SSR`),cd(2),Tb(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),cd(2),zo(`gap`,4),cd(3),zo(`wrap`,!0)(`gap`,2),cd(),Cb(r.breakpointEntries),cd(7),qk(r.windowDimensionsService.isMobile()?`Yes`:`No`),cd(5),qk(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),cd(5),qk(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),cd(2),zo(`gap`,4),cd(3),Tb(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),cd(),Tb(` selects `,r.columns(),` columns. `),cd(),zo(`columns`,r.columns())(`gap`,3),cd(),Cb(r.previewItems))},dependencies:[hl,vl,Cl,wl,pl],styles:[`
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