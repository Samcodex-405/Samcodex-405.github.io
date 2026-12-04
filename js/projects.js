// Add new projects here. Put images in assets/images/ and match the file name in "img".
const PROJECTS = [
  {
    title: "MamaCare ♡", tag: "Team Project", img: "assets/images/mamacare.jpg",
    summary: "A community platform where mothers can share and find support.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    body: [
      "MamaCare is a community platform where mothers can share and find support across topics like pregnancy, new motherhood and parenting.",
      "I built the Express backend foundation and the Posts API, so users can create, read, update and delete posts securely. Authentication is required to write, and every post carries its author and timestamp.",
      "I also took over the profile feature, building the profile API so users can add their motherhood status and a short bio.",
      "I worked with a team of seven using GitHub issues, branches, pull requests and code reviews."
    ],
    role: "Backend developer (Posts API and Profile API)",
    links: [["GitHub", "#"], ["Live site", "#"]]   // replace # with real links
  },
  {
    title: "Edenia 🌱", tag: "In Progress", img: "assets/images/edenia.jpg",
    summary: "Feel at home in your life. A gentle space to plan, track habits, take notes and reflect.",
    tech: ["HTML", "CSS", "JavaScript"],
    body: [
      "Edenia is a private, gentle space to plan, track habits, take notes and reflect, all in one place. No rigid hourly schedules and no guilt for missed days. It's meant to feel like stepping into your own garden: calm, unhurried and yours.",
      "The name comes from the Garden of Eden: a first home, a private garden where nothing is rushed and nothing is hidden. The -ia ending makes it a place, a small world of your own.",
      "Edenia is also my full stack learning project, built in stages from plain HTML, CSS and JavaScript up to React, Node, Express, a database, authentication and deployment.",
      "🚧 Work in progress. I'm currently building version 1 (plain HTML, CSS and JavaScript, with data saved in the browser). First milestone: habits with streaks, simple notes, and in-app reminders."
    ],
    role: "Solo builder",
    links: [["GitHub", "#"]]
  }
];