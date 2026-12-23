export type Shape = 'circle' | 'squircle' | 'square' | 'rectangle' | 'hexagon';

export type FallbackShape = Shape | 'pill';

export type AspectRatio = [number, number] | Readonly<[number, number]>;
