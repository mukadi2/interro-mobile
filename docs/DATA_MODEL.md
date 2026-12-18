# Modèle de données

Types dans `src/types/models.ts`. Chaque document a un `id` et un `createdAt` (ajoutés par le service).
Les liens entre collections se font par **id** (équivalent d'une clé étrangère).

| Collection | Champs | Énumérations |
|---|---|---|
| `projects` | `name`, `description`, `startDate` (yyyy-mm-dd), `technology` | – |
| `sprints` | `projectId` → projects, `goal`, `endDate`, `status` | `en_cours`, `termine` |
| `tickets` | `title`, `priority`, `assigneeId` → team ('' = non assigné), `status` | priorité : `High`, `Low` ; état : `Backlog`, `Doing`, `Done` |
| `bugs` | `description`, `severity`, `screenshotUrl` ('' = aucune), `ticketId` → tickets ('' = aucun) | `Low`, `Medium`, `High`, `Critical` |
| `team` | `name`, `email`, `role` | `Product Owner`, `Scrum Master`, `Dev` |

```
projects 1──* sprints
team     1──* tickets   (assigneeId)
tickets  1──* bugs      (ticketId)
```

Les listes affichent le nom lié (projet, développeur, ticket). Si l'élément référencé est supprimé, elles affichent « Projet supprimé » / « Ticket supprimé » / « Non assigné » (pas de suppression en cascade pour l'instant).

## Données

Les collections sont vides au départ et se créent au premier ajout dans l'app. Pas de suppression en cascade : supprimer un projet ne supprime pas ses sprints (ils s'affichent avec « Projet supprimé »).
