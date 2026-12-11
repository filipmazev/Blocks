import{n as l}from"./chunk-DS2-hL1-.js";import{l as Ne,r as Ei}from"./chunk-Bk7dbfT1.js";import"./chunk-Co1n3LgV.js";import{Q as ol,Y as nl,j as el,k as dl,m as Qi}from"./chunk-DxkDE0Dc.js";import{An as W,Ca as pC,Ct as L1,Ei as jh,Gr as ed,Ir as di,Kt as Ph,L as F,Ot as Lo,Qt as Qb,Sr as br,Wt as On,X as Gl,bi as ik,ho as ur,kt as Lr,ui as ho,zn as Xa}from"./chunk-3aguDioN.js";var w=class p{colorTokens=l;restoredPalette=Qb(`cobalt-azure`)??`Unrecognized palette`;unknownPalette=Qb(`unknown-palette`)??`Unrecognized palette`;colorToken=W(`primary`);cssVariable=F(()=>Xa(this.colorToken()));complementaryToken=F(()=>pC(this.colorToken()));invertedToken=F(()=>Ph(this.colorToken()));paletteToken=F(()=>di(this.colorToken()));themedColor=F(()=>jh({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Lo({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(ur(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),ho(`valueChange`,function(E){return o.setColorToken(E)}),Lr(),ed(5,`div`,4),ur(6,`code`),L1(7),Lr(),ur(8,`p`),L1(9,`The swatch follows the active theme. Token mappings below remain available as text.`),Lr(),ur(10,`a`,5),L1(11,`Explore the complete token catalog`),Lr()()(),ur(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),L1(16,`Palette token`),Lr(),ur(17,`dd`),L1(18),Lr()(),ur(19,`div`)(20,`dt`),L1(21,`Complementary token`),Lr(),ur(22,`dd`),L1(23),Lr()(),ur(24,`div`)(25,`dt`),L1(26,`Inverted palette token`),Lr(),ur(27,`dd`),L1(28),Lr()(),ur(29,`div`)(30,`dt`),L1(31,`Recognizes light/dark object`),Lr(),ur(32,`dd`),L1(33),Lr()(),ur(34,`div`)(35,`dt`),L1(36,`Restore cobalt-azure`),Lr(),ur(37,`dd`),L1(38),Lr()(),ur(39,`div`)(40,`dt`),L1(41,`Restore unknown-palette`),Lr(),ur(42,`dd`),L1(43),Lr()()()()(),ed(44,`bx-alert`,7),Lr()),l&2&&(br(`gap`,5),Gl(3),br(`gap`,4),Gl(),br(`options`,o.colorTokens)(`value`,o.colorToken()),Gl(),On(`background`,o.cssVariable()),Gl(2),ik(o.cssVariable()),Gl(11),ik(o.paletteToken()?`Yes`:`No`),Gl(5),ik(o.complementaryToken()),Gl(5),ik(o.invertedToken()),Gl(5),ik(o.themedColor()?`Yes`:`No`),Gl(5),ik(o.restoredPalette),Gl(5),ik(o.unknownPalette))},dependencies:[el,Ne,nl,ol,Qi,Ei,dl],styles:[`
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
}`]})};export{w as ColorTokens};