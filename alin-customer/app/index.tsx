import React, { useEffect } from 'react';
import { View, Image, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, withDelay } from 'react-native-reanimated';

export default function SplashScreen() {
    const router = useRouter();
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.8);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 1000 });
        scale.value = withTiming(1, { duration: 1000 });

        const timeout = setTimeout(() => {
            router.replace('/login');
        }, 3000);

        return () => clearTimeout(timeout);
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <View className="flex-1 bg-background-dark items-center justify-center">
            <StatusBar barStyle="light-content" backgroundColor="#0F1117" />
            <Animated.View style={animatedStyle} className="items-center">
                {/* Using the local asset for the full logo */}
                <Image
                    source={require('../assets/Login_logo.png')}
                    className="w-64 h-64"
                    resizeMode="contain"
                />
            </Animated.View>
        </View>
    );
}
