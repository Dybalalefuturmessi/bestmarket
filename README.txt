BESTMARKET V1.1 — TOP 100 AMAZON FRANCE
=========================================

CE QUE CONTIENT CETTE VERSION
- Refonte du site en classement Top 100.
- Marketplace de lancement : Amazon France.
- 100 emplacements structurés pour des produits vérifiés.
- Recherche, filtre par catégorie et tris.
- Champs prévus : ASIN, rang, catégorie, prix, note, URL Amazon, lien affilié, date de vérification et source.
- Modèle CSV d'import.
- Exemple de workflow hebdomadaire NON ACTIF.

IMPORTANT — AUCUNE DONNÉE AMAZON RÉELLE N'EST CONNECTÉE
Cette version ne prétend pas afficher les 100 meilleures ventes actuelles. Aucun produit, prix, note ou classement n'est inventé. Le catalogue reste vide jusqu'à l'import de données obtenues légalement via une source autorisée.

MISE À JOUR DEPUIS LE DÉPÔT GITHUB EXISTANT
1. Décompresser l'archive.
2. Dans le dépôt GitHub bestmarket, remplacer index.html, styles.css, app.js et products.json par les versions de ce pack.
3. Ajouter catalogue_import_template.csv.
4. Commit changes.
5. GitHub Pages redéploiera automatiquement le site.

FORMAT products.json
Racine :
{
  "marketplace": "amazon.fr",
  "catalogue_title": "Top 100 — meilleures ventes Amazon France",
  "data_status": "CONNECTED",
  "last_successful_sync": "2026-12-17T05:00:00Z",
  "products": [ ... ]
}
Chaque produit peut inclure :
{
  "position": 1,
  "name": "Nom exact",
  "asin": "B0XXXXXXXX",
  "category": "Informatique",
  "price": 49.99,
  "currency": "EUR",
  "rating": 4.5,
  "sales_rank": 1234,
  "amazon_url": "https://www.amazon.fr/dp/B0XXXXXXXX",
  "affiliate_url": "URL spéciale générée par Amazon",
  "verified_at": "2026-12-17T05:00:00Z",
  "source": "Creators API / source autorisée"
}

API ET AUTOMATISATION
- Les pages d'aide Amazon France décrivent PA API 5 et les données de rang de vente par catégorie.
- La documentation Creators API indique qu'il faut être accepté au programme Partenaires et disposer de l'accès API autorisé.
- Tant que les accès ne sont pas obtenus, ne pas scraper les pages Amazon, ne pas automatiser l'extraction HTML et ne pas simuler de synchronisation.
- Le fichier .github/workflows/weekly-sync.yml.example est un exemple désactivé. Il faudra le renommer en weekly-sync.yml et y connecter un script serveur utilisant les secrets GitHub après validation de l'API.
- Ne jamais committer des identifiants, clés ou secrets dans le dépôt public.

PROGRAMME PARTENAIRES
Les règles Amazon France demandent notamment un site public avec du contenu original substantiel. Amazon indique qu'au moins 10 publications originales sont attendues lors de l'examen et qu'au moins 3 ventes éligibles doivent être générées dans les 180 premiers jours (les achats personnels ne comptent pas). Voir les pages officielles du programme.
Avant d'activer des liens affiliés, ajouter le libellé de transparence Amazon requis et vérifier toutes les conditions de l'accord applicable.

DÉPLOIEMENT
GitHub Pages : Settings > Pages > Deploy from a branch > main > /(root).
