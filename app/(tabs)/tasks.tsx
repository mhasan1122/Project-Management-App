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
import { Search, Plus, Filter, Calendar, User, Clock, CircleCheck as CheckCircle2, Circle, CircleAlert as AlertCircle, MessageSquare } from 'lucide-react-native';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'in-progress' | 'completed';
  dueDate: string;
  project: string;
  assignee: string;
  comments: number;
  completed: boolean;
}

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
}

function TaskCard({ task, onToggle }: TaskCardProps) {
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  const getStatusColor = () => {
    switch (task.status) {
      case 'completed': return '#059669';
      case 'in-progress': return '#2563EB';
      case 'todo': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const isDueSoon = () => {
    const dueDate = new Date(task.dueDate);
    const now = new Date();
    const diffHours = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    return diffHours <= 24 && diffHours >= 0;
  };

  return (
    <TouchableOpacity style={[styles.taskCard, task.completed && styles.taskCardCompleted]}>
      <View style={styles.taskHeader}>
        <TouchableOpacity 
          style={styles.checkboxContainer}
          onPress={() => onToggle(task.id)}
        >
          {task.completed ? (
            <CheckCircle2 size={20} color="#059669" />
          ) : (
            <Circle size={20} color="#6B7280" />
          )}
        </TouchableOpacity>
        
        <View style={styles.taskContent}>
          <View style={styles.taskTitleRow}>
            <Text style={[styles.taskTitle, task.completed && styles.taskTitleCompleted]}>
              {task.title}
            </Text>
            <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor() }]} />
          </View>
          
          <Text style={styles.taskDescription}>{task.description}</Text>
          
          <View style={styles.taskLabels}>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
              <Text style={styles.statusText}>
                {task.status.replace('-', ' ').toUpperCase()}
              </Text>
            </View>
            <Text style={styles.projectText}>{task.project}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.taskFooter}>
        <View style={styles.taskMeta}>
          <View style={styles.metaItem}>
            <User size={14} color="#6B7280" />
            <Text style={styles.metaText}>{task.assignee}</Text>
          </View>
          <View style={styles.metaItem}>
            <Calendar size={14} color={isDueSoon() ? '#EA580C' : '#6B7280'} />
            <Text style={[styles.metaText, isDueSoon() && styles.dueSoonText]}>
              {task.dueDate}
            </Text>
            {isDueSoon() && <AlertCircle size={14} color="#EA580C" />}
          </View>
          {task.comments > 0 && (
            <View style={styles.metaItem}>
              <MessageSquare size={14} color="#6B7280" />
              <Text style={styles.metaText}>{task.comments}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function Tasks() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Design homepage mockups',
      description: 'Create wireframes and high-fidelity mockups for the new homepage design',
      priority: 'high',
      status: 'in-progress',
      dueDate: 'Dec 12, 2024',
      project: 'Mobile App Redesign',
      assignee: 'Sarah Johnson',
      comments: 3,
      completed: false,
    },
    {
      id: '2',
      title: 'Implement authentication system',
      description: 'Set up user login, registration, and password reset functionality',
      priority: 'high',
      status: 'todo',
      dueDate: 'Dec 11, 2024',
      project: 'API Integration',
      assignee: 'Mike Chen',
      comments: 1,
      completed: false,
    },
    {
      id: '3',
      title: 'Database schema review',
      description: 'Review and optimize the current database schema for better performance',
      priority: 'medium',
      status: 'completed',
      dueDate: 'Dec 8, 2024',
      project: 'Database Optimization',
      assignee: 'Alex Thompson',
      comments: 5,
      completed: true,
    },
    {
      id: '4',
      title: 'Write API documentation',
      description: 'Create comprehensive documentation for all REST API endpoints',
      priority: 'medium',
      status: 'in-progress',
      dueDate: 'Dec 15, 2024',
      project: 'API Integration',
      assignee: 'Lisa Wong',
      comments: 2,
      completed: false,
    },
    {
      id: '5',
      title: 'Setup CI/CD pipeline',
      description: 'Configure automated testing and deployment pipeline',
      priority: 'low',
      status: 'todo',
      dueDate: 'Dec 20, 2024',
      project: 'Website Migration',
      assignee: 'David Park',
      comments: 0,
      completed: false,
    },
  ]);

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, status: !task.completed ? 'completed' : 'todo' }
        : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || task.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getTaskCounts = () => {
    return {
      all: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
    };
  };

  const counts = getTaskCounts();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tasks</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search tasks..."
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
        {[
          { key: 'all', label: 'All', count: counts.all },
          { key: 'todo', label: 'To Do', count: counts.todo },
          { key: 'in-progress', label: 'In Progress', count: counts['in-progress'] },
          { key: 'completed', label: 'Done', count: counts.completed },
        ].map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterTab,
              selectedFilter === filter.key && styles.filterTabActive
            ]}
            onPress={() => setSelectedFilter(filter.key)}
          >
            <Text
              style={[
                styles.filterTabText,
                selectedFilter === filter.key && styles.filterTabTextActive
              ]}
            >
              {filter.label} ({filter.count})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
        {filteredTasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onToggle={handleToggleTask}
          />
        ))}
        
        {filteredTasks.length === 0 && (
          <View style={styles.emptyState}>
            <Clock size={48} color="#9CA3AF" />
            <Text style={styles.emptyStateTitle}>No tasks found</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery ? 'Try adjusting your search terms' : 'Create your first task to get started'}
            </Text>
          </View>
        )}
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
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  tasksList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  taskCardCompleted: {
    opacity: 0.7,
    backgroundColor: '#F9FAFB',
  },
  taskHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  checkboxContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  taskContent: {
    flex: 1,
  },
  taskTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  priorityIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 10,
  },
  taskLabels: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  projectText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
  },
  taskFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  dueSoonText: {
    color: '#EA580C',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});