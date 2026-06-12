<template>
    <el-dialog
            :title="'工作中心'"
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
                                placeholder="输入工作中心编号/名称进行搜索"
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
                    <el-col :span="2">
                        <el-button type="primary" style="width: 100%;" @click="dataFormSubmit()">确认</el-button>
                    </el-col>
                </div>
            </el-row>
            <el-table
                    ref="singleTable"
                    @row-dblclick="handleTableRow"
                    @current-change="handleCurrentChange"
                    size="medium"
                    border
                    row-key="id"
                    highlight-current-row
                    :data="dataList"
                    style="width: 100%;margin-top: 20px"
                    v-loading="dataListLoading">
                <el-table-column
                        prop="clCodice"
                        align="center"
                        label="工作中心编码"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="clDescdl"
                        align="center"
                        label="工作中心名称"
                        :show-overflow-tooltip="true">
                </el-table-column>
                
            </el-table>
            <div style="text-align: center" >
                <el-pagination   
                    class="pagination"          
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
        name: "selectWorkcenter",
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

                setWorkcenterResult:[],
                WorkcenterResult:{
                    // id:'',
                    clCodice:'' ,
                    clDescdl:'', 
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
                this.setWorkcenterResult = [];
            },
            refresh() {
                this.search = '';
                this.getDataList()
            },
           
            handleCurrentChange(val){
                this.currentRow = val;
                this.WorkcenterResult.clDescdl = val.clDescdl;
                this.WorkcenterResult.clCodice = val.clCodice;
                this.setWorkcenterResult.push(JSON.parse(JSON.stringify(this.WorkcenterResult)));
            },
            handleTableRow(val){
                this.handleCurrentChange(val)
                this.dataFormSubmit()
            },
            dataFormSubmit(){
                this.$emit('setWorkcenterResult',this.setWorkcenterResult);
                this.visible = false;
            },
            
            getDataList() {
                this.dataList = [];
                this.dataListLoading = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/apsBasWcDevice'),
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
