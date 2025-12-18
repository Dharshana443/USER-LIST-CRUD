import React, { createContext, useState, useContext, useEffect } from 'react';
import * as api from '../services/api';

const UserContext = createContext();

export const useUsers = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (user) => {
    try {
      const response = await api.createUser(user);
      setUsers([...users, response.data]);
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };

  const updateUser = async (id, updatedUser) => {
    try {
      const response = await api.updateUser(id, updatedUser);
      setUsers(users.map(user => user.id === id ? response.data : user));
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const removeUser = async (id) => {
    try {
      await api.deleteUser(id);
      setUsers(users.filter(user => user.id !== id));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <UserContext.Provider value={{ users, loading, addUser, updateUser, removeUser, fetchUsers }}>
      {children}
    </UserContext.Provider>
  );
};