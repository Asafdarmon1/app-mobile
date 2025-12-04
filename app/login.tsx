// app/login.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons, AntDesign } from "@expo/vector-icons";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // כאן תעשה לוגיקה אמיתית מול השרת שלך
    console.log("Login with:", { username, password });
    router.replace("/(tabs)");
  };

  const handleGoogleLogin = () => {
    // כאן בעתיד תחבר Google Auth (expo-auth-session / firebase וכו')
    console.log("Login with Google");
    router.replace("/(tabs)");
  };

  return (
    <>
      {/* מסתיר Header מובנה בלוגין */}
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        className="flex-1 bg-slate-100 "
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View className="flex-1 px-8 pt-16 pb-8 ">
          {/* HEADER עם אייקון יפה למעלה */}
            <View className="w-full flex-row-reverse items-center justify-start mb-10 pr-2">
            <View className="w-12 h-12 rounded-2xl bg-sky-500 items-center justify-center ml-3">
                <Image
                    source={require("../assets/shopping-icon.png")}
                    className="w-12 h-12 rounded-2xl"
                    resizeMode="contain"
                />
            </View>

        <View className="items-end">
            <Text className="text-xl font-bold text-slate-900">
            Basko
            </Text>
            <Text className="text-xs text-slate-500">
            התחברות לחשבון האישי שלך
            </Text>
        </View>
        </View>

          {/* CARD של הטופס */}
          <View className="bg-white rounded-3xl p-6 shadow-sm shadow-slate-300 mb-6">
            {/* כותרת */}
            <Text className="text-2xl font-bold text-slate-900 mb-2 text-right">
              ברוך הבא 👋
            </Text>
            <Text className="text-sm text-slate-500 mb-6 text-right">
              התחבר עם שם המשתמש והסיסמה שלך, או באמצעות Google.
            </Text>

            {/* שם משתמש */}
            <View className="mb-4">
              <Text className="text-xs text-slate-500 mb-1 text-right">
                שם משתמש
              </Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="הקלד שם משתמש"
                placeholderTextColor="#9ca3af"
                className="bg-slate-100 text-slate-900 rounded-2xl px-4 py-3 border border-slate-200"
              />
            </View>

            {/* סיסמה */}
            <View className="mb-4">
              <Text className="text-xs text-slate-500 mb-1 text-right">
                סיסמה
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="הקלד סיסמה"
                placeholderTextColor="#9ca3af"
                secureTextEntry
                className="bg-slate-100 text-slate-900 rounded-2xl px-4 py-3 border border-slate-200 text-right"
              />
            </View>

            {/* שכחת סיסמה */}
            <Pressable className="items-end mb-4">
              <Text className="text-xs text-sky-600">
                שכחתי סיסמה
              </Text>
            </Pressable>

            {/* כפתור התחברות רגיל */}
            <Pressable
              onPress={handleLogin}
              className="bg-sky-500 rounded-2xl py-3 items-center mb-3 active:bg-sky-600"
            >
              <Text className="text-white font-semibold text-base">
                התחברות
              </Text>
            </Pressable>

            {/* מפריד */}
            <View className="flex-row items-center my-3">
              <View className="flex-1 h-px bg-slate-200" />
              <Text className="mx-2 text-xs text-slate-400">
                או
              </Text>
              <View className="flex-1 h-px bg-slate-200" />
            </View>

            {/* כפתור התחברות עם Google */}
            <Pressable
              onPress={handleGoogleLogin}
              className="flex-row items-center justify-center rounded-2xl py-3 border border-slate-300 bg-white active:bg-slate-100"
            >
              <View className="w-7 h-7 rounded-full bg-white items-center justify-center mr-2">
                <AntDesign name="google" size={18} color="#EA4335" />
              </View>
              <Text className="text-slate-800 font-medium text-base">
                התחברות עם Google
              </Text>
            </Pressable>
          </View>

          {/* טקסט תחתון קטן */}
          <View className="items-center">
            <Text className="text-xs text-slate-400 text-right">
              בלחיצה על "התחברות" אתה מאשר את תנאי השימוש והפרטיות.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}