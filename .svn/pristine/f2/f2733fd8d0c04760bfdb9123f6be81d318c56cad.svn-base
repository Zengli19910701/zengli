<template>
    <article style="padding: 16px;margin-top: 10px">
        <el-row :gutter="24">
            <el-col :span="24">
                <el-col :span="8" v-for="item in dataList">
                    <el-card class="box-card">
                        <div slot="header" class="clearfix">
                            <span>{{item.ruleName}}</span>
                            <el-button style="float: right; padding: 10px 0" type="text"
                                       @click="ruleEdit(item.id,item.ruleName)">修改
                            </el-button>
                        </div>
                        <div style="float: left ">
                           <span>格式：</span>
                            <span v-if="item.prefix!=null">{{item.prefix}}</span>
                            <span v-if="item.timeFormat!=null">{{item.timeFormat}}</span>
                            <p>{{'样例：' + item.example }}</p>
                        </div>
                    </el-card>
                </el-col>
            </el-col>
            <el-button @click="getCode">测试数字序列{{code}}</el-button>
        </el-row>
        <!--        规则编辑弹出框-->
        <rule-edit ref="ruleEdit" @refreshDataList="getDataList"></rule-edit>
    </article>
</template>

<script>
    import ruleEdit from '../conponents/RuleEdit'

    export default {
        data() {
            return {
                code: '',
                search: '',
                dataList: [],
            }
        },

        components: {
            ruleEdit
        },

        created() {
            this.getDataList()
        },

        methods: {
            ruleEdit(id, ruleName) {
                this.$refs.ruleEdit.init(id, ruleName)
            },

            getDataList() {
                this.dataList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/encodingRules'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'search': this.search
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataList = data.page
                    } else {
                        this.dataList = []
                    }
                })
            },


            getCode() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/encodingRules/getCode'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                    this.code = data;
                })
            },
        }
    }
</script>

<style>
    .clearfix:before,
    .clearfix:after {
        display: table;
        content: "";
    }

    .clearfix:after {
        clear: both
    }

    .box-card {
        margin-bottom: 16px;

        /*width: 480px;*/
    }
</style>
