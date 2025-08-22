// HeroSection no tiene props específicos, pero mantenemos la estructura para consistencia
export interface HeroSectionProps {}

export interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  highlightWords?: string[];
  highlightColor?: string;
}
