<template>
    <el-dialog
            :title="'选择工艺路线'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <div  style=" margin-top: 0px;height: 500px;">
            <split-pane :default-percent='25' :min-percent="75" split="vertical">
                <template slot="paneL">
                    <el-card shadow="never" class="split-pane__card left-card-menu" style="margin-top: -10px">
                        <el-scrollbar class="default-scrollbar"
                                      wrap-class="default-scrollbar__wrap"
                                      view-class="scrollbar__view">
                            <div class="split-pane__card__header">
<!--                                <el-col :span="24" class="card-body-title" style="margin-bottom: 10px">-->
<!--                                    <div>-->
<!--                                        产品工艺编制-->
<!--                                    </div>-->
<!--                                </el-col>-->
                                <div>
                                    <el-input size="small"
                                              clearable
                                              placeholder="输入关键字过滤工艺"
                                              v-model.trim="filterText">
                                    </el-input>
                                </div>
                            </div>
                            <el-tree style="margin-top: 10px"
                                    empty-text="当前产品下无工艺信息"
                                    :data="treeData"
                                    :render-after-expand="false"
                                    :props="categoryProps"
                                    node-key="id"
                                    :default-expand-all="true"
                                    :expand-on-click-node="false"
                                    :check-on-click-node="true"
                                    :check-strictly="true"
                                    :highlight-current="true"
                                    :filter-node-method="filterNode"
                                    ref="categoryTree"
                                    @check-change="checkCategory">
                            </el-tree>
                        </el-scrollbar>
                    </el-card>
                </template>
                <template slot="paneR">
                    <div>
                        <el-row class="header">
                            <el-col :span="24" >
                                <div style="margin-top: 5px;margin-bottom: 10px">
                                    <el-row :gutter="10">
                                    <el-col :span="16">
                                        <el-input
                                                v-model.trim="search"
                                                placeholder="请输入编号/名称/类别/内容进行搜索"
                                                style="width: 100%"
                                                size="small"
                                                clearable>
                                            <el-button slot="append" size="small" type="success"
                                                       icon="el-icon-search"
                                                       @click="searchHandler"></el-button>
                                        </el-input>
                                    </el-col>
                                    <el-col :span="4">
                                        <el-button type="success" size="small" @click="submitResultHandler" :disabled="disabled" style="width: 100%">确定</el-button>
                                    </el-col>
                                        <el-col :span="4">
                                            <el-button size="small" @click="closeHandle" style="width: 100%">关闭</el-button>
                                        </el-col>
                                    </el-row>
                                </div>
                                <el-table
                                        ref="singleTable"
                                        :data="dataList"
                                        border
                                        size="medium"
                                        highlight-current-row
                                        v-loading="dataListLoading"
                                        @current-change="handleCurrentChange"
                                        row-key="id"
                                        style="width: 100%;">
                                    <!--                                    <el-table-column-->
                                    <!--                                            type="selection"-->
                                    <!--                                            header-align="center"-->
                                    <!--                                            align="center"-->
                                    <!--                                            width="50">-->
                                    <!--                                    </el-table-column>-->
                                    <el-table-column
                                            prop="id"
                                            v-if="false">
                                    </el-table-column>
                                    <el-table-column
                                            prop="routeName"
                                            align="center"
                                            label="工艺路线名称"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="name"
                                            align="center"
                                            label="产品类别"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="remarks"
                                            align="center"
                                            label="备注"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                </el-table>
                                <div style="text-align: center">
                                    <el-pagination
                                            @size-change="sizeChangeHandle"
                                            @current-change="currentChangeHandle"
                                            :current-page="current"
                                            background
                                            :page-size="size"
                                            :total="total"
                                            layout="total,  prev, pager, next, jumper, sizes">
                                    </el-pagination>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                </template>
            </split-pane>
        </div>
    </el-dialog>
</template>

<script>
    import splitPane from 'vue-splitpane';
    import {getUUID} from "../../../../platform/utils";

    export default {
        data() {
            return {
                filterText: '',
                visible:false,
                dataListLoading: false,
                categoryProps: {
                label: 'name',
                    id: 'id',
                    children: 'children'
            },
            defaultProps: {
                children: 'children',
                    label: 'name'
            },
                dataList:[],
                treeData:[],
                current: 1,
                size: 10,
                total:0,
                currentPage:1,
                selectionResult:[],
                search:'',
                currentRow:[],
                firstDataId:'',
                basRouteId: '',
                disabled: true

            };
        },
        components:{
            splitPane
        },
        watch: {
            filterText(val) {
                this.$refs.bomTree.filter(val)
            },
        },
        created() {
            this.getTreeData()
        },
        methods: {
            checkCategory(data, checked, childChecked) {
                this.firstDataId = data.id
                this.current = 1;
                this.dataList = []
                this.getDataList()
            },

            init(bomNodeId){
                this.bomNodeId = bomNodeId
                this.visible = true;
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            // 当前页
            currentChangeHandle(val) {
                this.current = val
                this.getDataList()
            },

            closeHandle() {
                this.visible = false;
            },

            //设置所选行
            setCurrent(row) {
                this.$refs.singleTable.setCurrentRow(row);
            },
            handleCurrentChange(val) {
                this.currentRow = val;
                this.basRouteId = val.id;
                this.disabled = false;
                    // this.setCurrent()
            },

            filterNode(value, data) {
                if (!value) return true
                return data.name.indexOf(value) !== -1
            },

            //工艺路线搜索查找方法
            searchHandler() {
                this.getDataList()
            },

            getTreeData() {
                this.treeData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.treeData = data.list
                    } else {
                        this.treeData = []
                    }
                })
            },

            //获取当前产品下的工艺路线
            getDataList() {
                this.disabled = true;
                this.basRouteId = '';
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/queryRouteListByCategoryId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'firstDataId': this.firstDataId,
                        'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataList = data.page.list;
                        this.total = data.page.total;
                    } else {
                        this.dataList = [];
                        this.total = 0;
                    }
                })
            },

            submitResultHandler() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('technology/addBasRouteProcess'),
                    method: 'post',
                    data: this.appHttp.adornParams({
                        'bomNodeId': this.bomNodeId,
                        'basRouteId': this.basRouteId,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        });
                        this.visible = false;
                        this.$emit('refreshDataList')
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.$emit('submitProcess', processIds);
                    this.selectionResult=[]
                    this.visible = false;
                });


            },


        }
    };
</script>