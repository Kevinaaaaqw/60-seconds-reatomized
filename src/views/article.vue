<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick, Ref } from 'vue'
import { articalApi } from '@/api'
import { getActiveAnchorId } from '@/utils/activeAnchor'
import { useRoute } from 'vue-router'
import { Location } from '@element-plus/icons-vue'

type artica = { content: string, creat_time: string, name: string, update_time: string }

const route = useRoute()
const { getArtical } = articalApi
const articalId = ref()
const artica = ref<artica>({
  content: '讀取中',
  creat_time: '',
  name: '',
  update_time: '',
})

const replaceWithNumberedString = (text: string, targetString: string, replacementString: string) => {
  let counter = 1;
  const regex = new RegExp(targetString, 'g');  // 'g' 表示全域搜尋
  return text.replace(regex, () => `${replacementString}${counter++}"`);
}

const content = ref<Element>();
const anchors = ref<{ id: string, text: string }[]>([]);
const fetchAndProcessArticleContent = (articalId: Ref) => {
  getArtical({ articalId: articalId.value }).then((snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      artica.value = data; // 將數據作為 JSON 返回給前端

      // 將 h2 標籤替換並增加編號
      artica.value.content = replaceWithNumberedString(artica.value.content, '<h2', '<h2 id="anchor');


      nextTick(() => {
        const h2Elements = content.value?.querySelectorAll('h2');
        anchors.value = []
        h2Elements?.forEach((h2) => {
          anchors.value.push({ id: h2.id, text: h2.textContent || '' }); // 將 h2 的 id 和內容存入 anchors 陣列
        });
        updateActiveAnchor()
      })

    } else {
      alert('無此文章');
    }
  }).catch((err) => {
    alert('錯誤' + err);
  });
};

const isAnchorOpen = ref<boolean>(false)
const toggleAnchorEl = () => {
  isAnchorOpen.value = !isAnchorOpen.value
}

// sticky header 高 60px，點目錄跳轉後標題停在 60；多留 20px 讓該標題算作目前段落
const ACTIVE_ANCHOR_OFFSET = 80
const activeAnchorId = ref<string | null>(null)
const updateActiveAnchor = () => {
  activeAnchorId.value = getActiveAnchorId(
    anchors.value.map((a) => ({ id: a.id, top: document.getElementById(a.id)?.getBoundingClientRect().top ?? NaN })),
    ACTIVE_ANCHOR_OFFSET,
  )
}
onMounted(() => window.addEventListener('scroll', updateActiveAnchor, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', updateActiveAnchor))

onMounted(() => {
  if (Array.isArray(route.params.articalId)) {
    articalId.value = route.params.articalId[0]; // 使用第一個值
  } else {
    articalId.value = route.params.articalId; // 確保是 string
  }

  // getArtical({ articalId: articalId.value }).then((res) => {
  //   artica.value = res.data
  // })

  fetchAndProcessArticleContent(articalId)
})

watch(() => route.params.articalId, () => {
  if (Array.isArray(route.params.articalId)) {
    articalId.value = route.params.articalId[0]; // 使用第一個值
  } else {
    articalId.value = route.params.articalId; // 確保是 string
  }
  artica.value = {
    content: '讀取中',
    creat_time: '',
    name: '',
    update_time: '',
  }

  // getArtical({ articalId: articalId.value }).then((res) => {
  //   artica.value = res.data
  // })

  fetchAndProcessArticleContent(articalId)

})

</script>

<template>
  <!-- right / bottom 與 App.vue 的 el-backtop（.floating-btn）對齊，疊在它上方 -->
  <!-- 2xl 以上改由文章右側的 sticky 目錄顯示 -->
  <div v-if="anchors.length != 0" class="fixed z-40 right-12px bottom-68px w-44px h-44px rounded-full 2xl-hidden">
    <div @click="toggleAnchorEl" title="文章目錄"
      class="floating-btn absolute top-0 left-0 cursor-pointer duration-300">
      <Location class="w-24px" />
    </div>
    <div
      class="absolute left--8px top-50% translate--100% rounded-xl bg-deep_ocean_blue border-solid border-white/60 shadow-lg box-border overflow-x-hidden duration-300"
      :class="{ 'p-1': isAnchorOpen, 'w-200px': isAnchorOpen, 'h-200px': isAnchorOpen, 'border-1': isAnchorOpen, 'p-0': !isAnchorOpen, 'w-0': !isAnchorOpen, 'h-0px': !isAnchorOpen, 'border-0': !isAnchorOpen }">
      <div class="w-full h-full px-10px pr-17px overflow-x-hidden overflow-y-scroll box-content">
        <div class="w-full flex" v-for="i in anchors">
          <a :title="i.text" class="text-lg my-1 text-truncate w-100%"
            :class="i.id === activeAnchorId ? 'text-amber' : 'text-white'" :href="'#' + i.id">{{
            i.text }}</a>
        </div>
      </div>
    </div>
  </div>
  <div class="w-full bg-deep_ocean_blue flex justify-center min-h-100vh">
    <div
      class="relative w-95% max-w-1000px h-fit bg-ocean_blue border-white border-1px border-solid rounded-sm my-5 p-5 box-border bg-texture text-white">
      <div class="w-full flex max-sm-flex-wrap gap-4 text-sm">
        <div>發布時間：{{ artica?.creat_time }}</div>
        <div>最後更新：{{ artica?.update_time }}</div>
      </div>
      <div ref="content" class="mt-5 ql-editor [&_img]:max-w-full" v-html="artica?.content">
      </div>
      <!-- 文章維持置中，目錄掛在文章框右外側；兩側都要留 24+220px，所以 2xl（1536）以上才顯示 -->
      <aside v-if="anchors.length != 0" class="hidden 2xl-block absolute top-0 bottom-0 left-full ml-6 w-220px">
        <!-- top 80px = sticky header 60px + 與文章框相同的 20px 上邊距 -->
        <div
          class="sticky top-80px flex flex-col max-h-[calc(100vh_-_100px)] p-3 box-border bg-deep_ocean_blue border-1 border-solid border-white/60 rounded-xl shadow-lg text-white">
          <div class="text-sm opacity-70 mb-2 px-1">文章目錄</div>
          <nav class="overflow-y-auto flex flex-col">
            <a v-for="i in anchors" :key="i.id" :title="i.text" class="text-base my-1 px-1 text-truncate"
              :class="i.id === activeAnchorId ? 'text-amber' : 'text-white'" :href="'#' + i.id">{{ i.text }}</a>
          </nav>
        </div>
      </aside>
    </div>
  </div>
</template>
<style scoped></style>
