'use client';

import { useState } from 'react';
import { registerClient } from '@/app/actions/registerClient'; // importás la server action
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        try {
            await registerClient(email, password);
            router.push('/login');
        } catch (err: any) {
            setError(err.message || 'Error en el registro');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Registro</h1>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
            />
            <button type="submit">Registrarse</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
}

