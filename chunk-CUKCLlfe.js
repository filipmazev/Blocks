import{Q as ol,Y as nl,b as Xs,j as el,k as dl}from"./chunk-DxkDE0Dc.js";import{Ct as L1,Gr as ed,H as Fr,Hn as Xm,L as F,Ot as Lo,Qi as n1,Sr as br,X as Gl,bi as ik,en as Qm,ho as ur,kt as Lr,oa as nb,vr as b,zt as Nd}from"./chunk-3aguDioN.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&ed(0,`bx-tag`,7),o&2){let a=l.$implicit,r=Fr();br(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(ur(0,`span`,10),L1(1),Lr()),o&2){let a=l.$implicit;Gl(),ik(a)}}var k=class o{windowDimensionsService=b(Nd);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=F(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=Lo({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(ur(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),L1(4,`Viewport width`),Lr(),ur(5,`p`,2),L1(6),ur(7,`small`),L1(8,`px`),Lr()(),ur(9,`p`),L1(10,`CSS pixels`),Lr()(),ur(11,`bx-card`)(12,`p`),L1(13,`Viewport height`),Lr(),ur(14,`p`,3),L1(15),ur(16,`small`),L1(17,`px`),Lr()(),ur(18,`p`),L1(19,`CSS pixels`),Lr()(),ur(20,`bx-card`)(21,`p`),L1(22,`Current breakpoint`),Lr(),ur(23,`p`,4),L1(24),Lr(),ur(25,`p`),L1(26),Lr()()(),ur(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),L1(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),Lr(),ur(31,`bx-stack`,6),Xm(32,N,1,5,`bx-tag`,7,M),Lr(),ur(34,`dl`)(35,`div`)(36,`dt`),L1(37,`Mobile viewport (below md)`),Lr(),ur(38,`dd`),L1(39),Lr()(),ur(40,`div`)(41,`dt`),L1(42,`Between md and xl`),Lr(),ur(43,`dd`),L1(44),Lr()(),ur(45,`div`)(46,`dt`),L1(47,`At least lg`),Lr(),ur(48,`dd`),L1(49),Lr()()()()(),ur(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),L1(54),Lr(),L1(55),Lr(),ur(56,`bx-grid`,9),Xm(57,O,2,1,`span`,10,n1),Lr()()(),ed(59,`bx-alert`,11),Lr()),a&2&&(br(`gap`,5),Gl(6),nb(``,r.windowDimensionsService.dimensions().width,` `),Gl(9),nb(``,r.windowDimensionsService.dimensions().height,` `),Gl(9),ik(r.windowDimensionsService.currentBreakpoint()??`SSR`),Gl(2),nb(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),Gl(2),br(`gap`,4),Gl(3),br(`wrap`,!0)(`gap`,2),Gl(),Qm(r.breakpointEntries),Gl(7),ik(r.windowDimensionsService.isMobile()?`Yes`:`No`),Gl(5),ik(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),Gl(5),ik(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),Gl(2),br(`gap`,4),Gl(3),nb(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),Gl(),nb(` selects `,r.columns(),` columns. `),Gl(),br(`columns`,r.columns())(`gap`,3),Gl(),Qm(r.previewItems))},dependencies:[el,nl,ol,dl,Xs],styles:[`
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