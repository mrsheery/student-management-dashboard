const localDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const dateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateKey(date);
};

export const seedCourses = [
  { id: "CRS-101", name: "Product Design", instructor: "Mahnoor Baloch", instructorEmail: "mahnoor.baloch@gmail.com", duration: "12 weeks", color: "violet" },
  { id: "CRS-102", name: "Web Development", instructor: "Usman Farooq", instructorEmail: "usman.farooq@gmail.com", duration: "16 weeks", color: "blue" },
  { id: "CRS-103", name: "Data Analytics", instructor: "Dr. Sana Qureshi", instructorEmail: "sana.qureshi@gmail.com", duration: "10 weeks", color: "amber" },
  { id: "CRS-104", name: "Digital Marketing", instructor: "Areeba Khalid", instructorEmail: "areeba.khalid@gmail.com", duration: "8 weeks", color: "rose" },
];

export const seedStudents = [
  { id: "STU-2401", name: "Ayesha Khan", email: "ayesha.khan@gmail.com", phone: "+92 300 4176289", city: "Lahore", guardianName: "Naveed Khan", guardianPhone: "+92 321 6284190", courseId: "CRS-101", enrolledAt: dateOffset(-2), status: "Active", feeStatus: "Paid", feeAmount: 16000, avatarColor: "coral" },
  { id: "STU-2402", name: "Muhammad Zain Ali", email: "zain.ali@gmail.com", phone: "+92 333 6821497", city: "Karachi", guardianName: "Farah Ali", guardianPhone: "+92 300 5942718", courseId: "CRS-102", enrolledAt: dateOffset(-5), status: "Active", feeStatus: "Pending", feeAmount: 18500, avatarColor: "blue" },
  { id: "STU-2403", name: "Fatima Noor", email: "fatima.noor@gmail.com", phone: "+92 312 7593814", city: "Islamabad", guardianName: "Tariq Noor", guardianPhone: "+92 333 4716290", courseId: "CRS-103", enrolledAt: dateOffset(-8), status: "Active", feeStatus: "Paid", feeAmount: 15000, avatarColor: "purple" },
  { id: "STU-2404", name: "Hamza Malik", email: "hamza.malik@gmail.com", phone: "+92 321 8462753", city: "Faisalabad", guardianName: "Sadia Malik", guardianPhone: "+92 301 9351748", courseId: "CRS-102", enrolledAt: dateOffset(-13), status: "Active", feeStatus: "Pending", feeAmount: 18500, avatarColor: "green" },
  { id: "STU-2405", name: "Maryam Siddiqui", email: "maryam.siddiqui@gmail.com", phone: "+92 334 1958273", city: "Hyderabad", guardianName: "Imran Siddiqui", guardianPhone: "+92 312 4875920", courseId: "CRS-104", enrolledAt: dateOffset(-18), status: "Inactive", feeStatus: "Paid", feeAmount: 12000, avatarColor: "pink" },
  { id: "STU-2406", name: "Bilal Ahmed", email: "bilal.ahmed@gmail.com", phone: "+92 310 6284917", city: "Peshawar", guardianName: "Shazia Ahmed", guardianPhone: "+92 321 5948372", courseId: "CRS-101", enrolledAt: dateOffset(-22), status: "Active", feeStatus: "Paid", feeAmount: 16000, avatarColor: "amber" },
  { id: "STU-2407", name: "Hira Qureshi", email: "hira.qureshi@gmail.com", phone: "+92 322 7591846", city: "Multan", guardianName: "Kamran Qureshi", guardianPhone: "+92 333 8462195", courseId: "CRS-103", enrolledAt: dateOffset(-29), status: "Active", feeStatus: "Pending", feeAmount: 15000, avatarColor: "teal" },
  { id: "STU-2408", name: "Saad Hussain", email: "saad.hussain@gmail.com", phone: "+92 315 4927618", city: "Quetta", guardianName: "Nadia Hussain", guardianPhone: "+92 300 7162854", courseId: "CRS-104", enrolledAt: dateOffset(-35), status: "Active", feeStatus: "Paid", feeAmount: 12000, avatarColor: "indigo" },
];

