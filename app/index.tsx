import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { Colors } from '../constants/Colors';
import { BlurView } from 'expo-blur';
import { useAppContext } from '../contexts/AppContext';

const CATEGORIES = [
    'Teknoloji', 'Haberler', 'Spor', 'Tasarım', 'Moda',
    'Yemek', 'Seyahat', 'Bilim', 'Sinema', 'Müzik',
    'Oyun', 'İş Dünyası', 'Sağlık', 'Fotoğrafçılık', 'Mimari'
];

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
    const [selected, setSelected] = useState<string[]>([]);
    const router = useRouter();
    const { setSelectedCategories } = useAppContext();

    const toggleCategory = (cat: string) => {
        if (selected.includes(cat)) {
            setSelected(selected.filter((c: string) => c !== cat));
        } else {
            setSelected([...selected, cat]);
        }
    };

    const handleStart = () => {
        if (selected.length === 0) return;
        setSelectedCategories(selected);
        router.push({
            pathname: '/loader',
            params: { categories: selected.join(',') }
        });
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.gradientStart, Colors.surface]}
                style={styles.background}
            />

            <View style={styles.header}>
                <Text style={styles.title}>İlgi Alanlarınızı Seçin</Text>
                <Text style={styles.subtitle}>Sizin için kişiselleştirilmiş bir akış hazırlayacağız.</Text>
            </View>

            <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
                {CATEGORIES.map((cat, index) => {
                    const isSelected = selected.includes(cat);
                    return (
                        <Pressable key={cat} onPress={() => toggleCategory(cat)}>
                            <Animated.View
                                entering={FadeInDown.delay(index * 50).springify()}
                                layout={Layout.springify()}
                                style={[
                                    styles.chip,
                                    isSelected && styles.chipSelected
                                ]}
                            >
                                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                                    {cat}
                                </Text>
                                {isSelected && <View style={styles.checkMark} />}
                            </Animated.View>
                        </Pressable>
                    );
                })}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Bar */}
            {selected.length > 0 && (
                <Animated.View entering={FadeInDown} style={styles.bottomBarWrapper}>
                    <BlurView intensity={80} tint="dark" style={styles.bottomBar}>
                        <View>
                            <Text style={styles.selectedText}>{selected.length} kategori seçildi</Text>
                            <Text style={styles.selectedSubText} numberOfLines={1}>
                                {selected.join(', ')}
                            </Text>
                        </View>
                        <Pressable onPress={handleStart} style={styles.button}>
                            <Text style={styles.buttonText}>Başla</Text>
                        </Pressable>
                    </BlurView>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 80,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    header: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        lineHeight: 24,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
        justifyContent: 'center',
    },
    chip: {
        width: (width - 40) / 2 - 10,
        height: 100, // Boxy style like FlySportEnes
        backgroundColor: 'rgba(255,255,255,0.05)',
        margin: 5,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    chipSelected: {
        backgroundColor: Colors.accent,
        borderColor: Colors.accent,
    },
    chipText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    chipTextSelected: {
        color: '#fff',
    },
    checkMark: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    bottomBarWrapper: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        borderRadius: 20,
        overflow: 'hidden',
    },
    bottomBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: 'rgba(20,20,20,0.8)',
    },
    selectedText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    selectedSubText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        maxWidth: 200,
    },
    button: {
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 30,
    },
    buttonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
