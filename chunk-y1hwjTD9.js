import{n as g,t as c}from"./chunk-DsUfawPo.js";import{a as S,i as s,n as a}from"./main-OX3CDPJ5.js";import{h as _e,z as vi}from"./chunk-JiB5hUfR.js";import{$ as sl,F as dt,Y as qi,c as Gs,et as st,y as Us}from"./chunk-C6kU8PfA.js";import{$r as bk,Ba as qo,Gr as b,Li as hd,O as Cb,Or as Yr,P as Db,Pr as Zr,Zr as bd,_o as vr,ai as cd,ba as nD,da as ko,di as eD,ft as H0,ga as md,it as G$1,nn as NU,wi as gA,wo as wr}from"./chunk-DGJKZNg7.js";var U=n=>[`/release-notes`,n];function $(n,e){if(n&1&&hd(0,`bx-alert`,1),n&2){let i=Zr();wr(`message`,i.unpublishedMessage)(`dismissible`,!1)}}function q(n,e){n&1&&(vr(0,`p`,11),gA(1,`These notes are a preview and may change before this version is published.`),Yr())}function F(n,e){if(n&1&&(vr(0,`a`,12),gA(1),hd(2,`bx-icon`,15),Yr()),n&2){let i=Zr();wr(`href`,e,H0),cd(),Cb(` View v`,i.version,` on NPM`)}}function j(n,e){if(n&1&&(vr(0,`a`,12),gA(1,` View changes on GitHub`),hd(2,`bx-icon`,15),Yr(),vr(3,`p`,16)(4,`span`),gA(5,`Comparison`),Yr(),vr(6,`code`),gA(7),Yr(),vr(8,`span`),gA(9,`to`),Yr(),vr(10,`code`),gA(11),Yr()()),n&2){let i=Zr(),o=Zr();wr(`href`,o.compareUrl(),H0),cd(7),bk(i.fromCommit.slice(0,7)),cd(4),bk(e.slice(0,7))}}function G(n,e){if(n&1&&(vr(0,`section`,7)(1,`div`,8)(2,`h2`,9),gA(3),Yr(),hd(4,`bx-tag`,10),Yr(),vr(5,`p`),gA(6),Yr(),md(7,q,2,0,`p`,11),md(8,F,3,2,`a`,12),md(9,j,12,3),Yr(),vr(10,`section`,13),hd(11,`app-readme`,14),Yr()),n&2){let i,o,s=e,p=Zr();cd(3),Cb(`Blocks `,s.version),cd(),wr(`text`,p.releaseLabel())(`color`,p.releaseColor())(`focusable`,!1),cd(2),bk(s.summary),cd(),bd(s.status===`draft`?7:-1),cd(),bd((i=p.npmVersionUrl())?8:-1,i),cd(),bd((o=s.toCommit)?9:-1,o),cd(2),wr(`path`,s.readme)}}function H(n,e){if(n&1&&(vr(0,`section`,6),hd(1,`bx-icon`,17),vr(2,`h2`,18),gA(3,`Release notes unavailable`),Yr(),vr(4,`p`),gA(5,` No notes are available for `),vr(6,`strong`),gA(7),Yr(),gA(8,`. Choose an available version above or view the latest notes. `),Yr(),vr(9,`a`,19),gA(10,`View latest notes`),hd(11,`bx-icon`,20),Yr()()),n&2){let i=Zr();cd(7),bk(i.requestedVersion()),cd(2),wr(`routerLink`,Db(2,U,i.latestVersion))}}var L=class n{activatedRoute=b(st);router=b(dt);packageReleaseService=b(g);params=NU(this.activatedRoute.paramMap,{initialValue:this.activatedRoute.snapshot.paramMap});currentVersion=`v${c}`;latestVersion=s;unpublishedMessage=`Playground is running a build that is not yet published to NPM (v${c}).`;channels=[{value:`latest`,label:`Release`},{value:`beta`,label:`Beta`},{value:`alpha`,label:`Alpha`}];requestedVersion=G$1(()=>this.params().get(`version`)??``);release=G$1(()=>a.find(e=>e.version===this.requestedVersion()));selectedChannel=G$1(()=>this.release()?.channel??`latest`);npmVersionUrl=G$1(()=>{let e=this.release();return e?.status===`released`?`https://www.npmjs.com/package/@filip.mazev/blocks/v/${e.version}`:null});selectedVersion=G$1(()=>this.release()?.version??null);releaseLabel=G$1(()=>{let e=this.release();return e?.status===`draft`?e.channel===`alpha`?`Alpha · Draft`:`Draft`:e?.channel===`alpha`?`Alpha`:e?.channel===`beta`?`Beta`:`Released`});releaseColor=G$1(()=>{let e=this.release();return e?.status===`draft`?`warn`:e?.channel===`alpha`||e?.channel===`beta`?`info`:`success`});compareUrl=G$1(()=>{let e=this.release();return e?.toCommit?`https://github.com/filipmazev/Blocks/compare/${e.fromCommit}...${e.toCommit}`:null});versions=G$1(()=>a.filter(e=>(e.channel??`latest`)===this.selectedChannel()).map(e=>({value:e.version,label:`v${e.version}${e.status===`draft`?` · Draft`:``}`})));selectChannel(e){let i=a.find(o=>(o.channel??`latest`)===e);i&&this.selectVersion(i.version)}selectVersion(e){!e||e===this.requestedVersion()||this.router.navigate([`/release-notes`,e])}static ɵfac=function(i){return new(i||n)};static ɵcmp=qo({type:n,selectors:[[`app-release-notes`]],decls:11,vars:9,consts:[[`pageDescription`,`Explore version changes, compatibility notes, and migration guidance.`],[`tone`,`info`,`announcement`,`polite`,1,`unpublished-banner`,3,`message`,`dismissible`],[1,`release-controls`],[`label`,`Channel`,1,`channel-select`,3,`selectionChange`,`options`,`value`,`clearable`],[`label`,`Version`,`placeholder`,`Choose a version`,1,`version-select`,3,`selectionChange`,`options`,`value`,`clearable`],[1,`current-version`],[`bxSurface`,``,`aria-labelledby`,`missing-release-title`,1,`release-summary`,`missing-release`],[`bxSurface`,``,`aria-labelledby`,`release-title`,1,`release-summary`],[1,`release-title`],[`id`,`release-title`],[`size`,`small`,3,`text`,`color`,`focusable`],[1,`draft-notice`],[`bx-button`,``,`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[`aria-label`,`Changes and migration notes`,1,`release-documentation`],[3,`path`],[`name`,`arrow-up-right`,`size`,`20`],[1,`comparison`],[`name`,`file-search`,`size`,`32`],[`id`,`missing-release-title`],[`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`20`]],template:function(i,o){if(i&1&&(vr(0,`bx-page-container`,0),md(1,$,1,2,`bx-alert`,1),vr(2,`div`,2)(3,`bx-select`,3),ko(`selectionChange`,function(p){return o.selectChannel(p.value)}),Yr(),vr(4,`bx-select`,4),ko(`selectionChange`,function(p){return o.selectVersion(p.value)}),Yr(),vr(5,`p`,5),gA(6,` Playground build `),vr(7,`code`),gA(8),Yr()()(),md(9,G,12,9)(10,H,12,4,`section`,6),Yr()),i&2){let s;cd(),bd(o.packageReleaseService.unpublished()?1:-1),cd(2),wr(`options`,o.channels)(`value`,o.selectedChannel())(`clearable`,!1),cd(),wr(`options`,o.versions())(`value`,o.selectedVersion())(`clearable`,!1),cd(4),bk(o.currentVersion),cd(),bd((s=o.release())?9:10,s)}},dependencies:[sl,qi,eD,_e,vi,nD,Us,Gs,S],styles:[`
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