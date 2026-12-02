import { useState } from "react";
import { createTaskService, updateTaskService } from "../../../services/tasks";
import { useLocation, useNavigate } from "react-router";
import Input from "../../../components/Input";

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
                className="bg-white	dark:bg-[#29243D] shadow-lg rounded-lg p-8"
            >
                <div className="mb-6">
                    <label htmlFor="title" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">عنوان</label>
                    <Input 
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="عنوان تسک را وارد کنید"
                        required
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
                        className="w-12  px-4 py-3 border border-gray-300 rounded-lg focus:outline-none accent-violet-500"
                        placeholder="وضعیت تسک را وارد کنید"
                        required
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-violet-500 dark:bg-violet-400 hover:bg-violet-600 dark:hover:bg-violet-300 transition-colors duration-300 rounded-lg text-white font-medium px-8! py-3 shadow-md "
                    >
                       {taskToEdit ? 'ویرایش' : 'ثبت'}
                    </button>
                </div>
            </form>
        </div>
    )
}