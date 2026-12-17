// import axios from 'axios'

type artical = { articalId: string }

// export const artical = (domainName: string, appPoolName: string) => {


//     const getArticalList = async () => {
//         const url = domainName + appPoolName + '/getArticalList'

//         return await axios.get(url)
//     }

//     const getArtical = async (data: artical) => {
//         const url = domainName + appPoolName + '/getArtical' + '/' + data.articalId

//         return await axios.get(url)
//     }

//     const updateArtical = async (data: { articalId: string, data: string }) => {
//         const url = domainName + appPoolName + '/updateArtical'

//         return await axios.post(url, data)
//     }

//     const artical = {
//         getArticalList: getArticalList, //所有文章
//         getArtical: getArtical, //查詢單個文章詳細
//         updateArtical: updateArtical, //更新文章
//     }

//     return artical
// }

import { get, ref, update } from 'firebase/database';
import { database } from '@/firebase';
import { buildArticalUpdate } from '@/utils/articalUpdate';
import { withTimeout } from '@/utils/withTimeout';

export const ARTICAL_READ_TIMEOUT_MS = 10000

export const artical = (domainName: string, appPoolName: string) => {
    domainName
    appPoolName

    const getArticalList = async () => {
        const articalRef = ref(database, "artical");
        return await withTimeout(get(articalRef), ARTICAL_READ_TIMEOUT_MS)
    }

    const getArtical = async (data: artical) => {
        const articalId = data.articalId;
        const articalRef = ref(database, "artical/" + articalId);
        return await withTimeout(get(articalRef), ARTICAL_READ_TIMEOUT_MS);
    }

    const updateArtical = async (data: { articalId: string, data: string, name?: string }) => {
        const articalId = data.articalId;
        const articalRef = ref(database, "artical/" + articalId);

        const isHaveArtical = await get(articalRef)
        if (isHaveArtical.exists()) {
            try {
                await update(articalRef, buildArticalUpdate(data.data, data.name, new Date().toLocaleString()))

                return true
            } catch (error) {

                return false
            }
        } else {
            alert('無此文章')
        }
    }

    const artical = {
        getArticalList: getArticalList, //所有文章
        getArtical: getArtical, //查詢單個文章詳細
        updateArtical: updateArtical, //更新文章
    }

    return artical
}