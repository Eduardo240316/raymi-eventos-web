import { Injectable, computed, effect, signal } from '@angular/core';
import { AdminUser, Booking, Client, EventService, FinanceEntry, GalleryItem, InventoryItem, ServicePackage, VenueSettings } from '../models/models';
const today=new Date();
const iso=(days:number,hour:number)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+days,hour).toISOString();
const raymiGallery:GalleryItem[]=[
  {id:'g1',title:'Salón preparado para celebrar',category:'Salón',imageUrl:'/images/gallery/raymi-salon-01.jpg',active:true},
  {id:'g2',title:'Detalles que transforman cada evento',category:'Decoración',imageUrl:'/images/gallery/raymi-salon-02.jpg',active:true},
  {id:'g3',title:'Una noche de boda inolvidable',category:'Bodas',imageUrl:'/images/gallery/raymi-boda-01.jpg',active:true},
  {id:'g4',title:'Escenarios para momentos especiales',category:'Bodas',imageUrl:'/images/gallery/raymi-boda-02.jpg',active:true},
  {id:'g5',title:'Detalles elegantes para tu celebración',category:'Decoración',imageUrl:'/images/gallery/raymi-decoracion-01.jpg',active:true},
  {id:'g6',title:'Celebraciones llenas de energía',category:'Fiestas',imageUrl:'/images/gallery/raymi-fiesta-01.jpg',active:true},
  {id:'g7',title:'Una pista para momentos inolvidables',category:'Fiestas',imageUrl:'/images/gallery/raymi-fiesta-02.jpg',active:true},
  {id:'g8',title:'Montaje especial para bodas',category:'Bodas',imageUrl:'/images/gallery/raymi-boda-03.jpg',active:true},
  {id:'g9',title:'Iluminación que crea ambiente',category:'Salón',imageUrl:'/images/gallery/raymi-iluminacion-01.jpg',active:true},
  {id:'g10',title:'Cada detalle cuenta una historia',category:'Bodas',imageUrl:'/images/gallery/raymi-boda-04.jpg',active:true}
];
@Injectable({providedIn:'root'})
export class DataService {
  readonly bookings=signal<Booking[]>(this.load('bookings',[
    {id:'b1',title:'Boda Camila & Diego',clientId:'c1',clientName:'Camila Vargas',startAt:iso(2,18),endAt:iso(3,2),status:'confirmed',guests:180,totalCents:1250000,paidCents:625000},
    {id:'b2',title:'Quinceañero Valentina',clientId:'c2',clientName:'Rosa Quispe',startAt:iso(8,17),endAt:iso(9,1),status:'pending',guests:120,totalCents:780000,paidCents:150000},
    {id:'b3',title:'Aniversario corporativo',clientId:'c3',clientName:'Cooperativa Los Andes',startAt:iso(14,19),endAt:iso(15,0),status:'confirmed',guests:90,totalCents:640000,paidCents:640000}
  ]));
  readonly clients=signal<Client[]>([
    {id:'c1',name:'Camila Vargas',email:'camila@email.com',phone:'987 654 321',events:1,lastEvent:'Próximo evento'},
    {id:'c2',name:'Rosa Quispe',email:'rosa@email.com',phone:'966 420 110',events:2,lastEvent:'12 ago. 2026'},
    {id:'c3',name:'Cooperativa Los Andes',email:'eventos@losandes.pe',phone:'983 111 224',events:3,lastEvent:'Próximo evento'}
  ]);
  readonly inventory=signal<InventoryItem[]>([
    {id:'i1',name:'Sillas Tiffany doradas',category:'Mobiliario',total:220,committed:180,maintenance:5},
    {id:'i2',name:'Mesas redondas',category:'Mobiliario',total:30,committed:22,maintenance:1},
    {id:'i3',name:'Manteles blancos',category:'Textiles',total:45,committed:28,maintenance:4},
    {id:'i4',name:'Luces PAR LED',category:'Iluminación',total:20,committed:12,maintenance:2},
    {id:'i5',name:'Parlantes activos',category:'Audio',total:8,committed:4,maintenance:0}
  ]);
  readonly packages=signal<ServicePackage[]>(this.load('packages',[
    {id:'p1',name:'Esencial',description:'Salón, mobiliario y decoración base.',priceCents:350000,capacity:80,active:true},
    {id:'p2',name:'Celebración',description:'Decoración temática, catering y sonido.',priceCents:680000,capacity:140,featured:true,active:true},
    {id:'p3',name:'Experiencia RAYMI',description:'Producción integral y atención premium.',priceCents:1150000,capacity:220,active:true}
  ]));
  readonly services=signal<EventService[]>(this.load('services',[
    {id:'s1',name:'Decoración temática',description:'Diseño personalizado, flores, telas y montaje.',priceCents:120000,icon:'✦',active:true},
    {id:'s2',name:'Catering y bebidas',description:'Menús preparados para cada tipo de celebración.',priceCents:8500,icon:'♨',active:true},
    {id:'s3',name:'Sonido e iluminación',description:'Audio profesional e iluminación ambiental.',priceCents:90000,icon:'♪',active:true}
  ]));
  readonly gallery=signal<GalleryItem[]>(this.load('gallery',raymiGallery));
  readonly settings=signal<VenueSettings>(this.load('settings',{businessName:'RAYMI Salón de Eventos',phone:'+51 923 713 400',email:'contacto@raymi.pe',address:'Av. José María Arguedas, tercera cuadra (Totoral), Andahuaylas',openingHours:'Lunes a sábado · 9:00 a 21:00',capacity:220,currency:'PEN',bookingNotice:'Las reservas se confirman con un adelanto del 50%.'}));
  readonly users=signal<AdminUser[]>(this.load('users',[
    {id:'u1',name:'Administrador RAYMI',email:'admin@raymi.pe',role:'Administrador',active:true,lastAccess:'Hoy'},
    {id:'u2',name:'Coordinación de eventos',email:'eventos@raymi.pe',role:'Operador',active:true,lastAccess:'Ayer'}
  ]));
  readonly finances=signal<FinanceEntry[]>([
    {id:'f1',concept:'Anticipo boda Camila & Diego',type:'income',amountCents:625000,date:iso(-3,10),status:'paid'},
    {id:'f2',concept:'Proveedor de flores',type:'expense',amountCents:145000,date:iso(-2,12),status:'paid'},
    {id:'f3',concept:'Saldo quinceañero Valentina',type:'income',amountCents:630000,date:iso(6,10),status:'pending'},
    {id:'f4',concept:'Mantenimiento equipo de sonido',type:'expense',amountCents:48000,date:iso(-1,9),status:'paid'}
  ]);
  readonly incomeCents=computed(()=>this.finances().filter(x=>x.type==='income'&&x.status==='paid').reduce((a,x)=>a+x.amountCents,0));
  readonly expenseCents=computed(()=>this.finances().filter(x=>x.type==='expense'&&x.status==='paid').reduce((a,x)=>a+x.amountCents,0));
  constructor(){const saved=this.gallery();const missing=raymiGallery.filter(item=>!saved.some(existing=>existing.id===item.id));if(missing.length)this.gallery.set([...saved,...missing]);effect(()=>localStorage.setItem('raymi_bookings',JSON.stringify(this.bookings())));effect(()=>localStorage.setItem('raymi_packages',JSON.stringify(this.packages())));effect(()=>localStorage.setItem('raymi_services',JSON.stringify(this.services())));effect(()=>localStorage.setItem('raymi_gallery',JSON.stringify(this.gallery())));effect(()=>localStorage.setItem('raymi_settings',JSON.stringify(this.settings())));effect(()=>localStorage.setItem('raymi_users',JSON.stringify(this.users())))}
  private load<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(`raymi_${key}`)??'null')??fallback}catch{return fallback}}
  addBooking(input:Omit<Booking,'id'>){
    if(this.bookings().some(x=>x.status!=='cancelled'&&input.startAt<x.endAt&&input.endAt>x.startAt)) throw new Error('El horario ya se encuentra reservado.');
    this.bookings.update(items=>[...items,{...input,id:crypto.randomUUID()}]);
  }
  cancelBooking(id:string){this.bookings.update(items=>items.map(item=>item.id===id&&item.status==='pending'?{...item,status:'cancelled'}:item))}
  updateBookingStatus(id:string,status:Booking['status']){this.bookings.update(items=>items.map(item=>item.id===id?{...item,status}:item))}
}
