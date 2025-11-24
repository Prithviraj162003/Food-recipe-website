import { useContext, useState } from 'react';
import { useRouter } from 'next/router';
import { AuthContext } from '../../context/AuthContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const router = useRouter();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await login(email, password);
      router.push('/recipes');
    } catch (err) {
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        <form onSubmit={submit} className="space-y-4">
          <input className="w-full p-3 border rounded" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
          <input className="w-full p-3 border rounded" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
          <button className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 text-white">{loading ? 'Logging...' : 'Login'}</button>
        </form>
      </div>
    </div>
  );
}
