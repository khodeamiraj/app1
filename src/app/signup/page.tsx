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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageLayout } from '@/components/layout/page-layout';
import { AppLogo } from '@/components/icons/app-logo';
import { useRouter } from 'next/navigation';
import { provinces } from '@/lib/provinces';
import { useEffect } from 'react';
import Link from 'next/link';

const formSchema = z.object({
  name: z.string().min(2, { message: 'نام باید حداقل ۲ حرف داشته باشد.' }),
  phone: z.string().regex(/^09\d{9}$/, { message: 'شماره موبایل معتبر نیست.' }),
  province: z.string({ required_error: 'لطفا استان خود را انتخاب کنید.' }),
});

export default function SignupPage() {
  const router = useRouter();

  useEffect(() => {
    // If user is already registered, redirect to home
    if (localStorage.getItem('user')) {
      router.replace('/');
    }
  }, [router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    localStorage.setItem('user', JSON.stringify(values));
    // Save a reference to the user by phone for the login page
    localStorage.setItem(`user_${values.phone}`, JSON.stringify(values));
    // Here you would typically send an OTP code
    alert(`کد تایید برای شما ارسال شد. (شبیه‌سازی)`);
    router.replace('/');
  }

  return (
    <PageLayout className="justify-center">
      <main className="p-4 sm:p-6">
        <Card className="w-full">
          <CardHeader className="items-center text-center">
            <AppLogo className="h-16 w-16 text-primary" />
            <CardTitle className="font-headline">به یدک کار خوش آمدید</CardTitle>
            <CardDescription>برای ادامه لطفا اطلاعات خود را وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>نام و نام خانوادگی</FormLabel>
                      <FormControl>
                        <Input placeholder="مثال: علی محمدی" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
                <FormField
                  control={form.control}
                  name="province"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>استان</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="استان خود را انتخاب کنید" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {provinces.map(province => (
                            <SelectItem key={province} value={province}>{province}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full !mt-6">
                  ثبت نام و ورود
                </Button>
                <div className="text-center pt-2">
                  <Button variant="link" asChild>
                    <Link href="/login">قبلاً ثبت نام کرده‌ام</Link>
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
