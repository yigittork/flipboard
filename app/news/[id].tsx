import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, Image, ScrollView, Pressable, Dimensions } from 'react-native';
import { Colors } from '../../constants/Colors';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';

const { height } = Dimensions.get('window');

export default function NewsDetailScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: params.imageUrl as string }} style={styles.image} resizeMode="cover" />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.gradient}
                    />
                    <Pressable style={styles.closeButton} onPress={() => router.back()}>
                        <BlurView intensity={30} tint="dark" style={styles.closeButtonBlur}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </BlurView>
                    </Pressable>
                </View>

                <View style={styles.content}>
                    <Animated.View entering={FadeInDown.delay(200).duration(600)}>
                        <View style={styles.categoryPill}>
                            <Text style={styles.categoryText}>{params.category}</Text>
                        </View>
                        <Text style={styles.title}>{params.title}</Text>

                        <View style={styles.metaRow}>
                            <View style={styles.authorRow}>
                                <View style={styles.avatar} />
                                <Text style={styles.author}>{params.author}</Text>
                            </View>
                            <Text style={styles.time}>{params.time}</Text>
                        </View>

                        <View style={styles.divider} />
                    </Animated.View>

                    <Animated.View entering={FadeIn.delay(400).duration(800)}>
                        <Text style={styles.bodyText}>
                            {/* Mocking long content if not provided */}
                            {params.summary}
                            {"\n\n"}
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            {"\n\n"}
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            {"\n\n"}
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                        </Text>
                    </Animated.View>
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
    scrollView: {
        flex: 1,
    },
    imageContainer: {
        height: height * 0.5,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '50%',
    },
    closeButton: {
        position: 'absolute',
        top: 60,
        right: 20,
        overflow: 'hidden',
        borderRadius: 20,
    },
    closeButtonBlur: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    content: {
        padding: 24,
        marginTop: -40, // Overlap the image slightly
        backgroundColor: '#000',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    categoryPill: {
        backgroundColor: Colors.accent,
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginBottom: 16,
    },
    categoryText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 20,
        lineHeight: 38,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#ddd',
        marginRight: 8,
    },
    author: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    time: {
        color: '#888',
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: '#333',
        marginBottom: 24,
    },
    bodyText: {
        fontSize: 18,
        color: '#ccc',
        lineHeight: 28,
        fontFamily: 'System',
    },
});
