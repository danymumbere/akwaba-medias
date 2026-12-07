// Module de génération et filtrage des débats
import { DEBATES_DATA } from './data.js';

export function getFilteredDebates(theme, age) {
  return DEBATES_DATA.filter(item => {
    const matchTheme = (theme === 'all' || item.theme === theme);
    const matchAge = (age === 'tous' || item.age === age || item.age === '16-25');
    return matchTheme && matchAge;
  });
}

export function generateDebateCard(theme, age) {
  const filtered = getFilteredDebates(theme, age);
  if (filtered.length === 0) {
    return `<p>Aucun débat trouvé pour ces critères.</p>`;
  }
  const randomIndex = Math.floor(Math.random() * filtered.length);
  const debate = filtered[randomIndex];

  return `
    <div class="debate-kit" data-id="${debate.id}">
      <h3>${debate.title}</h3>
      <p class="verse"><strong>Verset clé :</strong> ${debate.verse} - "${debate.text}"</p>
      <p class="moderation"><strong>Piste de modération :</strong> ${debate.moderation}</p>
    </div>
  `;
}
