<template>
    <article style="padding: 70px">
        <el-calendar :first-day-of-week='7' v-model="dateValue" >
            <!-- 这里使用的是 2.5 slot 语法，对于新项目请使用 2.6 slot 语法-->
            <template
                    slot="dateCell"
                    slot-scope="{date, data}">
                <p :class="data.isSelected ? 'is-selected' : ''" @click="clickHandle(data.day)">
                    {{ data.day.split('-').slice(1).join('-') }} {{ data.isSelected ? '✔️' : ''}}
                </p>
                <p class="is-selected">发【</p>
            </template>
        </el-calendar>
    </article>
</template>

<script>
    export default {
        data() {
            return {
                dateValue: '',
            }
        },
        methods:{
            clickHandle(arg) {
                console.log(arg)
                alert(this.getTime(arg))
                console.log(new Date(arg))
                alert(this.dateValue)
            },

            getTime (time) {
                var date = new Date(time)
                var y = date.getFullYear()
                var m = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1)
                var d = (date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate())
                return y + '-' + m + '-' + d
            },
        }
    }

</script>
<style>
    .is-selected {
        background-color: #66FFFF;
        color: #1989FA;
    }
</style>