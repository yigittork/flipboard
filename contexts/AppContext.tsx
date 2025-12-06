import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppContextType {
    selectedCategories: string[];
    setSelectedCategories: (categories: string[]) => void;
}

const AppContext = createContext<AppContextType>({
    selectedCategories: [],
    setSelectedCategories: () => { },
});

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    const [selectedCategories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        // Load saved categories on mount
        AsyncStorage.getItem('selectedCategories').then((saved) => {
            if (saved) {
                setCategories(JSON.parse(saved));
            }
        });
    }, []);

    const setSelectedCategories = async (categories: string[]) => {
        setCategories(categories);
        await AsyncStorage.setItem('selectedCategories', JSON.stringify(categories));
    };

    return (
        <AppContext.Provider value={{ selectedCategories, setSelectedCategories }}>
            {children}
        </AppContext.Provider>
    );
};
