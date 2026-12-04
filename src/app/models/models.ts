export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export interface Booking { id:string; title:string; clientId:string; clientName:string; clientEmail?:string; clientPhone?:string; notes?:string; packageName?:string; startAt:string; endAt:string; status:BookingStatus; guests:number; totalCents:number; paidCents:number; }
export interface Client { id:string; name:string; email:string; phone:string; events:number; lastEvent:string; }
export interface InventoryItem { id:string; name:string; category:string; total:number; committed:number; maintenance:number; }
export interface ServicePackage { id:string; name:string; description:string; priceCents:number; capacity:number; featured?:boolean; imageUrl?:string; active?:boolean; }
export interface EventService { id:string; name:string; description:string; priceCents:number; icon:string; imageUrl?:string; active:boolean; }
export interface GalleryItem { id:string; title:string; category:string; imageUrl:string; active:boolean; storagePath?:string; }
export interface FinanceEntry { id:string; concept:string; type:'income'|'expense'; amountCents:number; date:string; status:'paid'|'pending'; }
export interface VenueSettings { businessName:string; phone:string; email:string; address:string; openingHours:string; capacity:number; currency:string; bookingNotice:string; }
export interface AdminUser { id:string; name:string; email:string; role:'Administrador'|'Operador'|'Visualizador'; active:boolean; lastAccess:string; }
