## INTIA Assurance – Plateforme de gestion

Application full-stack (Django REST + React) permettant à INTIA d’administrer ses clients, polices d’assurance et indicateurs clés pour les succursales de Douala et Yaoundé.

### 1. Pré-requis
- Python 3.11+
- Node.js 20.19+ 
- Git

### 2. Installation backend (API Django)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Endpoints exposés sous `http://localhost:8000/api/`. Les succursales par défaut sont créées via la migration `0002_seed_branches`.

### 3. Installation frontend (React)
```bash
cd frontend
npm install
npm run dev
```
L’application est accessible sur `http://localhost:5173/` et consomme automatiquement l’API Django (configurable via `VITE_API_URL`).

### 4. Tests
- Backend : `cd backend && ..\.venv\Scripts\python manage.py test`
- Frontend : `cd frontend && npm run build` (vérifie également le lint Vite).  
Le plan de test détaillé se trouve dans `docs/TestPlan_INTIA.txt`.

### 5. Déploiement recommandé
1. **Backend**
   - Configurer les variables d’environnement (SECRET_KEY, DEBUG=0, ALLOWED_HOSTS, base PostgreSQL).
   - Utiliser gunicorn/uvicorn derrière Nginx ou un service PaaS (Replit, Railway, Render).
   - Exécuter `python manage.py collectstatic` et appliquer les migrations.
2. **Frontend**
   - `npm run build` puis déployer le contenu du dossier `dist/` sur un hébergeur statique (Vercel, Netlify, bucket S3 + CloudFront).
3. **Intégration continue**
   - Pipeline GitHub Actions : `pip install -r requirements.txt && python manage.py test` puis `npm ci && npm run build`.


### 6. Documentation
Tous les documents exigés se trouvent dans le dossier `docs/` :
- `Specifications_INTIA.txt`
- `TestPlan_INTIA.txt`

### 7. Organisation du dépôt
```
Doc-INTIA/
├── backend/      # Projet Django
├── frontend/     # Application React (Vite)
├── docs/         # Livrables de conception, tests, monitoring
└── README.md     # Procédure d’installation et de déploiement
```

Pour toute évolution (authentification, reporting avancé, intégration SI internes), créer une nouvelle branche Git et suivre le plan de tests avant fusion.

