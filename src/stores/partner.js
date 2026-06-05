import { defineStore } from 'pinia'

export const partnerStore = defineStore('partner', {
    state: () => ({
        lyme: {
            name: '莱姆',
            desc: '一只忠诚的伙伴，刚好庇护所里囤积了大量狗粮，因此不会消耗你的物资。',
            isOwn: false
        },
        luna: {
            name: '露娜',
            desc: '一位善良的女孩，可能会为你在末世中生存带来一丝人性的温暖。',
            isOwn: false
        },
        evelyn: {
            name: '伊芙琳',
            desc: '如果可以，死的很帅的话，我愿意付出生命，无意义的生存与丧尸并无区别。',
            isOwn: false
        },
        blake: {
            name: '布莱克',
            desc: '一位富豪，别墅庇护所的主人，看起来很和善，但总觉得他的眼神里，有一丝随时都可能爆发的狠辣。',
            isOwn: false
        },
        doctor: {
            name: '博士',
            desc: '一个引领人类文明前进的科研人员，末世之下，他与救世主无异。',
            isOwn: false
        },
        baby: {
            name: '婴儿',
            desc: '襁褓中的婴儿，一个需要你全力保护的“累赘”，但这也是你为了守护人性光芒做出最正确的选择。（不视为人类伙伴）',
            isOwn: false
        },
    }),
    actions: {
        hasLyme() {
            return this.lyme.isOwn
        },
        hasLuna() {
            return this.luna.isOwn
        },
        hasEvelyn() {
            return this.evelyn.isOwn
        },
        hasBlake() {
            return this.blake.isOwn
        },
        hasDoctor() {
            return this.doctor.isOwn
        },
        hasBaby() {
            return this.baby.isOwn
        }
    },
})