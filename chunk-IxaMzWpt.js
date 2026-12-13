import{t as Et}from"./chunk-AvQvJB7n.js";import{o as N}from"./chunk-D6fje_Sz.js";import{O as o}from"./main-U2ONR3X7.js";import"./chunk-NWU2Ahf4.js";import{E as hn,G as we}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{S as Rl,V as hl,Z as pl,_ as Mn,at as vl,it as ur,lt as wl,o as Cl}from"./chunk-C_aPgau2.js";import{Ar as cR,Fn as X$1,Ii as iR,Io as xo,La as r_,Lo as xr,Lt as Oa,Mr as cd,Na as qk,Oi as hl$1,P as Eb,Pa as qo,Qi as lN,Qo as zo,Yo as zA,Zt as Ra,d as $r,dn as Tb,f as Ab,g as B,ki as hr,kt as Na,rt as Ib,tt as Ho,v as CD,x as Cb,yi as gl}from"./chunk-D30htLlX.js";var G=l=>[`/utilities`,l];var J=(l,s)=>s.id;function X(l,s){if(l&1&&(hr(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,21),Oa(3,`bx-icon`,22)(4,`bx-tag`,23),$r(),hr(5,`p`),zA(6),$r(),hr(7,`code`),zA(8),$r()(),hr(9,`a`,24),zA(10,` Explore utility `),Oa(11,`bx-icon`,25),$r()()),l&2){let r=s.$implicit;zo(`title`,r.title)(`headingLevel`,2),cd(),zo(`gap`,4),cd(),zo(`gap`,3),cd(),zo(`name`,r.icon),cd(),zo(`focusable`,!1),cd(2),qk(r.description),cd(2),qk(r.symbol),cd(),zo(`routerLink`,Ab(10,G,r.id)),xr(`aria-label`,`Explore `+r.title)}}function Y(l,s){if(l&1){let r=Ib();Oa(0,`bx-alert`,26),hr(1,`button`,16),xo(`click`,function(){hl$1(r);let m=qo();return gl(m.query.set(``))}),zA(2,`Clear search`),$r()}}var V=class l{borderDemo=X$1(void 0);query=X$1(``);examples=B(()=>{let s=this.query().trim().toLowerCase();return o.filter(r=>!s||`${r.title} ${r.description} ${r.symbol}`.toLowerCase().includes(s))});static ɵfac=function(r){return new(r||l)};static ɵcmp=Ho({type:l,selectors:[[`app-utilities`]],decls:47,vars:11,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`utility-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-labelledby`,`utility-border-heading`,1,`playground-content-section`],[`id`,`utility-border-heading`],[`direction`,`horizontal`,3,`gap`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`border-demo`,3,`bxBorder`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`routerLink`,`/components/side-panel`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`]],template:function(r,o){r&1&&(hr(0,`bx-page-container`),Oa(1,`bx-page-header`,0),hr(2,`bx-stack`,1)(3,`bx-search-input`,2),xo(`valueChange`,function(H){return o.query.set(H??``)}),$r(),hr(4,`p`,3),zA(5),$r()(),hr(6,`bx-stack`,4)(7,`bx-grid`,5),Eb(8,X,12,12,`bx-card`,6,J),$r(),Ra(10,Y,3,0),Oa(11,`bx-alert`,7),hr(12,`section`,8)(13,`h2`,9),zA(14,`Scroll boundaries and progressive rendering`),$r(),Oa(15,`app-infinite-scroll-examples`),$r(),hr(16,`section`,10)(17,`h2`,11),zA(18,`Owned popup interactions`),$r(),hr(19,`p`),zA(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),$r(),hr(21,`a`,12),zA(22,`Explore nested menu actions`),$r()(),hr(23,`section`,13)(24,`h2`,14),zA(25,`Token-based borders`),$r(),hr(26,`p`),zA(27,`Apply shared border tokens to native content. Select a preset to inspect its unique edges and live configuration.`),$r(),hr(28,`bx-stack`,15)(29,`button`,16),xo(`click`,function(){return o.borderDemo.set({visible:!0,width:`2`,style:`solid`,radius:`lg`})}),zA(30,` All edges `),$r(),hr(31,`button`,16),xo(`click`,function(){return o.borderDemo.set({visible:!0,width:`3`,style:`dashed`,radius:`md`,sides:[`left`,`bottom`]})}),zA(32,` Left and bottom `),$r(),hr(33,`button`,16),xo(`click`,function(){return o.borderDemo.set({visible:!1})}),zA(34,`Hide border`),$r(),hr(35,`button`,16),xo(`click`,function(){return o.borderDemo.set(void 0)}),zA(36,`Reset`),$r()(),hr(37,`div`,17),zA(38,`The same border configuration works on Blocks surfaces and native content.`),$r(),hr(39,`pre`)(40,`code`),zA(41),iR(42,`json`),$r()(),hr(43,`a`,18),zA(44,`Explore component border controls`),$r()(),hr(45,`section`,19),Oa(46,`app-readme`,20),$r()()()),r&2&&(cd(2),zo(`gap`,3),cd(),zo(`value`,o.query()),cd(2),Tb(``,o.examples().length,` utilities`),cd(),zo(`gap`,6),cd(),zo(`gap`,4),cd(),Cb(o.examples()),cd(2),Na(o.examples().length?-1:10),cd(18),zo(`gap`,2),cd(9),zo(`bxBorder`,o.borderDemo()),cd(4),qk(cR(42,9,o.borderDemo())))},dependencies:[CD,Rl,Mn,hl,we,vl,Cl,r_,N,ur,hn,wl,pl,Et,lN],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.utility-toolbar[_ngcontent-%COMP%] {
  min-inline-size: 0;
  padding-block: var(--%NS%bx-space-3, 0.75rem);
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
.utility-search[_ngcontent-%COMP%] {
  inline-size: 100%;
  max-inline-size: 32rem;
}
.result-count[_ngcontent-%COMP%] {
  flex-shrink: 0;
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.utility-card[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-5, 1.25rem);
}
.utility-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  line-height: 1.65;
}
.utility-card[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  font-size: 0.8125rem;
}
.utility-card[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-brand);
}
.utility-documentation[_ngcontent-%COMP%] {
  min-inline-size: 0;
  margin-block-start: var(--%NS%bx-space-4, 1rem);
}
.border-demo[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-4, 1rem);
  background: var(--%NS%bx-bg-surface);
}`]})};export{V as Utilities};