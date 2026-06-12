<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="存货名称" prop="name" v-if="isSelfmade == '1' || isSelfmade == '-1'">
                <el-input v-model.trim="dataForm.name1" :readonly="true" placeholder="请选择存货"
                          style="width: 91%;">
                    <el-button slot="append" @click="selectInventoryHandler" icon="el-icon-edit"/>
                    </el-input>
                    <el-button @click="inventoryClearHandler">清除</el-button>
            </el-form-item>
<!--            <el-form-item label="材料选择" prop="name" v-if="isSelfmade == '0' || isSelfmade == '-1'">-->
<!--                <el-input v-model.trim="dataForm.name2" :readonly="true" placeholder="请选择材料"-->
<!--                          style="width: 91%;">-->
<!--                    <el-button slot="append" @click="selectMaterialHandler"  icon="el-icon-edit"/>-->
<!--                </el-input>-->
<!--                <el-button @click="materialClearHandler">清除</el-button>-->
<!--            </el-form-item>-->
            <el-form-item label="数量" prop="num" v-if="!isInserting">
                <el-input-number v-model.trim="dataForm.num" controls-position="right" :precision="2" :min="0.01" :max="999999" placeholder="请选择数量">
                </el-input-number>
            </el-form-item>
        </el-form>

        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
        <SelectInventory ref="SelectInventory" @setInventoryResult="setInventoryResult(arguments)"></SelectInventory>
        <SelectMaterial ref="SelectMaterial" @setMaterialResult="setMaterialResult(arguments)"></SelectMaterial>
    </el-dialog>
</template>
​
<script>
    import SelectInventory from './SelectInventory'
    import SelectMaterial from './SelectMaterial'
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
                isSelfmade: '',
                inventoryIds: '',
                materialIds: '',
                parentId: '',
                tecVersionId:'',
                dataForm: {
                    id: '',
                    num: '',
                    name1: '',
                    name2: ''
                },
                dataRule: {
                    // name: [
                    //     {required: true, message: '工序编号不能为空', trigger: 'blur'}
                    // ],
                }
            };
        },
        components:{
            SelectInventory,
            SelectMaterial
        },
        methods: {
            setInventoryResult(arg) {
                this.dataForm.name1 = arg[2]
                this.inventoryIds = arg[0]
            },
            setMaterialResult(arg) {
                this.dataForm.name2 = arg[2]
                this.materialIds = arg[0]
            },
            inventoryClearHandler() {
                this.inventoryIds = '';
                this.dataForm.name1 = ''
            },
            materialClearHandler() {
                this.materialIds = '';
                this.dataForm.name2 = '';
            },
            selectInventoryHandler() {
                this.$refs.SelectInventory.openView(this.isInserting)
            },
            selectMaterialHandler() {
                this.$refs.SelectMaterial.openView(this.isInserting)
            },
            init(id,isSelfmade,name,parentId,tecVersionId,inventoryId,num) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.dataForm.num = num
                this.isSelfmade = isSelfmade
                this.inventoryId = inventoryId
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.name1 = '';
                    this.dataForm.name2 = '';
                    this.parentId = parentId;
                    this.tecVersionId = tecVersionId;
                } else {
                    // 修改
                    this.dataForm.id = id;

                    if (isSelfmade == 1) {
                        this.dataForm.name1 = name
                    }else if (isSelfmade == 0) {
                        this.dataForm.name2 = name
                    }
                }
            },
            // 表单提交
            dataFormSubmit() {
                if ((!this.inventoryIds.length > 0) && (!this.materialIds.length > 0) && this.isInserting == true) {
                    this.$message.warning("请至少选择一个自制件和材料，若不修改请点击取消！");
                    return;
                }
                this.isSubmitDisable = true;
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/bom'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.$http.adornParams({
                                'id': this.dataForm.id || undefined,
                                'parentId': this.parentId || undefined,
                                'tecVersionId': this.tecVersionId || undefined,
                                'inventoryId': this.inventoryIds + this.materialIds || undefined,
                                'num': this.dataForm.num || undefined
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
                        this.inventoryClearHandler()
                        this.materialClearHandler()
                    }
                });
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>