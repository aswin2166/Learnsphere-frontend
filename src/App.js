import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CourseEdit from "./pages/CourseEdit";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import CourseCreate from "./pages/CourseCreate";
import LessonViewer from "./pages/LessonViewer";
import LessonCreate from "./pages/LessonCreate";
import Home from "./pages/Home";
import Course from "./pages/Course";
import CreateQuiz from "./pages/CreateQuiz";
import QuizPage from "./pages/QuizPage";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home />} />

<Route path="/coursecreate" element={<CourseCreate />} />

<Route path="/login" element={<Login />} />

<Route path="/register" element={<Register />} />

<Route path="/course/:id/edit" element={<CourseEdit />} />

<Route path="/admin/dashboard" element={<AdminDashboard />} />

<Route path="/instructor/dashboard" element={<InstructorDashboard />} />

<Route path="/student/dashboard" element={<StudentDashboard />} />

<Route path="/course/:id" element={<Course />} />

<Route path="/lesson/:id" element={<LessonViewer />} />

<Route path="/course/lesson/:id/create" element={<LessonCreate />} />

<Route path="/create/:id/quiz" element={<CreateQuiz />} />

<Route path="/quizzes/:courseId" element={<QuizPage />} />


</Routes>

</BrowserRouter>

)

}

export default App;