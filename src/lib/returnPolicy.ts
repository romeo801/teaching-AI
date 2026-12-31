// Return policy for Product offers in structured data. Mirrors /refunds/: digital content, no returns
// once access starts (faults we can't fix are still refunded). Google needs countries + category on an
// Offer; merchantReturnLink is only accepted at Organization level.
export const returnPolicy = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'AL', 'CH', 'GB', 'NO', 'US', 'CA', 'AU'],
  returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
};
