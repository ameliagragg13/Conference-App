import { useState } from 'react';
import './Dashboard.css';

function AddSessionForm({ onAdd, onCancel }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        time: '',
        room: '',
        category: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(formData);
    };

    return (
        <form className="edit-session-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Add New Session</h2> 
            
            <div className="form-group">
                <label htmlFor="title">Title:</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="category">Category:</label>
                <input
                    type="text"
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="time">Time:</label>
                <input
                    type="text"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    maxLength={5}
                    placeholder="09:00"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="room">Room:</label>
                <input
                    type="text"
                    id="room"
                    name="room" 
                    value={formData.room}
                    onChange={handleChange}
                    required
                />  
            </div>

            <div className="form-group">
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    required
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-save-session">Add Session</button>
                <button type="button" className="btn-cancel-edit" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}

export default AddSessionForm;