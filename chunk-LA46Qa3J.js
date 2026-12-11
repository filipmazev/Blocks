import{f as Ri,l as Ne}from"./chunk-D2L1ZTWt.js";import"./chunk-BWddZ0rk.js";import{Y as nl,j as el,k as dl}from"./chunk-DZJgBHVi.js";import{C as C1,Ii as jn,Mt as Lo,Ni as ik,No as xD,Or as br,Pn as W,Qt as P1,R as F,Ti as hr,U as Fr,Y as Gl,Yn as Xt,Yr as ed,ca as nb,ka as pr,so as sk,wi as ho}from"./chunk-CYvHp0iB.js";var I=class _{radius=W(24);smoothing=W(1.6);inset=W(8);borderWidth=W(1);contentHeight=W(20);containerHeight=W(40);clearance=W(8);iconSize=W(20);coefficient=W(.15);optical=W(!0);diagnostics=W(!1);exponent=F(()=>2**this.smoothing());compensation=F(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=F(()=>this.radius()*(1-2**-.5));smoothedDepth=F(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=F(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=F(()=>this.inset()+this.borderWidth());equalRadius=F(()=>this.radius());curvatureInset=F(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=F(()=>this.curvatureInset()+this.clearance());iconCorrection=F(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=F(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=F(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=F(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=F(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=F(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Lo({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(pr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),P1(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),Fr(),pr(5,`div`,2)(6,`div`,3)(7,`span`,4),P1(8,`corner-shape`),Fr()(),pr(9,`div`,5)(10,`span`,4),P1(11,`depth-matched`),Fr()()(),pr(12,`div`,6)(13,`label`,7)(14,`span`),P1(15,`Semantic radius `),pr(16,`span`,8),P1(17),Fr()(),pr(18,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Fr()(),pr(19,`label`,7)(20,`span`),P1(21,`Corner smoothing `),pr(22,`span`,8),P1(23),Fr()(),pr(24,`input`,10),ho(`input`,function(o){return i.setSmoothing(o)}),Fr()()(),pr(25,`dl`)(26,`div`)(27,`dt`),P1(28,`Superellipse exponent`),Fr(),pr(29,`dd`),P1(30),Fr()(),pr(31,`div`)(32,`dt`),P1(33,`Diagonal-depth compensation`),Fr(),pr(34,`dd`),P1(35),Fr()(),pr(36,`div`)(37,`dt`),P1(38,`Circular / smoothed depth`),Fr(),pr(39,`dd`),P1(40),Fr()(),pr(41,`div`)(42,`dt`),P1(43,`Rendered radius at matched depth`),Fr(),pr(44,`dd`),P1(45),Fr()()()()(),pr(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),P1(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),Fr(),pr(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),P1(54),Fr()()(),pr(55,`div`,13)(56,`div`,15)(57,`span`),P1(58),Fr()()()(),pr(59,`div`,6)(60,`label`,7)(61,`span`),P1(62,`Outer radius `),pr(63,`span`,8),P1(64),Fr()(),pr(65,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Fr()(),pr(66,`label`,7)(67,`span`),P1(68,`Padding `),pr(69,`span`,8),P1(70),Fr()(),pr(71,`input`,16),ho(`input`,function(o){return i.setInset(o)}),Fr()(),pr(72,`label`,7)(73,`span`),P1(74,`Border width `),pr(75,`span`,8),P1(76),Fr()(),pr(77,`input`,17),ho(`input`,function(o){return i.setBorderWidth(o)}),Fr()()(),pr(78,`p`),P1(79),pr(80,`code`),P1(81),Fr(),P1(82,` resolves to `),pr(83,`strong`),P1(84),Fr(),P1(85,`. The clamp returns zero once the inset reaches the radius. `),Fr()()(),pr(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),P1(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),Fr(),pr(90,`div`,19)(91,`div`,20),ed(92,`bx-icon`,21),pr(93,`span`),P1(94,`Save changes`),Fr()(),pr(95,`div`,22),ed(96,`bx-icon`,21),pr(97,`span`),P1(98,`Save changes`),Fr()()(),pr(99,`div`,6)(100,`label`,7)(101,`span`),P1(102,`Icon size `),pr(103,`span`,8),P1(104),Fr()(),pr(105,`input`,23),ho(`input`,function(o){return i.setIconSize(o)}),Fr()(),pr(106,`label`,7)(107,`span`),P1(108,`Correction coefficient `),pr(109,`span`,8),P1(110),Fr()(),pr(111,`input`,24),ho(`input`,function(o){return i.setCoefficient(o)}),Fr()()(),pr(112,`dl`)(113,`div`)(114,`dt`),P1(115,`Icon-side padding`),Fr(),pr(116,`dd`),P1(117),Fr()(),pr(118,`div`)(119,`dt`),P1(120,`Text-side padding`),Fr(),pr(121,`dd`),P1(122,`16 px`),Fr()(),pr(123,`div`)(124,`dt`),P1(125,`Correction (clamped at 3 px)`),Fr(),pr(126,`dd`),P1(127),Fr()()(),pr(128,`bx-stack`,25)(129,`bx-button`,26),ho(`click`,function(){return i.toggleOptical()}),P1(130,`Optical padding`),Fr(),pr(131,`bx-button`,26),ho(`click`,function(){return i.toggleDiagnostics()}),P1(132,`Diagnostics`),Fr()()()(),pr(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),P1(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),Fr(),pr(137,`div`,28)(138,`div`,29),ed(139,`span`,30),Fr()(),pr(140,`div`,6)(141,`label`,7)(142,`span`),P1(143,`Container height `),pr(144,`span`,8),P1(145),Fr()(),pr(146,`input`,31),ho(`input`,function(o){return i.setContainerHeight(o)}),Fr()(),pr(147,`label`,7)(148,`span`),P1(149,`Content height `),pr(150,`span`,8),P1(151),Fr()(),pr(152,`input`,32),ho(`input`,function(o){return i.setContentHeight(o)}),Fr()(),pr(153,`label`,7)(154,`span`),P1(155,`Additional clearance `),pr(156,`span`,8),P1(157),Fr()(),pr(158,`input`,33),ho(`input`,function(o){return i.setClearance(o)}),Fr()()(),pr(159,`dl`)(160,`div`)(161,`dt`),P1(162,`Curvature inset`),Fr(),pr(163,`dd`),P1(164),Fr()(),pr(165,`div`)(166,`dt`),P1(167,`Minimum inline inset`),Fr(),pr(168,`dd`),P1(169),Fr()()()()(),pr(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),P1(175,`--bx-geometry-control-md`),Fr()(),pr(176,`dd`),P1(177,`2.5rem`),Fr()(),pr(178,`div`)(179,`dt`)(180,`code`),P1(181,`--bx-geometry-icon-md`),Fr()(),pr(182,`dd`),P1(183,`1.25rem`),Fr()(),pr(184,`div`)(185,`dt`)(186,`code`),P1(187,`--bx-geometry-optical-coefficient`),Fr()(),pr(188,`dd`),P1(189,`0.15`),Fr()(),pr(190,`div`)(191,`dt`)(192,`code`),P1(193,`--bx-geometry-optical-max`),Fr()(),pr(194,`dd`),P1(195,`3px`),Fr()(),pr(196,`div`)(197,`dt`)(198,`code`),P1(199,`--bx-corner-smoothing`),Fr()(),pr(200,`dd`),P1(201,`per surface, defaults to the shared smoothing tokens`),Fr()()()(),ed(202,`bx-alert`,35),Fr()),u&2&&(hr(`gap`,5),Gl(2),hr(`gap`,4),Gl(4),C1(i.shapeStyle()),Xt(`is-diagnostic`,i.diagnostics()),Gl(3),C1(i.compensatedStyle()),Gl(8),nb(``,i.radius(),` px`),Gl(),hr(`value`,i.radius()),Gl(5),sk(i.smoothing().toFixed(2)),Gl(),hr(`value`,i.smoothing()),Gl(6),sk(i.exponent().toFixed(3)),Gl(5),nb(``,i.compensation().toFixed(3),`×`),Gl(5),ik(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),Gl(5),nb(``,(i.radius()*i.compensation()).toFixed(2),` px`),Gl(2),hr(`gap`,4),Gl(3),jn(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),Gl(4),nb(`Concentric · `,i.innerRadius(),` px`),Gl(2),jn(`border-radius`,i.equalRadius(),`px`),Gl(2),nb(`Equal radius · `,i.equalRadius(),` px`),Gl(6),nb(``,i.radius(),` px`),Gl(),hr(`value`,i.radius()),Gl(5),nb(``,i.inset(),` px`),Gl(),hr(`value`,i.inset()),Gl(5),nb(``,i.borderWidth(),` px`),Gl(),hr(`value`,i.borderWidth()),Gl(2),nb(` Padding and border add up to a `,i.totalInset(),` px inset. `),Gl(2),ik(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),Gl(3),nb(``,i.innerRadius(),` px`),Gl(3),hr(`gap`,4),Gl(4),Xt(`is-diagnostic`,i.diagnostics()),Gl(),hr(`size`,i.iconSize()),Gl(3),jn(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),Xt(`is-diagnostic`,i.diagnostics()),Gl(),hr(`size`,i.iconSize()),Gl(8),nb(``,i.iconSize(),` px`),Gl(),hr(`value`,i.iconSize()),Gl(5),sk(i.coefficient().toFixed(2)),Gl(),hr(`value`,i.coefficient()*100),br(`aria-valuetext`,i.coefficient().toFixed(2)),Gl(6),nb(``,i.iconPadding().toFixed(2),` px`),Gl(10),nb(``,i.iconCorrection().toFixed(2),` px`),Gl(),hr(`wrap`,!0)(`gap`,2),Gl(),br(`aria-pressed`,i.optical()),Gl(2),br(`aria-pressed`,i.diagnostics()),Gl(3),hr(`gap`,4),Gl(4),C1(i.capsuleStyle()),Gl(),jn(`block-size`,i.contentHeight(),`px`),Gl(6),nb(``,i.containerHeight(),` px`),Gl(),hr(`value`,i.containerHeight()),Gl(5),nb(``,i.contentHeight(),` px`),Gl(),hr(`value`,i.contentHeight()),Gl(5),nb(``,i.clearance(),` px`),Gl(),hr(`value`,i.clearance()),Gl(6),nb(``,i.curvatureInset().toFixed(2),` px`),Gl(5),nb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[el,Ne,nl,xD,Ri,dl],styles:[`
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