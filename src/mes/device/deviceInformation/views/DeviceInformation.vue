<template>
    <div class="split-pane">
        <add-device ref="addDevice" @refreshDataList="getDeviceData"></add-device>
        <add-device-type ref="addDeviceType" @refreshDataList="getTypeData"></add-device-type>
        <split-pane :default-percent='20' :max-percent="40" split="vertical">
            <template slot="paneL">
                <el-card shadow="never" class="split-pane__card left-card-menu">
                    <el-scrollbar class="default-scrollbar"
                                  wrap-class="default-scrollbar__wrap"
                                  view-class="scrollbar__view">
                        <div class="split-pane__card__header">
                            <div style="margin-bottom: 10px">
                                <single-selection-tree ref="treeInput"
                                                       :treeInputWidth="400"
                                                       :first-data-name="firstDataName"
                                                       :treeData="treeData"
                                                       :size="'small'"
                                                       :width="420"
                                                       :placeholder="'请选择设备类别'"
                                                       @listenToChildEvent="getSelectedDataId"
                                                       @listenToChildEventB="getSelectedDataName">
                                </single-selection-tree>
                            </div>
                            <el-col :span="12">
                                <div style="margin-bottom: 10px">
                                    <el-button @click="addDeviceTypeHandle" size="small" style="width: 100%">新增设备型号
                                    </el-button>
                                </div>
                            </el-col>
                            <el-col :span="12">
                                <div style="margin-bottom: 10px">
                                    <el-button @click="deleteDeviceTypeHandle('')" size="small" style="width: 100%">
                                        删除设备型号
                                    </el-button>
                                </div>
                            </el-col>
                            <div>
                                <el-input size="small"
                                          clearable
                                          placeholder="输入关键字过滤设备"
                                          v-model.trim="filterText">
                                </el-input>
                            </div>
                        </div>
                        <el-tree
                                ref="userLeft"
                                :expand-on-click-node="false"
                                :highlight-current="typeHighlight"
                                :data="typeData"
                                node-key="id"
                                :props="typeDefaultProps"
                                @node-click="typeNodeClickHandler"
                        ></el-tree>
                    </el-scrollbar>
                </el-card>
            </template>
            <template slot="paneR">

              <vxe-toolbar custom print export :refresh="{query:this.getDataList}" style="padding: 4px 12px 0px 12px;">
                <!-- <template v-slot:buttons>
                  <el-row>
                    <el-col :span="12">
                      <el-input
                          placeholder="请输入车间/设备编码进行搜索"
                          size="small"
                          v-model.trim="search"
                          clearable
                          style="margin-right: 10px;width: 80%;">
                        <el-button slot="append"
                                   icon="el-icon-search" @click="getDeviceData"></el-button>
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
                </template> -->
                <template v-slot:tools>
                  <vxe-button title="新增" type="submit" :disabled="!typeId.length>0" :circle="true" @click="addDeviceHandle('')"
                              icon="vxe-icon--plus" style="margin-right: 12px"></vxe-button>
<!--                  <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteDeviceHandle()"-->
<!--                              :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
                </template>
              </vxe-toolbar>

                <el-form :inline="true"  style="margin-top:-42px; margin-left:10px">
                    <el-form-item>
                    <el-input
                        placeholder="请输入车间/设备编码进行搜索"
                        size="small"
                        v-model.trim="search"
                        clearable
                        style="width: 380px;"
                        @keyup.enter.native="getDeviceData"
                        >
                        </el-input>
                    </el-form-item>

                    <vxe-button
                            icon="el-icon-search"
                            @click="getDeviceData"
                            class="searchicon"
                    ></vxe-button>
                    <el-button-group>
                        <el-tooltip
                        class="refreshicon"
                        
                            content="重置刷新"
                            placement="top-start"
                            effect="light"
                        >
                            <el-button
                            type="media"
                            size="small"
                            icon="el-icon-refresh"
                            @click="refresh()"
                            >
                            </el-button>
                        </el-tooltip>
                    </el-button-group>
                </el-form>

