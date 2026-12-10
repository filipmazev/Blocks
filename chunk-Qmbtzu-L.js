import{t as Et}from"./chunk-CEmfBQH3.js";import{a as o,t as S}from"./main-5NW4XECT.js";import"./chunk-2OnQ2nIx.js";import{o as Me,z as pn}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{P as bn,R as el,_ as Qs,ct as rl,i as Gi,rt as pl,u as Ks,ut as sl}from"./chunk-BNXUTiF9.js";import{$a as sl$1,$r as ed,Cn as V1,Et as Lo,F as ED,J as G$1,Ra as rb,Vr as db,Wn as Yl,Wr as dk,_o as ub,di as ho,do as td,ia as nl,jr as cb,pa as od,q as Fr,qi as mr,t as $,ta as nb,wr as br,x as Br,xo as ur}from"./chunk-DtCsjIPm.js";var V=r=>[`/utilities`,r];var W=(r,o)=>o.id;function B(r,o){if(r&1&&(ur(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,15),od(3,`bx-icon`,16)(4,`bx-tag`,17),Fr(),ur(5,`p`),V1(6),Fr(),ur(7,`code`),V1(8),Fr()(),ur(9,`a`,18),V1(10,` Explore utility `),od(11,`bx-icon`,19),Fr()()),r&2){let e=o.$implicit;br(`title`,e.title)(`headingLevel`,2),Yl(),br(`gap`,4),Yl(),br(`gap`,3),Yl(),br(`name`,e.icon),Yl(),br(`focusable`,!1),Yl(2),dk(e.description),Yl(2),dk(e.symbol),Yl(),br(`routerLink`,ub(10,V,e.id)),mr(`aria-label`,`Explore `+e.title)}}function G(r,o){if(r&1){let e=cb();od(0,`bx-alert`,20),ur(1,`button`,21),ho(`click`,function(){nl(e);let d=Br();return sl$1(d.query.set(``))}),V1(2,`Clear search`),Fr()}}var j=class r{query=$(``);examples=G$1(()=>{let o$1=this.query().trim().toLowerCase();return o.filter(e=>!o$1||`${e.title} ${e.description} ${e.symbol}`.toLowerCase().includes(o$1))});static ɵfac=function(e){return new(e||r)};static ɵcmp=Lo({type:r,selectors:[[`app-utilities`]],decls:25,vars:6,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`catalog-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(e,c){e&1&&(ur(0,`bx-page-container`),od(1,`bx-page-header`,0),ur(2,`bx-stack`,1)(3,`bx-search-input`,2),ho(`valueChange`,function(R){return c.query.set(R??``)}),Fr(),ur(4,`p`,3),V1(5),Fr()(),ur(6,`bx-stack`,4)(7,`bx-grid`,5),rb(8,B,12,12,`bx-card`,6,W),Fr(),ed(10,G,3,0),od(11,`bx-alert`,7),ur(12,`section`,8)(13,`h2`,9),V1(14,`Scroll boundaries and progressive rendering`),Fr(),od(15,`app-infinite-scroll-examples`),Fr(),ur(16,`section`,10)(17,`h2`,11),V1(18,`Owned popup interactions`),Fr(),ur(19,`p`),V1(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Fr(),ur(21,`a`,12),V1(22,`Explore nested menu actions`),Fr()(),ur(23,`section`,13),od(24,`app-readme`,14),Fr()()()),e&2&&(Yl(2),br(`gap`,3),Yl(),br(`value`,c.query()),Yl(2),db(``,c.examples().length,` utilities`),Yl(),br(`gap`,6),Yl(),br(`gap`,4),Yl(),nb(c.examples()),Yl(2),td(c.examples().length?-1:10))},dependencies:[pl,bn,Qs,Me,el,rl,ED,S,Gi,pn,sl,Ks,Et],styles:[`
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
}`]})};export{j as Utilities};