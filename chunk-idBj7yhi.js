import{n as l}from"./chunk-DS2-hL1-.js";import{h as _e,z as vi}from"./chunk-BGU01457.js";import{G as nl,O as Zs,Y as qi,c as Gs,f as Js}from"./chunk-BqaHTH1U.js";import{$r as bk,Ao as xh,Ba as qo,Ho as yi,Hr as aC,Li as hd,Or as Yr,_o as vr,ai as cd,da as ko,eo as tg,it as G,pi as eg,qt as Ma,t as $,wi as gA,wo as wr,wt as Jh}from"./chunk-BYREE6oR.js";var w=class p{colorTokens=l;restoredPalette=xh(`carbon-cobalt`)??`Unrecognized palette`;unknownPalette=xh(`unknown-palette`)??`Unrecognized palette`;colorToken=$(`primary`);cssVariable=G(()=>eg(this.colorToken()));complementaryToken=G(()=>aC(this.colorToken()));invertedToken=G(()=>tg(this.colorToken()));paletteToken=G(()=>yi(this.colorToken()));themedColor=G(()=>Jh({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=qo({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(vr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),ko(`valueChange`,function(E){return o.setColorToken(E)}),Yr(),hd(5,`div`,4),vr(6,`code`),gA(7),Yr(),vr(8,`p`),gA(9,`The swatch follows the active theme. Token mappings below remain available as text.`),Yr(),vr(10,`a`,5),gA(11,`Explore the complete token catalog`),Yr()()(),vr(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),gA(16,`Palette token`),Yr(),vr(17,`dd`),gA(18),Yr()(),vr(19,`div`)(20,`dt`),gA(21,`Complementary token`),Yr(),vr(22,`dd`),gA(23),Yr()(),vr(24,`div`)(25,`dt`),gA(26,`Inverted palette token`),Yr(),vr(27,`dd`),gA(28),Yr()(),vr(29,`div`)(30,`dt`),gA(31,`Recognizes light/dark object`),Yr(),vr(32,`dd`),gA(33),Yr()(),vr(34,`div`)(35,`dt`),gA(36,`Restore carbon-cobalt`),Yr(),vr(37,`dd`),gA(38),Yr()(),vr(39,`div`)(40,`dt`),gA(41,`Restore unknown-palette`),Yr(),vr(42,`dd`),gA(43),Yr()()()()(),hd(44,`bx-alert`,7),Yr()),l&2&&(wr(`gap`,5),cd(3),wr(`gap`,4),cd(),wr(`options`,o.colorTokens)(`value`,o.colorToken()),cd(),Ma(`background`,o.cssVariable()),cd(2),bk(o.cssVariable()),cd(11),bk(o.paletteToken()?`Yes`:`No`),cd(5),bk(o.complementaryToken()),cd(5),bk(o.invertedToken()),cd(5),bk(o.themedColor()?`Yes`:`No`),cd(5),bk(o.restoredPalette),cd(5),bk(o.unknownPalette))},dependencies:[Gs,_e,Zs,Js,qi,vi,nl],styles:[`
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