import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { reloadJsx } from "./reloadJsx"
createApp(App).mount('#app')
reloadJsx(() => {
    console.log('jsx reload');
})