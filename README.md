# Project Management App

A modern, cross-platform project management application built with React Native and Expo, featuring a clean UI, role-based authentication, and comprehensive project tracking capabilities.

## ✨ Features

### 🔐 Authentication System
- **Role-based authentication** with three user types:
  - **Admin**: Full system access and management
  - **Project Manager**: Project oversight and team coordination
  - **Team Member**: Task execution and collaboration
- **Quick login** functionality for development and testing
- Secure password management with visibility toggle

### 📊 Dashboard
- **Comprehensive overview** with key metrics:
  - Active projects count
  - Pending tasks counter
  - Daily completion tracking
  - Team member statistics
- **Real-time notifications** with categorized alerts:
  - Task assignments
  - Project mentions
  - Deadline reminders
- **Quick actions** for creating projects and tasks
- **Recent activity** timeline

### 📁 Project Management
- **Project tracking** with status indicators:
  - Active, Completed, On-hold statuses
  - Progress visualization with percentage bars
  - Priority levels (High, Medium, Low)
- **Team collaboration** features:
  - Member avatars and team size display
  - Due date tracking
  - Project descriptions and metadata
- **Search and filtering** capabilities
- **Project cards** with comprehensive information display

### ✅ Task Management
- **Task organization** with status tracking:
  - Todo, In-progress, Completed states
  - Priority indicators
  - Due date monitoring with overdue alerts
- **Interactive task completion** with checkbox toggles
- **Assignment tracking** with assignee information
- **Comment system** integration
- **Project association** for task categorization

### 📅 Calendar Integration
- Dedicated calendar view for deadline tracking
- Project and task scheduling
- Timeline visualization

### 👤 User Profile
- Personal profile management
- User role display
- Account settings access

## 🛠️ Technical Stack

### Frontend Framework
- **React Native** (0.79.1) - Cross-platform mobile development
- **React** (19.0.0) - Component-based UI library
- **Expo** (53.0.0) - Development platform and toolchain

### Navigation & UI
- **Expo Router** (5.0.2) - File-based routing system
- **React Navigation** - Tab-based navigation
- **Lucide React Native** - Consistent icon system
- **React Native Gesture Handler** - Touch gesture management

### Development Tools
- **TypeScript** (5.8.3) - Type-safe development
- **Expo CLI** - Development server and build tools
- **Metro** - JavaScript bundler

### Platform Support
- **iOS** with tablet support
- **Android** with new architecture
- **Web** deployment capability

## 🚀 Getting Started

### Prerequisites
- Node.js (16.x or higher)
- npm or yarn package manager
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Project Management app"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Run on device/simulator**
   - **iOS**: Press `i` to open iOS Simulator
   - **Android**: Press `a` to open Android Emulator
   - **Web**: Press `w` to open in browser

### Available Scripts

```bash
# Start development server
npm run dev

# Build for web deployment
npm run build:web

# Run linting
npm run lint
```

## 📱 App Structure

```
app/
├── (tabs)/                 # Tab-based navigation screens
│   ├── _layout.tsx         # Tab navigation configuration
│   ├── index.tsx          # Dashboard screen
│   ├── projects.tsx       # Projects management
│   ├── tasks.tsx          # Task management
│   ├── calendar.tsx       # Calendar view
│   └── profile.tsx        # User profile
├── _layout.tsx            # Root layout configuration
└── index.tsx              # App entry point

components/
└── AuthScreen.tsx         # Authentication component

contexts/
└── AuthContext.tsx        # Authentication state management

assets/
└── images/                # App icons and images
    ├── icon.png
    └── favicon.png
```

## 🎯 Key Features Deep Dive

### Authentication Flow
The app implements a sophisticated authentication system with role-based access:

- **Quick Login**: Development-friendly instant login with predefined roles
- **Form Authentication**: Traditional email/password login with validation
- **Role Management**: Three distinct user roles with appropriate permissions
- **State Management**: Centralized authentication state using React Context

### Dashboard Analytics
The dashboard provides comprehensive project insights:

- **Statistics Grid**: Visual representation of key metrics
- **Activity Feed**: Real-time updates on project activities
- **Quick Actions**: Streamlined access to common tasks
- **Project Previews**: Snapshot of current project status

### Project Organization
Projects are managed with detailed tracking:

- **Status Management**: Clear visual indicators for project states
- **Progress Tracking**: Percentage-based progress visualization
- **Team Collaboration**: Member management and assignment
- **Priority System**: Color-coded priority levels

### Task Workflow
Tasks support a complete workflow management:

- **Interactive Completion**: One-tap task completion/reopening
- **Due Date Alerts**: Visual indicators for approaching deadlines
- **Assignment Tracking**: Clear assignee identification
- **Comment Integration**: Built-in discussion capabilities

## 🎨 Design System

### Color Palette
- **Primary Blue**: #2563EB (Actions, links, active states)
- **Success Green**: #059669 (Completed, success states)
- **Warning Orange**: #EA580C (Due dates, warnings)
- **Error Red**: #DC2626 (High priority, errors)
- **Neutral Gray**: #6B7280 (Text, inactive states)

### Typography
- **Headers**: Bold weights (600-700) for hierarchy
- **Body Text**: Regular weight (400) for readability
- **UI Elements**: Medium weight (500) for interface components

### Layout Principles
- **Card-based Design**: Information grouped in distinct cards
- **Consistent Spacing**: 8px grid system for uniform spacing
- **Touch-friendly**: 44pt minimum touch targets
- **Visual Hierarchy**: Clear information prioritization

## 🔧 Customization

### Adding New Features
1. Create new screen components in `app/(tabs)/`
2. Add navigation configuration in `_layout.tsx`
3. Implement state management as needed
4. Add appropriate icons from Lucide React Native

### Styling Modifications
- Styles are component-scoped using StyleSheet
- Color constants can be centralized for theme management
- Typography scales are defined per component

### Authentication Extensions
- Extend `AuthContext` for additional user properties
- Modify `AuthScreen` for custom authentication flows
- Add role-specific route protection as needed

## 📦 Dependencies

### Core Dependencies
- **@expo/vector-icons**: Icon library integration
- **expo-router**: File-based routing
- **react-native-safe-area-context**: Safe area handling
- **react-native-screens**: Native screen management

### UI & Interaction
- **lucide-react-native**: Consistent icon system
- **react-native-gesture-handler**: Touch interactions
- **react-native-reanimated**: Smooth animations

### Platform Features
- **expo-camera**: Camera integration capability
- **expo-haptics**: Tactile feedback
- **expo-linear-gradient**: Visual enhancements

## 🚧 Development Notes

### Configuration
- **TypeScript**: Strict mode enabled for type safety
- **Metro**: Configured for web export compatibility
- **Path Aliases**: `@/*` configured for cleaner imports

### Build Configuration
- **iOS**: Universal app with tablet support
- **Android**: New architecture enabled
- **Web**: Single-page application output

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request



**Built with ❤️ using React Native and Expo**
