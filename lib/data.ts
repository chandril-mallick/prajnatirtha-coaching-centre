export type Course = {
  id: string; title: string; klass: string;
  category: "Foundation" | "Secondary" | "Class XI" | "Class XII" | "Science" | "Spoken English" | "Board";
  tags: string[]; description: string; outcomes: string[]; syllabus: string[];
  level: string; accent: string; fee: number;
};
const c = (id:string,title:string,klass:string,category:Course["category"],tags:string[],description:string,outcomes:string[],syllabus:string[],level:string,accent:string,fee:number):Course =>
  ({id,title,klass,category,tags,description,outcomes,syllabus,level,accent,fee});

export const courses: Course[] = [
  c("class-5-8-foundation","Classes 5–8 Foundation — All Subjects","Classes 5–8","Foundation",["Foundation","Board"],
    "A caring, concept-first foundation in Mathematics, Science, English and all school subjects for Classes 5–8 (CBSE, ICSE & WBBSE) — homework discipline, reading and writing habits, and confidence from the start.",
    ["Strong basics in every subject","Homework and study discipline","Confidence for Classes 9–10"],
    ["Mathematics","Science","English Grammar & Writing","Bengali / Hindi","Social Science","Computer Basics"],
    "Foundation · Classes 5–8 · CBSE · ICSE · WBBSE","#14337F",800),
  c("class-9-10-all-subjects","Classes 9–10 — All Subjects (CBSE, ICSE & WBBSE)","Classes 9–10","Secondary",["Secondary","Board","Science"],
    "Complete Classes 9–10 support across all subjects for CBSE, ICSE and WBBSE students — chapter-wise teaching, board-pattern answers, regular tests and revision so board year feels planned, not pressured.",
    ["Board-pattern answer writing","Regular chapter tests","Revision system before boards"],
    ["Mathematics","Physical Science","Life Science","English","Bengali","History & Geography"],
    "Secondary · Classes 9–10 · CBSE · ICSE · WBBSE","#C9A227",1000),
  c("class-11-science","Class 11 Science — Physics, Chemistry, Biology","Class 11","Class XI",["Class XI","Science","Board"],
    "Class 11 Physics, Chemistry and Biology by specialised teachers — concepts, derivations, diagrams, reactions and numericals taught step by step for WBCHSE, CBSE and ISC students.",
    ["Concept clarity from day one","Numerical and diagram practice","Weekly doubt-solving"],
    ["Physics — Mechanics & Thermodynamics","Chemistry — Physical & Organic Basics","Biology — Cell & Plant Physiology","Mathematics Support","Practical & Diagram Practice"],
    "Intermediate · Class 11 · Science","#0D9488",1200),
  c("class-12-science","Class 12 Science — Physics, Chemistry, Biology","Class 12","Class XII",["Class XII","Science","Board"],
    "Class 12 board-focused Physics, Chemistry and Biology — previous-year questions, derivations, named reactions, diagrams and full revision cycles for WBCHSE, CBSE and ISC.",
    ["Board-pattern answers","Previous-year question practice","Revision and mock tests"],
    ["Physics — Electrostatics to Modern Physics","Chemistry — Organic, Physical & Inorganic","Biology — Genetics, Ecology & Human Physiology","Previous-Year Questions","Revision Tests"],
    "Advanced · Class 12 · Science","#14337F",1200),
  c("class-11-12-all-subjects","Classes 11–12 — All Subjects (Except Commerce)","Classes 11–12","Board",["Class XI","Class XII","Board"],
    "Higher-secondary support across subjects (except Commerce) — Science, Arts and language subjects with specialised teachers, structured notes and examination preparation for CBSE, ISC and WBCHSE examinations.",
    ["Specialised teacher per subject","Structured notes and revision","Examination temperament"],
    ["Physics, Chemistry, Biology","Mathematics","English & Bengali","History, Geography, Political Science","Education & Philosophy"],
    "Higher Secondary · Classes 11–12","#C9A227",1500),
  c("physics-11-12","Physics — Classes 11–12","Classes 11–12","Science",["Class XI","Class XII","Science"],
    "Focused Physics for Classes 11–12: derivations, numericals, diagrams and previous-year questions, taught concept-first so formulas are understood, not memorised.",
    ["Derivation practice","Numerical speed and accuracy","Board readiness"],
    ["Mechanics","Thermodynamics","Electrostatics & Current Electricity","Magnetism & EMI","Optics","Modern Physics"],
    "Science · Classes 11–12","#0D9488",1000),
  c("chemistry-biology-11-12","Chemistry & Biology — Classes 11–12","Classes 11–12","Science",["Class XI","Class XII","Science"],
    "Chemistry reactions and mechanisms plus Biology diagrams and terminology — systematic revision, named reactions and board-pattern practice for Classes 11–12.",
    ["Reaction clarity","Diagram mastery","Revision system"],
    ["Organic Chemistry","Physical Chemistry Numericals","Inorganic Chemistry","Human Physiology","Genetics & Biotechnology"],
    "Science · Classes 11–12","#14337F",1000),
  c("board-preparation","Board Examination Preparation — CBSE, ICSE, ISC, WBBSE & WBCHSE","Classes 5–12","Board",["Board","Foundation","Secondary","Class XI","Class XII"],
    "Focused board preparation for CBSE, ICSE, ISC, WBBSE and WBCHSE — answer writing, previous-year questions, model tests, revision planning and personal guidance before the examination.",
    ["Board-pattern answer writing","Model test practice","Personal revision plan"],
    ["Answer Writing Practice","Previous-Year Questions","Model Tests","Revision Planning","Doubt-Clearing Sessions"],
    "Board students · Classes 5–12","#C9A227",1200),
  c("spoken-english","Spoken English","Students & Adults","Spoken English",["Spoken English"],
    "Practical spoken English for students and adults — everyday conversation, grammar in use, pronunciation and confidence to speak in class, interviews and daily life.",
    ["Speaking confidence","Grammar in daily use","Pronunciation practice"],
    ["Daily Conversation","Grammar in Use","Pronunciation","Vocabulary Building","Group Discussion"],
    "All levels · Students & adults","#0D9488",1000),
  c("public-speaking-interview","Public Speaking & Interview Preparation","Students & Adults","Spoken English",["Spoken English"],
    "Public speaking, presentation skills and interview preparation — structure your thoughts, speak with confidence and present yourself well in school, college and job interviews.",
    ["Confident presentation","Interview answer practice","Body language and voice"],
    ["Speech Structure","Presentation Practice","Interview Questions","Group Discussion","Confidence Building"],
    "All levels · Students & adults","#14337F",1000),
];

