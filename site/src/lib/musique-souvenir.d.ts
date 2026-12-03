// Types for musique-souvenir.js (browser synth by the mobility & music team)
export interface Souvenir { arreter(): void }
export function jouerSouvenir(opts: { prompt?: string; graine?: string; niveau?: number }): Souvenir;
