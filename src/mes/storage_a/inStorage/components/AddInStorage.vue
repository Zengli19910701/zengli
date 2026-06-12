<template>
    <el-dialog
            :title="isInserting ? '新增入库单据':'修改入库单据'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="单据编号" prop="inStorageNo">
                <el-input v-model="dataForm.inStorageNo" placeholder="单据编号"></el-input>
            </el-form-item>
            <el-form-item label="经手人" prop="handler">
                <el-input v-model="dataForm.handler" placeholder="经手人"></el-input>
            </el-form-item>
            <el-form-item label="仓库" prop="processCategory">
                <el-input v-model="dataForm.roomId" placeholder="仓库"></el-input>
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
                    inStorageNo: '',
                    handler: '',
                    roomId:'',
                },
                dataRule: {
                    inStorageNo: [
                        {required: true, message: '入库编号不能为空', trigger: 'blur'}
                    ],
                    handler: [
                        {required: true, message: '处理人不能为空', trigger: 'blur'}
                    ],
                    roomId: [
                        {required: true, message: '仓库不能为空', trigger: 'blur'}
                    ],
                }
            }
        },

        methods: {
            init(eventFlag,id) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.inStorageNo = ''
                    this.dataForm.handler = ''
                    this.dataForm.roomId = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/inStorage_a/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.inStorageNo = data.instance.inStorageNo
                            this.dataForm.handler = data.instance.handler
                            // this.dataForm.roomId = data.instance.roomId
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
                                'inStorageNo': this.dataForm.inStorageNo,
                                'handler': this.dataForm.handler,
                                'roomId': this.dataForm.roomId,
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