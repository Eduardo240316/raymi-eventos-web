import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../core/data.service';
import { MoneyPipe } from '../core/money.pipe';

@Component({
  selector:'app-booking-receipt',
  standalone:true,
  imports:[DatePipe,RouterLink,MoneyPipe],
  template:`
  <div class="receipt-toolbar"><a routerLink="/admin/reservas">← Volver a reservas</a><button class="btn gold" (click)="print()">Descargar / imprimir PDF</button></div>
  @if(booking){
  <article class="receipt-sheet">
    <header class="receipt-header"><div class="receipt-brand"><img src="/images/raymi-logo-horizontal.jpg" alt="Logo oficial de RAYMI"></div><div class="receipt-number"><small>{{booking.status==='confirmed'?'COMPROBANTE DE RESERVA':'COTIZACIÓN DE EVENTO'}}</small><strong>N.° RAY-{{booking.id.toUpperCase()}}</strong><span>Emitido: {{today|date:'dd/MM/yyyy'}}</span></div></header>
    <section class="receipt-intro"><h1>{{booking.status==='confirmed'?'Comprobante de reserva':'Cotización de alquiler'}}</h1><p>Documento informativo del alquiler del salón y la coordinación del evento.</p></section>
    <section class="receipt-parties"><div><small>DATOS DEL CLIENTE</small><strong>{{booking.clientName}}</strong><span>{{booking.clientEmail||client?.email||'Correo no registrado'}}</span><span>{{booking.clientPhone||client?.phone||'Teléfono no registrado'}}</span></div><div><small>DATOS DEL PROVEEDOR</small><strong>{{settings.businessName}}</strong><span>{{settings.email}}</span><span>{{settings.phone}}</span><span>{{settings.address}}</span></div></section>
    <section class="receipt-event"><h2>Información del evento</h2><div class="receipt-details"><div><small>EVENTO</small><strong>{{booking.title}}</strong></div><div><small>FECHA Y HORA</small><strong>{{eventDate(booking.startAt)}}</strong></div><div><small>FINALIZACIÓN</small><strong>{{eventDate(booking.endAt)}}</strong></div><div><small>INVITADOS</small><strong>{{booking.guests}} personas</strong></div><div><small>ESTADO</small><strong class="receipt-status">{{booking.status==='confirmed'?'Confirmado':'Pendiente'}}</strong></div></div></section>
    <section class="receipt-costs"><div class="receipt-line"><span>Alquiler y servicios del evento</span><strong>{{booking.totalCents|money}}</strong></div><div class="receipt-line"><span>Adelanto recibido</span><strong>− {{booking.paidCents|money}}</strong></div><div class="receipt-total"><span>SALDO PENDIENTE</span><strong>{{booking.totalCents-booking.paidCents|money}}</strong></div></section>
    <section class="receipt-terms"><h2>Condiciones</h2><p>{{settings.bookingNotice}}</p><ul><li>La fecha queda separada una vez confirmado el adelanto.</li><li>Los cambios de horario o cantidad de invitados deben coordinarse con anticipación.</li><li>Este documento no reemplaza una factura o boleta electrónica.</li></ul></section>
    <section class="receipt-signatures"><div><span></span><strong>Cliente</strong><small>{{booking.clientName}}</small></div><div><span></span><strong>RAYMI Salón de Eventos</strong><small>Responsable autorizado</small></div></section>
    <footer class="receipt-footer"><strong>Gracias por confiar en RAYMI</strong><span>{{settings.phone}} · {{settings.email}}</span></footer>
  </article>
  }@else{<section class="panel empty-state"><span>!</span><h2>Reserva no encontrada</h2><a routerLink="/admin/reservas">Volver a reservas</a></section>}
  `
})
export class BookingReceiptComponent{
  private data=inject(DataService);private route=inject(ActivatedRoute);
  readonly today=new Date();readonly settings=this.data.settings();
  readonly booking=this.data.bookings().find(item=>item.id===this.route.snapshot.paramMap.get('id'));
  readonly client=this.data.clients().find(item=>item.id===this.booking?.clientId);
  eventDate(value:string){return new Intl.DateTimeFormat('es-PE',{dateStyle:'long',timeStyle:'short'}).format(new Date(value))}
  print(){window.print()}
}
