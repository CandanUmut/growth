export interface Quote {
  text: string;
  author?: string;
}

export const quotes: Quote[] = [
  { text: "You don't have to be great to start. You have to start to be great." },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "A river cuts through rock not by power, but by persistence." },
  { text: "Small deeds done are better than great deeds planned." },
  { text: "The wound is the place where the light enters you.", author: "Rumi" },
  { text: "Consistency is more important than intensity. Show up every day." },
  { text: "You are not behind. You are on your path." },
  { text: "Do not lose heart, and do not be sad.", author: "Quran 3:139" },
  { text: "What we plant in the soil of contemplation, we shall reap in the harvest of action.", author: "Meister Eckhart" },
  { text: "Out beyond ideas of wrongdoing and rightdoing, there is a field. I'll meet you there.", author: "Rumi" },
  { text: "Every expert was once a beginner. Every pro was once an amateur." },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "A drop of rain makes a hole in the stone, not by violence, but by oft falling.", author: "Lucretius" },
  { text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.", author: "Rumi" },
  { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche" },
  { text: "The secret of getting ahead is getting started." },
  { text: "Don't watch the clock. Do what it does — keep going." },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "Be like water. Flow around obstacles, carve through stone over time.", author: "Bruce Lee (adapted)" },
  { text: "The quality of your life is the quality of your questions." },
  { text: "Be faithful in small things because it is in them that your strength lies.", author: "Mother Teresa" },
  { text: "Set your life on fire. Seek those who fan your flames.", author: "Rumi" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "What you seek is seeking you.", author: "Rumi" },
  { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius" },
  { text: "Verily, with every difficulty there is relief.", author: "Quran 94:5" },
  { text: "You have power over your mind, not outside events. Realize this and you will find strength.", author: "Marcus Aurelius" },
  { text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart." },
  { text: "Progress is more important than perfection." },
  { text: "Every accomplishment starts with the decision to try." },
  { text: "The cave you fear to enter holds the treasure you seek.", author: "Joseph Campbell" },
  { text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit." },
  { text: "God does not change the condition of a people until they change what is within themselves.", author: "Quran 13:11" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it." },
  { text: "Hardship often prepares ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
];

export function getDailyQuote(): Quote {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return quotes[dayOfYear % quotes.length];
}
