import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const HISTORY_ITEMS = [
    {
        id: '1',
        orderId: '#ALN-8829',
        date: 'Today, 3:42 PM',
        pickup: 'Market St',
        dropoff: 'Delivery St',
        earnings: '$24.50',
        status: 'completed',
    },
    {
        id: '2',
        orderId: '#ALN-8828',
        date: 'Today, 1:15 PM',
        pickup: 'Central Market',
        dropoff: 'Airport Terminal',
        earnings: '$32.00',
        status: 'completed',
    },
    {
        id: '3',
        orderId: '#ALN-8827',
        date: 'Yesterday, 5:30 PM',
        pickup: 'Downtown Plaza',
        dropoff: 'Skyview Apartments',
        earnings: '$18.50',
        status: 'completed',
    },
];

export default function JobHistory() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Job History</Text>
                <TouchableOpacity style={styles.filterButton}>
                    <MaterialCommunityIcons name="filter-variant" size={24} color="#f5a524" />
                </TouchableOpacity>
            </View>

            {/* Stats Summary */}
            <View style={styles.statsSection}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Today</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>87</Text>
                    <Text style={styles.statLabel}>This Week</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>$1,245</Text>
                    <Text style={styles.statLabel}>Total Earned</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <Text style={styles.listTitle}>Recent Deliveries</Text>
                {HISTORY_ITEMS.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.historyCard}
                        onPress={() => router.push(`/delivery-receipt?id=${item.id}`)}
                    >
                        <View style={styles.cardHeader}>
                            <View style={styles.orderInfo}>
                                <Text style={styles.orderId}>{item.orderId}</Text>
                                <View style={styles.statusBadge}>
                                    <MaterialCommunityIcons name="check-circle" size={14} color="#4ade80" />
                                    <Text style={styles.statusText}>Completed</Text>
                                </View>
                            </View>
                            <Text style={styles.earnings}>{item.earnings}</Text>
                        </View>

                        <Text style={styles.dateText}>{item.date}</Text>

                        <View style={styles.routeSection}>
                            <View style={styles.routeRow}>
                                <MaterialCommunityIcons name="package-variant" size={16} color="#4ade80" />
                                <Text style={styles.routeText}>{item.pickup}</Text>
                            </View>
                            <View style={styles.routeConnector} />
                            <View style={styles.routeRow}>
                                <MaterialCommunityIcons name="map-marker" size={16} color="#f5a524" />
                                <Text style={styles.routeText}>{item.dropoff}</Text>
                            </View>
                        </View>

                        <View style={styles.cardFooter}>
                            <TouchableOpacity style={styles.viewButton}>
                                <Text style={styles.viewButtonText}>View Receipt</Text>
                                <MaterialCommunityIcons name="chevron-right" size={16} color="#f5a524" />
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                ))}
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#2a241d',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
    },
    filterButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statsSection: {
        flexDirection: 'row',
        gap: 12,
        paddingHorizontal: 20,
        marginTop: 8,
        marginBottom: 20,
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
        color: '#f5a524',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    statLabel: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    listTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    historyCard: {
        backgroundColor: '#2a241d',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#393228',
        marginBottom: 12,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    orderInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    orderId: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(74, 222, 128, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        color: '#4ade80',
        fontSize: 11,
        fontWeight: '600',
    },
    earnings: {
        color: '#f5a524',
        fontSize: 18,
        fontWeight: '800',
    },
    dateText: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 12,
        marginBottom: 12,
    },
    routeSection: {
        marginBottom: 12,
    },
    routeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    routeText: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 13,
    },
    routeConnector: {
        width: 2,
        height: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginLeft: 7,
        marginVertical: 4,
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: '#393228',
        paddingTop: 12,
    },
    viewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    viewButtonText: {
        color: '#f5a524',
        fontSize: 13,
        fontWeight: '700',
    },
});
