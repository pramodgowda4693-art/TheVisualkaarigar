import { Fragment, type CSSProperties } from "react";

export function KineticText({ text, offset = 0, letters = false }: { text: string; offset?: number; letters?: boolean }) {
  let index = offset;
  return (
    <span className="kinetic-text" aria-hidden="true">
      {text.split(" ").map((word, position) => (
        <Fragment key={position}>
          {position > 0 && " "}
          <span className="kinetic-word">
            {(letters ? Array.from(word) : [word]).map((part, partIndex) => (
              <span className="kinetic-part" key={partIndex} style={{ "--kinetic-order": index++ } as CSSProperties}>{part}</span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
