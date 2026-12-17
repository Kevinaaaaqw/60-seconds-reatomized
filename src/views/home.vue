<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { vReveal } from '@/utils/reveal'

const ted = ref()
const tedRect = ref()
const mom = ref()
const momRect = ref()
const dauter = ref()
const dauterRect = ref()
const son = ref()
const sonRect = ref()
const updateRect = () => {
    ted.value && (tedRect.value = ted.value.getBoundingClientRect())
    mom.value && (momRect.value = mom.value.getBoundingClientRect())
    dauter.value && (dauterRect.value = dauter.value.getBoundingClientRect())
    son.value && (sonRect.value = son.value.getBoundingClientRect())
}

onMounted(() => {
    updateRect()
    window.addEventListener("resize", updateRect)
})

onUnmounted(() => {
    window.removeEventListener("resize", updateRect)
})



</script>
<template>
    <div class="w-full h-fit"
        :style="{ '--ted_x': tedRect?.x + 'px', '--mom_x': momRect?.x + 'px', '--dauter_x': dauterRect?.x + 'px', '--son_x': sonRect?.x + 'px' }">
        <div class="w-full bg-home-image">
            <div class="flex justify-center">
                <img class="mt-20 w-80% max-w-500px" src="@/img/game_logo_sh.png" alt="game_logo">
            </div>
            <div class="mt-20 bg-deep_ocean_blue flex justify-center">
                <div class="w-100% max-w-1000px flex justify-between sm-gap-5 m-x-5 text-md sm-text-2xl p-2">
                    <router-link :to="{ name: 'home', hash: '#gameIntroduce' }" class="inline-flex items-center min-h-44px">遊戲介紹</router-link>
                    <router-link :to="{ name: 'home', hash: '#story' }" class="inline-flex items-center min-h-44px">故事</router-link>
                    <router-link :to="{ name: 'home', hash: '#role' }" class="inline-flex items-center min-h-44px">角色介紹</router-link>
                    <router-link :to="{ name: 'home', hash: '#video' }" class="inline-flex items-center min-h-44px">推薦影片</router-link>
                </div>
            </div>
            <div id="gameIntroduce"
                class="p-b-10 bg-texture bg-ocean_blue pt-6 px-2 sm-p-10 flex flex-col items-center gap-10 sm-gap-20">
                <div class="flag-amber">
                    <div class="text-xl sm-text-4xl">
                        <span>
                            遊戲介紹
                        </span>
                    </div>
                </div>
                <div class="relative w-99% sm-w-90% max-w-1000px aspect-video">
                    <iframe class="w-100% h-full absolute top-0 left-0" src="https://www.youtube.com/embed/xqC3Bu94eU8"
                        title="60 Seconds! Reatomized Game Trailer" frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
                <div>
                    <a class="inline-block px-8 py-3 sm-px-12 sm-py-4 text-xl sm-text-3xl bg-amber text-deep_ocean_blue border-2 border-solid border-white rounded-md shadow-lg hover:bg-white hover:text-deep_ocean_blue"
                        href="https://robotgentleman.com/60seconds/" target="_blank">前往官網</a>
                </div>
                <div class="w-90% text-sm sm-text-2xl text-white">
                    <div class="text-xl sm-text-4xl">
                        遊戲流程介紹：
                    </div><br>
                    《60 Seconds! Reatomized》是一款生存策略遊戲，玩家需要在末日來臨前的60秒內，從家中收集資源並帶領家庭成員躲入避難所，然後在地堡中面對長時間的核後生存挑戰。<br><br>
                    <!-- 用 flex-wrap + 固定寬度而非 grid，最後一排卡片不滿時才能置中 -->
                    <ol class="list-none p-0 m-0 flex flex-wrap justify-center gap-4 sm-gap-6">
                        <li class="box-border w-full md-w-[calc((100%_-_1.5rem)/2)] lg-w-[calc((100%_-_3rem)/3)] p-4 sm-p-6 bg-deep_ocean_blue/80 border-1 border-solid border-white/40 rounded-lg">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="shrink-0 w-10 h-10 rounded-full bg-amber text-deep_ocean_blue flex items-center justify-center text-xl">1</span>
                                <span class="flex flex-col"><span class="text-amber text-lg sm-text-2xl">準備階段</span><span class="text-sm sm-text-base text-white/80">60秒倒數</span></span>
                            </div>
                            <div class="text-sm sm-text-lg leading-relaxed">
                                玩家需要在60秒內在家中快速探索，收集生存所需的物資，例如食物、水、醫療包、武器、地圖等。也要決定是否救出家庭成員。家中分佈著各種物品，玩家必須在有限的時間內做出取捨。
                            </div>
                        </li>
                        <li class="box-border w-full md-w-[calc((100%_-_1.5rem)/2)] lg-w-[calc((100%_-_3rem)/3)] p-4 sm-p-6 bg-deep_ocean_blue/80 border-1 border-solid border-white/40 rounded-lg">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="shrink-0 w-10 h-10 rounded-full bg-amber text-deep_ocean_blue flex items-center justify-center text-xl">2</span>
                                <span class="flex flex-col"><span class="text-amber text-lg sm-text-2xl">生存階段</span><span class="text-sm sm-text-base text-white/80">避難所生活</span></span>
                            </div>
                            <div class="text-sm sm-text-lg leading-relaxed">
                                進入避難所後，遊戲進入生存階段。玩家每天需要管理食物和水的分配，照顧家庭成員的健康，同時應對隨機事件，比如外界突襲、疾病、補給減少等。這個階段的挑戰來自如何有效分配有限的資源，並做出生死攸關的決策。
                            </div>
                        </li>
                        <li class="box-border w-full md-w-[calc((100%_-_1.5rem)/2)] lg-w-[calc((100%_-_3rem)/3)] p-4 sm-p-6 bg-deep_ocean_blue/80 border-1 border-solid border-white/40 rounded-lg">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="shrink-0 w-10 h-10 rounded-full bg-amber text-deep_ocean_blue flex items-center justify-center text-xl">3</span>
                                <span class="text-amber text-lg sm-text-2xl">外出探索</span>
                            </div>
                            <div class="text-sm sm-text-lg leading-relaxed">
                                在某些情況下，玩家可以派遣家庭成員外出探索，尋找更多資源或逃離的方法。然而，外出可能會遇到危險，需要玩家評估風險和收益。
                            </div>
                        </li>
                        <li class="box-border w-full md-w-[calc((100%_-_1.5rem)/2)] lg-w-[calc((100%_-_3rem)/3)] p-4 sm-p-6 bg-deep_ocean_blue/80 border-1 border-solid border-white/40 rounded-lg">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="shrink-0 w-10 h-10 rounded-full bg-amber text-deep_ocean_blue flex items-center justify-center text-xl">4</span>
                                <span class="text-amber text-lg sm-text-2xl">隨機事件與選擇</span>
                            </div>
                            <div class="text-sm sm-text-lg leading-relaxed">
                                遊戲中會不斷出現隨機事件，玩家需要根據事件做出選擇，這些選擇將影響家庭的生存狀況。有時是來自外界的幫助，有時則是新的危機，玩家必須權衡利弊。
                            </div>
                        </li>
                        <li class="box-border w-full md-w-[calc((100%_-_1.5rem)/2)] lg-w-[calc((100%_-_3rem)/3)] p-4 sm-p-6 bg-deep_ocean_blue/80 border-1 border-solid border-white/40 rounded-lg">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="shrink-0 w-10 h-10 rounded-full bg-amber text-deep_ocean_blue flex items-center justify-center text-xl">5</span>
                                <span class="text-amber text-lg sm-text-2xl">結局</span>
                            </div>
                            <div class="text-sm sm-text-lg leading-relaxed">
                                根據玩家的決策和資源管理，遊戲會有不同的結局，可能是成功存活，或者失敗並全家滅亡。
                            </div>
                        </li>
                    </ol>
                    <div class="mt-6 sm-mt-10">
                        這款遊戲充滿了緊張刺激的抉擇，每次遊玩都有不同的結局與變化，考驗玩家的應變能力和戰略規劃。
                    </div>
                </div>
            </div>
            <div id="story"
                class="p-b-10 bg-texture bg-amber pt-6 px-2 sm-p-10 flex flex-col items-center gap-10 sm-gap-20">
                <div class="flag-ocean_blue">
                    <div class="text-xl sm-text-4xl">
                        <span>
                            故事
                        </span>
                    </div>
                </div>
                <div class="w-90% text-2xl text-deep_ocean_blue flex flex-wrap gap-10 sm-gap-20">
                    <div class="max-sm-flex-wrap flex gap-10 sm-gap-4% w-100%">
                        <div class="text-6xl sm-text-8xl">
                            泰德
                        </div>
                        <div class="text-xl sm-text-4xl flex-grow w-200px flex items-center">
                            他是一名勤奮工作的公民，也是一位家庭男人。
                            你好，泰德！別害羞！
                        </div>
                    </div>
                    <div class="max-sm-flex-wrap flex gap-10 sm-gap-4% w-100%">
                        <div class="w-100% sm-w-50% max-w-600px">
                            <img class="w-full" src="@/img/ted.png" alt="">
                        </div>
                        <div class="text-xl sm-text-4xl flex-grow w-200px flex flex-wrap items-center">
                            <div>
                                等一下，那是什麼聲音？
                            </div>
                            <div>
                                哦，不！是核彈警報！
                            </div>
                        </div>
                    </div>
                    <div class="max-sm-flex-wrap-reverse flex gap-10 sm-gap-4% w-100%">
                        <div class="text-xl sm-text-4xl flex-grow w-200px flex flex-wrap items-center">
                            <div>
                                別擔心，泰德知道該怎麼做！政府的早期預警系統非常可靠，給了泰德 60 秒的時間進入他家地下的避難所。這對泰德來說已經足夠了，他可以收集物資，當然還有他的家人！
                                現在，泰德可以安心地和他所愛的人一起欣賞那充滿放射性廢土的迷人日落了。
                                祝你好運，泰德！
                            </div>
                        </div>
                        <div class="w-100% sm-w-50% max-w-600px">
                            <img class="w-full" src="@/img/nuclear.png" alt="">
                        </div>
                    </div>
                </div>
            </div>
            <div id="role"
                class="p-b-10 bg-texture bg-ocean_blue pt-6 px-2 sm-p-10 flex flex-col items-center gap-10 sm-gap-20">
                <div class="flag-amber">
                    <div class="text-xl sm-text-4xl">
                        <span>
                            角色介紹
                        </span>
                    </div>
                </div>
                <div v-reveal class="w-90% text-white flex justify-center sm-justify-between sm-gap-3% max-sm-grid max-sm-grid-cols-[100px_1fr] max-sm-grid-rows-[auto_1fr] max-sm-gap-4">
                    <div ref="ted" class="bg-ted w-100px h-200px sm-w-200px sm-h-400px max-sm-col-start-1 max-sm-row-start-1 max-sm-row-span-2">
                        <img src="@/img/dad.png" alt="dad" class="sm-hidden w-full h-full">
                    </div>
                    <div class="w-full sm-w-10% sm-flex-grow-1 mt-10 sm-mt-0 max-sm-contents reveal-text">
                        <div class="w-full text-2xl sm-text-4xl max-sm-col-start-2 max-sm-row-start-1">
                            Ted（泰德）
                        </div>
                        <ul class="w-full flex flex-col gap-2rem box-border sm-text-xl max-sm-contents">
                            <li class="max-sm-col-start-2 max-sm-row-start-2"> 身份：父親
                            </li>
                            <li class="max-sm-col-span-2"> 特點：泰德是這個家庭的支柱，災難發生時一肩扛起所有家人與物資前往避難室，他的心理狀況和健康狀況對整個家庭的生存至關重要。
                            </li>
                            <li class="max-sm-col-span-2"> 個性：責任感強，為了保護家庭，他會做出許多艱難的決策，但在長期生存下，承受巨大的心理壓力。
                            </li>
                        </ul>
                    </div>
                </div>
                <div v-reveal class="w-90% text-white flex justify-center sm-justify-between sm-gap-3% max-sm-grid max-sm-grid-cols-[100px_1fr] max-sm-grid-rows-[auto_1fr] max-sm-gap-4">

                    <div class="w-full sm-w-10% sm-flex-grow-1 mt-10 sm-mt-0 max-sm-contents reveal-text">
                        <div class="w-full text-2xl sm-text-4xl max-sm-col-start-2 max-sm-row-start-1">
                            Dolores（多蘿莉絲）
                        </div>
                        <ul class="w-full flex flex-col gap-2rem box-border sm-text-xl max-sm-contents">
                            <li class="max-sm-col-start-2 max-sm-row-start-2"> 身份：母親
                            </li>
                            <li class="max-sm-col-span-2"> 特點：多蘿莉絲是這個家庭的另一個核心成員，身體素質不亞於泰德。她是家中的可靠人物，尤其在食物和水分配方面十分理智。她的耐力較強，能承受更長的壓力和艱難環境。
                            </li>
                            <li class="max-sm-col-span-2"> 個性：堅韌不拔，能在困難時刻保持冷靜並管理家庭內部事務。
                            </li>
                        </ul>
                    </div>
                    <div ref="mom" class="bg-mom w-100px h-200px sm-w-200px sm-h-400px max-sm-col-start-1 max-sm-row-start-1 max-sm-row-span-2">
                        <img src="@/img/mom.png" alt="mom" class="sm-hidden w-full h-full">
                    </div>
                </div>
                <div v-reveal class="w-90% text-white flex justify-center sm-justify-between sm-gap-3% max-sm-grid max-sm-grid-cols-[100px_1fr] max-sm-grid-rows-[auto_1fr] max-sm-gap-4">
                    <div ref="dauter" class="bg-dauter w-100px h-200px sm-w-200px sm-h-400px max-sm-col-start-1 max-sm-row-start-1 max-sm-row-span-2">
                        <img src="@/img/dauter.png" alt="dauter" class="sm-hidden w-full h-full">
                    </div>
                    <div class="w-full sm-w-10% sm-flex-grow-1 mt-10 sm-mt-0 max-sm-contents reveal-text">
                        <div class="w-full text-2xl sm-text-4xl max-sm-col-start-2 max-sm-row-start-1">
                            Mary Jane（瑪麗·珍）
                        </div>
                        <ul class="w-full flex flex-col gap-2rem box-border sm-text-xl max-sm-contents">
                            <li class="max-sm-col-start-2 max-sm-row-start-2"> 身份：女兒
                            </li>
                            <li class="max-sm-col-span-2"> 特點：瑪麗·珍是家庭中最年長的孩子，經常表現出一定的獨立性。她在特定情況下的表現會比成人更好，比如在避難所內的一些隨機事件中，她的活力和樂觀態度會幫助家庭度過難關。
                            </li>
                            <li class="max-sm-col-span-2"> 個性：富有冒險精神，有時會顯得衝動，但也可以在危機中展現出非凡的勇氣。
                            </li>
                        </ul>
                    </div>
                </div>
                <div v-reveal class="w-90% text-white flex justify-center sm-justify-between sm-gap-3% max-sm-grid max-sm-grid-cols-[100px_1fr] max-sm-grid-rows-[auto_1fr] max-sm-gap-4">

                    <div class="w-full sm-w-10% sm-flex-grow-1 mt-10 sm-mt-0 max-sm-contents reveal-text">
                        <div class="w-full text-2xl sm-text-4xl max-sm-col-start-2 max-sm-row-start-1">
                            Timmy（提米）
                        </div>
                        <ul class="w-full flex flex-col gap-2rem box-border sm-text-xl max-sm-contents">
                            <li class="max-sm-col-start-2 max-sm-row-start-2"> 身份：兒子
                            </li>
                            <li class="max-sm-col-span-2"> 特點：提米是家中最年幼的成員，但他的敏捷和靈活性在探索階段有時會成為一個優勢。在某些情況下，他能幫助家庭渡過難關，尤其在生存日數長的情況下，提米能夠在逆境中發揮作用。
                            </li>
                            <li class="max-sm-col-span-2"> 個性：充滿活力且樂觀，經常需要被保護，但在某些選擇上也會顯示出超乎年齡的智慧。
                            </li>
                        </ul>
                    </div>
                    <div ref="son" class="bg-son w-100px h-200px sm-w-200px sm-h-400px max-sm-col-start-1 max-sm-row-start-1 max-sm-row-span-2">
                        <img src="@/img/son.png" alt="son" class="sm-hidden w-full h-full">
                    </div>
                </div>
            </div>
            <div id="video"
                class="p-b-10 bg-texture bg-amber pt-6 px-2 sm-p-10 flex flex-col items-center gap-10 sm-gap-20">
                <div class="flag-ocean_blue">
                    <div class="text-xl sm-text-4xl">
                        <span>
                            推薦影片
                        </span>
                    </div>
                </div>
                <div class="w-90% text-2xl justify-center grid grid-cols-[repeat(auto-fill,300px)] gap-x-2% gap-y-8">
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue"
                        href="https://www.youtube.com/watch?v=Bm58IU1_oX4&list=PLB97681LDaD0DeVVcoZNfOPa1-KQXkPYn&ab_channel=%E8%A0%A2%E8%A0%A2"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hqdefault.jpg"
                                alt="【60 Seconds! 60秒核災生存】#1 新手教學：人生最重要的60秒!!">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">【60 Seconds! 60秒核災生存】#1 新手教學：人生最重要的60秒!!</div>
                        <div class="mt-1 text-sm opacity-80">蠢蠢</div>
                    </a>
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue"
                        href="https://www.youtube.com/watch?v=RJzIuNroRMc&t=453s&ab_channel=%E7%86%8A%E8%B2%93%E5%9C%98%E5%9C%98"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hq720.webp"
                                alt="【60 Seconds! Reatomized】瑪莉珍變異啦！最強戰鬥員上線中">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">【60 Seconds! Reatomized】瑪莉珍變異啦！最強戰鬥員上線中｜60秒末日生存重製版</div>
                        <div class="mt-1 text-sm opacity-80">熊貓團團</div>
                    </a>
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue"
                        href="https://www.youtube.com/watch?v=1jwyZ7TPxTs&ab_channel=%E8%80%81%E7%9A%AE%EF%BC%88Opchannel%EF%BC%89"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hq720(1).webp"
                                alt="魔鬼教官的避難訓練 | 60 seconds 60秒末日生存 #00">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">魔鬼教官的避難訓練 | 60 seconds 60秒末日生存 #00</div>
                        <div class="mt-1 text-sm opacity-80">老皮（Opchannel）</div>
                    </a>
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue" href="https://www.youtube.com/watch?v=Fb0hUAqTTCU&ab_channel=RobotGentleman"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hq720(2).webp"
                                alt="Happy Birthday Mary Jane! ROCK ON!">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">Happy Birthday Mary Jane! ROCK ON!</div>
                        <div class="mt-1 text-sm opacity-80">Robot Gentleman</div>
                    </a>
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue"
                        href="https://www.youtube.com/watch?v=Lz_Hgp3s7LA&t=1234s&ab_channel=RobotGentleman"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hqdefault.webp"
                                alt="Peaceful End of the World Lofi (Suburbia 1 hour)">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">Peaceful End of the World Lofi (Suburbia 1 hour)</div>
                        <div class="mt-1 text-sm opacity-80">Robot Gentleman</div>
                    </a>
                    <a class="group w-full text-deep_ocean_blue hover:text-deep_ocean_blue" href="https://www.youtube.com/watch?v=tbU2joDtEEk&ab_channel=BilaitiPapad"
                        target="_blank">
                        <div class="w-full overflow-hidden flex justify-center items-center">
                            <img class="aspect-[7/4] object-cover w-100% duration-300 group-hover:scale-105" src="@/img/hqdefault(1).webp"
                                alt="1000 Days in 60 Seconds! - Longest Survival Record">
                        </div>
                        <div class="mt-2 text-base leading-snug line-clamp-2 group-hover:underline">1000 Days in 60 Seconds! - Longest Survival Record</div>
                        <div class="mt-1 text-sm opacity-80">Bilaiti Papad</div>
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
.bg-ted {
    background-image: url(@/img/dad.png);
    background-size: 200px 400px;
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-position-y: 50%;
    background-position-x: var(--ted_x);
}

.bg-mom {
    background-image: url(@/img/mom.png);
    background-size: 200px 400px;
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-position-y: 50%;
    background-position-x: var(--mom_x);
}

.bg-dauter {
    background-image: url(@/img/dauter.png);
    background-size: 200px 400px;
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-position-y: 50%;
    background-position-x: var(--dauter_x);
}

.bg-son {
    background-image: url(@/img/son.png);
    background-size: 200px 400px;
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-position-y: 50%;
    background-position-x: var(--son_x);
}

/* 只動文字，不對立繪加 transform，以免影響 background-attachment: fixed 的效果 */
.reveal-text > div,
.reveal-text li {
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal-pending .reveal-text > div,
.reveal-pending .reveal-text li {
    opacity: 0;
    transform: translateY(16px);
}

@media (prefers-reduced-motion: reduce) {
    .reveal-text > div,
    .reveal-text li {
        transition: none;
    }
}
</style>