import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { Colors } from '../constants/Colors';
import Animated, { FadeIn, FadeOut, SlideInRight, SlideOutLeft, useAnimatedStyle, withTiming, withSequence, Easing, useSharedValue } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function LoaderScreen() {
    const router = useRouter();
    const { categories } = useLocalSearchParams() as { categories: string };
    const cats = categories ? categories.split(',') : [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        // Cycle through categories
        const interval = setInterval(() => {
            setCurrentIndex((prev) => {
                if (prev >= cats.length - 1) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        }, 800);

        // Navigate to feed after all categories shown
        const timer = setTimeout(() => {
            router.replace('/(tabs)' as any);
        }, cats.length * 800 + 1500);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [categories, cats.length]);

    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <Stack.Screen options={{ headerShown: false }} />
            <LinearGradient
                colors={['#000', '#0a0a0a', '#000']}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.centerContainer}>
                <Animated.Text
                    entering={FadeIn.duration(800)}
                    style={styles.preparingText}
                >
                    PREPARING YOUR FEED
                </Animated.Text>

                <View style={styles.wordsContainer}>
                    {cats[currentIndex] && (
                        <Animated.View
                            key={currentIndex}
                            entering={SlideInRight.duration(600).easing(Easing.out(Easing.cubic))}
                            exiting={SlideOutLeft.duration(400).easing(Easing.in(Easing.cubic))}
                            style={styles.wordWrapper}
                        >
                            <Text style={styles.categoryWord}>{cats[currentIndex]}</Text>
                        </Animated.View>
                    )}
                </View>

                <View style={styles.dotsContainer}>
                    {cats.map((_, index) => (
                        <Animated.View
                            key={index}
                            entering={FadeIn.delay(index * 100)}
                            style={[
                                styles.dot,
                                index === currentIndex && styles.dotActive
                            ]}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    centerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: width,
    },
    preparingText: {
        color: '#555',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 3,
        marginBottom: 60,
        fontFamily: 'System',
        fontWeight: '600',
    },
    wordsContainer: {
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        width: width - 40,
    },
    wordWrapper: {
        position: 'absolute',
        width: '100%',
        alignItems: 'center',
    },
    categoryWord: {
        fontSize: 48,
        fontWeight: '900',
        color: '#fff',
        textTransform: 'uppercase',
        letterSpacing: -1,
        textAlign: 'center',
        textShadowColor: Colors.accent,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    dotsContainer: {
        flexDirection: 'row',
        marginTop: 60,
        gap: 8,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#333',
    },
    dotActive: {
        backgroundColor: Colors.accent,
        width: 20,
    },
});
