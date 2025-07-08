'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { productSchema } from '@/lib/validators/productSchema';
import { cloudinary } from '@/lib/cloudinary';
import { Readable } from 'stream';
export async function createProduct(formData: FormData) {

    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role != 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    const rawData = {
        name: formData.get('name'),
        manufacturer: formData.get('manufacturer'),
        model: formData.get('model'),
        description: formData.get('description'),
        price: formData.get('price'),
        categoryId: formData.get('categoryId'),
    };

    const result = productSchema.safeParse(rawData);

    if (!result.success) {
        return {
            error: 'Datos inválidos',
            details: result.error.format(),
        };
    }

    const imageFile = formData.get('image') as File;

    if (!imageFile || typeof imageFile === 'string') {
        return { error: 'Imagen inválida' };
    }

    const { name, manufacturer, model, description, price, categoryId } = result.data;

    try {
        const buffer = await imageFile.arrayBuffer();
        const stream = Readable.from(Buffer.from(buffer));

        const uploadResult = await new Promise<{ public_id: string }>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "productos",
                    resource_type: "image",
                },
                (error, result) => {
                    if (error || !result) return reject(error);
                    resolve(result);
                }
            );

            stream.pipe(uploadStream);
        });

        const newProduct = await db.product.create({
            data: {
                name,
                manufacturer,
                model,
                description,
                price,
                categoryId,
                image: uploadResult.public_id, // Guardamos el public_id
            },
        });

        revalidatePath('/admin/products');
        return { success: true };
    } catch (error) {
        console.error('Error al crear producto:', error);
        return { error: 'Error interno al crear el producto.' };
    }
}