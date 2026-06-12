<template>
  <el-container style="padding: 16px">
    <el-main>
      <el-table
              @select = "onRowClick"
              @selection-change="handleSelectionChange"
              :data="tableData.slice((currentPage-1)*pagesize,currentPage*pagesize)"
              border
              style="width:90%">
        <el-table-column type="selection" width="55"/>
        <el-table-column
                fixed
                prop="orderid"
                label="订单号"
                width="300">
        </el-table-column>

        <el-table-column
                prop="stepName"
                label="产品名"
                width="320">
        </el-table-column>
        <el-table-column
                prop="paicStatus"
                label="是否排产"
                width="300">
        </el-table-column>
        <el-table-column
                label="操作"
                width="300">
          <template slot-scope="scope">
            <el-button @click="resource" type="text" size="small">选择排产</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-col :span="10">  &nbsp  </el-col>
        <el-col :span="6">
          <el-pagination
                  :total="total"
                  :pagesize="pagesize"
          >
          </el-pagination>
        </el-col>
      </el-row>
      <div>
        <ResourcePcModal  ref="ResourcePcModal">
        </ResourcePcModal>
      </div>

      <div>

      </div>
    </el-main>
  </el-container>

</template>

<script>
  // @current-change="current_change"
  // import { postAction,getAction } from '../../api/manage'
  import ResourcePcModal  from '../views/ResourcePcModal'
  export default {
    components: {
      ResourcePcModal
    },
    methods: {
      handleClick(row) {
        console.log(row);
      },

      handleSelectionChange(val) {
        this.multipleSelection = val;
      },


      resource() {
        // alert(this.multipleSelection[0].paicStatus)
        this.$refs.ResourcePcModal.multipleSelection=this.multipleSelection
        console.log("UUUUUUUUUUUUUU")
        console.log(this.multipleSelection)
        // console.log(this.$refs.ResourcePcModal.multipleSelection)


        this.$refs.ResourcePcModal.open()
        // this.$router.push( {path:"/aps/dhtGant",params:{}})
        // this.$refs.ResourceModal.open()
      },

    },


    mounted() {


      let params = null;


      this.appHttp({
        url: this.appHttp.adornAppUrl('productionordermodel/listmodel'),
        method: 'get',
        params: this.appHttp.adornParams({
          // 'current': this.current,
        })
      }).then(({data}) => {


          this.tableData = data
          this.total = this.tableData.length
          console.log(this.tableData)
          for (let i = 0; i < this.tableData.length; i++) {

            if (this.tableData[i].getKey = "paicStatus") {

              switch (this.tableData[i].paicStatus) {

                case '1':
                  this.tableData[i].paicStatus = "优先级优先"
                  continue
                case '0':
                  this.tableData[i].paicStatus = "未排产"
                  continue
                case '2':
                  this.tableData[i].paicStatus = "最少超期"
                  continue
                case '3':
                  this.tableData[i].paicStatus = "最少等待时间"
                  continue
              }
            }
        }

      })


    },


    data() {
      return {
        multipleSelection: [],
        pagesize:10,
        currentRowIndex:'',
        currentPage:1,
        total: 0,
        ipagination:{
          current: 1,
          pageSize: 15,
          pageSizeOptions: ['10', '20', '30'],
        },
        tableData: []
      }
    }
  }
</script>
