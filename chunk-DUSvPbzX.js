import{o as Me}from"./chunk-gHPaGVRc.js";import"./chunk-oENCvbHP.js";import{L as el,_ as Qs,ct as sl}from"./chunk-DA6C_2zG.js";import{Ar as b,B as G,C as Br,Ci as he,N as Dw,Na as pr,Nr as bo,R as Fr,Tt as LK,Yn as Xl,Yt as Po,bt as Km,dt as Jl,fa as nk,hn as T1,hr as Zm,o as $l,rn as Ql,wi as hr}from"./chunk-Cgwd0_gM.js";var g=`blocks-indexed-db-demo`;var l=`records`;var O=(a,e)=>e.id;function k(a,e){if(a&1&&(pr(0,`p`,6),T1(1),Fr()),a&2){let n=Br();$l(),nk(n.status())}}function R(a,e){if(a&1&&Jl(0,`bx-alert`,7),a&2){let n=Br();hr(`message`,n.error())}}function T(a,e){if(a&1&&(pr(0,`li`)(1,`code`),T1(2),Fr(),pr(3,`span`),T1(4),Fr()()),a&2){let n=e.$implicit;$l(2),nk(n.id),$l(2),nk(n.label)}}function A(a,e){if(a&1&&(pr(0,`ul`,9),Zm(1,T,5,2,`li`,null,O),Fr()),a&2){let n=Br();$l(),Km(n.records())}}function z(a,e){a&1&&(pr(0,`p`),T1(1,`No records yet. Add one above.`),Fr())}var E=class a{destroyRef=b(he);indexedDbService=b(Dw);supported=this.indexedDbService.supported;loading=G(!1);ready=G(!1);records=G([]);status=G(``);error=G(``);database=null;counter=0;constructor(){this.destroyRef.onDestroy(()=>this.indexedDbService.close(g)),this.initialize()}async addRecord(){await this.run(async()=>{let e={id:LK(),label:`Record ${++this.counter}`,createdAt:Date.now()};await this.indexedDbService.put(this.requireDatabase(),l,e),await this.reload(),this.status.set(`Added "${e.label}".`)})}async countRecords(){await this.run(async()=>{let e=await this.indexedDbService.count(this.requireDatabase(),l);this.status.set(`${e} record${e===1?``:`s`} stored.`)})}async clearRecords(){await this.run(async()=>{await this.indexedDbService.clear(this.requireDatabase(),l),this.records.set([]),this.status.set(`Cleared every record.`)})}async initialize(){if(!this.supported){this.error.set(`IndexedDB is unavailable in this browsing context.`);return}await this.run(async()=>{let e=await this.indexedDbService.open(g,1,[{name:l,keyPath:`id`}]);if(this.destroyRef.destroyed){this.indexedDbService.close(g);return}this.database=e,await this.reload(),this.ready.set(!0),this.counter=this.records().length,this.status.set(`Demo database ready. Records persist across refresh.`)})}requireDatabase(){if(!this.database)throw new Error(`The demo database is not open yet.`);return this.database}async reload(){let e=await this.indexedDbService.getAll(this.requireDatabase(),l);this.records.set(e.sort((n,t)=>t.createdAt-n.createdAt))}async run(e){if(!this.loading()){this.loading.set(!0);try{this.error.set(``),await e()}catch(n){this.error.set(n instanceof Error&&n.message?n.message:`The storage operation failed.`)}finally{this.loading.set(!1)}}}static ɵfac=function(n){return new(n||a)};static ɵcmp=Po({type:a,selectors:[[`app-indexed-db`]],decls:23,vars:11,consts:[[3,`gap`],[`title`,`Typed IndexedDB repository`],[`aria-live`,`polite`],[`direction`,`horizontal`,3,`wrap`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`,`disabled`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,`color`,`grayscale`,3,`click`,`disabled`],[`role`,`status`,1,`status`],[`title`,`Storage error`,3,`message`],[`title`,`Stored records`],[1,`records`]],template:function(n,t){n&1&&(pr(0,`bx-stack`,0)(1,`bx-card`,1)(2,`bx-stack`,0)(3,`p`),T1(4,` IndexedDbService wraps `),pr(5,`code`),T1(6,`open`),Fr(),T1(7,`, requests and transactions in promises, owns one connection per database name, and rejects on unavailable, blocked, quota or failed storage. `),Fr(),pr(8,`output`,2),T1(9),Fr(),pr(10,`bx-stack`,3)(11,`button`,4),bo(`click`,function(){return t.addRecord()}),T1(12,`Add a record`),Fr(),pr(13,`button`,4),bo(`click`,function(){return t.countRecords()}),T1(14,`Count records`),Fr(),pr(15,`button`,5),bo(`click`,function(){return t.clearRecords()}),T1(16,` Clear records `),Fr()(),Xl(17,k,2,1,`p`,6),Xl(18,R,1,1,`bx-alert`,7),Fr()(),pr(19,`bx-card`,8)(20,`bx-stack`,0),Xl(21,A,3,0,`ul`,9)(22,z,2,0,`p`),Fr()()()),n&2&&(hr(`gap`,5),$l(2),hr(`gap`,4),$l(7),nk(t.supported?`IndexedDB is available.`:`IndexedDB is unavailable in this browser.`),$l(),hr(`wrap`,!0),$l(),hr(`disabled`,!t.supported||!t.ready()||t.loading()),$l(2),hr(`disabled`,!t.supported||!t.ready()||t.loading()),$l(2),hr(`disabled`,!t.supported||!t.ready()||t.loading()),$l(2),Ql(t.status()?17:-1),$l(),Ql(t.error()?18:-1),$l(2),hr(`gap`,3),$l(),Ql(t.records().length?21:22))},dependencies:[Qs,Me,el,sl],styles:[`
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