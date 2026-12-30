import { nativeApplicationVersion, nativeBuildVersion } from 'expo-application';
import * as Updates from 'expo-updates';

import { Text } from '@/components/ui/text';

// Only set when running a downloaded update, not the one embedded in the binary
const otaUpdateId = Updates.isEmbeddedLaunch
  ? null
  : Updates.updateId?.slice(0, 8);

export const Version = (props: React.ComponentProps<typeof Text>) => {
  return (
    <Text
      variant="muted"
      className="text-center text-xs font-normal"
      {...props}
    >
      Version {nativeApplicationVersion} • {nativeBuildVersion}
      {otaUpdateId && ` • ${otaUpdateId}`}
    </Text>
  );
};
