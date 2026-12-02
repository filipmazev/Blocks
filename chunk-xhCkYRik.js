import{t as e}from"./chunk-DS2-hL1-.js";import{R as tr,V as vi,g as _e}from"./chunk-Xs0YH_Si.js";import{D as Ws,U as el,d as Gs,t as $i}from"./chunk-CVrnVlZ5.js";import{$ as Fz,$n as Ud,Co as vr,D as Cb,En as Qh,H as Eb,Ki as jw,Ko as zA,Lr as aZ,Pt as Ko,Ro as yA,Sr as XK,Yi as ko,a as $d,b as Br,da as nZ,ea as ld,et as G,fa as nd,fn as Od,ga as ok,ki as hr,ko as wo,kr as Zo,qo as za,wa as pd,wi as he,xo as vo,zr as b}from"./chunk-DMbKGKSa.js";var V=[`overlayTemplate`];function Y(d,l){if(d&1&&(vo(0,`bx-card`,12)(1,`div`,13)(2,`bx-stack`,1)(3,`strong`),yA(4,`Positioned with Core utilities`),Ko(),vo(5,`p`),yA(6),Ko()()()()),d&2){let e=Zo();nd(),wo(`id`,e.overlayId),nd(),wo(`gap`,3),nd(4),Cb(`This surface follows its origin and inherits the active Blocks theme. Preferred placement: `,e.placement(),`.`)}}var Q=class d{bxOverlayPositionService=b(jw);destroyRef=b(he);overlay=b(Ud);viewContainerRef=b(hr);windowDimensionsService=b($d);overlayTemplate=Fz(`overlayTemplate`);placements=e;overlayId=`utilities-overlay-`+aZ();overlayOpen=G(!1);useTopLayer=G(!1);placement=G(`bottom`);overlayRef;disconnectOrigin;disconnectTheme;constructor(){this.destroyRef.onDestroy(()=>this.closeOverlay())}setPlacement(l){this.closeOverlay(),this.placement.set(l??`bottom`)}setTopLayer(l){this.closeOverlay(),this.useTopLayer.set(l)}toggleOverlay(l){if(this.overlayOpen()){this.closeOverlay();return}let e=l.currentTarget,n=this.overlayTemplate();if(!(e instanceof HTMLElement)||!n||!this.windowDimensionsService.isBrowser||!Qh(e))return;let r=this.overlay.create({usePopover:this.useTopLayer(),positionStrategy:this.bxOverlayPositionService.getElementStrategy(e,this.placement()),scrollStrategy:this.overlay.scrollStrategies.noop()});this.overlayRef=r,this.overlayOpen.set(!0),e.focus({preventScroll:!0}),r.attach(new za(n,this.viewContainerRef)).detectChanges(),this.disconnectTheme=nZ(e,r.overlayElement),this.disconnectOrigin=XK(r,e,{onOriginHidden:()=>this.closeOverlay()}),r.outsidePointerEvents().pipe(Od(this.destroyRef)).subscribe(m=>{m.target instanceof Node&&e.contains(m.target)||this.closeOverlay()}),r.keydownEvents().pipe(Od(this.destroyRef)).subscribe(m=>{m.key===`Escape`&&(m.preventDefault(),this.closeOverlay())})}closeOverlay(){this.disconnectOrigin?.(),this.disconnectTheme?.(),this.overlayRef?.dispose(),this.disconnectOrigin=void 0,this.disconnectTheme=void 0,this.overlayRef=void 0,this.overlayOpen.set(!1)}static ɵfac=function(e){return new(e||d)};static ɵcmp=Br({type:d,selectors:[[`app-overlay-positioning`]],viewQuery:function(e,n){e&1&&ok(n.overlayTemplate,V,5),e&2&&Eb()},decls:24,vars:10,consts:[[`overlayTemplate`,``],[3,`gap`],[`title`,`Connected overlay`],[`label`,`Use top layer`,3,`checkedChange`,`checked`],[1,`overlay-position-controls`],[`label`,`Preferred placement`,`subscriptSizing`,`dynamic`,3,`valueChange`,`options`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`blur`],[`title`,`Shared positioning and theme inheritance`,`message`,`The preview uses the public Core positioning, origin tracking, and theme helpers. Change the playground appearance while it is open to see theme inheritance.`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/popover`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/dropdown`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/tooltip-directive`],[1,`utility-overlay`],[`role`,`tooltip`,1,`utility-overlay-content`,3,`id`]],template:function(e,n){e&1&&(vo(0,`bx-stack`,1)(1,`bx-card`,2)(2,`bx-stack`,1)(3,`p`),yA(4,`Choose a preferred side, open the preview, then scroll or resize. The position strategy falls back when space is limited.`),Ko(),vo(5,`bx-checkbox`,3),vr(`checkedChange`,function(c){return n.setTopLayer(c)}),Ko(),vo(6,`div`,4)(7,`bx-select`,5),vr(`valueChange`,function(c){return n.setPlacement(c)}),Ko(),vo(8,`button`,6),vr(`click`,function(c){return n.toggleOverlay(c)})(`blur`,function(){return n.closeOverlay()}),yA(9),Ko()(),vo(10,`p`),yA(11,`Focus stays on the trigger. Escape, moving focus away, an outside click, or scrolling the origin out of view closes the preview.`),Ko(),vo(12,`p`),yA(13,`Top-layer previews use measured positioning to follow scrolling. Ordinary previews use native CSS anchors where supported.`),Ko()()(),pd(14,`bx-alert`,7),vo(15,`bx-stack`,8)(16,`a`,9),yA(17,`Popover`),Ko(),vo(18,`a`,10),yA(19,`Dropdown`),Ko(),vo(20,`a`,11),yA(21,`Tooltip`),Ko()()(),ld(22,Y,7,3,`ng-template`,null,0,zA)),e&2&&(wo(`gap`,5),nd(2),wo(`gap`,4),nd(3),wo(`checked`,n.useTopLayer()),nd(2),wo(`options`,n.placements)(`value`,n.placement()),nd(),ko(`aria-expanded`,n.overlayOpen())(`aria-describedby`,n.overlayOpen()?n.overlayId:null),nd(),Cb(` `,n.overlayOpen()?`Hide position preview`:`Show position preview`,` `),nd(6),wo(`wrap`,!0)(`gap`,2))},dependencies:[Ws,_e,Gs,tr,$i,vi,el],styles:[`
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
}`]})};export{Q as OverlayPositioning};