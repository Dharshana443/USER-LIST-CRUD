import React, { useState, useEffect } from 'react';
import { useUsers } from '../context/UserContext';

const UserModal = ({ user, viewMode, onClose }) => {
  const { addUser, updateUser } = useUsers();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: ''
  });

  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData({ name: '', phone: '', email: '', location: '' });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user) {
      updateUser(user.id, formData);
    } else {
      addUser(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{viewMode ? 'View User' : (user ? 'Edit User' : 'Add New User')}</h3>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              readOnly={viewMode}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Phone:</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              readOnly={viewMode}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              readOnly={viewMode}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Location:</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              readOnly={viewMode}
              required
            />
          </div>
          
          {!viewMode && (
            <div className="modal-actions">
              <button type="submit" className="btn-save">
                {user ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={onClose} className="btn-cancel">
                Cancel
              </button>
            </div>
          )}
          
          {viewMode && (
            <div className="modal-actions">
              <button type="button" onClick={onClose} className="btn-close">
                Close
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default UserModal;