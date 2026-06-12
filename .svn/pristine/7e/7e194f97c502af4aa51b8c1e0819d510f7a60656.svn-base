<template>
    <el-drawer :visible.sync="visible"
               direction="btt"
               :title="title"
               :before-close="handleClose"
               custom-class="select-shell-drawer"
               :size="height+'px'"
               append-to-body>
        <div class="split-pane" style="margin-top: 36px">
            <split-pane :default-percent='70' :min-percent="30" split="vertical">
                <template slot="paneL">
                    <div class="select-person-box" :style="{height:(height-36)+'px'}" v-loading="loading">
                        <el-row class="header" v-if="enableMultiSelect">
                            <el-col :span="4" style="line-height: 30px;" class="text-align-left">
                                <el-checkbox v-model="checkedAll" @change="selectAllHandler" label="全选">全选</el-checkbox>
                            </el-col>
                            <el-col :span="20" style="text-align: right">
                                <el-pagination
                                        @size-change="sizeChangeHandler"
                                        @current-change="currentChangeHandler"
                                        :current-page="pageIndex"
                                        :page-sizes="[50,100,150,200]"
                                        :page-size="pageSize"
                                        :total="totalPage"
                                        layout="total,  prev, pager, next, jumper, sizes">
                                </el-pagination>
                            </el-col>
                        </el-row>
                        <el-row class="header" v-if="!enableMultiSelect">
                            <el-col :span="24" style="text-align: right">
                                <el-pagination
                                        @size-change="sizeChangeHandler"
                                        @current-change="currentChangeHandler"
                                        :current-page="pageIndex"
                                        :page-sizes="[50,100,150,200]"
                                        :page-size="pageSize"
                                        :total="totalPage"
                                        layout="total,  prev, pager, next, jumper, sizes">
                                </el-pagination>
                            </el-col>
                        </el-row>
                        <div class="select-person-box__main">
                            <el-checkbox-group v-model="tempSelectionResult" size="mini" class="check-box">
                                <el-checkbox v-for="item in tableData"
                                             :label="item.id"
                                             style="width: 160px"
                                             :title="item.name"
                                             @change="checkboxChangeHandler(item)"
                                             border>{{item.name}}
                                </el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                </template>
                <template slot="paneR">
                    <el-container class="select-result-box" direction="vertical">
                        <el-header height="36px">选择结果：</el-header>
                        <el-main>
                            <div class="tags-box">
                                <el-tag size="medium"
                                        style="margin:0 5px 5px 0"
                                        v-for="item in selectionResult"
                                        closable
                                        @close="tagCloseHandler(item)">{{item.name}}
                                </el-tag>
                            </div>
                            <div>
                                <el-button size="medium" @click="clearResultHandler">清空选择结果</el-button>
                                <el-button type="success" size="medium" @click="submitResultHandler">保存选择结果</el-button>
                            </div>
                        </el-main>
                    </el-container>
                </template>
            </split-pane>
        </div>
    </el-drawer>
</template>

<script>
    import splitPane from 'vue-splitpane';
    import SelectBox from '@/platform/common/components/select/components/SelectBox.vue';

    export default {
        name: "selectBook",
        props: {
            title: {
                type: String,
                default: "选择书籍",
            },
            height: {
                type: Number,
                default: 500,
            },
            enableMultiSelect: {
                type: Boolean,
                default: true,
            }

        },
        components: {
            splitPane,
            SelectBox
        },
        computed: {},
        watch: {},
        data() {
            return {
                checkedAll: false,
                tableData: [],
                visible: false,
                loading: false,
                //分页 当前页
                pageIndex: 1,
                //分页 大小
                pageSize: 50,
                //分页 总页数
                totalPage: 100,
                //选择结果
                selectionResult: [],
                //暂存选择数据
                tempSelectionResult: [],
                messageBox: ''
            }
        },
        created() {
        },
        mounted() {

        },
        methods: {
            //初始化
            init(importData) {
                this.visible = true;
                this.loading = true;
                this.tempSelectionResult = [];
                this.selectionResult = [];
                if (importData != null && importData != undefined) {
                    this.selectionResult = importData;
                    importData.forEach(item => {
                        this.tempSelectionResult.push(item.id)
                    });
                }
                this.getBookList();
            },
            //提交数据处理
            submitResultHandler() {
                //提交结果
                //输出
                this.$emit('submit', this.selectionResult);
                this.visible = false;
            },
            //分页大小发生变化
            sizeChangeHandler(val) {
                this.pageSize = val
                this.pageIndex = 1
                this.getBookList()
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandler(val) {
                this.pageIndex = val
                this.getBookList()
            },
            //标签关闭处理
            tagCloseHandler(data) {
                this.tempSelectionResult = this.tempSelectionResult.filter(item => item !== data.id);
                this.selectionResult = this.selectionResult.filter(item => item.id !== data.id)
            },
            //清空所有选择
            clearResultHandler() {
                this.tempSelectionResult = [];
                this.selectionResult = [];
            },
            //全选处理
            selectAllHandler(val) {
                if (val) {
                    //全选
                    this.tableData.forEach((item, index) => {
                        let has = this.tempSelectionResult.indexOf(item.id);
                        if (has === -1) {
                            this.tempSelectionResult.push(item.id);
                            this.selectionResult.push(item)
                        }
                    })
                } else {
                    //全不选
                    this.tableData.forEach((item, index) => {
                        this.tempSelectionResult = this.tempSelectionResult.filter(itemA => itemA === item.id);
                        this.selectionResult = this.selectionResult.filter(itemB => itemB.id === item.id);
                    })
                }
            },
            //checkbox 变化处理
            checkboxChangeHandler(data) {
                if (this.enableMultiSelect) {
                    // 多选
                    let has = false;
                    this.selectionResult.forEach((item, index) => {
                        if (item.id === data.id) {
                            this.selectionResult.splice(index, 1)
                            has = true;
                            this.checkedAll = false;
                        }
                    });
                    if (!has) {
                        this.selectionResult.push(data)
                        this.checkAllFlag()
                    }
                } else {
                    // 单选
                    this.selectionResult = []
                    this.tempSelectionResult = []
                    this.tempSelectionResult.push(data.id)
                    this.selectionResult.push(data)
                }

            },
            //关闭前的回调
            handleClose(done) {
                done();
            },
            //获取角色数据
            getBookList() {
                this.checkedAll = false;
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppRequestUrl('/books'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize
                    })
                }).then((result) => {
                    if (result.data.code === 40000) {
                        this.tableData = result.data.page.records;
                        this.loading = false;
                        //重置选择结果
                        this.totalPage = result.data.page.total;
                        this.checkAllFlag()
                    } else {
                        this.$message({
                            type: 'danger',
                            message: result.data.msg
                        })
                    }

                })
            },
            checkAllFlag() {
                let selectedIdList = []
                this.selectionResult.forEach(selected => {
                    selectedIdList.push(selected.id)
                })
                if (this.tableData.length > 0) {
                    let existAllFlag = true
                    this.tableData.forEach(item => {
                        if (selectedIdList.indexOf(item.id) < 0) {
                            existAllFlag = false
                        }
                    })
                    if (existAllFlag) {
                        this.checkedAll = true
                    }
                }
            }
        }
    }
</script>

<style lang="scss">

</style>
