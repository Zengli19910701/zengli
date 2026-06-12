<template>
<el-dialog
        title="条码打印"
        :visible.sync="dialogVisible"
        width="30%"
        :before-close="handleClose">
    <div style="text-align: center">
        <img src="./loading.gif">
        <br>
        <img src="./loading1.gif">

    </div>
    <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
  </span>
</el-dialog>
</template>
<script>
    export default {
        data() {
            return {
                dialogVisible: false
            };
        },
        methods: {
            open() {
                this.dialogVisible = true;
            },


            handleClose(done) {
                        done();
            }
        }
    };
</script>