import type { ImageMetadata } from 'astro';
import ecmadContact from '../assets/work/ecmad-contact.png';
import ecmadTop from '../assets/work/ecmad-top.png';
import ontimeHero from '../assets/work/ontime-hero.png';
import sunsetHero from '../assets/work/sunset-hero.png';
import recoveryHome from '../assets/work/recovery-desktop.png';
import fearfullyHome from '../assets/work/fearfully-desktop.png';

/**
 * Projects and case studies. First person, verified facts only.
 * - status: what is true today, in plain words.
 * - art: a drawing key used when there is no screenshot (see components/art).
 * - Never add usage numbers, testimonials or client approval that are not documented.
 */
export type ProjectStatus = 'Live' | 'Completed' | 'Competition entry' | 'In progress' | 'Ongoing, team project' | 'Prototype';
export type ProjectCategory = 'Websites' | 'Robotics & hardware' | 'Research';

export interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface StorySection {
  heading: string;
  paragraphs: string[];
}

export interface Project {
  slug: string;
  title: string;
  shortTitle?: string;
  year?: string;
  role: string;
  status: ProjectStatus;
  category: ProjectCategory;
  /** One line a visitor reads on the index. */
  summary: string;
  /** Two sentences for the homepage feature. */
  story?: string;
  liveUrl?: string;
  liveNote?: string;
  image?: Shot;
  extraImages?: Shot[];
  art?: 'frc' | 'leaf' | 'study' | 'triple' | 'rocket';
  sections: StorySection[];
  technical: string[];
  /** Where the case study sends a visitor who wants something similar. */
  inquiry: { label: string; href: string };
  externalPage?: string;
}

