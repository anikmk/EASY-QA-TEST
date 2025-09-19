import { useState } from "react";
import { IoIosRadioButtonOff } from "react-icons/io";
import { TiDeleteOutline } from "react-icons/ti";

export default function AnswerUi({ question, onUpdate }) {
  const [options, setOptions] = useState([
    { id: 1, text: "Option 1", editing: false },
    { id: 2, text: "Option 2", editing: false },
  ]);

  // কোনো option এ ক্লিক করলে input field এ রূপান্তর
  const handleTypeOption = (id) => {
    setOptions(
      options.map((opt) =>
        opt.id === id ? { ...opt, editing: true } : opt
      )
    );
  };

  // input change option update 
  const handleChangeOption = (id, value) => {
    setOptions(
      options.map((opt) =>
        opt.id === id ? { ...opt, text: value } : opt
      )
    );
  };

  // option add 
  const handleCreateNewOptions = () => {
    const newOption = {
      id: Date.now(),
      text: "New Option",
      editing: true,
    };
    setOptions([...options, newOption]);
  };

  // option delete
  const handleDeleteOption = (id) => {
    setOptions(options.filter((opt) => opt.id !== id));
  };

  return (
    <div className="mt-6 text-gray-500 italic">
      {/* === Short Answer === */}
      {question.type === "Short Answer" && (
        <input
          type="text"
          placeholder="Short answer text"
          className="border-b w-full p-2 focus:outline-none"
          disabled
        />
      )}

      {/* === Paragraph === */}
      {question.type === "Paragraph" && (
        <textarea
          placeholder="Long answer text"
          className="border-b w-full p-2 focus:outline-none"
          rows={3}
          disabled
        />
      )}

      {/* === Multiple Choice === */}
      {question.type === "Multiple Choice" && (
        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-2 w-full"
            >
              <IoIosRadioButtonOff />
              {option.editing ? (
                <div className="flex items-center justify-between w-full">
                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) =>
                      handleChangeOption(option.id, e.target.value)
                    }
                    autoFocus
                    className="border-b focus:outline-none focus:border-blue-500 p-1 flex-1"
                  />
                  <TiDeleteOutline
                    onClick={() => handleDeleteOption(option.id)}
                    className="ml-2 cursor-pointer text-red-500 text-xl"
                  />
                </div>
              ) : (
                <div
                  className="flex border-b items-center justify-between w-full cursor-pointer"
                  onClick={() => handleTypeOption(option.id)}
                >
                  <span>{option.text}</span>
                  <TiDeleteOutline
                    onClick={(e) => {
                      e.stopPropagation(); 
                      handleDeleteOption(option.id);
                    }}
                    className="ml-1 cursor-pointer text-red-500 text-xl"
                  />
                </div>
              )}
            </label>
          ))}

          {/* Add new options */}
          <div
            onClick={handleCreateNewOptions}
            className="text-blue-500 cursor-pointer"
          >
            + Add Option
          </div>
        </div>
      )}

      {/* === Checkbox === */}
      {question.type === "Checkboxes" && (
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" disabled />
            <span>Option 1</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" disabled />
            <span>Option 2</span>
          </label>
        </div>
      )}

      {/* === Dropdown === */}
      {question.type === "Dropdown" && (
        <select className="border p-2 w-full">
          <option>Option 1</option>
          <option>Option 2</option>
        </select>
      )}

      {/* === Date === */}
      {question.type === "Date" && (
        <input type="date" className="border p-2 w-full" />
      )}

      {/* === Time === */}
      {question.type === "Time" && (
        <input type="time" className="border p-2 w-full" />
      )}
    </div>
  );
}
