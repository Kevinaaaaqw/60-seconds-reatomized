<script setup lang="ts">
import { watch, ref, nextTick, onBeforeUnmount, onMounted } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { QuillyEditor } from 'vue-quilly'
import Quill from 'quill'
import { Delta, Range } from 'quill/core'
import { articalApi } from '@/api';
import { ElButton, ElInput, ElMessage } from 'element-plus'
import { auth } from '@/firebase';
import { hasUnsavedChanges } from '@/utils/unsavedChanges'

const route = useRoute()
const router = useRouter()
const articalId = ref()
const articalName = ref('')
const saving = ref(false)
const { getArtical, updateArtical } = articalApi

const currentDraft = () => ({ content: model.value, name: articalName.value })
let savedDraft: ReturnType<typeof currentDraft> | null = null
// 編輯器載入時會自行整理內容（例如合併連續空白），要等它整理完再記，否則沒改過也會被當成有修改
const rememberLoaded = async () => {
    await nextTick()
    savedDraft = currentDraft()
}
const isDirty = () => hasUnsavedChanges(savedDraft, currentDraft())

let leaveConfirmed = false
onBeforeRouteLeave(() => {
    if (!isDirty()) return true
    leaveConfirmed = window.confirm('文章還沒儲存，確定要離開嗎？')
    return leaveConfirmed
})

const warnBeforeUnload = (event: BeforeUnloadEvent) => {
    // 已確認離開後，換頁若觸發自動重新整理（reloadOnStaleChunk）不必再問一次
    if (leaveConfirmed || !isDirty()) return
    event.preventDefault()
    // 舊版瀏覽器只認 returnValue
    event.returnValue = true
}
onMounted(() => window.addEventListener('beforeunload', warnBeforeUnload))
onBeforeUnmount(() => window.removeEventListener('beforeunload', warnBeforeUnload))

if (Array.isArray(route.params.articalId)) {
    articalId.value = route.params.articalId[0]; // 使用第一個值
} else {
    articalId.value = route.params.articalId; // 確保是 string
}

// getArtical({ articalId: articalId.value }).then((res) => {
//     model.value = res.data.content
// })

getArtical({ articalId: articalId.value }).then((snapshot) => {
    if (snapshot.exists()) {
        const data = snapshot.val();
        model.value = data.content;// 將數據作為 JSON 返回給前端
        articalName.value = data.name ?? ''
    } else {
        model.value = '';// 將數據作為 JSON 返回給前端
        alert('無此文章')
    }
}).then(rememberLoaded).catch((err) => {
    alert('錯誤' + err)
})

watch(() => route.params.articalId, (newId) => {
    articalId.value = newId

    getArtical({ articalId: articalId.value }).then((snapshot) => {
        if (snapshot.exists()) {
            const data = snapshot.val();
            model.value = data.content;// 將數據作為 JSON 返回給前端
            articalName.value = data.name ?? ''
        } else {
            model.value = '';// 將數據作為 JSON 返回給前端
            alert('無此文章')
        }
    }).then(rememberLoaded).catch((err) => {
        alert('錯誤' + err)
    })
})

let quill: Quill | null = null
const editor = ref<InstanceType<typeof QuillyEditor>>()
const model = ref<string>(``)
const editorDelta = ref<Delta>()
const editorRange = ref<Range>()

const options = ref({
    theme: 'snow',
    modules: {
        toolbar: [
            [{ font: [] }, { size: [] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ color: [] }, { background: [] }],
            [{ script: 'super' }, { script: 'sub' }],
            [{ header: '1' }, { header: '2' }, 'blockquote', 'code-block'],
            [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
            ['direction', { align: [] }],
            ['link', 'image', 'video', 'formula'],
            ['clean']
        ]
    },
    placeholder: 'Insert text here ...',
    readOnly: false
})

onMounted(() => {
    quill = editor.value?.initialize(Quill)!
    quill
})

const onModelValueChange = () => { }
const onTextChange = (({ delta }: { delta: Delta }) => (editorDelta.value = delta))
const onSelectionChange = ({ range }: { range: Range }) => (editorRange.value = range)
const onEditorChange = () => { }

// 送出時登入狀態已由路由守衛確認過，直接讀 currentUser；舊寫法每按一次就多註冊一個監聽且從未解除
const sendEdit = async () => {
    if (saving.value) return
    if (!auth.currentUser) {
        ElMessage.error('登入已失效，請重新登入')
        return
    }
    saving.value = true
    const sending = currentDraft()
    try {
        const ok = await updateArtical({ articalId: articalId.value, data: sending.content, name: sending.name })
        if (ok) {
            savedDraft = sending
            ElMessage.success('已儲存')
            router.push({ name: 'edit' })
        } else {
            ElMessage.error('儲存失敗，請稍後再試')
        }
    } catch (err) {
        ElMessage.error('儲存失敗：' + err)
    } finally {
        saving.value = false
    }
}
</script>
<template>
    <div class="bg-ocean_blue w-100% flex justify-center flex-wrap h-fit">
        <div class="w-90% max-w-1000px h-fit">
            <div class="bg-white h-fit min-h-100vh">
                <div class="p-4 flex flex-col gap-2">
                    <label for="artical-name" class="text-sm text-gray-600">文章分類名稱（列表與文章頁顯示用）</label>
                    <ElInput id="artical-name" v-model="articalName" maxlength="50" placeholder="例如：全成就攻略" />
                </div>
                <QuillyEditor ref="editor" v-model="model" :options="options" @update:model-value="onModelValueChange"
                    @text-change="onTextChange" @selection-change="onSelectionChange" @editor-change="onEditorChange" />
            </div>
            <!-- 固定在視窗底部，長文章不必捲到最後才能送出 -->
            <div class="sticky bottom-0 z-10 bg-white border-t-1 border-t-solid border-t-gray-200 px-4 py-3 flex justify-end">
                <ElButton type="warning" :loading="saving" @click="sendEdit">
                    {{ saving ? '儲存中…' : '送出' }}
                </ElButton>
            </div>
        </div>
    </div>
</template>
<style scoped></style>