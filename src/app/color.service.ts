import { Injectable } from '@angular/core';

export type DominantColor = 'red' | 'green' | 'blue' | 'grey' | 'yellow' | 'orange' | 'pink' | 'purple';

interface ColorPalette {
  lightBackgrounds: string[];
  darkBackgrounds: string[];
  darkTextColors: string[];
  lightTextColors: string[];
}

// Colors sourced from: Material Design, Tailwind CSS, Open Color, Ant Design,
// Nord, Solarized, Gruvbox, Catppuccin, IBM Carbon, and Radix.
const PALETTES: Record<DominantColor, ColorPalette> = {
  red: {
    lightBackgrounds: [
      '#FFEBEE', '#FFCDD2', '#EF9A9A',  // Material Red 50/100/200
      '#FEF2F2', '#FEE2E2', '#FECACA',  // Tailwind Red 50/100/200
      '#FFF5F5', '#FFE3E3', '#FFC9C9',  // Open Color Red 0/1/2
      '#FFF1F0', '#FFCCC7', '#FFA39E',  // Ant Design Red 1/2/3
      '#FFF1F1', '#FFD7D9', '#FFB3B8',  // IBM Carbon Red 10/20/30
      '#FFE6E2', '#FDD8D5', '#FFC6C2',  // Radix Red 3/4/5
      '#FBCFE8', '#FECDD3', '#FFE4E6',  // Tailwind Rose 200/200/100
      '#FFC2C2', '#FFD4D4', '#FFDEDE',  // Catppuccin Latte tints
      '#F9DEDC',                         // Material You error container
    ],
    darkBackgrounds: [
      '#B71C1C', '#C62828', '#D32F2F',  // Material Red 900/800/700
      '#7F1D1D', '#991B1B', '#B91C1C',  // Tailwind Red 900/800/700
      '#C92A2A', '#E03131', '#A61E1E',  // Open Color Red 8/7/9 variant
      '#9D0006', '#CC241D',              // Gruvbox dark red/bright red
      '#BF616A',                         // Nord Aurora Red
      '#A51D2D',                         // Catppuccin Mocha Maroon variant
      '#DA1E28', '#BA1B23', '#750E13',  // IBM Carbon Red 60/70/80
      '#E54D2E', '#CD2B31', '#832139',  // Radix Tomato/Red/Crimson 9
      '#DC322F',                         // Solarized Red
      '#AB1F2E', '#8C1823', '#6D1019',  // Complementary deep reds
      '#C0392B', '#E74C3C',              // Flat UI Pomegranate/Alizarin
    ],
    darkTextColors: [
      '#450A0A', '#4C0519', '#3B0609',  // Tailwind Red 950/Rose 950
      '#5C0011', '#520408', '#690B22',  // Ant Design/IBM deep reds
      '#2D0709', '#1A0304',              // Ultra-dark reds
    ],
    lightTextColors: [
      '#FEF2F2', '#FFF1F0', '#FFF5F5',  // Tailwind/Ant/Open light reds
      '#FFF1F1', '#FFEBEE', '#FFE6E2',  // IBM/Material/Radix light reds
      '#FFFAFA', '#FFF0F0',              // Near-white reds
    ],
  },
  green: {
    lightBackgrounds: [
      '#E8F5E9', '#C8E6C9', '#A5D6A7',  // Material Green 50/100/200
      '#F0FFF4', '#C6F6D5', '#9AE6B4',  // Tailwind (Chakra) Green 50/100/200
      '#EBFBEE', '#D3F9D8', '#B2F2BB',  // Open Color Green 0/1/2
      '#F6FFED', '#D9F7BE', '#B7EB8F',  // Ant Design Green 1/2/3
      '#DEFBE6', '#A7F0BA', '#6FDC8C',  // IBM Carbon Green 10/20/30
      '#DDF3E4', '#CCEBD7', '#B4DFC4',  // Radix Green 3/4/5
      '#DCFCE7', '#BBF7D0', '#86EFAC',  // Tailwind Green 100/200/300
      '#D9F99D', '#BEF264', '#A3E635',  // Tailwind Lime 200/300/400
      '#ECFCCB',                         // Tailwind Lime 100
    ],
    darkBackgrounds: [
      '#1B5E20', '#2E7D32', '#388E3C',  // Material Green 900/800/700
      '#14532D', '#166534', '#15803D',  // Tailwind Green 900/800/700
      '#2B8A3E', '#2F9E44', '#1E7B34',  // Open Color Green 8/7/variant
      '#79740E', '#98971A',              // Gruvbox dark/bright green
      '#A3BE8C',                         // Nord Aurora Green
      '#40A02B',                         // Catppuccin Latte Green
      '#198038', '#0E6027', '#044317',  // IBM Carbon Green 60/70/80
      '#30A46C', '#299764', '#18794E',  // Radix Green 9/variant/variant
      '#859900',                         // Solarized Green
      '#1D6B45', '#15573A', '#0E4430',  // Complementary deep greens
      '#27AE60', '#2ECC71',              // Flat UI Nephritis/Emerald
    ],
    darkTextColors: [
      '#052E16', '#042F2E', '#064E3B',  // Tailwind Green/Teal 950
      '#092B00', '#0A3622', '#03200F',  // Ant/IBM deep greens
      '#0D2818', '#071A0E',              // Ultra-dark greens
    ],
    lightTextColors: [
      '#F0FFF4', '#F6FFED', '#EBFBEE',  // Chakra/Ant/Open light greens
      '#DEFBE6', '#E8F5E9', '#DDF3E4',  // IBM/Material/Radix light greens
      '#F0FFF0', '#F5FFF5',              // Near-white greens
    ],
  },
  blue: {
    lightBackgrounds: [
      '#E3F2FD', '#BBDEFB', '#90CAF9',  // Material Blue 50/100/200
      '#EFF6FF', '#DBEAFE', '#BFDBFE',  // Tailwind Blue 50/100/200
      '#E7F5FF', '#D0EBFF', '#A5D8FF',  // Open Color Blue 0/1/2
      '#E6F7FF', '#BAE7FF', '#91D5FF',  // Ant Design Blue 1/2/3
      '#EDF5FF', '#D0E2FF', '#A6C8FF',  // IBM Carbon Blue 10/20/30
      '#E1F0FF', '#CEE7FE', '#B7D9F8',  // Radix Blue 3/4/5
      '#ECFEFF', '#CFFAFE', '#A5F3FC',  // Tailwind Cyan 50/100/200
      '#E0F2FE', '#BAE6FD', '#7DD3FC',  // Tailwind Sky 100/200/300
      '#F0F9FF',                         // Tailwind Sky 50
    ],
    darkBackgrounds: [
      '#0D47A1', '#1565C0', '#1976D2',  // Material Blue 900/800/700
      '#1E3A8A', '#1E40AF', '#1D4ED8',  // Tailwind Blue 900/800/700
      '#1864AB', '#1C7ED6', '#1971C2',  // Open Color Blue 9/6/7
      '#268BD2',                         // Solarized Blue
      '#5E81AC', '#81A1C1',              // Nord Frost
      '#1E66F5',                         // Catppuccin Latte Blue
      '#0043CE', '#002D9C', '#001D6C',  // IBM Carbon Blue 60/70/80
      '#3B82F6', '#0091FF', '#0077B6',  // Tailwind/Radix Blue 9/variant
      '#2980B9', '#3498DB',              // Flat UI Belize/Peter River
      '#0C4A6E', '#164E63', '#155E75',  // Tailwind Sky/Cyan 900/800
      '#075985', '#0E7490',              // Tailwind Sky/Cyan 700
      '#1A5276', '#1B4F72',              // Complementary deep blues
    ],
    darkTextColors: [
      '#172554', '#0C4A6E', '#083344',  // Tailwind Blue/Sky/Cyan 950
      '#002766', '#061B38', '#001233',  // Ant/IBM/custom deep blues
      '#0A1929', '#091E33',              // Ultra-dark blues
    ],
    lightTextColors: [
      '#EFF6FF', '#E6F7FF', '#E7F5FF',  // Tailwind/Ant/Open light blues
      '#EDF5FF', '#E3F2FD', '#E1F0FF',  // IBM/Material/Radix light blues
      '#F0F8FF', '#F5FAFF',              // Alice Blue/near-white blue
    ],
  },
  grey: {
    lightBackgrounds: [
      '#FAFAFA', '#F5F5F5', '#EEEEEE',  // Material Grey 50/100/200
      '#F9FAFB', '#F3F4F6', '#E5E7EB',  // Tailwind Gray 50/100/200
      '#F8F9FA', '#F1F3F5', '#E9ECEF',  // Open Color Gray 0/1/2
      '#FAFAFA', '#F5F5F5', '#F0F0F0',  // Ant Design Grey
      '#F4F4F4', '#E0E0E0', '#C6C6C6',  // IBM Carbon Gray 10/20/30
      '#EEF1F5', '#E0E4E9', '#D1D6DC',  // Radix Slate 3/4/5
      '#F8FAFC', '#F1F5F9', '#E2E8F0',  // Tailwind Slate 50/100/200
      '#ECEFF1', '#CFD8DC', '#B0BEC5',  // Material Blue Grey 50/100/200
      '#DEE2E6',                         // Open Color Gray 3
    ],
    darkBackgrounds: [
      '#212121', '#424242', '#616161',  // Material Grey 900/800/700
      '#111827', '#1F2937', '#374151',  // Tailwind Gray 900/800/700
      '#212529', '#343A40', '#495057',  // Open Color Gray 9/8/7
      '#2E3440', '#3B4252', '#434C5E',  // Nord Polar Night
      '#1E1E2E', '#313244', '#45475A',  // Catppuccin Mocha
      '#161616', '#262626', '#393939',  // IBM Carbon Gray 100/90/80
      '#1C2024', '#2B3036', '#3A3F44',  // Radix Slate dark 2/3/4
      '#0F172A', '#1E293B', '#334155',  // Tailwind Slate 900/800/700
      '#282A36',                         // Dracula Background
      '#002B36',                         // Solarized Base03
      '#292524', '#44403C',              // Tailwind Stone 800/700
      '#2C3E50', '#34495E',              // Flat UI Midnight/Wet Asphalt
    ],
    darkTextColors: [
      '#030712', '#0F172A', '#1A1A1A',  // Tailwind Gray 950/Slate 900
      '#111827', '#0C0C0D', '#18181B',  // Tailwind Gray/Zinc 900/950
      '#141414', '#1C1917',              // Ant/Tailwind Stone 900
    ],
    lightTextColors: [
      '#FAFAFA', '#F9FAFB', '#F8F9FA',  // Material/Tailwind/Open white
      '#F8FAFC', '#F4F4F5', '#F5F5F4',  // Tailwind Slate/Zinc/Stone 50
      '#FFFFFF', '#ECEDEE',              // Pure white/Nord Snow Storm
    ],
  },
  yellow: {
    lightBackgrounds: [
      '#FFFDE7', '#FFF9C4', '#FFF59D',  // Material Yellow 50/100/200
      '#FEFCE8', '#FEF9C3', '#FEF08A',  // Tailwind Yellow 50/100/200
      '#FFF9DB', '#FFF3BF', '#FFEC99',  // Open Color Yellow 0/1/2
      '#FEFFE6', '#FFFFB8', '#FFFB8F',  // Ant Design Yellow 1/2/3
      '#FCF4D6', '#FDDC69', '#F2C94C',  // IBM Carbon Yellow 10/20/variant
      '#FEFAE0', '#FAEDCD', '#E9EDC9',  // Calm pastel yellows
      '#FFF8E1', '#FFECB3', '#FFE082',  // Material Amber 50/100/200
      '#FFFBEB', '#FEF3C7', '#FDE68A',  // Tailwind Amber 50/100/200
      '#FDF6E3',                         // Solarized Base3
    ],
    darkBackgrounds: [
      '#F57F17', '#F9A825', '#FBC02D',  // Material Yellow 900/800/700
      '#713F12', '#854D0E', '#A16207',  // Tailwind Yellow 900/800/700
      '#E67700', '#F08C00', '#D9480F',  // Open Color Yellow/Orange 8/7
      '#B58900',                         // Solarized Yellow
      '#D08770',                         // Nord Aurora Orange
      '#DF8E1D',                         // Catppuccin Latte Yellow
      '#8E6A00', '#6C5100', '#483700',  // IBM Carbon Yellow 50/variant
      '#AD5700', '#BC6D00', '#CC7D00',  // Radix Amber dark variants
      '#B7791F', '#975A16', '#744210',  // Tailwind Yellow 600/700/800
      '#92400E', '#78350F',              // Tailwind Amber 800/900
      '#9A7B4F', '#7D6133',              // Earthy golds
      '#D4A017', '#C49102', '#B8860B',  // Gold/DarkGoldenrod
    ],
    darkTextColors: [
      '#422006', '#451A03', '#3B2507',  // Tailwind Yellow/Amber 950
      '#614A19', '#523A0F', '#433005',  // Rich dark ambers
      '#342A09', '#2A2005',              // Ultra-dark yellows
    ],
    lightTextColors: [
      '#FEFCE8', '#FEFFE6', '#FFF9DB',  // Tailwind/Ant/Open light yellows
      '#FFFDE7', '#FCF4D6', '#FFFBEB',  // Material/IBM/Tailwind Amber
      '#FDF6E3', '#FFFFF0',              // Solarized/Ivory
    ],
  },
  orange: {
    lightBackgrounds: [
      '#FFF3E0', '#FFE0B2', '#FFCC80',  // Material Orange 50/100/200
      '#FFF7ED', '#FFEDD5', '#FED7AA',  // Tailwind Orange 50/100/200
      '#FFF4E6', '#FFE8CC', '#FFD8A8',  // Open Color Orange 0/1/2
      '#FFF7E6', '#FFE7BA', '#FFD591',  // Ant Design Orange 1/2/3
      '#FFF2E8', '#FFD9BE', '#FFB784',  // IBM Carbon Orange 10/20/30
      '#FEF2DD', '#FCE4BB', '#F9D49B',  // Radix Amber 3/4/5
      '#FBE9E7', '#FFCCBC', '#FFAB91',  // Material Deep Orange 50/100/200
      '#FFECD2', '#FFE4C4', '#FFDAB9',  // Peach Puff variants
      '#FAF0E6',                         // Linen
    ],
    darkBackgrounds: [
      '#E65100', '#EF6C00', '#F57C00',  // Material Orange 900/800/700
      '#7C2D12', '#9A3412', '#C2410C',  // Tailwind Orange 900/800/700
      '#D9480F', '#E8590C', '#F76707',  // Open Color Orange 9/8/7
      '#CB6820',                         // Solarized-inspired orange
      '#FE640B',                         // Catppuccin Latte Peach
      '#D9480F', '#BF3C08', '#8A2C02',  // IBM Carbon Orange variants
      '#ED6C02', '#E55B00', '#BF4F00',  // MUI/custom deep oranges
      '#BF360C', '#DD2C00',              // Material Deep Orange 900/A700
      '#C05621', '#9C4221', '#7B341E',  // Tailwind Orange 600/700/800
      '#8B4513', '#A0522D',              // Saddle Brown/Sienna
      '#D35400', '#E67E22',              // Flat UI Pumpkin/Carrot
      '#B45309', '#92400E',              // Tailwind Amber 700/800
    ],
    darkTextColors: [
      '#431407', '#7C2D12', '#4A1504',  // Tailwind Orange 950/900
      '#612500', '#3D1503', '#511F08',  // Ant/custom deep oranges
      '#331005', '#270C03',              // Ultra-dark oranges
    ],
    lightTextColors: [
      '#FFF7ED', '#FFF7E6', '#FFF4E6',  // Tailwind/Ant/Open light oranges
      '#FFF3E0', '#FFF2E8', '#FEF2DD',  // Material/IBM/Radix light oranges
      '#FFFAF5', '#FFF8F0',              // Near-white oranges
    ],
  },
  pink: {
    lightBackgrounds: [
      '#FCE4EC', '#F8BBD0', '#F48FB1',  // Material Pink 50/100/200
      '#FDF2F8', '#FCE7F3', '#FBCFE8',  // Tailwind Pink 50/100/200
      '#FFF0F6', '#FFDEEB', '#FCC2D7',  // Open Color Pink 0/1/2
      '#FFF0F6', '#FFD6E7', '#FFADD2',  // Ant Design Magenta 1/2/3
      '#FFF0F7', '#FFD6E8', '#FFB0D2',  // IBM Carbon Magenta 10/20/30
      '#FEE9F5', '#F3CEE7', '#ECADD4',  // Radix Pink 3/4/5
      '#FFF1F2', '#FFE4E6', '#FECDD3',  // Tailwind Rose 50/100/200
      '#FDE2E2', '#F9C4D2', '#F2A7BC',  // Catppuccin-inspired pinks
      '#FFE0EC',                         // Bubblegum pink
    ],
    darkBackgrounds: [
      '#880E4F', '#AD1457', '#C2185B',  // Material Pink 900/800/700
      '#831843', '#9D174D', '#BE185D',  // Tailwind Pink 900/800/700
      '#A61E4D', '#C2255C', '#D6336C',  // Open Color Pink 9/8/7
      '#D6336C',                         // Open Color Pink 7
      '#EA76CB',                         // Catppuccin Mocha Pink
      '#9F1239', '#BE123C', '#E11D48',  // Tailwind Rose 800/700/600
      '#D02670', '#B01B5E', '#720E48',  // IBM Carbon Magenta 50/60/70
      '#D53F8C', '#B83280', '#97266D',  // Chakra Pink 500/600/700
      '#DB2777', '#EC4899',              // Tailwind Pink 600/500
      '#E91E63', '#F06292',              // Material Pink 500/300
      '#9B2C2C', '#822727',              // Tailwind Red deep tones
      '#B5307A', '#93266A',              // Deep magentas
    ],
    darkTextColors: [
      '#500724', '#4A044E', '#4C0519',  // Tailwind Pink/Fuchsia/Rose 950
      '#520339', '#3D0227', '#610445',  // Deep magenta shades
      '#2E0516', '#1F030E',              // Ultra-dark pinks
    ],
    lightTextColors: [
      '#FDF2F8', '#FFF0F6', '#FFF0F6',  // Tailwind/Open/Ant light pinks
      '#FCE4EC', '#FFF0F7', '#FEE9F5',  // Material/IBM/Radix light pinks
      '#FFF5F7', '#FFF0F5',              // LavenderBlush variants
    ],
  },
  purple: {
    lightBackgrounds: [
      '#F3E5F5', '#E1BEE7', '#CE93D8',  // Material Purple 50/100/200
      '#FAF5FF', '#F3E8FF', '#E9D5FF',  // Tailwind Purple 50/100/200
      '#F8F0FC', '#EEBEFA', '#D0BFFF',  // Open Color Grape/Violet 0/1/2
      '#F9F0FF', '#EFDBFF', '#D3ADF7',  // Ant Design Purple 1/2/3
      '#F6F2FF', '#E8DAFF', '#D4BBFF',  // IBM Carbon Purple 10/20/30
      '#F3E7FC', '#EDDBF4', '#E3CCEB',  // Radix Purple 3/4/5
      '#EDE9FE', '#DDD6FE', '#C4B5FD',  // Tailwind Violet 100/200/300
      '#FDF4FF', '#FAE8FF', '#F5D0FE',  // Tailwind Fuchsia 50/100/200
      '#F5F3FF',                         // Tailwind Violet 50
    ],
    darkBackgrounds: [
      '#4A148C', '#6A1B9A', '#7B1FA2',  // Material Purple 900/800/700
      '#581C87', '#6B21A8', '#7C3AED',  // Tailwind Purple 900/800/600
      '#5F3DC4', '#6741D9', '#7048E8',  // Open Color Violet 9/8/7
      '#8839EF',                         // Catppuccin Latte Mauve
      '#B48EAD',                         // Nord Aurora Purple
      '#6C71C4',                         // Solarized Violet
      '#8A3FFC', '#6929C4', '#491D8B',  // IBM Carbon Purple 50/60/70
      '#8B5CF6', '#7C3AED', '#6D28D9',  // Tailwind Violet 500/600/700
      '#9333EA', '#A855F7',              // Tailwind Purple 600/500
      '#8E44AD', '#9B59B6',              // Flat UI Wisteria/Amethyst
      '#7E22CE', '#6B21A8',              // Tailwind Purple 700/800
      '#553C9A', '#44337A', '#6B46C1',  // Chakra Purple 700/800/600
    ],
    darkTextColors: [
      '#3B0764', '#2E1065', '#4A044E',  // Tailwind Purple/Violet/Fuchsia 950
      '#120338', '#1F0A44', '#280B5F',  // Deep violet shades
      '#1A052E', '#0F0320',              // Ultra-dark purples
    ],
    lightTextColors: [
      '#FAF5FF', '#F9F0FF', '#F8F0FC',  // Tailwind/Ant/Open light purples
      '#F3E5F5', '#F6F2FF', '#F3E7FC',  // Material/IBM/Radix light purples
      '#F5F3FF', '#FDF4FF',              // Tailwind Violet/Fuchsia 50
    ],
  },
};

