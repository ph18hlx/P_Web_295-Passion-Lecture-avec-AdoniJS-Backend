import app from '@adonisjs/core/services/app'
import { defineConfig } from '@adonisjs/cors'

/**
 * Règles CORS : quelles applications web (origines) peuvent appeler l'API depuis un navigateur.
 * Bruno et Postman ne sont pas concernés car ils ne passent pas par un navigateur.
 *
 * https://docs.adonisjs.com/guides/security/cors
 */
const corsConfig = defineConfig({
  // Active ou désactive la gestion du CORS
  enabled: true,

  // En développement : toutes les origines sont autorisées (le frontend Vite tourne sur
  // http://localhost:5173, un autre port que l'API)
  // En production : aucune origine n'est autorisée tant qu'on n'a pas ajouté l'adresse
  // du frontend dans la liste, par exemple ['https://passion-lecture.ch']
  origin: app.inDev ? true : [],

  // Verbes HTTP autorisés
  methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],

  // Autorise les en-têtes envoyés par le client (dont Authorization pour le token)
  headers: true,

  // En-têtes de la réponse accessibles par le navigateur
  exposeHeaders: [],

  // Autorise l'envoi des cookies et de l'en-tête Authorization
  credentials: true,

  // Durée (en secondes) pendant laquelle le navigateur garde en cache la réponse
  // à la requête de vérification (preflight)
  maxAge: 90,
})

export default corsConfig
