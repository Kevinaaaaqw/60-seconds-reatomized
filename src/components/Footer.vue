<template>
    <footer class="w-full bg-deep_ocean_blue text-white border-t-1 border-t-solid border-t-white/20">
        <!-- 手機版底部多留 128px，避免右下角兩顆浮動按鈕（44px×2 + 間距）蓋住聲明文字 -->
        <div class="max-w-1000px mx-auto px-5 pt-8 pb-32 sm-py-10 flex flex-col gap-6">
            <div class="flex flex-col sm-flex-row sm-justify-between gap-6">
                <RouterLink :to="{ name: 'home' }" class="flex items-center gap-3">
                    <img class="w-70px" src="@/img/game_logo_sh.png" alt="60 Seconds! Reatomized logo">
                    <span class="text-lg">60秒核災生存-加強重製版</span>
                </RouterLink>
                <nav class="flex flex-wrap gap-x-6 gap-y-0 text-sm sm-text-base">
                    <RouterLink :to="{ name: 'article', params: { articalId: 'CompleteGuide' } }" class="inline-flex items-center min-h-44px">Steam 全成就攻略</RouterLink>
                    <RouterLink :to="{ name: 'article', params: { articalId: 'ItemIntroduction' } }" class="inline-flex items-center min-h-44px">物品介紹</RouterLink>
                    <RouterLink :to="{ name: 'article', params: { articalId: 'EventIntroduction' } }" class="inline-flex items-center min-h-44px">事件介紹</RouterLink>
                </nav>
            </div>
            <div class="flex flex-wrap gap-x-6 gap-y-0 text-sm sm-text-base">
                <a href="https://robotgentleman.com/60seconds/" target="_blank" rel="noopener" class="inline-flex items-center min-h-44px">遊戲官網</a>
                <a href="https://store.steampowered.com/app/1012880/" target="_blank" rel="noopener" class="inline-flex items-center min-h-44px">Steam 商店頁</a>
                <a href="https://github.com/Kevinaaaaqw/60-seconds-reatomized/issues" target="_blank"
                    rel="noopener" class="inline-flex items-center min-h-44px">回報問題（GitHub）</a>
            </div>
            <div class="text-xs sm-text-sm opacity-70 leading-relaxed">
                本站為非官方粉絲網站，與 Robot Gentleman 無關。《60 Seconds! Reatomized》的名稱、圖片與相關素材之版權屬於原開發商所有。<br>
                © 2024–2026
            </div>
        </div>
    </footer>
</template>