<!--                <el-row :gutter="24" style="padding: 10px">-->
<!--                    <el-col :span="12">-->
<!--                        <el-input-->
<!--                                placeholder="请输入车间/设备编码进行搜索"-->
<!--                                size="small"-->
<!--                                v-model.trim="search"-->
<!--                                clearable-->
<!--                                style="margin-right: 10px;width: 80%;">-->
<!--                            <el-button slot="append"-->
<!--                                       icon="el-icon-search" @click="getDeviceData"></el-button>-->
<!--                        </el-input>-->
<!--                        <el-button-group>-->
<!--                            <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">-->
<!--                                <el-button class="reset-btn"-->
<!--                                           type="media"-->
<!--                                           size="small"-->
<!--                                           icon="el-icon-refresh"-->
<!--                                           @click="refresh()">-->
<!--                                </el-button>-->
<!--                            </el-tooltip>-->
<!--                        </el-button-group>-->
<!--                    </el-col>-->
<!--                    <el-col :span="6" style="text-align: right">-->
<!--                        <el-button-group>-->
<!--                            <el-tooltip class="item" content="添加设备" placement="top-start" effect="light">-->
<!--                                <el-button type="success"-->
<!--                                           icon="el-icon-plus"-->
<!--                                           @click="addDeviceHandle('')"-->
<!--                                           style="text-align: right">-->
<!--                                </el-button>-->
<!--                            </el-tooltip>-->
<!--                            <el-tooltip class="item" content="删除设备" placement="top-start" effect="light">-->
<!--                                <el-button-->
<!--                                        type="danger"-->
<!--                                        size="small"-->
<!--                                        icon="el-icon-delete"-->
<!--                                        :disabled="dataListSelectionsId.length <= 0"-->
<!--                                        @click="deleteDeviceHandle()">-->
<!--                                </el-button>-->
<!--                            </el-tooltip>-->
<!--                        </el-button-group>-->
<!--                    </el-col>-->
<!--                </el-row>-->
                <vxe-table
                        align="center"
                        size="mini"
                        show-overflow
                        export-config
                        highlight-current-row
                        highlight-current-column
                        @current-change="deviceRowClickHandle"
                        @checkbox-change="selectionChangeHandle"
                        @checkbox-all="selectionChangeHandle"
                        resizable
                        row-key
                        border
                        :height="deviceTableHeight"
                        :loading="dataListLoading"
                        :data="dataList">
                    <vxe-table-column
                            field="id"
                            v-if="false">
                    </vxe-table-column>
                    <vxe-table-column
                            type="checkbox"
                            field="checkbox"
                            width="50"
                            fixed="left"
                    ></vxe-table-column>
                    <vxe-table-column
                            field="deviceNo"
                            align="center"
                            title="设备编码">
                    </vxe-table-column>
                    <vxe-table-column
                            field="deviceName"
                            align="center"
                            title="设备名称"
                            :show-overflow-tooltip="true">
                    </vxe-table-column>
                    <vxe-table-column
                            field="state"
                            align="center"
                            title="设备状态">
                        <template slot-scope="scope">
                            <p v-if="scope.row.state === 0" style="background-color: yellowgreen">备用</p>
                            <p v-else-if="scope.row.state === 1" style="background-color: #a6e1ec">正常</p>
                            <p v-else-if="scope.row.state === 2" style="background-color: red">维修中</p>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column
                            field="maintainTime"
                            align="center"
                            title="最近保养时间">
                    </vxe-table-column>
<!--                    <vxe-table-column-->
<!--                            field="workshopName"-->
<!--                            align="center"-->
<!--                            title="所属车间"-->
<!--                            :show-overflow-tooltip="true">-->
<!--                    </vxe-table-column>-->
                    <vxe-table-column
                            field="deviceFunction"
                            align="center"
                            title="设备功能"
                            :show-overflow-tooltip="true">
                    </vxe-table-column>
