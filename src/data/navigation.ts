export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
};

export const club = {
  name: 'Undine Barge Club',
  tagline: 'Rowing club, founded in 1856',
  address: ['13 Boathouse Row', 'Philadelphia, PA 19130'],
  phone: '(215) 765-9244',
};

/** Primary navigation — hrefs are site-internal unless external */
export const mainNav: NavItem[] = [
  { label: 'Welcome', href: '/' },
  {
    label: 'About / History',
    href: '/about/general',
    children: [
      { label: 'General', href: '/about/general' },
      { label: 'History', href: '/about/history' },
      { label: 'Officers', href: '/about/officers' },
      { label: 'The Boathouse', href: '/about/boathouse' },
      { label: 'Castle Ringstetten', href: '/about/castle-ringstetten' },
      { label: 'The Legend', href: '/about/legend' },
      { label: 'The Hamil Mug', href: '/about/hamil-mug' },
      { label: 'DEI Resources', href: '/about/dei' },
      { label: 'Parking', href: '/about/parking' },
      { label: 'Calendar', href: '/about/calendar' },
      { label: 'Safety Videos', href: '/safety/videos' },
      { label: 'Rules of the River', href: '/safety/rules-of-the-river' },
      { label: 'Safety Handbook', href: '/safety/handbook' },
      {
        label: 'Map of River Traffic (PDF)',
        href: 'https://boathouserow.org/wp-content/uploads/2016/10/2017-spring-safety-meeting.pdf',
        external: true,
      },
      {
        label: 'River Flow Projections',
        href: 'https://boathouserow.org/safety-2/',
        external: true,
      },
    ],
  },
  {
    label: 'Members',
    href: '/membership/becoming-a-member',
    children: [
      { label: 'Becoming a Member', href: '/membership/becoming-a-member' },
      { label: 'Boathouse Rules', href: '/membership/boathouse-rules' },
      { label: 'Boat Storage Policy', href: '/membership/boat-storage-policy' },
      { label: 'Castle Ringstetten Use', href: '/membership/castle-ringstetten-use' },
      { label: 'By-Laws', href: '/membership/by-laws' },
      { label: 'Club Equipment', href: '/membership/club-equipment' },
      { label: 'Club Boat Use Certification', href: '/membership/club-boat-certification' },
      { label: 'Member Responsibilities', href: '/membership/member-responsibilities' },
      {
        label: 'Membership Directory',
        href: 'https://undine.com/membership/members-only/',
        external: true,
      },
      { label: 'RSVP to Club Dinners', href: '/membership/rsvp-dinners' },
      { label: 'Team Rowing Opportunities', href: '/membership/team-rowing' },
      { label: 'Regatta Boat Request', href: '/membership/regatta-boat-request' },
      { label: 'Waiver of Liability', href: '/membership/waiver' },
    ],
  },
  { label: 'U23 Program', href: '/racing/u23' },
  {
    label: 'High Performance',
    href: '/racing',
    children: [
      { label: 'About', href: '/racing' },
      { label: 'Coaches', href: '/racing/coaches' },
      { label: 'High Performance Team', href: '/racing/high-performance-team' },
      { label: 'Masters', href: '/racing/masters' },
    ],
  },
  {
    label: 'Photos',
    href: 'https://raydelbianco.com/undine',
    external: true,
    children: [
      { label: 'Event Photos', href: 'https://raydelbianco.com/undine', external: true },
      { label: 'Art', href: '/photos/art' },
      { label: 'Store', href: '/store' },
    ],
  },
];

export const footerLinks: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Visit',
    items: [
      { label: 'Fairmount Park', href: 'https://www.phila.gov/parks/programs-and-services/fairmount-park/', external: true },
      { label: 'Regatta Central', href: 'https://www.regattacentral.com/', external: true },
      { label: 'Row2k', href: 'https://www.row2k.com/', external: true },
      { label: 'Schuylkill Navy', href: 'https://www.boathouserow.org/', external: true },
      { label: 'Schuylkill River streamflow', href: 'https://waterdata.usgs.gov/monitoring-location/01474500/', external: true },
      { label: 'USRowing', href: 'https://usrowing.org/', external: true },
    ],
  },
];

export const socialLinks: NavItem[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/UndineBargeClub/', external: true },
  { label: 'Instagram', href: 'https://www.instagram.com/undine1856/', external: true },
  { label: 'Twitter / X', href: 'https://twitter.com/undine1856', external: true },
];
