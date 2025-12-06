import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Dimensions, Image, StatusBar as RNStatusBar, Pressable, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../contexts/AppContext';
import { ShaderAnimation } from '../../components/ui/shader-animation';
import Animated, {
    FadeInUp,
    FadeOut,
    useAnimatedScrollHandler,
    useSharedValue,
    useAnimatedStyle,
    interpolate,
    Extrapolation,
    withSpring,
    withTiming,
    ZoomIn,
    SlideInDown,
    LinearTransition,
    Easing,
    withRepeat,
    type SharedValue
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Check } from 'lucide-react-native';

const { height, width } = Dimensions.get('window');

// --- TYPES ---
interface NewsItem {
    id: string;
    category: string;
    title: string;
    summary: string;
    author: string;
    time: string;
    imageUrl: string;
}

const CATEGORIES = [
    { id: 'tech', label: 'Technology', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80' },
    { id: 'design', label: 'Design', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80' },
    { id: 'art', label: 'Art', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80' },
    { id: 'science', label: 'Science', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80' },
    { id: 'travel', label: 'Travel', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80' },
    { id: 'food', label: 'Food', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80' },
];

// --- MOCK DATA GENERATOR ---
const generateNews = (categories: string): NewsItem[] => {
    const cats = categories.split(',');
    return Array.from({ length: 20 }).map((_, i) => {
        const cat = cats[i % cats.length];
        return {
            id: i.toString(),
            category: cat,
            title: `The Future of ${cat}: Key Trends Shaping 2025`,
            summary: 'Explore the groundbreaking innovations and cultural shifts defining the next era of this industry.',
            author: 'Flipboard Team',
            time: '2h ago',
            imageUrl: `https://picsum.photos/seed/${i + cat}2025/800/1200`,
        };
    });
};

// --- COMPONENTS ---

// 1. Flipboard Page Component (Existing Logic)
const Page = ({ item, index, scrollY }: { item: NewsItem, index: number, scrollY: SharedValue<number> }) => {
    const router = useRouter();

    const animatedStyle = useAnimatedStyle(() => {
        const inputRange = [(index - 1) * height, index * height, (index + 1) * height];
        const rotateX = interpolate(scrollY.value, inputRange, [45, 0, -45], Extrapolation.CLAMP);
        const translateY = interpolate(scrollY.value, inputRange, [-height * 0.3, 0, height * 0.3], Extrapolation.CLAMP);
        const scale = interpolate(scrollY.value, inputRange, [0.85, 1, 0.85], Extrapolation.CLAMP);
        const opacity = interpolate(scrollY.value, inputRange, [0.3, 1, 0.3], Extrapolation.CLAMP);

        return {
            opacity,
            transform: [
                { perspective: 1000 },
                { translateY },
                { rotateX: `${rotateX}deg` },
                { scale }
            ] as any,
        };
    });

    const contentStyle = useAnimatedStyle(() => {
        const inputRange = [(index - 0.3) * height, index * height, (index + 0.3) * height];
        const opacity = interpolate(scrollY.value, inputRange, [0, 1, 0], Extrapolation.CLAMP);
        const translateY = interpolate(scrollY.value, inputRange, [50, 0, -50], Extrapolation.CLAMP);

        return { opacity, transform: [{ translateY }] };
    });

    return (
        <View style={styles.pageContainer}>
            <Pressable style={styles.pressableArea} onPress={() => router.push({ pathname: '/news/[id]', params: { ...item } })}>
                <Animated.View style={[styles.imageContainer, animatedStyle]}>
                    <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
                    <LinearGradient colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']} style={styles.gradient} />
                </Animated.View>

                <View style={styles.centeredWrapper}>
                    <View style={styles.contentContainer}>
                        <Animated.View style={contentStyle}>
                            <View style={styles.pillContainer}>
                                <View style={styles.pill}>
                                    <Text style={styles.pillText}>{item.category}</Text>
                                </View>
                            </View>
                            <Text style={styles.title}>{item.title}</Text>
                            <View style={styles.divider} />
                            <Text style={styles.summary}>{item.summary}</Text>
                            <View style={styles.footer}>
                                <View style={styles.authorContainer}>
                                    <View style={styles.avatar} />
                                    <Text style={styles.author}>{item.author}</Text>
                                </View>
                                <Text style={styles.time}>{item.time}</Text>
                            </View>
                        </Animated.View>
                    </View>
                </View>
            </Pressable>
        </View>
    );
};

// --- YENİ BİLEŞEN: Preparing Feed Screen (Shader-like Animation) ---
const PreparingFeed = ({ onFinish }: { onFinish: () => void }) => {
    // Animation Replicating the GLSL Shader Feel using Native Primitives
    const sv = useSharedValue(0);

    useEffect(() => {
        sv.value = withRepeat(withTiming(1, { duration: 2000, easing: Easing.linear }), -1);

        // Simulating loading time
        const timer = setTimeout(() => {
            onFinish();
        }, 3000); // 3 seconds viewing time
        return () => clearTimeout(timer);
    }, []);

    const Ring = ({ index, size, color }: { index: number, size: number, color: string }) => {
        const animatedStyle = useAnimatedStyle(() => {
            const rotation = interpolate(sv.value, [0, 1], [0, 360 * (index % 2 === 0 ? 1 : -1)]);
            const scale = interpolate(sv.value, [0, 0.5, 1], [1, 1.1 + (index * 0.05), 1]);
            const opacity = interpolate(sv.value, [0, 0.5, 1], [0.3, 0.8, 0.3]);

            return {
                transform: [
                    { rotate: `${rotation}deg` },
                    { scale }
                ],
                opacity
            };
        });

        return (
            <Animated.View
                style={[
                    styles.ring,
                    { width: size, height: size, borderRadius: size / 2, borderColor: color },
                    animatedStyle
                ]}
            />
        );
    };

    return (
        <View style={styles.container}>
            <View style={StyleSheet.absoluteFill}>
                {/* Deep Dark Background */}
                <LinearGradient colors={['#000000', '#0a0a0a', '#111111']} style={StyleSheet.absoluteFill} />
            </View>

            <View style={styles.preparingContent}>
                <View style={styles.ringsContainer}>
                    {/* Nested Rings to simulate the shader interference pattern */}
                    <Ring index={1} size={width * 0.8} color="#4c1d95" />
                    <Ring index={2} size={width * 0.6} color="#be185d" />
                    <Ring index={3} size={width * 0.4} color="#e11d48" />
                    <Ring index={4} size={width * 0.2} color="#fbbf24" />

                    {/* Center Glow */}
                    <Animated.View style={[styles.centerGlow]} />
                </View>

                <Animated.View entering={FadeInUp.delay(500)} style={styles.preparingTextContainer}>
                    <Text style={styles.preparingTitle}>Personalizing</Text>
                    <Text style={styles.preparingSubtitle}>Curating your story valley...</Text>
                </Animated.View>
            </View>
        </View>
    );
};

// 2. Category Selection Screen (Updated Styles for Visibility)
const CategorySelection = ({ onComplete }: { onComplete: (cats: string[]) => void }) => {
    const [selected, setSelected] = useState<string[]>([]);
    const insets = useSafeAreaInsets();

    const toggleCategory = (id: string) => {
        setSelected(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
    };

    return (
        <View style={styles.container}>
            {/* 1. Ambient Background Layer */}
            <ShaderAnimation />
            <LinearGradient
                colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)', '#000000']}
                style={StyleSheet.absoluteFill}
            />

            {/* 2. Header Content - Floating above */}
            <Animated.View
                entering={FadeInUp.delay(300).springify()}
                style={[styles.headerContainer, { marginTop: insets.top + 20 }]}
            >
                <Text style={styles.headerTitle}>Discover</Text>
                <Text style={styles.headerSubtitle}>Curate your personal reading valley.</Text>
            </Animated.View>

            {/* 3. The "Valley" Container - NOW MORE VISIBLE */}
            <Animated.View
                entering={FadeInUp.delay(500).springify().damping(12)}
                style={[
                    styles.valleyContainer,
                    { marginBottom: insets.bottom + 20 }
                ]}
            >
                {/* Enhanced Glassmorphism */}
                <BlurView intensity={40} style={StyleSheet.absoluteFill} tint="systemThinMaterialDark" />
                <View style={[styles.valleyInner, { paddingBottom: 80 }]}>
                    <Text style={styles.valleyLabel}>SELECT INTERESTS</Text>

                    <View style={styles.valleyGrid}>
                        {CATEGORIES.map((cat, index) => {
                            const isSelected = selected.includes(cat.id);
                            return (
                                <Animated.View
                                    key={cat.id}
                                    layout={LinearTransition.springify()}
                                    entering={FadeInUp.delay(600 + index * 50).springify()}
                                    style={styles.valleyItemWrapper}
                                >
                                    <TouchableOpacity
                                        onPress={() => toggleCategory(cat.id)}
                                        activeOpacity={0.7}
                                        style={[
                                            styles.valleyItem,
                                            isSelected && styles.valleyItemSelected
                                        ]}
                                    >
                                        <Image source={{ uri: cat.image }} style={[styles.valleyImage, isSelected && { opacity: 0.4 }]} />
                                        <LinearGradient
                                            colors={isSelected ? ['rgba(225, 40, 40, 0.5)', 'rgba(225, 40, 40, 0.2)'] : ['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']}
                                            style={StyleSheet.absoluteFill}
                                        />

                                        <View style={styles.valleyItemContent}>
                                            <Text style={[styles.valleyItemText, isSelected && styles.valleyItemTextSelected]}>
                                                {cat.label}
                                            </Text>
                                            {isSelected && (
                                                <Animated.View entering={ZoomIn.duration(300)} style={styles.valleyCheck}>
                                                    <Check size={14} color="#fff" strokeWidth={3} />
                                                </Animated.View>
                                            )}
                                        </View>
                                    </TouchableOpacity>
                                </Animated.View>
                            );
                        })}
                    </View>
                </View>

                {/* Floating Action Button */}
                {selected.length > 0 && (
                    <Animated.View
                        entering={SlideInDown.springify()}
                        exiting={FadeOut}
                        style={styles.fabContainer}
                    >
                        <TouchableOpacity
                            style={styles.fabButton}
                            onPress={() => onComplete(selected)}
                        >
                            <Text style={styles.fabText}>Dive In</Text>
                            <Animated.View style={{ marginLeft: 8 }}>
                                <Check size={20} color="#fff" />
                            </Animated.View>
                        </TouchableOpacity>
                    </Animated.View>
                )}
            </Animated.View>
        </View>
    );
};

// --- MAIN SCREEN ---
const MainScreen = () => {
    const { selectedCategories, setSelectedCategories } = useAppContext();
    const [viewState, setViewState] = useState<'onboarding' | 'preparing' | 'feed'>('onboarding');
    const [data, setData] = useState<NewsItem[]>([]);
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    useEffect(() => {
        if (selectedCategories && selectedCategories.length > 0 && viewState === 'onboarding') {
            // If we already have categories, skip directly to feed (or preparing if preferred)
            setData(generateNews(selectedCategories.join(',')));
            setViewState('feed');
        }
    }, [selectedCategories]);

    const handleOnboardingComplete = (cats: string[]) => {
        setSelectedCategories(cats);
        setData(generateNews(cats.join(',')));
        setViewState('preparing'); // Go to preparing screen
    };

    const handlePreparationFinished = () => {
        setViewState('feed');
    }

    if (viewState === 'onboarding') {
        return <CategorySelection onComplete={handleOnboardingComplete} />;
    }

    if (viewState === 'preparing') {
        return <PreparingFeed onFinish={handlePreparationFinished} />;
    }

    // Feed Screen
    return (
        <Animated.View style={styles.container} entering={FadeInUp.duration(800)}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar
                barStyle="light-content"
                backgroundColor="transparent"
                translucent
            />
            <Animated.FlatList
                data={data}
                keyExtractor={item => item.id}
                renderItem={({ item, index }) => <Page item={item} index={index} scrollY={scrollY} />}
                pagingEnabled
                snapToAlignment="start"
                decelerationRate="fast"
                showsVerticalScrollIndicator={false}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                initialNumToRender={1}
                maxToRenderPerBatch={2}
                windowSize={3}
            />
        </Animated.View>
    );
};

// Helper for StatusBar (wrapper)
const StatusBar = (props: any) => <RNStatusBar {...props} />;

export default MainScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    // Preparing Styles
    preparingContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    ringsContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 60,
    },
    ring: {
        position: 'absolute',
        borderWidth: 2,
        backgroundColor: 'transparent',
        shadowColor: "white",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    centerGlow: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#fff',
        shadowColor: "#fff",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 20,
        elevation: 10,
    },
    preparingTextContainer: {
        marginTop: 40,
        alignItems: 'center',
    },
    preparingTitle: {
        color: '#fff',
        fontSize: 28,
        fontWeight: '300',
        letterSpacing: 2,
        textAlign: 'center',
        marginBottom: 8,
        fontFamily: 'System',
    },
    preparingSubtitle: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 16,
        letterSpacing: 1,
        textAlign: 'center',
    },

    headerContainer: {
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 10,
    },
    headerTitle: {
        fontSize: 32,
        fontFamily: 'System',
        fontWeight: '800',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.5)',
    },
    headerSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        fontWeight: '500',
    },
    valleyContainer: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 30,
        borderRadius: 32,
        overflow: 'hidden',
        borderWidth: 1.5, // Thicker border
        borderColor: 'rgba(255,255,255,0.2)', // More visible border
        backgroundColor: 'rgba(30,30,30,0.7)', // Darker, more opaque background
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
    },
    valleyInner: {
        flex: 1,
        padding: 20,
    },
    valleyLabel: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 20,
        textAlign: 'center',
    },
    valleyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between', // Distribute evenly
        gap: 12,
    },
    valleyItemWrapper: {
        width: '48%', // Almost half
        aspectRatio: 1, // Square cards
        marginBottom: 12,
    },
    valleyItem: {
        flex: 1,
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#1a1a1a', // Slightly lighter card bg
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)', // Visible card border
        // Shadow for depth "levitation"
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 8,
    },
    valleyItemSelected: {
        borderColor: Colors.accent,
        borderWidth: 2, // Thicker Selection Border
        transform: [{ scale: 1.02 }], // Slight grow
        shadowColor: Colors.accent,
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 12,
    },
    valleyImage: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.6,
    },
    valleyItemContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 8,
        zIndex: 2,
    },
    valleyItemText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowRadius: 10,
    },
    valleyItemTextSelected: {
        color: '#fff',
        fontSize: 20, // Grow text slightly
    },
    valleyCheck: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: Colors.accent,
        borderRadius: 12,
        padding: 4,
    },
    fabContainer: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 20,
    },
    fabButton: {
        backgroundColor: Colors.accent,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 36,
        borderRadius: 100,
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    fabText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },

    // --- Page Styles (Existing) ---
    pageContainer: {
        height: height,
        width: width,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    pressableArea: {
        flex: 1,
    },
    centeredWrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    imageContainer: {
        ...StyleSheet.absoluteFillObject,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#333',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    contentContainer: {
        maxWidth: width - 48,
        width: '100%',
    },
    pillContainer: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    pill: {
        backgroundColor: Colors.accent,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    pillText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 16,
        lineHeight: 42,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
        fontFamily: 'System',
    },
    divider: {
        height: 4,
        width: 60,
        backgroundColor: Colors.accent,
        marginBottom: 16,
    },
    summary: {
        fontSize: 16,
        color: '#fff',
        lineHeight: 24,
        marginBottom: 24,
        fontWeight: '400',
        opacity: 0.9,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.2)',
        paddingTop: 16,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#fff',
        marginRight: 8,
    },
    author: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    time: {
        color: '#aaa',
        fontSize: 14,
    },
});

