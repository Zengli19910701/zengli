<template>
    <div>
        <vxe-table
                border
                ref="xTable1"
                :data="tableData"
                @checkbox-all="selectAllEvent"
                @checkbox-change="selectChangeEvent">
            <vxe-table-column type="checkbox" width="60"></vxe-table-column>
            <vxe-table-column field="name" title="Name"></vxe-table-column>
            <vxe-table-column field="sex" title="Sex"></vxe-table-column>
            <vxe-table-column field="age" title="Age"></vxe-table-column>
        </vxe-table>
    </div>
</template>

<script>
    export default {
        data () {
            return {
                tableData: [{name:"111",sex:"男",age:32},{name:"222",sex:"男",age:32},{name:"333",sex:"男",age:32}]
            }
        },
        created () {
        },
        methods: {
            selectAllEvent ({ checked, records }) {
                console.log(checked ? '所有勾选事件' : '所有取消事件', records)
            },
            selectChangeEvent ({ checked, records }) {
                console.log(checked ? '勾选事件' : '取消事件', records)
            },
            getSelectEvent () {
                let selectRecords = this.$refs.xTable1.getCheckboxRecords()
                this.$XModal.alert(selectRecords.length)
            }
        }
    }
</script>

<style scoped>

</style>