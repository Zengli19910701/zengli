<template>
    <el-dialog
        :title="'人员'"
        :close-on-click-modal="false"
        :visible.sync="visible"
        width="900px"
        append-to-body>
      <div>
        <template>
            <el-form :inline="true" :model="formInline">
                <el-form-item label="搜索条件：">
                    <el-input
                        placeholder="请输入部门编号或名称或人员编号或名称进行搜索"
                        size="small"
                        v-model="formInline.studentnum"
                        clearable
                        style="width: 360px"
                    >
                    </el-input>
                </el-form-item>
                <el-button type="primary" @click="getDataList">查询</el-button>
                <vxe-button @click="examHandle(trainroleId)" size="mini" plain style="margin-left: 150px;">批量新增</vxe-button>
                <vxe-button @click="addStaffHandle" size="mini" plain>新增</vxe-button>
                <vxe-button @click="deleteHandle" :disabled="!dataListSelectionsId.length > 0" size="mini">删除</vxe-button>

            </el-form>
            
        </template>
       
        <div>
          <vxe-table
              style="margin-top: 10px"
              border
              resizable
              keep-source
              ref="xTable"
              align="left"
              size="mini"
              :loading="dataListLoading"
              :data="dataList"
              @checkbox-change="selectionChangeHandle"
              @checkbox-all="selectionChangeHandle"
          >
            <vxe-table-column type="checkbox" width="60"></vxe-table-column>
            <!-- <vxe-table-column title="序号" type="seq" width="60"></vxe-table-column> -->
            <vxe-table-column field="deptnum" title="部门编号"></vxe-table-column>
            <vxe-table-column field="deptname" title="部门名称"></vxe-table-column>
            <vxe-table-column field="studentid" title="id" v-if="false"></vxe-table-column>
            <vxe-table-column field="studentnum" title="工号"></vxe-table-column>
            <vxe-table-column field="studentname" title="姓名"></vxe-table-column>
          </vxe-table>
          <vxe-pager
              style="padding: 20px"
              perfect
              size="mini"
              :loading="dataListLoading"
              :current-page="current"
              :page-size="size"
              :total="total"
              :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
              @page-change="currentChangeHandle"
          ></vxe-pager>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
  <!--            <el-button type="primary" @click="">保存并关闭</el-button>-->
        <!--            <el-button @click="closeHandle">取消</el-button>-->
        </span>
      <select-user ref="selectUser" @submit="userSaveHandle(arguments)"></select-user>
      <!-- 弹窗，按工号批量导入人员-->
      <AddAlluser ref="AddAlluser" @refreshDataList="getDataList"></AddAlluser>
    </el-dialog>
  </template>
  ​
  <script>
  import selectUser from './SelectUserForGroup.vue'
  import AddAlluser from "../components/AddAlluser.vue";

  export default {
    data() {
      return {
        dataList: [],
        current: 1,
        size: 10,
        total: 0,
        dataListLoading: false,
        dataListSelectionsId: '',
        dataListSelectionsName: '',
        visible: false,
        //message实例容器  用于关闭上一个message
        messageBox: null,
        //角色id
        trainroleId: '',
        //搜索条件
        formInline: {
            studentnum: "",
        },
        //已选人员id列表
        YXuserList: [
          {id:''},
          {name:''},
        ],
      }
    },
  
    components: {
      selectUser,
      AddAlluser
    },
  
    methods: {
      init(id) {
        this.visible = true
        this.trainroleId = id
        this.current = 1;
        this.size = 10;
        this.dataListSelectionsId = [];
        this.dataListSelectionsName = [];
        this.formInline={
            studentnum: "",
        };
        this.getDataList()
      },
  
      // 每页数
      sizeChangeHandle(val) {
        this.size = val
        this.current = 1
        this.getDataList()
      },
      //分页改变
      currentChangeHandle({type, currentPage, pageSize}) {
        if (type === "current") {
          this.current = currentPage;
          this.getDataList();
        } else {
          this.sizeChangeHandle(pageSize);
        }
      },
  
      // 表格checkBox多选
      selectionChangeHandle(val) {
        this.dataListSelectionsId = []
        this.dataListSelectionsName = []
        for (let i = 0; i < val.records.length; i++) {
          this.dataListSelectionsId.push(val.records[i].studentid)
          this.dataListSelectionsName.push(val.records[i].studentname)
        }
      },
  
      getDataList() {
        //查询条件
        var json = JSON.stringify(this.formInline);

        this.dataListLoading = true;
        this.dataList = []
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/student/studentRole'),
          method: 'get',
          params: this.appHttp.adornParams({
            'current': this.current,
            'size': this.size,
            'search': json,
            'trainroleId': this.trainroleId,
          })
        }).then(({data}) => {
          console.log("人员范围：",data);
          if (data && data.code === 40000) {
            if (data.page !== undefined) {
              this.dataList = data.page.records
              this.total = data.page.total

              this.YXuserList=[]
              this.dataList.forEach(item => {
                this.YXuserList.push({ id: item.studentid, name: item.studentname })
              });
              console.log(this.YXuserList);
            } else {
              this.dataList = []
              this.total = 0
            }
            this.dataListLoading = false;
          } else {
            this.dataList = []
            this.dataListLoading = false;
          }
        })
      },
  
      //批量新增
      examHandle(id) {
        this.$nextTick(() => {
          this.$refs.AddAlluser.init(id);
        });
      },

      addStaffHandle() {
        this.$refs.selectUser.init(this.YXuserList);
      },
      userSaveHandle(arg) {
        // console.log(arg);
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/student/addStudentRole'),
          method: 'post',
          data: this.appHttp.adornData({
            'userList': arg,
            'trainroleId': this.trainroleId
          })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: 'success',
              duration: 1500
            });
            this.getDataList();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg)
          }
        })
      },
  
      deleteHandle() {
        let ids = this.dataListSelectionsId
        let names = this.dataListSelectionsName
        this.$confirm('p', '提示', {
          message: `
                          <p style="word-wrap:break-word">
                          您确定要对员工名称为&nbsp ${names.join(',')} &nbsp的员工进行删除操作?
                          </p>
                      `,
          dangerouslyUseHTMLString: true,
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/trainmanage/student/staffDelete/'+this.trainroleId),
            method: 'delete',
            data: this.appHttp.adornParams(ids)
          }).then(result => {
            let data = result.data
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close()
              this.messageBox = this.$message({
                message: '操作成功',
                type: 'success',
                //duration: 1500,
                onClose: () => {
                }
              })
              this.getDataList()
              this.dataListSelectionsId = [];
              this.dataListSelectionsName = [];
            } else {
              this.messageBox && this.messageBox.close()
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }).catch(() => {
        })
      },
  
      closeHandle() {
        this.visible = false;
      },
  
    }
  }
  </script>
  <style scoped>
  
  /*//选择框*/
  .vxe-select--panel {
    z-index: 9997 !important
  }
  </style>