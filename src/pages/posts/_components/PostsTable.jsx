import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

const PostsTable = ({ posts, handleDelete }) => {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="table-auto w-full text-center">
                    <thead className="bg-violet-100 dark:bg-[#211D35]">
                        <tr className="text-sm md:text-[16px]">
                            <th className="px-2 md:px-4 py-2">#</th>
                            <th className="px-2 md:px-4 py-2">عنوان</th>
                            <th className="px-2 md:px-4 py-2">متن پست</th>
                            <th className="px-2 md:px-4 py-2">عملیات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[#29243D] text-slate-600 dark:text-slate-300">
                        {posts.slice(0, 10).map((post) => (
                            <tr key={post.id} className="text-sm md:text-[16px] border-b border-violet-100 dark:border-violet-800/40 hover:bg-violet-50 dark:hover:bg-violet-500/10">
                                <td className="px-2 md:px-4 py-2">{post.id}</td>
                                <td className="px-2 md:px-4 py-2">{post.title}</td>
                                <td className="px-2 md:px-4 py-2 min-w-50">{post.body}</td>
                                <td className="flex items-center gap-2 px-2 md:px-4 py-2">
                                    <Link to={`/posts/edit/${post.id}`} className="text-sky-500" state={{ post }}>
                                        <FaEdit />
                                    </Link>
                                    <button className="text-rose-500" onClick={() => handleDelete(post.id)} >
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
};

export default PostsTable;