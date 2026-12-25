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

export const semester = [
  {
    id: 'cloud',
    title: 'Virtualisation & cloud',
    description: 'Machines virtuelles, conteneurs, réseau et gestion des accès dans OCI.',
    technologies: ['Oracle Cloud (OCI)', 'Docker', 'Docker Compose', 'VirtualBox'],
  },
  {
    id: 'data',
    title: 'Machine learning',
    description: 'Implémenter des modèles de régression et de classification, puis évaluer leurs prédictions.',
    technologies: ['Python', 'NumPy', 'scikit-learn', 'Jupyter'],
  },
  {
    id: 'web',
    title: 'Développement & conception',
    description: 'Développer des API REST et structurer des applications avec UML et les design patterns.',
    technologies: ['Node.js', 'React', 'Java', 'UML'],
  },
  {
    id: 'database',
    title: 'Données & NoSQL',
    description: 'Manipuler des documents MongoDB, explorer Redis et valider des documents XML.',
    technologies: ['MongoDB', 'Redis', 'XML', 'DTD / XSD'],
  },
]
