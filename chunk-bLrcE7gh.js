import{n as l}from"./chunk-DS2-hL1-.js";import{V as vi,g as _e}from"./chunk-Xs0YH_Si.js";import{D as Ws,M as Ys,U as el,d as Gs,t as $i}from"./chunk-CVrnVlZ5.js";import{$a as tg,Co as vr,La as rg,Mo as xh,Pt as Ko,Qr as dC,Ro as yA,Ur as bk,b as Br,et as G,fa as nd,gr as W,ii as eg,ko as wo,wa as pd,xo as vo,xt as Ia,yo as vi$1}from"./chunk-DMbKGKSa.js";var w=class p{colorTokens=l;restoredPalette=xh(`carbon-cobalt`)??`Unrecognized palette`;unknownPalette=xh(`unknown-palette`)??`Unrecognized palette`;colorToken=G(`primary`);cssVariable=W(()=>tg(this.colorToken()));complementaryToken=W(()=>dC(this.colorToken()));invertedToken=W(()=>rg(this.colorToken()));paletteToken=W(()=>vi$1(this.colorToken()));themedColor=W(()=>eg({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Br({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(vo(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),vr(`valueChange`,function(E){return o.setColorToken(E)}),Ko(),pd(5,`div`,4),vo(6,`code`),yA(7),Ko(),vo(8,`p`),yA(9,`The swatch follows the active theme. Token mappings below remain available as text.`),Ko(),vo(10,`a`,5),yA(11,`Explore the complete token catalog`),Ko()()(),vo(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),yA(16,`Palette token`),Ko(),vo(17,`dd`),yA(18),Ko()(),vo(19,`div`)(20,`dt`),yA(21,`Complementary token`),Ko(),vo(22,`dd`),yA(23),Ko()(),vo(24,`div`)(25,`dt`),yA(26,`Inverted palette token`),Ko(),vo(27,`dd`),yA(28),Ko()(),vo(29,`div`)(30,`dt`),yA(31,`Recognizes light/dark object`),Ko(),vo(32,`dd`),yA(33),Ko()(),vo(34,`div`)(35,`dt`),yA(36,`Restore carbon-cobalt`),Ko(),vo(37,`dd`),yA(38),Ko()(),vo(39,`div`)(40,`dt`),yA(41,`Restore unknown-palette`),Ko(),vo(42,`dd`),yA(43),Ko()()()()(),pd(44,`bx-alert`,7),Ko()),l&2&&(wo(`gap`,5),nd(3),wo(`gap`,4),nd(),wo(`options`,o.colorTokens)(`value`,o.colorToken()),nd(),Ia(`background`,o.cssVariable()),nd(2),bk(o.cssVariable()),nd(11),bk(o.paletteToken()?`Yes`:`No`),nd(5),bk(o.complementaryToken()),nd(5),bk(o.invertedToken()),nd(5),bk(o.themedColor()?`Yes`:`No`),nd(5),bk(o.restoredPalette),nd(5),bk(o.unknownPalette))},dependencies:[Ws,_e,Gs,Ys,$i,vi,el],styles:[`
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