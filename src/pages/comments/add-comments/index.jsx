import { useState } from "react"
import { createCommentService, updateCommentService } from "../../../services/comments";
import { useLocation, useNavigate } from "react-router";
import Input from "../../../components/Input";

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
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = commentToEdit ? await updateCommentService(formData, commentToEdit.id) : await createCommentService(formData);
        if (res.status === 201 || res.status === 200) {
            alert("عملیات با موفقیت انجام شد!" + res.data.id);
            setFormData({ name: '', email: '', body: '' });
            navigate(-1);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="md:text-3xl text-2xl font-bold mb-8 text-gray-800 dark:text-gray-100">{commentToEdit ? 'ویرایش نظر' : 'افزودن نظر'}</h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white	dark:bg-[#29243D] shadow-lg rounded-lg p-8"
            >
                <div className="mb-6">
                    <label htmlFor="name" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">نام</label>
                    <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="نام خود را وارد کنید"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">ایمیل</label>
                    <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ایمیل خود را وارد کنید"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="body" className="block text-gray-700 dark:text-gray-100 font-medium mb-2">متن</label>
                    <Input
                        type="text"
                        id="body"
                        name="body"
                        value={formData.body}
                        onChange={handleChange}
                        placeholder=" متن نظر را وارد کنید"
                        required
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-violet-500 dark:bg-violet-400 hover:bg-violet-600 dark:hover:bg-violet-300 transition-colors duration-300 rounded-lg text-white font-medium px-8! py-3 shadow-md "
                    >
                        {commentToEdit ? 'ویرایش' : 'ثبت'}
                    </button>
                </div>
            </form>
        </div>
    );
}