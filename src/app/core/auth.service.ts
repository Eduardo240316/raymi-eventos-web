import { Injectable, computed, signal } from '@angular/core';
import { createUserWithEmailAndPassword, getIdTokenResult, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { firebaseAuth, firebaseConfigured } from './firebase.client';
import { environment } from '../../environments/environment';
export interface Session { name:string; email:string; roles:string[]; }
const ownerEmails=['admin@raymi.pe','alarconhuamane@gmail.com'];
@Injectable({ providedIn:'root' })
export class AuthService {
  private readonly key='raymi_admin_session';
  readonly session=signal<Session|null>(this.restore());
  readonly isAdmin=computed(()=>this.session()?.roles.includes('admin')??false);
  constructor(){const auth=firebaseAuth();if(auth)onAuthStateChanged(auth,async user=>{if(!user){this.session.set(null);return}await this.setFirebaseSession(user)})}
  async login(email:string,password:string):Promise<void>{
    const auth=firebaseAuth();
    if(!firebaseConfigured&&!environment.production&&email==='admin@raymi.pe'&&password==='Raymi2026!'){
      const session={name:'Administrador RAYMI',email,roles:['admin']};
      localStorage.setItem(this.key,JSON.stringify(session)); this.session.set(session); return;
    }
    if(firebaseConfigured&&auth){const credential=await signInWithEmailAndPassword(auth,email,password);await this.setFirebaseSession(credential.user);return}
    if(firebaseConfigured||email!=='admin@raymi.pe'||password!=='Raymi2026!') throw new Error('Credenciales incorrectas');
    const session={name:'Administrador RAYMI',email,roles:['admin']};
    localStorage.setItem(this.key,JSON.stringify(session)); this.session.set(session);
  }
  async loginWithGoogle():Promise<void>{const auth=firebaseAuth();if(!auth)throw new Error('Firebase no está configurado');const credential=await signInWithPopup(auth,new GoogleAuthProvider());await this.setFirebaseSession(credential.user)}
  async register(name:string,email:string,password:string):Promise<void>{const auth=firebaseAuth();if(!auth)throw new Error('Firebase no está configurado');const credential=await createUserWithEmailAndPassword(auth,email,password);await updateProfile(credential.user,{displayName:name});await this.setFirebaseSession(credential.user)}
  async resetPassword(email:string):Promise<void>{const auth=firebaseAuth();if(!auth)throw new Error('Firebase no está configurado');await sendPasswordResetEmail(auth,email)}
  private async setFirebaseSession(user:import('firebase/auth').User){const token=await getIdTokenResult(user,true);const email=(user.email??'').toLowerCase();const tokenRoles=Array.isArray(token.claims['roles'])?token.claims['roles'] as string[]:[];const roles=ownerEmails.includes(email)?[...new Set([...tokenRoles,'admin'])]:tokenRoles;const session={name:user.displayName??(roles.includes('admin')?'Administrador RAYMI':'Cliente RAYMI'),email,roles};localStorage.setItem(this.key,JSON.stringify(session));this.session.set(session)}
  logout(){const auth=firebaseAuth();if(auth)void signOut(auth);localStorage.removeItem(this.key);this.session.set(null);}
  private restore():Session|null{try{return JSON.parse(localStorage.getItem(this.key)??'null')}catch{return null}}
}
