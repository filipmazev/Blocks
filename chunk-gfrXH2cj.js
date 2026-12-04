import{t as Et}from"./chunk-INYFsurD.js";import{a as S,c as o}from"./main-QFS7H3X6.js";import"./chunk-DYLiBVlI.js";import{P as rn,h as _e}from"./chunk-BGU01457.js";import{$ as sl,G as nl,O as Zs,Y as qi,c as Gs,f as Js,y as Us}from"./chunk-BqaHTH1U.js";import{$r as bk,Ba as qo,Li as hd,Mo as xl,O as Cb,Oi as gb,Or as Yr,P as Db,Pr as Zr,Zr as bd,_o as vr,ai as cd,ba as nD,da as ko,fa as kr,ga as md,ho as vl,it as G,t as $,uo as vb,wi as gA,wo as wr,xo as wb}from"./chunk-BYREE6oR.js";var R=r=>[`/utilities`,r];var V=(r,o)=>o.id;function W(r,o){if(r&1&&(vr(0,`bx-card`,6)(1,`bx-stack`,1)(2,`bx-stack`,15),hd(3,`bx-icon`,16)(4,`bx-tag`,17),Yr(),vr(5,`p`),gA(6),Yr(),vr(7,`code`),gA(8),Yr()(),vr(9,`a`,18),gA(10,` Explore utility `),hd(11,`bx-icon`,19),Yr()()),r&2){let e=o.$implicit;wr(`title`,e.title)(`headingLevel`,2),cd(),wr(`gap`,4),cd(),wr(`gap`,3),cd(),wr(`name`,e.icon),cd(),wr(`focusable`,!1),cd(2),bk(e.description),cd(2),bk(e.symbol),cd(),wr(`routerLink`,Db(10,R,e.id)),kr(`aria-label`,`Explore `+e.title)}}function B(r,o){if(r&1){let e=wb();hd(0,`bx-alert`,20),vr(1,`button`,21),ko(`click`,function(){vl(e);let d=Zr();return xl(d.query.set(``))}),gA(2,`Clear search`),Yr()}}var F=class r{query=$(``);examples=G(()=>{let o$1=this.query().trim().toLowerCase();return o.filter(e=>!o$1||`${e.title} ${e.description} ${e.symbol}`.toLowerCase().includes(o$1))});static ɵfac=function(e){return new(e||r)};static ɵcmp=qo({type:r,selectors:[[`app-utilities`]],decls:24,vars:6,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[3,`gap`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,3,`gap`],[`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(e,c){e&1&&(vr(0,`bx-page-container`,0)(1,`bx-stack`,1)(2,`bx-stack`,2)(3,`bx-search-input`,3),ko(`valueChange`,function(j){return c.query.set(j??``)}),Yr(),vr(4,`p`,4),gA(5),Yr()(),vr(6,`bx-grid`,5),gb(7,W,12,12,`bx-card`,6,V),Yr(),md(9,B,3,0),hd(10,`bx-alert`,7),vr(11,`section`,8)(12,`h2`,9),gA(13,`Scroll boundaries and progressive rendering`),Yr(),hd(14,`app-infinite-scroll-examples`),Yr(),vr(15,`section`,10)(16,`h2`,11),gA(17,`Owned popup interactions`),Yr(),vr(18,`p`),gA(19,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Yr(),vr(20,`a`,12),gA(21,`Explore nested menu actions`),Yr()(),vr(22,`section`,13),hd(23,`app-readme`,14),Yr()()()),e&2&&(cd(),wr(`gap`,6),cd(),wr(`gap`,3),cd(),wr(`value`,c.query()),cd(2),Cb(``,c.examples().length,` utilities`),cd(),wr(`gap`,4),cd(),vb(c.examples()),cd(2),bd(c.examples().length?-1:9))},dependencies:[sl,Gs,_e,Zs,Js,nD,S,qi,rn,nl,Us,Et],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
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
}`]})};export{F as Utilities};