const DOMINANT_COLORS: DominantColor[] = ['red', 'green', 'blue', 'grey', 'yellow', 'orange', 'pink', 'purple'];

// Color harmony map based on color wheel relationships.
// Each entry lists: complementary, triadic pair, and self.
const HARMONIES: Record<DominantColor, DominantColor[]> = {
  red:    ['red', 'green', 'blue', 'yellow'],        // self, complementary, triadic
  green:  ['green', 'red', 'purple', 'orange'],
  blue:   ['blue', 'orange', 'red', 'yellow'],
  grey:   ['grey', 'red', 'blue', 'green'],           // grey is neutral, pairs with anything
  yellow: ['yellow', 'purple', 'red', 'blue'],
  orange: ['orange', 'blue', 'pink', 'green'],
  pink:   ['pink', 'green', 'orange', 'purple'],
  purple: ['purple', 'yellow', 'green', 'orange'],
};

@Injectable({
  providedIn: 'root',
})
export class ColorService {

  getRandomHTMLColor() {
    const lightOrDark = Math.random() < 0.5 ? 'light' : 'dark';
    const backgroundDominant = this.getRandomDominantColor();
    const textDominant = this.getHarmoniousDominantColor(backgroundDominant);
    const backgroundColor = this.getRandomColor(lightOrDark, backgroundDominant);
    const textColor = this.getRandomTextColor(lightOrDark === 'light' ? 'dark' : 'light', textDominant);
    return { background: backgroundColor, text: textColor };
  }

  private getRandomDominantColor(): DominantColor {
    return DOMINANT_COLORS[Math.floor(Math.random() * DOMINANT_COLORS.length)];
  }

  private getHarmoniousDominantColor(input: DominantColor): DominantColor {
    const options = HARMONIES[input];
    return options[Math.floor(Math.random() * options.length)];
  }

  private getRandomColor(preset: 'light' | 'dark', dominant?: DominantColor): string {
    const palette = PALETTES[dominant ?? this.getRandomDominantColor()];
    const colors = preset === 'light' ? palette.lightBackgrounds : palette.darkBackgrounds;
    return colors[Math.floor(Math.random() * colors.length)];
  }

  private getRandomTextColor(preset: 'light' | 'dark', dominant?: DominantColor): string {
    const palette = PALETTES[dominant ?? this.getRandomDominantColor()];
    const colors = preset === 'light' ? palette.lightTextColors : palette.darkTextColors;
    return colors[Math.floor(Math.random() * colors.length)];
  }
}
