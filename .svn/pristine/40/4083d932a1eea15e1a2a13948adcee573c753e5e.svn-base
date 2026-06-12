<template>
    <div>
        <vxe-table
                ref="xTree"
                size="small"
                border
                :loading="bomTreeLoading"
                :height="bomTableHeight"
                auto-resize
                show-overflow
                row-id="id"
                :data="bomTree"
                :tree-config="{children: 'children', expandAll: true, line: true,}">
            <vxe-table-column type="checkbox" width="60px" align="center"/>
            <vxe-table-column
                    header-align="center"
                    field="inventoryName"
                    align="center"
                    title="存货名称">
            </vxe-table-column>
            <vxe-table-column
                    field="num"
                    align="center"
                    title="基础数量">
            </vxe-table-column>
            <vxe-table-column
                    header-align="center"
                    field="inventoryNo"
                    align="center"
                    title="存货编号">
            </vxe-table-column>
            <vxe-table-column
                    header-align="center"
                    align="center"
                    title="规格型号"
                    field="specifications"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="outsourceState"
                    header-align="center"
                    align="center"
                    title="外包状态">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.outsourceState == '1'" effect="dark">已入库</el-tag>
                    <el-tag v-else-if="scope.row.outsourceState == '0'" type="info" effect="dark">外包中</el-tag>
                </template>
            </vxe-table-column>

        </vxe-table>
    </div>
</template>

<script>
    export default {
        name:'outsourceState',
        data() {
            return {
                visible:false,
                versionId:'',
                orderNo:'',
                bomTree: [],
                bomTreeLoading: false,
                bomTableHeight: document.documentElement.clientHeight - 230,
            }
        },
        created() {
            this.versionId = this.$router.currentRoute.query.versionId;
            this.orderNo = this.$router.currentRoute.query.orderNo;
            this.init();
            this.getBomTree();
        },
        methods:{
            init(id){
                this.visible=true;
            },
            getBomTree() {
                this.bomTree = [];
                this.bomTreeLoading = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('outsource/queryOutsouse'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'versionId': this.versionId,
                        'orderNo':this.orderNo
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.bomTree = data.list;
                        this.bomTreeLoading = false
                    } else {
                        this.bomTree = [];
                        this.bomTreeLoading = false
                    }
                })
            },
        }
    }
</script>

