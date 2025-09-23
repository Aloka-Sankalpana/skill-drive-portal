import Navbar from "./components/Navbar"
import { AdminLogin } from "./pages/auth/AdminLogin"
import StudentRegistration from "./pages/auth/StudentRegistration"
import StudentLogin from "./pages/auth/StudentLogin"
import TeacherRegistration from "./pages/auth/TeacherRegistration"
import TeacherLogin from "./pages/auth/TeacherLogin"
import Home from "./pages/Home"
import StudentDashboard from "./pages/student/StudentDashboard"
import StudentDashboardHome from "./components/student/StudentDashboardHome"
import ViewSchedule from "./components/student/ViewSchedule";
import ViewPaymentHistory from "./components/student/ViewPaymentHistory";
import ViewAttendance from "./components/student/ViewAttendance";
import HelpDesk from "./components/student/HelpDesk";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherDashboardHome from "./components/teacher/TeacherDashboardHome";
import TeacherSchedule from "./components/teacher/TeacherSchedule";
import ViewStudentAttendance from "./components/teacher/ViewStudentAttendance";
import ManageSessions from "./components/teacher/ManageSessions";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDashboardHome from "./components/admin/AdminDashboardHome";
import ManageTeachers from "./components/admin/ManageTeachers";
import ManageStudents from "./components/admin/ManageStudents";
import ManageBranches from "./components/admin/ManageBranches";
import ManageAdmins from "./components/admin/ManageAdmins";
import ManageClasses from "./components/admin/ManageClasses";
import ManageSchedules from "./components/admin/ManageSchedules";
import AssignStudentsToSessions from "./components/admin/AssignStudentsToSessions";
import ManageStudentAttendance from "./components/admin/ManageStudentAttendance";
import ManageStudentPayments from "./components/admin/ManageStudentPayments";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
  <>
 
   <Routes>
            <Route path="/" element={<Home />} />
            {/* Auth Routes */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/register-student" element={<StudentRegistration />} />
            <Route path="/login-student" element={<StudentLogin />} />
            <Route path="/register-teacher" element={<TeacherRegistration />} />
            <Route path="/login-teacher" element={<TeacherLogin />} />

            {/* Student Routes */}
            <Route path="/student" element={<StudentDashboard />}>
              <Route path="dashboard" element={<StudentDashboardHome />} />
              <Route path="schedule" element={<ViewSchedule />} />
              <Route path="payments" element={<ViewPaymentHistory />} />
              <Route path="attendance" element={<ViewAttendance />} />
              <Route path="help-desk" element={<HelpDesk />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherDashboard />}>
              <Route path="dashboard" element={<TeacherDashboardHome />} />
              <Route path="schedule" element={<TeacherSchedule />} />
              <Route path="attendance" element={<ViewStudentAttendance />} />
              <Route path="sessions" element={<ManageSessions />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />}>
              <Route path="dashboard" element={<AdminDashboardHome />} />
              <Route path="manage-teachers" element={<ManageTeachers />} />
              <Route path="manage-students" element={<ManageStudents />} />
              <Route path="manage-branches" element={<ManageBranches />} />
              <Route path="manage-admins" element={<ManageAdmins />} />
              <Route path="manage-classes" element={<ManageClasses />} />
              <Route path="manage-schedules" element={<ManageSchedules />} />
              <Route path="assign-students" element={<AssignStudentsToSessions />} />
              <Route path="manage-attendance" element={<ManageStudentAttendance />} />
              <Route path="manage-payments" element={<ManageStudentPayments />} />
            </Route>
     </Routes>
  </>
    
  )
}

export default App