
# Manual técnico – AquaSoft

**Proyecto:** Sistema de gestión de agua purificada AquaSoft  
**Plataforma:** Aplicación móvil  
**Versión:** 1.0.0  
**Institución:** Universidad Tecnológica del Valle de Toluca  
**Fecha:** Noviembre de 2026

## 1. Introducción

El presente manual técnico describe la arquitectura, configuración, instalación, funcionamiento y mantenimiento de la aplicación móvil AquaSoft.

Su propósito es proporcionar una referencia técnica que facilite la comprensión del código fuente, la incorporación de nuevos desarrolladores y la continuidad del proyecto.

## 2. Objetivo del sistema

La aplicación móvil tiene como objetivo digitalizar los procesos de distribución y comercialización de agua purificada, facilitando el acceso a información administrativa y operativa mediante dispositivos móviles.

## 3. Arquitectura del sistema

AquaSoft utiliza una arquitectura cliente-servidor, en la cual la aplicación móvil consume servicios proporcionados por una API REST.

```mermaid
flowchart TD
    A[Usuario] --> B[Aplicación móvil AquaSoft]
    B --> C[React Native y Expo]
    C --> D[Axios y autenticación JWT]
    D <-->|HTTP / JSON| E[API REST Spring Boot]
    E --> F[Controladores]
    F --> G[Servicios y reglas de negocio]
    G --> H[Repositorios JPA]
    H <--> I[(PostgreSQL)]
```

### 3.1 Capa de presentación

Se encuentra desarrollada mediante React Native y Expo. Su responsabilidad consiste en presentar las interfaces gráficas y permitir la interacción con los usuarios.

### 3.2 Capa de comunicación

Axios permite realizar solicitudes HTTP hacia el servidor, intercambiar información en formato JSON y adjuntar automáticamente el token de autenticación.

### 3.3 Capa de negocio

El backend desarrollado mediante Spring Boot procesa las solicitudes, aplica las reglas de negocio y administra las operaciones del sistema.

### 3.4 Capa de persistencia

PostgreSQL permite almacenar la información correspondiente a usuarios, productos, clientes, ventas, rutas y demás entidades del sistema.

## 4. Tecnologías y herramientas

| Herramienta | Versión o tecnología | Propósito |
|---|---|---|
| React Native | 0.81.5 | Desarrollo móvil |
| React | 19.1.0 | Componentes e interfaces |
| Expo | SDK 54 | Entorno de desarrollo |
| Axios | 1.20 | Solicitudes HTTP |
| React Navigation | 7 | Navegación |
| Expo Secure Store | 15 | Almacenamiento seguro |
| Jest | 29.7 | Pruebas automatizadas |
| React Native Testing Library | 12.9 | Pruebas de componentes |
| Java | 21 | Desarrollo del backend |
| Spring Boot | Framework Java | API REST |
| PostgreSQL | Base de datos relacional | Persistencia |
| Git y GitHub | Control de versiones | Trabajo colaborativo |
| Jenkins | Integración continua | Automatización |
| SonarQube | Análisis estático | Calidad del código |
| AWS EC2 | Infraestructura en la nube | Alojamiento del servidor |
| EAS Build | Compilación móvil | Distribución Android |

## 5. Estructura del proyecto

```text
AquaSoft/
├── assets/
├── docs/
│   ├── capturas/
│   ├── Manual_Tecnico.md
│   └── Manual_Usuario.md
├── plugins/
├── src/
│   ├── config/
│   ├── context/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── theme/
│   └── __tests__/
├── App.js
├── app.json
├── eas.json
├── index.js
├── babel.config.js
├── jest.config.js
├── metro.config.js
├── package.json
├── package-lock.json
└── README.md
```

| Directorio o archivo | Responsabilidad |
|---|---|
| assets | Recursos gráficos de la aplicación |
| config | Configuración de servicios y API |
| context | Administración del estado compartido |
| navigation | Organización de rutas de navegación |
| screens | Pantallas y módulos funcionales |
| services | Servicios auxiliares |
| theme | Configuración visual |
| __tests__ | Pruebas automatizadas |
| plugins | Complementos de configuración nativa |
| App.js | Componente principal |
| app.json | Configuración general de Expo |
| eas.json | Perfiles de compilación |
| package.json | Dependencias y comandos |
| jest.config.js | Configuración de pruebas |
| docs | Documentación del proyecto |

## 6. Módulos funcionales

### 6.1 Autenticación

