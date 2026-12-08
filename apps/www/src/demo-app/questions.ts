export interface Question {
  prompt: string;
  choices: string[];
  answer: string;
  /** A fun fact for a right answer. */
  fact: string;
}

export interface Unit {
  title: string;
  questions: Question[];
}

/** The lessons of the demo app. Each one has a few short questions. */
export const lessons: Unit[] = [
  {
    questions: [
      {
        answer: "Jupiter",
        choices: ["Mars", "Jupiter", "Venus", "Mercury"],
        fact: "Jupiter could hold more than 1,000 Earths.",
        prompt: "Which planet is the largest?",
      },
      {
        answer: "8 minutes",
        choices: ["8 seconds", "8 minutes", "8 hours", "8 days"],
        fact: "Sunlight takes about 8 minutes to reach us.",
        prompt: "How long does light from the Sun take to reach Earth?",
      },
      {
        answer: "Venus",
        choices: ["Mercury", "Mars", "Venus", "Saturn"],
        fact: "Venus is hotter than Mercury because of its thick clouds.",
        prompt: "Which planet is the hottest?",
      },
    ],
    title: "Space",
  },
  {
    questions: [
      {
        answer: "Octopus",
        choices: ["Octopus", "Shark", "Dolphin", "Crab"],
        fact: "An octopus has three hearts and blue blood.",
        prompt: "Which animal has three hearts?",
      },
      {
        answer: "A group of flamingos",
        choices: [
          "A group of crows",
          "A group of flamingos",
          "A group of owls",
          "A group of bees",
        ],
        fact: "A group of flamingos is called a flamboyance.",
        prompt: "What is a flamboyance?",
      },
      {
        answer: "Sloth",
        choices: ["Koala", "Panda", "Sloth", "Tortoise"],
        fact: "Some sloths move only about 40 meters a day.",
        prompt: "Which of these animals is the slowest?",
      },
    ],
    title: "Animals",
  },
  {
    questions: [
      {
        answer: "Honey",
        choices: ["Bread", "Honey", "Milk", "Rice"],
        fact: "Honey found in old tombs was still good to eat.",
        prompt: "Which food can last for thousands of years?",
      },
      {
        answer: "A fruit",
        choices: ["A vegetable", "A fruit", "A nut", "A grain"],
        fact: "Tomatoes grow from flowers, so they are fruits.",
        prompt: "What is a tomato, to a botanist?",
      },
      {
        answer: "Peru",
        choices: ["Ireland", "Peru", "Italy", "Canada"],
        fact: "People in Peru have grown potatoes for 7,000 years.",
        prompt: "Where were potatoes first grown?",
      },
    ],
    title: "Food",
  },
];
