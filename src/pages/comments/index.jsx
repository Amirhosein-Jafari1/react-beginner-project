import { useEffect, useState } from "react"
import { deleteCommentService, getCommentsService } from "../../services/comments";
import { FaPlus } from "react-icons/fa";
import CommentsTable from "./_components/CommentsTable";
import { Link } from "react-router";

export default function CommentsPage() {
    const [comments, setComments] = useState([]);

    const handleGetComments = async () => {
        try {
            const data = await getCommentsService();
            setComments(data || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        handleGetComments();
    }, []);

    const handleDelete = async (id) => {
        const res = await deleteCommentService();
        if(res.status === 200) {
            alert("عملیات با موفقیت انجام شد!");
            setComments(comments.filter((comment) => comment.id !== id));
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">مدیریت کامنت‌‌‌ها</h1>
                <Link to={"/comments/add"} className="bg-blue-400 dark:bg-blue-600 px-4 py-2 flex items-center gap-2 rounded-md">
                    <FaPlus className="size-3"/>
                    <span>افزودن کامنت</span>
                </Link>
            </div>

            <CommentsTable comments={comments} handleDelete={handleDelete} />
        </div>
    );
}