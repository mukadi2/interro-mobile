# Écrans et composants

## Parcours

| Route | Fichier | Rôle |
|---|---|---|
| `/login` | `src/app/(auth)/login.tsx` | Connexion Email + boutons Google / GitHub (OAuth + Firebase) |
| `/register` | `src/app/(auth)/register.tsx` | Inscription (nom, email, mot de passe) |
| `/` | `src/app/(app)/(tabs)/index.tsx` | Accueil : compteurs cliquables, barre d'avancement des tickets, accès Équipe, déconnexion |
| `/projects` | `(tabs)/projects.tsx` | Liste des projets (+ bouton « + ») |
| `/sprints` | `(tabs)/sprints.tsx` | Liste des sprints, nom du projet, statut |
| `/tickets` | `(tabs)/tickets.tsx` | Liste des tickets : état, priorité, assigné |
| `/bugs` | `(tabs)/bugs.tsx` | Liste des bugs : miniature, sévérité, ticket lié |
| `/team` | `(app)/team.tsx` | Liste des membres et rôles |
| `/forms/project` | `(app)/forms/project.tsx` | CRUD projet |
| `/forms/sprint` | `forms/sprint.tsx` | CRUD sprint (choix du projet, date, statut) |
| `/forms/ticket` | `forms/ticket.tsx` | CRUD ticket (priorité, assigné, état) |
| `/forms/bug` | `forms/bug.tsx` | CRUD bug (sévérité, ticket lié, capture via galerie) |
| `/forms/member` | `forms/member.tsx` | CRUD membre (rôle) |

Appui sur une carte de liste = ouvrir le formulaire en modification (`?id=`). Bouton « + » = création.

## Composants UI (`src/components/ui`)

| Composant | Usage |
|---|---|
| `ListScreen` | Gabarit de toutes les listes : chargement, erreur, état vide, FAB « + », navigation vers le formulaire. Props clés : `items`, `renderItem`, `itemHref`, `createHref`, `inTabs` |
| `FormScreen` | Gabarit des formulaires : défilement, clavier, bouton Créer/Enregistrer, bouton Supprimer si `onDelete` |
| `Field` | Champ texte avec label et message d'erreur (`multiline` pour zone de texte) |
| `Chips` | Sélecteur à choix unique (énumérations, et références vers d'autres collections) |
| `DateField` | Sélecteur de date (`@react-native-community/datetimepicker`), valeur au format `yyyy-mm-dd` |
| `Button` | `variant` : `primary` / `secondary` / `danger`, `loading` |
| `Badge` | Pastille colorée (statut, priorité, rôle) |
| `ScreenTitle` | Titre des écrans d'onglets (les onglets natifs n'ont pas d'en-tête) |

## Ajouter une nouvelle liste + formulaire (recette)

1. Ajouter le type dans `src/types/models.ts`.
2. Créer `src/services/<nom>.ts` : `export const <nom>Service = createCrudService<Type>('<nom>')`.
3. Créer la liste en copiant `projects.tsx` (utilise `useCollection` + `ListScreen`).
4. Créer le formulaire en copiant `forms/project.tsx` (utilise `FormScreen`, `Field`, `Chips`…).
5. Ajouter un onglet dans le tableau `TABS` de `src/app/(app)/(tabs)/_layout.tsx` (5 maximum sur Android : sinon passer par un écran comme `team`).

## Validation des formulaires

Chaque formulaire vérifie ses champs obligatoires dans `save()` et affiche l'erreur sous le champ (`error=`).
Champs obligatoires : projet (nom, technologie), sprint (projet, objectif), ticket (titre), bug (description), membre (nom ; email valide s'il est rempli).

5 bis. Ajouter la collection à `firestore.rules` (liste `['projects', …]`).
