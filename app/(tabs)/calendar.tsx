import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
} from 'lucide-react-native';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'task' | 'meeting' | 'deadline';
  time: string;
  duration?: string;
  location?: string;
  attendees?: number;
  priority: 'high' | 'medium' | 'low';
}

interface DayEvents {
  date: number;
  events: CalendarEvent[];
  isToday?: boolean;
  isOtherMonth?: boolean;
}

function EventCard({ event }: { event: CalendarEvent }) {
  const getEventColor = () => {
    switch (event.type) {
      case 'task': return '#2563EB';
      case 'meeting': return '#7C3AED';
      case 'deadline': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const getPriorityColor = () => {
    switch (event.priority) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  return (
    <TouchableOpacity style={[styles.eventCard, { borderLeftColor: getEventColor() }]}>
      <View style={styles.eventHeader}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <View style={[styles.priorityDot, { backgroundColor: getPriorityColor() }]} />
      </View>
      
      <View style={styles.eventMeta}>
        <View style={styles.metaItem}>
          <Clock size={14} color="#6B7280" />
          <Text style={styles.metaText}>
            {event.time} {event.duration && `(${event.duration})`}
          </Text>
        </View>
        
        {event.location && (
          <View style={styles.metaItem}>
            <MapPin size={14} color="#6B7280" />
            <Text style={styles.metaText}>{event.location}</Text>
          </View>
        )}
        
        {event.attendees && (
          <View style={styles.metaItem}>
            <Users size={14} color="#6B7280" />
            <Text style={styles.metaText}>{event.attendees} attendees</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

function CalendarGrid({ days, onDateSelect }: { days: DayEvents[], onDateSelect: (date: number) => void }) {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return (
    <View style={styles.calendarGrid}>
      <View style={styles.dayHeaders}>
        {dayNames.map((day) => (
          <Text key={day} style={styles.dayHeader}>{day}</Text>
        ))}
      </View>
      
      <View style={styles.daysGrid}>
        {days.map((day, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dayCell,
              day.isToday && styles.todayCell,
              day.isOtherMonth && styles.otherMonthCell,
            ]}
            onPress={() => onDateSelect(day.date)}
          >
            <Text style={[
              styles.dayNumber,
              day.isToday && styles.todayNumber,
              day.isOtherMonth && styles.otherMonthNumber,
            ]}>
              {day.date}
            </Text>
            {day.events.length > 0 && (
              <View style={styles.eventIndicators}>
                {day.events.slice(0, 3).map((event, eventIndex) => {
                  const color = event.type === 'task' ? '#2563EB' : 
                               event.type === 'meeting' ? '#7C3AED' : '#DC2626';
                  return (
                    <View 
                      key={eventIndex}
                      style={[styles.eventDot, { backgroundColor: color }]} 
                    />
                  );
                })}
                {day.events.length > 3 && (
                  <Text style={styles.moreEvents}>+{day.events.length - 3}</Text>
                )}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  // Mock data for calendar events
  const events: { [key: number]: CalendarEvent[] } = {
    10: [
      {
        id: '1',
        title: 'Design Review Meeting',
        type: 'meeting',
        time: '2:00 PM',
        duration: '1 hour',
        location: 'Conference Room A',
        attendees: 5,
        priority: 'high',
      },
    ],
    12: [
      {
        id: '2',
        title: 'Homepage Mockups Due',
        type: 'deadline',
        time: '5:00 PM',
        priority: 'high',
      },
      {
        id: '3',
        title: 'Team Standup',
        type: 'meeting',
        time: '9:00 AM',
        duration: '30 mins',
        attendees: 8,
        priority: 'medium',
      },
    ],
    15: [
      {
        id: '4',
        title: 'API Documentation',
        type: 'task',
        time: '10:00 AM',
        priority: 'medium',
      },
    ],
    18: [
      {
        id: '5',
        title: 'Client Presentation',
        type: 'meeting',
        time: '3:00 PM',
        duration: '2 hours',
        location: 'Main Conference Room',
        attendees: 12,
        priority: 'high',
      },
    ],
  };

  const generateCalendarDays = (): DayEvents[] => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const today = new Date();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();
    
    const days: DayEvents[] = [];
    
    // Add previous month's days
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = prevMonth.getDate() - i;
      days.push({
        date,
        events: [],
        isOtherMonth: true,
      });
    }
    
    // Add current month's days
    for (let date = 1; date <= daysInMonth; date++) {
      days.push({
        date,
        events: events[date] || [],
        isToday: date === today.getDate() && 
                month === today.getMonth() && 
                year === today.getFullYear(),
      });
    }
    
    // Add next month's days to fill the grid
    const totalCells = 42; // 6 rows × 7 days
    const remainingCells = totalCells - days.length;
    for (let date = 1; date <= remainingCells; date++) {
      days.push({
        date,
        events: [],
        isOtherMonth: true,
      });
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const selectedDateEvents = events[selectedDate] || [];
  const days = generateCalendarDays();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calendar</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.calendarHeader}>
        <View style={styles.monthNavigation}>
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => navigateMonth('prev')}
          >
            <ChevronLeft size={20} color="#374151" />
          </TouchableOpacity>
          
          <Text style={styles.monthTitle}>{formatMonthYear(currentDate)}</Text>
          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => navigateMonth('next')}
          >
            <ChevronRight size={20} color="#374151" />
          </TouchableOpacity>
        </View>

        <View style={styles.viewModeToggle}>
          {(['month', 'week', 'day'] as const).map((mode) => (
            <TouchableOpacity
              key={mode}
              style={[
                styles.viewModeButton,
                viewMode === mode && styles.viewModeButtonActive
              ]}
              onPress={() => setViewMode(mode)}
            >
              <Text style={[
                styles.viewModeText,
                viewMode === mode && styles.viewModeTextActive
              ]}>
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <CalendarGrid 
        days={days}
        onDateSelect={setSelectedDate}
      />

      <View style={styles.eventsSection}>
        <Text style={styles.eventsSectionTitle}>
          {selectedDate} {currentDate.toLocaleDateString('en-US', { month: 'long' })}
        </Text>
        
        <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
          {selectedDateEvents.length > 0 ? (
            selectedDateEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <View style={styles.noEvents}>
              <Calendar size={32} color="#9CA3AF" />
              <Text style={styles.noEventsText}>No events scheduled</Text>
            </View>
          )}
        </ScrollView>
      </View>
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
  calendarHeader: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  monthNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  monthTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  viewModeToggle: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
  },
  viewModeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  viewModeButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  viewModeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  viewModeTextActive: {
    color: '#2563EB',
  },
  calendarGrid: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  dayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    paddingVertical: 8,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 8,
    position: 'relative',
  },
  todayCell: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
  },
  otherMonthCell: {
    opacity: 0.3,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  todayNumber: {
    color: '#2563EB',
    fontWeight: '700',
  },
  otherMonthNumber: {
    color: '#9CA3AF',
  },
  eventIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 2,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  moreEvents: {
    fontSize: 8,
    color: '#6B7280',
    marginLeft: 2,
  },
  eventsSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  eventsSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  eventsList: {
    flex: 1,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderColor: '#E5E7EB',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  eventMeta: {
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: '#6B7280',
  },
  noEvents: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noEventsText: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 12,
  },
});