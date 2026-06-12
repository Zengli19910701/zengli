<template>
  <div class="process-flow-chart">
    <div ref="nodeInfoBox"
         class="node-info-box"
         v-show="chartNodeInfoIsShow">
      <ul id="nodeInfoBoxContent">
        <li>
          <span class="label">节点名称</span>
          <span class="text">{{currentNodeInfo.name}}</span>
        </li>
        <li>
          <span class="label">节点类型</span>
          <span class="text">{{getCurrentNodeType()}}</span>
        </li>
        <li v-if="currentNodeInfo.claimTime">
          <span class="label">开始时间</span>
          <span class="text">{{currentNodeInfo.endTime}}</span>
        </li>
        <li v-if="currentNodeInfo.endTime">
          <span class="label">办结时间</span>
          <span class="text">{{currentNodeInfo.endTime}}</span>
        </li>
        <li>
          <span class="label">进度</span>
          <span v-if="currentNodeInfo.progress==='completedAndRelevant'"
                class="text state-01">已办结（当前任务流程）</span>
          <span v-if="currentNodeInfo.progress==='completed'"
                class="text state-02">已办结</span>
          <span v-if="currentNodeInfo.progress==='reject'"
                class="text state-03">已驳回</span>
          <span v-if="currentNodeInfo.progress==='underway'"
                class="text state-02">当前任务</span>
          <span v-if="currentNodeInfo.progress==='unexecuted'"
                class="text">未办理</span>
        </li>
      </ul>
    </div>
    <div id="deliverInfoBox"
         class="deliver-info-box"
         v-if="chartDeliverInfoIsShow">
      <ul id="deliverInfoBoxContent"
          class="deliver-info-box-content">
        <li class="header">
          <i class="iconfont"
             style="color: #ff2a44;padding-right: 8px;font-size: 16px">&#xe866;</i>
          {{chartClickNodeName}}
        </li>
        <li v-for="item in deliversInfo.tasks">
          <div class="title">
            <i class="iconfont"
               style="padding-right: 8px;">&#xf12b;</i>
            {{item.hostRealName}}<span class="datetime">{{item.endTime}}</span>
          </div>
          <div class="text">
            <i class="iconfont"
               style="padding-right: 6px;font-size: 14px;color: #4a8aff">&#xe85f;</i>
            <template v-if="item.deliver&&item.deliver.deliverInfo.opinion">
              <span style="color: #f9f9f9"> {{item.deliver.deliverInfo.opinion}}</span>
            </template>
          </div>
        </li>
      </ul>
      <div class="deliver-info-box-pagination">
        <el-pagination small
                       @current-change="deliverInfoPagingChange"
                       layout="prev, pager, next"
                       :current-page="deliverInfoPagingCurrent"
                       :total="deliversInfo.total">
        </el-pagination>
      </div>
    </div>
    <div id="handleProcessChart"></div>
  </div>
</template>

<script>

