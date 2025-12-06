import { View, Text, StyleSheet, ScrollView, Dimensions, Image, Pressable } from 'react-native';
import { Colors } from '../../constants/Colors';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const CATEGORIES = [
    { id: '1', name: 'Technology', image: 'https://picsum.photos/seed/tech/400/300' },
    { id: '2', name: 'Science', image: 'https://picsum.photos/seed/science/400/300' },
    { id: '3', name: 'Sports', image: 'https://picsum.photos/seed/sports/400/300' },
    { id: '4', name: 'Entertainment', image: 'https://picsum.photos/seed/entertainment/400/300' },
    { id: '5', name: 'Business', image: 'https://picsum.photos/seed/business/400/300' },
    { id: '6', name: 'Health', image: 'https://picsum.photos/seed/health/400/300' },
];

export default function ExploreScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.gradientStart, Colors.surface]}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.header}>
                <Text style={styles.title}>Explore</Text>
                <Text style={styles.subtitle}>Discover new topics</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.grid}
                showsVerticalScrollIndicator={false}
            >
                {CATEGORIES.map((category, index) => (
                    <Animated.View
                        key={category.id}
                        entering={FadeInDown.delay(index * 100).springify()}
                    >
                        <Pressable style={styles.card}>
                            <Image
                                source={{ uri: category.image }}
                                style={styles.cardImage}
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.8)']}
                                style={styles.cardGradient}
                            />
                            <Text style={styles.cardTitle}>{category.name}</Text>
                        </Pressable>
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
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
        paddingBottom: 120,
        justifyContent: 'space-between',
    },
    card: {
        width: (width - 30) / 2,
        height: 200,
        marginBottom: 10,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#1a1a1a',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    cardGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '50%',
    },
    cardTitle: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
});
