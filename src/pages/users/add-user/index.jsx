import { useState } from "react"
import { createUserService, updateUserService } from "../../../services/users";
import { useLocation, useNavigate } from "react-router";
import Input from "../../../components/Input";


export default function AddUserPage() {
    const navigate = useNavigate();

    const location = useLocation();
    const userToEdit = location.state?.user;

    const [formData, setFormData] = useState({
        name: userToEdit?.name || '',
        email: userToEdit?.email || '',
        phone: userToEdit?.phone || '',
        website: userToEdit?.website || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = userToEdit ? await updateUserService(formData, userToEdit.id) : await createUserService(formData);
        if (res.status === 201 || res.status === 200) {
            // Here you would typically send the data to on API
            alert('عملیات موفقیت آمیز بود!' + res.data.id);
            // Clear form
            setFormData({ name: '', email: '', phone: '', website: '' });
            navigate(-1);
        };
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">{userToEdit ? 'ویرایش کاربر' : 'افزودن کاربر'}</h1>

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
                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-100  font-medium mb-2">ایمیل</label>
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
                    <label htmlFor="phone" className="block text-gray-700 dark:text-gray-100  font-medium mb-2">شماره موبایل</label>
                    <Input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="شماره موبایل خود را وارد کنید"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="website" className="block text-gray-700 dark:text-gray-100  font-medium mb-2">وبسایت</label>
                    <Input
                        type="url"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder=" وبسایت خود را وارد کنید"
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-violet-500 dark:bg-violet-400 hover:bg-violet-600 dark:hover:bg-violet-300 transition-colors duration-300 rounded-lg text-white font-medium px-8! py-3 shadow-md "
                    >
                        {userToEdit ? 'ویرایش' : 'ثبت'}
                    </button>
                </div>
            </form>


        </div>
    )
}