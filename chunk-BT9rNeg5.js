import{n as l}from"./chunk-DS2-hL1-.js";import{G as we,r as Ei}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{V as hl,at as vl,it as ur,lt as wl,o as Cl}from"./chunk-C_aPgau2.js";import{$n as ZC,Fn as X,Io as xo,Lt as Oa,Mr as cd,Na as qk,Pr as cg,Qo as zo,Yo as zA,Zo as zn,d as $r,g as B,jo as wi,ki as hr,po as uc,tt as Ho,vr as ag,w as Ch}from"./chunk-D30htLlX.js";var w=class p{colorTokens=l;restoredPalette=Ch(`cobalt-azure`)??`Unrecognized palette`;unknownPalette=Ch(`unknown-palette`)??`Unrecognized palette`;colorToken=X(`primary`);cssVariable=B(()=>uc(this.colorToken()));complementaryToken=B(()=>ZC(this.colorToken()));invertedToken=B(()=>cg(this.colorToken()));paletteToken=B(()=>wi(this.colorToken()));themedColor=B(()=>ag({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Ho({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(hr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),xo(`valueChange`,function(E){return o.setColorToken(E)}),$r(),Oa(5,`div`,4),hr(6,`code`),zA(7),$r(),hr(8,`p`),zA(9,`The swatch follows the active theme. Token mappings below remain available as text.`),$r(),hr(10,`a`,5),zA(11,`Explore the complete token catalog`),$r()()(),hr(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),zA(16,`Palette token`),$r(),hr(17,`dd`),zA(18),$r()(),hr(19,`div`)(20,`dt`),zA(21,`Complementary token`),$r(),hr(22,`dd`),zA(23),$r()(),hr(24,`div`)(25,`dt`),zA(26,`Inverted palette token`),$r(),hr(27,`dd`),zA(28),$r()(),hr(29,`div`)(30,`dt`),zA(31,`Recognizes light/dark object`),$r(),hr(32,`dd`),zA(33),$r()(),hr(34,`div`)(35,`dt`),zA(36,`Restore cobalt-azure`),$r(),hr(37,`dd`),zA(38),$r()(),hr(39,`div`)(40,`dt`),zA(41,`Restore unknown-palette`),$r(),hr(42,`dd`),zA(43),$r()()()()(),Oa(44,`bx-alert`,7),$r()),l&2&&(zo(`gap`,5),cd(3),zo(`gap`,4),cd(),zo(`options`,o.colorTokens)(`value`,o.colorToken()),cd(),zn(`background`,o.cssVariable()),cd(2),qk(o.cssVariable()),cd(11),qk(o.paletteToken()?`Yes`:`No`),cd(5),qk(o.complementaryToken()),cd(5),qk(o.invertedToken()),cd(5),qk(o.themedColor()?`Yes`:`No`),cd(5),qk(o.restoredPalette),cd(5),qk(o.unknownPalette))},dependencies:[hl,we,vl,Cl,ur,Ei,wl],styles:[`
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