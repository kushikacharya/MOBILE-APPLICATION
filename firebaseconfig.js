// Firebase Configuration and Database Functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { 
    getDatabase, 
    ref, 
    push, 
    set 
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCgT2Bi1MGPiZBR7jfaW4dHiqSXDxI-pWA",
    authDomain: "ghumantey-4e73f.firebaseapp.com",
    databaseURL: "https://ghumantey-4e73f-default-rtdb.firebaseio.com/",
    projectId: "ghumantey-4e73f",
    storageBucket: "ghumantey-4e73f.firebasestorage.app",
    messagingSenderId: "212157735773",
    appId: "1:212157735773:web:01b476b3540257b076beb4",
    measurementId: "G-KWZD99KD8P"
};

// Initialize Firebase
let app;
let db;

try {
    app = initializeApp(firebaseConfig);
    db = getDatabase(app);
    console.log('Firebase Realtime Database initialized successfully');
} catch (error) {
    console.error('Firebase initialization failed:', error);
}

// Function to save booking data to Realtime Database
export async function saveBookingToFirebase(bookingData) {
    try {
        if (!db) throw new Error('Firebase not initialized');

        // Create a new unique booking entry
        const bookingsRef = ref(db, 'bookings');
        const newBookingRef = push(bookingsRef);

        // Add timestamp to booking data
        const dataWithTimestamp = {
            ...bookingData,
            createdAt: Date.now(),
            status: 'pending'
        };

        await set(newBookingRef, dataWithTimestamp);
        console.log('Booking saved successfully:', newBookingRef.key);
        return { success: true, id: newBookingRef.key };

    } catch (error) {
        console.error('Error saving booking:', error);
        return { success: false, error: error.message };
    }
}

// Function to save newsletter subscription
export async function saveNewsletterSubscription(email) {
    try {
        if (!db) throw new Error('Firebase not initialized');

        const subscriptionsRef = ref(db, 'newsletter_subscriptions');
        const newSubscriptionRef = push(subscriptionsRef);

        const subscriptionData = {
            email: email,
            subscribedAt: Date.now(),
            active: true
        };

        await set(newSubscriptionRef, subscriptionData);
        console.log('Newsletter subscription saved:', newSubscriptionRef.key);
        return { success: true, id: newSubscriptionRef.key };

    } catch (error) {
        console.error('Error saving newsletter subscription:', error);
        return { success: false, error: error.message };
    }
}
