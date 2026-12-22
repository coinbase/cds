import { createContext } from 'react';

// Scope the stable theme wrapper to controls that must retain focus when their theme changes.
export const ChipThemeStabilityContext = createContext(false);
