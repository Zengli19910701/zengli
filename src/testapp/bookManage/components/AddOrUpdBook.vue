<template>
    <div>
        <el-dialog
                :title="isInserting ? '新增':'修改'"
                :close-on-click-modal="false"
                append-to-body
                width="800px"
                :visible.sync="visible">
            <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                     @keyup.enter.native="dataFormSubmit()" label-width="80px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="书名" prop="name">
                            <el-input v-model="dataForm.name" placeholder="书名"
                            ></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="序号" prop="sortIndex">
                            <el-input-number v-model="dataForm.sortIndex" :min="1" placeholder="序号"></el-input-number>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="是否完结" prop="isFinish">
                            <el-radio-group v-model="dataForm.isFinish">
                                <el-radio :label="1">是</el-radio>
                                <el-radio :label="0">否</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="字数范围" prop="wordSizeDeterm">
                            <el-select v-model="dataForm.wordSizeDeterm">
                                <el-option label="50万以下" :value="0"></el-option>
                                <el-option label="50万到100万之间" :value="1"></el-option>
                                <el-option label="100万到200万之间" :value="2"></el-option>
                                <el-option label="200万到500万之间" :value="3"></el-option>
                                <el-option label="500万以上" :value="4"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="作者" prop="author">
                            <el-input v-model="dataForm.author" placeholder="作者"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="价格" prop="price">
                            <el-input-number v-model="dataForm.price" :min="0" :controls="false" :precision="2"></el-input-number>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="简介" prop="introduction">
                            <el-input type="textarea" v-model="dataForm.introduction" placeholder="简介"
                                      :rows="7"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <span slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
      </span>
        </el-dialog>
    </div>
</template>

<script>
    export default {
        name: "AddOrUpdBook",
        data() {
            return {
                //message实例容器  用于关闭上一个message
                messageBox: null,
                isInserting: true,
                visible: false,
                dataForm: {
                    id: 0,
                    name: '',
                    price: '',
                    author: '',
                    introduction: '',
                    sortIndex: 0,
                    isFinish: 0,
                    wordSizeDeterm: 0
                },
                dataRule: {
                    name: [
                        {required: true, message: '书名不能为空', trigger: 'blur'}
                    ],
                    sortIndex: [
                        {required: true, message: '序号不能为空', trigger: 'blur'}
                    ],

                }
            }
        },
        methods: {
            showDialog(id) {
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === ''
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.name = ''
                    this.dataForm.price = ''
                    this.dataForm.author = ''
                    this.dataForm.introduction = ''
                    this.dataForm.sortIndex = 1
                    this.dataForm.isFinish = 0
                    this.dataForm.wordSizeDeterm = 0
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppRequestUrl(`books/${this.dataForm.id}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.price = data.instance.price
                            this.dataForm.name = data.instance.name
                            this.dataForm.author = data.instance.author
                            this.dataForm.introduction = data.instance.introduction
                            this.dataForm.sortIndex = data.instance.sortIndex
                            this.dataForm.isFinish = data.instance.isFinish
                            this.dataForm.wordSizeDeterm = data.instance.wordSizeDeterm
                        }
                    }).catch(() => {
                    })
                }
            },
            dataFormSubmit() {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppRequestUrl(`books`),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornData({
                                'id': this.dataForm.id || undefined,
                                'name': this.dataForm.name,
                                "price": this.dataForm.price,
                                'author': this.dataForm.author,
                                'introduction': this.dataForm.introduction,
                                'sortIndex': this.dataForm.sortIndex,
                                'isFinish': this.dataForm.isFinish,
                                'wordSizeDeterm': this.dataForm.wordSizeDeterm,
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.visible = false
                                this.$emit('refreshDataList')
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                })
            }
        }
    }
</script>

<style scoped>

</style>
