import{n as g,t as c}from"./chunk-B0RKe8fc.js";import{d as a,p as s,t as A}from"./main-LJVZLG37.js";import{l as Ne,r as Ei}from"./chunk-Bk7dbfT1.js";import"./chunk-Co1n3LgV.js";import{B as ht,J as mt,K as ml,b as Xs,j as el,m as Qi}from"./chunk-DxkDE0Dc.js";import{$t as Ql,Ct as L1,Gr as ed,H as Fr,L as F$1,Ot as Lo,Qa as sb,Ro as yD,Sr as br,X as Gl,ai as hD,bi as ik,ho as ur,kt as Lr,mt as Jl,nn as R0,no as t$,oa as nb,ui as ho,vr as b}from"./chunk-3aguDioN.js";var U=n=>[`/release-notes`,n];function $(n,e){if(n&1&&ed(0,`bx-alert`,1),n&2){let i=Fr();br(`message`,i.unpublishedMessage)(`dismissible`,!1)}}function q(n,e){n&1&&(ur(0,`p`,11),L1(1,`These notes are a preview and may change before this version is published.`),Lr())}function F(n,e){if(n&1&&(ur(0,`a`,12),L1(1),ed(2,`bx-icon`,15),Lr()),n&2){let i=Fr();br(`href`,e,R0),Gl(),nb(` View v`,i.version,` on NPM`)}}function j(n,e){if(n&1&&(ur(0,`a`,12),L1(1,` View changes on GitHub`),ed(2,`bx-icon`,15),Lr(),ur(3,`p`,16)(4,`span`),L1(5,`Comparison`),Lr(),ur(6,`code`),L1(7),Lr(),ur(8,`span`),L1(9,`to`),Lr(),ur(10,`code`),L1(11),Lr()()),n&2){let i=Fr(),o=Fr();br(`href`,o.compareUrl(),R0),Gl(7),ik(i.fromCommit.slice(0,7)),Gl(4),ik(e.slice(0,7))}}function G(n,e){if(n&1&&(ur(0,`section`,7)(1,`div`,8)(2,`h2`,9),L1(3),Lr(),ed(4,`bx-tag`,10),Lr(),ur(5,`p`),L1(6),Lr(),Ql(7,q,2,0,`p`,11),Ql(8,F,3,2,`a`,12),Ql(9,j,12,3),Lr(),ur(10,`section`,13),ed(11,`app-readme`,14),Lr()),n&2){let i,o,s=e,p=Fr();Gl(3),nb(`Blocks `,s.version),Gl(),br(`text`,p.releaseLabel())(`color`,p.releaseColor())(`focusable`,!1),Gl(2),ik(s.summary),Gl(),Jl(s.status===`draft`?7:-1),Gl(),Jl((i=p.npmVersionUrl())?8:-1,i),Gl(),Jl((o=s.toCommit)?9:-1,o),Gl(2),br(`path`,s.readme)}}function H(n,e){if(n&1&&(ur(0,`section`,6),ed(1,`bx-icon`,17),ur(2,`h2`,18),L1(3,`Release notes unavailable`),Lr(),ur(4,`p`),L1(5,` No notes are available for `),ur(6,`strong`),L1(7),Lr(),L1(8,`. Choose an available version above or view the latest notes. `),Lr(),ur(9,`a`,19),L1(10,`View latest notes`),ed(11,`bx-icon`,20),Lr()()),n&2){let i=Fr();Gl(7),ik(i.requestedVersion()),Gl(2),br(`routerLink`,sb(2,U,i.latestVersion))}}var L=class n{activatedRoute=b(mt);router=b(ht);packageReleaseService=b(g);params=t$(this.activatedRoute.paramMap,{initialValue:this.activatedRoute.snapshot.paramMap});currentVersion=`v${c}`;latestVersion=s;unpublishedMessage=`Playground is running a build that is not yet published to NPM (v${c}).`;channels=[{value:`latest`,label:`Release`},{value:`beta`,label:`Beta`},{value:`alpha`,label:`Alpha`}];requestedVersion=F$1(()=>this.params().get(`version`)??``);release=F$1(()=>a.find(e=>e.version===this.requestedVersion()));selectedChannel=F$1(()=>this.release()?.channel??`latest`);npmVersionUrl=F$1(()=>{let e=this.release();return e?.status===`released`?`https://www.npmjs.com/package/@filip.mazev/blocks/v/${e.version}`:null});selectedVersion=F$1(()=>this.release()?.version??null);releaseLabel=F$1(()=>{let e=this.release();return e?.status===`draft`?e.channel===`alpha`?`Alpha · Draft`:`Draft`:e?.channel===`alpha`?`Alpha`:e?.channel===`beta`?`Beta`:`Released`});releaseColor=F$1(()=>{let e=this.release();return e?.status===`draft`?`warn`:e?.channel===`alpha`||e?.channel===`beta`?`info`:`success`});compareUrl=F$1(()=>{let e=this.release();return e?.toCommit?`https://github.com/filipmazev/Blocks/compare/${e.fromCommit}...${e.toCommit}`:null});versions=F$1(()=>a.filter(e=>(e.channel??`latest`)===this.selectedChannel()).map(e=>({value:e.version,label:`v${e.version}${e.status===`draft`?` · Draft`:``}`})));selectChannel(e){let i=a.find(o=>(o.channel??`latest`)===e);i&&this.selectVersion(i.version)}selectVersion(e){!e||e===this.requestedVersion()||this.router.navigate([`/release-notes`,e])}static ɵfac=function(i){return new(i||n)};static ɵcmp=Lo({type:n,selectors:[[`app-release-notes`]],decls:11,vars:9,consts:[[`pageDescription`,`Explore version changes, compatibility notes, and migration guidance.`],[`tone`,`info`,`announcement`,`polite`,1,`unpublished-banner`,3,`message`,`dismissible`],[1,`release-controls`],[`glassiness`,`auto`,`label`,`Channel`,1,`channel-select`,3,`selectionChange`,`options`,`value`,`clearable`],[`glassiness`,`auto`,`label`,`Version`,`placeholder`,`Choose a version`,1,`version-select`,3,`selectionChange`,`options`,`value`,`clearable`],[1,`current-version`],[`bxSurface`,``,`aria-labelledby`,`missing-release-title`,1,`release-summary`,`missing-release`],[`bxSurface`,``,`aria-labelledby`,`release-title`,1,`release-summary`],[1,`release-title`],[`id`,`release-title`],[`size`,`small`,3,`text`,`color`,`focusable`],[1,`draft-notice`],[`bx-button`,``,`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[`aria-label`,`Changes and migration notes`,1,`release-documentation`],[3,`path`],[`name`,`arrow-up-right`,`size`,`20`],[1,`comparison`],[`name`,`file-search`,`size`,`32`],[`id`,`missing-release-title`],[`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`20`]],template:function(i,o){if(i&1&&(ur(0,`bx-page-container`,0),Ql(1,$,1,2,`bx-alert`,1),ur(2,`div`,2)(3,`bx-select`,3),ho(`selectionChange`,function(p){return o.selectChannel(p.value)}),Lr(),ur(4,`bx-select`,4),ho(`selectionChange`,function(p){return o.selectVersion(p.value)}),Lr(),ur(5,`p`,5),L1(6,` Playground build `),ur(7,`code`),L1(8),Lr()()(),Ql(9,G,12,9)(10,H,12,4,`section`,6),Lr()),i&2){let s;Gl(),Jl(o.packageReleaseService.unpublished()?1:-1),Gl(2),br(`options`,o.channels)(`value`,o.selectedChannel())(`clearable`,!1),Gl(),br(`options`,o.versions())(`value`,o.selectedVersion())(`clearable`,!1),Gl(4),ik(o.currentVersion),Gl(),Jl((s=o.release())?9:10,s)}},dependencies:[ml,Qi,hD,Ne,Ei,yD,Xs,el,A],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.unpublished-banner[_ngcontent-%COMP%] {
  display: block;
  margin-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.release-controls[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-4, 1rem) var(--%NS%bx-space-6, 1.5rem);
  margin-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.channel-select[_ngcontent-%COMP%], 
.version-select[_ngcontent-%COMP%] {
  flex: 0 1 22rem;
  min-inline-size: 0;
  max-inline-size: 100%;
}
.current-version[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin: 0;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.release-summary[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-6, 1.5rem);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  margin-block-end: var(--%NS%bx-space-8, 2rem);
  overflow-wrap: anywhere;
}
.release-summary[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {
  max-inline-size: 50rem;
  color: var(--%NS%bx-text-secondary);
  line-height: 1.65;
}
.release-summary[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  max-inline-size: 100%;
}
.release-title[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
h2[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.5rem;
}
.draft-notice[_ngcontent-%COMP%] {
  padding-inline-start: var(--%NS%bx-space-3, 0.75rem);
  border-inline-start: 3px solid var(--%NS%bx-border-warn);
}
.comparison[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin-block: var(--%NS%bx-space-3, 0.75rem) 0;
  font-size: 0.8125rem;
}
code[_ngcontent-%COMP%] {
  font-family:
    ui-monospace,
    SFMono-Regular,
    monospace;
}
.release-documentation[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.missing-release[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-4, 1rem);
}
@media (max-width: 640px) {
  .channel-select[_ngcontent-%COMP%], 
   .version-select[_ngcontent-%COMP%] {
    flex-basis: 100%;
  }
  .release-summary[_ngcontent-%COMP%] {
    padding: var(--%NS%bx-space-4, 1rem);
  }
}`]})};export{L as ReleaseNotes};