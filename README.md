# Walls 4K — application native iOS & Android

Cette version est une application React Native / Expo. Ce n'est pas un site web ni une PWA.

## Fonctionnalités incluses
- Catalogue de 300 fonds graphiques générés dans l'application, en 5 catégories.
- Recherche, favoris, surprise et aperçu plein écran.
- Aperçu animé avec effets de mouvement.
- Export d'une image PNG haute résolution (2160 × 3840) vers la galerie du téléphone.
- Interface mobile sombre premium.

## Pré-requis
Node.js 20+, npm, un compte Expo (gratuit pour commencer).
Pour compiler iOS localement : macOS + Xcode. Un iPhone ne peut pas compiler directement un fichier IPA avec Xcode.
Pour compiler Android localement : Android Studio + Android SDK. EAS Build peut aussi compiler dans le cloud.

## Démarrer
```bash
npm install
npx expo start
```
Scanner le QR code avec Expo Go pour tester le rendu (certaines fonctions natives nécessitent un development build).

## Android APK
```bash
npm install
npx eas login
npx eas build:configure
npx eas build --platform android --profile preview
```
Le profil preview est configuré pour produire un APK installable.

## iOS
```bash
npx eas build --platform ios --profile production
```
Une distribution sur iPhone nécessite un compte Apple Developer payant pour TestFlight/App Store. Pour un test local sur iPhone, utiliser Expo Go ou un development build avec un Mac.

## Identifiants
Le bundle ID configuré est `online.gestontech.walls4k`. Vérifie qu'il est disponible et remplace-le si nécessaire avant publication.
Le champ `projectId` dans `app.json` doit être remplacé par celui généré par `eas build:configure`.

## Limites connues
- Les fonds fournis sont des compositions graphiques procédurales, pas une collection de photos externes.
- L'animation est un aperçu vivant dans l'application. Cette première version n'installe pas automatiquement un Live Wallpaper système : Android demande un service natif de fond animé, et iOS demande un média Live Photo compatible et une action de l'utilisateur.
- Le bouton d'enregistrement sauvegarde une image fixe de haute résolution dans la photothèque.

## MIT license and F-Droid preparation
The application source is licensed under MIT; see `LICENSE`. F-Droid preparation metadata and Fastlane store listings (French and English) are included under `fdroid/` and `fastlane/`.

F-Droid submission is **not ready yet**: this managed Expo project does not currently include a native Gradle Android project or a verified reproducible offline build recipe. The YAML file is a template, not a validated F-Droid build definition. See `fdroid/README-FR.md`.
