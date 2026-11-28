
# AquaSoft – Aplicación móvil

## Descripción del proyecto

AquaSoft es un sistema de gestión de agua purificada diseñado para optimizar los procesos administrativos, comerciales y operativos de una empresa dedicada a la distribución de garrafones.

La aplicación móvil facilita la administración de productos, el seguimiento de pedidos, la gestión de rutas de reparto, el control de cargas y el registro de ventas.

El sistema se comunica con una API REST desarrollada en Java mediante Spring Boot, permitiendo consultar y actualizar información de manera centralizada.

## Funcionalidades principales

- Inicio de sesión y registro de usuarios.
- Acceso a funcionalidades según el rol asignado.
- Administración de productos y categorías.
- Gestión de insumos, lotes y proveedores.
- Consulta y aceptación de cargas.
- Consulta de rutas asignadas.
- Seguimiento de pedidos y entregas.
- Registro de ventas.
- Consulta de reportes.
- Administración de usuarios.
- Gestión del perfil.
- Configuración del sistema.

## Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| React Native | Desarrollo de la aplicación móvil |
| Expo SDK 54 | Entorno de desarrollo y ejecución |
| React 19.1 | Construcción de interfaces |
| React Navigation | Navegación entre pantallas |
| Axios | Comunicación con la API REST |
| Expo Secure Store | Almacenamiento del token JWT |
| Spring Boot | Servicios del backend |
| PostgreSQL | Persistencia de información |
| Jest | Ejecución de pruebas automatizadas |
| GitHub | Control de versiones |
| Jenkins | Integración continua |
| EAS Build | Generación de paquetes de distribución |

## Requisitos de instalación

- Node.js 20.19.4 o superior compatible con Expo SDK 54.
- npm.
- Git.
- Visual Studio Code.
- Dispositivo Android o emulador.
- Expo Go compatible con SDK 54 o una compilación de desarrollo.
- Acceso al backend de AquaSoft.

## Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/alanronaldosc-dev/CafeSoft_ReactNative.git
```

Ingresar al directorio:

```bash
cd CafeSoft_ReactNative
```

Instalar las dependencias:

```bash
npm ci
```

## Configuración de la API

La conexión con el servidor se configura en:

`src/config/api.js`

La constante BASE_URL debe contener la dirección del backend correspondiente al entorno de ejecución.

Ejemplo para un servidor local:

```javascript
export const BASE_URL =
  "http://IP_DEL_SERVIDOR:8080/api";
```

Cuando se utiliza un dispositivo físico, este debe tener acceso a la red donde se encuentra el servidor.

Para producción se recomienda utilizar una dirección HTTPS autorizada.

## Ejecución de la aplicación

```bash
npx expo start
```

El código QR generado puede escanearse mediante una versión compatible de Expo Go, cuando las funcionalidades utilizadas sean compatibles con dicho entorno.

## Validación y pruebas

Verificación de dependencias:

```bash
npx expo-doctor
```

Ejecución de pruebas automatizadas:

```bash
npm test -- --runInBand
```

Generación del reporte de cobertura:

```bash
npm test -- --coverage --runInBand
```

## Generación del APK

La configuración de distribución se encuentra en el archivo eas.json.

```bash
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

Se requiere acceso autorizado al proyecto de Expo y disponer de las credenciales de compilación correspondientes.

## Documentación

- [Manual técnico](docs/Manual_Tecnico.md)
- [Manual de usuario](docs/Manual_Usuario.md)

## Seguridad

La aplicación utiliza autenticación mediante JWT y almacenamiento seguro del token de sesión.

Las credenciales privadas, contraseñas, tokens y configuraciones particulares del entorno no deben publicarse en el repositorio.

## Versión del proyecto

Versión: 1.0.0

Proyecto académico de desarrollo de software – AquaSoft.

Universidad Tecnológica del Valle de Toluca.
