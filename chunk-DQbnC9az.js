import{l as Ne}from"./chunk-Bk7dbfT1.js";import{a as Sn,d as xn}from"./chunk-Co1n3LgV.js";import{ft as zt}from"./chunk-DxkDE0Dc.js";import{$t as Ql,Ct as L1,Da as pr,F as Ek,Gr as ed,H as Fr,Ka as rl,L as F,Ot as Lo,Pa as qs,Sr as br,Vn as Xl,X as Gl,fi as ht,ha as ob,ho as ur,kt as Lr,ma as oR,mt as Jl,ui as ho,ya as ol}from"./chunk-3aguDioN.js";function O(e,t){e&1&&qs(0)}function D(e,t){if(e&1&&(ur(0,`div`,1),Xl(1,O,1,0,`ng-container`,4),Lr()),e&2){let n=Fr();Gl(),br(`ngComponentOutlet`,n.browser.value())(`ngComponentOutletInputs`,n.browserInputs())}}function R(e,t){if(e&1){let n=ob();ur(0,`div`,2)(1,`p`,5),L1(2,`The catalog could not be loaded.`),Lr(),ur(3,`button`,6),ho(`click`,function(){ol(n);let s=Fr();return rl(s.browser.reload())}),L1(4,`Retry loading catalog`),Lr()()}}function N(e,t){e&1&&(ur(0,`div`,2),ed(1,`bx-loading-spinner`,7),Lr())}function P(e,t){if(e&1){let n=ob();ur(0,`div`,8)(1,`button`,6),ho(`click`,function(){ol(n);let s=Fr();return rl(s.close())}),L1(2,`Close catalog`),Lr()()}}var I=class e extends xn{browser=Ek({params:()=>this.data.catalog,loader:async({params:t})=>t===`icons`?(await import(`./chunk-qn2IMpNO.js`)).IconBrowser:(await import(`./chunk-BT7t0VOP.js`)).TokenBrowser});browserInputs=F(()=>this.data.catalog===`tokens`?{embedded:!0,filters:this.data.filters??{}}:{embedded:!0});static ɵfac=(()=>{let t;return function(o){return(t||(t=pr(e)))(o||e)}})();static ɵcmp=Lo({type:e,selectors:[[`app-catalog-browser-modal`]],features:[ht],decls:5,vars:1,consts:[[1,`catalog-viewport`],[1,`catalog-content`],[1,`catalog-state`],[`class`,`catalog-actions`,4,`appModalFooter`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[`role`,`alert`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`label`,`Loading catalog`],[1,`catalog-actions`]],template:function(n,o){n&1&&(ur(0,`div`,0),Ql(1,D,2,2,`div`,1)(2,R,5,0,`div`,2)(3,N,2,0,`div`,2),Lr(),Xl(4,P,3,0,`div`,3)),n&2&&(Gl(),Jl(o.browser.hasValue()?1:o.browser.error()?2:3))},dependencies:[Ne,zt,Sn,oR],styles:[`
[_nghost-%COMP%] {
  min-inline-size: 0;
  min-block-size: 0;
}
.catalog-viewport[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  inline-size: min(76rem, 100dvw - 5rem);
  block-size: min(44rem, 70dvh);
  min-inline-size: 0;
  min-block-size: 0;
}
.catalog-actions[_ngcontent-%COMP%] {
  display: flex;
  inline-size: 100%;
  justify-content: flex-end;
}
.catalog-content[_ngcontent-%COMP%] {
  contain: layout paint;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
}
.catalog-state[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-4, 1rem);
  block-size: 100%;
  box-sizing: border-box;
  place-content: center;
  justify-items: center;
  padding: var(--%NS%bx-space-2, 0.5rem);
}
@media (max-width: 768px) {
  .catalog-viewport[_ngcontent-%COMP%] {
    inline-size: 100%;
    block-size: min(44rem, 60dvh);
  }
}`]})};export{I as CatalogBrowserModal};