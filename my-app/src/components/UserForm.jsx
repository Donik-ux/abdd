import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../features/users/usersSlice';

const UserForm = () => {
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.users);
    const [formData, setFormData] = useState({ name: '', username: '', email: '', phone: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addUser(formData))
            .unwrap()
            .then(() => {
                setFormData({ name: '', username: '', email: '', phone: '' });
                alert('User added successfully!');
            })
            .catch((err) => {
                alert('Failed to add user: ' + err.message);
            });
    };

    const inputs = [
        { name: 'name', placeholder: 'Full Name', type: 'text' },
        { name: 'username', placeholder: 'Username', type: 'text' },
        { name: 'email', placeholder: 'Email Address', type: 'email' },
        { name: 'phone', placeholder: 'Phone Number', type: 'text' },
    ];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Add New User</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inputs.map((input) => (
                    <input
                        key={input.name}
                        type={input.type}
                        name={input.name}
                        placeholder={input.placeholder}
                        value={formData[input.name]}
                        onChange={handleChange}
                        className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
                        required
                    />
                ))}
                <button
                    type="submit"
                    disabled={loading}
                    className={`md:col-span-2 py-2 px-4 rounded transition duration-300 font-semibold text-white ${
                        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    {loading ? 'Adding...' : 'Add User'}
                </button>
            </form>
        </div>
    );
};

export default UserForm;
