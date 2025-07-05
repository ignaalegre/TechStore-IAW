'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';

export async function removeFromCart(productId : number , quantity : number) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { error: 'No autorizado', status: 401 };
  }

  if (productId <= 0 || quantity <= 0) {
    return { error: 'ID de producto inválido', status: 400 };
  }

  try {
    const cart = await db.cart.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!cart) {
      return { error: 'El usuario no tiene un carrito', status: 404 };
    }

    const existingItem = await db.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: productId,
      },
    });

    if (!existingItem) {
      return { error: 'El producto no está en el carrito', status: 404 };
    }

    const newQuantity = existingItem.quantity - quantity;

    if (newQuantity <= 0) {
      // Eliminar el ítem completamente
      await db.cartItem.delete({
        where: { id: existingItem.id },
      });
    } else {
      // Actualizar la cantidad
      await db.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
      });
    }

    return { success: true };
  } catch (error) {
    console.error('Error al eliminar producto del carrito:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}