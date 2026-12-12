import{G as we}from"./chunk-BkU5imhC.js";import{a as Sn,d as xn}from"./chunk-B4MvN8ZS.js";import{ft as zt}from"./chunk-Ry_gwk2q.js";import{$t as Ra,Jo as zA,Mt as Na,Oi as hl,Po as xo,Qo as zo,Si as gt,_ as B,at as Ib,bi as gr,ci as fd,d as $r,ja as qo,jr as cd,ki as hr,nt as Ho,pr as aN,to as ti,vi as gl,zi as iw,zt as Oa}from"./chunk-Bf0vmRqn.js";function O(e,t){e&1&&ti(0)}function D(e,t){if(e&1&&(hr(0,`div`,1),fd(1,O,1,0,`ng-container`,4),$r()),e&2){let n=qo();cd(),zo(`ngComponentOutlet`,n.browser.value())(`ngComponentOutletInputs`,n.browserInputs())}}function R(e,t){if(e&1){let n=Ib();hr(0,`div`,2)(1,`p`,5),zA(2,`The catalog could not be loaded.`),$r(),hr(3,`button`,6),xo(`click`,function(){hl(n);let s=qo();return gl(s.browser.reload())}),zA(4,`Retry loading catalog`),$r()()}}function N(e,t){e&1&&(hr(0,`div`,2),Oa(1,`bx-loading-spinner`,7),$r())}function P(e,t){if(e&1){let n=Ib();hr(0,`div`,8)(1,`button`,6),xo(`click`,function(){hl(n);let s=qo();return gl(s.close())}),zA(2,`Close catalog`),$r()()}}var I=class e extends xn{browser=iw({params:()=>this.data.catalog,loader:async({params:t})=>t===`icons`?(await import(`./chunk-djrTC0tg.js`)).IconBrowser:(await import(`./chunk-D3yrBCB2.js`)).TokenBrowser});browserInputs=B(()=>this.data.catalog===`tokens`?{embedded:!0,filters:this.data.filters??{}}:{embedded:!0});static ɵfac=(()=>{let t;return function(o){return(t||(t=gr(e)))(o||e)}})();static ɵcmp=Ho({type:e,selectors:[[`app-catalog-browser-modal`]],features:[gt],decls:5,vars:1,consts:[[1,`catalog-viewport`],[1,`catalog-content`],[1,`catalog-state`],[`class`,`catalog-actions`,4,`appModalFooter`],[4,`ngComponentOutlet`,`ngComponentOutletInputs`],[`role`,`alert`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`],[`label`,`Loading catalog`],[1,`catalog-actions`]],template:function(n,o){n&1&&(hr(0,`div`,0),Ra(1,D,2,2,`div`,1)(2,R,5,0,`div`,2)(3,N,2,0,`div`,2),$r(),fd(4,P,3,0,`div`,3)),n&2&&(cd(),Na(o.browser.hasValue()?1:o.browser.error()?2:3))},dependencies:[we,zt,Sn,aN],styles:[`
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