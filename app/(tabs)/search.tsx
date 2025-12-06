import { View, Text, StyleSheet, TextInput, ScrollView, Pressable } from 'react-native';
import { Colors } from '../../constants/Colors';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const TRENDING = ['Technology', 'AI', 'Climate', 'Space', 'Health', 'Finance'];

export default function SearchScreen() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#000', '#0a0a0a']}
                style={StyleSheet.absoluteFill}
            />

            <Animated.View
                entering={SlideInDown.springify()}
                style={styles.searchContainer}
            >
                <BlurView intensity={20} tint="dark" style={styles.searchBox}>
                    <Ionicons name="search" size={24} color="#666" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search news, topics..."
                        placeholderTextColor="#666"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <Pressable onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={24} color="#666" />
                        </Pressable>
                    )}
                </BlurView>
            </Animated.View>

            <ScrollView style={styles.content}>
                <Animated.View entering={FadeIn.delay(200)}>
                    <Text style={styles.sectionTitle}>Trending Now</Text>
                    <View style={styles.tagsContainer}>
                        {TRENDING.map((tag, index) => (
                            <Animated.View
                                key={tag}
                                entering={FadeIn.delay(300 + index * 50)}
                            >
                                <Pressable style={styles.tag}>
                                    <Ionicons name="trending-up" size={16} color={Colors.accent} />
                                    <Text style={styles.tagText}>{tag}</Text>
                                </Pressable>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    searchContainer: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        overflow: 'hidden',
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        color: '#fff',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 16,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    tagText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});