<!--                    <vxe-table-column-->
<!--                            field="hideFlag"-->
<!--                            align="center"-->
<!--                            title="隐藏标识"-->
<!--                            :show-overflow-tooltip="true">-->
<!--                    </vxe-table-column>-->
                    <vxe-table-column
                            field="remarks"
                            align="center"
                            title="备注"
                            :show-overflow-tooltip="true">
                    </vxe-table-column>
                    <vxe-table-column
                            fixed="right"
                            header-align="center"
                            align="center"
                            width="150"
                            title="操作">
                        <template slot-scope="scope">
                            <el-button
                                    size="mini"
                                    type="text"
                                    title="修改"
                                    @click="addDeviceHandle(scope.row.id)">修改
                            </el-button>
                            <el-button
                                    size="mini"
                                    type="text"
                                    title="删除"
                                    @click="deleteDeviceHandle(true,scope.row.id, scope.row.deviceNo,scope.row.deviceName)">删除
                            </el-button>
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
                <el-tabs type="border-card" v-model="tab2" style="max-height: 400px">
                    <el-tab-pane label="设备详情" name="1" style="min-height: 50px">
                        <el-table
                                :data="dataList1"
                                border
                                :show-header="false"
                                style="width: 100%">
                            <el-table-column label="配送信息" align="center">

                                <el-table-column
                                        prop="1"
                                        width="180">
                                </el-table-column>
                                <el-table-column
                                        prop="2"
                                        width="180">
                                </el-table-column>
                                <el-table-column
                                        prop="3">
                                </el-table-column>
                                <el-table-column
                                        prop="4">
                                </el-table-column>
                                <el-table-column
                                        prop="5">
                                </el-table-column>
                                <el-table-column
                                        prop="6">
                                </el-table-column>
                            </el-table-column>
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="巡检记录" name="2">
                        <inspectionRecord ref="inspectionRecord"></inspectionRecord>
                    </el-tab-pane>
                    <el-tab-pane label="保养记录" name="3">
                        <maintainRecord ref="maintainRecord"></maintainRecord>
                    </el-tab-pane>
                    <el-tab-pane label="维修记录" name="4">
                        <repairRecord ref="repairRecord"></repairRecord>
                    </el-tab-pane>
                    <el-tab-pane label="知识库" name="5">
                        <div>555</div>

                        <el-table>

                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="维保类型" name="6">
                        <div>666</div>

                        <el-table>

                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="点检项" name="7">
                        <div>777</div>

                        <el-table>

                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="备件列表" name="8">
                        <div>888</div>

                        <el-table>

                        </el-table>
                    </el-tab-pane>
                </el-tabs>
            </template>
        </split-pane>
    </div>
</template>


