<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <single-page>
      <div slot="header">
        <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
        <vxe-toolbar custom>
          <template v-slot:buttons>
            <el-form :inline="true" :model="formInline" style="margin-left: 10px;margin-top: 15px;">
              <el-form-item label="搜索条件：">
                <el-input
                    placeholder="请输入部门/固定资产编码或名称进行搜索"
                    size="small"
                    v-model="formInline.taskStatus"
                    clearable
                    style="width: 360px;"
                    >
                </el-input>
              </el-form-item>

              <el-form-item label="保养开始时间：">
                <el-date-picker
                    size="small"
                    v-model="formInline.datelist"
                    clearable
                    style="width: 250px;"
                    type="daterange"
                    value-format="yyyy-MM-dd"
                    range-separator="-"
                    start-placeholde="开始时间"
                    end-placeholde="结束时间">
                </el-date-picker>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
              <el-button round type="primary" @click="exportAll()">导出所有数据</el-button>
            </el-form>

            <!-- <el-row style="width: 500px;">
              <el-col>
                <el-input
                    placeholder="请输入部门/固定资产编码进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                    <el-button class="reset-btn"
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>

              </el-col>
            </el-row> -->
          </template>
          <!-- <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
          </template> -->
        </vxe-toolbar>
      </div>

      <vxe-table
        ref="dataTable"
          slot="body"
          align="center"
          size="small"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
      >
        <!-- <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <!-- <vxe-table-column
            type="seq"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <vxe-table-column title="部门名称" field="deptName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="固定资产编号" field="assetNumber" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="固定资产名称" field="assetName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="资产一级分类" field="assetClass" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="设备类别" field="assettype" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag type="primary" effect="dark">{{ getAssettypeText(scope.row.assettype) }}</el-tag>
          </template>
          <!-- <template slot-scope="scope">
            <el-tag v-if="scope.row.assettype === 'METALCUTTING'" type="primary" effect="dark">金切</el-tag>
            <el-tag v-if="scope.row.assettype === 'WELDCUTTING'" type="primary" effect="dark">焊接与切割设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'VEHICLE'" type="primary" effect="dark">厂内机动车辆</el-tag>
            <el-tag v-if="scope.row.assettype === 'SHEARING'" type="primary" effect="dark">冲剪亚</el-tag>
            <el-tag v-if="scope.row.assettype === 'FURNACE'" type="primary" effect="dark">工业炉窑</el-tag>
            <el-tag v-if="scope.row.assettype === 'BOILER'" type="primary" effect="dark">锅炉与辅机</el-tag>
            <el-tag v-if="scope.row.assettype === 'PROTECTION'" type="primary" effect="dark">环保设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'COMPRESSOR'" type="primary" effect="dark">空压机</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIFTING'" type="primary" effect="dark">起重</el-tag>
            <el-tag v-if="scope.row.assettype === 'OILTANK'" type="primary" effect="dark">酸碱油槽及电镀槽</el-tag>
            <el-tag v-if="scope.row.assettype === 'PAINTING'" type="primary" effect="dark">涂装设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'MULTIPLE'" type="primary" effect="dark">综合设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'SELFSPECIAL'" type="primary" effect="dark">自有专用设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'PUNCHING'" type="primary" effect="dark">冲剪压</el-tag>
            <el-tag v-if="scope.row.assettype === 'ROBOT'" type="primary" effect="dark">机器人</el-tag>
            <el-tag v-if="scope.row.assettype === 'SAFEENCLOSURE'" type="primary" effect="dark">安全附件</el-tag>
            <el-tag v-if="scope.row.assettype === 'PUMPCABINET'" type="primary" effect="dark">泵压机柜内检查</el-tag>
            <el-tag v-if="scope.row.assettype === 'POSITIONER'" type="primary" effect="dark">变位机</el-tag>
            <el-tag v-if="scope.row.assettype === 'SURFACE'" type="primary" effect="dark">表面</el-tag>
            <el-tag v-if="scope.row.assettype === 'INSULATION'" type="primary" effect="dark">测绝缘及保养</el-tag>
            <el-tag v-if="scope.row.assettype === 'EXTERIOR'" type="primary" effect="dark">车身外况</el-tag>
            <el-tag v-if="scope.row.assettype === 'GEARBOX'" type="primary" effect="dark">齿轮箱</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRTANK'" type="primary" effect="dark">储气罐</el-tag>
            <el-tag v-if="scope.row.assettype === 'PROCESSSYSTEM'" type="primary" effect="dark">处理系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'DRIVESYSTEM'" type="primary" effect="dark">传动系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'TRANSMISSION'" type="primary" effect="dark">传动装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'CABLE'" type="primary" effect="dark">电缆</el-tag>
            <el-tag v-if="scope.row.assettype === 'BATTERY'" type="primary" effect="dark">电瓶</el-tag>
            <el-tag v-if="scope.row.assettype === 'BATTERYCHARGER'" type="primary" effect="dark">电瓶充电器及电器系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'BATTERYGROUP'" type="primary" effect="dark">电瓶组</el-tag>
            <el-tag v-if="scope.row.assettype === 'ELECTRICAL'" type="primary" effect="dark">电气</el-tag>
            <el-tag v-if="scope.row.assettype === 'ELECTRICALPART'" type="primary" effect="dark">电气部分</el-tag>
            <el-tag v-if="scope.row.assettype === 'CONTROLMODULE'" type="primary" effect="dark">电气操控模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'ELECTRICALMODULE'" type="primary" effect="dark">电器部分</el-tag>
            <el-tag v-if="scope.row.assettype === 'ELECTRICALSYSTEM'" type="primary" effect="dark">电器系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'POWERSUPPLY'" type="primary" effect="dark">电源</el-tag>
            <el-tag v-if="scope.row.assettype === 'POWERSYSTEM'" type="primary" effect="dark">电源系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'POWERHOST'" type="primary" effect="dark">电源主机</el-tag>
            <el-tag v-if="scope.row.assettype === 'ENGINE'" type="primary" effect="dark">发动机</el-tag>
            <el-tag v-if="scope.row.assettype === 'VALVEMODULE'" type="primary" effect="dark">阀组试验模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERFILTER'" type="primary" effect="dark">分水滤清器</el-tag>
            <el-tag v-if="scope.row.assettype === 'AUXILIARYEQUIPMENT'" type="primary" effect="dark">辅助设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERSUPPLYEQUIPMENT'" type="primary" effect="dark">给水设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'PIPING'" type="primary" effect="dark">管路</el-tag>
            <el-tag v-if="scope.row.assettype === 'PIPINGSYSTEM'" type="primary" effect="dark">管路系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'TRACK'" type="primary" effect="dark">轨道</el-tag>
            <el-tag v-if="scope.row.assettype === 'BOILERBODY'" type="primary" effect="dark">锅炉本体</el-tag>
            <el-tag v-if="scope.row.assettype === 'FILTRATIONSYSTEM'" type="primary" effect="dark">过滤系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'WELDINGHANDLE'" type="primary" effect="dark">焊把</el-tag>
            <el-tag v-if="scope.row.assettype === 'WELDLINE'" type="primary" effect="dark">焊缝</el-tag>
            <el-tag v-if="scope.row.assettype === 'INSIDEWELDINGMACHINE'" type="primary" effect="dark">焊机内部</el-tag>
            <el-tag v-if="scope.row.assettype === 'WELDINGTORCH'" type="primary" effect="dark">焊枪</el-tag>
            <el-tag v-if="scope.row.assettype === 'WELDINGGUNMECHANISM'" type="primary" effect="dark">焊枪机构</el-tag>
            <el-tag v-if="scope.row.assettype === 'WALKINGMECHANISM'" type="primary" effect="dark">行走机构</el-tag>
            <el-tag v-if="scope.row.assettype === 'ROBOTNOUMENON'" type="primary" effect="dark">机器人本体</el-tag>
            <el-tag v-if="scope.row.assettype === 'MECHANICS'" type="primary" effect="dark">机械</el-tag>
            <el-tag v-if="scope.row.assettype === 'MECHANICALSYSTEM'" type="primary" effect="dark">机械系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'LASER'" type="primary" effect="dark">激光器</el-tag>
            <el-tag v-if="scope.row.assettype === 'EMERGENCYSTOPBUTTON'" type="primary" effect="dark">急停按钮</el-tag>
            <el-tag v-if="scope.row.assettype === 'DECELERATIONDRIVE'" type="primary" effect="dark">减速传动装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'GEARBOXSYSTEM'" type="primary" effect="dark">减速箱、传动、润滑系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'GEARBOXTRANSMISSIONSYSTEM'" type="primary" effect="dark">减速箱、传动系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRWINDOW'" type="primary" effect="dark">进出风窗</el-tag>
            <el-tag v-if="scope.row.assettype === 'PRECISIONRECOVERY'" type="primary" effect="dark">精度恢复</el-tag>
            <el-tag v-if="scope.row.assettype === 'PRECISIONADJUSTMENT'" type="primary" effect="dark">精度调整</el-tag>
            <el-tag v-if="scope.row.assettype === 'WARNINGSYSTEM'" type="primary" effect="dark">警示系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'PURIFICATIONSYSTEM'" type="primary" effect="dark">净化系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'PURIFICATIONUNIT'" type="primary" effect="dark">净化装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRCONDITIONER'" type="primary" effect="dark">空调</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRCOMPRESSOR'" type="primary" effect="dark">空压机</el-tag>
            <el-tag v-if="scope.row.assettype === 'CONTROLCABINET'" type="primary" effect="dark">控制柜</el-tag>
            <el-tag v-if="scope.row.assettype === 'COLDDRYERFILTER'" type="primary" effect="dark">冷干机及过滤器</el-tag>
            <el-tag v-if="scope.row.assettype === 'COOLINGFAN'" type="primary" effect="dark">冷却风扇</el-tag>
            <el-tag v-if="scope.row.assettype === 'COOLINGWATERSYSTEM'" type="primary" effect="dark">冷却水系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'COOLINGWATERTANK'" type="primary" effect="dark">冷却水箱</el-tag>
            <el-tag v-if="scope.row.assettype === 'COOLINGSYSTEM'" type="primary" effect="dark">冷却系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'COLUMNCANTILEVERBEAM'" type="primary" effect="dark">立柱及悬臂梁</el-tag>
            <el-tag v-if="scope.row.assettype === 'CONNECTINGCABLE'" type="primary" effect="dark">连接电缆</el-tag>
            <el-tag v-if="scope.row.assettype === 'FURNACEBODY'" type="primary" effect="dark">炉体</el-tag>
            <el-tag v-if="scope.row.assettype === 'TYRE'" type="primary" effect="dark">轮胎</el-tag>
            <el-tag v-if="scope.row.assettype === 'SEALUP'" type="primary" effect="dark">密封</el-tag>
            <el-tag v-if="scope.row.assettype === 'BLOWDOWNSYSTEM'" type="primary" effect="dark">排污系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'POWERDISTRIBUTIONCABINET'" type="primary" effect="dark">配电柜</el-tag>
            <el-tag v-if="scope.row.assettype === 'FLATNESS'" type="primary" effect="dark">平面度</el-tag>
            <el-tag v-if="scope.row.assettype === 'OTHER'" type="primary" effect="dark">其他</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIFTINGMECHANISM'" type="primary" effect="dark">起升机构</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIFTINGSYSTEM'" type="primary" effect="dark">起升系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'TRACHEA'" type="primary" effect="dark">气管</el-tag>
            <el-tag v-if="scope.row.assettype === 'GASPIPELINEPART'" type="primary" effect="dark">气路管道部分</el-tag>
            <el-tag v-if="scope.row.assettype === 'GASPLANER'" type="primary" effect="dark">气刨机内部</el-tag>
            <el-tag v-if="scope.row.assettype === 'GASCYLINDERS'" type="primary" effect="dark">气瓶及配气盘</el-tag>
            <el-tag v-if="scope.row.assettype === 'GASSOURCEINSPECTION'" type="primary" effect="dark">气源检查</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRPURIFICATIONDEVICE'" type="primary" effect="dark">气源净化装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'CLEANINGSAFETY'" type="primary" effect="dark">清洁和安全</el-tag>
            <el-tag v-if="scope.row.assettype === 'DRIVESTEERING'" type="primary" effect="dark">驱动、转向、门架、液压、刹车</el-tag>
            <el-tag v-if="scope.row.assettype === 'COMBUSTIONSYSTEM'" type="primary" effect="dark">燃烧系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'LUBRICATION'" type="primary" effect="dark">润滑</el-tag>
            <el-tag v-if="scope.row.assettype === 'EQUIPMENTBODY'" type="primary" effect="dark">设备本体</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIFTINGDEVICE'" type="primary" effect="dark">升降装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'TEACHINGBOX'" type="primary" effect="dark">示教盒</el-tag>
            <el-tag v-if="scope.row.assettype === 'PRESSUREMEDIUM'" type="primary" effect="dark">试压介质</el-tag>
            <el-tag v-if="scope.row.assettype === 'APPEARANCEMACHINE'" type="primary" effect="dark">试验机外观</el-tag>
            <el-tag v-if="scope.row.assettype === 'FLASHLIGHTDOOR'" type="primary" effect="dark">手电门</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERTREATMENTSYSTEM'" type="primary" effect="dark">水处理系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERCOOLINGDEVICE'" type="primary" effect="dark">水冷装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERTANK'" type="primary" effect="dark">水箱</el-tag>
            <el-tag v-if="scope.row.assettype === 'WATERTANKFILTERSCREEN'" type="primary" effect="dark">水箱及过滤器滤网</el-tag>
            <el-tag v-if="scope.row.assettype === 'AIRSUPPLYSYSTEM'" type="primary" effect="dark">送气系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'WIREFEEDINGROLLER'" type="primary" effect="dark">送丝滚轮</el-tag>
            <el-tag v-if="scope.row.assettype === 'WIREFEEDER'" type="primary" effect="dark">送丝机</el-tag>
            <el-tag v-if="scope.row.assettype === 'WIREFEEDERCOVER'" type="primary" effect="dark">送丝机防护罩</el-tag>
            <el-tag v-if="scope.row.assettype === 'WIREFEEDINGHOSE'" type="primary" effect="dark">送丝软管</el-tag>
            <el-tag v-if="scope.row.assettype === 'WIREFEEDINGSYSTEM'" type="primary" effect="dark">送丝系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'TROLLEY'" type="primary" effect="dark">台车</el-tag>
            <el-tag v-if="scope.row.assettype === 'PLATFORM'" type="primary" effect="dark">台架</el-tag>
            <el-tag v-if="scope.row.assettype === 'SHUTDOWNMAINTENANCE'" type="primary" effect="dark">停炉保养</el-tag>
            <el-tag v-if="scope.row.assettype === 'EXTERNALHYDRAULIC'" type="primary" effect="dark">外部液压管路检查</el-tag>
            <el-tag v-if="scope.row.assettype === 'OUTERAXIS'" type="primary" effect="dark">外部轴</el-tag>
            <el-tag v-if="scope.row.assettype === 'SYSTEM'" type="primary" effect="dark">系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIMITDEVICE'" type="primary" effect="dark">限位装置</el-tag>
            <el-tag v-if="scope.row.assettype === 'LINEINSPECTION'" type="primary" effect="dark">线路检查</el-tag>
            <el-tag v-if="scope.row.assettype === 'CAR'" type="primary" effect="dark">小车</el-tag>
            <el-tag v-if="scope.row.assettype === 'CANTILEVERBEAM'" type="primary" effect="dark">悬臂梁</el-tag>
            <el-tag v-if="scope.row.assettype === 'CIRCULATINGCOOLINGWATER'" type="primary" effect="dark">循环冷却水</el-tag>
            <el-tag v-if="scope.row.assettype === 'PRESSUREGAUGE'" type="primary" effect="dark">压力表</el-tag>
            <el-tag v-if="scope.row.assettype === 'PRESSURETRANSMITTER'" type="primary" effect="dark">压力表、压力变送器</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICPRESSURE'" type="primary" effect="dark">液压</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICPUMPTESTMODULE'" type="primary" effect="dark">液压泵试验模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICPART'" type="primary" effect="dark">液压部分</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICPOWERMODULE'" type="primary" effect="dark">液压动力模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICAUXILIARYMODULE'" type="primary" effect="dark">液压辅件模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICANDBRAKESYSTEM'" type="primary" effect="dark">液压及制动系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICMOTORTESTMODULE'" type="primary" effect="dark">液压马达试验模块</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICLUBRICATIONSYSTEM'" type="primary" effect="dark">液压润滑系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'CYLINDER'" type="primary" effect="dark">油缸</el-tag>
            <el-tag v-if="scope.row.assettype === 'OILGASPIPELINESYSTEM'" type="primary" effect="dark">油气管路系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'OILGASSYSTEM'" type="primary" effect="dark">油气系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'OILATOMIZER'" type="primary" effect="dark">油雾器</el-tag>
            <el-tag v-if="scope.row.assettype === 'HYDRAULICPRESSTABLE'" type="primary" effect="dark">油压机工作台</el-tag>
            <el-tag v-if="scope.row.assettype === 'APPEARANCESURFACEOILPRESS'" type="primary" effect="dark">油压机外观及表面</el-tag>
            <el-tag v-if="scope.row.assettype === 'LIGHTINGDISTRIBUTIONCABINET'" type="primary" effect="dark">照明配电柜</el-tag>
            <el-tag v-if="scope.row.assettype === 'BRAKINGSYSTEM'" type="primary" effect="dark">制动系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'HOST'" type="primary" effect="dark">主机</el-tag>
            <el-tag v-if="scope.row.assettype === 'HOSTPOWERSUPPLY'" type="primary" effect="dark">主机电源</el-tag>
            <el-tag v-if="scope.row.assettype === 'MAINENGINESWITCH'" type="primary" effect="dark">主机开关</el-tag>
            <el-tag v-if="scope.row.assettype === 'MAINENGINEHOUSING'" type="primary" effect="dark">主机外壳</el-tag>
            <el-tag v-if="scope.row.assettype === 'MAINBEAM'" type="primary" effect="dark">主梁</el-tag>
            <el-tag v-if="scope.row.assettype === 'STEERINGSYSTEM'" type="primary" effect="dark">转向系统</el-tag>
            <el-tag v-if="scope.row.assettype === 'unreal'" type="primary" effect="dark">虚拟设备</el-tag>
            <el-tag v-if="scope.row.assettype === 'CHECK'" type="primary" effect="dark">检测</el-tag>
          </template> -->
        </vxe-table-column>
        <vxe-table-column title="保养类型" field="maintainType" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag type="primary" effect="dark">{{ getMaintainTypeText(scope.row.maintainType) }}</el-tag>
            <!-- <el-tag v-if="scope.row.maintainType === 'DAILY'" type="primary" effect="dark">日保养</el-tag>
            <el-tag v-if="scope.row.maintainType === 'WEEKLY'" type="primary" effect="dark">周保养</el-tag>
            <el-tag v-if="scope.row.maintainType === 'FIRSTLEVEL'" type="primary" effect="dark">一级保养</el-tag>
            <el-tag v-if="scope.row.maintainType === 'SECONDLEVEL'" type="primary" effect="dark">二级保养</el-tag> -->
          </template>
        </vxe-table-column>
        <vxe-table-column title="保养开始时间" field="planBeginDate" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="保养情况" field="taskStatus" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag :type="getStatusColor(scope.row.taskStatus)" effect="dark">{{ getStatusText(scope.row.taskStatus) }}</el-tag>
            <!-- <el-tag v-if="scope.row.taskStatus === 'PENDING'" type="primary" effect="dark">待处理</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'PROCESSED'" type="primary" effect="dark">已处理</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'LOCKED'" type="primary" effect="dark">已锁定</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'OVERTIME'" type="primary" effect="dark">已超时</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'FIRSTCHCEK'" type="primary" effect="dark">一次抽检</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'SECONDCHECK'" type="primary" effect="dark">二次抽检</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'DONE'" type="primary" effect="dark">结束</el-tag> -->
          </template>
        </vxe-table-column>

        <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.taskId)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.taskId,scope.row.taskNumber)">删除
            </el-button>
          </template>
        </vxe-table-column> -->
      </vxe-table>
      <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="current"
          :page-size="size"
          :total="total"
          :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
          @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from '../components/AddProject.vue'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

