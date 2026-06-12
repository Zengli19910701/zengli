<template>
    <div class="split-pane">
        <split-pane :default-percent='20' :max-percent="40" split="vertical">
            <template slot="paneL">
                <div slot="leftContent">
                    <el-tree
                    style="margin-top:10px"
                        ref="userLeft"
                        :expand-on-click-node="false"
                        :highlight-current="typeHighlight"
                        :data="treeData"
                        :default-expand-all = "true"
                        node-key="fid"
                        :props="DefaultProps"
                        @node-click="typeNodeClickHandler"
                    ></el-tree>
                </div>
            </template>
            <template slot="paneR">
              <vxe-toolbar custom print export :refresh="{query:this.getDeviceData}" style="padding: 16px 12px 0 12px">
                <!-- <template v-slot:buttons>
                  <el-row>
                    <el-col :span="12">
                      <el-input
                          placeholder="请输入设备编码/使用部门进行搜索"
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
                </template>
              </vxe-toolbar>
                <el-form :inline="true"  style="margin-top:-42px; margin-left:10px">
                    <el-form-item>
                    <el-input
                        placeholder="请输入设备编码/使用部门进行搜索"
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
                            field="gdzcbh"
                            align="center"
                            title="设备编码">
                    </vxe-table-column>
                    <vxe-table-column
                            field="gdzcmc"
                            align="center"
                            title="设备名称"
                            :show-overflow-tooltip="true">
                    </vxe-table-column>
                    <vxe-table-column
                            field="xh"
                            align="center"
                            title="设备型号">
                    </vxe-table-column>
                    <vxe-table-column
                            field="state"
                            align="center"
                            title="设备分级">
                        <template slot-scope="scope">
                            <p v-if="scope.row.sbfj === '0'" style="background-color: yellowgreen">普通设备</p>
                            <p v-else-if="scope.row.sbfj === '1'" style="background-color: #a6e1ec">关重设备</p>
                        </template>
                    </vxe-table-column>
                    <!-- <vxe-table-column
                            field="sbfj"
                            align="center"
                            title="设备分级">
                    </vxe-table-column> -->
                    <vxe-table-column
                            field="sybm"
                            align="center"
                            title="使用部门"
                            :show-overflow-tooltip="true">
                    </vxe-table-column>
                    <!-- <vxe-table-column
                            field="bz"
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
                    <el-tab-pane label="出厂随机资料" name="2">
                        <fadocList ref="fadocList"></fadocList>
                    </el-tab-pane>
                    <el-tab-pane label="保养资料" name="3">
                        <bydocList ref="bydocList"></bydocList>
                    </el-tab-pane>
                    <el-tab-pane label="保养验收卡表" name="4">
                        <checkedHead ref="checkedHead"></checkedHead>
                    </el-tab-pane>
                    <el-tab-pane label="二级保养精度检验" name="5">
                        <ctwojdHead ref="ctwojdHead"></ctwojdHead>
                    </el-tab-pane>
                    <el-tab-pane label="维修记录" name="6">
                        <wxjlList ref="wxjlList"></wxjlList>
                    </el-tab-pane>
                    <el-tab-pane label="油料更换记录" name="7">
                        <ylghList ref="ylghList"></ylghList>
                    </el-tab-pane>
                    <el-tab-pane label="切削液更换记录" name="8">
                        <qxyghList ref="qxyghList"></qxyghList>
                    </el-tab-pane>
                    <el-tab-pane label="设备附件" name="9">
                        <sbfjList ref="sbfjList"></sbfjList>
                    </el-tab-pane>
                    <el-tab-pane label="设备随机工具夹" name="10">
                        <gjjList ref="gjjList"></gjjList>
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
    import fadocList from '../components/FadocList'
    import bydocList from '../components/BydocList'
    import checkedHead from '../components/CheckedHead'
    import wxjlList from '../components/WxjlList'
    import ylghList from '../components/YlghList'
    import qxyghList from '../components/QxyghList'
    import sbfjList from '../components/SbfjList'
    import gjjList from '../components/GjjList'
    import ctwojdHead from '../components/CtwojdHead'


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
                sybm: '',
                treeData: [],
                deviceData: [],
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsNo: [],
                dataListSelectionsName: [],
                deviceTableHeight: (document.documentElement.clientHeight - 180) / 2,
                tab1: "1",
                tab2: '1',

                DefaultProps: {
                    children: "children",
                    label: "fname",
                },

                activeNames: '1',

                typeData: [],
                typeDataLoading: false,

                dataList: [],
                dataListLoading: false,

                typeHighlight: true,

                dataList1: [{
                    1: '设备编码：',
                    2: '',
                    3: '设备名称：',
                    4: '',
                    5: '设备型号：',
                    6: ''
                }, {
                    1: '设备分级：',
                    2: '',
                    3: '使用部门：',
                    4: '',
                    5: '备注：',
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
            fadocList,
            bydocList,
            checkedHead,
            wxjlList,
            ylghList,
            qxyghList,
            sbfjList,
            gjjList,
            ctwojdHead
            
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
                            this.getDeviceData()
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
                this.sybm = data.fname;
                this.getDeviceData();
            },

            deviceRowClickHandle(val) {
                console.log(val)
                this.dataList1[0]["2"] = val.row.gdzcbh
                this.dataList1[0]["4"] = val.row.gdzcmc
                this.dataList1[0]["6"] = val.row.xh

                this.dataList1[1]["2"] = val.row.sbfj
                this.dataList1[1]["4"] = val.row.sybm
                this.dataList1[1]["6"] = val.row.bz

                this.$refs.fadocList.init(val.row.gdzcbh);
                this.$refs.bydocList.init(val.row.gdzcbh);
                this.$refs.checkedHead.init(val.row.gdzcbh);
                this.$refs.wxjlList.init(val.row.gdzcbh);
                this.$refs.ylghList.init(val.row.gdzcbh);
                this.$refs.qxyghList.init(val.row.gdzcbh);
                this.$refs.sbfjList.init(val.row.gdzcbh);
                this.$refs.gjjList.init(val.row.gdzcbh);
                this.$refs.ctwojdHead.init(val.row.gdzcbh);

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
                    url: this.appHttp.adornAppUrl('/sdoclist/queryDeviceDeptTree'),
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
                    url: this.appHttp.adornAppUrl('/sdoclist/querySdocList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'sybm': this.sybm,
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
            //重置刷新
            refresh()
            {
                this.search='';
                this.getDeviceData();
            },
        }
    };
</script>

<style>
.el-tree-node__label{
    width:auto;
    /* margin-top:15px; */
    font-size:15px;
    /* line-height:30px; */
    /* margin-top: 15px; */
    display: inline-block;
    vertical-align:middle;
    /* letter-spacing:1px; */

}
.el-tree-node:nth-child(odd){
    background-color:#f5f5f5;
}
</style>
