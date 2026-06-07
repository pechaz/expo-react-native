import { useEffect } from 'react';
import * as Localization from 'expo-localization';
import { I18nManager } from 'react-native';

export function useRtlSetup() {
  useEffect(() => {
    const locale = Localization.getLocales()[0];
    const shouldUseRtl = locale?.textDirection === 'rtl';

    if (shouldUseRtl !== I18nManager.isRTL) {
      I18nManager.allowRTL(shouldUseRtl);
      I18nManager.forceRTL(shouldUseRtl);
    }
  }, []);
}
