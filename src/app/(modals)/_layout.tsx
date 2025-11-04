// Modal layout for player and other modals
import { Stack } from "expo-router";
import { THEME } from "../../constants/theme";
import { Screen } from "src/constants/router";

export default function ModalLayout() {
  return (
    <Stack
      screenOptions={{
        presentation: "modal",
        contentStyle: {
          borderTopStartRadius: THEME.borderRadius.lg,
          borderTopEndRadius: THEME.borderRadius.lg,
        },
      }}
    >
      <Stack.Screen
        name={Screen.PLAYER}
        options={{
          title: "Now Playing",
          headerShown: false,
          headerBackTitle: "Close",
        }}
      />
    </Stack>
  );
}
