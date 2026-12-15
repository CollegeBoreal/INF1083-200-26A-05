import { Observable, EventData, Page, View, Http, ApplicationSettings, Dialogs, DatePicker } from '@nativescript/core';
import { API_BASE } from './config';
interface Service { id:number; name:string; duration:number; price:number; priceLabel?:string; }
interface Salon { id:number; name:string; category:string; rating:number; reviews:number; address:string; area:string; image:string; description:string; services:Service[]; imagePath?:string; fromLabel?:string; savedLabel?:string; }
interface Booking { id:string; salon_id:number; service_id:number; starts_at:string; status:string; name:string; }
const vm = new Observable();
let salons:Salon[]=[], bookings:Booking[]=[], saved:number[]=JSON.parse(ApplicationSettings.getString('saved','[]'));
let salon:Salon, service:Service, chosenTime='', chosenDate=day(new Date()), current='discover', previous='discover', category='All', booted=false, availabilityVersion=0;
const money=(c:number)=>'$'+(c/100).toFixed(0)+' CAD';
function day(d:Date){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function time(d:string){return new Date(d).toLocaleTimeString('en-CA',{timeZone:'America/Toronto',hour:'numeric',minute:'2-digit'});}
function fullDate(d:string){return new Date(d).toLocaleDateString('en-CA',{timeZone:'America/Toronto',weekday:'short',month:'short',day:'numeric'})+' · '+time(d)+' Toronto time';}
async function api(path:string,method='GET',body?:unknown):Promise<any>{
  const response=await Http.request({url:API_BASE+'/api'+path,method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+ApplicationSettings.getString('token','')},...(body?{content:JSON.stringify(body)}:{}),timeout:15000});
  const data=response.content?.toJSON();if(response.statusCode>=400)throw new Error(data?.error||'Please try again.');return data;
}
function screen(name:string){availabilityVersion++;current=name;vm.set('error','');for(const key of ['discover','saved','bookings','salon','times','details','success'])vm.set(key+'Visible',key===name);vm.set('navVisible',['discover','saved','bookings'].includes(name));vm.set('backVisible',!['discover','saved','bookings'].includes(name));vm.set('screenTitle',name==='discover'?'Discover':name==='saved'?'Saved places':name==='bookings'?'My appointments':'Your me-time');}
function fail(e:unknown){vm.set('error',e instanceof Error?e.message:'Unable to connect. Please try again.');}
export function onLoaded(args:EventData){const page=args.object as Page;page.bindingContext=vm;if(!booted){booted=true;vm.set('search','');vm.set('customerName','');vm.set('customerEmail','');vm.set('minDate',new Date());const max=new Date();max.setDate(max.getDate()+30);vm.set('maxDate',max);vm.set('bookingDate',new Date());screen('discover');bootstrap();}}
async function bootstrap(){vm.set('busy',true);try{
  if(API_BASE.includes('YOUR-BEAUTYBOOK'))throw new Error('Set API_BASE in app/config.ts to your HTTPS backend URL, then tap Retry.');
  salons=(await api('/salons')).salons.map((s:Salon)=>({...s,imagePath:'~/images/'+s.image+'.jpg',fromLabel:'From '+money(Math.min(...s.services.map(v=>v.price))),savedLabel:saved.includes(s.id)?'♥ Saved':'♡ Save'}));
  let valid=false;if(ApplicationSettings.getString('token','')){try{await api('/bookings');valid=true;}catch{}}
  if(!valid){const data=await api('/sessions','POST');ApplicationSettings.setString('token',data.token);}
  filterSalons();await refreshBookings();
}catch(e){fail(e);}finally{vm.set('busy',false);}}
export function onRetry(){bootstrap();}
function filterSalons(){const query=String(vm.get('search')||'').toLowerCase();const list=salons.filter(s=>(category==='All'||s.category===category)&&(`${s.name} ${s.area} ${s.services.map(v=>v.name).join(' ')}`.toLowerCase().includes(query)));vm.set('salons',list);vm.set('salonsEmpty',list.length===0);const fav=salons.filter(s=>saved.includes(s.id));vm.set('savedSalons',fav);vm.set('savedEmpty',!fav.length);vm.set('categoryLabel',category==='All'?'Your next favourite place':category+', your way');}
export function onSearch(){filterSalons();}
export function onCategory(args:EventData){category=String((args.object as View).get('text'));vm.set('filterLabel',category);filterSalons();}
export function onDiscover(){screen('discover');}
export function onSaved(){filterSalons();screen('saved');}
export async function onBookings(){screen('bookings');try{await refreshBookings();}catch(e){fail(e);}}
function item<T>(args:EventData):T{return (args.object as View).bindingContext as T;}
export function onSalon(args:EventData){salon=item<Salon>(args);previous=current;setSalon();screen('salon');}
function setSalon(){vm.set('selectedSalon',salon);vm.set('saveLabel',saved.includes(salon.id)?'♥ Saved to your places':'♡ Save this place');vm.set('services',salon.services.map(s=>({...s,priceLabel:money(s.price)})));}
export function onSave(){saved=saved.includes(salon.id)?saved.filter(id=>id!==salon.id):[...saved,salon.id];ApplicationSettings.setString('saved',JSON.stringify(saved));setSalon();filterSalons();}
export function onService(args:EventData){service=item<Service>(args);vm.set('selectedService',service);vm.set('serviceSummary',service.name+' · '+service.duration+' min · '+money(service.price));chosenTime='';showTimes();}
function showTimes(){screen('times');vm.set('selectedTime','Choose a time below');vm.set('canContinue',false);loadSlots();}
export function onDateChange(args:EventData){chosenDate=day((args.object as DatePicker).date);chosenTime='';if(current==='times')loadSlots();}
async function loadSlots(){const request=++availabilityVersion;vm.set('slots',[]);vm.set('busy',true);vm.set('error','');vm.set('canContinue',false);try{const data=await api(`/availability?salon=${salon.id}&service=${service.id}&date=${chosenDate}`);if(request!==availabilityVersion)return;vm.set('slots',data.slots.map((s:string)=>({value:s,label:time(s)})));vm.set('slotsEmpty',!data.slots.length);}catch(e){if(request===availabilityVersion)fail(e);}finally{if(request===availabilityVersion)vm.set('busy',false);}}
export function onSlot(args:EventData){const slot=item<{value:string;label:string}>(args);chosenTime=slot.value;vm.set('selectedTime','Selected: '+slot.label);vm.set('canContinue',true);}
export function onContinue(){if(!chosenTime)return;screen('details');vm.set('appointmentSummary',fullDate(chosenTime));}
export async function onConfirm(){if(vm.get('busy'))return;const name=String(vm.get('customerName')||'').trim(),email=String(vm.get('customerEmail')||'').trim();if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)){vm.set('error','Please enter your full name and a valid email address.');return;}
vm.set('busy',true);vm.set('error','');try{await api('/bookings','POST',{salon_id:salon.id,service_id:service.id,starts_at:chosenTime,name,email});screen('success');await refreshBookings();}catch(e){fail(e);}finally{vm.set('busy',false);}}
async function refreshBookings(){bookings=(await api('/bookings')).bookings;const list=bookings.map(b=>{const s=salons.find(s=>s.id===b.salon_id)!;const v=s.services.find(v=>v.id===b.service_id)!;return {...b,salonName:s.name,serviceName:v.name,dateLabel:fullDate(b.starts_at),priceLabel:money(v.price),canCancel:b.status==='confirmed'&&new Date(b.starts_at)>new Date()};});vm.set('bookingItems',list);vm.set('bookingsEmpty',!list.length);}
export async function onCancel(args:EventData){const b=item<Booking>(args);if(!await Dialogs.confirm({title:'Cancel your appointment?',message:'Your time slot will be released.',okButtonText:'Cancel appointment',cancelButtonText:'Keep it'}))return;try{await api('/bookings/'+b.id,'DELETE');await refreshBookings();}catch(e){fail(e);}}
export function onBack(){vm.set('busy',false);if(current==='salon')screen(previous);else if(current==='times')screen('salon');else if(current==='details')showTimes();else screen('discover');}
