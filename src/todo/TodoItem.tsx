import { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { MdDone } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function TodoItem({ todo, onDeleteTodo }) {
  const [EditTodo, setEditTodo] = useState(false);
  return (
    <>
      {" "}
      <tr className="*:text-gray-900 *:first:font-medium">
        <td className="px-3 py-2">{todo.id}</td>
        <td className="px-3 py-2">
          <div className="flex">
            {EditTodo ? (
              <>
                <input
                  type="text"
                  className="border rounded-sm border-gray-300 w-full px-2"
                />
                <button
                  className="px-2 rounded-sm cursor-pointer h-auto bg-gray-300 ml-2"
                  onClick={() => setEditTodo(false)}
                >
                  <MdDone />
                </button>
              </>
            ) : (
              <span> {todo.title}</span>
            )}
          </div>
        </td>

        <td className="px-3 py-2 w-[70px]">
          <span className="bg-green-600 px-2 py-1 rounded-sm text-white text-xs font-medium">
            {todo.status}
          </span>
        </td>
        <td className="px-3 py-2 w-[60px] ">
          <div className=" flex gap-x-2">
            <button
              className="w-8 h-6 text-sm flex justify-center items-center bg-green-600 text-white rounded-sm cursor-pointer"
              onClick={() => setEditTodo(true)}
            >
              <FaRegEdit />
            </button>
            <button className="w-8 h-6 text-sm flex justify-center items-center bg-blue-600 text-white rounded-sm cursor-pointer">
              <IoEyeOff />
            </button>
            <button className="w-8 h-6 text-sm flex justify-center items-center bg-red-600 text-white rounded-sm cursor-pointer">
              <RiDeleteBin6Line onClick={() => onDeleteTodo(todo.id)} />
            </button>
          </div>
        </td>
      </tr>
    </>
  );
}
