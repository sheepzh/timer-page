---
title: "Bloquer un site sur Chrome, Edge et Firefox"
titleTemplate: false
description: "Extension gratuite et open source pour bloquer un site sur Chrome, Edge et Firefox : liste de blocage, plages horaires, limite quotidienne et vérification au déblocage."
---

# Comment bloquer un site sur Chrome, Edge et Firefox

Vous le connaissez, ce site. Vous l'ouvrez sans l'avoir décidé, l'onglet est déjà chargé, et vingt minutes plus tard vous faites toujours défiler la page. Un bloqueur sert quand il vous retire la décision, pas quand il vous la rend à chaque fois.

Voici comment bloquer un site avec <a href="/fr/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a>, une extension gratuite et open source pour Chrome, Edge et Firefox qui ne demande aucun compte.

## Deux règles de filtrage, deux effets différents

La plupart des bloqueurs ne savent faire que la première.

| Mode | Ce qui se passe |
| --- | --- |
| **Bloquer** | Tous les sites restent accessibles, sauf ceux de la liste. Convient quand il s'agit de trois ou quatre habitudes précises |
| **Autoriser uniquement** | Seuls les sites de la liste sont accessibles. Tout le reste est bloqué, y compris ce à quoi vous n'aviez jamais pensé |

« Autoriser uniquement » est le mode d'un navigateur de travail où rien ne s'ouvre à part la documentation et la messagerie. Il est plus strict qu'il n'en a l'air : commencez par la liste de blocage, et ne changez que si vous passez votre temps à ajouter des exceptions.

Il existe une troisième liste. Les sites en liste blanche ne sont pas suivis ou bloqués, ce qui permet de garder un outil de travail hors des rapports et hors des règles.

## Bloquer un site complètement, sans limite de temps

Une limite quotidienne rationne un site. Parfois, vous voulez qu'il disparaisse.

- Mettez le site dans la liste de blocage et laissez-la, ou passez le filtre sur « Autoriser uniquement » sans l'y inscrire
- Utilisez les **périodes non autorisées** pour les heures que vous voulez récupérer, par exemple 9:00–12:00 en semaine ; en dehors, le site fonctionne normalement
- Fixez une **limite hebdomadaire** quand la quotidienne ne convient pas, par exemple pour un site que vous ne voulez que le week-end

Les URL acceptent des expressions : une règle couvre un domaine entier, un chemin comme `www.youtube.com/shorts` ou un sous-domaine, pendant que `music.youtube.com` reste ouvert. Le préfixe `+` exclut des sous-pages précises d'une règle plus large. Le détail est dans le [guide de contrôle](/fr/guide/basic/limit).

## Pour que le blocage tienne encore à 23 h

Bloquer est la partie facile. Ce qui décide de son efficacité, c'est la difficulté à le défaire.

Pour chaque règle, vous choisissez :

- **Déverrouillage direct** sur la page d'administration, pour les règles qui ne doivent être qu'un ralentisseur
- **Mot de passe**, ou **code de vérification** à trois niveaux de difficulté : recopier un texte contre la montre, des chiffres de la partie décimale de π, ou un code à 6 chiffres depuis votre application d'authentification
- **Aucun déverrouillage** : une fois la limite quotidienne atteinte, la page reste masquée jusqu'au lendemain

Deux réglages assouplissent cela volontairement. Une durée de report rouvre le site pour un nombre fixe de minutes à chaque fois, et le nombre de reports autorise quelques sursis avant que le blocage ne soit définitif. Une règle marquée **verrouillée** demande la vérification avant même que la limite soit atteinte.

Prenez le niveau strict pour le site qui vous coûte vraiment vos soirées, et laissez les autres avec un mot de passe. Une règle stricte peut vous freiner quand vous avez besoin de quelque chose en urgence, et l'avertissement dans les options dit exactement cela.

## Pourquoi un bloqueur qui mesure aussi vaut mieux

Une liste de blocage dit ce que vous avez décidé d'éviter. Elle ne dit pas si la décision était la bonne.

Comme la même extension mesure le [temps passé sur un site](/fr/guide/basic/stat) automatiquement, vous pouvez lire les chiffres de la semaine dernière avant d'écrire la règle : quel domaine a pris 40 minutes par jour, à quelles heures, si les longues sessions étaient une visite ou quinze. La limite devient alors un nombre choisi sur des données, pas une estimation.

Ensuite, le rapport montre si ce temps est allé vers quelque chose de mieux ou simplement vers un autre site. Un bloqueur seul ne peut pas répondre à ça.

## Questions qui viennent en configurant

**Puis-je bloquer un site pour toujours, sans mettre de limite de temps ?**
Oui. Soit avec la liste de blocage du filtre, soit avec « Autoriser uniquement » en laissant ce site hors de la liste. Aucune limite de temps n'est nécessaire.

**Est-ce que ça marche sur mobile ?**
Chrome pour Android ne prend pas en charge les extensions, c'est une limite de la plateforme. Firefox pour Android oui, et le blocage y fonctionne. Sur iPhone et iPad, il n'existe pas d'extension de ce type ; restent le temps d'écran du système et le routeur.

**Peut-on contourner le blocage ?**
Avec le déverrouillage direct, en un clic. Avec un mot de passe, un code de vérification ou la double authentification, cela devient un acte réfléchi ; avec le niveau strict, c'est impossible jusqu'au lendemain. Le degré de difficulté que vous vous imposez est le vrai réglage.

**Et pour YouTube en particulier ?**
Les mêmes règles s'appliquent : limite quotidienne, limite par visite et plages bloquées. Les étapes sont dans le [guide pour définir des limites de temps](/fr/guide/basic/limit), et vous pouvez laisser `music.youtube.com` ouvert en ne restreignant que `www.youtube.com`.

## Ce que cette extension ne bloque pas

- Elle fonctionne dans le navigateur. Les applications du téléphone, les autres navigateurs du même ordinateur et le filtrage au niveau du réseau sont hors de sa portée
- Ce n'est pas un produit de contrôle parental ni de DNS, et elle ne filtre rien pour un autre compte utilisateur de l'appareil

Toutes les données restent dans le stockage local de votre navigateur, sans compte et sans télémétrie. Le code est sous licence MIT et se lit.

## Un point de départ en cinq minutes

1. Installez l'extension depuis la boutique de votre navigateur
2. Ouvrez le tableau de bord, allez dans la section contrôle, créez une règle pour le site que vous rouvrez le plus
3. Mettez d'abord des périodes non autorisées sur votre plage de travail, puis une limite quotidienne
4. Laissez le déverrouillage par mot de passe, et passez le pire site en « aucun déverrouillage »
5. Regardez le rapport dans une semaine et ajustez le nombre

## À lire ensuite

- [Minuteur Pomodoro : extension Chrome, Edge et Firefox](/fr/blog/pomodoro-timer-extension) — les mêmes sites fermés, mais seulement pendant les blocs de focus
- [Définir des limites de temps](/fr/guide/basic/limit) — la référence complète des règles
- [Mesurer le temps par site](/fr/guide/basic/stat) — comment le temps passé sur un site est enregistré
- [Analyser les habitudes de navigation](/fr/guide/basic/analysis) — les rapports pour choisir le nombre de la limite