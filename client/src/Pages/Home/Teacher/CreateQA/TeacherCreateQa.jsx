// TeacherCreateQa.jsx
import { FiPlusCircle } from "react-icons/fi";
import { TbFileImport } from "react-icons/tb";
import { useState } from "react";
import QuestionCard from "../QuestionCard/QuestionCard";


const TeacherCreateQa = () => {
  const [questionCards, setquestionCards] = useState([
    { id: Date.now(), questionText: "", optionsText:"", type: "Short Answer", required: false },
  ]);

  const addQuestion = () => {
    setquestionCards([
      ...questionCards,
      { id: Date.now(), questionText: "", optionsText:"", type: "Short Answer", required: false },
    ]);
  };

  const updateQuestion = (id, updated) => {
    console.log(id,updated)
    setquestionCards(questionCards.map((q) => (q.id === id ? updated : q)));
  };

  const deleteQuestion = (id) => {
    setquestionCards(questionCards.filter((q) => q.id !== id));
  };

  const handleSubmit = () => {
    console.log("Final questionCards:", questionCards);
  };

  return (
    <>
      <div className="bg-primary min-h-screen flex items-start justify-center py-10">
        <div className="flex gap-5 w-[80%]">
          {/* Main question area */}
          <div className="flex-1">
            {questionCards.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                onUpdate={(updated) => updateQuestion(q.id, updated)}
                onDelete={() => deleteQuestion(q.id)}
              />
            ))}
          </div>

          {/* Right floating menu */}
          <div className="bg-white p-3 rounded-xl shadow-md flex flex-col items-center gap-4 text-2xl">
            <FiPlusCircle
              className="cursor-pointer hover:text-blue-600"
              onClick={addQuestion}
            />
            <TbFileImport className="cursor-pointer hover:text-blue-600" />
          </div>
        </div>
      </div>

      <div
        onClick={handleSubmit}
        className="m-auto text-center w-[80%] p-3 rounded-md bg-neutral mb-5 cursor-pointer"
      >
        Submit
      </div>
    </>
  );
};

export default TeacherCreateQa;
