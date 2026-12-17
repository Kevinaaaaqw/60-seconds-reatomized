<script setup lang="ts">
import { ref } from 'vue';
import { ElInput, ElButton } from 'element-plus';
import { memberApi } from '@/api';
import { useRouter } from 'vue-router'
const { signIn } = memberApi
const router = useRouter()
const email = ref()
const password = ref()

const login = () => {
    signIn({ email: email.value, password: password.value }).then(() => {
        router.push({ name: 'edit' })
    }).catch((reason) => {
        alert('登入失敗' + reason)
    })
}

</script>
<template>
    <div class="w-full min-h-[calc(100vh_-_60px)] bg-deep_ocean_blue flex justify-center items-center px-4 py-10 box-border">
        <!-- 用 form submit 讓輸入框內按 Enter 也能登入 -->
        <form @submit.prevent="login"
            class="w-full max-w-400px p-6 sm-p-8 box-border bg-ocean_blue bg-texture border-1 border-solid border-white/60 rounded-lg shadow-lg text-white flex flex-col gap-5">
            <h1 class="m-0 text-2xl sm-text-3xl text-center font-normal">後台登入</h1>
            <label class="flex flex-col gap-2">
                <span>帳號</span>
                <ElInput v-model="email" autocomplete="username" size="large" />
            </label>
            <label class="flex flex-col gap-2">
                <span>密碼</span>
                <ElInput v-model="password" type="password" show-password autocomplete="current-password" size="large" />
            </label>
            <ElButton native-type="submit" size="large"
                class="w-full !bg-amber !text-deep_ocean_blue !border-white hover:!bg-white">登入</ElButton>
        </form>
    </div>
</template>
