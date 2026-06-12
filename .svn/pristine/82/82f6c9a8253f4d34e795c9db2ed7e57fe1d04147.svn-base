<template>
    <div>
        <preview-dialog ref="previewDialog"></preview-dialog>
        <sub-page-card-box footer>
            <el-row slot="header">
                <el-col :span="6" class="text-align-right">
                    <el-select v-model="typeId"
                               size="small"
                               style="width: 100%"
                               placeholder="请选择类型"
                               @change="getBladeData">
                        <el-option
                                v-for="item in typeData"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id">
                        </el-option>
                    </el-select>
                </el-col>
            </el-row>
            <el-table slot="body"
                      :default-expand-all="true"
                      :data="dataList"
                      border
                      row-key="id"
                      style="width: 100%;">
                <el-table-column
                        prop="id"
                        v-if="false">
                </el-table-column>
                <el-table-column
                        header-align="left"
                        align="left"
                        min-width="240"
                        label="标题">
                    <template slot-scope="scope">
                        <p class="key-name">
                            {{ scope.row.title }}
                        </p>
                    </template>
                </el-table-column>
                <el-table-column
                        fixed="right"
                        header-align="center"
                        align="center"
                        width="250"
                        label="操作">
                    <template slot-scope="scope">
                        <el-button size="mini"
                                   type="primary"
                                   plain
                                   title="预览"
                                   icon="fa fa-eye"
                                   @click="PreviewDialog(scope.row.title)">
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination slot="footer"
                           @size-change="sizeChangeHandle"
                           @current-change="currentChangeHandle"
                           :current-page="pageIndex"
                           :page-sizes="[10, 20, 50, 100]"
                           :page-size="pageSize"
                           :total="totalPage"
                           layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </sub-page-card-box>
    </div>
</template>

<script>
    import SubPageCardBox from '../../../platform/common/components/SubPageCardBox'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree.vue'
    import previewDialog from '../components/PreviewDialog'

    export default {
        name: "bladePreview",
        components: {
            SubPageCardBox,
            singleSelectionTree,
            previewDialog
        },
        data() {
            return {
                typeId: '',
                typeData: [],
                dataList: [],
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 10,
                //总页数
                totalPage: 0,
                appId: ''
            }
        },
        created() {
            this.appId = this.$cookie.get("appName")
            this.getTypeData()
        },
        methods: {
            PreviewDialog(title) {
                // let url = this.$http.adornUrl('/visual/show/' + this.appId + '/' + title)
                this.$refs.previewDialog.init(title, this.appId)
            },
            getTypeData() {
                this.$http({
                    url: this.$http.adornUrl('/reportTypes'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'type': 3,
                        'app_id': this.appId
                    })
                }).then((response) => {
                    if (response.data && response.data.code === 40000) {
                        if (response.data.list.length > 0) {
                            this.typeData = response.data.list
                            this.typeId = response.data.list[0].id
                            this.getBladeData()
                        } else {
                            this.typeData = []
                            this.dataList = []
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(response.data.msg)
                    }
                }).catch(() => {
                })
            },
            // 每页数
            sizeChangeHandle(val) {
                this.pageSize = val
                this.pageIndex = 1;
                this.getBladeData()
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandle(val) {
                this.pageIndex = val
                this.getBladeData()
            },
            getBladeData() {
                this.dataList = []
                this.$http({
                    url: this.$http.adornUrl('/bladeVisuals'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'category': this.typeId,
                        'current': this.pageIndex,
                        'size': this.pageSize,
                    })
                }).then((response) => {
                    if (response.data && response.data.code === 40000) {
                        if (response.data.page.records.length > 0) {
                            this.dataList = response.data.page.records
                            this.totalPage = response.data.page.total
                        } else {
                            this.dataList = []
                            if (this.pageIndex > 1) {
                                this.pageIndex--
                                this.getBladeData()
                            }
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(response.data.msg)
                    }
                }).catch(() => {
                })
            }
        }
    }
</script>

<style scoped>

</style>
