<template>
    <el-dialog
            :title="'问题反馈'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="处理意见" prop="processNo">
                <el-input   type="textarea"   :rows="4"
                          v-model="this.dataForm.remarks"   placeholder="处理意见" ></el-input>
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
                dataForm: {
                    id: '',
                    processNo: '',
                    processName: '',
                    processCategory:'',
                    processContent:'',
                    inspectionRequirement:'',
                    processCycle:'',
                    remarks:'',
                },

                dataRule:[

                ]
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
                    this.dataForm.processNo = ''
                    this.dataForm.processName = ''
                    this.dataForm.processCategory = ''
                    this.dataForm.processContent = ''
                    this.dataForm.inspectionRequirement = ''
                    this.dataForm.processCycle=''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/basProcess/' + this.dataForm.id, false),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.processNo = data.instance.processNo
                            this.dataForm.processName = data.instance.processName
                            this.dataForm.processCategory = data.instance.processCategory
                            this.dataForm.processContent = data.instance.processContent
                            this.dataForm.inspectionRequirement = data.instance.inspectionRequirement
                            this.dataForm.processCycle = data.instance.processCycle
                            this.dataForm.remarks = data.instance.remarks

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
                            url: this.appHttp.adornAppUrl('/basProcess'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'processNo': this.dataForm.processNo,
                                'processName': this.dataForm.processName,
                                'processCategory':this.dataForm.processCategory,
                                'processContent':this.dataForm.processContent,
                                'inspectionRequirement':this.dataForm.inspectionRequirement,
                                'processCycle':this.dataForm.processCycle,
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