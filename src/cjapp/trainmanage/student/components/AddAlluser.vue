<template>
  <el-dialog
    :title="'按工号批量导入人员'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800px"
    append-to-body
  >
    <el-form :model="dataForm" ref="dataForm" label-width="120px">
      <el-row>
        <el-col :span="3">
          <el-upload
            action
            :on-change="onChange"
            :auto-upload="false"
            :show-file-list="true"
            :limit="1"
            :file-list="fileList"
            :headers="headers"
          >
            <el-button type="primary" icon="el-iocn-upload2" round size="mini"
              >导入数据</el-button
            >
          </el-upload>
        </el-col>
        <el-col :span="3">
          <el-button size="mini" style="margin-right: 20px;" @click="refresh()">刷新</el-button>
          <!-- <el-button v-show="!iscz" type="primary" icon="el-iocn-upload2" round size="mini" style="margin-right: 20px;" @click="setData()">导入数据保存</el-button> -->
        </el-col>
      </el-row>
    </el-form>
    <vxe-table
      ref="dataTable"
      align="center"
      size="small"
      show-overflow
      :print-config="{}"
      :export-config="{}"
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      max-height="300px"
      :data="dataList"
    >
      <vxe-table-column
        title="序号"
        type="seq"
        width="50"
        fixed="left"
      ></vxe-table-column>
      <vxe-table-column
        title="角色id"
        field="trainroleId"
        :show-overflow-tooltip="true"
        min-width="80"
        v-if="false"
      >
      </vxe-table-column>
      <vxe-table-column
        title="人员工号"
        field="usernum"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
    </vxe-table>

    <span slot="footer" class="dialog-footer">
      <el-button v-show="!iscz" type="primary" @click="setData()"
        >确认</el-button
      >
      <el-button @click="visible = false">取消</el-button>
    </span>
  </el-dialog>
</template>
​
<script>
import * as XLSX from "xlsx";

export default {
  name: "AddAlluser",
  data() {
    return {
      visible: false,
      dataForm: {},
      dataList: [],

      //批量导入
      headers: { "Content-Type": "muiltipart/form-data" },
      fileType: ["xls", "xlsx"],
      filename: "",
      fileList: [],
      //操作栏显示
      iscz: true,

      //角色id
      trainroleId: '',
    };
  },
  methods: {
    //初始化
    init(id) {
      // console.log(id);
      this.trainroleId=id;
      this.visible = true;
    },
    //刷新
    refresh() {
      this.dataList= [];
      this.fileList= [];
    },
    //点击 批量导入 按钮
    onChange(file, fileList) {
      this.iscz = false;
      //保留原始文件名
      this.filename = file.name;
      //如果文件名太长，截取显示
      var fn = file.name;
      if (fn.length > 10) {
        var hzwz = fn.lastIndexOf(".");
        var hz = fn.substr(hzwz);
        fn = fn.slice(0, 8) + "***" + hz;
        file.name = fn;
      }
      if (this.beforeUpload(file)) {
        this.readExcel(file);
      }
    },
    //上传前校验
    beforeUpload(file) {
      if (file.type != "" || file.type != null || file.type != undefined) {
        //截取文件后缀，判断文件类型
        const FileExt = this.filename.replace(/.+\./, "").toLowerCase();
        //计算文件大小，并限制5M以内
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isLt5M) {
          this.$message.error("上传文件大小不能超过5M");
          return false;
        }
        //如果文件类型不在允许上传的范围内，不允许上传
        if (this.fileType.includes(FileExt)) {
          return true;
        } else {
          this.$message.error("上传的文件格式不对");
          return false;
        }
      }
    },
    //读取Excel数据
    readExcel(rawFile) {
      const fileReader = new FileReader();
      fileReader.onload = (ev) => {
        try {
          const data = ev.target.result;
          const workbook = XLSX.read(data, { type: "binary" });
          const params = [];
          //取对应表生成JSON表格内容
          workbook.SheetNames.forEach((item) => {
            params.push({
              name: item,
              dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
            });
            console.log(1, XLSX.utils.sheet_to_json(workbook.Sheets[item]));
            //获取xlsx数据，判断是否重复
            this.dataList = params[0].dataList;
            if(params[0].dataList.length>0){
              for(let i = 0; i < params[0].dataList.length;i++){
                this.dataList[i].trainroleId = this.trainroleId
                this.dataList[i].usernum = params[0].dataList[i].工号
              }
            }
          });
          this.upload(params.dataList);
          //表头无合并情况
          if (this.dataList.length > 0) {
            //获取Excel中第一个表格数据tableData[0][0]，并且把表头提前出来
            for (const key in this.dataList[0][0]) {
              this.tableHead.push(key);
            }
          }
        } catch (e) {
          console.log("error" + e);
          return false;
        }
      };
      fileReader.readAsBinaryString(rawFile.raw);
    },
    //批量导入数据保存
    setData() {
      this.dataListLoading = true;
      let usernumList = [];
      this.$refs.dataTable.data.forEach((item, index) => {
        usernumList.push(item.usernum);
      });
      // 将usernumList数组转换为一个字符串
      const userListStr = usernumList.join(',');
      // console.log(1234,usernumList);

      this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/student/addALLStudentRole'),
          method: 'post',
          data: this.appHttp.adornData({
            'trainroleId': this.trainroleId,
            'userList': userListStr
          })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: 'success',
              duration: 1500
            });
            this.visible = false;
            this.$emit("refreshDataList");
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg)
          }
        })
    },
  },
};
</script>
