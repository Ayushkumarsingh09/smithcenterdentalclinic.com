export const clinic = {
  name: "Smith Center Dental Clinic",
  shortName: "Smith Center Dental",
  tagline: "Modern Dentistry With A Small-Town Heart",
  phone: "(785) 212-8282",
  phoneHref: "tel:7852128282",
  address: {
    street: "108 West Kansas Street",
    city: "Smith Center",
    state: "KS",
    zip: "66967",
    full: "108 West Kansas Street, Smith Center, KS 66967",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=108+West+Kansas+Street+Smith+Center+KS+66967",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3055.8!2d-98.785!3d39.767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ2JzAxLjIiTiA5OMKwNDcnMDYuMCJX!5e0!3m2!1sen!2sus!4v1",
  },
  hours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "9:00 AM – 3:00 PM" },
    { day: "Wednesday", hours: "Closed" },
    { day: "Thursday", hours: "9:00 AM – 3:00 PM" },
    { day: "Friday", hours: "Closed" },
    { day: "Saturday", hours: "Closed" },
    { day: "Sunday", hours: "Closed" },
  ],
  description:
    "We know how important having a great smile is to looking and feeling good. Dr. Christopher Birkestrand, Dr. Sarah Sexton and our entire team are committed to providing the highest quality in family and cosmetic dentistry for Smith Center and the surrounding community.",
  appointmentUrl: "#contact",
  formsUrl: "https://www.smithcenterdentalclinic.com/patient-forms-and-documents.html",
};

export const navLinks = [
  { label: "Our Team", href: "#team" },
  { label: "Services", href: "#services" },
  { label: "Office Tour", href: "#office" },
  { label: "Reviews", href: "#reviews" },
  { label: "Insurance", href: "#insurance" },
  { label: "Contact", href: "#contact" },
];

export const trustStats = [
  {
    value: "25+",
    label: "Years of Combined Experience",
    description: "Trusted dentists serving families across Kansas and Nebraska",
  },
  {
    value: "2",
    label: "Experienced Dentists",
    description: "Dr. Birkestrand & Dr. Sexton lead your care personally",
  },
  {
    value: "5",
    label: "Dedicated Team Members",
    description: "Hand-picked staff focused on your comfort",
  },
  {
    value: "100%",
    label: "Family-Focused Care",
    description: "Gentle dentistry for every stage of life",
  },
];

export const dentists = [
  {
    name: "Dr. Christopher Birkestrand",
    shortName: "Dr. Chris Birkestrand",
    title: "DDS",
    role: "Family & Cosmetic Dentist",
    image: "/images/team/dr-chris.jpg",
    bio: "Dr. Chris and his wife Deanne enjoy raising their family of twin boys Jasper and Jameson, and two girls, Sophia and Stella, in their hometown of Minden, where they started dating in high school. Both graduated from Minden High School and went on to the University of Nebraska at Lincoln. After four years at UNL, Dr. Chris attended the UNMC College of Dentistry in Lincoln and graduated in 2000. He feels blessed to have a profession which is challenging and rewarding, and sincerely loves his work.",
    personal:
      "Beyond dentistry and his family, Dr. Chris' passions include church, travel, golf and hunting.",
    credentials: ["DDS, UNMC College of Dentistry", "Graduated 2000"],
  },
  {
    name: "Dr. Sarah Sexton",
    shortName: "Dr. Sarah Sexton",
    title: "DDS",
    role: "Family & Cosmetic Dentist",
    image: "/images/team/dr-sarah.jpg",
    bio: "Dr. Sarah grew up on a farm south of Hastings, Nebraska and started her dental career as a dental hygienist. She practiced dental hygiene for 11 years before returning to the UNMC College of Dentistry, where she graduated with her DDS degree in 2019.",
    personal:
      "She was very excited to return to the Minden Dental Clinic upon graduation and feels very blessed to continue providing care for patients in Smith Center, KS. She and her husband, Brent, have two children and enjoy spending time golfing, camping and traveling.",
    credentials: [
      "DDS, UNMC College of Dentistry",
      "11 Years as Dental Hygienist",
    ],
  },
];

export const staff = [
  {
    name: "Taylor",
    role: "Dental Hygienist",
    image: "/images/team/taylor.png",
    bio: "Taylor joined the Smith Center Dental Clinic team in May 2023. She received her Associates in Applied Science, Dental Hygiene from Indian Hills Community College in 2020. In her free time she enjoys riding and barrel racing on her 2 horses and spending time with family, friends, and her 2 dogs.",
  },
  {
    name: "Morgan",
    role: "Dental Hygienist",
    image: "/images/team/morgan.png",
    bio: "Morgan joined our team in May 2023. She received her Bachelor's of Science in Dental Hygiene from Wichita State University in 2015. In her free time she enjoys golfing, watching movies, and doing home improvement projects.",
  },
  {
    name: "Julie",
    role: "Dental Assistant",
    image: "/images/team/julie.png",
    bio: "Julie joined our team in August 2023. Julie loves interacting with patients and helping them to receive the care they need. In her spare time, she enjoys hunting, hiking, fly fishing, and just being outdoors!",
  },
  {
    name: "Lori",
    role: "Receptionist",
    image: "/images/team/lori.png",
    bio: "Lori is likely the first face you will see when you come into our office! She joined our team in January of 2024. In her free time you can find her doing crafts or reading!",
  },
];

