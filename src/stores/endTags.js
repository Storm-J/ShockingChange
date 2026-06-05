import { defineStore } from 'pinia'

export const endTagsStore = defineStore('endTags', {
    state: () => ({
        tags: [
            {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            },
            {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            }, {
                key: '',
                name: '',
                desc: '',
                score: 0,
                isOwn: false
            },
        ]
    }),
    actions: {
        setHumanity(value) {
            this.humanity = value
        }
    },
})