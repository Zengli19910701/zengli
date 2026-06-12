<template>
    <el-dialog
            :title="isInserting ? '添加设备':'修改设备信息'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
          <el-form-item label="设备名称" prop="deviceName">
                <el-input v-model="dataForm.deviceName" placeholder="设备名称" readonly disabled></el-input>
            </el-form-item>
            <el-form-item label="设备编号" prop="deviceNo">
                <el-input v-model="dataForm.deviceNo" placeholder="设备编号"></el-input>
            </el-form-item>
<!--            <el-form-item label="车间" prop="location">-->
<!--                <el-select v-model="dataForm.workshopId" placeholder="请选择车间">-->
<!--                    <el-option v-for="item in workshopList" :key="item.id" :value="item.id"-->
<!--                               :label="item.workshopNoName"></el-option>-->
<!--                </el-select>-->
<!--            </el-form-item>-->
            <el-form-item label="设备工能" prop="deviceFunction">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.deviceFunction" placeholder="设备工能"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="inspectionRequirement">
                <el-input v-model="dataForm.remarks" placeholder="备注"></el-input>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
        <div>
            111
            <aaa ref="TFile"></aaa>
            222
            </div>
    </el-dialog>
</template>
​
<script>
import aaa from '@/mes/technology/technologyFile/view/TFile'
    export default {
        name: "add-or-update",
        data() {
            return {
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                workshopList: [],
                dataForm: {
                    id: '',
                    typeId: '',
                    deviceNo: '',
                    deviceName: '',
                    deviceFunction: '',
                    workshopId: '',
                    state: '',
                    remarks: ''
                },
                dataRule: {
                    deviceNo: [
                        {required: true, message: '设备编号不能为空', trigger: 'blur'}
                    ],
                    deviceName: [
                        {required: true, message: '设备名称不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id, typeId, deviceName) {
                // this.getWorkshopNoAndName()
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.dataForm.deviceName = deviceName;
                this.dataForm.typeId = typeId;
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.deviceNo = ''
                    this.dataForm.deviceFunction = ''
                    this.dataForm.workshopId = ''
                    this.dataForm.state = ''
                    this.dataForm.remarks = ''

                    // 基于
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/device/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.deviceNo = data.instance.deviceNo
                            this.dataForm.deviceName = data.instance.deviceName
                            this.dataForm.deviceFunction = data.instance.deviceFunction
                            this.dataForm.location = data.instance.location
                            this.dataForm.state = data.instance.state
                          this.dataForm.workshopId = data.instance.workshopId
                            this.dataForm.remarks = data.instance.remarks

                        }
                    })
                }
            },


            // getWorkshopNoAndName() {
            //     this.workshopList = []
            //     this.appHttp({
            //         url: this.appHttp.adornAppUrl('/workshop/queryWorkshopIdAndName'),
            //         method: 'get',
            //     }).then(({data}) => {
            //         if (data && data.code === 40000) {
            //             this.workshopList = data.list
            //         } else {
            //             this.workshopList = []
            //         }
            //     })
            // },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/device'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'deviceNo': this.dataForm.deviceNo,
                                'deviceName': this.dataForm.deviceName,
                                'deviceFunction': this.dataForm.deviceFunction,
                                'typeId': this.dataForm.typeId,
                                'state': this.dataForm.state,
                                'workshopId': this.dataForm.workshopId,
                                'remarks': this.dataForm.remarks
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
