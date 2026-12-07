import type { ReactNode } from "react";

export default function Polaroid({
  image,
  caption,
  tilt,
}: {
  image?: string;
  caption: ReactNode;
  tilt?: number;
}) {
  return (
    <div
      className="kz-polaroid"
      style={{ transform: `rotate(${tilt || 0}deg)` }}
    >
      {image ? (
        <img src={image} alt={caption as string} />
      ) : (
        <div className="kz-polaroid-empty" />
      )}
      <p>{caption}</p>
    </div>
  );
}

/*export default function Polaroid(
  image: string,
  { caption }: { caption: string },
  tilt?: number,
) {
  return (
    <div
      className="kz-polaroid"
      style={{ transform: `rotate(${tilt || 0}deg)` }}
    >
      {image ? (
        <img src={image} alt={caption} />
      ) : (
        <div className="kz-polaroid-empty" />
      )}
      <p className="kz-polaroid-caption">{caption}</p>
    </div>
  );
}*/
