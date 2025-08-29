'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { submitCorrection } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  correctionText: z.string().min(10, {
    message: "Penjelasan harus memiliki setidaknya 10 karakter.",
  }),
  evidence: z.any().refine(files => files?.length == 1, "Bukti pendukung diperlukan."),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Kirim Laporan
    </Button>
  );
}

export default function CorrectionForm({ memberId }: { memberId: string }) {
  const [open, setOpen] = useState(false);
  const [evidenceDataUri, setEvidenceDataUri] = useState('');
  const [formKey, setFormKey] = useState(Date.now()); // To reset form
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const [state, formAction] = useFormState(submitCorrection, undefined);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      correctionText: "",
      evidence: undefined,
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEvidenceDataUri(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
    form.setValue('evidence', event.target.files);
  };
  
  useEffect(() => {
    if (state) {
      toast({
        title: state.success ? 'Berhasil!' : 'Gagal!',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
      if (state.success) {
        setOpen(false);
        form.reset();
        setFormKey(Date.now()); // Force re-render of form with new key
        setEvidenceDataUri('');
      }
    }
  }, [state, toast, form]);


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-xl w-full">Form Koreksi</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Laporkan Koreksi Data</DialogTitle>
          <DialogDescription>
            Ajukan koreksi jika Anda menemukan data yang tidak akurat. Mohon sertakan bukti pendukung yang jelas.
          </DialogDescription>
        </DialogHeader>
        <form
          key={formKey}
          ref={formRef}
          action={formAction}
        >
          <Form {...form}>
            <div className="grid gap-4 py-4">
              <input type="hidden" name="memberId" value={memberId} />
              <input type="hidden" name="evidenceDataUri" value={evidenceDataUri} />

              <FormField
                control={form.control}
                name="correctionText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Penjelasan Koreksi</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Jelaskan bagian mana yang tidak akurat dan bagaimana seharusnya..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="evidence"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bukti Pendukung</FormLabel>
                    <FormControl>
                       <Input type="file" onChange={handleFileChange} accept="image/*,application/pdf" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Form>
        </form>
         <DialogFooter>
            <DialogClose asChild>
                <Button variant="ghost">Batal</Button>
            </DialogClose>
            <Button onClick={() => formRef.current?.requestSubmit()}>
                <SubmitButton />
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
