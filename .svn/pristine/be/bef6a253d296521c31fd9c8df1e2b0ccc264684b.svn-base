<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form
          :inline="true"
          :rules="dataRule"
          :model="formDataList"
          label-width="88px"
        >
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <div style="margin-left: 15px">
                <el-form-item label="物料类别" prop="wllb">
                  <el-select
                    clearable
                    v-model="formDataList.wllb"
                    filterable
                    default-first-option
                    placeholder="选择物料类别"
                    size="small"
                    @change="selectwllb"
                  >
                    <el-option label="材料" value="4"></el-option>
                    <el-option label="成品/配套件" value="6"></el-option>
                    <el-option label="刀具工装" value="8"></el-option>
                    <el-option label="半成品" value="11"></el-option>
                    <el-option label="设备备件" value="9"></el-option>
                    <el-option label="废品" value="14"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="存放地点" prop="PSNOTE">
                  <el-select
                    clearable
                    v-model="formDataList.PSNOTE"
                    filterable
                    default-first-option
                    placeholder="选择存放地点"
                    size="small"
                    @change="selectpsNote"
                    :disabled="psNoteable"
                  >
                    <el-option
                      v-for="item in psNoteData"
                      :key="item.PSNOTE"
                      :label="item.PS_NOTE"
                      :value="item.PSNOTE"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="业务类型" prop="OUTSTATUS">
                  <el-select
                    clearable
                    v-model="formDataList.OUTSTATUS"
                    filterable
                    default-first-option
                    placeholder="选择业务类型"
                    size="small"
                    @change="selectOUTSTATUS"
                  >
                    <el-option label="常规入库" value="0"></el-option>
                    <el-option label="领料入库" value="7"></el-option>
                    <el-option label="归还入库" value="4"></el-option>
                    <el-option label="完工入库" value="9"></el-option>
                    <el-option label="流转入库" value="8"></el-option>
                    <el-option label="修磨入库" value="6"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="接收人" prop="FSUSER">
                  <el-select
                    clearable
                    v-model="formDataList.FSUSER"
                    filterable
                    default-first-option
                    placeholder="入库接收人"
                    size="small"
                    :filter-method="filterCheck"
                    collapse-tags
                  >
                    <el-option
                      v-for="item in FSUserData30"
                      :key="item.FSUSER"
                      :label="item.FSUSERN"
                      :value="item.FSUSER"
                    >
                    </el-option>
                    <el-option
                      v-if="
                        FSUserData30.length === 30 && FSUserData.length > 30
                      "
                      value="tip"
                      disabled
                    >
                      <span class="gray">只显示前30条数据,更多请输入查询</span>
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="批次号" prop="OLCodice">
                  <el-input
                    clearable
                    v-model="formDataList.OLCodice"
                    placeholder="输入批次号"
                  >
                  </el-input
                ></el-form-item>

                <el-form-item label="入库库位" prop="PSNAME">
                  <el-select
                    style="width: 260px"
                    clearable
                    v-model="formDataList.PSNAME"
                    filterable
                    default-first-option
                    placeholder="选择入库库位"
                    size="small"
                    @change="selectpsName"
                    :disabled="psNameable"
                    :filter-method="filterCheckps"
                    collapse-tags
                  >
                    <el-option
                      v-for="item in psNameData30"
                      :key="item.PSNAME"
                      :label="item.PSNAME"
                      :value="item.PSNAME"
                    >
                    </el-option>
                    <el-option
                      v-if="
                        psNameData30.length === 30 && psNameData.length > 30
                      "
                      value="tip"
                      disabled
                    >
                      <span class="gray">只显示前30条数据,更多请输入查询</span>
                    </el-option>
                  </el-select>
                </el-form-item>

                <el-form-item label="条/二维码" prop="erpCode">
                  <el-input
                    clearable
                    v-model="formDataList.erpCode"
                    placeholder="输入条码/二维码"
                  >
                  </el-input>
                </el-form-item>
                <el-form-item label="入库数量" prop="qty">
                  <el-input
                    clearable
                    v-model="formDataList.qty"
                    placeholder="请输入入库数量"
                  >
                  </el-input>
                </el-form-item>
                <!-- <el-form-item label="批次号" prop="OLCodice">
            <el-input
              
              clearable
              v-model="formDataList.OLCodice"
              
              placeholder="请输入批次号"
            >
            </el-input
          ></el-form-item> -->
                <el-button
                  type="primary"
                  class="button2"
                  style="color: #fff; margin-left: 40px"
                  round
                  @click="onPreSubmit()"
                >
                  保 存
                </el-button>
                <el-button
                  type="primary"
                  style="color: #fff; margin-bottom: 10px"
                  @click="onSubmit()"
                  >提交入库单
                </el-button>
              </div>
              <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
              <br />
              <el-button type="primary" plain size="mini" @click="deletepl()"
                >批量撤销
              </el-button>

              <div>
                <br />
                <el-collapse slot="body" v-model="activeName">
                  <el-collapse-item
                    style="padding-left: 10px; background-color: white"
                    title="扩展信息"
                    name="1"
                  >
                    <el-form-item label="托盘号" prop="TP">
                      <el-input
                        clearable
                        v-model="formDataList.TP"
                        placeholder="请输入托盘号"
                      >
                      </el-input
                    ></el-form-item>
                    <el-form-item label="起始地点" prop="STARTPOSITION">
                      <el-input
                        clearable
                        v-model="formDataList.STARTPOSITION"
                        placeholder="请输入起始地点"
                      >
                      </el-input
                    ></el-form-item>
                    <el-form-item label="转运工具" prop="TOOL">
                      <el-select
                        clearable
                        v-model="formDataList.TOOL"
                        filterable
                        default-first-option
                        placeholder="请选择转运工具"
                        size="small"
                        @change="selectTOOL"
                      >
                        <el-option label="手推车" value="手推车"></el-option>
                        <el-option label="平板车" value="平板车"></el-option>
                        <el-option label="电瓶车" value="电瓶车"></el-option>
                        <el-option label="叉车" value="叉车"></el-option>
                        <el-option label="行车" value="行车"></el-option>
                        <el-option label="值班车" value="值班车"></el-option>
                        <el-option label="人工" value="人工"></el-option>
                        <el-option label="其他" value="其他"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
          </div>
        </el-form>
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
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
        >
          <vxe-table-column type="checkbox" width="40" />
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="coDescom"
            :show-overflow-tooltip="true"
            min-width="2%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="条码/二维码"
            field="erpCode"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="wsId"
            field="wsId"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column title="olcodice" field="olcodice" :visible="false">
          </vxe-table-column>
          <vxe-table-column
            title="物料类别"
            field="wllb"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料名称"
            field="arDesart2"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料编码"
            field="mnum"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="规格型号"
            field="virtualGGXH"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="零件图号"
            field="arCodice"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="业务类型"
            field="outstatus"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="存放地点"
            field="psNote"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="入库库位"
            field="psName"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="入库数量"
            field="qty"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="转运工具"
            field="tool"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="接收人"
            field="fsuser"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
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
                @click="zbHandle(scope.row)"
                >修改
              </el-button>
              <el-button
                size="mini"
                type="text"
                title="撤销"
                icon="el-icon-refresh-left"
                @click="deleteHandle(true, scope.row.wsId, scope.row.erpCode)"
                >撤销
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
      </div>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/materialInWin";

