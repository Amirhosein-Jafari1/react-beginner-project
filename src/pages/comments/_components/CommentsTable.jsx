import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

export default function CommentsTable({ comments, handleDelete }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="table-auto w-full min-w-175 text-center">
                    <thead className="bg-violet-100 dark:bg-[#211D35]">
                        <tr className="text-sm md:text-[16px]">
                            <th className="px-2 md:px-4 py-2">#</th>
                            <th className="px-2 md:px-4 py-2">نام</th>
                            <th className="px-2 md:px-4 py-2">ایمیل</th>
                            <th className="px-2 md:px-4 py-2">متن</th>
                            <th className="px-2 md:px-4 py-2">عملیات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[#29243D] text-slate-600 dark:text-slate-300">
                        {comments.slice(0, 10).map((comment) => (
                            <tr key={comment.id} className="text-sm md:text-[16px] border-b border-violet-100 dark:border-violet-800/40 hover:bg-violet-50 dark:hover:bg-violet-500/10">
                                <td className="px-2 md:px-4 py-2">{comment.id}</td>
                                <td className="px-2 md:px-4 py-2">{comment.name}</td>
                                <td className="px-2 md:px-4 py-2">{comment.email}</td>
                                <td className="px-2 md:px-4 py-2 min-w-50">{comment.body}</td>
                                <td className="flex items-center gap-2 px-2 md:px-4 py-2">
                                    <Link to={`/comments/edit/${comment.id}`} className="text-sky-500" state={{ comment }} >
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(comment.id)} className="text-rose-500">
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