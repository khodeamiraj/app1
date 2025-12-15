'use client';

import { useActionState, useEffect, useState } from 'react';
import { handleImageUpload, initialState } from './actions';
import { Header } from '@/components/layout/header';
import { PageLayout } from '@/components/layout/page-layout';
import { SearchForm } from '@/components/visual-search/search-form';
import { SearchResults } from '@/components/visual-search/search-results';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function VisualSearchPage() {
  const [pageKey, setPageKey] = useState(0);

  // This is a workaround to re-mount the component and reset useActionState
  const handleReset = () => {
    setPageKey(prevKey => prevKey + 1);
  };

  return (
    <div key={pageKey}>
      <VisualSearchContent onReset={handleReset} />
    </div>
  );
}

function VisualSearchContent({ onReset }: { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(handleImageUpload, initialState);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <PageLayout>
      <Header />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        {state.success && state.result ? (
          <SearchResults result={state.result} onReset={onReset} />
        ) : (
          <div className="space-y-4">
            {state.error && !isPending && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                </Alert>
            )}
            <SearchForm
              formAction={formAction}
              isPending={isPending}
              imagePreview={imagePreview}
              setImagePreview={setImagePreview}
            />
          </div>
        )}
      </main>
    </PageLayout>
  );
}
