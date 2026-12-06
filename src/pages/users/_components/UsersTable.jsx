import { FaEdit, FaTrash, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router";



const UsersTable = ({ users, handleDelete }) => {
  return (
    <div className="flex justify-center items-center rounded-2xl overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="table-auto w-full text-center">
          <thead className="bg-violet-100 dark:bg-[#211D35]">
            <tr className="text-sm md:text-[16px]">
              <th className="px-2 md:px-4 py-2">#</th>
              <th className="px-2 md:px-4 py-2">نام</th>
              <th className="px-2 md:px-4 py-2">ایمیل</th>
              <th className="px-2 md:px-4 py-2">شماره تلفن</  th>
              <th className="px-2 md:px-4 py-2">وبسایت</th>
              <th className="px-2 md:px-4 py-2">عملیات</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-[#29243D] text-slate-600 dark:text-slate-300">
            {users.map((user) => (
              <tr key={user.id} className="text-sm md:text-[16px] border-b border-violet-100 dark:border-violet-800/40 hover:bg-violet-50 dark:hover:bg-violet-500/10">
                <td className="px-2 md:px-4 py-2">{user.id}</td>
                <td className="px-2 md:px-4 py-2">{user.name}</td>
                <td className="px-2 md:px-4 py-2">{user.email}</td>
                <td className="px-2 md:px-4 py-2">{user.phone}</td>
                <td className="px-2 md:px-4 py-2">{user.website}</td>
                <td className="px-4 py-2 flex items-center gap-2">
                  <Link to={`/users/edit/${user.id}`} className="text-sky-500" state={{ user }}>
                    <FaEdit />
                  </Link>
                  <button className="text-rose-500" onClick={() => handleDelete(user.id)} >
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

export default UsersTable;