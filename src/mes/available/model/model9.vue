<template>
    <div style="padding: 16px;">
        <button @click="buttonclick">buttonclick</button>
        <vxe-table

                v-if="level>0"
                border
                show-overflow
                row-id="id"
                :data="tableData3"
                :tree-config="{children: 'children', expandAll: true}">
            <vxe-table-column type="seq" width="180" title="序号" tree-node></vxe-table-column>
            <vxe-table-column field="name" title="app.body.label.name"></vxe-table-column>
            <vxe-table-colgroup title="基本信息">
                <vxe-table-column field="size" title="Size"></vxe-table-column>
                <vxe-table-column field="type" title="Type"></vxe-table-column>
            </vxe-table-colgroup>
            <vxe-table-column field="date" title="Date"></vxe-table-column>
        </vxe-table>
    </div>


</template>

<script>
    export default {
        data () {
            return {
                level: '',
                tableData3: [
                    { id: 1000, name: 'vxe-table 从入门到放弃1', type: 'mp3', size: 1024, date: '2020-08-01' },
                    {
                        id: 1005,
                        name: 'Test2',
                        type: 'mp4',
                        size: null,
                        date: '2021-04-01',
                        children: [
                            { id: 24300, name: 'Test3', type: 'avi', size: 1024, date: '2020-03-01' },
                            { id: 20045, name: 'vxe-table 从入门到放弃4', type: 'html', size: 600, date: '2021-04-01' },
                            {
                                id: 10053,
                                name: 'vxe-table 从入门到放弃96',
                                type: 'avi',
                                size: null,
                                date: '2021-04-01',
                                children: [
                                    { id: 24330, name: 'vxe-table 从入门到放弃5', type: 'txt', size: 25, date: '2021-10-01' },
                                    { id: 21011, name: 'Test6', type: 'pdf', size: 512, date: '2020-01-01' },
                                    { id: 22200, name: 'Test7', type: 'js', size: 1024, date: '2021-06-01' }
                                ]
                            }
                        ]
                    },
                    { id: 23666, name: 'Test8', type: 'xlsx', size: 2048, date: '2020-11-01' },
                    { id: 24555, name: 'vxe-table 从入门到放弃9', type: 'avi', size: 224, date: '2020-10-01' }
                ]
            }
        },
        methods:{
            buttonclick() {
                this.level =2
            }
        }
    }
</script>

<style scoped>

</style>