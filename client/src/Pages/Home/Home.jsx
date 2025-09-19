import { Link } from "react-router-dom";
import TeacherBtn from "../../Componnents/Buttons/TeacherBtn";
import StudentBtn from "../../Componnents/Buttons/StudentBtn";

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center px-4">
            <div className="text-center space-y-10 max-w-xl">
                <h1 className="text-4xl md:text-5xl font-bold  from-blue-300 via-purple-1300 to-pink-300 drop-shadow-md">
                    Welcome to Easy Quiz Test
                </h1>
                <p className="text-lg text-gray-600">
                    Choose your role to continue
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <Link to="/teachersCreateQa">
                        <TeacherBtn  btnText={'🎓 Create Quiz'}/> 
                    </Link>

                    <Link to="/studentsAnswerQa">
                       <StudentBtn btnText={ "📝 Start Exam"}/>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
