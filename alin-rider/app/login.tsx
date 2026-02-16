import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StatusBar, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
    const router = useRouter();
    const [phone, setPhone] = useState('');

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <StatusBar barStyle="light-content" backgroundColor="#0F1117" />

            <View className="flex-1 px-8 justify-center">
                {/* Header Section */}
                <View className="items-center mb-12">
                    <Image
                        source={require('../assets/Login_logo.png')}
                        className="w-40 h-40 mb-4"
                        resizeMode="contain"
                    />
                    <Text className="text-white text-2xl font-bold font-sans">Welcome Back</Text>
                    <Text className="text-gray-400 mt-2 font-sans">Sign in to continue delivery</Text>
                </View>

                {/* Form Section */}
                <View className="space-y-6">
                    <View>
                        <Text className="text-gray-400 mb-2 font-bold text-xs uppercase tracking-wider">Phone Number</Text>
                        <View className="bg-card-dark rounded-xl h-14 flex-row items-center px-4 border border-gray-800 focus:border-primary">
                            <Text className="text-gray-400 mr-2">+63</Text>
                            <TextInput
                                placeholder="912 345 6789"
                                placeholderTextColor="#666"
                                className="flex-1 text-white font-medium text-lg h-full"
                                keyboardType="phone-pad"
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        className="bg-primary h-14 rounded-xl items-center justify-center shadow-lg shadow-amber-500/20 active:opacity-90"
                        onPress={() => console.log('Login pressed')}
                    >
                        <Text className="text-black font-bold text-lg">Send OTP</Text>
                    </TouchableOpacity>

                    <View className="flex-row justify-center mt-4">
                        <Text className="text-gray-500 text-sm">Don't have an account? </Text>
                        <TouchableOpacity>
                            <Text className="text-primary font-bold text-sm">Register as Rider</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
