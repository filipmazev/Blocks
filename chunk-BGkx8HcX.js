import{t as e}from"./chunk-DS2-hL1-.js";import{d as Sr,o as Me,r as Ii}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{R as el,_ as Qs,i as Gi,ut as sl}from"./chunk-CKcB48DR.js";import{Aa as q,At as LK,Bi as jr,Io as yd,J as Gy,Li as ja,Oa as pr,Qt as Oo,Vr as cr,_o as uo,ao as tb,bi as he,bn as Td,ei as eb,jr as b,kn as Ul,ln as Ql,lt as J1,mn as SK,qt as OK,tn as Pr,tr as Xq,u as Ad,ui as fo,vn as T1,vo as ur,vr as Zl,w as Cw,xn as Th}from"./chunk-BaxAIo72.js";var V=[`overlayTemplate`];function Y(d,l){if(d&1&&(cr(0,`bx-card`,12)(1,`div`,13)(2,`bx-stack`,1)(3,`strong`),T1(4,`Positioned with Core utilities`),jr(),cr(5,`p`),T1(6),jr()()()()),d&2){let e=Pr();Ul(),pr(`id`,e.overlayId),Ul(),pr(`gap`,3),Ul(4),tb(`This surface follows its origin and inherits the active Blocks theme. Preferred placement: `,e.placement(),`.`)}}var Q=class d{bxOverlayPositionService=b(Cw);destroyRef=b(he);overlay=b(Td);viewContainerRef=b(uo);windowDimensionsService=b(Ad);overlayTemplate=Xq(`overlayTemplate`);placements=e;overlayId=`utilities-overlay-`+LK();overlayOpen=q(!1);useTopLayer=q(!1);placement=q(`bottom`);overlayRef;disconnectOrigin;disconnectTheme;constructor(){this.destroyRef.onDestroy(()=>this.closeOverlay())}setPlacement(l){this.closeOverlay(),this.placement.set(l??`bottom`)}setTopLayer(l){this.closeOverlay(),this.useTopLayer.set(l)}toggleOverlay(l){if(this.overlayOpen()){this.closeOverlay();return}let e=l.currentTarget,n=this.overlayTemplate();if(!(e instanceof HTMLElement)||!n||!this.windowDimensionsService.isBrowser||!Th(e))return;let r=this.overlay.create({usePopover:this.useTopLayer(),positionStrategy:this.bxOverlayPositionService.getElementStrategy(e,this.placement()),scrollStrategy:this.overlay.scrollStrategies.noop()});this.overlayRef=r,this.overlayOpen.set(!0),e.focus({preventScroll:!0}),r.attach(new ja(n,this.viewContainerRef)).detectChanges(),this.disconnectTheme=OK(e,r.overlayElement),this.disconnectOrigin=SK(r,e,{onOriginHidden:()=>this.closeOverlay()}),r.outsidePointerEvents().pipe(yd(this.destroyRef)).subscribe(m=>{m.target instanceof Node&&e.contains(m.target)||this.closeOverlay()}),r.keydownEvents().pipe(yd(this.destroyRef)).subscribe(m=>{m.key===`Escape`&&(m.preventDefault(),this.closeOverlay())})}closeOverlay(){this.disconnectOrigin?.(),this.disconnectTheme?.(),this.overlayRef?.dispose(),this.disconnectOrigin=void 0,this.disconnectTheme=void 0,this.overlayRef=void 0,this.overlayOpen.set(!1)}static ɵfac=function(e){return new(e||d)};static ɵcmp=Oo({type:d,selectors:[[`app-overlay-positioning`]],viewQuery:function(e,n){e&1&&Gy(n.overlayTemplate,V,5),e&2&&eb()},decls:24,vars:10,consts:[[`overlayTemplate`,``],[3,`gap`],[`title`,`Connected overlay`],[`label`,`Use top layer`,3,`checkedChange`,`checked`],[1,`overlay-position-controls`],[`label`,`Preferred placement`,`subscriptSizing`,`dynamic`,3,`valueChange`,`options`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`blur`],[`title`,`Shared positioning and theme inheritance`,`message`,`The preview uses the public Core positioning, origin tracking, and theme helpers. Change the playground appearance while it is open to see theme inheritance.`],[`direction`,`horizontal`,3,`wrap`,`gap`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/popover`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/dropdown`],[`bx-button`,``,`variant`,`text`,`routerLink`,`/components/tooltip-directive`],[1,`utility-overlay`],[`role`,`tooltip`,1,`utility-overlay-content`,3,`id`]],template:function(e,n){e&1&&(cr(0,`bx-stack`,1)(1,`bx-card`,2)(2,`bx-stack`,1)(3,`p`),T1(4,`Choose a preferred side, open the preview, then scroll or resize. The position strategy falls back when space is limited.`),jr(),cr(5,`bx-checkbox`,3),fo(`checkedChange`,function(c){return n.setTopLayer(c)}),jr(),cr(6,`div`,4)(7,`bx-select`,5),fo(`valueChange`,function(c){return n.setPlacement(c)}),jr(),cr(8,`button`,6),fo(`click`,function(c){return n.toggleOverlay(c)})(`blur`,function(){return n.closeOverlay()}),T1(9),jr()(),cr(10,`p`),T1(11,`Focus stays on the trigger. Escape, moving focus away, an outside click, or scrolling the origin out of view closes the preview.`),jr(),cr(12,`p`),T1(13,`Top-layer previews use measured positioning to follow scrolling. Ordinary previews use native CSS anchors where supported.`),jr()()(),Ql(14,`bx-alert`,7),cr(15,`bx-stack`,8)(16,`a`,9),T1(17,`Popover`),jr(),cr(18,`a`,10),T1(19,`Dropdown`),jr(),cr(20,`a`,11),T1(21,`Tooltip`),jr()()(),Zl(22,Y,7,3,`ng-template`,null,0,J1)),e&2&&(pr(`gap`,5),Ul(2),pr(`gap`,4),Ul(3),pr(`checked`,n.useTopLayer()),Ul(2),pr(`options`,n.placements)(`value`,n.placement()),Ul(),ur(`aria-expanded`,n.overlayOpen())(`aria-describedby`,n.overlayOpen()?n.overlayId:null),Ul(),tb(` `,n.overlayOpen()?`Hide position preview`:`Show position preview`,` `),Ul(6),pr(`wrap`,!0)(`gap`,2))},dependencies:[Qs,Me,el,Sr,Gi,Ii,sl],styles:[`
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