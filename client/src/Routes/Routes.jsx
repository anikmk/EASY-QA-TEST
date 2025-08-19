import { createBrowserRouter } from "react-router-dom";
import Main from "../Layouts/Main";
import Home from "../Pages/Home/Home";
import TeacherCreateQa from "../Pages/Home/Teacher/CreateQA/TeacherCreateQa";
import StudentAnswerQa from "../Pages/Home/Student/AnswerQA/StudentAnswerQa";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Main></Main>,
        children:[
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'/teachersCreateQa',
                element: <TeacherCreateQa />
            },
            {
                path: '/studentsAnswerQa',
                element: <StudentAnswerQa />
            }
        ]
    },

])