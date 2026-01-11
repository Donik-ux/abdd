import React from 'react';
import UserForm from '../components/UserForm';
import UserTable from '../components/UserTable';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Admin Dashboard</h1>
                    <p className="text-gray-600">Manage your users efficiently</p>
                </header>
                
                <UserForm />
                
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">User List</h2>
                    <UserTable />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
