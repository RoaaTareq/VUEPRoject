// main.ts
import { createApp } from 'vue';
import App from './App.vue'; // Root component
import router from './router/index'; // Vue Router (if used)
// import store from './store';   // Pinia or Vuex (if used)
// import './assets/tailwind.css'; // Tailwind CSS (or any global styles)

// Create the app instance
const app = createApp(App);

// Register plugins
app.use(router); // If you are using Vue Router
// app.use(store);  // If you are using Pinia or Vuex

// Mount the app
app.mount('#app');
