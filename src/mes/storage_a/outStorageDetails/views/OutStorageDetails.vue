<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
    <article style="padding: 16px">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row>
                    <el-col :span="12">
                        <el-select v-model="roomName" placeholder="选择仓库" size="small" @change="selectChange"
                                   style="width: 50%;margin-right: 12px">-->
                            <el-option label="所有库房" value=""></el-option>
                            <el-option
                                    v-for="item in roomData"
                                    :key="item.id"
                                    :label="item.roomName"
                                    :value="item.id">
                            </el-option>
                        </el-select>
                    </el-col>
                    <el-col :span="12">
                        <el-input
                                placeholder="请输入编号/名称/类别/内容进行搜索"
                                size="small"
                                v-model.trim="search"
                                clearable
                                style="margin-right: 10px;width: 80%;">
                            <el-button slot="append"
                                       icon="el-icon-search" @click="getDataList"></el-button>
                        </el-input>
                        <el-button-group>
                            <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                <el-button class="reset-btn"
                                           type="media"
                                           size="small"
                                           icon="el-icon-refresh"
                                           @click="refresh()">
                                </el-button>
                            </el-tooltip>
                        </el-button-group>
                    </el-col>
                </el-row>
            </template>
            <template v-slot:tools>

            </template>
        </vxe-toolbar>
        <vxe-table
                border
                highlight-hover-row
                size="small"
                :expand-config="{toggleMethod: toggleExpandMethod,lazy: true, loadMethod: loadContentMethod}"
                :data="dataList">
            <!--                        <vxe-table-column type="checkbox" width="60"></vxe-table-column>-->
            <vxe-table-column type="seq" width="60"></vxe-table-column>
            <vxe-table-column field="inventoryNo" title="存货编号"></vxe-table-column>
            <vxe-table-column field="inventoryName" title="存货名称"></vxe-table-column>
            <vxe-table-column type="expand" title="库存详情">
                <!--                            <template v-slot="{ row, rowIndex }">-->
                <!--                                <span>{{ row.name }}</span>-->
                <!--                            </template>-->
                <template v-slot:content="{ row, rowIndex }">
                    <template>
                        <vxe-table
                                border
                                highlight-hover-row
                                size="mini"
                                @checkbox-change="checkBoxChange"
                                :data="row.childData">
                            <vxe-table-column type="checkbox" width="60"></vxe-table-column>
                            <vxe-table-column field="inStorageNo" title="入库单编号" v-if="false"></vxe-table-column>
                            <vxe-table-column field="roomName" title="仓库名称"></vxe-table-column>
                            <vxe-table-column field="batchNo" title="批次编号"></vxe-table-column>
                            <vxe-table-column field="amountOfStock" title="库存"></vxe-table-column>
                            <vxe-table-column field="remarks" title="备注"></vxe-table-column>

                            <!--                                        <vxe-wtable-column title="操作" width="120" align="center" >-->
                            <!--                                            <template v-slot="{ row }">-->
                            <!--                                                <vxe-button  status="primary" :size="mini">还原</vxe-button>-->
                            <!--                                            </template>-->
                            <!--                                        </vxe-wtable-column>-->
                        </vxe-table>
                    </template>
                </template>
            </vxe-table-column>
            <vxe-table-column field="amountOfStock" title="现存量"></vxe-table-column>
            <vxe-table-column field="unit" title="计量单位"></vxe-table-column>
            <vxe-table-column field="isSingle" title="单件管理" align="center">
                <template slot-scope="scope">
                    <p v-if="scope.row.isSingle == 0" style="color: red">✘</p>
                    <p v-else-if="scope.row.isSingle==1" style="color: blue">✔
                    </p>
                </template>
            </vxe-table-column>
            <vxe-table-column field="isSelfmade" title="是否自制" align="center">
                <template slot-scope="scope">
                    <p v-if="scope.row.isSelfmade == 0" style="color: red">✘</p>
                    <p v-else-if="scope.row.isSelfmade==1" style="color: blue">✔
                    </p>
                </template>
            </vxe-table-column>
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
    </article>
</template>
​
<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import ElSelect from "@/platform/ace-ui/component/select/select";
    import ElOption from "@/platform/ace-ui/component/select/option";

    export default {
        name: 'Menu',
        data() {
            return {
                roomId: '',
                roomName: '',
                roomData: [],
                childData: [],
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                search: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                isAloneDelete: ''
            }
        },
        components: {
            ElOption,
            ElSelect,
            singleSelectionTree,
        },
        created() {
            this.getDataList();
            this.getRoomData();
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
                this.search = '';
                this.roomId = '';
                this.roomName = '';
                this.getDataList()
            },

            checkBoxChange(row) {
                console.log(row)
            },

            // 特殊符号验证
            checkSpecificKey(str) {
                var specialKey = "[`%~!$^&*()=|{}':;',\\[\\].<>/?~！￥……&*（）——|{}【】‘；：”“'。，、？]‘'";
                for (var i = 0; i < str.length; i++) {
                    if (specialKey.indexOf(str.substr(i, 1)) != -1) {
                        return false;
                    }
                }
                return true;
            },

            isSymbol(rule, value, callback) {
                if (!this.checkSpecificKey(value)) {
                    callback(new Error("格式有误,不支持特殊符号"));
                } else {
                    callback();
                }
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/nowStorage'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'roomId': this.roomId,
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

            getRoomData() {
                this.roomData = [];
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`/inStorage/action/roomList`),
                    methods: 'get'
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.roomData = data.page
                        } else {
                            this.roomData = [];
                        }
                    } else {
                        this.roomData = [];
                    }
                })
            },

            selectChange(val) {
                this.roomId = val;
                this.getDataList();
            },

            loadContentMethod({row}) {
                return new Promise(resolve => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/nowStorage/nowStorageDetail'),
                        method: 'get',
                        params: this.appHttp.adornParams({
                            'inventoryId': row.id,
                            'roomId': this.roomId
                        })
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            if (data.page !== undefined) {
                                this.childData = data.page.records
                                console.log(row.childData)
                            } else {
                                this.childData = []
                            }
                        } else {
                            this.childData = []
                        }
                    })

                    console.log(row)
                    setTimeout(() => {
                        // row.childCols = childCols
                        row.childData = this.childData
                        resolve()
                    }, 500)
                })
            },
        }
    }
</script>