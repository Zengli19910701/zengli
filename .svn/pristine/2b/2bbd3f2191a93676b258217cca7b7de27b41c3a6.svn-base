<template>
  <article>
    <single-page v-show="visible">
      <div slot="header">
        <div style="height: 15px"></div>
        <div style="width: 450px">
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
                :limit="1"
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
          </el-form>
        </div>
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
        <vxe-table-column
          title="路径"
          field="filePath"
          :show-overflow-tooltip="true"
        >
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
              @click="downloadHandle(scope.row.filePath)">下载
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id)">删除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
import { slice } from "xe-utils";
import scrollIntoView from "../../../../platform/vendor/elementui/utils/scroll-into-view";
export default {
  name: "up-down-file",
  data() {
    return {
      messageBox: null,
      visible: false,
      dataForm: {
        file: "",
      },
      formInline: {
        fileName: "",
        fjMainid: "",
        gdzcbh: "",
      },
      uploadUrl: "",
      fileList: [],
      currentFile: [],
      dataList: [{ fileName: "222", fileType: "333", filePath: "111" }],
      current: 1,
      size: 10,
      total: 0,
      dataListLoading: false,
      dataListSelectionsId: '',
    };
  },
  props: {
    id: String,
    gdzcbh: String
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

      this.formInline.fjMainid = this.id;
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
    handleRemove(file,fileList){
      this.currentFile = this.currentFile.filter(function(item){
        return item.name != file.name
      })
    },
    handExceed(file,fileList){
      this.$message.warning(`当前限制选择1个文件、本次选择了${file.length}个文件、共选择了${fileList.length+1}个文件`);
    },

    //上传
    submitUpload() {
      if(this.currentFile.length === 0){
        this.$message.warning(`当前选择了0个文件`);
        return;
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      let formDate = new FormData();
      formDate.append("userId", this.userInfo.user.userName);
      formDate.append("fjmainid", this.formInline.fjMainid);
      formDate.append("gdzcbh", this.gdzcbh);
      //防止重名文件冲突上传之前校验
      let data;
      let data1;
      for (data in this.currentFile) {
        for (data1 in this.dataList) {
          if(this.dataList[data].fileName+this.dataList[data].fileType == this.currentFile[data].raw.name){
              this.$message.warning(`当前上传文件名与列表中文件重名，请更改文件名！`);
              return;
          }
        }
      }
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
      const f =filePath.replaceAll(/\+/g,'%20')
      this.appHttp({
        url: this.appHttp.adornAppUrl("/technology/download"),
        method: "get",
        responseType: 'blob',
        params: this.appHttp.adornParams({
          filePath: f,
        }),
      }).then(( res ) => {
        const content = res.data;
        const blob = new Blob([content], { type: "application/octet-stream" });
        console.log(blob);
        const fileName = filePath.slice(filePath.lastIndexOf("\\")+1,filePath.length)
        // const fileName = res.header["content-disposition"]
        //   .split(";")[1]
        //   .split("=")[1];
        if ("download" in document.createElement("a")) {
          const elink = document.createElement("a");
          elink.download = fileName.substring(36,fileName.length);
          // elink.download = fileName;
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
    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id) {
        let ids = isAloneDelete ? [id] : this.dataListSelectionsId
        this.$confirm('p', '提示', {
            message: `
                <p style="word-wrap:break-word">
                您确定要删除该条附件记录?
                </p>
            `,
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            this.appHttp({
                url: this.appHttp.adornAppUrl('/technology/delete'),
                method: 'delete',
                data: this.appHttp.adornParams(ids, false)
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
                } else {
                    this.messageBox && this.messageBox.close()
                    this.messageBox = this.$message.error(data.msg)
                }
            })
        }).catch(() => {
        })
    },
  },
};
</script>


