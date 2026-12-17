BESTMARKET — VERSION 1.0
========================

CONTENU
- index.html : site vitrine/catalogue responsive
- styles.css : design responsive
- app.js : recherche, filtres et tris
- products.json : catalogue de 100 emplacements (10 exemples fictifs + 90 emplacements à compléter)

IMPORTANT
Cette version est un prototype fonctionnel côté interface. Les 10 produits affichés sont des exemples de démonstration, pas des produits identifiés comme meilleures ventes Amazon. Les prix et notes sont fictifs. Aucun lien marchand/affilié n'est actif.
Le site n'extrait pas les données Amazon et ne passe aucune commande.

TEST LOCAL
Le site utilise fetch() pour charger products.json. Il doit donc être servi par un petit serveur HTTP, pas ouvert directement en file://.
Exemple avec Python :
  python -m http.server 8000
Puis ouvrir http://localhost:8000

ACTUALISER LE CATALOGUE
Modifier products.json en conservant la structure :
{
  "id": "BM011",
  "name": "Nom du produit",
  "category": "Maison",
  "price": 24.90,
  "rating": 4.5,
  "tag": "Tendance",
  "description": "Description vérifiée"
}
Les catégories prises en charge : Maison, High-tech, Sport, Animaux, Bricolage, Auto, Loisirs.
Pour activer un lien d'achat, il faudra ajouter un champ merchant_url et adapter le rendu après validation du programme d'affiliation et des règles de présentation Amazon.

DÉPLOIEMENT GRATUIT
1. Créer un dépôt GitHub.
2. Y importer les fichiers du dossier.
3. Activer GitHub Pages dans Settings > Pages > Deploy from branch.
4. Le site sera disponible sur l'URL GitHub Pages fournie.
Un domaine personnalisé est facultatif et généralement payant.

AUTOMATISATION HEBDOMADAIRE — ÉTAPE SUIVANTE
La synchronisation réelle nécessite :
- Compte Amazon Partenaires approuvé pour chaque marketplace ciblée.
- Accès API autorisé (Creators API selon l'éligibilité et les conditions du programme).
- Identifiants/API secrets stockés dans les secrets du dépôt, jamais dans le navigateur.
- Un script serveur planifié (ex. GitHub Actions) qui récupère les données autorisées, normalise le catalogue, calcule un score et met à jour products.json.
Ne pas scraper les pages Amazon ni contourner les limites d'accès.
La disponibilité, les prix et les informations produits doivent respecter les règles Amazon et être rafraîchis selon les conditions applicables.

AFFILIATION
Avant publication commerciale :
- S'inscrire au programme Partenaires Amazon approprié.
- Utiliser uniquement des liens de suivi générés/validés par Amazon.
- Afficher la déclaration de transparence exigée par Amazon.
- Ajouter politique de confidentialité, mentions légales et informations cookies/analytics selon les usages.
- Vérifier les règles locales de chaque pays ciblé.

FBA
La boutique n'est pas connectée à Seller Central et ne gère pas les commandes FBA. Cette partie nécessite un compte vendeur, des autorisations SP-API, des fournisseurs, du stock, des coûts logistiques et des validations manuelles avant tout achat ou changement engageant des dépenses.

ÉVOLUTION PROPOSÉE
V1.1 : importer un CSV produits et activer les liens affiliés.
V1.2 : pipeline de mise à jour hebdomadaire via API autorisée.
V1.3 : tableau de bord réel des clics et commissions via données de reporting disponibles.
V2 : module vendeur/SP-API et calcul de rentabilité FBA, avec validation humaine obligatoire avant commandes et dépenses.
