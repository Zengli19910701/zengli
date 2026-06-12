<template>
    <el-dialog
            :title="'历史版本'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="500px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="handleOk()" label-width="80px">
            <el-form-item label="选择版本" prop="id">
                <el-select v-model="dataForm.id" placeholder="请选择版本" @change="this.selectChange()">
                    <el-option v-for="item in dataList" :key="item.id" :value="item.id"
                               :label="item.versionNo"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="handleOk()" :disabled="isSubmitDisable">确定</el-button>
      </span>
    </el-dialog>
</template>
​
<script>
    export default {
        data() {
            return {
                erpOrderId: '',
                dataList: [],
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    versionNo: '',
                },
                dataRule: {
                    id: [
                        {required: true, message: '所选版本不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id,inventoryId) {
                this.erpOrderId = id
                this.inventoryId = inventoryId;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/tecVersion/getApplyVersionByInventoryId/'+this.inventoryId),
                    method: 'get',
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataList = data.list
                        if (this.dataList.length == 0) {
                            this.$alert('当前产品下午工艺信息，请先编辑工艺，再进行绑定！', '', {
                                confirmButtonText: '确定',
                                // callback: action => {
                                //     this.$message({
                                //         type: 'info',
                                //         message: `action: ${ action }`
                                //     });
                                // }
                            });
                        } else {
                            this.visible = true;
                        }
                    } else {
                        this.dataList = []
                        this.$message.error(data.message)
                    }
                })

            },


            selectChange() {
                alert("111")
            },

            // 表单提交
            handleOk() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        // this.visible = false;
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/erpOrder'),
                            method: 'put',
                            data: this.appHttp.adornParams({
                                'id': this.erpOrderId,
                                'inventoryId':this.inventoryId,
                                'tecVersionId': this.dataForm.id,
                                'state': 5,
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