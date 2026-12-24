// Who the site is about, as search engines read it (schema.org). One copy, used by every page.
export const siteUrl = 'https://willjarvis.co';
export const personId = `${siteUrl}/#person`;

/** Will's own profiles elsewhere. Search engines use these to tell him apart from other people of the same name. */
export const sameAs = [
  'https://www.imdb.com/name/nm15210832/',
  'https://www.linkedin.com/in/will-t-jarvis/',
  'https://www.instagram.com/willjarvis.1996/',
  'https://creativepool.com/will-jarvis89',
];

export const rdContent = {
  '@type': 'Organization',
  'name': 'RD Content',
  'url': 'https://www.rdcontent.com',
};

/** A short reference to Will, for pages that credit him on a piece of work. */
export const personRef = {
  '@type': 'Person',
  '@id': personId,
  'name': 'Will Jarvis',
  'url': siteUrl,
};

export const person = {
  '@type': 'Person',
  '@id': personId,
  'name': 'Will Jarvis',
  'givenName': 'Will',
  'familyName': 'Jarvis',
  'alternateName': 'William Jarvis',
  'url': siteUrl,
  'mainEntityOfPage': `${siteUrl}/about/`,
  'image': `${siteUrl}/images/portrait.webp`,
  'description': 'Creative Producer and Scriptwriter based in London, producing branded content for global brands including Hamilton Watches, Chelsea FC, Manchester City, Booking.com and Formula 1.',
  'disambiguatingDescription': 'London-based Creative Producer and Scriptwriter at RD Content, producing branded content, short films and TV development.',
  'jobTitle': 'Creative Producer & Scriptwriter',
  'worksFor': rdContent,
  'address': { '@type': 'PostalAddress', 'addressLocality': 'London', 'addressCountry': 'GB' },
  'alumniOf': [
    { '@type': 'EducationalOrganization', 'name': 'Royal Central School of Speech and Drama' },
    { '@type': 'EducationalOrganization', 'name': 'University of Exeter' },
  ],
  'hasOccupation': [
    { '@type': 'Occupation', 'name': 'Creative Producer', 'occupationalCategory': '27-2012.00', 'description': 'Produces branded content films, commercials and short-form content for global brands.' },
    { '@type': 'Occupation', 'name': 'Scriptwriter', 'occupationalCategory': '27-3043.00', 'description': 'Writes scripts for branded content, short films and TV development.' },
  ],
  'knowsAbout': ['Branded Content Production', 'Film Production', 'Scriptwriting', 'TV Development', 'Commercial Production', 'Creative Direction', 'Theatre'],
  'award': [
    'Gold and Silver, Cannes Corporate Media & TV Awards 2026',
    'Gold, EVCOM London Live and Film Awards 2026',
    'Three Platinum and one Gold MUSE Creative Award 2026',
    'Gold, US International Awards 2026',
    'Silver, Creativepool Annual 2026',
    'Jury Award for Best Performance, Rob Knox London Film Festival 2025',
  ],
  'sameAs': sameAs,
};
