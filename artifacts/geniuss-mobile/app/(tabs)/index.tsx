import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Redirect, router } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GeniussOwl } from "@/components/GeniussOwl";
import { useApp } from "@/contexts/AppContext";

interface LessonNode {
  id: string;
  icon: string;
  label: string;
  xp: number;
  status: "completed" | "current" | "locked";
  offsetLeft: boolean;
}

const UNIT_1: LessonNode[] = [
  { id: "1", icon: "🌍", label: "Greetings", xp: 20, status: "completed", offsetLeft: false },
  { id: "2", icon: "🏠", label: "At Home", xp: 20, status: "completed", offsetLeft: true },
  { id: "3", icon: "🍎", label: "Food & Drinks", xp: 20, status: "current", offsetLeft: false },
  { id: "4", icon: "🚌", label: "Travel", xp: 20, status: "locked", offsetLeft: true },
  { id: "5", icon: "👔", label: "Shopping", xp: 20, status: "locked", offsetLeft: false },
];

const UNIT_2: LessonNode[] = [
  { id: "6", icon: "💼", label: "At Work", xp: 25, status: "locked", offsetLeft: true },
  { id: "7", icon: "🏥", label: "Health", xp: 25, status: "locked", offsetLeft: false },
  { id: "8", icon: "📚", label: "Education", xp: 25, status: "locked", offsetLeft: true },
  { id: "9", icon: "💻", label: "Technology", xp: 25, status: "locked", offsetLeft: false },
  { id: "10", icon: "🎭", label: "Culture", xp: 25, status: "locked", offsetLeft: true },
];

function NodeButton({
  node,
  onPress,
}: {
  node: LessonNode;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    if (node.status === "locked") return;
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.9, duration: 80, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const isCompleted = node.status === "completed";
  const isCurrent = node.status === "current";
  const isLocked = node.status === "locked";

  return (
    <View
      style={[
        nodeStyles.wrapper,
        node.offsetLeft ? { alignSelf: "flex-start", marginLeft: 40 } : { alignSelf: "flex-end", marginRight: 40 },
      ]}
    >
      {isCurrent && (
        <View style={nodeStyles.speechBubble}>
          <Text style={nodeStyles.speechText}>START</Text>
          <View style={nodeStyles.speechArrow} />
        </View>
      )}
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={[
            nodeStyles.node,
            isCompleted && nodeStyles.nodeCompleted,
            isCurrent && nodeStyles.nodeCurrent,
            isLocked && nodeStyles.nodeLocked,
          ]}
          onPress={handlePress}
          activeOpacity={0.9}
          disabled={isLocked}
        >
          <Text style={nodeStyles.nodeIcon}>{node.icon}</Text>
          {isCompleted && (
            <View style={nodeStyles.checkBadge}>
              <Ionicons name="checkmark" size={12} color="#FFFFFF" />
            </View>
          )}
          {isLocked && (
            <View style={nodeStyles.lockBadge}>
              <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
      <Text
        style={[
          nodeStyles.nodeLabel,
          isLocked && nodeStyles.nodeLabelLocked,
        ]}
      >
        {node.label}
      </Text>
    </View>
  );
}

const nodeStyles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    gap: 6,
    marginVertical: 8,
  },
  speechBubble: {
    backgroundColor: "#111827",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 4,
    position: "relative",
  },
  speechText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  speechArrow: {
    position: "absolute",
    bottom: -7,
    left: "50%",
    marginLeft: -6,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#111827",
  },
  node: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  nodeCompleted: {
    backgroundColor: "#58CC02",
    shadowColor: "#58CC02",
    borderBottomWidth: 5,
    borderBottomColor: "#46a302",
  },
  nodeCurrent: {
    backgroundColor: "#58CC02",
    shadowColor: "#58CC02",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    borderBottomWidth: 5,
    borderBottomColor: "#46a302",
  },
  nodeLocked: {
    backgroundColor: "#D1D5DB",
    shadowColor: "#9CA3AF",
    borderBottomWidth: 5,
    borderBottomColor: "#9CA3AF",
  },
  nodeIcon: {
    fontSize: 30,
  },
  checkBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#46a302",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  lockBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#9CA3AF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  nodeLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#374151",
    textAlign: "center",
  },
  nodeLabelLocked: {
    color: "#9CA3AF",
  },
});

