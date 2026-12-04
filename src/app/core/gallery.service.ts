import { Injectable, inject, signal } from '@angular/core';
import { collection, deleteDoc, doc, getDocs, onSnapshot, setDoc } from 'firebase/firestore';
import { GalleryItem } from '../models/models';
import { DataService } from './data.service';
import { firestoreDb } from './firebase.client';

@Injectable({ providedIn: 'root' })
export class GalleryService {
  private readonly data = inject(DataService);
  private readonly db = firestoreDb();
  readonly ready = signal(false);

  constructor() {
    if (!this.db) return;
    onSnapshot(collection(this.db, 'gallery'), snapshot => {
      if (!snapshot.empty) this.data.gallery.set(snapshot.docs.map(entry => ({ id: entry.id, ...entry.data() }) as GalleryItem));
      this.ready.set(true);
    });
  }

  async upload(file: File): Promise<void> {
    if (!this.db) throw new Error('Firebase no está disponible.');
    await this.seedIfNeeded();
    const id = crypto.randomUUID();
    const imageUrl = await this.optimize(file);
    await setDoc(doc(this.db, 'gallery', id), { title: file.name.replace(/\.[^.]+$/, ''), category: 'Bodas', imageUrl, active: true });
  }

  async update(item: GalleryItem, change: Partial<GalleryItem>): Promise<void> {
    if (!this.db) throw new Error('Firebase no está disponible.');
    await this.seedIfNeeded();
    await setDoc(doc(this.db, 'gallery', item.id), { ...item, ...change }, { merge: true });
  }

  async remove(item: GalleryItem): Promise<void> {
    if (!this.db) throw new Error('Firebase no está disponible.');
    await this.seedIfNeeded();
    await deleteDoc(doc(this.db, 'gallery', item.id));
  }

  private async seedIfNeeded(): Promise<void> {
    if (!this.db) return;
    const snapshot = await getDocs(collection(this.db, 'gallery'));
    if (!snapshot.empty) return;
    await Promise.all(this.data.gallery().map(item => setDoc(doc(this.db!, 'gallery', item.id), item)));
  }

  private optimize(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('El archivo no es una imagen válida.'));
        image.onload = () => {
          const max = 1400;
          const scale = Math.min(1, max / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
          canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
          const data = canvas.toDataURL('image/jpeg', 0.78);
          if (data.length > 850000) reject(new Error('La imagen sigue siendo demasiado pesada. Usa una fotografía menor.'));
          else resolve(data);
        };
        image.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }
}
