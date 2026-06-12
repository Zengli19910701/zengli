<template>
    <el-dialog
            :title="isInserting ? '添加油料更换信息':'修改油料更换信息'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
          <el-form-item label="设备编码" prop="gdzcbh">
                <el-input v-model="dataForm.gdzcbh" placeholder="设备编码" readonly ></el-input>
            </el-form-item>
            <el-form-item label="使用时间" prop="sysj">
                <el-date-picker v-model="dataForm.sysj"  placeholder="使用时间" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
            <el-form-item label="油料牌号" prop="ylph">
                <el-input v-model="dataForm.ylph" placeholder="油料牌号"></el-input>
            </el-form-item>
            <el-form-item label="油料用量" prop="ylyl">
                <el-input v-model="dataForm.ylyl" placeholder="油料用量"></el-input>
            </el-form-item>
            <el-form-item label="换油原因" prop="ghyy">
                <el-input v-model="dataForm.ghyy" placeholder="换油原因"></el-input>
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
                    ylph: '',
                    ylyl: '',
                    ghyy: '',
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
                    this.dataForm.ylph = ''
                    this.dataForm.ylyl = ''
                    this.dataForm.ghyy = ''
                    this.dataForm.zrr = ''
                    this.dataForm.bz = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/ylghlist/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.sysj = data.instance.sysj
                            this.dataForm.ylph = data.instance.ylph
                            this.dataForm.ylyl = data.instance.ylyl
                            this.dataForm.ghyy = data.instance.ghyy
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
                            url: this.appHttp.adornAppUrl('/ylghlist'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'sysj': this.dataForm.sysj,
                                'ylph': this.dataForm.ylph,
                                'ylyl': this.dataForm.ylyl,
                                'ghyy': this.dataForm.ghyy,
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
