import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../store/userSlice';

const StudentRow = ({ student, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteUser(student.id));
    }
  };

  return (
    <tr>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.email}</td>
      <td>{student.username}</td>
      <td>{student.phone}</td>
      <td>
        <div className="btn-group" role="group">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => onEdit(student)}
          >
            <i className="bi bi-pencil-square me-1"></i>
            Edit
          </button>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={handleDelete}
          >
            <i className="bi bi-trash me-1"></i>
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default StudentRow;
