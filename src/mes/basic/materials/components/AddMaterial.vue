<template>
    <el-dialog
            :title="isInserting ? '新增':'物料信息详情'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="700px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="150px">
            <el-form-item label="物料编码" prop="mnum">
                <el-tag>{{ dataForm.mnum }}</el-tag>
            </el-form-item>
            <el-form-item label="物料名称" prop="mname">
                <el-tag>{{ dataForm.mname }}</el-tag>
            </el-form-item>
            <!-- <el-form-item label="ERP编码" prop="erpCode">
                <el-tag>{{ dataForm.erpCode }}</el-tag>
            </el-form-item> -->
            <el-form-item label="零件图号" prop="arCodice">
                <el-tag>{{ dataForm.arCodice }}</el-tag>
            </el-form-item>
            <el-form-item label="规格" prop="ggxh">
                <el-tag>{{ dataForm.ggxh }}</el-tag>
            </el-form-item>
            <el-form-item label="型号" prop="clph">
                <el-tag>{{ dataForm.clph }}</el-tag>
            </el-form-item>
            <!-- <el-form-item label="品牌" prop="dept">
                <el-tag>{{ dataForm.dept }}</el-tag>
            </el-form-item> -->
            <el-form-item label="计量单位" prop="jldw">
                <el-tag>{{ dataForm.jldw }}</el-tag>
            </el-form-item>
            <el-form-item label="创建时间" prop="createDate">
                <el-tag>{{ dataForm.createDate }}</el-tag>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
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
                dataForm: {
                    id: '',
                    mnum: '',
                    mname: '',
                    erpCode: '',
                    arCodice: '',
                    ggxh: '',
                    clph: '',
                    jldw: '',
                    createDate: '',
                },
                dataRule: {
                    // mname: [
                    //     {required: true, message: '物料名称不能为空', trigger: 'blur'}
                    // ],
                    // mnum: [
                    //     {required: true, message: '物料编码不能为空', trigger: 'blur'}
                    // ],
                }
            }
        },
        methods: {
            init(id, categoryId) {
                // console.log(categoryId)
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    console.log("不能新增");
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/MaterialQCode/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                        }
                    })
                }
            },
        }
    }
</script>