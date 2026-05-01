# TaskSync 🚀

Aplicación web colaborativa de gestión de tareas en tiempo real usando Angular, Axios y Socket.IO.

---

## 📦 Tecnologías utilizadas

- Angular
- Node.js
- Express
- Socket.IO
- Axios

---

## ⚙️ Instalación

### 1. Clonar repositorio

git clone <tu-repo>
cd tasksync-proyecto

---

### 2. Backend

cd tasksync-server
npm install
node server.js

Servidor en:
http://localhost:3000

---

### 3. Frontend

cd ../tasksync
npm install
ng serve

Aplicación en:
http://localhost:4200

---

## 🔁 Funcionalidades

- Crear tareas (Axios)
- Eliminar tareas
- Marcar como completadas
- Actualización en tiempo real (Socket.IO)
- Sin recargar la página

---

## 🔌 Eventos en tiempo real

- taskAdded
- taskUpdated
- taskDeleted

---

## 🧠 Integración

Axios se usa para operaciones CRUD.
Socket.IO permite sincronización en tiempo real entre clientes.

---

## 📸 Evidencias

### 🟢 Aplicación en ejecución

Vista de la aplicación en dos pestañas (dos clientes):

<p>
  <img src="screenshots/1.png" width="45%">
  <img src="screenshots/2.png" width="45%">
</p>

---

### 🔁 Tiempo real (sin recargar)

Al crear una tarea en un cliente, aparece automáticamente en el otro:

<p>
  <img src="screenshots/2.png" width="45%">
  <img src="screenshots/3.png" width="45%">
</p>

---

### ✔ Tarea completada en tiempo real

Al marcar la tarea como completada, se refleja en ambos clientes:

<p>
  <img src="screenshots/4.png" width="45%">
  <img src="screenshots/5.png" width="45%">
</p>