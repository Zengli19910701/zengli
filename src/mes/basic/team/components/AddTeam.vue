<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="班组编码" prop="teamNo">
                <el-input v-model="dataForm.teamNo" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="班组名称" prop="teamName">
                <el-input v-model="dataForm.teamName" placeholder="名称"></el-input>
            </el-form-item>
<!--            <el-form-item label="选择阶段" prop="teamName">-->
<!--                <el-select v-model="dataForm.sectionId" placeholder="请选择阶段">-->
<!--                    <el-option v-for="item in sectionList" :key="item.id" :value="item.id"-->
<!--                               :label="item.name"></el-option>-->
<!--                </el-select>-->
<!--            </el-form-item>-->
            <el-form-item label="技能要求" prop="requiredSkill">
                <el-input v-model="dataForm.requiredSkill" placeholder="内容"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark" placeholder="备注"></el-input>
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
                sectionList: [],
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    teamNo: '',
                    teamName: '',
                    sectionId: '',
                    requiredSkill: '',
                    remark: '',
                },
              dataRule: {
                teamNo: [
                  {required: true, message: '班组编号不能为空', trigger: 'blur'}
                ],
                teamName: [
                  {required: true, message: '班组名称不能为空', trigger: 'blur'}
                ],
                sectionId: [
                  {required: true, message: '工段不能为空', trigger: 'blur'}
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
                this.getSectionList();
                // 新增
                if (this.isInserting) {
                    this.dataForm.teamNo = ''
                    this.dataForm.teamName = ''
                    this.dataForm.sectionId = ''
                    this.dataForm.requiredSkills = ''
                    this.dataForm.inspectionRequirement = ''
                    this.dataForm.processCycle = ''
                    this.dataForm.remark = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/team/' + this.dataForm.id, false),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.teamNo = data.instance.teamNo
                            this.dataForm.teamName = data.instance.teamName
                            this.dataForm.sectionId = data.instance.sectionId
                            this.dataForm.requiredSkill = data.instance.requiredSkill
                            this.dataForm.remark = data.instance.remark

                        }
                    })
                }
            },

            //工段列表
            getSectionList() {
                this.sectionList = []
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
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/team'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'teamNo': this.dataForm.teamNo,
                                'teamName': this.dataForm.teamName,
                                'sectionId': this.dataForm.sectionId,
                                'requiredSkill': this.dataForm.requiredSkill,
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