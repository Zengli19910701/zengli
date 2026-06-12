import Vue from 'vue'
import VXETable from 'vxe-table'
import XEUtils from 'xe-utils'

import FilterTime from './FilterTime.vue'
import FilterNum from './FilterNum.vue'
import FilterText from './FilterText.vue'
import  FilterBoolean from './FilterBoolean'
import FilterSelectOption from './FilterSelectOption'

Vue.component(FilterTime.name, FilterTime)
Vue.component(FilterNum.name, FilterNum)
Vue.component(FilterText.name, FilterText)
Vue.component(FilterBoolean.name, FilterBoolean)
Vue.component(FilterSelectOption.name, FilterSelectOption)

// 创建一个选择时间的筛选
VXETable.renderer.add('FilterTime', {
    // 不显示底部按钮，使用自定义的按钮
    isFooter: false,
    // 筛选模板
    renderFilter(h, renderOpts, params) {
        return [
            <filter-time params = {params}></filter-time>
    ]
    },
    // 重置数据方法
    filterResetMethod({options}) {
        options.forEach(option => {
            option.data = {dynamicItem: [{mode: 'eq', value: ''}],type:'date'}
        })
    },
})

// 创建一个选择数字的筛选器
VXETable.renderer.add('FilterNum', {
    // 不显示底部按钮，使用自定义的按钮
    isFooter: false,
    // 筛选模板
    renderFilter(h, renderOpts, params) {
        return [
            <filter-num params = {params}></filter-num>
    ]
    },
    // 重置数据方法
    filterResetMethod({options}) {
        options.forEach(option => {
            option.data = {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}
        })
    },
})

// 创建一个选择字符串的筛选器
VXETable.renderer.add('FilterText', {
    // 不显示底部按钮，使用自定义的按钮
    isFooter: false,
    // 筛选模板
    renderFilter(h, renderOpts, params) {
        return [
            <filter-text params = {params} > < /filter-text>
    ]
    },
    // 重置数据方法
    filterResetMethod({options}) {
        options.forEach(option => {
            option.data = {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}
        })
    },
})

// 创建一个选择Boolean的筛选器
VXETable.renderer.add('FilterBoolean', {
    // 不显示底部按钮，使用自定义的按钮
    isFooter: false,
    // 筛选模板
    renderFilter(h, renderOpts, params) {
        return [
            <filter-boolean params = {params} > < /filter-boolean>
    ]
    },
    // 重置数据方法
    filterResetMethod({options}) {
        options.forEach(option => {
            option.data = {dynamicItem: [{mode: 'eq', value: 0}],type:'boolean'}
        })
    },
})

// 创建一个SelectOption的筛选器
VXETable.renderer.add('FilterSelectOption', {
    // 不显示底部按钮，使用自定义的按钮
    isFooter: false,
    // 筛选模板
    renderFilter(h, renderOpts, params) {
        return [
            <filter-select-option renderOpts={renderOpts} params = {params} > < /filter-select-option>
    ]
    },
    // 重置数据方法
    filterResetMethod({options}) {
        options.forEach(option => {
            option.data = {dynamicItem: [{mode: 'eq', value: 0}],type:'selectOption'}
        })
    },
});

