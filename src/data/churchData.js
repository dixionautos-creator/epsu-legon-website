// Central Data Store for EPSU Legon Website
// Evangelical Presbyterian Students' Union - Legon Campus
// Motto: "One in Christ" • "At peace with all"

export const churchInfo = {
  name: "EPSU Legon",
  fullName: "Evangelical Presbyterian Students' Union – Legon",
  parentChurch: "Evangelical Presbyterian Church, Ghana",
  campus: "University of Ghana, Legon",
  mottoPrimary: "One in Christ",
  mottoSecondary: "At peace with all",
  tagline: "A place to worship, grow, serve and belong.",
  welcomeStatement: "We are a community of students seeking to know Christ, grow in faith, serve others and make an impact on campus.",
  
  services: [
    {
      id: "house-of-prayer",
      title: "House of Prayer",
      day: "Every Monday",
      time: "8:00 PM",
      location: "Sarbah Field / Athletic Oval, Legon Campus",
      shortLocation: "Sarbah Field / Athletic Oval",
      description: "Our weekly campus prayer altar under the open skies—bringing students together to intercede for our campus, academic breakthroughs, spiritual revival, and personal empowerment.",
      badge: "Prayer",
      isMain: false
    },
    {
      id: "midweek",
      title: "Midweek",
      day: "Every Thursday",
      time: "8:00 PM – 9:30 PM",
      location: "SRC Union Building / Jean Nelson TV Room, Legon Campus",
      shortLocation: "SRC Union Building / Jean Nelson TV Room",
      description: "Our weekly campus discipleship meeting—diving deep into the Word of God, practical Christian student living, interactive discussions, and spiritual grounding for university life.",
      badge: "Discipleship",
      isMain: false
    },
    {
      id: "sunday-service",
      title: "Sunday Worship Gathering",
      day: "Every Sunday",
      time: "10:30 AM",
      location: "Sarbah Chapel, Mensah Sarbah Hall, Legon Campus",
      shortLocation: "Sarbah Chapel",
      description: "Our weekly campus gathering filled with vibrant praise and worship, fellowship, prayer, and life-transforming biblical teaching tailored for university students.",
      badge: "Main Service",
      isMain: true
    }
  ],

  contact: {
    venue: "Sarbah Chapel, Mensah Sarbah Hall, University of Ghana, Legon Campus",
    postalAddress: "P.O. Box LG [Church Box], Legon, Accra, Ghana", // TODO: replace [Church Box] with real box number
    email: "info@epsulegon.org",
    backupEmail: "epsu.legon@gmail.com",
    phone: "+233 (0) [Phone Number]",        // TODO: replace with real EPSU Legon phone number
    secondaryPhone: "+233 (0) 24 000 0000",  // TODO: replace with real secondary number
    socialHandle: "@epsulegonofficial",
    socialLinks: {
      instagram: "https://instagram.com/epsulegonofficial",
      youtube: "https://youtube.com/@epsulegonofficial",
      twitter: "https://twitter.com/epsulegonofficial",
      tiktok: "https://tiktok.com/@epsulegonofficial",
      whatsapp: "https://wa.me/233000000000" // TODO: replace with the real EPSU Legon WhatsApp group invite link (e.g. https://chat.whatsapp.com/XXXX)
    }
  }
};

