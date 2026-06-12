<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="工段编码" prop="sectionNo">
                <el-input v-model="dataForm.sectionNo" placeholder="工段编码"></el-input>
            </el-form-item>
            <el-form-item label="工段名称" prop="sectionName">
                <el-input v-model="dataForm.sectionName" placeholder="工段名称"></el-input>
            </el-form-item>
            <el-form-item label="选择车间" prop="sectionName">
                <el-select v-model="dataForm.workshopId" placeholder="请选择车间">
                    <el-option v-for="item in workshopList" :key="item.id" :value="item.id"
                               :label="item.workshopNo+' '+item.workshopName"></el-option>
                </el-select>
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
                workshopList: [],
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    sectionNo: '',
                    sectionName: '',
                    sectionId: '',
                    workshopId: '',
                    remark: '',
                },
                dataRule: {
                    sectionNo: [
                        {required: true, message: '工段编码不能为空', trigger: 'blur'}
                    ],
                    sectionName: [
                        {required: true, message: '工段名称不能为空', trigger: 'blur'}
                    ],
                    workshopId: [
                        {required: true, message: '车间不能为空', trigger: 'blur'}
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
                this.getWorkShopList();
                // 新增
                if (this.isInserting) {
                    this.dataForm.sectionNo = ''
                    this.dataForm.sectionName = ''
                    this.dataForm.sectionId = ''
                    this.dataForm.workshopId = ''
                    this.dataForm.remark = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/basSection/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.sectionNo = data.instance.sectionNo
                            this.dataForm.sectionName = data.instance.sectionName
                            this.dataForm.sectionId = data.instance.sectionId
                            this.dataForm.workshopId = data.instance.workshopId;
                            this.dataForm.remark = data.instance.remark
                        }
                    })
                }
            },

            //工段列表
            getWorkShopList() {
                this.workshopList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/workshop/queryWorkshopIdAndName'),
                    method: 'get',
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.workshopList = data.list
                    } else {
                        this.workshopList = []
                    }
                })
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/basSection'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'sectionNo': this.dataForm.sectionNo,
                                'sectionName': this.dataForm.sectionName,
                                'sectionId': this.dataForm.sectionId,
                                'workshopId': this.dataForm.workshopId,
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