<template>
    <div style="padding: 20px;">
        <el-row :gutter="10">
            <el-col :span="24">
                <el-card>
                    <h1>流程任务容器使用文档</h1>
                    <p style="margin-top: 10px">流程任务容器组件提供了流程任务的接受、取消接收、转交、办结等事务的处理，包括向平台的请求，组件内部的通讯等。</p>
                    <p style="margin-top: 10px">组件路径：src/platform/common/components/ProcessShell.vue</p>
                    <p style="margin-top: 10px">此组件是通过通过路径传递参数</p>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">全局方法</h2>
                    <el-table
                            default-expand-all
                            :data="globalMethods"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="方法名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="参数"
                                prop="params"
                                default-expand-all
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="备注"
                                prop="remarks"
                                min-width="300"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">参数</h2>
                    <el-table
                            default-expand-all
                            :data="attributes"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="属性名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                width="120"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="slot">
                                {{slot.row.name}}
                            </template>
                        </el-table-column>

                        <el-table-column
                                label="类型"
                                prop="type"
                                width="120"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="可选值"
                                prop="optionalVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="默认值"
                                prop="DefaultVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="属性说明"
                                prop="explain"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">方法</h2>
                    <el-table
                            default-expand-all
                            :data="methods"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="方法名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="参数"
                                prop="params"
                                default-expand-all
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="备注"
                                prop="remarks"
                                min-width="300"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">事件</h2>
                    <el-table
                            default-expand-all
                            :data="events"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="事件名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="方法简介"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="参数"
                                prop="params"
                                default-expand-all
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="备注"
                                prop="remarks"
                                min-width="300"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">Slot</h2>
                    <el-table
                            default-expand-all
                            :data="slots"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="name"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>
<script>
    export default {
        name: "Demo",
        data(){
            return {
                globalMethods:[
                    {
                        //方法名
                        name:'this.$router.openTaskWindow',
                        //说明
                        explain:'用于打开工作流办理页面（在Tab页中打开）',
                        //参数
                        params:'Object {taskId,formId,flowCode}',
                        //备注
                        remarks:``
                    }
                ],
                methods:[
                    {
                        //方法名
                        name:'init',
                        //说明
                        explain:'根据传入组件的数据（taskId、formId、flowCode）初始化组件',
                        //参数
                        params:'——',
                        //备注
                        remarks:`组件created会被动调用一次此方法，也可主动调用。`
                    },
                    {
                        //方法名
                        name:'beginHandOver',
                        //说明
                        explain:'向平台发出“转交” 事务异步请求',
                        //参数
                        params:'Function 回调函数，用于异步请求后返回结果并且调用。',
                        //备注
                        remarks:`callback(result)回调，回调参数为对象，{type:"布尔值，成功为true,失败为false",message:"成功或失败信息"}`
                    },{
                        //方法名
                        name:'beginReceive',
                        //说明
                        explain:'向平台发出“接收” 事务异步请求',
                        //参数
                        params:'Function 回调函数，用于异步请求后返回结果并且调用。',
                        //回调参数
                        remarks:`同上`
                    },{
                        //方法名
                        name:'beginCancelReceive',
                        //说明
                        explain:'向平台发出“取消接收” 事务异步请求',
                        //参数
                        params:'Function 回调函数，用于异步请求后返回结果并且调用。',
                        //回调参数
                        remarks:`同上`
                    },{
                        //方法名
                        name:'beginCompleted',
                        //说明
                        explain:'向平台发出“办理完毕” 事务异步请求',
                        //参数
                        params:'Function 回调函数，用于异步请求后返回结果并且调用。',
                        //回调参数
                        remarks:`同上`
                    },{
                        //方法名
                        name:'beginTask',
                        //说明
                        explain:'如果当前组件只传入flowCode为查看模式，任务并没有发起，在后台调用接口创建任务成功后调用此方法，可将组件直接转为办理模式',
                        //参数
                        params:'Object {formId,flowCode,callback}',
                        //回调参数
                        remarks:`参数：{ formId:'业务表单ID',flowCode:'流程标识',callback:result=>{//回调函数返回结果} }`
                    }
                ],
                events:[
                    {
                        //事件名称
                        name:'beforeHandOver',
                        //说明
                        explain:'用户要求开始 “转交” 事务时触发',
                        //参数
                        params:'——',
                        //备注
                        remarks:'事件由用户点击了转交按钮触发，此时应开始业务表单的验证上传等操作，在确认需要转交的表单信息后，调用“beginHandOver”方法，将会弹出转交弹窗，用户点击弹窗确定按钮后，将会发起任务的转交，并返回结果。'
                    },{
                        //事件名称
                        name:'beforeReceive',
                        //说明
                        explain:'用户要求开始“接收”事务时触发',
                        //参数
                        params:'——',
                        //备注
                        remarks:'事件由且点击接收弹窗的确定按钮后触发,此时应开始业务表单的验证上传等操作，在确认需要接受后，调用“beginReceive”方法，将会发起任务的接收，并返回结果。'
                    },{
                        //事件名称
                        name:'beforeCancelReceive',
                        //说明
                        explain:'用户要求开始“取消接收”事务时触发 ',
                        //参数
                        params:'——',
                        //备注
                        remarks:'事件由且点击取消接收弹窗的确定按钮后触发,此时应开始业务表单的操作，在确认需要取消接收后，调用“beginCancelReceive”方法，将会发起任务的取消接收，并返回结果。'
                    },{
                        //事件名称
                        name:'beforeCompleted',
                        //说明
                        explain:'用户要求开始“办理完毕”事务时触发 ',
                        //参数
                        params:'——',
                        //备注
                        remarks:'事件由且点击办理完毕弹窗的确定按钮后触发,此时应开始业务表单的操作，在确认需要办理结束后，调用“beginCompleted”方法，将会发起任务的办理完毕，并返回结果。'
                    },{
                        //事件名称
                        name:'initReturn',
                        //说明
                        explain:'组件请求任务步骤初始化信息，并返回结果。',
                        //参数
                        params:'任务步骤信息',
                        //备注
                        remarks:''
                    }
                ],
                attributes:[
                    {
                        //参数名
                        name:'taskId',
                        //说明
                        explain:'任务实例ID。(传入此项后可不传formId和flowCode)',
                        //类型
                        type:'String',
                        //可选值
                        optionalVal:'——',
                        //默认值
                        DefaultVal:'——',
                    },{
                        //参数名
                        name:'formId',
                        //说明
                        explain:'业务表单ID,也称BusinessKey。（传入此项后必须传入flowCode）',
                        //类型
                        type:'String',
                        //可选值
                        optionalVal:'——',
                        //默认值
                        DefaultVal:'——',
                    },{
                        //参数名
                        name:'flowCode',
                        //说明
                        explain:'流程标识。（单独传入此项可查看表单和流程，一般用于创建任务实例之前的发起页面。）',
                        //类型
                        type:'String',
                        //可选值
                        optionalVal:'——',
                        //默认值
                        DefaultVal:'——',
                    }
                ],
                slots:[
                    {
                        //name
                        name:'default',
                        //说明
                        explain:'默认插槽'
                    }
                ]

            }
        },
        computed:{

        },
        methods:{
            demoLinkClickHandle(){
                this.$router.push({path:'/processShellDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
