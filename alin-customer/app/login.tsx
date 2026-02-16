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
                        source={require('../assets/SiderBar_Logo.png')}
                        className="w-48 h-16 mb-8"
                        resizeMode="contain"
                    />
                    <Text className="text-white text-3xl font-bold font-sans text-center">Development Project</Text>
                    <Text className="text-primary mt-2 font-bold tracking-widest uppercase text-xs">Customer App</Text>
                </View>

                {/* Form Section */}
                <View className="space-y-6">
                    <View>
                        <Text className="text-gray-400 mb-2 font-bold text-xs uppercase tracking-wider">Mobile Number</Text>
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
                        <Text className="text-black font-bold text-lg">Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
