<template>
    <article v-if="level==1">
        <single-page>
            <div slot="header">
                <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
                    <template v-slot:buttons>
                        <el-row>
                            <el-col :span="8">
                                <el-input
                                        placeholder="请输入编号/名称/类别/内容进行搜索"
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
                    <template v-slot:tools>
                        <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle('',0)"
                                    icon="vxe-icon--plus"></vxe-button>
                        <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                                    :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
                    </template>
                </vxe-toolbar>
            </div>
            <el-row slot="body">
                <el-col :span="24">
                    <vxe-table
                            :data="dataList"
                            border
                            size="medium"
                            row-key="id"
                            @selection-change="selectionChangeHandle"
                            style="width: 100%;">
                        <vxe-table-column
                                prop="id"
                                v-if="false">
                        </vxe-table-column>
                        <vxe-table-column
                                type="checkbox"
                                header-align="center"
                                align="center"
                                width="50">
                        </vxe-table-column>
                        <vxe-table-column
                                field="outStorageCategory"
                                align="center"
                                title="出库类别">
                        </vxe-table-column>
                        <vxe-table-column
                                field="outStorageNo"
                                align="center"
                                title="出库编号"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="receiveDepName"
                                align="center"
                                title="接收部门"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="receiverName"
                                align="center"
                                title="接收人"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="receiveTime"
                                align="center"
                                title="接收时间"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="createUserName"
                                align="center"
                                title="创建人"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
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
                                        v-if="scope.row.ensureFlag === 0"
                                        size="mini"
                                        type="text"
                                        title="修改"
                                        @click="addOrUpdateHandle(scope.row.id,scope.row.ensureFlag)">修改
                                </el-button>
                                <el-button
                                        v-if="scope.row.ensureFlag === 1"
                                        size="mini"
                                        type="text"
                                        title="查看"
                                        @click="addOrUpdateHandle(scope.row.id,scope.row.ensureFlag)">查看
                                </el-button>
                                <el-button
                                        :disabled="scope.row.ensureFlag ===1"
                                        size="mini"
                                        type="text"
                                        title="删除"
                                        @click="deleteHandle(true,scope.row.id, scope.row.processName)">删除
                                </el-button>
                            </template>
                        </vxe-table-column>
                    </vxe-table>
                </el-col>
            </el-row>
            <vxe-pager
                    slot="footer"
                    perfect
                    size="small"
                    :current-page="current"
                    :page-size="size"
                    :total="total"
                    :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                    @page-change="currentChangeHandle"
            ></vxe-pager>
        </single-page>
        <!-- 弹窗，新增/修改-->
    </article>
    <article v-else-if="level==2">
        <!-- 弹窗，新增/修改-->
        <!--        <move-menu ref="moveMenu" @refreshDataList="getMenuDataList"></move-menu>-->
        <sub-page-card-box footer>
            <el-row slot="header" :gutter="10">
                <el-col :span="12">
                    <el-col :span="24" class="back-btn">
                        <div>
                            <!--                                        产品工艺编制-->
                            <el-col :span="12">
                                <el-button type="primary"
                                           title="返回"
                                           size="small"
                                           round
                                           @click="backHandle">返回
                                </el-button>
                                <el-button
                                        v-if="this.ensureFlag === 0"
                                        type="primary"
                                        title="保存"
                                        size="small"
                                        round
                                        @click="saveEvent()">保存
                                </el-button>
                                <el-button
                                        v-if="this.ensureFlag === 0"
                                        type="primary"
                                        title="提交"
                                        size="small"
                                        round
                                        @click="submitHandle">提交
                                </el-button>
                            </el-col>
                        </div>
                    </el-col>
                </el-col>
                <el-col :span="12" class="align-right">
                    <!--                    <el-button type="danger"-->
                    <!--                               :disabled="dataListSelectionsId.length <= 0"-->
                    <!--                               icon="el-icon-delete"-->
                    <!--                               title="删除选择节点"-->
                    <!--                               size="small"-->
                    <!--                               @click="deleteHandle(false,'','')">批量删除</el-button>-->
                </el-col>
            </el-row>
            <el-row slot="body">
                <el-col>
                    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="80px">
                        <el-col :span="6">
                            <el-form-item label="出库类别" prop="outStorageCategory">
                                <el-select :disabled="this.ensureFlag === 1" v-model="dataForm.outStorageCategory"
                                           placeholder="出库类别" size="small" style="width: 60%">
                                    <el-option label="出货出库" :value="'出货出库'">出货出库</el-option>
                                    <el-option label="生产出库" :value="'生产出库'">生产出库</el-option>
                                    <el-option label="其它" :value="'其它'">其它</el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="出库单号" prop="outStorageNo">
                                <el-input v-model="dataForm.outStorageNo" placeholder="出库编码" size="small"
                                          :readonly="this.ensureFlag === 1" style="width: 69%"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="项目编号" prop="orderNo">
                                <el-input v-model="dataForm.orderNo"   placeholder="所属项目" size="small"  style="width: 60%"/>
                                <el-button  icon="el-icon-s-finance" @click="selectOrder" size="small"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="接收人" prop="receiverName">
                                <el-input v-model="dataForm.receiverName" placeholder="接受人" size="small" readonly
                                          style="width: 60%"/>
                                <el-button :disabled="this.ensureFlag === 1"
                                           icon="el-icon-user-solid"
                                           @click="selectReceiver" size="small" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="接收部门" prop="receiveDepName">
                                <el-input v-model="dataForm.receiveDepName" placeholder="接收部门" size="small"
                                          readonly style="width: 60%"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="接收时间" prop="receiveTime" >
                                <el-date-picker :readonly="this.ensureFlag === 1" v-model="dataForm.receiveTime"
                                                placeholder="接收时间" size="small"
                                                value-format="yyyy-MM-dd" style="width: 69%"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="出货人" prop="updateUserName" >
                                <el-input v-model="dataForm.updateUserName" placeholder="出货人" size="small"
                                           style="width: 60%"/>
                                <el-button :disabled="this.ensureFlag === 1"
                                           icon="el-icon-user-solid"
                                           @click="selectUpdateUser" size="small" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="创建人" prop="createUserName" >
                                <el-input v-model="dataForm.createUserName" placeholder="创建人" size="small"
                                          readonly style="width: 60%"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="创建时间" prop="createTime" >
                                <el-date-picker v-model="dataForm.createTime" placeholder="创建时间" size="small"
                                                readonly style="width: 60%"/>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6" style="margin-top: -20px">
                            <el-form-item label="备注" prop="remarks" >
                                <el-input v-model="dataForm.remarks" placeholder="备注" size="small"
                                          :readonly="this.ensureFlag === 1" style="width: 69%"/>
                            </el-form-item>
                        </el-col>
                    </el-form>
                    <el-col :span="24" style="margin-top: 0px">
                        <el-card class="box-card">
                            <div slot="header" class="my-card-header">
                                <el-col :span="4" class="card-title-text">
                                    出库明细
                                </el-col>
                                <el-col :span="20" style="text-align: right">
                                    <el-button v-if="this.ensureFlag === 0" @click="insertEvent" size="small"
                                               type="success" icon="el-icon-plus">增行
                                    </el-button>
                                    <el-button v-if="this.ensureFlag === 0" @click="removeEvent" size="small"
                                               type="success" icon="el-icon-minus">删行
                                    </el-button>
                                    <el-button v-if="this.ensureFlag === 0" @click="revertEvent" size="small"
                                               type="success" icon="el-icon-minus">还原
                                    </el-button>
                                </el-col>
                            </div>
                            <vxe-table
                                    border
                                    ref="xTable"
                                    keep-source
                                    highlight-cell
                                    showOverflow
                                    size="small"
                                    :loading="loading"
                                    :span-method="rowspanMethod"
                                    :data="tableData"
                                    @edit-actived="editActivedEvent"
                                    :edit-rules="validRules"
                                    :edit-config="{trigger: 'click', mode: 'cell',showStatus: true}">
                                <vxe-table-column type="checkbox" width="60"/>
                                <vxe-table-column type="seq" width="60" align="center"/>
                                <vxe-table-column field="code" title="存货编号"/>
                                <vxe-table-column field="inventoryName" title="存货名称"/>
                                <vxe-table-column field="batchNo" title="批次"/>
                                <vxe-table-column field="roomName" title="仓库名称" align="center"/>
                                <vxe-table-column field="storageCode" title="单/组件编码" align="center"/>
                                <vxe-table-column field="amountOfStock" title="库存量" align="center"/>
                                <vxe-table-column field="outNum" title="出库量" align="center"
                                                  :edit-render="{name: '$input', props: {type: 'integer',disabled: this.ensureFlag===1||this.quantityDisabled,min:'1',max:this.maxNum}}">
                                </vxe-table-column>
                                <vxe-table-column field="mainUnit" title="单位" align="center"/>
                                <vxe-table-column field="supplierName" title="供应商" align="center"/>
                                <vxe-table-column field="type" title="规格型号" align="center"/>
                                <vxe-table-column field="remarks" title="备注"
                                                  :edit-render="{name: '$input',props: {type: 'text',disabled:this.ensureFlag ===1}}"/>
                                <vxe-table-column title="操作" width="120" align="center"
                                                  v-if="isInserting===false&&ensureFlag===0">-->
                                    <template v-slot="{ row }">
                                        <vxe-button status="primary" v-if="!$refs.xTable.isInsertByRow(row)"
                                                    @click="$refs.xTable.revertData(row)">还原
                                        </vxe-button>
                                    </template>
                                </vxe-table-column>

                            </vxe-table>
                        </el-card>
                    </el-col>
                </el-col>
            </el-row>
        </sub-page-card-box>
        <Order ref="Order" @setOrderResult="setOrderResult(arguments)"/>
        <SelectMaterial ref="SelectMaterial" @setMaterialResult="setMaterialResult(arguments)"/>
        <SelectUserForAll ref="SelectUserForAll" :isSingle="true" @submit="selectReceiverHandler"/>
        <SelectUser ref="SelectUser" @setUserForAll="setUserForAll(arguments)"/>
    </article>
