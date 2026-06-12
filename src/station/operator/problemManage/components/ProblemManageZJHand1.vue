<template>
  <article>
    <add-first-check
      ref="addFirstCheck"
      @refreshDataList="getInfo"
    ></add-first-check>
    <model-list ref="modelList" @refreshDataList="getInfo"></model-list>
    <div style="height: 20px"></div>
    <single-page>
      <div slot="header">
        <div style="display: flex;">
          <div style="text-align: left;flex: 1;">
            <el-button
              round
              plain
              type="primary"
              @click="addInfo()">
              新增检验要求
            </el-button>
          </div>
          <div style="text-align: right;">
            <vxe-toolbar custom print export :refresh="{ query: this.getInfo }">
              <template v-slot:tools>
                <el-button
                  round
                  plain
                  type="primary"
                  @click="updt()">
                  保存
                </el-button>
                <el-button round plain type="primary" @click="setModel()">
                  存为模板
                </el-button>
                <el-button
                  round
                  plain
                  type="primary"
                  @click="getModel()"
                  :disabled="olSta != 15"
                  style="margin-right: 12px"
                  >加载模板</el-button>
              </template>
            </vxe-toolbar>
          </div>
        </div>
      </div>
      <div slot="body">
        <vxe-table
          slot="body"
          align="center"
          size="small"
          style="width: 100%"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          :edit-config="{ trigger: 'click', mode: 'row' }">
          <vxe-table-column
            title="编号"
            field="CODSEQ"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="检验性质"
            field="TY"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <label v-if="scope.row.TY == 1">定量</label>
              <label v-if="scope.row.TY == 0">定性</label>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="检验要求"
            field="REQUIRES"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="检验要求备注"
            field="JYBZ"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="符号"
            field="SELFSYMBOL"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-select
                v-model="row.SELFSYMBOL"
                clearable
                transfer
                size="mini">
                <vxe-option
                  v-for="item in option2"
                  :key="item.value"
                  :label="item.symbol"
                  :value="item.id">
                </vxe-option>
              </vxe-select>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="最大值"
            field="MAXVAL"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="最小值"
            field="MINVAL"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="测量值"
            field="SELFVAL"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-input v-model="row.SELFVAL" type="number"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="自检结果备注"
            field="SELFRST"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-input v-model="row.SELFRST"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            width="100px"
            title="是否合格"
            field="SELFSTATUS"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-select
                v-model="row.SELFSTATUS"
                type="text"
                :options="List"
                clearable
                transfer
                size="mini">
              </vxe-select>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="来源"
            field="LX"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.LX == 1">手动新增</el-tag>
              <el-tag v-if="scope.row.LX == 0">工艺指定</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
            width="180px">
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-delete"
                label="删除"
                :disabled="scope.row.LX == 0"
                @click="del(scope.row)"
                >删 除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
      </div>
    </single-page>
  </article>
</template>

<script>
import AddFirstCheck from "./addFirstCheck";
import modelList from "./ModelList";
import Utils from "@/utils.js";

export default {
  name: "ProblemManageZJHand1",
  inject: ["reload", "closeCurrentTab"],
  data() {
    return {
      //合并保存按钮
      disabled: true,
      //查状态做判断用
      laStatus: 0,
      value: "",
      laId: "",
      osId: "",
      olSta: "",
      //符号下拉框
      option2: [],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      //删除id集合
      dataListLoading: true,
      dataList: [],
      List: [
        { label: "合格", value: "合格" },
        { label: "不合格", value: "不合格" },
      ],
      paramss: [],
    };
  },

  created() {
    // this.getInfo();
  },
  components: { AddFirstCheck, modelList },

  mounted() {
    this.laId = this.$route.query.laId;
    this.osId = this.$route.query.osId;
    this.olSta = this.$route.query.olSta;
    this.getInfo();
  },

  methods: {
    //获取显示数据
    getInfo() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/reportFirstCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log("data.info:" + JSON.stringify(data.info));
          this.dataList = data.info.maps;
          this.option2 = data.info.symbols;
          this.laStatus = data.info.laStatus;
        }
        this.dataListLoading = false;
      });
    },

    //新增一行检验记录
    addInfo() {
      //console.log("this.laId:" + this.laId);
      this.$nextTick(() => {
        this.$refs.addFirstCheck.init(this.laId, this.osId, "0");
      });
    },

    //批量保存
    updt() {
      if (this.dataList.length === 0) {
        this.$message.warning("暂无数据保存！");
        return;
      }
      for (var i = 0; i < this.dataList.length; i++) {
        var dt = this.dataList[i];
        var ty = dt.TY;
        if (ty == "1") {
          //定量检测
          var val = dt.SELFVAL;
          var maxVal = dt.MAXVAL;
          var minVal = dt.MINVAL;
          if(dt.SELFVAL == undefined){
            this.$message.warning("检验项为定量测量，请填写测量值！");
            return;
          }
          if(val != undefined){
            if (val >= minVal && val <= maxVal) {
              dt.SELFSTATUS = "合格";
            } else {
              dt.SELFSTATUS = "不合格";
            }
          }else{
            this.$message.warning("请填写测量值！");
            return;
          }
        } else {
          if(dt.SELFSTATUS == undefined || dt.SELFSTATUS == null || dt.SELFSTATUS == ''){
            this.$message.warning("检验项为定性测量,请填写检验结果！");
            return;
          }
        }
      }
      debugger;
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/updtFirstCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          dtlist: JSON.stringify(this.dataList),
          issj: "0",
          laid: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success("保存成功!");
          Utils.$emit("ProblemManageBJ");
          this.closeCurrentTab();
        } else {
          this.$message.error(data.info);
        }
      });
    },

    //保存为模板
    setModel() {
      if (this.dataList.length < 1) {
        return;
      }
      var wpids = "";

      for (let i = 0; i < this.dataList.length; i++) {
        //wpids.push(this.dataList[i].WPID);
        wpids = wpids + this.dataList[i].WPID + ",";
      }
      wpids = wpids.substring(0, wpids.length - 1);

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/addCheckMod"),
        method: "get",
        params: this.appHttp.adornParams({
          wpids: JSON.stringify(wpids),
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          this.$message.success(data.info);
        }
      });
    },

    //加载模板
    getModel() {
      this.$nextTick(() => {
        this.$refs.modelList.init(this.laId, this.osId);
      });
    },

    //删除行
    del(row) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/delCheckMod"),
        method: "get",
        params: this.appHttp.adornParams({
          wpid: row.WPID,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          this.$message.success(data.info);
        }
      });
    },
  },
};
</script>