export const projects: Project[] = [
  {
    slug: 'everyone-can-make-a-difference',
    title: 'A school fundraiser in Ghana',
    shortTitle: 'Everyone Can Make a Difference',
    year: '2022',
    role: 'Designer and developer',
    status: 'Completed',
    category: 'Websites',
    summary: 'The website for a church-led campaign that raised more than $3,000 for a school in Ghana.',
    story:
      'I built the website for a church-led campaign that raised more than $3,000 for a school in Ghana. It gave the campaign one place to explain the goal, answer donor questions and collect messages.',
    liveUrl: 'https://everyonecanmakeadifference.netlify.app/',
    liveNote: 'The site is still online. The campaign has closed, so its embedded fundraiser page no longer loads.',
    image: {
      src: ecmadContact,
      alt: 'Screenshot of the fundraiser website: a pink-to-lavender contact section with a short question form on the right and the circular “Everyone can make a difference” logo on the left.',
      caption: 'The contact section and campaign logo, captured from the public site in December 2026.',
    },
    extraImages: [
      {
        src: ecmadTop,
        alt: 'Screenshot of the top of the fundraiser website with its navigation bar and a large quotation about doing small things with great love.',
        caption: 'The opening of the page: navigation, then the line the campaign chose to lead with.',
      },
    ],
    sections: [
      {
        heading: 'A campaign that needed one link',
        paragraphs: [
          'In 2022 my church organized a campaign to support a school in Ghana. People were hearing about it in conversations, at services and through messages that got forwarded more than once. The organizers needed one link they could share that explained the goal and made it easy to give or ask a question.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'I designed and built the website in partnership with the church: the mission, the goals, a short FAQ for donors, a gallery, an events section and a contact form. The donation itself ran through an embedded GoFundMe page, so the site never handled payments.',
        ],
      },
      {
        heading: 'The decision that mattered',
        paragraphs: [
          'I put the donor questions on the page instead of leaving them for email. People wanted to know whether giving online was safe and how money would be used. Answering that up front was more useful than another photo.',
        ],
      },
      {
        heading: 'What happened',
        paragraphs: [
          'The campaign raised more than $3,000 for the school. That was the work of the people who organized it, gave and shared it. The website was one of the tools they used.',
        ],
      },
    ],
    technical: [
      'Static HTML, CSS and JavaScript, deployed on Netlify.',
      'Donations handled entirely by an embedded GoFundMe page.',
      'If I rebuilt it today I would give the campaign a closing page so the expired embed is replaced by a thank-you and a result.',
    ],
    inquiry: { label: 'Planning a campaign page? Ask me about it', href: '/contact?type=general' },
  },
  {
    slug: 'ontime-healthcare',
    title: 'OnTime Healthcare',
    year: '2022',
    role: 'Web developer',
    status: 'Live',
    category: 'Websites',
    summary: 'A public website for a small healthcare staffing startup in Connecticut.',
    story:
      'A new healthcare staffing business needed to look established before it had a long track record. I built a clear site that tells families and staff what the company does and how to get in touch.',
    liveUrl: 'https://ontime-healthcare.netlify.app/',
    image: {
      src: ontimeHero,
      alt: 'Screenshot of the OnTime Healthcare website hero: the company name in large white capitals over a blue-tinted photograph of a caregiver with an older couple.',
      caption: 'The opening screen of the OnTime Healthcare site, captured December 2026. The navigation bar is cropped out.',
    },
    sections: [
      {
        heading: 'Who needed it',
        paragraphs: [
          'OnTime Healthcare was a startup offering care and staffing services. The owners needed a website they could point people to while they were still building the business.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'I built and deployed the site: a welcoming opening section, a description of services, an about section, a place for reviews and a contact section. The site is informational. It does not collect or store any clinical or patient information.',
        ],
      },
      {
        heading: 'The decision that mattered',
        paragraphs: [
          'I kept the first screen to one sentence about who they serve and one action. For a new business, being easy to understand mattered more than listing every service at once.',
        ],
      },
    ],
    technical: ['Static site deployed on Netlify.', 'No forms that collect health information.'],
    inquiry: { label: 'Need a site for a new business?', href: '/contact?type=business' },
  },
  {
    slug: 'retinal-foundation-model',
    title: 'The limits of a retinal foundation model',
    year: 'Current',
    role: 'Independent researcher',
    status: 'In progress',
    category: 'Research',
    summary: 'An independent study of how well a retinal foundation model works when only a few images have expert labels.',
    story:
      'What happens when only a handful of retinal photographs have expert labels? I am comparing a retina-specific foundation model with a generic vision model to find out where the specialized one actually helps.',
    art: 'study',
    externalPage: '/research',
    sections: [],
    technical: [],
    inquiry: { label: 'Ask about the research', href: '/contact?type=general' },
  },
  {
    slug: 'ministry-websites',
    title: 'Five ministry websites',
    year: '2025–26',
    role: 'Developer',
    status: 'Live',
    category: 'Websites',
    summary: 'Next.js sites for sermons, articles, prayer requests, recovery ministry and disability ministry.',
    story:
      'I built five sites for a family of ministries, each with its own audience. One email form quietly stopped working, and tracing it taught me more than building it did.',
    liveUrl: 'https://recovery-redemption.vercel.app/',
    image: {
      src: recoveryHome,
      alt: 'Screenshot of the Recovery & Redemption website: a deep green hero with the serif headline “There Is Freedom on the Other Side” and two buttons for prayer requests and scriptures.',
      caption: 'Recovery & Redemption, one of the five ministry sites. Captured from the public site, December 2026.',
    },
    extraImages: [
      {
        src: fearfullyHome,
        alt: 'Screenshot of the Fearfully & Wonderfully Made website: a purple hero with a large serif headline, a short paragraph, a quoted verse and two buttons.',
        caption: 'Fearfully & Wonderfully Made, a disability ministry site from the same set.',
      },
    ],
    sections: [
      {
        heading: 'Five audiences, one set of tools',
        paragraphs: [
          'Each ministry speaks to a different person: someone looking for a sermon, someone in recovery, a family caring for a child with a disability. I built five separate Next.js sites so each could have its own tone and its own first action, usually a prayer request.',
        ],
      },
      {
        heading: 'The form that went quiet',
        paragraphs: [
          'One of the email forms looked like it worked, but messages were not arriving. I followed a request from the browser to the server route that sends the email and found the cause there: the SMTP environment variables the route depends on were missing from the deployment. The code was not the problem. The configuration was. Once the credentials were restored in Vercel, the prayer request form delivered again.',
          'The lesson I kept: check the environment before rewriting code, and never debug a contact form by sending test messages into a real ministry inbox.',
        ],
      },
    ],
    technical: [
      'Next.js with server routes for form handling.',
      'Email sent through SMTP, with credentials kept in hosting environment variables, never in the repository.',
      'Deployed on Vercel and Netlify.',
    ],
    inquiry: { label: 'Need a form that reliably reaches you?', href: '/contact?type=business' },
  },
  {
    slug: 'frc-team-7153',
    title: 'FRC Team 7153 Aetos Dios',
    year: '2026–present',
    role: 'Programming & Electrical Lead',
    status: 'Ongoing, team project',
    category: 'Robotics & hardware',
    summary: 'Leading programming and electrical work on a FIRST Robotics Competition team.',
    story:
      'On a competition robot, a loose connector and a bad line of code fail the same way: the robot stops. I lead the team’s programming and electrical work, in Java with WPILib.',
    art: 'frc',
    sections: [
      {
        heading: 'A team build',
        paragraphs: [
          'FRC Team 7153 Aetos Dios builds a new robot every season, together. The robot is the team’s work, not mine. My part is leading programming and electrical: writing robot code in Java with WPILib, coordinating the wiring and working on the autonomous routines that run in the first seconds of each match.',
          'For those routines the robot has to know where it is. We use Limelight cameras and the AprilTags printed around the field so the robot can locate itself, and closed-loop control so it drives to a position instead of guessing.',
        ],
      },
      {
        heading: 'Passing it on',
        paragraphs: [
          'I also mentor younger students in FIRST LEGO League. Explaining why a robot drifted is the fastest way I know to find out whether I understand it myself.',
        ],
      },
      {
        heading: 'Why wiring and code share a lead',
        paragraphs: [
          'A lot of “software bugs” on a robot turn out to be electrical, and the other way around. Having one person responsible for both makes it faster to answer the question that matters during a competition: is this the code, or is it the wire?',
        ],
      },
    ],
    technical: [
      'Java, WPILib command-based framework.',
      'Autonomous routines with closed-loop control.',
      'Limelight cameras and AprilTags for field localization.',
      'Motor controller configuration and CAN wiring, coordinated with the mechanical team.',
    ],
    inquiry: { label: 'Ask about robotics work', href: '/contact?type=general' },
  },
  {
    slug: 'sunset-drug-abuse',
    title: 'Sunset Drug Abuse',
    year: '2023',
    role: 'Developer',
    status: 'Competition entry',
    category: 'Websites',
    summary: 'An awareness website entered in the Connecticut Lt. Governor’s Coding Challenge.',
    liveUrl: 'https://sunsetdrugabuse.netlify.app/',
    image: {
      src: sunsetHero,
      alt: 'Screenshot of the Sunset Drug Abuse website: a photograph of an older couple by a lake, with the headline “Start a new life” and two buttons.',
      caption: 'The competition entry as it appears today, captured December 2026.',
    },
    sections: [
      {
        heading: 'A competition entry',
        paragraphs: [
          'I built this site for the 2023 Connecticut Lt. Governor’s Coding Challenge. It is an awareness site about the effects of addiction, ways to help and where to find resources.',
          'Looking at it now, I would write shorter, calmer copy and put the resources first. It is an early project and I keep it here as one.',
        ],
      },
    ],
    technical: ['HTML, CSS and JavaScript, deployed on Netlify.'],
    inquiry: { label: 'Start a project', href: '/contact?type=general' },
  },
  {
    slug: 'autonomous-leaf-collector',
    title: 'Autonomous leaf collector',
    year: '2026–present',
    role: 'Designer and builder',
    status: 'Prototype',
    category: 'Robotics & hardware',
    summary: 'A personal prototype: a Raspberry Pi, a rotating brush and parts I designed in FreeCAD.',
    art: 'leaf',
    sections: [
      {
        heading: 'A chore worth automating',
        paragraphs: [
          'Raking leaves is slow, and most of the time is spent walking the same lines. I wanted to see whether a small robot could sweep leaves toward a collection bin on its own.',
          'The prototype uses a Raspberry Pi for control, a rotating brush at the front, four-wheel skid steering and a motorized bin that tips to dump what it collects. A camera watches for the edge of the lawn so it knows where to turn.',
          'I model the parts in FreeCAD and print them in PLA. It is a personal project and still a prototype. The drawing here is a concept sketch, not a photograph.',
        ],
      },
    ],
    technical: [
      'Raspberry Pi controller, four-wheel skid steering.',
      'Camera-based boundary detection.',
      'Rotating brush and motorized dumping bin.',
      'FreeCAD models, 3D-printed in PLA.',
    ],
    inquiry: { label: 'Ask about the prototype', href: '/contact?type=general' },
  },
  {
    slug: 'grid-fin-rocket',
    title: 'A model rocket that steers itself down',
    shortTitle: 'Grid-fin landing rocket',
    year: '2024–present',
    role: 'Designer and builder',
    status: 'Competition entry',
    category: 'Robotics & hardware',
    summary: 'A model rocket that used grid fins to steer during landing. Awarded at the 2024 Connecticut Invention Convention.',
    art: 'rocket',
    sections: [
      {
        heading: 'Steering on the way down',
        paragraphs: [
          'Most model rockets drift wherever the wind takes the parachute. I wanted to see whether a small rocket could steer during its descent, the way full-size boosters use lattice-shaped grid fins to guide themselves back.',
          'I designed and flew a rocket with grid fins that steered it during landing. The flight was successful, and the project earned the Locke Lord Emerging Innovator Award and an innovator award from Lockheed Martin at the 2024 Connecticut Invention Convention.',
        ],
      },
      {
        heading: 'Phoenix-1',
        paragraphs: [
          'I am now developing Phoenix-1, a follow-up landing demonstrator. The constraint I set myself is a materials budget under $200, because a design only a well-funded lab can build is less interesting to me than one a student team can.',
        ],
      },
    ],
    technical: ['Grid fins for control during descent.', 'Phoenix-1: target materials budget under $200.'],
    inquiry: { label: 'Ask about the rocket', href: '/contact?type=general' },
  },
  {
    slug: 'triple-a-gas',
    title: 'Triple A Gas',
    role: 'Web developer',
    status: 'In progress',
    category: 'Websites',
    summary: 'A 16-page website and staff attendance portal for an energy company in Ghana.',
    art: 'triple',
    sections: [
      {
        heading: 'Work in progress',
        paragraphs: [
          'I built a 16-page public website and a staff attendance portal for Triple A Gas, a liquefied petroleum gas company in Ghana. I am now developing the portal’s backend with Node.js and Express.',
          'Nothing from the portal is shown here. It is built for the company’s staff, and its screens are not mine to publish.',
        ],
      },
    ],
    technical: ['16 public pages plus an authenticated staff attendance area.', 'Backend in progress with Node.js and Express.'],
    inquiry: { label: 'Planning a larger build? Request a quote', href: '/contact?type=business' },
  },
];

export const featured = projects[0]!;
export const secondary = [projects[1]!, projects[2]!];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function caseStudies(): Project[] {
  return projects.filter((p) => !p.externalPage);
}
