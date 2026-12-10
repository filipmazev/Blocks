import{n as l}from"./chunk-DS2-hL1-.js";import{d as Ne,i as Di}from"./chunk-D-6WYO3n.js";import"./chunk-BBVWztu7.js";import{C as Xi,L as el,_ as Qs,ct as sl,st as rl}from"./chunk-B5RB7wwv.js";import{B as G,Ei as iC,Gt as Oh,Lo as ya,Mn as W,Na as pr,Nr as bo,R as Fr,Yt as Po,dt as Jl,fa as nk,hn as T1,o as $l,vt as Kb,wi as hr,zi as jh,zr as ci,zt as Nh}from"./chunk-BJtuBEJz.js";var w=class p{colorTokens=l;restoredPalette=Kb(`cobalt-azure`)??`Unrecognized palette`;unknownPalette=Kb(`unknown-palette`)??`Unrecognized palette`;colorToken=G(`primary`);cssVariable=W(()=>Oh(this.colorToken()));complementaryToken=W(()=>iC(this.colorToken()));invertedToken=W(()=>jh(this.colorToken()));paletteToken=W(()=>ci(this.colorToken()));themedColor=W(()=>Nh({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Po({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(pr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),bo(`valueChange`,function(E){return o.setColorToken(E)}),Fr(),Jl(5,`div`,4),pr(6,`code`),T1(7),Fr(),pr(8,`p`),T1(9,`The swatch follows the active theme. Token mappings below remain available as text.`),Fr(),pr(10,`a`,5),T1(11,`Explore the complete token catalog`),Fr()()(),pr(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),T1(16,`Palette token`),Fr(),pr(17,`dd`),T1(18),Fr()(),pr(19,`div`)(20,`dt`),T1(21,`Complementary token`),Fr(),pr(22,`dd`),T1(23),Fr()(),pr(24,`div`)(25,`dt`),T1(26,`Inverted palette token`),Fr(),pr(27,`dd`),T1(28),Fr()(),pr(29,`div`)(30,`dt`),T1(31,`Recognizes light/dark object`),Fr(),pr(32,`dd`),T1(33),Fr()(),pr(34,`div`)(35,`dt`),T1(36,`Restore cobalt-azure`),Fr(),pr(37,`dd`),T1(38),Fr()(),pr(39,`div`)(40,`dt`),T1(41,`Restore unknown-palette`),Fr(),pr(42,`dd`),T1(43),Fr()()()()(),Jl(44,`bx-alert`,7),Fr()),l&2&&(hr(`gap`,5),$l(3),hr(`gap`,4),$l(),hr(`options`,o.colorTokens)(`value`,o.colorToken()),$l(),ya(`background`,o.cssVariable()),$l(2),nk(o.cssVariable()),$l(11),nk(o.paletteToken()?`Yes`:`No`),$l(5),nk(o.complementaryToken()),$l(5),nk(o.invertedToken()),$l(5),nk(o.themedColor()?`Yes`:`No`),$l(5),nk(o.restoredPalette),$l(5),nk(o.unknownPalette))},dependencies:[Qs,Ne,el,rl,Xi,Di,sl],styles:[`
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