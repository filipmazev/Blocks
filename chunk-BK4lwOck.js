import{f as Ri,l as Ne}from"./chunk-Bk7dbfT1.js";import"./chunk-Co1n3LgV.js";import{Y as nl,j as el,k as dl}from"./chunk-DxkDE0Dc.js";import{An as W,Ct as L1,E as D1,Gr as ed,L as F,Ot as Lo,Ro as yD,Sr as br,Un as Xt,Wt as On,X as Gl,Zi as mr,_r as ak,bi as ik,ho as ur,kt as Lr,oa as nb,ui as ho}from"./chunk-3aguDioN.js";var I=class _{radius=W(24);smoothing=W(1.6);inset=W(8);borderWidth=W(1);contentHeight=W(20);containerHeight=W(40);clearance=W(8);iconSize=W(20);coefficient=W(.15);optical=W(!0);diagnostics=W(!1);exponent=F(()=>2**this.smoothing());compensation=F(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=F(()=>this.radius()*(1-2**-.5));smoothedDepth=F(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=F(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=F(()=>this.inset()+this.borderWidth());equalRadius=F(()=>this.radius());curvatureInset=F(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=F(()=>this.curvatureInset()+this.clearance());iconCorrection=F(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=F(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=F(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=F(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=F(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=F(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Lo({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(ur(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),L1(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),Lr(),ur(5,`div`,2)(6,`div`,3)(7,`span`,4),L1(8,`corner-shape`),Lr()(),ur(9,`div`,5)(10,`span`,4),L1(11,`depth-matched`),Lr()()(),ur(12,`div`,6)(13,`label`,7)(14,`span`),L1(15,`Semantic radius `),ur(16,`span`,8),L1(17),Lr()(),ur(18,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Lr()(),ur(19,`label`,7)(20,`span`),L1(21,`Corner smoothing `),ur(22,`span`,8),L1(23),Lr()(),ur(24,`input`,10),ho(`input`,function(o){return i.setSmoothing(o)}),Lr()()(),ur(25,`dl`)(26,`div`)(27,`dt`),L1(28,`Superellipse exponent`),Lr(),ur(29,`dd`),L1(30),Lr()(),ur(31,`div`)(32,`dt`),L1(33,`Diagonal-depth compensation`),Lr(),ur(34,`dd`),L1(35),Lr()(),ur(36,`div`)(37,`dt`),L1(38,`Circular / smoothed depth`),Lr(),ur(39,`dd`),L1(40),Lr()(),ur(41,`div`)(42,`dt`),L1(43,`Rendered radius at matched depth`),Lr(),ur(44,`dd`),L1(45),Lr()()()()(),ur(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),L1(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),Lr(),ur(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),L1(54),Lr()()(),ur(55,`div`,13)(56,`div`,15)(57,`span`),L1(58),Lr()()()(),ur(59,`div`,6)(60,`label`,7)(61,`span`),L1(62,`Outer radius `),ur(63,`span`,8),L1(64),Lr()(),ur(65,`input`,9),ho(`input`,function(o){return i.setRadius(o)}),Lr()(),ur(66,`label`,7)(67,`span`),L1(68,`Padding `),ur(69,`span`,8),L1(70),Lr()(),ur(71,`input`,16),ho(`input`,function(o){return i.setInset(o)}),Lr()(),ur(72,`label`,7)(73,`span`),L1(74,`Border width `),ur(75,`span`,8),L1(76),Lr()(),ur(77,`input`,17),ho(`input`,function(o){return i.setBorderWidth(o)}),Lr()()(),ur(78,`p`),L1(79),ur(80,`code`),L1(81),Lr(),L1(82,` resolves to `),ur(83,`strong`),L1(84),Lr(),L1(85,`. The clamp returns zero once the inset reaches the radius. `),Lr()()(),ur(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),L1(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),Lr(),ur(90,`div`,19)(91,`div`,20),ed(92,`bx-icon`,21),ur(93,`span`),L1(94,`Save changes`),Lr()(),ur(95,`div`,22),ed(96,`bx-icon`,21),ur(97,`span`),L1(98,`Save changes`),Lr()()(),ur(99,`div`,6)(100,`label`,7)(101,`span`),L1(102,`Icon size `),ur(103,`span`,8),L1(104),Lr()(),ur(105,`input`,23),ho(`input`,function(o){return i.setIconSize(o)}),Lr()(),ur(106,`label`,7)(107,`span`),L1(108,`Correction coefficient `),ur(109,`span`,8),L1(110),Lr()(),ur(111,`input`,24),ho(`input`,function(o){return i.setCoefficient(o)}),Lr()()(),ur(112,`dl`)(113,`div`)(114,`dt`),L1(115,`Icon-side padding`),Lr(),ur(116,`dd`),L1(117),Lr()(),ur(118,`div`)(119,`dt`),L1(120,`Text-side padding`),Lr(),ur(121,`dd`),L1(122,`16 px`),Lr()(),ur(123,`div`)(124,`dt`),L1(125,`Correction (clamped at 3 px)`),Lr(),ur(126,`dd`),L1(127),Lr()()(),ur(128,`bx-stack`,25)(129,`bx-button`,26),ho(`click`,function(){return i.toggleOptical()}),L1(130,`Optical padding`),Lr(),ur(131,`bx-button`,26),ho(`click`,function(){return i.toggleDiagnostics()}),L1(132,`Diagnostics`),Lr()()()(),ur(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),L1(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),Lr(),ur(137,`div`,28)(138,`div`,29),ed(139,`span`,30),Lr()(),ur(140,`div`,6)(141,`label`,7)(142,`span`),L1(143,`Container height `),ur(144,`span`,8),L1(145),Lr()(),ur(146,`input`,31),ho(`input`,function(o){return i.setContainerHeight(o)}),Lr()(),ur(147,`label`,7)(148,`span`),L1(149,`Content height `),ur(150,`span`,8),L1(151),Lr()(),ur(152,`input`,32),ho(`input`,function(o){return i.setContentHeight(o)}),Lr()(),ur(153,`label`,7)(154,`span`),L1(155,`Additional clearance `),ur(156,`span`,8),L1(157),Lr()(),ur(158,`input`,33),ho(`input`,function(o){return i.setClearance(o)}),Lr()()(),ur(159,`dl`)(160,`div`)(161,`dt`),L1(162,`Curvature inset`),Lr(),ur(163,`dd`),L1(164),Lr()(),ur(165,`div`)(166,`dt`),L1(167,`Minimum inline inset`),Lr(),ur(168,`dd`),L1(169),Lr()()()()(),ur(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),L1(175,`--bx-geometry-control-md`),Lr()(),ur(176,`dd`),L1(177,`2.5rem`),Lr()(),ur(178,`div`)(179,`dt`)(180,`code`),L1(181,`--bx-geometry-icon-md`),Lr()(),ur(182,`dd`),L1(183,`1.25rem`),Lr()(),ur(184,`div`)(185,`dt`)(186,`code`),L1(187,`--bx-geometry-optical-coefficient`),Lr()(),ur(188,`dd`),L1(189,`0.15`),Lr()(),ur(190,`div`)(191,`dt`)(192,`code`),L1(193,`--bx-geometry-optical-max`),Lr()(),ur(194,`dd`),L1(195,`3px`),Lr()(),ur(196,`div`)(197,`dt`)(198,`code`),L1(199,`--bx-corner-smoothing`),Lr()(),ur(200,`dd`),L1(201,`per surface, defaults to the shared smoothing tokens`),Lr()()()(),ed(202,`bx-alert`,35),Lr()),u&2&&(br(`gap`,5),Gl(2),br(`gap`,4),Gl(4),D1(i.shapeStyle()),Xt(`is-diagnostic`,i.diagnostics()),Gl(3),D1(i.compensatedStyle()),Gl(8),nb(``,i.radius(),` px`),Gl(),br(`value`,i.radius()),Gl(5),ik(i.smoothing().toFixed(2)),Gl(),br(`value`,i.smoothing()),Gl(6),ik(i.exponent().toFixed(3)),Gl(5),nb(``,i.compensation().toFixed(3),`×`),Gl(5),ak(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),Gl(5),nb(``,(i.radius()*i.compensation()).toFixed(2),` px`),Gl(2),br(`gap`,4),Gl(3),On(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),Gl(4),nb(`Concentric · `,i.innerRadius(),` px`),Gl(2),On(`border-radius`,i.equalRadius(),`px`),Gl(2),nb(`Equal radius · `,i.equalRadius(),` px`),Gl(6),nb(``,i.radius(),` px`),Gl(),br(`value`,i.radius()),Gl(5),nb(``,i.inset(),` px`),Gl(),br(`value`,i.inset()),Gl(5),nb(``,i.borderWidth(),` px`),Gl(),br(`value`,i.borderWidth()),Gl(2),nb(` Padding and border add up to a `,i.totalInset(),` px inset. `),Gl(2),ak(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),Gl(3),nb(``,i.innerRadius(),` px`),Gl(3),br(`gap`,4),Gl(4),Xt(`is-diagnostic`,i.diagnostics()),Gl(),br(`size`,i.iconSize()),Gl(3),On(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),Xt(`is-diagnostic`,i.diagnostics()),Gl(),br(`size`,i.iconSize()),Gl(8),nb(``,i.iconSize(),` px`),Gl(),br(`value`,i.iconSize()),Gl(5),ik(i.coefficient().toFixed(2)),Gl(),br(`value`,i.coefficient()*100),mr(`aria-valuetext`,i.coefficient().toFixed(2)),Gl(6),nb(``,i.iconPadding().toFixed(2),` px`),Gl(10),nb(``,i.iconCorrection().toFixed(2),` px`),Gl(),br(`wrap`,!0)(`gap`,2),Gl(),mr(`aria-pressed`,i.optical()),Gl(2),mr(`aria-pressed`,i.diagnostics()),Gl(3),br(`gap`,4),Gl(4),D1(i.capsuleStyle()),Gl(),On(`block-size`,i.contentHeight(),`px`),Gl(6),nb(``,i.containerHeight(),` px`),Gl(),br(`value`,i.containerHeight()),Gl(5),nb(``,i.contentHeight(),` px`),Gl(),br(`value`,i.contentHeight()),Gl(5),nb(``,i.clearance(),` px`),Gl(),br(`value`,i.clearance()),Gl(6),nb(``,i.curvatureInset().toFixed(2),` px`),Gl(5),nb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[el,Ne,nl,yD,Ri,dl],styles:[`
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