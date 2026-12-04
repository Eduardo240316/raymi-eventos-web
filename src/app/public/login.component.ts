import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({selector:'app-login',standalone:true,imports:[ReactiveFormsModule,RouterLink],template:`
<div class="account-page">
  <header class="account-header"><a class="brand light" routerLink="/"><img class="brand-official" src="/images/raymi-logo-horizontal.jpg" alt="RAYMI Salón de Eventos"></a><nav><a routerLink="/">Inicio</a><a routerLink="/servicios">Servicios</a></nav></header>
  <main class="account-main">
    <section class="account-welcome"><div><i></i><p>Bienvenido de vuelta</p><h1>Accede a tu cuenta RAYMI</h1><p>Gestiona tus reservas, revisa el historial de eventos y accede a beneficios exclusivos para clientes frecuentes.</p><aside>¿Nuevo cliente? Crea tu cuenta y obtén un 10% de descuento en tu primera reserva.<a routerLink="/registro">Crear cuenta →</a></aside></div></section>
    <section class="account-form"><div><h2>Iniciar sesión</h2><p>Ingresa tus credenciales para continuar</p><form [formGroup]="form" (ngSubmit)="submit()"><label>Correo electrónico<input type="email" formControlName="email" placeholder="tu@correo.com"></label><label>Contraseña<input type="password" formControlName="password"></label><a class="forgot" routerLink="/recuperar">¿Olvidaste tu contraseña?</a>@if(error()){<p class="form-error">{{error()}}</p>}<button class="btn dark full" [disabled]="form.invalid||busy()">{{busy()?'VERIFICANDO…':'INGRESAR'}}</button></form><div class="separator"><span>o</span></div><button class="google-button" (click)="google()"><b>G</b> Continuar con Google</button><p class="register-copy">¿No tienes cuenta? <a routerLink="/registro">Regístrate gratis</a></p></div></section>
  </main>
</div>`})
export class LoginComponent{
  private fb=inject(FormBuilder);private auth=inject(AuthService);private router=inject(Router);
  readonly busy=signal(false);readonly error=signal('');
  readonly form=this.fb.nonNullable.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required,Validators.minLength(6)]]});
  async submit(){if(this.form.invalid)return;this.busy.set(true);this.error.set('');try{await this.auth.login(this.form.getRawValue().email,this.form.getRawValue().password);await this.finish()}catch{this.error.set('Correo o contraseña incorrectos.')}finally{this.busy.set(false)}}
  async google(){this.busy.set(true);this.error.set('');try{await this.auth.loginWithGoogle();await this.finish()}catch{this.error.set('No se pudo iniciar sesión con Google.')}finally{this.busy.set(false)}}
  private finish(){return this.router.navigateByUrl(this.auth.isAdmin()?'/admin':'/reservas')}
}
