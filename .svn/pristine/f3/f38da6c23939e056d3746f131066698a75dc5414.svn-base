<template>
    <el-dialog
            :title="isInserting ? '添加维修记录':'修改维修记录'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="100px">
            <el-form-item label="设备编码" prop="gdzcbh">
                <el-input v-model="dataForm.gdzcbh" placeholder="设备编码" readonly ></el-input>
            </el-form-item>
            <el-form-item label="故障时间" prop="gzsj">
                <el-date-picker v-model="dataForm.gzsj"  placeholder="故障时间" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
            <el-form-item label="故障类型" prop="gzlx">
                <el-input v-model="dataForm.gzlx" placeholder="故障类型"></el-input>
            </el-form-item>
            <el-form-item label="故障现象" prop="gzxx">
                <el-input v-model="dataForm.gzxx" placeholder="故障现象"></el-input>
            </el-form-item>
            <el-form-item label="解决方案及处理结果" prop="cljg">
                <el-input v-model="dataForm.cljg" placeholder="解决方案及处理结果"></el-input>
            </el-form-item>
            <el-form-item label="元件更换明细" prop="ghmx">
                <el-input v-model="dataForm.ghmx" placeholder="元件更换明细"></el-input>
            </el-form-item>
            <el-form-item label="修复时间" prop="xfsj">
                <el-date-picker v-model="dataForm.xfsj" placeholder="修复时间" value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
            <el-form-item label="服务工程师" prop="fwgcs">
                <el-input v-model="dataForm.fwgcs" placeholder="服务工程师"></el-input>
            </el-form-item>
            <el-form-item label="维修厂家" prop="wxcj">
                <el-input v-model="dataForm.wxcj" placeholder="维修厂家"></el-input>
            </el-form-item>
            <el-form-item label="维修金额" prop="wxje">
                <el-input v-model="dataForm.wxje" placeholder="维修金额"></el-input>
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
                    gzsj: '',
                    gzlx: '',
                    gzxx: '',
                    cljg: '',
                    ghmx: '',
                    xfsj: '',
                    fwgcs: '',
                    wxcj: '',
                    wxje: '',
                    bz: ''
                },
                dataRule: {
                    gzxx: [
                        {required: true, message: '故障现象不能为空', trigger: 'blur'}
                    ],
                    xfsj: [
                        {required: true, message: '修复时间不能为空', trigger: 'blur'}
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
                    this.dataForm.gzsj = ''
                    this.dataForm.gzlx = ''
                    this.dataForm.gzxx = ''
                    this.dataForm.cljg = ''
                    this.dataForm.ghmx = ''
                    this.dataForm.xfsj = ''
                    this.dataForm.fwgcs = ''
                    this.dataForm.wxcj = ''
                    this.dataForm.wxje = ''
                    this.dataForm.bz = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/wxjllist/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.gzsj = data.instance.gzsj
                            this.dataForm.gzlx = data.instance.gzlx
                            this.dataForm.gzxx = data.instance.gzxx
                            this.dataForm.cljg = data.instance.cljg
                            this.dataForm.ghmx = data.instance.ghmx
                            this.dataForm.xfsj = data.instance.xfsj
                            this.dataForm.fwgcs = data.instance.fwgcs
                            this.dataForm.wxcj = data.instance.wxcj
                            this.dataForm.wxje = data.instance.wxje
                            this.dataForm.bz = data.instance.bz
                        }
                    })
                }
            },

            changeDate(value){
                this.dataForm.gzsj = value
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/wxjllist'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'gzsj': this.dataForm.gzsj,
                                'gzlx': this.dataForm.gzlx,
                                'gzxx': this.dataForm.gzxx,
                                'cljg': this.dataForm.cljg,
                                'ghmx': this.dataForm.ghmx,
                                'xfsj': this.dataForm.xfsj,
                                'fwgcs': this.dataForm.fwgcs,
                                'wxcj': this.dataForm.wxcj,
                                'wxje': this.dataForm.wxje,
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