export const leadership = {
  patron: {
    role: "Patron & Spiritual Advisor",
    name: "Rev. Dr. Mrs. Bridget Ben-Naimah",
    qualification: "Chaplain – E.P. Church Legon",
    image: "/images/patron-portrait.jpg",
    fullImage: "/images/patron-full.jpg",
    bio: "Rev. Dr. Mrs. Bridget Ben-Naimah serves as the Chaplain of the Evangelical Presbyterian Church, Legon and Patron of EPSU Legon. Providing spiritual oversight, pastoral mentorship, and motherly wisdom, she is passionately committed to nurturing university students into grounded Christian disciples, servant leaders, and beacons of God's peace on Legon campus and in the marketplace.",
    quote: "University is not merely a training ground for academic degrees; it is a sacred crucible where Christian character, lifelong purpose, and spiritual conviction are formed. At EPSU Legon, we guide young hearts to be unshakeable in Christ and peaceful ambassadors everywhere they go."
  },
  executiveGroupPhoto: "/images/epsu-executives-group.jpg",
  executives: [
    {
      role: "President",
      name: "Winfred Yao Akrong",
      programme: "Level 400 • Business Administration / UGBS",
      image: "/images/president-portrait.jpg",
      bio: "Leads the executive committee and sets the spiritual vision for the union, coordinating all campus activities and fostering unity across student halls.",
      quote: "Our goal is simple: that every student who steps onto this campus experiences the tangible love and peace of Jesus Christ."
    },
    {
      role: "Vice President",
      name: "Jennifer Semebia Adde",
      programme: "Level 400 • Biochemistry",
      image: "/images/vice-president.jpg",
      bio: "Assists the President in administrative execution, oversees committee chairs, and spearheads special campus initiatives and student welfare.",
      quote: "EPSU is a family away from home where your faith is strengthened and your leadership gifts are ignited."
    },
    {
      role: "General Secretary",
      name: "Abudey Kwasi Ernest",
      programme: "Level 200 • BSc. Biochemistry, Cell and Molecular Biology",
      image: "/images/secretary-portrait.jpg",
      bio: "Manages official union records, campus communications, weekly announcements, and executive administrative workflow.",
      quote: "Order and excellence reflect God's character in student ministry."
    },
    {
      role: "Financial Secretary",
      name: "Edna Xorlar",
      programme: "Level 400 • BA Finance and Economics",
      image: null,
      bio: "Maintains transparent financial accounts and manages budgeting for all union programmes with utmost Christian integrity.",
      quote: "Stewardship and integrity are foundational to everything we do."
    },
    {
      role: "Prayer Secretary",
      name: "Belinda Mawumenyo Agbeka",
      programme: "Level 200 • BSc. Administration",
      image: null,
      bio: "Coordinates all intercessory meetings, morning devotions, exam prayer chains, and the monthly all-night prayer clinics.",
      quote: "When students pray, campus atmospheres shift and academic anxieties turn into testimonies."
    },
    {
      role: "Organizing Secretary",
      name: "Daniella Kalevor",
      programme: "Level 200 • BSc. Computer Science",
      image: null,
      bio: "Directs venue logistics, sound setup, event coordination, and ensures every campus gathering runs seamlessly.",
      quote: "Behind every smooth service is dedicated preparation honoring the Lord."
    },
    {
      role: "Welfare Secretary",
      name: "Jessica Sogah",
      programme: "Level 400 • BA Psychology & Theatre Arts",
      image: null,
      bio: "Oversees student welfare, hall visitations, sickness support, and care packages during midterm and final exams.",
      quote: "Showing Christ's love practically is the heartbeat of Christian fellowship."
    }
  ]
};

export const values = [
  {
    title: "Christ-Centeredness",
    description: "Jesus Christ is the center of our worship, our preaching, our academic pursuits, and our daily campus lifestyle.",
    icon: "HeartHandshake"
  },
  {
    title: "Biblical Truth",
    description: "We are committed to the uncompromised Word of God as our ultimate authority for doctrine, morality, and spiritual growth.",
    icon: "BookOpen"
  },
  {
    title: "Authentic Fellowship",
    description: "We foster a genuine brotherhood and sisterhood where university students are welcomed, supported, and never walk alone.",
    icon: "Users"
  },
  {
    title: "Peaceful Unity",
    description: "Living out our motto 'One in Christ, At peace with all,' we embody reconciliation, humility, and peaceful coexistence on campus.",
    icon: "ShieldCheck"
  },
  {
    title: "Student Leadership & Service",
    description: "Equipping young people with godly character, servant hearts, and practical skills to impact the campus and future marketplace.",
    icon: "Compass"
  },
  {
    title: "Academic & Moral Integrity",
    description: "Encouraging diligent scholarship, academic honesty, and moral uprightness that bring glory to God across all university halls.",
    icon: "Award"
  }
];

