import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function RiderDashboard() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.welcomeText}>Welcome back,</Text>
                        <Text style={styles.nameText}>Alex Thompson</Text>
                    </View>
                    <TouchableOpacity style={styles.syncButton}>
                        <MaterialCommunityIcons name="sync" size={20} color="#f5a524" />
                        <Text style={styles.syncText}>Sync Pending</Text>
                    </TouchableOpacity>
                </View>

                {/* Sync Alert */}
                <View style={styles.alert}>
                    <MaterialCommunityIcons name="alert-circle" size={18} color="#f5a524" />
                    <Text style={styles.alertText}>
                        Your local data is not yet synchronized.
                    </Text>
                </View>

                {/* Active Order Card */}
                <View style={styles.activeOrderCard}>
                    <View style={styles.orderHeader}>
                        <Text style={styles.orderLabel}>Order ID: #ALN-8829</Text>
                        <View style={styles.statusBadge}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>Out for Delivery</Text>
                        </View>
                    </View>

                    <View style={styles.addressSection}>
                        <MaterialCommunityIcons name="map-marker" size={20} color="#f5a524" />
                        <View style={styles.addressContent}>
                            <Text style={styles.addressText}>123 Delivery St, Downtown</Text>
                            <View style={styles.etaRow}>
                                <Text style={styles.etaLabel}>Est. Arrival</Text>
                                <Text style={styles.etaTime}>12 mins</Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.viewMapButton}
                        onPress={() => router.push('/navigation')}
                    >
                        <MaterialCommunityIcons name="navigation" size={18} color="#181511" />
                        <Text style={styles.viewMapText}>VIEW ROUTE</Text>
                    </TouchableOpacity>
                </View>

                {/* Today's Stats */}
                <View style={styles.statsSection}>
                    <View style={styles.statsSectionHeader}>
                        <Text style={styles.statsSectionTitle}>Today's Stats</Text>
                        <TouchableOpacity onPress={() => router.push('/history')}>
                            <Text style={styles.viewHistoryLink}>View History</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Completed</Text>
                            <MaterialCommunityIcons name="check-circle" size={24} color="#4ade80" />
                        </View>

                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>1</Text>
                            <Text style={styles.statLabel}>Active</Text>
                            <MaterialCommunityIcons name="clock-outline" size={24} color="#f5a524" />
                        </View>

                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>0</Text>
                            <Text style={styles.statLabel}>Cancelled</Text>
                            <MaterialCommunityIcons name="close-circle" size={24} color="#ef4444" />
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                    <Text style={styles.quickActionsTitle}>Quick Actions</Text>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/(tabs)/offers')}
                    >
                        <MaterialCommunityIcons name="tag-multiple" size={20} color="#f5a524" />
                        <Text style={styles.actionButtonText}>Browse Available Offers</Text>
                        <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.3)" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/history')}
                    >
                        <MaterialCommunityIcons name="history" size={20} color="#f5a524" />
                        <Text style={styles.actionButtonText}>View Job History</Text>
                        <MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.3)" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181511',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    welcomeText: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
    },
    nameText: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '800',
        marginTop: 4,
    },
    syncButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.2)',
    },
    syncText: {
        color: '#f5a524',
        fontSize: 12,
        fontWeight: '600',
    },
    alert: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: 'rgba(245, 165, 36, 0.08)',
        marginHorizontal: 20,
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(245, 165, 36, 0.15)',
    },
    alertText: {
        flex: 1,
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 13,
    },
    activeOrderCard: {
        backgroundColor: '#2a241d',
        marginHorizontal: 20,
        marginTop: 20,
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#393228',
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    orderLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(245, 165, 36, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#f5a524',
    },
    statusText: {
        color: '#f5a524',
        fontSize: 11,
        fontWeight: '600',
    },
    addressSection: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    addressContent: {
        flex: 1,
    },
    addressText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    etaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    etaLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 13,
    },
    etaTime: {
        color: '#f5a524',
        fontSize: 14,
        fontWeight: '700',
    },
    viewMapButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#f5a524',
        paddingVertical: 14,
        borderRadius: 10,
    },
    viewMapText: {
        color: '#181511',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
    },
    statsSection: {
        paddingHorizontal: 20,
        marginTop: 28,
    },
    statsSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    statsSectionTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
    },
    viewHistoryLink: {
        color: '#f5a524',
        fontSize: 13,
        fontWeight: '600',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        alignItems: 'center',
    },
    statValue: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 4,
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    quickActions: {
        paddingHorizontal: 20,
        marginTop: 28,
        marginBottom: 20,
    },
    quickActionsTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 12,
    },
    actionButtonText: {
        flex: 1,
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
});
