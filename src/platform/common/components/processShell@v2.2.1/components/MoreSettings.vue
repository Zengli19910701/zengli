<template>
    <el-drawer
            title="更多设置"
            :visible.sync="drawer"
            size="350px"
            :modal="false"
            custom-class="process-shell-more"
            :direction="direction"
            :before-close="handleClose">
        <el-form size="small" class="process-shell-option-box">
<!--            <step-selecter ref="stepSelecter"></step-selecter>-->
            <el-divider content-position="left">任务设置</el-divider>
<!--            <el-form-item label="预设工作流程" v-if="presetRouteShow">-->
<!--                <el-button v-if="presetRouteShow" size="mini" @click="selectStepClick">设置</el-button>-->
<!--            </el-form-item>-->
            <el-form-item label="关注当前工作">
                <el-switch v-model="focusWork"
                           active-color="#13ce66"
                           @change="focusWorkChangeHandler">
                </el-switch>
                <span style="margin-left: 10px;font-size: 12px;"
                      :style="{color:focusWork?'#13ce66':'#9b9b9b'}">{{focusWorkStr}}</span>
            </el-form-item>
            <el-divider content-position="left">办理过程设置</el-divider>
            <el-form-item label="办理过程默认显示设置" v-if="processShell.config.showFlowChart">
                <el-select @change="userPageChange"
                           size="mini"
                           v-model="pageCode" placeholder="请选择">
                    <el-option
                            v-for="item in pages"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                        <span style="float: left">{{ item.label }}</span>
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="流程列表默认每页数量">
                <el-select @change="userPageChange"
                           size="mini"
                           v-model="pageSize" placeholder="请选择">
                    <el-option
                            v-for="item in userSizes"
                            :key="item"
                            :label="item"
                            :value="item">
                        <span style="float: left">{{ item }}</span>
                    </el-option>
                </el-select>
            </el-form-item>
        </el-form>

    </el-drawer>
</template>

<script>
    // import StepSelecter from "./StepSelecter";
    export default {
        name: "ProcessShellMore",
        data() {
            return {

                drawer: false,
                presetRouteShow:false,
                direction: 'rtl',
                pages: [
                    {value: 'tab1', label: '流程图'},
                    {value: 'tab2', label: '流程列表'}
                ],
                userSizes: [10, 20, 30, 40, 50, 100],
                messageBox:null
            }
        },
        inject: [
            'processShell'
        ],
        mounted() {

        },
        created() {


        },
        components:{
            // StepSelecter
        },
        computed:{
            isCreateMode(){
                return this.processShell.isCreateMode
            },
            focusWorkStr() {
                return this.focusWork ? "已关注" : "未关注"
            },
            //关注工作
            focusWork: {
                set(val){
                    this.processShell.focusWork = val;
                },
                get(){
                    return this.processShell.focusWork;
                }
            },
            pageCode:{
                set(val){
                    this.processShell.userPage.pageCode = val;
                },
                get(){
                    return this.processShell.userPage.pageCode;
                }
            },
            pageSize:{
                set(val){
                    this.processShell.userPage.pageSize = val;
                },
                get(){
                    return this.processShell.userPage.pageSize;
                }
            }
        },
        methods: {
            init(){
                this.drawer = true;
                //this.allowPresetRoute();
            },
            allowPresetRoute(){
                this.processShell.nodeInfo.flow.model.nodes.forEach((node)=>{
                    if(node.id===this.processShell.nodeInfo.id){
                        if(node.allowPresetRoute){
                            this.presetRouteShow = true
                        }
                    }
                })

            },
            handleClose(done) {
                done();
            },
            selectStepClick(){
                this.$refs.stepSelecter.init()
            },
            userPageChange() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/wfdUserPage/' + this.processShell.flowCode),
                    method: 'put',
                    data: this.$http.adornData(this.processShell.userPage)
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox.close();
                        this.$message({
                            message: '操作成功',
                            type: 'success',
                            duration: 1500
                        })
                    } else {
                        this.$message.error(data.msg)
                    }
                })
            },
            //关注工作变更处理
            focusWorkChangeHandler(val) {
                if (val) {
                    this.setFocusWork(this.processShell.currentTaskId, "", this.processShell.formId ? this.processShell.formId : this.processShell.currentFormId, this.processShell.flowCode, this.processShell.nodeInfo.id, "yes")
                } else {
                    this.setFocusWork(this.processShell.currentTaskId, "", this.processShell.formId ? this.processShell.formId : this.processShell.currentFormId, this.processShell.flowCode, this.processShell.nodeInfo.id, "no")
                }
            },
            // 关注 或 取消关注
            // 关注 isFocus=yes
            setFocusWork(taskId, flowInstanceId, formId, flowCode, nodeId, isFocus) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/focusWork"),
                    method: "post",
                    data: this.$http.adornData({
                        'taskId': taskId,
                        'flowInstanceId': flowInstanceId,
                        'formId': formId,
                        'flowCode': flowCode,
                        'nodeId': nodeId,
                        'isFocus': isFocus // 关注 isFocus=yes 取消关注 为空
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.$message({
                            type: "success",
                            message: data.msg
                        });
                    } else {
                        this.messageBox.close();
                        this.$message.error(data.msg);
                    }
                });
            },
        }
    }
</script>

<style lang="scss" scoped>
    ::v-deep{
       .el-drawer__header{
           margin-bottom: 16px;
       }
    }
    ::v-deep :focus{outline:0;}
</style>
