/* eslint-disable react/prop-types */

const TeacherBtn = ({ btnText }) => {

    return (
        <>
            <button className={`bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-300 text-lg font-semibold`}>

            {btnText}

            </button>
        </>
    );
};

export default TeacherBtn;
