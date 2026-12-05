import { Link } from "expo-router";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui/app-text";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-surface-muted px-4">
      <AppText>Welcome to BNB.</AppText>
      {__DEV__ && (
        <Link href="/design-system" asChild>
          <Pressable className="min-h-touch justify-center rounded-pill border border-divider bg-surface px-4 press-feedback">
            <AppText variant="caption">Design system</AppText>
          </Pressable>
        </Link>
      )}
    </View>
  );
}
