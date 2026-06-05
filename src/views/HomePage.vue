<template>
    <div>
    <div>惊变100天</div>
    <div>
        上一世，丧尸病毒爆发。<br>
        你苟延残喘地生存到正好一个月时，遭遇亲人背叛。<br>
        尸潮把你追堵在绝境，你为了不被感染，跳下悬崖结束了生命。<br>
        没想到你重生了，回到了丧尸病毒爆发前的6小时。<br>
        冥冥之中有一种直觉：“一定要生存到第80天。”<br>
        这一世，你将把你失去的全部拿回来。
    </div>
    <el-button>
        开始游戏
    </el-button>
    <el-button @click="dialogVisible = true">
        玩法介绍
    </el-button>
    </div>

    <el-dialog v-model="dialogVisible" title="玩法介绍">
        <div>
            本游戏为纯文字互动游戏。你将扮演男主角尼奥，想办法在末世中活下去。不同的选择将会触发不同的结局。<br>
            本期共三种数值，人性值，物资，弹药。<br>
            物资与弹药影响着你的生存难度，人性值则会影响你的结局评分。<br>
            人性值初始为50点，接下来，游戏开始。<br>
            注意，有些选择只会在特定天数存在，你注定会错过一些。凭心情选择即可。
        </div>

        <template #footer>
            <div class="dialog-footer">
                <el-button type="primary" @click="dialogVisible = false">
                    了解
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script setup>
import {ref} from 'vue'

const dialogVisible = ref(false)

</script>

<style>

</style>