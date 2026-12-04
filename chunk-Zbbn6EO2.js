import{E as le,a as S,c as o}from"./main-OX3CDPJ5.js";import"./chunk-BpvKB9Rf.js";import"./chunk-DIKumjLC.js";import"./chunk-oyNs81hx.js";import"./chunk-JiB5hUfR.js";import{$ as sl,G as nl,_ as Qs,a as Fs,b as Vn,et as st,i as Fn,tt as ta}from"./chunk-C6kU8PfA.js";import{B as Ee,Ba as qo,Gr as b,Li as hd,Mr as Zk,Or as Yr,Pr as Zr,_o as vr,ai as cd,bi as fd,fi as ee,it as G,nn as NU,wi as gA,wo as wr}from"./chunk-DGJKZNg7.js";function R(n,t){if(n&1&&hd(0,`app-readme`,5),n&2){let e=Zr();wr(`path`,e.readmePath())}}function H(n,t){if(n&1&&hd(0,`app-code`,6),n&2){let e=Zr();wr(`files`,e.codeFiles())}}var u=class n{nativeElement=b(Ee).nativeElement;matchHeight=ee();codeFiles=ee.required();readmePath=ee.required();constructor(){Zk(t=>{let e=this.matchHeight();if(!e)return;let a=()=>this.nativeElement.style.height=`${e.getBoundingClientRect().height}px`;a();let h=new ResizeObserver(a);h.observe(e),t(()=>{h.disconnect(),this.nativeElement.style.removeProperty(`height`)})})}static ɵfac=function(e){return new(e||n)};static ɵcmp=qo({type:n,selectors:[[`app-component-info`]],inputs:{matchHeight:[1,`matchHeight`],codeFiles:[1,`codeFiles`],readmePath:[1,`readmePath`]},decls:6,vars:0,consts:[[1,`info-container`],[`ariaLabel`,`Documentation and code examples`,1,`info-tabs`],[`label`,`Documentation`,`value`,`documentation`,`icon`,`file-braces`],[`bxTabContent`,``],[`label`,`Code Examples`,`value`,`code`,`icon`,`braces`,`color`,`accent`],[3,`path`],[3,`files`]],template:function(e,a){e&1&&(vr(0,`div`,0)(1,`bx-tabs`,1)(2,`bx-tab`,2),fd(3,R,1,1,`ng-template`,3),Yr(),vr(4,`bx-tab`,4),fd(5,H,1,1,`ng-template`,3),Yr()()())},dependencies:[S,le,Fs,Vn,Fn],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-width: 0;
  min-height: 0;
}
.info-container[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--%NS%bx-bg-surface) 86%, transparent);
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
}`]})};var T=class n{activatedRoute=b(st);routeData=NU(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});entry=G(()=>o.find(t=>t.id===this.routeData().utilityId)??o[0]);codeFiles=G(()=>{let t=this.entry().id,e=[{title:`${t}.ts`,path:`assets/code-snippets/utilities/components/${t}/${t}.ts.txt`,language:`typescript`},{title:`${t}.html`,path:`assets/code-snippets/utilities/components/${t}/${t}.html.txt`,language:`html`},{title:`utility-demo.scss`,path:`assets/code-snippets/utilities/utility-demo.scss.txt`,language:`scss`}];return(t===`color-tokens`||t===`overlay-positioning`)&&e.push({title:`utilities.constants.ts`,path:`assets/code-snippets/utilities/constants/utilities.constants.ts.txt`,language:`typescript`}),t===`scroll-lock`&&e.push({title:`utilities.types.ts`,path:`assets/code-snippets/utilities/types/utilities.types.ts.txt`,language:`typescript`}),e});static ɵfac=function(e){return new(e||n)};static ɵcmp=qo({type:n,selectors:[[`app-utility-page`]],decls:13,vars:5,consts:[[3,`pageDescription`],[`aria-labelledby`,`utility-demo-title`,1,`demo-section`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`section-heading`,3,`gap`],[`id`,`utility-demo-title`],[3,`decorative`],[`aria-labelledby`,`utility-documentation-title`,1,`documentation-section`],[`id`,`utility-documentation-title`],[3,`readmePath`,`codeFiles`]],template:function(e,a){e&1&&(vr(0,`bx-page-container`,0)(1,`section`,1)(2,`bx-stack`,2)(3,`h2`,3),gA(4,`Interactive example`),Yr(),vr(5,`span`),gA(6,`Uses your active palette`),Yr()(),hd(7,`router-outlet`),Yr(),hd(8,`bx-divider`,4),vr(9,`section`,5)(10,`h2`,6),gA(11,`Documentation and source`),Yr(),hd(12,`app-component-info`,7),Yr()()),e&2&&(wr(`pageDescription`,a.entry().description),cd(2),wr(`gap`,2),cd(6),wr(`decorative`,!0),cd(4),wr(`readmePath`,a.entry().readme)(`codeFiles`,a.codeFiles()))},dependencies:[sl,u,Qs,ta,nl],styles:[`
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