export const colors = {
  paper: '#F5F0E6',
  surface: '#FFFCF6',
  ink: '#303C35',
  secondary: '#625F56',
  botanical: '#718575',
  sand: '#D9C8A9',
  terracotta: '#B9795B',
  border: '#E5DED1',
} as const;

export type ColorToken = keyof typeof colors;