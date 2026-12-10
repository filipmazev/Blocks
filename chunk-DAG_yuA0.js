import{R as el,_ as Qs,ct as rl,u as Ks,ut as sl}from"./chunk-CKcB48DR.js";import{Bi as jr,Oa as pr,Qn as XT,Qt as Oo,Vr as cr,ao as tb,dr as Ym,fa as nk,jr as b,kn as Ul,ln as Ql,tn as Pr,u as Ad,vn as T1,wn as U,yr as Zm}from"./chunk-BaxAIo72.js";var M=(o,l)=>l[0];function N(o,l){if(o&1&&Ql(0,`bx-tag`,7),o&2){let a=l.$implicit,r=Pr();pr(`text`,a[0]+` · `+a[1]+` px`)(`color`,r.windowDimensionsService.currentBreakpoint()===a[0]?`primary`:`neutral`)(`leadingIcon`,r.windowDimensionsService.currentBreakpoint()===a[0]?`check`:void 0)(`ariaLabel`,a[0]+`: `+a[1]+` pixels`+(r.windowDimensionsService.currentBreakpoint()===a[0]?`, current`:``))(`focusable`,!1)}}function O(o,l){if(o&1&&(cr(0,`span`,10),T1(1),jr()),o&2){let a=l.$implicit;Ul(),nk(a)}}var k=class o{windowDimensionsService=b(Ad);breakpointEntries=Object.entries(this.windowDimensionsService.breakpoints);previewItems=[1,2,3,4,5,6];columns=U(()=>this.windowDimensionsService.resolveResponsiveValue({md:2,xl:3},1));static ɵfac=function(a){return new(a||o)};static ɵcmp=Oo({type:o,selectors:[[`app-viewport`]],decls:60,vars:16,consts:[[3,`gap`],[`minColumnWidth`,`12rem`],[`data-viewport-width`,``,1,`metric`],[1,`metric`],[`data-breakpoint`,``,1,`metric`],[`title`,`Shared breakpoint scale`],[`direction`,`horizontal`,`aria-label`,`Shared breakpoint minimums`,3,`wrap`,`gap`],[3,`text`,`color`,`leadingIcon`,`ariaLabel`,`focusable`],[`title`,`Responsive value`],[3,`columns`,`gap`],[1,`preview-cell`],[`message`,`Viewport signals describe the browser window. Use container-aware layout when a component has less available space.`]],template:function(a,r){a&1&&(cr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`)(3,`p`),T1(4,`Viewport width`),jr(),cr(5,`p`,2),T1(6),cr(7,`small`),T1(8,`px`),jr()(),cr(9,`p`),T1(10,`CSS pixels`),jr()(),cr(11,`bx-card`)(12,`p`),T1(13,`Viewport height`),jr(),cr(14,`p`,3),T1(15),cr(16,`small`),T1(17,`px`),jr()(),cr(18,`p`),T1(19,`CSS pixels`),jr()(),cr(20,`bx-card`)(21,`p`),T1(22,`Current breakpoint`),jr(),cr(23,`p`,4),T1(24),jr(),cr(25,`p`),T1(26),jr()()(),cr(27,`bx-card`,5)(28,`bx-stack`,0)(29,`p`),T1(30,`Resize the window or change browser zoom. The current breakpoint is marked with a check.`),jr(),cr(31,`bx-stack`,6),Ym(32,N,1,5,`bx-tag`,7,M),jr(),cr(34,`dl`)(35,`div`)(36,`dt`),T1(37,`Mobile viewport (below md)`),jr(),cr(38,`dd`),T1(39),jr()(),cr(40,`div`)(41,`dt`),T1(42,`Between md and xl`),jr(),cr(43,`dd`),T1(44),jr()(),cr(45,`div`)(46,`dt`),T1(47,`At least lg`),jr(),cr(48,`dd`),T1(49),jr()()()()(),cr(50,`bx-card`,8)(51,`bx-stack`,0)(52,`p`)(53,`code`),T1(54),jr(),T1(55),jr(),cr(56,`bx-grid`,9),Ym(57,O,2,1,`span`,10,XT),jr()()(),Ql(59,`bx-alert`,11),jr()),a&2&&(pr(`gap`,5),Ul(6),tb(``,r.windowDimensionsService.dimensions().width,` `),Ul(9),tb(``,r.windowDimensionsService.dimensions().height,` `),Ul(9),nk(r.windowDimensionsService.currentBreakpoint()??`SSR`),Ul(2),tb(`Minimum `,r.windowDimensionsService.currentBreakpointValue()??`Unavailable`,` px`),Ul(2),pr(`gap`,4),Ul(3),pr(`wrap`,!0)(`gap`,2),Ul(),Zm(r.breakpointEntries),Ul(7),nk(r.windowDimensionsService.isMobile()?`Yes`:`No`),Ul(5),nk(r.windowDimensionsService.isBetween(`md`,`xl`)?`Yes`:`No`),Ul(5),nk(r.windowDimensionsService.isAtLeast(`lg`)?`Yes`:`No`),Ul(2),pr(`gap`,4),Ul(3),tb(`resolveResponsiveValue(`,`{ md: 2, xl: 3 }`,`, 1)`),Ul(),tb(` selects `,r.columns(),` columns. `),Ul(),pr(`columns`,r.columns())(`gap`,3),Ul(),Zm(r.previewItems))},dependencies:[Qs,el,rl,sl,Ks],styles:[`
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