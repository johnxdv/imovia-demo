// Contrôle de la règle qui décide du décor du hero.
//
// Elle a déjà été fausse une fois : une largeur minimale de 1024 px coupait
// l'animation sur tout téléphone. Ce fichier existe pour que le cas « iPhone
// ordinaire » soit vérifié plutôt que relu.
//
// `node scripts/test-decor-hero.mjs`

import { modeDecor } from '../src/lib/useDecorHero.js'

const CAS = [
  // Safari ne fournit pas l'API Network Information : `saveData` est
  // `undefined` sur tout iPhone. C'est LE cas qui avait été manqué.
  ['iPhone, Safari (pas d’API Network)', { largeur: 390, mouvementReduit: false, saveData: undefined }, 'mobile'],
  ['Android, économie de données active', { largeur: 412, mouvementReduit: false, saveData: true }, 'fixe'],
  ['Android, économie de données inactive', { largeur: 412, mouvementReduit: false, saveData: false }, 'mobile'],
  ['iPad en portrait', { largeur: 768, mouvementReduit: false, saveData: undefined }, 'mobile'],
  ['Fenêtre de bureau réduite à 900 px', { largeur: 900, mouvementReduit: false, saveData: undefined }, 'mobile'],
  ['Ordinateur', { largeur: 1440, mouvementReduit: false, saveData: false }, 'complet'],
  ['Ordinateur, mouvement réduit', { largeur: 1440, mouvementReduit: true, saveData: undefined }, 'fixe'],
  ['Téléphone, mouvement réduit', { largeur: 390, mouvementReduit: true, saveData: undefined }, 'fixe'],
  ['Pile exactement au seuil', { largeur: 1024, mouvementReduit: false, saveData: undefined }, 'complet'],
]

let echecs = 0
for (const [nom, entree, attendu] of CAS) {
  const obtenu = modeDecor(entree)
  const ok = obtenu === attendu
  if (!ok) echecs += 1
  console.log(`${ok ? '  ok  ' : '  ÉCHEC'} ${nom.padEnd(40)} → ${obtenu}${ok ? '' : ` (attendu : ${attendu})`}`)
}

console.log(echecs === 0 ? `\n${CAS.length} cas sur ${CAS.length} conformes.` : `\n${echecs} échec(s).`)
process.exitCode = echecs === 0 ? 0 : 1
