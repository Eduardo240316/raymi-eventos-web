import { Injectable } from '@angular/core';
import { collection, doc, onSnapshot, orderBy, query, runTransaction, Timestamp } from 'firebase/firestore';
import { Booking } from '../models/models';
import { firestoreDb } from './firebase.client';

@Injectable({providedIn:'root'})
export class FirestoreBookingService {
  observe(next:(bookings:Booking[])=>void):()=>void {
    const db=firestoreDb(); if(!db)return()=>{};
    return onSnapshot(query(collection(db,'bookings'),orderBy('startAt','asc')),snapshot=>next(snapshot.docs.map(item=>{
      const data=item.data(); return {...data,id:item.id,startAt:data['startAt'].toDate().toISOString(),endAt:data['endAt'].toDate().toISOString()} as Booking;
    })));
  }
  async create(input:Omit<Booking,'id'>):Promise<string>{
    const db=firestoreDb(); if(!db)throw new Error('Firebase aún no está configurado.');
    const bookingRef=doc(collection(db,'bookings')); const slots=this.slots(input.startAt,input.endAt);
    await runTransaction(db,async tx=>{
      const refs=slots.map(id=>doc(db,'bookingSlots',id));
      const snapshots=await Promise.all(refs.map(ref=>tx.get(ref)));
      if(snapshots.some(snapshot=>snapshot.exists()))throw new Error('El horario ya se encuentra reservado.');
      tx.set(bookingRef,{...input,startAt:Timestamp.fromDate(new Date(input.startAt)),endAt:Timestamp.fromDate(new Date(input.endAt)),createdAt:Timestamp.now()});
      refs.forEach((ref,index)=>tx.set(ref,{bookingId:bookingRef.id,slot:slots[index],status:input.status}));
    });
    return bookingRef.id;
  }
  private slots(startValue:string,endValue:string):string[]{const result:string[]=[];const cursor=new Date(startValue);const end=new Date(endValue);while(cursor<end){result.push(`${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,'0')}-${String(cursor.getDate()).padStart(2,'0')}_${String(cursor.getHours()).padStart(2,'0')}-${String(cursor.getMinutes()).padStart(2,'0')}`);cursor.setMinutes(cursor.getMinutes()+30)}return result}
}
