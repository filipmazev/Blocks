import{G as we,J as xs,S as gn,n as Cs,r as Ei}from"./chunk-DLYSIgPk.js";import"./chunk-DHkwtOVi.js";import{lt as wl}from"./chunk-C_aPgau2.js";import{Bo as yQ,Cr as bQ,Er as bg,Fi as iQ,Fn as X$1,Fr as cj,Ga as sJ,Gi as kD,Hr as dQ,Io as xo,Lo as xr,Lt as Oa,Mr as cd,Na as qk,P as Eb,Qn as ZA,Qo as zo,Ti as h,Wa as sD,Xi as lA,Xn as Yk,Yo as zA,ar as Zk,d as $r,dn as Tb,ea as lQ,es as zu,g as B,gr as aQ,ki as hr,kr as cQ,oi as fQ,oo as to,sa as mQ,to as tR,tt as Ho,uo as uQ,wa as pQ,x as Cb}from"./chunk-D30htLlX.js";var q=[{value:`en-US`,label:`United States`},{value:`en-GB`,label:`United Kingdom`},{value:`de-DE`,label:`Germany`},{value:`ja-JP`,label:`Japan`},{value:`ko-KR`,label:`South Korea`},{value:`ar-EG`,label:`Egypt`},{value:`fi-FI`,label:`Finland`}];var Q=[{value:`UTC`,label:`UTC`},{value:`Europe/Skopje`,label:`Europe/Skopje`},{value:`Europe/Berlin`,label:`Europe/Berlin`},{value:`America/New_York`,label:`America/New_York`},{value:`Asia/Tokyo`,label:`Asia/Tokyo`}];var X=()=>[];function ne(b,t){if(b&1&&(hr(0,`li`),zA(1),$r()),b&2){let s=t.$implicit;cd(),qk(s)}}var ee=class b{bxDateTimeConfigService=h(kD);localeOptions=q;zoneOptions=Q;sampleInstant=/* @__PURE__ */ new Date(`2026-11-23T23:30:45.123Z`);sharedSettings=B(()=>this.bxDateTimeConfigService.resolve());instantDisplay=B(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant));explicitDisplay=B(()=>this.bxDateTimeConfigService.formatInstant(this.sampleInstant,{locale:`en-US`,timeZone:`America/New_York`}));sampleDate=X$1(`2026-11-23`);sampleTime=X$1(`14:30`);nameForm=X$1(`short`);displayCycle=X$1(24);displayPrecision=X$1(`second`);date=X$1(`2026-11-23`);time=X$1(`14:30`);zone=X$1(`Europe/Berlin`);natural=X$1(`next friday at 3 pm`);dotNetInput=X$1(`2026-11-23T14:30:00+01:00`);unixInput=X$1(`1763904600`);displayConvention=B(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=sD(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=B(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=B(()=>{let t=zu(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=bg(t,this.zone()),e=sJ(`week`,this.date(),1),o=uQ(t,this.zone())??`invalid`,a=fQ(o),te=cj(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${lQ(t)}`,`.NET UTC round-trip: ${dQ(t)}`,`.NET parsed kind: ${a?.kind??te?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${pQ(t)}`,`Unix seconds: ${iQ(t)}; milliseconds: ${cQ(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=B(()=>{let t=fQ(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=B(()=>{try{return aQ(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=B(()=>{let t=yQ(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=B(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${mQ(t,s)} min \xB7 elapsed ${bQ(t,s,`Europe/Berlin`)} min.`});setLocale(t){t&&this.bxDateTimeConfigService.configure({locale:t})}setZone(t){t&&this.bxDateTimeConfigService.configure({timeZone:t})}static ɵfac=function(s){return new(s||b)};static ɵcmp=Ho({type:b,selectors:[[`app-date-time-utility`]],features:[to([kD])],decls:79,vars:35,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Regional conventions`,3,`valueChange`,`options`,`value`],[`label`,`Shared time zone`,3,`valueChange`,`options`,`value`],[`role`,`status`,1,`utility-result`],[1,`utility-result`],[`label`,`Shared date`,3,`valueChange`,`presets`,`value`],[`label`,`Shared time`,`nowLabel`,`Now`,3,`valueChange`,`showTimeZone`,`value`],[`label`,`Shared month`,`mode`,`month`,`value`,`2026-11-01`,3,`presets`],[`label`,`US time override`,`locale`,`en-US`,`timeZone`,`America/New_York`,`value`,`14:30`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(hr(0,`bx-stack`,0)(1,`h2`),zA(2,`Shared regional and time-zone settings`),$r(),hr(3,`p`),zA(4,`Change the region and time zone independently. Every display and picker below inherits these settings unless it has an explicit override.`),$r(),hr(5,`div`,1)(6,`bx-select`,2),xo(`valueChange`,function(a){return e.setLocale(a)}),$r(),hr(7,`bx-select`,3),xo(`valueChange`,function(a){return e.setZone(a)}),$r()(),hr(8,`p`),zA(9,` One instant: `),hr(10,`time`),zA(11),$r()(),hr(12,`p`,4),zA(13),$r(),hr(14,`p`,5),zA(15),$r(),hr(16,`div`,1)(17,`bx-date-picker`,6),Zk(`valueChange`,function(a){return ZA(e.sampleDate,a)||(e.sampleDate=a),a}),$r(),hr(18,`bx-time-picker`,7),Zk(`valueChange`,function(a){return ZA(e.sampleTime,a)||(e.sampleTime=a),a}),$r(),Oa(19,`bx-date-picker`,8)(20,`bx-time-picker`,9),$r(),hr(21,`p`),zA(22,`Date-only and time-only model values stay unchanged when the zone changes. The instant display converts to the selected zone.`),$r(),hr(23,`h2`),zA(24,`Date and time conversion helpers`),$r(),hr(25,`p`),zA(26,` These standalone helpers use explicit arguments. Date-only values stay canonical civil dates; offset and zoned values resolve through the supplied zone, and legacy values are parsed explicitly rather than guessed. `),$r(),hr(27,`div`,1)(28,`bx-input-field`,10),Zk(`valueChange`,function(a){return ZA(e.date,a)||(e.date=a),a}),$r(),hr(29,`bx-input-field`,11),Zk(`valueChange`,function(a){return ZA(e.time,a)||(e.time=a),a}),$r(),hr(30,`bx-input-field`,12),Zk(`valueChange`,function(a){return ZA(e.zone,a)||(e.zone=a),a}),$r()(),hr(31,`ul`,13),Eb(32,ne,2,1,`li`,null,lA),$r(),hr(34,`h3`),zA(35,`Resolved time display`),$r(),hr(36,`div`,1)(37,`button`,14),xo(`click`,function(){return e.displayCycle.set(12)}),zA(38,`12-hour`),$r(),hr(39,`button`,14),xo(`click`,function(){return e.displayCycle.set(24)}),zA(40,`24-hour`),$r(),hr(41,`button`,14),xo(`click`,function(){return e.displayPrecision.set(`second`)}),zA(42,` Seconds `),$r(),hr(43,`button`,14),xo(`click`,function(){return e.displayPrecision.set(`millisecond`)}),zA(44,` Milliseconds `),$r()(),hr(45,`p`,4),zA(46),$r(),hr(47,`h3`),zA(48,`Localized calendar name lengths`),$r(),hr(49,`div`,1)(50,`button`,14),xo(`click`,function(){return e.nameForm.set(`narrow`)}),zA(51,`Narrow initials`),$r(),hr(52,`button`,14),xo(`click`,function(){return e.nameForm.set(`short`)}),zA(53,`Short names`),$r(),hr(54,`button`,14),xo(`click`,function(){return e.nameForm.set(`long`)}),zA(55,`Full names`),$r()(),hr(56,`p`,4),zA(57),$r(),hr(58,`h3`),zA(59,`Parse .NET, ISO and Microsoft JSON values`),$r(),hr(60,`bx-input-field`,15),Zk(`valueChange`,function(a){return ZA(e.dotNetInput,a)||(e.dotNetInput=a),a}),$r(),hr(61,`p`,5),zA(62),$r(),hr(63,`h3`),zA(64,`Parse Unix seconds`),$r(),hr(65,`bx-input-field`,16),Zk(`valueChange`,function(a){return ZA(e.unixInput,a)||(e.unixInput=a),a}),$r(),hr(66,`p`,5),zA(67),$r(),hr(68,`h3`),zA(69,`Natural-language parsing`),$r(),hr(70,`bx-input-field`,17),Zk(`valueChange`,function(a){return ZA(e.natural,a)||(e.natural=a),a}),$r(),hr(71,`p`,5),zA(72),$r(),hr(73,`h3`),zA(74,`Wall-clock versus elapsed duration`),$r(),hr(75,`p`,5),zA(76),$r(),hr(77,`button`,18),xo(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),zA(78,`Reset sample`),$r()()),s&2&&(zo(`gap`,4),cd(6),zo(`options`,e.localeOptions)(`value`,e.sharedSettings().locale),cd(),zo(`options`,e.zoneOptions)(`value`,e.sharedSettings().timeZone),cd(3),xr(`datetime`,e.sampleInstant.toISOString()),cd(),qk(e.sampleInstant.toISOString()),cd(2),Tb(`Shared display: `,e.instantDisplay()),cd(2),Tb(`US / New York override: `,e.explicitDisplay()),cd(2),zo(`presets`,tR(33,X)),Yk(`value`,e.sampleDate),cd(),zo(`showTimeZone`,!0),Yk(`value`,e.sampleTime),cd(),zo(`presets`,tR(34,X)),cd(9),Yk(`value`,e.date),cd(),Yk(`value`,e.time),cd(),Yk(`value`,e.zone),cd(2),Cb(e.conversions()),cd(5),zo(`variant`,e.displayCycle()===12?`filled`:`tonal`),cd(2),zo(`variant`,e.displayCycle()===24?`filled`:`tonal`),cd(2),zo(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),cd(2),zo(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),cd(3),qk(e.displayConvention()),cd(4),zo(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),cd(2),zo(`variant`,e.nameForm()===`short`?`filled`:`tonal`),cd(2),zo(`variant`,e.nameForm()===`long`?`filled`:`tonal`),cd(3),qk(e.calendarNames()),cd(3),Yk(`value`,e.dotNetInput),cd(2),qk(e.dotNetResult()),cd(3),Yk(`value`,e.unixInput),cd(2),qk(e.unixResult()),cd(3),Yk(`value`,e.natural),cd(2),qk(e.naturalResult()),cd(4),qk(e.duration()))},dependencies:[we,xs,gn,Ei,wl,Cs],styles:[`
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