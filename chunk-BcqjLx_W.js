import{l as Ne}from"./chunk-D2L1ZTWt.js";import{d as xn,u as vn}from"./chunk-BWddZ0rk.js";import{ft as zt}from"./chunk-DZJgBHVi.js";import{Ei as ht,Mo as wk,Mt as Lo,Qt as P1,R as F,Ti as hr,U as Fr,Xa as rl,Y as Gl,Yr as ed,Zo as zs,ba as ob,cn as Ql,fo as tR,gt as Jl,ka as pr,oi as fr,qn as Xl,wa as ol,wi as ho,x as Br}from"./chunk-CYvHp0iB.js";function O(e,t){e&1&&zs(0)}function D(e,t){if(e&1&&(pr(0,`div`,1),Xl(1,O,1,0,`ng-container`,4),Fr()),e&2){let n=Br();Gl(),hr(`ngComponentOutlet`,n.browser.value())(`ngComponentOutletInputs`,n.browserInputs())}}function R(e,t){if(e&1){let n=ob();pr(0,`div`,2)(1,`p`,5),P1(2,`The catalog could not be loaded.`),Fr(),pr(3,`button`,6),ho(`click`,function(){ol(n);let s=Br();return rl(s.browser.reload())}),P1(4,`Retry loading catalog`),Fr()()}}function N(e,t){e&1&&(pr(0,`div`,2),ed(1,`bx-loading-spinner`,7),Fr())}function P(e,t){if(e&1){let n=ob();pr(0,`div`,8)(1,`button`,6),ho(`click`,function(){ol(n);let s=Br();return rl(s.close())}),P1(2,`Close catalog`),Fr()()}}var I=class e extends vn{browser=wk({params:()=>this.data.catalog,loader:async({params:t})=>t===`icons`?(await import(`./chunk-BUTC7LW1.js`)).IconBrowser:(await import(`./chunk-BbeEfkx2.js`)).TokenBrowser});browserInputs=F(()=>this.data.catalog===`tokens`?{embedded:!0,filters:this.data.filters??{}}:{embedded:!0});static ɵfac=(()=>{let t;return function(o){return(t||(t=fr(e)))(o||e)}})();static ɵcmp=Lo({type:e,selectors:[[`app-catalog-browser-modal`]],features:[ht],decls:5,vars:1,consts:[[1,`catalog-viewport`],[1,`catalog-content`],[1,`catalog-state`],[`class`,`catalog-actions`,4,`appModalFooter`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[`role`,`alert`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`label`,`Loading catalog`],[1,`catalog-actions`]],template:function(n,o){n&1&&(pr(0,`div`,0),Ql(1,D,2,2,`div`,1)(2,R,5,0,`div`,2)(3,N,2,0,`div`,2),Fr(),Xl(4,P,3,0,`div`,3)),n&2&&(Gl(),Jl(o.browser.hasValue()?1:o.browser.error()?2:3))},dependencies:[Ne,zt,xn,tR],styles:[`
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