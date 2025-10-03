import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";

export const HERO_CONTENT = `
I am currently an intern programmer, contributing to both front-end and back-end development
for my company’s software. I actively develop using Laravel, React, Next.js, Vue, Vite, and MySQL,
gaining hands-on experience in building scalable and efficient applications while sharpening my
full-stack development skills. My goal is to leverage my expertise to create innovative solutions 
that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `
I’m currently a 3rd-year Bachelor of Computer Science (Artificial Intelligence) student at 
Universiti Malaya, passionate about full-stack development and solving real-world problems 
with technology. As an intern programmer, I work on both front-end and back-end development 
using Laravel, React, Next.js, Vue, Vite, and MySQL, gaining valuable hands-on industry experience.
Beyond coding, I enjoy editing with Photoshop, watching and playing football, and gaming—activities
 that keep me creative and energized. I love learning new technologies, collaborating with others, 
 and continuously challenging myself to grow as both a developer and an individual.`;

export const EXPERIENCES = [
  {
    year: "2025 - Present",
    role: "Intern Programmer",
    company: "Smart Filing Sdn. Bhd.",
    description: `Developed and maintained both front-end and back-end features for company software
                  using Laravel, React, Next.js, Vue, Vite, and MySQL. Built responsive user interfaces
                  and implemented APIs to support business requirements. Debugged and optimized applications
                  for performance and scalability. Collaborated with senior developers on system design, 
                  code reviews, and deployment processes while gaining hands-on experience in full-stack 
                  development and version control with Git.`,
    technologies: ["Laravel", "Blade", "Javascript", "React", "Next.js", "Vite.js", "MySQL"],
  },
  {
    year: "2025 - Present",
    role: "Content Creation and Social Media Committee",
    company: "IEEE University of Malaya",
    description: `Designed and developed user interfaces for web applications using Next.js and
                  React. Worked closely with backend developers to integrate frontend components 
                  with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["Adobe Photoshop", "CapCut"],
  },
  {
    year: "2024 - 2025",
    role: "Media and Graphic Team",
    company: "KK13 University of Malaya",
    description: `Developed and maintained web applications using JavaScript, React.js, and 
                  Node.js. Designed and implemented RESTful APIs for data communication. 
                  Collaborated with cross-functional teams to deliver high-quality software 
                  products on schedule.`,
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Kittl"],
  },
];

export const PROJECTS = [
  {
    title: "Portfolio Website",
    image: project1,
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["React", "Vite.js", "CSS", "Javascript", "Framer Motion"],
  },
  {
    title: "muziqarchives",
    image: project2,
    description:
      "An application where I review and archive music albums, offering ratings and detailed insights to help users explore curated music collections.",
    technologies: ["Laravel", "Blade", "CSS", "Javascript", "MySQL"],
  },
  {
    title: "Robot Emotion Detector",
    image: project3,
    description:
      "An application where a robot detects human emotions through a camera, asks the user about their feelings, and responds with personalized suggestions.",
    technologies: ["ROS", "Python", "OpenCV", "SpeechRecognition"],
  },
  {
    title: "Post.It",
    image: project4,
    description:
      "An Android application where users can post and view news and reports within the university area.",
    technologies: ["Android Studio", "Java", "XML", "Firebase", "MySQL"],
  },
];

export const CONTACT = {
  address: "Skudai, Johor",
  phoneNo: "+6019-754 4556",
  email: "hardyhaziq08@gmail.com",
};
