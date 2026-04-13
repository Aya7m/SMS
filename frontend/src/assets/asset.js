// 📚 Classes / Grades
export const CLASSES = [
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Prep 1",
  "Prep 2",
  "Secondary 1",
  "Secondary 2",
];

// 👩‍🎓 Students Dummy Data
export const dummyStudentsData = [
  {
    id: "s1",
    firstName: "Ahmed",
    lastName: "Ali",
    age: 9,
    class: "Grade 3",
    section: "A",
    parentPhone: "0100000000",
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
    parentPhone: "0111111111",
    attendanceRate: 88,
    status: "ACTIVE",
  },
];

// 👩‍🏫 Teachers Dummy Data
export const dummyTeachersData = [
  {
    id: "t1",
    firstName: "Sara",
    lastName: "Mohamed",
    subject: "Math",
    phone: "0101234567",
    salary: 8000,
    status: "ACTIVE",
  },
  {
    id: "t2",
    firstName: "Omar",
    lastName: "Khaled",
    subject: "Science",
    phone: "0109876543",
    salary: 7500,
    status: "ACTIVE",
  },
];

// 📅 Attendance Dummy Data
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
];

// 💰 Fees Dummy Data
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
];


export const dummyProfileData = {
  id: "u1",
  firstName: "Aya",
  lastName: "Mohamed",
  email: "ayadev@example.com",
  phone: "01012345678",
  role: "Teacher", // ADMIN | TEACHER | STUDENT

  image: null,

  // optional based on role
  teacherInfo: {
    subject: "Math",
    classes: ["Grade 3", "Grade 4"],
  },

  studentInfo: {
    class: "Grade 3",
    section: "A",
    parentPhone: "0100000000",
  },
};
// 📊 Dashboard Summary
export const dummyAdminDashboardData = {
    role:"Admin",
  totalStudents: 120,
  totalTeachers: 15,
  totalClasses: 10,
  todayAttendance: 110,
  pendingFees: 8,
};