export const services = [
  {
    title: "Family Dentistry",
    description:
      "Comprehensive dental care for every member of your family, from children to grandparents.",
    icon: "users",
    image: "/images/hero/banner2.jpg",
  },
  {
    title: "Preventive Care",
    description:
      "Dental cleanings, exams, X-rays, fluoride treatments, and sealants to keep smiles healthy.",
    icon: "shield",
    image: "/images/office/patient-room-1.png",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Teeth whitening, veneers, crowns, bridges, and bonding to help you love your smile.",
    icon: "sparkles",
    image: "/images/hero/banner3.jpg",
  },
  {
    title: "Restorative Dentistry",
    description:
      "Composite fillings, crowns, bridges, and dentures to restore function and confidence.",
    icon: "heart",
    image: "/images/office/patient-room-2.png",
  },
  {
    title: "Emergency Care",
    description:
      "Compassionate urgent dental care when you need it most. Call us — we're here to help.",
    icon: "siren",
    image: "/images/hero/banner4.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "The dentists and staff at Smith Center Dental Clinic are personable and professional. Their office is modern and clean. I will definitely be seeing them for all my dental needs.",
    author: "Amanda",
  },
  {
    quote:
      "My family has gone to Minden Dental since we moved to KS in 2014. I am so thankful to have this team in Smith Center now at Smith Center Dental Clinic.",
    author: "Addie",
  },
  {
    quote:
      "Very pleasant and professional people. Kind and attentive to my needs.",
    author: "Sharon",
  },
  {
    quote:
      "Great staff! I highly recommend this group for all your dental needs.",
    author: "Taylor",
  },
  {
    quote:
      "Amazing staff! Very thorough and conservative! Some of the best!",
    author: "Taylor",
  },
  {
    quote:
      "Dr Birkestrand & the staff were absolutely wonderful! They got my husband in right away and did a fantastic job! Thank you!!",
    author: "Michelle",
  },
];

export const officePhotos = [
  {
    src: "/images/office/waiting-room.png",
    alt: "Welcoming waiting room at Smith Center Dental Clinic",
    label: "Reception & Waiting Area",
  },
  {
    src: "/images/office/patient-room-1.png",
    alt: "Modern treatment room at Smith Center Dental Clinic",
    label: "Treatment Room",
  },
  {
    src: "/images/office/patient-room-2.png",
    alt: "Comfortable dental operatory",
    label: "Patient Care Suite",
  },
  {
    src: "/images/office/patient-room-3.png",
    alt: "State-of-the-art dental equipment",
    label: "Advanced Equipment",
  },
  {
    src: "/images/office/hallway.png",
    alt: "Clean, bright office hallway",
    label: "Our Hallway",
  },
  {
    src: "/images/office/outside-1.png",
    alt: "Smith Center Dental Clinic exterior",
    label: "Our Building",
  },
];

export const whyChooseUs = [
  {
    title: "Gentle Care",
    description:
      "We take the time to listen, explain, and ensure every visit feels comfortable and stress-free.",
    icon: "heart-handshake",
  },
  {
    title: "Personalized Treatment",
    description:
      "Your care plan is tailored to your unique needs, goals, and comfort level — never one-size-fits-all.",
    icon: "user-check",
  },
  {
    title: "Modern Equipment",
    description:
      "Our office features up-to-date dental technology for precise, efficient, and comfortable treatment.",
    icon: "stethoscope",
  },
  {
    title: "Experienced Team",
    description:
      "Decades of combined experience from dentists and hygienists who genuinely care about your smile.",
    icon: "award",
  },
  {
    title: "Comfortable Environment",
    description:
      "From the moment you walk in, you'll notice our friendly, inviting atmosphere designed for your ease.",
    icon: "home",
  },
  {
    title: "Community Focused",
    description:
      "We're proud to serve Smith Center and surrounding communities with small-town warmth and big-city care.",
    icon: "map-pin",
  },
];

export const patientJourney = [
  {
    step: 1,
    title: "Schedule Appointment",
    description: "Call us or fill out our contact form. We'll find a time that works for you.",
    icon: "calendar",
  },
  {
    step: 2,
    title: "Visit Our Office",
    description:
      "Walk into our welcoming office where Lori and our team will greet you with a smile.",
    icon: "building",
  },
  {
    step: 3,
    title: "Receive Personalized Care",
    description:
      "Your dentist will listen to your concerns and create a treatment plan just for you.",
    icon: "stethoscope",
  },
  {
    step: 4,
    title: "Leave With Confidence",
    description:
      "Walk out with a healthier smile and the peace of mind that comes from trusted care.",
    icon: "smile",
  },
];

export const insuranceProviders = [
  "Blue Cross and Blue Shield",
  "Guardian",
  "MetLife",
  "United Health Care",
  "Ameritas",
  "GEHA",
];

export const insuranceNote =
  "We gladly file claims and accept payments from most dental insurances. We will do our best to assist you with your dental insurance questions, but please confirm all coverage with your insurance provider prior to your visit. Any costs not covered by insurance will be the responsibility of the patient.";
