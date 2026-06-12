<template>
    <el-dialog
            :title="title"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="100px">
            <!--            <el-col :span="24">-->
            <!--                <el-form-item label="编码名称">-->
            <!--                    <el-input v-model="dataForm.ruleName" placeholder="编码名称"></el-input>-->
            <!--                </el-form-item>-->
            <!--            </el-col>-->
            <el-col :span="24">
                <el-form-item label="前缀">
                    <el-input v-model="dataForm.prefix" placeholder="前缀"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="24">
                <el-form-item label="时间格式">
<!--                    <el-cascader v-model="dataForm.timeFormat" :options="options" :show-all-levels="false"-->
<!--                                 placeholder="时间格式"></el-cascader>-->

                                        <el-input v-model="dataForm.timeFormat" placeholder="时间格式"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="数字位数">
                    <el-input-number v-model="dataForm.numDigit" :min="0" placeholder="数字位数"></el-input-number>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="步长">
                    <el-input-number v-model="dataForm.numStep" :min="0" placeholder="步长"></el-input-number>
                </el-form-item>
            </el-col>
            <el-col :span="24">
                <el-form-item label="描述">
                    <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                              v-model="dataForm.inspectionRequirement" placeholder="描述"></el-input>
                </el-form-item>
            </el-col>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
    </el-dialog>
</template>
​
<script>
    export default {
        data() {
            return {
                title: '',
                //表单重复提交
                isSubmitDisable: false,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    ruleName: '',
                    prefix: '',
                    timeFormat: '',
                    numDigit: '',
                    numStep: ''
                },
                dataRule: {},

                options: [{
                    value: 'yyyy-mm-dd-HH',
                    label: 'yyyy-mm-dd',
                    children: [{
                        value: 'yyyy-mm-dd',
                        label: 'yyyy-mm-dd',
                        children: [{
                            value: 'yizhi',
                            label: '一致'
                        }, {
                            value: 'fankui',
                            label: '反馈'
                        }, {
                            value: 'xiaolv',
                            label: '效率'
                        }, {
                            value: 'kekong',
                            label: '可控'
                        }]
                    }, {
                        value: 'daohang',
                        label: '导航',
                        children: [{
                            value: 'cexiangdaohang',
                            label: '侧向导航'
                        }, {
                            value: 'dingbudaohang',
                            label: '顶部导航'
                        }]
                    }]
                }, {
                    value: 'zujian',
                    label: '组件',
                    children: [{
                        value: 'basic',
                        label: 'Basic',
                        children: [{
                            value: 'layout',
                            label: 'Layout 布局'
                        }, {
                            value: 'color',
                            label: 'Color 色彩'
                        }, {
                            value: 'typography',
                            label: 'Typography 字体'
                        }, {
                            value: 'icon',
                            label: 'Icon 图标'
                        }, {
                            value: 'button',
                            label: 'Button 按钮'
                        }]
                    }, {
                        value: 'form',
                        label: 'Form',
                        children: [{
                            value: 'radio',
                            label: 'Radio 单选框'
                        }, {
                            value: 'checkbox',
                            label: 'Checkbox 多选框'
                        }, {
                            value: 'input',
                            label: 'Input 输入框'
                        }, {
                            value: 'input-number',
                            label: 'InputNumber 计数器'
                        }, {
                            value: 'select',
                            label: 'Select 选择器'
                        }, {
                            value: 'cascader',
                            label: 'Cascader 级联选择器'
                        }, {
                            value: 'switch',
                            label: 'Switch 开关'
                        }, {
                            value: 'slider',
                            label: 'Slider 滑块'
                        }, {
                            value: 'time-picker',
                            label: 'TimePicker 时间选择器'
                        }, {
                            value: 'date-picker',
                            label: 'DatePicker 日期选择器'
                        }, {
                            value: 'datetime-picker',
                            label: 'DateTimePicker 日期时间选择器'
                        }, {
                            value: 'upload',
                            label: 'Upload 上传'
                        }, {
                            value: 'rate',
                            label: 'Rate 评分'
                        }, {
                            value: 'form',
                            label: 'Form 表单'
                        }]
                    }, {
                        value: 'data',
                        label: 'Data',
                        children: [{
                            value: 'table',
                            label: 'Table 表格'
                        }, {
                            value: 'tag',
                            label: 'Tag 标签'
                        }, {
                            value: 'progress',
                            label: 'Progress 进度条'
                        }, {
                            value: 'tree',
                            label: 'Tree 树形控件'
                        }, {
                            value: 'pagination',
                            label: 'Pagination 分页'
                        }, {
                            value: 'badge',
                            label: 'Badge 标记'
                        }]
                    }, {
                        value: 'notice',
                        label: 'Notice',
                        children: [{
                            value: 'alert',
                            label: 'Alert 警告'
                        }, {
                            value: 'loading',
                            label: 'Loading 加载'
                        }, {
                            value: 'message',
                            label: 'Message 消息提示'
                        }, {
                            value: 'message-box',
                            label: 'MessageBox 弹框'
                        }, {
                            value: 'notification',
                            label: 'Notification 通知'
                        }]
                    }, {
                        value: 'navigation',
                        label: 'Navigation',
                        children: [{
                            value: 'menu',
                            label: 'NavMenu 导航菜单'
                        }, {
                            value: 'tabs',
                            label: 'Tabs 标签页'
                        }, {
                            value: 'breadcrumb',
                            label: 'Breadcrumb 面包屑'
                        }, {
                            value: 'dropdown',
                            label: 'Dropdown 下拉菜单'
                        }, {
                            value: 'steps',
                            label: 'Steps 步骤条'
                        }]
                    }, {
                        value: 'others',
                        label: 'Others',
                        children: [{
                            value: 'dialog',
                            label: 'Dialog 对话框'
                        }, {
                            value: 'tooltip',
                            label: 'Tooltip 文字提示'
                        }, {
                            value: 'popover',
                            label: 'Popover 弹出框'
                        }, {
                            value: 'card',
                            label: 'Card 卡片'
                        }, {
                            value: 'carousel',
                            label: 'Carousel 走马灯'
                        }, {
                            value: 'collapse',
                            label: 'Collapse 折叠面板'
                        }]
                    }]
                }, {
                    value: 'ziyuan',
                    label: '资源',
                    children: [{
                        value: 'axure',
                        label: 'Axure Components'
                    }, {
                        value: 'sketch',
                        label: 'Sketch Templates'
                    }, {
                        value: 'jiaohu',
                        label: '组件交互文档'
                    }]
                }]

            }
        },
        methods: {
            init(id, name) {
                // 修改
                this.title = name + '编码规则';
                this.visible = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/encodingRules/' + id),
                    methods: 'get'
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataForm.id = data.instance.id
                        this.dataForm.ruleName = data.instance.ruleName
                        this.dataForm.prefix = data.instance.prefix
                        this.dataForm.timeFormat = data.instance.timeFormat
                        this.dataForm.numStep = data.instance.numStep
                        this.dataForm.numDigit = data.instance.numDigit
                    }
                })
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/encodingRules'),
                            method: 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id,
                                'ruleName': this.dataForm.ruleName,
                                'prefix': this.dataForm.prefix,
                                'timeFormat': this.dataForm.timeFormat,
                                'numStep': this.dataForm.numStep,
                                'numDigit': this.dataForm.numDigit,
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.visible = false;
                                this.$emit('refreshDataList')
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                });
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>