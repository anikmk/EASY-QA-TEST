// QuestionCard.jsx
import { RiDeleteBinLine } from "react-icons/ri";
import { FaRegCopy } from "react-icons/fa6";
import AnswerUi from "../AnserUi/AnswerUi";

const QuestionCard = ({ question, onUpdate, onDelete }) => {
  return (
    <div className="bg-white w-full px-8 py-6 rounded-xl shadow-md mb-6">
      {/* Question & Type */}
      <div className="flex items-center justify-between gap-6 mb-6">
        <input
          type="text"
          value={question.questionText}
          onChange={(e) => onUpdate({ ...question, questionText: e.target.value })}
          className="flex-1 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 p-2"
          placeholder="Write your question..."
        />

        <select
          value={question.type}
          onChange={(e) => onUpdate({ ...question, type: e.target.value })}
          className="py-2 px-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>Short Answer</option>
          <option>Paragraph</option>
          <option>Multiple Choice</option>
          <option>Checkboxes</option>
          <option>Dropdown</option>
          <option>Date</option>
          <option>Time</option>
        </select>
      </div>

      {/* Answer UI (later আলাদা করবেন) */}
      <div className="mt-6 text-gray-500 italic">
        sdf
        {/* <input type="text" onChange={(e)=>onUpdate({...question, optionsText: e.target.value})}/> */}
         <AnswerUi question={question} onUpdate={onUpdate}/>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-10 flex items-center justify-between border-t pt-4">
        <div></div>
        <div className="flex items-center gap-6 text-gray-600 text-lg">
          <FaRegCopy
            title="Duplicate"
            className="cursor-pointer hover:text-blue-600"
          />
          <RiDeleteBinLine
            title="Delete"
            className="cursor-pointer hover:text-red-600"
            onClick={onDelete}
          />
          <div className="flex items-center gap-2 text-sm">
            <span>Required</span>
            <input
              type="checkbox"
              checked={question.required}
              onChange={(e) =>
                onUpdate({ ...question, required: e.target.checked })
              }
              className="toggle toggle-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
