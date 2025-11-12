import React from 'react';
import { User, UserStatus, UserRole } from '../../types';

interface UserManagementProps {
  users: User[];
  updateUserStatus: (userId: string, status: UserStatus) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, updateUserStatus }) => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-primary">User Management</h1>
            {users.length === 0 ? (
                <div className="text-center py-16 bg-surface rounded-lg shadow-md">
                    <h3 className="text-2xl font-semibold text-text">No Users Found</h3>
                    <p className="text-gray-500 mt-2">There are currently no registered users on the platform.</p>
                </div>
            ) : (
                <div className="bg-surface rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member Since</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                            <div className="text-sm text-gray-500">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === UserStatus.ACTIVE ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            {user.role !== UserRole.ADMIN && (
                                                <button 
                                                    onClick={() => updateUserStatus(user.id, user.status === UserStatus.ACTIVE ? UserStatus.SUSPENDED : UserStatus.ACTIVE)}
                                                    className={`font-semibold py-1 px-3 rounded-md transition-colors shadow-sm ${user.status === UserStatus.ACTIVE ? 'text-white bg-secondary hover:bg-secondary-dark' : 'text-white bg-sky-500 hover:bg-sky-600'}`}
                                                >
                                                    {user.status === UserStatus.ACTIVE ? 'Suspend' : 'Activate'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;