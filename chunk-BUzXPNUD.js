import{W as yi,g as _e}from"./chunk-Xs0YH_Si.js";import{D as Ws,U as el,d as Gs}from"./chunk-CVrnVlZ5.js";import{Co as vr,D as Cb,Di as hk,Ir as aD,Jr as cA,Pt as Ko,Ro as yA,Ur as bk,Yi as ko,b as Br,et as G,fa as nd,gr as W,ko as wo,pa as nr,wa as pd,xo as vo,xt as Ia}from"./chunk-DMbKGKSa.js";var k=class _{radius=G(24);smoothing=G(1.6);inset=G(8);contentHeight=G(20);containerHeight=G(40);clearance=G(8);iconSize=G(20);coefficient=G(.15);optical=G(!0);diagnostics=G(!1);exponent=W(()=>2**this.smoothing());compensation=W(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=W(()=>this.radius()*(1-2**-.5));smoothedDepth=W(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=W(()=>Math.max(0,this.radius()-this.inset()));equalRadius=W(()=>this.radius());curvatureInset=W(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=W(()=>this.curvatureInset()+this.clearance());iconCorrection=W(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=W(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=W(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=W(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=W(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=W(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=Br({type:_,selectors:[[`app-geometry`]],decls:196,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(vo(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),yA(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),Ko(),vo(5,`div`,2)(6,`div`,3)(7,`span`,4),yA(8,`corner-shape`),Ko()(),vo(9,`div`,5)(10,`span`,4),yA(11,`depth-matched`),Ko()()(),vo(12,`div`,6)(13,`label`,7)(14,`span`),yA(15,`Semantic radius `),vo(16,`output`),yA(17),Ko()(),vo(18,`input`,8),vr(`input`,function(d){return i.setRadius(d)}),Ko()(),vo(19,`label`,7)(20,`span`),yA(21,`Corner smoothing `),vo(22,`output`),yA(23),Ko()(),vo(24,`input`,9),vr(`input`,function(d){return i.setSmoothing(d)}),Ko()()(),vo(25,`dl`)(26,`div`)(27,`dt`),yA(28,`Superellipse exponent`),Ko(),vo(29,`dd`),yA(30),Ko()(),vo(31,`div`)(32,`dt`),yA(33,`Diagonal-depth compensation`),Ko(),vo(34,`dd`),yA(35),Ko()(),vo(36,`div`)(37,`dt`),yA(38,`Circular / smoothed depth`),Ko(),vo(39,`dd`),yA(40),Ko()(),vo(41,`div`)(42,`dt`),yA(43,`Rendered radius at matched depth`),Ko(),vo(44,`dd`),yA(45),Ko()()()()(),vo(46,`bx-card`,10)(47,`bx-stack`,0)(48,`p`),yA(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),Ko(),vo(50,`div`,11)(51,`div`,12)(52,`div`,13)(53,`span`),yA(54),Ko()()(),vo(55,`div`,12)(56,`div`,13)(57,`span`),yA(58),Ko()()()(),vo(59,`div`,6)(60,`label`,7)(61,`span`),yA(62,`Outer radius `),vo(63,`output`),yA(64),Ko()(),vo(65,`input`,8),vr(`input`,function(d){return i.setRadius(d)}),Ko()(),vo(66,`label`,7)(67,`span`),yA(68,`Border-box inset `),vo(69,`output`),yA(70),Ko()(),vo(71,`input`,14),vr(`input`,function(d){return i.setInset(d)}),Ko()()(),vo(72,`p`)(73,`code`),yA(74),Ko(),yA(75,` resolves to `),vo(76,`strong`),yA(77),Ko(),yA(78,`; the clamp returns zero once the inset reaches the radius. `),Ko()()(),vo(79,`bx-card`,15)(80,`bx-stack`,0)(81,`p`),yA(82,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),Ko(),vo(83,`div`,16)(84,`div`,17),pd(85,`bx-icon`,18),vo(86,`span`),yA(87,`Save changes`),Ko()(),vo(88,`div`,19),pd(89,`bx-icon`,18),vo(90,`span`),yA(91,`Save changes`),Ko()()(),vo(92,`div`,6)(93,`label`,7)(94,`span`),yA(95,`Icon size `),vo(96,`output`),yA(97),Ko()(),vo(98,`input`,20),vr(`input`,function(d){return i.setIconSize(d)}),Ko()(),vo(99,`label`,7)(100,`span`),yA(101,`Correction coefficient `),vo(102,`output`),yA(103),Ko()(),vo(104,`input`,21),vr(`input`,function(d){return i.setCoefficient(d)}),Ko()()(),vo(105,`dl`)(106,`div`)(107,`dt`),yA(108,`Icon-side padding`),Ko(),vo(109,`dd`),yA(110),Ko()(),vo(111,`div`)(112,`dt`),yA(113,`Text-side padding`),Ko(),vo(114,`dd`),yA(115,`16 px`),Ko()(),vo(116,`div`)(117,`dt`),yA(118,`Correction (clamped at 3 px)`),Ko(),vo(119,`dd`),yA(120),Ko()()(),vo(121,`bx-stack`,22)(122,`bx-button`,23),vr(`click`,function(){return i.toggleOptical()}),yA(123,`Optical padding`),Ko(),vo(124,`bx-button`,23),vr(`click`,function(){return i.toggleDiagnostics()}),yA(125,`Diagnostics`),Ko()()()(),vo(126,`bx-card`,24)(127,`bx-stack`,0)(128,`p`),yA(129,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),Ko(),vo(130,`div`,25)(131,`div`,26),pd(132,`span`,27),Ko()(),vo(133,`div`,6)(134,`label`,7)(135,`span`),yA(136,`Container height `),vo(137,`output`),yA(138),Ko()(),vo(139,`input`,28),vr(`input`,function(d){return i.setContainerHeight(d)}),Ko()(),vo(140,`label`,7)(141,`span`),yA(142,`Content height `),vo(143,`output`),yA(144),Ko()(),vo(145,`input`,29),vr(`input`,function(d){return i.setContentHeight(d)}),Ko()(),vo(146,`label`,7)(147,`span`),yA(148,`Additional clearance `),vo(149,`output`),yA(150),Ko()(),vo(151,`input`,30),vr(`input`,function(d){return i.setClearance(d)}),Ko()()(),vo(152,`dl`)(153,`div`)(154,`dt`),yA(155,`Curvature inset`),Ko(),vo(156,`dd`),yA(157),Ko()(),vo(158,`div`)(159,`dt`),yA(160,`Minimum inline inset`),Ko(),vo(161,`dd`),yA(162),Ko()()()()(),vo(163,`bx-card`,31)(164,`dl`)(165,`div`)(166,`dt`)(167,`code`),yA(168,`--bx-geometry-control-md`),Ko()(),vo(169,`dd`),yA(170,`2.5rem`),Ko()(),vo(171,`div`)(172,`dt`)(173,`code`),yA(174,`--bx-geometry-icon-md`),Ko()(),vo(175,`dd`),yA(176,`1.25rem`),Ko()(),vo(177,`div`)(178,`dt`)(179,`code`),yA(180,`--bx-geometry-optical-coefficient`),Ko()(),vo(181,`dd`),yA(182,`0.15`),Ko()(),vo(183,`div`)(184,`dt`)(185,`code`),yA(186,`--bx-geometry-optical-max`),Ko()(),vo(187,`dd`),yA(188,`3px`),Ko()(),vo(189,`div`)(190,`dt`)(191,`code`),yA(192,`--bx-corner-smoothing`),Ko()(),vo(193,`dd`),yA(194,`per surface, defaults to the shared smoothing tokens`),Ko()()()(),pd(195,`bx-alert`,32),Ko()),u&2&&(wo(`gap`,5),nd(2),wo(`gap`,4),nd(4),cA(i.shapeStyle()),nr(`is-diagnostic`,i.diagnostics()),nd(3),cA(i.compensatedStyle()),nd(8),Cb(``,i.radius(),` px`),nd(),wo(`value`,i.radius()),nd(5),bk(i.smoothing().toFixed(2)),nd(),wo(`value`,i.smoothing()),nd(6),bk(i.exponent().toFixed(3)),nd(5),Cb(``,i.compensation().toFixed(3),`×`),nd(5),hk(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),nd(5),Cb(``,(i.radius()*i.compensation()).toFixed(2),` px`),nd(2),wo(`gap`,4),nd(4),Ia(`border-radius`,i.radius(),`px`)(`padding`,i.inset(),`px`),nd(),Ia(`border-radius`,i.innerRadius(),`px`),nd(2),Cb(`Concentric · `,i.innerRadius(),` px`),nd(),Ia(`border-radius`,i.radius(),`px`)(`padding`,i.inset(),`px`),nd(),Ia(`border-radius`,i.equalRadius(),`px`),nd(2),Cb(`Equal radius · `,i.equalRadius(),` px`),nd(6),Cb(``,i.radius(),` px`),nd(),wo(`value`,i.radius()),nd(5),Cb(``,i.inset(),` px`),nd(),wo(`value`,i.inset()),nd(3),hk(`concentric-radius(`,i.radius(),`px, `,i.inset(),`px)`),nd(3),Cb(``,i.innerRadius(),` px`),nd(3),wo(`gap`,4),nd(4),nr(`is-diagnostic`,i.diagnostics()),nd(),wo(`size`,i.iconSize()),nd(3),Ia(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),nr(`is-diagnostic`,i.diagnostics()),nd(),wo(`size`,i.iconSize()),nd(8),Cb(``,i.iconSize(),` px`),nd(),wo(`value`,i.iconSize()),nd(5),bk(i.coefficient().toFixed(2)),nd(),wo(`value`,i.coefficient()*100),nd(6),Cb(``,i.iconPadding().toFixed(2),` px`),nd(10),Cb(``,i.iconCorrection().toFixed(2),` px`),nd(),wo(`wrap`,!0)(`gap`,2),nd(),ko(`aria-pressed`,i.optical()),nd(2),ko(`aria-pressed`,i.diagnostics()),nd(3),wo(`gap`,4),nd(4),cA(i.capsuleStyle()),nd(),Ia(`block-size`,i.contentHeight(),`px`),nd(6),Cb(``,i.containerHeight(),` px`),nd(),wo(`value`,i.containerHeight()),nd(5),Cb(``,i.contentHeight(),` px`),nd(),wo(`value`,i.contentHeight()),nd(5),Cb(``,i.clearance(),` px`),nd(),wo(`value`,i.clearance()),nd(6),Cb(``,i.curvatureInset().toFixed(2),` px`),nd(5),Cb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[Ws,_e,Gs,aD,yi,el],styles:[`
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
.control[_ngcontent-%COMP%]   output[_ngcontent-%COMP%] {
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
  border: var(--%NS%bx-border-width, 1px) var(--%NS%bx-border-style, solid) var(--%NS%bx-border-strong);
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
}`]})};export{k as Geometry};