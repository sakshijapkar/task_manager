
import { useEffect, useState, useCallback } from "react";

import { filterTasks, deleteTask } from "../services/taskService";

function TaskList({
    onEdit,
    refresh,
    search,
    status,
    priority
}) {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch tasks with Search and Filters
    const loadTasks = useCallback(async () => {

        try {
            setLoading(true);
            setError("");

            const data = await filterTasks(
                search,
                status,
                priority
            );

            setTasks(data);

        } catch (err) {
            setError(err.message || "Failed to load tasks.");
        } finally {
            setLoading(false);
        }

    }, [search, status, priority]);

    // Load tasks whenever filters or refresh change
    useEffect(() => {
        loadTasks();
    }, [loadTasks, refresh]);

    // Delete Task
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteTask(id);

            alert("Task deleted successfully!");

            loadTasks();

        } catch (err) {
            alert(err.message || "Failed to delete task.");
        }
    };

    // Loading Message
    if (loading) {
        return (
            <div className="task-list">
                <p>Loading tasks...</p>
            </div>
        );
    }

    // Error Message
    if (error) {
        return (
            <div className="task-list">
                <p className="error-message">{error}</p>
            </div>
        );
    }

    return (

        <div className="task-list">

            <h2>All Tasks</h2>

            {tasks.length === 0 ? (

                <p>No tasks found. Try changing your search or filters.</p>

            ) : (

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Priority</th>
                                <th>Due Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {tasks.map((task) => (

                                <tr key={task.id}>

                                    <td>{task.id}</td>

                                    <td>{task.title}</td>

                                    <td>{task.description}</td>

                                    <td>{task.status}</td>

                                    <td>{task.priority}</td>

                                    <td>{task.dueDate}</td>

                                    <td>

                                        <button
                                            className="edit-button"
                                            onClick={() => onEdit(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(task.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default TaskList;
