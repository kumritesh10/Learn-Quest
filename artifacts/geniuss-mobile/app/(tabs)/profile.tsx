import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "@/contexts/AppContext";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  value: string | number;
  label: string;
}

function StatCard({ icon, iconColor, iconBg, value, label }: StatCardProps) {
  return (
    <View style={statStyles.card}>
      <View style={[statStyles.iconCircle, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <Text style={statStyles.value}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#111827",
  },
  label: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
    textAlign: "center",
  },
});

const ACHIEVEMENTS = [
  { id: "1", icon: "🔥", label: "On Fire", desc: "7-day streak", earned: true },
  { id: "2", icon: "⚡", label: "Quick Learner", desc: "5 lessons in one day", earned: true },
  { id: "3", icon: "💎", label: "Diamond", desc: "Reach 1000 XP", earned: false },
  { id: "4", icon: "🏆", label: "Top Scorer", desc: "Rank #1 for a week", earned: false },
  { id: "5", icon: "🌍", label: "Explorer", desc: "Complete 3 units", earned: false },
  { id: "6", icon: "🎓", label: "Graduate", desc: "Finish all courses", earned: false },
];

const SETTINGS_ITEMS = [
  { icon: "notifications-outline" as const, label: "Notifications", color: "#1cb0f6" },
  { icon: "volume-medium-outline" as const, label: "Sound Effects", color: "#ce82ff" },
  { icon: "moon-outline" as const, label: "Dark Mode", color: "#6B7280" },
  { icon: "language-outline" as const, label: "App Language", color: "#FF9600" },
  { icon: "help-circle-outline" as const, label: "Help & Support", color: "#58CC02" },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, xp, streak, hearts, completedLessons, logout } = useApp();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const level = Math.floor(xp / 100) + 1;
  const levelXP = xp % 100;

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          await logout();
          router.replace("/(auth)/splash");
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      contentContainerStyle={[
        styles.container,
        { paddingTop: topPad + 8, paddingBottom: bottomPad + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar section */}
      <View style={styles.avatarSection}>
        <View style={[styles.avatarRing, { borderColor: "#58CC02" }]}>
          <View
            style={[styles.avatar, { backgroundColor: user?.avatarColor ?? "#58CC02" }]}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>
        <Text style={styles.userName}>{user?.name ?? "Learner"}</Text>
        <Text style={styles.userEmail}>{user?.email ?? ""}</Text>

        {/* Level badge */}
        <View style={styles.levelBadge}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.levelText}>Level {level}</Text>
        </View>

        {/* XP progress */}
        <View style={styles.xpRow}>
          <Text style={styles.xpLabel}>{levelXP} / 100 XP</Text>
        </View>
        <View style={styles.xpBar}>
          <View style={[styles.xpFill, { width: `${levelXP}%` }]} />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsGrid}>
        <StatCard
          icon="flame"
          iconColor="#FF9600"
          iconBg="#FFF3E0"
          value={streak}
          label="Day Streak"
        />
        <StatCard
          icon="star"
          iconColor="#FFD700"
          iconBg="#FFFBEB"
          value={xp}
          label="Total XP"
        />
        <StatCard
          icon="heart"
          iconColor="#FF4B4B"
          iconBg="#FFF0F0"
          value={hearts}
          label="Hearts"
        />
        <StatCard
          icon="book"
          iconColor="#58CC02"
          iconBg="#e8f7d4"
          value={completedLessons.length}
          label="Lessons"
        />
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <Text style={styles.sectionCount}>
            {ACHIEVEMENTS.filter((a) => a.earned).length}/{ACHIEVEMENTS.length}
          </Text>
        </View>
        <View style={styles.achievementsGrid}>
          {ACHIEVEMENTS.map((ach) => (
            <View
              key={ach.id}
              style={[styles.achCard, !ach.earned && styles.achCardLocked]}
            >
              <Text style={[styles.achIcon, !ach.earned && styles.achIconLocked]}>
                {ach.icon}
              </Text>
              <Text style={[styles.achLabel, !ach.earned && styles.achLabelLocked]}>
                {ach.label}
              </Text>
              <Text style={styles.achDesc}>{ach.desc}</Text>
              {ach.earned && (
                <View style={styles.earnedDot} />
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingsList}>
          {SETTINGS_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.settingsRow,
                i < SETTINGS_ITEMS.length - 1 && styles.settingsRowBorder,
              ]}
              activeOpacity={0.7}
            >
              <View style={[styles.settingsIconWrap, { backgroundColor: item.color + "20" }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.settingsLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Sign out */}
      <TouchableOpacity
        style={styles.signOutBtn}
        onPress={handleLogout}
        activeOpacity={0.85}
      >
        <Ionicons name="log-out-outline" size={20} color="#FF4B4B" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 20,
  },
  avatarSection: {
    alignItems: "center",
    paddingTop: 8,
    gap: 6,
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 30,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  userName: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#111827",
  },
  userEmail: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: "#6B7280",
  },
  levelBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFBEB",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: "#FFD700",
    marginTop: 4,
  },
  levelText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#e5a900",
  },
  xpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 4,
  },
  xpLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
    textAlign: "center",
    width: "100%",
  },
  xpBar: {
    width: "80%",
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 99,
    overflow: "hidden",
  },
  xpFill: {
    height: "100%",
    backgroundColor: "#58CC02",
    borderRadius: 99,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 10,
  },
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#111827",
  },
  sectionCount: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  achCard: {
    width: "30%",
    flex: 1,
    minWidth: "28%",
    maxWidth: "32%",
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    position: "relative",
  },
  achCardLocked: {
    opacity: 0.5,
  },
  achIcon: {
    fontSize: 26,
  },
  achIconLocked: {
    opacity: 0.6,
  },
  achLabel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    color: "#111827",
    textAlign: "center",
  },
  achLabelLocked: {
    color: "#9CA3AF",
  },
  achDesc: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 14,
  },
  earnedDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#58CC02",
  },
  settingsList: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  settingsRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  settingsIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsLabel: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    color: "#111827",
  },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#FFF0F0",
    gap: 8,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  signOutText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#FF4B4B",
  },
});
