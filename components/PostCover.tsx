import Image from "next/image";

// A cover image when there is one (with an optional dark-theme version),
// otherwise a typographic cover.
export default function PostCover({
  cover,
  coverDark,
  category,
  number,
  priority,
  sizes,
}: {
  cover?: string;
  coverDark?: string;
  category: string;
  number: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (cover) {
    const s = sizes ?? "(min-width: 1100px) 360px, 100vw";
    return (
      <div className={coverDark ? "post-cover has-dark" : "post-cover"}>
        <Image className="cover-light" src={cover} alt="" fill priority={priority} sizes={s} />
        {coverDark && <Image className="cover-dark" src={coverDark} alt="" fill sizes={s} />}
      </div>
    );
  }
  return (
    <div className="post-cover is-type" aria-hidden="true">
      <span className="no">{number}</span>
      <span className="cat">{category}</span>
    </div>
  );
}
