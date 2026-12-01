import { useState } from "react";
import { createTaskService, updateTaskService } from "../../../services/tasks";
import { useLocation, useNavigate } from "react-router";

export default function AddTaskPage() {
    const navigate = useNavigate();

    const location = useLocation();
    const taskToEdit = location.state?.task

    const [formData, setFormData] = useState({
        title: taskToEdit?.title || '',
        completed: taskToEdit?.completed ?? false 
    });

    const handleChange = async (e) => {
        const {name, value, type, checked} = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name] : type === 'checkbox' ? checked : value
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = taskToEdit ? await updateTaskService(formData, taskToEdit.id) : await createTaskService(formData);
        if(res.status === 201 || res.status === 200) {
            alert("عملیات با موفقیت انجام شد" + res.data.id);
            setFormData({title: '', completed: false});
            navigate(-1);
        }
    }

    return(
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">{taskToEdit ? 'ویرایش تسک' : 'افزودن تسک'}</h1>
            <form 
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-700 shadow-lg rounded-lg p-8"
            >
                <div className="mb-6">
                    <label htmlFor="title" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">عنوان</label>
                    <input 
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-300"
                        placeholder="عنوان تسک را وارد کنید"
                    />
                </div>

                

                <div className="mb-6 ">
                    <label htmlFor="completed" className=" text-gray-700 dark:text-gray-100 font-medium mb-2">وضعیت تسک</label>
                    <input 
                        type="checkbox"
                        id="completed"
                        name="completed"
                        checked={formData.completed}
                        onChange={handleChange}
                        className="w-12  px-4 py-3 border border-gray-300 rounded-lg focus:outline-none"
                        placeholder="وضعیت تسک را وارد کنید"
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 rounded-lg text-white font-medium px-8! py-3 shadow-md "
                    >
                       {taskToEdit ? 'ویرایش' : 'ثبت'}
                    </button>
                </div>
            </form>
        </div>
    )
}