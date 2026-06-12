<template>
  <div class="demo-search-list">
    <div class="demo-card-list__header">
      <div class="demo-card-list__header-title">列表搜索</div>
      <div style="margin-top: 15px;">
        <el-input placeholder="请输入内容" v-model="input3" class="input-with-select search-button">
          <el-button
            style="background: #409EFF;color: #fff;height:40px;"
            slot="append"
            type="primary"
            size="small"
          >搜索</el-button>
        </el-input>
      </div>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="文章" name="first">
          <div class="demo-card-list__main">
            <el-card
              shadow="never"
              class="demo-filter-list__main-filter"
              body-style="padding:16px 16px 0px 16px"
            >
              <el-form size="small" label-width="120px">
                <el-form-item label="所属类目：">
                  <el-radio-group v-model="radio1">
                    <el-radio-button label="全部"></el-radio-button>
                    <el-radio-button label="类目一"></el-radio-button>
                    <el-radio-button label="类目二"></el-radio-button>
                    <el-radio-button label="类目三"></el-radio-button>
                    <el-radio-button label="类目四"></el-radio-button>
                    <el-radio-button label="类目五"></el-radio-button>
                    <el-radio-button label="类目六"></el-radio-button>
                  </el-radio-group>
                </el-form-item>

                <el-row :gutter="16" style="margin-top: 30px;">
                  <el-col v-if="isOpen" :xl="5" :lg="10">
                    <el-form-item label="其他选项：" style="display:table-cell;"></el-form-item>
                    <el-form-item label="状态" style="display:table-cell;">
                      <el-select style="width:100%">
                        <el-option :value="0" label="在线"></el-option>
                        <el-option :value="1" label="离开"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="isOpen" :xl="12" :lg="8">
                    <el-form-item label="好评度">
                      <el-input v-model="evaluation"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col
                    :xl="isOpen?12:8"
                    :lg="isOpen?6:24"
                    style="text-align: right;margin-bottom: 16px"
                  >
                    <el-button style="margin-left: 16px" size="small">重置</el-button>
                    <el-button style="margin-left: 16px" size="small" type="primary">查询</el-button>
                    <el-link
                      type="primary"
                      size="small"
                      @click="isOpen = !isOpen"
                      style="margin-left: 16px"
                    >
                      {{isOpen?"收起":"展开"}}
                      <i
                        v-if="!isOpen"
                        class="el-icon-arrow-down el-icon--right"
                      ></i>
                      <i v-if="isOpen" class="el-icon-arrow-up el-icon--right"></i>
                    </el-link>
                  </el-col>
                </el-row>
              </el-form>
            </el-card>
          </div>
          <el-row :gutter="16" class="article-list">
            <el-col :lg="16">
              <div class="article-item">
                <h3 class="article-title">标题</h3>
                <div class="article-label">
                  <span>Ant Design</span>
                  <span>Vue</span>
                  <span>Element</span>
                </div>
                <div
                  class="article-content"
                >段落示意：蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。</div>
                <div class="article-foot">
                  <span>
                    <a>张爱玲</a>&nbsp;发布在
                    <a href="https://ant.design/index-cn">https://ant.design/index-cn</a>
                  </span>
                  <span class="article-date">2020-08-24 09:49</span>
                </div>
                <div class="article-icon">
                  <span><i class="el-icon-star-off"></i>&nbsp; 497</span>
                  <span><i class="el-icon-thumb"></i>&nbsp; 888</span>
                  <span><i class="el-icon-chat-dot-round"></i>&nbsp; 55</span>
                </div>
              </div>
              <div class="article-item">
                <h3 class="article-title">标题</h3>
                <div class="article-label">
                  <span>Ant Design</span>
                  <span>Vue</span>
                  <span>Element</span>
                </div>
                <div
                  class="article-content"
                >段落示意：蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。</div>
                <div class="article-foot">
                  <span>
                    <a>张爱玲</a>&nbsp;发布在
                    <a href="https://ant.design/index-cn">https://ant.design/index-cn</a>
                  </span>
                  <span class="article-date">2020-08-24 09:49</span>
                </div>
                <div class="article-icon">
                  <span><i class="el-icon-star-off"></i>&nbsp; 497</span>
                  <span><i class="el-icon-thumb"></i>&nbsp; 888</span>
                  <span><i class="el-icon-chat-dot-round"></i>&nbsp; 55</span>
                </div>
              </div>
              <div class="article-item">
                <h3 class="article-title">标题</h3>
                <div class="article-label">
                  <span>Ant Design</span>
                  <span>Vue</span>
                  <span>Element</span>
                </div>
                <div
                  class="article-content"
                >段落示意：蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。</div>
                <div class="article-foot">
                  <span>
                    <a>张爱玲</a>&nbsp;发布在
                    <a href="https://ant.design/index-cn">https://ant.design/index-cn</a>
                  </span>
                  <span class="article-date">2020-08-24 09:49</span>
                </div>
                <div class="article-icon">
                  <span><i class="el-icon-star-off"></i>&nbsp; 497</span>
                  <span><i class="el-icon-thumb"></i>&nbsp; 888</span>
                  <span><i class="el-icon-chat-dot-round"></i>&nbsp; 55</span>
                </div>
              </div>
              <div class="article-item">
                <h3 class="article-title">标题</h3>
                <div class="article-label">
                  <span>Ant Design</span>
                  <span>Vue</span>
                  <span>Element</span>
                </div>
                <div
                  class="article-content"
                >段落示意：蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。</div>
                <div class="article-foot">
                  <span>
                    <a>张爱玲</a>&nbsp;发布在
                    <a href="https://ant.design/index-cn">https://ant.design/index-cn</a>
                  </span>
                  <span class="article-date">2020-08-24 09:49</span>
                </div>
                <div class="article-icon">
                  <span><i class="el-icon-star-off"></i>&nbsp; 497</span>
                  <span><i class="el-icon-thumb"></i>&nbsp; 888</span>
                  <span><i class="el-icon-chat-dot-round"></i>&nbsp; 55</span>
                </div>
              </div>
              <div class="article-item">
                <h3 class="article-title">标题</h3>
                <div class="article-label">
                  <span>Ant Design</span>
                  <span>Vue</span>
                  <span>Element</span>
                </div>
                <div
                  class="article-content"
                >段落示意：蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。蚂蚁金服设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。</div>
                <div class="article-foot">
                  <span>
                    <a>张爱玲</a>&nbsp;发布在
                    <a href="https://ant.design/index-cn">https://ant.design/index-cn</a>
                  </span>
                  <span class="article-date">2020-08-24 09:49</span>
                </div>
                <div class="article-icon">
                  <span><i class="el-icon-star-off"></i>&nbsp; 497</span>
                  <span><i class="el-icon-thumb"></i>&nbsp; 888</span>
                  <span><i class="el-icon-chat-dot-round"></i>&nbsp; 55</span>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-tab-pane>
        <el-tab-pane label="应用" name="second">
          <div class="demo-card-list__main">
            <el-card
              shadow="never"
              class="demo-filter-list__main-filter"
              body-style="padding:16px 16px 0px 16px"
            >
              <el-form size="small" label-width="120px">
                <el-form-item label="所属类目：">
                  <el-radio-group v-model="radio1">
                    <el-radio-button label="全部"></el-radio-button>
                    <el-radio-button label="类目一"></el-radio-button>
                    <el-radio-button label="类目二"></el-radio-button>
                    <el-radio-button label="类目三"></el-radio-button>
                    <el-radio-button label="类目四"></el-radio-button>
                    <el-radio-button label="类目五"></el-radio-button>
                    <el-radio-button label="类目六"></el-radio-button>
                  </el-radio-group>
                </el-form-item>

                <el-row :gutter="16" style="margin-top: 30px;">
                  <el-col v-if="isOpen" :xl="5" :lg="10">
                    <el-form-item label="其他选项：" style="display:table-cell;"></el-form-item>
                    <el-form-item label="状态" style="display:table-cell;">
                      <el-select style="width:100%">
                        <el-option :value="0" label="在线"></el-option>
                        <el-option :value="1" label="离开"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="isOpen" :xl="12" :lg="8">
                    <el-form-item label="好评度">
                      <el-input v-model="evaluation"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col
                    :xl="isOpen?12:8"
                    :lg="isOpen?6:24"
                    style="text-align: right;margin-bottom: 16px"
                  >
                    <el-button style="margin-left: 16px" size="small">重置</el-button>
                    <el-button style="margin-left: 16px" size="small" type="primary">查询</el-button>
                    <el-link
                      type="primary"
                      size="small"
                      @click="isOpen = !isOpen"
                      style="margin-left: 16px"
                    >
                      {{isOpen?"收起":"展开"}}
                      <i
                        v-if="!isOpen"
                        class="el-icon-arrow-down el-icon--right"
                      ></i>
                      <i v-if="isOpen" class="el-icon-arrow-up el-icon--right"></i>
                    </el-link>
                  </el-col>
                </el-row>
              </el-form>
            </el-card>
          </div>

          <el-row :gutter="16" class="demo-card-list__main-list">
            <el-col :span="6" v-for="item in tableData" :key="item.id">
              <el-card shadow="hover" body-style="padding:0" class="demo-card-list__main-item">
                <div class="content">
                  <div class="left">
                    <img :src="item.img" alt />
                  </div>
                  <div class="right">
                    <h3>{{item.cname}}</h3>
                    <el-row>
                      <el-col :span="12">
                        <p>活跃用户</p>
                        <h1>{{item.age}}</h1>
                      </el-col>
                      <el-col :span="12">
                        <p>新增用户</p>
                        <h1>{{item.progress}}</h1>
                      </el-col>
                    </el-row>
                  </div>
                </div>
                <el-row class="footer">
                  <el-col :span="6" class="footer-btn">
                    <el-tooltip class="item" effect="dark" content="编辑" placement="bottom">
                      <i class="el-icon-edit"></i>
                    </el-tooltip>
                  </el-col>
                  <el-col :span="6" class="footer-btn">
                    <el-tooltip class="item" effect="dark" content="收藏" placement="bottom">
                      <i class="el-icon-star-off"></i>
                    </el-tooltip>
                  </el-col>
                  <el-col :span="6" class="footer-btn">
                    <el-tooltip class="item" effect="dark" content="设置" placement="bottom">
                      <i class="el-icon-setting"></i>
                    </el-tooltip>
                  </el-col>
                  <el-col :span="6" class="footer-btn">
                    <el-tooltip class="item" effect="dark" content="删除" placement="bottom">
                      <i class="el-icon-delete"></i>
                    </el-tooltip>
                  </el-col>
                </el-row>
              </el-card>
            </el-col>
          </el-row>
          <div style="text-align: right">
            <el-pagination background layout="prev, pager, next" :total="total"></el-pagination>
          </div>
        </el-tab-pane>
        <el-tab-pane label="项目" name="third">项目</el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      radio: 0,
      input: "",
      select: 0,
      tableData: [],
      total: 0,
      activeName: "second",
      isOpen: false,
      radio1: "类目一",
      input3: "",
    };
  },
  methods: {
    getTableList() {
      this.httpa({
        url: "/demo/list",
        method: "get",
      }).then(({ data }) => {
        console.log(data);
        this.tableData = data.data.list;
        this.total = data.data.total;
        this.$nextTick(() => {
          console.log(this.$refs.myTable);
        });
      });
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },
  },
  computed: {
    documentClientHeight: {
      get() {
        return this.$store.state.common.documentClientHeight;
      },
    },
    documentClientWidth: {
      get() {
        return this.$store.state.common.documentClientWidth;
      },
    },
  },
  mounted() {
    console.log(this.documentClientWidth);
  },
  created() {
    this.getTableList();
  },
};
</script>

