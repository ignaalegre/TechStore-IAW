import NextAuth from 'next-auth';

declare module 'next-auth' {
    interface Session {
        user: {
            id: number;
            role: 'ADMIN' | 'CLIENT';
            email: string;
        };
    }

    interface User {
        id: number;
        role: 'ADMIN' | 'CLIENT';
        email: string;
        password: string;
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        id: number;
        role: 'ADMIN' | 'CLIENT';
    }
}