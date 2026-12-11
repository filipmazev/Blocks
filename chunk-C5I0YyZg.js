import{t as o}from"./chunk-DfE9UpOf.js";import{M as Z,_ as Ae,b as je,g as ce,t as A,v as je$1}from"./main-LJVZLG37.js";import"./chunk-CeHDUO5Y.js";import{l as Ne$1}from"./chunk-Bk7dbfT1.js";import{l as ke$1}from"./chunk-Co1n3LgV.js";import{I as gl,K as ml,Y as nl,m as Qi,o as Gn,s as Gs,v as Wn}from"./chunk-DxkDE0Dc.js";import{$i as n4,$t as Ql,An as W,Ct as L1,Gr as ed,H as Fr,Ha as rb,Hn as Xm,Ho as ye,Ht as Od,Io as xo,Ja as s4,K as G1,L as F,Ot as Lo,Pr as de,Qi as n1,Ro as yD,Sa as p1,Sr as br,V as Fo,Vn as Xl,Wt as On,X as Gl,Xn as Yy,Yi as mk,Zr as fe,_r as ak,ai as hD,bi as ik,en as Qm,ho as ur,i as $e,it as Ho,kt as Lr,l as $n,li as he,mi as iA,mt as Jl,oa as nb,qr as eo,t as $1,ui as ho,vr as b,xt as Kt}from"./chunk-3aguDioN.js";var Pe=[`ring`];var Me=[`surfacePanel`];function Oe(r,o){if(r&1&&(ur(0,`div`,5),ed(1,`bx-card`,6,1),Lr()),r&2){let i=o.$implicit;On(`--%NS%panel-index`,i),Gl(),br(`bxSurfaceInteractive`,!1)(`surfaceEffects`,!1)}}var P=class r{bxA11yService=b(Fo);nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(de);aperture=new Ho(0,xo.soft);mounted=W(!1);visible=W(!1);documentVisible=W(!1);ring=n4(`ring`);panelElements=s4(`surfacePanel`,{read:ye});panels=[0,1,2,3,4,5];elapsed=0;stopFrame;finePointer;constructor(){Kt(()=>this.ngZone.runOutsideAngular(()=>this.connect())),$e(()=>{let o=this.bxA11yService.isReducedMotion(),i=this.mounted(),a=i&&this.visible()&&this.documentVisible()&&!o;fe(()=>this.ngZone.runOutsideAngular(()=>this.syncMotion(a,i&&o)))}),this.destroyRef.onDestroy(()=>this.stopFrame?.())}setHovered(o,i){o.pointerType===`touch`||!this.finePointer?.matches||this.bxA11yService.isReducedMotion()||!this.stopFrame||(this.aperture.target=i?1:0)}connect(){let o=this.nativeElement.ownerDocument,i=()=>this.documentVisible.set(!o.hidden),a=new IntersectionObserver(([c])=>this.visible.set(c.isIntersecting));this.finePointer=o.defaultView?.matchMedia(`(hover: hover) and (pointer: fine)`),i(),a.observe(this.nativeElement),o.addEventListener(`visibilitychange`,i),this.mounted.set(!0),this.destroyRef.onDestroy(()=>{a.disconnect(),o.removeEventListener(`visibilitychange`,i)})}syncMotion(o,i){if(!o){this.stopFrame?.(),this.stopFrame=void 0,this.aperture.snap(0),i&&(this.elapsed=0,this.paint(!1));return}if(this.stopFrame)return;let a=-1/0;this.stopFrame=eo(c=>{this.elapsed+=c,this.aperture.step(c);let d=this.elapsed-a>=.125;return d&&(a=this.elapsed),this.paint(!0,d),!0})}paint(o,i=!0){let a=this.ring()?.nativeElement;if(!a)return;let c=Math.max(0,Math.min(1,this.aperture.value)),d=o?this.elapsed*2%360:0;$n(a,{transform:`rotate(${d.toFixed(3)}deg)`}),this.panelElements().forEach(({nativeElement:M},x)=>{let L=this.elapsed*Math.PI*2/(9+x*.8)+x*Math.PI/3,F=o?Math.sin(L):0,fe=o?Math.cos(L)*.3:0,Se=c*9+F*.65,ye=-14+c*4+F*.25;$n(M,{transform:`translate(${fe.toFixed(3)}%, ${Se.toFixed(3)}%) rotate(${ye.toFixed(3)}deg)`},i)})}static ɵfac=function(i){return new(i||r)};static ɵcmp=Lo({type:r,selectors:[[`app-theme-palette-preview`]],viewQuery:function(i,a){i&1&&Yy(a.ring,Pe,5)(a.panelElements,Me,5,ye),i&2&&rb(2)},hostAttrs:[`aria-hidden`,`true`],decls:5,vars:0,consts:[[`ring`,``],[`surfacePanel`,``],[1,`palette-stage`,3,`pointerenter`,`pointerleave`,`pointercancel`],[1,`palette-ring`],[1,`panel-position`,3,`--%NS%panel-index`],[1,`panel-position`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`glass-panel`,3,`bxSurfaceInteractive`,`surfaceEffects`]],template:function(i,a){i&1&&(ur(0,`div`,2),ho(`pointerenter`,function(d){return a.setHovered(d,!0)})(`pointerleave`,function(d){return a.setHovered(d,!1)})(`pointercancel`,function(d){return a.setHovered(d,!1)}),ur(1,`div`,3,0),Xm(3,Oe,3,4,`div`,4,n1),Lr()()),i&2&&(Gl(3),Qm(a.panels))},dependencies:[nl,hD],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
  align-self: center;
}
.palette-stage[_ngcontent-%COMP%] {
  position: relative;
  inline-size: min(100%, 27rem);
  aspect-ratio: 1;
  margin-inline: auto;
  overflow: clip;
}
.palette-ring[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.panel-position[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  transform: rotate(calc(var(--%NS%panel-index) * 60deg + 8deg));
  pointer-events: none;
}
.panel-position[_ngcontent-%COMP%]:nth-child(1) {
  --%NS%panel-color: var(--%NS%bx-primary);
}
.panel-position[_ngcontent-%COMP%]:nth-child(2) {
  --%NS%panel-color: color-mix(in srgb, var(--%NS%bx-text-info) 70%, var(--%NS%bx-accent));
}
.panel-position[_ngcontent-%COMP%]:nth-child(3) {
  --%NS%panel-color: color-mix(in srgb, var(--%NS%bx-text-success) 80%, var(--%NS%bx-primary));
}
.panel-position[_ngcontent-%COMP%]:nth-child(4) {
  --%NS%panel-color: var(--%NS%bx-accent);
}
.panel-position[_ngcontent-%COMP%]:nth-child(5) {
  --%NS%panel-color: color-mix(in srgb, var(--%NS%bx-text-warn) 80%, var(--%NS%bx-primary));
}
.panel-position[_ngcontent-%COMP%]:nth-child(6) {
  --%NS%panel-color: color-mix(in srgb, var(--%NS%bx-text-danger) 75%, var(--%NS%bx-accent));
}
.glass-panel[_ngcontent-%COMP%] {
  --%NS%bx-card-radius: var(--%NS%bx-rounded-xl, 1rem);
  --%NS%bx-card-background: var(--%NS%panel-color);
  --%NS%bx-card-border: transparent;
  --%NS%bx-card-shadow: var(--%NS%bx-shadow-sm, 0 2px 4px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1));
  --%NS%bx-refraction-reflection-opacity: 0;
  position: absolute;
  inset-block-start: 8%;
  inset-inline-start: 29%;
  inline-size: 42%;
  block-size: 30%;
  transform: rotate(-14deg);
  pointer-events: auto;
}
@media (forced-colors: active) {
  .glass-panel[_ngcontent-%COMP%] {
    border: 1px solid CanvasText;
  }
}`]})};var we=(r,o)=>o.token;var Ne=(r,o)=>o.background;function Ee(r,o){if(r&1&&(ur(0,`div`,19)(1,`div`,56),ed(2,`span`,57),ur(3,`h3`,58),L1(4),Lr()(),ur(5,`code`),L1(6),Lr(),ur(7,`p`),L1(8),Lr()()),r&2){let i=o.$implicit;Gl(2),On(`background-color`,`var(`+i.token+`)`),Gl(),On(`color`,`var(`+i.textColorToken+`)`),Gl(),ik(i.label),Gl(2),ik(i.token),Gl(2),ik(i.description)}}function Te(r,o){r&1&&L1(0,` Working on the dark side? We'll bring it to light. `)}function ke(r,o){r&1&&L1(0,` On the light side? We'll bring in the dark. `)}function ze(r,o){if(r&1&&(ur(0,`div`,33)(1,`div`,59)(2,`strong`),L1(3,`Aa`),Lr(),ur(4,`span`),L1(5),Lr(),ur(6,`small`),L1(7),Lr()(),ur(8,`div`,60)(9,`span`),L1(10),Lr(),ur(11,`strong`),L1(12,`Aa`),Lr()()()),r&2){let i=o.$implicit,a=Fr(),c=G1(35),d=G1(36);Gl(),On(`background-color`,a.themeStudioService.effective(i.background,c))(`color`,a.themeStudioService.effective(i.foreground,c)),Gl(4),ak(``,i.label,` / `,i.foregroundLabel),Gl(2),nb(``,c===`light`?`Light`:`Dark`,` mode`),Gl(),On(`background-color`,a.themeStudioService.effective(i.background,d))(`color`,a.themeStudioService.effective(i.foreground,d)),Gl(2),nb(``,d===`light`?`Light`:`Dark`,` mode`)}}function De(r,o){if(r&1&&ed(0,`app-code`,61),r&2){let i=Fr();br(`files`,i.exportFiles())}}function Le(r,o){r&1&&ed(0,`app-readme`,62)}var ve=class r{modalService=b(ke$1);themeStudioService=b(je);modes=[`light`,`dark`];colors=o;colorPairs=[{label:`Primary`,foregroundLabel:`on-primary`,background:`--bx-primary`,foreground:`--bx-on-primary`},{label:`Accent`,foregroundLabel:`on-accent`,background:`--bx-accent`,foreground:`--bx-on-accent`}];paletteLabel=F(()=>Od.find(o=>o.id===this.themeStudioService.themingService.palette())?.label??`Custom palette`);exportFiles=F(()=>[{title:`styles.scss`,path:`studio-home-export.scss`,language:`scss`,content:this.themeStudioService.scss()}]);setMode(o){je$1(this.themeStudioService,o)}openSetup(){Ae(this.modalService,this.themeStudioService)}static ɵfac=function(i){return new(i||r)};static ɵcmp=Lo({type:r,selectors:[[`app-theme-studio-demo`]],decls:131,vars:10,consts:[[`exportCode`,``],[`guide`,``],[3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[1,`hero`],[1,`hero-content`],[1,`hero-subtitle`],[1,`hero-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`primary`,3,`click`],[`name`,`sliders-horizontal`,`size`,`18`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`dices`,`size`,`18`],[1,`studio-content`],[1,`showcase-sections`],[`aria-labelledby`,`color-heading`,1,`showcase-section`,`split-section`],[1,`section-copy`],[1,`eyebrow`],[`id`,`color-heading`],[1,`color-section-container`],[1,`color-roles`],[1,`color-role`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/tokens`],[`name`,`arrow-right`,`size`,`16`],[`aria-labelledby`,`mode-heading`,1,`showcase-section`,`split-section`],[`id`,`mode-heading`],[1,`mode-description`],[1,`mode-description__highlight`],[`name`,`sparkles`,`size`,`16`,`color`,`accent`],[`ariaLabel`,`Preview theme mode`,3,`selectedValueChange`,`selectedValue`],[`label`,`Light`,`icon`,`sun`,`value`,`light`],[`label`,`Dark`,`icon`,`moon`,`value`,`dark`],[`label`,`Auto`,`icon`,`monitor`,`value`,`auto`],[1,`mode-example`],[1,`foreground-pairs`],[1,`color-pair`],[`aria-labelledby`,`layout-heading`,1,`showcase-section`,`split-section`],[`id`,`layout-heading`],[1,`geometry-sample`,3,`surfaceEffects`],[1,`geometry-content`],[1,`sample-heading`],[`name`,`ruler`,`size`,`22`],[`aria-label`,`Spacing scale: 4, 8 and 12`,1,`spacing-scale`],[1,`space-four`],[1,`space-eight`],[1,`space-twelve`],[1,`geometry-labels`],[`aria-labelledby`,`export-heading`,1,`showcase-section`,`export-section`],[`id`,`export-heading`],[1,`action-row`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`copy`,`size`,`18`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/new-project`],[`name`,`plus`,`size`,`18`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/installation`],[`name`,`arrow-up-right`,`size`,`16`],[`title`,`Inspect generated SCSS`,3,`contentTemplate`],[`title`,`Theme Studio guide`,3,`contentTemplate`],[1,`color-swatch-container`],[`aria-hidden`,`true`,1,`color-swatch`],[1,`color-label`],[1,`color-pair-current`],[1,`color-pair-opposite`],[`maxHeight`,`20rem`,3,`files`],[`path`,`projects/playground/src/app/components/shared/theme-studio/README.md`]],template:function(i,a){if(i&1&&(ur(0,`bx-page-container`,2)(1,`bx-page-content`)(2,`header`,3)(3,`div`,4)(4,`h1`),L1(5,`Theme Studio`),Lr(),ur(6,`p`,5),L1(7,`Customize palettes and shared tokens, preview changes, and export your theme.`),Lr(),ur(8,`div`,6)(9,`button`,7),ho(`click`,function(){return a.themeStudioService.open.set(!0)}),ed(10,`bx-icon`,8),L1(11,` Customize theme `),Lr(),ur(12,`button`,9),ho(`click`,function(){return a.themeStudioService.randomize()}),ed(13,`bx-icon`,10),L1(14,` Randomize theme `),Lr()()(),ed(15,`app-theme-palette-preview`),Lr(),ur(16,`div`,11)(17,`div`,12)(18,`section`,13)(19,`div`,14)(20,`span`,15),L1(21,`01 / Color Foundation`),Lr(),ur(22,`h2`,16),L1(23,`Build your theme from the colors up.`),Lr(),ur(24,`p`),L1(25,` Start with a palette and make it your own. Blocks uses semantic tokens to give each color a role, so changing a single value carries through buttons, cards, menus, and more. `),Lr(),ed(26,`app-theme-palette-select`),Lr(),ur(27,`div`,17)(28,`div`,18),Xm(29,Ee,9,7,`div`,19,we),Lr(),ur(31,`a`,20),L1(32,`Browse the token catalog`),ed(33,`bx-icon`,21),Lr()()(),ur(34,`section`,22),mk(35)(36),ur(37,`div`,14)(38,`span`,15),L1(39,`02 / Color Harmony`),Lr(),ur(40,`h2`,23),L1(41,`Bring your colors together in perfect harmony.`),Lr(),ur(42,`p`,24),Ql(43,Te,1,0)(44,ke,1,0),L1(45,` Theme Studio `),ur(46,`span`,25),ed(47,`bx-icon`,26),L1(48,` automatically `),Lr(),L1(49),Lr(),ur(50,`bx-tabs`,27),ho(`selectedValueChange`,function(d){return a.setMode(d)}),ed(51,`bx-tab`,28)(52,`bx-tab`,29)(53,`bx-tab`,30),Lr()(),ur(54,`div`,31)(55,`div`,32),Xm(56,ze,13,12,`div`,33,Ne),Lr()()(),ur(58,`section`,34)(59,`div`,14)(60,`span`,15),L1(61,`03 / Shape & Space`),Lr(),ur(62,`h2`,35),L1(63,`Give every detail its own character.`),Lr(),ur(64,`p`),L1(65,` Colors are only part of the story. Fine-tune corner radii, borders, spacing, and shadows through shared design tokens that keep your components beautifully consistent. From subtle adjustments to bold changes, every detail helps shape the look and feel of your interface. `),Lr()(),ur(66,`bx-card`,36)(67,`div`,37)(68,`div`,38),ed(69,`bx-icon`,39),ur(70,`strong`),L1(71,`Shared measurements`),Lr()(),ur(72,`div`,40)(73,`div`),ed(74,`span`,41),ur(75,`code`),L1(76,`--bx-space-4`),Lr()(),ur(77,`div`),ed(78,`span`,42),ur(79,`code`),L1(80,`--bx-space-8`),Lr()(),ur(81,`div`),ed(82,`span`,43),ur(83,`code`),L1(84,`--bx-space-12`),Lr()()(),ur(85,`dl`,44)(86,`div`)(87,`dt`),L1(88,`Corner`),Lr(),ur(89,`dd`)(90,`code`),L1(91,`--bx-rounded-lg`),Lr()()(),ur(92,`div`)(93,`dt`),L1(94,`Contour`),Lr(),ur(95,`dd`)(96,`code`),L1(97,`--bx-border-width`),Lr()()(),ur(98,`div`)(99,`dt`),L1(100,`Depth`),Lr(),ur(101,`dd`)(102,`code`),L1(103,`--bx-shadow-md`),Lr()()()()()()(),ur(104,`section`,45)(105,`div`,14)(106,`span`,15),L1(107,`03 / Use your theme`),Lr(),ur(108,`h2`,46),L1(109,`From preview to application.`),Lr(),ur(110,`p`),L1(111,` Export SCSS for your application's `),ur(112,`code`),L1(113,`styles.scss`),Lr(),L1(114,`. Save Studio JSON from the editor to keep an editable copy you can import later. `),Lr()(),ur(115,`div`,47)(116,`button`,48),ho(`click`,function(){return a.openSetup()}),ed(117,`bx-icon`,49),L1(118,` Copy / setup `),Lr(),ur(119,`a`,50),ed(120,`bx-icon`,51),L1(121,` Start a new project `),Lr(),ur(122,`a`,52),L1(123,` Package setup `),ed(124,`bx-icon`,53),Lr()(),ur(125,`bx-collapsible`,54),Xl(126,De,1,1,`ng-template`,null,0,iA),Lr(),ur(128,`bx-collapsible`,55),Xl(129,Le,1,0,`ng-template`,null,1,iA),Lr()()()()()()),i&2){let c=p1(127),d=p1(130);br(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),Gl(29),Qm(a.colors),Gl(6);let M=$1(a.themeStudioService.themingService.activeTheme());Gl();let x=$1(a.themeStudioService.oppositeMode());Gl(7),Jl(M===`dark`?43:44),Gl(6),nb(` generates the `,x,` counterpart, but you're free to fine-tune both independently. `),Gl(),br(`selectedValue`,a.themeStudioService.themingService.applicationTheme()??`auto`),Gl(6),Qm(a.colorPairs),Gl(10),br(`surfaceEffects`,!1),Gl(59),br(`contentTemplate`,c),Gl(3),br(`contentTemplate`,d)}},dependencies:[Qi,Ne$1,yD,nl,Gn,ml,gl,Wn,Gs,Z,A,P,ce],styles:[`
.hero[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 23rem), 1fr));
  gap: var(--%NS%bx-space-12, 3rem);
  align-items: center;
  padding-block: var(--%NS%bx-space-12, 3rem);
}
.hero-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--%NS%bx-space-6, 1.5rem);
}
.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  max-inline-size: 12ch;
  margin: 0;
  font-size: clamp(2.5rem, 4.3vw, 4.5rem);
  line-height: 1.08;
}
.hero-subtitle[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 1.125rem;
  max-inline-size: 30ch;
  margin: 0;
  line-height: 1.6;
}
.hero-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--%NS%bx-space-3, 0.75rem);
  margin-block-start: var(--%NS%bx-space-2, 0.5rem);
}
.showcase-sections[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10rem;
  min-inline-size: 0;
  margin-block-start: 4rem;
}
@media (max-width: 1024px) {
  .showcase-sections[_ngcontent-%COMP%] {
    gap: 7rem;
  }
}
@media (max-width: 768px) {
  .showcase-sections[_ngcontent-%COMP%] {
    gap: var(--%NS%bx-space-12, 3rem);
  }
}
.showcase-section[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--%NS%bx-space-6, 1.5rem);
  min-inline-size: 0;
}
.showcase-section[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {
  align-self: flex-start;
}
.showcase-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], 
.showcase-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
.showcase-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.showcase-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], 
.showcase-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
}
.showcase-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  line-height: 1.2;
  letter-spacing: -0.025em;
}
.showcase-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  line-height: 1.65;
}
.intro-copy[_ngcontent-%COMP%], 
.section-copy[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--%NS%bx-space-4, 1rem);
  min-inline-size: 0;
}
.split-section[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: var(--%NS%bx-space-12, 3rem);
  inline-size: 100%;
  min-inline-size: 0;
}
.split-section[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.split-section[_ngcontent-%COMP%]:nth-of-type(even)    > [_ngcontent-%COMP%]:first-child {
  grid-column: 2;
  grid-row: 1;
}
.split-section[_ngcontent-%COMP%]:nth-of-type(even)    > [_ngcontent-%COMP%]:last-child {
  grid-column: 1;
  grid-row: 1;
}
@media (min-width: 1536px) {
  .split-section[_ngcontent-%COMP%] {
    column-gap: 5rem;
  }
}
@media (max-width: 1024px) {
  .split-section[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
  }
  .split-section[_ngcontent-%COMP%]:nth-of-type(even)    > [_ngcontent-%COMP%]:first-child, 
   .split-section[_ngcontent-%COMP%]:nth-of-type(even)    > [_ngcontent-%COMP%]:last-child {
    grid-column: auto;
    grid-row: auto;
  }
}
[_nghost-%COMP%] {
  --%NS%bx-divider-margin: 0;
  display: block;
  min-inline-size: 0;
}
.hero[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
  container-type: inline-size;
}
.studio-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 5rem;
  min-inline-size: 0;
}
@media (max-width: 1024px) {
  .studio-content[_ngcontent-%COMP%] {
    gap: 3rem;
  }
}
@media (max-width: 768px) {
  .studio-content[_ngcontent-%COMP%] {
    gap: var(--%NS%bx-space-12, 3rem);
  }
}
code[_ngcontent-%COMP%] {
  overflow-wrap: anywhere;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.75rem;
}
.section-note[_ngcontent-%COMP%] {
  font-size: 0.875rem;
}
.studio-intro[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
  container-type: inline-size;
}
.intro-copy[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
}
.intro-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
}
.action-row[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  margin-bottom: 3rem;
}
.color-section-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-12, 3rem);
}
@media (max-width: 768px) {
  .color-section-container[_ngcontent-%COMP%] {
    gap: var(--%NS%bx-space-6, 1.5rem);
  }
}
.color-roles[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: row;
  gap: var(--%NS%bx-space-5, 1.25rem);
}
.color-role[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
  min-inline-size: 0;
}
.color-role[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1rem;
}
.color-role[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 0.8125rem;
}
.color-swatch-container[_ngcontent-%COMP%] {
  position: relative;
  display: block;
  block-size: 5rem;
  margin-block-end: var(--%NS%bx-space-2, 0.5rem);
}
.color-label[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  place-self: center;
}
.color-swatch[_ngcontent-%COMP%] {
  position: relative;
  display: block;
  block-size: inherit;
  border: var(--%NS%bx-border-width) var(--%NS%bx-border-style) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
}
@supports (corner-shape: superellipse(1.5)) {
  .color-swatch[_ngcontent-%COMP%] {
    corner-shape: superellipse(var(--%NS%bx-corner-smoothing, 1.8));
  }
}
.mode-example[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-5, 1.25rem);
  min-inline-size: 0;
}
.mode-description__highlight[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: baseline;
  gap: var(--%NS%bx-space-1, 0.25rem);
  color: var(--%NS%bx-accent);
  font-weight: 600;
  white-space: nowrap;
}
.mode-description__highlight[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  display: inline-flex;
  align-self: center;
}
.foreground-pairs[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--%NS%bx-space-4, 1rem);
}
.color-pair[_ngcontent-%COMP%] {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 2;
  row-gap: var(--%NS%bx-space-2, 0.5rem);
  min-width: 0;
}
.color-pair-current[_ngcontent-%COMP%], 
.color-pair-opposite[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--%NS%bx-space-5, 1.25rem);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  text-align: center;
}
.color-pair-current[_ngcontent-%COMP%] {
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.color-pair-current[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1;
}
.color-pair-current[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 0.875rem;
}
.color-pair-current[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  opacity: 0.75;
}
.color-pair-opposite[_ngcontent-%COMP%] {
  min-height: 4rem;
  padding: var(--%NS%bx-space-2, 0.5rem) var(--%NS%bx-space-4, 1rem);
  flex-direction: row;
  justify-content: space-between;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.color-pair-opposite[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 0.75rem;
}
.color-pair-opposite[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  font-size: 1.25rem;
  line-height: 1;
}
.geometry-sample[_ngcontent-%COMP%] {
  --%NS%bx-card-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  --%NS%bx-card-shadow: var(--%NS%bx-shadow-md, 0 4px 8px -1px rgba(0, 0, 0, 0.15), 0 2px 4px -2px rgba(0, 0, 0, 0.12));
  --%NS%bx-card-padding: var(--%NS%bx-space-6, 1.5rem);
  display: block;
  width: 100%;
  min-inline-size: 0;
}
.geometry-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-5, 1.25rem);
  min-inline-size: 0;
}
.sample-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-heading);
}
.sample-heading[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
}
.spacing-scale[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.spacing-scale[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  min-inline-size: 0;
}
.spacing-scale[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  display: block;
  flex: none;
  block-size: var(--%NS%bx-space-2, 0.5rem);
  max-inline-size: 60%;
  border-radius: var(--%NS%bx-rounded-sm, 0.25rem);
  background: var(--%NS%bx-accent);
}
.space-four[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-space-4, 1rem);
}
.space-eight[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-space-8, 2rem);
}
.space-twelve[_ngcontent-%COMP%] {
  inline-size: var(--%NS%bx-space-12, 3rem);
}
.geometry-labels[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--%NS%bx-space-3, 0.75rem);
  font-size: 0.8125rem;
}
.geometry-labels[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  margin: var(--%NS%bx-space-1, 0.25rem) 0 0;
}
.export-section[_ngcontent-%COMP%]   app-code[_ngcontent-%COMP%] {
  display: block;
  padding-inline-end: var(--%NS%bx-space-3, 0.75rem);
}
@container (max-width: 768px) {
  .hero-content[_ngcontent-%COMP%] {
    position: relative;
    z-index: 1;
    grid-column: 1/-1;
  }
  app-theme-palette-preview[_ngcontent-%COMP%] {
    position: absolute;
    inset-block-start: var(--%NS%bx-space-12, 3rem);
    inset-inline-end: 0;
    inline-size: min(65%, 20rem);
    opacity: 0.35;
    pointer-events: none !important;
  }
}
@media (forced-colors: active), (prefers-contrast: more) {
  @container (max-width: 768px) {
    app-theme-palette-preview[_ngcontent-%COMP%] {
      display: none;
    }
  }
}
@media (forced-colors: active) {
  .foreground-pairs[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
    outline: 1px solid CanvasText;
  }
}`]})};export{ve as ThemeStudioDemo};