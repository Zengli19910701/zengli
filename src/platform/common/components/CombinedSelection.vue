<template>
    <!--集团、业务单元、部门 联选-->
    <transition enter-active-class="animated fadeInUp animate__faster"
                leave-active-class="animated fadeOutDown animate__faster"
                @after-enter="init">
        <el-dialog
            v-if="show"
            key="combined"
            append-to-body
            custom-class="bottom-dialog"
            :visible.sync="show"
            class="combined-selection"
            title="组织选择">
            <el-tabs tabPosition="left" :value="selectTab">
                <el-tab-pane label="集团" name="1" v-loading="loading[0]">
                    <h4>请选择集团</h4>
                    <el-table
                        border
                        :highlight-current-row="true"
                        ref="groupTable"
                        v-loading="dataListLoading"
                        :data="groupTableData"
                        :max-height="360"
                        :show-header="false"
                        @row-click="groupSelection"
                        :default-expand-all="true"
                        row-key="id">
                        <el-table-column
                                header-align="center"
                                align="left"
                                prop="name"
                                min-width="200">
                        </el-table-column>

                    </el-table>
                </el-tab-pane>
                <!--v-if="group"-->
                <el-tab-pane label="业务单元" name="2" v-loading="loading[1]">
                    <h4>请选择业务单元</h4>
                    <el-table
                        border
                        ref="businessUnitTable"
                        :highlight-current-row="true"
                        v-loading="dataListLoading"
                        :data="businessUnitTableData"
                        :max-height="420"
                        :show-header="false"
                        @row-click="buSelection"
                        :default-expand-all="true"
                        row-key="id">
                        <el-table-column
                                header-align="center"
                                align="left"
                                prop="name"
                                min-width="200">
                        </el-table-column>

                    </el-table>
                </el-tab-pane>
            </el-tabs>
            <span slot="footer" class="dialog-footer">
                <div class="selection-result">
                    <h4>选择结果：</h4>
                    <p>
                        <span v-if="group">[ {{select.group.name}} ]<i class="fa fa-long-arrow-right"></i></span>
                        <span v-if="businessUnit">[  {{select.businessUnit.name}} ]</span>

                    </p>
                </div>
                <el-button type="success" @click="submission">确定</el-button>
            </span>
        </el-dialog>
    </transition>
</template>

<script>
    export default {
        name: "CombinedSelection",
        props:{
            "selectType":Number,
            "selected":Number,
        },
        data(){
            return {
                loading:[false,false,false],
                selectTab:'1',
                //集团表格数数据
                groupTableData:[],
                //业务单元表格数据
                businessUnitTableData:[],
                dataListLoading:false,
                //弹出窗是否可见
                show:false,
                //搜索框字段
                filterText:'',
                //选择结果
                select:{
                    //集团
                    group:{
                        id:'',
                        name:''
                    },
                    //业务单元
                    businessUnit:{
                        id:'',
                        name:''
                    }
                },
                defaultProps: {
                    children: 'children',
                    label: 'name'
                },

                //树状输入框文字
                //树状目录已选数据
                treeSelectedData:{
                    name:'',
                    id:null
                },
                //输入框的宽
            }
        },
        created(){
        },
        computed:{
            group:{
                set(val){
                    this.select.group.id=val;
                    this.select.group.name=val;
                },
                get(){
                    return this.select.group.id;
                }
            },
            businessUnit:{
                set(val){
                    this.select.businessUnit.id=val;
                    this.select.businessUnit.name=val;
                },
                get(){
                    return this.select.businessUnit.id;
                }
            }

        },
        methods:{
            //初始化
            init(){
                //默认显示标签页 1
                this.selectTab='1';
                //已选数据重置

                this.businessUnitTableData=[]
                //请求集团数据
                this.requestGroupData();
                this.show=true;

            },

            //集团选择事件
            groupSelection(row,column,event){
                this.select.group.id=row.id;
                this.select.group.name=row.name;
                this.getBusinessUnitData();
                this.businessUnit='';
                this.selectTab='2';

            },
            //业务单元选择事件
            buSelection(row,column,event){
                this.select.businessUnit.id=row.id;
                this.select.businessUnit.name=row.name

            },
            //请求集团数据
            requestGroupData(){
                this.dataListLoading=true;
                this.$http({
                    url: this.$http.adornUrl('/orgGroups'),
                    params: this.$http.adornParams({
                    }),
                    method:'get'
                }).then((response)=>{
                    this.groupTableData=response.data.list;
                    this.dataListLoading=false;
                }).catch(()=>{

                })
            },
            //请求业务单元组织数据
            getBusinessUnitData(){
                this.dataListLoading=true;
                this.$http({
                    url: this.$http.adornUrl('/orgOrganizations/action/listByGroup/'+this.select.group.id),
                    method:'get'
                }).then((response)=>{
                    this.businessUnitTableData=response.data.list;
                    this.dataListLoading=false;
                }).catch(()=>{

                })
            },
            //提交按钮点击事件
            submission(){
                this.$emit('listenToChildEvent',this.select);
                this.show=false
            },
            defultInputVal(val){
                this.treeSelectedData.name=val
            }

        },

        watch:{

        },
        comments:{

        },
        mounted(){

        },
    }
</script>
<style lang="scss">
.combined-selection{
    .el-dialog__body{
        padding: 10px 0 !important;
        height: 400px;
    }
}

</style>

