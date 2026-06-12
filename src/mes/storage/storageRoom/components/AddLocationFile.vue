<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="货位编号" prop="locationNo">
                        <el-input v-model="dataForm.locationNo" placeholder="编号"/>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="货位名称" prop="locationName">
                        <el-input v-model="dataForm.locationName" placeholder="名称"/>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="登记人" prop="directorName">
                        <el-input v-model="dataForm.rgeName" placeholder="登记人" style="width: 83%" />
                        <el-button icon="el-icon-user-solid"
                                   @click="selectDirector"/>
                    </el-form-item>
                </el-col>
                <el-col :span="12" >
                    <el-form-item label="登记日期" prop="rgeDate">
                        <el-date-picker v-model="dataForm.rgeDate" placeholder="登记日期" size="small" type="date"  format="yyyy-MM-dd" value-format="yyyy-MM-dd"/>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="所属仓库" prop="stStorageId">
                        <el-select v-model="dataForm.stStorageId" placeholder="仓库名称" style="width: 83%" >
                            <el-option v-for="item in getRoomNameList" :key="item.id" :value="item.id" :label="item.roomName">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="备注" prop="inspectionRequirement">
                        <el-input v-model="dataForm.remarks" placeholder="备注"/>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>

        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
        <SelectStoreKeeperForAll ref="SelectStoreKeeperForAll" :isSingle="true" @submit="selectStorekeeperHandler"></SelectStoreKeeperForAll>
        <SelectDirectorForAll ref="SelectDirectorForAll" :isSingle="true" @submit="selectDirectorHandler"></SelectDirectorForAll>
    </el-dialog>
</template>
​
<script>
    import SelectStoreKeeperForAll from '@/platform/common/components/select/SelectUserForAll'
    import SelectDirectorForAll from '@/platform/common/components/select/SelectUserForAll'
    export default {
        name: "add-or-update",
        data() {
            return {
                getRoomNameList:'',
                importData: [],
                sourceData: [],
                userInfo:'',
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    locationNo: '',
                    locationName: '',
                    rgeName: '',
                    remarks:'',
                    rgeDate: '',
                    stStorageId:'',
                },
                dataRule: {
                    locationNo: [
                        {required: true, message: '货位编号不能为空', trigger: 'blur'}
                    ],
                    locationName: [
                        {required: true, message: '货位名称不能为空', trigger: 'blur'}
                    ],
                    rgeName: [
                        {required: true, message: '请选择登记人', trigger: 'blur'}
                    ]
                }
            }
        },
        components: {
            SelectDirectorForAll,
            SelectStoreKeeperForAll,
        },
        created() {
            this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
        },
        methods: {
            init(id) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                this.appHttp({
                    url:this.appHttp.adornAppUrl('/locationFile/roomShelves'),
                    method:'get',
                }).then(({data})=>
                    {
                        if(data && data.code === 40000){
                           this.getRoomNameList = data.list
                        }else {
                            this.getRoomNameList = []
                        }
                    })
                // 新增
                if (this.isInserting) {
                    this.dataForm.locationNo = '';
                    this.dataForm.locationName = '';
                    this.dataForm.remarks = '';
                    this.dataForm.rgeName = this.userInfo.user.realName;
                    this.dataForm.rgeDate = this.dateFormat(new Date());
                    this.dataForm.stStorageId='';
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/locationFile/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.locationNo = data.instance.locationNo
                            this.dataForm.locationName = data.instance.locationName
                            this.dataForm.remarks=data.instance.remarks
                            this.dataForm.rgeName=data.instance.rgeName
                            this.dataForm.rgeDate=data.instance.rgeDate
                            this.dataForm.stStorageId=data.instance.stStorageId
                        }
                    })
                }
            },

            selectDirectorHandler(arg) {
                if (arg.length > 0) {
                    this.dataForm.directorId = arg[0].id;
                    this.dataForm.directorName = arg[0].name;
                } else {
                    this.dataForm.directorId = ''
                    this.dataForm.directorName = '';
                }
                console.log(arg);
            },

            selectStorekeeperHandler(arg) {
                if (arg.length > 0) {
                    this.dataForm.storekeeperId = arg[0].id
                    this.dataForm.storekeeperName = arg[0].name
                } else {
                    this.dataForm.storekeeperId = ''
                    this.dataForm.storekeeperName = '';
                }
                console.log(arg)
            },

            selectDepHandler(arg) {
                if (arg.length > 0) {
                    this.dataForm.depId = arg[0].id
                    this.dataForm.depName = arg[0].name
                } else {
                    this.dataForm.depId = ''
                    this.dataForm.depName = '';
                }
                console.log(arg)
            },

            dateFormat(time) {
                var date=new Date(time);
                var year=date.getFullYear();
                /* 在日期格式中，月份是从0开始的，因此要加0
                 * 使用三元表达式在小于10的前面加0，以达到格式统一  如 09:11:05
                 * */
                var month= date.getMonth()+1<10 ? "0"+(date.getMonth()+1) : date.getMonth()+1;
                var day=date.getDate()<10 ? "0"+date.getDate() : date.getDate();
                var hours=date.getHours()<10 ? "0"+date.getHours() : date.getHours();
                var minutes=date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
                var seconds=date.getSeconds()<10 ? "0"+date.getSeconds() : date.getSeconds();
                // 拼接
                return year+"-"+month+"-"+day+" "+hours+":"+minutes+":"+seconds;
            },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/locationFile'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'locationNo': this.dataForm.locationNo,
                                'locationName': this.dataForm.locationName,
                                'remarks': this.dataForm.remarks,
                                'rgeName':this.dataForm.rgeName,
                                'rgeDate':this.dataForm.rgeDate,
                                'stStorageId':this.dataForm.stStorageId,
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
                        })
                    }
                });
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>
