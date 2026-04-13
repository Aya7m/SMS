// 📚 CLASSES
export const CLASSES = [
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Prep 1",
  "Prep 2",
];

// 👩‍🎓 STUDENTS
export const dummyStudentsData = [
  {
    id: "s1",
    firstName: "Ahmed",
    lastName: "Ali",
    age: 9,
    class: "Grade 3",
    section: "A",
    parentPhone: "0100000001",
    attendanceRate: 92,
    status: "ACTIVE",
  },
  {
    id: "s2",
    firstName: "Mona",
    lastName: "Hassan",
    age: 10,
    class: "Grade 4",
    section: "B",
    parentPhone: "0100000002",
    attendanceRate: 88,
    status: "ACTIVE",
  },
  {
    id: "s3",
    firstName: "Youssef",
    lastName: "Mahmoud",
    age: 8,
    class: "Grade 2",
    section: "A",
    parentPhone: "0100000003",
    attendanceRate: 95,
    status: "ACTIVE",
  },
];

// 👩‍🏫 TEACHERS
export const dummyTeachersData = [
  {
    id: "t1",
    firstName: "Sara",
    lastName: "Mohamed",
    subject: "Math",
    phone: "0101234567",
    salary: 8000,
    classes: ["Grade 3", "Grade 4"],
    status: "ACTIVE",
  },
  {
    id: "t2",
    firstName: "Omar",
    lastName: "Khaled",
    subject: "Science",
    phone: "0109876543",
    salary: 7500,
    classes: ["Grade 2"],
    status: "ACTIVE",
  },
];

// 📅 ATTENDANCE
export const dummyAttendanceData = [
  {
    id: "a1",
    studentId: "s1",
    date: "2026-04-13",
    status: "PRESENT",
  },
  {
    id: "a2",
    studentId: "s2",
    date: "2026-04-13",
    status: "ABSENT",
  },
  {
    id: "a3",
    studentId: "s3",
    date: "2026-04-13",
    status: "PRESENT",
  },
];

// 📊 GRADES / EXAMS
export const dummyGradesData = [
  {
    id: "g1",
    studentId: "s1",
    subject: "Math",
    week: "Week 1",
    score: 18,
    total: 20,
    note: "Excellent",
  },
  {
    id: "g2",
    studentId: "s2",
    subject: "Science",
    week: "Week 1",
    score: 15,
    total: 20,
    note: "Good",
  },
  {
    id: "g3",
    studentId: "s3",
    subject: "English",
    week: "Week 1",
    score: 19,
    total: 20,
    note: "Very Good",
  },
];

// 💰 FEES
export const dummyFeesData = [
  {
    studentId: "s1",
    totalFees: 5000,
    paid: 3000,
    remaining: 2000,
    status: "PARTIAL",
  },
  {
    studentId: "s2",
    totalFees: 5000,
    paid: 5000,
    remaining: 0,
    status: "PAID",
  },
  {
    studentId: "s3",
    totalFees: 4500,
    paid: 2000,
    remaining: 2500,
    status: "PARTIAL",
  },
];

// 📅 LEAVES
export const dummyLeaveData = [
  {
    id: "l1",
    userId: "s1",
    userType: "STUDENT",
    type: "SICK",
    startDate: "2026-04-10",
    endDate: "2026-04-12",
    reason: "Flu",
    status: "PENDING",
  },
  {
    id: "l2",
    userId: "t1",
    userType: "TEACHER",
    type: "CASUAL",
    startDate: "2026-04-11",
    endDate: "2026-04-11",
    reason: "Personal",
    status: "APPROVED",
  },
];

// 📆 SCHEDULE / TIMETABLE
export const dummyScheduleData = [
  {
    id: "sch1",
    class: "Grade 3",
    subject: "Math",
    teacher: "Sara Mohamed",
    day: "Sunday",
    time: "10:00 AM",
  },
  {
    id: "sch2",
    class: "Grade 4",
    subject: "Science",
    teacher: "Omar Khaled",
    day: "Monday",
    time: "12:00 PM",
  },
];

// 🔔 NOTIFICATIONS
export const dummyNotifications = [
  {
    id: "n1",
    title: "Exam Tomorrow",
    message: "Math exam for Grade 3",
    date: "2026-04-14",
  },
];

// 📊 ADMIN DASHBOARD
export const dummyAdminDashboardData = {
  totalStudents: 3,
  totalTeachers: 2,
  totalClasses: 8,
  todayAttendance: 2,
  pendingFees: 2,
};

// 👩‍🏫 TEACHER DASHBOARD
export const dummyTeacherDashboardData = {
  totalClasses: 2,
  totalStudents: 3,
  todayAttendanceMarked: 3,
  pendingLeaves: 1,

  teacher: {
    firstName: "Sara",
    lastName: "Mohamed",
    subject: "Math",
  },

  upcomingClasses: [
    {
      id: "c1",
      className: "Grade 3",
      time: "10:00 AM",
    },
    {
      id: "c2",
      className: "Grade 4",
      time: "12:00 PM",
    },
  ],
};

// 👤 PROFILE
export const dummyProfileData = {
  id: "u1",
  firstName: "Aya",
  lastName: "Mohamed",
  email: "aya@example.com",
  phone: "0100000000",
  role: "ADMIN",
};