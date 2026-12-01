// Données de la boutique : catalogue (chargé depuis l'API), taux de change (API), panier, favoris et commandes
import { ApplicationSettings, Observable, ObservableArray } from '@nativescript/core';
import { PAYS, chargerCatalogue, chargerTaux, formatDevise } from './api-service';
import { CATALOGUE_LOCAL } from './catalogue-local';

export const formatPrix = (n) => `${n.toFixed(2).replace('.', ',')} $`;
const ROUGE = '#B23A2B', OR = '#E0A526', VERT = '#1F4D3A', NOIR = '#2B2B2B';

export const CATEGORIES = [
  { nom: 'Épicerie', emoji: '🍲', couleur: ROUGE },
  { nom: 'Beauté', emoji: '🧴', couleur: OR },
  { nom: 'Artisanat', emoji: '🧺', couleur: VERT },
  { nom: 'Mode', emoji: '🧵', couleur: NOIR },
];

export const LIVRAISON_GRATUITE = 50;
export const FRAIS_LIVRAISON = 7.99;
export const etoiles = (note) => '★'.repeat(note) + '☆'.repeat(5 - note);

// Transforme un produit reçu de l'API en objet prêt pour l'affichage
function versProduit(p) {
  const pays = PAYS[p.codePays] || { drapeau: '🌍', devise: '', nomDevise: '' };
  const categorie = CATEGORIES.find((c) => c.nom === p.categorie);
  return {
    ...p,
    couleur: categorie ? categorie.couleur : NOIR,
    drapeau: pays.drapeau,
    devise: pays.devise,
    nomDevise: pays.nomDevise,
    prix: p.formats[0].prix,
    prixTexte: formatPrix(p.formats[0].prix),
  };
}

class StoreService extends Observable {
  constructor() {
    super();
    this.produits = CATALOGUE_LOCAL.produits.map(versProduit);
    this.artisans = CATALOGUE_LOCAL.artisans;
    this.etatCatalogue = 'chargement'; // chargement | api | cache | local
    this.taux = null; // { USD: 0.71, XOF: 430, ... } pour 1 CAD
    this.dateTaux = '';
    this.etatTaux = 'chargement';
    this.devise = ApplicationSettings.getString('devise', 'CAD');

    this.panier = new ObservableArray();
    this.favoris = JSON.parse(ApplicationSettings.getString('favoris', '[]'));
    this.commandes = JSON.parse(ApplicationSettings.getString('commandes', '[]'));
    this.sousTotal = formatPrix(0);
    this.livraison = 'Gratuite';
    this.total = formatPrix(0);
    this.totalConverti = '';
    this.totalNombre = 0;
    this.nbArticles = 0;
    this.restaurerPanier();
    this.charger();
  }

  // Appelle les deux API en parallèle
  async charger() {
    this.set('etatCatalogue', 'chargement');
    const [catalogue, taux] = await Promise.allSettled([chargerCatalogue(), chargerTaux()]);

    if (catalogue.status === 'fulfilled') {
      this.set('produits', catalogue.value.produits.map(versProduit));
      this.artisans = catalogue.value.artisans || this.artisans;
      this.set('etatCatalogue', catalogue.value.source);
      this.restaurerPanier();
    } else {
      this.set('etatCatalogue', 'local');
    }

    if (taux.status === 'fulfilled') {
      this.taux = taux.value.taux;
      this.set('dateTaux', taux.value.date || '');
      this.set('etatTaux', taux.value.source);
    } else {
      this.set('etatTaux', 'indisponible');
    }
    this.maj();
  }

  // Conversion d'un montant en CAD vers une autre devise (null si le taux est inconnu)
  convertir(montantCAD, devise) {
    if (devise === 'CAD') return montantCAD;
    if (!this.taux || !this.taux[devise]) return null;
    return montantCAD * this.taux[devise];
  }

  texteConverti(montantCAD, devise) {
    const m = this.convertir(montantCAD, devise);
    return m === null ? '' : formatDevise(m, devise);
  }

  choisirDevise(code) {
    this.set('devise', code);
    ApplicationSettings.setString('devise', code);
    this.maj();
  }

  restaurerPanier() {
    const sauve = JSON.parse(ApplicationSettings.getString('panier', '[]'));
    this.panier.splice(0);
    sauve.forEach((l) => {
      const prod = this.produits.find((x) => x.id === l.id);
      const f = prod?.formats.find((x) => x.label === l.format);
      if (prod && f) this.panier.push(this.ligne(prod, f, l.quantite));
    });
    this.maj();
  }

  ajouter(produit, format = produit.formats[0], quantite = 1) {
    const cle = `${produit.id}|${format.label}`;
    const i = this.panier.findIndex((l) => l.cle === cle);
    if (i >= 0) this.changerQuantite(i, this.panier.getItem(i).quantite + quantite);
    else { this.panier.push(this.ligne(produit, format, quantite)); this.maj(); }
  }

  changerQuantite(index, quantite) {
    const l = this.panier.getItem(index);
    if (quantite <= 0) this.panier.splice(index, 1);
    else this.panier.setItem(index, this.ligne(l.produit, l.format, quantite));
    this.maj();
  }

  commander() {
    const c = { date: new Date().toLocaleDateString('fr-CA'), total: this.total, articles: this.nbArticles };
    this.commandes.unshift(c);
    ApplicationSettings.setString('commandes', JSON.stringify(this.commandes));
    this.panier.splice(0);
    this.maj();
    return c;
  }

  estFavori(id) { return this.favoris.includes(id); }

  basculerFavori(id) {
    this.favoris = this.estFavori(id) ? this.favoris.filter((x) => x !== id) : [...this.favoris, id];
    ApplicationSettings.setString('favoris', JSON.stringify(this.favoris));
    return this.estFavori(id);
  }

  ligne(produit, format, quantite) {
    return { cle: `${produit.id}|${format.label}`, produit, format, quantite, sousTotal: formatPrix(format.prix * quantite) };
  }

  maj() {
    let st = 0, nb = 0;
    const sauve = [];
    this.panier.forEach((l) => {
      st += l.format.prix * l.quantite;
      nb += l.quantite;
      sauve.push({ id: l.produit.id, format: l.format.label, quantite: l.quantite });
    });
    const frais = st === 0 || st >= LIVRAISON_GRATUITE ? 0 : FRAIS_LIVRAISON;
    this.set('sousTotal', formatPrix(st));
    this.set('livraison', frais ? formatPrix(frais) : 'Gratuite');
    this.set('totalNombre', st + frais);
    this.set('total', formatPrix(st + frais));
    this.set('totalConverti', this.devise !== 'CAD' ? this.texteConverti(st + frais, this.devise) : '');
    this.set('nbArticles', nb);
    ApplicationSettings.setString('panier', JSON.stringify(sauve));
  }
}

export const store = new StoreService();