export const seedAttendance = seedStudents.reduce((records, student, studentIndex) => {
  for (let day = 0; day < 7; day += 1) {
    const date = dateOffset(day - 6);
    const absent = day === 6 ? studentIndex === 4 : (studentIndex + day * 3) % 11 === 0;
    records[`${date}:${student.id}`] = absent ? "Absent" : "Present";
  }
  return records;
}, {});

export const seedSettings = {
  name: "Ayesha Siddiqui",
  email: "ayesha.siddiqui@gmail.com",
  institution: "Mehr Institute of Technology",
  notifications: true,
  weeklyReport: false,
};

const legacyStudents = {
  "STU-2401": { name: "Sofia Ramirez", email: "sofia.ramirez@email.com", phone: "+1 (415) 555-0142", avatarColor: "coral" },
  "STU-2402": { name: "Ethan Brooks", email: "ethan.brooks@email.com", phone: "+1 (415) 555-0188", avatarColor: "blue" },
  "STU-2403": { name: "Amara Okafor", email: "amara.okafor@email.com", phone: "+1 (415) 555-0127", avatarColor: "purple" },
  "STU-2404": { name: "Lucas Chen", email: "lucas.chen@email.com", phone: "+1 (415) 555-0161", avatarColor: "green" },
  "STU-2405": { name: "Isabella Morgan", email: "isabella.morgan@email.com", phone: "+1 (415) 555-0194", avatarColor: "pink" },
  "STU-2406": { name: "Noah Williams", email: "noah.williams@email.com", phone: "+1 (415) 555-0173", avatarColor: "amber" },
  "STU-2407": { name: "Mia Thompson", email: "mia.thompson@email.com", phone: "+1 (415) 555-0136", avatarColor: "teal" },
  "STU-2408": { name: "Aiden Patel", email: "aiden.patel@email.com", phone: "+1 (415) 555-0155", avatarColor: "indigo" },
};

const legacyInstructors = {
  "CRS-101": "Olivia Chen",
  "CRS-102": "Marcus Lee",
  "CRS-103": "Priya Patel",
  "CRS-104": "Noah Williams",
};

const previousDemoPhones = {
  "STU-2401": "+92 300 1234567",
  "STU-2402": "+92 301 2345678",
  "STU-2403": "+92 302 3456789",
  "STU-2404": "+92 303 4567890",
  "STU-2405": "+92 304 5678901",
  "STU-2406": "+92 305 6789012",
  "STU-2407": "+92 306 7890123",
  "STU-2408": "+92 307 8901234",
};

export function migrateStudents(students) {
  if (!Array.isArray(students)) return students;
  return students.map((student) => {
    const seed = seedStudents.find((item) => item.id === student.id);
    if (!seed) return student;
    const legacy = legacyStudents[student.id];
    return {
      ...seed,
      ...student,
      name: student.name === legacy?.name ? seed.name : student.name,
      email: student.email === legacy?.email ? seed.email : student.email,
      phone: student.phone === legacy?.phone || student.phone === previousDemoPhones[student.id] ? seed.phone : student.phone,
      avatarColor: student.avatarColor === legacy?.avatarColor ? seed.avatarColor : student.avatarColor,
      city: student.city || seed.city,
      guardianName: student.guardianName || seed.guardianName,
      guardianPhone: student.guardianPhone || seed.guardianPhone,
      feeAmount: student.feeAmount || seed.feeAmount,
    };
  });
}

export function migrateCourses(courses) {
  if (!Array.isArray(courses)) return courses;
  return courses.map((course) => {
    const seed = seedCourses.find((item) => item.id === course.id);
    if (!seed) return course;
    return {
      ...seed,
      ...course,
      instructor: course.instructor === legacyInstructors[course.id] ? seed.instructor : course.instructor,
      instructorEmail: course.instructorEmail || seed.instructorEmail,
    };
  });
}

export function migrateAttendance(attendance) {
  if (!attendance || typeof attendance !== "object" || Array.isArray(attendance)) return attendance;
  return { ...seedAttendance, ...attendance };
}

export function migrateSettings(settings) {
  if (!settings || typeof settings !== "object") return settings;
  return {
    ...seedSettings,
    ...settings,
    name: settings.name === "Alex Morgan" ? seedSettings.name : settings.name,
    email: settings.email === "alex.morgan@northstar.edu" ? seedSettings.email : settings.email,
    institution: settings.institution === "Northstar Academy" ? seedSettings.institution : settings.institution,
  };
}
