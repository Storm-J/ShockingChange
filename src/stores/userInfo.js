import { defineStore } from 'pinia'

export const userInfoStore = defineStore('user', {
  state: () => ({
    humanity: 50,  // 人性
    supplies: 0,  // 物资
    ammunition: 0,  // 弹药
    currentDay: 0,  // 当前天数
  }),
  actions: {
    setHumanity(value) {
      this.humanity = value
    },
    setSupplies(value) {
      this.supplies = value
    },
    setAmmunition(value) {
      this.ammunition = value
    },
  },
})