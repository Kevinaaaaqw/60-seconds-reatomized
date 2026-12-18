import { createRouter, createWebHistory } from 'vue-router'
import { authRedirect } from './authRedirect'
import { reloadOnStaleChunk } from './reloadOnStaleChunk'

const isLoggedIn = async () => {
    const { auth } = await import('@/firebase')
    await auth.authStateReady()
    return auth.currentUser !== null
}

// 已占用 name toDoList
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            // path: "*",
            // path: "/:catchAll(.*)",
            path: "/:notFound",
            name: "NotFound",
            component: import('@/views/notFoundPage.vue'),
            meta: {
                requiresAuth: false
            }
        }, {
            path: '/',
            name: 'home',
            meta: { title: '60秒核災生存-加強重製版' },
            component: () => import('@/views/home.vue')
        },
        {
            path: '/article/:articalId',
            name: 'article',
            meta: { title: '60秒核災生存-文章' },
            component: () => import('@/views/article.vue')
        },
        {
            path: '/edit',
            name: 'edit',
            meta: { title: '60秒核災生存-所有文章查詢' },
            component: () => import('@/views/edit.vue')
        },
        {
            path: '/editArtical/:articalId',
            name: 'editArtical',
            meta: { title: '60秒核災生存-修改文章' },
            component: () => import('@/views/editArtical.vue')
        },
        {
            path: '/logIn',
            name: 'logIn',
            meta: { title: '60秒核災生存-後臺登入' },
            component: () => import('@/views/logIn.vue')
        },

    ], scrollBehavior(to) {//, from, savedPosition
        if (to.hash) {
            return {
                el: to.hash, // 錨點
                top: 60, // App.vue 的 sticky header 高度，避免錨點被蓋住
                behavior: 'smooth', // 平滑滾動
            };
        }
        return { top: 0 }; // 默認回到頂部
    }
})

router.beforeEach((to) => {
    const { title } = to.meta;
    const defaultTitle = '60秒核災生存-加強重製版';
    // const defaultDescription = '';

    document.title = (title || defaultTitle) as string

    return authRedirect(to.name, isLoggedIn)
})

reloadOnStaleChunk(router)

export default router