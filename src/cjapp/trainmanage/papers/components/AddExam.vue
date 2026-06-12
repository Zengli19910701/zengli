<template>
  <el-dialog
    :title="'上传题库'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1200px"
    height="1000px"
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
        <!-- <el-col :span="3">
          <el-button v-show="!iscz" type="primary" icon="el-iocn-upload2" round size="mini" style="margin-right: 20px;" @click="setData()">导入数据保存</el-button>
        </el-col> -->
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
      :data="dataList"
    >
      <vxe-table-column
        title="序号"
        type="seq"
        width="50"
        fixed="left"
      ></vxe-table-column>
      <vxe-table-column
        title="试题编号"
        field="id"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="试题内容"
        field="content"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="选项A"
        field="typea"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="选项B"
        field="typeb"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="选项C"
        field="typec"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="选项D"
        field="typed"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="试题类型"
        field="type"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="答案"
        field="ans"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="备注"
        field="bz"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="权重"
        field="qz"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="命中次数"
        field="cs"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="题号"
        field="xh"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="题目主题"
        field="topic"
        :show-overflow-tooltip="true"
        min-width="80"
      >
      </vxe-table-column>
      <vxe-table-column
        title="试题编号"
        field="topicId"
        :show-overflow-tooltip="true"
        min-width="80"
        v-if="false"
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
  name: "AddExam",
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

      formInline: {
        kctype: "",
        plate: "",
        type: "",
      },
      kctypeoptions: [{ id: 1, name: "内部" }, { id: 2, name: "外部" }],
      //试题类别
      plateoptions: [
        { plateId: 1, plateName: "党建" },
        { plateId: 2, plateName: "岗位素质" },
        { plateId: 3, plateName: "质量" },
      ],
      //试题类别
      typeoptions: [
        { id: "单选题", name: "单选题" },
        { id: "多选题", name: "多选题" },
        { id: "判断题", name: "判断题" },
      ],
    };
  },
  methods: {
    //初始化
    init(id) {
      console.log(id);
      //获取试题类别
      this.getplateoptions();
      this.visible = true;
    },
    //获取试题类别
    getplateoptions() {
      this.appHttp({
        url: this.appHttp.adornAppUrl(
          "/trainmanage/coursemanage/getplateoptions"
        ),
        methods: "get",
      }).then(({ data }) => {
        console.log(data);
        if (data && data.code === 40000) {
          this.plateoptions = data.instance;
        }
      });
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
      console.log(11, rawFile);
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
            console.log(this.dataList);
            // if(params[0].dataList[0].projectName == undefined || params[0].dataList[0].projectName == undefined){
            //   for(let i = 0; i < params[0].dataList.length;i++){
            //     this.dataList[i].projectId = params[0].dataList[i].项目id
            //     this.dataList[i].projectNumber = params[0].dataList[i].项目编号
            //     this.dataList[i].projectName = params[0].dataList[i].项目名称
            //   }
            // }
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
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/exam/Allupdate"),
        method: "post",
        data: this.appHttp.adornParams(this.$refs.dataTable.data),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refreshDataList");
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
  },
};
</script>
