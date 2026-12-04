import{G as nl,O as Zs,c as Gs,f as Js,y as Us}from"./chunk-C6kU8PfA.js";import{$r as bk,Ar as Zd,Ba as qo,Gr as b,Li as hd,O as Cb,Oi as gb,Or as Yr,Pr as Zr,Z as FT,_o as vr,ai as cd,it as G,uo as vb,wi as gA,wo as wr}from"./chunk-DGJKZNg7.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&hd(0,`bx-tag`,7),o&2){let a=l.$implicit,r=Zr();wr(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(vr(0,`span`,10),gA(1),Yr()),o&2){let a=l.$implicit;cd(),bk(a)}}var k=class o{windowDimensionsService=b(Zd);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=G(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=qo({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(vr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),gA(4,`Viewport width`),Yr(),vr(5,`p`,2),gA(6),vr(7,`small`),gA(8,`px`),Yr()(),vr(9,`p`),gA(10,`CSS pixels`),Yr()(),vr(11,`bx-card`)(12,`p`),gA(13,`Viewport height`),Yr(),vr(14,`p`,3),gA(15),vr(16,`small`),gA(17,`px`),Yr()(),vr(18,`p`),gA(19,`CSS pixels`),Yr()(),vr(20,`bx-card`)(21,`p`),gA(22,`Current breakpoint`),Yr(),vr(23,`p`,4),gA(24),Yr(),vr(25,`p`),gA(26),Yr()()(),vr(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),gA(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),Yr(),vr(31,`bx-stack`,6),gb(32,N,1,5,`bx-tag`,7,M),Yr(),vr(34,`dl`)(35,`div`)(36,`dt`),gA(37,`Mobile viewport (below md)`),Yr(),vr(38,`dd`),gA(39),Yr()(),vr(40,`div`)(41,`dt`),gA(42,`Between md and xl`),Yr(),vr(43,`dd`),gA(44),Yr()(),vr(45,`div`)(46,`dt`),gA(47,`At least lg`),Yr(),vr(48,`dd`),gA(49),Yr()()()()(),vr(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),gA(54),Yr(),gA(55),Yr(),vr(56,`bx-grid`,9),gb(57,O,2,1,`span`,10,FT),Yr()()(),hd(59,`bx-alert`,11),Yr()),a&2&&(wr(`gap`,5),cd(6),Cb(``,r.windowDimensionsService.dimensions().width,` `),cd(9),Cb(``,r.windowDimensionsService.dimensions().height,` `),cd(9),bk(r.windowDimensionsService.currentBreakpoint()??`SSR`),cd(2),Cb(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),cd(2),wr(`gap`,4),cd(3),wr(`wrap`,!0)(`gap`,2),cd(),vb(r.breakpointEntries),cd(7),bk(r.windowDimensionsService.isMobile()?`Yes`:`No`),cd(5),bk(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),cd(5),bk(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),cd(2),wr(`gap`,4),cd(3),Cb(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),cd(),Cb(` selects `,r.columns(),` columns. `),cd(),wr(`columns`,r.columns())(`gap`,3),cd(),vb(r.previewItems))},dependencies:[Gs,Zs,Js,nl,Us],styles:[`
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