import { useEffect, useState } from "react"
import { deleteTaskService, getTasksService } from "../../services/tasks";
import { FaPlus } from "react-icons/fa";
import ErrorMessage from "../../components/ErrorMessage";
import Loading from "../../components/Loading";
import TasksTable from "./_components/TasksTable";
import { Link } from "react-router";

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const handleGetTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getTasksService();
            setTasks(data || [])
        } catch (error) {
            console.log(error);
            setError("دریافت اطلاعات با مشکل مواجه شد!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleGetTasks();
    }, []);

    const handleDelete = async (id) => {
        const res = await deleteTaskService();
        if(res.status === 200) {
            setTasks(tasks.filter((task) => task.id !== id));
            alert("عملیات با موفقیت انجام شد!");
        }
    }

    if(error) {
        return <ErrorMessage message={error} onRetry={handleGetTasks}/>
    };

    return(
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">مدیریت تسک‌ها</h1>
                <Link to={"/tasks/add"} className="bg-blue-400 dark:bg-blue-600 px-4 py-2 flex items-center gap-2 rounded-md">
                    <FaPlus className="size-3"/>
                    <span>افزودن تسک</span>
                </Link>
            </div>

            {loading ? <Loading/> : <TasksTable tasks={tasks} handleDelete={handleDelete} />}
        </div>
    )
}