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



//==========================================================

//== DAted-05-03-2026 - 




// import React, { useRef, useState, useEffect } from "react";
// import {
//   StyleSheet,
//   BackHandler,
//   View,
//   Platform,
//   Text,
//   Image,
//   Alert,
//   Animated,
// } from "react-native";
// import { WebView } from "react-native-webview";
// import { StatusBar } from "expo-status-bar";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from "react-native-safe-area-context";

// function MainApp() {
//   const webViewRef = useRef(null);
//   const [canGoBack, setCanGoBack] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [progress, setProgress] = useState(0);
//   const [user, setUser] = useState(null);
//   const [phase, setPhase] = useState("initializing"); // "initializing" | "webview-loading" | "ready"
//   const insets = useSafeAreaInsets();
  
//   const animatedProgress = useRef(new Animated.Value(0)).current;
//   const splashOpacity = useRef(new Animated.Value(1)).current;

//   // ─── 1. Check for stored user data before showing WebView ────────
//   useEffect(() => {
//     const checkStoredUser = async () => {
//       try {
//         const storedUser = await AsyncStorage.getItem("user");
//         if (storedUser) {
//           setUser(JSON.parse(storedUser));
//         }
        
//         // Also check for individual items
//         const userId = await AsyncStorage.getItem("user_id");
//         const token = await AsyncStorage.getItem("token");
        
//         if (userId && token) {
//           setUser({ user_id: userId, token: token });
//         }
//       } catch (error) {
//         console.log("Storage Error:", error);
//       } finally {
//         setPhase("webview-loading");
//         // Animate progress
//         Animated.timing(animatedProgress, {
//           toValue: 0.6,
//           duration: 800,
//           useNativeDriver: false,
//         }).start();
//       }
//     };
    
//     checkStoredUser();
//   }, []);

//   // ─── 2. Handle Android back button ───────────────────────────────
//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
//       if (canGoBack) {
//         webViewRef.current.goBack();
//         return true;
//       } else {
//         Alert.alert(
//           'Exit App',
//           'Are you sure you want to exit?',
//           [
//             { text: 'Cancel', style: 'cancel' },
//             { text: 'Exit', onPress: () => BackHandler.exitApp() },
//           ]
//         );
//         return true;
//       }
//     });

//     return () => backHandler.remove();
//   }, [canGoBack]);

//   // ─── 3. Handle messages from WebView (like login/logout) ─────────
//   const handleMessage = async (event) => {
//     try {
//       const data = JSON.parse(event.nativeEvent.data);
      
//       if (data.type === 'AUTH_STATE_CHANGE') {
//         if (data.user) {
//           // User logged in - save to AsyncStorage
//           await AsyncStorage.setItem('user', JSON.stringify(data.user));
//           await AsyncStorage.setItem('user_id', data.user.id.toString());
//           await AsyncStorage.setItem('token', data.user.token);
//           setUser(data.user);
//         } else {
//           // User logged out - clear storage
//           await AsyncStorage.removeItem('user');
//           await AsyncStorage.removeItem('user_id');
//           await AsyncStorage.removeItem('token');
//           setUser(null);
//         }
//       }
      
//       // Handle other message types as needed
//       console.log('Message from WebView:', data);
      
//     } catch (error) {
//       console.log('Message Error:', error);
//     }
//   };

//   // ─── 4. WebView load events ─────────────────────────────────────
//   const handleLoadProgress = ({ nativeEvent }) => {
//     const actualProgress = nativeEvent.progress * 100;
//     setProgress(actualProgress);
    
//     Animated.timing(animatedProgress, {
//       toValue: actualProgress / 100,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const handleLoadEnd = () => {
//     setProgress(100);
//     Animated.timing(animatedProgress, {
//       toValue: 1,
//       duration: 300,
//       useNativeDriver: false,
//     }).start(() => {
//       setTimeout(() => {
//         Animated.timing(splashOpacity, {
//           toValue: 0,
//           duration: 400,
//           useNativeDriver: true,
//         }).start(() => {
//           setLoading(false);
//           setPhase("ready");
//         });
//       }, 200);
//     });
//   };

//   // ─── 5. JavaScript to inject into WebView ───────────────────────
//   const injectedJavaScript = `
//     (function() {
//       console.log('Injection started');
      
//       // Function to send auth state to React Native
//       function sendAuthState() {
//         const userId = localStorage.getItem('user_id');
//         const token = localStorage.getItem('token');
        
//         if (window.ReactNativeWebView) {
//           window.ReactNativeWebView.postMessage(JSON.stringify({
//             type: 'AUTH_STATE_CHANGE',
//             user: userId && token ? { id: userId, token: token } : null
//           }));
//         }
//       }
      
