import{_ as _e,m as Tr}from"./chunk-Cj9aNBtS.js";import{U as el}from"./chunk-BmcYL5SB.js";import{Eo as wo,Fo as yA,Ft as LN,Gt as MZ,Hr as bk,Ht as MC,J as FZ,Ji as kk,Lr as b,Pn as RZ,Qt as NZ,Rt as LZ,Ti as hZ,Ui as jZ,Vn as SA,Vo as yk,Yn as TZ,Z as G,_i as gb,_n as PZ,_r as W,b as Br,do as vb,dt as HT,er as UZ,g as BZ,go as vo,kt as Ko,sn as OZ,u as AZ,ua as nd,vo as vr,yo as wC,z as EX}from"./chunk-F3bNGpzU.js";function A(b,t){if(b&1&&(vo(0,`li`),yA(1),Ko()),b&2){let s=t.$implicit;nd(),bk(s)}}var H=class b$1{bxDateTimeConfigService=b(MC);nameForm=G(`short`);displayCycle=G(24);displayPrecision=G(`second`);date=G(`2026-11-23`);time=G(`14:30`);zone=G(`Europe/Berlin`);natural=G(`next friday at 3 pm`);dotNetInput=G(`2026-11-23T14:30:00+01:00`);unixInput=G(`1763904600`);displayConvention=W(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=hZ(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=W(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=W(()=>{let t=wC(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=MZ(t,this.zone()),e=EX(`week`,this.date(),1),o=PZ(t,this.zone())??`invalid`,a=LZ(o),Z=LN(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${NZ(t)}`,`.NET UTC round-trip: ${OZ(t)}`,`.NET parsed kind: ${a?.kind??Z?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${jZ(t)}`,`Unix seconds: ${TZ(t)}; milliseconds: ${RZ(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=W(()=>{let t=LZ(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=W(()=>{try{return AZ(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=W(()=>{let t=UZ(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=W(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${FZ(t,s)} min \xB7 elapsed ${BZ(t,s,`Europe/Berlin`)} min.`});static ɵfac=function(s){return new(s||b$1)};static ɵcmp=Br({type:b$1,selectors:[[`app-date-time-utility`]],decls:57,vars:20,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`role`,`status`,1,`utility-result`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[1,`utility-result`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(vo(0,`bx-stack`,0)(1,`h2`),yA(2,`Date and time conversion helpers`),Ko(),vo(3,`p`),yA(4,` These helpers are independent of the pickers. Date-only values stay canonical civil dates; offset and zoned values resolve through the active zone, and legacy values are parsed explicitly rather than guessed. `),Ko(),vo(5,`div`,1)(6,`bx-input-field`,2),kk(`valueChange`,function(a){return SA(e.date,a)||(e.date=a),a}),Ko(),vo(7,`bx-input-field`,3),kk(`valueChange`,function(a){return SA(e.time,a)||(e.time=a),a}),Ko(),vo(8,`bx-input-field`,4),kk(`valueChange`,function(a){return SA(e.zone,a)||(e.zone=a),a}),Ko()(),vo(9,`ul`,5),gb(10,A,2,1,`li`,null,HT),Ko(),vo(12,`h3`),yA(13,`Resolved time display`),Ko(),vo(14,`div`,1)(15,`button`,6),vr(`click`,function(){return e.displayCycle.set(12)}),yA(16,`12-hour`),Ko(),vo(17,`button`,6),vr(`click`,function(){return e.displayCycle.set(24)}),yA(18,`24-hour`),Ko(),vo(19,`button`,6),vr(`click`,function(){return e.displayPrecision.set(`second`)}),yA(20,` Seconds `),Ko(),vo(21,`button`,6),vr(`click`,function(){return e.displayPrecision.set(`millisecond`)}),yA(22,` Milliseconds `),Ko()(),vo(23,`p`,7),yA(24),Ko(),vo(25,`h3`),yA(26,`Localized calendar name lengths`),Ko(),vo(27,`div`,1)(28,`button`,6),vr(`click`,function(){return e.nameForm.set(`narrow`)}),yA(29,`Narrow initials`),Ko(),vo(30,`button`,6),vr(`click`,function(){return e.nameForm.set(`short`)}),yA(31,`Short names`),Ko(),vo(32,`button`,6),vr(`click`,function(){return e.nameForm.set(`long`)}),yA(33,`Full names`),Ko()(),vo(34,`p`,7),yA(35),Ko(),vo(36,`h3`),yA(37,`Parse .NET, ISO and Microsoft JSON values`),Ko(),vo(38,`bx-input-field`,8),kk(`valueChange`,function(a){return SA(e.dotNetInput,a)||(e.dotNetInput=a),a}),Ko(),vo(39,`p`,9),yA(40),Ko(),vo(41,`h3`),yA(42,`Parse Unix seconds`),Ko(),vo(43,`bx-input-field`,10),kk(`valueChange`,function(a){return SA(e.unixInput,a)||(e.unixInput=a),a}),Ko(),vo(44,`p`,9),yA(45),Ko(),vo(46,`h3`),yA(47,`Natural-language parsing`),Ko(),vo(48,`bx-input-field`,11),kk(`valueChange`,function(a){return SA(e.natural,a)||(e.natural=a),a}),Ko(),vo(49,`p`,9),yA(50),Ko(),vo(51,`h3`),yA(52,`Wall-clock versus elapsed duration`),Ko(),vo(53,`p`,9),yA(54),Ko(),vo(55,`button`,12),vr(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),yA(56,`Reset sample`),Ko()()),s&2&&(wo(`gap`,4),nd(6),yk(`value`,e.date),nd(),yk(`value`,e.time),nd(),yk(`value`,e.zone),nd(2),vb(e.conversions()),nd(5),wo(`variant`,e.displayCycle()===12?`filled`:`tonal`),nd(2),wo(`variant`,e.displayCycle()===24?`filled`:`tonal`),nd(2),wo(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),nd(2),wo(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),nd(3),bk(e.displayConvention()),nd(4),wo(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),nd(2),wo(`variant`,e.nameForm()===`short`?`filled`:`tonal`),nd(2),wo(`variant`,e.nameForm()===`long`?`filled`:`tonal`),nd(3),bk(e.calendarNames()),nd(3),yk(`value`,e.dotNetInput),nd(2),bk(e.dotNetResult()),nd(3),yk(`value`,e.unixInput),nd(2),bk(e.unixResult()),nd(3),yk(`value`,e.natural),nd(2),bk(e.naturalResult()),nd(4),bk(e.duration()))},dependencies:[_e,Tr,el],styles:[`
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
}`]})};export{H as DateTimeUtility};