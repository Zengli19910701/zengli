<template>
    <el-col :span="6">
        <el-card class="box-card">
            <div slot="header">
                <el-select
                        change=""
                        v-model="groupValue"
                        placeholder="请选择上级组织">
                    <el-option
                            v-for="(item,index) in groupData"
                            :key="index"
                            :label="item.label"
                            :value="item.id">
                    </el-option>
                </el-select>
            </div>
            <div  class="text item">
                <el-tree
                        default-expand-all
                        highlight-current
                        :data="threeData[groupValue]"
                        :props="defaultProps">
                </el-tree>
            </div>
        </el-card>
    </el-col>
</template>

<script>
    export default {
        name: "OrgTree"
    }
</script>

<style scoped>

</style>