- LoginScreen.js
- RegisterScreen.js
- ProfileScreen.js

Estos archivos corresponden al acceso al sistema, registro de usuarios y consulta del perfil.

### 6.2 Administración

- DashboardScreen.js
- ActionsScreen.js
- UserManagementScreen.js
- SystemConfigScreen.js

El módulo reúne pantallas relacionadas con la administración y configuración del sistema.

### 6.3 Productos y categorías

- ProductosListScreen.js
- ProductoFormScreen.js
- CategoriasListScreen.js
- CategoriaFormScreen.js

Estas pantallas permiten consultar y gestionar la información del catálogo de productos y su clasificación.

### 6.4 Inventario y proveedores

- InsumosListScreen.js
- InsumoFormScreen.js
- LotesListScreen.js
- LoteFormScreen.js
- ProveedoresListScreen.js
- ProveedorFormScreen.js

El módulo organiza las operaciones relacionadas con insumos, lotes y proveedores.

### 6.5 Distribución y reparto

- RepartidorHomeScreen.js
- CargasRepartidor.js
- RutasAsignadasScreen.js
- PedidosScreen.js

Estas pantallas permiten al repartidor consultar cargas, revisar rutas asignadas, atender clientes y registrar operaciones de venta.

### 6.6 Operaciones comerciales

- HomeScreen.js
- CartScreen.js
- ReportsScreen.js

El módulo incorpora pantallas relacionadas con la consulta comercial, carrito y reportes.

El acceso a cada pantalla depende de los roles y permisos definidos en el sistema.

## 7. Instalación del entorno

### 7.1 Requisitos

- Node.js 20.19.4 o superior compatible.
- npm.
- Git.
- Visual Studio Code.
- Android Studio, cuando se requiera un emulador o compilación local.
- Dispositivo móvil compatible.
- Backend disponible.

### 7.2 Descarga del código fuente

```bash
git clone https://github.com/alanronaldosc-dev/CafeSoft_ReactNative.git
cd CafeSoft_ReactNative
```

### 7.3 Instalación de dependencias

```bash
npm ci
```

### 7.4 Validación del entorno

```bash
npx expo-doctor
```

Esta herramienta permite identificar incompatibilidades entre dependencias y problemas de configuración.

## 8. Configuración de la API REST

El archivo responsable de configurar la comunicación con el servidor es:

`src/config/api.js`

La constante BASE_URL determina la dirección del backend.

```javascript
export const BASE_URL =
  "http://IP_DEL_SERVIDOR:8080/api";
```

La dirección debe sustituirse por la correspondiente al entorno local o de producción.

Axios utiliza un tiempo máximo de espera de 30 segundos y el encabezado Content-Type con formato application/json.

### 8.1 Autenticación JWT

El token se almacena mediante Expo Secure Store utilizando la clave jwt_token.

El interceptor de solicitudes recupera el token y lo incorpora al encabezado Authorization.

```mermaid
sequenceDiagram
    participant U as Usuario
    participant M as Aplicación móvil
    participant A as API REST
    participant S as Secure Store

    U->>M: Ingresa credenciales
    M->>A: Solicitud de inicio de sesión
    A-->>M: Respuesta y token JWT
    M->>S: Almacena token
    M->>S: Recupera token
    M->>A: Solicitud con Bearer Token
    A-->>M: Información autorizada
    M-->>U: Presenta resultados
```

### 8.2 Manejo de respuestas HTTP

| Código | Significado |
|---|---|
| 200 | Solicitud procesada correctamente |
| 201 | Recurso creado |
| 400 | Solicitud inválida |
| 401 | Autenticación no aceptada |
| 403 | Acceso prohibido |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

El interceptor registra información de diagnóstico durante el desarrollo y permite identificar errores de comunicación.

## 9. Ejecución de la aplicación

```bash
npx expo start
```

Para iniciar una compilación nativa local en Android:

```bash
npm run android
```

Para limpiar la memoria caché de Metro:

```bash
npx expo start --clear
```

El dispositivo móvil y el servidor deben contar con conectividad entre sí.

Las funcionalidades que requieran módulos nativos no disponibles en Expo Go deberán ejecutarse mediante una compilación de desarrollo.

## 10. Pruebas de software

El esquema de pruebas contempla la validación de componentes, integración entre módulos, funcionamiento de servicios y comportamiento de la aplicación.

### 10.1 Pruebas unitarias

Permiten comprobar el comportamiento individual de funciones y componentes.

