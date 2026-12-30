import { useMutation } from '@tanstack/react-query';
import { Share, ShareContent, ShareOptions } from 'react-native';
import { toast } from 'sonner-native';

type ShareVariables = {
  content: ShareContent;
  options?: ShareOptions;
};

export const useShare = () => {
  return useMutation({
    mutationKey: ['share'],
    // The share sheet opens offline too: do not wait for the network.
    networkMode: 'always',
    mutationFn: ({ content, options }: ShareVariables) =>
      Share.share(content, options),
    onError: (error) => {
      toast.error(error instanceof Error ? error.name : 'Share failed');
    },
  });
};
