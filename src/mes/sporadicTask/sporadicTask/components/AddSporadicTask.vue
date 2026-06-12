<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item v-if="isInserting===false" label="工序编号" prop="processNo">
                <el-input v-model="dataForm.processNo" placeholder="编号" readonly disabled="true"></el-input>
            </el-form-item>
            <el-form-item label="选择阶段" prop="sectionId">
                <el-select v-model="dataForm.sectionId" placeholder="请选择阶段">
                    <el-option v-for="item in sectionList" :key="item.id" :value="item.id"
                               :label="item.name"></el-option>
                </el-select>            </el-form-item>
            <el-form-item label="工序名称" prop="processName">
                <el-input v-model="dataForm.processName" placeholder="名称"></el-input>
            </el-form-item>
            <el-form-item label="工序类别" prop="processCategory">
                <el-input v-model="dataForm.processCategory" placeholder="类别"></el-input>
            </el-form-item>
            <el-form-item label="工序内容" prop="processContent">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.processContent" placeholder="内容"></el-input>
            </el-form-item>
            <el-form-item label="检验标准" prop="inspectionRequirement">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.inspectionRequirement" placeholder="检验标准"></el-input>
            </el-form-item>
            <el-form-item label="周期" prop="inspectionRequirement">
                <el-input-number v-model="dataForm.processCycle" :min="1" placeholder="周期"></el-input-number>
            </el-form-item>
            <el-form-item label="备注" prop="inspectionRequirement">
                <el-input v-model="dataForm.remark" placeholder="备注"></el-input>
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
                sectionList: '',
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
                    remark:'',

                    sectionId: ''
                },
                dataRule: {
                    sectionId: [
                        {required: true, message: '阶段不能为空', trigger: 'blur'}
                    ],
                    processName: [
                        {required: true, message: '工序名称不能为空', trigger: 'blur'}
                    ],
                    processCategory: [
                        {required: true, message: '类别不能为空', trigger: 'blur'}
                    ],
                    processContent: [
                        {required: true, message: '工序内容不能为空', trigger: 'blur'}
                    ],
                    inspectionRequirement: [
                        {required: true, message: '校验要求不能为空', trigger: 'blur'}
                    ],
                    processCycle: [
                        {required: true, message: '周期不能为空', trigger: 'blur'}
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

                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basSection/querySectionIdAndName'),
                    method: 'get',
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.sectionList = data.list
                    } else {
                        this.sectionList = []
                    }
                })

                // 新增
                if (this.isInserting) {
                    this.dataForm.processNo = ''
                    this.dataForm.processName = ''
                    this.dataForm.processCategory = ''
                    this.dataForm.processContent = ''
                    this.dataForm.inspectionRequirement = ''
                    this.dataForm.processCycle=''
                    this.dataForm.remark = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/basProcess/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.processNo = data.instance.processNo
                            this.dataForm.processName = data.instance.processName
                            this.dataForm.processCategory = data.instance.processCategory
                            this.dataForm.processContent = data.instance.processContent
                            this.dataForm.inspectionRequirement = data.instance.inspectionRequirement
                            this.dataForm.processCycle = data.instance.processCycle
                            this.dataForm.remark = data.instance.remark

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

                                'sectionId': this.dataForm.sectionId,


                                'processNo': this.dataForm.processNo,
                                'processName': this.dataForm.processName,
                                'processCategory':this.dataForm.processCategory,
                                'processContent':this.dataForm.processContent,
                                'inspectionRequirement':this.dataForm.inspectionRequirement,
                                'processCycle':this.dataForm.processCycle,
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