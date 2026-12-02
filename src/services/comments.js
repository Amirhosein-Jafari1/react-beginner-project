import axios from "axios"

export const getCommentsService = async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/comments");
    return (response.data);
}

export const createCommentService = (data) => {
    return axios({
        url: "https://jsonplaceholder.typicode.com/comments",
        method: "POST",
        data,
        headers: {
            "Content-Type" : "application/json; charset=UTF-8"
        }
    })
}

export const updateCommentService = (data, id) => {
    return axios({
        url: `https://jsonplaceholder.typicode.com/comments/${id}`,
        method: "PUT",
        data,
        headers: {
            "Content-Type" : "application/json; charset=UTF-8"
        }
    })
}

export const deleteCommentService = (id) => {
    return axios.delete(`https://jsonplaceholder.typicode.com/comments/${id}`);
}