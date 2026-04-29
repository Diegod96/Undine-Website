import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'src', 'content', 'pages');

function writePage(relPath, frontmatter, body) {
  const full = join(root, relPath);
  mkdirSync(dirname(full), { recursive: true });
  const lines = ['---'];
  for (const [k, v] of Object.entries(frontmatter)) {
    if (v === undefined) continue;
    if (typeof v === 'string') {
      lines.push(`${k}: "${v.replace(/"/g, '\\"')}"`);
    } else if (typeof v === 'boolean') {
      lines.push(`${k}: ${v}`);
    } else if (typeof v === 'number') {
      lines.push(`${k}: ${v}`);
    }
  }
  lines.push('---', '', body.trim(), '');
  writeFileSync(full, lines.join('\n'), 'utf8');
}

const pages = [
  [
    'about/general.md',
    {
      title: 'General information about the club',
      description: 'Overview of Undine Barge Club on Boathouse Row.',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/general-info-about-the-club/',
      order: 1,
    },
    `
Undine Barge Club is one of the historic rowing clubs on Philadelphia’s **Boathouse Row**, on the east bank of the Schuylkill River. The club promotes rowing for fitness, competition, and community among members of all ages.

Use the navigation to learn about our history, boathouse, officers, and programs.
`,
  ],
  [
    'about/history.md',
    {
      title: 'History',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/history/',
      order: 2,
    },
    `
Undine’s story is tied to **Boathouse Row** and the **Schuylkill Navy** — one of the oldest amateur athletic associations in the United States. Founded in **1856**, the club has trained generations of rowers and hosted countless practices and race-day memories on the Schuylkill.

For detailed archival narratives, compare this page with the [legacy WordPress history page](https://undine.com/about-2/history/) when migrating final copy.
`,
  ],
  [
    'about/officers.md',
    {
      title: 'Officers',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/officers/',
      order: 3,
    },
    `
Club leadership roles and contact responsibilities are published for members. Update names and terms here in Markdown whenever elections or appointments change.

*Source for exact roster: legacy [officers page](https://undine.com/about-2/officers/).*
`,
  ],
  [
    'about/boathouse.md',
    {
      title: 'The Boathouse',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/the-boat-house/',
      order: 4,
    },
    `
The Undine boathouse is part of the iconic **Boathouse Row** skyline. It houses club boats, oars, and equipment used for training and racing.

Visitors and prospective members: please coordinate access through club officers; the boathouse is an active training facility, not a public museum.
`,
  ],
  [
    'about/castle-ringstetten.md',
    {
      title: 'Castle Ringstetten',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/ringstetten/',
      order: 5,
    },
    `
**Castle Ringstetten** is a distinctive Undine landmark. Member guidelines for use, maintenance, and reservations appear under *Members → Castle Ringstetten Use*.

Tour and event requests should follow club policy posted on the membership pages.
`,
  ],
  [
    'about/legend.md',
    {
      title: 'The Legend',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/the-legend/',
      order: 6,
    },
    `
The club’s legends and lore belong in the long oral tradition of Boathouse Row. Use this space for the narrative approved by the club historian or communications chair.

*Carry forward the full story from the [legacy legend page](https://undine.com/about-2/the-legend/) verbatim after editorial review.*
`,
  ],
  [
    'about/hamil-mug.md',
    {
      title: 'The Hamil Mug',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/hammil-mug/',
      order: 7,
    },
    `
The **Hamil Mug** recognizes notable contributions or achievements within Undine tradition. Publication of criteria and recipients should match the governing documents and board decisions.

*Import final wording from the [legacy page](https://undine.com/about-2/hammil-mug/).*
`,
  ],
  [
    'about/dei.md',
    {
      title: 'DEI resources',
      description: 'Diversity, equity, and inclusion at Undine.',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/dei/',
      order: 8,
    },
    `
Undine Barge Club is committed to **diversity, equity, and inclusion** in our club and in the sport of rowing. We oppose racism, hate, bigotry, and intolerance, and we work to make Undine a welcoming space — especially for people historically under-represented in rowing.

Resources, reading lists, and club policies should be listed here after migration from the WordPress DEI section.
`,
  ],
  [
    'about/parking.md',
    {
      title: 'Parking information',
      section: 'about',
      legacyUrl: 'https://undine.com/about-2/parking-information/',
      order: 9,
    },
    `
Parking near Boathouse Row is limited and subject to **Fairmount Park** regulations. Review current signage, permit requirements, and event closures before visiting.

*Replace this summary with the authoritative parking text from the [legacy page](https://undine.com/about-2/parking-information/).*
`,
  ],
  [
    'about/calendar.md',
    {
      title: 'Calendar',
      description: 'Club activities and key dates.',
      section: 'about',
      legacyUrl: 'https://undine.com/club-activities/',
      order: 10,
    },
    `
Embed or link your club calendar (Google Calendar, TeamSnap, etc.) after you decide the static-site pattern. Until then, members should refer to communications from officers and the prior site’s calendar import.

For embeds, prefer privacy-respecting iframe settings and publish only public events.
`,
  ],
  [
    'safety/videos.md',
    {
      title: 'Safety videos',
      section: 'safety',
      legacyUrl: 'https://undine.com/safety-protects-people-and-equipment/',
      order: 1,
    },
    `
Safety on the Schuylkill protects **people and equipment**. All members should review club safety media and follow shut-down rules when river flow exceeds posted thresholds.

Link to hosted videos or embed them here once URLs are consolidated from the WordPress media library.
`,
  ],
  [
    'safety/rules-of-the-river.md',
    {
      title: 'Rules of the river',
      section: 'safety',
      legacyUrl: 'https://undine.com/membership/rules-of-the-river/',
      order: 2,
    },
    `
River traffic patterns, yielding rules, and expectations for crews on the Schuylkill belong in this document. **Do not paraphrase safety rules** without club approval — import authoritative text from the legacy page.

See also the Schuylkill Navy safety materials and [Boathouse Row](https://www.boathouserow.org/) resources.
`,
  ],
  [
    'safety/handbook.md',
    {
      title: 'Safety handbook',
      section: 'safety',
      legacyUrl: 'https://undine.com/membership/safety-handbook/',
      order: 3,
    },
    `
The safety handbook should be published as Markdown sections or as a linked PDF in \`public/\` after legal and board review.

*Placeholder until the handbook PDF or full text is migrated.*
`,
  ],
  [
    'membership/becoming-a-member.md',
    {
      title: 'Becoming a member',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/becoming-a-member/',
      order: 1,
    },
    `
Undine welcomes new members who support club standards and river safety. Steps typically include inquiry, sponsorship, dues, orientation, and equipment certification as required.

Replace this outline with the exact process, fees, and contacts from the WordPress *Becoming a Member* page after review by the membership chair.
`,
  ],
  [
    'membership/boathouse-rules.md',
    {
      title: 'Boathouse rules',
      section: 'membership',
      memberResource: true,
      legacyUrl: 'https://undine.com/boathouse-rules/',
      order: 2,
    },
    `
Boathouse rules cover hours, guest access, equipment care, cleaning, and security. **Import the full rule set** from the legacy site — these govern member conduct.

Updates require a board or designated committee vote per club bylaws.
`,
  ],
  [
    'membership/boat-storage-policy.md',
    {
      title: 'Boat storage policy',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/policies/',
      order: 3,
    },
    `
Personal and club boat storage on Boathouse Row is tightly regulated. Fees, rack assignments, and insurance expectations must match the formal policy document.

*Migrate tables and fees from the WordPress policies page.*
`,
  ],
  [
    'membership/castle-ringstetten-use.md',
    {
      title: 'Member use of Castle Ringstetten',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/member-use-of-castle-ringstetten/',
      order: 4,
    },
    `
Reservations, cleanup, alcohol policy (if applicable), and guest rules for Castle Ringstetten should appear here in full after migration.
`,
  ],
  [
    'membership/by-laws.md',
    {
      title: 'By-laws',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/by-laws/',
      order: 5,
    },
    `
Club **by-laws** define governance, membership classes, voting, and amendments. Publish the current PDF in \`public/documents/\` or paste Markdown sections with version dates.

Legal review is required before substituting new text.
`,
  ],
  [
    'membership/club-equipment.md',
    {
      title: 'Club equipment',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/club-equipment/',
      order: 6,
    },
    `
Club boats, launches, and ergs are shared assets. Certification, checkout procedures, and damage reporting belong in this page.

*Match inventory lists to the legacy WordPress content.*
`,
  ],
  [
    'membership/club-boat-certification.md',
    {
      title: 'Club boat use certification framework',
      section: 'membership',
      legacyUrl: 'https://undine.com/club-boat-use-certification-framework/',
      order: 7,
    },
    `
Skill checks, supervised rows, and sign-offs required to use specific equipment tiers should be reproduced exactly from the certification framework document.

Coaches and the equipment chair maintain the canonical checklist.
`,
  ],
  [
    'membership/member-responsibilities.md',
    {
      title: 'Member responsibilities',
      description: 'Club etiquette and expectations.',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/club-etiquette/',
      order: 8,
    },
    `
Respect for coaches, coxswains, equipment, and novice athletes keeps the boathouse safe. Etiquette on and off the water mirrors the **Schuylkill Navy** culture of mutual courtesy among clubs.

Import the full etiquette list from the legacy *Club Etiquette* page.
`,
  ],
  [
    'membership/rsvp-dinners.md',
    {
      title: 'RSVP to club dinners',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/contactrsvp/',
      order: 9,
    },
    `
Dinner RSVPs often require a form or email to a steward. If you keep this static-only, link to a **mailto:** template or an external sign-up (Google Form, etc.) approved by the club.

*Do not publish private member emails without consent.*
`,
  ],
  [
    'membership/team-rowing.md',
    {
      title: 'Team rowing opportunities',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/team-rowing-opportunities/',
      order: 10,
    },
    `
Masters, open, lightweight, and learn-to-row tracks vary by season. List practice times, coaching contacts, and tryout policy after migration from WordPress.
`,
  ],
  [
    'membership/regatta-boat-request.md',
    {
      title: 'Regatta boat request process',
      section: 'membership',
      legacyUrl: 'https://undine.com/regatta-boat-request-process/',
      order: 11,
    },
    `
Racing shells and trailers require advance booking, damage deposits, and trailer licensing where applicable. Reproduce the official request workflow and lead times for regattas such as **Head of the Schuylkill** and **Independence Day Regatta**.

*Import the process details from the legacy page.*
`,
  ],
  [
    'membership/waiver.md',
    {
      title: 'Waiver of liability',
      section: 'membership',
      legacyUrl: 'https://undine.com/membership/liability-waiver/',
      order: 12,
    },
    `
Liability waivers are legal documents. Host the **current** waiver PDF on this site or link to your signing provider after counsel review. Do not paste outdated waiver text without verification.
`,
  ],
  [
    'racing.md',
    {
      title: 'High performance & racing',
      description: 'Competitive programs at Undine.',
      section: 'racing',
      legacyUrl: 'https://undine.com/racing/',
      order: 1,
    },
    `
Undine supports athletes pursuing regional, national, and international competition. Programs include **U23**, **high-performance** men and women, and **masters** racing where offered.

Use the submenu for coaches, roster information, and masters details.
`,
  ],
  [
    'racing/u23.md',
    {
      title: 'U23 summer program',
      section: 'racing',
      legacyUrl: 'https://undine.com/racing/u23-summer-program/',
      order: 2,
    },
    `
The **U23** program develops collegiate-age athletes during the summer racing season. Eligibility, dues, practice schedule, and regatta travel expectations belong here.

*Migrate narrative and calendar from the WordPress U23 page.*
`,
  ],
  [
    'racing/coaches.md',
    {
      title: 'Coaches',
      section: 'racing',
      legacyUrl: 'https://undine.com/racing/coaches-bios/',
      order: 3,
    },
    `
Coach bios, certifications, and contact protocols for parents and athletes should be updated each season.

Import photos and biographies from the legacy coaches page.
`,
  ],
  [
    'racing/high-performance-team.md',
    {
      title: 'High performance team',
      section: 'racing',
      legacyUrl: 'https://undine.com/?page_id=124',
      order: 4,
    },
    `
High-performance rowers train year-round toward **USRowing** and international selection pathways where applicable. Selection criteria, erg benchmarks, and practice blocks require annual review by the head coach.

*Replace placeholder with roster and standards from the legacy high-performance page.*
`,
  ],
  [
    'racing/masters.md',
    {
      title: 'Masters',
      section: 'racing',
      legacyUrl: 'https://undine.com/racing/masters/',
      order: 5,
    },
    `
Masters rowing welcomes experienced adults balancing careers and families. Practice groups, dues, and racing goals vary — publish schedules agreed with masters coordinators.

*Migrate full copy from the WordPress masters page.*
`,
  ],
  [
    'photos/art.md',
    {
      title: 'Art',
      section: 'photos',
      legacyUrl: 'https://undine.com/photos/art/',
      order: 1,
    },
    `
Collect images of club **artwork, trophies, and artifacts** with photographer credits. Large galleries may remain on external hosts; link out if that is easier to maintain statically.
`,
  ],
  [
    'store.md',
    {
      title: 'Club store',
      section: 'store',
      legacyUrl: 'https://undine.com/store/',
      order: 1,
    },
    `
Club apparel and merchandise may be sold through an external provider (e.g. PayPal, Square, Shopify). Link to the active storefront and update when the vendor changes.

*If WordPress WooCommerce is retired, update this page with the new purchase URL.*
`,
  ],
];

for (const [path, fm, body] of pages) {
  writePage(path, fm, body);
}

console.log(`Wrote ${pages.length} Markdown pages to ${root}`);
