import { Tabs } from 'expo-router';
import { View, Pressable, StyleSheet, Platform } from 'react-native';
import { Colors } from '../../constants/Colors';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#000',
                    borderTopWidth: 0,
                    height: 70 + insets.bottom,
                    paddingBottom: insets.bottom,
                    paddingTop: 10,
                    elevation: 0,
                    shadowOpacity: 0,
                    position: 'absolute',
                },
                tabBarActiveTintColor: Colors.accent,
                tabBarInactiveTintColor: '#666',
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    marginHorizontal: 4,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon="home" focused={focused} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: 'Explore',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon="grid" focused={focused} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({ color, focused }) => (
                        <SearchTabIcon focused={focused} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="notifications"
                options={{
                    title: 'Notifications',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon="notifications" focused={focused} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon icon="person-circle" focused={focused} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}

const TabIcon = ({ icon, focused, color }: { icon: any, focused: boolean, color: string }) => {
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: withSpring(focused ? 1.2 : 1) },
                { translateY: withSpring(focused ? -8 : 0) }
            ] as any,
        };
    });

    return (
        <Animated.View style={[styles.iconContainer, animatedStyle]}>
            {focused && <View style={styles.activeIndicator} />}
            <Ionicons name={icon} size={28} color={color} />
        </Animated.View>
    );
};

const SearchTabIcon = ({ focused, color }: { focused: boolean, color: string }) => {
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: withSpring(focused ? 1.3 : 1.1) },
                { translateY: withSpring(focused ? -15 : -8) }
            ] as any,
        };
    });

    return (
        <Animated.View style={[styles.searchIconContainer, animatedStyle]}>
            <View style={[styles.searchCircle, focused && styles.searchCircleActive]}>
                <Ionicons name="search" size={26} color={focused ? '#000' : color} />
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    activeIndicator: {
        position: 'absolute',
        top: -10,
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: Colors.accent,
    },
    searchIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    searchCircleActive: {
        backgroundColor: Colors.accent,
        borderColor: Colors.accent,
    },
});
