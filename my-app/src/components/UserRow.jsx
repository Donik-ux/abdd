import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateUser, deleteUser } from '../features/users/usersSlice';

const UserRow = ({ user }) => {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user.name);
    const [status, setStatus] = useState('idle'); // 'idle', 'saving', 'deleting'

    const handleEditClick = () => {
        setIsEditing(true);
        setName(user.name);
    };

    const handleCancelClick = () => {
        setIsEditing(false);
        setName(user.name);
        setStatus('idle');
    };

    const handleSaveClick = () => {
        if (!name.trim()) return;

        setStatus('saving');
        dispatch(updateUser({ ...user, name }))
            .unwrap()
            .then(() => {
                setIsEditing(false);
                setStatus('idle');
            })
            .catch((err) => {
                alert(`Failed to update: ${err.message}`);
                setStatus('idle');
            });
    };

    const handleDeleteClick = () => {
        if (window.confirm('Уволить сотрудника?')) {
            setStatus('deleting');
            dispatch(deleteUser(user.id))
                .unwrap()
                .catch((err) => {
                    alert(`Failed to delete: ${err.message}`);
                    setStatus('idle');
                });
        }
    };

    return (
        <tr className="hover:bg-gray-50 transition duration-200">
            <td className="py-3 px-4 text-sm">{user.id}</td>
            <td className="py-3 px-4 text-sm font-medium">
                {isEditing ? (
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`border p-1 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${
                            status === 'saving' ? 'bg-gray-100 text-gray-500' : 'bg-white text-gray-900'
                        }`}
                        disabled={status === 'saving'}
                    />
                ) : (
                    user.name
                )}
            </td>
            <td className="py-3 px-4 text-sm text-gray-600">{user.username}</td>
            <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
            <td className="py-3 px-4 text-sm text-gray-600">{user.phone}</td>
            <td className="py-3 px-4 text-center space-x-2">
                {isEditing ? (
                    <>
                        <button
                            onClick={handleSaveClick}
                            disabled={status === 'saving'}
                            className={`px-3 py-1 rounded-sm text-xs uppercase font-bold tracking-wide transition ${
                                status === 'saving'
                                    ? 'bg-gray-400 text-white cursor-not-allowed'
                                    : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                        >
                            {status === 'saving' ? 'Saving...' : 'Save'}
                        </button>
                        <button
                            onClick={handleCancelClick}
                            disabled={status === 'saving'}
                            className="bg-gray-300 text-gray-700 px-3 py-1 rounded-sm text-xs uppercase font-bold tracking-wide hover:bg-gray-400 transition"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={handleEditClick}
                            disabled={status === 'deleting'}
                            className={`px-3 py-1 rounded-sm text-xs uppercase font-bold tracking-wide transition ${
                                status === 'deleting'
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-yellow-500 text-white hover:bg-yellow-600'
                            }`}
                        >
                            Edit
                        </button>
                        <button
                            onClick={handleDeleteClick}
                            disabled={status === 'deleting'}
                            className={`px-3 py-1 rounded-sm text-xs uppercase font-bold tracking-wide transition ${
                                status === 'deleting'
                                    ? 'bg-red-400 text-white cursor-not-allowed'
                                    : 'bg-red-600 text-white hover:bg-red-700'
                            }`}
                        >
                            {status === 'deleting' ? 'Deleting...' : 'Fire'}
                        </button>
                    </>
                )}
            </td>
        </tr>
    );
};

export default UserRow;
