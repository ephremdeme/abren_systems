// Abren Systems LLC in structured data (JSON-LD). The home page carries the full Organization;
// every product page names it as publisher by the same @id, so search engines tie Owlbook and
// Hustle Street to one company.

export const ORG_ID = 'https://abrensystems.com/#organization';

/** The full Organization, for the home page. */
export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Abren Systems LLC',
  url: 'https://abrensystems.com/',
  logo: 'https://abrensystems.com/apple-touch-icon.png',
  email: 'ephrem@abrensystems.com',
};

/** A product page's `publisher`: a reference to the Organization above. */
export const publisher = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Abren Systems LLC',
  url: 'https://abrensystems.com/',
};
