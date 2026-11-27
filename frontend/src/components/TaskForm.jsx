
import { useEffect, useState } from "react";
import { createTask, updateTask } from "../services/taskService";

function TaskForm({ selectedTask, onSuccess, onCancel }) {

    const initialForm = {
        title: "",
        description: "",
        status: "PENDING",
        priority: "MEDIUM",
        dueDate: ""
    };

    const [task, setTask] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load selected task for editing
    useEffect(() => {
        if (selectedTask) {
            setTask({
                title: selectedTask.title || "",
                description: selectedTask.description || "",
                status: selectedTask.status || "PENDING",
                priority: selectedTask.priority || "MEDIUM",
                dueDate: selectedTask.dueDate || ""
            });
        } else {
            setTask(initialForm);
        }

        setError("");
    }, [selectedTask]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setTask({
            ...task,
            [name]: value
        });
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            if (selectedTask) {
                await updateTask(selectedTask.id, task);
                alert("Task updated successfully!");
            } else {
                await createTask(task);
                alert("Task created successfully!");
            }

            setTask(initialForm);
            onSuccess();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="task-form">

            <h2>
                {selectedTask ? "Update Task" : "Add New Task"}
            </h2>

            {error && (
                <p className="error-message">{error}</p>
            )}

            <form onSubmit={handleSubmit}>

                <label>Task Title</label>
                <input
                    type="text"
                    name="title"
                    value={task.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    required
                    maxLength="150"
                />

                <label>Description</label>
                <textarea
                    name="description"
                    value={task.description}
                    onChange={handleChange}
                    placeholder="Enter task description"
                />

                <label>Status</label>
                <select
                    name="status"
                    value={task.status}
                    onChange={handleChange}
                    required
                >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                </select>

                <label>Priority</label>
                <select
                    name="priority"
                    value={task.priority}
                    onChange={handleChange}
                    required
                >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                </select>

                <label>Due Date</label>
                <input
                    type="date"
                    name="dueDate"
                    value={task.dueDate}
                    onChange={handleChange}
                    required
                />

                <div className="form-buttons">

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Saving..."
                            : selectedTask
                                ? "Update Task"
                                : "Add Task"}
                    </button>

                    {selectedTask && (
                        <button
                            type="button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default TaskForm;
