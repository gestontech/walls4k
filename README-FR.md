# Walls 4K — paquet de préparation Google Play

## État
Projet source React Native / Expo pour Android et iOS. Le profil de production est configuré pour générer un Android App Bundle (.aab). Ce ZIP ne contient pas de binaire compilé ni de signature Google Play : ils doivent être produits dans votre compte EAS avec vos identifiants.

## Fonctionnalités actuelles
- 300 compositions graphiques procédurales réparties en 5 catégories.
- Recherche, favoris (session courante), découverte et suggestion aléatoire.
- Aperçu plein écran et aperçu animé dans l'application.
- Export PNG 2160 × 3840 vers la photothèque.
- Écran de confidentialité intégré à l'application.
- Pas de compte, publicité, analytics ni transfert serveur dans cette version.

## Important : nature du contenu
Les fonds sont générés par des dégradés et formes graphiques dans l'application. Ce ne sont pas 300 photographies téléchargées depuis une banque d'images.
L'animation est un aperçu dans l'application, pas un Live Wallpaper Android système. Ne présentez pas cette fonction comme un fond animé système dans la fiche Play.

## Prérequis
- Node.js 20 ou plus récent.
- Compte Expo / EAS.
- Compte Google Play Console développeur (frais d'inscription Google).
- Une adresse web publique HTTPS pour héberger PRIVACY-POLICY.html. La politique doit être consultable sans connexion et sans géoblocage.
- Une adresse de contact active.

## Automatisation GitHub Actions

Le dossier `.github/workflows/` contient les automatisations suivantes :
- CI à chaque push et pull request (installation, vérification JSON et Expo Doctor).
- Build manuel Android APK de test.
- Build manuel Android AAB de production.
- Build manuel iOS via EAS.
- Build Android puis soumission à la piste Google Play de test interne.

Consulter `GITHUB-ACTIONS-FR.md` pour lier le projet EAS, configurer les secrets GitHub et lancer chaque workflow. Il faut notamment ajouter `EXPO_TOKEN` dans les secrets du dépôt. Pour la soumission Google Play, ajouter aussi `PLAY_SERVICE_ACCOUNT_JSON`.

## Préparer et tester
```bash
npm install
npx expo-doctor
npx expo start
```
Tester sur de vrais appareils Android avant publication, notamment l'enregistrement d'images, les autorisations et les différentes tailles d'écran.

## Créer le projet EAS
```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
```
Cette commande crée l'identifiant de projet EAS et met à jour la configuration locale. Vérifier ensuite `app.json`.

## Générer l'AAB de production
```bash
npx eas-cli@latest build --platform android --profile production
```
EAS produira un fichier `.aab` signé avec les identifiants gérés par EAS. Téléchargez le résultat depuis le lien de build EAS.

## Publication Play Console
1. Créer l'application dans Play Console et choisir le nom, la langue et le type d'application.
2. Héberger PRIVACY-POLICY.html à une URL HTTPS publique, puis renseigner cette URL dans Play Console.
3. Importer l'AAB dans une piste de test interne.
4. Remplir la fiche Play avec PLAY-STORE/description-fr.txt et des captures réelles.
5. Remplir la section Sécurité des données conformément au comportement réellement compilé : pas de collecte/transfert par l'application dans cette version, accès à la photothèque uniquement pour enregistrer.
6. Compléter classification du contenu, public cible, annonces (aucune), accès à l'application (aucun compte), coordonnées du développeur et pays de distribution.
7. Vérifier toutes les déclarations et envoyer en examen.

## Politique Android actuelle
La configuration demande `targetSdkVersion 36`, car les nouvelles applications et mises à jour soumises à Google Play à partir du 31 août 2026 doivent cibler Android 16 / API 36 ou supérieur. Confirmer les exigences dans Play Console au moment du dépôt.

## Limites / éléments à finaliser
- La politique de confidentialité doit être publiée sur un URL HTTPS public ; le fichier HTML seul dans le ZIP ne suffit pas.
- Il faut créer et fournir les captures d'écran et l'image de présentation de la fiche Play.
- Il faut créer votre projet EAS et générer l'AAB ; aucun build n'a été exécuté ici.
- La déclaration Sécurité des données doit être confirmée après audit du binaire final et des dépendances.
- Les favoris ne sont pas encore synchronisés ni persistés après désinstallation ; ils sont gardés dans l'état de l'application.
- Les fonds animés ne sont pas appliqués automatiquement au système Android.

## Licence MIT et F-Droid
Le code du projet est distribué sous licence MIT ; voir `LICENSE`. Les métadonnées de préparation F-Droid et les fiches Fastlane FR/EN sont dans `fdroid/` et `fastlane/`. Le workflow `.github/workflows/fdroid-source-check.yml` vérifie la licence, le modèle YAML et les métadonnées de boutique.

**F-Droid n'est pas encore prêt pour soumission** : le projet actuel ne contient pas de dossier Android Gradle natif et ne dispose pas encore d'une recette de compilation reproductible hors ligne. Le fichier YAML fourni est un modèle à compléter, pas une déclaration d'acceptation ni une recette de build validée. Lire `fdroid/README-FR.md` avant toute soumission.
