import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    withSequence,
    Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export function ShaderAnimation() {
    const scale = useSharedValue(1);
    const rotation = useSharedValue(0);
    const opacity = useSharedValue(0.5);

    useEffect(() => {
        // Pulse animation
        scale.value = withRepeat(
            withSequence(
                withTiming(1.2, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
                withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );

        // Rotation for dynamic background feel
        rotation.value = withRepeat(
            withTiming(360, { duration: 20000, easing: Easing.linear }),
            -1,
            false
        );

        // Opacity shift
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.8, { duration: 3000 }),
                withTiming(0.4, { duration: 3000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: scale.value },
                { rotate: `${rotation.value}deg` }
            ],
            opacity: opacity.value,
        };
    });

    return (
        <View style={StyleSheet.absoluteFill}>
            {/* Deep Blue/Purple stylized background */}
            <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: '#0f172a' }} />

            <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]}>
                {/* Multiple gradients layered to simulate complexity */}
                <LinearGradient
                    colors={['#4c1d95', '#1e1b4b', '#000000']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ width: width * 2, height: height * 2, position: 'absolute', top: -height / 2, left: -width / 2 }}
                />
                <LinearGradient
                    colors={['transparent', '#be185d', 'transparent']}
                    start={{ x: 0.8, y: 0.2 }}
                    end={{ x: 0.2, y: 0.8 }}
                    style={{ width: width * 2, height: height * 2, position: 'absolute', top: -height / 2, left: -width / 2, opacity: 0.5 }}
                />
            </Animated.View>
        </View>
    );
}
