const portfolioPosters: Record<string, string> = {
  "portfolio:ugc01": "/portfolio/thumbnails/ugc01.jpg",
  "portfolio:ugc02": "/portfolio/thumbnails/ugc02.jpg",
  "portfolio:ugc03": "/portfolio/thumbnails/ugc03.jpg",
  "portfolio:ugc04": "/portfolio/thumbnails/ugc04.jpg",
  "portfolio:ugc05": "/portfolio/thumbnails/ugc05.jpg",
  "portfolio:ugc06": "/portfolio/thumbnails/ugc06.jpg",
  "portfolio:ugc07": "/portfolio/thumbnails/ugc07.jpg",
  "portfolio:ugc08": "/portfolio/thumbnails/ugc08.jpg",
  "portfolio:ugc09": "/portfolio/thumbnails/ugc09.jpg",
  "portfolio:ugc10": "/portfolio/thumbnails/ugc10.jpg",
  "portfolio:basc01": "/portfolio/thumbnails/basc01.jpg",
  "portfolio:basc02": "/portfolio/thumbnails/basc02.jpg",
  "portfolio:basc03": "/portfolio/thumbnails/basc03.jpg",
  "portfolio:basc04": "/portfolio/thumbnails/basc04.jpg",
  "portfolio:basc05": "/portfolio/thumbnails/basc05.jpg",
  "portfolio:basc06": "/portfolio/thumbnails/basc06.jpg",
  "portfolio:basc07": "/portfolio/thumbnails/basc07.jpg",
  "portfolio:basc08": "/portfolio/thumbnails/basc08.jpg",
  "portfolio:basc09": "/portfolio/thumbnails/basc09.jpg",
  "portfolio:basc10": "/portfolio/thumbnails/basc10.jpg",
  "portfolio:ce01": "/portfolio/thumbnails/ce01.jpg",
  "portfolio:ce02": "/portfolio/thumbnails/ce02.jpg",
  "portfolio:ce03": "/portfolio/thumbnails/ce03.jpg",
  "portfolio:ce04": "/portfolio/thumbnails/ce04.jpg",
  "portfolio:ce05": "/portfolio/thumbnails/ce05.jpg",
  "portfolio:ce06": "/portfolio/thumbnails/ce06.jpg",
  "portfolio:ce07": "/portfolio/thumbnails/ce07.jpg",
  "portfolio:ce08": "/portfolio/thumbnails/ce08.jpg",
  "portfolio:ce09": "/portfolio/thumbnails/ce09.jpg",
  "portfolio:ce10": "/portfolio/thumbnails/ce10.jpg",
  "portfolio:ctr01": "/portfolio/thumbnails/ctr01.jpg",
  "portfolio:ctr02": "/portfolio/thumbnails/ctr02.jpg",
  "portfolio:ctr03": "/portfolio/thumbnails/ctr03.jpg",
  "portfolio:ctr04": "/portfolio/thumbnails/ctr04.jpg",
  "portfolio:ctr05": "/portfolio/thumbnails/ctr05.jpg",
  "portfolio:ctr06": "/portfolio/thumbnails/ctr06.jpg",
  "portfolio:ctr07": "/portfolio/thumbnails/ctr07.jpg",
  "portfolio:ctr08": "/portfolio/thumbnails/ctr08.jpg",
  "portfolio:ctr09": "/portfolio/thumbnails/ctr09.jpg",
  "portfolio:ctr10": "/portfolio/thumbnails/ctr10.jpg",
  "portfolio:damg01": "/portfolio/thumbnails/damg01.jpg",
  "portfolio:damg02": "/portfolio/thumbnails/damg02.jpg",
  "portfolio:damg03": "/portfolio/thumbnails/damg03.jpg",
  "portfolio:damg04": "/portfolio/thumbnails/damg04.jpg",
  "portfolio:damg05": "/portfolio/thumbnails/damg05.jpg",
  "portfolio:damg06": "/portfolio/thumbnails/damg06.jpg",
  "portfolio:damg07": "/portfolio/thumbnails/damg07.jpg",
  "portfolio:damg08": "/portfolio/thumbnails/damg08.jpg",
  "portfolio:damg09": "/portfolio/thumbnails/damg09.jpg",
  "portfolio:damg10": "/portfolio/thumbnails/damg10.jpg",
  "portfolio:fnapa01": "/portfolio/thumbnails/fnapa01.jpg",
  "portfolio:fnapa02": "/portfolio/thumbnails/fnapa02.jpg",
  "portfolio:fnapa03": "/portfolio/thumbnails/fnapa03.jpg",
  "portfolio:fnapa04": "/portfolio/thumbnails/fnapa04.jpg",
  "portfolio:fnapa05": "/portfolio/thumbnails/fnapa05.jpg",
  "portfolio:fnapa08": "/portfolio/thumbnails/fnapa08.jpg",
  "portfolio:fnapa09": "/portfolio/thumbnails/fnapa09.jpg",
  "portfolio:fnapa10": "/portfolio/thumbnails/fnapa10.jpg",
  "portfolio:foyb01": "/portfolio/thumbnails/foyb01.jpg",
  "portfolio:foyb02": "/portfolio/thumbnails/foyb02.jpg",
  "portfolio:foyb03": "/portfolio/thumbnails/foyb03.jpg",
  "portfolio:foyb04": "/portfolio/thumbnails/foyb04.jpg",
  "portfolio:foyb05": "/portfolio/thumbnails/foyb05.jpg",
  "portfolio:foyb06": "/portfolio/thumbnails/foyb06.jpg",
  "portfolio:foyb07": "/portfolio/thumbnails/foyb07.jpg",
  "portfolio:foyb08": "/portfolio/thumbnails/foyb08.jpg",
  "portfolio:foyb09": "/portfolio/thumbnails/foyb09.jpg",
  "portfolio:foyb10": "/portfolio/thumbnails/foyb10.jpg",
  "portfolio:thpe01": "/portfolio/thumbnails/thpe01.jpg",
  "portfolio:thpe02": "/portfolio/thumbnails/thpe02.jpg",
  "portfolio:thpe03": "/portfolio/thumbnails/thpe03.jpg",
  "portfolio:thpe04": "/portfolio/thumbnails/thpe04.jpg",
  "portfolio:thpe06": "/portfolio/thumbnails/thpe06.jpg",
  "portfolio:thpe07": "/portfolio/thumbnails/thpe07.jpg",
  "portfolio:thpe08": "/portfolio/thumbnails/thpe08.jpg",
  "portfolio:thpe09": "/portfolio/thumbnails/thpe09.jpg"
};

