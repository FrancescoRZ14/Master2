import React, { useEffect, useState } from 'react';
import { getTasks } from '../services/api';
import '../styles/Modules.css';

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        getTasks('mock_token').then(data => setTasks(data));
    }, []);

    return (
        <div>
            <div className="page-header">
                <h2>Suivi de Production (Tâches)</h2>
                <button className="btn btn-primary">
                    <span>+</span> Nouvelle Tâche
                </button>
            </div>

            <div className="kanban-board">
                {['To Do', 'In Progress', 'Done'].map(status => (
                    <div key={status} className="kanban-column">
                        <div className="kanban-header">{status}</div>
                        {tasks.filter(t => t.status === status).map(task => (
                            <div key={task._id} className="kanban-card">
                                <h4>{task.title}</h4>
                                <div className="kanban-meta">
                                    Assigné à: {task.assignedTo?.name || 'Personne'}
                                </div>
                            </div>
                        ))}
                        {tasks.filter(t => t.status === status).length === 0 && (
                            <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '0.8rem', fontStyle: 'italic' }}>Aucune tâche</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TasksPage;