export const filters = ["All Courses","Foundation","Secondary","Class XI","Class XII","Science","Spoken English","Board Preparation"] as const;

export const faqs = [
  { q:"Which classes do you teach?", a:"Prajnatirtha Coaching Centre teaches Classes 5–12, all subjects for CBSE, ICSE, ISC, WBBSE and WBCHSE students, by specialised teachers with experience over 10 years. For Classes 11–12 we cover subjects except Commerce, including Physics, Chemistry and Biology." },
  { q:"Which boards do you cover?", a:"CBSE, ICSE, ISC, WBBSE and WBCHSE. Teaching follows your school board's syllabus and examination pattern." },
  { q:"Do you teach Physics, Chemistry and Biology for Classes 11–12?", a:"Yes. Physics, Chemistry and Biology for Classes 11–12 are taught by specialised teachers with derivations, diagrams, reactions, numerical practice and board-pattern revision." },
  { q:"Do you offer spoken English classes?", a:"Yes. We provide spoken English, public speaking classes and interview preparation for students and adults, along with related offerings." },
  { q:"What are the centre timings?", a:"The centre is open Monday to Sunday, 7:00 AM–10:00 PM. Exact batch timings for your class are confirmed on enquiry — call or WhatsApp 070443 73265." },
  { q:"What is the course fee?", a:"Indicative fees shown on this website start at ₹800/month (Classes 5–8 foundation) and go up to ₹1,500/month, plus a one-time ₹500 admission fee. These are preview figures for the demo checkout — the final fee is confirmed personally by the centre before admission." },
  { q:"How can I enrol?", a:"Tap Enroll Now on your course to read the course details and preview the demo checkout (PhonePe, Google Pay, UPI or card — no real charge and nothing is stored). Final admission and fee are confirmed by the centre; you can also enquire on WhatsApp at 070443 73265." },
  { q:"Where is the centre located?", a:"Humaipur Road, Sarat Kanan, Patuli Shibtala, Madhyamgram, Barasat, West Bengal 700155. Tap Get Directions on Google Maps in the contact section." },
  { q:"How can parents contact the centre?", a:"Parents can call or WhatsApp 070443 73265, or use the admission enquiry form on this page. The centre is open every day, 7:00 AM–10:00 PM." },
  { q:"Since when is Prajnatirtha running?", a:"Prajnatirtha Coaching Centre was established in 2018 in Madhyamgram and is rated 5.0 on Google with 53 reviews from students and parents." },
];

export const gallery = [
  { src:"/images/gallery-classroom.jpg?v=20261215-5", label:"Inside the classroom", category:"Classroom" },
  { src:"/images/gallery-students.jpg?v=20261215-5", label:"Students of Prajnatirtha", category:"Students" },
  { src:"/images/gallery-maths.jpg?v=20261215-5", label:"Mathematics practice class", category:"Classroom" },
  { src:"/images/gallery-science-lab.jpg?v=20261215-5", label:"Science practical learning", category:"Subjects" },
  { src:"/images/gallery-spoken-english.jpg?v=20261215-5", label:"Spoken English discussion", category:"Students" },
  { src:"/images/gallery-board-revision.jpg?v=20261215-5", label:"Board revision and mock tests", category:"Subjects" },
];

export const googleReviews = [
  { name:"BIPLAB DEY", when:"Google review", text:"It's The Best Coaching For Students In Madhyamgram....... Highly recommend for all Students....." },
  { name:"Sagar Das", when:"Google review", text:"It's the best coaching for me always..all teachers are very helpful" },
  { name:"Bhagabaty Acharjya", when:"Google review", text:"The best educational institution I know where teaching is done with great care" },
  { name:"Suman Dey", when:"Google review", text:"Best coaching centre and best teacher guidelines very good" },
] as const;
