"use server"
import toast from "react-hot-toast";
import { markNotificationAsRead } from "./markNotificationAsRead";
import { revalidatePath } from "next/cache";

export const markAsRead = async (formData: FormData) => {
    try {

        await markNotificationAsRead(formData);

    } catch (err) {
        console.error("Error al marcar la notificación como leída:", err);
        toast.error("Error al marcar la notificación como leída");
    }
};
