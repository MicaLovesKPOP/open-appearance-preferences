export function preferTrueBlackInDarkMode(): Promise<boolean>;
export function parseRegistry(text: string): boolean;
export function useBlack(dark: boolean, protectedPalette: boolean, shared: boolean, local?: boolean | null): boolean;
export function shouldUseTrueBlackDarkMode(options?: {
  local?: boolean | null;
  isDark?: () => boolean;
  protectedPalette?: () => boolean;
}): Promise<boolean>;
