<template>
  <el-dialog title="角色及管控域设置"
             :close-on-click-modal="false"
             append-to-body
             width="900px"
             :visible.sync="visible">
    <el-form label-position="left"
             ref="formData"
             :model="formData"
             label-width="80px">
      <el-col :span="24">
        <el-form-item label="用户名称"
                      prop="userName">
          <el-input v-model="userName"
                    :disabled="true"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="角色类型"
                      prop="roleType">
          <el-radio-group v-model="formData.roleType"
                          :disabled="status==='2'">
            <el-radio-button :label="11">集团系统管理员</el-radio-button>
            <el-radio-button :label="22">集团安全保密员</el-radio-button>
            <el-radio-button :label="33">集团安全审计员</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="管控集团">
          <div class="tag-box">
            <el-tag v-for="tag in tags"
                    :key="'tag'+tag.id"
                    size="medium"
                    type="primary">
              {{tag.name}}
            </el-tag>
          </div>
        </el-form-item>
      </el-col>
    </el-form>
    <el-input placeholder="输入关键字进行过滤"
              v-model.trim="filterText">
    </el-input>
    <el-row>
      <el-col :span="24"
              style="margin-bottom: 5px"
              class="text-align-right">
        <el-tag>
          <el-checkbox v-model="selectAllFlg"
                       @change="handleCheckAllChange">全选</el-checkbox>
        </el-tag>
      </el-col>
      <el-col :span="24">
        <el-tree class="filter-tree"
                 :data="orgList"
                 :render-after-expand="false"
                 :props="orgListTreeProps"
                 node-key="id"
                 show-checkbox
                 default-expand-all
                 :check-strictly="true"
                 :highlight-current="true"
                 :filter-node-method="filterNode"
                 ref="tree2"
                 @check-change="checked">
        </el-tree>
      </el-col>
    </el-row>
    <span slot="footer"
          class="dialog-footer">
      <el-button @click="visible=false">取消</el-button>
      <el-button type="primary"
                 @click="dataFormSubmit()"
                 :disabled="isSubmitDisable || tags.length<=0">确定</el-button>
    </span>

  </el-dialog>
</template>

<script>
export default {
  name: "OrgGroupControlDomainManage",
  data () {
    return {
      //表单重复提交
      isSubmitDisable: false,
      tags: [],
      userId: '',
      userName: '',
      //message实例容器  用于关闭上一个message
      messageBox: null,
      visible: false,
      // active: '',
      orgList: [],
      filterText: '',
      orgListTreeProps: {
        label: 'name',
        children: 'children'
      },
      status: '',
      formData: {
        roleType: 11
      },
      selectAllFlg: false
    }
  },
  watch: {
    filterText (val) {
      this.$refs.tree2.filter(val);
    },
    tags () {

    }
  },
  methods: {
    showDialog (roleType, userId, groups, userName) {
      if (this.$refs['formData'] !== undefined) {
        this.$refs['formData'].resetFields()
      }
      this.selectAllFlg = false
      //visible  放在前边
      this.visible = true
      if (roleType === null) {
        this.status = '1'
        this.formData.roleType = 11
      } else {
        this.status = '2'
        this.formData.roleType = roleType
      }
      this.$nextTick(() => {
        this.$refs.tree2.setCheckedKeys([])
      })
      this.userId = userId
      this.userName = userName
      this.tags = []
      this.filterText = ''
      if (userId != '' && groups != undefined) {
        this.tags = [].concat(groups)
        this.treeUpdate()
      }
      this.$http({
        url: this.$http.adornUrl('/orgGroups'),
        method: 'get',
        params: this.$http.adornParams({})
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.orgList = data.list
          this.checkSelectAll()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }

      })
    },
    handleCheckAllChange (val) {
      this.tags = [];
      // 全选
      if (val) {
        this.getTagsForOrgChild(this.orgList)
      }
      // 全不选
      this.treeUpdate()
    },
    getTagsForOrgChild (list) {
      list.forEach(item => {
        this.tags.push({ name: item.name, id: item.id });
        if (item.children != undefined && item.children.length > 0) {
          this.getTagsForOrgChild(item.children)
        }
      })
    },
    filterNode (value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    //弹窗打开后 更新树组件已经被勾选的项
    treeUpdate () {
      let arr = [];

      for (let i = 0; i < this.tags.length; i++) {
        arr.push(this.tags[i].id)
      }
      this.$nextTick(() => {
        this.$refs.tree2.setCheckedKeys(arr)
      })

    },
    checked (data, checked, childChecked) {
      if (checked) {
        //判断选择的结果是否已经包含在数组里
        let cz = true;
        //this.tags.push({name: data.name, id: data.id});
        for (let i = 0; i < this.tags.length; i++) {

          if (data.id == this.tags[i].id) {
            cz = false
          }
        }
        //如果已经包含，则不再push
        if (cz) {
          this.tags.push({ name: data.name, id: data.id });
        }
        this.checkSelectAll()

      } else {
        this.selectAllFlg = false
        for (let i = 0; i < this.tags.length; i++) {
          if (data.id == this.tags[i].id) {
            this.tags.splice(i, 1)
          }
        }
      }

    },
    checkSelectAll () {
      // 判断数据是否被全部选择，是的话全选按钮需要被选中
      let noTreeTableData = []
      this.getNoTreeTableData(noTreeTableData, this.orgList)
      if (noTreeTableData.length === this.tags.length && noTreeTableData.length > 0) {
        this.selectAllFlg = true
      }

    },
    getNoTreeTableData (noTreeTableData, datas) {
      for (let i = 0; i < datas.length; i++) {
        noTreeTableData.push(datas[i])
        if (datas[i].children != undefined && datas[i].children.length > 0) {
          this.getNoTreeTableData(noTreeTableData, datas[i].children)
        }
      }
    },
    // 表单提交按钮点击事件
    dataFormSubmit () {
      let str = ''
      if (this.status === '2') {
        str = '确定为该用户设置选中的管控范围吗？'
      } else {
        let roleValue = ''
        if (this.formData.roleType === 11) {
          roleValue = '集团管理员'
        } else if (this.formData.roleType === 22) {
          roleValue = '集团保密员'
        } else if (this.formData.roleType === 33) {
          roleValue = '集团审计员'
        }
        str = '确定为该用户设置【' + roleValue + '】角色以及选中的管控范围吗？'
      }
      this.$confirm(str, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.isSubmitDisable = true
        // 修改集团授控域
        this.$http({
          url: this.$http.adornUrl('/sysUsers/userGroupControlDomain'),
          method: 'post',
          data: this.$http.adornData({
            'id': this.userId,
            'groups': this.tags,
            'roleType': this.formData.roleType
          })
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: 'success',
              duration: 1500
            });
            this.visible = false
            this.$emit('refreshDataList')
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        })
        setTimeout(() => {
          this.isSubmitDisable = false
        }, 500)
      }).catch(() => {
      })


    }
  }
}
</script>

<style scoped>
.tag-box {
  width: 100%;
  height: auto;
  border: 1px solid #dcdfe6;
  text-align: left;
  min-height: 40px;
  padding-left: 10px;
  border-radius: 4px;
  box-sizing: border-box;
}

.tag-box .el-tag {
  margin-right: 6px;
}

.el-input {
  margin-bottom: 10px;
}
</style>
