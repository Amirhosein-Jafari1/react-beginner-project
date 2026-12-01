import axios from "axios"

export const getTasksService = async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos");
    return (response.data);
};

export const createTaskService = (data) => {
    return axios({
        url: "https://jsonplaceholder.typicode.com/todos",
        method: "POST",
        data,
        header : {
            "Content-Type" : "application/json; charset=UTF-8"
        }
    });
};

export const updateTaskService = (data,id) => {
    return axios({
        url: `https://jsonplaceholder.typicode.com/todos/${id}`,
        method: "PUT",
        data,
        header : {
            "Content-Type" : "application/json; charset=UTF-8"
        }
    });
};

export const deleteTaskService = (id) => {
    return axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
};