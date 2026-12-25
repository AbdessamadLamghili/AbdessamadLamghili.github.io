# Portfolio d’Abdessamad Lamghili

Portfolio React et Vite, publié sur [GitHub Pages](https://abdessamadlamghili.github.io/).

## Mettre à jour le contenu

Le fichier `src/portfolio.js` contient les projets sélectionnés et la liste `achievements`. Pour ajouter une réalisation, ajouter une entrée avec un identifiant unique, sa date au format `AAAA-MM-JJ`, son type, son titre et une courte description. Les champs `url` et `linkLabel` sont facultatifs. Le site classe les entrées par date et affiche les plus anciennes dans « Voir les réalisations précédentes ».

Les technologies des projets se renseignent dans leur liste `technologies`.

## Développement et publication

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run deploy
```

`npm run deploy` publie le build sur la branche `gh-pages` avec un accès Git au dépôt. Le formulaire utilise `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` et `VITE_EMAILJS_PUBLIC_KEY` depuis l’environnement ou un fichier `.env.local`. Sans cette configuration, le bouton ouvre le client e-mail.
