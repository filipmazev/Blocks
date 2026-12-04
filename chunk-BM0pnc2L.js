import{W as yi,h as _e}from"./chunk-JiB5hUfR.js";import{G as nl,O as Zs,c as Gs}from"./chunk-C6kU8PfA.js";import{$r as bk,Ba as qo,Li as hd,O as Cb,Or as Yr,Wi as io,Xa as sA,_o as vr,ai as cd,ba as nD,da as ko,fa as kr,it as G,qt as Ma,t as $,wi as gA,wo as wr,zi as hk}from"./chunk-DGJKZNg7.js";var I=class _{radius=$(24);smoothing=$(1.6);inset=$(8);borderWidth=$(1);contentHeight=$(20);containerHeight=$(40);clearance=$(8);iconSize=$(20);coefficient=$(.15);optical=$(!0);diagnostics=$(!1);exponent=G(()=>2**this.smoothing());compensation=G(()=>(1-2**-.5)/(1-2**(-1/this.exponent())));circleDepth=G(()=>this.radius()*(1-2**-.5));smoothedDepth=G(()=>this.radius()*(1-2**(-1/this.exponent())));innerRadius=G(()=>Math.max(0,this.radius()-this.totalInset()));totalInset=G(()=>this.inset()+this.borderWidth());equalRadius=G(()=>this.radius());curvatureInset=G(()=>{let r=this.containerHeight()/2,u=Math.min(r,this.contentHeight()/2);return Math.max(0,r-Math.sqrt(Math.max(0,r*r-u*u)))});capsuleInset=G(()=>this.curvatureInset()+this.clearance());iconCorrection=G(()=>Math.min(3,Math.max(0,this.iconSize()*this.coefficient())));iconPadding=G(()=>16-(this.optical()?this.iconCorrection():0));shapeStyle=G(()=>({"border-radius":`${this.radius()}px`,"corner-shape":this.smoothing()>1?`superellipse(${this.smoothing().toFixed(2)})`:`round`}));compensatedStyle=G(()=>({"border-radius":`${(this.radius()*this.compensation()).toFixed(2)}px`,"corner-shape":`superellipse(${this.smoothing().toFixed(2)})`}));capsuleStyle=G(()=>({"block-size":`${this.containerHeight()}px`,"border-radius":`${this.containerHeight()/2}px`,"padding-inline":`${this.capsuleInset().toFixed(2)}px`}));opticalStyle=G(()=>({"--bx-demo-icon-padding":`${this.iconPadding()}px`}));setSmoothing(r){this.smoothing.set(Number(r.target.value))}setRadius(r){this.radius.set(Number(r.target.value))}setInset(r){this.inset.set(Number(r.target.value))}setBorderWidth(r){this.borderWidth.set(Number(r.target.value))}setContentHeight(r){this.contentHeight.set(Number(r.target.value))}setContainerHeight(r){this.containerHeight.set(Number(r.target.value))}setClearance(r){this.clearance.set(Number(r.target.value))}setIconSize(r){this.iconSize.set(Number(r.target.value))}setCoefficient(r){this.coefficient.set(Number(r.target.value)/100)}toggleOptical(){this.optical.update(r=>!r)}toggleDiagnostics(){this.diagnostics.update(r=>!r)}static ɵfac=function(u){return new(u||_)};static ɵcmp=qo({type:_,selectors:[[`app-geometry`]],decls:203,vars:71,consts:[[3,`gap`],[`title`,`Corner shape`],[1,`shape-stage`],[1,`shape-sample`],[1,`shape-caption`],[1,`shape-sample`,`is-matched`],[1,`geometry-controls`],[1,`control`],[`aria-hidden`,`true`,1,`control-value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`48`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`1`,`max`,`2`,`step`,`0.05`,3,`input`,`value`],[`title`,`Concentric nesting`],[1,`concentric-stage`],[1,`concentric-outer`],[1,`concentric-inner`,`is-concentric`],[1,`concentric-inner`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`24`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`8`,`step`,`1`,3,`input`,`value`],[`title`,`Optical alignment`],[1,`optical-stage`],[1,`optical-sample`],[`name`,`check`,3,`size`],[1,`optical-sample`,`is-optical`],[`type`,`range`,`bxSlider`,``,`min`,`12`,`max`,`32`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`30`,`step`,`1`,3,`input`,`value`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`variant`,`tonal`,3,`click`],[`title`,`Capsule clearance`],[1,`capsule-stage`],[1,`capsule-sample`],[1,`capsule-content`],[`type`,`range`,`bxSlider`,``,`min`,`24`,`max`,`72`,`step`,`2`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`4`,`max`,`40`,`step`,`1`,3,`input`,`value`],[`type`,`range`,`bxSlider`,``,`min`,`0`,`max`,`16`,`step`,`1`,3,`input`,`value`],[`title`,`Geometry reference`],[`message`,`Continuous corners and CSS curvature math are progressive enhancements. Unsupported browsers keep the exact border-radius fallback, and a superellipse is never applied to capsules, circles or switch thumbs.`]],template:function(u,i){u&1&&(vr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),gA(4,` A corner keeps its semantic radius whether it is drawn as a circular arc or a continuous superellipse. Smoothing changes curvature only inside that corner region. `),Yr(),vr(5,`div`,2)(6,`div`,3)(7,`span`,4),gA(8,`corner-shape`),Yr()(),vr(9,`div`,5)(10,`span`,4),gA(11,`depth-matched`),Yr()()(),vr(12,`div`,6)(13,`label`,7)(14,`span`),gA(15,`Semantic radius `),vr(16,`span`,8),gA(17),Yr()(),vr(18,`input`,9),ko(`input`,function(o){return i.setRadius(o)}),Yr()(),vr(19,`label`,7)(20,`span`),gA(21,`Corner smoothing `),vr(22,`span`,8),gA(23),Yr()(),vr(24,`input`,10),ko(`input`,function(o){return i.setSmoothing(o)}),Yr()()(),vr(25,`dl`)(26,`div`)(27,`dt`),gA(28,`Superellipse exponent`),Yr(),vr(29,`dd`),gA(30),Yr()(),vr(31,`div`)(32,`dt`),gA(33,`Diagonal-depth compensation`),Yr(),vr(34,`dd`),gA(35),Yr()(),vr(36,`div`)(37,`dt`),gA(38,`Circular / smoothed depth`),Yr(),vr(39,`dd`),gA(40),Yr()(),vr(41,`div`)(42,`dt`),gA(43,`Rendered radius at matched depth`),Yr(),vr(44,`dd`),gA(45),Yr()()()()(),vr(46,`bx-card`,11)(47,`bx-stack`,0)(48,`p`),gA(49,` Related surfaces share a concentric relationship: the inner radius is the outer radius reduced by the real border-box distance between them. Copying the outer radius leaves the visible gap uneven at the corners. `),Yr(),vr(50,`div`,12)(51,`div`,13)(52,`div`,14)(53,`span`),gA(54),Yr()()(),vr(55,`div`,13)(56,`div`,15)(57,`span`),gA(58),Yr()()()(),vr(59,`div`,6)(60,`label`,7)(61,`span`),gA(62,`Outer radius `),vr(63,`span`,8),gA(64),Yr()(),vr(65,`input`,9),ko(`input`,function(o){return i.setRadius(o)}),Yr()(),vr(66,`label`,7)(67,`span`),gA(68,`Padding `),vr(69,`span`,8),gA(70),Yr()(),vr(71,`input`,16),ko(`input`,function(o){return i.setInset(o)}),Yr()(),vr(72,`label`,7)(73,`span`),gA(74,`Border width `),vr(75,`span`,8),gA(76),Yr()(),vr(77,`input`,17),ko(`input`,function(o){return i.setBorderWidth(o)}),Yr()()(),vr(78,`p`),gA(79),vr(80,`code`),gA(81),Yr(),gA(82,` resolves to `),vr(83,`strong`),gA(84),Yr(),gA(85,`. The clamp returns zero once the inset reaches the radius. `),Yr()()(),vr(86,`bx-card`,18)(87,`bx-stack`,0)(88,`p`),gA(89,` Equal padding is geometric, not optical. An icon's visible edge sits inside its box, so a standalone action reduces only the icon side by a bounded share of the icon size. Shared columns such as menus and tables keep their token padding. `),Yr(),vr(90,`div`,19)(91,`div`,20),hd(92,`bx-icon`,21),vr(93,`span`),gA(94,`Save changes`),Yr()(),vr(95,`div`,22),hd(96,`bx-icon`,21),vr(97,`span`),gA(98,`Save changes`),Yr()()(),vr(99,`div`,6)(100,`label`,7)(101,`span`),gA(102,`Icon size `),vr(103,`span`,8),gA(104),Yr()(),vr(105,`input`,23),ko(`input`,function(o){return i.setIconSize(o)}),Yr()(),vr(106,`label`,7)(107,`span`),gA(108,`Correction coefficient `),vr(109,`span`,8),gA(110),Yr()(),vr(111,`input`,24),ko(`input`,function(o){return i.setCoefficient(o)}),Yr()()(),vr(112,`dl`)(113,`div`)(114,`dt`),gA(115,`Icon-side padding`),Yr(),vr(116,`dd`),gA(117),Yr()(),vr(118,`div`)(119,`dt`),gA(120,`Text-side padding`),Yr(),vr(121,`dd`),gA(122,`16 px`),Yr()(),vr(123,`div`)(124,`dt`),gA(125,`Correction (clamped at 3 px)`),Yr(),vr(126,`dd`),gA(127),Yr()()(),vr(128,`bx-stack`,25)(129,`bx-button`,26),ko(`click`,function(){return i.toggleOptical()}),gA(130,`Optical padding`),Yr(),vr(131,`bx-button`,26),ko(`click`,function(){return i.toggleDiagnostics()}),gA(132,`Diagnostics`),Yr()()()(),vr(133,`bx-card`,27)(134,`bx-stack`,0)(135,`p`),gA(136,` Content near a pill's ends must clear the curved boundary. The geometric minimum is the curvature inset at the content envelope's own height, not half the container. `),Yr(),vr(137,`div`,28)(138,`div`,29),hd(139,`span`,30),Yr()(),vr(140,`div`,6)(141,`label`,7)(142,`span`),gA(143,`Container height `),vr(144,`span`,8),gA(145),Yr()(),vr(146,`input`,31),ko(`input`,function(o){return i.setContainerHeight(o)}),Yr()(),vr(147,`label`,7)(148,`span`),gA(149,`Content height `),vr(150,`span`,8),gA(151),Yr()(),vr(152,`input`,32),ko(`input`,function(o){return i.setContentHeight(o)}),Yr()(),vr(153,`label`,7)(154,`span`),gA(155,`Additional clearance `),vr(156,`span`,8),gA(157),Yr()(),vr(158,`input`,33),ko(`input`,function(o){return i.setClearance(o)}),Yr()()(),vr(159,`dl`)(160,`div`)(161,`dt`),gA(162,`Curvature inset`),Yr(),vr(163,`dd`),gA(164),Yr()(),vr(165,`div`)(166,`dt`),gA(167,`Minimum inline inset`),Yr(),vr(168,`dd`),gA(169),Yr()()()()(),vr(170,`bx-card`,34)(171,`dl`)(172,`div`)(173,`dt`)(174,`code`),gA(175,`--bx-geometry-control-md`),Yr()(),vr(176,`dd`),gA(177,`2.5rem`),Yr()(),vr(178,`div`)(179,`dt`)(180,`code`),gA(181,`--bx-geometry-icon-md`),Yr()(),vr(182,`dd`),gA(183,`1.25rem`),Yr()(),vr(184,`div`)(185,`dt`)(186,`code`),gA(187,`--bx-geometry-optical-coefficient`),Yr()(),vr(188,`dd`),gA(189,`0.15`),Yr()(),vr(190,`div`)(191,`dt`)(192,`code`),gA(193,`--bx-geometry-optical-max`),Yr()(),vr(194,`dd`),gA(195,`3px`),Yr()(),vr(196,`div`)(197,`dt`)(198,`code`),gA(199,`--bx-corner-smoothing`),Yr()(),vr(200,`dd`),gA(201,`per surface, defaults to the shared smoothing tokens`),Yr()()()(),hd(202,`bx-alert`,35),Yr()),u&2&&(wr(`gap`,5),cd(2),wr(`gap`,4),cd(4),sA(i.shapeStyle()),io(`is-diagnostic`,i.diagnostics()),cd(3),sA(i.compensatedStyle()),cd(8),Cb(``,i.radius(),` px`),cd(),wr(`value`,i.radius()),cd(5),bk(i.smoothing().toFixed(2)),cd(),wr(`value`,i.smoothing()),cd(6),bk(i.exponent().toFixed(3)),cd(5),Cb(``,i.compensation().toFixed(3),`×`),cd(5),hk(``,i.circleDepth().toFixed(2),` px / `,i.smoothedDepth().toFixed(2),` px`),cd(5),Cb(``,(i.radius()*i.compensation()).toFixed(2),` px`),cd(2),wr(`gap`,4),cd(3),Ma(`--%NS%bx-demo-radius`,i.radius(),`px`)(`--%NS%bx-demo-inset`,i.inset(),`px`)(`--%NS%bx-demo-border`,i.borderWidth(),`px`),cd(4),Cb(`Concentric · `,i.innerRadius(),` px`),cd(2),Ma(`border-radius`,i.equalRadius(),`px`),cd(2),Cb(`Equal radius · `,i.equalRadius(),` px`),cd(6),Cb(``,i.radius(),` px`),cd(),wr(`value`,i.radius()),cd(5),Cb(``,i.inset(),` px`),cd(),wr(`value`,i.inset()),cd(5),Cb(``,i.borderWidth(),` px`),cd(),wr(`value`,i.borderWidth()),cd(2),Cb(` Padding and border add up to a `,i.totalInset(),` px inset. `),cd(2),hk(`concentric-radius(`,i.radius(),`px, `,i.totalInset(),`px)`),cd(3),Cb(``,i.innerRadius(),` px`),cd(3),wr(`gap`,4),cd(4),io(`is-diagnostic`,i.diagnostics()),cd(),wr(`size`,i.iconSize()),cd(3),Ma(`--%NS%bx-optical-icon-padding`,i.iconPadding(),`px`),io(`is-diagnostic`,i.diagnostics()),cd(),wr(`size`,i.iconSize()),cd(8),Cb(``,i.iconSize(),` px`),cd(),wr(`value`,i.iconSize()),cd(5),bk(i.coefficient().toFixed(2)),cd(),wr(`value`,i.coefficient()*100),kr(`aria-valuetext`,i.coefficient().toFixed(2)),cd(6),Cb(``,i.iconPadding().toFixed(2),` px`),cd(10),Cb(``,i.iconCorrection().toFixed(2),` px`),cd(),wr(`wrap`,!0)(`gap`,2),cd(),kr(`aria-pressed`,i.optical()),cd(2),kr(`aria-pressed`,i.diagnostics()),cd(3),wr(`gap`,4),cd(4),sA(i.capsuleStyle()),cd(),Ma(`block-size`,i.contentHeight(),`px`),cd(6),Cb(``,i.containerHeight(),` px`),cd(),wr(`value`,i.containerHeight()),cd(5),Cb(``,i.contentHeight(),` px`),cd(),wr(`value`,i.contentHeight()),cd(5),Cb(``,i.clearance(),` px`),cd(),wr(`value`,i.clearance()),cd(6),Cb(``,i.curvatureInset().toFixed(2),` px`),cd(5),Cb(``,i.capsuleInset().toFixed(2),` px`))},dependencies:[Gs,_e,Zs,nD,yi,nl],styles:[`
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