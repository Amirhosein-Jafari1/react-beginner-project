import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

export default function TasksTable({tasks, handleDelete}) {
    return(
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <table className="table-auto w-full text-center">
                <thead className="bg-blue-400 dark:bg-blue-900">
                    <tr>
                        <th className="px-4 py-2">#</th>
                        <th className="px-4 py-2">عنوان</th>
                        <th className="px-4 py-2">وضعیت</th>
                        <th className="px-4 py-2">عملیات</th>
                    </tr>
                </thead>
                <tbody className="bg-gray-200 dark:bg-gray-700">
                    {tasks.slice(0, 12).map((task) => (
                        <tr key={task.id} className="border-b ">
                            <td className="px-4 py-2">{task.id}</td>
                            <td className="px-4 py-2">{task.title}</td>
                            <td className="px-4 py-2">
                                {task.completed 
                                  ? <span className="px-3 py-1 text-[12px] bg-green-100 dark:bg-emerald-700 text-emerald-600 dark:text-gray-100 rounded-full">انجام شده</span> 
                                  : <span className="px-3 py-1 text-[12px] bg-cyan-100 dark:bg-cyan-700 text-cyan-600 dark:text-white rounded-full">در حال انتظار</span>
                                }
                            </td>
                            <td className="flex items-center gap-2 px-4 py-2">
                                <Link to={`/tasks/edit/${task.id}`} className="text-blue-500" state={{ task }}>
                                    <FaEdit />
                                </Link>
                                <button onClick={()=> handleDelete(task.id)} className="text-red-500">
                                    <FaTrashAlt/>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}