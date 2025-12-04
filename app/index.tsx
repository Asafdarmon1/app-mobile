// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  // ברירת מחדל: כשפותחים את האפליקציה → קופצים למסך לוגין
  return <Redirect href="/login" />;
}