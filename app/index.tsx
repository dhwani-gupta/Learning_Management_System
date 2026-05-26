import CoursesPage from "@/screens/CoursesPage";
import LoginPage from "@/screens/LoginPage";
import { View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        paddingTop: 60,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CoursesPage/>
    </View>
  );
}
