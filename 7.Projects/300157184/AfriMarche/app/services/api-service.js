// Appels aux API web (fetch) :
//  1) API catalogue AfriMarché : liste des produits au format JSON (publiée sur GitHub)
//  2) ExchangeRate-API (open.er-api.com) : taux de change du jour, gratuite et sans clé
// En cas d'échec (pas d'internet, API indisponible), l'application garde ses données locales.
import { ApplicationSettings } from '@nativescript/core';

export const API_CATALOGUE =
  'https://raw.githubusercontent.com/CollegeBoreal/INF1083-200-26A-05/main/7.Projects/300157184/api/produits.json';
export const API_TAUX = 'https://open.er-api.com/v6/latest/CAD';
export const ATTRIBUTION_TAUX = 'Rates By Exchange Rate API — https://www.exchangerate-api.com';

// Monnaie de chaque pays d'origine (code ISO 4217) + drapeau
export const PAYS = {
  ET: { drapeau: '🇪🇹', devise: 'ETB', nomDevise: 'birr éthiopien' },
  SN: { drapeau: '🇸🇳', devise: 'XOF', nomDevise: 'franc CFA' },
  ZA: { drapeau: '🇿🇦', devise: 'ZAR', nomDevise: 'rand sud-africain' },
  CI: { drapeau: '🇨🇮', devise: 'XOF', nomDevise: 'franc CFA' },
  BF: { drapeau: '🇧🇫', devise: 'XOF', nomDevise: 'franc CFA' },
  ML: { drapeau: '🇲🇱', devise: 'XOF', nomDevise: 'franc CFA' },
  MA: { drapeau: '🇲🇦', devise: 'MAD', nomDevise: 'dirham marocain' },
  GH: { drapeau: '🇬🇭', devise: 'GHS', nomDevise: 'cedi ghanéen' },
  KE: { drapeau: '🇰🇪', devise: 'KES', nomDevise: 'shilling kényan' },
  ZW: { drapeau: '🇿🇼', devise: 'USD', nomDevise: 'dollar américain' },
};

// Devises proposées pour afficher le total du panier
export const DEVISES = [
  { code: 'CAD', nom: 'Dollar canadien' },
  { code: 'USD', nom: 'Dollar américain' },
  { code: 'EUR', nom: 'Euro' },
  { code: 'XOF', nom: 'Franc CFA (Afrique de l\'Ouest)' },
  { code: 'MAD', nom: 'Dirham marocain' },
  { code: 'GHS', nom: 'Cedi ghanéen' },
];

// GET + JSON avec délai maximal
async function getJSON(url, delaiMs = 8000) {
  const delai = new Promise((_, rejeter) => setTimeout(() => rejeter(new Error('Délai dépassé')), delaiMs));
  const reponse = await Promise.race([fetch(url), delai]);
  if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
  return reponse.json();
}

// 1) Catalogue : { produits, artisans, source: 'api' | 'cache' }
export async function chargerCatalogue() {
  try {
    const donnees = await getJSON(API_CATALOGUE);
    if (!Array.isArray(donnees.produits) || !donnees.produits.length) throw new Error('Réponse vide');
    ApplicationSettings.setString('cache.catalogue', JSON.stringify(donnees));
    return { ...donnees, source: 'api' };
  } catch (erreur) {
    const cache = ApplicationSettings.getString('cache.catalogue', '');
    if (cache) return { ...JSON.parse(cache), source: 'cache', erreur: erreur.message };
    throw erreur;
  }
}

// 2) Taux de change (base CAD) : { taux: { USD: 0.7, ... }, date, source }
export async function chargerTaux() {
  try {
    const donnees = await getJSON(API_TAUX);
    if (donnees.result !== 'success') throw new Error('Réponse invalide');
    const resultat = { taux: donnees.rates, date: donnees.time_last_update_utc };
    ApplicationSettings.setString('cache.taux', JSON.stringify(resultat));
    return { ...resultat, source: 'api' };
  } catch (erreur) {
    const cache = ApplicationSettings.getString('cache.taux', '');
    if (cache) return { ...JSON.parse(cache), source: 'cache', erreur: erreur.message };
    throw erreur;
  }
}

// Montant dans une autre devise (sans décimales pour les grandes unités comme le FCFA)
export function formatDevise(montant, devise) {
  const decimales = montant >= 1000 ? 0 : 2;
  const [ent, dec] = montant.toFixed(decimales).split('.');
  return `${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}${dec ? ',' + dec : ''} ${devise === 'XOF' ? 'FCFA' : devise}`;
}
