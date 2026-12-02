import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";

export const HERO_CONTENT = `
I am a Computer Science student specialising in Artificial Intelligence, passionate about building intelligent systems and practical software solutions. My experience spans full-stack development, backend engineering, and machine learning, with hands-on involvement in developing web applications and AI-driven projects.

I enjoy exploring how technology can solve real-world problems, from developing scalable applications to building predictive models and intelligent systems. With a strong interest in AI and software engineering, I continuously seek opportunities to learn, experiment, and turn ideas into meaningful solutions.`;

export const ABOUT_TEXT = `
I’m a final-year Bachelor of Computer Science (Artificial Intelligence) student at Universiti Malaya, passionate about developing intelligent systems and building software that solves real-world problems.

With hands-on industry experience in full-stack and backend development, I have worked with technologies such as Laravel, React, Next.js, Vue.js, JavaScript, and MySQL. Beyond web development, I’m expanding my expertise in Artificial Intelligence, Machine Learning, and data-driven applications through academic and personal projects.

I enjoy exploring new technologies, experimenting with ideas, and turning concepts into practical solutions. Outside of development, I have an interest in graphic design, particularly Photoshop, as well as football and gaming.

I’m always looking for opportunities to learn, collaborate, and challenge myself to become a better engineer and problem solver.`;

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
