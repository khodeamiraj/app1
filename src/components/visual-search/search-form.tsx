'use client';

import { ChangeEvent, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { Camera, Image as ImageIcon, Loader2, X } from 'lucide-react';

interface SearchFormProps {
  formAction: (payload: FormData) => void;
  isPending: boolean;
  imagePreview: string | null;
  setImagePreview: (value: string | null) => void;
}

export function SearchForm({
  formAction,
  isPending,
  imagePreview,
  setImagePreview,
}: SearchFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(URL.createObjectURL(file));
        if (hiddenInputRef.current) {
          hiddenInputRef.current.value = reader.result as string;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (hiddenInputRef.current) {
        hiddenInputRef.current.value = '';
    }
  }

  return (
    <form action={formAction}>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Camera className="h-6 w-6 text-primary" />
            شناسایی بصری قطعه
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
            id="image-upload"
          />
          <Input
            type="hidden"
            name="photoDataUri"
            ref={hiddenInputRef}
          />
          
          {imagePreview ? (
            <div className="relative aspect-video w-full rounded-md border-2 border-dashed">
                <Image src={imagePreview} alt="Selected part" fill className="object-contain rounded-md" />
                 <Button type="button" variant="destructive" size="icon" className="absolute -top-3 -right-3 h-8 w-8 rounded-full" onClick={handleRemoveImage}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
          ) : (
            <label
              htmlFor="image-upload"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed p-12 text-center text-muted-foreground transition-colors hover:border-primary hover:bg-accent/20 hover:text-primary"
            >
              <ImageIcon className="h-12 w-12" />
              <span className="font-semibold">برای بارگذاری تصویر ضربه بزنید</span>
              <span className="text-xs">PNG, JPG, or WEBP</span>
            </label>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={!imagePreview || isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                در حال شناسایی...
              </>
            ) : (
              'شناسایی قطعه'
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