export const ministries = [
  {
    id: "evangelism",
    name: "Evangelism & Outreach",
    shortDesc: "Sharing the Gospel of Jesus Christ with clarity and compassion across all Legon halls and lecture theatres.",
    icon: "Flame",
    leader: "[Evangelism Head]",
    activities: [
      "Hall-to-hall evangelism in traditional and diaspora hostels",
      "Campus open-air gospel blitzes and tract distribution",
      "Personal evangelism and apologetics workshops",
      "Follow-up and initial discipleship for new converts"
    ],
    fullDesc: "The Evangelism Ministry is the heartbeat of EPSU Legon's mission to reach every student with the transformative good news of Jesus Christ. Through creative, gentle, and culturally relevant campus outreach, our team meets students right where they are."
  },
  {
    id: "choir",
    name: "Choir & Praise Ministry",
    subtitle: "The Voices of EPSU",
    shortDesc: "Leading the campus congregation into deep, heartfelt praise, contemporary worship, and rich choral harmonies.",
    icon: "Mic2",
    leader: "[Choir Director]",
    activities: [
      "Vibrant praise and contemporary worship leadership",
      "Traditional choral music and classical hymns in rich harmony",
      "Vocal training and musical excellence workshops",
      "Special music ministrations during campus summits"
    ],
    fullDesc: "Voices of EPSU is a vibrant family of passionate singers and musicians dedicated to exalting God through excellence in worship. From contemporary Ghanaian gospel to classical choral arrangements, the choir sets an atmosphere of reverent and joyful worship."
  },
  {
    id: "media",
    name: "Media & Publicity",
    shortDesc: "Capturing, creating, and broadcasting the visual and audio story of EPSU Legon to the university and beyond.",
    icon: "Camera",
    leader: "[Media Director]",
    activities: [
      "Photography and videography of church services and gatherings",
      "Social media content creation and campus campaign design",
      "Audio engineering, live streaming, and sound management",
      "Digital bulletin and graphic design for announcements"
    ],
    fullDesc: "Media & Publicity leverages contemporary digital tools, sharp photography, clean graphic design, and audio-visual excellence to project the Gospel and keep students connected both on campus and online."
  },
  {
    id: "prayer",
    name: "Prayer & Intercession",
    shortDesc: "Standing in the gap for the spiritual atmosphere of the university, students' academic success, and revival.",
    icon: "Cross",
    leader: "[Prayer Coordinator]",
    activities: [
      "Leading House of Prayer gatherings at Sarbah Field / Athletic Oval",
      "Campus prayer walks across Legon halls and lecture halls",
      "Exam prayer vigils and academic spiritual support",
      "Intercessory prayer chains for students' personal requests"
    ],
    fullDesc: "The Prayer Ministry forms the spiritual engine of EPSU Legon. Committed intercessors lead House of Prayer on Sarbah Field / Athletic Oval and meet faithfully to uphold the campus leadership, students facing academic pressures, and the spiritual wellness of our members."
  },
  {
    id: "bible-study",
    name: "Bible Study & Discipleship",
    shortDesc: "Nurturing students in deep Scripture engagement, foundational doctrines, and practical Christian living.",
    icon: "BookOpenCheck",
    leader: "[Bible Study Coordinator]",
    activities: [
      "Organizing Midweek gatherings at SRC Union Building / Jean Nelson TV Room",
      "Facilitating hall-based cell group discussions across campus",
      "Discipleship mentoring for new believers and Level 100s",
      "Thematic workshops on apologetics, dating, and campus ethics"
    ],
    fullDesc: "Through interactive, conversational, and deeply biblical teaching, this ministry leads our Midweek gatherings at the SRC Union Building / Jean Nelson TV Room, helping university students build an unshakeable worldview rooted in God's Word."
  },
  {
    id: "welfare",
    name: "Welfare & Hospitality",
    shortDesc: "Demonstrating the practical love of Christ through student care, visitation, and mutual encouragement.",
    icon: "HeartHandshake",
    leader: "[Welfare Head]",
    activities: [
      "Visiting members in their halls and hostels",
      "Distribution of exam survival packages (pens, snacks, scriptures)",
      "Catering and refreshing members during fellowships",
      "Providing quiet financial or material assistance for students in need"
    ],
    fullDesc: "Welfare ensures that no student feels forgotten or uncared for at Legon. Whether someone is unwell in the infirmary, overwhelmed by midsems, or navigating hostel challenges, this ministry extends Christ's compassionate hands."
  },
  {
    id: "ushering",
    name: "Ushering & Protocol",
    shortDesc: "Welcoming students with warmth, guiding auditorium flow, and cultivating a serene, orderly worship experience.",
    icon: "UserCheck",
    leader: "[Ushering Coordinator]",
    activities: [
      "Warmly greeting students and guests at the entrance",
      "Distributing service orders and song sheets",
      "Auditorium seating arrangement and offering coordination",
      "First-timer reception and gentle integration into fellowship"
    ],
    fullDesc: "First impressions matter in campus ministry. The Ushering and Protocol team greets every person entering EPSU with authentic Ghanaian warmth and ensures that our worship space remains orderly, welcoming, and serene."
  }
];