export default {
  name: "ProcessFlowChart",
  data () {
    return {
      //图表节点鼠标进入显示
      chartNodeInfoIsShow: false
      //图表节点鼠标点击显示
      , chartDeliverInfoIsShow: false
      //图表节点点击事件 节点名称 NodeName
      //指定节点的转交信息列表  分页当前页
      , deliverInfoPagingCurrent: 1
      , chartClickNodeName: ''
      , currentNodeInfo: {
        code: '',
        completed: 0,
        endTime: "",
        flowId: '',
        id: '',
        name: '',
        nodeType: '',
        relevant: 0
      }
      //图表实例对象
      , myDiagram: null
    }
  },
  props: {
  },
  watch: {
    handingProcesses (val) {
      this.handingProcesses && this.chartLoad();
    }
  },
  inject: [
    'processShell'
  ],
  mounted () {
    //判断任务进程是否已获取
    this.handingProcesses && this.chartLoad();
  },
  created () {
  },
  computed: {
    handingProcesses () {
      return this.processShell.handingProcesses
    }
  },
  methods: {
    //指定节点转交信息 分页变化事件
    deliverInfoPagingChange (current) {
      this.deliverInfoPagingCurrent = current;
      //this.getStepDelivers()
    },
    getCurrentNodeType () {
      switch (this.currentNodeInfo.nodeType) {
        case 'manual':
          return "人工节点";
        case 'end':
          return "结束节点";
        case 'start':
          return "开始节点";
        default:
          return "子节点"
      }
    },
    //新任务流程图加载
    creatorModeChartLoad () {
      //流程图初始化
      this.chartInit();
      //流程图加载请求到的数据
      this.myDiagram.model = go.Model.fromJson(this.processShell.nodeInfo.flow.flowChart);
      this.chartOnload = false;
    },
    //根据数据加载图表
    chartLoad () {
      //流程图初始化
      this.chartInit();
      //按照流程信息设置流程图数据里的每个步骤和路径
      this.setChartDataByProgress();
      //流程图加载请求到的数据
      this.myDiagram.model = go.Model.fromJson(this.processShell.nodeInfo.flow.flowChart);
      //如果有驳回步骤存在，图表加载驳回的路线
      if (this.processShell.rejectObj.length > 0) {
        for (var i = 0; i < this.processShell.rejectObj.length; i++) {
          this.myDiagram.model.addLinkData(this.processShell.rejectObj[i]);
        }
      }
      //按照进度设置流程图样式
      this.setChartModelByProgress();
      this.loop();
      this.chartOnload = false;
    },
    //根据流程进度设置图表
    setChartModelByProgress () {
      let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
      this.myDiagram.model.commit(function (m) {
        let nodeDataList = m.nodeDataArray
          , linkDataList = m.linkDataArray;
        linkDataList.forEach((link, index) => {
          var linkData = link;
          //font: "14px Helvetica, Arial, sans-serif",
          if (link.progress === 'completed') {

          } else if (link.progress === 'completedAndRelevant') {

          } else if (link.progress === "reject") {
            m.set(linkData, "geo", 'close');
            m.set(linkData, "fill", '#000');
          }
        });
        nodeDataList.forEach((node, index) => {
          //定义渐变：蓝色
          /** progress的状态，
           *   未执行：unexecuted                             宽度：2 、 颜色：#3a3e4d
           *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
           *   完成：completed                               宽度：2 、 颜色：#4a8aff
           *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
           *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
           **/
          let nodeData = node;
          //font: "14px Helvetica, Arial, sans-serif",
          if (node.progress === 'completed') {
            m.set(nodeData, "strokeWidth", 1);
            m.set(nodeData, "borderColor", "#55adff");
            m.set(nodeData, "fill", "#55adff");
            m.set(nodeData, "fontColor", '#FFF');
            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.8)');
          } else if (node.progress === 'completedAndRelevant') {
            m.set(nodeData, "strokeWidth", 1);
            m.set(nodeData, "borderColor", "#24b069");
            m.set(nodeData, "fill", "#5cdb9b");
            m.set(nodeData, "fontColor", '#FFF');
            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.8)');
          } else if (node.progress === 'reject') {
            m.set(nodeData, "strokeWidth", 1);
            m.set(nodeData, "borderColor", "#3496f1");
            m.set(nodeData, "fill", '#55adff');
            m.set(nodeData, "fontColor", '#FFF');
            m.set(nodeData, "fillColor", 'rgba(255,255,255,0.9)');
          }
        })

      });
    },
    //根据流程数据 重置图表数据
    setChartDataByProgress () {
      let chart = JSON.parse(this.processShell.nodeInfo.flow.flowChart);
      let rejectObj = null;
      // 判断当前图表是否有linkFromPortIdProperty和linkToPortIdProperty的属性
      if (!chart.linkFromPortIdProperty || chart.linkToPortIdProperty) {
        chart["linkFromPortIdProperty"] = "fromPort";
        chart["linkToPortIdProperty"] = "toPort";
        this.processShell.nodeInfo.flow.flowChart = JSON.stringify(chart);
      }
      //初始化图表实例
      /** 判断节点是否是完成状态
       *  通过判断 给chartModel赋值progress（link和node相同）
       *  progress的状态， 进行中：underway 、完成：completed、驳回：reject、完成且与当前任务相关：completedAndRelevant
       * */
      this.handingProcesses.nodes.forEach((item, index) => {
        //遍历步骤节点的已完成输出连接
        item.flowOutLinks.forEach((flowLink, flowLinkIndex) => {
          //判断是否是任务相关连接 不是则是完成状态  是则是完成且相关
          if (flowLink.relevant) {
            //如果是任务相关路径
            chart.linkDataArray.forEach((chartLink, chartLinkIndex) => {
              if (chartLink.id === flowLink.id) {
                chartLink.progress = 'completedAndRelevant';
              }
            })
          } else {
            //不是任务相关路径
            chart.linkDataArray.forEach(function (chartLink, chartLinkIndex) {
              if (chartLink.id === flowLink.id) {
                chartLink.progress = 'completed';
              }
            })
          }
        });

        if (item.completed && item.relevant) {
          //如果是完成状态
          chart.nodeDataArray.forEach((itemA, indexA) => {
            //找到对应的节点
            if (itemA.id === item.id) {
              //设置属性设置为完成
              itemA.progress = 'completedAndRelevant';
            }
          });
        } else if (item.completed) {
          chart.nodeDataArray.forEach((itemA, indexA) => {
            //找到对应的节点
            if (itemA.id === item.id) {
              //设置属性设置为完成
              itemA.progress = 'completed';
            }
          });
        } else if (item.id === this.processShell.nodeInfo.id) {
          //否则设置属性为未完成
          chart.nodeDataArray.forEach((itemA, indexA) => {
            if (itemA.id === item.id) {
              this.underwayStepIndex = indexA;
              itemA.progress = 'underway';
            }
          })
        }
        //判断是否是驳回节点
        if (item.rejectToNodeIds.length > 0) {
          //如果是驳回节点，添加新的连接
          item.rejectToNodeIds.forEach((reject, rejectIndex) => {
            let toId = reject,
              fromId = item.id,
              toKey = 0,
              fromKey = 0;
            //遍历找到 两个节点的KEY
            chart.nodeDataArray.forEach((node, nodeIndex) => {
              //判断当前节点的ID
              if (node.id === toId) {
                //设置节点进度标识
                // node.progress = 'reject';
                //获取节点KEY
                toKey = node.key;

              } else if (node.id === fromId) {
                node.progress = 'reject';
                fromKey = node.key;

              }
            });
            this.processShell.rejectObj.push({ from: fromKey, to: toKey, progress: 'reject' })
          });
          //创建驳回连接线  程度类型
        }
      });
      //判断节点里没有progress属性的，给其赋值
      chart.nodeDataArray.forEach((node, nodeIndex) => {
        if (!node.progress) {
          node['progress'] = 'unexecuted'
        }
      });
      chart.linkDataArray.forEach((link, linkIndex) => {
        if (!link.progress) {
          link['progress'] = 'unexecuted'
        }
      });
      this.processShell.nodeInfo.flow.flowChart = JSON.stringify(chart);
    },

    flash () {
      let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
      let blueBrush = $MAKE(go.Brush, "Linear", { 0: "#00B4DB", 1: "#0083B0" });
      let _this = this;
      //定义渐变：绿色
      let greenBrush = $MAKE(go.Brush, "Linear", { 0: "#93F9B9", 1: "#1D976C" });
      // all model changes should happen in a transaction
      _this.myDiagram.model.commit(function (m) {
        let data = m.nodeDataArray[_this.underwayStepIndex];  // get the first node data
        if (!data) {
          return
        }
        if (data.borderColor === "#24b069") {
          m.set(data, "strokeWidth", 1);
          m.set(data, "borderColor", "#a8c2ff");
          m.set(data, "fill", "#edf1ff");
          m.set(data, "fontColor", '#5c5c5c');
          m.set(data, "fillColor", '#4a8aff');
        } else {
          m.set(data, "strokeWidth", 1);
          m.set(data, "borderColor", "#24b069");
          m.set(data, "fill", "#5cdb9b");
          m.set(data, "fontColor", '#FFF');
          m.set(data, "fillColor", 'rgba(255,255,255,0.8)');
        }
      }, "flash");
    },
    //图表动画定时器 循环执行
    loop () {
      let _this = this;
      setTimeout(function () {
        _this.flash();
        _this.loop();
      }, 700);
    },
    /** 图表初始化
     *
     * */
    chartInit () {
      let _this = this;
      if (window.goSamples) goSamples();  // init for these samples -- you don't need to call this
      let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
      let icons = {
        user: "M967.86963 773.575111l-71.755852-71.604148 35.877926-35.764148c11.908741-11.870815 83.626667 59.733333 71.717926 71.604148l-35.877926 35.764148z m-208.402963 207.985778l-71.755852-71.604148 195.015111-193.080889 71.755852 71.566222-195.015111 193.118815zM646.371556 1024l27.382518-100.124444 71.111111 71.035259-98.493629 29.089185z m-34.247112-125.003852l-16.952888 56.471704c-45.397333 2.389333-104.903111 3.413333-160.919704 3.413333-265.367704 0-415.288889-20.555852-415.288889-119.845926 0-80.668444 61.288296-183.637333 272.042667-242.30874 50.479407-11.681185 75.548444-61.591704 30.53037-108.088889h0.379259c-58.785185-56.699259-97.848889-153.069037-97.848889-248.907852C224.06637 90.642963 318.122667 0 434.213926 0c116.091259 0 210.185481 90.718815 210.185481 239.691852 0 96.180148-39.367111 192.853333-98.455703 249.438815-44.145778 46.383407-19.418074 95.383704 30.492444 107.406222 151.021037 52.717037 215.684741 118.139259 215.684741 118.139259l-179.996445 184.32z",
        none: "",
        subFlow: "M391.716612 464.665471a171.551311 171.551311 0 0 1 0 85.207605l294.250262 170.41521a170.41521 170.41521 0 1 1-60.213374 96.568618l-293.114161-170.415209a170.41521 170.41521 0 1 1-6.816608-273.800437L625.7535 197.681643A170.41521 170.41521 0 1 1 796.168709 340.830419a169.279108 169.279108 0 0 1-113.610139-44.307954z",
        close: "M31.708 25.708c-0-0-0-0-0-0l-9.708-9.708 9.708-9.708c0-0 0-0 0-0 0.105-0.105 0.18-0.227 0.229-0.357 0.133-0.356 0.057-0.771-0.229-1.057l-4.586-4.586c-0.286-0.286-0.702-0.361-1.057-0.229-0.13 0.048-0.252 0.124-0.357 0.228 0 0-0 0-0 0l-9.708 9.708-9.708-9.708c-0-0-0-0-0-0-0.105-0.104-0.227-0.18-0.357-0.228-0.356-0.133-0.771-0.057-1.057 0.229l-4.586 4.586c-0.286 0.286-0.361 0.702-0.229 1.057 0.049 0.13 0.124 0.252 0.229 0.357 0 0 0 0 0 0l9.708 9.708-9.708 9.708c-0 0-0 0-0 0-0.104 0.105-0.18 0.227-0.229 0.357-0.133 0.355-0.057 0.771 0.229 1.057l4.586 4.586c0.286 0.286 0.702 0.361 1.057 0.229 0.13-0.049 0.252-0.124 0.357-0.229 0-0 0-0 0-0l9.708-9.708 9.708 9.708c0 0 0 0 0 0 0.105 0.105 0.227 0.18 0.357 0.229 0.356 0.133 0.771 0.057 1.057-0.229l4.586-4.586c0.286-0.286 0.362-0.702 0.229-1.057-0.049-0.13-0.124-0.252-0.229-0.357z"
        , free: "M608 768a64 64 0 0 1 64 64v64a64 64 0 0 1-64 64h-192a64 64 0 0 1-64-64v-64a64 64 0 0 1 64-64h192zM288 480a32 32 0 0 1 0 64H128v288l64-2.624V768l128 96-128 96v-64H128a64 64 0 0 1-64-64v-288a64 64 0 0 1 64-64h160z m224-128l160 128v64.192L512 672l-160-127.808V480l160-128z m384-224a64 64 0 0 1 64 64v288a64 64 0 0 1-64 64h-64v64l-128-96 128-96v61.376L896 480V192h-160a32 32 0 0 1 0-64h160z m-288-64a64 64 0 0 1 64 64v64a64 64 0 0 1-64 64h-192a64 64 0 0 1-64-64V128a64 64 0 0 1 64-64h192z"
      };

      function getAttrByState (type, progress) {
        if (type === 0) {
          if (progress === 'unexecuted') {
            //进行中
            return 'rgba(0,0,0,0.4)'
          } else if (progress === 'completed') {
            //完成
            return '#4a8aff'
          } else if (progress === 'reject') {
            //驳回
            return '#ff2a44'
          } else if (progress === 'completedAndRelevant') {
            //驳回
            return '#1a9d00'
          }
        } else if (type === 1) {
          if (progress === 'unexecuted') {
            //进行中
            return 1
          } else if (progress === 'completed') {
            //完成
            return 1
          } else if (progress === 'reject') {
            //驳回
            return 2
          } else if (progress === 'completedAndRelevant') {
            //驳回
            return 1
          }
        }

      }

      _this.myDiagram =
        $MAKE(go.Diagram, "handleProcessChart",  // must name or refer to the DIV HTML element
          {
            "toolManager.mouseWheelBehavior": go.ToolManager.WheelZoom,
            //拖动工具#是否能拖动链接
            "draggingTool.dragsLink": true,
            //拖动工具#是否启用网格对齐
            "draggingTool.isGridSnapEnabled": true,
            //链接工具#未链接的连接线是否有效
            //"linkingTool.isUnconnectedLinkValid": false,
            //链接工具#节点上的链接接口热区范围
            // "linkingTool.portGravity": 0,
            //再链接工具(换衬工具)#未链接的连接线是否有效
            "relinkingTool.isUnconnectedLinkValid": false,
            //再链接工具(换衬工具)#节点上的链接接口热区范围
            "relinkingTool.portGravity": 20,
            //再链接工具(换衬工具)#手动转移连接线端点：起点
            "LinkDrawn": showLinkLabel,  // this DiagramEvent listener is defined below
            "LinkRelinked": showLinkLabel,
            //旋转工具#手柄定位
            /* "rotatingTool.handleAngle": 270,
             //旋转工具#手柄距离
             "rotatingTool.handleDistance": 30,
             //旋转工具#最小旋转角度
             "rotatingTool.snapAngleMultiple": 15,
             //旋转工具#捕捉角度
             "rotatingTool.snapAngleEpsilon": 15,*/
            //撤销工具#启用否
            "undoManager.isEnabled": false,
            "isReadOnly": true
          }, {
          click: function () {
            _this.chartDeliverInfoIsShow = false
          }
        }
        );

      //用来生成图标处理
      function geoFunc (geoname) {
        if (!geoname) return null;
        var geo = icons[geoname];
        if (geo === undefined) geo = icons["heart"];  // use this for an unknown icon name
        if (typeof geo === "string") {
          geo = icons[geoname] = go.Geometry.parse(geo, true);  // 填充每个几何图形
        }
        return geo;
      }

      //节点连接端口生成方法
      function makePort (name, align, spot, output, input) {
        var horizontal = align.equals(go.Spot.Top) || align.equals(go.Spot.Bottom);
        // the port is basically just a transparent rectangle that stretches along the side of the node,
        // and becomes colored when the mouse passes over it
        return $MAKE(go.Shape,
          {
            fill: "transparent",  // changed to a color in the mouseEnter event handler
            strokeWidth: 0,  // no stroke
            width: horizontal ? NaN : 8,  // if not stretching horizontally, just 8 wide
            height: !horizontal ? NaN : 8,  // if not stretching vertically, just 8 tall
            alignment: align,  // align the port on the main Shape
            stretch: (horizontal ? go.GraphObject.Horizontal : go.GraphObject.Vertical),
            portId: name,  // declare this object to be a "port"
            fromSpot: spot,  // declare where links may connect at this port
            fromLinkable: output,  // declare whether the user may draw links from here
            toSpot: spot,  // declare where links may connect at this port
            toLinkable: input,  // declare whether the user may draw links to here
            cursor: "pointer",  // show a different cursor to indicate potential link point
            mouseEnter: function (e, port) {  // the PORT argument will be this Shape
              if (!e.diagram.isReadOnly) port.fill = "rgba(255,0,255,0.5)";
            },
            mouseLeave: function (e, port) {
              port.fill = "transparent";
            },

          });
      }

      //图形节点选择器模板
      let nodeSelectionAdornmentTemplate =
        $MAKE(go.Adornment, "Auto",
          $MAKE(go.Shape, { fill: null, stroke: "deepskyblue", strokeWidth: 1.5, strokeDashArray: [4, 2] }),
          $MAKE(go.Placeholder)
        );
      //节点模板
      _this.myDiagram.nodeTemplate =
        $MAKE(go.Node, "Auto",
          //节点连接线端点定位点模板
          //go#Binding（结合）定义JSON数据来源名称    locatio n(未知):这里定义 loc
          // new go.Binding("figure", "figure"),
          {
            selectable: true,
            selectionAdornmentTemplate: nodeSelectionAdornmentTemplate,
            resizable: true,
            resizeObjectName: "PANEL",
            rotatable: false,
            isShadowed: true,
            shadowBlur: 8,
            shadowColor: 'rgba(0,0,0,0.1)',
            shadowOffset: new go.Point(0, 5)
            /*  fromLinkable: true,
              toLinkable: true,*/
          },
          new go.Binding("location", "loc", go.Point.parse).makeTwoWay(go.Point.stringify),
          //节点是否可选
          new go.Binding("resizable", "type", function (type) {
            if (type === 'end' || type === 'start') {
              return false
            } else {
              return true
            }
          }),
          new go.Binding("angle").makeTwoWay(),

          $MAKE(go.Panel, "Auto",
            //矩形面板
            {
              name: "PANEL",
              fromLinkable: true,
              toLinkable: true,
            },
            /** progress的状态，
             *   未执行：unexecuted                             宽度：2 、 颜色：#3a3e4d
             *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
             *   完成：completed                               宽度：2 、 颜色：#4a8aff
             *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
             *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
             **/
            //new go.Binding("figure", "figure"),
            new go.Binding("desiredSize", "size", go.Size.parse).makeTwoWay(go.Size.stringify),
            //矩形面板
            $MAKE(go.Shape, "Rectangle",  // 形状  Rectangle（矩形）、RoundedRectangle（圆角矩形），Ellipse（椭圆形），Triangle（三角形），Diamond（菱形），Circle（圆形）等
              {
                //portId: "", // 默认端口：如果链路数据上没有点，则使用最近的一端
                /*fromLinkable: true,
                toLinkable: true,*/
                cursor: "pointer",
                fill: "white",  // default color
                //strokeWidth: 1,
                //stroke: 'rgba(0,0,0,0.4)'
              },
              new go.Binding('strokeWidth'),  //边框宽
              //new go.Binding('stroke'),       //边框颜色
              new go.Binding("figure"),       //图形
              new go.Binding("fill"),          //图形填充
              new go.Binding("stroke", 'borderColor', function (stroke) {
                return stroke
              }),
            ),
            $MAKE(go.Shape, {
              margin: 4,
              strokeWidth: 0,
              width: 20,
              alignment: go.Spot.TopRight,
              height: 20,
            },
              new go.Binding("geometry", "geo", geoFunc),
              new go.Binding("fill", "fillColor", function (fill) {
                return fill
              }) //'#000'
            ),
            //文本看板
            $MAKE(go.TextBlock,
              {
                font: "12px 微软雅黑, Microsoft Yahei, PingFang SC ,Droid Sans",
                //margin: 4,
                //alignment: go.Spot.BottomRight,
                //maxSize: go.Size(80, NaN),
                wrap: go.TextBlock.WrapFit,
                textAlign: "left",
                editable: false
              },
              new go.Binding("font", "reFont", function (reFont) {
                return reFont
              }),
              new go.Binding("text"),
              new go.Binding("maxSize", "type", (type) => {
                if (type === 'subflow' || type === 'manual') {
                  return new go.Size(60, NaN)
                }
              }),
              new go.Binding("stroke", "fontColor", function (color) {
                return color
              }),
              new go.Binding("alignment", "type", (type) => {
                if (type === 'end' || type === 'start') {
                  return go.Spot.Center
                } else {
                  return go.Spot.BottomLeft
                }
              }),
              new go.Binding("margin", "type", (type) => {
                if (type === 'end' || type === 'start') {
                  return 0
                } else {
                  return 5
                }
              }),
            ),
          ),
          makePort("T", go.Spot.Top, go.Spot.TopSide, true, true),
          makePort("L", go.Spot.Left, go.Spot.LeftSide, true, true),
          makePort("R", go.Spot.Right, go.Spot.RightSide, true, true),
          makePort("B", go.Spot.Bottom, go.Spot.BottomSide, true, true),
          {
            //鼠标进入
            mouseEnter: (e, node) => {
              if (!e.event || !node.data.progress || !_this.processShell.handingProcesses) return;
              let left = e.event.offsetX + 10 + 'px'
                , top = e.event.offsetY + 10 + 'px'
                , nodeId = node.data.id;
              let elNodeInfo = _this.$refs.nodeInfoBox;
              //currentNodeInfo
              _this.currentNodeInfo = {};

              _this.processShell.handingProcesses.nodes.forEach((nodeItem, index) => {
                if (nodeItem.id === nodeId) {
                  _this.currentNodeInfo = nodeItem;

                }
              });
              if (node.data.progress) {
                _this.currentNodeInfo.progress = node.data.progress;
                _this.currentNodeInfo.name = node.data.text;
              } else {
                return;
              }
              elNodeInfo.style.top = top;
              elNodeInfo.style.left = left;

              _this.chartNodeInfoIsShow = true;
            },
            mouseLeave: (e, node) => {
              _this.chartNodeInfoIsShow = false;
            },
            click: (e, node) => {
              //e.event.stopPropagation();// 其余浏览器 阻止事件冒泡
              e.event.stopPropagation();
              let nodeType = node.data.type,
                nodeProgress = node.data.progress,
                deliversInfo = {};
              //当前节点Id改变
              _this.chartClickNodeId = node.data.id;
              //重置分页当前页
              _this.deliverInfoPagingCurrent = 1;
              //当前节点名称改变
              _this.chartClickNodeName = node.data.text;
              if (nodeType !== 'manual' && nodeType !== 'subFlow') {
                _this.chartDeliverInfoIsShow = false;
                return
              }
              if (nodeProgress !== 'completedAndRelevant' && nodeProgress !== 'completed') {
                _this.chartDeliverInfoIsShow = false;
                return
              }
              if (!_this.processShell.handingProcesses.nodes) {
                _this.chartDeliverInfoIsShow = false;
                return
              }
              this.handingProcesses.nodes.forEach((nodeItem, index) => {
                if (nodeItem.id === _this.chartClickNodeId) {
                  _this.deliversInfo = nodeItem;
                }
              });
              if (node.data.progress) {
                _this.deliversInfo.progress = node.data.progress;
              } else {
                return
              }


              _this.chartDeliverInfoIsShow = true;
            }
          }
        );
      _this.myDiagram.linkTemplate = $MAKE(go.Link, {
        routing: go.Link.AvoidsNodes,
        curve: go.Link.JumpOver,
        corner: 6,
        toShortLength: 4,
        relinkableFrom: false,
        relinkableTo: false,
        reshapable: false,
        resegmentable: false,
        // mouse-overs subtly highlight links:
        selectionAdorned: false
      },

        new go.Binding("points").makeTwoWay(),
        /*  new go.Binding("fromEndSegmentLength",'fromLength', function (fromLength) {
              return fromLength ? 20 : fromLength;
          }),
          new go.Binding("toEndSegmentLength", 'toLength',function (toLength) {
              return toLength ? 20 : toLength;
          }),*/
        $MAKE(go.Shape,  // the highlight shape, normally transparent
          { isPanelMain: true, strokeWidth: 8, stroke: "transparent", name: "HIGHLIGHT" }),

        $MAKE(go.Shape,  // the link path shape
          { isPanelMain: true },
          new go.Binding("strokeWidth", "progress", function (progress) {
            /** progress的状态，
             *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
             *   完成：completed                               宽度：2 、 颜色：#4a8aff
             *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
             *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
             **/
            return getAttrByState(1, progress)
          }),
          new go.Binding("stroke", "progress", function (progress) {
            return getAttrByState(0, progress)
          }),
        ),

        $MAKE(go.Shape, {
          graduatedStart: 0,
          fromArrow: 'x',
          scale: 2.4,
          stroke: "#FFF",
          visible: false,
          strokeWidth: 1.8,
          segmentIndex: 0,
          alignmentFocus: go.Spot.Center,
          background: 'red'
        },
          new go.Binding("visible", "progress", function (progress) {
            return progress === 'reject'
          }),
        ),
        $MAKE(go.Shape,  // the arrowhead
          { toArrow: "standard" },
          new go.Binding("fill", "progress", function (progress) {
            return getAttrByState(0, progress)
          }),
          new go.Binding("stroke", "progress", function (progress) {
            return getAttrByState(0, progress)
          }),
          new go.Binding("strokeWidth", "progress", function (progress) {
            if (progress === 'underway') {
              //进行中
              return 0
            } else if (progress === 'completed') {
              //完成
              return 0
            } else if (progress === 'reject') {
              //驳回
              return 2
            } else if (progress === 'completedAndRelevant') {
              //驳回
              return 1
            }
          }),
        ),
        $MAKE(go.Panel, "Auto",  // the link label, normally not visible
          { visible: false, name: "LABEL", segmentIndex: 2, segmentFraction: 0.5 },
          new go.Binding("visible", "visible").makeTwoWay(),
          /*$MAKE(go.Shape, "RoundedRectangle",  // the label shape
              {fill: "#F8F8F8", strokeWidth: 0}),*/
          /*$MAKE(go.TextBlock, "Yes",  // the label
              {
                  textAlign: "center",
                  font: "10pt helvetica, arial, sans-serif",
                  stroke: "#333333",
                  editable: true
              },
              new go.Binding("text").makeTwoWay())*/
        )
      );
      //禁用键盘监听事件
      _this.myDiagram.commandHandler.doKeyDown = function () {
        var e = _this.myDiagram.lastInput;
        var control = e.control || e.meta;
        var key = e.key;
        if (control && (key === 'Z' || key === 'Y')) return;
        if (key === 'Del' || key === 'Backspace') return;

        go.CommandHandler.prototype.doKeyDown.call(this);
      };

      function showLinkLabel (e) {
        var label = e.subject.findObject("LABEL");
        if (label !== null) label.visible = (e.subject.fromNode.data.category === "Conditional");
      }

      // initTokens();
    },
  }
}
</script>

<style lang="scss">
</style>
