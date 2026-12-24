import { IMAGES } from '../assets';

const FILENAME_MAP = {
  'hero-workshop': IMAGES.heroWorkshop,
  'why-choose-car': IMAGES.whyChooseCar,
  'promo-headlight': IMAGES.promoHeadlight,
  'about-workshop': IMAGES.aboutWorkshop,
  'service-oil': IMAGES.serviceOil,
  'service-brake': IMAGES.serviceBrake,
  'service-battery': IMAGES.serviceBattery,
  'service-ac': IMAGES.serviceAc,
  'service-tire': IMAGES.serviceTire,
  'service-engine': IMAGES.serviceEngine,
  'service-suspension': IMAGES.serviceSuspension,
  'service-general': IMAGES.serviceGeneral,
  'blog-workshop': IMAGES.blogWorkshop,
  'blog-repair': IMAGES.blogRepair,
  'blog-garage': IMAGES.blogGarage,
  'customer-1': IMAGES.customer1,
  'customer-2': IMAGES.customer2,
  'customer-3': IMAGES.customer3,
  'customer-4': IMAGES.customer4,
  'team-1': IMAGES.team1,
  'team-2': IMAGES.team2,
  'team-4': IMAGES.team4,
  'team-tech': IMAGES.teamTech,
};

/**
 * Resolves an image path or imageKey stored in Firestore cleanly across dev and Vercel prod builds.
 */
export function resolveImageSrc(image, imageKey = '', fallback = IMAGES.serviceGeneral) {
  if (typeof image === 'string' && image.trim()) {
    const clean = image.trim();
    if (clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('data:image/')) {
      return clean;
    }
    for (const [slug, asset] of Object.entries(FILENAME_MAP)) {
      if (clean.includes(slug)) {
        return asset;
      }
    }
  }

  if (imageKey && IMAGES[imageKey]) {
    return IMAGES[imageKey];
  }

  return fallback;
}
