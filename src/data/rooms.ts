export type Room = { id: string; name: string; text: string[]; photos: string[] };

export const rooms: Room[] = [
  { id: "library", name: "Library", photos: ["campus/library", "campus/library-shelves", "learning/library-table"], text: [
    "Thousands of titles, contemporary books and current journals, so students can follow events and scientific developments as they happen.",
    "It is also one of the most liked places on campus. The atmosphere is calm and cosy, and it draws in more than the studious.",
  ] },
  { id: "labs", name: "Labs", photos: ["campus/nursing-lab", "learning/midwifery-demo", "campus/community-lab", "learning/midwifery-models"], text: [
    "Fully equipped labs where students build practical skills. Practical work is done under the direct supervision of faculty and lab assistants.",
    "Outside class hours, students are encouraged to come back, try things and experiment under proper supervision.",
  ] },
  { id: "classrooms", name: "Classrooms", photos: ["learning/class-in-session", "campus/classroom", "campus/classroom-desks"], text: [
    "Modern equipment lets students present to the class as well as listen to it.",
    "The rooms sit in a green, quiet campus that was planned to be a peaceful place to learn.",
  ] },
  { id: "computer-lab", name: "Computer lab", photos: ["campus/computer-lab", "learning/computer-class"], text: [
    "Everyone starts with the basics, taught to use a computer with confidence and to work efficiently.",
    "Lab assistants are on hand throughout, and students use the room to browse, read and prepare their work.",
  ] },
  { id: "hostel", name: "Hostel", photos: ["campus/hostel"], text: [
    "Spacious rooms, nutritious food and attention to every student, so it feels like home.",
    "Hostel staff are friendly and approachable. They mentor students and help them settle into a steady, disciplined routine.",
  ] },
  { id: "canteen", name: "Canteen", photos: ["campus/canteen"], text: [
    "Good food from morning to evening, with plenty of variety after a long day of classes.",
    "Great care is taken over quality. Any complaint about the food is taken seriously and acted on.",
  ] },
  { id: "conference-hall", name: "Conference hall", photos: ["campus/conference-hall", "campus/hall-seating", "campus/hall-stage"], text: [
    "An air-conditioned hall with modern furniture, an HD projector and Wi-Fi.",
    "It hosts workshops, seminars, forums and academic meetings.",
  ] },
];