//       // Send initial auth state
//       setTimeout(sendAuthState, 1000);
      
//       // Monitor localStorage changes
//       const originalSetItem = localStorage.setItem;
//       localStorage.setItem = function(key, value) {
//         originalSetItem.call(this, key, value);
//         if (key === 'user_id' || key === 'token') {
//           sendAuthState();
//         }
//       };
      
//       const originalRemoveItem = localStorage.removeItem;
//       localStorage.removeItem = function(key) {
//         originalRemoveItem.call(this, key);
//         if (key === 'user_id' || key === 'token') {
//           sendAuthState();
//         }
//       };
      
//       // Override fetch to include token for API calls
//       const originalFetch = window.fetch;
//       window.fetch = function(url, options = {}) {
//         const token = localStorage.getItem('token');
//         if (token && url.includes('/api/')) {
//           options.headers = {
//             ...options.headers,
//             'Authorization': 'Bearer ' + token
//           };
//         }
//         return originalFetch.call(this, url, options);
//       };
      
//       // Override XMLHttpRequest for any AJAX calls
//       const originalOpen = XMLHttpRequest.prototype.open;
//       XMLHttpRequest.prototype.open = function(method, url) {
//         this._url = url;
//         return originalOpen.apply(this, arguments);
//       };
      
//       const originalSend = XMLHttpRequest.prototype.send;
//       XMLHttpRequest.prototype.send = function(body) {
//         const token = localStorage.getItem('token');
//         if (token && this._url && this._url.includes('/api/')) {
//           this.setRequestHeader('Authorization', 'Bearer ' + token);
//         }
//         return originalSend.call(this, body);
//       };
      
//       // Add viewport meta
//       var meta = document.createElement('meta');
//       meta.setAttribute('name', 'viewport');
//       meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
//       document.head.appendChild(meta);
      
//       console.log('Injection complete');
//     })();
//     true;
//   `;

//   // ─── 6. Get loading text based on phase ─────────────────────────
//   const getLoadingText = () => {
//     if (phase === "initializing") return "Initializing...";
//     if (phase === "webview-loading") return "Loading resources...";
//     return "Loading...";
//   };

//   // Progress bar width
//   const progressBarWidth = animatedProgress.interpolate({
//     inputRange: [0, 1],
//     outputRange: ['0%', '100%'],
//   });

//   const showSplash = phase !== "ready";
//   const showWebView = phase !== "initializing";

//   return (
//     <View
//       style={[
//         styles.container,
//         { paddingTop: Platform.OS === "ios" ? insets.top : 35 },
//       ]}
//     >
//       <StatusBar style="auto" />

//       {/* WebView */}
//       {showWebView && (
//         <WebView
//           ref={webViewRef}
//           source={{ uri: "https://shrirajteam.com/" }}
//           style={{ flex: 1 }}
//           onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
//           onLoadProgress={handleLoadProgress}
//           onLoadEnd={handleLoadEnd}
//           onMessage={handleMessage}
//           onError={() => {
//             setTimeout(() => setLoading(false), 5000);
//           }}
//           injectedJavaScript={injectedJavaScript}
//           allowsBackForwardNavigationGestures={true}
//           bounces={false}
//           overScrollMode="never"
//           javaScriptEnabled={true}
//           domStorageEnabled={true}
//           cacheEnabled={true}
//           cacheMode="LOAD_CACHE_ELSE_NETWORK"
//           geolocationEnabled={true}
//           setSupportMultipleWindows={false}
//           scalesPageToFit={false}
//           {...(Platform.OS === "android" ? {
//             zoomControlEnabled: false,
//             builtInZoomControls: false
//           } : {})}
//         />
//       )}

//       {/* Splash Screen */}
//       {showSplash && (
//         <Animated.View style={[styles.splashContainer, { opacity: splashOpacity }]}>
//           <Image
//             source={require("./assets/icon.png")}
//             style={styles.logo}
//           />
          
//           <View style={styles.progressContainer}>
//             <Animated.View 
//               style={[
//                 styles.progressBar, 
//                 { width: progressBarWidth }
//               ]} 
//             />
//           </View>
          
//           <Text style={styles.loadingText}>
//             {getLoadingText()} {Math.floor(progress)}%
//           </Text>
//         </Animated.View>
//       )}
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
//   splashContainer: {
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
//     marginBottom: 30,
//   },
//   progressContainer: {
//     width: 200,
//     height: 4,
//     backgroundColor: "#f0f0f0",
//     borderRadius: 2,
//     marginBottom: 15,
//     overflow: "hidden",
//   },
//   progressBar: {
//     height: "100%",
//     backgroundColor: "#273c75",
//     borderRadius: 2,
//   },
//   loadingText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333333",
//     marginBottom: 8,
//   },
// });






