import { getUiState } from '@bearstudio/ui-state';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useRefreshOnFocus } from '@/hooks/use-refresh-on-focus';
import { api } from '@/lib/hey-api/api';

import { IconBookOpenFill } from '@/components/icons/generated';
import { Card, CardBody } from '@/components/ui/card';
import { Divider } from '@/components/ui/divider';
import { EmptyState } from '@/components/ui/empty-state';
import { ErrorState } from '@/components/ui/error-state';
import { FullLoader } from '@/components/ui/full-loader';
import { Text } from '@/components/ui/text';

import { BookCover } from '@/features/books/book-cover';
import { ViewSafeScrollContent } from '@/layout/view-safe-scroll-content';

export const ViewBook = (props: { bookId: string }) => {
  const { t } = useTranslation(['books']);

  const bookOptions = api.bookGetByIdOptions({ path: { id: props.bookId } });
  const book = useQuery(bookOptions);
  useRefreshOnFocus(bookOptions.queryKey);

  const ui = getUiState((set) => {
    // Offline, the first load is paused and would stay pending forever.
    if (book.isPending && book.isPaused) return set('error');
    if (book.isPending) return set('pending');
    if (book.error?.code === 'NOT_FOUND') return set('not-found');
    // Keep showing the loaded book when a refetch fails.
    if (book.isLoadingError) return set('error');

    return set('default', {
      data: book.data,
    });
  });

  return (
    <ViewSafeScrollContent withHeader>
      {ui
        .match('pending', () => <FullLoader />)
        .match('error', () => (
          <ErrorState
            title={t('books:detail.error')}
            onRetry={() => {
              void book.refetch();
            }}
          />
        ))
        .match('not-found', () => (
          <EmptyState
            icon={IconBookOpenFill}
            title={t('books:detail.notFound')}
            description={t('books:detail.notFoundDescription')}
          />
        ))
        .match('default', ({ data }) => (
          <View className="flex-col gap-4 md:flex-row md:items-start">
            <View className="md:flex-1">
              <Card>
                <CardBody className="py-1">
                  <View className="flex flex-row px-4 py-3">
                    <Text
                      className="flex-1 text-sm font-medium"
                      variant="muted"
                    >
                      {t('books:common.title')}
                    </Text>
                    <Text className="flex-2 text-sm font-medium">
                      {data.title}
                    </Text>
                  </View>
                  <Divider />
                  <View className="flex flex-row px-4 py-3">
                    <Text
                      className="flex-1 text-sm font-medium"
                      variant="muted"
                    >
                      {t('books:common.author')}
                    </Text>
                    <Text className="flex-2 text-sm font-medium">
                      {data.author}
                    </Text>
                  </View>
                  <Divider />
                  <View className="flex flex-row px-4 py-3">
                    <Text
                      className="flex-1 text-sm font-medium"
                      variant="muted"
                    >
                      {t('books:common.genre')}
                    </Text>
                    <Text className="flex-2 text-sm font-medium">
                      {data.genre?.name ?? 'Unknown'}
                    </Text>
                  </View>
                  <Divider />
                  <View className="flex flex-row px-4 py-3">
                    <Text
                      className="flex-1 text-sm font-medium"
                      variant="muted"
                    >
                      {t('books:common.publisher')}
                    </Text>
                    <Text className="flex-2 text-sm font-medium">
                      {data.publisher?.toString() ?? 'Unknown'}
                    </Text>
                  </View>
                </CardBody>
              </Card>
            </View>
            <View className="items-center">
              <BookCover book={data} className="w-40 md:w-56" />
            </View>
          </View>
        ))
        .exhaustive()}
    </ViewSafeScrollContent>
  );
};
