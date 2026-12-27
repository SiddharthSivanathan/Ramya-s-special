const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/** Images are served from /public/images, or from Cloudinary when a cloud name is configured. */
export const img = (path: string) =>
  cloud ? `https://res.cloudinary.com/${cloud}/image/upload/f_auto,q_auto/ramyas/${path}` : `/images/${path}`;

export const photo = (name: string) => img(`photos/${name}.jpg`);
export const pack = (name: string) => img(`packs/${name}.webp`);
