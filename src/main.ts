import { createApp } from 'vue'
import App from './App.vue'
// 只載用到的元件樣式；用到新的 Element Plus 元件時要在這裡補一行，否則沒有樣式
import 'element-plus/es/components/backtop/style/css'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/icon/style/css'
import 'element-plus/es/components/input/style/css'
import 'element-plus/es/components/menu/style/css'
import 'element-plus/es/components/menu-item/style/css'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/table/style/css'
import 'element-plus/es/components/table-column/style/css'
import router from './router'
import 'virtual:uno.css'
import '@/style.css'
import 'quill/dist/quill.snow.css'

const app = createApp(App)

app.use(router)
app.mount('#app')