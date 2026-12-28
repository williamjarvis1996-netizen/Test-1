export interface ProjectLink {
  url: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short client-led name for the home strip hover, alt text and browser tab. Falls back to title. */
  label?: string;
  /** Full browser-tab and search-result title. */
  seoTitle?: string;
  client?: string;
  category: 'branded' | 'film' | 'tv' | 'other';
  /** What the piece is, where the category name says too little ("Theatre" on a play, not "Other Work"). Falls back to the category. */
  kind?: string;
  year: string;
  role: string;
  description: string[];
  awards?: string[];
  details?: { key: string; value: string }[];
  keywords?: string[];
  metaDescription?: string;
  image?: string;
  /** Campaign stills, shown below the film. Files go in public/images/photos/. The order decides how the rows fill: check a new set at phone, tablet and desktop widths. */
  photos?: { by: string; items: { src: string; alt: string; width: number; height: number }[] };
  links?: ProjectLink[];
  featured?: boolean;
  wide?: boolean;
  num: string;
}

export const categories = {
  branded: 'Branded Content',
  film: 'Film',
  tv: 'TV Development',
  other: 'Theatre & Other Work',
} as const;

export const projects: Project[] = [
  {
    slug: 'hamilton-in-the-midst-of-it',
    seoTitle: 'The Magic in the Mess | Hamilton Watches film | Will Jarvis',
    title: 'The Magic in the Mess',
    label: 'Hamilton Watches Festive Campaign',
    client: 'Hamilton Watches',
    category: 'branded',
    year: 'Autumn 2026',
    role: 'Lead Producer / Writer',
    num: '01',
    wide: true,
    image: 'images/hamilton-in-the-midst-of-it.gif',
    photos: {
      by: 'Makiyo Lio',
      items: [
        { src: 'hamilton-popcorn.webp', alt: 'Two hands wearing Hamilton watches reach into a bowl of popcorn', width: 1800, height: 1201 },
        { src: 'hamilton-presents.webp', alt: 'A woman kneels by a Christmas tree with an armful of wrapped presents, a Hamilton watch on her wrist', width: 1001, height: 1500 },
        { src: 'hamilton-box.webp', alt: 'Hands hold a Hamilton box over wrapping paper', width: 1001, height: 1500 },
        { src: 'hamilton-ribbon.webp', alt: 'Hands tie red ribbon around a Hamilton box', width: 1800, height: 1201 },
        { src: 'hamilton-hug.webp', alt: 'A woman laughs as she hugs a stack of presents', width: 1001, height: 1500 },
        { src: 'hamilton-baking.webp', alt: 'A hand wearing a Hamilton watch presses cookie dough on a floured board', width: 1001, height: 1500 },
        { src: 'hamilton-oven.webp', alt: 'A man covered in flour takes a tray of biscuits out of the oven, a Hamilton watch on his wrist', width: 1001, height: 1500 },
        { src: 'hamilton-sofa.webp', alt: 'A man in a festive knitted vest asleep on the sofa under a shelf of Christmas stockings', width: 1800, height: 1201 },
        { src: 'hamilton-popcorn-bowl.webp', alt: 'A hand wearing a blue-dialled Hamilton watch takes a handful of popcorn', width: 1001, height: 1500 },
      ],
    },
    links: [{ url: 'https://www.youtube.com/watch?v=I3nuBTHuRHA', label: 'Watch' }],
    details: [
      { key: 'Director', value: 'Bailey Smith' },
      { key: 'DOP', value: 'James Parsons' },
      { key: 'Location', value: 'Hertfordshire' },
    ],
    keywords: ['Hamilton Watches', 'festive campaign', 'Christmas', 'branded content', 'watch film', 'slow motion', 'match-cut transitions', 'Hertfordshire', 'high-speed cameras', 'luxury watches', 'Bailey Smith', 'James Parsons', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Festive branded campaign for Hamilton Watches. Three Christmas Eve storylines shot on high-speed cameras. Produced by Will Jarvis at RD Content.',
    description: [
      '"The Magic in the Mess" is Hamilton Watches\' festive campaign, set in the chaos of Christmas Eve. Three storylines overlap, each built around a different watch, with match cuts carrying the film from one to the next.',
      'I wrote and produced it at RD Content, taking it from concept to delivery with director Bailey Smith and DOP James Parsons. The shoot ran for three days at a manor house in Hertfordshire, with two camera units and a social unit working at the same time. We shot on high-speed cameras so the hero moments could play in slow motion. I also looked after talent, locations and the client relationship through several rounds of approvals.',
      'We delivered five films, each with motion graphics, sound design and a colour grade. The top-down, locked-on-the-wrist look comes from "Power Up", the Hamilton film that introduced it.',
    ],
    featured: true,
  },
  {
    slug: 'hamilton-power-up',
    seoTitle: 'Power Up | Hamilton Watches launch film | Will Jarvis',
    title: 'Power Up',
    label: 'Hamilton Watches "Power Up"',
    client: 'Hamilton Watches',
    category: 'branded',
    year: 'Spring 2025',
    role: 'Post-Production Producer',
    num: '02',
    image: 'images/hamilton-power-up.gif',
    links: [{ url: 'https://www.youtube.com/watch?v=aKi2dFwtTxo', label: 'Watch' }],
    details: [
      { key: 'Watch', value: 'Power Reserve Mechanical 40mm' },
      { key: 'Director', value: 'Ron Mulvey' },
      { key: 'Shooting Producer', value: 'Will Newton' },
    ],
    keywords: ['Hamilton Watches', 'Power Reserve Mechanical 40mm', 'Khaki Field Titanium', 'Ron Mulvey', 'Will Newton', 'Cannes Corporate Media Awards', 'Lens Awards', 'branded content', 'watch film', 'power reserve', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Launch film for the Hamilton Power Reserve Mechanical 40mm. Gold at the Cannes Corporate Media & TV Awards 2026. Produced at RD Content.',
    description: [
      '"Power Up" launched the Hamilton Power Reserve Mechanical 40mm, a watch that shows its power reserve on the dial. The film is built around that indicator. It also introduced the top-down, locked-on-the-wrist look that became a signature of Hamilton\'s branded content.',
      'I ran post-production as Creative Producer at RD Content: the edit, colour grade, sound design and motion graphics. Shooting producer Will Newton, director Ron Mulvey and I built the film\'s energy metaphor around the power reserve.',
      'The film won Gold at the Cannes Corporate Media & TV Awards 2026 for Product and Launch Videos, and it is shortlisted for Best Creative Execution at the Lens Awards 2027. Its look carried straight into the festive campaign that followed.',
    ],
    awards: [
      'Gold at the Cannes Corporate Media & TV Awards 2026 (Product and Launch Videos)',
      'Shortlisted for the Lens Awards 2027, Best Creative Execution (result February 2027)',
    ],
    featured: true,
  },
  {
    slug: 'hamilton-into-the-wild',
    seoTitle: 'Into the Wild | Hamilton Watches series | Will Jarvis',
    title: 'Into the Wild',
    label: 'Hamilton Watches "Into the Wild"',
    client: 'Hamilton Watches',
    category: 'branded',
    year: 'Winter 2025',
    role: 'Lead Producer',
    num: '03',
    image: 'images/hamilton-into-the-wild.gif',
    links: [
      { url: 'https://www.youtube.com/watch?v=Rl0pLkaWXs4', label: 'Watch Episode 1' },
      { url: 'https://www.youtube.com/watch?v=EWpCx7rLcSk', label: 'Watch Episode 2' },
      { url: 'https://www.youtube.com/watch?v=dhcNE25wCg4', label: 'Watch Episode 3' },
    ],
    details: [
      { key: 'Watches', value: 'Khaki Field Bronze, Khaki Field King, Khaki Field Power Reserve' },
      { key: 'Director', value: 'Ron Mulvey' },
      { key: 'DOP', value: 'Angus Steele' },
    ],
    keywords: ['Hamilton Watches', 'Khaki Field Bronze', 'Khaki Field King', 'Khaki Field Power Reserve', 'Into the Wild', 'Ron Mulvey', 'Angus Steele', 'Wales', 'branded content', 'watch film', 'outdoor', 'adventure', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Three-part branded series for Hamilton Watches Khaki Field collection. Shot across rural Wales. Produced by Will Jarvis at RD Content.',
    description: [
      '"Into the Wild" is a three-part series for three Hamilton Khaki Field watches. The Khaki Field is an outdoor tool built for rough terrain, and adventure runs through Hamilton\'s heritage, so we took the watches to rural Wales and shot in natural light against rugged countryside.',
      'I produced the series at RD Content with director Ron Mulvey, running a three-day location shoot across remote Welsh countryside. DOP Angus Steele and I worked closely on a look that suited the Khaki Field\'s character.',
      'We delivered three films to Hamilton, and I managed post-production through to sign-off.',
    ],
    featured: true,
  },
  {
    slug: 'booking-traveller-review-awards',
    seoTitle: 'Where Hospitality Begins | Booking.com | Will Jarvis',
    title: 'Where Hospitality Begins',
    label: 'Booking.com',
    client: 'Booking.com',
    category: 'branded',
    year: 'Autumn 2025',
    role: 'Co-Producer / Creative Lead',
    num: '04',
    wide: true,
    image: 'images/booking-traveller-review-awards.gif',
    photos: {
      by: 'Makiyo Lio',
      items: [
        { src: 'booking-palm-springs.webp', alt: 'A host greets a family arriving by taxi in Palm Springs, a blue Booking.com award propped on their suitcases', width: 2000, height: 1307 },
        { src: 'booking-bedroom.webp', alt: 'A child smiles from behind a pink telephone while a host makes the bed', width: 1800, height: 1201 },
        { src: 'booking-hosts.webp', alt: 'A family of hosts in their garden, holding their Booking.com award', width: 1800, height: 1201 },
        { src: 'booking-trophy.webp', alt: 'Four girls in blue football kit celebrate with a trophy under a red evening sky', width: 1800, height: 1201 },
        { src: 'booking-workshop.webp', alt: 'Three people at work by lamplight in a crowded workshop', width: 1800, height: 1201 },
        { src: 'booking-pool.webp', alt: 'A guest throws his arms wide as he sits down at the edge of a pool, with a host behind the garden bar', width: 1001, height: 1500 },
        { src: 'booking-hoxton.webp', alt: 'The team at The Hoxton, Downtown LA on the roof terrace with their Booking.com award', width: 1800, height: 1201 },
      ],
    },
    links: [
      { url: 'https://www.youtube.com/watch?v=A6IfbTf06PU', label: 'Watch Hero Film' },
      { url: 'https://www.youtube.com/watch?v=RVkZrQ3n7Jw', label: 'Watch Hoxton Spotlight' },
      { url: 'https://awards.booking.com/en-gb/accommodations', label: 'Booking.com awards site' },
    ],
    details: [
      { key: 'Campaign', value: 'Traveller Review Awards 2026 (14th Annual)' },
      { key: 'Hero Film', value: 'Where Hospitality Begins' },
      { key: 'Partners Recognised', value: '1.81 million across 221 countries' },
      { key: 'Production Company', value: 'RD Content' },
    ],
    keywords: ['Booking.com', 'Traveller Review Awards', 'TRA 2026', 'Where Hospitality Begins', 'Hoxton', 'hospitality', 'travel', 'branded content', 'real partners', 'hero film', 'spotlight film', 'social content', 'MUSE Awards', 'Cannes Corporate Media & TV Awards', 'EVCOM Awards', 'US International Awards', 'Creativepool Annual', 'Lens Awards', '1st AD', 'co-producer', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Booking.com Traveller Review Awards 2026 campaign. Eight awards including EVCOM Gold, Cannes Corporate Silver and four MUSE Awards. Produced at RD Content.',
    description: [
      'Booking.com\'s 14th annual Traveller Review Awards celebrated 1.81 million partners across 221 countries. For the hero film, "Where Hospitality Begins", the campaign turned to human storytelling, with real award-winning partners on screen in place of professional talent.',
      'I co-produced at RD Content and was 1st AD on set, running the schedule and the floor across several locations with real contributors. I also helped shape the campaign\'s channel strategy and deliverables.',
      'We delivered a hero film, social content, a stills campaign and creative for Booking.com\'s own channels. Partners downloaded more than 3 million award assets, and satisfaction among US partners rose from 78% to 92%. The campaign has won eight awards, including Gold at the EVCOM London Live and Film Awards, Silver at the Cannes Corporate Media & TV Awards and four MUSE Creative Awards, three of them Platinum. It is also shortlisted for the Lens Awards 2027.',
    ],
    awards: [
      'Gold at the EVCOM London Live and Film Awards 2026 (Best Films in a Digital Campaign)',
      'Silver at the Cannes Corporate Media & TV Awards 2026 (Marketing Communication, B2B)',
      'Four MUSE Creative Awards 2026 (three Platinum, one Gold)',
      'Gold at the US International Awards 2026',
      'Silver at the Creativepool Annual 2026 (B2B)',
      'Shortlisted for the Lens Awards 2027, Best Use of Video from the Hospitality Sector (result February 2027)',
    ],
    featured: true,
  },
  {
    slug: 'chelsea-damac',
    seoTitle: 'Chelsea FC x DAMAC Properties branded films | Will Jarvis',
    title: 'Chelsea FC',
    client: 'Chelsea FC / DAMAC Properties',
    category: 'branded',
    year: 'Spring 2026',
    role: 'Lead Producer',
    num: '05',
    image: 'images/chelsea-damac.gif',
    photos: {
      by: 'Joshua Bratt',
      items: [{ src: 'chelsea-caicedo.webp', alt: 'Moises Caicedo in Chelsea kit, smiling and holding out a blue Chelsea Residences by DAMAC box', width: 1200, height: 1521 }],
    },
    links: [
      { url: 'https://www.youtube.com/watch?v=5o_azlXU-xc', label: 'Watch Blue Wave' },
      { url: 'https://www.youtube.com/watch?v=SgZhpGc-M1Y', label: 'Watch Cole Palmer in VR' },
      { url: 'https://www.youtube.com/watch?v=DmxP4WeiiHs', label: 'Watch Skydiving' },
    ],
    details: [
      { key: 'Players', value: 'Cole Palmer, Enzo Fernandez, Moises Caicedo, Wesley Fofana, Trevoh Chalobah' },
      { key: 'VFX', value: 'FocusFrame' },
      { key: 'Location', value: 'Studio shoot, London' },
    ],
    keywords: ['Chelsea FC', 'DAMAC Properties', 'Chelsea Residences', 'Matchday in the Sky', 'Metaverse', 'Cole Palmer', 'Enzo Fernandez', 'Moises Caicedo', 'Wesley Fofana', 'Trevoh Chalobah', 'branded content', 'football', 'Premier League', 'FocusFrame', 'VFX', 'green screen', 'skydiving', 'VR', 'Dubai', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Three branded films for Chelsea FC x DAMAC Properties featuring Cole Palmer, Enzo Fernandez and Moises Caicedo. Produced at RD Content.',
    description: [
      'DAMAC Properties\' campaign for Chelsea Residences is three ads: the hero spot, "Matchday in the Sky", and two "Metaverse" comedy films. Between them they take in a floating pitch, skydiving and a VR locker room.',
      'Chelsea FC players Cole Palmer, Enzo Fernandez, Moises Caicedo, Wesley Fofana and Trevoh Chalobah feature, and each was available for 15 minutes. I produced the campaign at RD Content, running a two-day studio shoot with two units working at the same time. One built the Matchday platform sequences with body doubles who could really play football, while the other shot green screen for the Metaverse films.',
      'I coordinated the VFX with FocusFrame, and we delivered the campaign to DAMAC in multiple formats.',
    ],
  },
  {
    slug: 'fora-at-five',
    seoTitle: 'Fora at Five | Fora Travel brand film | Will Jarvis',
    title: 'Fora at Five',
    label: 'Fora Travel',
    client: 'Fora Travel',
    category: 'branded',
    year: 'Summer 2026',
    role: 'Lead Producer',
    num: '06',
    image: 'images/fora-at-five.gif',
    links: [
      { url: 'https://www.youtube.com/watch?v=DxAVfx8Igeo', label: 'Watch Fora at Five' },
      { url: 'https://www.instagram.com/p/DeHbSe8twp9/?hl=en', label: 'Watch Fora UK' },
    ],
    details: [
      { key: 'Director (Fora at Five)', value: 'Sam McMullen' },
      { key: 'Director (Fora UK)', value: 'Ewan Thomas' },
      { key: 'DOP', value: 'James Parsons' },
      { key: 'Editor', value: 'Ravi Chauhan' },
      { key: 'Locations', value: 'London, Palermo (Villa Igiea, Teatro Massimo, Capo Market, Piazza Bellini, San Saverio)' },
    ],
    keywords: ['Fora Travel', 'Fora at Five', 'fifth anniversary', 'Sam McMullen', 'Ewan Thomas', 'James Parsons', 'Ravi Chauhan', 'Palermo', 'Sicily', 'Villa Igiea', 'Teatro Massimo', 'Capo Market', 'travel advisor', 'branded content', 'London', 'RD Content', 'Will Jarvis'],
    metaDescription: 'Hero brand film for Fora Travel\'s fifth anniversary. Shot across London and Palermo, Sicily. Produced by Will Jarvis at RD Content.',
    description: [
      '"Fora at Five" is the hero brand film for Fora Travel\'s fifth anniversary. It follows a family returning to Palermo for a 50th wedding anniversary, a trip put together by their Fora travel advisor.',
      'I produced the film from start to finish at RD Content, working with director Sam McMullen and DOP James Parsons. We shot in two countries. The advisor sequences were studio shoots in London. Palermo was three days of location work with a London and local crew, at locations including Villa Igiea, Teatro Massimo, Capo Market, Piazza Bellini and San Saverio church.',
      'Post-production included a split-screen VFX sequence, and I managed it through to final delivery. I have since produced more work for Fora, including their UK introductory film for new advisors entering the British market.',
    ],
    awards: [
      'Shortlisted for the Lens Awards 2027, Best Use of Video from the Sport, Travel, Leisure and Tourism Sector (result February 2027)',
    ],
    featured: true,
  },
  {
    slug: 'mcfc-ohana',
    seoTitle: 'Manchester City Yas Residences launch film | Will Jarvis',
    title: 'Manchester City FC',
    client: 'Manchester City FC / Ohana',
    category: 'branded',
    year: 'Spring 2026',
    role: 'Lead Producer',
    num: '07',
    image: 'images/mcfc-ohana.gif',
    links: [{ url: 'https://www.youtube.com/watch?v=WKEuRSS-1Mw', label: 'Watch' }],
    keywords: ['Manchester City FC', 'Ohana', 'Yas Residences', 'Yas Island', 'Abu Dhabi', 'MCFC', 'branded content', '3D render', 'live action', 'football', 'Premier League', 'RD Content'],
    metaDescription: 'Launch film for Manchester City Yas Residences by Ohana. Live-action and 3D renders shot in Manchester and Abu Dhabi. Produced at RD Content.',
    description: [
      'Manchester City Yas Residences by Ohana is a $4.1 billion waterfront development on Yas Island in Abu Dhabi. Its launch film mixes live-action footage of Manchester City players with 3D-rendered environments and invites viewers to explore the new residences.',
      'I produced it at RD Content in three phases: location work at Manchester City\'s training facilities, live-action sequences in Abu Dhabi, and the 3D-rendered assets, which I oversaw. That meant coordinating player availability, crew in two countries and the compositing of the renders into the final film.',
      'The finished film ties the development to the global Manchester City brand and moves between real and rendered environments throughout.',
    ],
  },
  {
    slug: 'aortic',
    seoTitle: 'Aortic | Short film written by Will Jarvis',
    title: 'Aortic',
    category: 'film',
    year: 'Summer 2024',
    role: 'Writer / Co-Producer',
    num: '08',
    image: 'images/aortic.gif',
    links: [
      { url: '/writing/#aortic', label: 'Read the Opening Pages' },
      { url: 'https://www.imdb.com/title/tt28815002/', label: 'View on IMDb' },
      { url: 'https://www.amazon.co.uk/Silence-Stacks-New-Voices-Rise-ebook/dp/B0G2M56CNY/', label: 'Read the Full Script' },
    ],
    keywords: ['Aortic', 'short film', 'Macauley Keeper', 'Niamh Marie Smith', 'Rob Knox London Film Festival', 'Best Performance', 'drama', 'British film', 'London', 'screenwriter', 'London Library', 'Emerging Writers Programme', 'From the Silence of the Stacks'],
    metaDescription: 'Award-winning short film written by Will Jarvis. Winner of Best Performance at the Rob Knox London Film Festival 2025. Starring Macauley Keeper.',
    description: [
      'A man shuts himself in a hospital broom cupboard to leave a voice note for an old friend. "Aortic" is a short film about self-acceptance, the weight of time and the courage to keep moving forwards.',
      'I wrote the screenplay, took it to director Niamh Marie Smith and co-produced. We shot in November 2023 with Macauley Keeper in the lead role as Jack.',
      'The film had its world premiere at Picturehouse Central. Macauley Keeper won the Jury Award for Best Performance at the Rob Knox London Film Festival 2025, and the screenplay is published in From the Silence of the Stacks, New Voices Rise, the London Library Emerging Writers Programme anthology.',
    ],
    awards: [
      'Jury Award for Best Performance (Macauley Keeper) at the Rob Knox London Film Festival 2025',
      'Screenplay published in From the Silence of the Stacks, New Voices Rise (London Library)',
    ],
  },
  {
    slug: 'steaks',
    seoTitle: 'Steaks | Comedy short | Will Jarvis, Script Editor',
    title: 'Steaks',
    category: 'film',
    year: 'Autumn 2025',
    role: 'Script Editor & Script Supervisor',
    num: '09',
    image: 'images/steaks.gif',
    keywords: ['Steaks', 'comedy short', 'short film', 'Abi Clark', 'Jake Bhardwaj', 'Ste Hinde', 'script editor', 'script supervisor', 'London', 'British film'],
    metaDescription: 'Comedy short film directed by Ste Hinde, starring Abi Clark and Jake Bhardwaj. Will Jarvis served as script editor and script supervisor.',
    description: [
      '"Steaks" is a comedy short starring Abi Clark and Jake Bhardwaj and directed by Ste Hinde.',
      'I was script editor and script supervisor. Before the shoot I worked with Ste to tighten the comedy and sharpen the story structure. On set I tracked continuity across dialogue, props and blocking.',
      'Ste\'s credits include branded content for Google, Apple, Pepsi and Barclays, and his comedy shorts have screened at London Independent Film Festival and Barnes Film Festival. He won a National RTS Award for his documentary Confido.',
    ],
  },
  {
    slug: 'dinner-diamonds-and-death',
    seoTitle: 'Dinner, Diamonds and Death | Short film directed by Will Jarvis',
    title: 'Dinner, Diamonds and Death',
    category: 'film',
    year: 'Winter 2026',
    role: 'Director / Co-Writer',
    num: '10',
    image: 'images/dinner-diamonds-and-death.gif',
    links: [
      { url: 'https://www.instagram.com/dinnerdiamondsdeathfilm/', label: 'Follow on Instagram' },
      { url: 'https://www.imdb.com/title/tt38363653/', label: 'View on IMDb' },
    ],
    details: [
      { key: 'Director', value: 'Will Jarvis' },
      { key: 'Writers', value: 'Will Jarvis, Sean Nwachukwu, Adam Sorrell' },
      { key: 'Producer', value: 'Sean Nwachukwu' },
      { key: 'Executive Producer', value: 'Christina Boleat' },
      { key: 'Cast', value: 'Nina Agathou, Alice Motta, Duane C Tucker, Sam Mazlow, Harry Clarke, Helen Laurens, Benjy Abu' },
      { key: 'Casting Director', value: 'Zayd Choudhry' },
      { key: 'Production Designer', value: 'Christina Boleat' },
      { key: 'Locations', value: 'London, Gravesend, Chadwell Heath' },
    ],
    keywords: ['Dinner Diamonds and Death', 'short film', 'psychological thriller', 'non-linear', 'London', 'crime', 'criminal underworld', 'Will Jarvis', 'Sean Nwachukwu', 'Adam Sorrell', 'Nina Agathou', 'Alice Motta', 'Duane C Tucker', 'Sam Mazlow', 'Harry Clarke', 'Helen Laurens', 'Christina Boleat', 'Zayd Choudhry', 'Gravesend', 'Chadwell Heath', 'British film'],
    metaDescription: 'Non-linear psychological thriller directed by Will Jarvis, starring Nina Agathou and Alice Motta. Currently in post-production.',
    description: [
      '"Dinner, Diamonds and Death" is a non-linear psychological thriller set in London\'s criminal underworld. The story moves between timelines, and the audience pieces the puzzle together alongside the characters.',
      'I directed, and wrote the script with Sean Nwachukwu and Adam Sorrell. I wanted to get away from the London skyline that crime films usually lean on, so the story stays behind closed doors, where the danger follows you inside. We shot across London, Gravesend and Chadwell Heath. Sean produced, and Christina Boleat was executive producer and production designer.',
      'The cast is Nina Agathou, Alice Motta, Duane C Tucker, Sam Mazlow, Harry Clarke, Helen Laurens and Benjy Abu. The film is in post-production: picture is locked and the colour grade is under way.',
    ],
    featured: true,
  },
  {
    slug: 'break-a-leg',
    seoTitle: 'Break A Leg | TV series created by Will Jarvis',
    title: 'Break A Leg',
    category: 'tv',
    year: '2024',
    role: 'Creator / Writer',
    num: '11',
    image: 'images/break-a-leg.gif',
    keywords: ['Break A Leg', 'dark comedy', 'thriller', 'TV series', 'TV development', 'Netflix', 'ITV', 'Hager Moss', 'GGG', 'Gary Got Got', 'SERIENCAMP', 'Soho', 'London', 'screenwriter', 'pilot script'],
    metaDescription: 'Dark comedy thriller TV series created by Will Jarvis. 6 x 30 min. In development with Netflix, ITV and Hager Moss.',
    description: [
      'A struggling acting student takes a job chopping up corpses, and her acting dramatically improves. "Break A Leg" is a 6 x 30 minute dark comedy thriller.',
      'It follows Riley across Soho, Tower Hamlets and Docklands as she rises through drama school and sinks deeper into her aunt\'s criminal operation. I created the series with Moritz Matzmorr and Naala Vanslembrouck as part of the writing collective GGG (Gary Got Got). It started as a German-language project, which I adapted into an English-language original. I wrote the full pilot script, outlined all six episodes and built the pitch deck.',
      'The series was presented at SERIENCAMP UK in January 2024 and is in development with Netflix, ITV and Hager Moss.',
    ],
    featured: true,
  },
  {
    slug: 'brain-drain',
    seoTitle: 'Brain Drain | TV comedy co-created by Will Jarvis',
    title: 'Brain Drain',
    category: 'tv',
    year: 'Spring 2023',
    role: 'Co-Creator / Writer',
    num: '12',
    image: 'images/brain-drain.webp',
    keywords: ['Brain Drain', 'apocalyptic comedy', 'adventure comedy', 'TV series', 'TV development', 'Fandango Productions', 'GGG', 'Gary Got Got', 'Blackpool', 'political satire', 'screenwriter', 'optioned'],
    metaDescription: 'Apocalyptic adventure comedy TV series co-created by Will Jarvis. 6 x 25 min. Optioned by Fandango Productions.',
    description: [
      'Three government interns must get past incompetent politicians and brain-controlling fungi to save the undead, and possibly the world. "Brain Drain" is a 6 x 25 minute apocalyptic adventure comedy.',
      'It is set in a decrepit Home Office branch on the Blackpool seaside, where disaster moves faster than government ever could. I co-created the series with Moritz Matzmorr and Naala Vanslembrouck as part of GGG (Gary Got Got). I built the world from scratch, mixing political satire, workplace absurdism and surreal institutional logic. In development it was described as having "Terry Gilliam\'s Brazil vibes."',
      'Fandango Productions optioned the series.',
    ],
    featured: true,
  },
  {
    slug: 'the-clockwork-arms',
    seoTitle: 'The Clockwork Arms | Play written and directed by Will Jarvis',
    title: 'The Clockwork Arms',
    category: 'other',
    kind: 'Theatre',
    year: 'Autumn 2019',
    role: 'Writer / Director',
    num: '13',
    image: 'images/clockwork-arms.webp',
    keywords: ['The Clockwork Arms', 'theatre', 'immersive', 'time travel', 'London history', 'sold out', 'playwright', 'Distracted Rat Productions', 'new writing', 'fringe theatre'],
    metaDescription: 'Time-travelling pub play written and directed by Will Jarvis. Sold out its run. Produced by Distracted Rat Productions.',
    description: [
      'A group of friends stumble into a pub that travels through time. The Clockwork Arms pulls them through five periods of London\'s history, and they have to confront their past and decide what to do with their own time.',
      'I wrote and directed. Each of the five eras has its own London, its own language and its own stakes, and I guided the cast through all of them. The time-travelling pub was my way of reckoning with the city\'s layered history, and with the characters\' own.',
      'The run sold out. Hana Jarrah played Maya and Joel Coussins played The Bartender. Laura Aiton and Adam Porrett produced.',
    ],
  },
  {
    slug: 'the-emoji-project',
    seoTitle: 'The Emoji Project | Camden Fringe | Will Jarvis',
    title: 'The Emoji Project',
    category: 'other',
    kind: 'Theatre',
    year: 'Summer 2021',
    role: 'Writer / Creative Producer',
    num: '14',
    image: 'images/the-emoji-project.webp',
    keywords: ['The Emoji Project', 'Camden Fringe', 'anthology', 'new writing', 'theatre', 'sold out', 'Hen and Chickens Theatre', 'Distracted Rat Productions', 'intergenerational', 'short plays'],
    metaDescription: 'Intergenerational anthology of new writing for Camden Fringe. Sold out its run. Created and produced by Will Jarvis.',
    description: [
      '"The Emoji Project" is an anthology of short plays, each written in response to a single emoji. The contributors ranged in age from 11 to 75, and we staged it at Camden Fringe as Distracted Rat Productions.',
      'I created the format, wrote one of the plays and produced the run. I commissioned writers including sean wai keung, Tilney Brune, James Aldred, Jalice Corral and Alastair Gibbons, and managed production across three nights at the Hen and Chickens Theatre in August 2021.',
      'The run sold out. Reviewers described it as making "you giggle and think in the same breath." Susie MacDonald, Gabriel Harris and Annys Whyatt directed.',
    ],
  },
  {
    slug: 'chuggington',
    seoTitle: 'Chuggington | Ludorum | Will Jarvis',
    title: 'Chuggington',
    client: 'Ludorum',
    category: 'other',
    kind: "Children's TV",
    year: '2018',
    role: 'Sales & Marketing Assistant',
    num: '15',
    image: 'images/chuggington.gif',
    details: [
      { key: 'Company', value: 'Ludorum plc' },
      { key: 'Show', value: 'Chuggington (created by Sarah Ball)' },
      { key: 'Format', value: '174 episodes across 6 series' },
      { key: 'Broadcasters', value: 'CBeebies (BBC), Disney Channel, Super RTL, TF1, ABC Australia, Fuji TV' },
      { key: 'Duration', value: 'Feb 2018 to Oct 2018' },
    ],
    keywords: ['Chuggington', 'Ludorum', "children's TV", 'animation', 'marketing', 'CBeebies', 'BBC', 'Disney Channel', 'sales', 'London', 'Sarah Ball'],
    metaDescription: "Sales and marketing at Ludorum, the studio behind Chuggington. 174 episodes across CBeebies, Disney Channel and international broadcasters.",
    description: [
      'My first job in the industry was at Ludorum plc, the British studio behind Chuggington, the animated children\'s TV series created by Sarah Ball.',
      'I joined straight out of university as sales and marketing assistant, reporting to the Managing Director. I helped create sales materials, collated data from several departments and kept the social media running. I also helped the Head of Marketing with localised marketing plans and presentations for international broadcast partners.',
      'Chuggington first aired on CBeebies in 2008 and ran for six series and 174 episodes, with international broadcasts on Disney Channel, Super RTL, TF1, ABC Australia and Fuji TV. It was the flagship property of Ludorum, which former HIT Entertainment executives founded in 2005, and it had a global licensing and merchandising programme covering toys, publishing and live events. The franchise was later acquired by Herschend Studios.',
    ],
  },
  {
    slug: 'vidi-guides',
    seoTitle: 'Vidi Guides | GPS audio tours | Will Jarvis',
    title: 'Vidi Guides',
    category: 'other',
    kind: 'Audio Tours',
    year: '2020-2024',
    role: 'Head of Content & Production',
    num: '16',
    image: 'images/vidi-guides.gif',
    links: [{ url: 'https://www.vidiguides.com/', label: 'Visit Vidi Guides' }],
    details: [
      { key: 'Scale', value: '100+ tours across 17 cities in 7 countries' },
      { key: 'Clients', value: 'Walt Disney, Hilton Hotels, Lonely Planet, Culture Trip' },
      { key: 'Cities', value: 'London, Paris, Cambridge, Oxford, Edinburgh, New York, Singapore, Rome, Venice' },
      { key: 'Format', value: 'GPS-triggered audio walking tours' },
    ],
    keywords: ['Vidi Guides', 'audio tours', 'walking tours', 'GPS', 'Walt Disney', 'Hilton Hotels', 'Lonely Planet', 'Culture Trip', 'London', 'Paris', 'New York', 'travel', 'content production', 'digital media'],
    metaDescription: '100+ GPS-triggered audio tours across 17 cities. Clients included Walt Disney, Hilton Hotels and Lonely Planet. Led by Will Jarvis.',
    description: [
      'Vidi Guides makes GPS-triggered audio walking tours. Over four years there we produced more than 100 of them across 17 cities in 7 countries, including London, Paris, Cambridge, Oxford, Edinburgh, New York, Singapore, Rome and Venice.',
      'I led content and production. That covered the whole pipeline, from scripting and voice casting to location research and production management, with dozens of tours in progress at once.',
      'Clients included Walt Disney, Hilton Hotels, Lonely Planet and Culture Trip.',
    ],
  },
];

/** Looping clip for a project. `image` keeps its .gif name as the identifier; the file served is the MP4. */
export function getVideo(image?: string): string | null {
  if (!image || !image.endsWith('.gif')) return null;
  return 'video/' + image.replace('images/', '').replace('.gif', '.mp4');
}

/**
 * Upload date and length of each embedded film, read from YouTube on 6 Dec 2026. Used for video search markup.
 * posterZoom crops the black side bars YouTube bakes into the thumbnail of a film that is not 16:9.
 * poster names the largest still YouTube holds for a film that has no maxresdefault.
 */
export const filmMeta: Record<string, { uploaded: string; duration: string; posterZoom?: number; poster?: string }> = {
  I3nuBTHuRHA: { uploaded: '2026-11-23', duration: 'PT44S', posterZoom: 1.19 },
  aKi2dFwtTxo: { uploaded: '2025-09-09', duration: 'PT30S' },
  Rl0pLkaWXs4: { uploaded: '2026-01-29', duration: 'PT30S', poster: 'sddefault' },
  EWpCx7rLcSk: { uploaded: '2026-01-29', duration: 'PT30S' },
  dhcNE25wCg4: { uploaded: '2026-01-29', duration: 'PT31S' },
  A6IfbTf06PU: { uploaded: '2026-02-04', duration: 'PT2M15S' },
  RVkZrQ3n7Jw: { uploaded: '2026-04-09', duration: 'PT1M46S' },
  '5o_azlXU-xc': { uploaded: '2026-06-14', duration: 'PT1M4S' },
  'SgZhpGc-M1Y': { uploaded: '2026-07-05', duration: 'PT46S' },
  DmxP4WeiiHs: { uploaded: '2026-07-15', duration: 'PT58S' },
  DxAVfx8Igeo: { uploaded: '2026-08-10', duration: 'PT1M48S' },
  'WKEuRSS-1Mw': { uploaded: '2026-02-13', duration: 'PT1M43S' },
};

/** YouTube video id from a watch URL, or null for any other link. */
export function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export function getThumb(image: string): string | null {
  if (!image.endsWith('.gif')) return null;
  return 'images/thumbs/' + image.replace('images/', '').replace('.gif', '.webp');
}

/** 640px copy of a project's clip, for the homepage strip where it plays in a 380px slot. */
export function getStripVideo(image?: string): string | null {
  const video = getVideo(image);
  return video && video.replace('video/', 'video/strip/');
}

/** 960px copy of a project's clip, for the project page hero on phones. */
export function getPhoneVideo(image?: string): string | null {
  const video = getVideo(image);
  return video && video.replace('video/', 'video/phone/');
}

/** 760px copy of a project's still, or of its clip's poster, for the homepage strip. */
export function getStripImage(image: string): string {
  return 'images/strip/' + image.replace('images/', '').replace('.gif', '.webp');
}

const seasonVal: Record<string, number> = { Spring: 0, Summer: 1, Autumn: 2, Winter: 3 };
export function yearScore(y: string): number {
  if (y.includes('-')) return parseInt(y.split('-')[1]) * 10 + 9;
  const [s, yr] = y.split(' ');
  return parseInt(yr) * 10 + (seasonVal[s] ?? 0);
}
