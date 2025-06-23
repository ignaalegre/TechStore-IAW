'use client';

import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh(); // 🔄 actualiza la navbar
  };

  return (
    <button onClick={handleLogout} className="text-sm text-red-500 hover:underline">
      Cerrar sesión
    </button>
  );
}