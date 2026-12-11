import{t as Et}from"./chunk-BscLfkYN.js";import{I as o,t as A}from"./main-MEEFEWGM.js";import"./chunk-Ch9Kc6_F.js";import{D as hn,l as Ne}from"./chunk-D2L1ZTWt.js";import"./chunk-BWddZ0rk.js";import{K as ml,Q as ol,Y as nl,b as Xs,j as el,k as dl,m as Qi,z as hn$1}from"./chunk-DZJgBHVi.js";import{An as VC,Jn as Xm,Mt as Lo,No as xD,Or as br,Pn as W,Qt as P1,R as F,Ti as hr,U as Fr,Ur as eA,Wa as rR,Xa as rl,Y as Gl,Yr as ed,ba as ob,ca as nb,cn as Ql,gt as Jl,ha as oA,io as sb,ka as pr,ln as Qm,so as sk,wa as ol$1,wi as ho,x as Br}from"./chunk-CYvHp0iB.js";var G=l=>[`/utilities`,l];var J=(l,s)=>s.id;function X(l,s){if(l&1&&(pr(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,21),ed(3,`bx-icon`,22)(4,`bx-tag`,23),Fr(),pr(5,`p`),P1(6),Fr(),pr(7,`code`),P1(8),Fr()(),pr(9,`a`,24),P1(10,` Explore utility `),ed(11,`bx-icon`,25),Fr()()),l&2){let r=s.$implicit;hr(`title`,r.title)(`headingLevel`,2),Gl(),hr(`gap`,4),Gl(),hr(`gap`,3),Gl(),hr(`name`,r.icon),Gl(),hr(`focusable`,!1),Gl(2),sk(r.description),Gl(2),sk(r.symbol),Gl(),hr(`routerLink`,sb(10,G,r.id)),br(`aria-label`,`Explore `+r.title)}}function Y(l,s){if(l&1){let r=ob();ed(0,`bx-alert`,26),pr(1,`button`,16),ho(`click`,function(){ol$1(r);let m=Br();return rl(m.query.set(``))}),P1(2,`Clear search`),Fr()}}var V=class l{borderDemo=W(void 0);query=W(``);examples=F(()=>{let s=this.query().trim().toLowerCase();return o.filter(r=>!s||`${r.title} ${r.description} ${r.symbol}`.toLowerCase().includes(s))});static ɵfac=function(r){return new(r||l)};static ɵcmp=Lo({type:l,selectors:[[`app-utilities`]],decls:47,vars:11,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`utility-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-labelledby`,`utility-border-heading`,1,`playground-content-section`],[`id`,`utility-border-heading`],[`direction`,`horizontal`,3,`gap`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`border-demo`,3,`bxBorder`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`routerLink`,`/components/side-panel`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`]],template:function(r,o){r&1&&(pr(0,`bx-page-container`),ed(1,`bx-page-header`,0),pr(2,`bx-stack`,1)(3,`bx-search-input`,2),ho(`valueChange`,function(H){return o.query.set(H??``)}),Fr(),pr(4,`p`,3),P1(5),Fr()(),pr(6,`bx-stack`,4)(7,`bx-grid`,5),Xm(8,X,12,12,`bx-card`,6,J),Fr(),Ql(10,Y,3,0),ed(11,`bx-alert`,7),pr(12,`section`,8)(13,`h2`,9),P1(14,`Scroll boundaries and progressive rendering`),Fr(),ed(15,`app-infinite-scroll-examples`),Fr(),pr(16,`section`,10)(17,`h2`,11),P1(18,`Owned popup interactions`),Fr(),pr(19,`p`),P1(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Fr(),pr(21,`a`,12),P1(22,`Explore nested menu actions`),Fr()(),pr(23,`section`,13)(24,`h2`,14),P1(25,`Token-based borders`),Fr(),pr(26,`p`),P1(27,`Apply shared border tokens to native content. Select a preset to inspect its unique edges and live configuration.`),Fr(),pr(28,`bx-stack`,15)(29,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!0,width:`2`,style:`solid`,radius:`lg`})}),P1(30,` All edges `),Fr(),pr(31,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!0,width:`3`,style:`dashed`,radius:`md`,sides:[`left`,`bottom`]})}),P1(32,` Left and bottom `),Fr(),pr(33,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!1})}),P1(34,`Hide border`),Fr(),pr(35,`button`,16),ho(`click`,function(){return o.borderDemo.set(void 0)}),P1(36,`Reset`),Fr()(),pr(37,`div`,17),P1(38,`The same border configuration works on Blocks surfaces and native content.`),Fr(),pr(39,`pre`)(40,`code`),P1(41),eA(42,`json`),Fr()(),pr(43,`a`,18),P1(44,`Explore component border controls`),Fr()(),pr(45,`section`,19),ed(46,`app-readme`,20),Fr()()()),r&2&&(Gl(2),hr(`gap`,3),Gl(),hr(`value`,o.query()),Gl(2),nb(``,o.examples().length,` utilities`),Gl(),hr(`gap`,6),Gl(),hr(`gap`,4),Gl(),Qm(o.examples()),Gl(2),Jl(o.examples().length?-1:10),Gl(18),hr(`gap`,2),Gl(9),hr(`bxBorder`,o.borderDemo()),Gl(4),sk(oA(42,9,o.borderDemo())))},dependencies:[VC,ml,hn$1,el,Ne,nl,ol,xD,A,Qi,hn,dl,Xs,Et,rR],styles:[`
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