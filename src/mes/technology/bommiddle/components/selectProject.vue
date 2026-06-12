<template>
    <el-dialog
            :title="'工号表'"
            @close="closeHandle"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="1000px"
            append-to-body>
        <div style=" margin-top: 0px;height: 500px;">
            <el-row class="header">
                <div style="margin-top: 5px;margin-bottom: 10px">
                    <el-col :span="22">
                        <el-input
                                placeholder="输入工号名称/编码进行搜索"
                                size="small"
                                v-model.trim="search"
                                clearable
                                style="margin-right: 10px;width: 300px;">
                            <el-button slot="append"
                                        icon="el-icon-search" @click="getDataList()"/>
                        </el-input>
                        <el-button-group>
                            <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                <el-button class="reset-btn"
                                            type="primary"
                                            size="small"
                                            icon="el-icon-refresh"
                                            @click="refresh()">
                                </el-button>
                            </el-tooltip>
                        </el-button-group>
                    </el-col>
                </div>
            </el-row>
            <el-table
                    ref="singleTable"
                    @row-dblclick="handleTableRow"
                    size="medium"
                    border
                    row-key="id"
                    highlight-current-row
                    :data="dataList"
                    style="width: 100%;margin-top: 20px"
                    v-loading="dataListLoading">
                <el-table-column
                        prop="projectName"
                        align="center"
                        label="工号名称"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="projectNo"
                        align="center"
                        label="工号编码"
                        :show-overflow-tooltip="true"
                        disable>
                </el-table-column>
            </el-table>
            <div style="text-align: center">
                <el-pagination  class="pagination"          
                        @size-change="sizeChangeHandle"
                        :current-page="current"
                        background
                        :page-size="size"
                        :total="total"
                        layout="total, sizes, prev, pager, next, jumper"
                        @current-change="currentChangeHandle">
                </el-pagination>
            </div>
        </div>
    </el-dialog>
</template>
​
<script>
    export default {
        name: "selectDevice",
        data() {
            return {
                dataList: [],
                dataListLoading: false,
                visible: false,
                currentOrgGroupId: '',
                pageIndex:1,
                pageSize:10,
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
             
                selectProject:'',
                DeviceResult:{
                    maDesmac:'',
                    maCodice:'' ,
                },
                search: '',
            }
        },
        components: {
        },
        created() {
            this.getDataList();
        },
        methods: {

            open() {
                this.visible = true;
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val;
                this.current = 1;
                this.getDataList();
            },
            // 当前页
            currentChangeHandle(type, currentPage, pageSize) {
                this.current = type;
                this.getDataList();
               
            },
            closeHandle() {
                this.selectProject = [];
            },
            refresh() {
                this.search = '';
                this.getDataList()
            }, 
            handleTableRow(val){
                this.selectProject = val.projectName;
                this.$emit('selectProject',this.selectProject);
                this.visible = false;
            },
            
            getDataList() {
                this.dataList = [];
                this.dataListLoading = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basProject'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records;
                            this.total = data.page.total
                        } else {
                            this.dataList = [];
                            this.total = 0
                        }
                    } else {
                        this.dataList = [];
                    }
                    this.dataListLoading = false;
                })
            },
        }
    }
    
</script>
