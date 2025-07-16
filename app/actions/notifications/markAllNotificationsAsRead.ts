// app/actions/notifications/markAllNotificationsAsRead.ts
"use server";

import { revalidatePath } from "next/cache";
import { markNotificationAsRead } from "./markNotificationAsRead";

export async function markAllNotificationsAsRead(formData: FormData): Promise<void> {
    const idsRaw = formData.getAll("notificationIds");

    for (const id of idsRaw) {
        if (typeof id === "string") {
            const formDataS = new FormData();
            formDataS.append("notificationId", id);
            await markNotificationAsRead(formDataS);
        }
    }

}
