<template>
        <el-dialog
            :title="isInserting ? '添加出厂随机资料':'修改出厂随机资料'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="1000px"
            append-to-body>
            <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                    @keyup.enter.native="dataFormSubmit()" label-width="110px">
                <el-form-item label="设备编码" prop="gdzcbh">
                    <el-input v-model="dataForm.gdzcbh" placeholder="设备编码" readonly ></el-input>
                </el-form-item>
                <el-form-item label="资料序号" prop="seq">
                    <el-input v-model="dataForm.seq" placeholder="序号" onkeyup="this.value=this.value.replace(/\D|^0/g,'')"></el-input>
                </el-form-item>
                <el-form-item label="出厂资料编号" prop="zlbh">
                    <el-input v-model="dataForm.zlbh" placeholder="出厂资料编号"></el-input>
                </el-form-item>
                <el-form-item label="出厂资料名称" prop="zlmc">
                    <el-input v-model="dataForm.zlmc" placeholder="出厂资料名称"></el-input>
                </el-form-item>
                <el-form-item label="资料日期" prop="zlrq">
                    <el-date-picker v-model="dataForm.zlrq" placeholder="资料日期"></el-date-picker>
                </el-form-item>
                <el-form-item label="备注" prop="bz">
                    <el-input v-model="dataForm.bz" placeholder="备注"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
            
            <el-button @click="visible = false">取消</el-button>
            <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
            </span>
            <up-down-file :id="this.dataForm.id" :gdzcbh="this.dataForm.gdzcbh" ref="upDownFile" ></up-down-file>
        </el-dialog>
        
</template>
​
<script>
import upDownFile from '../components/upDownFile'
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
                    seq: '',
                    zlbh: '',
                    zlmc: '',
                    zlrq: '',
                    bz: ''
                },
                dataRule: {
                    
                    zlbh: [
                        {required: true, message: '出厂资料编号不能为空', trigger: 'blur'}
                    ],
                    zlmc: [
                        {required: true, message: '出厂资料名称不能为空', trigger: 'blur'}
                    ],
                    // zlrq: [
                    //     {required: true, message: '出厂资料名称不能为空', trigger: 'blur'}
                    // ],
                }
            }
        },
        props: ['id','gdzcbh'],
        components: {
            upDownFile
        },
        methods: {
            init(id, gdzcbh) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.gdzcbh = gdzcbh;
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.seq = ''
                    this.dataForm.zlbh = ''
                    this.dataForm.zlmc = ''
                    this.dataForm.zlrq = ''
                    this.dataForm.bz = ''
                    this.dataForm.id = ''
                    this.$nextTick(() => {
                        this.$refs.upDownFile.visible = false
                    })
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/fadoclist/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.seq = data.instance.seq
                            this.dataForm.zlbh = data.instance.zlbh
                            this.dataForm.zlmc = data.instance.zlmc
                            this.dataForm.zlrq = data.instance.zlrq
                            this.dataForm.bz = data.instance.bz
                            // this.$refs.upDownFile.changeVisible()
                            this.$nextTick(() => {
                            this.$refs.upDownFile.getDataList()
                            this.$refs.upDownFile.visible = true
                        })
                            
                        }
                    })
                }
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                //新增操作对选择文件组建文件数量做判断
                
                if(this.$refs.upDownFile.fileList.length != 0   ||  this.$refs.upDownFile.currentFile.length != 0){
                    this.$message.warning(`当前选择文件未上传，请先点击上传按钮！`);
                    this.isSubmitDisable = false
                    return;
                }
                
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        let date = new Date();
                        // new Date(this.dataForm.zlrq)

                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/fadoclist'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'gdzcbh': this.dataForm.gdzcbh,
                                'seq':  this.dataForm.seq,
                                'zlbh': this.dataForm.zlbh,
                                'zlmc': this.dataForm.zlmc,
                                'zlrq': this.dataForm.zlrq,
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
