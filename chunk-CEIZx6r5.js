import{t as o}from"./chunk-DfE9UpOf.js";import{E as je,d as Ae,f as je$1,t as S,u as ce,w as Z}from"./main-UGAC7E2K.js";import"./chunk-P4pitgWj.js";import{o as Me$1}from"./chunk-0O52cVfW.js";import{c as _e}from"./chunk-CBks36Dn.js";import{R as el,S as Ws,X as ml,i as Gi,rt as pl,v as Un,x as Wn}from"./chunk-CKcB48DR.js";import{$n as Xl,Aa as q,Bi as jr,Ea as pk,Fn as Vo,J as Gy,Ji as lD,Ka as s1,Lo as ye,Oa as pr,P as Fo,Qa as sk,Qi as le,Qn as XT,Qt as Oo,Ra as qn,Si as ho,Tt as Kl,Vr as cr,Wn as Wt,ao as tb,bi as he,dr as Ym,ei as eb,fa as nk,fn as Rd,h as B1,ho as ue,j as F1,jo as xa,jr as b,kn as Ul,ln as Ql,lt as J1,r as $e,si as fD,tn as Pr,tr as Xq,ui as fo,un as Qq,vn as T1,vr as Zl,wn as U,yr as Zm,zi as jo}from"./chunk-BaxAIo72.js";var Pe=[`ring`];var Me=[`surfacePanel`];function Oe(r,o){if(r&1&&(cr(0,`div`,5),Ql(1,`bx-card`,6,1),jr()),r&2){let i=o.$implicit;xa(`--%NS%panel-index`,i),Ul(),pr(`bxSurfaceInteractive`,!1)(`surfaceEffects`,!1)}}var P=class r{bxA11yService=b(jo);nativeElement=b(ye).nativeElement;destroyRef=b(he);ngZone=b(le);aperture=new Fo(0,ho.soft);mounted=q(!1);visible=q(!1);documentVisible=q(!1);ring=Xq(`ring`);panelElements=Qq(`surfacePanel`,{read:ye});panels=[0,1,2,3,4,5];elapsed=0;stopFrame;finePointer;constructor(){Wt(()=>this.ngZone.runOutsideAngular(()=>this.connect())),$e(()=>{let o=this.bxA11yService.isReducedMotion(),i=this.mounted(),a=i&&this.visible()&&this.documentVisible()&&!o;ue(()=>this.ngZone.runOutsideAngular(()=>this.syncMotion(a,i&&o)))}),this.destroyRef.onDestroy(()=>this.stopFrame?.())}setHovered(o,i){o.pointerType===`touch`||!this.finePointer?.matches||this.bxA11yService.isReducedMotion()||!this.stopFrame||(this.aperture.target=i?1:0)}connect(){let o=this.nativeElement.ownerDocument,i=()=>this.documentVisible.set(!o.hidden),a=new IntersectionObserver(([c])=>this.visible.set(c.isIntersecting));this.finePointer=o.defaultView?.matchMedia(`(hover: hover) and (pointer: fine)`),i(),a.observe(this.nativeElement),o.addEventListener(`visibilitychange`,i),this.mounted.set(!0),this.destroyRef.onDestroy(()=>{a.disconnect(),o.removeEventListener(`visibilitychange`,i)})}syncMotion(o,i){if(!o){this.stopFrame?.(),this.stopFrame=void 0,this.aperture.snap(0),i&&(this.elapsed=0,this.paint(!1));return}if(this.stopFrame)return;let a=-1/0;this.stopFrame=Vo(c=>{this.elapsed+=c,this.aperture.step(c);let d=this.elapsed-a>=.125;return d&&(a=this.elapsed),this.paint(!0,d),!0})}paint(o,i=!0){let a=this.ring()?.nativeElement;if(!a)return;let c=Math.max(0,Math.min(1,this.aperture.value)),d=o?this.elapsed*2%360:0;qn(a,{transform:`rotate(${d.toFixed(3)}deg)`}),this.panelElements().forEach(({nativeElement:M},x)=>{let L=this.elapsed*Math.PI*2/(9+x*.8)+x*Math.PI/3,F=o?Math.sin(L):0,fe=o?Math.cos(L)*.3:0,Se=c*9+F*.65,ye=-14+c*4+F*.25;qn(M,{transform:`translate(${fe.toFixed(3)}%, ${Se.toFixed(3)}%) rotate(${ye.toFixed(3)}deg)`},i)})}static ɵfac=function(i){return new(i||r)};static ɵcmp=Oo({type:r,selectors:[[`app-theme-palette-preview`]],viewQuery:function(i,a){i&1&&Gy(a.ring,Pe,5)(a.panelElements,Me,5,ye),i&2&&eb(2)},hostAttrs:[`aria-hidden`,`true`],decls:5,vars:0,consts:[[`ring`,``],[`surfacePanel`,``],[1,`palette-stage`,3,`pointerenter`,`pointerleave`,`pointercancel`],[1,`palette-ring`],[1,`panel-position`,3,`--%NS%panel-index`],[1,`panel-position`],[`bxSurface`,``,`bxSurfaceGlassiness`,`auto`,1,`glass-panel`,3,`bxSurfaceInteractive`,`surfaceEffects`]],template:function(i,a){i&1&&(cr(0,`div`,2),fo(`pointerenter`,function(d){return a.setHovered(d,!0)})(`pointerleave`,function(d){return a.setHovered(d,!1)})(`pointercancel`,function(d){return a.setHovered(d,!1)}),cr(1,`div`,3,0),Ym(3,Oe,3,4,`div`,4,XT),jr()()),i&2&&(Ul(3),Zm(a.panels))},dependencies:[el,lD],styles:[`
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
}`]})};var we=(r,o)=>o.token;var Ne=(r,o)=>o.background;function Ee(r,o){if(r&1&&(cr(0,`div`,19)(1,`div`,56),Ql(2,`span`,57),cr(3,`h3`,58),T1(4),jr()(),cr(5,`code`),T1(6),jr(),cr(7,`p`),T1(8),jr()()),r&2){let i=o.$implicit;Ul(2),xa(`background-color`,`var(`+i.token+`)`),Ul(),xa(`color`,`var(`+i.textColorToken+`)`),Ul(),nk(i.label),Ul(2),nk(i.token),Ul(2),nk(i.description)}}function Te(r,o){r&1&&T1(0,` Working on the dark side? We'll bring it to light. `)}function ke(r,o){r&1&&T1(0,` On the light side? We'll bring in the dark. `)}function ze(r,o){if(r&1&&(cr(0,`div`,33)(1,`div`,59)(2,`strong`),T1(3,`Aa`),jr(),cr(4,`span`),T1(5),jr(),cr(6,`small`),T1(7),jr()(),cr(8,`div`,60)(9,`span`),T1(10),jr(),cr(11,`strong`),T1(12,`Aa`),jr()()()),r&2){let i=o.$implicit,a=Pr(),c=B1(35),d=B1(36);Ul(),xa(`background-color`,a.themeStudioService.effective(i.background,c))(`color`,a.themeStudioService.effective(i.foreground,c)),Ul(4),sk(``,i.label,` / `,i.foregroundLabel),Ul(2),tb(``,c===`light`?`Light`:`Dark`,` mode`),Ul(),xa(`background-color`,a.themeStudioService.effective(i.background,d))(`color`,a.themeStudioService.effective(i.foreground,d)),Ul(2),tb(``,d===`light`?`Light`:`Dark`,` mode`)}}function De(r,o){if(r&1&&Ql(0,`app-code`,61),r&2){let i=Pr();pr(`files`,i.exportFiles())}}function Le(r,o){r&1&&Ql(0,`app-readme`,62)}var ve=class r{modalService=b(_e);themeStudioService=b(je);modes=[`light`,`dark`];colors=o;colorPairs=[{label:`Primary`,foregroundLabel:`on-primary`,background:`--bx-primary`,foreground:`--bx-on-primary`},{label:`Accent`,foregroundLabel:`on-accent`,background:`--bx-accent`,foreground:`--bx-on-accent`}];paletteLabel=U(()=>Rd.find(o=>o.id===this.themeStudioService.themingService.palette())?.label??`Custom palette`);exportFiles=U(()=>[{title:`styles.scss`,path:`studio-home-export.scss`,language:`scss`,content:this.themeStudioService.scss()}]);setMode(o){je$1(this.themeStudioService,o)}openSetup(){Ae(this.modalService,this.themeStudioService)}static ɵfac=function(i){return new(i||r)};static ɵcmp=Oo({type:r,selectors:[[`app-theme-studio-demo`]],decls:131,vars:10,consts:[[`exportCode`,``],[`guide`,``],[3,`showBreadcrumbs`,`autoResolveTitlesFromNavigation`],[1,`hero`],[1,`hero-content`],[1,`hero-subtitle`],[1,`hero-actions`],[`type`,`button`,`bx-button`,``,`variant`,`filled`,`color`,`primary`,3,`click`],[`name`,`sliders-horizontal`,`size`,`18`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,`color`,`accent`,3,`click`],[`name`,`dices`,`size`,`18`],[1,`studio-content`],[1,`showcase-sections`],[`aria-labelledby`,`color-heading`,1,`showcase-section`,`split-section`],[1,`section-copy`],[1,`eyebrow`],[`id`,`color-heading`],[1,`color-section-container`],[1,`color-roles`],[1,`color-role`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/tokens`],[`name`,`arrow-right`,`size`,`16`],[`aria-labelledby`,`mode-heading`,1,`showcase-section`,`split-section`],[`id`,`mode-heading`],[1,`mode-description`],[1,`mode-description__highlight`],[`name`,`sparkles`,`size`,`16`,`color`,`accent`],[`ariaLabel`,`Preview theme mode`,3,`selectedValueChange`,`selectedValue`],[`label`,`Light`,`icon`,`sun`,`value`,`light`],[`label`,`Dark`,`icon`,`moon`,`value`,`dark`],[`label`,`Auto`,`icon`,`monitor`,`value`,`auto`],[1,`mode-example`],[1,`foreground-pairs`],[1,`color-pair`],[`aria-labelledby`,`layout-heading`,1,`showcase-section`,`split-section`],[`id`,`layout-heading`],[1,`geometry-sample`,3,`surfaceEffects`],[1,`geometry-content`],[1,`sample-heading`],[`name`,`ruler`,`size`,`22`],[`aria-label`,`Spacing scale: 4, 8 and 12`,1,`spacing-scale`],[1,`space-four`],[1,`space-eight`],[1,`space-twelve`],[1,`geometry-labels`],[`aria-labelledby`,`export-heading`,1,`showcase-section`,`export-section`],[`id`,`export-heading`],[1,`action-row`],[`type`,`button`,`bx-button`,``,`variant`,`tonal`,3,`click`],[`name`,`copy`,`size`,`18`],[`bx-button`,``,`variant`,`tonal`,`routerLink`,`/new-project`],[`name`,`plus`,`size`,`18`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/installation`],[`name`,`arrow-up-right`,`size`,`16`],[`title`,`Inspect generated SCSS`,3,`contentTemplate`],[`title`,`Theme Studio guide`,3,`contentTemplate`],[1,`color-swatch-container`],[`aria-hidden`,`true`,1,`color-swatch`],[1,`color-label`],[1,`color-pair-current`],[1,`color-pair-opposite`],[`maxHeight`,`20rem`,3,`files`],[`path`,`projects/playground/src/app/components/shared/theme-studio/README.md`]],template:function(i,a){if(i&1&&(cr(0,`bx-page-container`,2)(1,`bx-page-content`)(2,`header`,3)(3,`div`,4)(4,`h1`),T1(5,`Theme Studio`),jr(),cr(6,`p`,5),T1(7,`Customize palettes and shared tokens, preview changes, and export your theme.`),jr(),cr(8,`div`,6)(9,`button`,7),fo(`click`,function(){return a.themeStudioService.open.set(!0)}),Ql(10,`bx-icon`,8),T1(11,` Customize theme `),jr(),cr(12,`button`,9),fo(`click`,function(){return a.themeStudioService.randomize()}),Ql(13,`bx-icon`,10),T1(14,` Randomize theme `),jr()()(),Ql(15,`app-theme-palette-preview`),jr(),cr(16,`div`,11)(17,`div`,12)(18,`section`,13)(19,`div`,14)(20,`span`,15),T1(21,`01 / Color Foundation`),jr(),cr(22,`h2`,16),T1(23,`Build your theme from the colors up.`),jr(),cr(24,`p`),T1(25,` Start with a palette and make it your own. Blocks uses semantic tokens to give each color a role, so changing a single value carries through buttons, cards, menus, and more. `),jr(),Ql(26,`app-theme-palette-select`),jr(),cr(27,`div`,17)(28,`div`,18),Ym(29,Ee,9,7,`div`,19,we),jr(),cr(31,`a`,20),T1(32,`Browse the token catalog`),Ql(33,`bx-icon`,21),jr()()(),cr(34,`section`,22),pk(35)(36),cr(37,`div`,14)(38,`span`,15),T1(39,`02 / Color Harmony`),jr(),cr(40,`h2`,23),T1(41,`Bring your colors together in perfect harmony.`),jr(),cr(42,`p`,24),Kl(43,Te,1,0)(44,ke,1,0),T1(45,` Theme Studio `),cr(46,`span`,25),Ql(47,`bx-icon`,26),T1(48,` automatically `),jr(),T1(49),jr(),cr(50,`bx-tabs`,27),fo(`selectedValueChange`,function(d){return a.setMode(d)}),Ql(51,`bx-tab`,28)(52,`bx-tab`,29)(53,`bx-tab`,30),jr()(),cr(54,`div`,31)(55,`div`,32),Ym(56,ze,13,12,`div`,33,Ne),jr()()(),cr(58,`section`,34)(59,`div`,14)(60,`span`,15),T1(61,`03 / Shape & Space`),jr(),cr(62,`h2`,35),T1(63,`Give every detail its own character.`),jr(),cr(64,`p`),T1(65,` Colors are only part of the story. Fine-tune corner radii, borders, spacing, and shadows through shared design tokens that keep your components beautifully consistent. From subtle adjustments to bold changes, every detail helps shape the look and feel of your interface. `),jr()(),cr(66,`bx-card`,36)(67,`div`,37)(68,`div`,38),Ql(69,`bx-icon`,39),cr(70,`strong`),T1(71,`Shared measurements`),jr()(),cr(72,`div`,40)(73,`div`),Ql(74,`span`,41),cr(75,`code`),T1(76,`--bx-space-4`),jr()(),cr(77,`div`),Ql(78,`span`,42),cr(79,`code`),T1(80,`--bx-space-8`),jr()(),cr(81,`div`),Ql(82,`span`,43),cr(83,`code`),T1(84,`--bx-space-12`),jr()()(),cr(85,`dl`,44)(86,`div`)(87,`dt`),T1(88,`Corner`),jr(),cr(89,`dd`)(90,`code`),T1(91,`--bx-rounded-lg`),jr()()(),cr(92,`div`)(93,`dt`),T1(94,`Contour`),jr(),cr(95,`dd`)(96,`code`),T1(97,`--bx-border-width`),jr()()(),cr(98,`div`)(99,`dt`),T1(100,`Depth`),jr(),cr(101,`dd`)(102,`code`),T1(103,`--bx-shadow-md`),jr()()()()()()(),cr(104,`section`,45)(105,`div`,14)(106,`span`,15),T1(107,`03 / Use your theme`),jr(),cr(108,`h2`,46),T1(109,`From preview to application.`),jr(),cr(110,`p`),T1(111,` Export SCSS for your application's `),cr(112,`code`),T1(113,`styles.scss`),jr(),T1(114,`. Save Studio JSON from the editor to keep an editable copy you can import later. `),jr()(),cr(115,`div`,47)(116,`button`,48),fo(`click`,function(){return a.openSetup()}),Ql(117,`bx-icon`,49),T1(118,` Copy / setup `),jr(),cr(119,`a`,50),Ql(120,`bx-icon`,51),T1(121,` Start a new project `),jr(),cr(122,`a`,52),T1(123,` Package setup `),Ql(124,`bx-icon`,53),jr()(),cr(125,`bx-collapsible`,54),Zl(126,De,1,1,`ng-template`,null,0,J1),jr(),cr(128,`bx-collapsible`,55),Zl(129,Le,1,0,`ng-template`,null,1,J1),jr()()()()()()),i&2){let c=s1(127),d=s1(130);pr(`showBreadcrumbs`,!1)(`autoResolveTitlesFromNavigation`,!1),Ul(29),Zm(a.colors),Ul(6);let M=F1(a.themeStudioService.themingService.activeTheme());Ul();let x=F1(a.themeStudioService.oppositeMode());Ul(7),Xl(M===`dark`?43:44),Ul(6),tb(` generates the `,x,` counterpart, but you're free to fine-tune both independently. `),Ul(),pr(`selectedValue`,a.themeStudioService.themingService.applicationTheme()??`auto`),Ul(6),Zm(a.colorPairs),Ul(10),pr(`surfaceEffects`,!1),Ul(59),pr(`contentTemplate`,c),Ul(3),pr(`contentTemplate`,d)}},dependencies:[Gi,Me$1,fD,el,Wn,pl,ml,Un,Ws,Z,S,P,ce],styles:[`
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