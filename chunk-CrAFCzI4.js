import{n as g,t as c}from"./chunk-CBGr7M_R.js";import{C as a,T as s,t as S}from"./main-AEQ2AJXX.js";import{W as xi,_ as _e}from"./chunk-Cj9aNBtS.js";import{D as Ws,F as al,H as dt,J as js,it as st,t as $i}from"./chunk-BmcYL5SB.js";import{Eo as wo,Fo as yA,Fr as aD,Hr as bk,Lr as b,N as Db,O as Cb,Sa as pd,_r as W,at as H0,b as Br,ei as dd,fa as oD,gn as PU,go as vo,io as ud,kr as Zo,kt as Ko,ua as nd,vo as vr}from"./chunk-F3bNGpzU.js";var U=n=>[`/release-notes`,n];function $(n,e){if(n&1&&pd(0,`bx-alert`,1),n&2){let i=Zo();wo(`message`,i.unpublishedMessage)(`dismissible`,!1)}}function q(n,e){n&1&&(vo(0,`p`,11),yA(1,`These notes are a preview and may change before this version is published.`),Ko())}function F(n,e){if(n&1&&(vo(0,`a`,12),yA(1),pd(2,`bx-icon`,15),Ko()),n&2){let i=Zo();wo(`href`,e,H0),nd(),Cb(` View v`,i.version,` on NPM`)}}function j(n,e){if(n&1&&(vo(0,`a`,12),yA(1,` View changes on GitHub`),pd(2,`bx-icon`,15),Ko(),vo(3,`p`,16)(4,`span`),yA(5,`Comparison`),Ko(),vo(6,`code`),yA(7),Ko(),vo(8,`span`),yA(9,`to`),Ko(),vo(10,`code`),yA(11),Ko()()),n&2){let i=Zo(),o=Zo();wo(`href`,o.compareUrl(),H0),nd(7),bk(i.fromCommit.slice(0,7)),nd(4),bk(e.slice(0,7))}}function G(n,e){if(n&1&&(vo(0,`section`,7)(1,`div`,8)(2,`h2`,9),yA(3),Ko(),pd(4,`bx-tag`,10),Ko(),vo(5,`p`),yA(6),Ko(),dd(7,q,2,0,`p`,11),dd(8,F,3,2,`a`,12),dd(9,j,12,3),Ko(),vo(10,`section`,13),pd(11,`app-readme`,14),Ko()),n&2){let i,o,s=e,p=Zo();nd(3),Cb(`Blocks `,s.version),nd(),wo(`text`,p.releaseLabel())(`color`,p.releaseColor())(`focusable`,!1),nd(2),bk(s.summary),nd(),ud(s.status===`draft`?7:-1),nd(),ud((i=p.npmVersionUrl())?8:-1,i),nd(),ud((o=s.toCommit)?9:-1,o),nd(2),wo(`path`,s.readme)}}function H(n,e){if(n&1&&(vo(0,`section`,6),pd(1,`bx-icon`,17),vo(2,`h2`,18),yA(3,`Release notes unavailable`),Ko(),vo(4,`p`),yA(5,` No notes are available for `),vo(6,`strong`),yA(7),Ko(),yA(8,`. Choose an available version above or view the latest notes. `),Ko(),vo(9,`a`,19),yA(10,`View latest notes`),pd(11,`bx-icon`,20),Ko()()),n&2){let i=Zo();nd(7),bk(i.requestedVersion()),nd(2),wo(`routerLink`,Db(2,U,i.latestVersion))}}var L=class n{activatedRoute=b(st);router=b(dt);packageReleaseService=b(g);params=PU(this.activatedRoute.paramMap,{initialValue:this.activatedRoute.snapshot.paramMap});currentVersion=`v${c}`;latestVersion=s;unpublishedMessage=`Playground is running a build that is not yet published to NPM (v${c}).`;channels=[{value:`latest`,label:`Release`},{value:`beta`,label:`Beta`},{value:`alpha`,label:`Alpha`}];requestedVersion=W(()=>this.params().get(`version`)??``);release=W(()=>a.find(e=>e.version===this.requestedVersion()));selectedChannel=W(()=>this.release()?.channel??`latest`);npmVersionUrl=W(()=>{let e=this.release();return e?.status===`released`?`https://www.npmjs.com/package/@filip.mazev/blocks/v/${e.version}`:null});selectedVersion=W(()=>this.release()?.version??null);releaseLabel=W(()=>{let e=this.release();return e?.status===`draft`?e.channel===`alpha`?`Alpha · Draft`:`Draft`:e?.channel===`alpha`?`Alpha`:e?.channel===`beta`?`Beta`:`Released`});releaseColor=W(()=>{let e=this.release();return e?.status===`draft`?`warn`:e?.channel===`alpha`||e?.channel===`beta`?`info`:`success`});compareUrl=W(()=>{let e=this.release();return e?.toCommit?`https://github.com/filipmazev/Blocks/compare/${e.fromCommit}...${e.toCommit}`:null});versions=W(()=>a.filter(e=>(e.channel??`latest`)===this.selectedChannel()).map(e=>({value:e.version,label:`v${e.version}${e.status===`draft`?` · Draft`:``}`})));selectChannel(e){let i=a.find(o=>(o.channel??`latest`)===e);i&&this.selectVersion(i.version)}selectVersion(e){!e||e===this.requestedVersion()||this.router.navigate([`/release-notes`,e])}static ɵfac=function(i){return new(i||n)};static ɵcmp=Br({type:n,selectors:[[`app-release-notes`]],decls:11,vars:9,consts:[[`pageDescription`,`Explore version changes, compatibility notes, and migration guidance.`],[`tone`,`info`,`announcement`,`polite`,1,`unpublished-banner`,3,`message`,`dismissible`],[1,`release-controls`],[`label`,`Channel`,1,`channel-select`,3,`selectionChange`,`options`,`value`,`clearable`],[`label`,`Version`,`placeholder`,`Choose a version`,1,`version-select`,3,`selectionChange`,`options`,`value`,`clearable`],[1,`current-version`],[`bxSurface`,``,`aria-labelledby`,`missing-release-title`,1,`release-summary`,`missing-release`],[`bxSurface`,``,`aria-labelledby`,`release-title`,1,`release-summary`],[1,`release-title`],[`id`,`release-title`],[`size`,`small`,3,`text`,`color`,`focusable`],[1,`draft-notice`],[`bx-button`,``,`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[`aria-label`,`Changes and migration notes`,1,`release-documentation`],[3,`path`],[`name`,`arrow-up-right`,`size`,`20`],[1,`comparison`],[`name`,`file-search`,`size`,`32`],[`id`,`missing-release-title`],[`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`20`]],template:function(i,o){if(i&1&&(vo(0,`bx-page-container`,0),dd(1,$,1,2,`bx-alert`,1),vo(2,`div`,2)(3,`bx-select`,3),vr(`selectionChange`,function(p){return o.selectChannel(p.value)}),Ko(),vo(4,`bx-select`,4),vr(`selectionChange`,function(p){return o.selectVersion(p.value)}),Ko(),vo(5,`p`,5),yA(6,` Playground build `),vo(7,`code`),yA(8),Ko()()(),dd(9,G,12,9)(10,H,12,4,`section`,6),Ko()),i&2){let s;nd(),ud(o.packageReleaseService.unpublished()?1:-1),nd(2),wo(`options`,o.channels)(`value`,o.selectedChannel())(`clearable`,!1),nd(),wo(`options`,o.versions())(`value`,o.selectedVersion())(`clearable`,!1),nd(4),bk(o.currentVersion),nd(),ud((s=o.release())?9:10,s)}},dependencies:[al,$i,oD,_e,xi,aD,js,Ws,S],styles:[`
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