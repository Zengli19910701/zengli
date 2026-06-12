<template>
    <el-dialog
            title="零部件详情"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="700px"
            append-to-body>
        <el-form :model="dataForm" ref="dataForm" label-width="150px">
            <el-form-item label="零部件编码" prop="arcodice">
                <el-tag>{{ dataForm.arcodice }}</el-tag>
            </el-form-item>
            <el-form-item label="零部件名称" prop="ardesart">
                <el-tag>{{ dataForm.ardesart }}</el-tag>
            </el-form-item>
            <el-form-item label="工程图号" prop="drawno">
                <el-tag>{{ dataForm.drawno }}</el-tag>
            </el-form-item>
            <el-form-item label="分类_分类名称" prop="type">
                <el-tag>{{ dataForm.type }}</el-tag>
            </el-form-item>
            <el-form-item label="物料属性_名称" prop="property">
                <el-tag>{{ dataForm.property }}</el-tag>
            </el-form-item>
            <el-form-item label="数据状态" prop="status">
                <el-tag v-if="dataForm.status=='1'">启用</el-tag>
                <el-tag v-if="dataForm.status=='0'">禁用</el-tag>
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
        name: "PartsInfo",
        data() {
            return {
                //表单重复提交
                isSubmitDisable: false,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    arcodice: '',
                    ardesart: '',
                    erpCode: '',
                    drawno: '',
                    type: '',
                    property: '',
                    status: '',
                    createDate: '',
                },
               
            }
        },
        methods: {
            init(id, categoryId) {
                this.visible = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basParts/' + id),
                    methods: 'get'
                }).then(({data}) => {
                    console.log(data);

                    if (data && data.code === 40000) {
                        this.dataForm = data.instance
                    }
                })
            },
        }
    }
</script>