export const events = [
  {
    id: "house-of-prayer-mon",
    title: "House of Prayer",
    category: "Prayer",
    date: "Every Monday",
    time: "8:00 PM",
    location: "Sarbah Field / Athletic Oval, Legon",
    speaker: "Prayer & Intercession Team",
    shortDesc: "Under the open night skies, join fellow university students for an intense, faith-filled hour of campus intercession, academic breakthrough prayers, and spiritual empowerment.",
    highlight: "Campus Prayer Altar"
  },
  {
    id: "midweek-thu",
    title: "Midweek",
    category: "Discipleship",
    date: "Every Thursday",
    time: "8:00 PM – 9:30 PM",
    location: "SRC Union Building / Jean Nelson TV Room, Legon",
    speaker: "Bible Study & Discipleship Ministry",
    shortDesc: "Our campus discipleship night: interactive Scripture study, practical answers to campus life challenges, and spiritual grounding to finish the academic week strong.",
    highlight: "Interactive Word & Discussion"
  },
  {
    id: "sunday-worship-gathering",
    title: "Sunday Worship Gathering",
    category: "Regular Services",
    date: "Every Sunday",
    time: "10:30 AM",
    location: "Sarbah Chapel, Mensah Sarbah Hall, Legon",
    speaker: "Rev. Dr. Mrs. Bridget Ben-Naimah & Student Preachers",
    shortDesc: "Join hundreds of university students for an uplifting morning of vibrant campus worship, celebratory fellowship, communion, and life-changing biblical preaching.",
    highlight: "Celebration & Divine Encounter"
  },
  {
    id: "freshers-welcome-chill",
    title: "Freshers' Welcome & Campus Fellowship Night",
    category: "Special Programmes",
    date: "Communicated on the WhatsApp page",
    time: "Communicated on the WhatsApp page",
    location: "Communicated on the WhatsApp page",
    speaker: "EPSU Executive Committee & Alumni Mentors",
    shortDesc: "A special welcome night tailored for incoming Level 100 students with acoustic praise, free refreshments, campus survival tips, and hall mentors. Specific date and venue will be communicated on the WhatsApp page.",
    highlight: "Communicated on WhatsApp",
    isWhatsAppNotice: true
  },
  {
    id: "campus-outreach-blitz",
    title: "University Hall Evangelism Blitz",
    category: "Special Programmes",
    date: "Communicated on the WhatsApp page",
    time: "Communicated on the WhatsApp page",
    location: "Communicated on the WhatsApp page",
    speaker: "Evangelism & Outreach Ministry",
    shortDesc: "Reaching students across traditional halls and diaspora hostels with Christian love and tracts. Full schedule and convergence points will be communicated on the WhatsApp page.",
    highlight: "Communicated on WhatsApp",
    isWhatsAppNotice: true
  },
  {
    id: "campus-all-night",
    title: "Campus All-Night Prayer Vigil",
    category: "Special Programmes",
    date: "Communicated on the WhatsApp page",
    time: "Communicated on the WhatsApp page",
    location: "Communicated on the WhatsApp page",
    speaker: "Guest Minister & Prayer Team",
    shortDesc: "A semester power night of concentrated intercession, worship warfare, and exam breakout prayers. Date and auditorium venue will be communicated on the WhatsApp page.",
    highlight: "Communicated on WhatsApp",
    isWhatsAppNotice: true
  }
];

