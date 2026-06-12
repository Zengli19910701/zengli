<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="检验项" prop="checkItemId">
                <el-input v-model.trim="dataForm.checkItemName" :readonly="true" placeholder="请选择检验项"
                          style="width: 91%;">
                    <el-button slot="append" @click="selectCheckItem" icon="el-icon-edit"/>
                </el-input>
                <el-button @click="checkItemClearHandler">清除</el-button>
            </el-form-item>
            <el-form-item label="检验类别" prop="inspectionFlag">
                <el-radio-group v-model="dataForm.inspectionFlag" size="small">
                    <el-radio-button :label="0" style="z-index: 999">专检</el-radio-button>
<!--                    <el-radio-button :label="1" style="z-index: 999">互检</el-radio-button>-->
                    <el-radio-button :label="1" style="z-index: 999">自检</el-radio-button>
<!--                    <el-radio-button :label="3" style="z-index: 999">军检</el-radio-button>-->
                </el-radio-group>
            </el-form-item>
            <el-form-item label="检验工具" prop="tools">
                <el-input v-model="dataForm.tools" placeholder="检验工具"></el-input>
            </el-form-item>
            <el-form-item label="检验标准" prop="standardContent">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
                          v-model="dataForm.standardContent" placeholder="检验标准"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark"
                          placeholder="备注"></el-input>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
        <select-check-item ref="selectCheckItem"  @setCheckItemResult="setCheckItemResult(arguments)"></select-check-item>
    </el-dialog>
</template>
​
<script>
    import selectCheckItem from './SelectCheckItem';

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
                    checkItemId: '',
                    checkItemName: '',
                    tools: '',
                    standardContent: '',
                    inspectionFlag: 1,
                    remark: '',
                },
                dataRule: {
                    checkItemId: [
                        {required: true, message: '检验项不能为空', trigger: 'blur'}
                    ],
                    tools: [
                        {required: true, message: '检验工具不能为空', trigger: 'blur'}
                    ],
                    standardContent: [
                        {required: true, message: '检验标准不能为空', trigger: 'blur'}
                    ],
                    inspectionFlag: [
                        {required: true, message: '检验类别不能为空', trigger: 'blur'}
                    ],
                }
            }
        },

        components: {
            selectCheckItem
        },

        methods: {
            init(id,firstDataId) {
                this.firstDataId = firstDataId;
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.checkItemId = ''
                    this.dataForm.checkItemName = ''
                    this.dataForm.tools = ''
                    this.dataForm.standardContent = ''
                    this.dataForm.inspectionFlag = '1'
                    this.dataForm.hideFlag = ''
                    this.dataForm.remark = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/inspectionStandard/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.checkItemId = data.instance.checkItemId
                            this.dataForm.tools = data.instance.tools
                            this.dataForm.standardContent = data.instance.standardContent
                            this.dataForm.inspectionFlag = data.instance.inspectionFlag;
                            this.dataForm.remark = data.instance.remark

                            this.appHttp({
                                url: this.appHttp.adornAppUrl('/checkItem/' + this.dataForm.checkItemId),
                                methods: 'get'
                            }).then(({data}) => {
                                if (data && data.code === 40000) {
                                    this.dataForm.checkItemName = data.instance.checkItemName
                                }
                            })

                        }
                    })
                }
            },

            selectCheckItem() {
                this.$refs.selectCheckItem.openView(this.firstDataId);
            },

            checkItemClearHandler() {
                this.dataForm.checkItemId = '';
                this.dataForm.checkItemName = '';
            },

            setCheckItemResult(arg) {
                console.log(arg)
                this.dataForm.checkItemId = arg[0].checkItemId;
                this.dataForm.checkItemName = arg[0].checkItemName;
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/inspectionStandard'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'checkItemId': this.dataForm.checkItemId,
                                'tools': this.dataForm.tools,
                                'standardContent': this.dataForm.standardContent,
                                'inspectionFlag': this.dataForm.inspectionFlag,
                                'remark': this.dataForm.remark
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