'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageLayout } from '@/components/layout/page-layout';
import { AppLogo } from '@/components/icons/app-logo';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

const formSchema = z.object({
  phone: z.string().regex(/^09\d{9}$/, { message: 'شماره موبایل معتبر نیست.' }),
});

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If user is already logged in, redirect to home
    if (localStorage.getItem('user')) {
      router.replace('/');
    }
  }, [router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phone: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null);
    const existingUser = localStorage.getItem(`user_${values.phone}`);

    if (existingUser) {
      // User found, "log them in" by setting the main user item
      localStorage.setItem('user', existingUser);
      // Here you would typically send an OTP code
      alert(`کد تایید برای شما ارسال شد. (شبیه‌سازی)`);
      router.replace('/');
    } else {
      // User not found
      setError('این شماره ثبت نشده است. لطفاً ابتدا ثبت‌نام کنید.');
    }
  }

  return (
    <PageLayout className="justify-center">
      <main className="p-4 sm:p-6">
        <Card className="w-full">
          <CardHeader className="items-center text-center">
            <AppLogo className="h-16 w-16 text-primary" />
            <CardTitle className="font-headline">ورود به یدک کار</CardTitle>
            <CardDescription>شماره موبایل خود را برای ورود وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>خطا</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>شماره تماس</FormLabel>
                      <FormControl>
                        <Input placeholder="مثال: 09123456789" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full !mt-6">
                  ارسال کد تایید
                </Button>
                <div className="text-center pt-2">
                  <Button variant="link" asChild>
                    <Link href="/signup">ثبت نام نکرده‌اید؟</Link>
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </PageLayout>
  );
}
