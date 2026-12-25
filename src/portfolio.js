export const profile = {
  name: 'Abdessamad Lamghili',
  email: 'Abdessamadlamghili2005@gmail.com',
  github: 'https://github.com/AbdessamadLamghili',
  linkedin: 'https://www.linkedin.com/in/abdessamad-lamghili/',
}

export const projects = [
  {
    id: 'cloud',
    title: 'CloudPredict',
    category: 'Cloud · Machine learning',
    description: 'Prévoir la charge CPU d’une machine virtuelle à cinq minutes et simuler des décisions d’autoscaling et de placement.',
    details: 'Projet d’équipe avec un tableau de bord React et une API FastAPI qui exécute le modèle de régression Ridge. J’ai travaillé sur l’intégration de l’application web.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'NumPy'],
    url: 'https://github.com/BadWiX505/CloudPredict/tree/feature/cloudpredict-app/app',
  },
  {
    id: 'stock',
    title: 'Gestion de stock prédictive',
    category: 'Data · API',
    description: 'Suivre un inventaire, prévoir les mouvements de stock et calculer quand passer une nouvelle commande.',
    details: 'L’interface Streamlit consomme une API FastAPI. Les prévisions utilisent l’historique des transactions, avec un calcul du point de commande et de la quantité économique à commander.',
    technologies: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn'],
    url: 'https://github.com/AbdessamadLamghili/Inventory-Management-System-with-Predictive-Analytics',
  },
  {
    id: 'java',
    title: 'PayOffice',
    category: 'Java · Application de bureau',
    description: 'Gérer les frais d’inscription universitaire dans une application de bureau, de l’import des étudiants au suivi des paiements.',
    details: 'Le projet associe une interface JavaFX, une logique métier séparée et l’import des étudiants depuis un fichier CSV. Les diagrammes UML sont inclus dans le dépôt.',
    technologies: ['Java', 'JavaFX', 'Maven', 'UML'],
    url: 'https://github.com/AbdessamadLamghili/PayOffice',
  },
]

export const achievements = [
  {
    id: 'mongodb-crud',
    date: '2026-12-24',
    type: 'Badge',
    title: 'CRUD Operations in MongoDB',
    description: 'MongoDB University · Création, recherche, mise à jour et suppression de documents.',
    url: 'https://learn.mongodb.com/courses/crud-operations-in-mongodb/',
    linkLabel: 'Voir le programme',
  },
  {
    id: 'oci-foundations',
    date: '2026-12-11',
    type: 'Certification',
    title: 'OCI Foundations Associate',
    description: 'Oracle Cloud Infrastructure · Calcul, réseau, stockage et gestion des accès.',
  },
]
