import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GeniussOwl } from "@/components/GeniussOwl";
import { useApp } from "@/contexts/AppContext";

const LEVELS = [
  { id: "beginner", label: "Beginner", icon: "🌱", desc: "Starting from scratch" },
  { id: "elementary", label: "Elementary", icon: "📗", desc: "Know some basics" },
  { id: "intermediate", label: "Intermediate", icon: "📘", desc: "Can hold a conversation" },
  { id: "advanced", label: "Advanced", icon: "🎓", desc: "Nearly fluent" },
];

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState("beginner");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await login(email.trim(), name.trim());
    setLoading(false);
    router.replace("/(tabs)/");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>

        <View style={styles.owlRow}>
          <GeniussOwl mood="happy" size={90} />
        </View>

        <Text style={styles.heading}>Create account</Text>
        <Text style={styles.subheading}>Join millions learning English</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={16} color="#FF4B4B" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.form}>
          <View style={styles.inputWrap}>
            <Ionicons name="person-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Full name"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="words"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputWrap}>
            <Ionicons name="mail-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { paddingRight: 48 }]}
              placeholder="Password (min 6 chars)"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.eyeBtn}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.levelLabel}>Your English level</Text>
          <View style={styles.levelGrid}>
            {LEVELS.map((lvl) => (
              <TouchableOpacity
                key={lvl.id}
                style={[
                  styles.levelCard,
                  selectedLevel === lvl.id && styles.levelCardActive,
                ]}
                onPress={() => setSelectedLevel(lvl.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.levelIcon}>{lvl.icon}</Text>
                <Text
                  style={[
                    styles.levelName,
                    selectedLevel === lvl.id && styles.levelNameActive,
                  ]}
                >
                  {lvl.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.registerBtn, loading && styles.btnDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.registerBtnText}>
              {loading ? "Creating account..." : "Create Account"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  backBtn: {
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  owlRow: {
    alignItems: "center",
    marginBottom: 16,
  },
  heading: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 6,
  },
  subheading: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0F0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    color: "#FF4B4B",
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    flex: 1,
  },
  form: {
    gap: 14,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
  },
  inputIcon: {
    paddingLeft: 16,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 16,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "#111827",
  },
  eyeBtn: {
    position: "absolute",
    right: 16,
    padding: 4,
  },
  levelLabel: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#374151",
    marginTop: 4,
  },
  levelGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  levelCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#F7F7F7",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  levelCardActive: {
    backgroundColor: "#e8f7d4",
    borderColor: "#58CC02",
  },
  levelIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  levelName: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#6B7280",
    textAlign: "center",
  },
  levelNameActive: {
    color: "#46a302",
  },
  registerBtn: {
    backgroundColor: "#58CC02",
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#58CC02",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  registerBtnText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  loginText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
  },
  loginLink: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#58CC02",
  },
});
