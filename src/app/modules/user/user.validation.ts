import { z } from 'zod';

const userValidationSchema = z.object({
    name: z.string({ error: 'Name is required' }).min(1, { error: 'Name is required' }),
    email: z.email({ error: 'Invalid email address' }).min(1, { error: 'Email is required' }),
    password: z.string({ error: 'Password is required' })
        .min(6, { error: 'Password must be at least 6 characters long' })
});

const loginSchema = userValidationSchema.pick({
    email: true,
    password: true,
});


const AuthValidation = {
    userValidationSchema,
    loginSchema,
};

export default AuthValidation;