import {z} from 'zod';
    
export const envSchema = z.object({
    DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
});

export function getValidatedEnv() {
    const runtimeConfig = useRuntimeConfig();
    const parsed = envSchema.safeParse({
        DATABASE_URL: runtimeConfig.DATABASE_URL,
    });
    if (!parsed.success) {
        console.error('❌ Invalid environment variables:', parsed.error.format());
        throw new Error('Invalid environment variables');
    }
    return parsed.data;
}
