<template>
        <el-dialog
            :title="'保养记录明细表'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="1000px"
            append-to-body>
            <div>
                <vxe-table
                align="center"
                size="small"
                style="height:520px"
                border
                resizable
                export-config
                highlight-hover-row
                highlight-hover-column
                row-key
                :height="tableHeight"
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
                :scroll-y="{enabled: false}"
                :edit-config="{trigger:'click',mode:'row'}"
                @edit-closed="saveEvent">
                <vxe-table-column
                        field="id"
                        v-if="false">
                </vxe-table-column>
                <vxe-table-column
                        type="seq"
                        align="center"
                        width="50"
                        title="序号">
                </vxe-table-column>
                <vxe-table-column
                        field="bynr"
                        title="保养内容"
                        width="420"
                        :show-overflow-tooltip="true">
                </vxe-table-column>
                <vxe-table-column
                        field="jcff"
                        align="center"
                        width="130"
                        title="检查方法">
                </vxe-table-column>
                <vxe-table-column
                        field="zjjg"
                        align="center"
                        width="120"
                        title="自检结果"
                        :edit-render="{name:'select'}">
                        <template #edit="{row}">
                            <vxe-select v-model="row.zjjg" transfer size="mini">
                                <vxe-option v-for="item in resaultList"
                                 :key="item.value" 
                                 :value="item.value" 
                                 :label="item.label">
                                </vxe-option>
                            </vxe-select>   
                        </template>
                </vxe-table-column>
                <vxe-table-column
                        field="bmcjjg"
                        align="center"
                        width="120"
                        title="部门抽检结果"
                        :edit-render="{name:'select'}">
                        <template #edit="{row}">
                            <vxe-select v-model="row.bmcjjg" transfer size="mini">
                                <vxe-option v-for="item in resaultList"
                                 :key="item.value" 
                                 :value="item.value" 
                                 :label="item.label">
                                </vxe-option>
                            </vxe-select>   
                        </template>
                </vxe-table-column>
                <vxe-table-column
                        field="ghcjjg"
                        align="center"
                        width="120"
                        title="规划部抽检结果"
                        :edit-render="{name:'select'}">
                        <template #edit="{row}">
                            <vxe-select v-model="row.ghcjjg" transfer size="mini">
                                <vxe-option v-for="item in resaultList"
                                 :key="item.value" 
                                 :value="item.value" 
                                 :label="item.label">
                                </vxe-option>
                            </vxe-select>   
                        </template>
                </vxe-table-column>
                <!-- <vxe-table-column
                    fixed="right"
                    header-align="center"
                    align="center"
                    width="90"
                    title="操作">
                    <template slot-scope="scope">
                    <el-button
                        size="mini"
                        type="text"
                        title="编辑"
                        @click="addOrUpdateHandle(scope.row.id)">编辑
                    </el-button>
                    </template>
                </vxe-table-column> -->
                </vxe-table>
                <vxe-pager
                        perfect
                        size="small"
                        :current-page="current"
                        :page-size="size"
                        :total="total"
                        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                        @page-change="currentChangeHandle"
                ></vxe-pager>
            </div>
            
            <span slot="footer" class="dialog-footer">
            <!-- <el-button type="primary" @click="HBsaveInfo()">合并保存</el-button> -->
            <el-button type="primary" @click="visible = false">取消</el-button>
            </span>
            <!-- 弹窗，新增/修改-->
            <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
        </el-dialog>
        
</template>
​
<script>
import addOrUpdate from '../components/AddCheckedInfo'
    export default {
        data() {
            return {
                dataList: [],
                dataListLoading: false,
                current: 1,
                size: 10,
                total: 0,
                visible: false,
                resaultList: [
                    {label:'',value:''},
                    {label:'合格',value:'合格'},
                    {label:'不合格',value:'不合格'}
                ],
                //message实例容器  用于关闭上一个message
                messageBox: null,
                search: '',
                gdzcbh: '',
                parentID: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                tableHeight:(document.documentElement.clientHeight)/2-5,
            }
        },
        components: {
            addOrUpdate
        },
        created() {

        },
        methods: {
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },
            refresh() {
                this.search = ''
                this.gdzcbh = ''
                this.getDataList()
            },
            init(id) {
                this.parentID = id
                this.visible = true
                this.getDataList()
            },
            // 新增 / 修改
            addOrUpdateHandle(id) {
                this.$nextTick(() => {
                    this.$refs.addOrUpdate.init(id,this.gdzcbh)
                })
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/checkedInfo/queryCheckedInfo'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'parentID': this.parentID
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records
                            this.total = data.page.total
                        } else {
                            this.dataList = []
                            this.total = 0
                        }
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },
            saveEvent({row,column}){
                this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));

                this.appHttp({
                    url: this.appHttp.adornAppUrl('/checkedInfo'),
                    method: 'put',
                    data: this.appHttp.adornParams({
                        'id': row.id,
                        'zjjg': row.zjjg,
                        'bmcjjg': row.bmcjjg,
                        'ghcjjg': row.ghcjjg
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        });
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
        }
    }
</script>
<style>
    .vxe-select--panel {
        z-index:9997 !important
    }
</style>