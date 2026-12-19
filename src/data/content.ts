// This file is the single source for portfolio text, project links, and media paths.
// TODO: Fill in LinkedIn and GitHub URLs when available; empty links are hidden.
export const content = {
  identity: {
    phone: '+91 9990901759',
    name: 'Pankaj Upadhayay', givenName: 'Pankaj', familyName: 'Upadhayay', role: 'Web developer & digital marketer', city: 'Delhi, India', email: 'pankajupadhayay84527@gmail.com',
    heroLine: 'I build e-commerce websites and custom WordPress themes, and run digital campaigns for client businesses.',
    bio: 'I work across frontend and backend development, custom WordPress themes, and digital marketing. My websites range from property listings and online stores to course platforms and enquiry-led business websites.',
    linkedin: '', github: '',
  },
  labels: {
    navigation: 'Main navigation', home: 'Home', work: 'Websites', about: 'Profile', contact: 'Contact', email: 'Email', location: 'Delhi · India',
    scroll: 'Scroll to explore', heroEyebrow: 'WEB DEVELOPMENT / DIGITAL MARKETING', projectsEyebrow: '01 / WEBSITES',
    availability: 'Available for work', delhiTime: 'DELHI / IST', sceneTime: 'SCENE TIME', view: 'View',
    workHeading: 'Selected work,', workAccent: 'built for purpose.', workIntro: 'A selection of websites built across real estate, retail, education and business.',
    projectCount: 'WEBSITES', openProject: 'Visit live website', expand: 'Show website details', collapse: 'Hide website details', previewAlt: 'Screenshot of',
    profileEyebrow: '03 / PROFILE', profileHeading: 'Code, content', profileAccent: 'and context.', experience: 'EXPERIENCE', education: 'EDUCATION', skills: 'SKILLS', languages: 'LANGUAGES',
    contactEyebrow: '04 / GET IN TOUCH', contactHeading: 'Have a project', contactAccent: 'in mind?', contactText: 'For web development or digital marketing enquiries, send me an email.',
    now: 'PRESENT', linkSuffix: 'opens in a new tab', footer: 'Delhi, India', social: 'CONNECT', linkedin: 'LinkedIn', github: 'GitHub',
  },
  heroStats: [{ value: '50+', label: 'Websites Developed' }, { value: '2+', label: 'years building' }, { value: 'Web +', label: 'marketing' }],
  heroSkills: ['WordPress', 'PHP', 'MySQL', 'AJAX', 'SEO', 'Meta Ads', 'Canva', 'JavaScript'],
  projects: [
    { name: 'Blooms Flower', url: 'https://bloomsflower.in/', pitch: 'A floral design portfolio for weddings and events in New Delhi.', features: ['Photo gallery of wedding stages, mandaps and entrances', 'Service areas across Delhi', 'Direct enquiries by WhatsApp and phone'], tags: ['Wedding Decor', 'Gallery', 'Web Design'], preview: { image: '/work/blooms.jpg', video: '/work/blooms.webm' } },
    { name: 'Astro Gaurav', url: 'https://astrogaurav.in/', pitch: 'A Vedic astrology website for personal consultations.', features: ['Astrology service pages', 'Consultation booking and enquiries', 'Locations and frequently asked questions'], tags: ['Astrology', 'Consultations', 'Web Design'], preview: { image: '/work/astro.jpg', video: '/work/astro.webm' } },
    { name: 'Vrind Luxury Cottage', url: 'https://vrindluxurycottage.com/', pitch: 'A direct booking website for a luxury cottage in Manali.', features: ['Room and amenity listings', 'Photo gallery of the property', 'Online reservations and WhatsApp enquiries'], tags: ['Hospitality', 'Booking', 'Web Design'], preview: { image: '/work/vrind.jpg', video: '/work/vrind.webm' } },
    { name: 'Rana Real Estate', url: 'https://ranarealestate.net/', pitch: 'A custom WordPress website for a real estate business.', features: ['Custom WordPress theme built from scratch', 'Property listing and search templates', 'Responsive layouts across devices'], tags: ['WordPress', 'PHP', 'Responsive'], preview: { image: '/work/rana-real-estate.jpg', video: '/work/rana-real-estate.webm' } },
    { name: 'Areeba Fashion', url: 'https://areebafashion.com/', pitch: 'A PHP storefront for garment shopping.', features: ['Razorpay payment and checkout integration', 'Admin panel for products, categories and prices', 'AJAX product updates and quick view'], tags: ['PHP', 'MySQL', 'Razorpay'], preview: { image: '/work/areeba-fashion.jpg', video: '/work/areeba-fashion.webm' } },
    { name: 'JASFIT', url: 'https://jasfit.pk/', pitch: 'An online store for fitness and nutrition products.', features: ['AJAX search, filters and sorting', 'Cart, wishlist and account features', 'Cash on delivery, JazzCash, card and bank transfer options'], tags: ['PHP', 'AJAX', 'E-commerce'], preview: { image: '/work/jasfit.jpg', video: '/work/jasfit.webm' } },
    { name: 'CMA Coach Shala', url: 'https://cmacoachshala.com/', pitch: 'A course and study-material platform for CMA students.', features: ['Course pages for Foundation, Intermediate and Final', 'Shopping cart, registration and checkout', 'Book listings, downloads and WhatsApp enquiries'], tags: ['PHP', 'MySQL', 'E-commerce'], preview: { image: '/work/cma-coach-shala.jpg', video: '/work/cma-coach-shala.webm' } },
    { name: 'Gori Murti Kala Kendra', url: 'https://goriharishmurti.in/', pitch: 'A business site for a handcrafted marble statue workshop.', features: ['WhatsApp enquiry flow for products and services', 'Gallery with AJAX-based loading', 'Product, service and location pages'], tags: ['PHP', 'JavaScript', 'AJAX'], preview: { image: '/work/gori-murti-kala-kendra.jpg', video: '/work/gori-murti-kala-kendra.webm' } },
    { name: 'ATPL Medical Equipments', url: 'https://atplmedicalequipments.com/', pitch: 'A dynamic product website for medical equipment.', features: ['SEO-friendly URL rewriting with .htaccess', 'AJAX form handling, validation and live search', 'Database-backed product management'], tags: ['PHP', 'AJAX', 'MySQL'], preview: { image: '/work/atpl-medical.svg', video: '/work/atpl-medical.webm' } },
  ],
  experience: [
    { role: 'Web Developer', company: 'Anra Solutions Pvt Ltd', dates: 'May 2026 — Present', current: true, description: 'Build responsive client websites and custom WordPress themes; handle on-page SEO, Meta campaigns, creative content and AI-assisted development.' },
    { role: 'Web Developer', company: 'Bridge Technosoft From IT', dates: 'Oct 2024 — Apr 2026', current: false, description: 'Worked on frontend and backend development, responsive interfaces, reusable components, debugging and website performance.' },
  ],
  education: [{ degree: 'Bachelor of Arts', school: 'School of Open Learning, University of Delhi' }, { degree: 'Higher Secondary', school: 'Sarvodaya Vidyalaya' }],
  skills: [
    { group: 'Build', items: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AJAX', 'Core PHP', 'MySQL', 'WordPress themes'] },
    { group: 'Grow', items: ['SEO', 'Meta Ads', 'Campaign setup'] },
    { group: 'Create', items: ['Canva', 'AI video editing', 'Cursor AI', 'Claude AI'] },
  ],
  languages: ['Hindi', 'English'],
  strengths: ['Quick learner', 'Problem solving', 'Teamwork', 'Time management'],
};
