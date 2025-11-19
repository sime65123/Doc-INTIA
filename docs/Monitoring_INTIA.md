## Plan de monitoring INTIA

1. **Supervision applicative**
   - Déployer le backend derrière un reverse proxy (Nginx) avec health check `/api/policies/dashboard/`.
   - Configurer un outil d’uptime (UptimeRobot, BetterStack) pour interroger l’endpoint toutes les 5 minutes et envoyer une alerte e-mail/SMS en cas d’échec.

2. **Journalisation**
   - Activer `django.utils.log` pour écrire les erreurs dans un fichier tournant (RotatingFileHandler) ou dans un service centralisé (Papertrail, Logtail).
   - Conserver les journaux applicatifs pendant 30 jours pour reconstitution des incidents.

3. **Metrics**
   - Ajouter un collecteur léger (Prometheus exporter ou health middleware) qui expose : latence moyenne des requêtes API, nombre de créations de polices par heure.
   - Intégrer un tableau de bord Grafana ou DataDog pour visualiser ces métriques et définir des seuils (latence > 1 s, erreurs 5xx > 2%).

4. **Front-end**
   - Surveiller la disponibilité des assets statiques via un check HTTP dédié (ex : `https://app.intia.cm/health.txt`).
   - Activer une solution RUM (Sentry performance ou Vercel Analytics) pour détecter les erreurs JavaScript côté utilisateur.

5. **Procédure d’alerte**
   - Escalade en 3 niveaux : Support N1 (équipe succursale) → N2 (équipe dev) → N3 (hébergeur).
   - Temps de réaction cible : < 15 minutes pour incident majeur (API down).

