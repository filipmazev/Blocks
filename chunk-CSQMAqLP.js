import{t as o}from"./chunk-DfE9UpOf.js";import{M as Z,_ as Ae,b as je,g as ce,t as A,v as je$1}from"./main-MEEFEWGM.js";import"./chunk-Ch9Kc6_F.js";import{l as Ne$1}from"./chunk-D2L1ZTWt.js";import{n as De$1}from"./chunk-BWddZ0rk.js";import{I as gl,K as ml,Y as nl,m as Qi,o as Gn,s as Gs,v as Wn}from"./chunk-DZJgBHVi.js";import{Ci as he,Cr as b,Et as Kt,H as Fo,Hn as Wy,Ii as jn,Jn as Xm,Ka as rb,Mt as Lo,Ni as ik,No as xD,Pn as W,Qt as P1,R as F,Ra as r1,Rr as de,Sn as U1,Ti as hr,U as Fr,Uo as ye,X as Gn$1,Y as Gl,Yr as ed,Yt as Od,Zr as eo,a as $e,ai as fk,ca as nb,cn as Ql,eo as sA,go as u1,gt as Jl,ia as n4,it as Ho,ka as pr,ln as Qm,ni as fe,qn as Xl,so as sk,t as $1,wi as ho,wr as bD,x as Br,za as r4,zo as xo}from"./chunk-CYvHp0iB.js";var Pe=[`ring`];var Me=[`surfacePanel`];function Oe(r,o){if(r&1&&(pr(0,`div`,5),ed(1,`bx-card`,6,1),Fr()),r&2){let i=o.$implicit;jn(`--%NS%panel-index`,i),Gl(),hr(`bxSurfaceInteractive`,!1)(`surfaceEffects`,!1)}}var P=class r{bxA11yService=b(Fo);nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(de);aperture=new Ho(0,xo.soft);mounted=W(!1);visible=W(!1);documentVisible=W(!1);ring=r4(`ring`);panelElements=n4(`surfacePanel`,{read:ye});panels=[0,1,2,3,4,5];elapsed=0;stopFrame;finePointer;constructor(){Kt(()=>this.ngZone.runOutsideAngular(()=>this.connect())),$e(()=>{let o=this.bxA11yService.isReducedMotion(),i=this.mounted(),a=i&&this.visible()&&this.documentVisible()&&!o;fe(()=>this.ngZone.runOutsideAngular(()=>this.syncMotion(a,i&&o)))}),this.destroyRef.onDestroy(()=>this.stopFrame?.())}setHovered(o,i){o.pointerType===`touch`||!this.finePointer?.matches||this.bxA11yService.isReducedMotion()||!this.stopFrame||(this.aperture.target=i?1:0)}connect(){let o=this.nativeElement.ownerDocument,i=()=>this.documentVisible.set(!o.hidden),a=new IntersectionObserver(([c])=>this.visible.set(c.isIntersecting));this.finePointer=o.defaultView?.matchMedia(`(hover: hover) and (pointer: fine)`),i(),a.observe(this.nativeElement),o.addEventListener(`visibilitychange`,i),this.mounted.set(!0),this.destroyRef.onDestroy(()=>{a.disconnect(),o.removeEventListener(`visibilitychange`,i)})}syncMotion(o,i){if(!o){this.stopFrame?.(),this.stopFrame=void 0,this.aperture.snap(0),i&&(this.elapsed=0,this.paint(!1));return}if(this.stopFrame)return;let a=-1/0;this.stopFrame=eo(c=>{this.elapsed+=c,this.aperture.step(c);let d=this.elapsed-a>=.125;return d&&(a=this.elapsed),this.paint(!0,d),!0})}paint(o,i=!0){let a=this.ring()?.nativeElement;if(!a)return;let c=Math.max(0,Math.min(1,this.aperture.value)),d=o?this.elapsed*2%360:0;Gn$1(a,{transform:`rotate(${d.toFixed(3)}deg)`}),this.panelElements().forEach(({nativeElement:M},x)=>{let L=this.elapsed*Math.PI*2/(9+x*.8)+x*Math.PI/3,F=o?Math.sin(L):0,fe=o?Math.cos(L)*.3:0,Se=c*9+F*.65,ye=-14+c*4+F*.25;Gn$1(M,{transform:`translate(${fe.toFixed(3)}%, ${Se.toFixed(3)}%) rotate(${ye.toFixed(3)}deg)`},i)})}static ɵfac=function(i){return new(i||r)};static ɵcmp=Lo({type:r,selectors:[[`app-theme-palette-preview`]],viewQuery:function(i,a){i&1&&Wy(a.ring,Pe,5)(a.panelElements,Me,5,ye),i&2&&rb(2)},hostAttrs:[`aria-hidden`,`true`],decls:5,vars:0,consts:[[`ring`,``],[`surfacePanel`,``],[1,`palette-stage`,3,`pointerenter`,`pointerleave`,`pointercancel`],[1,`palette-ring`],[1,`panel-position`,3,`--%NS%panel-index`],[1,`panel-position`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`glass-panel`,3,`bxSurfaceInteractive`,`surfaceEffects`]],template:function(i,a){i&1&&(pr(0,`div`,2),ho(`pointerenter`,function(d){return a.setHovered(d,!0)})(`pointerleave`,function(d){return a.setHovered(d,!1)})(`pointercancel`,function(d){return a.setHovered(d,!1)}),pr(1,`div`,3,0),Xm(3,Oe,3,4,`div`,4,r1),Fr()()),i&2&&(Gl(3),Qm(a.panels))},dependencies:[nl,bD],styles:[`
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
}`]})};var we=(r,o)=>o.token;var Ne=(r,o)=>o.background;function Ee(r,o){if(r&1&&(pr(0,`div`,19)(1,`div`,56),ed(2,`span`,57),pr(3,`h3`,58),P1(4),Fr()(),pr(5,`code`),P1(6),Fr(),pr(7,`p`),P1(8),Fr()()),r&2){let i=o.$implicit;Gl(2),jn(`background-color`,`var(`+i.token+`)`),Gl(),jn(`color`,`var(`+i.textColorToken+`)`),Gl(),sk(i.label),Gl(2),sk(i.token),Gl(2),sk(i.description)}}function Te(r,o){r&1&&P1(0,` Working on the dark side? We'll bring it to light. `)}function ke(r,o){r&1&&P1(0,` On the light side? We'll bring in the dark. `)}function ze(r,o){if(r&1&&(pr(0,`div`,33)(1,`div`,59)(2,`strong`),P1(3,`Aa`),Fr(),pr(4,`span`),P1(5),Fr(),pr(6,`small`),P1(7),Fr()(),pr(8,`div`,60)(9,`span`),P1(10),Fr(),pr(11,`strong`),P1(12,`Aa`),Fr()()()),r&2){let i=o.$implicit,a=Br(),c=$1(35),d=$1(36);Gl(),jn(`background-color`,a.themeStudioService.effective(i.background,c))(`color`,a.themeStudioService.effective(i.foreground,c)),Gl(4),ik(``,i.label,` / `,i.foregroundLabel),Gl(2),nb(``,c===`light`?`Light`:`Dark`,` mode`),Gl(),jn(`background-color`,a.themeStudioService.effective(i.background,d))(`color`,a.themeStudioService.effective(i.foreground,d)),Gl(2),nb(``,d===`light`?`Light`:`Dark`,` mode`)}}function De(r,o){if(r&1&&ed(0,`app-code`,61),r&2){let i=Br();hr(`files`,i.exportFiles())}}function Le(r,o){r&1&&ed(0,`app-readme`,62)}var ve=class r{modalService=b(De$1);themeStudioService=b(je);modes=[`light`,`dark`];colors=o;colorPairs=[{label:`Primary`,foregroundLabel:`on-primary`,background:`--bx-primary`,foreground:`--bx-on-primary`},{label:`Accent`,foregroundLabel:`on-accent`,background:`--bx-accent`,foreground:`--bx-on-accent`}];paletteLabel=F(()=>Od.find(o=>o.id===this.themeStudioService.themingService.palette())?.label??`Custom palette`);exportFiles=F(()=>[{title:`styles.scss`,path:`studio-home-export.scss`,language:`scss`,content:this.themeStudioService.scss()}]);setMode(o){je$1(this.themeStudioService,o)}openSetup(){Ae(this.modalService,this.themeStudioService)}static ɵfac=function(i){return new(i||r)};static ɵcmp=Lo({type:r,selectors:[[`app-theme-studio-demo`]],decls:131,vars:10,consts:[[`exportCode`,``],[`guide`,``],[3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[1,`hero`],[1,`hero-content`],[1,`hero-subtitle`],[1,`hero-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`primary`,3,`click`],[`name`,`sliders-horizontal`,`size`,`18`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`dices`,`size`,`18`],[1,`studio-content`],[1,`showcase-sections`],[`aria-labelledby`,`color-heading`,1,`showcase-section`,`split-section`],[1,`section-copy`],[1,`eyebrow`],[`id`,`color-heading`],[1,`color-section-container`],[1,`color-roles`],[1,`color-role`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/tokens`],[`name`,`arrow-right`,`size`,`16`],[`aria-labelledby`,`mode-heading`,1,`showcase-section`,`split-section`],[`id`,`mode-heading`],[1,`mode-description`],[1,`mode-description__highlight`],[`name`,`sparkles`,`size`,`16`,`color`,`accent`],[`ariaLabel`,`Preview theme mode`,3,`selectedValueChange`,`selectedValue`],[`label`,`Light`,`icon`,`sun`,`value`,`light`],[`label`,`Dark`,`icon`,`moon`,`value`,`dark`],[`label`,`Auto`,`icon`,`monitor`,`value`,`auto`],[1,`mode-example`],[1,`foreground-pairs`],[1,`color-pair`],[`aria-labelledby`,`layout-heading`,1,`showcase-section`,`split-section`],[`id`,`layout-heading`],[1,`geometry-sample`,3,`surfaceEffects`],[1,`geometry-content`],[1,`sample-heading`],[`name`,`ruler`,`size`,`22`],[`aria-label`,`Spacing scale: 4, 8 and 12`,1,`spacing-scale`],[1,`space-four`],[1,`space-eight`],[1,`space-twelve`],[1,`geometry-labels`],[`aria-labelledby`,`export-heading`,1,`showcase-section`,`export-section`],[`id`,`export-heading`],[1,`action-row`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`copy`,`size`,`18`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/new-project`],[`name`,`plus`,`size`,`18`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/installation`],[`name`,`arrow-up-right`,`size`,`16`],[`title`,`Inspect generated SCSS`,3,`contentTemplate`],[`title`,`Theme Studio guide`,3,`contentTemplate`],[1,`color-swatch-container`],[`aria-hidden`,`true`,1,`color-swatch`],[1,`color-label`],[1,`color-pair-current`],[1,`color-pair-opposite`],[`maxHeight`,`20rem`,3,`files`],[`path`,`projects/playground/src/app/components/shared/theme-studio/README.md`]],template:function(i,a){if(i&1&&(pr(0,`bx-page-container`,2)(1,`bx-page-content`)(2,`header`,3)(3,`div`,4)(4,`h1`),P1(5,`Theme Studio`),Fr(),pr(6,`p`,5),P1(7,`Customize palettes and shared tokens, preview changes, and export your theme.`),Fr(),pr(8,`div`,6)(9,`button`,7),ho(`click`,function(){return a.themeStudioService.open.set(!0)}),ed(10,`bx-icon`,8),P1(11,` Customize theme `),Fr(),pr(12,`button`,9),ho(`click`,function(){return a.themeStudioService.randomize()}),ed(13,`bx-icon`,10),P1(14,` Randomize theme `),Fr()()(),ed(15,`app-theme-palette-preview`),Fr(),pr(16,`div`,11)(17,`div`,12)(18,`section`,13)(19,`div`,14)(20,`span`,15),P1(21,`01 / Color Foundation`),Fr(),pr(22,`h2`,16),P1(23,`Build your theme from the colors up.`),Fr(),pr(24,`p`),P1(25,` Start with a palette and make it your own. Blocks uses semantic tokens to give each color a role, so changing a single value carries through buttons, cards, menus, and more. `),Fr(),ed(26,`app-theme-palette-select`),Fr(),pr(27,`div`,17)(28,`div`,18),Xm(29,Ee,9,7,`div`,19,we),Fr(),pr(31,`a`,20),P1(32,`Browse the token catalog`),ed(33,`bx-icon`,21),Fr()()(),pr(34,`section`,22),fk(35)(36),pr(37,`div`,14)(38,`span`,15),P1(39,`02 / Color Harmony`),Fr(),pr(40,`h2`,23),P1(41,`Bring your colors together in perfect harmony.`),Fr(),pr(42,`p`,24),Ql(43,Te,1,0)(44,ke,1,0),P1(45,` Theme Studio `),pr(46,`span`,25),ed(47,`bx-icon`,26),P1(48,` automatically `),Fr(),P1(49),Fr(),pr(50,`bx-tabs`,27),ho(`selectedValueChange`,function(d){return a.setMode(d)}),ed(51,`bx-tab`,28)(52,`bx-tab`,29)(53,`bx-tab`,30),Fr()(),pr(54,`div`,31)(55,`div`,32),Xm(56,ze,13,12,`div`,33,Ne),Fr()()(),pr(58,`section`,34)(59,`div`,14)(60,`span`,15),P1(61,`03 / Shape & Space`),Fr(),pr(62,`h2`,35),P1(63,`Give every detail its own character.`),Fr(),pr(64,`p`),P1(65,` Colors are only part of the story. Fine-tune corner radii, borders, spacing, and shadows through shared design tokens that keep your components beautifully consistent. From subtle adjustments to bold changes, every detail helps shape the look and feel of your interface. `),Fr()(),pr(66,`bx-card`,36)(67,`div`,37)(68,`div`,38),ed(69,`bx-icon`,39),pr(70,`strong`),P1(71,`Shared measurements`),Fr()(),pr(72,`div`,40)(73,`div`),ed(74,`span`,41),pr(75,`code`),P1(76,`--bx-space-4`),Fr()(),pr(77,`div`),ed(78,`span`,42),pr(79,`code`),P1(80,`--bx-space-8`),Fr()(),pr(81,`div`),ed(82,`span`,43),pr(83,`code`),P1(84,`--bx-space-12`),Fr()()(),pr(85,`dl`,44)(86,`div`)(87,`dt`),P1(88,`Corner`),Fr(),pr(89,`dd`)(90,`code`),P1(91,`--bx-rounded-lg`),Fr()()(),pr(92,`div`)(93,`dt`),P1(94,`Contour`),Fr(),pr(95,`dd`)(96,`code`),P1(97,`--bx-border-width`),Fr()()(),pr(98,`div`)(99,`dt`),P1(100,`Depth`),Fr(),pr(101,`dd`)(102,`code`),P1(103,`--bx-shadow-md`),Fr()()()()()()(),pr(104,`section`,45)(105,`div`,14)(106,`span`,15),P1(107,`03 / Use your theme`),Fr(),pr(108,`h2`,46),P1(109,`From preview to application.`),Fr(),pr(110,`p`),P1(111,` Export SCSS for your application's `),pr(112,`code`),P1(113,`styles.scss`),Fr(),P1(114,`. Save Studio JSON from the editor to keep an editable copy you can import later. `),Fr()(),pr(115,`div`,47)(116,`button`,48),ho(`click`,function(){return a.openSetup()}),ed(117,`bx-icon`,49),P1(118,` Copy / setup `),Fr(),pr(119,`a`,50),ed(120,`bx-icon`,51),P1(121,` Start a new project `),Fr(),pr(122,`a`,52),P1(123,` Package setup `),ed(124,`bx-icon`,53),Fr()(),pr(125,`bx-collapsible`,54),Xl(126,De,1,1,`ng-template`,null,0,sA),Fr(),pr(128,`bx-collapsible`,55),Xl(129,Le,1,0,`ng-template`,null,1,sA),Fr()()()()()()),i&2){let c=u1(127),d=u1(130);hr(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),Gl(29),Qm(a.colors),Gl(6);let M=U1(a.themeStudioService.themingService.activeTheme());Gl();let x=U1(a.themeStudioService.oppositeMode());Gl(7),Jl(M===`dark`?43:44),Gl(6),nb(` generates the `,x,` counterpart, but you're free to fine-tune both independently. `),Gl(),hr(`selectedValue`,a.themeStudioService.themingService.applicationTheme()??`auto`),Gl(6),Qm(a.colorPairs),Gl(10),hr(`surfaceEffects`,!1),Gl(59),hr(`contentTemplate`,c),Gl(3),hr(`contentTemplate`,d)}},dependencies:[Qi,Ne$1,xD,nl,Gn,ml,gl,Wn,Gs,Z,A,P,ce],styles:[`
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