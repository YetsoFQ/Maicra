
export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  opacity: number;
  color: string;
}

export interface SectionProps {
  id?: string;
}

export enum GameTheme {
  MINECRAFT = 'MINECRAFT',
  DOTA = 'DOTA'
}
