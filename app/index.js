import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const DUMMY_POSTS = [
  {
    id: 1,
    username: "Chioma Okafor",
    text: "Just got my new smartphone from the local tech store! The camera quality is amazing. Highly recommend checking them out if you're in the area.",
    location: "Ikorodu, Lagos",
    time: "2h ago",
  },
  {
    id: 2,
    username: "Tunde Bakare",
    text: "Anyone know a good place to get laptop repairs around here? My charger port is acting up.",
    location: "Yaba, Lagos",
    time: "4h ago",
  },
  {
    id: 3,
    username: "Amaka Nwosu",
    text: "The new mobile money feature is a game changer! Finally able to send money to family without stress. Thank you VMobile team!",
    location: "Surulere, Lagos",
    time: "6h ago",
  },
  {
    id: 4,
    username: "Ibrahim Musa",
    text: "Looking to upgrade my phone. What's everyone using these days? Need something with good battery life for my business.",
    location: "Ikeja, Lagos",
    time: "8h ago",
  },
  {
    id: 5,
    username: "Grace Adeyemi",
    text: "Shout out to the VMobile customer service team! They helped me resolve my account issue in minutes. Excellent service!",
    location: "Victoria Island, Lagos",
    time: "12h ago",
  },
  {
    id: 6,
    username: "Emeka Obi",
    text: "Has anyone tried the new data plans? Thinking of switching but want to hear reviews first.",
    location: "Lekki, Lagos",
    time: "1d ago",
  },
];

export default function FeedScreen() {
  const router = useRouter();

  const renderPost = (post) => (
    <View key={post.id} style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{post.username.charAt(0)}</Text>
        </View>
        <View style={styles.postHeaderText}>
          <Text style={styles.username}>{post.username}</Text>
          <Text style={styles.postText} numberOfLines={3}>
            {post.text}
          </Text>
          <View style={styles.postMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{post.location}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{post.time}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2563eb" />

      {/* Top Navigation Bar */}
      <View style={styles.topBar}>
        <Text style={styles.appName}>VMobile</Text>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Feed List */}
      <ScrollView style={styles.feedContainer}>
        {DUMMY_POSTS.map(renderPost)}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/create")}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  topBar: {
    backgroundColor: "#2563eb",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  appName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  notificationButton: {
    padding: 8,
  },
  feedContainer: {
    flex: 1,
  },
  postCard: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    padding: 16,
  },
  postHeader: {
    flexDirection: "row",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  postHeaderText: {
    flex: 1,
  },
  username: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  postText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    marginBottom: 8,
  },
  postMeta: {
    flexDirection: "row",
    gap: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#6b7280",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
