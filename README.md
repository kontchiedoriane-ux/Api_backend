# 📝 Blog Article API

Une API RESTful construite avec **Node.js**, **Express** et **SQLite** pour gérer les articles d'un blog. Elle permet de créer, lire, modifier, supprimer et rechercher des articles.

---

## 🚀 Fonctionnalités

- ✅ Lister tous les articles (avec filtres)
- ✅ Récupérer un article par son ID
- ✅ Créer un nouvel article
- ✅ Modifier un article existant
- ✅ Supprimer un article
- ✅ Rechercher des articles par mot-clé (titre ou contenu)
- ✅ Filtrer par **catégorie**, **auteur** ou **date**

---

## 🗂️ Structure du projet

```
blog-api/
├── config/
│   └── db.js                  # Connexion et initialisation de la base SQLite
├── models/
│   └── article_model.js       # Requêtes SQL (couche modèle)
├── controllers/
│   └── article_controller.js  # Logique métier (couche contrôleur)
├── routes/
│   └── article.js             # Définition des routes (couche vue/routage)
├── blog.db                    # Base de données SQLite (générée automatiquement)
├── app.js                     # Point d'entrée de l'application
├── .env                       # Variables d'environnement (à créer)
└── package.json
```

---

## ⚙️ Installation

### Prérequis

- [Node.js](https://nodejs.org/) v14 ou supérieur
- npm

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-utilisateur/blog-api.git
cd blog-api

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env
echo "PORT=3000" > .env

# 4. Démarrer le serveur
node app.js
```

Le serveur démarre sur `http://localhost:3000` 🎉

---

## 🛠️ Technologies utilisées

| Technologie     | Rôle                              |
|-----------------|-----------------------------------|
| Node.js         | Environnement d'exécution         |
| Express.js      | Framework web / routage           |
| better-sqlite3  | Base de données SQLite embarquée  |
| dotenv          | Gestion des variables d'env       |

---

## 📡 Endpoints de l'API

Base URL : `http://localhost:3000/api/articles`

### 📋 Lister tous les articles

```
GET /api/articles
```

**Paramètres de filtre (optionnels) :**

| Paramètre  | Type   | Description                        |
|------------|--------|------------------------------------|
| categorie  | string | Filtrer par catégorie              |
| auteur     | string | Filtrer par auteur                 |
| date       | string | Filtrer par date (format YYYY-MM-DD) |

**Exemple :**
```
GET /api/articles?categorie=tech&auteur=Alice
```

---

### 🔍 Rechercher des articles

```
GET /api/articles/search?query=mot-clé
```

Recherche dans le **titre** et le **contenu** des articles.

**Exemple :**
```
GET /api/articles/search?query=javascript
```

---

### 📄 Récupérer un article par ID

```
GET /api/articles/:id
```

**Exemple :**
```
GET /api/articles/1
```

---

### ➕ Créer un article

```
POST /api/articles
```

**Corps de la requête (JSON) :**

```json
{
  "titre": "Mon premier article",
  "contenu": "Contenu de l'article...",
  "auteur": "Alice",
  "categorie": "tech",
  "tags": "node, api, sqlite"
}
```

> ⚠️ `titre`, `contenu` et `auteur` sont **obligatoires**.

**Réponse (201) :**
```json
{
  "message": "Article créé avec succès",
  "id": 1
}
```

---

### ✏️ Modifier un article

```
PUT /api/articles/:id
```

**Corps de la requête (JSON) :**

```json
{
  "titre": "Titre mis à jour",
  "contenu": "Nouveau contenu...",
  "categorie": "actualité",
  "tags": "update, blog"
}
```

**Réponse (200) :**
```json
{
  "message": "Article modifié avec succès"
}
```

---

### 🗑️ Supprimer un article

```
DELETE /api/articles/:id
```

**Réponse (200) :**
```json
{
  "message": "Article supprimé avec succès"
}
```

---

## 🗄️ Structure de la base de données

La table `articles` est créée automatiquement au démarrage si elle n'existe pas.

| Colonne    | Type     | Description                          |
|------------|----------|--------------------------------------|
| id         | INTEGER  | Clé primaire auto-incrémentée        |
| titre      | TEXT     | Titre de l'article (obligatoire)     |
| contenu    | TEXT     | Contenu de l'article (obligatoire)   |
| auteur     | TEXT     | Auteur de l'article (obligatoire)    |
| date       | DATETIME | Date de création (auto)              |
| categorie  | TEXT     | Catégorie de l'article (optionnel)   |
| tags       | TEXT     | Tags associés (optionnel)            |

---

## 🔧 Variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
PORT=3000
```

---

## 📌 Codes de réponse HTTP

| Code | Signification                              |
|------|--------------------------------------------|
| 200  | Succès                                     |
| 201  | Ressource créée avec succès                |
| 400  | Requête invalide (paramètre manquant)      |
| 404  | Article non trouvé                         |
| 500  | Erreur interne du serveur                  |

---

## 💡 Exemples avec curl

```bash
# Créer un article
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"titre":"Test","contenu":"Bonjour monde","auteur":"Bob"}'

# Lister tous les articles
curl http://localhost:3000/api/articles

# Rechercher par mot-clé
curl "http://localhost:3000/api/articles/search?query=bonjour"

# Supprimer un article
curl -X DELETE http://localhost:3000/api/articles/1
```

---

## 🤝 Contribuer

Les contributions sont les bienvenues !

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/ma-fonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout de ma fonctionnalité'`)
4. Pushez la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.
