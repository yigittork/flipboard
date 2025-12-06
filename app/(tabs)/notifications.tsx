import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../constants/Colors';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const NOTIFICATIONS = [
    { id: '1', title: 'New article in Technology', time: '5m ago', read: false },
    { id: '2', title: 'Your feed has been updated', time: '1h ago', read: true },
    { id: '3', title: 'Trending: AI Revolution', time: '2h ago', read: true },
];

export default function NotificationsScreen() {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.gradientStart, Colors.surface]}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.header}>
                <Text style={styles.title}>Notifications</Text>
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {NOTIFICATIONS.map((notification, index) => (
                    <Animated.View
                        key={notification.id}
                        entering={FadeInDown.delay(index * 100).springify()}
                        style={[styles.notificationCard, !notification.read && styles.unread]}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name="notifications" size={24} color={Colors.accent} />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.notificationTitle}>{notification.title}</Text>
                            <Text style={styles.notificationTime}>{notification.time}</Text>
                        </View>
                        {!notification.read && <View style={styles.dot} />}
                    </Animated.View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.text,
    },
    list: {
        padding: 20,
        paddingBottom: 100,
    },
    notificationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    unread: {
        backgroundColor: 'rgba(230,57,70,0.1)',
        borderColor: Colors.accent,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 4,
    },
    notificationTime: {
        fontSize: 14,
        color: '#666',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.accent,
    },
});
