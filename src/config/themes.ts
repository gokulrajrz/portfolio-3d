export interface Theme3DPalette {
  background: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  keyLightColor: string;
  keyLightIntensity: number;
  rimLightColor: string;
  rimLightIntensity: number;
  fillLightColor: string;
  fillLightIntensity: number;
  ambientIntensity: number;
  metalPrimary: string;
  metalSecondary: string;
  accentEmissive: string;
  accentIntensity: number;
  hologramGlass: string;
  hologramBorder: string;
  particleColor: string;
}

export const THEME_3D_PALETTES: Record<'dark' | 'light', Theme3DPalette> = {
  dark: {
    background: '#080B12',
    fogColor: '#0A101E',
    fogNear: 12,
    fogFar: 46,
    keyLightColor: '#E8F2FF',
    keyLightIntensity: 2.4,
    rimLightColor: '#5BC8FF',
    rimLightIntensity: 3.1,
    fillLightColor: '#1E3A6E',
    fillLightIntensity: 1.1,
    ambientIntensity: 0.35,
    metalPrimary: '#242C3D',
    metalSecondary: '#47556D',
    accentEmissive: '#6FD3FF',
    accentIntensity: 1.8,
    hologramGlass: '#0F1B30',
    hologramBorder: '#6FD3FF',
    particleColor: '#8BE0FF',
  },
  light: {
    background: '#F4F7FB',
    fogColor: '#E9EEF6',
    fogNear: 16,
    fogFar: 54,
    keyLightColor: '#FFFFFF',
    keyLightIntensity: 2.8,
    rimLightColor: '#1D6FE8',
    rimLightIntensity: 1.8,
    fillLightColor: '#C9D6EA',
    fillLightIntensity: 1.5,
    ambientIntensity: 0.75,
    metalPrimary: '#CBD5E1',
    metalSecondary: '#64748B',
    accentEmissive: '#1D6FE8',
    accentIntensity: 1.1,
    hologramGlass: '#DCE6F5',
    hologramBorder: '#1D6FE8',
    particleColor: '#1D6FE8',
  },
};
