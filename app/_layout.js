import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack
        screenOptions={{
            headerStyle: { backgroundColor: "#eba9ffff" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
            
        }}
        />
    );
    }