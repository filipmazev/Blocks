import{n as l}from"./chunk-DS2-hL1-.js";import{o as Me,r as Ii}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{R as el,_ as Qs,ct as rl,i as Gi,ut as sl}from"./chunk-CKcB48DR.js";import{Aa as q,Bi as jr,Oa as pr,Or as ai,Qt as Oo,Ut as Nh,Vr as cr,Xt as Oh,_r as Zb,fa as nk,jo as xa,kn as Ul,ln as Ql,pn as Rh,ui as fo,vn as T1,wi as iC,wn as U}from"./chunk-BaxAIo72.js";var w=class p{colorTokens=l;restoredPalette=Zb(`cobalt-azure`)??`Unrecognized palette`;unknownPalette=Zb(`unknown-palette`)??`Unrecognized palette`;colorToken=q(`primary`);cssVariable=U(()=>Nh(this.colorToken()));complementaryToken=U(()=>iC(this.colorToken()));invertedToken=U(()=>Oh(this.colorToken()));paletteToken=U(()=>ai(this.colorToken()));themedColor=U(()=>Rh({light:this.colorToken(),dark:this.invertedToken()}));setColorToken(c){this.colorToken.set(c??`primary`)}static ɵfac=function(l){return new(l||p)};static ɵcmp=Oo({type:p,selectors:[[`app-color-tokens`]],decls:45,vars:13,consts:[[3,`gap`],[`minColumnWidth`,`18rem`],[`title`,`Choose a color token`],[`label`,`Color token`,3,`valueChange`,`options`,`value`],[`aria-hidden`,`true`,1,`token-swatch`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/tokens`],[`title`,`Helper results`],[`message`,`Companion and inverted mappings describe styling relationships. Check the contrast of your final foreground and background combination.`]],template:function(l,o){l&1&&(cr(0,`bx-stack`,0)(1,`bx-grid`,1)(2,`bx-card`,2)(3,`bx-stack`,0)(4,`bx-select`,3),fo(`valueChange`,function(E){return o.setColorToken(E)}),jr(),Ql(5,`div`,4),cr(6,`code`),T1(7),jr(),cr(8,`p`),T1(9,`The swatch follows the active theme. Token mappings below remain available as text.`),jr(),cr(10,`a`,5),T1(11,`Explore the complete token catalog`),jr()()(),cr(12,`bx-card`,6)(13,`dl`)(14,`div`)(15,`dt`),T1(16,`Palette token`),jr(),cr(17,`dd`),T1(18),jr()(),cr(19,`div`)(20,`dt`),T1(21,`Complementary token`),jr(),cr(22,`dd`),T1(23),jr()(),cr(24,`div`)(25,`dt`),T1(26,`Inverted palette token`),jr(),cr(27,`dd`),T1(28),jr()(),cr(29,`div`)(30,`dt`),T1(31,`Recognizes light/dark object`),jr(),cr(32,`dd`),T1(33),jr()(),cr(34,`div`)(35,`dt`),T1(36,`Restore cobalt-azure`),jr(),cr(37,`dd`),T1(38),jr()(),cr(39,`div`)(40,`dt`),T1(41,`Restore unknown-palette`),jr(),cr(42,`dd`),T1(43),jr()()()()(),Ql(44,`bx-alert`,7),jr()),l&2&&(pr(`gap`,5),Ul(3),pr(`gap`,4),Ul(),pr(`options`,o.colorTokens)(`value`,o.colorToken()),Ul(),xa(`background`,o.cssVariable()),Ul(2),nk(o.cssVariable()),Ul(11),nk(o.paletteToken()?`Yes`:`No`),Ul(5),nk(o.complementaryToken()),Ul(5),nk(o.invertedToken()),Ul(5),nk(o.themedColor()?`Yes`:`No`),Ul(5),nk(o.restoredPalette),Ul(5),nk(o.unknownPalette))},dependencies:[Qs,Me,el,rl,Gi,Ii,sl],styles:[`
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