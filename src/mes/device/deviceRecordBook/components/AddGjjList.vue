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
            <el-form-item label="工具夹名称" prop="gjjmc">
                <el-input v-model="dataForm.gjjmc" placeholder="附件名称"></el-input>
            </el-form-item>
            <el-form-item label="主要技术参数" prop="zyjscs">
                <el-input v-model="dataForm.zyjscs" placeholder="主要技术参数"></el-input>
            </el-form-item>
            <el-form-item label="数量" prop="sl">
                <el-input v-model="dataForm.sl" placeholder="数量"></el-input>
            </el-form-item>
            <el-form-item label="完好性" prop="whx">
                <el-input v-model="dataForm.whx" placeholder="完好性"></el-input>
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
                    gjjmc: '',
                    zyjscs: '',
                    sl: '',
                    whx: '',
                    bz: ''
                },
                dataRule: {
                    fjmc: [
                        {required: true, message: '附件名称不能为空', trigger: 'blur'}
                    ],
                    zyjscs: [
                        {required: true, message: '主要技术参数不能为空', trigger: 'blur'}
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
                    this.dataForm.gjjmc = ''
                    this.dataForm.zyjscs = ''
                    this.dataForm.sl = ''
                    this.dataForm.whx = ''
                    this.dataForm.bz = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/gjjlist/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.gjjmc = data.instance.gjjmc
                            this.dataForm.zyjscs = data.instance.zyjscs
                            this.dataForm.sl = data.instance.sl
                            this.dataForm.whx = data.instance.whx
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
                            url: this.appHttp.adornAppUrl('/gjjlist'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'gjjmc': this.dataForm.gjjmc,
                                'zyjscs': this.dataForm.zyjscs,
                                'sl': this.dataForm.sl,
                                'whx': this.dataForm.whx,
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
