declare module 'jpeg-js' {
  export interface JPEGDecodeOptions {
    useTArray?: boolean;
  }

  export interface JPEGDecodedImage {
    width: number;
    height: number;
    data: Uint8Array;
  }

  export function decode(data: Uint8Array, options?: JPEGDecodeOptions): JPEGDecodedImage;
}

declare module 'base64-js' {
  export function toByteArray(base64: string): Uint8Array;
  export function fromByteArray(uint8: Uint8Array): string;
}

declare module 'expo-image-manipulator';
