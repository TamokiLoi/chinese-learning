import type { ReactNode } from "react";
import { supportedHanziCharacters } from "./hanziCharacterCatalog";

const supportedHanziCharacterSet = new Set(Array.from(supportedHanziCharacters));
export const isSupportedHanziCharacter = (character: string) => supportedHanziCharacterSet.has(character);

type Props = {
  text: string;
  className?: string;
  onOpenCharacter?: (character: string) => void;
};

export function HanziText({ text, className = "", onOpenCharacter }: Props) {
  const content: ReactNode[] = Array.from(text).map((character, index) => {
    if (onOpenCharacter && isSupportedHanziCharacter(character)) {
      return <button className="hanzi-character-link" type="button" key={`${character}-${index}`} aria-label={`Mở chi tiết chữ ${character}`} onClick={() => onOpenCharacter(character)}>{character}</button>;
    }
    return <span key={`${character}-${index}`}>{character}</span>;
  });

  return <span className={`hanzi ${className}`} lang="zh-Hans">{content}</span>;
}
