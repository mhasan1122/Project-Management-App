import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Plus, TrendingUp, Clock, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, Users, SquareCheck as CheckSquare } from 'lucide-react-native';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

function StatCard({ title, value, icon, color, bgColor }: StatCardProps) {
  return (
    <View style={[styles.statCard, { backgroundColor: bgColor }]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          {icon}
        </View>
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

interface NotificationItemProps {
  title: string;
  message: string;
  time: string;
  type: 'task' | 'mention' | 'deadline';
}

function NotificationItem({ title, message, time, type }: NotificationItemProps) {
  const getTypeColor = () => {
    switch (type) {
      case 'task': return '#2563EB';
      case 'mention': return '#7C3AED';
      case 'deadline': return '#EA580C';
      default: return '#6B7280';
    }
  };

  return (
    <TouchableOpacity style={styles.notificationItem}>
      <View style={[styles.notificationDot, { backgroundColor: getTypeColor() }]} />
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{title}</Text>
        <Text style={styles.notificationMessage}>{message}</Text>
        <Text style={styles.notificationTime}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function Dashboard() {
  const stats = [
    {
      title: 'Active Projects',
      value: '8',
      icon: <TrendingUp size={20} color="#FFFFFF" />,
      color: '#2563EB',
      bgColor: '#EFF6FF',
    },
    {
      title: 'Pending Tasks',
      value: '24',
      icon: <Clock size={20} color="#FFFFFF" />,
      color: '#EA580C',
      bgColor: '#FFF7ED',
    },
    {
      title: 'Completed Today',
      value: '12',
      icon: <CheckCircle size={20} color="#FFFFFF" />,
      color: '#059669',
      bgColor: '#F0FDF4',
    },
    {
      title: 'Team Members',
      value: '15',
      icon: <Users size={20} color="#FFFFFF" />,
      color: '#7C3AED',
      bgColor: '#F5F3FF',
    },
  ];

  const notifications = [
    {
      title: 'New Task Assigned',
      message: 'Design homepage mockups - Due tomorrow',
      time: '2 minutes ago',
      type: 'task' as const,
    },
    {
      title: 'You were mentioned',
      message: '@john mentioned you in "Mobile App" project',
      time: '15 minutes ago',
      type: 'mention' as const,
    },
    {
      title: 'Deadline Reminder',
      message: 'API Integration task due in 2 hours',
      time: '1 hour ago',
      type: 'deadline' as const,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back!</Text>
            <Text style={styles.nameText}>Sarah Johnson</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color="#374151" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Plus size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>New Project</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
              <CheckSquare size={20} color="#2563EB" />
              <Text style={[styles.actionButtonText, styles.actionButtonSecondaryText]}>
                Add Task
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            {notifications.map((notification, index) => (
              <NotificationItem key={index} {...notification} />
            ))}
          </View>
        </View>

        {/* Current Projects Preview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Projects</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.projectsList}>
            <TouchableOpacity style={styles.projectCard}>
              <View style={styles.projectHeader}>
                <View style={[styles.projectStatus, { backgroundColor: '#059669' }]} />
                <Text style={styles.projectName}>Mobile App Redesign</Text>
              </View>
              <Text style={styles.projectDescription}>
                Complete redesign of the mobile application with new UI/UX
              </Text>
              <View style={styles.projectMeta}>
                <Text style={styles.projectProgress}>Progress: 75%</Text>
                <Text style={styles.projectDue}>Due: Dec 15</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.projectCard}>
              <View style={styles.projectHeader}>
                <View style={[styles.projectStatus, { backgroundColor: '#EA580C' }]} />
                <Text style={styles.projectName}>API Integration</Text>
              </View>
              <Text style={styles.projectDescription}>
                Integrate new payment gateway and user management APIs
              </Text>
              <View style={styles.projectMeta}>
                <Text style={styles.projectProgress}>Progress: 45%</Text>
                <Text style={styles.projectDue}>Due: Dec 20</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  nameText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  statTitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  actionButtonSecondaryText: {
    color: '#2563EB',
  },
  activityList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  projectsList: {
    gap: 12,
  },
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  projectStatus: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  projectDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  projectMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectProgress: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '600',
  },
  projectDue: {
    fontSize: 12,
    color: '#6B7280',
  },
});