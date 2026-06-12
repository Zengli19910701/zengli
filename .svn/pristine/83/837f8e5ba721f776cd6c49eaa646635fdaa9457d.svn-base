<template>
    <el-dialog
            :title="isInserting ? '添加二级保养精度信息':'修改二级保养精度信息'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
          <el-form-item label="设备编码" prop="gdzcbh">
                <el-input v-model="dataForm.gdzcbh" placeholder="设备编码" readonly ></el-input>
            </el-form-item>
            <el-form-item label="保养项目" prop="xm">
                <el-input v-model="dataForm.xm" placeholder="保养项目"></el-input>
            </el-form-item>
            <el-form-item label="检查项目" prop="jcxm">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.jcxm" placeholder="检查项目"></el-input>
            </el-form-item>
            <el-form-item label="检查方法" prop="jcff">
                <el-input v-model="dataForm.jcff" placeholder="检查方法"></el-input>
            </el-form-item>
            <el-form-item label="合格标准" prop="hgbz">
                <el-input v-model="dataForm.hgbz" placeholder="合格标准"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="bz">
                <el-input v-model="dataForm.bz" placeholder="备注"></el-input>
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
                workshopList: [],
                dataForm: {
                    id: '',
                    gdzcbh: '',
                    xm: '',
                    jcxm: '',
                    jcff: '',
                    hgbz: '',
                    bz: ''
                },
                dataRule: {
                    xm: [
                        {required: true, message: '保养项目不能为空', trigger: 'blur'}
                    ],
                    jcxm: [
                        {required: true, message: '保养内容不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id, gdzcbh) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.dataForm.gdzcbh = gdzcbh;
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.xm = ''
                    this.dataForm.jcxm = ''
                    this.dataForm.jcff = ''
                    this.dataForm.hgbz = ''
                    this.dataForm.bz = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/twoprecmaintenance/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.xm = data.instance.xm
                            this.dataForm.jcxm = data.instance.jcxm
                            this.dataForm.jcff = data.instance.jcff
                            this.dataForm.hgbz = data.instance.hgbz
                            this.dataForm.bz = data.instance.bz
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
                            url: this.appHttp.adornAppUrl('/twoprecmaintenance'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'xm': this.dataForm.xm,
                                'jcxm': this.dataForm.jcxm,
                                'hgbz': this.dataForm.hgbz,
                                'jcff': this.dataForm.jcff,
                                'bz': this.dataForm.bz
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
