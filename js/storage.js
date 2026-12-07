// Module de gestion du localStorage pour les favoris
export function getFavorites() {
  try {
    const data = localStorage.getItem('akwaba_favorites');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Erreur lecture localStorage', e);
    return [];
  }
}

export function saveFavorite(debateHtml) {
  try {
    const favorites = getFavorites();
    favorites.push({ html: debateHtml, date: new Date().toLocaleDateString() });
    localStorage.setItem('akwaba_favorites', JSON.stringify(favorites));
    return true;
  } catch (e) {
    console.error('Erreur écriture localStorage', e);
    return false;
  }
}
