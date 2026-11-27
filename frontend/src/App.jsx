
import { useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {

    // Selected task for editing
    const [selectedTask, setSelectedTask] = useState(null);

    // Refresh task list
    const [refresh, setRefresh] = useState(0);

    // Search and filter states
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Handle Add New Task button
    const handleAddTask = () => {
        setSelectedTask(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Handle Edit button
    const handleEdit = (task) => {
        setSelectedTask(task);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Handle successful Add or Update
    const handleSuccess = () => {
        setSelectedTask(null);
        setRefresh((previous) => previous + 1);
    };

    // Handle Cancel button
    const handleCancel = () => {
        setSelectedTask(null);
    };

    // Clear all search and filters
    const handleClearFilters = () => {
        setSearch("");
        setStatus("");
        setPriority("");
    };

    return (
        <div className="app">

            {/* Header Section */}
            <header className="header">
                <h1>Task Manager</h1>
                <p>Manage your daily tasks efficiently</p>
            </header>

            {/* Main Section */}
            <main className="container">

                <div className="top-section">
                    <h2>My Tasks</h2>

                    <button
                        className="add-button"
                        onClick={handleAddTask}
                    >
                        + Add New Task
                    </button>
                </div>

                {/* Add / Update Task Form */}
                <TaskForm
                    selectedTask={selectedTask}
                    onSuccess={handleSuccess}
                    onCancel={handleCancel}
                />

                {/* Search and Filter Section */}
                <section className="filter-section">

                    <input
                        type="text"
                        placeholder="Search tasks by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="">All Priority</option>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>

                    <button
                        type="button"
                        className="clear-filter-button"
                        onClick={handleClearFilters}
                    >
                        Clear Filters
                    </button>

                </section>

                {/* Task List */}
                <TaskList
                    onEdit={handleEdit}
                    refresh={refresh}
                    search={search}
                    status={status}
                    priority={priority}
                />

            </main>

            {/* Footer Section */}
            <footer className="app-footer">
                <p>
                    Task Manager Application
                    | React + Spring Boot + MySQL
                </p>
            </footer>

        </div>
    );
}

export default App;
