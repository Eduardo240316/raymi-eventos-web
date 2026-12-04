# RAYMI Eventos + Panel Administrativo

Aplicación única en Angular 22 con sitio público y panel administrativo responsive.

## Ejecutar

```bash
npm install
npm start
```

Abre `http://localhost:4200`. En modo demostración:

- Usuario: `admin@raymi.pe`
- Contraseña: `Raymi2026!`

El acceso de demostración se desactiva automáticamente al colocar una configuración Firebase válida.

## Rutas

- Público: `/`, `/servicios`, `/paquetes`, `/reservas`, `/galeria`, `/contacto`
- Acceso: `/login`
- Administración: `/admin`, `/admin/calendario`, `/admin/clientes`, `/admin/finanzas`, `/admin/inventario`, `/admin/catalogo`, `/admin/equipo`, `/admin/reportes`

## Conectar Firebase

1. En Firebase Console, registra una aplicación web en el proyecto de RAYMI.
2. Activa Authentication > Email/Password.
3. Crea una base Cloud Firestore en la región más cercana.
4. Copia la configuración web a `src/environments/environment.ts`.
5. Copia `.firebaserc.example` como `.firebaserc` y reemplaza `TU_PROJECT_ID`.
6. Despliega reglas e índices con `npx firebase-tools deploy --only firestore:rules,firestore:indexes`.

Los administradores deben tener el custom claim `roles: ['admin']`, establecido exclusivamente mediante Admin SDK o una función protegida. El cliente Angular no puede otorgarse roles.

## Persistencia

`DataService` contiene datos de demostración. `FirestoreBookingService` incorpora suscripción en tiempo real y transacciones atómicas con documentos `bookingSlots/{fecha_hora}` para impedir reservas simultáneas.

Al conectar Firebase, sustituye las señales de `DataService` por repositorios Firestore siguiendo el patrón de `FirestoreBookingService`.

## Desplegar Hosting

```bash
npm run build
npx firebase-tools deploy --only hosting
```

`firebase.json` incluye el rewrite necesario para que las rutas de Angular funcionen al recargar.

## Seguridad

- Los importes se expresan en céntimos.
- El guard mejora la navegación; la autorización real está en `firestore.rules`.
- En producción se recomienda App Check y Cloud Functions para reservas, roles, auditoría y comprobantes.
