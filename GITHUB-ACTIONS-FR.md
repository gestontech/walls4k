# GitHub Actions — configuration complète de Walls 4K

Les workflows sont dans `.github/workflows/`.

## Workflows fournis

| Workflow | Déclenchement | Résultat |
|---|---|---|
| CI - Vérification Walls 4K | Push, pull request, lancement manuel | Installation, validation JSON et Expo Doctor |
| Android - APK de test | Manuel | Build Android de test via EAS (APK) |
| Android - AAB Play Store | Manuel | Build Android de production (.aab) |
| iOS - Build App Store | Manuel | Build iOS via EAS |
| Google Play - Envoyer en test interne | Manuel | Build AAB puis soumission à la piste interne Google Play |

## Étape 1 — Créer et lier le projet EAS (une seule fois)

Depuis un terminal dans le dossier du projet :

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build:configure
```

Si EAS demande de créer un projet, accepter. Cette opération lie le projet et ajoute normalement `extra.eas.projectId` dans `app.json`. **Commit et push le `app.json` modifié** avant de lancer les workflows de build.

## Étape 2 — Ajouter le secret Expo à GitHub

1. Ouvrir le dépôt GitHub.
2. Aller dans **Settings → Secrets and variables → Actions**.
3. Cliquer sur **New repository secret**.
4. Nom : `EXPO_TOKEN`.
5. Valeur : un jeton d'accès créé dans le compte Expo, section Access Tokens.

Ne jamais écrire ce jeton dans `App.js`, `app.json`, un commit ou un message public.

## Étape 3 — Configurer l'envoi Google Play (facultatif)

Pour utiliser le workflow de soumission automatique :

1. Dans Google Play Console, créer/configurer un compte de service API avec les autorisations nécessaires pour gérer les versions de l'application.
2. Télécharger la clé JSON privée du compte de service.
3. Ajouter tout le contenu du fichier JSON dans un secret GitHub nommé `PLAY_SERVICE_ACCOUNT_JSON`.
4. Vérifier que l'application `online.gestontech.walls4k` existe dans Play Console et que l'accès API est autorisé.

La première configuration Google Play/API peut nécessiter une action manuelle dans Play Console. Le workflow soumet uniquement à la piste **test interne**, pas à la production publique.

## Étape 4 — Lancer les workflows

Dans GitHub : **Actions → choisir le workflow → Run workflow**.

- Commencer par **CI - Vérification Walls 4K**.
- Lancer **Android - APK de test** pour obtenir un APK à installer et tester.
- Après tests, lancer **Android - AAB Play Store**.
- Pour une soumission en test interne, utiliser **Google Play - Envoyer en test interne**.
- Le workflow iOS nécessite un compte Apple Developer et la configuration des identifiants iOS dans EAS.

Les liens des builds sont consultables dans le tableau de bord EAS. Le workflow ne publie pas automatiquement l'application en production publique.

## Notes de sécurité et de publication

- Les secrets doivent être ajoutés dans GitHub Settings, jamais dans le dépôt.
- Ne pas ajouter le fichier `google-service-account.json` au dépôt. Il est créé temporairement pendant le workflow et supprimé ensuite.
- L'envoi sur Google Play peut échouer si la fiche, les déclarations, la piste de test ou les accès du compte de service ne sont pas configurés.
- Un build réussi ne signifie pas que Google a approuvé l'application.
- Le dépôt doit contenir le `projectId` EAS après `eas build:configure` avant les builds distants.

## Workflow F-Droid
Le workflow `F-Droid - Contrôle des sources et métadonnées` vérifie la licence MIT, le modèle YAML et les fiches Fastlane FR/EN. Il ne publie pas l'application dans F-Droid et ne prétend pas compiler un APK F-Droid : le projet doit d'abord disposer d'un Android Gradle natif et d'une recette reproductible hors ligne. Voir `fdroid/README-FR.md`.
