<!--<template>-->
<!--    <el-dialog-->
<!--            :title="isInserting ? '新增':'修改'"-->
<!--            :close-on-click-modal="false"-->
<!--            :visible.sync="visible"-->
<!--            width="900px"-->
<!--            append-to-body>-->
<!--        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"-->
<!--                 @keyup.enter.native="dataFormSubmit()" label-width="80px">-->
<!--            <el-row>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="仓库编号" prop="roomNo">-->
<!--                        <el-input v-model="dataForm.roomNo" placeholder="编号"></el-input>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="仓库名称" prop="roomName">-->
<!--                        <el-input v-model="dataForm.roomName" placeholder="名称"></el-input>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="仓库等级" prop="roomRating">-->
<!--&lt;!&ndash;                        <el-input v-model="dataForm.roomRating" placeholder="等级"></el-input>&ndash;&gt;-->
<!--                        <el-select v-model="dataForm.roomRating" placeholder="等级">-->
<!--                            <el-option label="1" :value="1">1</el-option>-->
<!--                            <el-option label="2" :value="2">2</el-option>-->
<!--                            <el-option label="3" :value="3">3</el-option>-->
<!--                        </el-select>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="所属部门" prop="depName">-->
<!--                        <el-input v-model="dataForm.depName" placeholder="部门" style="width: 83%" readonly></el-input>-->
<!--                        <el-button icon="fa fa-window-restore"-->
<!--                                   @click="selectDep"></el-button>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="负责人" prop="directorName">-->
<!--                        <el-input v-model="dataForm.directorName" placeholder="负责人" style="width: 83%" readonly></el-input>-->
<!--                        <el-button icon="el-icon-user-solid"-->
<!--                                   @click="selectDirector"></el-button>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="库管员" prop="depName">-->
<!--                        <el-input v-model="dataForm.storekeeperName" placeholder="库管员" style="width: 83%" readonly></el-input>-->
<!--                        <el-button icon="el-icon-user-solid"-->
<!--                                   @click="selectStorekeeper"></el-button>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="联系电话" prop="phone">-->
<!--                        <el-input v-model="dataForm.phone" placeholder="电话"></el-input>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="12">-->
<!--                    <el-form-item label="货架管理" prop="isShelves">-->
<!--                        <el-radio-group v-model="dataForm.isShelves">-->
<!--                            <el-radio-button label="1">是</el-radio-button>-->
<!--                            <el-radio-button label="0">否</el-radio-button>-->
<!--                        </el-radio-group>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="24">-->
<!--                    <el-form-item label="仓库地址" prop="address">-->
<!--                        <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"-->
<!--                                  v-model="dataForm.address" placeholder="地址"></el-input>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="24">-->
<!--                    <el-form-item label="仓库描述" prop="attribute">-->
<!--                        <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"-->
<!--                                  v-model="dataForm.attribute" placeholder="描述"></el-input>-->
<!--                    </el-form-item>-->
<!--                </el-col>-->
<!--                <el-col :span="24">-->
<!--            <el-form-item label="备注" prop="inspectionRequirement">-->
<!--                <el-input v-model="dataForm.remarks" placeholder="备注"></el-input>-->
<!--            </el-form-item>-->
<!--                </el-col>-->
<!--            </el-row>-->
<!--        </el-form>-->

