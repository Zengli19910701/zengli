<template>
  <el-dialog
    :title="'章节目录'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1000px"
    append-to-body>
    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="formInline">
            <div style="display: flex;">
              <el-form-item label="文件名称：">
                  <el-input clearable v-model="formInline.fileName" placeholder="请输入文件名称"></el-input>
              </el-form-item>
              <el-button size="mini" type="primary" style="height: 31.6px;" @click="getDataList">查询</el-button>
              <el-button size="mini" type="primary" style="height: 31.6px;" @click="refresh()">刷新</el-button>
              <div style="display: flex;margin-left: 30px;">
                <el-upload
                  name="file"
                  :action="uploadUrl"
                  :file-list="fileList"
                  :on-change="handleChange"
                  :on-remove="handleRemove"
                  :on-exceed="handleExceed"
                  multiple
                  :limit="3"
                  :auto-upload="false">
                    <el-button size="small" slot="trigger" type="primary">点击选择上传文件</el-button>
                </el-upload>
                <el-button size="mini" type="success" style="height: 31.6px;" @click="submitUpload">上传</el-button>
              </div>
            </div>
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
        <vxe-table-column title="ID" field="fileId" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="名称" field="fileName" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="类型" field="fileType" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="路径" field="fileUrl" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="下载" fixed="right" header-align="center" align="center" width="150px">
            <template slot-scope="scope">
                <el-button size="mini" type="primary" @click="downloadHandle(scope.row.fileUrl)">下载</el-button>
                <el-button size="mini" type="primary" @click="deleteHandle(true,scope.row.fileId,scope.row.fileName)">删除</el-button>
            </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
        slot="footer"
        style="width: 936px;"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <!-- <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button> -->
      </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "FileChildren",
  data() {
    return {
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      current: 1,
      size: 10,
      total: 0,
      dataListLoading: false,

      dataList: {
        fileId: "",
        fileName:"",
        fileType:"",
        fileUrl:"",
        fileParent:""
      },
      formInline:{
        fileName: "",
        fileParent:""
      },
      uploadUrl: '',
      fileList: [],
      currentFile: [],
    }
  },
  methods: {
    init(id) {
      this.formInline.fileParent = id
      this.visible = true
      this.getDataList()
    },
    getDataList(){
        var json = JSON.stringify(this.formInline);
        this.dataList = []
        this.dataListLoading = true
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Children/Children'),
            method: 'get',
            params: this.appHttp.adornParams({
                current: this.current,
                size: this.size,
                searchModel: json
            })
        }).then(({data}) => {
            console.log("标准化手册-章节目录：",data);
            if (data && data.code === 40000) {
                if (data.page !== undefined) {
                    this.dataList = data.page.records
                    this.total = data.page.total
                } else {
                    this.dataList = []
                    this.total = 0
                }
            } else {
            this.dataList = []
            }
            this.dataListLoading = false
        })
    },
    refresh(){
        this.formInline.fileName = ''
        this.getDataList();
    },
    //每页数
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
    handleChange(file,fileList){
        this.currentFile.push(file);
    },
    handleRemove(file,fileList){
        this.currentFile = this.currentFile.filter(function (item) {
            return item.name != file.name;
        });
    },
    handleExceed(file,fileList){
        this.$message.warning(
            `当前限制选择3个文件、本次选择了${file.length}个文件、共选择了${fileList.length+1}个文件`
        );
    },
    //上传
    submitUpload(){
        if(this.currentFile.length === 0){
            this.$message.warning(`当前选择了0个文件`);
            return;
        }
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        let formDate = new FormData();
        formDate.append("userId",this.userInfo.user.userName);
        formDate.append("fjmainid",'');
        formDate.append("fileAaa",this.formInline.fileParent);
        // formDate.append("userId",this.userInfo.user.userName);
        let key;
        for (key in this.currentFile){
            formDate.append("currentFile",this.currentFile[key].raw);
        }
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Children/update'),
            method: 'post',
            data: formDate
        }).then(({data}) => {
            console.log(data);
            if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message({
                message: '文件上传成功',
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
            this.fileList = [];
            this.currentFile = [];
            this.getDataList();
        });
    },
    //下载
    downloadHandle(filePath){
        const f = filePath.replaceAll(/\+/g,"%20");
        this.appHttp({
            url: this.appHttp.adornAppUrl('/Children/download'),
            method: 'get',
            responseType: "blob",
            params: this.appHttp.adornParams({
                filePath: f,
            })
        // }).then(({res}) => {
        }).then(res => {
            console.log(res);
            const content = res.data;
            const blob = new Blob ([content], {type:"application/octet-stream"});
            console.log("blob：",blob);
            const fileName = filePath.slice(
              filePath.lastIndexOf("\\")+1,
              filePath.length
            );

            if("download" in document.createElement("a")){
              const elink = document.createElement("a");
              elink.download = fileName;
              elink.style.display = "none";
              elink.href = URL.createObjectURL(blob);
              document.body.appendChild(elink);
              elink.click();
              URL.revokeObjectURL(elink);
              document.body.removeChild(elink);
            }else{
              alert("下载异常！请联系管理员")
            }

            
        })
    },
    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
        let ids = isAloneDelete ? [id] : this.dataListSelectionsId
        let names = isAloneDelete ? [name] : this.dataListSelectionsName
        this.$confirm('p', '提示', {
            message: `
                            <p style="word-wrap:break-word">
                            您确定要对文件名称为&nbsp ${names.join(', ')} &nbsp的文件进行删除操作?
                            </p>
                        `,
            dangerouslyUseHTMLString: true,
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            this.appHttp({
            url: this.appHttp.adornAppUrl('/Children/delete'),
            method: 'delete',
            data: this.appHttp.adornParams(ids)
            }).then(result => {
            let data = result.data
            console.log(data);
            if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message({
                    message: '操作成功',
                    type: 'success',
                    //duration: 1500,
                    onClose: () => {}
                })
                this.getDataList()
            } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
            }
            })
        }).catch(() => {
        })
    }  
  }
}
</script>