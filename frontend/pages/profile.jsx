import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-2xl font-bold">Profile</h2>
          {user ? (
            <div className="mt-4">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <button onClick={logout} className="mt-4 px-4 py-2 bg-red-500 text-white rounded">Logout</button>
            </div>
          ) : (
            <p className="text-slate-600">No user data.</p>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
