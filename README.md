# 🚌 Bus Reservation App (Alsa Clone)

Este proyecto es un clon funcional de la plataforma de reserva de billetes de autobús como Alsa, desarrollado con tecnologías modernas de web. Simula el flujo completo de compra, desde la búsqueda de viajes hasta el pago final.

## 🚀 Tecnologías Utilizadas

### Frontend

- **React**: Biblioteca principal para la construcción de la interfaz de usuario.
- **Vite**: Entorno de desarrollo rápido y ligero.
- **Tailwind CSS**: Framework de utilidades para el diseño y estilado.
- **Lucide React**: Conjunto de iconos vectoriales.

### Backend

- **Node.js**: Entorno de ejecución para el servidor.
- **Express**: Framework para la creación de la API REST.
- **CORS**: Middleware para permitir peticiones cruzadas entre cliente y servidor.

## ✨ Características Principales

1.  **Buscador de Viajes**:
    - Selección de Origen y Destino con desplegables personalizados.
    - Selector de Fecha.
    - Control de pasajeros por tipo (Adulto, Joven, Niño, etc.).

2.  **Resultados de Búsqueda**:
    - Listado de viajes disponibles filtrados por origen y destino.
    - Visualización de horarios, precios y duración.

3.  **Selección de Asientos**:
    - Mapa visual del autobús.
    - Selección interactiva de asientos.
    - **Validación**: Límite de asientos basado en el número de pasajeros seleccionados.

4.  **Flujo de Reserva (Wizard)**:
    - **Paso 1**: Selección de viaje y asientos.
    - **Paso 2**: Añadir Extras (Equipaje, Mascotas, Seguros).
    - **Paso 3**: Datos de los Pasajeros (Formularios dinámicos).
    - **Paso 4**: Pago (Simulación de tarjeta/Paypal y donación).

5.  **Resumen de Compra**:
    - Recuadro lateral "sticky" que actualiza el precio total en tiempo real según los asientos y extras seleccionados.

## 🛠️ Instalación y Ejecución

El proyecto consta de dos partes: Cliente (Frontend) y Servidor (Backend). Necesitas dos terminales para ejecutar ambas partes simultáneamente.

### Prerequisitos

- Node.js instalado (versión 14 o superior).

### 1. Configurar el Servidor (Backend)

En una terminal:

```bash
cd server
npm install    # Instalar dependencias
node server.js # Iniciar el servidor (Puerto 5000)
```

### 2. Configurar el Cliente (Frontend)

En una segunda terminal:

```bash
cd client
npm install    # Instalar dependencias
npm run dev    # Iniciar la aplicación (Puerto 5173 por defecto)
```

### 3. Usar la Aplicación

Abre tu navegador en `http://localhost:5173`.

## 📍 Rutas de Ejemplo (Mock Data)

El servidor utiliza datos simulados. Algunas rutas funcionales para probar son:

- **Sevilla (Plaza De Armas)** ↔ **Mérida**
- **Sevilla (Plaza De Armas)** ↔ **Madrid (Estación Sur)**
- **Málaga** ↔ **Granada**
- **Sevilla (Plaza De Armas)** ↔ **Huelva**
- **Sevilla (Plaza De Armas)** ↔ **Lisboa (Oriente)**

## 📷 Estado del Proyecto

El proyecto se encuentra en una fase funcional avanzada, permitiendo realizar todo el flujo de "compra" sin transacciones reales. Se han implementado validaciones clave como el límite de asientos y formularios obligatorios.
