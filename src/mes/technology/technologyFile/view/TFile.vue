<template>
  <article>
    <single-page>
      <div slot="header">
        <div style="height: 15px"></div>
        <div style="width: 500px">
          <el-form
            :model="dataForm"
            ref="dataForm"
            label-position="right"
            label-width="120px"
            status-icon
          >
            <el-row>
              <el-upload
                name="file"
                :action="uploadUrl"
                :file-list="fileList"
                :on-change="handleChange"
                :on-remove="handleRemove"
                :on-exceed="handExceed"
                multiple
                :limit="3"
                :auto-upload="false"
              >
                <el-button size="small" slot="trigger" type="primary"
                  >选择文件</el-button
                >
                <el-button
                  style="margin-left: 15px"
                  type="success"
                  @click="submitUpload"
                  >上传</el-button
                >
              </el-upload>
            </el-row>
            <!-- <el-row>
               <el-upload
               class="upload"
               name="file"
                :show-file-list="false"
                :action="uploadUrl">
              <el-button size="small" type="primary" >啊啊啊</el-button>
            </el-upload>
            </el-row> -->
          </el-form>
        </div>

        <el-form :inline="true" :model="formInline">
          <div style="height: 13px;"></div>
          <el-form-item style="margin-left:16px" label="文件名称:">
            <el-input
              clearable
              v-model="formInline.fileName"
              placeholder="请输入文件名称"
            ></el-input>
          </el-form-item>

          <el-button size="mini" type="primary" @click="onSubmit"
            >查询</el-button
          >
          <el-button type="primary" size="mini" @click="refresh()"
            >重置
          </el-button>
        </el-form>
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          title="序号"
          type="seq"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column title="ID" field="id" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="名称"
          field="fileName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="类型"
          field="fileType"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column title="路径">
          <template slot-scope="scope">
            <el-popover placement="right" trigger="hover">
              <img :src="scope.row.fileAaa" style="max-width:800px;max-height:1600px"/>
              <img slot="reference" :src="scope.row.fileAaa" style="max-width:30px;max-height:50px">
            </el-popover>
            
          </template>
        </vxe-table-column>

        <vxe-table-column
          title="日期"
          field="fileDate"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="文件大小"
          field="fileSize"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="上传者"
          field="userName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          title="下载"
          width="150px"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="downloadHandle(scope.row.filePath)"
              >下载</el-button
            >
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>

<script>
import { slice } from "xe-utils";
import scrollIntoView from "../../../../platform/vendor/elementui/utils/scroll-into-view";
export default {
  name: "TFile",
  data() {
    return {
      fit: ["fill", "contail", "cover", "none", "scale-down"],
      messageBox: null,
      dataForm: {
        file: "",
      },
      formInline: {
        fileName: "",
      },
      uploadUrl: "",
      fileList: [],
      currentFile: [],
      dataList: [{ fileName: "222", fileType: "333", filePath: "111" }],
      current: 1,
      size: 10,
      total: 0,
      dataListLoading: false,
    };
  },

  created() {
    (this.uploadUrl = this.appHttp.adornAppUrl("/technology/b")),
      this.getDataList();
  },
  methods: {
    refresh() {},
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    onSubmit() {
      this.getDataList();
    },
    getDataList() {
      var json = JSON.stringify(this.formInline);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/technology/getFileList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page.records !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    handleChange(file, fileList) {
      this.currentFile.push(file);
    },
    handleRemove(file, fileList) {
      this.currentFile = this.currentFile.filter(function (item) {
        return item.name != file.name;
      });
    },
    handExceed(file, fileList) {
      this.$message.warning(
        `当前限制选择3个文件、本次选择了${file.length}个文件、共选择了${
          fileList.length + 1
        }个文件`
      );
    },

    //上传
    submitUpload() {
      if (this.currentFile.length === 0) {
        this.$message.warning(`当前选择了0个文件`);
        return;
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      let formDate = new FormData();
      formDate.append("userId", this.userInfo.user.userName);
      formDate.append("fjmainid", '');
      formDate.append("gdzcbh", '');
      let key;
      for (key in this.currentFile) {
        formDate.append("currentFile", this.currentFile[key].raw);
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/technology/update"),
        method: "post",
        data: formDate,
      }).then(({ data }) => {
        console.log(data);
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "文件上传成功",
            type: "success",
            //duration: 1500,
            onClose: () => {},
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.fileList = [];
        this.currentFile = [];
        this.getDataList();
      });
    },
    //下载
    downloadHandle(filePath) {
      const f = filePath.replaceAll(/\+/g, "%20");
      this.appHttp({
        url: this.appHttp.adornAppUrl("/technology/download"),
        method: "get",
        responseType: "blob",
        params: this.appHttp.adornParams({
          filePath: f,
        }),
      }).then((res) => {
        const content = res.data;
        const blob = new Blob([content], { type: "application/octet-stream" });
        console.log(blob);
        const fileName = filePath.slice(
          filePath.lastIndexOf("\\") + 1,
          filePath.length
        );
        // const fileName = res.header["content-disposition"]
        //   .split(";")[1]
        //   .split("=")[1];
        if ("download" in document.createElement("a")) {
          const elink = document.createElement("a");
          elink.download = fileName;
          elink.style.display = "none";
          elink.href = URL.createObjectURL(blob);
          document.body.appendChild(elink);
          elink.click();
          URL.revokeObjectURL(elink.href);
          document.body.removeChild(elink);
        } else {
          alert("下载异常！请联系管理员");
        }
      });
    },
  },
};
</script>


