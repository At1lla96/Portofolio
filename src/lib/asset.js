export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const srcSet = (name, widths = [1440, 720]) =>
  widths.map((w) => `${asset(`work/${name}-${w}.webp`)} ${w}w`).join(", ");
