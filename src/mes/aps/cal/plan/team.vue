<template>
  <div class="app-container">
    <el-row>
        <el-col>
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>设备</span>
                    <el-button style="float: right; padding: 3px 0" v-if="optType !='view'" @click="handleAdd" type="text">添加</el-button>
                </div>
                <el-table v-loading="loading" :data="teamList" >
                    <el-table-column type="index" label="序号" align="center"/>
                    <el-table-column label="设备编号" align="center" prop="teamCode" >
                    </el-table-column>
                    <el-table-column label="设备名称" align="center" prop="teamName" />
                    <el-table-column label="操作" align="center" v-if="optType !='view'" class-name="small-padding fixed-width">
                        <template slot-scope="scope">
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                        >删除</el-button>
                        </template>
                    </el-table-column>                    
                </el-table>           
                <TeamSelect ref="teamSelect" @onSelected="onTeamSelected"></TeamSelect>    
            </el-card>
        </el-col>
    </el-row>
  </div>
</template>

<script>
import { listPlanteam,  delPlanteam, addPlanteam } from "@/api/mes/cal/planteam";
import { listTeammember } from "@/api/mes/cal/teammember";
import TeamSelect from "./calTeamSelect.vue"
export default {
    name:"PlanTeam",
    components:{
        TeamSelect
    },
    props:{
        planId:null,
        optType:null,
        calendarType:null
    },
    data(){
        return {
            // 遮罩层
            loading: true,
            //设备表格数据
            teamList:[],
            teamIds:[],
            form:{},
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                planId: this.planId,
                teamId: null,
                teamCode: null,
                teamName: null,
                calendarType:this.calendarType
            },
        }
    },
    created() {
        this.getTeamList();     
    },
    methods:{
        getTeamList(){
            this.loading = true;
            // listPlanteam(this.queryParams).
          this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/planteam/list'),
          method: 'get',
          params: this.queryParams
      }).then(response => {
                this.teamList = response.data.list;                
                this.loading = false;
            });
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.$refs.teamSelect.showFlag = true;
        },
        onTeamSelected(rows){
            this.teamIds=[];
            rows.forEach(team => {
                this.teamIds.push(team.teamId)
            });
            this.appHttp({
                 url: this.appHttp.adornAppUrl('/mes/cal/planteam'),
                 method: 'post',
                 params: this.appHttp.adornParams({
                        'teamIds': JSON.stringify(this.teamIds),
                        'planId': this.planId,
                        'calendarType': 'CNC',
                      })
             }).then(response => {
                   this.getTeamList();                   
                });

        },
        /** 删除按钮操作 */
        handleDelete(row) {
            const recordIds = row.recordId
            this.$confirm(`是否确认删除设备？`, {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.appHttp({
                url: this.appHttp.adornAppUrl('/mes/cal/planteam/' + recordIds),
                method: 'delete'
                }).then(response => {
                    this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: response.data.msg,
                            type: 'success',
                            duration: 1500
                        });
                    this.open = false;
                    this.getTeamList();
                    }).catch()
            }).catch();
            // this.$modal.confirm('是否确认删除设备？').then(function() {
            //     return delPlanteam(recordIds);
            // }).then(() => {
            //     this.getTeamList();
            //     this.$modal.msgSuccess("删除成功");
            // }).catch(() => {});
        },
    }
}
</script>

<style>

</style>