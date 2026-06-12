<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="维修来源" prop="source">
                <el-select v-model="dataForm.source" placeholder="请选择维修来源">
                    <el-option
                            v-for="item in options"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="设备编号" prop="deviceId">
                <el-input v-model="dataForm.deviceId" placeholder="设备编号"></el-input>
            </el-form-item>
            <el-form-item label="维修人" prop="repairUserName">
                <el-input v-model="dataForm.repairUserName" placeholder="维修人"></el-input>
            </el-form-item>
            <el-form-item label="维修时间" prop="repairTime">
                <el-date-picker
                        v-model="dataForm.repairTime"
                        type="datetime"
                        placeholder="选择维修时间"
                        align="right">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="维修类别" prop="repairType">
                <el-select v-model="dataForm.repairType" placeholder="请选择维修类别">
                    <el-option
                            v-for="item in options1"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="维修结果" prop="repairType">
                <el-select v-model="dataForm.result" placeholder="请选择维修结果">
                    <el-option
                            v-for="item in options2"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="维修详情" prop="repairType">
                <el-input v-model="dataForm.details" type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          placeholder="维修详情"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="repairType">
                <el-input v-model="dataForm.remarks" placeholder="维修详情"></el-input>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
    </el-dialog>
</template>
​
<script>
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

                options: [{
                    value: '巡检记录',
                    label: '巡检记录'
                }, {
                    value: '其它',
                    label: '其它'
                }],

                options1: [{
                    value: '内部维修',
                    label: '内部维修'
                }, {
                    value: '外部维修',
                    label: '外部维修'
                }],

                options2: [{
                    value: '成功',
                    label: '成功'
                }, {
                    value: '失败',
                    label: '失败'
                }, {
                    value: '报废',
                    label: '报废'
                }],
                dataForm: {
                    id: '',
                    source: '',
                    deviceId: '',
                    repairUserName: '',
                    repairTime: '',
                    repairType: '',
                    result: '',
                    details: '',
                },
                dataRule: {
                    source: [
                        {required: true, message: '维修来源不能为空', trigger: 'blur'}
                    ],
                    deviceId: [
                        {required: true, message: '', trigger: 'blur'}
                    ],
                    repairUserName: [
                        {required: true, message: '', trigger: 'blur'}
                    ],
                    repairTime: [
                        {required: true, message: '', trigger: 'blur'}
                    ],
                    repairType: [
                        {required: true, message: '', trigger: 'blur'}
                    ],
                    result: [
                        {required: true, message: '', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.source = ''
                    this.dataForm.deviceId = ''
                    this.dataForm.repairUserName = ''
                    this.dataForm.repairTime = ''
                    this.dataForm.repairType = ''
                    this.dataForm.result = ''
                    this.dataForm.details = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/repair/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.source = data.instance.source
                            this.dataForm.deviceId = data.instance.deviceId
                            this.dataForm.repairUserName = data.instance.repairUserName
                            this.dataForm.repairTime = data.instance.repairTime
                            this.dataForm.repairType = data.instance.repairType
                            this.dataForm.result = data.instance.result
                            this.dataForm.details = data.instance.details

                        }
                    })
                }
            },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/repair'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'source': this.dataForm.source,
                                'deviceId': this.dataForm.deviceId,
                                'repairUserName': this.dataForm.repairUserName,
                                'repairTime': this.dataForm.repairTime,
                                'repairType': this.dataForm.repairType,
                                'result': this.dataForm.result,
                                'details': this.dataForm.details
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