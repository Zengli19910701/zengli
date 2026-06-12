<template >
  <article>
    <bom-Infos ref="bomInfos"></bom-Infos>
    <process-Infos ref="processInfos"></process-Infos>
    <ScheduleCal ref="ScheduleCal" @data-updated="handleDataUpdate" @refreshDataList="getDataList"></ScheduleCal>
    <SelectProject ref="SelectProject"></SelectProject>
    <EditProject ref="EditProject" @refreshDataList="getDataList"></EditProject>
    <WorkCenterSelect ref="WorkCenterSelect" @onSelected="onWorkCenterSelected"></WorkCenterSelect>  
          <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
          <el-form ref="form" :model="form" :rules="rules" label-width="80px">
              <el-row>
              <el-col>
                <el-form-item label="工号名称" prop="projectName">
                  <el-input v-model="form.projectName" placeholder="请输入计划名称" />
                </el-form-item>
              </el-col>
                </el-row>
              <el-row>
                  <el-col>
                    <el-form-item label="投产时间" prop="productionDate">
                      <el-date-picker clearable
                        v-model="form.productionDate"
                        type="date"
                        value-format="yyyy-MM-dd"
                        placeholder="请选择投产时间">
                      </el-date-picker>
                    </el-form-item>
                  </el-col>
              </el-row>
          </el-form>
          <div slot="footer" class="dialog-footer">
              <el-button type="primary" @click="submitForm">确 定</el-button>
              <el-button @click="cancel">取 消</el-button>
          </div>
      </el-dialog>
    <!-- <ResoureGantt ref="ResoureGantt"></ResoureGantt>
    <BomGantt ref="BomGantt"></BomGantt> -->
    <split-complex-page>
      <div slot="leftContent">
        <!-- <el-input
          size="small"
          clearable
          placeholder="输入产品工号查询"
          v-model.trim="filterText"
        >
        </el-input> -->
        <el-tree
          empty-text="当前无项目分类"
          :data="tableData"
          :render-after-expand="false"
          :props="defaultProps"
          node-key="fid"
          :default-expand-all="false"
          :expand-on-click-node="false"
          :check-on-click-node="true"
          :check-strictly="true"
          :highlight-current="true"
          :filter-node-method="filterNode"
          ref="selectTree"
          accordion
          @check-change="checkTree"
          @node-contextmenu="nodeMenu"
        >
        </el-tree>
      </div>
      <div slot="header">
        <vxe-toolbar custom print :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row :span="24">
              <el-col :span="9">
                <el-input
                  placeholder="输入零件名称或编码进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="width: 50%"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="searchHandle()"
                  ></el-button>
                </el-input>

                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
                <el-col :span="3"  size="mini">
                    <el-button type="primary" round icon="el-icon-aim"  @click="SelectProjectHandle()">更新生产订单</el-button>
                </el-col>
                 <el-col :span="3"  size="mini">
                    <el-button type="primary" round icon="el-icon-edit"  @click="EditProjectHandle()">工号编辑</el-button>
                </el-col>
                 <el-col :span="3"  size="mini" >
                    <el-button type="primary" round icon="el-icon-edit-outline" @click="schedule()">开始排程</el-button>
                </el-col> 
                <el-col :span="3"  size="mini">
                  <el-button type="primary" round icon="el-icon-aim"  @click="openBomGantt()">BOM甘特图</el-button>
              </el-col>
               <el-col :span="3"  size="mini" >
                  <el-button type="primary" round icon="el-icon-edit-outline"   @click="openResourceGantt()">资源甘特图</el-button>
              </el-col> 
            </el-row>
            <!-- <el-row :span="24" >
                  <el-col :span="6"  size="small">
                    <el-button type="primary" round icon="el-icon-aim" style="margin-left: 10px;" @click="SelectProjectHandle()">更新生产订单</el-button>
                </el-col>
                 <el-col :span="6"  size="small" >
                    <el-button type="primary" round icon="el-icon-edit-outline" style="margin-left: 30px;"   @click="schedule()">开始排程</el-button>
                </el-col> 
                <el-col :span="6"  size="small">
                  <el-button type="primary" round icon="el-icon-aim"  style="margin-left: 30px;"  @click="openBomGantt()">BOM甘特图</el-button>
              </el-col>
               <el-col :span="6"  size="small" >
                  <el-button type="primary" round icon="el-icon-edit-outline"  style="margin-left: 30px;"  @click="openResourceGantt()">资源甘特图</el-button>
              </el-col> 
          </el-row> -->
          </template>
        </vxe-toolbar>
      </div>

      <div slot="body">
        <vxe-table
          border
          stripe
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          :height="upTableHeight"
          @current-change="getBOMProcess"
          :data="dataList"
          :loading="dataListLoading"
          :edit-config="{trigger: 'dblclick', mode: 'cell'}"
        >
          <vxe-table-column
          title="订单状态"
          field="status"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.olStatus === '05'">未计划</el-tag>
            <el-tag v-if="scope.row.olStatus === '10'">已计划</el-tag>
            <el-tag v-if="scope.row.olStatus === '15'">进行中</el-tag>
            <el-tag v-if="scope.row.olStatus === '20'">正在检验</el-tag>
            <el-tag v-if="scope.row.olStatus === '25'">完工</el-tag>
            <el-tag v-if="scope.row.olStatus === '30'">已入库</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectNum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <!-- <vxe-table-column
          title="主承制部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        /> -->
        <!-- <vxe-table-column
          title="订单号"
          field="scnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        /> -->
        <vxe-table-column
          title="批次号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="BOM序号"
          field="bomorder"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="零件图号"
          field="arCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        /><vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <!-- <vxe-table-column
          title="零件编码"
          field="arudm"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        /> -->
        <vxe-table-column
          title="数量"
          field="olQta"
          align="center"
          :show-overflow-tooltip="true"
          min-width="2%"
        >
        </vxe-table-column>
        <!-- <vxe-table-column
          title="技术员"
          field="rounter"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        /> -->
        <vxe-table-column
        title="主零标识"
        field="mainPart"
        align="center"
        min-width="4%"
        >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.mainPart === 1">是</el-tag>
          <el-tag v-if="scope.row.mainPart === 0">否</el-tag>
        </template>
      </vxe-table-column>
        <!-- <vxe-table-column
          title="关重属性"
          field="arweight"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.arweight === '1'">是</el-tag>
            <el-tag v-if="scope.row.arweight === '0'">否</el-tag>
          </template>
        </vxe-table-column> -->
        <!-- <vxe-table-column
          title="APS排产优先级"
          field="priorita"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%">
          </vxe-table-column> -->
          <!-- <vxe-table-column
          title="计划结束时间"
          field="olDtfiprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
          sortable
          :edit-render="{
            name: '$input',
            props: { type: 'datetime' },
          }"
        /> -->
        <vxe-column
          title="投产时间"
          field="productionDate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="formatDate"
          sortable
          :edit-render="{}">      
          <template #edit="{ row, column }">
            <vxe-input v-model="row.productionDate" type="date" transfer @change="productionDateChangeEvent({ row,column })"></vxe-input>
          </template>
          </vxe-column>
          <vxe-column
          title="计划结束时间"
          field="olDtfiprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="formatDate"
          sortable
          :edit-render="{}">      
          <template #edit="{ row, column }">
            <vxe-input v-model="row.olDtfiprv" type="date" transfer @change="dateChangeEvent({ row,column })"></vxe-input>
          </template>
          </vxe-column>
          <vxe-column 
          min-width="5%"
          align="center"
          field="priorita" 
          title="排产优先级" 
          :edit-render="{}" v-if=" priorita_v=== 'Enable'">
                  <template #edit="{ row }">
                    <vxe-input v-model="row.priorita" :min="1" :max="100" type="number" placeholder="请输入数值"  @change="prioritaChangeEvent({row,column })"></vxe-input>
                  </template>
          </vxe-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleBOMRow(scope.row)"
                >查 看
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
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
        >
        </vxe-pager>
        <vxe-table
          border
          highlight-current-row
          highlight-current-column
          show-overflow
          size="mini"
          :height="downTableHeight"
          :data="childData"
          :edit-config="{trigger: 'dblclick', mode: 'cell'}"
        >
           <!-- <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column> -->
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.laStatus === '05'" effect="dark">未计划</el-tag>
            <el-tag v-if="scope.row.laStatus === '10'" effect="dark">已计划</el-tag>
            <el-tag v-if="scope.row.laStatus === '15'" effect="dark">已派工</el-tag>
            <el-tag v-if="scope.row.laStatus === '20'" effect="dark">已领取</el-tag>
            <el-tag v-if="scope.row.laStatus === '23'" effect="dark">暂停</el-tag>
            <el-tag v-if="scope.row.laStatus === '25'" effect="dark">加工开始</el-tag>
            <el-tag v-if="scope.row.laStatus === '30'" effect="dark">提交首检</el-tag>
            <el-tag v-if="scope.row.laStatus === '35'" effect="dark">首检不通过</el-tag>
            <el-tag v-if="scope.row.laStatus === '40'" effect="dark">首检通过</el-tag>
            <el-tag v-if="scope.row.laStatus === '45'" effect="dark">提交专检</el-tag>
            <el-tag v-if="scope.row.laStatus === '48'" effect="dark">正在专检</el-tag>
            <el-tag v-if="scope.row.laStatus === '50'" effect="dark">任务完成</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="工序名称"
          field="opname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
          sortable
        />
        <!-- <vxe-table-column
          title="项目名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        /> -->
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        />
        <vxe-table-column
        title="排程状态"
        field="scheduleOrderStatus"
        align="center"
        :show-overflow-tooltip="true"
        min-width="5%"
        sortable
        >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.scheduleOrderStatus === '已排程'" effect="light">已排程</el-tag>
          <el-tag v-if="scope.row.scheduleOrderStatus === '未排程'" effect="dark">未排程</el-tag>
        </template>
      </vxe-table-column>
        <vxe-table-column
          title="排程开始时间"
          field="scheduleBeginTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="排程结束时间"
          field="scheduleEndTime"
          align="center"
          min-width="9%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="工作中心编码"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{}"
        >
        <template slot-scope="scope">
          <div @dblclick="handleDbClick(scope.row)">{{scope.row.clCodice}}</div>
        </template>
         </vxe-table-column>
         <vxe-table-column
          title="工作中心名称"
          field="wconame"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{}"
         >
        <template slot-scope="scope">
          <div @dblclick="handleDbClick(scope.row)">{{scope.row.wconame}}</div>
        </template>
        </vxe-table-column>
        <vxe-table-column
          title="设备编号"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
         <vxe-table-column
          title="设备名称"
          field="machineName"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <!-- <vxe-table-column
          title="检验组"
          field="checkGroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: cklist,
            optionProps: { value: 'testgroupno', label: 'testgroupname' },
          }"
        /> -->
        <vxe-column 
          min-width="6%"
          align="center"
          field="cpRaTime" 
          title="排产单件工时" 
          :edit-render="{}">
                  <template #edit="{ row }">
                    <vxe-input v-model="row.cpRaTime" :min="0" type="number" placeholder="请输入数值"  @change="cpRaTimeChangeEvent({row})"></vxe-input>
                  </template>
          </vxe-column>
        <!-- <vxe-table-column
          title="排产单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        /> -->
        
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="2%"
        />
        <!-- <vxe-table-column
          title="备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
          :edit-render="{
            name: 'input',
          }"
        /> -->
          <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
            min-width="4%"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleprocessRow(scope.row)"
                >查 看
              </el-button>
            </template>
          </vxe-table-column> -->
        </vxe-table>
        <vxe-pager
          perfect
          size="small"
          :current-page="current1"
          :page-size="size1"
          :total="total1"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
          @page-change="currentChangeHandle1"
        ></vxe-pager>
      </div>
    </split-complex-page>
  </article>
