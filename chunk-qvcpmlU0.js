import{t as Et}from"./chunk-Diknn7kW.js";import{a as S,c as o}from"./main-P4KDDUZS.js";import"./chunk-0z5u0k7l.js";import{g as _e,y as an}from"./chunk-Xs0YH_Si.js";import{D as Ws,F as al,J as js,M as Ys,U as el,d as Gs,t as $i}from"./chunk-CVrnVlZ5.js";import{$r as dd,Co as vr,D as Cb,Ir as aD,P as Db,Pt as Ko,Ro as yA,To as wb,Ur as bk,Wr as bl,Yi as ko,b as Br,et as G,fa as nd,go as vb,gr as W$1,hi as gb,ko as wo,kr as Zo,sa as ml,so as ud,wa as pd,xo as vo}from"./chunk-DMbKGKSa.js";var R=r=>[`/utilities`,r];var V=(r,o)=>o.id;function W(r,o){if(r&1&&(vo(0,`bx-card`,6)(1,`bx-stack`,1)(2,`bx-stack`,15),pd(3,`bx-icon`,16)(4,`bx-tag`,17),Ko(),vo(5,`p`),yA(6),Ko(),vo(7,`code`),yA(8),Ko()(),vo(9,`a`,18),yA(10,` Explore utility `),pd(11,`bx-icon`,19),Ko()()),r&2){let e=o.$implicit;wo(`title`,e.title)(`headingLevel`,2),nd(),wo(`gap`,4),nd(),wo(`gap`,3),nd(),wo(`name`,e.icon),nd(),wo(`focusable`,!1),nd(2),bk(e.description),nd(2),bk(e.symbol),nd(),wo(`routerLink`,Db(10,R,e.id)),ko(`aria-label`,`Explore `+e.title)}}function B(r,o){if(r&1){let e=wb();pd(0,`bx-alert`,20),vo(1,`button`,21),vr(`click`,function(){ml(e);let d=Zo();return bl(d.query.set(``))}),yA(2,`Clear search`),Ko()}}var F=class r{query=G(``);examples=W$1(()=>{let o$1=this.query().trim().toLowerCase();return o.filter(e=>!o$1||`${e.title} ${e.description} ${e.symbol}`.toLowerCase().includes(o$1))});static ɵfac=function(e){return new(e||r)};static ɵcmp=Br({type:r,selectors:[[`app-utilities`]],decls:24,vars:6,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[3,`gap`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,3,`gap`],[`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(e,c){e&1&&(vo(0,`bx-page-container`,0)(1,`bx-stack`,1)(2,`bx-stack`,2)(3,`bx-search-input`,3),vr(`valueChange`,function(j){return c.query.set(j??``)}),Ko(),vo(4,`p`,4),yA(5),Ko()(),vo(6,`bx-grid`,5),gb(7,W,12,12,`bx-card`,6,V),Ko(),dd(9,B,3,0),pd(10,`bx-alert`,7),vo(11,`section`,8)(12,`h2`,9),yA(13,`Scroll boundaries and progressive rendering`),Ko(),pd(14,`app-infinite-scroll-examples`),Ko(),vo(15,`section`,10)(16,`h2`,11),yA(17,`Owned popup interactions`),Ko(),vo(18,`p`),yA(19,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Ko(),vo(20,`a`,12),yA(21,`Explore nested menu actions`),Ko()(),vo(22,`section`,13),pd(23,`app-readme`,14),Ko()()()),e&2&&(nd(),wo(`gap`,6),nd(),wo(`gap`,3),nd(),wo(`value`,c.query()),nd(2),Cb(``,c.examples().length,` utilities`),nd(),wo(`gap`,4),nd(),vb(c.examples()),nd(2),ud(c.examples().length?-1:9))},dependencies:[al,Ws,_e,Gs,Ys,aD,S,$i,an,el,js,Et],styles:[`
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