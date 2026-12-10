import{j as ki,o as Me}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{R as el,_ as Qs,ut as sl}from"./chunk-BNXUTiF9.js";import{Cn as V1,Et as Lo,F as ED,J as G,No as wa,Vr as db,Wn as Yl,Wr as dk,Zt as Qt,bo as uk,di as ho,ot as I1,pa as od,q as Fr,qi as mr,t as $,wr as br,xo as ur}from"./chunk-DtCsjIPm.js";var I=class _{radius=$(24);smoothing=$(1.6);inset=$(8);borderWidth=$(1);contentHeight=$(20);containerHeight=$(40);clearance=$(8);iconSize=$(20);coefficient=$(.15);optical=$(!0);diagnostics=$(!1);exponent=G(()=>2**this.smoothing());compensation=G(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=G(()=>this.radius()*(1-2**-.5));smoothedDepth=G(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=G(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=G(()=>this.inset()+this.borderWidth());equalRadius=G(()=>this.radius());curvatureInset=G(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=G(()=>this.curvatureInset()+this.clearance());iconCorrection=G(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=G(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=G(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=G(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=G(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=G(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Lo({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(ur(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),V1(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),Fr(),ur(5,`div`,2)(6,`div`,3)(7,`span`,4),V1(8,`corner-shape`),Fr()(),ur(9,`div`,5)(10,`span`,4),V1(11,`depth-matched`),Fr()()(),ur(12,`div`,6)(13,`label`,7)(14,`span`),V1(15,`Semantic radius `),ur(16,`span`,8),V1(17),Fr()(),ur(18,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Fr()(),ur(19,`label`,7)(20,`span`),V1(21,`Corner smoothing `),ur(22,`span`,8),V1(23),Fr()(),ur(24,`input`,10),ho(`input`,function(o){return i.setSmoothing(o)}),Fr()()(),ur(25,`dl`)(26,`div`)(27,`dt`),V1(28,`Superellipse exponent`),Fr(),ur(29,`dd`),V1(30),Fr()(),ur(31,`div`)(32,`dt`),V1(33,`Diagonal-depth compensation`),Fr(),ur(34,`dd`),V1(35),Fr()(),ur(36,`div`)(37,`dt`),V1(38,`Circular / smoothed depth`),Fr(),ur(39,`dd`),V1(40),Fr()(),ur(41,`div`)(42,`dt`),V1(43,`Rendered radius at matched depth`),Fr(),ur(44,`dd`),V1(45),Fr()()()()(),ur(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),V1(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),Fr(),ur(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),V1(54),Fr()()(),ur(55,`div`,13)(56,`div`,15)(57,`span`),V1(58),Fr()()()(),ur(59,`div`,6)(60,`label`,7)(61,`span`),V1(62,`Outer radius `),ur(63,`span`,8),V1(64),Fr()(),ur(65,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Fr()(),ur(66,`label`,7)(67,`span`),V1(68,`Padding `),ur(69,`span`,8),V1(70),Fr()(),ur(71,`input`,16),ho(`input`,function(o){return i.setInset(o)}),Fr()(),ur(72,`label`,7)(73,`span`),V1(74,`Border width `),ur(75,`span`,8),V1(76),Fr()(),ur(77,`input`,17),ho(`input`,function(o){return i.setBorderWidth(o)}),Fr()()(),ur(78,`p`),V1(79),ur(80,`code`),V1(81),Fr(),V1(82,` resolves to `),ur(83,`strong`),V1(84),Fr(),V1(85,`. The clamp returns zero once the inset reaches the radius. `),Fr()()(),ur(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),V1(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),Fr(),ur(90,`div`,19)(91,`div`,20),od(92,`bx-icon`,21),ur(93,`span`),V1(94,`Save changes`),Fr()(),ur(95,`div`,22),od(96,`bx-icon`,21),ur(97,`span`),V1(98,`Save changes`),Fr()()(),ur(99,`div`,6)(100,`label`,7)(101,`span`),V1(102,`Icon size `),ur(103,`span`,8),V1(104),Fr()(),ur(105,`input`,23),ho(`input`,function(o){return i.setIconSize(o)}),Fr()(),ur(106,`label`,7)(107,`span`),V1(108,`Correction coefficient `),ur(109,`span`,8),V1(110),Fr()(),ur(111,`input`,24),ho(`input`,function(o){return i.setCoefficient(o)}),Fr()()(),ur(112,`dl`)(113,`div`)(114,`dt`),V1(115,`Icon-side padding`),Fr(),ur(116,`dd`),V1(117),Fr()(),ur(118,`div`)(119,`dt`),V1(120,`Text-side padding`),Fr(),ur(121,`dd`),V1(122,`16 px`),Fr()(),ur(123,`div`)(124,`dt`),V1(125,`Correction (clamped at 3 px)`),Fr(),ur(126,`dd`),V1(127),Fr()()(),ur(128,`bx-stack`,25)(129,`bx-button`,26),ho(`click`,function(){return i.toggleOptical()}),V1(130,`Optical padding`),Fr(),ur(131,`bx-button`,26),ho(`click`,function(){return i.toggleDiagnostics()}),V1(132,`Diagnostics`),Fr()()()(),ur(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),V1(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),Fr(),ur(137,`div`,28)(138,`div`,29),od(139,`span`,30),Fr()(),ur(140,`div`,6)(141,`label`,7)(142,`span`),V1(143,`Container height `),ur(144,`span`,8),V1(145),Fr()(),ur(146,`input`,31),ho(`input`,function(o){return i.setContainerHeight(o)}),Fr()(),ur(147,`label`,7)(148,`span`),V1(149,`Content height `),ur(150,`span`,8),V1(151),Fr()(),ur(152,`input`,32),ho(`input`,function(o){return i.setContentHeight(o)}),Fr()(),ur(153,`label`,7)(154,`span`),V1(155,`Additional clearance `),ur(156,`span`,8),V1(157),Fr()(),ur(158,`input`,33),ho(`input`,function(o){return i.setClearance(o)}),Fr()()(),ur(159,`dl`)(160,`div`)(161,`dt`),V1(162,`Curvature inset`),Fr(),ur(163,`dd`),V1(164),Fr()(),ur(165,`div`)(166,`dt`),V1(167,`Minimum inline inset`),Fr(),ur(168,`dd`),V1(169),Fr()()()()(),ur(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),V1(175,`--bx-geometry-control-md`),Fr()(),ur(176,`dd`),V1(177,`2.5rem`),Fr()(),ur(178,`div`)(179,`dt`)(180,`code`),V1(181,`--bx-geometry-icon-md`),Fr()(),ur(182,`dd`),V1(183,`1.25rem`),Fr()(),ur(184,`div`)(185,`dt`)(186,`code`),V1(187,`--bx-geometry-optical-coefficient`),Fr()(),ur(188,`dd`),V1(189,`0.15`),Fr()(),ur(190,`div`)(191,`dt`)(192,`code`),V1(193,`--bx-geometry-optical-max`),Fr()(),ur(194,`dd`),V1(195,`3px`),Fr()(),ur(196,`div`)(197,`dt`)(198,`code`),V1(199,`--bx-corner-smoothing`),Fr()(),ur(200,`dd`),V1(201,`per surface, defaults to the shared smoothing tokens`),Fr()()()(),od(202,`bx-alert`,35),Fr()),u&2&&(br(`gap`,5),Yl(2),br(`gap`,4),Yl(4),I1(i.shapeStyle()),Qt(`is-diagnostic`,i.diagnostics()),Yl(3),I1(i.compensatedStyle()),Yl(8),db(``,i.radius(),` px`),Yl(),br(`value`,i.radius()),Yl(5),dk(i.smoothing().toFixed(2)),Yl(),br(`value`,i.smoothing()),Yl(6),dk(i.exponent().toFixed(3)),Yl(5),db(``,i.compensation().toFixed(3),`×`),Yl(5),uk(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),Yl(5),db(``,(i.radius()*i.compensation()).toFixed(2),` px`),Yl(2),br(`gap`,4),Yl(3),wa(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),Yl(4),db(`Concentric · `,i.innerRadius(),` px`),Yl(2),wa(`border-radius`,i.equalRadius(),`px`),Yl(2),db(`Equal radius · `,i.equalRadius(),` px`),Yl(6),db(``,i.radius(),` px`),Yl(),br(`value`,i.radius()),Yl(5),db(``,i.inset(),` px`),Yl(),br(`value`,i.inset()),Yl(5),db(``,i.borderWidth(),` px`),Yl(),br(`value`,i.borderWidth()),Yl(2),db(` Padding and border add up to a `,i.totalInset(),` px inset. `),Yl(2),uk(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),Yl(3),db(``,i.innerRadius(),` px`),Yl(3),br(`gap`,4),Yl(4),Qt(`is-diagnostic`,i.diagnostics()),Yl(),br(`size`,i.iconSize()),Yl(3),wa(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),Qt(`is-diagnostic`,i.diagnostics()),Yl(),br(`size`,i.iconSize()),Yl(8),db(``,i.iconSize(),` px`),Yl(),br(`value`,i.iconSize()),Yl(5),dk(i.coefficient().toFixed(2)),Yl(),br(`value`,i.coefficient()*100),mr(`aria-valuetext`,i.coefficient().toFixed(2)),Yl(6),db(``,i.iconPadding().toFixed(2),` px`),Yl(10),db(``,i.iconCorrection().toFixed(2),` px`),Yl(),br(`wrap`,!0)(`gap`,2),Yl(),mr(`aria-pressed`,i.optical()),Yl(2),mr(`aria-pressed`,i.diagnostics()),Yl(3),br(`gap`,4),Yl(4),I1(i.capsuleStyle()),Yl(),wa(`block-size`,i.contentHeight(),`px`),Yl(6),db(``,i.containerHeight(),` px`),Yl(),br(`value`,i.containerHeight()),Yl(5),db(``,i.contentHeight(),` px`),Yl(),br(`value`,i.contentHeight()),Yl(5),db(``,i.clearance(),` px`),Yl(),br(`value`,i.clearance()),Yl(6),db(``,i.curvatureInset().toFixed(2),` px`),Yl(5),db(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[Qs,Me,el,ED,ki,sl],styles:[`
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