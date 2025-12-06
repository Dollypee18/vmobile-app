VMobile Community Feed App
A mobile application built with React Native (Expo) featuring a community feed screen with post display and navigation functionality.

📱 Features
Community Feed Screen: Displays a scrollable list of community posts
Top Navigation Bar: App branding with notification icon
Post Display: Each post shows username, text content, location, and time posted
Floating Action Button: Easy access to create new posts
Screen Navigation: Seamless navigation between Feed and Create Post screens
🛠️ Technologies & Libraries Used
Core Technologies
React Native: Framework for building native mobile apps
Expo: Development platform for React Native
JavaScript: Programming language
Libraries & Dependencies
expo-router: File-based routing for navigation (v3.5.x)
react-native: Core React Native framework (v0.74.x)
@expo/vector-icons: Icon library (Ionicons used)
react-native-safe-area-context: Safe area handling for notched devices
react-native-screens: Native screen optimization
Development Tools
Node.js: Runtime environment
npm: Package manager
Expo CLI: Command-line interface for Expo
🚀 How to Run the Project
Prerequisites
Node.js (v16 or higher)
npm or yarn
Expo Go app (for mobile testing)
Installation Steps
Clone the repository
bash
git clone https://github.com/Dollypee18/vmobile-app.git
cd vmobile-app
Install dependencies
bash
npm install
Start the development server
bash
npx expo start
Run the app
Press w to open in web browser
Press a for Android emulator
Press i for iOS simulator (Mac only)
Scan QR code with Expo Go app on your phone
📂 Project Structure
VMobileApp/
├── app/
│ ├── index.js # Feed Screen (Home)
│ ├── create.js # Create Post Screen
│ └── \_layout.js # Root layout (Expo Router)
├── assets/ # Images and static files
├── node_modules/ # Dependencies
├── package.json # Project dependencies
├── app.json # Expo configuration
└── README.md # Documentation
🏗️ Architecture & Approach
Design Pattern
The app follows a file-based routing architecture using Expo Router, which provides:

Automatic route generation based on file structure
Type-safe navigation
Easy screen management
Component Structure
Functional Components: All screens built with React functional components
Hooks: Used useRouter for navigation
StyleSheet API: React Native's StyleSheet for optimized styling
Navigation Flow
Feed Screen (app/index.js) - Home screen displaying posts
Create Post Screen (app/create.js) - Accessed via floating action button
Back Navigation - Users can return to feed using back button
Data Management
Static Data: Currently using dummy data array for posts
State Management: React state for future interactivity
Scalable Design: Structure supports easy integration with backend APIs
UI/UX Decisions
Mobile-First Design: Optimized for mobile screen sizes
Material Design Elements: Floating action button, card-based layout
Nigerian Context: Location data and user names relevant to target audience
Color Scheme: Blue (
#2563eb) as primary brand color
Typography: Clear hierarchy with different font sizes and weights
Key Implementation Details
ScrollView: Enables smooth scrolling through feed
SafeAreaView: Handles device notches and status bars
TouchableOpacity: Provides visual feedback on interactions
Ionicons: Consistent icon system throughout the app
Flexible Layout: Uses Flexbox for responsive design
🎯 Features Implemented
Feed Screen
Top navigation with app name and notification icon
List of posts with user avatars
Post text with 3-line limit
Location and timestamp metadata
Scrollable feed
Floating action button
Create Post Screen
Back navigation button
Empty state with placeholder message
Ready for future functionality
🔮 Future Enhancements
User authentication
Post creation functionality with text input
Image upload capability
Real-time data with backend API
Like and comment features
User profiles
Push notifications
👨‍💻 Developer Notes
This project was built following React Native and Expo best practices:

Clean, readable code with consistent naming conventions
Modular component structure
Commented code for clarity
Optimized performance with proper use of React Native APIs
Follows Expo Router conventions for navigation
📝 License
This project is created for educational purposes as part of the Micotech Mobile App assessment.

📧 Contact
For questions or issues, please contact: [muhsinhamzat23@gmail.com]
