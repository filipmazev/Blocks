import{t as Et}from"./chunk-CmI3IExC.js";import{a as o,t as S}from"./main-K6PULZTV.js";import"./chunk-BmNaCnSA.js";import{d as Ne,w as gn}from"./chunk-D-6WYO3n.js";import"./chunk-BBVWztu7.js";import{C as Xi,H as gn$1,L as el,_ as Qs,ct as sl,l as Ks,rt as pl,st as rl}from"./chunk-B5RB7wwv.js";import{B as G$1,C as Br,Mn as W$1,Na as pr,Nr as bo,Pr as br,R as Fr,Ya as rb,Yn as Xl,Yt as Po,_a as ob,bt as Km,dt as Jl,fa as nk,hn as T1,hr as Zm,mo as tl,o as $l,ri as eb,rn as Ql,si as fD,wi as hr,xa as ol}from"./chunk-BJtuBEJz.js";var V=r=>[`/utilities`,r];var W=(r,o)=>o.id;function B(r,o){if(r&1&&(pr(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,15),Jl(3,`bx-icon`,16)(4,`bx-tag`,17),Fr(),pr(5,`p`),T1(6),Fr(),pr(7,`code`),T1(8),Fr()(),pr(9,`a`,18),T1(10,` Explore utility `),Jl(11,`bx-icon`,19),Fr()()),r&2){let e=o.$implicit;hr(`title`,e.title)(`headingLevel`,2),$l(),hr(`gap`,4),$l(),hr(`gap`,3),$l(),hr(`name`,e.icon),$l(),hr(`focusable`,!1),$l(2),nk(e.description),$l(2),nk(e.symbol),$l(),hr(`routerLink`,rb(10,V,e.id)),br(`aria-label`,`Explore `+e.title)}}function G(r,o){if(r&1){let e=eb();Jl(0,`bx-alert`,20),pr(1,`button`,21),bo(`click`,function(){tl(e);let d=Br();return ol(d.query.set(``))}),T1(2,`Clear search`),Fr()}}var j=class r{query=G$1(``);examples=W$1(()=>{let o$1=this.query().trim().toLowerCase();return o.filter(e=>!o$1||`${e.title} ${e.description} ${e.symbol}`.toLowerCase().includes(o$1))});static ɵfac=function(e){return new(e||r)};static ɵcmp=Po({type:r,selectors:[[`app-utilities`]],decls:25,vars:6,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`catalog-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(e,c){e&1&&(pr(0,`bx-page-container`),Jl(1,`bx-page-header`,0),pr(2,`bx-stack`,1)(3,`bx-search-input`,2),bo(`valueChange`,function(R){return c.query.set(R??``)}),Fr(),pr(4,`p`,3),T1(5),Fr()(),pr(6,`bx-stack`,4)(7,`bx-grid`,5),Zm(8,B,12,12,`bx-card`,6,W),Fr(),Xl(10,G,3,0),Jl(11,`bx-alert`,7),pr(12,`section`,8)(13,`h2`,9),T1(14,`Scroll boundaries and progressive rendering`),Fr(),Jl(15,`app-infinite-scroll-examples`),Fr(),pr(16,`section`,10)(17,`h2`,11),T1(18,`Owned popup interactions`),Fr(),pr(19,`p`),T1(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Fr(),pr(21,`a`,12),T1(22,`Explore nested menu actions`),Fr()(),pr(23,`section`,13),Jl(24,`app-readme`,14),Fr()()()),e&2&&($l(2),hr(`gap`,3),$l(),hr(`value`,c.query()),$l(2),ob(``,c.examples().length,` utilities`),$l(),hr(`gap`,6),$l(),hr(`gap`,4),$l(),Km(c.examples()),$l(2),Ql(c.examples().length?-1:10))},dependencies:[pl,gn$1,Qs,Ne,el,rl,fD,S,Xi,gn,sl,Ks,Et],styles:[`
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