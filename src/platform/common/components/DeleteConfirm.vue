<template>
<el-dialog
    :title="title"
    :visible.sync="show"
    width="30%">
    <span>
       {{text}}
    </span>
    <span slot="footer" class="dialog-footer">
        <el-button @click="show = false">取 消</el-button>
        <el-button type="primary" @click="show = false">确 定</el-button>
    </span>
</el-dialog>
</template>

<script>
    export default {
        name: "deleteDialog",
        data() {
            return {
                //本组件是否显示
                show: false,
                title:'',
                requestUrl:'',
                text:''
            };
        },
        props:[
        ],
        computed:{

        },
        methods: {
            confirm(title,text,url){
                this.title=title;
                this.requestUrl=url;
                this.text=text
            },

        }
    }
</script>

<style>
    span{
        text-align: left;
    }
    .el-dialog__body{
        text-align: left;
    }
</style>
