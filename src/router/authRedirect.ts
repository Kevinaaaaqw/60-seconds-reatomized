import type { RouteRecordName } from 'vue-router'

const ADMIN_ROUTES = ['edit', 'editArtical']

// 登入狀態用函式傳入：前台頁不呼叫它，就不必下載 Firebase
export const authRedirect = async (
    routeName: RouteRecordName | null | undefined,
    isLoggedIn: () => Promise<boolean>,
): Promise<true | { name: string }> => {
    if (ADMIN_ROUTES.includes(routeName as string)) {
        return (await isLoggedIn()) ? true : { name: 'logIn' }
    }
    if (routeName === 'logIn') {
        return (await isLoggedIn()) ? { name: 'edit' } : true
    }
    return true
}
