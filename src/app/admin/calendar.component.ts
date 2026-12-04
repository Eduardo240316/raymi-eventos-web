import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';
import { DataService } from '../core/data.service';
import { MoneyPipe } from '../core/money.pipe';
import { Booking } from '../models/models';

@Component({selector:'app-calendar',standalone:true,imports:[FullCalendarModule,RouterLink,DatePipe,MoneyPipe],template:`
<div class="admin-title"><div><p class="eyebrow">OPERACIONES</p><h1>Calendario y reservas</h1><p>Revisa solicitudes, confirma fechas y genera documentos.</p></div><button class="btn gold" (click)="newBooking()">+ Nueva reserva</button></div>
<div class="legend"><span><i class="confirmed"></i> Confirmado</span><span><i class="pending"></i> Pendiente</span><span><i class="cancelled"></i> Cancelado</span></div>
<section class="panel calendar-panel"><full-calendar [options]="options"/></section>
<section class="panel booking-documents"><div class="panel-head"><div><p class="eyebrow">SOLICITUDES</p><h2>Administrar reservas</h2></div><small>{{pendingCount}} pendiente(s) de revisión</small></div><div class="booking-admin-row booking-admin-head"><span>Evento y cliente</span><span>Fecha</span><span>Total</span><span>Estado</span><span>Acciones</span></div>@for(b of data.bookings();track b.id){<div class="booking-admin-row"><span><strong>{{b.title}}</strong><small>{{b.clientName}} · {{b.guests}} invitados</small></span><span>{{b.startAt|date:'dd MMM y, h:mm a'}}</span><span>{{b.totalCents|money}}</span><span><i class="booking-state" [class.confirmed]="b.status==='confirmed'" [class.cancelled]="b.status==='cancelled'">{{statusLabel(b.status)}}</i></span><div class="booking-actions"><button (click)="selected.set(b)">Detalles</button>@if(b.status==='pending'){<button class="approve" (click)="approve(b)">Aceptar</button><button class="reject" (click)="reject(b)">Rechazar</button>}<a [routerLink]="['/admin/reservas',b.id,'comprobante']">PDF</a></div></div>}</section>
@if(selected();as b){<div class="modal-backdrop" (click)="selected.set(null)"><article class="editor-modal booking-detail" (click)="$event.stopPropagation()"><header><div><p class="eyebrow">SOLICITUD DE RESERVA</p><h2>{{b.title}}</h2></div><button (click)="selected.set(null)">×</button></header><div class="detail-status"><span class="booking-state" [class.confirmed]="b.status==='confirmed'" [class.cancelled]="b.status==='cancelled'">{{statusLabel(b.status)}}</span><strong>RAY-{{b.id.slice(0,8).toUpperCase()}}</strong></div><dl class="booking-detail-grid"><div><dt>Cliente</dt><dd>{{b.clientName}}</dd></div><div><dt>Correo</dt><dd>{{b.clientEmail||'No registrado'}}</dd></div><div><dt>Teléfono</dt><dd>{{b.clientPhone||'No registrado'}}</dd></div><div><dt>Paquete</dt><dd>{{b.packageName||'Personalizado'}}</dd></div><div><dt>Inicio</dt><dd>{{b.startAt|date:'dd/MM/yyyy, h:mm a'}}</dd></div><div><dt>Fin</dt><dd>{{b.endAt|date:'dd/MM/yyyy, h:mm a'}}</dd></div><div><dt>Invitados</dt><dd>{{b.guests}}</dd></div><div><dt>Total</dt><dd>{{b.totalCents|money}}</dd></div></dl>@if(b.notes){<section class="detail-notes"><small>DETALLES ADICIONALES</small><p>{{b.notes}}</p></section>}<footer>@if(b.status==='pending'){<button class="btn secondary danger" (click)="reject(b)">Rechazar</button><button class="btn gold" (click)="approve(b)">Aceptar solicitud</button>}@else{<a class="btn dark" [routerLink]="['/admin/reservas',b.id,'comprobante']">Ver comprobante PDF</a>}</footer></article></div>}`})
export class CalendarComponent{
  readonly data=inject(DataService);readonly selected=signal<Booking|null>(null);
  readonly options:CalendarOptions={plugins:[dayGridPlugin,timeGridPlugin,interactionPlugin],locale:esLocale,initialView:'dayGridMonth',height:'auto',selectable:true,headerToolbar:{left:'prev,next today',center:'title',right:'dayGridMonth,timeGridWeek'},buttonText:{today:'Hoy',month:'Mes',week:'Semana'},events:this.events(),select:info=>this.newBooking(info.startStr,info.endStr)};
  get pendingCount(){return this.data.bookings().filter(b=>b.status==='pending').length}
  statusLabel(status:Booking['status']){return status==='confirmed'?'Confirmada':status==='cancelled'?'Cancelada':status==='completed'?'Completada':'Pendiente'}
  approve(booking:Booking){this.data.updateBookingStatus(booking.id,'confirmed');this.selected.set(null);this.refresh()}
  reject(booking:Booking){if(!confirm(`¿Rechazar la solicitud de ${booking.clientName}?`))return;this.data.updateBookingStatus(booking.id,'cancelled');this.selected.set(null);this.refresh()}
  newBooking(start?:string,end?:string){const title=prompt('Nombre del evento');if(!title)return;try{this.data.addBooking({title,clientId:'nuevo',clientName:'Nuevo cliente',startAt:start??new Date().toISOString(),endAt:end??new Date(Date.now()+14400000).toISOString(),status:'pending',guests:50,totalCents:0,paidCents:0});this.refresh()}catch(e){alert((e as Error).message)}}
  private events(){return this.data.bookings().filter(b=>b.status!=='cancelled').map(b=>({id:b.id,title:b.title,start:b.startAt,end:b.endAt,backgroundColor:b.status==='confirmed'?'#1d7a56':'#d59718',borderColor:'transparent'}))}
  private refresh(){this.options.events=this.events()}
}
