import { useEffect, useState } from "react"
import { deleteCommentService, getCommentsService } from "../../services/comments";
import { FaPlus } from "react-icons/fa";
import CommentsTable from "./_components/CommentsTable";
import { Link } from "react-router";
import ErrorMessage from "../../components/ErrorMessage";
import Loading from "../../components/Loading";

export default function CommentsPage() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const handleGetComments = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getCommentsService();
            setComments(data || []);
        } catch (error) {
            console.log(error);
            setError("دریافت اطلاعات با مشکل مواجه شد!")
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleGetComments();
    }, []);

    const handleDelete = async (id) => {
        const res = await deleteCommentService(id);
        if (res.status === 200) {
            alert("عملیات با موفقیت انجام شد!");
            setComments((prevComments) =>
                prevComments.filter((comment) => comment.id !== id)
            );
        }
    };

    if (error) {
        return <ErrorMessage message={error} onRetry={handleGetComments} />
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-lg md:text-2xl font-bold">مدیریت کامنت‌‌‌ها</h1>
                <Link to={"/comments/add"} className="bg-violet-500 dark:bg-violet-400 text-white px-2 md:px-4 py-2 flex items-center gap-2 rounded-md md:text-md text-sm">
                    <FaPlus className="size-3" />
                    <span className="hidden md:inline-block">افزودن کامنت</span>
                </Link>
            </div>

            {loading ? <Loading /> : <CommentsTable comments={comments} handleDelete={handleDelete} />}
        </div>
    );
}