const express = require('express');
const router = express.Router();
const controller = require('../controllers/article.controller');

// Recherche d'un article
router.get('/search', controller.searchArticles);

// Récupérer tous les articlesss
router.get('/', controller.getArticles);

// Récupérer un article par ID
router.get('/:id', controller.getArticleById);

// Créer un article 
router.post('/', controller.createArticle);

// Modifier un article
router.put('/:id', controller.updateArticle);

// Supprimer un article
router.delete('/:id', controller.deleteArticle);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Articles
 *   description: Gestion des articles
 */

/**
 * @swagger
 * /blocks:
 *   get:
 *     summary: Récupère tous les blogs
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: Succès
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 */
router.get('/blocks', blogControllers.getArticles);  // ← Route GET

/**
 * @swagger
 * /blocks/{id}:
 *   get:
 *     summary: Rechercher un blog par ID
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Succès
 *       404:
 *         description: Block non trouvé
 */
router.get('/blocks/:id', blogControllers.getArticle);  // ← Route GET par ID

/**
 * @swagger
 * /blocks:
 *   post:
 *     summary: Crée un blog
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               author:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Block créé
 */
router.post('/blocks', blogControllers.createArticle);  // ← Route POST (à ajouter)

/**
 * @swagger
 * /blocks/{id}:
 *   put:
 *     summary: Modifier un blog
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Block modifié
 */
router.put('/blocks/:id', blogControllers.updateArticle);  // ← Route PUT

/**
 * @swagger
 * /blocks/{id}:
 *   delete:
 *     summary: Supprime un blog
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *      http://localhost:3000/   name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Block supprimé
 */
router.delete('/blocks/:id', blogControllers.deleteArticle);  // ← Route DELETE

module.exports = router;