# Générer un APK (build cloud EAS)

`eas.json` définit deux profils Android qui produisent un **.apk** installable directement :

| Profil | Usage |
|---|---|
| `preview` | APK autonome (JS embarqué) pour tester sur téléphone. **Ne marche pas sans serveur Metro** : c'est une vraie app. |
| `development` | Development client (nécessite `pnpm start`), utile pour déboguer. |

Identifiant Android : `com.mukadi2.agileboard` (`app.json` > `android.package`). Il ne doit plus changer une fois publié, et il sert à créer l'ID client Google Android (voir plus bas).

## Étapes (à faire une fois)

Utiliser `pnpm dlx eas-cli@latest` (ou installer une fois : `pnpm add --global eas-cli`, puis `eas …`).

1. **Compte Expo** : créer un compte sur https://expo.dev puis `eas login`.
2. **Lier le projet** : `eas init` (écrit `extra.eas.projectId` dans `app.json` : à commiter).
3. **Envoyer les variables du `.env` vers EAS** (le `.env` est ignoré par git, donc invisible pour le build cloud ; sans cette étape l'APK serait construit **sans** la config Firebase) :
   ```bash
   eas env:push preview --path .env
   ```
   Vérifier : `eas env:list --environment preview`.
   ⚠️ Toutes les variables `EXPO_PUBLIC_*` finissent dans le code de l'APK, donc lisibles par quiconque l'a. Cela inclut `EXPO_PUBLIC_GITHUB_CLIENT_SECRET` : acceptable pour un exposé, pas en production.
4. **Lancer le build** :
   ```bash
   eas build --platform android --profile preview
   ```
   À la fin, EAS donne un lien et un QR code de téléchargement de l'APK (compter 10 à 20 minutes). Ouvrir le lien sur le téléphone, autoriser « installer des applications inconnues ».

## Connexion Google dans l'APK

Google refuse la connexion sans ID client Android correspondant à l'app signée :

1. Récupérer l'empreinte SHA-1 du keystore géré par EAS : `eas credentials` > Android > build profile `preview` (EAS génère le keystore au premier build).
2. Google Cloud Console > Identifiants > **Créer un ID client OAuth** > *Android* : nom du package `com.mukadi2.agileboard` + SHA-1.
   (Alternative : ajouter l'app Android dans Firebase avec ce package et ce SHA-1, Firebase crée l'ID client.)
3. Renseigner `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` dans `.env`, refaire `eas env:push preview --path .env`, puis relancer le build.

Email/mot de passe fonctionne sans cette étape. Pour GitHub, le callback de l'OAuth App doit rester `exposegl://auth/github` (le schéma est embarqué dans l'APK).

## Dépannage

| Symptôme | Cause probable |
|---|---|
| APK qui affiche « Configuration Firebase manquante » | Variables non poussées vers l'environnement `preview` (étape 3) |
| `EAS project not configured` | `eas init` non fait |
| Google : erreur 400 / `redirect_uri` | ID client Android absent ou SHA-1 incorrect |
| Build en échec | Lire les logs sur expo.dev > projet > Builds |

Build local (sans cloud) : exige JDK 17 + Android SDK (`pnpm exec expo run:android --variant release`) ; non utilisé ici.