function UnitBanner({
  number,
  title,
  color,
}: {
  number: number;
  title: string;
  color: string;
}) {
  return (
    <View style={[unitStyles.banner, { backgroundColor: color }]}>
      <View>
        <Text style={unitStyles.unitNumber}>UNIT {number}</Text>
        <Text style={unitStyles.unitTitle}>{title}</Text>
      </View>
      <Ionicons name="book" size={28} color="rgba(255,255,255,0.8)" />
    </View>
  );
}

const unitStyles = StyleSheet.create({
  banner: {
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  unitNumber: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "rgba(255,255,255,0.8)",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  unitTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    marginTop: 2,
  },
});

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { isLoggedIn, user, xp, streak, hearts, gems } = useApp();

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/splash" />;
  }

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Top bar */}
      <View style={[styles.topBar, { paddingTop: topPad + 8 }]}>
        {/* Avatar */}
        <TouchableOpacity
          onPress={() => router.push("/(tabs)/profile")}
          style={[styles.avatarSmall, { backgroundColor: user?.avatarColor ?? "#58CC02" }]}
        >
          <Text style={styles.avatarSmallText}>{initials}</Text>
        </TouchableOpacity>

        {/* Stats */}
        <View style={styles.statsPill}>
          <Ionicons name="flame" size={18} color="#FF9600" />
          <Text style={styles.statValue}>{streak}</Text>
        </View>
        <View style={styles.statsPill}>
          <Ionicons name="diamond" size={18} color="#1cb0f6" />
          <Text style={styles.statValue}>{gems}</Text>
        </View>
        <View style={styles.statsPill}>
          <Ionicons name="heart" size={18} color="#FF4B4B" />
          <Text style={styles.statValue}>{hearts}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomPad + 100 },
        ]}
      >
        {/* Mascot greeting card */}
        <View style={styles.greetingCard}>
          <View style={styles.greetingText}>
            <Text style={styles.greetingHello}>
              Hi, {user?.name?.split(" ")[0] ?? "Learner"}! 👋
            </Text>
            <Text style={styles.greetingSubtext}>
              Keep going! You're on a {streak}-day streak.
            </Text>
            <View style={styles.xpChip}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.xpChipText}>{xp} XP total</Text>
            </View>
          </View>
          <GeniussOwl mood="happy" size={90} />
        </View>

        {/* Daily goal */}
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>Daily Goal</Text>
            <Text style={styles.goalPct}>60%</Text>
          </View>
          <View style={styles.goalBarBg}>
            <View style={[styles.goalBarFill, { width: "60%" }]} />
          </View>
          <Text style={styles.goalSubtext}>3 of 5 lessons done today</Text>
        </View>

        {/* Unit 1 */}
        <UnitBanner number={1} title="English Basics" color="#58CC02" />
        <View style={styles.nodesContainer}>
          {UNIT_1.map((node) => (
            <NodeButton
              key={node.id}
              node={node}
              onPress={() => router.push("/(tabs)/quiz")}
            />
          ))}
        </View>

        {/* Unit separator */}
        <View style={styles.unitSeparator}>
          <View style={styles.unitSepLine} />
          <Ionicons name="trophy" size={20} color="#FFD700" />
          <View style={styles.unitSepLine} />
        </View>

        {/* Unit 2 */}
        <UnitBanner number={2} title="Everyday English" color="#1cb0f6" />
        <View style={styles.nodesContainer}>
          {UNIT_2.map((node) => (
            <NodeButton
              key={node.id}
              node={node}
              onPress={() => router.push("/(tabs)/quiz")}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  avatarSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 4,
  },
  avatarSmallText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  statsPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    gap: 4,
  },
  statValue: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: "#111827",
  },
  scrollContent: {
    paddingTop: 16,
    gap: 16,
  },
  greetingCard: {
    marginHorizontal: 20,
    backgroundColor: "#e8f7d4",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#c3eda0",
  },
  greetingText: {
    flex: 1,
    gap: 4,
  },
  greetingHello: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#111827",
  },
  greetingSubtext: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "#4B5563",
    lineHeight: 18,
  },
  xpChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  xpChipText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#e5a900",
  },
  goalCard: {
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#111827",
  },
  goalPct: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: "#58CC02",
  },
  goalBarBg: {
    height: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 99,
    overflow: "hidden",
  },
  goalBarFill: {
    height: "100%",
    backgroundColor: "#58CC02",
    borderRadius: 99,
  },
  goalSubtext: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
  },
  nodesContainer: {
    paddingHorizontal: 24,
    gap: 4,
  },
  unitSeparator: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
  unitSepLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
});