<script>
    import splitPane from "vue-splitpane";
    import addDevice from '../components/AddDevice'
    import addDeviceType from '../components/AddDeviceType'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import inspectionRecord from '../components/InspectionRecord'
    import repairRecord from '../components/RepairRecord'
    import maintainRecord from '../components/MaintainRecord'

    export default {
        data() {
            return {
                search: '',
                selectValue: '',
                filterText: '',
                current: 1,
                size: 10,
                total: 0,
                typeId: '',
                deviceName: '',
                treeData: [],
                deviceData: [],
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsNo: [],
                dataListSelectionsName: [],
                deviceTableHeight: (document.documentElement.clientHeight - 80) / 2,
                tab1: "1",
                tab2: '1',

                typeDefaultProps: {
                    children: "children",
                    label: "deviceName",
                },

                activeNames: '1',

                typeData: [],
                typeDataLoading: false,

                dataList: [],
                dataListLoading: false,

                typeHighlight: true,

                dataList1: [{
                    1: '设备名称：',
                    2: '',
                    3: '设备分类：',
                    4: '',
                    5: '设备数量：',
                    6: ''
                }, {
                    1: '设备厂家：',
                    2: '',
                    3: '设备型号：',
                    4: '',
                    5: '设备编号：',
                    6: ''
                }, {
                    1: '设备单位：',
                    2: '',
                    3: '设备状态：',
                    4: '',
                    5: '归属部门：',
                    6: ''
                }, {
                    1: '使用时间：',
                    2: '',
                    3: '使用地点：',
                    4: '',
                    5: '购买时间：',
                    6: ''
                }, {
                    1: '最近保养时间：',
                    2: '',
                    3: '',
                    4: '',
                    5: '出厂编号：',
                    6: ''
                },
                ]
            };
        },
        components: {
            splitPane,
            addDevice,
            addDeviceType,
            singleSelectionTree,
            inspectionRecord,
            repairRecord,
            maintainRecord
        },
        created() {
            this.getTreeData();
            this.getDeviceData();
        },
        methods: {

            getSelectedDataId(val) {
                this.firstDataId = val
                this.typeId = '';
                this.getTypeData()
                this.getDeviceData()
            },
            getSelectedDataName(val) {
                this.firstDataName = val
            },


            /**
             * 新增设备
             */
            addDeviceHandle(id) {
                if (!id && !this.typeId.length > 0) {
                    this.$message.warning('请先选择设备种类再进行添加操作!')
                    return;
                }
                this.$nextTick(() => {
                    this.$refs.addDevice.init(id, this.typeId, this.deviceName)
                })
            },


            /**
             * 删除设备
             */

            deleteDeviceHandle(isAloneDelete, id, no,name) {
                let ids = isAloneDelete ? [id] : this.dataListSelectionsId
                let nos = isAloneDelete ? [no] : this.dataListSelectionsNo
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对编码为&nbsp ${nos.join(', ')} &nbsp名称为&nbsp ${names.join(', ')} &nbsp的设备进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/'),
                        method: 'delete',
                        data: this.appHttp.adornParams(ids)
                    }).then(result => {
                        let data = result.data
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                //duration: 1500,
                                onClose: () => {
                                }
                            })
                            this.getDataList()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            },

            /**
             * 新增设备种类
             */
            addDeviceTypeHandle() {
                if (!this.firstDataId.length > 0) {
                    this.$message.warning('请先选择设备分类再进行添加操作!')
                    return;
                }
                this.$nextTick(() => {
                    this.$refs.addDeviceType.init(this.firstDataId, this.firstDataName)
                })
            },

            /**
             * 新增设备种类
             */
            deleteDeviceTypeHandle() {
                if (!this.typeId.length > 0) {
                    this.$message.warning('请先选择设备种类再进行删除操作!')
                    return;
                }
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对设备种类为&nbsp ${this.deviceName} &nbsp的设备分类进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    let id = this.typeId;
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/deviceType'),
                        method: 'delete',
                        data: this.appHttp.adornParams([id])
                    }).then(result => {
                        let data = result.data
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                //duration: 1500,
                                onClose: () => {
                                }
                            })
                            this.getTypeData()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                })
            },

            typeNodeClickHandler(data) {
                this.typeId = data.id;
                this.deviceName = data.deviceName;
                this.getDeviceData();
            },

            deviceRowClickHandle(val) {
                console.log(val)
                this.dataList1[0]["2"] = val.row.deviceName
                this.dataList1[2]["2"] = val.row.state
                this.dataList1[4]["2"] = val.row.maintainTime
                this.$refs.inspectionRecord.getDataList(val.row.id);
                this.$refs.maintainRecord.getDataList(val.row.id);
                this.$refs.repairRecord.getDataList(val.row.id);


            },

            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDeviceData()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDeviceData();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsNo.push(val.records[i].deviceNo)
                    this.dataListSelectionsName.push(val.records[i].deviceName)
                }
            },

            getTreeData() {
                this.treeData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/device/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.treeData = data.list
                    } else {
                        this.treeData = [];
                    }
                })
            },

            getTypeData() {
                this.typeData = []
                this.typeDataLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/device/queryDeviceTypeList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'firstDataId': this.firstDataId,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.typeData = data.list
                    } else {
                        this.typeData = []
                    }
                    this.typeDataLoading = false
                })
            },

            getDeviceData() {
                this.deviceData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/device/queryDeviceList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'categoryId': this.firstDataId,
                        'typeId': this.typeId,
                        'search': this.search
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
            // 重置刷新
            refresh() {
                this.search = ''
                this.getDataList()
            },
        }
    };
</script>

<style>

</style>
