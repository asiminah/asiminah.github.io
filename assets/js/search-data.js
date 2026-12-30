// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "Last updated July 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-events",
          title: "Events",
          description: "Here is a list of number theory related events and conferences that I will attend/have attended.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/events/";
          },
        },{id: "nav-outreach",
          title: "Outreach",
          description: "Outreach is an important part of spreading mathematics and I am trying to help in any way I can.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/outreach/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Here are all of my papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Here is a list of courses that I have taught, students I have mentored, prelims I have tutored, and a course I helped design materials for.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "dropdown-blog",
              title: "Blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "dropdown-resources",
              title: "Resources",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/resources/";
              },
            },{id: "dropdown-courses-taught",
              title: "Courses Taught",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/courses/";
              },
            },{id: "dropdown-prelims",
              title: "Prelims",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/prelims/";
              },
            },{id: "projects-choosing-an-advisor",
          title: 'Choosing an Advisor',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/advisor/";
            },},{id: "projects-algebra-prelim",
          title: 'Algebra Prelim',
          description: "This page is intended as a resource for the PhD students at UConn taking the algebra prelim.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/algprelim/";
            },},{id: "projects-math-2210q-applied-linear-algebra",
          title: 'MATH 2210Q Applied Linear Algebra',
          description: "This is the Spring 2023 class webpage for Section 013 of MATH 2210Q Applied Linear Algebra at UConn.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/appliedlinalg/";
            },},{id: "projects-complex-analysis-prelim",
          title: 'Complex Analysis Prelim',
          description: "This page is intended as a resource for the PhD students at UConn taking the complex analysis prelim.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cpxprelim/";
            },},{id: "projects-applying-to-fellowships",
          title: 'Applying to Fellowships',
          description: "(working on this post)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fellowships/";
            },},{id: "projects-math-1203-applied-calculus-i",
          title: 'MATH 1203 Applied Calculus I',
          description: "This is the Spring 2027 class webpage for Section L01 of MATH 1203 Applied Calculus I at Fordham. (This was also the Fall 2026 class webpage for my section of MATH 1203.)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-applied-calc1/";
            },},{id: "projects-math-1206-calculus-i",
          title: 'MATH 1206 Calculus I',
          description: "This is the Fall 2026 class webpage for Sections L01 and L02 of MATH 1206 Calculus I at Fordham. (This was also the Fall 2025 class webpage for my sections of MATH 1206.)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-calc1/";
            },},{id: "projects-math-2008-vector-calculus",
          title: 'MATH 2008 Vector Calculus',
          description: "This is the Fall 2025 class webpage for Section L01 of MATH 2008 Vector Calculus (Calculus III) at Fordham.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-calc3/";
            },},{id: "projects-math-1100-finite-mathematics",
          title: 'MATH 1100 Finite Mathematics',
          description: "This is the Spring 2027 class webpage for MATH 1100 Finite Mathematics at Fordham.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-finite-math/";
            },},{id: "projects-math-3008-number-theory",
          title: 'MATH 3008 Number Theory',
          description: "This is the Spring 2027 class webpage for MATH 3008 Number Theory at Fordham.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-number-theory/";
            },},{id: "projects-math-2011-programming-for-math-and-science",
          title: 'MATH 2011 Programming for Math and Science',
          description: "This is the Spring 2026 class webpage for Section L01 of MATH 2011 Programming for Math and Science at Fordham.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fordham-programming-math-science/";
            },},{id: "projects-applying-to-grad-school",
          title: 'Applying to Grad School',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gradapps/";
            },},{id: "projects-how-to-conference",
          title: 'How to Conference',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/how-to-conference/";
            },},{id: "projects-considering-grad-school",
          title: 'Considering Grad School?',
          description: "(working on this post)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/prep/";
            },},{id: "projects-studying-for-qualifying-exams",
          title: 'Studying for Qualifying Exams',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/quals/";
            },},{id: "projects-applying-to-reus",
          title: 'Applying to REUs',
          description: "(working on this post)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/reuapps/";
            },},{id: "projects-math-2705w-technical-writing-in-math",
          title: 'MATH 2705W Technical Writing in Math',
          description: "This is the Spring 2025 class webpage for Section 004 of MATH 2705W Technical Writing in Math at UConn. (This was also the Fall and Spring 2024 class webpage for my sections of MATH 2705W.)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/techwritingmath/";
            },},{id: "projects-geometry-and-topology-prelim",
          title: 'Geometry and Topology Prelim',
          description: "This page is intended as a resource for the PhD students at UConn taking the geometry and topology prelim.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/topprelim/";
            },},{id: "projects-writing-an-undergrad-thesis",
          title: 'Writing an Undergrad Thesis',
          description: "(working on this post)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/undergradthesis/";
            },},{id: "projects-how-to-write-a-cv",
          title: 'How to Write a CV',
          description: "(working on this post)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/writecv/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%68%61%6D%61%6B%69%6F%74%65%73@%66%6F%72%64%68%61%6D.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/asimina-hamakiotes", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=OwHGqV4AAAAJ&hl", "_blank");
        },
      },{
        id: 'social-arXiv_id',
        title: 'Arxiv_id',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
