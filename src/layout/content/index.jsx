import { Navigate, Route, Routes } from "react-router";
import UsersPage from "../../pages/users";
import PostsPage from "../../pages/posts";
import CommentsPage from "../../pages/comments";
import TasksPage from "../../pages/tasks";
import AddUserPage from "../../pages/users/add-user";
import AddPostPage from "../../pages/posts/add-post";
import AddCommentPage from "../../pages/comments/add-comments";
import AddTaskPage from "../../pages/tasks/add-task";

const Content = () => {
    return (
        <div className="fixed top-0 left-0 pt-16 pr-24 md:pr-64 h-screen w-full bg-slate-50 dark:bg-[#171525]">
            <div className="p-4 w-full h-full overflow-y-auto">
                <Routes>
                    <Route path={"/users"} element={<UsersPage />} />
                    <Route path={"/users/add"} element={<AddUserPage />} />
                    <Route path={"/users/edit/:id"} element={<AddUserPage />} />
                    <Route path={"/posts"} element={<PostsPage />} />
                    <Route path={"/posts/add"} element={<AddPostPage />} />
                    <Route path={"/posts/edit/:id"} element={<AddPostPage />} />
                    <Route path={"/comments"} element={<CommentsPage />} />
                    <Route path={"/comments/add"} element={<AddCommentPage />} />
                    <Route path={"/comments/edit/:id"} element={<AddCommentPage />} />
                    <Route path={"/tasks"} element={<TasksPage />} />
                    <Route path={"/tasks/add"} element={<AddTaskPage />} />
                    <Route path={"/tasks/edit/:id"} element={<AddTaskPage />} />
                    <Route path={"/"} element={<Navigate to="/users" />} />
                </Routes>

            </div>
        </div>
    );
};

export default Content;