import { portfolioProjects } from "./portfolio";

/** Replace source with a Cloudinary delivery URL, OR set cloudinaryPublicId + the cloud name in .env.local. */
export type MediaItem = { source: string; poster: string; cloudinaryPublicId: string };
export const videos: Record<string, MediaItem> = {
  "2004": {
    "source": "/videos/2004.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "hyper-editz-reel": {
    "source": "/videos/hyper-editz-reel.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "commercial-tech-reel": {
    "source": "/videos/commercial-tech-reel.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "ugc-product-ad": {
    "source": "/videos/ugc-product-ad.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "talking-head-premium-edit": {
    "source": "/videos/talking-head-premium-edit.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "documentary-and-motion-graphics": {
    "source": "/videos/documentary-and-motion-graphics.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "focusing-on-your-brand": {
    "source": "/videos/focusing-on-your-brand.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "beauty-skincare-promotional-ad": {
    "source": "/videos/beauty-skincare-promotional-ad.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "fashion-apparel-promotional-ad": {
    "source": "/videos/fashion-apparel-promotional-ad.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  },
  "car-edit": {
    "source": "/videos/car-edit.mp4",
    "poster": "",
    "cloudinaryPublicId": ""
  }
};
export const images: Record<string, string> = {
  "illinois-location": "/illinois-location-burgundy.webp",
  "profile-hero.jpg": "/hero.jpeg",
  "lifeoz.webp": "/lifeoz.webp",
  "samridhi-organic.webp": "/samridhi-organic.webp",
  "5ive-minutes-of-beauty.webp": "/5ive-minutes-of-beauty.webp",
  "bislova.webp": "/bislova.webp",
  "healthy-jeena-sikho.webp": "/healthy-jeena-sikho.webp",
  "study-abroad-campus.webp": "/study-abroad-campus.webp",
  "bringle-tech.webp": "/bringle-tech.webp",
  "brand-x.webp": "/brand-x.webp"
};
export function imageSource(key: string) { return images[key] || key; }
export function videoSource(key: string) {
  const project = portfolioProjects.find(project => `portfolio:${project.id}` === key);
  if (project) return project.url;
  const item = videos[key];
  if (!item) return '';
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return cloud && item.cloudinaryPublicId
    ? 'https://res.cloudinary.com/' + encodeURIComponent(cloud) + '/video/upload/f_auto,q_auto/' + item.cloudinaryPublicId.split('/').map(encodeURIComponent).join('/')
    : item.source;
}
export function videoPoster(key: string) {
  const item = videos[key];
  if (item?.poster) return item.poster;
  if (portfolioPosters[key]) return portfolioPosters[key];
  const src = videoSource(key);
  return src.includes('res.cloudinary.com/') && src.includes('/video/upload/')
    ? src.replace('/video/upload/', '/video/upload/so_0/').replace(/\.[a-z0-9]+(?:\?.*)?$/i, '') + '.jpg'
    : undefined;
}
