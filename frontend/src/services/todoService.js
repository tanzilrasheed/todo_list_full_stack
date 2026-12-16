import { api } from "../adapter/api";

export const todo = {
    getTodos: () => api.get('/todo/'),

    addTodo: (task) => api.post('/todo/', { task }),

    updateTodo: (task, id) => api.put(`/todo/${id}`, { task }),

    deleteTodo: (id) => api.delete(`/todo/${id}`),

    completeTodo: (id) => api.patch(`/todo/${id}/complete`),
};