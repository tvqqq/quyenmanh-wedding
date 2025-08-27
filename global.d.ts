declare namespace JSX {
  interface IntrinsicElements {
    'dotlottie-player': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    > & {
      autoplay?: boolean;
      loop?: boolean;
      controls?: boolean;
      src?: string;
      background?: string;
      mode?: 'normal' | 'bounce';
      speed?: number;
    };
  }
}
