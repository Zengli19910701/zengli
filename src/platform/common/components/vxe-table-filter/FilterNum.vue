<template>
  <div class="my-filter-num">
    <div class="my-fe-top">
      <!--            <ul class="my-fe-menu-group">-->
      <!--                <li class="my-fe-menu-link" @click="sortAscEvent">-->
      <!--                    <i class="fa fa-sort-alpha-asc my-fe-menu-link-left-icon"></i>-->
      <!--                    <span>升序</span>-->
      <!--                </li>-->
      <!--                <li class="my-fe-menu-link" @click="sortDescEvent">-->
      <!--                    <i class="fa fa-sort-alpha-desc my-fe-menu-link-left-icon"></i>-->
      <!--                    <span>降序</span>-->
      <!--                </li>-->
      <!--            </ul>-->
      <ul class="my-fe-menu-group">
        <li class="my-fe-menu-link"
            @click="resetFilterEvent">
          <span>清除筛选</span>
        </li>
        <li class="my-fe-menu-link"
            @mouseenter="numFilterEnterHandle"
            @mouseleave="numFilterLeaveHandle">
          <i class="fa fa-filter my-fe-menu-link-left-icon"></i>
          <span>筛选条件</span>
          <i class="fa fa-caret-right my-fe-menu-link-right-icon"></i>
          <div class="my-fe-menu-child-list"
               v-show="childListShow"
               :style="windowLocation==='right'?{right: '-300px',width: '300px'}:{left: '-300px',width: '300px'}">
            <vxe-button size="small"
                        icon="el-icon-plus"
                        @click="addItem()"
                        style="margin: 5px"></vxe-button>
            <br>
            <div v-for="(item, index) in option.data.dynamicItem"
                 :key="index"
                 style="margin-left: 5px">
              <select v-model="item.mode">
                <option v-for="item1 in allCaseList"
                        :key="item1.value"
                        :value="item1.value"
                        :label="item1.label">
                </option>
              </select>
              <el-input-number v-if="item.mode!='isNull' && item.mode!='isNotNull'"
                               size="small"
                               v-model="item.value"
                               :min="0"
                               style="margin-left: 5px"></el-input-number>
              <vxe-button icon="el-icon-delete"
                          size="small"
                          @click="deleteItem(item, index)"
                          style="margin-left: 5px"></vxe-button>
            </div>
            <br>
            <div class="my-fe-footer">
              <vxe-button size="small"
                          status="primary"
                          @click="confirmFilterEvent">确认</vxe-button>
              <vxe-button size="small"
                          @click="resetFilterEvent">重置</vxe-button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>

export default {
  name: 'FilterNum',
  props: {
    params: Object
  },
  data () {
    return {
      windowLocation: 'right',
      childListShow: false,
      column: null,
      option: null,
      colValList: [],
      allCaseList: [
        { value: 'eq', label: '等于' },
        { value: 'ne', label: '不等于' },
        { value: 'gt', label: '大于' },
        { value: 'ge', label: '大于等于' },
        { value: 'lt', label: '小于' },
        { value: 'le', label: '小于等于' },
        { value: 'isNull', label: '为空' },
        { value: 'isNotNull', label: '不为空' },
      ]
    }
  },
  computed: {},
  watch: {
    params () {
      this.load()
    }
  },
  created () {
    this.load()
  },
  methods: {
    numFilterLeaveHandle () {
      this.childListShow = false
    },
    numFilterEnterHandle (e) {
      let widthA = 108;
      if (300 < e.view.innerWidth - e.clientX - widthA) {
        this.windowLocation = 'right'
      } else {
        this.windowLocation = 'left'
      }
      this.childListShow = true;
    },
    load () {
      const { $table, column } = this.params
      // filters 可以配置多个，实际只用一个就可以满足需求了
      const option = column.filters[0]
      this.column = column
      this.option = option
    },
    addItem () {
      const { data } = this.option
      data.dynamicItem.push({
        mode: 'eq',
        value: 0,
      })
    },
    deleteItem (item, index) {
      const { data } = this.option
      data.dynamicItem.splice(index, 1)
    },
    sortAscEvent () {
      const { $table, column } = this.params
      $table.closeFilter()
      $table.sort(column.property, 'asc')
    },
    sortDescEvent () {
      const { $table, column } = this.params
      $table.closeFilter()
      $table.sort(column.property, 'desc')
    },
    confirmFilterEvent () {
      const { params, option } = this
      const { $panel } = params
      option.checked = true
      $panel.confirmFilter()
    },
    resetFilterEvent () {
      const { $panel } = this.params
      $panel.resetFilter()
    },
  }
}
</script>

<style>
.my-filter-num {
  user-select: none;
}

.my-filter-num .my-fe-top .my-fe-menu-group {
  position: relative;
  margin: 0;
  padding: 0;
}

.my-filter-num .my-fe-top .my-fe-menu-group:after {
  content: "";
  position: absolute;
  width: 190px;
  right: 0;
  bottom: 0;
  border-bottom: 1px solid #e2e4e7;
}

.my-filter-num .my-fe-top .my-fe-menu-group .my-fe-menu-link {
  position: relative;
  padding: 4px 20px 4px 30px;
  cursor: pointer;
}

/*.my-filter-num .my-fe-top .my-fe-menu-group .my-fe-menu-link:hover {*/
/*    background-color: #C5C5C5;*/
/*}*/

.my-filter-num .my-fe-top .my-fe-menu-group .my-fe-menu-link-left-icon {
  position: absolute;
  left: 10px;
  top: 6px;
}

.my-filter-num .my-fe-top .my-fe-menu-group .my-fe-menu-link-right-icon {
  position: absolute;
  right: 10px;
  top: 6px;
}

/*.my-filter-num .my-fe-top .my-fe-menu-group .my-fe-menu-link:hover .my-fe-menu-child-list {*/
/*    display: block;*/
/*}*/

.my-filter-num
  .my-fe-top
  .my-fe-menu-group
  .my-fe-menu-link
  .my-fe-menu-child-list {
  /*display: none;*/
  position: absolute;
  min-height: 80px;
  top: 0;
  background-color: #fff;
  border: 1px solid #dadce0;
  box-shadow: 3px 3px 4px -2px rgba(0, 0, 0, 0.6);
}

.my-filter-num .my-fe-search .my-fe-search-top > input {
  border: 1px solid #ababab;
  padding: 0 20px 0 2px;
  width: 200px;
  height: 22px;
  line-height: 22px;
}

.my-filter-num .my-fe-footer {
  text-align: right;
  padding: 10px 10px 10px 0;
}
</style>
