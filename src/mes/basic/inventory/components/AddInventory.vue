<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="存货属性" prop="isSelfMade">
                <el-radio-group v-model="dataForm.isSelfMade" :disabled="!isInserting" size="small">
                    <el-radio-button :label="1">自制件</el-radio-button>
                    <el-radio-button :label="-1">外包</el-radio-button>
                    <el-radio-button :label="0">材料(采购)</el-radio-button>
                </el-radio-group>
            </el-form-item>
            <el-form-item label="存货编号" prop="code">
                <el-input v-model="dataForm.code" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="存货名称" prop="inventoryName">
                <el-input v-model="dataForm.inventoryName" placeholder="名称"></el-input>
            </el-form-item>
            <el-form-item label="单位" prop="mainUnit">
                <el-input v-model="dataForm.mainUnit" placeholder="单位"></el-input>
            </el-form-item>
            <el-form-item label="规格型号" prop="type">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.type" placeholder="规格型号"></el-input>
            </el-form-item>
            <el-form-item label="供应商" prop="supplierName">
                <el-input v-model="dataForm.supplierName" placeholder="供应商"></el-input>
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
                    code: '',
                    inventoryName: '',
                    mainUnit: '',
                    type: '',
                    supplierName: '',
                    inspectionRequirement: '',
                    processCycle: '',
                    isSelfMade: '',
                    categoryId: ''
                },
                dataRule: {
                    code: [
                        {required: true, message: '编号不能为空', trigger: 'blur'}
                    ],
                    inventoryName: [
                        {required: true, message: '名称不能为空', trigger: 'blur'}
                    ],
                    mainUnit: [
                        {required: true, message: '单位不能为空', trigger: 'blur'}
                    ],
                    type: [
                        {required: true, message: '规格型号不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id, categoryId) {
                console.log(id)
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.code = ''
                    this.dataForm.inventoryName = ''
                    this.dataForm.mainUnit = ''
                    this.dataForm.type = ''
                    this.dataForm.supplierName = ''
                    this.dataForm.isSelfMade = 1;
                    this.dataForm.categoryId = categoryId;
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/basInventory/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.code = data.instance.code
                            this.dataForm.inventoryName = data.instance.inventoryName
                            this.dataForm.mainUnit = data.instance.mainUnit
                            this.dataForm.supplierName = data.instance.supplierName
                            this.dataForm.type = data.instance.type
                            this.dataForm.categoryId = categoryId;
                            this.dataForm.isSelfMade = data.instance.isSelfMade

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
                            url: this.appHttp.adornAppUrl('/basInventory'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornData({
                                'id': this.dataForm.id || undefined,
                                'code': this.dataForm.code,
                                'inventoryName': this.dataForm.inventoryName,
                                'mainUnit': this.dataForm.mainUnit,
                                'type': this.dataForm.type,
                                'supplierName': this.dataForm.supplierName,
                                'categoryId': this.dataForm.categoryId,
                                'isSelfMade': this.dataForm.isSelfMade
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