# Sumadora — React + Flask

Una app simple que suma dos números. Frontend en **React (Vite)**, backend en **Python (Flask)**.

```
suma-app/
├── backend/          # API Flask
│   ├── app.py
│   └── requirements.txt
├── frontend/         # App React
│   ├── src/
│   ├── index.html
│   └── package.json
└── render.yaml        # Blueprint para desplegar ambos servicios en Render
```

## 1. Probarlo en tu computadora

### Backend (Flask)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate      # En Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Esto levanta la API en `http://localhost:5000`. Puedes probarla con:

```bash
curl -X POST http://localhost:5000/api/sumar \
  -H "Content-Type: application/json" \
  -d '{"numero1": 4, "numero2": 5}'
```

### Frontend (React)

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. Escribe dos números y presiona "SUMAR =".

## 2. Subirlo a GitHub

```bash
cd suma-app
git init
git add .
git commit -m "Primera versión: sumadora con React y Flask"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/suma-app.git
git push -u origin main
```

(Crea antes el repositorio vacío en GitHub, sin README, para que el push no tenga conflictos.)

## 3. Desplegarlo en Render

Tienes dos formas de hacerlo:

### Opción A — Blueprint automático (recomendado)

1. Entra a [render.com](https://render.com) e inicia sesión con GitHub.
2. Click en **New +** → **Blueprint**.
3. Elige tu repositorio `suma-app`. Render detectará el archivo `render.yaml` y creará **dos servicios**: `suma-backend` y `suma-frontend`.
4. Acepta y espera a que ambos terminen de compilar.
5. Cuando `suma-backend` esté listo, copia su URL pública (algo como `https://suma-backend.onrender.com`).
6. Ve al servicio `suma-frontend` → **Environment** → agrega la variable `VITE_API_URL` con esa URL → guarda (esto dispara un nuevo build).

### Opción B — Manual, servicio por servicio

**Backend:**
1. New + → **Web Service** → conecta el repo.
2. Root Directory: `backend`
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `gunicorn app:app`

**Frontend:**
1. New + → **Static Site** → conecta el repo.
2. Root Directory: `frontend`
3. Build Command: `npm install && npm run build`
4. Publish Directory: `dist`
5. Agrega la variable de entorno `VITE_API_URL` apuntando a la URL del backend (paso anterior).

Cuando ambos estén desplegados, abre la URL del sitio estático (`suma-frontend`) y tu sumadora ya estará funcionando en línea. 🎉

## Notas

- El plan gratuito de Render "duerme" el backend tras un rato de inactividad; la primera petición después de dormir puede tardar unos segundos en responder.
- CORS ya está habilitado en el backend (`flask-cors`) para que el frontend, en otro dominio, pueda llamarlo sin problema.