export const sermons = [
  {
    id: "sermon-1",
    title: "Alumni Homecoming Service",
    series: "Homecoming",
    speaker: "Rev. Dr. Mrs. Bridget Ben-Naimah",
    role: "Chaplain – E.P. Church Legon & Patron",
    date: "August 23, 2026",
    scripture: "Colossians 2:6-7",
    duration: "42 mins",
    image: "/images/patron-full.jpg",
    featured: true,
    audioUrl: "",
    videoUrl: "https://www.youtube.com/live/hrVuMjZ8k5Y?si=bOtSU5n8gxL8t2z1",
    description: "A special service welcoming back EPSU Legon alumni — a reunion of faith, fellowship, and shared memories on Legon campus. Former members return to worship, reconnect, and inspire the current student body with their testimonies of God's faithfulness beyond the campus gates.",
    keyPoints: [
      "The lasting impact of campus fellowship on life after university",
      "Staying rooted in Christ through every season and career",
      "The bond of Christian brotherhood and sisterhood that never fades",
      "Pouring back into the next generation of EPSU students"
    ]
  },
  {
    id: "sermon-2",
    title: "Celebrating God's Faithfulness Through the Years",
    series: "His Faithfulness Endures",
    speaker: "Rev. Dr. Mrs. Bridget Ben-Naimah",
    role: "Chaplain – E.P. Church Legon & Patron",
    date: "August 16, 2026",
    scripture: "Lamentations 3:22-23",
    duration: "38 mins",
    image: "/images/welcome-fellowship.jpg",
    featured: false,
    audioUrl: "",
    videoUrl: "https://www.youtube.com/live/PuXT3sfR0AE?si=LIsc70JL1UQY3fNM",
    description: "A celebratory service reflecting on the unbroken faithfulness of God over EPSU Legon's years of campus ministry. From the first gathering to today, God has been constant — and this service is a jubilant testimony of His provision, protection, and presence through every generation of students.",
    keyPoints: [
      "Remembering the milestones and mercies of God over the years",
      "How God's faithfulness sustains a campus ministry through changing seasons",
      "Building on the foundation laid by those who came before us",
      "Committing the next season of EPSU Legon into God's faithful hands"
    ]
  }
];

export const galleryItems = [
  {
    id: "gal-1",
    title: "Sunday Morning Worship",
    category: "Worship",
    image: "/images/hero-worship.jpg",
    caption: "Students with hands lifted in heartfelt reverence and gratitude during our Sunday Divine Service."
  },
  {
    id: "gal-3",
    title: "Voices of EPSU in Praise",
    category: "Worship",
    image: "/images/voices-of-epsu-praise.jpg",
    caption: "The Voices of EPSU choir leading the campus congregation in passionate, spirit-filled choral praise and worship in Sarbah Chapel."
  },
  {
    id: "gal-exec-group",
    title: "EPSU Legon Executive Committee & Cell Reps",
    category: "Campus Life",
    image: "/images/epsu-executives-group.jpg",
    caption: "The official EPSU Legon Student Executive Committee and Hall Cell Representatives in their official stoles on the Legon campus steps."
  },
  {
    id: "gal-induction-patron",
    title: "Executive Induction & Handing-Over Ceremony",
    category: "Events",
    image: "/images/epsu-induction-patron.jpg",
    caption: "Patron Rev. Dr. Mrs. Bridget Ben-Naimah with newly inducted EPSU Legon Student Executives during the official Handing-Over Ceremony in Sarbah Chapel."
  },
  {
    id: "gal-presidential-address",
    title: "Presidential Address at Sarbah Chapel Altar",
    category: "Events",
    image: "/images/epsu-presidential-address.jpg",
    caption: "EPSU Legon President delivering the inaugural charge and vision to the student congregation from the One in Christ lectern."
  },
  {
    id: "gal-choir-outdoors",
    title: "Voices of EPSU Choristers – Campus Fellowship",
    category: "Fellowship",
    image: "/images/voices-of-epsu-outdoors.jpg",
    caption: "Voices of EPSU choir members adorned in royal wine and kente robes gathered in joy on the University of Ghana campus."
  },
  {
    id: "gal-campus-steps",
    title: "EPSU Legon Student Family Gathering",
    category: "Campus Life",
    image: "/images/epsu-campus-steps.jpg",
    caption: "The vibrant family of Evangelical Presbyterian students gathered on the campus steps after a blessed fellowship at the University of Ghana."
  },
  {
    id: "gal-sunday-chapel",
    title: "One in Christ: Sunday Fellowship at Sarbah Chapel",
    category: "Fellowship",
    image: "/images/gallery-sunday-fellowship.jpg",
    caption: "EPSU Legon students and worshippers gathered in joyous fellowship before the E.P. Church 'One in Christ' chapel altar."
  },
  {
    id: "gal-patron-preach",
    title: "Pastoral Wisdom & Guidance",
    category: "Worship",
    image: "/images/patron-full.jpg",
    caption: "Rev. Dr. Mrs. Bridget Ben-Naimah (Chaplain – E.P. Church Legon & Patron) ministering with joy and power to the student congregation."
  },
  {
    id: "gal-choir-chapel-wide",
    title: "Voices of EPSU – Sarbah Chapel Choral Ministry",
    category: "Worship",
    image: "/images/voices-of-epsu-chapel.jpg",
    caption: "The choir lifting voices in choral harmony with the student congregation joining in worship at Sarbah Chapel."
  },
  {
    id: "gal-2",
    title: "Balme Lawns Fellowship",
    category: "Fellowship",
    image: "/images/welcome-fellowship.jpg",
    caption: "Relaxed fellowship and Bible study between lectures on the sunny campus lawns of Legon."
  },
  {
    id: "gal-4",
    title: "Midweek Hall Bible Study",
    category: "Campus Life",
    image: "/images/bible-study.jpg",
    caption: "Small group discipleship cell diving into the Scriptures around study tables."
  },
  {
    id: "gal-5",
    title: "Campus Intercessory Prayer",
    category: "Prayer",
    image: "/images/campus-prayer.jpg",
    caption: "Young believers joining hands in fervent prayer for revival and student peace."
  },
  {
    id: "gal-6",
    title: "Campus Walks & Christian Brotherhood",
    category: "Campus Life",
    image: "/images/campus-life.jpg",
    caption: "Students walking together along Legon's iconic university avenues after fellowship."
  },
  {
    id: "gal-7",
    title: "The Word Proclaimed",
    category: "Events",
    image: "/images/latest-sermon.jpg",
    caption: "Sound biblical preaching challenging student intellects and transforming hearts."
  }
];