### 10.2 Pruebas de integración

Verifican la interacción entre pantallas, servicios y componentes.

### 10.3 Pruebas funcionales

Comprueban que las operaciones del sistema respondan a los requerimientos establecidos.

### 10.4 Pruebas de API

Postman permite enviar solicitudes al backend y comprobar códigos HTTP, estructuras JSON y respuestas del servidor.

### 10.5 Ejecución automatizada

```bash
npm test -- --runInBand
```

### 10.6 Cobertura de código

```bash
npm test -- --coverage --runInBand
```

El reporte generado puede consultarse en:

`coverage/lcov-report/index.html`

La cobertura debe interpretarse de acuerdo con los archivos y componentes evaluados.

## 11. Integración continua

El proyecto utiliza GitHub para el control de versiones y herramientas de integración continua para automatizar verificaciones del código.

```mermaid
flowchart TD
    A[Equipo de desarrollo] --> B[Código fuente]
    B --> C[Repositorio GitHub]
    C --> D[Integración continua]
    D --> E[Instalación de dependencias]
    E --> F[Compilación]
    F --> G[Pruebas automatizadas]
    G --> H[Análisis de calidad]
    H --> I{Validaciones correctas}
    I -->|No| J[Corrección de incidencias]
    J --> B
    I -->|Sí| K[Revisión e integración]
    K --> L[Preparación de distribución]
```

Jenkins permite consultar el historial de ejecuciones y resultados de compilación.

SonarQube facilita la identificación de problemas de calidad, duplicaciones y cobertura.

La aprobación de una compilación no sustituye las pruebas funcionales realizadas en dispositivos físicos.

## 12. Configuración de Expo

El archivo app.json contiene la configuración de la aplicación.

| Propiedad | Valor |
|---|---|
| Nombre comercial | AquaSoft |
| Nombre configurado en Expo | CafeSoft |
| Slug | proyectoVini |
| Versión | 1.0.0 |
| Orientación | Vertical |
| Paquete Android | com.utvt.soft |
| Identificador iOS | com.utvt.cafesoft |
| Arquitectura nueva | Deshabilitada |

Algunos identificadores conservan la denominación histórica del proyecto para mantener la compatibilidad con su configuración existente.

## 13. Generación y distribución

El archivo eas.json define tres perfiles.

| Perfil | Finalidad |
|---|---|
| development | Compilación para desarrollo |
| preview | Distribución interna mediante APK |
| production | Generación de Android App Bundle |

### 13.1 Generación del APK

```bash
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

### 13.2 Generación del AAB

```bash
npx eas-cli build --platform android --profile production
```

Estos procedimientos requieren autorización sobre el proyecto de Expo y las credenciales correspondientes.

La existencia de los perfiles de compilación no implica que una nueva versión haya sido publicada en una tienda oficial.

## 14. Seguridad

El sistema incorpora mecanismos de autenticación mediante JWT y almacenamiento seguro del token.

Se recomienda:

- Utilizar HTTPS en producción.
- Mantener las credenciales fuera del repositorio.
- Validar los permisos de usuario en el backend.
- Evitar la publicación de tokens y contraseñas.
- Actualizar periódicamente las dependencias.
- Revisar los registros de errores.
- Evitar conexiones HTTP sin cifrado en producción.

## 15. Solución de problemas

| Problema | Posible solución |
|---|---|
| Error de conexión | Verificar la dirección de la API |
| Error HTTP 401 | Revisar credenciales y vigencia del token |
| Error HTTP 403 | Verificar roles y permisos |
| Error de dependencias | Ejecutar npm ci y Expo Doctor |
| Error de Metro | Limpiar la caché |
| No hay ruta en curso | Verificar asignación y aceptación de ruta |
| Error de compilación | Revisar EAS, dependencias y configuración |

## 16. Mantenimiento

El mantenimiento del sistema contempla la actualización de dependencias, corrección de incidencias, incorporación de nuevas funcionalidades y ejecución de pruebas de regresión.

Cada modificación debe registrarse mediante Git y revisarse antes de integrarse a la rama principal.

## 17. Conclusión

AquaSoft dispone de una arquitectura modular que facilita el mantenimiento y la evolución de la aplicación móvil.

La separación entre presentación, comunicación, lógica de negocio y persistencia permite desarrollar nuevas funcionalidades de manera organizada.

El uso de pruebas automatizadas, control de versiones e integración continua contribuye a mejorar la calidad y estabilidad del sistema.
