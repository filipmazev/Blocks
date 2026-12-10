import{t as le}from"./chunk-DFbIEAFW.js";import{E as je,t as S,u as ce}from"./main-UGAC7E2K.js";import{t as mt}from"./chunk-P4pitgWj.js";import{U as ts,j as ki,m as Zr,o as Me}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{P as bn,R as el,et as nr,n as At,ot as qs,rt as pl,u as Ks,x as Wn}from"./chunk-CKcB48DR.js";import{$n as Xl,Bi as jr,Fi as jM,Ji as lD,Ka as s1,Mt as LN,No as y1,Oa as pr,Qt as Oo,Tt as Kl,Vr as cr,Wa as re,Yi as lK,ao as tb,ci as fK,dr as Ym,fa as nk,fr as Yt,ht as Jm,jr as b,jt as LM,kn as Ul,ln as Ql,lo as tl,lt as J1,ni as ei,r as $e,ri as el$1,si as fD,tn as Pr,u as Ad,ui as fo,vn as T1,vo as ur,vr as Zl,wn as U,yr as Zm,zi as jo}from"./chunk-BaxAIo72.js";var A=class r{themingService=b(ei);paletteClass=U(()=>[this.themingService.palettes.find(i=>i.id===this.themingService.palette())?.className,this.themingService.highContrast()?`high-contrast`:``].join(` `));mode=re.required();static ɵfac=function(t){return new(t||r)};static ɵcmp=Oo({type:r,selectors:[[`app-appearance-mode-preview`]],hostAttrs:[`aria-hidden`,`true`,`inert`,``,`data-bx-light-scope`,``],hostVars:3,hostBindings:function(t,a){t&2&&(ur(`data-theme`,a.mode()),y1(a.paletteClass()))},inputs:{mode:[1,`mode`]},decls:22,vars:5,consts:[[1,`mini-window`],[1,`mini-toolbar`],[`name`,`layers`,`size`,`16`],[1,`mini-toolbar-dot`],[1,`mini-workspace`],[1,`mini-sidebar`],[1,`mini-nav-active`],[`title`,`Workspace`,3,`headingLevel`,`opaque`],[1,`mini-card-row`],[1,`mini-avatar`],[`name`,`check`,`size`,`16`],[`label`,`Project progress`,3,`value`],[1,`mini-card-footer`],[`text`,`Ready`,`size`,`small`,`color`,`accent`,3,`opaque`,`tooltipOnTruncate`]],template:function(t,a){t&1&&(cr(0,`div`,0)(1,`div`,1),Ql(2,`bx-icon`,2),cr(3,`span`),T1(4,`Blocks`),jr(),Ql(5,`span`,3),jr(),cr(6,`div`,4)(7,`div`,5),Ql(8,`span`,6)(9,`span`)(10,`span`),jr(),cr(11,`bx-card`,7)(12,`div`,8)(13,`span`,9),Ql(14,`bx-icon`,10),jr(),cr(15,`span`),T1(16,`Design system`),jr()(),Ql(17,`bx-progress-bar`,11),cr(18,`div`,12)(19,`span`),T1(20,`12 components`),jr(),Ql(21,`bx-tag`,13),jr()()()()),t&2&&(Ul(11),pr(`headingLevel`,4)(`opaque`,!0),Ul(6),pr(`value`,68),Ul(4),pr(`opaque`,!0)(`tooltipOnTruncate`,!1))},dependencies:[el,fD,qs,Ks],styles:[`
[_nghost-%COMP%] {
  display: block;
  block-size: 10rem;
  overflow: hidden;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  background: var(--%NS%bx-bg-neutral);
  color: var(--%NS%bx-text-primary);
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
}
[data-theme=light][_nghost-%COMP%] {
  color-scheme: light;
}
.mini-window[_ngcontent-%COMP%] {
  min-inline-size: 15rem;
  font-size: 0.625rem;
  text-align: start;
}
.mini-toolbar[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
  border-block-end: 1px solid var(--%NS%bx-border-default);
  background: var(--%NS%bx-bg-surface);
  font-weight: 600;
}
.mini-toolbar-dot[_ngcontent-%COMP%] {
  margin-inline-start: auto;
  inline-size: 0.375rem;
  block-size: 0.375rem;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-accent);
}
.mini-workspace[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding: var(--%NS%bx-space-3, 0.75rem);
}
.mini-sidebar[_ngcontent-%COMP%] {
  display: grid;
  align-content: start;
  gap: var(--%NS%bx-space-3, 0.75rem);
  padding-block: var(--%NS%bx-space-2, 0.5rem);
}
.mini-sidebar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  block-size: 0.375rem;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-border-default);
}
.mini-sidebar[_ngcontent-%COMP%]   .mini-nav-active[_ngcontent-%COMP%] {
  background: var(--%NS%bx-primary);
}
bx-card[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-2, 0.5rem);
  --%NS%bx-card-radius: var(--%NS%bx-rounded-md, 0.5rem);
  --%NS%bx-card-title-size: 0.75rem;
}
.mini-card-row[_ngcontent-%COMP%], 
.mini-card-footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
@media (max-width: 640px) {
  [_nghost-%COMP%] {
    block-size: auto;
    min-block-size: 13rem;
    aspect-ratio: 3/4;
  }
  .mini-window[_ngcontent-%COMP%] {
    min-inline-size: 0;
  }
  .mini-toolbar[_ngcontent-%COMP%] {
    gap: var(--%NS%bx-space-1, 0.25rem);
    padding: var(--%NS%bx-space-2, 0.5rem);
  }
  .mini-workspace[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--%NS%bx-space-2, 0.5rem);
    padding: var(--%NS%bx-space-2, 0.5rem);
  }
  .mini-sidebar[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--%NS%bx-space-2, 0.5rem);
    padding-block: 0;
  }
  .mini-card-row[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: start;
  }
  .mini-card-footer[_ngcontent-%COMP%] {
    flex-wrap: wrap;
  }
}
.mini-card-row[_ngcontent-%COMP%] {
  margin-block-end: var(--%NS%bx-space-2, 0.5rem);
}
.mini-avatar[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  inline-size: 1.25rem;
  block-size: 1.25rem;
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-primary);
  color: var(--%NS%bx-on-primary);
}
.mini-card-footer[_ngcontent-%COMP%] {
  justify-content: space-between;
  margin-block-start: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-secondary);
}`]})};var D=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`auto`,label:`Auto`}];var de=[{value:`auto`,label:`Automatic`},{value:`baseline`,label:`Baseline`}];var me=[{value:`auto`,label:`Automatic`},{value:`off`,label:`Off`},{value:`on`,label:`Opt in on this browser`}];var I=(r,i)=>i.value;function ve(r,i){r&1&&Ql(0,`app-appearance-mode-preview`,50)(1,`app-appearance-mode-preview`,51)}function ye(r,i){if(r&1&&Ql(0,`app-appearance-mode-preview`,46),r&2){let t=Pr().$implicit;pr(`mode`,t.value)}}function xe(r,i){if(r&1){let t=Jm();cr(0,`bx-card`,43),fo(`activated`,function(){let d=el$1(t).$implicit,p=Pr();return tl(p.setMode(d.value))}),cr(1,`span`,44)(2,`span`,45),Kl(3,ve,2,0)(4,ye,1,1,`app-appearance-mode-preview`,46),jr(),cr(5,`span`,47)(6,`span`,48),T1(7),Ql(8,`bx-icon`,49),jr()()()()}if(r&2){let t=i.$implicit,a=Pr();pr(`clickable`,!0)(`selected`,a.selectedMode()===t.value)(`ariaLabel`,t.label),Ul(2),Yt(`is-auto`,t.value===`auto`),Ul(),Xl(t.value===`auto`?3:4),Ul(4),nk(t.label),Ul(),pr(`name`,a.selectedMode()===t.value?`check`:`circle`)}}function he(r,i){if(r&1){let t=Jm();cr(0,`bx-slide-toggle`,52),jM(),fo(`ngModelChange`,function(d){el$1(t);let p=Pr();return tl(p.setAutomaticMode(d))}),jr()}if(r&2){let t=Pr();pr(`ngModel`,t.themingService.applicationTheme()===null),LM()}}function fe(r,i){if(r&1){let t=Jm();cr(0,`bx-radio`,53),jM(),fo(`ngModelChange`,function(d){el$1(t);let p=Pr();return tl(p.updateAppearance({quality:d}))}),jr()}if(r&2){let t=i.$implicit,a=Pr();pr(`label`,t.label)(`value`,t.value)(`ngModel`,a.appearance().quality),LM()}}function Se(r,i){if(r&1){let t=Jm();cr(0,`bx-radio`,54),jM(),fo(`ngModelChange`,function(d){el$1(t);let p=Pr();return tl(p.updateAppearance({glassiness:d}))}),jr()}if(r&2){let t=i.$implicit,a=Pr();pr(`label`,t.label)(`value`,t.value)(`disabled`,a.appearance().quality===`baseline`)(`ngModel`,a.appearance().glassiness??`auto`),LM()}}function _e(r,i){if(r&1&&(cr(0,`div`,55)(1,`div`)(2,`h3`),T1(3,`One configuration. Every component.`),jr(),cr(4,`p`),T1(5,`Surfaces follow the existing semantic theme. Use the controls above, or configure the theming service in your application.`),jr()(),cr(6,`pre`,56),Ql(7,`code`,57),jr()(),Ql(8,`app-readme`,58)),r&2){let t=Pr();Ul(7),pr(`appCodeHighlight`,t.codeExample)}}var ge=class r{bxA11yService=b(jo);windowDimensionsService=b(Ad);themingService=b(ei);themeStudioService=b(je);appearance=this.themingService.appearance;reducedMotion=this.bxA11yService.isReducedMotion;compactModes=U(()=>this.windowDimensionsService.dimensions().width<=this.windowDimensionsService.breakpoints.sm);modes=U(()=>this.compactModes()?D.filter(i=>i.value!==`auto`):D);selectedMode=U(()=>this.compactModes()?this.themingService.activeTheme():this.themingService.applicationTheme()??`auto`);translucencyDescription=U(()=>{let i=this.appearance().translucency;return i<.25?`Lighter tint and blur`:i<.75?`Balanced tint and blur`:`Stronger tint and blur`});qualities=de;glassinessModes=me;codeExample=`const themingService = inject(ThemingService);

// Balanced glass throughout the application, including open overlays.
themingService.setAppearance({ translucency: 0.5 });

// Browser policy for explicitly selected glassy controls.
themingService.setAppearance({ glassiness: 'auto' });

// Opaque surfaces are an accessibility preference.
themingService.setAppearance({ reducedTransparency: true });

// Opt in only the controls that benefit from refraction.
<button bx-button variant="icon" glassiness="auto">\u2026</button>
<section bxSurface bxSurfaceGlassiness="auto">\u2026</section>`;constructor(){$e(()=>{this.qualities.some(i=>i.value===this.appearance().quality)||this.themingService.setAppearance({quality:`auto`})})}updateAppearance(i){this.themingService.setAppearance(i)}setMode(i){this.compactModes()&&this.themingService.applicationTheme()===null&&i===this.themingService.activeTheme()||this.themingService.setApplicationTheme(i===`auto`?null:i)}setAutomaticMode(i){this.themingService.setApplicationTheme(i?null:this.themingService.activeTheme())}setMotion(i){this.bxA11yService.setReducedMotion(i)}reset(){this.themingService.resetAppearance()}static ɵfac=function(t){return new(t||r)};static ɵcmp=Oo({type:r,selectors:[[`app-appearance`]],decls:83,vars:18,consts:[[`translucency`,``],[`documentation`,``],[`pageDescription`,`Configure the shared theme, palette, surfaces, and effects used throughout the playground.`],[`role`,`group`,`aria-label`,`Appearance mode`,1,`mode-picker`],[`highlightColor`,`accent`,1,`mode-choice`,3,`clickable`,`selected`,`ariaLabel`],[`label`,`Automatic`,`labelPosition`,`before`,`subscriptSizing`,`dynamic`,1,`mode-auto`,3,`ngModel`],[`aria-labelledby`,`surfaces-title`,1,`settings-section`,`surfaces-section`],[1,`section-heading`],[`id`,`surfaces-title`],[`size`,`full`,1,`surface-layout`],[1,`surface-introduction`],[1,`panel-heading`],[`id`,`surface-appearance-title`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`color`,`grayscale`,`aria-label`,`Reset surface appearance`,3,`click`],[1,`surface-demo-column`],[`bxSurface`,``,1,`preview-column`],[1,`translucency-controls-container`],[`aria-label`,`Translucency`,`aria-describedby`,`translucency-note`,1,`translucency-controls`,3,`bxTooltip`],[1,`translucency-range`],[`name`,`circle-dashed`,`size`,`20`,`ariaLabel`,`Lighter tint`,3,`decorative`],[`id`,`appearance-translucency`,`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`1`,`step`,`0.01`,`aria-label`,`Translucency`,`aria-describedby`,`translucency-note`,3,`input`,`value`,`disabled`],[`name`,`circle`,`size`,`20`,`ariaLabel`,`Richly tinted`,1,`translucency-tinted-icon`,3,`decorative`],[`id`,`translucency-note`,1,`section-note`],[`title`,`Advanced settings`,1,`advanced-settings`,3,`headingLevel`],[1,`advanced-grid`],[1,`rendering-options`],[1,`quality-picker`],[`name`,`appearance-quality`,`subscriptSizing`,`dynamic`,3,`label`,`value`,`ngModel`],[1,`section-note`],[`name`,`appearance-glassiness`,`subscriptSizing`,`dynamic`,3,`label`,`value`,`disabled`,`ngModel`],[`aria-labelledby`,`theme-title`,1,`settings-section`],[`id`,`theme-title`],[1,`palette-picker`],[`customGroup`,`Custom Themes`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`aria-controls`,`theme-studio-panel`,3,`click`],[`name`,`plus`,`size`,`18`],[`aria-labelledby`,`accessibility-title`,1,`settings-section`],[`id`,`accessibility-title`],[1,`accessibility-options`],[`label`,`Reduce motion`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`Reduce transparency`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`High contrast`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`title`,`Appearance API, performance, and accessibility`,1,`appearance-documentation`,3,`headingLevel`,`contentTemplate`],[`highlightColor`,`accent`,1,`mode-choice`,3,`activated`,`clickable`,`selected`,`ariaLabel`],[1,`mode-content`],[1,`mode-visual`],[3,`mode`],[1,`mode-caption`],[1,`mode-label`],[`size`,`20`,3,`name`],[`mode`,`light`],[`mode`,`dark`],[`label`,`Automatic`,`labelPosition`,`before`,`subscriptSizing`,`dynamic`,1,`mode-auto`,3,`ngModelChange`,`ngModel`],[`name`,`appearance-quality`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`label`,`value`,`ngModel`],[`name`,`appearance-glassiness`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`label`,`value`,`disabled`,`ngModel`],[1,`implementation`],[`tabindex`,`0`,`aria-label`,`TypeScript appearance configuration`,1,`playground-code-block`],[`language`,`typescript`,3,`appCodeHighlight`],[`path`,`projects/playground/src/app/components/screens/appearance/README.md`]],template:function(t,a){if(t&1){let d=Jm();cr(0,`bx-page-container`)(1,`bx-page-header`,2)(2,`div`,3),Ym(3,xe,9,8,`bx-card`,4,I),Kl(5,he,1,1,`bx-slide-toggle`,5),jr()(),cr(6,`section`,6)(7,`header`,7)(8,`div`)(9,`h2`,8),T1(10,`Surfaces`),jr()()(),cr(11,`bx-container`,9)(12,`div`,10)(13,`div`,11)(14,`h3`,12),T1(15,`Surface Appearance`),jr(),cr(16,`button`,13),fo(`click`,function(){return a.reset()}),T1(17,`Reset`),jr()()(),cr(18,`div`,14)(19,`div`,15),Ql(20,`app-appearance-preview`),jr(),cr(21,`div`,16)(22,`section`,17)(23,`div`,18),Ql(24,`bx-icon`,19),cr(25,`input`,20,0),fo(`input`,function(){el$1(d);let u=s1(26);return tl(a.updateAppearance({translucency:+u.value}))}),jr(),Ql(27,`bx-icon`,21),jr()(),cr(28,`p`,22),T1(29),jr()()()(),cr(30,`bx-collapsible`,23)(31,`div`,24)(32,`div`)(33,`fieldset`,25)(34,`legend`),T1(35,`Rendering`),jr(),cr(36,`div`,26),Ym(37,fe,1,3,`bx-radio`,27,I),jr()(),cr(39,`p`,28),T1(40,`Automatic balances detail and performance. Baseline uses blur and tint and turns glassiness off.`),jr()(),cr(41,`div`)(42,`fieldset`,25)(43,`legend`),T1(44,`Glassiness`),jr(),cr(45,`div`,26),Ym(46,Se,1,4,`bx-radio`,29,I),jr()(),cr(48,`p`,28),T1(49,` Refraction enhances selected controls on supported browsers. Text and icons keep their theme colors. Accessibility preferences take precedence. `),jr()()()()(),cr(50,`section`,30)(51,`header`,7)(52,`div`)(53,`h2`,31),T1(54,`Theme`),jr()()(),cr(55,`div`,32),Ql(56,`app-theme-palette-select`,33),cr(57,`button`,34),fo(`click`,function(){return a.themeStudioService.open.set(!0)}),Ql(58,`bx-icon`,35),T1(59,`Create a theme `),jr()(),cr(60,`p`,28),T1(61,`Customize the current palette in Theme Studio, preview your changes here, then export it for your application.`),jr()(),cr(62,`section`,36)(63,`header`,7)(64,`div`)(65,`h2`,37),T1(66,`Accessibility`),jr()()(),cr(67,`div`,38)(68,`div`)(69,`bx-slide-toggle`,39),jM(),fo(`ngModelChange`,function(u){return a.setMotion(u)}),jr(),cr(70,`p`,28),T1(71,`Keep transitions and decorative movement to a minimum.`),jr()(),cr(72,`div`)(73,`bx-slide-toggle`,40),jM(),fo(`ngModelChange`,function(u){return a.updateAppearance({reducedTransparency:u})}),jr(),cr(74,`p`,28),T1(75,`Use opaque surfaces while preserving your translucency preference.`),jr()(),cr(76,`div`)(77,`bx-slide-toggle`,41),jM(),fo(`ngModelChange`,function(u){return a.themingService.setHighContrast(u)}),jr(),cr(78,`p`,28),T1(79,`Strengthen the separation between content and its background.`),jr()()()(),Ql(80,`bx-collapsible`,42),Zl(81,_e,9,1,`ng-template`,null,1,J1),jr()}if(t&2){let d=s1(82);Ul(3),Zm(a.modes()),Ul(2),Xl(a.compactModes()?5:-1),Ul(17),Yt(`is-disabled`,a.appearance().reducedTransparency),pr(`bxTooltip`,a.appearance().reducedTransparency?`Turn off Reduce transparency to adjust translucency.`:``),ur(`tabindex`,a.appearance().reducedTransparency?0:null),Ul(2),pr(`decorative`,!1),Ul(),pr(`value`,a.appearance().translucency)(`disabled`,a.appearance().reducedTransparency),ur(`aria-valuetext`,a.translucencyDescription()),Ul(2),pr(`decorative`,!1),Ul(2),tb(` `,a.appearance().reducedTransparency?`Reduced transparency keeps surfaces opaque. Turn it off to adjust translucency.`:`Slide from a lighter tint to a richer finish. Glassiness always keeps a readable backing.`,` `),Ul(),pr(`headingLevel`,3),Ul(7),Zm(a.qualities),Ul(9),Zm(a.glassinessModes),Ul(11),ur(`aria-expanded`,a.themeStudioService.open()),Ul(12),pr(`ngModel`,a.reducedMotion()),LM(),Ul(4),pr(`ngModel`,a.appearance().reducedTransparency),LM(),Ul(4),pr(`ngModel`,a.themingService.highContrast()),LM(),Ul(3),pr(`headingLevel`,2)(`contentTemplate`,d)}},dependencies:[pl,bn,lD,mt,fK,lK,LN,Zr,ts,ki,Me,el,nr,fD,Wn,At,S,le,A,ce],styles:[`
[_nghost-%COMP%] {
  display: block;
}
.mode-picker[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--%NS%bx-space-4, 1rem);
}
.mode-choice[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-3, 0.75rem);
  --%NS%bx-card-radius: var(--%NS%bx-rounded-xl, 1rem);
  min-inline-size: 0;
}
.mode-content[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--%NS%bx-space-4, 1rem);
  inline-size: 100%;
  min-inline-size: 0;
}
.mode-visual[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  overflow: hidden;
  border-radius: var(--%NS%bx-rounded-lg, 0.75rem);
  pointer-events: none;
}
.mode-visual.is-auto[_ngcontent-%COMP%] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.mode-visual.is-auto[_ngcontent-%COMP%]   app-appearance-mode-preview[_ngcontent-%COMP%]:first-child {
  border-start-end-radius: 0;
  border-end-end-radius: 0;
  border-inline-end-width: 0;
}
.mode-visual.is-auto[_ngcontent-%COMP%]   app-appearance-mode-preview[_ngcontent-%COMP%]:last-child {
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}
.mode-visual[_ngcontent-%COMP%]   app-appearance-mode-preview[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.mode-caption[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-2, 0.5rem);
  padding: 0 var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-1, 0.25rem);
}
.mode-label[_ngcontent-%COMP%], 
.panel-heading[_ngcontent-%COMP%], 
.section-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
.mode-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 600;
}
.mode-label[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  flex: none;
  padding: var(--%NS%bx-space-1, 0.25rem);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  color: var(--%NS%bx-text-secondary);
}
.mode-choice[data-selected=true][_ngcontent-%COMP%]   .mode-label[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
  background: var(--%NS%bx-accent);
  color: var(--%NS%bx-on-accent);
}
@media (forced-colors: active) {
  .mode-choice[data-selected=true][_ngcontent-%COMP%]   .mode-label[_ngcontent-%COMP%]   bx-icon[_ngcontent-%COMP%] {
    background: Highlight;
    color: HighlightText;
    forced-color-adjust: none;
  }
}
.mode-description[_ngcontent-%COMP%], 
.section-note[_ngcontent-%COMP%], 
.section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.6;
  margin: 0;
}
.settings-section[_ngcontent-%COMP%]:first-child {
  margin-block-start: 0;
}
.settings-section[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-8, 2rem);
  padding-block-start: var(--%NS%bx-space-8, 2rem);
  border-block-start: 1px solid var(--%NS%bx-border-default);
}
.section-heading[_ngcontent-%COMP%] {
  align-items: start;
  margin-block-end: var(--%NS%bx-space-5, 1.25rem);
}
.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0 0 var(--%NS%bx-space-2, 0.5rem);
  font-size: 1.5rem;
}
.surface-layout[_ngcontent-%COMP%] {
  --%NS%bx-container-padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 5fr);
  gap: var(--%NS%bx-space-6, 1.5rem);
  align-items: start;
  padding: 0;
}
.surface-introduction[_ngcontent-%COMP%], 
.surface-demo-column[_ngcontent-%COMP%] {
  min-inline-size: 0;
}
.surface-demo-column[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-8, 2rem);
}
.preview-column[_ngcontent-%COMP%] {
  --%NS%bx-glass-surface: var(--%NS%bx-bg-neutral);
  --%NS%bx-glass-radius: var(--%NS%bx-rounded-3xl, 1.875rem);
  border: 0;
  display: flex;
  min-inline-size: 0;
  block-size: 32rem;
}
.panel-heading[_ngcontent-%COMP%] {
  flex-wrap: wrap;
  margin-block-end: var(--%NS%bx-space-3, 0.75rem);
}
.panel-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.125rem;
}
.translucency-controls-container[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: var(--%NS%bx-space-6, 1.5rem);
}
.translucency-controls[_ngcontent-%COMP%] {
  padding: var(--%NS%bx-space-3, 0.75rem) var(--%NS%bx-space-5, 1.25rem);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-bg-surface);
}
.translucency-range[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--%NS%bx-space-3, 0.75rem);
  color: var(--%NS%bx-text-secondary);
}
.translucency-tinted-icon[_ngcontent-%COMP%] {
  background:
    radial-gradient(
      circle,
      currentcolor 48%,
      transparent 52%);
  opacity: 0.8;
}
input[type=range][_ngcontent-%COMP%] {
  display: block;
  inline-size: 100%;
  min-inline-size: 0;
  margin: 0;
  min-block-size: 1.5rem;
  cursor: pointer;
}
.translucency-controls.is-disabled[_ngcontent-%COMP%], 
input[type=range][_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
}
input[type=range][_ngcontent-%COMP%]:disabled {
  pointer-events: none;
}
.advanced-settings[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-5, 1.25rem);
}
.advanced-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--%NS%bx-space-6, 1.5rem);
}
fieldset[_ngcontent-%COMP%] {
  border: 0;
  padding: 0;
  margin: 0 0 var(--%NS%bx-space-4, 1rem);
  min-inline-size: 0;
}
legend[_ngcontent-%COMP%] {
  font-size: 0.875rem;
  font-weight: 600;
  margin-block-end: var(--%NS%bx-space-3, 0.75rem);
}
.quality-picker[_ngcontent-%COMP%], 
.accessibility-options[_ngcontent-%COMP%] {
  --%NS%bx-field-padding-bottom: 0;
  display: grid;
  gap: var(--%NS%bx-space-3, 0.75rem);
  font-size: 0.875rem;
}
.palette-picker[_ngcontent-%COMP%] {
  display: flex;
  gap: var(--%NS%bx-space-2, 0.5rem);
  margin-bottom: var(--%NS%bx-space-2, 0.5rem);
  flex-wrap: wrap;
}
.palette-picker[_ngcontent-%COMP%]    > app-theme-palette-select[_ngcontent-%COMP%] {
  flex: 1 1 18rem;
  max-inline-size: 28rem;
}
.palette-picker[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  align-self: stretch;
  padding-inline: var(--%NS%bx-space-3, 0.75rem);
}
.palette-choice[_ngcontent-%COMP%] {
  justify-content: start;
  gap: var(--%NS%bx-space-3, 0.75rem);
  max-inline-size: 100%;
  min-inline-size: 0;
  padding: var(--%NS%bx-space-4, 1rem);
  text-align: start;
  white-space: normal;
}
.palette-choice[_ngcontent-%COMP%]    > bx-icon[_ngcontent-%COMP%] {
  margin-inline-start: auto;
}
.palette-swatches[_ngcontent-%COMP%] {
  display: inline-flex;
  flex: none;
  align-items: center;
}
.palette-swatches[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  width: 0.875rem;
  height: 0.875rem;
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: 50%;
}
.palette-swatches[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]    + span[_ngcontent-%COMP%] {
  margin-inline-start: -0.25rem;
}
.accessibility-options[_ngcontent-%COMP%] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--%NS%bx-space-5, 1.25rem);
}
.accessibility-options[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
  min-inline-size: 0;
  padding: 0;
}
.accessibility-options[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-block-start: var(--%NS%bx-space-3, 0.75rem);
}
.appearance-documentation[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-10, 2.5rem) var(--%NS%bx-space-6, 1.5rem);
}
.implementation[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: var(--%NS%bx-space-5, 1.25rem);
  margin-block-end: var(--%NS%bx-space-6, 1.5rem);
}
.implementation[_ngcontent-%COMP%]   .playground-code-block[_ngcontent-%COMP%] {
  margin: 0;
}
@media (max-width: 1536px) {
  .surface-layout[_ngcontent-%COMP%], 
   .implementation[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
  }
  .preview-column[_ngcontent-%COMP%] {
    block-size: 30rem;
  }
}
@media (max-width: 640px) {
  .advanced-grid[_ngcontent-%COMP%], 
   .accessibility-options[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
  }
  .mode-picker[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--%NS%bx-space-3, 0.75rem);
  }
  .mode-auto[_ngcontent-%COMP%] {
    --%NS%bx-toggle-inline-size: 100%;
    --%NS%bx-toggle-justify-content: space-between;
    grid-column: 1/-1;
    margin-block-start: var(--%NS%bx-space-2, 0.5rem);
  }
  .mode-description[_ngcontent-%COMP%] {
    font-size: 0.8125rem;
  }
  .surface-layout[_ngcontent-%COMP%] {
    --%NS%bx-container-padding: 0;
    padding: 0;
  }
  .translucency-controls[_ngcontent-%COMP%] {
    padding-inline: var(--%NS%bx-space-4, 1rem);
  }
}`]})};export{ge as Appearance};