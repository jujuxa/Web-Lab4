import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import TodoPage from '../pages/TodoPage.vue'
import AboutPage from '../pages/AboutPage.vue'

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', redirect: '/tasks' },
        { path: '/login', component: LoginPage },
        { path: '/register', component: RegisterPage },
        { path: '/tasks', component: TodoPage },
        { path: '/about', component: AboutPage }
    ]
})

router.beforeEach(to => {
    const user = useUserStore()
    if (to.path === '/tasks' && !user.current) return '/login'
    if (user.current && (to.path === '/login' || to.path === '/register')) return '/tasks'
})

export default router
