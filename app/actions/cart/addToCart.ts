'use server';

import { db } from '@/lib/db';
import { authOptions } from '@/lib/authOptions';
import { getServerSession } from 'next-auth';

export async function addToCart(productId: number, quantity: number = 1) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { error: 'No autorizado', status: 401 };
  }

  if (productId <= 0 || quantity <= 0) {
    return { error: 'Datos inválidos', status: 400 };
  }

  const userId = session.user.id;

  try {
    let cart = await db.cart.findUnique({
      where: { userId },
    });

    // Si no tiene carrito, lo creamos
    if (!cart) {
      return {error: 'El usuario no tiene un carrito', status: 404};
    }

    // ✅ Verificamos si el producto ya está en el carrito
    const existingItem = await db.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    if (existingItem) {
      await db.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
        },
      });
    } else {
      await db.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
        },
      });
    }

    return { success: true };
  } catch (error) {
    console.error('❌ Error al agregar al carrito:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}