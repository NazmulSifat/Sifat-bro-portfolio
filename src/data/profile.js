// Personal info. Edit text/links here.
export const profile = {
  name: 'Nazmul Islam Sifat',
  brand: 'Sifat',
  initials: 'NS',
  cv: `${import.meta.env.BASE_URL}Nazmul-Islam-Sifat-CV.pdf`, // file in /public, downloaded by "Download CV"
  //photo: null, // e.g. `${import.meta.env.BASE_URL}photo.jpg` (put photo.jpg in /public)
  photo: `${import.meta.env.BASE_URL}photo.jpg`,
  email: 'nazmulsifat1788@gmail.com',
  phone: '+880164051788',
  phoneLabel: '+880 164051788',
  greeting: 'Hi, I am',
  intro: 'Building scalable digital experiences through full-stack engineering, intelligent AI integration, and modern software architecture.',
  titles: ['Full Stack Developer', 'AI Enthusiast', 'Product Builder'],
  about:
    [
      'Former Co-Founder and Head of Product Development at Prostuti Technologies, with hands-on experience in product strategy, technical team leadership, business requirements and managing the complete product development lifecycle.',
      'I’m a Full-Stack Developer passionate about building scalable, high-performance applications and transforming complex ideas into impactful digital solutions. My interests include backend engineering, AI integration, LLMs, RAG, vector databases, NLP, modern software architecture and automation.'
    ],

  social: [
    { label: 'LinkedIn', short: 'in', url: 'https://www.linkedin.com/in/nazmul-islam-sifat-4a21a4397/', external: true },
    { label: 'GitHub', short: 'GH', url: 'https://github.com/NazmulSifat', external: true },
    { label: 'Email', short: '@', url: 'mailto:nazmulsifat1788@gmail.com', external: false },
  ],
  pages: ['home', 'about', 'experience', 'projects', 'contact'],
  labels: { home: 'Home', about: 'About', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
};
