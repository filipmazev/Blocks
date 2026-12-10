import{o as Me}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{R as el,_ as Qs,ut as sl}from"./chunk-CKcB48DR.js";import{$n as Xl,Aa as q,At as LK,Bi as jr,O as Dw,Oa as pr,Qt as Oo,Tt as Kl,Vr as cr,bi as he,dr as Ym,fa as nk,jr as b,kn as Ul,ln as Ql,tn as Pr,ui as fo,vn as T1,yr as Zm}from"./chunk-BaxAIo72.js";var g=`blocks-indexed-db-demo`;var l=`records`;var O=(a,e)=>e.id;function k(a,e){if(a&1&&(cr(0,`p`,6),T1(1),jr()),a&2){let n=Pr();Ul(),nk(n.status())}}function R(a,e){if(a&1&&Ql(0,`bx-alert`,7),a&2){let n=Pr();pr(`message`,n.error())}}function T(a,e){if(a&1&&(cr(0,`li`)(1,`code`),T1(2),jr(),cr(3,`span`),T1(4),jr()()),a&2){let n=e.$implicit;Ul(2),nk(n.id),Ul(2),nk(n.label)}}function A(a,e){if(a&1&&(cr(0,`ul`,9),Ym(1,T,5,2,`li`,null,O),jr()),a&2){let n=Pr();Ul(),Zm(n.records())}}function z(a,e){a&1&&(cr(0,`p`),T1(1,`No records yet. Add one above.`),jr())}var E=class a{destroyRef=b(he);indexedDbService=b(Dw);supported=this.indexedDbService.supported;loading=q(!1);ready=q(!1);records=q([]);status=q(``);error=q(``);database=null;counter=0;constructor(){this.destroyRef.onDestroy(()=>this.indexedDbService.close(g)),this.initialize()}async addRecord(){await this.run(async()=>{let e={id:LK(),label:`Record ${++this.counter}`,createdAt:Date.now()};await this.indexedDbService.put(this.requireDatabase(),l,e),await this.reload(),this.status.set(`Added "${e.label}".`)})}async countRecords(){await this.run(async()=>{let e=await this.indexedDbService.count(this.requireDatabase(),l);this.status.set(`${e} record${e===1?``:`s`} stored.`)})}async clearRecords(){await this.run(async()=>{await this.indexedDbService.clear(this.requireDatabase(),l),this.records.set([]),this.status.set(`Cleared every record.`)})}async initialize(){if(!this.supported){this.error.set(`IndexedDB is unavailable in this browsing context.`);return}await this.run(async()=>{let e=await this.indexedDbService.open(g,1,[{name:l,keyPath:`id`}]);if(this.destroyRef.destroyed){this.indexedDbService.close(g);return}this.database=e,await this.reload(),this.ready.set(!0),this.counter=this.records().length,this.status.set(`Demo database ready. Records persist across refresh.`)})}requireDatabase(){if(!this.database)throw new Error(`The demo database is not open yet.`);return this.database}async reload(){let e=await this.indexedDbService.getAll(this.requireDatabase(),l);this.records.set(e.sort((n,t)=>t.createdAt-n.createdAt))}async run(e){if(!this.loading()){this.loading.set(!0);try{this.error.set(``),await e()}catch(n){this.error.set(n instanceof Error&&n.message?n.message:`The storage operation failed.`)}finally{this.loading.set(!1)}}}static ɵfac=function(n){return new(n||a)};static ɵcmp=Oo({type:a,selectors:[[`app-indexed-db`]],decls:23,vars:11,consts:[[3,`gap`],[`title`,`Typed IndexedDB repository`],[`aria-live`,`polite`],[`direction`,`horizontal`,3,`wrap`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`role`,`status`,1,`status`],[`title`,`Storage error`,3,`message`],[`title`,`Stored records`],[1,`records`]],template:function(n,t){n&1&&(cr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),T1(4,` IndexedDbService wraps `),cr(5,`code`),T1(6,`open`),jr(),T1(7,`, requests and transactions in promises, owns one connection per database name, and rejects on unavailable, blocked, quota or failed storage. `),jr(),cr(8,`output`,2),T1(9),jr(),cr(10,`bx-stack`,3)(11,`button`,4),fo(`click`,function(){return t.addRecord()}),T1(12,`Add a record`),jr(),cr(13,`button`,4),fo(`click`,function(){return t.countRecords()}),T1(14,`Count records`),jr(),cr(15,`button`,5),fo(`click`,function(){return t.clearRecords()}),T1(16,` Clear records `),jr()(),Kl(17,k,2,1,`p`,6),Kl(18,R,1,1,`bx-alert`,7),jr()(),cr(19,`bx-card`,8)(20,`bx-stack`,0),Kl(21,A,3,0,`ul`,9)(22,z,2,0,`p`),jr()()()),n&2&&(pr(`gap`,5),Ul(2),pr(`gap`,4),Ul(7),nk(t.supported?`IndexedDB is available.`:`IndexedDB is unavailable in this browser.`),Ul(),pr(`wrap`,!0),Ul(),pr(`disabled`,!t.supported||!t.ready()||t.loading()),Ul(2),pr(`disabled`,!t.supported||!t.ready()||t.loading()),Ul(2),pr(`disabled`,!t.supported||!t.ready()||t.loading()),Ul(2),Xl(t.status()?17:-1),Ul(),Xl(t.error()?18:-1),Ul(2),pr(`gap`,3),Ul(),Xl(t.records().length?21:22))},dependencies:[Qs,Me,el,sl],styles:[`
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
}`]})};export{E as IndexedDb};