<template>
    <el-select v-model="level" placeholder="请选择密级">
        <el-option
                v-for="item in secretLevel"
                :key="item.id"
                :label="item.name"
                :value="item.id">
        </el-option>
    </el-select>
</template>

<script>
    import ElSelect from '../select/select'
    export default {
        name: "AceLevelSelect",
        data() {
            return {
                level: '',
                secretLevel: []
            }
        },
        components: {
            ElSelect
        },
        mounted() {
            let appSecretLevel = localStorage.getItem('appSelectLevel')
            let userSelectLevel = this.userInfo = JSON.parse(sessionStorage.getItem('userInfo')).user.secretLevel
            this.secretLevel = this.$store.state.platform.defaultSecretLevel.filter((item) => {
                return item.id >= parseInt(appSecretLevel) && item.id >= userSelectLevel
            })
        }
    }
</script>

<style scoped>

</style>