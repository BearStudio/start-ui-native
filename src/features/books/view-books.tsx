import { getUiState } from '@bearstudio/ui-state';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { useRefreshOnFocus } from '@/hooks/use-refresh-on-focus';
import { api } from '@/lib/hey-api/api';
import type { BookGetAllResponse } from '@/lib/hey-api/generated';
import { useResponsiveValue } from '@/lib/responsive';

import { IconBookOpenFill } from '@/components/icons/generated';
import { EmptyState } from '@/components/ui/empty-state';
import { ErrorState } from '@/components/ui/error-state';
import { List } from '@/components/ui/list';
import { Skeleton } from '@/components/ui/skeleton';

import {
  BOOK_COVER_ASPECT_RATIO,
  BookCover,
} from '@/features/books/book-cover';

const BOOKS_NUM_COLUMNS = {
  default: 2,
  sm: 3,
  md: 4,
  lg: 5,
} as const;

export const ViewBooks = () => {
  const { t } = useTranslation(['books']);
  const numColumns = useResponsiveValue(BOOKS_NUM_COLUMNS);
  useRefreshOnFocus(api.bookGetAllInfiniteQueryKey());

  const books = useInfiniteQuery({
    ...api.bookGetAllInfiniteOptions(),
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: {},
  });

  const ui = getUiState((set) => {
    // Offline, the first load is paused: show the error instead of the loader.
    if (books.isPending && !books.isPaused) return set('pending');
    // Not based on the status: keep the loaded books when a refetch or the
    // next page fails.
    if (!books.data) return set('error');

    // Spreading hey-api infinite options with extra page-param fields
    // drops page-item inference in TanStack Query 5.108+.
    const pages = books.data.pages as BookGetAllResponse[];
    if (!pages[0]?.total) return set('empty');

    return set('default', {
      data: pages.flatMap((page) => page.items),
    });
  });

  return (
    <View className="relative flex-1">
      {ui
        .match('pending', () => (
          <View className="flex-row flex-wrap px-safe-offset-2 pb-safe md:px-safe-offset-4">
            {Array.from({ length: numColumns * 2 }, (_, i) => i).map(
              (index) => (
                <View
                  key={index}
                  className="p-2"
                  style={{ width: `${100 / numColumns}%` }}
                >
                  <Skeleton
                    className="w-full rounded-sm"
                    style={{ aspectRatio: BOOK_COVER_ASPECT_RATIO }}
                  />
                </View>
              )
            )}
          </View>
        ))
        .match('error', () => (
          <ErrorState
            title={t('books:list.error')}
            onRetry={() => {
              void books.refetch();
            }}
          />
        ))
        .match('empty', () => (
          <EmptyState
            icon={IconBookOpenFill}
            title={t('books:list.empty')}
            description={t('books:list.emptyDescription')}
          />
        ))
        .match('default', ({ data }) => (
          <List
            data={data}
            keyExtractor={(item) => item.id}
            numColumns={BOOKS_NUM_COLUMNS}
            renderItem={({ item }) => (
              <Link
                asChild
                href={{
                  pathname: '/books/[id]',
                  params: { id: item.id, title: item.title },
                }}
              >
                <Link.Trigger>
                  <Pressable style={{ padding: 8, flex: 1 }}>
                    <BookCover book={item} />
                  </Pressable>
                </Link.Trigger>
                <Link.Preview />
              </Link>
            )}
            onEndReached={() => {
              if (!books.hasNextPage || books.isFetchingNextPage) {
                return;
              }
              books.fetchNextPage();
            }}
            ListFooterComponent={
              books.isFetchingNextPage ? <ActivityIndicator /> : undefined
            }
          />
        ))
        .exhaustive()}
    </View>
  );
};
