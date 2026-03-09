// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, View } from 'react-native';
// import React from 'react';
// import { WebView } from 'react-native-webview';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <WebView 
//         source={{ uri: 'https://shrirajteam.com/' }}
        
//         style={{ flex: 1 }}
//       />
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     marginTop: 35,
//   },
// });




// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, View, BackHandler, Alert } from 'react-native';
// import React, { useRef, useEffect, useState } from 'react';
// import { WebView } from 'react-native-webview';

// export default function App() {
//   const webViewRef = useRef(null);
//   const [canGoBack, setCanGoBack] = useState(false);

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
//       if (canGoBack) {
//         // If WebView can go back, navigate back
//         webViewRef.current.goBack();
//         return true;
//       } else {
//         // If on main page, show exit confirmation
//         Alert.alert(
//           'Exit App',
//           'Are you sure you want to exit?',
//           [
//             {
//               text: 'Cancel',
//               onPress: () => null,
//               style: 'cancel',
//             },
//             { 
//               text: 'Exit', 
//               onPress: () => BackHandler.exitApp() 
//             },
//           ],
//           { cancelable: false }
//         );
//         return true; // Prevent default behavior
//       }
//     });

//     return () => backHandler.remove();
//   }, [canGoBack]);

//   // Handle navigation state changes to track if we can go back
//   const handleNavigationStateChange = (navState) => {
//     setCanGoBack(navState.canGoBack);
//   };

//   return (
//     <View style={styles.container}>
//       <WebView 
//         ref={webViewRef}
//         source={{ uri: 'https://shrirajteam.com/' }}
//         style={{ flex: 1 }}
//         onNavigationStateChange={handleNavigationStateChange}
//       />
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     marginTop: 35,
//   },
// });



//============================================

// Added loaders



// import React, { useRef, useState, useEffect } from "react";
// import {
//   StyleSheet,
//   BackHandler,
//   View,
//   Platform,
//   Text,
//   Image,
// } from "react-native";
// import { WebView } from "react-native-webview";
// import { StatusBar } from "expo-status-bar";
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from "react-native-safe-area-context";

// function MainApp() {
//   const webViewRef = useRef(null);
//   const [canGoBack, setCanGoBack] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [progress, setProgress] = useState(0);
//   const insets = useSafeAreaInsets();

//   // Handle Android back button
//   useEffect(() => {
//     const backAction = () => {
//       if (canGoBack && webViewRef.current) {
//         webViewRef.current.goBack();
//         return true; // Prevent default behavior (app exit)
//       }
//       return false; // Allow default behavior (app exit)
//     };

//     const backHandler = BackHandler.addEventListener(
//       "hardwareBackPress",
//       backAction
//     );

//     return () => backHandler.remove();
//   }, [canGoBack]);

//   // Handle navigation state change
//   const handleNavigationStateChange = (navState) => {
//     setCanGoBack(navState.canGoBack);
//   };

//   return (
//     <View
//       style={[
//         styles.container,
//         { paddingTop: Platform.OS === "ios" ? insets.top : 35 }, // Keep your marginTop for Android
//       ]}
//     >
//       <StatusBar style="auto" />

//       {/* LOADER OVERLAY - Shows logo while WebView loads */}
//       {loading && (
//         <View style={styles.loaderContainer}>
//           <Image
//             source={require("./assets/icon.png")} // 👈 Make sure you have your logo here
//             style={styles.logo}
//           />
//           <Text style={styles.loadingText}>
//             Loading {Math.floor(progress * 100)}%
//           </Text>
//         </View>
//       )}

//       <WebView
//         ref={webViewRef}
//         source={{ uri: "https://shrirajteam.com/" }}
//         style={{ flex: 1 }}
//         onNavigationStateChange={handleNavigationStateChange}
//         onLoadProgress={({ nativeEvent }) => {
//           setProgress(nativeEvent.progress);
//         }}
//         onLoadEnd={() => {
//           setLoading(false);
//         }}
//         allowsBackForwardNavigationGestures={true}
//         bounces={false}
//         overScrollMode="never"
//         javaScriptEnabled={true}
//         domStorageEnabled={true}
//         cacheEnabled={true}
//         cacheMode="LOAD_CACHE_ELSE_NETWORK"
//       />
//     </View>
//   );
// }

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <MainApp />
//     </SafeAreaProvider>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#ffffff",
//   },
//   loaderContainer: {
//     position: "absolute",
//     width: "100%",
//     height: "100%",
//     backgroundColor: "#ffffff",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 10,
//   },
//   logo: {
//     width: 130,
//     height: 130,
//     resizeMode: "contain",
//     marginBottom: 20,
//   },
//   loadingText: {
//     fontSize: 16,
//     fontWeight: "500",
//     color: "#333333",
//   },
// });