<style lang="scss">
@import "@/platform/assets/scss/mixi.scss";
.demo-search-list {
  &__header {
    padding: 24px;
    background: #fff;
    margin-bottom: 24px;
    &-title {
      font-size: 18px;
      line-height: 24px;
      font-weight: bold;
      color: $light--color--text-1;
    }
    &-remarks {
      margin-top: 8px;
      font-size: 14px;
      line-height: 21px;
      color: $light--color--text-4;
    }
    .search-button {
      width: 40%;
      margin: 0 auto;
      display: table;
    }
    .el-radio-button__inner {
      border: none !important;
      margin-right: 24px;
    }
  }
  &__main {
    padding: 0 0 16px;
    &-add {
      cursor: pointer;
      border: 1px dashed $light--border-color-1;
      .el-icon-plus {
        font-size: 16px;
        color: $light--color--text-5;
      }
      .el-card__body {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    &-item {
      margin-bottom: 16px;
      .content {
        height: 120px;
        padding: 16px;
        border-bottom: 1px solid rgb(233, 233, 233);
        .left {
          float: left;
          width: 24px;
          > img {
            width: 24px;
            height: 24px;
            background-color: $light--color--level-1-bg;
          }
        }
        .right {
          float: left;
          padding-left: 16px;
          width: calc(100% - 24px);
          > h3 {
            margin-bottom: 8px;
            color: $light--color--text-2;
          }
          > p {
            display: -webkit-box;
            height: 88px;
            font-size: 14px;
            -webkit-line-clamp: 4;
            color: $light--color--text-4;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        }
      }
      .footer {
        border-top: 1px solid $light--border-color-4;
        height: 48px;
        &-btn {
          cursor: pointer;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 16px;
          &:hover {
            color: $light--color--primary;
          }
        }
      }
    }
  }
  .article-list {
    background: #fff;
    padding: 24px 48px;
    .article-item{
      padding: 16px 24px;
      border-bottom: 1px solid #f0f0f0;
    }
    .article-title{
      margin-bottom: 12px;
    }
    .article-label {
      margin-bottom: 16px;
      span {
        padding: 0 7px;
        line-height: 20px;
        display: inline-block;
        height: auto;
        margin: 0 8px 0 0;
        white-space: nowrap;
        background: #fafafa;
        border: 1px solid #d9d9d9;
        border-radius: 2px;
        cursor: default;
      }
    }
    .article-content{
      line-height: 22px;
      margin-bottom: 16px;
    }
    .article-date{
      margin-left: 16px;
    }
    .article-foot{
      span{
        a{
          color: #1890ff;
        }
      }
    }
    .article-icon{
      margin-top: 12px;
      span{
        display: inline-block;
        margin-right: 24px;
      }
    }
  }
  .demo-card-list__main {
    padding: 0 0 16px;
  }
}
</style>