<template>
    <article>
        <single-page>
            <div slot="header">
                <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
                    <template v-slot:buttons>
                        <el-row >
                            <el-col :span="12">
                                <el-input
                                        placeholder="请输入存货编号/名称/类别进行搜索"
                                        size="small"
                                        v-model.trim="search"
                                        clearable
                                        style="margin-right: 10px;width: 80%;">
                                    <el-button slot="append"
                                               icon="el-icon-search" @click="getDataList"/>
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
                </vxe-toolbar>
            </div>
            <vxe-table
                    slot="body"
                    border
                    highlight-hover-row
                    size="mini"
                    :expand-config="{lazy: true, loadMethod: loadContentMethod}"
                    :data="dataList">
                <vxe-table-column type="seq" width="60"/>
                <vxe-table-column field="code" title="存货编号"/>
                <vxe-table-column field="inventoryName" title="存货名称"/>
                <vxe-table-column type="expand" title="库存详情">
                    <template v-slot:content="{ row, rowIndex }">
                        <template>
                            <vxe-table
                                    border
                                    highlight-hover-row
                                    size="mini"
                                    @checkbox-change="checkBoxChange"
                                    :data="row.childData">
                                <vxe-table-column type="checkbox" width="60"/>
                                <vxe-table-column field="inStorageNo" title="入库单编号" v-if="false"/>
                                <vxe-table-column field="roomName" title="仓库名称"/>
                                <vxe-table-column field="batchNo" title="批次编号"/>
                                <vxe-table-column field="amountOfStock" title="库存"/>
                                <vxe-table-column field="remarks" title="备注"/>
                            </vxe-table>
                        </template>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="amountOfStock" title="现存量"/>
                <vxe-table-column field="mainUnit" title="计量单位"/>
                <vxe-table-column field="supplierName" title="供货商"/>
                <vxe-table-column field="isSelfMade" title="是否自制" align="center">
                    <template slot-scope="scope">
                        <p v-if="scope.row.isSelfMade === 0" style="color: red">✘</p>
                        <p v-else-if="scope.row.isSelfMade===1" style="color: blue">✔
                        </p>
                    </template>
                </vxe-table-column>
            </vxe-table>
            <vxe-pager
                    slot="footer"
                    perfect
                    size="small"
                    :current-page="current"
                    :page-size="size"
                    :total="total"
                    :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                    @page-change="currentChangeHandle"
            />
        </single-page>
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
                this.size = val;
                this.current = 1;
                this.getDataList();
            },
            // 当前页
            currentChangeHandle(val) {
                this.current = val;
                this.getDataList();
            },
            refresh() {
                this.search = '';
                this.roomId = '';
                this.roomName = '';
                this.getDataList();
            },

            checkBoxChange(row) {
                console.log("1111111111111111"+row)

            },


            getDataList() {
                this.dataList = [];
                this.dataListLoading = true;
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
                            this.dataList = data.page.records;
                            this.total = data.page.total;
                        } else {
                            this.dataList = [];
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
                    url: this.appHttp.adornAppUrl(`/inStorage/roomList`),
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
                console.log("12556");
                this.getDataList();
            },
            loadContentMethod  ({ row }) {
                return new Promise(resolve => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/nowStorage/nowStorageDetail'),
                        method: 'get',
                        params: this.appHttp.adornParams({
                            'inventoryId': row.id,
                            'roomId':this.roomId
                        })
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            if (data.page !== undefined) {
                                this.childData = data.page.records;
                                console.log(row.childData)
                            } else {
                                this.childData = []                                    }
                        } else {
                            this.childData = []                                    }
                    });

                    console.log(row);
                    setTimeout(() => {
                        // row.childCols = childCols
                        row.childData = this.childData;
                        resolve()
                    }, 500)
                })
            },
        }
    }
</script>
