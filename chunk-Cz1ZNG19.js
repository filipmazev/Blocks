import{n as g,t as c}from"./chunk-CzXxO9NJ.js";import{c as s,o as a,t as S}from"./main-UGAC7E2K.js";import{o as Me,r as Ii}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{U as gt,Z as mt,_ as Qs,i as Gi,rt as pl,u as Ks}from"./chunk-CKcB48DR.js";import{$n as Xl,Bi as jr,Ji as lD,Oa as pr,Qt as Oo,Tt as Kl,Vr as cr,_n as T0,ao as tb,cr as YU,fa as nk,ga as ob,jr as b,kn as Ul,ln as Ql,si as fD,tn as Pr,ui as fo,vn as T1,wn as U$1}from"./chunk-BaxAIo72.js";var U=n=>[`/release-notes`,n];function $(n,e){if(n&1&&Ql(0,`bx-alert`,1),n&2){let i=Pr();pr(`message`,i.unpublishedMessage)(`dismissible`,!1)}}function q(n,e){n&1&&(cr(0,`p`,11),T1(1,`These notes are a preview and may change before this version is published.`),jr())}function F(n,e){if(n&1&&(cr(0,`a`,12),T1(1),Ql(2,`bx-icon`,15),jr()),n&2){let i=Pr();pr(`href`,e,T0),Ul(),tb(` View v`,i.version,` on NPM`)}}function j(n,e){if(n&1&&(cr(0,`a`,12),T1(1,` View changes on GitHub`),Ql(2,`bx-icon`,15),jr(),cr(3,`p`,16)(4,`span`),T1(5,`Comparison`),jr(),cr(6,`code`),T1(7),jr(),cr(8,`span`),T1(9,`to`),jr(),cr(10,`code`),T1(11),jr()()),n&2){let i=Pr(),o=Pr();pr(`href`,o.compareUrl(),T0),Ul(7),nk(i.fromCommit.slice(0,7)),Ul(4),nk(e.slice(0,7))}}function G(n,e){if(n&1&&(cr(0,`section`,7)(1,`div`,8)(2,`h2`,9),T1(3),jr(),Ql(4,`bx-tag`,10),jr(),cr(5,`p`),T1(6),jr(),Kl(7,q,2,0,`p`,11),Kl(8,F,3,2,`a`,12),Kl(9,j,12,3),jr(),cr(10,`section`,13),Ql(11,`app-readme`,14),jr()),n&2){let i,o,s=e,p=Pr();Ul(3),tb(`Blocks `,s.version),Ul(),pr(`text`,p.releaseLabel())(`color`,p.releaseColor())(`focusable`,!1),Ul(2),nk(s.summary),Ul(),Xl(s.status===`draft`?7:-1),Ul(),Xl((i=p.npmVersionUrl())?8:-1,i),Ul(),Xl((o=s.toCommit)?9:-1,o),Ul(2),pr(`path`,s.readme)}}function H(n,e){if(n&1&&(cr(0,`section`,6),Ql(1,`bx-icon`,17),cr(2,`h2`,18),T1(3,`Release notes unavailable`),jr(),cr(4,`p`),T1(5,` No notes are available for `),cr(6,`strong`),T1(7),jr(),T1(8,`. Choose an available version above or view the latest notes. `),jr(),cr(9,`a`,19),T1(10,`View latest notes`),Ql(11,`bx-icon`,20),jr()()),n&2){let i=Pr();Ul(7),nk(i.requestedVersion()),Ul(2),pr(`routerLink`,ob(2,U,i.latestVersion))}}var L=class n{activatedRoute=b(mt);router=b(gt);packageReleaseService=b(g);params=YU(this.activatedRoute.paramMap,{initialValue:this.activatedRoute.snapshot.paramMap});currentVersion=`v${c}`;latestVersion=s;unpublishedMessage=`Playground is running a build that is not yet published to NPM (v${c}).`;channels=[{value:`latest`,label:`Release`},{value:`beta`,label:`Beta`},{value:`alpha`,label:`Alpha`}];requestedVersion=U$1(()=>this.params().get(`version`)??``);release=U$1(()=>a.find(e=>e.version===this.requestedVersion()));selectedChannel=U$1(()=>this.release()?.channel??`latest`);npmVersionUrl=U$1(()=>{let e=this.release();return e?.status===`released`?`https://www.npmjs.com/package/@filip.mazev/blocks/v/${e.version}`:null});selectedVersion=U$1(()=>this.release()?.version??null);releaseLabel=U$1(()=>{let e=this.release();return e?.status===`draft`?e.channel===`alpha`?`Alpha · Draft`:`Draft`:e?.channel===`alpha`?`Alpha`:e?.channel===`beta`?`Beta`:`Released`});releaseColor=U$1(()=>{let e=this.release();return e?.status===`draft`?`warn`:e?.channel===`alpha`||e?.channel===`beta`?`info`:`success`});compareUrl=U$1(()=>{let e=this.release();return e?.toCommit?`https://github.com/filipmazev/Blocks/compare/${e.fromCommit}...${e.toCommit}`:null});versions=U$1(()=>a.filter(e=>(e.channel??`latest`)===this.selectedChannel()).map(e=>({value:e.version,label:`v${e.version}${e.status===`draft`?` · Draft`:``}`})));selectChannel(e){let i=a.find(o=>(o.channel??`latest`)===e);i&&this.selectVersion(i.version)}selectVersion(e){!e||e===this.requestedVersion()||this.router.navigate([`/release-notes`,e])}static ɵfac=function(i){return new(i||n)};static ɵcmp=Oo({type:n,selectors:[[`app-release-notes`]],decls:11,vars:9,consts:[[`pageDescription`,`Explore version changes, compatibility notes, and migration guidance.`],[`tone`,`info`,`announcement`,`polite`,1,`unpublished-banner`,3,`message`,`dismissible`],[1,`release-controls`],[`glassiness`,`auto`,`label`,`Channel`,1,`channel-select`,3,`selectionChange`,`options`,`value`,`clearable`],[`glassiness`,`auto`,`label`,`Version`,`placeholder`,`Choose a version`,1,`version-select`,3,`selectionChange`,`options`,`value`,`clearable`],[1,`current-version`],[`bxSurface`,``,`aria-labelledby`,`missing-release-title`,1,`release-summary`,`missing-release`],[`bxSurface`,``,`aria-labelledby`,`release-title`,1,`release-summary`],[1,`release-title`],[`id`,`release-title`],[`size`,`small`,3,`text`,`color`,`focusable`],[1,`draft-notice`],[`bx-button`,``,`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[`aria-label`,`Changes and migration notes`,1,`release-documentation`],[3,`path`],[`name`,`arrow-up-right`,`size`,`20`],[1,`comparison`],[`name`,`file-search`,`size`,`32`],[`id`,`missing-release-title`],[`bx-button`,``,`variant`,`tonal`,3,`routerLink`],[`name`,`arrow-right`,`size`,`20`]],template:function(i,o){if(i&1&&(cr(0,`bx-page-container`,0),Kl(1,$,1,2,`bx-alert`,1),cr(2,`div`,2)(3,`bx-select`,3),fo(`selectionChange`,function(p){return o.selectChannel(p.value)}),jr(),cr(4,`bx-select`,4),fo(`selectionChange`,function(p){return o.selectVersion(p.value)}),jr(),cr(5,`p`,5),T1(6,` Playground build `),cr(7,`code`),T1(8),jr()()(),Kl(9,G,12,9)(10,H,12,4,`section`,6),jr()),i&2){let s;Ul(),Xl(o.packageReleaseService.unpublished()?1:-1),Ul(2),pr(`options`,o.channels)(`value`,o.selectedChannel())(`clearable`,!1),Ul(),pr(`options`,o.versions())(`value`,o.selectedVersion())(`clearable`,!1),Ul(4),nk(o.currentVersion),Ul(),Xl((s=o.release())?9:10,s)}},dependencies:[pl,Gi,lD,Me,Ii,fD,Ks,Qs,S],styles:[`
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