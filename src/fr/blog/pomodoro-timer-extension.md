---
title: "Minuteur Pomodoro : extension Chrome, Edge et Firefox"
titleTemplate: false
description: "Extension Pomodoro gratuite et open source pour Chrome, Edge et Firefox : temps de focus et de pause, sites bloqués pendant la session, rapports stockés localement."
---

# Un minuteur Pomodoro dans le navigateur, avec les sites fermés pendant la session

Le minuteur posé sur le téléphone échoue à un endroit précis. Vous lancez vingt-cinq minutes, la pause arrive, vous prenez le téléphone pour l'arrêter. Deux notifications plus tard vous êtes dans un fil, et le deuxième pomodoro ne démarre jamais.

Un minuteur qui vit dans le navigateur a un autre rôle : il peut garder les sites fermés pendant que la session tourne, pour que la pause ne se transforme pas en onglet que vous n'aviez pas décidé d'ouvrir.

## Deux méthodes, deux réglages par défaut

<a href="/fr/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a> est une extension gratuite et open source pour Chrome, Edge et Firefox, avec deux méthodes de focus dans le menu **Focus & Pomodoro**.

| Méthode | Vous réglez | Par défaut |
| --- | --- | --- |
| **Pomodoro** | Temps de Focus et Temps de pause | 45 minutes de focus, 10 minutes de pause, règle de filtrage sur **Bloquer** |
| **Focus profond** | Une seule durée | 25 minutes, règle de filtrage sur **Autoriser uniquement**, aucun cycle de pause |

Les deux méthodes sont la même idée à deux granularités. Pomodoro pour une matinée de petites tâches, Focus profond pour la tâche qui demande quatre-vingt-dix minutes sans interruption.

Les réglages par défaut ne sont pas des recommandations. Quarante-cinq minutes est long si vous n'avez jamais tenu vingt-cinq ; commencez plus court et augmentez. Vous pouvez enregistrer plusieurs combinaisons comme **Pré-réglage** et les reprendre d'un clic.

Les notifications sont simples : « Faites une courte pause. Vous l'avez mérité ! » à la fin du bloc de focus, « La pause est terminée. Il est temps de se recentrer ! » au moment de reprendre, et « Votre session de focus est terminée. Bravo ! » quand la session est complète. Pendant qu'une session tourne, le popup l'affiche **En cours**, ce qui suffit pour savoir d'un coup d'œil si vous êtes dans un bloc ou entre deux.

## Ce que la session bloque réellement

C'est ici que les minuteurs autonomes s'arrêtent, et il vaut mieux savoir précisément ce que fait celui-ci.

Une session possède sa propre **Règle de filtrage** et sa propre liste de sites, séparées des règles de limitation :

- **Bloquer** : tous les sites restent accessibles sauf ceux de la liste de la session. C'est le réglage par défaut de Pomodoro
- **Autoriser uniquement** : seuls les sites de la liste sont accessibles, tout le reste est bloqué. C'est le réglage par défaut de Focus profond

Trois comportements méritent d'être connus avant de lancer la première session.

Le blocage ne vaut que pendant la phase de focus et tant que l'état est **En cours**. Pendant la pause, et quand la session est **Interrompu**, la session ne bloque rien : la pause est une vraie pause.

La **Liste blanche** n'est pas prise en compte pendant une session. Un site en liste blanche n'est ni suivi ni bloqué en temps normal, mais il reste bloqué si la session le couvre — l'outil affiche « Aucun site autorisé. Veuillez ajouter au moins un site à la liste des autorisations. » si vous démarrez Focus profond avec une liste vide.

Les règles de limitation continuent de s'appliquer en parallèle. Quand une session et une règle couvrent le même site, la session a la priorité : le masque affiché est celui de la session, puis viennent les périodes bloquées, la limite par visite, la limite quotidienne et la limite hebdomadaire.

## Combiner la session avec les règles de limitation

Une session dure le temps que vous décidez. Les règles, elles, tiennent toute la journée.

- **Périodes bloquées** pour les heures de travail, la session venant s'inscrire à l'intérieur
- **Limite quotidienne** sur le fil que vous rouvrez sans cesse, pour qu'il ait un budget même hors session
- **Limite par visite**, celle qui attrape « je regarde juste vite fait »
- **Limite hebdomadaire** quand le chiffre quotidien n'est pas la bonne forme

Chaque règle choisit son niveau de déverrouillage : **Autoriser le déverrouillage direct sur la page d'administration**, un mot de passe, un code de vérification dont vous choisissez la difficulté, le code à 6 chiffres de votre application d'authentification, ou **Ne pas autoriser le déblocage** — le site reste alors couvert jusqu'au lendemain. Une règle marquée **Verrouillé** demande une vérification même avant que la limite soit atteinte. **Nombre de retards** et **Permettre le déblocage** assouplissent volontairement ce qui serait sinon trop strict.

Les listes acceptent des caractères génériques pour cibler des sous-domaines ou des sous-pages, et le préfixe « + » pour en exclure. `www.youtube.com/shorts` peut être fermé pendant que la page de lecture reste ouverte. Le [guide de contrôle](/fr/guide/basic/limit) contient la référence complète.

## Mettre en place une session

1. Installez l'extension ; aucun compte, aucun abonnement
2. Créez une règle pour le site qui casse votre focus, avec des périodes bloquées ou une limite quotidienne
3. Ouvrez **Focus & Pomodoro**, choisissez la méthode, réglez le Temps de Focus et le Temps de pause
4. Ajoutez à la liste de la session les sites à fermer pendant les blocs de focus
5. Démarrez. Les sites couverts restent fermés jusqu'à la fin de la phase de focus

## Après, les chiffres

Le minuteur dit qu'une session a eu lieu. Le suivi dit ce qu'elle valait.

Le temps étant enregistré par site automatiquement, le rapport montre si le bloc de focus est allé au document ou à un onglet de recherche devenu une heure de vidéo, et si votre plus longue plage continue était réellement longue. **Période de la journée la plus chargée** et **La plus longue période d'inactivité** situent les sessions qui échouent, ce qui est généralement un problème d'emploi du temps plutôt que de discipline.

Tout reste dans le stockage local du navigateur. Rien n'est envoyé, et le code est sous licence MIT, donc vérifiable. Les sauvegardes vont vers un serveur WebDAV, un Gist privé ou Obsidian, si vous en voulez.

## Où ça s'arrête

- Navigateur uniquement. L'extension ne bloque pas les applications du téléphone
- Chrome pour Android ne gère aucune extension. Firefox pour Android en gère, et le blocage de sites y fonctionne
- Pas de compte, pas de synchronisation cloud propre

Pour le blocage toute la journée plutôt que pendant des sessions, c'est une configuration de [bloqueur de sites](/fr/blog/website-blocker-chrome).

## À lire aussi

- [Comment bloquer un site sur Chrome, Edge et Firefox](/fr/blog/website-blocker-chrome)
- [Time Tracker - Web Habit Builder](/fr/)
