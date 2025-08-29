'use server';

import { z } from 'zod';
import { reportCorrection } from '@/ai/flows/report-correction';

const CorrectionSchema = z.object({
  memberId: z.string(),
  correctionText: z.string().min(10, { message: 'Penjelasan koreksi minimal 10 karakter.' }),
  evidenceDataUri: z.string().refine(val => val.startsWith('data:'), {
    message: 'Bukti harus dalam format data URI yang valid.',
  }),
});

type State = {
  success: boolean;
  message: string;
}

export async function submitCorrection(prevState: State | undefined, formData: FormData): Promise<State> {
  const validatedFields = CorrectionSchema.safeParse({
    memberId: formData.get('memberId'),
    correctionText: formData.get('correctionText'),
    evidenceDataUri: formData.get('evidenceDataUri'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.flatten().fieldErrors.correctionText?.[0] || 'Input tidak valid.',
    };
  }

  try {
    const result = await reportCorrection(validatedFields.data);
    if (result.success) {
      return { success: true, message: result.message || 'Laporan koreksi berhasil dikirim.' };
    } else {
      return { success: false, message: result.message || 'Gagal mengirim laporan koreksi.' };
    }
  } catch (error) {
    console.error('Error submitting correction:', error);
    return { success: false, message: 'Terjadi kesalahan pada server. Coba lagi nanti.' };
  }
}
