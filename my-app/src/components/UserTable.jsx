import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../features/users/usersSlice';
import UserRow from './UserRow';

const UserTable = () => {
    const dispatch = useDispatch();
    const { list: users, loading, error } = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto shadow-md rounded-lg relative">
            {/* Show a subtle loading overlay only if fetching initial list or if strictly needed, 
                but we let local rows handle their own loading state for actions.
                We only show this big spinner if we have NO users and are loading (initial fetch). */}
            {loading && users.length === 0 && (
                 <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
            )}

            {/* If we have users, show the table (even if reloading/background updating) */}
            {users.length > 0 && (
                <table className="min-w-full bg-white text-gray-800">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-sm">ID</th>
                            <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-sm">Name</th>
                            <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-sm">Username</th>
                            <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-sm">Email</th>
                            <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-sm">Phone</th>
                            <th className="py-3 px-4 text-center font-semibold uppercase tracking-wider text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {users.map((user) => (
                            <UserRow key={user.id} user={user} />
                        ))}
                    </tbody>
                </table>
            )}
            
            {!loading && users.length === 0 && (
                <div className="text-center py-6 text-gray-500 bg-white">
                    No users found.
                </div>
            )}
        </div>
    );
};

export default UserTable;
