import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  rating: string;
  next: string;
  initials: string;
  color: string;
};

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Maya Chen",
    specialty: "General Practitioner",
    rating: "4.9",
    next: "Available now",
    initials: "MC",
    color: "#DCEFEA",
  },
  {
    id: 2,
    name: "Dr. James Okafor",
    specialty: "Dermatologist",
    rating: "4.8",
    next: "Today, 2:30 PM",
    initials: "JO",
    color: "#E7E3F6",
  },
  {
    id: 3,
    name: "Dr. Sarah Wilson",
    specialty: "Mental Health",
    rating: "4.9",
    next: "Today, 4:00 PM",
    initials: "SW",
    color: "#F4E3D8",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"Home" | "Messages" | "Profile">("Home");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can I help you today?",
      from: "doctor",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [inCall, setInCall] = useState(false);

  const openChat = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setActiveTab("Messages");
  };

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), text, from: "patient" }]);
    setDraft("");
  };

  const bookConsultation = (doctor: Doctor) => {
    Alert.alert(
      "Consultation booked",
      `${doctor.name} is reserved for ${doctor.next.toLowerCase()}.`
    );
  };

  if (inCall && selectedDoctor) {
    return (
      <View style={styles.callContainer}>
        <StatusBar style="light" />
        <View style={styles.callHeader}>
          <Text style={styles.callStatus}>ENCRYPTED CALL</Text>
          <Text style={styles.callDoctor}>{selectedDoctor.name}</Text>
          <Text style={styles.callTime}>00:42</Text>
        </View>
        <View style={[styles.callAvatar, { backgroundColor: selectedDoctor.color }]}>
          <Text style={styles.callAvatarText}>{selectedDoctor.initials}</Text>
        </View>
        <View style={styles.callControls}>
          <Pressable style={styles.callControl}>
            <Text style={styles.callControlText}>{"\u25CC"}</Text>
          </Pressable>
          <Pressable style={styles.callControl}>
            <Text style={styles.callControlText}>{"\u25CF"}</Text>
          </Pressable>
          <Pressable style={styles.endCall} onPress={() => setInCall(false)}>
            <Text style={styles.endCallText}>{"\u2715"}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Good morning</Text>
          <Text style={styles.title}>
            {activeTab === "Home" ? "How are you feeling?" : activeTab}
          </Text>
        </View>
        <Pressable
          style={styles.profileButton}
          onPress={() => setActiveTab("Profile")}
        >
          <Text style={styles.profileInitial}>AH</Text>
        </Pressable>
      </View>

      {activeTab === "Home" && (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Pressable
            style={styles.emergencyCard}
            onPress={() => Alert.alert("Emergency help", "Call your local emergency number if this is urgent.")}
          >
            <View style={styles.emergencyIcon}>
              <Text style={styles.emergencyIconText}>+</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.emergencyTitle}>Need urgent care?</Text>
              <Text style={styles.emergencyText}>Get help right away</Text>
            </View>
            <Text style={styles.chevron}>{"›"}</Text>
          </Pressable>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available doctors</Text>
            <Pressable onPress={() => Alert.alert("Doctors", "More verified doctors are coming soon.")}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>

          {doctors.map((doctor) => (
            <View key={doctor.id} style={styles.doctorCard}>
              <View style={[styles.doctorAvatar, { backgroundColor: doctor.color }]}>
                <Text style={styles.doctorInitials}>{doctor.initials}</Text>
              </View>
              <View style={styles.doctorInfo}>
                <View style={styles.doctorNameRow}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.rating}>★ {doctor.rating}</Text>
                </View>
                <Text style={styles.specialty}>{doctor.specialty}</Text>
                <Text style={styles.availability}>{doctor.next}</Text>
                <View style={styles.doctorActions}>
                  <Pressable
                    style={styles.chatButton}
                    onPress={() => openChat(doctor)}
                  >
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </Pressable>
                  <Pressable
                    style={styles.bookButton}
                    onPress={() => bookConsultation(doctor)}
                  >
                    <Text style={styles.bookButtonText}>Book</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Health tools</Text>
          <View style={styles.toolsGrid}>
            {[
              ["\u2661", "Symptom check"],
              ["\u25CE", "Medications"],
              ["\u2630", "Health records"],
              ["\u25B0", "Appointments"],
            ].map(([icon, label]) => (
              <Pressable
                key={label}
                style={styles.toolCard}
                onPress={() => Alert.alert(label, "This health tool will be available in the full app.")}
              >
                <Text style={styles.toolIcon}>{icon}</Text>
                <Text style={styles.toolLabel}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}

      {activeTab === "Messages" && (
        selectedDoctor ? (
          <View style={styles.chatContainer}>
            <View style={styles.chatDoctor}>
              <View style={[styles.chatAvatar, { backgroundColor: selectedDoctor.color }]}>
                <Text style={styles.chatAvatarText}>{selectedDoctor.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.chatDoctorName}>{selectedDoctor.name}</Text>
                <Text style={styles.onlineText}>Online</Text>
              </View>
              <Pressable
                style={styles.videoButton}
                onPress={() => setInCall(true)}
              >
                <Text style={styles.videoButtonText}>{"\u25B6"}</Text>
              </Pressable>
            </View>
            <ScrollView
              style={styles.messages}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.messageBubble,
                    message.from === "patient" ? styles.patientBubble : styles.doctorBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      message.from === "patient" && styles.patientMessageText,
                    ]}
                  >
                    {message.text}
                  </Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.composer}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder="Type a message..."
                placeholderTextColor="#93A3A0"
                style={styles.input}
                multiline
              />
              <Pressable style={styles.sendButton} onPress={sendMessage}>
                <Text style={styles.sendButtonText}>{"\u2191"}</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>{"\u2709"}</Text>
            <Text style={styles.emptyTitle}>No conversations yet</Text>
            <Text style={styles.emptyText}>Choose a doctor from Home to start a chat.</Text>
            <Pressable style={styles.primaryButton} onPress={() => setActiveTab("Home")}>
              <Text style={styles.primaryButtonText}>Find a doctor</Text>
            </Pressable>
          </View>
        )
      )}

      {activeTab === "Profile" && (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.profileCard}>
            <View style={styles.largeAvatar}>
              <Text style={styles.largeAvatarText}>AH</Text>
            </View>
            <Text style={styles.profileName}>Alex Harper</Text>
            <Text style={styles.profileMeta}>alex.harper@example.com</Text>
          </View>
          {["Personal information", "Appointments", "Health records", "Privacy & security"].map(
            (item) => (
              <Pressable
                key={item}
                style={styles.profileRow}
                onPress={() => Alert.alert(item, "Account settings will be available in the full app.")}
              >
                <Text style={styles.profileRowText}>{item}</Text>
                <Text style={styles.profileChevron}>{"›"}</Text>
              </Pressable>
            )
          )}
        </ScrollView>
      )}

      <View style={styles.tabBar}>
        {(["Home", "Messages", "Profile"] as const).map((tab) => (
          <Pressable
            key={tab}
            style={styles.tab}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabIcon, activeTab === tab && styles.activeTabIcon]}>
              {tab === "Home" ? "\u2302" : tab === "Messages" ? "\u2709" : "\u25CB"}
            </Text>
            <Text style={[styles.tabLabel, activeTab === tab && styles.activeTabLabel]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const colors = {
  teal: "#167D73",
  ink: "#17312D",
  muted: "#71827E",
  mint: "#EDF7F4",
  border: "#E7EEEC",
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8FBFA" },
  header: {
    height: 86,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 18 : 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  eyebrow: { color: colors.muted, fontSize: 13, marginBottom: 3 },
  title: { color: colors.ink, fontSize: 24, fontWeight: "700" },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DCEFEA",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInitial: { color: colors.teal, fontWeight: "800" },
  content: { paddingHorizontal: 20, paddingBottom: 110 },
  emergencyCard: {
    height: 82,
    borderRadius: 18,
    backgroundColor: "#FFF1EC",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  emergencyIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#E76F51",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  emergencyIconText: { color: "#fff", fontSize: 28, fontWeight: "500" },
  emergencyTitle: { color: "#5C3529", fontSize: 16, fontWeight: "700" },
  emergencyText: { color: "#9A6960", fontSize: 13, marginTop: 4 },
  chevron: { color: "#A4786D", fontSize: 30 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { color: colors.ink, fontSize: 19, fontWeight: "700" },
  seeAll: { color: colors.teal, fontSize: 14, fontWeight: "700" },
  doctorCard: {
    minHeight: 150,
    borderRadius: 18,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    padding: 14,
    marginBottom: 12,
  },
  doctorAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
  },
  doctorInitials: { color: colors.ink, fontSize: 18, fontWeight: "800" },
  doctorInfo: { flex: 1, marginLeft: 12 },
  doctorNameRow: { flexDirection: "row", justifyContent: "space-between" },
  doctorName: { color: colors.ink, fontSize: 16, fontWeight: "700" },
  rating: { color: "#F1A93A", fontSize: 12, fontWeight: "700" },
  specialty: { color: colors.muted, fontSize: 13, marginTop: 3 },
  availability: { color: colors.teal, fontSize: 12, fontWeight: "700", marginTop: 7 },
  doctorActions: { flexDirection: "row", gap: 8, marginTop: 10 },
  chatButton: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  chatButtonText: { color: colors.teal, fontWeight: "700" },
  bookButton: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.teal,
    alignItems: "center",
    justifyContent: "center",
  },
  bookButtonText: { color: "#fff", fontWeight: "700" },
  toolsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  toolCard: {
    width: "48%",
    height: 96,
    borderRadius: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  toolIcon: { color: colors.teal, fontSize: 25, marginBottom: 8 },
  toolLabel: { color: colors.ink, fontSize: 13, fontWeight: "700" },
  tabBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 82,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: "row",
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center" },
  tabIcon: { color: "#9AA9A5", fontSize: 20, marginBottom: 4 },
  activeTabIcon: { color: colors.teal },
  tabLabel: { color: "#9AA9A5", fontSize: 11 },
  activeTabLabel: { color: colors.teal, fontWeight: "700" },
  chatContainer: { flex: 1, paddingHorizontal: 20 },
  chatDoctor: {
    height: 68,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chatAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  chatAvatarText: { color: colors.ink, fontWeight: "800" },
  chatDoctorName: { color: colors.ink, fontSize: 15, fontWeight: "700" },
  onlineText: { color: colors.teal, fontSize: 12, marginTop: 3 },
  videoButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  videoButtonText: { color: colors.teal, fontSize: 13 },
  messages: { flex: 1 },
  messagesContent: { paddingVertical: 18, gap: 8 },
  messageBubble: { maxWidth: "78%", borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  doctorBubble: { alignSelf: "flex-start", backgroundColor: "#EAF1EF" },
  patientBubble: { alignSelf: "flex-end", backgroundColor: colors.teal },
  messageText: { color: colors.ink, fontSize: 14, lineHeight: 20 },
  patientMessageText: { color: "#fff" },
  composer: {
    height: 76,
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 10,
  },
  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 80,
    borderRadius: 23,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.teal,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  sendButtonText: { color: "#fff", fontSize: 24, fontWeight: "700" },
  emptyState: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 100 },
  emptyIcon: { color: colors.teal, fontSize: 42, marginBottom: 16 },
  emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: "700" },
  emptyText: { color: colors.muted, textAlign: "center", marginTop: 8, marginBottom: 20 },
  primaryButton: {
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.teal,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#fff", fontWeight: "700" },
  profileCard: { alignItems: "center", paddingVertical: 24 },
  largeAvatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#DCEFEA",
    alignItems: "center",
    justifyContent: "center",
  },
  largeAvatarText: { color: colors.teal, fontSize: 24, fontWeight: "800" },
  profileName: { color: colors.ink, fontSize: 20, fontWeight: "700", marginTop: 12 },
  profileMeta: { color: colors.muted, fontSize: 13, marginTop: 4 },
  profileRow: {
    height: 58,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  profileRowText: { color: colors.ink, fontSize: 15, fontWeight: "600" },
  profileChevron: { color: "#9AA9A5", fontSize: 24 },
  callContainer: { flex: 1, backgroundColor: "#17312D", alignItems: "center" },
  callHeader: { alignItems: "center", marginTop: 76 },
  callStatus: { color: "#9FD4C9", fontSize: 11, fontWeight: "800", letterSpacing: 1.5 },
  callDoctor: { color: "#fff", fontSize: 24, fontWeight: "700", marginTop: 12 },
  callTime: { color: "#B8CBC7", fontSize: 14, marginTop: 8 },
  callAvatar: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 110,
  },
  callAvatarText: { color: colors.ink, fontSize: 50, fontWeight: "800" },
  callControls: {
    position: "absolute",
    bottom: 58,
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  callControl: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#FFFFFF22",
    alignItems: "center",
    justifyContent: "center",
  },
  callControlText: { color: "#fff", fontSize: 18 },
  endCall: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#E76F51",
    alignItems: "center",
    justifyContent: "center",
  },
  endCallText: { color: "#fff", fontSize: 20 },
});
