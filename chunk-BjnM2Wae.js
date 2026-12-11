import{J as xs,l as Ne,n as Cs,r as Ei,w as gn}from"./chunk-Bk7dbfT1.js";import"./chunk-Co1n3LgV.js";import{k as dl}from"./chunk-DxkDE0Dc.js";import{Aa as qh,Ai as kX,An as W,Bo as yX,Ct as L1,Ea as pk,Eo as wX,Gr as ed,Hn as Xm,L as F,N as EX,No as xX,Ot as Lo,Qi as n1,R as FC,S as CX,Sr as br,To as wC,X as Gl,Zi as mr,_t as K1,bi as ik,br as bQ,dn as TX,en as Qm,gn as U1,ho as ur,k as DX,kt as Lr,ln as Su,mo as uk,ni as gX,oa as nb,si as hX,tn as Qt,ui as ho,vr as b,xo as vX,za as rO}from"./chunk-3aguDioN.js";var q=[{value:`en-US`,label:`United States`},{value:`en-GB`,label:`United Kingdom`},{value:`de-DE`,label:`Germany`},{value:`ja-JP`,label:`Japan`},{value:`ko-KR`,label:`South Korea`},{value:`ar-EG`,label:`Egypt`},{value:`fi-FI`,label:`Finland`}];var Q=[{value:`UTC`,label:`UTC`},{value:`Europe/Skopje`,label:`Europe/Skopje`},{value:`Europe/Berlin`,label:`Europe/Berlin`},{value:`America/New_York`,label:`America/New_York`},{value:`Asia/Tokyo`,label:`Asia/Tokyo`}];var X=()=>[];function ne(b,t){if(b&1&&(ur(0,`li`),L1(1),Lr()),b&2){let s=t.$implicit;Gl(),ik(s)}}var ee=class b$1{bxDateTimeConfigService=b(FC);localeOptions=q;zoneOptions=Q;sampleInstant=/* @__PURE__ */ new Date(`2026-11-23T23:30:45.123Z`);sharedSettings=F(()=>this.bxDateTimeConfigService.resolve());instantDisplay=F(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant));explicitDisplay=F(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant,{locale:`en-US`,timeZone:`America/New_York`}));sampleDate=W(`2026-11-23`);sampleTime=W(`14:30`);nameForm=W(`short`);displayCycle=W(24);displayPrecision=W(`second`);date=W(`2026-11-23`);time=W(`14:30`);zone=W(`Europe/Berlin`);natural=W(`next friday at 3 pm`);dotNetInput=W(`2026-11-23T14:30:00+01:00`);unixInput=W(`1763904600`);displayConvention=F(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=wC(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=F(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=F(()=>{let t=Su(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=qh(t,this.zone()),e=bQ(`week`,this.date(),1),o=kX(t,this.zone())??`invalid`,a=EX(o),te=rO(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${xX(t)}`,`.NET UTC round-trip: ${yX(t)}`,`.NET parsed kind: ${a?.kind??te?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${wX(t)}`,`Unix seconds: ${hX(t)}; milliseconds: ${vX(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=F(()=>{let t=EX(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=F(()=>{try{return gX(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=F(()=>{let t=TX(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=F(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${CX(t,s)} min \xB7 elapsed ${DX(t,s,`Europe/Berlin`)} min.`});setLocale(t){t&&this.bxDateTimeConfigService.configure({locale:t})}setZone(t){t&&this.bxDateTimeConfigService.configure({timeZone:t})}static ɵfac=function(s){return new(s||b$1)};static ɵcmp=Lo({type:b$1,selectors:[[`app-date-time-utility`]],features:[Qt([FC])],decls:79,vars:35,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Regional conventions`,3,`valueChange`,`options`,`value`],[`label`,`Shared time zone`,3,`valueChange`,`options`,`value`],[`role`,`status`,1,`utility-result`],[1,`utility-result`],[`label`,`Shared date`,3,`valueChange`,`presets`,`value`],[`label`,`Shared time`,`nowLabel`,`Now`,3,`valueChange`,`showTimeZone`,`value`],[`label`,`Shared month`,`mode`,`month`,`value`,`2026-11-01`,3,`presets`],[`label`,`US time override`,`locale`,`en-US`,`timeZone`,`America/New_York`,`value`,`14:30`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(ur(0,`bx-stack`,0)(1,`h2`),L1(2,`Shared regional and time-zone settings`),Lr(),ur(3,`p`),L1(4,`Change the region and time zone independently. Every display and picker below inherits these settings unless it has an explicit override.`),Lr(),ur(5,`div`,1)(6,`bx-select`,2),ho(`valueChange`,function(a){return e.setLocale(a)}),Lr(),ur(7,`bx-select`,3),ho(`valueChange`,function(a){return e.setZone(a)}),Lr()(),ur(8,`p`),L1(9,` One instant: `),ur(10,`time`),L1(11),Lr()(),ur(12,`p`,4),L1(13),Lr(),ur(14,`p`,5),L1(15),Lr(),ur(16,`div`,1)(17,`bx-date-picker`,6),pk(`valueChange`,function(a){return U1(e.sampleDate,a)||(e.sampleDate=a),a}),Lr(),ur(18,`bx-time-picker`,7),pk(`valueChange`,function(a){return U1(e.sampleTime,a)||(e.sampleTime=a),a}),Lr(),ed(19,`bx-date-picker`,8)(20,`bx-time-picker`,9),Lr(),ur(21,`p`),L1(22,`Date-only and time-only model values stay unchanged when the zone changes. The instant display converts to the selected zone.`),Lr(),ur(23,`h2`),L1(24,`Date and time conversion helpers`),Lr(),ur(25,`p`),L1(26,` These standalone helpers use explicit arguments. Date-only values stay canonical civil dates; offset and zoned values resolve through the supplied zone, and legacy values are parsed explicitly rather than guessed. `),Lr(),ur(27,`div`,1)(28,`bx-input-field`,10),pk(`valueChange`,function(a){return U1(e.date,a)||(e.date=a),a}),Lr(),ur(29,`bx-input-field`,11),pk(`valueChange`,function(a){return U1(e.time,a)||(e.time=a),a}),Lr(),ur(30,`bx-input-field`,12),pk(`valueChange`,function(a){return U1(e.zone,a)||(e.zone=a),a}),Lr()(),ur(31,`ul`,13),Xm(32,ne,2,1,`li`,null,n1),Lr(),ur(34,`h3`),L1(35,`Resolved time display`),Lr(),ur(36,`div`,1)(37,`button`,14),ho(`click`,function(){return e.displayCycle.set(12)}),L1(38,`12-hour`),Lr(),ur(39,`button`,14),ho(`click`,function(){return e.displayCycle.set(24)}),L1(40,`24-hour`),Lr(),ur(41,`button`,14),ho(`click`,function(){return e.displayPrecision.set(`second`)}),L1(42,` Seconds `),Lr(),ur(43,`button`,14),ho(`click`,function(){return e.displayPrecision.set(`millisecond`)}),L1(44,` Milliseconds `),Lr()(),ur(45,`p`,4),L1(46),Lr(),ur(47,`h3`),L1(48,`Localized calendar name lengths`),Lr(),ur(49,`div`,1)(50,`button`,14),ho(`click`,function(){return e.nameForm.set(`narrow`)}),L1(51,`Narrow initials`),Lr(),ur(52,`button`,14),ho(`click`,function(){return e.nameForm.set(`short`)}),L1(53,`Short names`),Lr(),ur(54,`button`,14),ho(`click`,function(){return e.nameForm.set(`long`)}),L1(55,`Full names`),Lr()(),ur(56,`p`,4),L1(57),Lr(),ur(58,`h3`),L1(59,`Parse .NET, ISO and Microsoft JSON values`),Lr(),ur(60,`bx-input-field`,15),pk(`valueChange`,function(a){return U1(e.dotNetInput,a)||(e.dotNetInput=a),a}),Lr(),ur(61,`p`,5),L1(62),Lr(),ur(63,`h3`),L1(64,`Parse Unix seconds`),Lr(),ur(65,`bx-input-field`,16),pk(`valueChange`,function(a){return U1(e.unixInput,a)||(e.unixInput=a),a}),Lr(),ur(66,`p`,5),L1(67),Lr(),ur(68,`h3`),L1(69,`Natural-language parsing`),Lr(),ur(70,`bx-input-field`,17),pk(`valueChange`,function(a){return U1(e.natural,a)||(e.natural=a),a}),Lr(),ur(71,`p`,5),L1(72),Lr(),ur(73,`h3`),L1(74,`Wall-clock versus elapsed duration`),Lr(),ur(75,`p`,5),L1(76),Lr(),ur(77,`button`,18),ho(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),L1(78,`Reset sample`),Lr()()),s&2&&(br(`gap`,4),Gl(6),br(`options`,e.localeOptions)(`value`,e.sharedSettings().locale),Gl(),br(`options`,e.zoneOptions)(`value`,e.sharedSettings().timeZone),Gl(3),mr(`datetime`,e.sampleInstant.toISOString()),Gl(),ik(e.sampleInstant.toISOString()),Gl(2),nb(`Shared display: `,e.instantDisplay()),Gl(2),nb(`US / New York override: `,e.explicitDisplay()),Gl(2),br(`presets`,K1(33,X)),uk(`value`,e.sampleDate),Gl(),br(`showTimeZone`,!0),uk(`value`,e.sampleTime),Gl(),br(`presets`,K1(34,X)),Gl(9),uk(`value`,e.date),Gl(),uk(`value`,e.time),Gl(),uk(`value`,e.zone),Gl(2),Qm(e.conversions()),Gl(5),br(`variant`,e.displayCycle()===12?`filled`:`tonal`),Gl(2),br(`variant`,e.displayCycle()===24?`filled`:`tonal`),Gl(2),br(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),Gl(2),br(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),Gl(3),ik(e.displayConvention()),Gl(4),br(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),Gl(2),br(`variant`,e.nameForm()===`short`?`filled`:`tonal`),Gl(2),br(`variant`,e.nameForm()===`long`?`filled`:`tonal`),Gl(3),ik(e.calendarNames()),Gl(3),uk(`value`,e.dotNetInput),Gl(2),ik(e.dotNetResult()),Gl(3),uk(`value`,e.unixInput),Gl(2),ik(e.unixResult()),Gl(3),uk(`value`,e.natural),Gl(2),ik(e.naturalResult()),Gl(4),ik(e.duration()))},dependencies:[Ne,xs,gn,Ei,dl,Cs],styles:[`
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