</template>
​
<script>
import WorkCenterSelect from "../components/WorkCenterSelect"
import bomInfos from "../components/BOMInfos";
// import BomGantt from "../../../../aps/views/BOMGantt";
// import ResoureGantt from "../../../../aps/views/ResoureGantt";
import processInfos from "../components/ProcessInfos";
import ScheduleCal from '../components/ScheduleCal';
import SelectProject from '../components/SelectProject';
import EditProject from '../components/EditProject';

export default {
  data() {
    return {
      currentRow:null,
      changeWorkcenterInfo: {
        jobId: "",
        rowIndex: "",
        oldWco: "",
        newWco:"",
      },
      open: false,
      form:{theDay: null,},
      PCType:'',
      cpRaTime_v: 'Enable',
      priorita_v:'Enable',
      upTableHeight: (document.documentElement.clientHeight - 100) / 2,
      downTableHeight:
        document.documentElement.clientHeight -
        (document.documentElement.clientHeight - 100) / 2 -
        228,
      filterText: "",
      defaultProps: {
        label: "fname",
        id: "fid",
        children: "children",
      },
      tableData: [],
      childData: [],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 7,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      ftreeid: "", //点击的树节点ID
      childBOMid: "", //点击子BOM的ID,
            // 表单校验
      rules: {
        productionDate: [
          { required: true, message: "投产日期不能为空", trigger: "blur" }
        ],
      }
    };
  },
  components: {
    bomInfos,
    processInfos,
    ScheduleCal,
    SelectProject,
    EditProject,
    WorkCenterSelect,
    // BomGantt,
    // ResoureGantt
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val);
    },
  },

  created() {
    this.getTreeData();
  },

  methods: {
    impSuccessHandle(response, file, fileList) {
      console.log(response);
      console.log(file);
      console.log(fileList);

      if (response.code == 40000) {
        this.$router.openTaskWindow({
          flowCode: "technologyEditApplication",
          formId: response.versionId,
        });
      } else if (response.code == 40002) {
        if (response.list.length > 0) {
          this.$refs.tecImpInfo.init(response.list);
        } else {
          this.$alert(response.msg);
        }
      } else {
        this.$alert(response.msg);
      }
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },

    checkTree(data) {
      var id;
      //console.log("checkTree:" + JSON.stringify(data));
      if (typeof data.fid == "undefined") {
        this.ftreeid = "";
        //console.log("点击根节点了:" + data.fname);
      } else {
        this.ftreeid = data.fid;
      }
      this.getDataList();
      //清空工序信息
      this.childData=[]
    },

    // handleCurrentChange(val) {
    //   this.inventoryId = val.row.id;
    //   this.code = val.row.code;
    //   this.dataListSelectionsId = val.row.id;
    //   //this.getChildList();
    // },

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

    // 每页数
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getChildList();
    },

    //分页改变
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getChildList();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },

    searchHandle() {
      this.current = 1;
      this.childData = [];
      this.getDataList();
    },

    //根据选的BOM树节点，刷新子BOM
    refresh() {
      this.search = "";
      this.getDataList();
      this.childData = [];
    },

    historicalVersionHandle(id) {
      this.$nextTick(() => {
        this.$refs.historicalVersion.init(id);
      });
    },

    //获取BOM树结构
    getTreeData() {
      this.dataListLoading = true;
      this.tableData = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl(
          "/ApsBom/queryApsBomTreeList",
          false
        ),
        method: "get",
        params: this.appHttp.adornParams({
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.tableData = data.list;
        } else {
          this.tableData = [];
        }
        this.dataListLoading = false;
      });
    },

    //获取BOM树节点的子BOM
    getDataList() {
      //console.log("点击节点了:" + this.ftreeid);
      this.dataList = [];
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/childApsbom"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
          fid: this.ftreeid,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data.page.records:" + JSON.stringify(data.page.records));
          if (data.page !== undefined) {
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

    //点击BOM ID事件
    getBOMProcess({ column, row, rowIndex }) {
      this.childBOMid = row.id;
      this.getChildList();
      //console.log("column:" + column + ",row:" + row + ",rowIndex:" + rowIndex);
    },

    //根据BOM ID获取工艺信息
    getChildList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/ApsbomProcess/"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          search: this.search,
          fid: this.childBOMid,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            //console.log(              "data.page.records:" + JSON.stringify(data.page.records)            );
            this.childData = data.page.records;
            this.total1 = data.page.total;
          } else {
            this.childData = [];
            this.total1 = 0;
          }
        } else {
          this.childData = [];
        }
      });
    },
    //双击工作中心
    handleDbClick(row){
        this.currentRow=row;
        this.changeWorkcenterInfo.jobId=row.id;
        this.changeWorkcenterInfo.oldWco=row.clCodice;
        this.$nextTick(() => {
        this.$refs.WorkCenterSelect.init();
      });
      // this.$refs.WorkCenterSelect.showFlag = true;
      console.log("123");
    },
    //挑选工作中心后反写
    onWorkCenterSelected(rows){
            rows.forEach(team => {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/updateWorkcenter"),
        method: "get",
        params: this.appHttp.adornParams({
          clCodice:team.wcno,
          Id:this.changeWorkcenterInfo.jobId
        }),
      }).then(response => {
            this.getChildList();                    
       });

              // var a=this.childData;
              // var c=this.currentRow;
              // var b=this.childData.filter(function(obj){
              //         return obj.id=== this.changeWorkcenterInfo.jobId});
              // // this.JsonResult=JSON.parse(data.instance).filter(function(obj){
              // //         return obj.type=== "project"});
              // // this.childData.indexOf
              //   // this.form.teamId = team.id;
              //   this.$set(this.form, 'attr1', team.id);
              //   this.$set(this.form, 'shiftTemplateNo', team.shiftTemplateNo);
              //   this.$set(this.form, 'shiftTemplateName', team.shiftTemplateName);
                // this.form.shiftTemplateNo = team.shiftTemplateNo;
                // this.form.shiftTemplateName = team.shiftTemplateName;
                // this.form.planId = this.planId;
                // this.form.calendarType = this.calendarType;
                // addPlanteam(this.form)
            });
        },
    //修改后台排产单件定额工时
    updateCpRaTime(Id,cpRaTime) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/updateCpRaTime"),
        method: "get",
        params: this.appHttp.adornParams({
          cpRaTime:cpRaTime,
          Id:Id
        }),
      })
    },
    //修改后台优先级
    updatePriorita(Id,priorita) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/updatePriorita"),
        method: "get",
        params: this.appHttp.adornParams({
          priorita:priorita,
          Id:Id
        }),
      })
    },
      //修改后台交货期
      updateOlDtfiprv(Id,olDtfiprv) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/updateOlDtfiprv"),
        method: "get",
        params: this.appHttp.adornParams({
          olDtfiprv:olDtfiprv,
          Id:Id
        }),
      })
    },
          //修改后台投产时间
      updateproductionDate(Id,productionDate) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsBom/updateproductionDate"),
        method: "get",
        params: this.appHttp.adornParams({
          productionDate:productionDate,
          Id:Id
        }),
      })
    },
    //双击BOM行，查看详情
    dbBOMhandle({ row }) {
      // this.openInfo(row);
    },
    //点击子BOM行，查看详情
    handleBOMRow(row) {
      this.openInfo(row);
    },
    //打开子页面
    openInfo(row) {
      this.$nextTick(() => {
        this.$refs.bomInfos.init(row);
      });
    },
    formatDate(date) {
      const dateTime = new Date(date.cellValue);
      const year = dateTime.getFullYear();
      const month = String(dateTime.getMonth() + 1).padStart(2, '0');
      const day = String(dateTime.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
      // return new Date(date.cellValue).toLocaleString()
    },
    // //双击工艺行，查看详情
    // dbPorcesshandle({ row }) {
    //   //console.log("双击工艺行row:" + JSON.stringify(row));
    //   this.openProcessInfo(row);
    // },
    //点击工艺行，查看详情
    handleprocessRow(row) {
      this.openProcessInfo(row);
    },
    //打开子页面
    openProcessInfo(row) {
      //console.log("打开子页面row:" + JSON.stringify(row));
      // console.log("event:" + JSON.stringify(event.label));
      // console.log("column:" + JSON.stringify(column));
      this.$nextTick(() => {
        this.$refs.processInfos.init(row);
      });
    },
    prioritaChangeEvent({row,column}){
      this.updatePriorita(row.id,row.priorita);
      // console.log(row.priorita+"_"+row.olId)
    },
    cpRaTimeChangeEvent({row}){
      this.updateCpRaTime(row.id,row.cpRaTime);
      // console.log(row.priorita+"_"+row.olId)
    },
    dateChangeEvent({row,column}){
      this.updateOlDtfiprv(row.id,row.olDtfiprv);
    },
    productionDateChangeEvent({row,column}){
      this.updateproductionDate(row.id,row.productionDate);
    },
  
    handleDataUpdate(data) {
      this.PCType = data;
    },
    EditProjectHandle() {
      this.$refs.EditProject.init();
    },

    SelectProjectHandle() {
      this.$refs.SelectProject.init();
    },
    nodeMenu(e,data,n,t){
      if(n.level===1){
       this.form.projectName=n.data.fname
       this.open = true;
       console.log("123")
       }
    },
    submitForm(){
          this.$refs["form"].validate(valid => {
              if (valid) {   
              this.appHttp({
              url: this.appHttp.adornAppUrl('/ApsBom/batchUpdateproductionDate'),
              method: 'get',
              params: this.appHttp.adornParams({
                      productionDate:this.form.productionDate,
                      projectName:this.form.projectName
                      }),
              }).then(response => {
                 this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.msg,
                    type: 'success',
                    duration: 1500
                  });
                  this.open = false;
                  this.form.projectName="";
                  this.getDataList();
                  });
              }
          });
      },
      // 取消按钮
      cancel() {
          this.open = false;
          // this.reset();
      },
    //排程
    schedule(){
                this.$nextTick(() => {
                this.$refs.ScheduleCal.init()
                    })
                },
    //BOM甘特图
    openBomGantt(){
            var type =this.PCType;
            var modelGant='Bom';
            this.$router.push({
              path: '../../../../mes-waps-ordermanage-bommiddle-components-ProductionGantt',
              // path: '../../../../mes-aps-views-BOMGantt',
              query: { type,modelGant },
            });
                // this.$nextTick(() => {
                // this.$refs.BomGantt.init()
                //     })
                },
    //资源甘特图
    openResourceGantt(){
      var type =this.PCType;
      var modelGant='Resource';
      this.$router.push({
              path: '../../../../mes-aps-views-ResoureGantt',
              query: { type,modelGant},
            });
                // this.$nextTick(() => {
                // this.$refs.ResoureGantt.init()
                //     })
                },
  },
};
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}
</style>
