import{j as ki,o as Me}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{R as el,_ as Qs,ut as sl}from"./chunk-CKcB48DR.js";import{Aa as q,Bi as jr,Oa as pr,Qa as sk,Qt as Oo,Vr as cr,ao as tb,fa as nk,fr as Yt,jo as xa,kn as Ul,ln as Ql,si as fD,ui as fo,vn as T1,vo as ur,wn as U,yo as v1}from"./chunk-BaxAIo72.js";var I=class _{radius=q(24);smoothing=q(1.6);inset=q(8);borderWidth=q(1);contentHeight=q(20);containerHeight=q(40);clearance=q(8);iconSize=q(20);coefficient=q(.15);optical=q(!0);diagnostics=q(!1);exponent=U(()=>2**this.smoothing());compensation=U(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=U(()=>this.radius()*(1-2**-.5));smoothedDepth=U(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=U(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=U(()=>this.inset()+this.borderWidth());equalRadius=U(()=>this.radius());curvatureInset=U(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=U(()=>this.curvatureInset()+this.clearance());iconCorrection=U(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=U(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=U(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=U(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=U(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=U(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Oo({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(cr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),T1(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),jr(),cr(5,`div`,2)(6,`div`,3)(7,`span`,4),T1(8,`corner-shape`),jr()(),cr(9,`div`,5)(10,`span`,4),T1(11,`depth-matched`),jr()()(),cr(12,`div`,6)(13,`label`,7)(14,`span`),T1(15,`Semantic radius `),cr(16,`span`,8),T1(17),jr()(),cr(18,`input`,9),fo(`input`,function(o){return i.setRadius(o)}),jr()(),cr(19,`label`,7)(20,`span`),T1(21,`Corner smoothing `),cr(22,`span`,8),T1(23),jr()(),cr(24,`input`,10),fo(`input`,function(o){return i.setSmoothing(o)}),jr()()(),cr(25,`dl`)(26,`div`)(27,`dt`),T1(28,`Superellipse exponent`),jr(),cr(29,`dd`),T1(30),jr()(),cr(31,`div`)(32,`dt`),T1(33,`Diagonal-depth compensation`),jr(),cr(34,`dd`),T1(35),jr()(),cr(36,`div`)(37,`dt`),T1(38,`Circular / smoothed depth`),jr(),cr(39,`dd`),T1(40),jr()(),cr(41,`div`)(42,`dt`),T1(43,`Rendered radius at matched depth`),jr(),cr(44,`dd`),T1(45),jr()()()()(),cr(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),T1(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),jr(),cr(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),T1(54),jr()()(),cr(55,`div`,13)(56,`div`,15)(57,`span`),T1(58),jr()()()(),cr(59,`div`,6)(60,`label`,7)(61,`span`),T1(62,`Outer radius `),cr(63,`span`,8),T1(64),jr()(),cr(65,`input`,9),fo(`input`,function(o){return i.setRadius(o)}),jr()(),cr(66,`label`,7)(67,`span`),T1(68,`Padding `),cr(69,`span`,8),T1(70),jr()(),cr(71,`input`,16),fo(`input`,function(o){return i.setInset(o)}),jr()(),cr(72,`label`,7)(73,`span`),T1(74,`Border width `),cr(75,`span`,8),T1(76),jr()(),cr(77,`input`,17),fo(`input`,function(o){return i.setBorderWidth(o)}),jr()()(),cr(78,`p`),T1(79),cr(80,`code`),T1(81),jr(),T1(82,` resolves to `),cr(83,`strong`),T1(84),jr(),T1(85,`. The clamp returns zero once the inset reaches the radius. `),jr()()(),cr(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),T1(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),jr(),cr(90,`div`,19)(91,`div`,20),Ql(92,`bx-icon`,21),cr(93,`span`),T1(94,`Save changes`),jr()(),cr(95,`div`,22),Ql(96,`bx-icon`,21),cr(97,`span`),T1(98,`Save changes`),jr()()(),cr(99,`div`,6)(100,`label`,7)(101,`span`),T1(102,`Icon size `),cr(103,`span`,8),T1(104),jr()(),cr(105,`input`,23),fo(`input`,function(o){return i.setIconSize(o)}),jr()(),cr(106,`label`,7)(107,`span`),T1(108,`Correction coefficient `),cr(109,`span`,8),T1(110),jr()(),cr(111,`input`,24),fo(`input`,function(o){return i.setCoefficient(o)}),jr()()(),cr(112,`dl`)(113,`div`)(114,`dt`),T1(115,`Icon-side padding`),jr(),cr(116,`dd`),T1(117),jr()(),cr(118,`div`)(119,`dt`),T1(120,`Text-side padding`),jr(),cr(121,`dd`),T1(122,`16 px`),jr()(),cr(123,`div`)(124,`dt`),T1(125,`Correction (clamped at 3 px)`),jr(),cr(126,`dd`),T1(127),jr()()(),cr(128,`bx-stack`,25)(129,`bx-button`,26),fo(`click`,function(){return i.toggleOptical()}),T1(130,`Optical padding`),jr(),cr(131,`bx-button`,26),fo(`click`,function(){return i.toggleDiagnostics()}),T1(132,`Diagnostics`),jr()()()(),cr(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),T1(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),jr(),cr(137,`div`,28)(138,`div`,29),Ql(139,`span`,30),jr()(),cr(140,`div`,6)(141,`label`,7)(142,`span`),T1(143,`Container height `),cr(144,`span`,8),T1(145),jr()(),cr(146,`input`,31),fo(`input`,function(o){return i.setContainerHeight(o)}),jr()(),cr(147,`label`,7)(148,`span`),T1(149,`Content height `),cr(150,`span`,8),T1(151),jr()(),cr(152,`input`,32),fo(`input`,function(o){return i.setContentHeight(o)}),jr()(),cr(153,`label`,7)(154,`span`),T1(155,`Additional clearance `),cr(156,`span`,8),T1(157),jr()(),cr(158,`input`,33),fo(`input`,function(o){return i.setClearance(o)}),jr()()(),cr(159,`dl`)(160,`div`)(161,`dt`),T1(162,`Curvature inset`),jr(),cr(163,`dd`),T1(164),jr()(),cr(165,`div`)(166,`dt`),T1(167,`Minimum inline inset`),jr(),cr(168,`dd`),T1(169),jr()()()()(),cr(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),T1(175,`--bx-geometry-control-md`),jr()(),cr(176,`dd`),T1(177,`2.5rem`),jr()(),cr(178,`div`)(179,`dt`)(180,`code`),T1(181,`--bx-geometry-icon-md`),jr()(),cr(182,`dd`),T1(183,`1.25rem`),jr()(),cr(184,`div`)(185,`dt`)(186,`code`),T1(187,`--bx-geometry-optical-coefficient`),jr()(),cr(188,`dd`),T1(189,`0.15`),jr()(),cr(190,`div`)(191,`dt`)(192,`code`),T1(193,`--bx-geometry-optical-max`),jr()(),cr(194,`dd`),T1(195,`3px`),jr()(),cr(196,`div`)(197,`dt`)(198,`code`),T1(199,`--bx-corner-smoothing`),jr()(),cr(200,`dd`),T1(201,`per surface, defaults to the shared smoothing tokens`),jr()()()(),Ql(202,`bx-alert`,35),jr()),u&2&&(pr(`gap`,5),Ul(2),pr(`gap`,4),Ul(4),v1(i.shapeStyle()),Yt(`is-diagnostic`,i.diagnostics()),Ul(3),v1(i.compensatedStyle()),Ul(8),tb(``,i.radius(),` px`),Ul(),pr(`value`,i.radius()),Ul(5),nk(i.smoothing().toFixed(2)),Ul(),pr(`value`,i.smoothing()),Ul(6),nk(i.exponent().toFixed(3)),Ul(5),tb(``,i.compensation().toFixed(3),`×`),Ul(5),sk(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),Ul(5),tb(``,(i.radius()*i.compensation()).toFixed(2),` px`),Ul(2),pr(`gap`,4),Ul(3),xa(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),Ul(4),tb(`Concentric · `,i.innerRadius(),` px`),Ul(2),xa(`border-radius`,i.equalRadius(),`px`),Ul(2),tb(`Equal radius · `,i.equalRadius(),` px`),Ul(6),tb(``,i.radius(),` px`),Ul(),pr(`value`,i.radius()),Ul(5),tb(``,i.inset(),` px`),Ul(),pr(`value`,i.inset()),Ul(5),tb(``,i.borderWidth(),` px`),Ul(),pr(`value`,i.borderWidth()),Ul(2),tb(` Padding and border add up to a `,i.totalInset(),` px inset. `),Ul(2),sk(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),Ul(3),tb(``,i.innerRadius(),` px`),Ul(3),pr(`gap`,4),Ul(4),Yt(`is-diagnostic`,i.diagnostics()),Ul(),pr(`size`,i.iconSize()),Ul(3),xa(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),Yt(`is-diagnostic`,i.diagnostics()),Ul(),pr(`size`,i.iconSize()),Ul(8),tb(``,i.iconSize(),` px`),Ul(),pr(`value`,i.iconSize()),Ul(5),nk(i.coefficient().toFixed(2)),Ul(),pr(`value`,i.coefficient()*100),ur(`aria-valuetext`,i.coefficient().toFixed(2)),Ul(6),tb(``,i.iconPadding().toFixed(2),` px`),Ul(10),tb(``,i.iconCorrection().toFixed(2),` px`),Ul(),pr(`wrap`,!0)(`gap`,2),Ul(),ur(`aria-pressed`,i.optical()),Ul(2),ur(`aria-pressed`,i.diagnostics()),Ul(3),pr(`gap`,4),Ul(4),v1(i.capsuleStyle()),Ul(),xa(`block-size`,i.contentHeight(),`px`),Ul(6),tb(``,i.containerHeight(),` px`),Ul(),pr(`value`,i.containerHeight()),Ul(5),tb(``,i.contentHeight(),` px`),Ul(),pr(`value`,i.contentHeight()),Ul(5),tb(``,i.clearance(),` px`),Ul(),pr(`value`,i.clearance()),Ul(6),tb(``,i.curvatureInset().toFixed(2),` px`),Ul(5),tb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[Qs,Me,el,fD,ki,sl],styles:[`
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