export const hallsOfResidence = [
  "Commonwealth Hall (Vandals)",
  "Legon Hall",
  "Akuafo Hall",
  "Mensah Sarbah Hall",
  "Volta Hall",
  "Jean Nelson Aka Hall",
  "Alex Kwapong Hall",
  "Hilla Limann Hall",
  "Elizabeth Frances Sey Hall",
  "Jubilee Hall",
  "International Students Hostel (ISH)",
  "Pentagon Hostels (Blocks A, B, C)",
  "TF Hostel (Bani / Evandy / TF)",
  "Off-Campus (Haatso / Atomic / West Legon)",
  "Off-Campus (Madina / Adenta / Okponglo)"
];

export const faqs = [
  {
    question: "Where exactly does EPSU Legon meet on Sundays?",
    answer: "We gather every Sunday at Sarbah Chapel (located inside Mensah Sarbah Hall on the University of Ghana, Legon Campus) at 10:30 AM. It is centrally located and easily accessible from all traditional halls, diaspora hostels, and Pentagon."
  },
  {
    question: "Do I have to be from an E.P. Church background to attend?",
    answer: "Not at all! While our historical roots are in the Evangelical Presbyterian Church, Ghana, EPSU Legon is warmly open to all university students regardless of denominational background. Our motto is 'One in Christ'—if you love Jesus or are seeking Him, you belong here."
  },
  {
    question: "What language are the services conducted in?",
    answer: "Our main campus services and Bible studies are conducted primarily in English, with occasional celebratory songs and hymns in English, Ewe, Twi, and Ga, reflecting Ghana's beautiful cultural diversity."
  },
  {
    question: "How can a fresher get connected to a Bible study cell in their hall?",
    answer: "Simply click the 'Join Us / Get Connected' button on this website, select your hall of residence, and our Hall Fellowship lead will reach out to you within 24 hours. You can also talk to any usher after Sunday service."
  },
  {
    question: "How do I join a ministry like the Choir, Media, or Ushering?",
    answer: "Head over to the Ministries page and click 'Join Ministry' on the department that aligns with your gifts. Our ministry heads hold regular auditions and orientation sessions at the start of each semester."
  }
];
