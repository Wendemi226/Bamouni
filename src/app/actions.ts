'use server';

import { z } from 'zod';

const tributeSchema = z.object({
  name: z.string().min(2, { message: 'Le nom doit contenir au moins 2 caractères.' }),
  message: z.string().min(10, { message: 'Le message doit contenir au moins 10 caractères.' }),
});

const newsletterSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse e-mail valide." }),
});

export async function submitTribute(data: { name: string, message: string }) {
  try {
    const validatedFields = tributeSchema.safeParse(data);

    if (!validatedFields.success) {
      const errorMessages = validatedFields.error.errors.map(e => e.message).join(', ');
      return { success: false, message: errorMessages };
    }

    // In a real application, you would save validatedFields.data to a database.
    console.log('New tribute received:', validatedFields.data);

    // Revalidate path if you were displaying tributes dynamically
    // revalidatePath('/');

    return { success: true, message: 'Tribute submitted successfully' };
  } catch (error) {
    console.error('Error submitting tribute:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}


export async function subscribeToNewsletter(data: { email: string }) {
  try {
    const validatedFields = newsletterSchema.safeParse(data);

    if (!validatedFields.success) {
      const errorMessages = validatedFields.error.errors.map(e => e.message).join(', ');
      return { success: false, message: errorMessages };
    }

    // In a real application, you would save this email to your mailing list.
    console.log('New newsletter subscription:', validatedFields.data.email);

    return { success: true, message: 'Subscribed to newsletter successfully' };
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
