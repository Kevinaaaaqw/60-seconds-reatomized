<script setup lang="ts">
</script>
<template>
    <div class="w-full min-h-[calc(100vh_-_60px)] bg-deep_ocean_blue flex justify-center items-center px-4 py-10 box-border">
        <div
            class="w-full max-w-520px p-6 sm-p-10 box-border bg-ocean_blue bg-texture border-1 border-solid border-white/60 rounded-lg shadow-lg text-white text-center flex flex-col items-center gap-5">
            <div class="text-amber text-6xl sm-text-8xl leading-none">404</div>
            <div class="text-lg sm-text-2xl leading-relaxed">
                很抱歉，頁面出現一些錯誤｡ﾟヽ(ﾟ´Д`)ﾉﾟ｡
            </div>
            <div class="flex flex-wrap justify-center gap-3 mt-2">
                <RouterLink :to="{ name: 'home' }"
                    class="px-6 py-2 bg-amber text-deep_ocean_blue border-2 border-solid border-white rounded-md hover:bg-white hover:text-deep_ocean_blue">
                    回首頁</RouterLink>
                <RouterLink :to="{ name: 'article', params: { articalId: 'CompleteGuide' } }"
                    class="px-6 py-2 text-white border-2 border-solid border-white rounded-md hover:bg-white/15 hover:text-white">
                    全成就攻略</RouterLink>
            </div>
        </div>
    </div>
</template>
