import { z } from "zod";

export const registerSchema = z.object({
    email: z.string().email({ message: "Email inválido" }),
    password: z.string().min(1, { message: "La contraseña debe tener al menos 1 caracter" }),
    name: z.string().min(1, { message: "El nombre es obligatorio" }),
    surname: z.string().min(1, { message: "El apellido es obligatorio" }),
});