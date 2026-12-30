import * as Updates from 'expo-updates';
import { useEffect, useEffectEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { AppState } from 'react-native';
import { toast } from 'sonner-native';

import { Button } from '@/components/ui/button';

import { useThemedStyle } from '@/features/theme/use-themed-style';

const UPDATE_TOAST_ID = 'app-update';

const downloadUpdate = async () => {
  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable || update.isRollBackToEmbedded) {
      await Updates.fetchUpdateAsync();
    }
  } catch {
    // Offline, or development client. The next foreground will try again.
  }
};

/**
 * Offers to restart the app once an OTA update is downloaded.
 * When dismissed, the update is applied on the next cold start.
 */
export const UpdateToast = () => {
  const { t } = useTranslation(['updates']);
  const { backgroundColor, color } = useThemedStyle();
  const { isUpdatePending } = Updates.useUpdates();

  // expo-updates already checks on cold start, this covers the return from background
  useEffect(() => {
    if (__DEV__ || !Updates.isEnabled || isUpdatePending) {
      return;
    }

    // iOS also goes inactive → active for system dialogs, which should not trigger a check
    let wasInBackground = false;
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') {
        wasInBackground = true;
      } else if (state === 'active' && wasInBackground) {
        wasInBackground = false;
        downloadUpdate();
      }
    });

    return () => subscription.remove();
  }, [isUpdatePending]);

  const restart = async () => {
    try {
      await Updates.reloadAsync({
        reloadScreenOptions: { backgroundColor, spinner: { color } },
      });
    } catch (error) {
      console.warn('[expo-updates] reload failed', error);
      toast.dismiss(UPDATE_TOAST_ID);
      toast.error(t('updates:error'));
    }
  };

  // Effect event: a theme or language change must not bring back a dismissed toast
  const showToast = useEffectEvent(() => {
    toast(t('updates:title'), {
      id: UPDATE_TOAST_ID,
      description: t('updates:description'),
      duration: Infinity,
      action: (
        <Button size="sm" onPress={restart}>
          {t('updates:restart')}
        </Button>
      ),
      cancel: (
        <Button
          size="sm"
          variant="ghost"
          onPress={() => toast.dismiss(UPDATE_TOAST_ID)}
        >
          {t('updates:later')}
        </Button>
      ),
    });
  });

  useEffect(() => {
    if (isUpdatePending) {
      showToast();
    }
  }, [isUpdatePending]);

  return null;
};
