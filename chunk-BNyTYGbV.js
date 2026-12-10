import{t as le}from"./chunk-BvZi5eQS.js";import{E as je,t as S,u as ce}from"./main-5NW4XECT.js";import{t as mt}from"./chunk-2OnQ2nIx.js";import{U as ts,j as ki,m as Zr,o as Me}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{P as bn,R as el,et as nr,n as At,ot as qs,rt as pl,u as Ks,x as Wn}from"./chunk-BNXUTiF9.js";import{$a as sl,$r as ed,An as We,Cn as V1,Ei as jd,Et as Lo,F as ED,Fo as xD,Ha as ri,Ii as lA,J as G,K as Fo,Ka as sK,On as WM,Ra as rb,Ta as qN,Vr as db,Wn as Yl,Wr as dk,Zt as Qt,_r as b,cn as T1,di as ho,do as td,gt as Jl,i as $M,ia as nl,jr as cb,ma as oe,pa as od,q as Fr,qi as mr,ta as nb,vr as b1,wr as br,x as Br,xo as ur,zi as lK}from"./chunk-DtCsjIPm.js";var A=class r{themingService=b(ri);paletteClass=G(()=>[this.themingService.palettes.find(i=>i.id===this.themingService.palette())?.className,this.themingService.highContrast()?`high-contrast`:``].join(` `));mode=oe.required();static ɵfac=function(t){return new(t||r)};static ɵcmp=Lo({type:r,selectors:[[`app-appearance-mode-preview`]],hostAttrs:[`aria-hidden`,`true`,`inert`,``,`data-bx-light-scope`,``],hostVars:3,hostBindings:function(t,a){t&2&&(mr(`data-theme`,a.mode()),T1(a.paletteClass()))},inputs:{mode:[1,`mode`]},decls:22,vars:5,consts:[[1,`mini-window`],[1,`mini-toolbar`],[`name`,`layers`,`size`,`16`],[1,`mini-toolbar-dot`],[1,`mini-workspace`],[1,`mini-sidebar`],[1,`mini-nav-active`],[`title`,`Workspace`,3,`headingLevel`,`opaque`],[1,`mini-card-row`],[1,`mini-avatar`],[`name`,`check`,`size`,`16`],[`label`,`Project progress`,3,`value`],[1,`mini-card-footer`],[`text`,`Ready`,`size`,`small`,`color`,`accent`,3,`opaque`,`tooltipOnTruncate`]],template:function(t,a){t&1&&(ur(0,`div`,0)(1,`div`,1),od(2,`bx-icon`,2),ur(3,`span`),V1(4,`Blocks`),Fr(),od(5,`span`,3),Fr(),ur(6,`div`,4)(7,`div`,5),od(8,`span`,6)(9,`span`)(10,`span`),Fr(),ur(11,`bx-card`,7)(12,`div`,8)(13,`span`,9),od(14,`bx-icon`,10),Fr(),ur(15,`span`),V1(16,`Design system`),Fr()(),od(17,`bx-progress-bar`,11),ur(18,`div`,12)(19,`span`),V1(20,`12 components`),Fr(),od(21,`bx-tag`,13),Fr()()()()),t&2&&(Yl(11),br(`headingLevel`,4)(`opaque`,!0),Yl(6),br(`value`,68),Yl(4),br(`opaque`,!0)(`tooltipOnTruncate`,!1))},dependencies:[el,ED,qs,Ks],styles:[`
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
}`]})};var D=[{value:`light`,label:`Light`},{value:`dark`,label:`Dark`},{value:`auto`,label:`Auto`}];var de=[{value:`auto`,label:`Automatic`},{value:`baseline`,label:`Baseline`}];var me=[{value:`auto`,label:`Automatic`},{value:`off`,label:`Off`},{value:`on`,label:`Opt in on this browser`}];var I=(r,i)=>i.value;function ve(r,i){r&1&&od(0,`app-appearance-mode-preview`,50)(1,`app-appearance-mode-preview`,51)}function ye(r,i){if(r&1&&od(0,`app-appearance-mode-preview`,46),r&2){let t=Br().$implicit;br(`mode`,t.value)}}function xe(r,i){if(r&1){let t=cb();ur(0,`bx-card`,43),ho(`activated`,function(){let d=nl(t).$implicit,p=Br();return sl(p.setMode(d.value))}),ur(1,`span`,44)(2,`span`,45),ed(3,ve,2,0)(4,ye,1,1,`app-appearance-mode-preview`,46),Fr(),ur(5,`span`,47)(6,`span`,48),V1(7),od(8,`bx-icon`,49),Fr()()()()}if(r&2){let t=i.$implicit,a=Br();br(`clickable`,!0)(`selected`,a.selectedMode()===t.value)(`ariaLabel`,t.label),Yl(2),Qt(`is-auto`,t.value===`auto`),Yl(),td(t.value===`auto`?3:4),Yl(4),dk(t.label),Yl(),br(`name`,a.selectedMode()===t.value?`check`:`circle`)}}function he(r,i){if(r&1){let t=cb();ur(0,`bx-slide-toggle`,52),$M(),ho(`ngModelChange`,function(d){nl(t);let p=Br();return sl(p.setAutomaticMode(d))}),Fr()}if(r&2){let t=Br();br(`ngModel`,t.themingService.applicationTheme()===null),WM()}}function fe(r,i){if(r&1){let t=cb();ur(0,`bx-radio`,53),$M(),ho(`ngModelChange`,function(d){nl(t);let p=Br();return sl(p.updateAppearance({quality:d}))}),Fr()}if(r&2){let t=i.$implicit,a=Br();br(`label`,t.label)(`value`,t.value)(`ngModel`,a.appearance().quality),WM()}}function Se(r,i){if(r&1){let t=cb();ur(0,`bx-radio`,54),$M(),ho(`ngModelChange`,function(d){nl(t);let p=Br();return sl(p.updateAppearance({glassiness:d}))}),Fr()}if(r&2){let t=i.$implicit,a=Br();br(`label`,t.label)(`value`,t.value)(`disabled`,a.appearance().quality===`baseline`)(`ngModel`,a.appearance().glassiness??`auto`),WM()}}function _e(r,i){if(r&1&&(ur(0,`div`,55)(1,`div`)(2,`h3`),V1(3,`One configuration. Every component.`),Fr(),ur(4,`p`),V1(5,`Surfaces follow the existing semantic theme. Use the controls above, or configure the theming service in your application.`),Fr()(),ur(6,`pre`,56),od(7,`code`,57),Fr()(),od(8,`app-readme`,58)),r&2){let t=Br();Yl(7),br(`appCodeHighlight`,t.codeExample)}}var ge=class r{bxA11yService=b(Fo);windowDimensionsService=b(jd);themingService=b(ri);themeStudioService=b(je);appearance=this.themingService.appearance;reducedMotion=this.bxA11yService.isReducedMotion;compactModes=G(()=>this.windowDimensionsService.dimensions().width<=this.windowDimensionsService.breakpoints.sm);modes=G(()=>this.compactModes()?D.filter(i=>i.value!==`auto`):D);selectedMode=G(()=>this.compactModes()?this.themingService.activeTheme():this.themingService.applicationTheme()??`auto`);translucencyDescription=G(()=>{let i=this.appearance().translucency;return i<.25?`Lighter tint and blur`:i<.75?`Balanced tint and blur`:`Stronger tint and blur`});qualities=de;glassinessModes=me;codeExample=`const themingService = inject(ThemingService);

// Balanced glass throughout the application, including open overlays.
themingService.setAppearance({ translucency: 0.5 });

// Browser policy for explicitly selected glassy controls.
themingService.setAppearance({ glassiness: 'auto' });

// Opaque surfaces are an accessibility preference.
themingService.setAppearance({ reducedTransparency: true });

// Opt in only the controls that benefit from refraction.
<button bx-button variant="icon" glassiness="auto">\u2026</button>
<section bxSurface bxSurfaceGlassiness="auto">\u2026</section>`;constructor(){We(()=>{this.qualities.some(i=>i.value===this.appearance().quality)||this.themingService.setAppearance({quality:`auto`})})}updateAppearance(i){this.themingService.setAppearance(i)}setMode(i){this.compactModes()&&this.themingService.applicationTheme()===null&&i===this.themingService.activeTheme()||this.themingService.setApplicationTheme(i===`auto`?null:i)}setAutomaticMode(i){this.themingService.setApplicationTheme(i?null:this.themingService.activeTheme())}setMotion(i){this.bxA11yService.setReducedMotion(i)}reset(){this.themingService.resetAppearance()}static ɵfac=function(t){return new(t||r)};static ɵcmp=Lo({type:r,selectors:[[`app-appearance`]],decls:83,vars:18,consts:[[`translucency`,``],[`documentation`,``],[`pageDescription`,`Configure the shared theme, palette, surfaces, and effects used throughout the playground.`],[`role`,`group`,`aria-label`,`Appearance mode`,1,`mode-picker`],[`highlightColor`,`accent`,1,`mode-choice`,3,`clickable`,`selected`,`ariaLabel`],[`label`,`Automatic`,`labelPosition`,`before`,`subscriptSizing`,`dynamic`,1,`mode-auto`,3,`ngModel`],[`aria-labelledby`,`surfaces-title`,1,`settings-section`,`surfaces-section`],[1,`section-heading`],[`id`,`surfaces-title`],[`size`,`full`,1,`surface-layout`],[1,`surface-introduction`],[1,`panel-heading`],[`id`,`surface-appearance-title`],[`bx-button`,``,`type`,`button`,`variant`,`text`,`color`,`grayscale`,`aria-label`,`Reset surface appearance`,3,`click`],[1,`surface-demo-column`],[`bxSurface`,``,1,`preview-column`],[1,`translucency-controls-container`],[`aria-label`,`Translucency`,`aria-describedby`,`translucency-note`,1,`translucency-controls`,3,`bxTooltip`],[1,`translucency-range`],[`name`,`circle-dashed`,`size`,`20`,`ariaLabel`,`Lighter tint`,3,`decorative`],[`id`,`appearance-translucency`,`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`1`,`step`,`0.01`,`aria-label`,`Translucency`,`aria-describedby`,`translucency-note`,3,`input`,`value`,`disabled`],[`name`,`circle`,`size`,`20`,`ariaLabel`,`Richly tinted`,1,`translucency-tinted-icon`,3,`decorative`],[`id`,`translucency-note`,1,`section-note`],[`title`,`Advanced settings`,1,`advanced-settings`,3,`headingLevel`],[1,`advanced-grid`],[1,`rendering-options`],[1,`quality-picker`],[`name`,`appearance-quality`,`subscriptSizing`,`dynamic`,3,`label`,`value`,`ngModel`],[1,`section-note`],[`name`,`appearance-glassiness`,`subscriptSizing`,`dynamic`,3,`label`,`value`,`disabled`,`ngModel`],[`aria-labelledby`,`theme-title`,1,`settings-section`],[`id`,`theme-title`],[1,`palette-picker`],[`customGroup`,`Custom Themes`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`primary`,`aria-controls`,`theme-studio-panel`,3,`click`],[`name`,`plus`,`size`,`18`],[`aria-labelledby`,`accessibility-title`,1,`settings-section`],[`id`,`accessibility-title`],[1,`accessibility-options`],[`label`,`Reduce motion`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`Reduce transparency`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`label`,`High contrast`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`ngModel`],[`title`,`Appearance API, performance, and accessibility`,1,`appearance-documentation`,3,`headingLevel`,`contentTemplate`],[`highlightColor`,`accent`,1,`mode-choice`,3,`activated`,`clickable`,`selected`,`ariaLabel`],[1,`mode-content`],[1,`mode-visual`],[3,`mode`],[1,`mode-caption`],[1,`mode-label`],[`size`,`20`,3,`name`],[`mode`,`light`],[`mode`,`dark`],[`label`,`Automatic`,`labelPosition`,`before`,`subscriptSizing`,`dynamic`,1,`mode-auto`,3,`ngModelChange`,`ngModel`],[`name`,`appearance-quality`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`label`,`value`,`ngModel`],[`name`,`appearance-glassiness`,`subscriptSizing`,`dynamic`,3,`ngModelChange`,`label`,`value`,`disabled`,`ngModel`],[1,`implementation`],[`tabindex`,`0`,`aria-label`,`TypeScript appearance configuration`,1,`playground-code-block`],[`language`,`typescript`,3,`appCodeHighlight`],[`path`,`projects/playground/src/app/components/screens/appearance/README.md`]],template:function(t,a){if(t&1){let d=cb();ur(0,`bx-page-container`)(1,`bx-page-header`,2)(2,`div`,3),rb(3,xe,9,8,`bx-card`,4,I),ed(5,he,1,1,`bx-slide-toggle`,5),Fr()(),ur(6,`section`,6)(7,`header`,7)(8,`div`)(9,`h2`,8),V1(10,`Surfaces`),Fr()()(),ur(11,`bx-container`,9)(12,`div`,10)(13,`div`,11)(14,`h3`,12),V1(15,`Surface Appearance`),Fr(),ur(16,`button`,13),ho(`click`,function(){return a.reset()}),V1(17,`Reset`),Fr()()(),ur(18,`div`,14)(19,`div`,15),od(20,`app-appearance-preview`),Fr(),ur(21,`div`,16)(22,`section`,17)(23,`div`,18),od(24,`bx-icon`,19),ur(25,`input`,20,0),ho(`input`,function(){nl(d);let u=b1(26);return sl(a.updateAppearance({translucency:+u.value}))}),Fr(),od(27,`bx-icon`,21),Fr()(),ur(28,`p`,22),V1(29),Fr()()()(),ur(30,`bx-collapsible`,23)(31,`div`,24)(32,`div`)(33,`fieldset`,25)(34,`legend`),V1(35,`Rendering`),Fr(),ur(36,`div`,26),rb(37,fe,1,3,`bx-radio`,27,I),Fr()(),ur(39,`p`,28),V1(40,`Automatic balances detail and performance. Baseline uses blur and tint and turns glassiness off.`),Fr()(),ur(41,`div`)(42,`fieldset`,25)(43,`legend`),V1(44,`Glassiness`),Fr(),ur(45,`div`,26),rb(46,Se,1,4,`bx-radio`,29,I),Fr()(),ur(48,`p`,28),V1(49,` Refraction enhances selected controls on supported browsers. Text and icons keep their theme colors. Accessibility preferences take precedence. `),Fr()()()()(),ur(50,`section`,30)(51,`header`,7)(52,`div`)(53,`h2`,31),V1(54,`Theme`),Fr()()(),ur(55,`div`,32),od(56,`app-theme-palette-select`,33),ur(57,`button`,34),ho(`click`,function(){return a.themeStudioService.open.set(!0)}),od(58,`bx-icon`,35),V1(59,`Create a theme `),Fr()(),ur(60,`p`,28),V1(61,`Customize the current palette in Theme Studio, preview your changes here, then export it for your application.`),Fr()(),ur(62,`section`,36)(63,`header`,7)(64,`div`)(65,`h2`,37),V1(66,`Accessibility`),Fr()()(),ur(67,`div`,38)(68,`div`)(69,`bx-slide-toggle`,39),$M(),ho(`ngModelChange`,function(u){return a.setMotion(u)}),Fr(),ur(70,`p`,28),V1(71,`Keep transitions and decorative movement to a minimum.`),Fr()(),ur(72,`div`)(73,`bx-slide-toggle`,40),$M(),ho(`ngModelChange`,function(u){return a.updateAppearance({reducedTransparency:u})}),Fr(),ur(74,`p`,28),V1(75,`Use opaque surfaces while preserving your translucency preference.`),Fr()(),ur(76,`div`)(77,`bx-slide-toggle`,41),$M(),ho(`ngModelChange`,function(u){return a.themingService.setHighContrast(u)}),Fr(),ur(78,`p`,28),V1(79,`Strengthen the separation between content and its background.`),Fr()()()(),od(80,`bx-collapsible`,42),Jl(81,_e,9,1,`ng-template`,null,1,lA),Fr()}if(t&2){let d=b1(82);Yl(3),nb(a.modes()),Yl(2),td(a.compactModes()?5:-1),Yl(17),Qt(`is-disabled`,a.appearance().reducedTransparency),br(`bxTooltip`,a.appearance().reducedTransparency?`Turn off Reduce transparency to adjust translucency.`:``),mr(`tabindex`,a.appearance().reducedTransparency?0:null),Yl(2),br(`decorative`,!1),Yl(),br(`value`,a.appearance().translucency)(`disabled`,a.appearance().reducedTransparency),mr(`aria-valuetext`,a.translucencyDescription()),Yl(2),br(`decorative`,!1),Yl(2),db(` `,a.appearance().reducedTransparency?`Reduced transparency keeps surfaces opaque. Turn it off to adjust translucency.`:`Slide from a lighter tint to a richer finish. Glassiness always keeps a readable backing.`,` `),Yl(),br(`headingLevel`,3),Yl(7),nb(a.qualities),Yl(9),nb(a.glassinessModes),Yl(11),mr(`aria-expanded`,a.themeStudioService.open()),Yl(12),br(`ngModel`,a.reducedMotion()),WM(),Yl(4),br(`ngModel`,a.appearance().reducedTransparency),WM(),Yl(4),br(`ngModel`,a.themingService.highContrast()),WM(),Yl(3),br(`headingLevel`,2)(`contentTemplate`,d)}},dependencies:[pl,bn,xD,mt,lK,sK,qN,Zr,ts,ki,Me,el,nr,ED,Wn,At,S,le,A,ce],styles:[`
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