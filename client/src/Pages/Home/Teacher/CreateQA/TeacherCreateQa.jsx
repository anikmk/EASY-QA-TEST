import { RiDeleteBinLine } from "react-icons/ri";
import { FaRegCopy } from "react-icons/fa6";
import { IoIosRadioButtonOff } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { FiPlusCircle } from "react-icons/fi";
import { TbFileImport } from "react-icons/tb";
const TeacherCreateQa = () => {
  return (
    <>
      <div className="bg-primary h-screen flex items-center justify-center">
       <div className="flex gap-5">
         <div className="bg-secondary px-12 py-8 rounded-lg shadow-md">
          <div className="font-semibold">
            <div>
               <div>
                  <label>Write Your questions ? </label>
                  <div className="flex items-center gap-10 justify-between">
                     <div>
                        <input type="text" className="p-5 border-b-2 border-b-slate-400 focus:outline-none" placeholder="Type Your Questions..."/>
                     </div>
                    
                     <div>
                        <select className="py-4 px-7 focus:outline-none rounded">
                           <option value="">Select Options</option>
                           <option value="">Short Ans</option>
                           <option value="">Checkboxes</option>
                           <option value="">Multiple Choice</option>
                           <option value="">Dropdown</option>
                           <option value="">Date</option>
                           <option value="">Time</option>
                        </select>
                     </div>
                  </div>
                  {/* radio ans area */}
                  <div className="mt-10">
                    <div className="flex items-center justify-between gap-10">
                      <div className="flex items-center w-full gap-2">
                      <IoIosRadioButtonOff className="text-xl" />
                      <div className="flex-1">
                        <input
                          type="text"
                          className="focus:outline-none rounded p-3 w-full"
                          placeholder="Option-1"
                        />
                      </div>
                    </div>
                      <div className="text-3xl"><MdOutlineCancel /></div>
                    </div>
                    {/* ..... */}
                    <div className="flex items-center w-full gap-2 mt-2">
                      <IoIosRadioButtonOff className="text-xl" />
                      <div className="flex-1">
                       <span>Add Option</span> or <span>Add Other</span>
                      </div>
                    </div>
                  </div>

                   <div>
                    
                   </div>
               </div>
            </div>
            {/* -------- */}
           
            <div className="mt-12 text-lg">
              <div className="flex items-center gap-8 justify-end">
                   <div><FaRegCopy /></div>
                   <div><RiDeleteBinLine /></div>
                  <div className="flex items-center gap-2">
                   <div>Required</div>
                   <input type="checkbox" defaultChecked className="toggle toggle-xs" />
                  </div>
              </div>
            </div>
          </div>
        </div>

        {/* right menu bar */}
        <div className="bg-secondary p-3 rounded space-y-3 text-xl shadow-lg">
          <div><FiPlusCircle /></div>
          <div><TbFileImport /></div>
        </div>
       </div>
      </div>
    </>
  );
};
export default TeacherCreateQa;
