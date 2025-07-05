'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';

export async function getCart() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { error: 'No autorizado', status: 401 };
  }

  try {
    const cart = await db.cart.findUnique({
      where: {
        userId: session.user.id,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      return {error: 'El usuario no tiene un carrito', status: 404};
    }
    
    return { data: cart };
  } catch (error) {
    console.error('Error al obtener el carrito:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}
