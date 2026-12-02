import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
    maze,
    meows,
    balls,
    crack,
    patt,
    bomber,
    book,
    tic,
    run
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },

    
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Unity Development",
      icon: web,
    },
    {
      title: "AI & ML",
      icon: mobile,
    },
    {
      title: "Backend Development",
      icon: backend,
    },
    {
      title: "Game Deigning",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "unity",
      icon: html,
    },
    {
      name: "TensorFlow",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
   
    
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "figma",
      icon: figma,
    },
    
  ];
  
  const experiences = [
    {
      title: "Backend Developer Intern",
      company_name: "Excel IT AI",
      icon: starbucks,
      iconBg: "#383E56",
      date: "May 2023 - July2023",
      points: [
        " Assisted in developing and maintaining server-side applications using modern backend technologies.",
        " Collaborated with cross-functional teams, including front-end developers, designers, and product managers, to ensure seamless integration between the backend and front-end systems.",
          
          "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    {
      title: "Python Developer",
      company_name: "eAppair ltd",
      icon: tesla,
      iconBg: "#E6DEDD",
      date: "December 2023 - February 2024",
      points: [
       " Implemented and optimized APIs for efficient data exchange and communication between the client and server.",
      " Ensured the backend infrastructure met performance, security, and scalability requirements.",
        
        "Participated in code reviews, debugging sessions, and knowledge-sharing activities to contribute to the team’s success.",
      ],
    },
    {
      title: "Game Developer Intern",
company_name: "Ghost Interactive",
icon: shopify,
iconBg: "#383E56",
date: "May 2024 - August 2024",
points: [
  "Assisted in designing and developing interactive 3D games and simulations using Unity and C#.",
  "Collaborated with designers, artists, and other developers to create engaging gameplay mechanics and immersive environments.",
  "Implemented and optimized game features, including physics, animations, and user interfaces.",
  "Participated in debugging and performance optimization to ensure smooth gameplay across various platforms.",
  "Contributed to team brainstorming sessions and provided creative solutions for game design challenges.",
],

    },
    {
      title: "Trainee Game Developer",
      company_name: "Riseup Labs",
      icon: meta,
      iconBg: "#E6DEDD",
      date: "September 2024 - November 2024",
      points: [
        "Contributed to the development of engaging 2D and 3D games using Unity and C#.",
        "Collaborated with cross-functional teams, including designers and artists, to implement gameplay mechanics and interactive features.",
        "Created and optimized game assets, animations, and user interfaces to enhance the player experience.",
        "Debugged and resolved issues in gameplay, physics, and performance to ensure smooth functionality across platforms.",
        "Assisted in prototyping and testing new game concepts to meet client and player expectations.",
      ],
      

    },
  ];
  
  const testimonials = [{testimonial: "This thesis focuses on improving stress detection using wearable devices that measure physiological signals, specifically PPG (Photoplethysmogram) signals. PPG is used to estimate blood circulation and detect volumetric changes, offering a non-invasive, cost-effective method for stress monitoring. The research addresses the challenge of denoising PPG signals to enhance stress detection accuracy. It explores various signal processing techniques, including Fourier and wavelet transforms, to reduce noise. The study uses the publicly available WESAD dataset, which includes physiological data labeled with emotional states, such as stress, amusement, and meditation. The ultimate goal is to improve stress detection and provide insights into effective methods for processing PPG signals." }];

  

  const projects = [
    {
      name: "2D Maze",
      description:
        "This is a maze-solving 2D game, where you have to solve the maze fight with the enemy, and save the meow.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
        
      ],
      image: maze,
      itch_io_link: "https://rulpi10.itch.io/2d-maze", // Itch.io link
      youtube_link: "https://www.youtube.com/watch?v=h9xoq03xsS4", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/2D-Maze",
    },
    {
      name: "Endless Runner",
      description:
        "This is an endless 3D coin collection game where your score increases as you gather coins. Featuring dynamic environments, challenging obstacles, and exciting power-ups, it tests your reflexes as you aim for high scores.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
        
      ],
      image: run,
     // itch_io_link: "https://your-itch-io-link.com", // Itch.io link
      //youtube_link: "https://www.youtube.com/watch?v=your-video-id", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Endless-Runner",
    },
    
    {
      name: "Save The Meows",
      description:
        "It's a simple 3d game with fun where u 've to find a maze room for saving some meows by killing enemies.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
        
      ],
      image: meows,
      itch_io_link: "https://rulpi10.itch.io/save-the-meows", // Itch.io link
      youtube_link: "https://youtu.be/ucAFOHuJY6s", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Save-The-Meows",
    },
    {
      name: "Ball Rush",
      description:
        "This is an endless 3D rolling ball game where your objective is to navigate forward while encountering positive and negative splitters. Skillfully avoid obstacles, collect boosts, and strive to achieve the highest score as you challenge your precision and reflexes.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
       
      ],
      image: balls,
     // itch_io_link: "https://your-itch-io-link.com", // Itch.io link
      youtube_link: "https://youtube.com/shorts/wzebZeDpUiU?feature=share", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Ball-Rush",
    },
    {
      name: "Bomberman 2D",
      description:
        "This is a classic 2D Bomberman-inspired game where you strategically place bombs to clear obstacles and defeat enemies. Navigate through intricate levels, collect power-ups, and outsmart opponents to secure victory in this explosive adventure.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
        
      ],
      image: bomber,
      itch_io_link: "https://rulpi10.itch.io/bomberman", // Itch.io link
      //youtube_link: "https://www.youtube.com/watch?v=your-video-id", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Bomberman2D",
    },

    {
      name: "Tic Tac Toe",
      description:
        "This is a modern take on the classic Tic Tac Toe game, where strategy meets simplicity. Play against an AI opponent, sharpen your skills, and enjoy a clean, intuitive design that makes every match a fun and engaging experience.(solo project)",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Csharp",
          color: "pink-text-gradient",
        },
        
      ],
      image: tic,
     // itch_io_link: "https://your-itch-io-link.com", // Itch.io link
      youtube_link: "https://youtu.be/_juAXZzDPTY", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Tic-Tac-Toe",
    },


    {
      name: "Sentiment-Analysis-on-Corona-Virus-Tweets",
      description:
        "This project uses NLP and ML to analyze Twitter reactions to COVID-19, performing Sentiment Analysis on tweets. It highlights how social media spreads misinformation, causing anxiety and confusion, despite many initial neutral or positive posts. The goal is to raise awareness about the impact of false information on public perception.(group project)",
      tags: [
        {
          name: "Jupyter",
          color: "blue-text-gradient",
        },
        {
          name: "Python",
          color: "pink-text-gradient",
        },
        
      ],
      image: patt,
      //itch_io_link: "https://your-itch-io-link.com", // Itch.io link
     // youtube_link: "https://www.youtube.com/watch?v=your-video-id", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/Sentiment-Analysis-on-Corona-Virus-Tweets",
    },


    {
      name: "A Deep-Learning Approach to Identify Surface Crack",
      description:
        "This project develops a deep learning-based algorithm for detecting cracks in concrete and non-concrete structures. Unlike traditional manual inspection, which is time-consuming and subjective, this approach offers a faster, more reliable solution. It leverages image processing techniques and machine learning to accurately identify cracks, even in challenging conditions such as varying light and surface irregularities, ensuring better structural health monitoring.(group project)",
      tags: [
        {
          name: "Jupyter",
          color: "blue-text-gradient",
        },
        {
          name: "Python",
          color: "pink-text-gradient",
        },
        
      ],
      image: crack,
      //itch_io_link: "https://your-itch-io-link.com", // Itch.io link
     // youtube_link: "https://www.youtube.com/watch?v=your-video-id", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/A-Deep-Learning-Approach-to-Identify-Surface-Crack",
    },


    {
      name: "Book Drive",
      description:
        "An Android project for selling second hand books.(group project)",
      tags: [
        {
          name: "Android",
          color: "blue-text-gradient",
        },
        {
          name: "Java",
          color: "pink-text-gradient",
        },
        
      ],
      image: book,
      //itch_io_link: "https://your-itch-io-link.com", // Itch.io link
     // youtube_link: "https://www.youtube.com/watch?v=your-video-id", // YouTube video link
      source_code_link: "https://github.com/TahRulpi/BookDrive",
    },

   
  ];

  
  
  export { services, technologies, experiences, testimonials, projects };