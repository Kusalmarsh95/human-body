import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface ModelViewerElement extends HTMLElement {
  src?: string;
  iosSrc?: string;
  alt?: string;
  ar?: boolean;
  arModes?: string;
  cameraControls?: boolean;
  autoRotate?: boolean;
  shadowIntensity?: string | number;
  activateAR?: () => Promise<void>;
  canActivateAR?: boolean;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<
        HTMLAttributes<ModelViewerElement> & {
          src?: string;
          'ios-src'?: string;
          alt?: string;
          ar?: boolean;
          'ar-modes'?: string;
          'ar-scale'?: string;
          'camera-controls'?: boolean;
          'auto-rotate'?: boolean;
          'shadow-intensity'?: string | number;
          'environment-image'?: string;
          exposure?: string | number;
          poster?: string;
          loading?: 'auto' | 'lazy' | 'eager';
        },
        ModelViewerElement
      >;
    }
  }
}

export {};
