import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, clearError } from '../store/userSlice';
import StudentRow from './UserCard';
import UserModal from './UserModal';

const UserList = () => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleAddStudent = () => {
    setEditingUser(null);
    setIsEdit(false);
    setShowModal(true);
  };

  const handleEditStudent = (student) => {
    setEditingUser(student);
    setIsEdit(true);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setIsEdit(false);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h2 text-primary">Student Management</h1>
          <button
            className="btn btn-primary"
            onClick={handleAddStudent}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add New Student
          </button>
        </div>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <strong>Error:</strong> {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => dispatch(clearError())}
              ></button>
            </div>
          )}

          {users.length === 0 ? (
            <div className="text-center py-5">
              <div className="text-muted">
                <i className="bi bi-people display-1"></i>
                <h3 className="mt-3">No students found</h3>
                <p>Click "Add New Student" to get started.</p>
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Username</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((student) => (
                    <StudentRow
                      key={student.id}
                      student={student}
                      onEdit={handleEditStudent}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <UserModal
            show={showModal}
            onHide={handleCloseModal}
            user={editingUser}
            isEdit={isEdit}
          />
        </div>
      </div>
    </div>
  );
};

export default UserList;