export default {
  name: "materialIn",
  data() {
    return {
      psNoteData: [],
      FSUserData: [],
      FSUserData30: [],
      psNameData: [],
      psNameData30: [],
      psNoteable: true,
      psNameable: true,
      formDataList: {
        wllb: "",
        PSNOTE: "",
        OUTSTATUS: "",
        FSUSER: "",
        PSNAME: "",
        erpCode: "",
        qty: "",
        OLCodice: "",
        TP: "",
        STARTPOSITION: "",
        TOOL: "",
      },
      activeName: ["model"],
      dataList: [],
      //勾选传到后台的数据
      paramss: [],
      paramssid: "",
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataRule: {
        wllb: [
          { required: true, message: "物料类别不能为空", trigger: "blur" },
        ],
        PSNOTE: [
          { required: true, message: "存放地点不能为空", trigger: "blur" },
        ],
        OUTSTATUS: [
          { required: true, message: "业务类型不能为空", trigger: "blur" },
        ],
        FSUSER: [
          { required: true, message: "接收人不能为空", trigger: "blur" },
        ],
        PSNAME: [
          { required: true, message: "入库库位不能为空", trigger: "blur" },
        ],
        erpCode: [{ required: true, message: "条码不能为空", trigger: "blur" }],
        qty: [{ required: true, message: "数量不能为空", trigger: "blur" }],
      },
    };
  },
  components: {
    addOrUpdate,
  },
  created() {
    this.getDataList();
    this.getFSUserData();
    this.getOne();
  },
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramssid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssid.push(val.records[i].wsId);
      }
      this.paramss = val.records;
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.formDataList.wllb,
          psNote: this.formDataList.PSNOTE,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.preList;
            // this.psNoteData = data.map.psNotelist;
            // this.psNameData = data.map.FSUsernlist;
            // this.FSUserData = data.map.psNamelist;
            // console.log(
            //   "1111111this.dataList:" + JSON.stringify(this.dataList)
            // );
            // console.log("this.dataList:" + JSON.stringify(this.FSUserData));
          } else {
            this.dataList = [];
            // this.psNoteData = [];
            // this.psNameData = [];
            // this.FSUserData = [];
          }
        } else {
          this.dataList = [];
          // this.psNoteData = [];
          // this.psNameData = [];
          // this.FSUserData = [];
        }
        this.dataListLoading = false;
      });
    },

    getpsNoteData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getNoteData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.formDataList.wllb,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNoteData = data.map.psNotelist;
            console.log("22222222222:" + JSON.stringify(this.psNoteData));
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    getpsNameData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getpsNameData"),
        method: "get",
        params: this.appHttp.adornParams({
          wllb: this.formDataList.wllb,
          psNote: this.formDataList.PSNOTE,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNameData = data.map.psNamelist;
            this.psNameData30 = data.map.psNamelist.slice(0, 30);
            console.log("33333333333:" + JSON.stringify(this.psNameData));
          } else {
            this.psNameData = [];
            this.psNameData30 = [];
          }
        } else {
          this.psNameData = [];
          this.psNameData30 = [];
        }
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            this.FSUserData30 = data.map.FSUsernlist.slice(0, 30);
            //  console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
            this.FSUserData30 = [];
          }
        } else {
          this.FSUserData = [];
          this.FSUserData30 = [];
        }
        this.formDataList.FSUSER =
          this.userInfo.user.realName + "(" + this.userInfo.user.userName + ")";
      });
    },

    filterCheck(query = "") {
      var list = this.FSUserData.filter((item) => {
        return item.FSUSERN && item.FSUSERN.includes(query);
      });
      if (list.length > 30) {
        this.FSUserData30 = list.slice(0, 30);
      } else {
        this.FSUserData30 = list;
      }
    },

    filterCheckps(query = "") {
      query = query.replace(/\s*/g, "");
      var list = this.psNameData.filter((item) => {
        return item.PSNAME && item.PSNAME.includes(query);
      });
      if (list.length > 30) {
        this.psNameData30 = list.slice(0, 30);
      } else {
        this.psNameData30 = list;
      }
    },

    getOne() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getOne"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.formDataList.wllb = data.map.WLLB;
            this.formDataList.OUTSTATUS = data.map.OUTSTATUS;
            this.formDataList.PSNOTE = data.map.PSNOTE;
            this.formDataList.PSNAME = data.map.PSNAME;
            this.getpsNoteData();
            this.getpsNameData();
            this.psNoteable = false;
            this.psNameable = false;
            //this.FSUserData = data.map.FSUsernlist;
            console.log("tttttttttttttttttt:" + JSON.stringify(data.map));
          }
        }
      });
    },

    selectwllb(val) {
      this.wllb = val;
      this.psNoteable = false;
      this.formDataList.PSNOTE = "";
      this.formDataList.PSNAME = "";
      this.psNoteData = [];
      this.psNameable = [];
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
      this.psNameable = false;
      this.formDataList.PSNAME = "";
      this.getpsNameData();
    },
    selectOUTSTATUS(val) {
      this.OUTSTATUS = val;
    },
    selectpsName(val) {
      this.PSNAME = val;
    },
    selectTOOL(val) {
      this.TOOL = val;
    },

    zbHandle(row) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(
          row.wsId,
          row.wllb,
          row.psNote,
          row.outstatus,
          row.fsuser,
          row.psName,
          row.erpCode,
          row.qty,
          row.olcodice
        );
      });
      this.getDataList();
    },

    onSubmit() {
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/Submitinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.msg);
        }
        this.dataListLoading = false;
      });
    },

    deletepl() {
      if (this.paramss.length == 0) {
        alert("请选择要批量撤销的记录");
        return;
      }
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/deletepl"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          idlist: JSON.stringify(this.paramssid),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.dataListLoading = false;
      });
      this.paramss = [];
      this.paramssid = [];
    },

    onPreSubmit() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (
        this.formDataList.wllb.length == 0 ||
        this.formDataList.PSNOTE.length == 0 ||
        this.formDataList.OUTSTATUS.length == 0 ||
        this.formDataList.FSUSER.length == 0 ||
        this.formDataList.PSNAME.length == 0 ||
        this.formDataList.erpCode.length == 0 ||
        this.formDataList.qty.length == 0
      ) {
        alert("请将数据填写完整");
        return;
      }
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/onPre"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.formDataList.wllb,
          psNote: this.formDataList.PSNOTE,
          OUTSTATUS: this.formDataList.OUTSTATUS,
          FSUSER: this.formDataList.FSUSER,
          psName: this.formDataList.PSNAME,
          erpCode: this.formDataList.erpCode,
          qty: this.formDataList.qty,
          OLCodice: this.formDataList.OLCodice,
          TP: this.formDataList.TP,
          STARTPOSITION: this.formDataList.STARTPOSITION,
          TOOL: this.formDataList.TOOL,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.msg == "保存成功！") {
            this.getDataList();
            this.formDataList.erpCode = "";
            this.formDataList.qty = "";
            this.formDataList.OLCodice = "";
          } else {
            this.getDataList();
            this.formDataList.erpCode = "";
            this.formDataList.qty = "";
            this.formDataList.OLCodice = "";
            alert(data.msg);
          }
        }
        //this.dataListLoading = false;
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = id;
      let names = name;

      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对条码为&nbsp ${names} &nbsp的物料进行撤销操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/materialIn"),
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
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
</style>