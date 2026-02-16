import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Profile() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <View style={styles.profileSection}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>AT</Text>
                </View>
                <Text style={styles.name}>Alex Thompson</Text>
                <Text style={styles.email}>alex.thompson@alindirect.com</Text>
            </View>

            <View style={styles.menuSection}>
                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons name="account-edit" size={22} color="#f5a524" />
                    <Text style={styles.menuText}>Edit Profile</Text>
                    <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.3)" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons name="cog" size={22} color="#f5a524" />
                    <Text style={styles.menuText}>Settings</Text>
                    <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.3)" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <MaterialCommunityIcons name="help-circle" size={22} color="#f5a524" />
                    <Text style={styles.menuText}>Help & Support</Text>
                    <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.3)" />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
                    <MaterialCommunityIcons name="logout" size={22} color="#ef4444" />
                    <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181511',
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '800',
    },
    profileSection: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#f5a524',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    avatarText: {
        color: '#181511',
        fontSize: 28,
        fontWeight: '800',
    },
    name: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 4,
    },
    email: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
    },
    menuSection: {
        paddingHorizontal: 20,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 12,
    },
    menuText: {
        flex: 1,
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    logoutItem: {
        marginTop: 20,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    logoutText: {
        color: '#ef4444',
    },
});
