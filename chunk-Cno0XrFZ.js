import{n as g,t as c}from"./chunk-TVNgCwDd.js";import{o as N}from"./chunk-D6fje_Sz.js";import{D as s,T as a}from"./main-U2ONR3X7.js";import{G as we,r as Ei}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{S as Rl,V as hl,Z as pl,it as ur,pt as yt,z as ft}from"./chunk-C_aPgau2.js";import{Io as xo,La as r_,Lt as Oa,Mr as cd,Na as qk,Pa as qo,Qo as zo,Ti as h,Yo as zA,Zt as Ra,d as $r,dn as Tb,f as Ab,g as B,ki as hr,kt as Na,ot as JD,t as $$,tt as Ho,zr as cy}from"./chunk-D30htLlX.js";var U=n=>[`/release-notes`,n];function $(n,e){if(n&1&&Oa(0,`bx-alert`,1),n&2){let i=qo();zo(`message`,i.unpublishedMessage)(`dismissible`,!1)}}function q(n,e){n&1&&(hr(0,`p`,11),zA(1,`These notes are a preview and may change before this version is published.`),$r())}function F(n,e){if(n&1&&(hr(0,`a`,12),zA(1),Oa(2,`bx-icon`,15),$r()),n&2){let i=qo();zo(`href`,e,cy),cd(),Tb(` View v`,i.version,` on NPM`)}}function j(n,e){if(n&1&&(hr(0,`a`,12),zA(1,` View changes on GitHub`),Oa(2,`bx-icon`,15),$r(),hr(3,`p`,16)(4,`span`),zA(5,`Comparison`),$r(),hr(6,`code`),zA(7),$r(),hr(8,`span`),zA(9,`to`),$r(),hr(10,`code`),zA(11),$r()()),n&2){let i=qo(),o=qo();zo(`href`,o.compareUrl(),cy),cd(7),qk(i.fromCommit.slice(0,7)),cd(4),qk(e.slice(0,7))}}function G(n,e){if(n&1&&(hr(0,`section`,7)(1,`div`,8)(2,`h2`,9),zA(3),$r(),Oa(4,`bx-tag`,10),$r(),hr(5,`p`),zA(6),$r(),Ra(7,q,2,0,`p`,11),Ra(8,F,3,2,`a`,12),Ra(9,j,12,3),$r(),hr(10,`section`,13),Oa(11,`app-readme`,14),$r()),n&2){let i,o,s=e,p=qo();cd(3),Tb(`Blocks `,s.version),cd(),zo(`text`,p.releaseLabel())(`color`,p.releaseColor())(`focusable`,!1),cd(2),qk(s.summary),cd(),Na(s.status===`draft`?7:-1),cd(),Na((i=p.npmVersionUrl())?8:-1,i),cd(),Na((o=s.toCommit)?9:-1,o),cd(2),zo(`path`,s.readme)}}function H(n,e){if(n&1&&(hr(0,`section`,6),Oa(1,`bx-icon`,17),hr(2,`h2`,18),zA(3,`Release notes unavailable`),$r(),hr(4,`p`),zA(5,` No notes are available for `),hr(6,`strong`),zA(7),$r(),zA(8,`. Choose an available version above or view the latest notes. `),$r(),hr(9,`a`,19),zA(10,`View latest notes`),Oa(11,`bx-icon`,20),$r()()),n&2){let i=qo();cd(7),qk(i.requestedVersion()),cd(2),zo(`routerLink`,Ab(2,U,i.latestVersion))}}var L=class n{activatedRoute=h(ft);router=h(yt);packageReleaseService=h(g);params=$$(this.activatedRoute.paramMap,{initialValue:this.activatedRoute.snapshot.paramMap});currentVersion=`v${c}`;latestVersion=s;unpublishedMessage=`Playground is running a build that is not yet published to NPM (v${c}).`;channels=[{value:`latest`,label:`Release`},{value:`beta`,label:`Beta`},{value:`alpha`,label:`Alpha`}];requestedVersion=B(()=>this.params().get(`version`)??``);release=B(()=>a.find(e=>e.version===this.requestedVersion()));selectedChannel=B(()=>this.release()?.channel??`latest`);npmVersionUrl=B(()=>{let e=this.release();return e?.status===`released`?`https://www.npmjs.com/package/@filip.mazev/blocks/v/${e.version}`:null});selectedVersion=B(()=>this.release()?.version??null);releaseLabel=B(()=>{let e=this.release();return e?.status===`draft`?e.channel===`alpha`?`Alpha · Draft`:`Draft`:e?.channel===`alpha`?`Alpha`:e?.channel===`beta`?`Beta`:`Released`});releaseColor=B(()=>{let e=this.release();return e?.status===`draft`?`warn`:e?.channel===`alpha`||e?.channel===`beta`?`info`:`success`});compareUrl=B(()=>{let e=this.release();return e?.toCommit?`https://github.com/filipmazev/Blocks/compare/${e.fromCommit}...${e.toCommit}`:null});versions=B(()=>a.filter(e=>(e.channel??`latest`)===this.selectedChannel()).map(e=>({value:e.version,label:`v${e.version}${e.status===`draft`?` · Draft`:``}`})));selectChannel(e){let i=a.find(o=>(o.channel??`latest`)===e);i&&this.selectVersion(i.version)}selectVersion(e){!e||e===this.requestedVersion()||this.router.navigate([`/release-notes`,e])}static ɵfac=function(i){return new(i||n)};static ɵcmp=Ho({type:n,selectors:[[`app-release-notes`]],decls:11,vars:9,consts:[[`pageDescription`,`Explore version changes, compatibility notes, and migration guidance.`],[`tone`,`info`,`announcement`,`polite`,1,`unpublished-banner`,3,`message`,`dismissible`],[1,`release-controls`],[`glassiness`,`auto`,`label`,`Channel`,1,`channel-select`,3,`selectionChange`,`options`,`value`,`clearable`],[`glassiness`,`auto`,`label`,`Version`,`placeholder`,`Choose a version`,1,`version-select`,3,`selectionChange`,`options`,`value`,`clearable`],[1,`current-version`],[`bxSurface`,``,`aria-labelledby`,`missing-release-title`,1,`release-summary`,`missing-release`],[`bxSurface`,``,`aria-labelledby`,`release-title`,1,`release-summary`],[1,`release-title`],[`id`,`release-title`],[`size`,`small`,3,`text`,`color`,`focusable`],[1,`draft-notice`],[`bx-button`,``,`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[`aria-label`,`Changes and migration notes`,1,`release-documentation`],[3,`path`],[`name`,`arrow-up-right`,`size`,`20`],[1,`comparison`],[`name`,`file-search`,`size`,`32`],[`id`,`missing-release-title`],[`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`20`]],template:function(i,o){if(i&1&&(hr(0,`bx-page-container`,0),Ra(1,$,1,2,`bx-alert`,1),hr(2,`div`,2)(3,`bx-select`,3),xo(`selectionChange`,function(p){return o.selectChannel(p.value)}),$r(),hr(4,`bx-select`,4),xo(`selectionChange`,function(p){return o.selectVersion(p.value)}),$r(),hr(5,`p`,5),zA(6,` Playground build `),hr(7,`code`),zA(8),$r()()(),Ra(9,G,12,9)(10,H,12,4,`section`,6),$r()),i&2){let s;cd(),Na(o.packageReleaseService.unpublished()?1:-1),cd(2),zo(`options`,o.channels)(`value`,o.selectedChannel())(`clearable`,!1),cd(),zo(`options`,o.versions())(`value`,o.selectedVersion())(`clearable`,!1),cd(4),qk(o.currentVersion),cd(),Na((s=o.release())?9:10,s)}},dependencies:[Rl,ur,JD,we,Ei,r_,pl,hl,N],styles:[`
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