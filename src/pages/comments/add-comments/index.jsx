import { useState } from "react"
import { createCommentService, updateCommentService } from "../../../services/comments";
import { useLocation, useNavigate } from "react-router";

export default function AddCommentPage() {
    const navigate = useNavigate();

    const location = useLocation();
    const commentToEdit = location.state?.comment;

    const [formData, setFormData] = useState({
        name: commentToEdit?.name || '',
        email: commentToEdit?.email || '',
        body: commentToEdit?.body || ''
    });

    const handleChange = async (e) => {
        const {name, value} = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = commentToEdit ? await updateCommentService(formData, commentToEdit.id) : await createCommentService(formData);
        console.log(res);
        if(res.status === 201 || res.status === 200) {
            alert("عملیات با موفقیت انجام شد!" + res.data.id);
            setFormData({name: '', email: '', body: ''});
            navigate(-1);
        }
    };

    return(
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">{commentToEdit ? 'ویرایش نظر' : 'افزودن نظر'}</h1>
            <form 
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-700 shadow-lg rounded-lg p-8"
            >
                <div className="mb-6">
                    <label htmlFor="name" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">نام</label>
                    <input 
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-300"
                        placeholder="نام خود را وارد کنید"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">ایمیل</label>
                    <input 
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-300"
                        placeholder="ایمیل خود را وارد کنید"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="body" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">متن</label>
                    <input 
                        type="text"
                        id="body"
                        name="body"
                        value={formData.body}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-300"
                        placeholder=" متن نظر را وارد کنید"
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 rounded-lg text-white font-medium px-8! py-3 shadow-md "
                    >
                       {commentToEdit ? 'ویرایش' : 'ثبت'} 
                    </button>
                </div>
            </form>
        </div>
    );
}