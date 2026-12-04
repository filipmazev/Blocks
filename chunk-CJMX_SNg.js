import{h as _e,s as Ir}from"./chunk-JiB5hUfR.js";import{G as nl}from"./chunk-C6kU8PfA.js";import{$r as bk,Ba as qo,Eo as xC,Ft as LK,Gr as b,Ii as hK,Oi as gb,Or as Yr,Pn as RK,R as EX,Rr as _C,Uo as yk,Wt as MK,Xi as jN,Xn as TK,Y as FK,Yi as jK,Z as FT,_o as vr,ai as cd,da as ko,en as NK,g as BK,gn as PK,it as G,l as AK,ln as OK,nr as UK,t as $,ua as kk,uo as vb,wi as gA,wo as wr,x as CA}from"./chunk-DGJKZNg7.js";function A(b,t){if(b&1&&(vr(0,`li`),gA(1),Yr()),b&2){let s=t.$implicit;cd(),bk(s)}}var H=class b$1{bxDateTimeConfigService=b(_C);nameForm=$(`short`);displayCycle=$(24);displayPrecision=$(`second`);date=$(`2026-11-23`);time=$(`14:30`);zone=$(`Europe/Berlin`);natural=$(`next friday at 3 pm`);dotNetInput=$(`2026-11-23T14:30:00+01:00`);unixInput=$(`1763904600`);displayConvention=G(()=>{let t=this.bxDateTimeConfigService.resolve({hourCycle:this.displayCycle(),precision:this.displayPrecision()}),s=hK(`14:30:45.123`,t.timeFormat,t.locale);return`${t.timeFormat} \u2192 ${s}`});calendarNames=G(()=>{let t=this.bxDateTimeConfigService.adapter(),s=this.bxDateTimeConfigService.resolve({}).locale;return`${t.getMonthLabel(this.date(),s,this.nameForm())} \xB7 ${t.getWeekdayNames(s,this.nameForm()).join(` `)}`});conversions=G(()=>{let t=xC(this.date(),this.time(),this.zone());if(!t)return[`The local date and time do not form a valid instant in this zone.`];let s=MK(t,this.zone()),e=EX(`week`,this.date(),1),o=jK(t,this.zone())??`invalid`,a=LK(o),Z=jN(o);return[`Week selection (Monday start): ${e?.start} \u2013 ${e?.end}.`,`Date-only value: ${this.date()} (never shifted to UTC midnight).`,`Offset ISO: ${o}`,`UTC ISO: ${NK(t)}`,`.NET UTC round-trip: ${OK(t)}`,`.NET parsed kind: ${a?.kind??Z?.kind??`unknown`}; offset ${a?.offsetMinutes??`n/a`} minutes.`,`Microsoft JSON: ${PK(t)}`,`Unix seconds: ${TK(t)}; milliseconds: ${RK(t)}.`,`Zoned round-trip: ${s.date} ${s.time} (${s.timeZone}).`]});dotNetResult=G(()=>{let t=LK(this.dotNetInput());return t?`${t.kind??`unspecified`} \xB7 ${t.date} ${t.time}${t.offsetMinutes===null?``:` (${t.offsetMinutes} min)`}`:`Not a valid ISO/.NET date-time value.`});unixResult=G(()=>{try{return AK(Number(this.unixInput()))?.toISOString()??`Invalid Unix seconds.`}catch{return`Invalid Unix seconds.`}});naturalResult=G(()=>{let t=UK(this.natural(),{now:this.bxDateTimeConfigService.now(),timeZone:this.zone(),locale:`en-GB`,calendar:this.bxDateTimeConfigService.adapter(),weekStartsOn:1,precision:`minute`});return t.value?`${t.value.date}${t.value.time?` at ${t.value.time}`:``}`:`${t.error}: ${t.message??`No match.`}`});duration=G(()=>{let t={date:`2026-03-29`,time:`01:30`,timeZone:`Europe/Berlin`},s={date:`2026-03-29`,time:`03:30`,timeZone:`Europe/Berlin`};return`Wall clock ${FK(t,s)} min \xB7 elapsed ${BK(t,s,`Europe/Berlin`)} min.`});static ɵfac=function(s){return new(s||b$1)};static ɵcmp=qo({type:b$1,selectors:[[`app-date-time-utility`]],decls:57,vars:20,consts:[[3,`gap`],[1,`utility-form`],[`label`,`Date-only value`,`hint`,`Canonical yyyy-MM-dd; never converted to UTC midnight.`,3,`valueChange`,`value`],[`label`,`Wall-clock time`,`hint`,`HH:mm or HH:mm:ss.SSS.`,3,`valueChange`,`value`],[`label`,`IANA time zone`,`hint`,`Example: Europe/Berlin, America/New_York.`,3,`valueChange`,`value`],[1,`utility-results`],[`bx-button`,``,`type`,`button`,3,`click`,`variant`],[`role`,`status`,1,`utility-result`],[`label`,`.NET / ISO value`,3,`valueChange`,`value`],[1,`utility-result`],[`label`,`Unix seconds`,3,`valueChange`,`value`],[`label`,`Expression`,`hint`,`Uses the injected clock, locale and time zone; ambiguity returns an explicit error.`,3,`valueChange`,`value`],[`bx-button`,``,`type`,`button`,`variant`,`tonal`,3,`click`]],template:function(s,e){s&1&&(vr(0,`bx-stack`,0)(1,`h2`),gA(2,`Date and time conversion helpers`),Yr(),vr(3,`p`),gA(4,` These helpers are independent of the pickers. Date-only values stay canonical civil dates; offset and zoned values resolve through the active zone, and legacy values are parsed explicitly rather than guessed. `),Yr(),vr(5,`div`,1)(6,`bx-input-field`,2),kk(`valueChange`,function(a){return CA(e.date,a)||(e.date=a),a}),Yr(),vr(7,`bx-input-field`,3),kk(`valueChange`,function(a){return CA(e.time,a)||(e.time=a),a}),Yr(),vr(8,`bx-input-field`,4),kk(`valueChange`,function(a){return CA(e.zone,a)||(e.zone=a),a}),Yr()(),vr(9,`ul`,5),gb(10,A,2,1,`li`,null,FT),Yr(),vr(12,`h3`),gA(13,`Resolved time display`),Yr(),vr(14,`div`,1)(15,`button`,6),ko(`click`,function(){return e.displayCycle.set(12)}),gA(16,`12-hour`),Yr(),vr(17,`button`,6),ko(`click`,function(){return e.displayCycle.set(24)}),gA(18,`24-hour`),Yr(),vr(19,`button`,6),ko(`click`,function(){return e.displayPrecision.set(`second`)}),gA(20,` Seconds `),Yr(),vr(21,`button`,6),ko(`click`,function(){return e.displayPrecision.set(`millisecond`)}),gA(22,` Milliseconds `),Yr()(),vr(23,`p`,7),gA(24),Yr(),vr(25,`h3`),gA(26,`Localized calendar name lengths`),Yr(),vr(27,`div`,1)(28,`button`,6),ko(`click`,function(){return e.nameForm.set(`narrow`)}),gA(29,`Narrow initials`),Yr(),vr(30,`button`,6),ko(`click`,function(){return e.nameForm.set(`short`)}),gA(31,`Short names`),Yr(),vr(32,`button`,6),ko(`click`,function(){return e.nameForm.set(`long`)}),gA(33,`Full names`),Yr()(),vr(34,`p`,7),gA(35),Yr(),vr(36,`h3`),gA(37,`Parse .NET, ISO and Microsoft JSON values`),Yr(),vr(38,`bx-input-field`,8),kk(`valueChange`,function(a){return CA(e.dotNetInput,a)||(e.dotNetInput=a),a}),Yr(),vr(39,`p`,9),gA(40),Yr(),vr(41,`h3`),gA(42,`Parse Unix seconds`),Yr(),vr(43,`bx-input-field`,10),kk(`valueChange`,function(a){return CA(e.unixInput,a)||(e.unixInput=a),a}),Yr(),vr(44,`p`,9),gA(45),Yr(),vr(46,`h3`),gA(47,`Natural-language parsing`),Yr(),vr(48,`bx-input-field`,11),kk(`valueChange`,function(a){return CA(e.natural,a)||(e.natural=a),a}),Yr(),vr(49,`p`,9),gA(50),Yr(),vr(51,`h3`),gA(52,`Wall-clock versus elapsed duration`),Yr(),vr(53,`p`,9),gA(54),Yr(),vr(55,`button`,12),ko(`click`,function(){return e.date.set(`2026-11-23`),e.time.set(`14:30`)}),gA(56,`Reset sample`),Yr()()),s&2&&(wr(`gap`,4),cd(6),yk(`value`,e.date),cd(),yk(`value`,e.time),cd(),yk(`value`,e.zone),cd(2),vb(e.conversions()),cd(5),wr(`variant`,e.displayCycle()===12?`filled`:`tonal`),cd(2),wr(`variant`,e.displayCycle()===24?`filled`:`tonal`),cd(2),wr(`variant`,e.displayPrecision()===`second`?`filled`:`tonal`),cd(2),wr(`variant`,e.displayPrecision()===`millisecond`?`filled`:`tonal`),cd(3),bk(e.displayConvention()),cd(4),wr(`variant`,e.nameForm()===`narrow`?`filled`:`tonal`),cd(2),wr(`variant`,e.nameForm()===`short`?`filled`:`tonal`),cd(2),wr(`variant`,e.nameForm()===`long`?`filled`:`tonal`),cd(3),bk(e.calendarNames()),cd(3),yk(`value`,e.dotNetInput),cd(2),bk(e.dotNetResult()),cd(3),yk(`value`,e.unixInput),cd(2),bk(e.unixResult()),cd(3),yk(`value`,e.natural),cd(2),bk(e.naturalResult()),cd(4),bk(e.duration()))},dependencies:[_e,Ir,nl],styles:[`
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