//============================================================
// Date - 09-03-2026

// import React, { useRef, useState, useEffect } from "react";
// import {
//   StyleSheet,
//   BackHandler,
//   View,
//   Platform,
//   Text,
//   Image,
//   Alert,
//   Animated,
// } from "react-native";
// import { WebView } from "react-native-webview";
// import { StatusBar } from "expo-status-bar";
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from "react-native-safe-area-context";

// const APP_URL = "https://shrirajteam.com/?v=" + Date.now();

// function MainApp() {
//   const webViewRef = useRef(null);
//   const [canGoBack, setCanGoBack] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [progress, setProgress] = useState(0);
//   const insets = useSafeAreaInsets();

//   const animatedProgress = useRef(new Animated.Value(0)).current;

//   // Simulated progress
//   useEffect(() => {
//     let interval;
//     if (loading) {
//       interval = setInterval(() => {
//         setProgress((prev) => {
//           const increment = Math.random() * 10;
//           const newProgress = Math.min(prev + increment, 95);

//           Animated.timing(animatedProgress, {
//             toValue: newProgress / 100,
//             duration: 300,
//             useNativeDriver: false,
//           }).start();

//           return newProgress;
//         });
//       }, 500);
//     }

//     return () => clearInterval(interval);
//   }, [loading]);

//   // Android back button
//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener(
//       "hardwareBackPress",
//       () => {
//         if (canGoBack) {
//           webViewRef.current.goBack();
//           return true;
//         } else {
//           Alert.alert("Exit App", "Are you sure you want to exit?", [
//             { text: "Cancel", style: "cancel" },
//             { text: "Exit", onPress: () => BackHandler.exitApp() },
//           ]);
//           return true;
//         }
//       }
//     );

//     return () => backHandler.remove();
//   }, [canGoBack]);

//   const handleNavigationStateChange = (navState) => {
//     setCanGoBack(navState.canGoBack);
//   };

//   const handleLoadProgress = ({ nativeEvent }) => {
//     const actualProgress = nativeEvent.progress * 100;

//     setProgress((prev) => {
//       const newProgress = Math.max(prev, actualProgress);

//       Animated.timing(animatedProgress, {
//         toValue: newProgress / 100,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();

//       return newProgress;
//     });
//   };

//   const handleLoadEnd = () => {
//     setProgress(100);

//     Animated.timing(animatedProgress, {
//       toValue: 1,
//       duration: 300,
//       useNativeDriver: false,
//     }).start(() => {
//       setTimeout(() => {
//         setLoading(false);
//       }, 500);
//     });
//   };

//   const progressBarWidth = animatedProgress.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["0%", "100%"],
//   });

//   return (
//     <View
//       style={[
//         styles.container,
//         { paddingTop: Platform.OS === "ios" ? insets.top : 35 },
//       ]}
//     >
//       <StatusBar style="auto" />

//       {loading && (
//         <View style={styles.loaderContainer}>
//           <Image
//             source={require("./assets/icon.png")}
//             style={styles.logo}
//           />

//           <View style={styles.progressBarContainer}>
//             <Animated.View
//               style={[styles.progressBar, { width: progressBarWidth }]}
//             />
//           </View>

//           <Text style={styles.loadingText}>
//             Loading {Math.floor(progress)}%
//           </Text>
//         </View>
//       )}

//       <WebView
//         ref={webViewRef}
//         source={{ uri: APP_URL }}
//         style={{ flex: 1 }}
//         onNavigationStateChange={handleNavigationStateChange}
//         onLoadProgress={handleLoadProgress}
//         onLoadEnd={handleLoadEnd}
//         onError={() => {
//           setTimeout(() => setLoading(false), 5000);
//         }}
//         allowsBackForwardNavigationGestures={true}
//         bounces={false}
//         overScrollMode="never"
//         javaScriptEnabled={true}
//         domStorageEnabled={true}

//         // 🔥 FIXED CACHE ISSUE
//         cacheEnabled={false}
//         cacheMode="LOAD_NO_CACHE"
//         incognito={true}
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
//     marginBottom: 30,
//   },
//   progressBarContainer: {
//     width: 200,
//     height: 4,
//     backgroundColor: "#f0f0f0",
//     borderRadius: 2,
//     marginBottom: 15,
//     overflow: "hidden",
//   },
//   progressBar: {
//     height: "100%",
//     backgroundColor: "#4CAF50",
//     borderRadius: 2,
//   },
//   loadingText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: 8,
//   },
// });