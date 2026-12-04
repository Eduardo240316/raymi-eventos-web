import { Routes } from '@angular/router';
import { adminGuard } from './core/admin.guard';

export const routes: Routes = [
  {path:'login',loadComponent:()=>import('./public/login.component').then(m=>m.LoginComponent)},
  {path:'registro',loadComponent:()=>import('./public/account-action.component').then(m=>m.AccountActionComponent),data:{mode:'register'}},
  {path:'recuperar',loadComponent:()=>import('./public/account-action.component').then(m=>m.AccountActionComponent),data:{mode:'reset'}},
  {path:'admin',canMatch:[adminGuard],loadComponent:()=>import('./admin/admin-layout.component').then(m=>m.AdminLayoutComponent),children:[
    {path:'',loadComponent:()=>import('./admin/dashboard.component').then(m=>m.DashboardComponent)},
    {path:'reservas',loadComponent:()=>import('./admin/calendar.component').then(m=>m.CalendarComponent)},
    {path:'reservas/:id/comprobante',loadComponent:()=>import('./admin/booking-receipt.component').then(m=>m.BookingReceiptComponent)},
    {path:'calendario',redirectTo:'reservas'},
    {path:'clientes',loadComponent:()=>import('./admin/clients.component').then(m=>m.ClientsComponent)},
    {path:'finanzas',loadComponent:()=>import('./admin/finance.component').then(m=>m.FinanceComponent)},
    {path:'inventario',loadComponent:()=>import('./admin/inventory.component').then(m=>m.InventoryComponent)},
    {path:'paquetes',loadComponent:()=>import('./admin/package-manager.component').then(m=>m.PackageManagerComponent)},
    {path:'catalogo',redirectTo:'paquetes'},
    {path:'servicios',loadComponent:()=>import('./admin/service-manager.component').then(m=>m.ServiceManagerComponent)},
    {path:'galeria',loadComponent:()=>import('./admin/gallery-manager.component').then(m=>m.GalleryManagerComponent)},
    {path:'configuracion',loadComponent:()=>import('./admin/settings.component').then(m=>m.SettingsComponent)},
    {path:'usuarios',loadComponent:()=>import('./admin/users.component').then(m=>m.UsersComponent)},
    {path:'equipo',loadComponent:()=>import('./admin/simple-admin.component').then(m=>m.SimpleAdminComponent),data:{title:'Personal y proveedores',subtitle:'Directorio, turnos y servicios externos.',icon:'♟'}},
    {path:'reportes',loadComponent:()=>import('./admin/simple-admin.component').then(m=>m.SimpleAdminComponent),data:{title:'Reportes y estadísticas',subtitle:'Ocupación, cobros y balance por periodo.',icon:'↗'}}
  ]},
  {path:'',loadComponent:()=>import('./public/public-layout.component').then(m=>m.PublicLayoutComponent),children:[
    {path:'',loadComponent:()=>import('./public/home.component').then(m=>m.HomeComponent)},
    {path:'paquetes',loadComponent:()=>import('./public/packages.component').then(m=>m.PackagesComponent)},
    {path:'servicios',loadComponent:()=>import('./public/services.component').then(m=>m.ServicesComponent)},
    {path:'reservas',loadComponent:()=>import('./public/reservation.component').then(m=>m.ReservationComponent)},
    {path:'mis-reservas',loadComponent:()=>import('./public/my-bookings.component').then(m=>m.MyBookingsComponent)},
    {path:'galeria',loadComponent:()=>import('./public/gallery.component').then(m=>m.GalleryComponent)},
    {path:'contacto',loadComponent:()=>import('./public/content-page.component').then(m=>m.ContentPageComponent),data:{title:'Hablemos de tu evento',subtitle:'Nuestro equipo está listo para ayudarte.',icon:'●'}}
  ]},
  {path:'**',redirectTo:''}
];
