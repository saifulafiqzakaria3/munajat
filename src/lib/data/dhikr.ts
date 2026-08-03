export type Dhikr = {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  target: number;
  source: string;
};

export const dhikrList: Dhikr[] = [
  {
    id: "subhanallah",
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "Subhanallah",
    translation: "Glory be to Allah",
    target: 33,
    source: "Sahih Bukhari 3113",
  },
  {
    id: "alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    translation: "All praise be to Allah",
    target: 33,
    source: "Sahih Bukhari 3113",
  },
  {
    id: "allahuakbar",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    translation: "Allah is the Greatest",
    target: 34,
    source: "Sahih Bukhari 3113",
  },
];