</template>
​
<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import SelectUserForAll from '../../../../platform/common/components/select/SelectUserForAll'
    import ElSelect from "../../../../platform/ace-ui/component/select/select";
    import {getUUID} from "../../../../platform/utils";
    import SelectMaterial from "../../outStorage/components/SelectMaterial";
    import Order from "../../inStorage/components/Order";
    import SelectUser from "../../outStorage/components/SelectUser"

    export default {
        name: 'Menu',
        data() {
            return {
                isSubmit: '', //是否为提交按钮
                instorageDetailIds: [],
                iaceCode:'',
                maxNum: '',
                quantityDisabled: false,
                ensureFlag: '',
                isDisabled: false,
                readonly: '',
                loading: false,
                outStorageId: '',
                roomData: [],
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
                isAloneDelete: '',
                level: '1',
                isInserting: '',
                userInfo: '',
                selectionResult: [],
                tableData: [],
                validRules: {
                    outNum: [
                        {required: true, message: '物料出库数量必须填写'}
                    ],
                },
                sexList: [],
                dataForm: {
                    id: '',
                    outStorageCategory: '',
                    orderNo:'',
                    outStorageNo: '',
                    receiverId: '',
                    receiverName: '',
                    receiveTime: '',
                    receiveDepId: '',
                    receiveDepName: '',
                    updateUserName:'',
                    updateUserId:'',
                    createUserId: '',
                    createUserName: '',
                    createTime: '',
                    remarks: '',
                },
                dataRule: {
                    outStorageCategory: [
                        {required: true, message: ' ', trigger: 'blur'}
                    ],
                    outStorageNo: [
                        {required: true, message: ' ', trigger: 'blur'}
                    ],
                    receiveTime: [
                        {required: true, message: ' ', trigger: 'blur'}
                    ],
                },


            }
        },
        components: {
            ElSelect,
            singleSelectionTree,
            SelectMaterial,
            SelectUserForAll,
            Order,
            SelectUser
        },
        created() {
            this.getDataList();
            this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'));
        },
        methods: {


            editActivedEvent({rowIndex, row}) {
                this.maxNum = row.amountOfStock
            },
            selectOrder(){
                this.$nextTick(()=>{
                    this.$refs.Order.open();
                })
            },
            setOrderResult(arg){
                this.selectionOrder = arg[0];
                this.dataForm.orderNo = this.selectionOrder[0].OrderNo;
            },
            setUserForAll(arg){
               this.selectUser = arg[0];
               console.log("13545453"+this.selectUser);
               this.dataForm.updateUserId = this.selectUser[0].updateUserId;
               this.dataForm.updateUserName = this.selectUser[0].updateUserName;
            },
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
                this.getDataList();
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = [];
                this.dataListSelectionsName = [];
                for (let i = 0; i < val.length; i++) {
                    this.dataListSelectionsId.push(val[i].id);
                    this.dataListSelectionsName.push(val[i].processName)
                }
            },
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/outStorage'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records;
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
            getTodayDate(){
                const projectTime = new Date();
                const year = projectTime.getFullYear();
                const month = projectTime.getMonth()+1;
                const day = projectTime.getDate();
                const hour = projectTime.getHours();
                const minutes = projectTime.getMinutes();
                var CurrentDate = year;
                if(month >= 10){
                    CurrentDate += month
                }else{
                    CurrentDate += '0'+month
                }
                if(day >= 10){
                    CurrentDate += day
                }else{
                    CurrentDate += '0'+day
                }
                return CurrentDate;
            },
            // 新增 / 修改
            addOrUpdateHandle(id, ensureFlag) {
                this.ensureFlag = ensureFlag;
                if (!id) {
                    this.iaceCode = '';
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/outStorage/getOutStorageCode'),
                        method: 'get',
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            if (data.list !== undefined) {
                                this.iaceCode = data.list;
                            } else {
                                this.iaceCode = '';
                            }
                        } else {
                            this.iaceCode = '';
                        }
                    this.isInserting = true;
                    this.isDisabled = false;
                    this.readonly = false;
                    this.dataForm.id = getUUID();
                    this.outStorageId = this.dataForm.id;
                    this.dataForm.outStorageNo =this.getTodayDate()+this.iaceCode;
                    this.dataForm.outStorageCategory = '';
                    this.dataForm.receiverId = '';
                    this.dataForm.receiverName = '';
                    this.dataForm.receiveTime = '';
                    this.dataForm.orderNo='';
                    this.dataForm.updateUserId = '';
                    this.dataForm.updateUserName = '';
                    this.dataForm.createUserId = this.userInfo.user.id;
                    this.dataForm.createUserName = this.userInfo.user.realName;
                    this.dataForm.createTime = this.dateFormat(new Date());
                    this.dataForm.remarks = '';
                    this.$http({
                        url: this.$http.adornUrl(`/interfaces/getManageDepName/${this.dataForm.receiverId}`,'znzz-szf-a'),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.receiveDepId = data.dep.id
                            this.dataForm.receiveDepName = data.dep.name
                        }
                    }).catch(() => {
                    });
                    });
                } else {
                    // 修改
                    this.isInserting = false;
                    this.isDisabled = true;
                    this.readonly = true;
                    this.outStorageId = id;
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/outStorage/' + id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.id = data.instance.id;
                            this.dataForm.outStorageNo = data.instance.outStorageNo;
                            this.dataForm.outStorageCategory = data.instance.outStorageCategory;
                            this.dataForm.receiverId = data.instance.receiverId;
                            this.dataForm.orderNo = data.instance.orderNo;
                            this.dataForm.receiverName = data.instance.receiverName;
                            this.dataForm.receiveTime = data.instance.receiveTime;
                            this.dataForm.receiveDepId = data.instance.receiveDepId;
                            this.dataForm.receiveDepName = data.instance.receiveDepName;
                            this.dataForm.updateUserName = data.instance.updateUserName;
                            this.dataForm.updateUserId = data.instance.updateUserId;
                            this.dataForm.createUserId = data.instance.createUserId;
                            this.dataForm.createUserName = data.instance.createUserName;
                            this.dataForm.createTime = data.instance.createTime;
                            this.dataForm.remarks = data.instance.remarks;
                        }
                    });
                }
                this.getOutStorageDetailList();
                this.level = '2'
            },

            backHandle() {
                this.tableData = [];
                this.level = '1'
            },
            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
                let ids = isAloneDelete ? [id] : this.dataListSelectionsId
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对工序名称为&nbsp ${names.join(', ')} &nbsp的工序进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/inStorage'),
                        method: 'delete',
                        data: this.appHttp.adornParams(ids, false)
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

            //时间格式化函数，此处仅针对yyyy-MM-dd hh:mm:ss 的格式进行格式化
            dateFormat(time) {
                var date = new Date(time);
                var year = date.getFullYear();
                /* 在日期格式中，月份是从0开始的，因此要加0
                 * 使用三元表达式在小于10的前面加0，以达到格式统一  如 09:11:05
                 * */
                var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
                var day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
                var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
                var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
                var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
                // 拼接
                return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds;
            },

            getOutStorageDetailList() {
                this.instorageDetailIds = [];
                this.tableData = []
                this.loading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/outStorage/action/queryOutStorageDetailByOutStorageId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'outStorageId': this.outStorageId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.tableData = data.page
                            let records = data.page
                            if (records.length > 0) {
                                for (let i = 0; i < records.length; i++) {
                                    this.instorageDetailIds.push(records[i].instorageDetailId);
                                }
                            }
                        } else {
                            this.tableData = []
                        }
                    } else {
                        this.tableData = []
                    }
                    this.loading = false
                })
            },

            //选择人员触发事件
            selectReceiver() {
                this.$nextTick(() => {
                    //初始化人员选择弹窗
                    this.$refs.SelectUserForAll.init();
                })
            },
            selectUpdateUser() {
                this.$nextTick(() => {
                    //初始化人员选择弹窗
                    this.$refs.SelectUser.init();
                })
            },

            selectReceiverHandler(arg) {
                if (arg.length > 0) {
                    this.dataForm.receiverId = arg[0].id;
                    this.dataForm.receiverName = arg[0].name;
                    this.$http({
                        url: this.$http.adornUrl(`/interfaces/getManageDepName/${this.dataForm.receiverId}`,'znzz-szf-a'),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.receiveDepId = data.dep.id
                            this.dataForm.receiveDepName = data.dep.name
                        }
                    }).catch(() => {
                    })
                } else {
                    this.dataForm.receiverName = '';
                    this.dataForm.receiverName = '';
                }
            },


            setMaterialResult(arg) {
                this.selectionResult = arg[0];
                for (let i = 0; i < this.selectionResult.length; i++) {
                    let record = {
                        id: getUUID(),
                        batchNo: this.selectionResult[i].batchNo,
                        roomName: this.selectionResult[i].roomName,
                        inventoryId: this.selectionResult[i].inventoryId,
                        code: this.selectionResult[i].code,
                        inventoryName: this.selectionResult[i].inventoryName,
                        storageCode: this.selectionResult[i].storageCode,
                        amountOfStock: this.selectionResult[i].amountOfStock,
                        instorageDetailId: this.selectionResult[i].instorageDetailId,
                        mainUnit: this.selectionResult[i].mainUnit,
                        type: this.selectionResult[i].type,
                        isSelfMade: this.selectionResult[i].isSelfMade,
                        supplierName: this.selectionResult[i].supplierName
                    }
                    if (this.instorageDetailIds.length == 0) {
                        this.$refs.xTable.insert(record);
                        this.instorageDetailIds.push(record.instorageDetailId);
                    } else {
                        let hasFlag = 0;
                        for (let i = 0; i < this.instorageDetailIds.length; i++) {
                            if (record.instorageDetailId == this.instorageDetailIds[i]) {
                                hasFlag = 1;
                            }
                        }
                        if (hasFlag == 0) {
                            this.$refs.xTable.insert(record);
                            this.instorageDetailIds.push(record.instorageDetailId);
                        }
                    }

                }
            },

            del(id) {
                var index = this.instorageDetailIds.findIndex(item => {
                    if (item == id) {
                        return true
                    }
                })
                this.instorageDetailIds.splice(index, 1)
            },

            insertEvent() {
                this.$refs.SelectMaterial.openView()
            },

            removeEvent() {
                const selectRecords = this.$refs.xTable.getCheckboxRecords()
                if (selectRecords.length) {
                    this.$XModal.confirm('您确定要删除选中的数据吗?').then(type => {
                        if (type === 'confirm') {
                            this.$refs.xTable.removeCheckboxRow()
                            for (let i = 0; i < selectRecords.length; i++) {
                                this.del(selectRecords[i].instorageDetailId)
                            }
                        }
                    })
                } else {
                    this.$XModal.message({message: '请至少选择一条数据', status: 'error'})
                }
            },
            revertEvent() {
                this.$XModal.confirm('您确定要还原数据吗?').then(type => {
                    if (type === 'confirm') {
                        this.$refs.xTable.revertData()
                    }
                    this.instorageDetailIds = []
                    if (this.tableData.length > 0) {
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.instorageDetailIds.push(this.tableData.instorageDetailId);
                        }
                    }
                })
            },

            // 通用行合并函数（将相同多列数据合并为一行）
            rowspanMethod({row, $rowIndex, column, data}) {
                let fields = ['code', 'inventoryName']
                let cellValue = row[column.property];
                if (cellValue && fields.includes(column.property)) {
                    let prevRow = data[$rowIndex - 1]
                    let nextRow = data[$rowIndex + 1]
                    if (prevRow && prevRow[column.property] === cellValue) {
                        return {rowspan: 0, colspan: 0}
                    } else {
                        let countRowspan = 1
                        while (nextRow && nextRow[column.property] === cellValue) {
                            nextRow = data[++countRowspan + $rowIndex]
                        }
                        if (countRowspan > 1) {
                            return {rowspan: countRowspan, colspan: 1}
                        }
                    }
                }
            },


            saveEvent(arg) {
                const {insertRecords, removeRecords, updateRecords} = this.$refs.xTable.getRecordset()
                this.$refs['dataForm'].validate(async (valid) => {
                    if (valid) {
                        const errMap = await this.$refs.xTable.fullValidate().catch(errMap => errMap);
                        if (errMap) {
                            this.$message.error("请根据提示信息完善表格内容")
                        } else {
                            this.appHttp({
                                url: this.appHttp.adornAppUrl('/outStorage/action/addOrUpdateOutStorage'),
                                method: 'post',
                                data: this.appHttp.adornData({
                                    'isInserting': this.isInserting,
                                    'id': this.dataForm.id,
                                    'outStorageCategory': this.dataForm.outStorageCategory,
                                    'outStorageNo': this.dataForm.outStorageNo,
                                    'orderNo':this.dataForm.orderNo,
                                    'receiverId': this.dataForm.receiverId,
                                    'receiverName': this.dataForm.receiverName,
                                    'receiveTime': this.dataForm.receiveTime,
                                    'receiveDepId': this.dataForm.receiveDepId,
                                    'receiveDepName': this.dataForm.receiveDepName,
                                    'updateUserName': this.dataForm.updateUserName,
                                    'updateUserId': this.dataForm.updateUserId,
                                    'createUserId': this.dataForm.createUserId,
                                    'createUserName': this.dataForm.createUserName,
                                    'createTime': this.dataForm.createTime,
                                    'remarks': this.dataForm.remarks,
                                    'insertRecords': insertRecords,
                                    'updateRecords': updateRecords,
                                    'removeRecords': removeRecords
                                })
                            }).then(({data}) => {
                                if (data && data.code === 40000) {
                                    if (!arg) {
                                        this.$message.success(data.msg);
                                    }
                                    this.isInserting = false;
                                    this.getOutStorageDetailList()
                                    this.getDataList();
                                } else {
                                    if (!arg) {
                                        this.$message.error(data.msg);
                                    }
                                }
                            });
                        }
                    } else {
                        this.$message.error("请完善飘红输入框信息")
                    }
                })
            },


            submitHandle() {
                this.saveEvent(1)
                if (!this.tableData.length > 0) {
                    this.$message.warning("未添加任何数据，不可提交！");
                    return;
                } else {
                    this.$confirm('p', '提示', {
                        message: `
                            <p style="word-wrap:break-word" align="center">
                           提交后将无法进行修改,您确定要提交吗？
                            </p>
                        `,
                        dangerouslyUseHTMLString: true,
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {

                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/outStorage/nowStorageReduce'),
                            method: 'post',
                            data: this.appHttp.adornParams({
                                'outStorageId': this.outStorageId,
                                'createUserId': this.dataForm.createUserId,
                                'createUserName': this.dataForm.createUserName,
                                'orderNo':this.dataForm.orderNo
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.$message.success("提交成功")
                                this.getDataList()
                                this.level = 1;
                            } else {
                                this.$message.error(data.msg)
                                // this.level = 2;
                            }
                        });
                    }).catch(() => {
                    });
                }
            }
        }
    }
</script>
<style></style>
