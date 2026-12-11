import{t as Et}from"./chunk-aWyo4F_Y.js";import{I as o,t as A}from"./main-LJVZLG37.js";import"./chunk-CeHDUO5Y.js";import{D as hn,l as Ne}from"./chunk-Bk7dbfT1.js";import"./chunk-Co1n3LgV.js";import{K as ml,Q as ol,Y as nl,b as Xs,j as el,k as dl,m as Qi,z as hn$1}from"./chunk-DxkDE0Dc.js";import{$t as Ql,An as W,Ct as L1,Gr as ed,H as Fr,Hn as Xm,Ka as rl,L as F,La as rA,Ot as Lo,Qa as sb,Ro as yD,Sr as br,X as Gl,Zi as mr,bi as ik,en as Qm,et as HC,ha as ob,ho as ur,ia as nR,kt as Lr,mt as Jl,oa as nb,ro as tA,ui as ho,ya as ol$1}from"./chunk-3aguDioN.js";var G=l=>[`/utilities`,l];var J=(l,s)=>s.id;function X(l,s){if(l&1&&(ur(0,`bx-card`,6)(1,`bx-stack`,4)(2,`bx-stack`,21),ed(3,`bx-icon`,22)(4,`bx-tag`,23),Lr(),ur(5,`p`),L1(6),Lr(),ur(7,`code`),L1(8),Lr()(),ur(9,`a`,24),L1(10,` Explore utility `),ed(11,`bx-icon`,25),Lr()()),l&2){let r=s.$implicit;br(`title`,r.title)(`headingLevel`,2),Gl(),br(`gap`,4),Gl(),br(`gap`,3),Gl(),br(`name`,r.icon),Gl(),br(`focusable`,!1),Gl(2),ik(r.description),Gl(2),ik(r.symbol),Gl(),br(`routerLink`,sb(10,G,r.id)),mr(`aria-label`,`Explore `+r.title)}}function Y(l,s){if(l&1){let r=ob();ed(0,`bx-alert`,26),ur(1,`button`,16),ho(`click`,function(){ol$1(r);let m=Fr();return rl(m.query.set(``))}),L1(2,`Clear search`),Lr()}}var V=class l{borderDemo=W(void 0);query=W(``);examples=F(()=>{let s=this.query().trim().toLowerCase();return o.filter(r=>!s||`${r.title} ${r.description} ${r.symbol}`.toLowerCase().includes(s))});static ɵfac=function(r){return new(r||l)};static ɵcmp=Lo({type:l,selectors:[[`app-utilities`]],decls:47,vars:11,consts:[[`pageDescription`,`Explore viewport signals, device detection, scroll locking, and shared helpers through focused examples.`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`utility-toolbar`,3,`gap`],[`glassiness`,`auto`,`ariaLabel`,`Search utilities`,`placeholder`,`Search utilities or API names…`,`subscriptSizing`,`dynamic`,1,`utility-search`,3,`valueChange`,`value`],[`role`,`status`,1,`result-count`],[3,`gap`],[`minColumnWidth`,`20rem`,3,`gap`],[1,`utility-card`,3,`title`,`headingLevel`],[`title`,`Explore the foundations`,`message`,`All examples follow your active Blocks theme. Each utility has a dedicated demo and guide in the Utilities navigation.`],[`aria-labelledby`,`utility-scroll-heading`,1,`playground-content-section`],[`id`,`utility-scroll-heading`],[`aria-labelledby`,`utility-popup-heading`,1,`playground-content-section`],[`id`,`utility-popup-heading`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/components/menu-item`],[`aria-labelledby`,`utility-border-heading`,1,`playground-content-section`],[`id`,`utility-border-heading`],[`direction`,`horizontal`,3,`gap`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[1,`border-demo`,3,`bxBorder`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`routerLink`,`/components/side-panel`],[`aria-label`,`Utilities guide and coverage`,1,`utility-documentation`],[`path`,`projects/playground/src/app/components/screens/utilities/README.md`],[`direction`,`horizontal`,`align`,`center`,3,`gap`],[`size`,`24`,3,`name`],[`text`,`Core`,`size`,`small`,`color`,`neutral`,3,`focusable`],[`bxCardFooter`,``,`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`16`],[`title`,`No utilities found`,`message`,`Try another name or clear your search to browse all utilities.`]],template:function(r,o){r&1&&(ur(0,`bx-page-container`),ed(1,`bx-page-header`,0),ur(2,`bx-stack`,1)(3,`bx-search-input`,2),ho(`valueChange`,function(H){return o.query.set(H??``)}),Lr(),ur(4,`p`,3),L1(5),Lr()(),ur(6,`bx-stack`,4)(7,`bx-grid`,5),Xm(8,X,12,12,`bx-card`,6,J),Lr(),Ql(10,Y,3,0),ed(11,`bx-alert`,7),ur(12,`section`,8)(13,`h2`,9),L1(14,`Scroll boundaries and progressive rendering`),Lr(),ed(15,`app-infinite-scroll-examples`),Lr(),ur(16,`section`,10)(17,`h2`,11),L1(18,`Owned popup interactions`),Lr(),ur(19,`p`),L1(20,`The shared containsOverlayTarget helper keeps nested context surfaces owned by their parent menu.`),Lr(),ur(21,`a`,12),L1(22,`Explore nested menu actions`),Lr()(),ur(23,`section`,13)(24,`h2`,14),L1(25,`Token-based borders`),Lr(),ur(26,`p`),L1(27,`Apply shared border tokens to native content. Select a preset to inspect its unique edges and live configuration.`),Lr(),ur(28,`bx-stack`,15)(29,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!0,width:`2`,style:`solid`,radius:`lg`})}),L1(30,` All edges `),Lr(),ur(31,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!0,width:`3`,style:`dashed`,radius:`md`,sides:[`left`,`bottom`]})}),L1(32,` Left and bottom `),Lr(),ur(33,`button`,16),ho(`click`,function(){return o.borderDemo.set({visible:!1})}),L1(34,`Hide border`),Lr(),ur(35,`button`,16),ho(`click`,function(){return o.borderDemo.set(void 0)}),L1(36,`Reset`),Lr()(),ur(37,`div`,17),L1(38,`The same border configuration works on Blocks surfaces and native content.`),Lr(),ur(39,`pre`)(40,`code`),L1(41),tA(42,`json`),Lr()(),ur(43,`a`,18),L1(44,`Explore component border controls`),Lr()(),ur(45,`section`,19),ed(46,`app-readme`,20),Lr()()()),r&2&&(Gl(2),br(`gap`,3),Gl(),br(`value`,o.query()),Gl(2),nb(``,o.examples().length,` utilities`),Gl(),br(`gap`,6),Gl(),br(`gap`,4),Gl(),Qm(o.examples()),Gl(2),Jl(o.examples().length?-1:10),Gl(18),br(`gap`,2),Gl(9),br(`bxBorder`,o.borderDemo()),Gl(4),ik(rA(42,9,o.borderDemo())))},dependencies:[HC,ml,hn$1,el,Ne,nl,ol,yD,A,Qi,hn,dl,Xs,Et,nR],styles:[`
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