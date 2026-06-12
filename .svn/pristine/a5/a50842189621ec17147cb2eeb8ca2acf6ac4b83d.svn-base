<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="库房类别" prop="WHID">
                <el-select
                  v-model="formDataList.WHID"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择库房"
                  size="small"
                  @change="selectWHID"
                >
                  <el-option label="材料库" value="4"></el-option>
                  <el-option label="成品/配套库" value="6"></el-option>
                  <el-option label="成品库" value="7"></el-option>
                  <el-option label="刀具工装库" value="8"></el-option>
                  <el-option label="设备备件库" value="9"></el-option>
                  <el-option label="半成品库" value="11"></el-option>
                  <el-option label="废品库" value="14"></el-option>
                  <el-option label="售后备件库" value="17"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="库位编码" prop="PSNAME">
                <el-input
                  clearable
                  v-model="formDataList.PSNAME"
                  placeholder="输入库位编码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库位名称" prop="PSDESC">
                <el-input
                  clearable
                  v-model="formDataList.PSDESC"
                  placeholder="输入库位名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="负责人" prop="WHUSER">
                <el-input
                  clearable
                  v-model="formDataList.WHUSER"
                  placeholder="输入负责人工号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                class="button"
                @click="onSubmit"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                >查 询
              </el-button>
              <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
              <br />
              <el-button
                type="primary"
                icon="el-icon-plus"
                round
                plain
                @click="addkw()"
                >新 增
              </el-button>
              <!-- <el-button
                type="primary"
                icon="el-icon-download"
                size="mini"
                round
                plain
                @click="download()"
                >下载模板
              </el-button> -->
              <!-- <el-upload
            action
            :on-change="onChange"
            :auto-upload="false"
            :show-file-list="true"
            :limit="1"
            :file-list="fileList"
            :headers="headers"
            style="display:inline-block;padding-left:10px"
          >
            <el-button
              type="primary"
              icon="el-icon-upload2"
              plain
              round
              size="mini"
              >批量导入
            </el-button>
          </el-upload> -->
            </div>
          </div>
        </el-form>
        <br />
      </div>

      <div slot="body">
        <vxe-toolbar
          style="padding: 10px 10px 0px 0px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
        <vxe-table
          ref="xTable"
          slot="body"
          align="center"
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          border
          :loading="dataListLoading"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          :data="dataList"
        >
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            title="id"
            field="id"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="ktype"
            field="ktype"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="agvlocation"
            field="agvlocation"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            field="department"
            title="部门编号"
            width="70"
          ></vxe-table-column>
          <vxe-table-column field="name" title="部门名称"></vxe-table-column>
          <vxe-table-column
            field="whname"
            title="库房类型"
            sortable
          ></vxe-table-column>
          <vxe-table-column
            field="whid"
            title="库房编号"
            width="74px"
          ></vxe-table-column>
          <vxe-table-column
            field="psname"
            title="库位编号"
            sortable
          ></vxe-table-column>
          <vxe-table-column field="psdesc" title="库位名称"></vxe-table-column>
          <vxe-table-column field="psnote" title="库位备注"></vxe-table-column>
          <vxe-table-column
            field="whuser"
            title="负责人"
            width="70"
          ></vxe-table-column>
          <!-- <vxe-table-column
          field="ps_desc"
          title="允许存放物料类别"
        ></vxe-table-column> -->
          <vxe-table-column
            field="maxqty"
            title="最大允许存放数量/批次"
          ></vxe-table-column>
          <vxe-table-column
            field="createman"
            title="创建人"
            width="70"
          ></vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="修改"
                icon="el-icon-edit"
                @click="editkw(scope.row)"
                >修改
              </el-button>
              <el-button
                size="mini"
                type="text"
                title="删除"
                icon="el-icon-delete"
                @click="deleteHandle(scope.row.id, scope.row.createman)"
                >删除
              </el-button>
            </template>
          </vxe-table-column></vxe-table
        ><vxe-pager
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
      </div>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/AddstorageMaintenance";
