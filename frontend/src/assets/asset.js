// =======================
// 🏫 CLASSES
// =======================
export const CLASSES = [
  {
    id: "c1",
    name: "Grade 1",
    sections: ["A", "B"],
    capacity: 30,
    teacherId: "t1",
  },
  {
    id: "c2",
    name: "Grade 2",
    sections: ["A"],
    capacity: 25,
    teacherId: "t2",
  },
  {
    id: "c3",
    name: "Grade 3",
    sections: ["A", "B"],
    capacity: 30,
    teacherId: "t1",
  },
];

// =======================
// 📚 SUBJECTS
// =======================
export const SUBJECTS = [
  { id: "sub1", name: "Math" },
  { id: "sub2", name: "Science" },
  { id: "sub3", name: "English" },
];

// =======================
// 👩‍🏫 TEACHERS
// =======================
export const TEACHERS = [
  {
    id: "t1",
    firstName: "Sara",
    lastName: "Mohamed",
    email: "sara@test.com",
    subjectIds: ["sub1"],
    phone: "0101234567",
    salary: 8000,
    hireDate: "2024-01-01",
    classIds: ["c1", "c3"],
    status: "ACTIVE",
  },
  {
    id: "t2",
    firstName: "Omar",
    lastName: "Khaled",
    email: "omar@test.com",
    subjectIds: ["sub2"],
    phone: "0109876543",
    salary: 7500,
    hireDate: "2023-09-01",
    classIds: ["c2"],
    status: "ACTIVE",
  },
];

// =======================
// 👨‍👩‍👧 PARENTS
// =======================
export const PARENTS = [
  {
    id: "p1",
    name: "Ali Ahmed",
    phone: "0100000001",
  },
  {
    id: "p2",
    name: "Hassan Mahmoud",
    phone: "0100000002",
  },
];

// =======================
// 👩‍🎓 STUDENTS
// =======================
export const STUDENTS = [
  {
    id: "s1",
    firstName: "Ahmed",
    lastName: "Ali",
    age: 9,
    gender: "MALE",
    classId: "c3",
    section: "A",
    parentId: "p1",
    address: "Minya",
    status: "ACTIVE",
  },
  {
    id: "s2",
    firstName: "Mona",
    lastName: "Hassan",
    age: 10,
    gender: "FEMALE",
    classId: "c1",
    section: "B",
    parentId: "p2",
    address: "Cairo",
    status: "ACTIVE",
  },
];

// =======================
// 📅 ATTENDANCE
// =======================
export const ATTENDANCE = [
  {
    id: "a1",
    studentId: "s1",
    classId: "c3",
    date: "2026-04-13",
    status: "PRESENT",
    markedBy: "t1",
  },
  {
    id: "a2",
    studentId: "s2",
    classId: "c1",
    date: "2026-04-13",
    status: "ABSENT",
    markedBy: "t1",
  },
];

// =======================
// 📊 GRADES
// =======================
export const GRADES = [
  {
    id: "g1",
    studentId: "s1",
    subjectId: "sub1",
    examType: "QUIZ",
    date: "2026-04-13",
    score: 18,
    total: 20,
    teacherId: "t1",
  },
  {
    id: "g2",
    studentId: "s2",
    subjectId: "sub2",
    examType: "MID",
    date: "2026-04-14",
    score: 15,
    total: 20,
    teacherId: "t2",
  },
];

// =======================
// 💰 FEES
// =======================
export const FEES = [
  {
    id: "f1",
    studentId: "s1",
    total: 5000,
    paid: 3000,
    remaining: 2000,
    dueDate: "2026-06-01",
    status: "PARTIAL",
  },
];

// =======================
// 📆 SCHEDULE
// =======================
export const SCHEDULE = [
  {
    id: "sch1",
    classId: "c3",
    subjectId: "sub1",
    teacherId: "t1",
    day: "Sunday",
    time: "10:00 AM",
  },
];

// =======================
// 📝 LEAVES
// =======================
export const LEAVES = [
  {
    id: "l1",
    userId: "s1",
    userType: "STUDENT",
    type: "SICK",
    startDate: "2026-04-10",
    endDate: "2026-04-12",
    status: "APPROVED",
  },
];

// =======================
// 🔔 NOTIFICATIONS
// =======================
export const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Exam Tomorrow",
    message: "Math exam for Grade 3",
    type: "EXAM",
    target: "CLASS",
    classId: "c3",
    date: "2026-04-14",
  },
];

// =======================
// 📊 DASHBOARD
// =======================
export const DASHBOARD = {
  totalStudents: 2,
  totalTeachers: 2,
  totalClasses: 3,
  todayAttendance: 1,
  pendingFees: 1,
};

// =======================
// 📜 ACTIVITY LOGS (🔥 مهم)
// =======================
export const ACTIVITY_LOGS = [
  {
    id: "log1",
    action: "ADD_GRADE",
    userId: "t1",
    targetId: "s1",
    message: "Added grade for Ahmed",
    date: "2026-04-13",
  },
];

export const dummyProfileData = {
  firstName: "Sara",
  lastName: "Mohamed",
  email: "sara@test.com",
  phone: "0101234567",
  role: "ADMIN",
};