export default {
  name: 'maintain',
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      search: '',
      formInline:{
        taskStatus: '',
        datelist:'',
      },

      dataListSelectionsId: '',
      dataListSelectionsName: '',
      isAloneDelete: ''
    }
  },
  components: {
    addOrUpdate,
    singleSelectionTree
  },
  created() {
    this.getDataList()
  },
  methods: {
    // 每页数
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

    refresh() {
      this.search = '';
      (this.formInline.taskStatus = "");
      (this.formInline.datelist = "");

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].taskId)
        this.dataListSelectionsName.push(val.records[i].taskNumber)
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);
      
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/equipmentmanage/maintain'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          // 'search': this.search
          'search': json
        })
      }).then(({data}) => {
        // console.log("保养信息：",data);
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
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id)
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
                        您确定要对任务编号为&nbsp ${names.join(', ')} &nbsp的任务进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/safeproduction/yhd'),
          method: 'delete',
          data: this.appHttp.adornParams(ids)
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

    //获取文件名称
    getFilename(){
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) { m = "0" + m;}
      if (d < 10) { d = "0" + d;}
      this.filename = "导出数据" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll(){
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }
      this.getFilename();
      this.dataListLoading = true;
      //查询条件
      var json = JSON.stringify(this.formInline);
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/equipmentmanage/maintain/getAlltoExcel'),
        method: 'get',
        params: this.appHttp.adornParams({
          'search': json
        }),
      }).then(({data}) => {
        // console.log("全部导出：",data);
        if (data && data.code === 40000) {
          window.open(data.page, "_blank");
          this.getDataList()
          // if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            // const list = data.page;
            // // 导出数据之前的处理
            // for (let i = 0; i < list.length; i++) {
            //   list[i].assettype = this.getAssettypeText(list[i].assettype)
            //   list[i].maintainType = this.getMaintainTypeText(list[i].maintainType);
            //   list[i].taskStatus = this.getStatusText(list[i].taskStatus);
            // }
            // this.$refs.dataTable.exportData({
            //   //默认勾选源
            //   filename:this.filename,
            //   //是否显示头部
            //   isHeader:true,
            //   //是否显示尾部
            //   isFooter:true,
            //   //原数据是否显示，有则不渲染表格，无则渲染表格
            //   original:false,
            //   type:"xml",
            //   data:list,
            //   isMerge:true,
            //   message:true,
            // });
            // this.getDataList()
          // } else {
          //   this.dataList = []
          //   this.total = 0
          // }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })

    },

    //设备类别文字
    getAssettypeText(assettype) {
      switch (assettype) {
        case "METALCUTTING":
          return "金切";
        case "WELDCUTTING":
          return "焊接与切割设备";
        case "VEHICLE":
          return "厂内机动车辆";
        case "SHEARING":
          return "冲剪亚";
        case "FURNACE":
          return "工业炉窑";
        case "BOILER":
          return "锅炉与辅机";
        case "PROTECTION":
          return "环保设备";
        case "COMPRESSOR":
          return "空压机";
        case "LIFTING":
          return "起重";
        case "OILTANK":
          return "酸碱油槽及电镀槽";
        case "PAINTING":
          return "涂装设备";
        case "MULTIPLE":
          return "综合设备";
        case "SELFSPECIAL":
          return "自有专用设备";
        case "PUNCHING":
          return "冲剪压";
        case "ROBOT":
          return "机器人";
        case "SAFEENCLOSURE":
          return "安全附件";
        case "PUMPCABINET":
          return "泵压机柜内检查";
        case "POSITIONER":
          return "变位机";
        case "SURFACE":
          return "表面";
        case "INSULATION":
          return "测绝缘及保养";
        case "EXTERIOR":
          return "车身外况";
        case "GEARBOX":
          return "齿轮箱";
        case "AIRTANK":
          return "储气罐";
        case "PROCESSSYSTEM":
          return "处理系统";
        case "DRIVESYSTEM":
          return "传动系统";
        case "TRANSMISSION":
          return "传动装置";
        case "CABLE":
          return "电缆";
        case "BATTERY":
          return "电瓶";
        case "BATTERYCHARGER":
          return "电瓶充电器及电器系统";
        case "BATTERYGROUP":
          return "电瓶组";
        case "ELECTRICAL":
          return "电气";
        case "ELECTRICALPART":
          return "电气部分";
        case "CONTROLMODULE":
          return "电气操控模块";
        case "ELECTRICALMODULE":
          return "电器部分";
        case "ELECTRICALSYSTEM":
          return "电器系统";
        case "POWERSUPPLY":
          return "电源";
        case "POWERSYSTEM":
          return "电源系统";
        case "POWERHOST":
          return "电源主机";
        case "ENGINE":
          return "发动机";
        case "VALVEMODULE":
          return "阀组试验模块";
        case "WATERFILTER":
          return "分水滤清器";
        case "AUXILIARYEQUIPMENT":
          return "辅助设备";
        case "WATERSUPPLYEQUIPMENT":
          return "给水设备";
        case "PIPING":
          return "管路";
        case "PIPINGSYSTEM":
          return "管路系统";
        case "TRACK":
          return "轨道";
        case "BOILERBODY":
          return "锅炉本体";
        case "FILTRATIONSYSTEM":
          return "过滤系统";
        case "WELDINGHANDLE":
          return "焊把";
        case "WELDLINE":
          return "焊缝";
        case "INSIDEWELDINGMACHINE":
          return "焊机内部";
        case "WELDINGTORCH":
          return "焊枪";
        case "WELDINGGUNMECHANISM":
          return "焊枪机构";
        case "WALKINGMECHANISM":
          return "行走机构";
        case "ROBOTNOUMENON":
          return "机器人本体";
        case "MECHANICS":
          return "机械";
        case "MECHANICALSYSTEM":
          return "机械系统";
        case "LASER":
          return "激光器";
        case "EMERGENCYSTOPBUTTON":
          return "急停按钮";
        case "DECELERATIONDRIVE":
          return "减速传动装置";
        case "GEARBOXSYSTEM":
          return "减速箱、传动、润滑系统";
        case "GEARBOXTRANSMISSIONSYSTEM":
          return "减速箱、传动系统";
        case "AIRWINDOW":
          return "进出风窗";
        case "PRECISIONRECOVERY":
          return "精度恢复";
        case "PRECISIONADJUSTMENT":
          return "精度调整";
        case "WARNINGSYSTEM":
          return "警示系统";
        case "PURIFICATIONSYSTEM":
          return "净化系统";
        case "PURIFICATIONUNIT":
          return "净化装置";
        case "AIRCONDITIONER":
          return "空调";
        case "AIRCOMPRESSOR":
          return "空压机";
        case "CONTROLCABINET":
          return "控制柜";
        case "COLDDRYERFILTER":
          return "冷干机及过滤器";
        case "COOLINGFAN":
          return "冷却风扇";
        case "COOLINGWATERSYSTEM":
          return "冷却水系统";
        case "COOLINGWATERTANK":
          return "冷却水箱";
        case "COOLINGSYSTEM":
          return "冷却系统";
        case "COLUMNCANTILEVERBEAM":
          return "立柱及悬臂梁";
        case "CONNECTINGCABLE":
          return "连接电缆";
        case "FURNACEBODY":
          return "炉体";
        case "TYRE":
          return "轮胎";
        case "SEALUP":
          return "密封";
        case "BLOWDOWNSYSTEM":
          return "排污系统";
        case "POWERDISTRIBUTIONCABINET":
          return "配电柜";
        case "FLATNESS":
          return "平面度";
        case "OTHER":
          return "其他";
        case "LIFTINGMECHANISM":
          return "起升机构";
        case "LIFTINGSYSTEM":
          return "起升系统";
        case "TRACHEA":
          return "气管";
        case "GASPIPELINEPART":
          return "气路管道部分";
        case "GASPLANER":
          return "气刨机内部";
        case "GASCYLINDERS":
          return "气瓶及配气盘";
        case "GASSOURCEINSPECTION":
          return "气源检查";
        case "AIRPURIFICATIONDEVICE":
          return "气源净化装置";
        case "CLEANINGSAFETY":
          return "清洁和安全";
        case "DRIVESTEERING":
          return "驱动、转向、门架、液压、刹车";
        case "COMBUSTIONSYSTEM":
          return "燃烧系统";
        case "LUBRICATION":
          return "润滑";
        case "EQUIPMENTBODY":
          return "设备本体";
        case "LIFTINGDEVICE":
          return "升降装置";
        case "TEACHINGBOX":
          return "示教盒";
        case "PRESSUREMEDIUM":
          return "试压介质";
        case 'APPEARANCEMACHINE':
          return '试验机外观';
        case 'FLASHLIGHTDOOR':
          return '手电门';
        case 'WATERTREATMENTSYSTEM':
          return '水处理系统';
        case 'WATERCOOLINGDEVICE':
          return '水冷装置';
        case 'WATERTANK':
          return '水箱';
        case 'WATERTANKFILTERSCREEN':
          return '水箱及过滤器滤网';
        case 'AIRSUPPLYSYSTEM':
          return '送气系统';
        case 'WIREFEEDINGROLLER':
          return '送丝滚轮';
        case 'WIREFEEDER':
          return '送丝机';
        case 'WIREFEEDERCOVER':
          return '送丝机防护罩';
        case 'WIREFEEDINGHOSE':
          return '送丝软管';
        case 'WIREFEEDINGSYSTEM':
          return '送丝系统';
        case 'TROLLEY':
          return '台车';
        case 'PLATFORM':
          return '台架';
        case 'SHUTDOWNMAINTENANCE':
          return '停炉保养';
        case 'EXTERNALHYDRAULIC':
          return '外部液压管路检查';
        case 'OUTERAXIS':
          return '外部轴';
        case 'SYSTEM':
          return '系统';
        case 'LIMITDEVICE':
          return '限位装置';
        case 'LINEINSPECTION':
          return '线路检查';
        case 'CAR':
          return '小车';
        case 'CANTILEVERBEAM':
          return '悬臂梁';
        case 'CIRCULATINGCOOLINGWATER':
          return '循环冷却水';
        case 'PRESSUREGAUGE':
          return '压力表';
        case 'PRESSURETRANSMITTER':
          return '压力表、压力变送器';
        case 'HYDRAULICPRESSURE':
          return '液压';
        case 'HYDRAULICPUMPTESTMODULE':
          return '液压泵试验模块';
        case 'HYDRAULICPART':
          return '液压部分';
        case 'HYDRAULICPOWERMODULE':
          return '液压动力模块';
        case 'HYDRAULICAUXILIARYMODULE':
          return '液压辅件模块';
        case 'HYDRAULICANDBRAKESYSTEM':
          return '液压及制动系统';
        case 'HYDRAULICMOTORTESTMODULE':
          return '液压马达试验模块';
        case 'HYDRAULICLUBRICATIONSYSTEM':
          return '液压润滑系统';
        case 'CYLINDER':
          return '油缸';
        case 'OILGASPIPELINESYSTEM':
          return '油气管路系统';
        case 'OILGASSYSTEM':
          return '油气系统';
        case 'OILATOMIZER':
          return '油雾器';
        case 'HYDRAULICPRESSTABLE':
          return '油压机工作台';
        case 'APPEARANCESURFACEOILPRESS':
          return '油压机外观及表面';
        case 'LIGHTINGDISTRIBUTIONCABINET':
          return '照明配电柜';
        case 'BRAKINGSYSTEM':
          return '制动系统';
        case 'HOST':
          return '主机';
        case 'HOSTPOWERSUPPLY':
          return '主机电源';
        case 'MAINENGINESWITCH':
          return '主机开关';
        case 'MAINENGINEHOUSING':
          return '主机外壳';
        case 'MAINBEAM':
          return '主梁';
        case 'STEERINGSYSTEM':
          return '转向系统';
        case 'unreal':
          return '虚拟设备';
        case 'CHECK':
          return '检测';
        default:
          return assettype;
      }
    },
    //保养类型文字
    getMaintainTypeText(maintainType) {
      switch (maintainType) {
        case 'DAILY':
          return '日保养';
        case 'WEEKLY':
          return '周保养';
        case 'FIRSTLEVEL':
          return '一级保养';
        case 'SECONDLEVEL':
          return '二级保养';
        default:
          return maintainType;
      }
    },
    //保养状态颜色
    getStatusColor(status) {
      switch (status) {
        case 'PENDING':
          return 'primary';
        case 'PROCESSED':
          return 'success';
        case 'LOCKED':
          return 'warning';
        case 'OVERTIME':
          return 'danger';
        case 'FIRSTCHCEK':
          return 'info';
        case 'SECONDCHECK':
          return 'info';
        case 'DONE':
          return 'success';
        default:
          return '';
      }
    },
    //保养状态文字
    getStatusText(status) {
      switch (status) {
        case 'PENDING':
          return '待处理';
        case 'PROCESSED':
          return '已处理';
        case 'LOCKED':
          return '已锁定';
        case 'OVERTIME':
          return '已超时';
        case 'FIRSTCHCEK':
          return '一次抽检';
        case 'SECONDCHECK':
          return '二次抽检';
        case 'DONE':
          return '结束';
        default:
          return status;
      }
    },
  }
}
</script>
<style scoped>
.el-input__inner::placeholder {
  white-space: normal !important;
}
</style>
