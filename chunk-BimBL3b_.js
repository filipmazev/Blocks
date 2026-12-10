import{G as un,_ as bs,o as Me,q as xs,r as Ii}from"./chunk-0O52cVfW.js";import"./chunk-CBks36Dn.js";import{ut as sl}from"./chunk-CKcB48DR.js";import{Aa as q$1,Ao as xX,Bi as jr,C as Cu,Di as iX,Er as aX,Ja as sX,Kr as dX,Lr as cX,Oa as pr,Qn as XT,Qt as Oo,St as KN,Vr as cr,Xi as lX,Z as Hh,ao as tb,dn as RC,dr as Ym,ea as lk,fa as nk,fo as uX,ia as mX,ja as q1,jr as b,kn as Ul,kt as L1,la as nQ,li as fX,ln as Ql,qr as dk,ui as fo,vi as hC,vn as T1,vo as ur,wa as pX,wn as U,xr as Zt,yr as Zm}from"./chunk-BaxAIo72.js";var q=[{value:`en-US`,label:`United States`},{value:`en-GB`,label:`United Kingdom`},{value:`de-DE`,label:`Germany`},{value:`ja-JP`,label:`Japan`},{value:`ko-KR`,label:`South Korea`},{value:`ar-EG`,label:`Egypt`},{value:`fi-FI`,label:`Finland`}];var Q=[{value:`UTC`,label:`UTC`},{value:`Europe/Skopje`,label:`Europe/Skopje`},{value:`Europe/Berlin`,label:`Europe/Berlin`},{value:`America/New_York`,label:`America/New_York`},{value:`Asia/Tokyo`,label:`Asia/Tokyo`}];var X=()=>[];function ne(b,t){if(b&1&&(cr(0,`li`),T1(1),jr()),b&2){let s=t.$implicit;Ul(),nk(s)}}var ee=class b$1{bxDateTimeConfigService=b(RC);localeOptions=q;zoneOptions=Q;sampleInstant=/* @__PURE__ */ new Date(`2026-11-23T23:30:45.123Z`);sharedSettings=U(()=>this.bxDateTimeConfigService.resolve());instantDisplay=U(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant));explicitDisplay=U(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant,{locale:`en-US`,timeZone:`America/New_York`}));sampleDate=q$1(`2026-11-23`);sampleTime=q$1(`14:30`);nameForm=q$1(`short`);displayCycle=q$1(24);displayPrecision=q$1(`second`);date=q$1(`2026-11-23`);time=q$1(`14:30`);zone=q$1(`Europe/Berlin`);natural=q$1(`next friday at 3 pm`);dotNetInput=q$1(`2026-11-23T14:30:00+01:00`);unixInput=q$1(`1763904600`);displayConvention=U(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=hC(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=U(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=U(()=>{let t=Cu(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=Hh(t,this.zone()),e=nQ(`week`,this.date(),1),o=dX(t,this.zone())??`invalid`,a=pX(o),te=KN(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${cX(t)}`,`.NET UTC round-trip: ${lX(t)}`,`.NET parsed kind: ${a?.kind??te?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${uX(t)}`,`Unix seconds: ${sX(t)}; milliseconds: ${aX(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=U(()=>{let t=pX(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=U(()=>{try{return iX(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=U(()=>{let t=xX(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=U(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${fX(t,s)} min \xB7 elapsed ${mX(t,s,`Europe/Berlin`)} min.`});setLocale(t){t&&this.bxDateTimeConfigService.configure({locale:t})}setZone(t){t&&this.bxDateTimeConfigService.configure({timeZone:t})}static ɵfac=function(s){return new(s||b$1)};static ɵcmp=Oo({type:b$1,selectors:[[`app-date-time-utility`]],features:[Zt([RC])],decls:79,vars:35,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Regional conventions`,3,`valueChange`,`options`,`value`],[`label`,`Shared time zone`,3,`valueChange`,`options`,`value`],[`role`,`status`,1,`utility-result`],[1,`utility-result`],[`label`,`Shared date`,3,`valueChange`,`presets`,`value`],[`label`,`Shared time`,`nowLabel`,`Now`,3,`valueChange`,`showTimeZone`,`value`],[`label`,`Shared month`,`mode`,`month`,`value`,`2026-11-01`,3,`presets`],[`label`,`US time override`,`locale`,`en-US`,`timeZone`,`America/New_York`,`value`,`14:30`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(cr(0,`bx-stack`,0)(1,`h2`),T1(2,`Shared regional and time-zone settings`),jr(),cr(3,`p`),T1(4,`Change the region and time zone independently. Every display and picker below inherits these settings unless it has an explicit override.`),jr(),cr(5,`div`,1)(6,`bx-select`,2),fo(`valueChange`,function(a){return e.setLocale(a)}),jr(),cr(7,`bx-select`,3),fo(`valueChange`,function(a){return e.setZone(a)}),jr()(),cr(8,`p`),T1(9,` One instant: `),cr(10,`time`),T1(11),jr()(),cr(12,`p`,4),T1(13),jr(),cr(14,`p`,5),T1(15),jr(),cr(16,`div`,1)(17,`bx-date-picker`,6),dk(`valueChange`,function(a){return L1(e.sampleDate,a)||(e.sampleDate=a),a}),jr(),cr(18,`bx-time-picker`,7),dk(`valueChange`,function(a){return L1(e.sampleTime,a)||(e.sampleTime=a),a}),jr(),Ql(19,`bx-date-picker`,8)(20,`bx-time-picker`,9),jr(),cr(21,`p`),T1(22,`Date-only and time-only model values stay unchanged when the zone changes. The instant display converts to the selected zone.`),jr(),cr(23,`h2`),T1(24,`Date and time conversion helpers`),jr(),cr(25,`p`),T1(26,` These standalone helpers use explicit arguments. Date-only values stay canonical civil dates; offset and zoned values resolve through the supplied zone, and legacy values are parsed explicitly rather than guessed. `),jr(),cr(27,`div`,1)(28,`bx-input-field`,10),dk(`valueChange`,function(a){return L1(e.date,a)||(e.date=a),a}),jr(),cr(29,`bx-input-field`,11),dk(`valueChange`,function(a){return L1(e.time,a)||(e.time=a),a}),jr(),cr(30,`bx-input-field`,12),dk(`valueChange`,function(a){return L1(e.zone,a)||(e.zone=a),a}),jr()(),cr(31,`ul`,13),Ym(32,ne,2,1,`li`,null,XT),jr(),cr(34,`h3`),T1(35,`Resolved time display`),jr(),cr(36,`div`,1)(37,`button`,14),fo(`click`,function(){return e.displayCycle.set(12)}),T1(38,`12-hour`),jr(),cr(39,`button`,14),fo(`click`,function(){return e.displayCycle.set(24)}),T1(40,`24-hour`),jr(),cr(41,`button`,14),fo(`click`,function(){return e.displayPrecision.set(`second`)}),T1(42,` Seconds `),jr(),cr(43,`button`,14),fo(`click`,function(){return e.displayPrecision.set(`millisecond`)}),T1(44,` Milliseconds `),jr()(),cr(45,`p`,4),T1(46),jr(),cr(47,`h3`),T1(48,`Localized calendar name lengths`),jr(),cr(49,`div`,1)(50,`button`,14),fo(`click`,function(){return e.nameForm.set(`narrow`)}),T1(51,`Narrow initials`),jr(),cr(52,`button`,14),fo(`click`,function(){return e.nameForm.set(`short`)}),T1(53,`Short names`),jr(),cr(54,`button`,14),fo(`click`,function(){return e.nameForm.set(`long`)}),T1(55,`Full names`),jr()(),cr(56,`p`,4),T1(57),jr(),cr(58,`h3`),T1(59,`Parse .NET, ISO and Microsoft JSON values`),jr(),cr(60,`bx-input-field`,15),dk(`valueChange`,function(a){return L1(e.dotNetInput,a)||(e.dotNetInput=a),a}),jr(),cr(61,`p`,5),T1(62),jr(),cr(63,`h3`),T1(64,`Parse Unix seconds`),jr(),cr(65,`bx-input-field`,16),dk(`valueChange`,function(a){return L1(e.unixInput,a)||(e.unixInput=a),a}),jr(),cr(66,`p`,5),T1(67),jr(),cr(68,`h3`),T1(69,`Natural-language parsing`),jr(),cr(70,`bx-input-field`,17),dk(`valueChange`,function(a){return L1(e.natural,a)||(e.natural=a),a}),jr(),cr(71,`p`,5),T1(72),jr(),cr(73,`h3`),T1(74,`Wall-clock versus elapsed duration`),jr(),cr(75,`p`,5),T1(76),jr(),cr(77,`button`,18),fo(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),T1(78,`Reset sample`),jr()()),s&2&&(pr(`gap`,4),Ul(6),pr(`options`,e.localeOptions)(`value`,e.sharedSettings().locale),Ul(),pr(`options`,e.zoneOptions)(`value`,e.sharedSettings().timeZone),Ul(3),ur(`datetime`,e.sampleInstant.toISOString()),Ul(),nk(e.sampleInstant.toISOString()),Ul(2),tb(`Shared display: `,e.instantDisplay()),Ul(2),tb(`US / New York override: `,e.explicitDisplay()),Ul(2),pr(`presets`,q1(33,X)),lk(`value`,e.sampleDate),Ul(),pr(`showTimeZone`,!0),lk(`value`,e.sampleTime),Ul(),pr(`presets`,q1(34,X)),Ul(9),lk(`value`,e.date),Ul(),lk(`value`,e.time),Ul(),lk(`value`,e.zone),Ul(2),Zm(e.conversions()),Ul(5),pr(`variant`,e.displayCycle()===12?`filled`:`tonal`),Ul(2),pr(`variant`,e.displayCycle()===24?`filled`:`tonal`),Ul(2),pr(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),Ul(2),pr(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),Ul(3),nk(e.displayConvention()),Ul(4),pr(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),Ul(2),pr(`variant`,e.nameForm()===`short`?`filled`:`tonal`),Ul(2),pr(`variant`,e.nameForm()===`long`?`filled`:`tonal`),Ul(3),nk(e.calendarNames()),Ul(3),lk(`value`,e.dotNetInput),Ul(2),nk(e.dotNetResult()),Ul(3),lk(`value`,e.unixInput),Ul(2),nk(e.unixResult()),Ul(3),lk(`value`,e.natural),Ul(2),nk(e.naturalResult()),Ul(4),nk(e.duration()))},dependencies:[Me,bs,un,Ii,sl,xs],styles:[`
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
.utility-form[_ngcontent-%COMP%] {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
}
.utility-result[_ngcontent-%COMP%], 
.utility-results[_ngcontent-%COMP%], 
time[_ngcontent-%COMP%] {
  overflow-wrap: anywhere;
}`]})};export{ee as DateTimeUtility};