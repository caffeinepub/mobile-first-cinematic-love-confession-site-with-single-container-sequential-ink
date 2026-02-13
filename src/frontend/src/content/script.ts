interface ScriptLine {
  text: string;
  delay?: number;
  speed?: 'normal' | 'slow';
  pauseAfter?: number;
}

export const openingScript: ScriptLine[] = [
  { text: "Hey you…", delay: 100, pauseAfter: 1000 },
  { text: "I need you to read this slowly.", delay: 1000 },
  { text: "Like really slowly.", delay: 800 },
  { text: "Because this…", delay: 800 },
  { text: "Is my heart typing.", delay: 800, pauseAfter: 1500 },
  { text: "Will you be my valentine?", delay: 1500 }
];

export const confessionScript: ScriptLine[] = [
  { text: "I didn't know when it happened.", delay: 1000 },
  { text: "Or how.", delay: 800 },
  { text: "But somewhere between your laugh and your silence…", delay: 900 },
  { text: "I fell.", delay: 800 },
  { text: "And I didn't even try to stop myself.", delay: 900, pauseAfter: 600 },
  { text: "You are my favorite hello.", delay: 1000 },
  { text: "My safest place.", delay: 800 },
  { text: "My calm after every storm.", delay: 800 },
  { text: "My chaos in the best way.", delay: 800 },
  { text: "My always.", delay: 800, pauseAfter: 800 },
  { 
    text: "Ichaya, enth ishtann ariyuo enk? I love you. With all of my everything. Everything that i am and will be, you will always play a part in that. I love you Ms. Sleepyhead. All of those sloths out there, may they be envy of you cuz you ve got MEEEE and you can fall asleep epalum. I want to walk under those autumn trees with you and catch the falling leaf on my palm if you know what it means. I want to find the perfect clover leaf for you so you may have all of the best things happen to you. And be happy my little baby. I ll always always be happy to hold you. Forever fingers crossed darling. Happy first valentine's Ichaya.",
    delay: 1200,
    speed: 'slow',
    pauseAfter: 2000
  },
  { text: "If loving you is a lifetime sentence…", delay: 2000 },
  { text: "I plead guilty.", delay: 800 },
  { text: "I want mornings with you.", delay: 800 },
  { text: "Late night talks with you.", delay: 800 },
  { text: "Autumn walks.", delay: 700 },
  { text: "Shared silence.", delay: 700 },
  { text: "Hands intertwined.", delay: 700 },
  { text: "And forever that feels too short.", delay: 800, pauseAfter: 1000 }
];

export const finalScript: ScriptLine[] = [
  { text: "You chose me.", delay: 1000 },
  { text: "And I choose you.", delay: 800 },
  { text: "Every time.", delay: 800 },
  { text: "In every universe.", delay: 800, pauseAfter: 1000 }
];
