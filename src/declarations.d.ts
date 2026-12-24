declare module '*.svg' {
  const url: string;
  export default url;
}

declare module '*.png' {
  const url: string;
  export default url;
}

declare module 'get-rgba-palette' {
  type Color = [red: number, green: number, blue: number];
  type Pixels = Uint8ClampedArray;
  type Filter = (pixels: Pixels, index: number) => boolean;

  interface Bin {
    color: Color;
    size: number;
    amount: number;
  }

  interface GetPalette {
    (
      pixels: Pixels,
      count?: number,
      quality?: number,
      filter?: Filter
    ): Color[];
    bins(
      pixels: Pixels,
      count?: number,
      quality?: number,
      filter?: Filter
    ): Bin[];
  }

  const palette: GetPalette;
  export default palette;
}
