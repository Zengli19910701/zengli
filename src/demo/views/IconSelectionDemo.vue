<template>
    <div>
        <el-form :model="dataForm" ref="dataForm"
                 label-width="120px" align="left">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="图标" prop="icon">
                        <icon-selection ref="iconSelection"></icon-selection>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
    </div>

</template>

<script>
    import iconSelection from '@/platform/common/components/IconSelection'

    export default {
        name: "AppControlDomainDemo",
        data() {
            return {
                dataForm: {
                    icon: ''
                }

            }
        },
        components: {
            iconSelection
        },
        created() {
        },
        methods: {}
    }
</script>

<style scoped>

</style>