<!--        <span slot="footer" class="dialog-footer">-->
<!--        <el-button @click="visible = false">取消</el-button>-->
<!--        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>-->
<!--      </span>-->
<!--        <SelectStoreKeeperForAll ref="SelectStoreKeeperForAll" :isSingle="true" @submit="selectStorekeeperHandler"></SelectStoreKeeperForAll>-->
<!--        <SelectDirectorForAll ref="SelectDirectorForAll" :isSingle="true" @submit="selectDirectorHandler"></SelectDirectorForAll>-->
<!--        <SelectDepartment ref="SelectDepartment" :isSingle="true" :title="'选择部门'" @submit="selectDepHandler"></SelectDepartment>-->
<!--    </el-dialog>-->
<!--</template>-->
<!--​-->
<!--<script>-->
<!--    import SelectStoreKeeperForAll from '../modol/SelectUserForAll'-->
<!--    import SelectDirectorForAll from '../modol/SelectUserForAll'-->
<!--    import SelectDepartment from '../modol/SelectDepartment'-->
<!--    export default {-->
<!--        name: "add-or-update",-->
<!--        data() {-->
<!--            return {-->
<!--                importData: [],-->
<!--                sourceData: [],-->

<!--                //表单重复提交-->
<!--                isSubmitDisable: false,-->
<!--                isInserting: true,-->
<!--                visible: false,-->
<!--                //message实例容器  用于关闭上一个message-->
<!--                messageBox: null,-->
<!--                dataForm: {-->
<!--                    id: '',-->
<!--                    roomNo: '',-->
<!--                    roomName: '',-->
<!--                    roomRating: '',-->
<!--                    depId: '',-->
<!--                    directorId: '',-->
<!--                    storekeeperId: '',-->
<!--                    phone: '',-->
<!--                    isShelves: '',-->
<!--                    address: '',-->
<!--                    attribute: '',-->
<!--                    remarks:'',-->
<!--                    depName: '',-->
<!--                    directorName: '',-->
<!--                    storekeeperName: '',-->
<!--                },-->
<!--                dataRule: {-->
<!--                    roomNo: [-->
<!--                        {required: true, message: '仓库编号不能为空', trigger: 'blur'}-->
<!--                    ],-->
<!--                    roomName: [-->
<!--                        {required: true, message: '仓库名称不能为空', trigger: 'blur'}-->
<!--                    ],-->
<!--                    roomRating: [-->
<!--                        {required: true, message: '请选择仓库等级', trigger: 'blur'}-->
<!--                    ],-->
<!--                    depName: [-->
<!--                        {required: true, message: '请选择所属部门', trigger: 'blur'}-->
<!--                    ],-->
<!--                    directorName: [-->
<!--                        {required: true, message: '请选择仓库负责人', trigger: 'blur'}-->
<!--                    ],-->
<!--                    storeKeeperName: [-->
<!--                        {required: true, message: '请选择库管员', trigger: 'blur'}-->
<!--                    ],-->
<!--                    phone: [-->
<!--                        {required: true, message: '请输入联系电话', trigger: 'blur'}-->
<!--                    ],-->
<!--                    isShelves: [-->
<!--                        {required: true, message: '请选择管理方式', trigger: 'blur'}-->
<!--                    ],-->
<!--                    address: [-->
<!--                        {required: true, message: '请输入仓库地址', trigger: 'blur'}-->
<!--                    ],-->
<!--                }-->
<!--            }-->
<!--        },-->
<!--        components: {-->
<!--            SelectDirectorForAll,-->
<!--            SelectStoreKeeperForAll,-->
<!--            SelectDepartment-->
<!--        },-->
<!--        methods: {-->
<!--            init(id) {-->
<!--                if (this.$refs['dataForm'] !== undefined) {-->
<!--                    this.$refs['dataForm'].resetFields()-->
<!--                }-->
<!--                this.isInserting = id === '' || id === undefined-->
<!--                this.dataForm.id = id-->
<!--                this.visible = true-->
<!--                // 新增-->
<!--                if (this.isInserting) {-->
<!--                    this.dataForm.roomNo = ''-->
<!--                    this.dataForm.roomName = ''-->
<!--                    this.dataForm.roomRating = ''-->
<!--                    this.dataForm.directorId = ''-->
<!--                    this.dataForm.depId = ''-->
<!--                    this.dataForm.storekeeperId=''-->
<!--                    this.dataForm.phone=''-->
<!--                    this.dataForm.isShelves=''-->
<!--                    this.dataForm.address=''-->
<!--                    this.dataForm.attribute=''-->
<!--                    this.dataForm.remarks = ''-->
<!--                    this.dataForm.directorName = ''-->
<!--                    this.dataForm.depName = ''-->
<!--                    this.dataForm.storekeeperName=''-->
<!--                } else {-->
<!--                    // 修改-->
<!--                    this.appHttp({-->
<!--                        url: this.appHttp.adornAppUrl('/storageRoom/' + this.dataForm.id),-->
<!--                        methods: 'get'-->
<!--                    }).then(({data}) => {-->
<!--                        if (data && data.code === 40000) {-->
<!--                            this.dataForm.roomNo = data.instance.roomNo-->
<!--                            this.dataForm.roomName = data.instance.roomName-->
<!--                            this.dataForm.roomRating = data.instance.roomRating-->
<!--                            this.dataForm.depId = data.instance.depId-->
<!--                            this.dataForm.directorId = data.instance.directorId-->
<!--                            this.dataForm.storekeeperId = data.instance.storekeeperId-->
<!--                            this.dataForm.phone = data.instance.phone-->
<!--                            this.dataForm.isShelves = data.instance.isShelves-->
<!--                            this.dataForm.address = data.instance.address-->
<!--                            this.dataForm.attribute = data.instance.attribute-->
<!--                            this.dataForm.remarks = data.instance.remarks-->
<!--                            this.dataForm.depName = data.instance.depName-->
<!--                            this.dataForm.directorName = data.instance.directorName-->
<!--                            this.dataForm.storekeeperName = data.instance.storekeeperName-->
<!--                        }-->
<!--                    })-->
<!--                }-->
<!--            },-->

<!--            //选择人员触发事件-->
<!--            selectDirector() {-->
<!--                this.$nextTick(() => {-->
<!--                    //初始化人员选择弹窗-->
<!--                    this.$refs.SelectDirectorForAll.init()-->
<!--                })-->
<!--            },-->

<!--            //选择人员触发事件-->
<!--            selectStorekeeper() {-->
<!--                this.$nextTick(() => {-->
<!--                    //初始化人员选择弹窗-->
<!--                    this.$refs.SelectStoreKeeperForAll.init()-->
<!--                })-->
<!--            },-->

<!--            //选择部门触发事件-->
<!--            selectDep() {-->
<!--                this.$nextTick(() => {-->
<!--                    //初始化人员选择弹窗-->
<!--                    this.$refs.SelectDepartment.init()-->
<!--                })-->
<!--            },-->



<!--            selectDirectorHandler(arg) {-->
<!--                if (arg.length > 0) {-->
<!--                    this.dataForm.directorId = arg[0].id;-->
<!--                    this.dataForm.directorName = arg[0].name;-->
<!--                } else {-->
<!--                    this.dataForm.directorId = ''-->
<!--                    this.dataForm.directorName = '';-->
<!--                }-->
<!--                console.log(arg);-->
<!--            },-->

<!--            selectStorekeeperHandler(arg) {-->
<!--                if (arg.length > 0) {-->
<!--                    this.dataForm.storekeeperId = arg[0].id-->
<!--                    this.dataForm.storekeeperName = arg[0].name-->
<!--                } else {-->
<!--                    this.dataForm.storekeeperId = ''-->
<!--                    this.dataForm.storekeeperName = '';-->
<!--                }-->
<!--                console.log(arg)-->
<!--            },-->

<!--            selectDepHandler(arg) {-->
<!--                if (arg.length > 0) {-->
<!--                    this.dataForm.depId = arg[0].id-->
<!--                    this.dataForm.depName = arg[0].name-->
<!--                } else {-->
<!--                    this.dataForm.depId = ''-->
<!--                    this.dataForm.depName = '';-->
<!--                }-->
<!--                console.log(arg)-->
<!--            },-->

<!--            // 表单提交-->
<!--            dataFormSubmit() {-->
<!--                this.isSubmitDisable = true-->
<!--                this.$refs['dataForm'].validate((valid) => {-->
<!--                    if (valid) {-->
<!--                        this.appHttp({-->
<!--                            url: this.appHttp.adornAppUrl('/storageRoom'),-->
<!--                            method: this.isInserting ? 'post' : 'put',-->
<!--                            data: this.appHttp.adornParams({-->
<!--                                'id': this.dataForm.id || undefined,-->
<!--                                'roomNo': this.dataForm.roomNo,-->
<!--                                'roomName': this.dataForm.roomName,-->
<!--                                'roomRating':this.dataForm.roomRating,-->
<!--                                'depId':this.dataForm.depId,-->
<!--                                'directorId':this.dataForm.directorId,-->
<!--                                'storekeeperId':this.dataForm.storekeeperId,-->
<!--                                'phone':this.dataForm.phone,-->
<!--                                'isShelves':this.dataForm.isShelves,-->
<!--                                'address':this.dataForm.address,-->
<!--                                'attribute':this.dataForm.attribute,-->
<!--                                'remarks': this.dataForm.remarks,-->
<!--                                'depName':this.dataForm.depName,-->
<!--                                'directorName':this.dataForm.directorName,-->
<!--                                'storekeeperName':this.dataForm.storekeeperName,-->
<!--                    })-->
<!--                    }).then(({data}) => {-->
<!--                            if (data && data.code === 40000) {-->
<!--                                this.messageBox && this.messageBox.close();-->
<!--                                this.messageBox = this.$message({-->
<!--                                    message: data.msg,-->
<!--                                    type: 'success',-->
<!--                                    duration: 1500-->
<!--                                });-->
<!--                                this.visible = false;-->
<!--                                this.$emit('refreshDataList')-->
<!--                            } else {-->
<!--                                this.messageBox && this.messageBox.close();-->
<!--                                this.messageBox = this.$message.error(data.msg)-->
<!--                            }-->
<!--                        })-->
<!--                    }-->
<!--                });-->
<!--                setTimeout(() => {-->
<!--                    this.isSubmitDisable = false-->
<!--                }, 500)-->
<!--            }-->
<!--        }-->
<!--    }-->
<!--</script>-->