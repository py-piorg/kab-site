/**
 * Public profile, drawn from Kwabena's résumé (December 2026).
 * Deliberately left out: phone number, ZIP code, school name, graduation year, test scores
 * and anything that states an age or grade. The full résumé is not published.
 */

export interface Role {
  org: string;
  title: string;
  when: string;
  where?: string;
  points: string[];
  href?: string;
}

export const experience: Role[] = [
  {
    org: 'The Hartford',
    title: 'Incoming Cybersecurity Intern',
    when: 'Winter 2026–27',
    where: 'Hartford, CT',
    points: ['Selected for a cybersecurity internship and awarded a full college scholarship through the program.'],
  },
  {
    org: 'FRC Team 7153 Aetos Dios',
    title: 'Programming & Electrical Lead',
    when: '2026–present',
    points: [
      'Write Java robot code with WPILib for autonomous routines and closed-loop control. Use Limelight cameras and AprilTags so the robot can locate itself on the field.',
      'Coordinate wiring and electronics with the mechanical team, and mentor younger students in FIRST LEGO League.',
    ],
    href: '/work/frc-team-7153',
  },
  {
    org: 'Freelance',
    title: 'Web Developer',
    when: '2022–present',
    where: 'U.S. and Ghana',
    points: [
      'Built and deployed five Next.js sites for ministry programs, and restored a prayer request form by tracing failed email delivery to missing SMTP credentials.',
      'Built a 16-page site and staff attendance portal for Triple A Gas, an energy company in Ghana. Developing the backend with Node.js and Express.',
      'Built the website for Everyone Can Make a Difference, a church fundraiser that raised over $3,000 for a school in Ghana, and a website for OnTime Healthcare.',
    ],
    href: '/work',
  },
  {
    org: 'Growify Me',
    title: 'Computer Science Intern',
    when: 'Summer 2025',
    points: ['Worked with a team on website development, software projects and artificial intelligence applications.'],
  },
];

export interface Honor {
  year?: string;
  title: string;
  detail: string;
}

export const honors: Honor[] = [
  {
    year: '2024',
    title: 'Connecticut Invention Convention',
    detail:
      'Locke Lord Emerging Innovator Award and an innovator award from Lockheed Martin, for a model rocket that steered with grid fins during landing. Finalist for the Stanley Black & Decker and PepsiCo awards.',
  },
  {
    year: '2024',
    title: 'Connecticut Science & Engineering Fair',
    detail: 'Third Place in Physical Science, and the Award for Excellence in Engineering or Technology.',
  },
  {
    title: 'Innovation awards',
    detail:
      'Christopher T. Borowiec Excellence in Innovation Award, Gawlicki Family Foundation Award and a U.S. Air Force Certificate of Recognition.',
  },
  {
    year: '2027',
    title: 'CERN Beamline for Schools',
    detail: 'Selected for an international student team preparing a particle physics experiment proposal for the competition.',
  },
  {
    title: 'Academic competitions',
    detail:
      'Third place in the regional National History Day documentary competition for a film on the Battle of Stalingrad. Compete in Science Olympiad and the National Science Bowl.',
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Software & web',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'SQL', 'HTML & CSS', 'React', 'Next.js', 'Node.js', 'Express', 'Django', 'ASP.NET MVC'],
  },
  {
    group: 'Machine learning & infrastructure',
    items: ['PyTorch', 'Vision transformers', 'Model calibration', 'Kaggle', 'AWS', 'Docker', 'Git & GitHub', 'Linux', 'Vercel', 'Netlify'],
  },
  {
    group: 'Robotics & fabrication',
    items: ['WPILib', 'Raspberry Pi', 'Motion planning', 'Computer vision', 'FreeCAD', '3D printing', 'Rapid prototyping'],
  },
  {
    group: 'Media',
    items: ['Photography', 'Video production with Remotion', 'Music production'],
  },
];

export const community: { title: string; detail: string }[] = [
  {
    title: 'Calculus tutor',
    detail: 'Volunteer tutor through Schoolhouse.World.',
  },
  {
    title: 'A Pack to Recovery',
    detail: 'Organizing a project to equip 50 people experiencing homelessness in Hartford County with supplies and local resource guides.',
  },
  {
    title: 'Church music and teaching',
    detail:
      'Founded a history ministry at my church and teach weekly European history lessons. Play piano and synthesizer for worship, and produced 134 lyric slides and emcee scripts for a nine-song youth event.',
  },
  {
    title: 'Kwabena’s Photos',
    detail: 'Founder and photographer, serving clients across Greater Hartford.',
  },
];

export const certifications = {
  count: '40+',
  selected: [
    'University of Pennsylvania · Robotics Specialization (100% on the capstone)',
    'Google · IT Automation with Python',
    'AWS · Networking Basics',
    'Meta · Introduction to Front-End Development',
    'University of Illinois · The 3D Printing Revolution',
    'HarvardX · Tech Entrepreneurship',
    'MIT OpenCourseWare · Python and AI',
  ],
};

/** Short, verifiable facts for the homepage strip. */
export const atAGlance: { figure: string; label: string }[] = [
  { figure: '4 years', label: 'building websites for clients in the U.S. and Ghana' },
  { figure: 'Team 7153', label: 'programming and electrical lead, FIRST Robotics Competition' },
  { figure: '2024', label: 'awards at the Connecticut Invention Convention and Science & Engineering Fair' },
  { figure: '40+', label: 'certifications, including the Penn Robotics Specialization' },
];