import React, { useRef, useState, useEffect } from "react";
import {
  StyleSheet,
  BackHandler,
  View,
  Platform,
  Text,
  Image,
  Alert,
  Animated,
} from "react-native";
import { WebView } from "react-native-webview";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

function MainApp() {
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const insets = useSafeAreaInsets();
  
  // Animated value for smooth progress bar
  const animatedProgress = useRef(new Animated.Value(0)).current;

  // Simulate progress increase for better user experience
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setProgress((prevProgress) => {
          // Gradually increase but never reach 100% until actually loaded
          const increment = Math.random() * 10;
          const newProgress = Math.min(prevProgress + increment, 95);
          
          // Animate the progress bar
          Animated.timing(animatedProgress, {
            toValue: newProgress / 100,
            duration: 300,
            useNativeDriver: false,
          }).start();
          
          return newProgress;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Handle Android back button with exit confirmation
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack) {
        // If WebView can go back, navigate back
        webViewRef.current.goBack();
        return true;
      } else {
        // If on main page, show exit confirmation
        Alert.alert(
          'Exit App',
          'Are you sure you want to exit?',
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            { 
              text: 'Exit', 
              onPress: () => BackHandler.exitApp() 
            },
          ],
          { cancelable: false }
        );
        return true; // Prevent default behavior
      }
    });

    return () => backHandler.remove();
  }, [canGoBack]);

  // Handle navigation state changes to track if we can go back
  const handleNavigationStateChange = (navState) => {
    setCanGoBack(navState.canGoBack);
  };

  // Handle actual progress from WebView
  const handleLoadProgress = ({ nativeEvent }) => {
    // Update progress with actual WebView progress
    const actualProgress = nativeEvent.progress * 100;
    setProgress((prevProgress) => {
      // Only update if actual progress is greater than simulated progress
      const newProgress = Math.max(prevProgress, actualProgress);
      
      // Animate the progress bar
      Animated.timing(animatedProgress, {
        toValue: newProgress / 100,
        duration: 300,
        useNativeDriver: false,
      }).start();
      
      return newProgress;
    });
  };

  // Handle load end
  const handleLoadEnd = () => {
    // Set to 100% and then hide loader
    setProgress(100);
    Animated.timing(animatedProgress, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      // Small delay to show 100% before hiding
      setTimeout(() => {
        setLoading(false);
      }, 500);
    });
  };

  // Calculate progress bar width as percentage
  const progressBarWidth = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "ios" ? insets.top : 35 },
      ]}
    >
      <StatusBar style="auto" />

      {/* LOADER OVERLAY - Shows logo while WebView loads */}
      {loading && (
        <View style={styles.loaderContainer}>
          <Image
            source={require("./assets/icon.png")} // 👈 Make sure you have your logo here
            style={styles.logo}
          />
          
          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <Animated.View 
              style={[
                styles.progressBar, 
                { width: progressBarWidth }
              ]} 
            />
          </View>
          
          <Text style={styles.loadingText}>
            Loading {Math.floor(progress)}%
          </Text>
          {/* <Text style={styles.loadingSubText}>
            Please wait while we prepare your experience...
          </Text> */}
        </View>
      )}

      <WebView
        ref={webViewRef}
        source={{ uri: "https://shrirajteam.com/" }}
        style={{ flex: 1 }}
        onNavigationStateChange={handleNavigationStateChange}
        onLoadProgress={handleLoadProgress}
        onLoadEnd={handleLoadEnd}
        onError={() => {
          // Handle error - hide loader after timeout
          setTimeout(() => setLoading(false), 5000);
        }}
        allowsBackForwardNavigationGestures={true}
        bounces={false}
        overScrollMode="never"
        javaScriptEnabled={true}
        domStorageEnabled={true}
        cacheEnabled={true}
        cacheMode="LOAD_CACHE_ELSE_NETWORK"
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  loaderContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  logo: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    marginBottom: 30,
  },
  progressBarContainer: {
    width: 200,
    height: 4,
    backgroundColor: "#f0f0f0",
    borderRadius: 2,
    marginBottom: 15,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4CAF50", // Green progress bar
    borderRadius: 2,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
  },
  loadingSubText: {
    fontSize: 12,
    color: "#666666",
    textAlign: "center",
    paddingHorizontal: 40,
  },
});