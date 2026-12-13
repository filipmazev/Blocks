import{G as we,d as Ri}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{V as hl,at as vl,lt as wl}from"./chunk-C_aPgau2.js";import{Fn as X,Io as xo,La as r_,Lo as xr,Lt as Oa,Mr as cd,Na as qk,Qo as zo,Yo as zA,Zo as zn,cn as TA,d as $r,dn as Tb,g as B,ki as hr,ti as eo,tt as Ho,yn as Uk}from"./chunk-D30htLlX.js";var I=class _{radius=X(24);smoothing=X(1.6);inset=X(8);borderWidth=X(1);contentHeight=X(20);containerHeight=X(40);clearance=X(8);iconSize=X(20);coefficient=X(.15);optical=X(!0);diagnostics=X(!1);exponent=B(()=>2**this.smoothing());compensation=B(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=B(()=>this.radius()*(1-2**-.5));smoothedDepth=B(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=B(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=B(()=>this.inset()+this.borderWidth());equalRadius=B(()=>this.radius());curvatureInset=B(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=B(()=>this.curvatureInset()+this.clearance());iconCorrection=B(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=B(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=B(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=B(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=B(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=B(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Ho({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(hr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),zA(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),$r(),hr(5,`div`,2)(6,`div`,3)(7,`span`,4),zA(8,`corner-shape`),$r()(),hr(9,`div`,5)(10,`span`,4),zA(11,`depth-matched`),$r()()(),hr(12,`div`,6)(13,`label`,7)(14,`span`),zA(15,`Semantic radius `),hr(16,`span`,8),zA(17),$r()(),hr(18,`input`,9),xo(`input`,function(o){return i.setRadius(o)}),$r()(),hr(19,`label`,7)(20,`span`),zA(21,`Corner smoothing `),hr(22,`span`,8),zA(23),$r()(),hr(24,`input`,10),xo(`input`,function(o){return i.setSmoothing(o)}),$r()()(),hr(25,`dl`)(26,`div`)(27,`dt`),zA(28,`Superellipse exponent`),$r(),hr(29,`dd`),zA(30),$r()(),hr(31,`div`)(32,`dt`),zA(33,`Diagonal-depth compensation`),$r(),hr(34,`dd`),zA(35),$r()(),hr(36,`div`)(37,`dt`),zA(38,`Circular / smoothed depth`),$r(),hr(39,`dd`),zA(40),$r()(),hr(41,`div`)(42,`dt`),zA(43,`Rendered radius at matched depth`),$r(),hr(44,`dd`),zA(45),$r()()()()(),hr(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),zA(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),$r(),hr(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),zA(54),$r()()(),hr(55,`div`,13)(56,`div`,15)(57,`span`),zA(58),$r()()()(),hr(59,`div`,6)(60,`label`,7)(61,`span`),zA(62,`Outer radius `),hr(63,`span`,8),zA(64),$r()(),hr(65,`input`,9),xo(`input`,function(o){return i.setRadius(o)}),$r()(),hr(66,`label`,7)(67,`span`),zA(68,`Padding `),hr(69,`span`,8),zA(70),$r()(),hr(71,`input`,16),xo(`input`,function(o){return i.setInset(o)}),$r()(),hr(72,`label`,7)(73,`span`),zA(74,`Border width `),hr(75,`span`,8),zA(76),$r()(),hr(77,`input`,17),xo(`input`,function(o){return i.setBorderWidth(o)}),$r()()(),hr(78,`p`),zA(79),hr(80,`code`),zA(81),$r(),zA(82,` resolves to `),hr(83,`strong`),zA(84),$r(),zA(85,`. The clamp returns zero once the inset reaches the radius. `),$r()()(),hr(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),zA(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),$r(),hr(90,`div`,19)(91,`div`,20),Oa(92,`bx-icon`,21),hr(93,`span`),zA(94,`Save changes`),$r()(),hr(95,`div`,22),Oa(96,`bx-icon`,21),hr(97,`span`),zA(98,`Save changes`),$r()()(),hr(99,`div`,6)(100,`label`,7)(101,`span`),zA(102,`Icon size `),hr(103,`span`,8),zA(104),$r()(),hr(105,`input`,23),xo(`input`,function(o){return i.setIconSize(o)}),$r()(),hr(106,`label`,7)(107,`span`),zA(108,`Correction coefficient `),hr(109,`span`,8),zA(110),$r()(),hr(111,`input`,24),xo(`input`,function(o){return i.setCoefficient(o)}),$r()()(),hr(112,`dl`)(113,`div`)(114,`dt`),zA(115,`Icon-side padding`),$r(),hr(116,`dd`),zA(117),$r()(),hr(118,`div`)(119,`dt`),zA(120,`Text-side padding`),$r(),hr(121,`dd`),zA(122,`16 px`),$r()(),hr(123,`div`)(124,`dt`),zA(125,`Correction (clamped at 3 px)`),$r(),hr(126,`dd`),zA(127),$r()()(),hr(128,`bx-stack`,25)(129,`bx-button`,26),xo(`click`,function(){return i.toggleOptical()}),zA(130,`Optical padding`),$r(),hr(131,`bx-button`,26),xo(`click`,function(){return i.toggleDiagnostics()}),zA(132,`Diagnostics`),$r()()()(),hr(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),zA(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),$r(),hr(137,`div`,28)(138,`div`,29),Oa(139,`span`,30),$r()(),hr(140,`div`,6)(141,`label`,7)(142,`span`),zA(143,`Container height `),hr(144,`span`,8),zA(145),$r()(),hr(146,`input`,31),xo(`input`,function(o){return i.setContainerHeight(o)}),$r()(),hr(147,`label`,7)(148,`span`),zA(149,`Content height `),hr(150,`span`,8),zA(151),$r()(),hr(152,`input`,32),xo(`input`,function(o){return i.setContentHeight(o)}),$r()(),hr(153,`label`,7)(154,`span`),zA(155,`Additional clearance `),hr(156,`span`,8),zA(157),$r()(),hr(158,`input`,33),xo(`input`,function(o){return i.setClearance(o)}),$r()()(),hr(159,`dl`)(160,`div`)(161,`dt`),zA(162,`Curvature inset`),$r(),hr(163,`dd`),zA(164),$r()(),hr(165,`div`)(166,`dt`),zA(167,`Minimum inline inset`),$r(),hr(168,`dd`),zA(169),$r()()()()(),hr(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),zA(175,`--bx-geometry-control-md`),$r()(),hr(176,`dd`),zA(177,`2.5rem`),$r()(),hr(178,`div`)(179,`dt`)(180,`code`),zA(181,`--bx-geometry-icon-md`),$r()(),hr(182,`dd`),zA(183,`1.25rem`),$r()(),hr(184,`div`)(185,`dt`)(186,`code`),zA(187,`--bx-geometry-optical-coefficient`),$r()(),hr(188,`dd`),zA(189,`0.15`),$r()(),hr(190,`div`)(191,`dt`)(192,`code`),zA(193,`--bx-geometry-optical-max`),$r()(),hr(194,`dd`),zA(195,`3px`),$r()(),hr(196,`div`)(197,`dt`)(198,`code`),zA(199,`--bx-corner-smoothing`),$r()(),hr(200,`dd`),zA(201,`per surface, defaults to the shared smoothing tokens`),$r()()()(),Oa(202,`bx-alert`,35),$r()),u&2&&(zo(`gap`,5),cd(2),zo(`gap`,4),cd(4),TA(i.shapeStyle()),eo(`is-diagnostic`,i.diagnostics()),cd(3),TA(i.compensatedStyle()),cd(8),Tb(``,i.radius(),` px`),cd(),zo(`value`,i.radius()),cd(5),qk(i.smoothing().toFixed(2)),cd(),zo(`value`,i.smoothing()),cd(6),qk(i.exponent().toFixed(3)),cd(5),Tb(``,i.compensation().toFixed(3),`×`),cd(5),Uk(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),cd(5),Tb(``,(i.radius()*i.compensation()).toFixed(2),` px`),cd(2),zo(`gap`,4),cd(3),zn(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),cd(4),Tb(`Concentric · `,i.innerRadius(),` px`),cd(2),zn(`border-radius`,i.equalRadius(),`px`),cd(2),Tb(`Equal radius · `,i.equalRadius(),` px`),cd(6),Tb(``,i.radius(),` px`),cd(),zo(`value`,i.radius()),cd(5),Tb(``,i.inset(),` px`),cd(),zo(`value`,i.inset()),cd(5),Tb(``,i.borderWidth(),` px`),cd(),zo(`value`,i.borderWidth()),cd(2),Tb(` Padding and border add up to a `,i.totalInset(),` px inset. `),cd(2),Uk(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),cd(3),Tb(``,i.innerRadius(),` px`),cd(3),zo(`gap`,4),cd(4),eo(`is-diagnostic`,i.diagnostics()),cd(),zo(`size`,i.iconSize()),cd(3),zn(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),eo(`is-diagnostic`,i.diagnostics()),cd(),zo(`size`,i.iconSize()),cd(8),Tb(``,i.iconSize(),` px`),cd(),zo(`value`,i.iconSize()),cd(5),qk(i.coefficient().toFixed(2)),cd(),zo(`value`,i.coefficient()*100),xr(`aria-valuetext`,i.coefficient().toFixed(2)),cd(6),Tb(``,i.iconPadding().toFixed(2),` px`),cd(10),Tb(``,i.iconCorrection().toFixed(2),` px`),cd(),zo(`wrap`,!0)(`gap`,2),cd(),xr(`aria-pressed`,i.optical()),cd(2),xr(`aria-pressed`,i.diagnostics()),cd(3),zo(`gap`,4),cd(4),TA(i.capsuleStyle()),cd(),zn(`block-size`,i.contentHeight(),`px`),cd(6),Tb(``,i.containerHeight(),` px`),cd(),zo(`value`,i.containerHeight()),cd(5),Tb(``,i.contentHeight(),` px`),cd(),zo(`value`,i.contentHeight()),cd(5),Tb(``,i.clearance(),` px`),cd(),zo(`value`,i.clearance()),cd(6),Tb(``,i.curvatureInset().toFixed(2),` px`),cd(5),Tb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[hl,we,vl,r_,Ri,wl],styles:[`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
bx-card[_ngcontent-%COMP%] {
  --%NS%bx-card-padding: var(--%NS%bx-space-5, 1.25rem);
}
h3[_ngcontent-%COMP%], 
p[_ngcontent-%COMP%], 
dl[_ngcontent-%COMP%] {
  margin: 0;
}
h3[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
  font-size: 1rem;
}
p[_ngcontent-%COMP%], 
dt[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-secondary);
  line-height: 1.65;
}
dl[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-3, 0.75rem);
}
dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--%NS%bx-space-1, 0.25rem) var(--%NS%bx-space-4, 1rem);
}
dd[_ngcontent-%COMP%] {
  margin: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.metric[_ngcontent-%COMP%] {
  margin-block: var(--%NS%bx-space-2, 0.5rem);
  color: var(--%NS%bx-text-heading);
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 600;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
}
.preview-cell[_ngcontent-%COMP%] {
  display: block;
  padding: var(--%NS%bx-space-5, 1.25rem);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  background: var(--%NS%bx-bg-element);
  color: var(--%NS%bx-text-brand);
  text-align: center;
  font-weight: 600;
}
.identifier[_ngcontent-%COMP%] {
  display: block;
  font-family:
    ui-monospace,
    SFMono-Regular,
    monospace;
  overflow-wrap: anywhere;
}
.token-swatch[_ngcontent-%COMP%] {
  block-size: calc(var(--%NS%bx-space-8, 2rem) * 2);
  border: 1px solid var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-md, 0.5rem);
  forced-color-adjust: none;
}
.utility-overlay[_ngcontent-%COMP%] {
  display: block;
  inline-size: min(22rem, 100vw - var(--%NS%bx-space-8, 2rem));
  max-inline-size: 100%;
  overflow: clip;
}
.utility-overlay-content[_ngcontent-%COMP%] {
  max-block-size: calc(100dvh - var(--%NS%bx-space-8, 2rem) - var(--%NS%bx-space-5, 1.25rem) * 2 - var(--%NS%bx-border-width, 1px) * 2);
  overflow: hidden auto;
  overscroll-behavior: contain;
}
.overlay-position-controls[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-4, 1rem);
  align-items: stretch;
}
.overlay-position-controls[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {
  min-block-size: var(--%NS%bx-space-10, 2.5rem);
}
@media (min-width: 640px) {
  .overlay-position-controls[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
.utility-form[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
.utility-results[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding-inline-start: 1.25rem;
  color: var(--%NS%bx-text-secondary);
  font-size: 0.875rem;
}
.utility-result[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-accent);
  font-size: 0.875rem;
}`,`
[_nghost-%COMP%] {
  display: block;
  min-inline-size: 0;
}
.geometry-controls[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-4, 1rem);
}
@media (min-width: 640px) {
  .geometry-controls[_ngcontent-%COMP%] {
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  }
}
.control[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-2, 0.5rem);
  font-size: 0.875rem;
  color: var(--%NS%bx-text-secondary);
}
.control[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--%NS%bx-space-2, 0.5rem);
}
.control[_ngcontent-%COMP%]   .control-value[_ngcontent-%COMP%] {
  color: var(--%NS%bx-text-heading);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.shape-stage[_ngcontent-%COMP%], 
.concentric-stage[_ngcontent-%COMP%], 
.optical-stage[_ngcontent-%COMP%], 
.capsule-stage[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--%NS%bx-space-4, 1rem);
  align-items: center;
}
@media (min-width: 640px) {
  .shape-stage[_ngcontent-%COMP%], 
   .concentric-stage[_ngcontent-%COMP%], 
   .optical-stage[_ngcontent-%COMP%], 
   .capsule-stage[_ngcontent-%COMP%] {
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  }
}
.shape-sample[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  place-items: end start;
  min-block-size: 7.5rem;
  padding: var(--%NS%bx-space-3, 0.75rem);
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  background: var(--%NS%bx-bg-element);
  color: var(--%NS%bx-text-secondary);
  box-sizing: border-box;
}
.shape-caption[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  letter-spacing: 0.02em;
}
.concentric-outer[_ngcontent-%COMP%] {
  border: var(--%NS%bx-demo-border) solid var(--%NS%bx-border-strong);
  border-radius: var(--%NS%bx-demo-radius);
  padding: var(--%NS%bx-demo-inset);
  background: var(--%NS%bx-bg-surface-alt);
  box-sizing: border-box;
}
.concentric-inner[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  min-block-size: 4.5rem;
  padding: var(--%NS%bx-space-2, 0.5rem);
  background: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-primary);
  font-size: 0.75rem;
  text-align: center;
  overflow-wrap: anywhere;
}
.concentric-inner.is-concentric[_ngcontent-%COMP%] {
  border-radius: max(0px, var(--%NS%bx-demo-radius) - (calc(var(--%NS%bx-demo-inset) + var(--%NS%bx-demo-border))));
}
.optical-sample[_ngcontent-%COMP%] {
  --%NS%bx-optical-icon-padding: 16px;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-block-size: 2.5rem;
  padding-block: 0;
  padding-inline: 16px;
  box-sizing: border-box;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  border-radius: var(--%NS%bx-rounded-pill, 9999px);
  background: var(--%NS%bx-bg-neutral);
  color: var(--%NS%bx-text-primary);
  font-size: 0.875rem;
  font-weight: 500;
}
.optical-sample.is-optical[_ngcontent-%COMP%] {
  padding-inline-start: var(--%NS%bx-optical-icon-padding);
}
.optical-sample.is-diagnostic[_ngcontent-%COMP%] {
  outline: 1px dashed var(--%NS%bx-border-brand);
  outline-offset: 2px;
}
.optical-sample.is-diagnostic[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline: 16px auto;
  inline-size: var(--%NS%bx-optical-icon-padding);
  border-inline: 1px solid var(--%NS%bx-border-brand);
  opacity: 0.55;
  pointer-events: none;
}
.optical-sample.is-diagnostic[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset-block-start: 50%;
  inset-inline: 0;
  border-block-start: 1px dashed var(--%NS%bx-border-brand);
  opacity: 0.45;
  pointer-events: none;
}
.capsule-sample[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-default);
  background: var(--%NS%bx-bg-element);
}
.capsule-content[_ngcontent-%COMP%] {
  display: block;
  inline-size: 100%;
  background: var(--%NS%bx-bg-element-hover);
  color: var(--%NS%bx-text-secondary);
}
.shape-sample.is-diagnostic[_ngcontent-%COMP%] {
  outline: 1px dashed var(--%NS%bx-border-brand);
  outline-offset: 2px;
}`]})};export{I as Geometry};