import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

export default function TasksTable({tasks, handleDelete}) {
    return(
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <table className="table-auto w-full text-center">
                <thead className="bg-violet-100 dark:bg-[#211D35]">
                    <tr>
                        <th className="px-4 py-2">#</th>
                        <th className="px-4 py-2">عنوان</th>
                        <th className="px-4 py-2">وضعیت</th>
                        <th className="px-4 py-2">عملیات</th>
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-[#29243D] text-slate-600 dark:text-slate-300">
                    {tasks.slice(0, 10).map((task) => (
                        <tr key={task.id} className="border-b border-violet-100 dark:border-violet-800/40 hover:bg-violet-50 dark:hover:bg-violet-500/10">
                            <td className="px-4 py-2">{task.id}</td>
                            <td className="px-4 py-2">{task.title}</td>
                            <td className="px-4 py-2">
                                {task.completed 
                                  ? <span className="px-3 py-1 text-[12px] bg-emerald-100 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300 rounded-full">انجام شده</span> 
                                  : <span className="px-3 py-1 text-[12px] bg-amber-100 dark:bg-amber-400/15 text-amber-700 dark:text-amber-300 rounded-full">در حال انتظار</span>
                                }
                            </td>
                            <td className="flex items-center gap-2 px-4 py-2">
                                <Link to={`/tasks/edit/${task.id}`} className="text-sky-500" state={{ task }}>
                                    <FaEdit />
                                </Link>
                                <button onClick={()=> handleDelete(task.id)} className="text-rose-500">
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