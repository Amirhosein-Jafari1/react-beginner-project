import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

export default function CommentsTable({comments, handleDelete}) {
    return(
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <table className="table-auto w-full text-center">
                <thead className="bg-blue-400 dark:bg-blue-900">
                    <tr>
                        <th className="px-4 py-2">#</th>
                        <th className="px-4 py-2">نام</th>
                        <th className="px-4 py-2">ایمیل</th>
                        <th className="px-4 py-2">متن</th>
                        <th className="px-4 py-2">عملیات</th>
                    </tr>
                </thead>
                <tbody className="bg-gray-200  dark:bg-gray-700 ">
                    {comments.slice(0, 12).map((comment) => (
                        <tr key={comment.id} className="border-b ">
                            <td className="px-4 py-2">{comment.id}</td>
                            <td className="px-4 py-2">{comment.name}</td>
                            <td className="px-4 py-2">{comment.email}</td>
                            <td className="px-4 py-2">{comment.body}</td>
                            <td className="flex items-center gap-2 px-4 py-2">
                                <Link to={`/comments/edit/${comment.id}`} className="text-blue-500" state={{ comment }} >
                                    <FaEdit/>
                                </Link>
                                <button onClick={()=> handleDelete(comment.id)} className="text-red-500">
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