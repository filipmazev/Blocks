import{n as l}from"./chunk-DS2-hL1-.js";import{o as Me,r as Ii}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{R as el,_ as Qs,ct as rl,i as Gi,ut as sl}from"./chunk-BNXUTiF9.js";import{Cn as V1,Et as Lo,G as Fh,J as G,No as wa,Ur as di,Wn as Yl,Wr as dk,di as ho,pa as od,q as Fr,ra as nh,si as hC,t as $,wn as Vh,wr as br,xo as ur,y as Bh}from"./chunk-DtCsjIPm.js";var w=class p{colorTokens=l;restoredPalette=nh(`cobalt-azure`)??`Unrecognized palette`;unknownPalette=nh(`unknown-palette`)??`Unrecognized palette`;colorToken=$(`primary`);cssVariable=G(()=>Bh(this.colorToken()));complementaryToken=G(()=>hC(this.colorToken()));invertedToken=G(()=>Vh(this.colorToken()));paletteToken=G(()=>di(this.colorToken()));themedColor=G(()=>Fh({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Lo({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(ur(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),ho(`valueChange`,function(E){return o.setColorToken(E)}),Fr(),od(5,`div`,4),ur(6,`code`),V1(7),Fr(),ur(8,`p`),V1(9,`The swatch follows the active theme. Token mappings below remain available as text.`),Fr(),ur(10,`a`,5),V1(11,`Explore the complete token catalog`),Fr()()(),ur(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),V1(16,`Palette token`),Fr(),ur(17,`dd`),V1(18),Fr()(),ur(19,`div`)(20,`dt`),V1(21,`Complementary token`),Fr(),ur(22,`dd`),V1(23),Fr()(),ur(24,`div`)(25,`dt`),V1(26,`Inverted palette token`),Fr(),ur(27,`dd`),V1(28),Fr()(),ur(29,`div`)(30,`dt`),V1(31,`Recognizes light/dark object`),Fr(),ur(32,`dd`),V1(33),Fr()(),ur(34,`div`)(35,`dt`),V1(36,`Restore cobalt-azure`),Fr(),ur(37,`dd`),V1(38),Fr()(),ur(39,`div`)(40,`dt`),V1(41,`Restore unknown-palette`),Fr(),ur(42,`dd`),V1(43),Fr()()()()(),od(44,`bx-alert`,7),Fr()),l&2&&(br(`gap`,5),Yl(3),br(`gap`,4),Yl(),br(`options`,o.colorTokens)(`value`,o.colorToken()),Yl(),wa(`background`,o.cssVariable()),Yl(2),dk(o.cssVariable()),Yl(11),dk(o.paletteToken()?`Yes`:`No`),Yl(5),dk(o.complementaryToken()),Yl(5),dk(o.invertedToken()),Yl(5),dk(o.themedColor()?`Yes`:`No`),Yl(5),dk(o.restoredPalette),Yl(5),dk(o.unknownPalette))},dependencies:[Qs,Me,el,rl,Gi,Ii,sl],styles:[`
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