import{t as Et}from"./chunk-Dc-2EaWH.js";import{a as o,t as S}from"./main-UGAC7E2K.js";import"./chunk-P4pitgWj.js";import{o as Me,z as pn}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{P as bn,R as el,_ as Qs,ct as rl,i as Gi,rt as pl,u as Ks,ut as sl}from"./chunk-CKcB48DR.js";import{$n as Xl,Aa as q,Bi as jr,Oa as pr,Qt as Oo,Tt as Kl,Vr as cr,ao as tb,dr as Ym,fa as nk,ga as ob,ht as Jm,kn as Ul,ln as Ql,lo as tl,ri as el$1,si as fD,tn as Pr,ui as fo,vn as T1,vo as ur,wn as U,yr as Zm}from"./chunk-BaxAIo72.js";var V=r=>[`/utilities`,r];var W=(r,o)=>o.id;function B(r,o){if(r&1&&(cr(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,15),Ql(3,`bx-icon`,16)(4,`bx-tag`,17),jr(),cr(5,`p`),T1(6),jr(),cr(7,`code`),T1(8),jr()(),cr(9,`a`,18),T1(10,` Explore utility `),Ql(11,`bx-icon`,19),jr()()),r&2){let e=o.$implicit;pr(`title`,e.title)(`headingLevel`,2),Ul(),pr(`gap`,4),Ul(),pr(`gap`,3),Ul(),pr(`name`,e.icon),Ul(),pr(`focusable`,!1),Ul(2),nk(e.description),Ul(2),nk(e.symbol),Ul(),pr(`routerLink`,ob(10,V,e.id)),ur(`aria-label`,`Explore `+e.title)}}function G(r,o){if(r&1){let e=Jm();Ql(0,`bx-alert`,20),cr(1,`button`,21),fo(`click`,function(){el$1(e);let d=Pr();return tl(d.query.set(``))}),T1(2,`Clear search`),jr()}}var j=class r{query=q(``);examples=U(()=>{let o$1=this.query().trim().toLowerCase();return o.filter(e=>!o$1||`${e.title} ${e.description} ${e.symbol}`.toLowerCase().includes(o$1))});static ɵfac=function(e){return new(e||r)};static ɵcmp=Oo({type:r,selectors:[[`app-utilities`]],decls:25,vars:6,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`catalog-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(e,c){e&1&&(cr(0,`bx-page-container`),Ql(1,`bx-page-header`,0),cr(2,`bx-stack`,1)(3,`bx-search-input`,2),fo(`valueChange`,function(R){return c.query.set(R??``)}),jr(),cr(4,`p`,3),T1(5),jr()(),cr(6,`bx-stack`,4)(7,`bx-grid`,5),Ym(8,B,12,12,`bx-card`,6,W),jr(),Kl(10,G,3,0),Ql(11,`bx-alert`,7),cr(12,`section`,8)(13,`h2`,9),T1(14,`Scroll boundaries and progressive rendering`),jr(),Ql(15,`app-infinite-scroll-examples`),jr(),cr(16,`section`,10)(17,`h2`,11),T1(18,`Owned popup interactions`),jr(),cr(19,`p`),T1(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),jr(),cr(21,`a`,12),T1(22,`Explore nested menu actions`),jr()(),cr(23,`section`,13),Ql(24,`app-readme`,14),jr()()()),e&2&&(Ul(2),pr(`gap`,3),Ul(),pr(`value`,c.query()),Ul(2),tb(``,c.examples().length,` utilities`),Ul(),pr(`gap`,6),Ul(),pr(`gap`,4),Ul(),Zm(c.examples()),Ul(2),Xl(c.examples().length?-1:10))},dependencies:[pl,bn,Qs,Me,el,rl,fD,S,Gi,pn,sl,Ks,Et],styles:[`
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