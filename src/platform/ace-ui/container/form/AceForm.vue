<template>
    <form class="el-form" :style="formStyle" :class="[
    labelPosition ? 'el-form--label-' + labelPosition : '',
    { 'el-form--inline': inline }
  ]">
        <slot></slot>
    </form>
</template>
<script>
    import objectAssign from 'element-ui/src/utils/merge';
    import AceContainer from "../../component/wrapper/AceContainer";

    export default {
        name: 'ElForm',
        componentName: 'ElForm',
        mixins: [AceContainer],
        provide() {
            return {
                elForm: this
            };
        },
        props: {
            // 表单数据对象
            model: Object,
            // 表单验证规则
            rules: Object,
            labelPosition: String,
            labelWidth: String,
            // 表单域标签后缀
            labelSuffix: {
                type: String,
                default: ''
            },
            inline: Boolean,
            // 是否以行内形式显示校验信息
            inlineMessage: Boolean,
            // 是否在输入框内显示校验结果反馈图标
            statusIcon: Boolean,
            // 是否显示校验错误信息
            showMessage: {
                type: Boolean,
                default: true
            },
            size: String,
            disabled: Boolean,
            // 是否在rules改变时立刻触发验证
            validateOnRuleChange: {
                type: Boolean,
                default: true
            },
            // 是否显示必填字段的星号
            hideRequiredAsterisk: {
                type: Boolean,
                default: false
            },
            popErrorMessage: {
                type: Boolean,
                default: false
            },
            tipsColor: String,
            height: String
        },
        watch: {
            rules() {
                // remove then add event listeners on form-item after form rules change
                this.fields.forEach(field => {
                    field.removeValidateEvents();
                    field.addValidateEvents();
                });

                if (this.validateOnRuleChange) {
                    this.validate(() => {
                    });
                }
            }
        },
        computed: {
            autoLabelWidth() {
                // 根据存储的所有label宽度，选取最大值
                if (!this.potentialLabelWidthArr.length) return 0;
                // 取出自动宽度内的最大值
                const max = Math.max(...this.potentialLabelWidthArr);
                return max ? `${max}px` : '';
            }
        },
        data() {
            return {
                formStyle: {'overflow': 'hidden','box-sizing': 'border-box'},
                styleName: 'formStyle',
                fields: [],
                // 该数组用于存储label宽度
                potentialLabelWidthArr: [], // use this array to calculate auto width
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                layoutWatch: true,
                borderWatch: true,
                widthWatch: true,
                heightWatch: true
            };
        },
        created() {
            this.$on('el.form.addField', (field) => {
                if (field) {
                    this.fields.push(field);
                }
            });
            /* istanbul ignore next */
            this.$on('el.form.removeField', (field) => {
                if (field.prop) {
                    this.fields.splice(this.fields.indexOf(field), 1);
                }
            });
        },
        methods: {
            resetFields() {
                if (!this.model) {
                    console.warn('[Element Warn][Form]model is required for resetFields to work.');
                    return;
                }
                this.fields.forEach(field => {
                    field.resetField();
                });
            },
            clearValidate(props = []) {
                const fields = props.length
                    ? (typeof props === 'string'
                            ? this.fields.filter(field => props === field.prop)
                            : this.fields.filter(field => props.indexOf(field.prop) > -1)
                    ) : this.fields;
                fields.forEach(field => {
                    field.clearValidate();
                });
            },
            validate(callback) {
                if (!this.model) {
                    console.warn('[Element Warn][Form]model is required for validate to work!');
                    return;
                }

                let promise;
                // if no callback, return promise
                if (typeof callback !== 'function' && window.Promise) {
                    promise = new window.Promise((resolve, reject) => {
                        callback = function (valid) {
                            valid ? resolve(valid) : reject(valid);
                        };
                    });
                }

                let valid = true;
                let count = 0;
                // 如果需要验证的fields为空，调用验证时立刻返回callback
                if (this.fields.length === 0 && callback) {
                    callback(true);
                }
                let invalidFields = {};
                this.fields.forEach(field => {
                    field.validate('', (message, field) => {
                        if (message) {
                            valid = false;
                        }
                        invalidFields = objectAssign({}, invalidFields, field);
                        if (typeof callback === 'function' && ++count === this.fields.length) {
                            callback(valid, invalidFields);
                        }
                    });
                });

                if (promise) {
                    return promise;
                }
            },
            validateField(props, cb) {
                props = [].concat(props);
                const fields = this.fields.filter(field => props.indexOf(field.prop) !== -1);
                if (!fields.length) {
                    console.warn('[Element Warn]please pass correct props!');
                    return;
                }

                fields.forEach(field => {
                    field.validate('', cb);
                });
            },
            getLabelWidthIndex(width) {
                // 按宽度查找当前数组中索引
                const index = this.potentialLabelWidthArr.indexOf(width);
                // it's impossible
                if (index === -1) {
                    throw new Error('[ElementForm]unpected width ', width);
                }
                return index;
            },
            registerLabelWidth(val, oldVal) {
                if (val && oldVal) {
                    // 根据旧宽度值，查找索引
                    const index = this.getLabelWidthIndex(oldVal);
                    this.potentialLabelWidthArr.splice(index, 1, val);
                } else if (val) {
                    // 初次设置labelWidth，将宽度放入该数组
                    this.potentialLabelWidthArr.push(val);
                }
            },
            deregisterLabelWidth(val) {
                // 删除数组中指定宽度值
                const index = this.getLabelWidthIndex(val);
                this.potentialLabelWidthArr.splice(index, 1);
            }
        }
    };
</script>
