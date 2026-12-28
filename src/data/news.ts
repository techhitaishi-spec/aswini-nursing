export type Story = { slug: string; title: string; when: string; line: string; text: string[]; list?: { title: string; text: string }[]; photos: string[] };

export const news: Story[] = [
  { slug: "community-health-program", title: "Community Health Programme", when: "17 September 2024", line: "Health education, screening and vaccination support, taken to people where they live.", photos: ["community/health-programme-team", "community/health-programme"],
    text: ["The programme sets out to improve community health and build a lasting culture of wellness and prevention. It has five goals."],
    list: [
      { title: "Promote health education", text: "Help people understand health issues, prevention and healthy choices." },
      { title: "Prevent disease", text: "Lower the spread of illness through vaccination, screening and health campaigns." },
      { title: "Improve access to care", text: "Speak up for fair access to healthcare, above all for underserved groups, and connect people to services." },
      { title: "Empower communities", text: "Involve people in health projects and encourage families to look after their own health." },
      { title: "Assess what is needed", text: "Check community health regularly, so each programme answers a real need." },
    ] },
  { slug: "international-yoga-day", title: "International Yoga Day", when: "21 June 2024", line: "A morning of stretching, breathing and stillness with the wider Guntur community.", photos: ["community/yoga-day", "community/yoga-crowd"],
    text: ["Yoga Day is marked every year on 21 June and celebrates the physical, mental and spiritual benefits of the practice. The United Nations established it in 2014.", "It is a reminder that health is whole: body and mind, for people of every age and culture."] },
  { slug: "world-tb-day", title: "World TB Day", when: "24 March", line: "“Yes! We can end TB!” Students joined the meeting and made posters to spread the word.", photos: ["community/tb-day", "community/tb-poster"],
    text: ["The theme, “Yes! We can end TB!”, carries a message of hope.", "Turning the tide against tuberculosis is possible with strong leadership, more investment and faster use of new World Health Organization recommendations."] },
  { slug: "nutrition-week", title: "Nutrition Week", when: "November 2023", line: "Students cooked, labelled and explained balanced dishes to their visitors.", photos: ["community/nutrition-week", "community/nutrition-dishes", "community/nutrition-stall", "community/nutrition-opening"],
    text: ["Nutrition matters for health and development at every age. The week also raises awareness of food insecurity and malnutrition."] },
  { slug: "jagananna-arogya-suraksha-program", title: "Jagananna Arogya Suraksha", when: "November 2023", line: "Students worked beside medical teams at a free health camp.", photos: ["community/arogya-camp", "community/arogya-team", "community/arogya-table", "community/arogya-rangoli"],
    text: ["The Jagananna Arogya Suraksha programme brings better health services to people who can least afford them."] },
  { slug: "world-heart-day", title: "World Heart Day", when: "29 September 2023", line: "“Use Heart, Know Heart.” A hall of red hearts and a very full house.", photos: ["community/heart-day-hall", "community/heart-day-audience", "community/heart-day-model"],
    text: ["The 2023 theme was “Use Heart, Know Heart”. Students decorated the hall and built a heart model for the programme."] },
  { slug: "organ-donation-day", title: "Organ Donation Day", when: "13 August 2023", line: "A campus rally asked people to think about the gift they could leave behind.", photos: ["community/organ-donation", "community/organ-rally"],
    text: ["World Organ Donation Day falls on 13 August each year. It raises awareness of why organ donation matters and encourages people to become donors."] },
];
export const getStory = (slug: string) => news.find((n) => n.slug === slug);
