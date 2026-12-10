import{a as o,t as S,w as Z}from"./main-5NW4XECT.js";import"./chunk-2OnQ2nIx.js";import"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{Q as na,S as Ws,Y as jn,Z as mt,q as il,rt as pl,ut as sl,v as Un}from"./chunk-BNXUTiF9.js";import{Cn as V1,Et as Lo,Gr as e$,J as G,T as Ce,Wn as Yl,_r as b,gt as Jl,ma as oe,pa as od,q as Fr,wr as br,x as Br,xo as ur,yn as Uk}from"./chunk-DtCsjIPm.js";function R(n,t){if(n&1&&od(0,`app-readme`,5),n&2){let e=Br();br(`path`,e.readmePath())}}function H(n,t){if(n&1&&od(0,`app-code`,6),n&2){let e=Br();br(`files`,e.codeFiles())}}var u=class n{nativeElement=b(Ce).nativeElement;matchHeight=oe();codeFiles=oe.required();readmePath=oe.required();constructor(){Uk(t=>{let e=this.matchHeight();if(!e)return;let a=()=>this.nativeElement.style.height=`${e.getBoundingClientRect().height}px`;a();let h=new ResizeObserver(a);h.observe(e),t(()=>{h.disconnect(),this.nativeElement.style.removeProperty(`height`)})})}static ɵfac=function(e){return new(e||n)};static ɵcmp=Lo({type:n,selectors:[[`app-component-info`]],inputs:{matchHeight:[1,`matchHeight`],codeFiles:[1,`codeFiles`],readmePath:[1,`readmePath`]},decls:6,vars:0,consts:[[1,`info-container`],[`ariaLabel`,`Documentation and code examples`,1,`info-tabs`],[`label`,`Documentation`,`value`,`documentation`,`icon`,`file-braces`],[`bxTabContent`,``],[`label`,`Code Examples`,`value`,`code`,`icon`,`braces`,`color`,`accent`],[3,`path`],[3,`files`]],template:function(e,a){e&1&&(ur(0,`div`,0)(1,`bx-tabs`,1)(2,`bx-tab`,2),Jl(3,R,1,1,`ng-template`,3),Fr(),ur(4,`bx-tab`,4),Jl(5,H,1,1,`ng-template`,3),Fr()()())},dependencies:[S,Z,Ws,Un,jn],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-width: 0;
  min-height: 0;
}
.info-container[_ngcontent-%COMP%] {
  background: var(--%NS%bx-bg-surface);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  box-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  border: 1px solid var(--%NS%bx-border-default);
  min-width: 0;
  padding: var(--%NS%bx-space-6, 1.5rem);
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.info-tabs[_ngcontent-%COMP%] {
  --%NS%bx-tabs-panel-overflow: auto;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}`]})};var T=class n{activatedRoute=b(mt);routeData=e$(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});entry=G(()=>o.find(t=>t.id===this.routeData().utilityId)??o[0]);codeFiles=G(()=>{let t=this.entry().id,e=[{title:`${t}.ts`,path:`assets/code-snippets/utilities/components/${t}/${t}.ts.txt`,language:`typescript`},{title:`${t}.html`,path:`assets/code-snippets/utilities/components/${t}/${t}.html.txt`,language:`html`},{title:`utility-demo.scss`,path:`assets/code-snippets/utilities/utility-demo.scss.txt`,language:`scss`}];return(t===`color-tokens`||t===`overlay-positioning`)&&e.push({title:`utilities.constants.ts`,path:`assets/code-snippets/utilities/constants/utilities.constants.ts.txt`,language:`typescript`}),t===`scroll-lock`&&e.push({title:`utilities.types.ts`,path:`assets/code-snippets/utilities/types/utilities.types.ts.txt`,language:`typescript`}),e});static ɵfac=function(e){return new(e||n)};static ɵcmp=Lo({type:n,selectors:[[`app-utility-page`]],decls:13,vars:5,consts:[[3,`pageDescription`],[`aria-labelledby`,`utility-demo-title`,1,`demo-section`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`section-heading`,3,`gap`],[`id`,`utility-demo-title`],[3,`decorative`],[`aria-labelledby`,`utility-documentation-title`,1,`documentation-section`],[`id`,`utility-documentation-title`],[3,`readmePath`,`codeFiles`]],template:function(e,a){e&1&&(ur(0,`bx-page-container`,0)(1,`section`,1)(2,`bx-stack`,2)(3,`h2`,3),V1(4,`Interactive example`),Fr(),ur(5,`span`),V1(6,`Uses your active palette`),Fr()(),od(7,`router-outlet`),Fr(),od(8,`bx-divider`,4),ur(9,`section`,5)(10,`h2`,6),V1(11,`Documentation and source`),Fr(),od(12,`app-component-info`,7),Fr()()),e&2&&(br(`pageDescription`,a.entry().description),Yl(2),br(`gap`,2),Yl(6),br(`decorative`,!0),Yl(4),br(`readmePath`,a.entry().readme)(`codeFiles`,a.codeFiles()))},dependencies:[pl,u,il,na,sl],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
h2[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--%NS%bx-text-heading);
  font-size: 1.125rem;
}
code[_ngcontent-%COMP%], 
.section-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.8125rem;
}
.section-heading[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
.demo-section[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-8, 2rem);
}
.documentation-section[_ngcontent-%COMP%] {
  min-inline-size: 0;
  margin-block-start: var(--%NS%bx-space-8, 2rem);
}
.documentation-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}`]})};export{T as UtilityPage};