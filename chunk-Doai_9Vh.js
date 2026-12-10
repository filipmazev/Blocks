import{G as un,_ as bs,o as Me,q as xs,r as Ii}from"./chunk-CKRennQi.js";import"./chunk-DXjDdP7X.js";import{ut as sl}from"./chunk-BNXUTiF9.js";import{Ar as cX,Bi as lX,Cn as V1,Dn as W1,Et as Lo,J as G,La as rX,Ra as rb,Uo as zC,Vr as db,Wn as Yl,Wr as dk,Ya as sX,Yr as eQ,_r as b,di as ho,dt as J1,ea as nX,fa as oX,ir as a1,jn as Wh,lo as tX,nn as Ru,nr as _C,pa as od,q as Fr,qi as mr,t as $,ta as nb,ua as oO,ui as hk,ur as aX,vt as Jt,wr as br,xo as ur,xr as bk,yi as iX,yr as bX,zr as dX}from"./chunk-DtCsjIPm.js";var q=[{value:`en-US`,label:`United States`},{value:`en-GB`,label:`United Kingdom`},{value:`de-DE`,label:`Germany`},{value:`ja-JP`,label:`Japan`},{value:`ko-KR`,label:`South Korea`},{value:`ar-EG`,label:`Egypt`},{value:`fi-FI`,label:`Finland`}];var Q=[{value:`UTC`,label:`UTC`},{value:`Europe/Skopje`,label:`Europe/Skopje`},{value:`Europe/Berlin`,label:`Europe/Berlin`},{value:`America/New_York`,label:`America/New_York`},{value:`Asia/Tokyo`,label:`Asia/Tokyo`}];var X=()=>[];function ne(b,t){if(b&1&&(ur(0,`li`),V1(1),Fr()),b&2){let s=t.$implicit;Yl(),dk(s)}}var ee=class b$1{bxDateTimeConfigService=b(zC);localeOptions=q;zoneOptions=Q;sampleInstant=/* @__PURE__ */ new Date(`2026-11-23T23:30:45.123Z`);sharedSettings=G(()=>this.bxDateTimeConfigService.resolve());instantDisplay=G(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant));explicitDisplay=G(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant,{locale:`en-US`,timeZone:`America/New_York`}));sampleDate=$(`2026-11-23`);sampleTime=$(`14:30`);nameForm=$(`short`);displayCycle=$(24);displayPrecision=$(`second`);date=$(`2026-11-23`);time=$(`14:30`);zone=$(`Europe/Berlin`);natural=$(`next friday at 3 pm`);dotNetInput=$(`2026-11-23T14:30:00+01:00`);unixInput=$(`1763904600`);displayConvention=G(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=_C(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=G(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=G(()=>{let t=Ru(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=Wh(t,this.zone()),e=eQ(`week`,this.date(),1),o=iX(t,this.zone())??`invalid`,a=cX(o),te=oO(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${nX(t)}`,`.NET UTC round-trip: ${sX(t)}`,`.NET parsed kind: ${a?.kind??te?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${aX(t)}`,`Unix seconds: ${tX(t)}; milliseconds: ${rX(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=G(()=>{let t=cX(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=G(()=>{try{return oX(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=G(()=>{let t=bX(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=G(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${lX(t,s)} min \xB7 elapsed ${dX(t,s,`Europe/Berlin`)} min.`});setLocale(t){t&&this.bxDateTimeConfigService.configure({locale:t})}setZone(t){t&&this.bxDateTimeConfigService.configure({timeZone:t})}static ɵfac=function(s){return new(s||b$1)};static ɵcmp=Lo({type:b$1,selectors:[[`app-date-time-utility`]],features:[Jt([zC])],decls:79,vars:35,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Regional conventions`,3,`valueChange`,`options`,`value`],[`label`,`Shared time zone`,3,`valueChange`,`options`,`value`],[`role`,`status`,1,`utility-result`],[1,`utility-result`],[`label`,`Shared date`,3,`valueChange`,`presets`,`value`],[`label`,`Shared time`,`nowLabel`,`Now`,3,`valueChange`,`showTimeZone`,`value`],[`label`,`Shared month`,`mode`,`month`,`value`,`2026-11-01`,3,`presets`],[`label`,`US time override`,`locale`,`en-US`,`timeZone`,`America/New_York`,`value`,`14:30`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(ur(0,`bx-stack`,0)(1,`h2`),V1(2,`Shared regional and time-zone settings`),Fr(),ur(3,`p`),V1(4,`Change the region and time zone independently. Every display and picker below inherits these settings unless it has an explicit override.`),Fr(),ur(5,`div`,1)(6,`bx-select`,2),ho(`valueChange`,function(a){return e.setLocale(a)}),Fr(),ur(7,`bx-select`,3),ho(`valueChange`,function(a){return e.setZone(a)}),Fr()(),ur(8,`p`),V1(9,` One instant: `),ur(10,`time`),V1(11),Fr()(),ur(12,`p`,4),V1(13),Fr(),ur(14,`p`,5),V1(15),Fr(),ur(16,`div`,1)(17,`bx-date-picker`,6),hk(`valueChange`,function(a){return W1(e.sampleDate,a)||(e.sampleDate=a),a}),Fr(),ur(18,`bx-time-picker`,7),hk(`valueChange`,function(a){return W1(e.sampleTime,a)||(e.sampleTime=a),a}),Fr(),od(19,`bx-date-picker`,8)(20,`bx-time-picker`,9),Fr(),ur(21,`p`),V1(22,`Date-only and time-only model values stay unchanged when the zone changes. The instant display converts to the selected zone.`),Fr(),ur(23,`h2`),V1(24,`Date and time conversion helpers`),Fr(),ur(25,`p`),V1(26,` These standalone helpers use explicit arguments. Date-only values stay canonical civil dates; offset and zoned values resolve through the supplied zone, and legacy values are parsed explicitly rather than guessed. `),Fr(),ur(27,`div`,1)(28,`bx-input-field`,10),hk(`valueChange`,function(a){return W1(e.date,a)||(e.date=a),a}),Fr(),ur(29,`bx-input-field`,11),hk(`valueChange`,function(a){return W1(e.time,a)||(e.time=a),a}),Fr(),ur(30,`bx-input-field`,12),hk(`valueChange`,function(a){return W1(e.zone,a)||(e.zone=a),a}),Fr()(),ur(31,`ul`,13),rb(32,ne,2,1,`li`,null,a1),Fr(),ur(34,`h3`),V1(35,`Resolved time display`),Fr(),ur(36,`div`,1)(37,`button`,14),ho(`click`,function(){return e.displayCycle.set(12)}),V1(38,`12-hour`),Fr(),ur(39,`button`,14),ho(`click`,function(){return e.displayCycle.set(24)}),V1(40,`24-hour`),Fr(),ur(41,`button`,14),ho(`click`,function(){return e.displayPrecision.set(`second`)}),V1(42,` Seconds `),Fr(),ur(43,`button`,14),ho(`click`,function(){return e.displayPrecision.set(`millisecond`)}),V1(44,` Milliseconds `),Fr()(),ur(45,`p`,4),V1(46),Fr(),ur(47,`h3`),V1(48,`Localized calendar name lengths`),Fr(),ur(49,`div`,1)(50,`button`,14),ho(`click`,function(){return e.nameForm.set(`narrow`)}),V1(51,`Narrow initials`),Fr(),ur(52,`button`,14),ho(`click`,function(){return e.nameForm.set(`short`)}),V1(53,`Short names`),Fr(),ur(54,`button`,14),ho(`click`,function(){return e.nameForm.set(`long`)}),V1(55,`Full names`),Fr()(),ur(56,`p`,4),V1(57),Fr(),ur(58,`h3`),V1(59,`Parse .NET, ISO and Microsoft JSON values`),Fr(),ur(60,`bx-input-field`,15),hk(`valueChange`,function(a){return W1(e.dotNetInput,a)||(e.dotNetInput=a),a}),Fr(),ur(61,`p`,5),V1(62),Fr(),ur(63,`h3`),V1(64,`Parse Unix seconds`),Fr(),ur(65,`bx-input-field`,16),hk(`valueChange`,function(a){return W1(e.unixInput,a)||(e.unixInput=a),a}),Fr(),ur(66,`p`,5),V1(67),Fr(),ur(68,`h3`),V1(69,`Natural-language parsing`),Fr(),ur(70,`bx-input-field`,17),hk(`valueChange`,function(a){return W1(e.natural,a)||(e.natural=a),a}),Fr(),ur(71,`p`,5),V1(72),Fr(),ur(73,`h3`),V1(74,`Wall-clock versus elapsed duration`),Fr(),ur(75,`p`,5),V1(76),Fr(),ur(77,`button`,18),ho(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),V1(78,`Reset sample`),Fr()()),s&2&&(br(`gap`,4),Yl(6),br(`options`,e.localeOptions)(`value`,e.sharedSettings().locale),Yl(),br(`options`,e.zoneOptions)(`value`,e.sharedSettings().timeZone),Yl(3),mr(`datetime`,e.sampleInstant.toISOString()),Yl(),dk(e.sampleInstant.toISOString()),Yl(2),db(`Shared display: `,e.instantDisplay()),Yl(2),db(`US / New York override: `,e.explicitDisplay()),Yl(2),br(`presets`,J1(33,X)),bk(`value`,e.sampleDate),Yl(),br(`showTimeZone`,!0),bk(`value`,e.sampleTime),Yl(),br(`presets`,J1(34,X)),Yl(9),bk(`value`,e.date),Yl(),bk(`value`,e.time),Yl(),bk(`value`,e.zone),Yl(2),nb(e.conversions()),Yl(5),br(`variant`,e.displayCycle()===12?`filled`:`tonal`),Yl(2),br(`variant`,e.displayCycle()===24?`filled`:`tonal`),Yl(2),br(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),Yl(2),br(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),Yl(3),dk(e.displayConvention()),Yl(4),br(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),Yl(2),br(`variant`,e.nameForm()===`short`?`filled`:`tonal`),Yl(2),br(`variant`,e.nameForm()===`long`?`filled`:`tonal`),Yl(3),dk(e.calendarNames()),Yl(3),bk(`value`,e.dotNetInput),Yl(2),dk(e.dotNetResult()),Yl(3),bk(`value`,e.unixInput),Yl(2),dk(e.unixResult()),Yl(3),bk(`value`,e.natural),Yl(2),dk(e.naturalResult()),Yl(4),dk(e.duration()))},dependencies:[Me,bs,un,Ii,sl,xs],styles:[`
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