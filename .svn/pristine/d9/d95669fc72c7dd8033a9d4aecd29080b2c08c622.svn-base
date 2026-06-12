<template>
    <el-dialog
            :title="isInserting ? '添加油料更换信息':'修改油料更换信息'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="100px">
          <el-form-item label="设备编码" prop="gdzcbh">
                <el-input v-model="dataForm.gdzcbh" placeholder="设备编码" readonly ></el-input>
            </el-form-item>
            <el-form-item label="使用时间" prop="sysj">
                <el-date-picker v-model="dataForm.sysj"  placeholder="使用时间" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
            <el-form-item label="切削液牌号" prop="qxyph">
                <el-input v-model="dataForm.qxyph" placeholder="切削液牌号"></el-input>
            </el-form-item>
            <el-form-item label="切削液用量" prop="qxyyl">
                <el-input v-model="dataForm.qxyyl" placeholder="切削液用量"></el-input>
            </el-form-item>
            <el-form-item label="责任人" prop="zrr">
                <el-input v-model="dataForm.zrr" placeholder="责任人"></el-input>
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
                    sysj: '',
                    qxyph: '',
                    qxyyl: '',
                    zrr: '',
                    bz: ''
                },
                dataRule: {
                    sysj: [
                        {required: true, message: '使用时间不能为空', trigger: 'blur'}
                    ],
                    ylyl: [
                        {required: true, message: '油料用量不能为空', trigger: 'blur'}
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
                    this.dataForm.sysj = ''
                    this.dataForm.qxyph = ''
                    this.dataForm.qxyyl = ''
                    this.dataForm.zrr = ''
                    this.dataForm.bz = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/qxyghlist/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.sysj = data.instance.sysj
                            this.dataForm.qxyph = data.instance.qxyph
                            this.dataForm.qxyyl = data.instance.qxyyl
                            this.dataForm.zrr = data.instance.zrr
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
                            url: this.appHttp.adornAppUrl('/qxyghlist'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'sysj': this.dataForm.sysj,
                                'qxyph': this.dataForm.qxyph,
                                'qxyyl': this.dataForm.qxyyl,
                                'zrr': this.dataForm.zrr,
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
