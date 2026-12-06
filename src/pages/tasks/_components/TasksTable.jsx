import { AiFillCheckCircle } from "react-icons/ai";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { PiWarningCircleFill } from "react-icons/pi";
import { Link } from "react-router";

export default function TasksTable({ tasks, handleDelete }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="table-auto w-full text-center">
                    <thead className="bg-violet-100 dark:bg-[#211D35]">
                        <tr className="text-sm md:text-[16px]">
                            <th className="px-2 md:px-4 py-2">#</th>
                            <th className="px-2 md:px-4 py-2">عنوان</th>
                            <th className="px-2 md:px-4 py-2">وضعیت</th>
                            <th className="px-2 md:px-4 py-2">عملیات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[#29243D] text-slate-600 dark:text-slate-300">
                        {tasks.slice(0, 10).map((task) => (
                            <tr key={task.id} className="text-sm md:text-[16px] border-b border-violet-100 dark:border-violet-800/40 hover:bg-violet-50 dark:hover:bg-violet-500/10">
                                <td className="px-2 md:px-4 py-2">{task.id}</td>
                                <td className="px-2 md:px-4 py-2">{task.title}</td>
                                <td className="px-2 md:px-4 py-2">
                                    {task.completed
                                        ? <span className="px-3 py-1 text-[12px] md:bg-emerald-100 md:dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300 rounded-full">
                                            <span className="hidden md:inline-block">انجام شده</span>
                                            <AiFillCheckCircle className="md:hidden size-5 text-emerald-600 dark:text-emerald-300" />
                                        </span>
                                        : <span className="px-3 py-1 text-[12px] md:bg-amber-100 md:dark:bg-amber-400/15 text-amber-700 dark:text-amber-300 rounded-full">
                                            <span className="hidden md:inline-block">درحال انتظار</span>
                                            <PiWarningCircleFill className="md:hidden size-5 text-amber-400 dark:text-amber-300" />
                                        </span>
                                    }
                                </td>
                                <td className="flex items-center gap-2 px-4 py-2 mt-5 md:m-0">
                                    <Link to={`/tasks/edit/${task.id}`} className="text-sky-500" state={{ task }}>
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(task.id)} className="text-rose-500">
                                        <FaTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}