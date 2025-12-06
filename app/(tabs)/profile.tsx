import { View, Text, StyleSheet, Pressable, ScrollView, TextInput } from 'react-native';
import { Colors } from '../../constants/Colors';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function ProfileScreen() {
    const router = useRouter();
    const [isLoginMode, setIsLoginMode] = useState(true);
    const isLoggedIn = false; // Manage this with state/context

    if (!isLoggedIn) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={['#0a0a0a', '#1a0a0a', '#0a0a0a']}
                    style={StyleSheet.absoluteFill}
                />

                <ScrollView contentContainerStyle={styles.centerContainer} showsVerticalScrollIndicator={false}>
                    <Animated.View entering={FadeIn.duration(800)} style={styles.logoContainer}>
                        <View style={styles.logoCircle}>
                            <Ionicons name="newspaper" size={56} color={Colors.accent} />
                        </View>
                        <Text style={styles.appName}>FlySportsEnes</Text>
                        <Text style={styles.tagline}>Your personalized news experience</Text>
                    </Animated.View>

                    <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.formCard}>
                        <BlurView intensity={20} tint="dark" style={styles.cardBlur}>
                            <View style={styles.tabContainer}>
                                <Pressable
                                    style={[styles.tab, isLoginMode && styles.tabActive]}
                                    onPress={() => setIsLoginMode(true)}
                                >
                                    <Text style={[styles.tabText, isLoginMode && styles.tabTextActive]}>Sign In</Text>
                                </Pressable>
                                <Pressable
                                    style={[styles.tab, !isLoginMode && styles.tabActive]}
                                    onPress={() => setIsLoginMode(false)}
                                >
                                    <Text style={[styles.tabText, !isLoginMode && styles.tabTextActive]}>Sign Up</Text>
                                </Pressable>
                            </View>

                            <View style={styles.inputContainer}>
                                <Ionicons name="mail" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email"
                                    placeholderTextColor="#666"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>

                            {!isLoginMode && (
                                <View style={styles.inputContainer}>
                                    <Ionicons name="person" size={20} color="#666" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Full Name"
                                        placeholderTextColor="#666"
                                    />
                                </View>
                            )}

                            <View style={styles.inputContainer}>
                                <Ionicons name="lock-closed" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Password"
                                    placeholderTextColor="#666"
                                    secureTextEntry
                                />
                            </View>

                            {isLoginMode && (
                                <Pressable style={styles.forgotPassword}>
                                    <Text style={styles.forgotText}>Forgot Password?</Text>
                                </Pressable>
                            )}

                            <Pressable style={styles.primaryButton}>
                                <LinearGradient
                                    colors={[Colors.accent, '#c92a3a']}
                                    style={styles.buttonGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                >
                                    <Text style={styles.primaryButtonText}>
                                        {isLoginMode ? 'Sign In' : 'Create Account'}
                                    </Text>
                                </LinearGradient>
                            </Pressable>

                            <View style={styles.dividerContainer}>
                                <View style={styles.dividerLine} />
                                <Text style={styles.dividerText}>OR</Text>
                                <View style={styles.dividerLine} />
                            </View>

                            <View style={styles.socialButtons}>
                                <Pressable style={styles.socialButton}>
                                    <Ionicons name="logo-google" size={24} color="#fff" />
                                </Pressable>
                                <Pressable style={styles.socialButton}>
                                    <Ionicons name="logo-apple" size={24} color="#fff" />
                                </Pressable>
                                <Pressable style={styles.socialButton}>
                                    <Ionicons name="logo-facebook" size={24} color="#fff" />
                                </Pressable>
                            </View>
                        </BlurView>
                    </Animated.View>

                    <Animated.View entering={FadeInDown.delay(400)}>
                        <Pressable style={styles.skipButton}>
                            <Text style={styles.skipButtonText}>Continue without account</Text>
                        </Pressable>
                    </Animated.View>
                </ScrollView>
            </View>
        );
    }

    // Logged in view (simplified for now)
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.gradientStart, Colors.surface]}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView>
                <View style={styles.header}>
                    <View style={styles.profileCircle}>
                        <Ionicons name="person" size={48} color="#fff" />
                    </View>
                    <Text style={styles.name}>User Name</Text>
                    <Text style={styles.email}>user@example.com</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    centerContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 60,
        paddingBottom: 120,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(230, 57, 70, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        borderWidth: 2,
        borderColor: Colors.accent,
    },
    appName: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
    },
    tagline: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    formCard: {
        marginBottom: 24,
        borderRadius: 24,
        overflow: 'hidden',
    },
    cardBlur: {
        backgroundColor: 'rgba(20,20,20,0.8)',
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 4,
        marginBottom: 24,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 10,
    },
    tabActive: {
        backgroundColor: Colors.accent,
    },
    tabText: {
        color: '#666',
        fontSize: 15,
        fontWeight: '600',
    },
    tabTextActive: {
        color: '#fff',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        paddingHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 16,
        paddingVertical: 16,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotText: {
        color: Colors.accent,
        fontSize: 14,
        fontWeight: '600',
    },
    primaryButton: {
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
    },
    buttonGradient: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    dividerText: {
        color: '#666',
        marginHorizontal: 16,
        fontSize: 14,
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    skipButton: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    skipButtonText: {
        color: '#666',
        fontSize: 14,
        fontWeight: '600',
    },
    header: {
        paddingTop: 60,
        paddingBottom: 40,
        alignItems: 'center',
    },
    profileCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.accent,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: '#666',
    },
});