import * as XLSX from "xlsx";

export default {
  name: "storageMaintenance",
  data() {
    return {
      userInfo: "",
      formDataList: {
        WHID: "",
        PSNAME: "",
        PSDESC: "",
        WHUSER: "",
      },
      dataList: [],
      headers: { "Content-Type": "multipart/form-data" },
      fileType: ["xls", "xlsx"],
      filename: "",
      fileList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      tableData: [],
      tableHead: [],
    };
  },
  created() {
    this.getDataList();
  },
  components: {
    addOrUpdate,
  },
  methods: {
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

    //根据条件查询库位信息表
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/storageMaintenance"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.records;
            this.total = data.map.total;
            //console.log("data:" + JSON.stringify(data));
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
          this.total = 0;
        }
        this.dataListLoading = false;
      });
    },

    //提交查询
    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    //下载数据模板
    download() {
      var a = document.createElement("a");
      a.href = "http://127.0.0.1:2100/znzz-szf-a/MMaintenance/download";
      a.click();
    },

    //新增库位
    addkw() {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init("0", "");
      });
    },

    //修改库位
    editkw(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (row.createman != this.userInfo.user.userName) {
        this.$message.error("只能修改本账号创建的数据。");
        return;
      } else {
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init("1", row);
        });
      }
    },

    //上传前校验
    beforeUpload(file) {
      if (file.type != "" || file.type != null || file.type != undefined) {
        //截取文件后缀,判断文件类型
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
          this.$message.error("上传的文件格式不正确!");
          return false;
        }
      }
    },

    //点击 批量导入 按钮
    onChange(file, fileList) {
      //保留原始文件名称
      this.filename = file.name;
      //如果文件名太长，截取显示
      var fn = file.name;
      if (fn.length > 10) {
        var hzwz = fn.lastIndexOf(".");
        var hz = fn.substr(hzwz);
        fn = fn.slice(0, 8) + "***" + hz;
        file.name = fn;
      }
      // console.log(file, fn);
      if (this.beforeUpload(file)) {
        this.readExcel(file);
      }
    },

    //读取Excel数据
    readExcel(rawFile) {
      const fileReader = new FileReader();
      // console.log("rawFile:" + JSON.stringify(rawFile));
      fileReader.onload = (ev) => {
        try {
          const data = ev.target.result;
          //console.log("data:" + JSON.stringify(data));
          const workbook = XLSX.read(data, { type: "binary" });
          const params = [];
          //取对应表生成JSON表格内容
          workbook.SheetNames.forEach((item) => {
            params.push({
              name: item,
              dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
            });
            this.tableData.push(
              XLSX.utils.sheet_to_json(workbook.Sheets[item])
            );
          });

          // console.log(
          //   "params[0].dataList:" + JSON.stringify(params[0].dataList)
          // );
          this.upload(params[0].dataList);
          //表头无合并情况
          if (this.tableData.length > 0) {
            //获取Excel中第一个表格数据tableData[0][0],并且将表头提取出来
            for (const key in this.tableData[0][0]) {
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

    //数据传递到后台
    upload(datalist) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("storageMaintenance/upload"),
        method: "post",
        data: this.appHttp.adornParams(datalist),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //选择下拉框
    selectWHID(val) {
      this.WHID = val;
    },

    //删除操作
    deleteHandle(id, createman) {
      let ids = id;
      if (ids == null || ids == "") {
        this.$message.error("删除失败，无法获取ID，请联系管理员处理。");
        return;
      }
      if (createman != this.userInfo.user.userName) {
        this.$message.error("只能删除本账号创建的数据。");
        return;
      }
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对库位信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/storageMaintenance"),
            method: "delete",
            data: this.appHttp.adornParams(ids),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "操作成功",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },
  },
};
</script>

<style scoped>
.textinput {
  width: 170px;
}
.button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
</style>