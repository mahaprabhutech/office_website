import gaumitra from './products/gaumitra';
import jeevSathi from './products/jeev-sathi';

const productProfiles = { gaumitra, 'jeev-sathi': jeevSathi };

export function getProductProfile(slug) {
  return productProfiles[slug] || null;
}

export function isFlagshipProduct(slug) {
  return Boolean(productProfiles[slug]);
}

export default productProfiles;
