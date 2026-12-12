import{a as P,i as N}from"./chunk-BHyOuyNc.js";import{O as o,x as Y}from"./main-NKEGTPP3.js";import"./chunk-BTOzzwMx.js";import"./chunk-BkU5imhC.js";import"./chunk-B4MvN8ZS.js";import{B as la,C as al,D as dl,T as bt,U as ml,Z as qn,s as Gs,t as $n}from"./chunk-Ry_gwk2q.js";import{C as Ce,Fa as re,Jo as zA,L as Ew,Qo as zo,Ti as h,_ as B,ci as fd,d as $r,ja as qo,jr as cd,ki as hr,nt as Ho,t as $$,zt as Oa}from"./chunk-Bf0vmRqn.js";import{n as s,t as r}from"./chunk-C9yOwMO6.js";function $(n,e){if(n&1&&Oa(0,`app-readme`,5),n&2){let t=qo();zo(`path`,t.readmePath())}}function z(n,e){if(n&1&&Oa(0,`app-code`,6),n&2){let t=qo();zo(`files`,t.resolvedFiles())}}var g=class n{nativeElement=h(Ce).nativeElement;resolvedFiles=B(()=>this.codeFiles().map(e=>e.content!==void 0?e:s(r({},e),{content:N[e.path.replace(/^\/+/,``)]})));matchHeight=re();codeFiles=re.required();readmePath=re.required();constructor(){Ew(e=>{let t=this.matchHeight();if(!t)return;let a=()=>this.nativeElement.style.height=`${t.getBoundingClientRect().height}px`;a();let b=new ResizeObserver(a);b.observe(t),e(()=>{b.disconnect(),this.nativeElement.style.removeProperty(`height`)})})}static ɵfac=function(t){return new(t||n)};static ɵcmp=Ho({type:n,selectors:[[`app-component-info`]],inputs:{matchHeight:[1,`matchHeight`],codeFiles:[1,`codeFiles`],readmePath:[1,`readmePath`]},decls:6,vars:0,consts:[[1,`info-container`],[`ariaLabel`,`Documentation and code examples`,1,`info-tabs`],[`label`,`Documentation`,`value`,`documentation`,`icon`,`file-braces`],[`bxTabContent`,``],[`label`,`Code Examples`,`value`,`code`,`icon`,`braces`,`color`,`accent`],[3,`path`],[3,`files`]],template:function(t,a){t&1&&(hr(0,`div`,0)(1,`bx-tabs`,1)(2,`bx-tab`,2),fd(3,$,1,1,`ng-template`,3),$r(),hr(4,`bx-tab`,4),fd(5,z,1,1,`ng-template`,3),$r()()())},dependencies:[P,Y,Gs,qn,$n],styles:[`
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
}`]})};var R=class n{activatedRoute=h(bt);routeData=$$(this.activatedRoute.data,{initialValue:this.activatedRoute.snapshot.data});entry=B(()=>o.find(e=>e.id===this.routeData().utilityId)??o[0]);codeFiles=B(()=>{let e=this.entry().id,t=[{title:`${e}.ts`,path:`assets/code-snippets/utilities/components/${e}/${e}.ts.txt`,language:`typescript`},{title:`${e}.html`,path:`assets/code-snippets/utilities/components/${e}/${e}.html.txt`,language:`html`},{title:`utility-demo.scss`,path:`assets/code-snippets/utilities/utility-demo.scss.txt`,language:`scss`}];return(e===`color-tokens`||e===`overlay-positioning`)&&t.push({title:`utilities.constants.ts`,path:`assets/code-snippets/utilities/constants/utilities.constants.ts.txt`,language:`typescript`}),e===`scroll-lock`&&t.push({title:`utilities.types.ts`,path:`assets/code-snippets/utilities/types/utilities.types.ts.txt`,language:`typescript`}),t});static ɵfac=function(t){return new(t||n)};static ɵcmp=Ho({type:n,selectors:[[`app-utility-page`]],decls:13,vars:5,consts:[[3,`pageDescription`],[`aria-labelledby`,`utility-demo-title`,1,`demo-section`],[`direction`,`responsive`,`align`,`center`,`justify`,`between`,1,`section-heading`,3,`gap`],[`id`,`utility-demo-title`],[3,`decorative`],[`aria-labelledby`,`utility-documentation-title`,1,`documentation-section`],[`id`,`utility-documentation-title`],[3,`readmePath`,`codeFiles`]],template:function(t,a){t&1&&(hr(0,`bx-page-container`,0)(1,`section`,1)(2,`bx-stack`,2)(3,`h2`,3),zA(4,`Interactive example`),$r(),hr(5,`span`),zA(6,`Uses your active palette`),$r()(),Oa(7,`router-outlet`),$r(),Oa(8,`bx-divider`,4),hr(9,`section`,5)(10,`h2`,6),zA(11,`Documentation and source`),$r(),Oa(12,`app-component-info`,7),$r()()),t&2&&(zo(`pageDescription`,a.entry().description),cd(2),zo(`gap`,2),cd(6),zo(`decorative`,!0),cd(4),zo(`readmePath`,a.entry().readme)(`codeFiles`,a.codeFiles()))},dependencies:[ml,g,al,la,dl],styles:[`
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
}`]})};export{R as UtilityPage};