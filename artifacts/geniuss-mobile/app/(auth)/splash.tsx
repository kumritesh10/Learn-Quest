import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GeniussOwl } from "@/components/GeniussOwl";
import { useApp } from "@/contexts/AppContext";

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { isLoggedIn } = useApp();

  const owlAnim = useRef(new Animated.Value(0)).current;
  const textAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/(tabs)/");
      return;
    }
    Animated.sequence([
      Animated.timing(owlAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(textAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(btnAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isLoggedIn]);

  const topPad =
    Platform.OS === "web" ? 67 : insets.top;
  const bottomPad =
    Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <LinearGradient
      colors={["#58CC02", "#46a302", "#2d6e01"]}
      style={[styles.container, { paddingTop: topPad, paddingBottom: bottomPad + 24 }]}
    >
      <Animated.View
        style={[
          styles.owlWrap,
          {
            opacity: owlAnim,
            transform: [
              {
                translateY: owlAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [40, 0],
                }),
              },
            ],
          },
        ]}
      >
        <GeniussOwl mood="happy" size={160} />
      </Animated.View>

      <Animated.View style={{ opacity: textAnim, alignItems: "center" }}>
        <Text style={styles.title}>Geniuss</Text>
        <Text style={styles.subtitle}>Learn English the fun way</Text>
      </Animated.View>

      <Animated.View style={[styles.btnGroup, { opacity: btnAnim }]}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push("/(auth)/register")}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryBtnText}>I Already Have an Account</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  owlWrap: {
    marginTop: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 48,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    marginBottom: 16,
  },
  btnGroup: {
    width: "100%",
    paddingHorizontal: 24,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryBtnText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#58CC02",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.6)",
  },
  secondaryBtnText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#FFFFFF",
  },
});
