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
                <el-select v-model="dataForm.id" placeholder="请选择版本">
                    <el-option v-for="item in dataList" :key="item.id" :value="item.id"
                               :label="item.versionNo"/>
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
            init(id) {
                this.dataForm.id = ''
                this.inventoryId = id;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/tecVersion/getOldVersionByInventoryId/'+this.inventoryId),
                    method: 'get',
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataList = data.list
                        if (this.dataList.length > 0) {
                            this.visible = true;
                        } else {
                            this.$alert('当前产品下无历史工艺信息，请点击 "新版本" 编辑！', '', {
                                confirmButtonText: '确定',
                                callback: action => {
                                    // this.$message({
                                    //     type: 'info',
                                    //     message: `action: ${ action }`
                                    // });
                                }
                            });

                        }
                    } else {
                        this.dataList = []
                    }
                })
            },


            // 表单提交
            handleOk() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.visible = false;
                        // this.$router.createDynamicRoute({
                        //     //路由名称
                        //     name: '历史工艺',
                        //     //路由地址
                        //     path: '1111',
                        //     //引用组件地址
                        //     url: 'platform/common/components/processShell@v2.2.1/index.vue',
                        //     //标签页 title
                        //     title: '历史工艺',
                        // }, {flowCode: 'technologyEditApplication',formId:this.dataForm.id})
                        this.$router.openTaskWindow({ flowCode: 'technologyEditApplication',formId:this.dataForm.id })

                    }
                });
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>
