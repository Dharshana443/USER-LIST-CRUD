import React, { useState } from 'react';
import { useUsers } from '../context/UserContext';
import UserModal from './UserModal';

const UserList = () => {
  const { users, loading, removeUser } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState(false);

  const handleView = (user) => {
    setSelectedUser(user);
    setViewMode(true);
    setModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setViewMode(false);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      removeUser(id);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container">
      <h2>User List</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{user.location}</td>
              <td>
                <button onClick={() => handleView(user)} className="btn-view">View</button>
                <button onClick={() => handleEdit(user)} className="btn-edit">Edit</button>
                <button onClick={() => handleDelete(user.id)} className="btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <button 
        onClick={() => {
          setSelectedUser(null);
          setViewMode(false);
          setModalOpen(true);
        }} 
        className="btn-add"
      >
        Add New User
      </button>

      {modalOpen && (
        <UserModal
          user={selectedUser}
          viewMode={viewMode}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

export default UserList;