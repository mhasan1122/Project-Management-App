import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Plus, Filter, Users, Calendar, MoveVertical as MoreVertical, User } from 'lucide-react-native';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
  dueDate: string;
  members: number;
  priority: 'high' | 'medium' | 'low';
}

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const getStatusColor = () => {
    switch (project.status) {
      case 'active': return '#059669';
      case 'completed': return '#2563EB';
      case 'on-hold': return '#EA580C';
      default: return '#6B7280';
    }
  };

  const getPriorityColor = () => {
    switch (project.priority) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  return (
    <TouchableOpacity style={styles.projectCard}>
      <View style={styles.projectHeader}>
        <View style={styles.projectTitleRow}>
          <Text style={styles.projectTitle}>{project.name}</Text>
          <TouchableOpacity style={styles.menuButton}>
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
        <View style={styles.projectLabels}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
            <Text style={styles.statusText}>
              {project.status.replace('-', ' ').toUpperCase()}
            </Text>
          </View>
          <View style={[styles.priorityBadge, { borderColor: getPriorityColor() }]}>
            <Text style={[styles.priorityText, { color: getPriorityColor() }]}>
              {project.priority.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
      
      <Text style={styles.projectDescription}>{project.description}</Text>
      
      <View style={styles.progressSection}>
        <Text style={styles.progressLabel}>Progress: {project.progress}%</Text>
        <View style={styles.progressBar}>
          <View 
            style={[styles.progressFill, { width: `${project.progress}%` }]} 
          />
        </View>
      </View>
      
      <View style={styles.projectFooter}>
        <View style={styles.projectMeta}>
          <View style={styles.metaItem}>
            <Users size={16} color="#6B7280" />
            <Text style={styles.metaText}>{project.members} members</Text>
          </View>
          <View style={styles.metaItem}>
            <Calendar size={16} color="#6B7280" />
            <Text style={styles.metaText}>{project.dueDate}</Text>
          </View>
        </View>
        <View style={styles.avatarGroup}>
          <View style={styles.avatar}>
            <User size={14} color="#FFFFFF" />
          </View>
          <View style={[styles.avatar, { marginLeft: -8 }]}>
            <User size={14} color="#FFFFFF" />
          </View>
          <View style={[styles.avatar, { marginLeft: -8, backgroundColor: '#E5E7EB' }]}>
            <Text style={styles.avatarMore}>+{project.members - 2}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const projects: Project[] = [
    {
      id: '1',
      name: 'Mobile App Redesign',
      description: 'Complete redesign of the mobile application with new UI/UX patterns and improved user experience.',
      status: 'active',
      progress: 75,
      dueDate: 'Dec 15, 2024',
      members: 8,
      priority: 'high',
    },
    {
      id: '2',
      name: 'API Integration',
      description: 'Integrate new payment gateway and user management APIs with enhanced security features.',
      status: 'active',
      progress: 45,
      dueDate: 'Dec 20, 2024',
      members: 5,
      priority: 'medium',
    },
    {
      id: '3',
      name: 'Website Migration',
      description: 'Migrate company website to new hosting platform with improved performance and SEO.',
      status: 'completed',
      progress: 100,
      dueDate: 'Nov 30, 2024',
      members: 6,
      priority: 'low',
    },
    {
      id: '4',
      name: 'Database Optimization',
      description: 'Optimize database queries and implement caching strategies for better performance.',
      status: 'on-hold',
      progress: 30,
      dueDate: 'Jan 15, 2025',
      members: 4,
      priority: 'medium',
    },
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || project.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Projects</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search projects..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterTabs}>
        {['all', 'active', 'completed', 'on-hold'].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterTab,
              selectedFilter === filter && styles.filterTabActive
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterTabText,
                selectedFilter === filter && styles.filterTabTextActive
              ]}
            >
              {filter === 'on-hold' ? 'On Hold' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.projectsList} showsVerticalScrollIndicator={false}>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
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
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#2563EB',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    marginLeft: 12,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterTabActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  projectsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  projectHeader: {
    marginBottom: 12,
  },
  projectTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 12,
  },
  menuButton: {
    padding: 4,
  },
  projectLabels: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  projectDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  progressSection: {
    marginBottom: 16,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectMeta: {
    flex: 1,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
  },
  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarMore: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
  },
});