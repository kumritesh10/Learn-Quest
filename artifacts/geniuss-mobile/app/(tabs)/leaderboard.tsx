import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "@/contexts/AppContext";

const LEADERBOARD_DATA = [
  { id: "1", name: "Emma W.", xp: 3420, avatar: "#1cb0f6", flag: "🇺🇸" },
  { id: "2", name: "Luca M.", xp: 2890, avatar: "#ce82ff", flag: "🇮🇹" },
  { id: "3", name: "Yuki T.", xp: 2650, avatar: "#FFD700", flag: "🇯🇵" },
  { id: "4", name: "Sofia R.", xp: 2100, avatar: "#FF9600", flag: "🇧🇷" },
  { id: "5", name: "Amir K.", xp: 1980, avatar: "#FF4B4B", flag: "🇸🇦" },
  { id: "6", name: "Chen L.", xp: 1760, avatar: "#58CC02", flag: "🇨🇳" },
  { id: "7", name: "Priya S.", xp: 1540, avatar: "#1cb0f6", flag: "🇮🇳" },
  { id: "8", name: "Marco F.", xp: 1380, avatar: "#ce82ff", flag: "🇩🇪" },
  { id: "9", name: "Nia O.", xp: 1200, avatar: "#FFD700", flag: "🇿🇦" },
  { id: "10", name: "James B.", xp: 980, avatar: "#FF9600", flag: "🇬🇧" },
];

const TABS = ["This Week", "All Time", "Friends"];
const MEDAL_COLORS = ["#FFD700", "#C0C0C0", "#CD7F32"];

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const { user, xp } = useApp();
  const [activeTab, setActiveTab] = useState(0);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const myXP = xp;
  const myRank =
    LEADERBOARD_DATA.filter((u) => u.xp > myXP).length + 1;

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ME";

  const renderItem = ({ item, index }: { item: (typeof LEADERBOARD_DATA)[0]; index: number }) => {
    const rank = index + 1;
    const isTop3 = rank <= 3;
    return (
      <View style={[styles.row, isTop3 && styles.rowTop3]}>
        <View style={[styles.rankWrap, isTop3 && { width: 40, height: 40 }]}>
          {isTop3 ? (
            <View style={[styles.medalCircle, { backgroundColor: MEDAL_COLORS[index] }]}>
              <Ionicons name="trophy" size={16} color="#FFFFFF" />
            </View>
          ) : (
            <Text style={styles.rankText}>#{rank}</Text>
          )}
        </View>
        <View style={[styles.avatar, { backgroundColor: item.avatar }]}>
          <Text style={styles.avatarText}>
            {item.name.split(" ").map((n) => n[0]).join("")}
          </Text>
        </View>
        <View style={styles.nameCol}>
          <Text style={styles.nameText}>
            {item.flag} {item.name}
          </Text>
          <View style={styles.xpBarWrap}>
            <View
              style={[
                styles.xpBar,
                { width: `${(item.xp / 3420) * 100}%` },
              ]}
            />
          </View>
        </View>
        <Text style={[styles.xpLabel, isTop3 && styles.xpLabelBold]}>
          {item.xp.toLocaleString()}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="trophy" size={28} color="#FFD700" />
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <View style={styles.weekBadge}>
          <Text style={styles.weekBadgeText}>Week 26</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* My rank card */}
      <View style={styles.myRankCard}>
        <View style={[styles.avatar, { backgroundColor: user?.avatarColor ?? "#58CC02" }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.myRankName}>{user?.name ?? "You"}</Text>
          <Text style={styles.myRankXP}>{myXP.toLocaleString()} XP</Text>
        </View>
        <View style={styles.myRankBadge}>
          <Text style={styles.myRankBadgeText}>#{myRank}</Text>
        </View>
      </View>

      <FlatList
        data={LEADERBOARD_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, { paddingBottom: bottomPad + 20 }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!LEADERBOARD_DATA.length}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#111827",
    flex: 1,
  },
  weekBadge: {
    backgroundColor: "#e8f7d4",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
  },
  weekBadgeText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#46a302",
  },
  tabRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
  },
  tabTextActive: {
    color: "#111827",
    fontFamily: "Inter_600SemiBold",
  },
  myRankCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    backgroundColor: "#e8f7d4",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#58CC02",
    gap: 12,
  },
  myRankName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#111827",
  },
  myRankXP: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: "#6B7280",
    marginTop: 2,
  },
  myRankBadge: {
    backgroundColor: "#58CC02",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  myRankBadgeText: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  list: {
    paddingHorizontal: 20,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  rowTop3: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FFD700",
    borderWidth: 1.5,
  },
  rankWrap: {
    width: 32,
    alignItems: "center",
  },
  rankText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: "#6B7280",
  },
  medalCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  nameCol: {
    flex: 1,
    gap: 4,
  },
  nameText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#111827",
  },
  xpBarWrap: {
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 99,
    overflow: "hidden",
  },
  xpBar: {
    height: "100%",
    backgroundColor: "#58CC02",
    borderRadius: 99,
  },
  xpLabel: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: "#6B7280",
    minWidth: 50,
    textAlign: "right",
  },
  xpLabelBold: {
    color: "#111827",
    fontFamily: "Inter_700Bold",
  },
});
