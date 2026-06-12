<template>
    <div class="el-form-item" :style="formItemStyle"
         :class="[{
      'el-form-item--feedback': elForm && elForm.statusIcon,
      'is-error': validateState === 'error',
      'error-margin': validateState === 'error'&&elForm.popErrorMessage,
      'is-validating': validateState === 'validating',
      'is-success': validateState === 'success',
      'is-required': isRequired || required,
      'is-no-asterisk': elForm && elForm.hideRequiredAsterisk
    },
    sizeClass ? 'el-form-item--' + sizeClass : ''
  ]">
        <label-wrap
                :is-auto-width="labelStyle && labelStyle.width === 'auto'"
                :update-all="form.labelWidth === 'auto'">
            <label :for="labelFor" class="el-form-item__label" :style="labelStyle" v-if="label || $slots.label">
                <slot name="label">{{label + form.labelSuffix}}</slot>
            </label>
        </label-wrap>
        <div class="el-form-item__content" :style="contentStyle">
            <div v-if="tipsText" style="display:inline-block;width: calc(100% - 25px);">
                <slot></slot>
            </div>
            <div v-else>
                <slot></slot>
            </div>
            <div v-if="tipsText" class="tips-text" :style="tipsStyle">!
                <div class="tips">
                    <div class="tips-arrow"></div>
                    {{tipsText}}
                </div>
            </div>
            <transition name="el-zoom-in-top">
                <slot
                        v-if="validateState === 'error' && showMessage && form.showMessage"
                        name="error"
                        :error="validateMessage">
                    <div
                            class="el-form-item__error"
                            :class="{
              'el-form-item__error--inline': typeof inlineMessage === 'boolean'
                ? inlineMessage
                : (elForm && elForm.inlineMessage || false)
            }">
                        {{validateMessage}}
                    </div>
                </slot>
            </transition>
        </div>
    </div>
</template>
<script>
    import AsyncValidator from 'async-validator';
    import emitter from 'element-ui/src/mixins/emitter';
    import objectAssign from 'element-ui/src/utils/merge';
    import {noop, getPropByPath} from 'element-ui/src/utils/util';
    import LabelWrap from './AceLabelWrap';

    export default {
        name: 'ElFormItem',

        componentName: 'ElFormItem',

        mixins: [emitter],

        provide() {
            return {
                elFormItem: this
            };
        },
        inject: ['elForm'],
        props: {
            tipsText: String,
            label: String,
            labelWidth: String,
            prop: String,
            required: {
                type: Boolean,
                default: undefined
            },
            rules: [Object, Array],
            error: String,
            validateStatus: String,
            for: String,
            inlineMessage: {
                type: [String, Boolean],
                default: ''
            },
            showMessage: {
                type: Boolean,
                default: true
            },
            size: {
                type: String,
                default: 'small'
            },
            popErrorMessage: {
                type: Boolean,
                default: false
            },
            tipsColor: {
                type: String
            }
        },
        components: {
            // use this component to calculate auto width
            LabelWrap
        },
        watch: {
            tipsColor: {
                handler(val) {
                    val = val || this.elForm.tipsColor
                    if (val) {
                        this.$set(this.tipsStyle, 'color', val)
                        this.$set(this.tipsStyle, 'borderColor', val)
                    } else {
                        this.$delete(this.tipsStyle, 'color')
                        this.$delete(this.tipsStyle, 'borderColor')
                    }
                },
                immediate: true
            },
            'elForm.tipsColor': {
                handler(val) {
                    val = this.tipsColor || val
                    if (val) {
                        this.$set(this.tipsStyle, 'color', val)
                        this.$set(this.tipsStyle, 'borderColor', val)
                    } else {
                        this.$delete(this.tipsStyle, 'color')
                        this.$delete(this.tipsStyle, 'borderColor')
                    }
                },
                immediate: true
            },
            popErrorMsg: {
                handler(val) {
                    val = val || this.elForm.popErrorMsg
                    val ? this.$set(this.formItemStyle, 'marginBottom', '5px') : this.$delete(this.formItemStyle, 'marginBottom')
                },
                immediate: true
            },
            'elForm.popErrorMsg': {
                handler(val) {
                    !this.popErrorMessage && val ? this.$set(this.formItemStyle, 'marginBottom', '5px') : this.$delete(this.formItemStyle, 'marginBottom')
                },
                immediate: true
            },
            error: {
                immediate: true,
                handler(value) {
                    // 错误信息显示
                    this.validateMessage = value;
                    // error有值，设置验证状态为error
                    this.validateState = value ? 'error' : '';
                }
            },
            // 表单验证状态
            validateStatus(value) {
                this.validateState = value;
            }
        },
        computed: {
            labelFor() {
                // 目前for已经弃用
                return this.for || this.prop;
            },
            labelStyle() {
                const ret = {};
                // ret.backgroundColor = 'rgba(0, 0, 0, 0.1)'
                if (this.form.labelPosition === 'top') return ret;
                // 为left或者right则添加width属性（如果当前组件上设置宽度，则使用该宽度，否则使用form上设置的宽度）
                const labelWidth = this.labelWidth || this.form.labelWidth;
                if (labelWidth) {
                    ret.width = labelWidth;
                }
                return ret;
            },
            contentStyle() {
                const ret = {};
                const label = this.label;
                if (this.form.labelPosition === 'top' || this.form.inline) return ret;
                if (!label && !this.labelWidth && this.isNested) return ret;
                const labelWidth = this.labelWidth || this.form.labelWidth;
                if (labelWidth === 'auto') {
                    if (this.labelWidth === 'auto') {
                        // 根据自动计算的label宽度设置margin-left
                        ret.marginLeft = this.computedLabelWidth;
                    } else if (this.form.labelWidth === 'auto') {
                        // 当前formItem的labelWidth没有设置，form设置为auto，使用所有label的最大值
                        ret.marginLeft = this.elForm.autoLabelWidth;
                    }
                } else {
                    // 使用已经设置的labelWidth值
                    ret.marginLeft = labelWidth;
                }
                return ret;
            },
            form() {
                let parent = this.$parent;
                let parentName = parent.$options.componentName;
                // 当前父组件不是form则需要一直循环遍历查找直到找到form，如果上方还有formItem则表示是嵌套，将isNested设置为true
                while (parentName !== 'ElForm') {
                    if (parentName === 'ElFormItem') {
                        this.isNested = true;
                    }
                    parent = parent.$parent;
                    parentName = parent.$options.componentName;
                }
                // 返回form组件
                return parent;
            },
            fieldValue() {
                // 找到form中设置的model属性
                const model = this.form.model;
                // form的model属性或者当前formItem的prop属性有一个没有设置，便不能向下继续执行
                if (!model || !this.prop) {
                    return;
                }
                // 取出当前prop
                let path = this.prop;
                if (path.indexOf(':') !== -1) {
                    path = path.replace(/:/, '.');
                }
                // 获取当前绑定字段值
                return getPropByPath(model, path, true).v;
            },
            isRequired() {
                let rules = this.getRules();
                let isRequired = false;

                if (rules && rules.length) {
                    rules.every(rule => {
                        if (rule.required) {
                            isRequired = true;
                            return false;
                        }
                        return true;
                    });
                }
                return isRequired;
            },
            _formSize() {
                return this.elForm.size;
            },
            elFormItemSize() {
                return this.size || this._formSize;
            },
            sizeClass() {
                return this.elFormItemSize || (this.$ELEMENT || {}).size;
            }
        },
        data() {
            return {
                validateState: '',
                validateMessage: '',
                validateDisabled: false,
                validator: {},
                isNested: false,
                computedLabelWidth: '',
                formItemStyle: {},
                tipsStyle: {}
            };
        },
        methods: {
            validate(trigger, callback = noop) {
                this.validateDisabled = false;
                const rules = this.getFilteredRule(trigger);
                if ((!rules || rules.length === 0) && this.required === undefined) {
                    callback();
                    return true;
                }

                this.validateState = 'validating';

                const descriptor = {};
                if (rules && rules.length > 0) {
                    rules.forEach(rule => {
                        delete rule.trigger;
                    });
                }
                descriptor[this.prop] = rules;

                const validator = new AsyncValidator(descriptor);
                const model = {};

                model[this.prop] = this.fieldValue;

                validator.validate(model, {firstFields: true}, (errors, invalidFields) => {
                    this.validateState = !errors ? 'success' : 'error';
                    this.validateMessage = errors ? errors[0].message : '';

                    callback(this.validateMessage, invalidFields);
                    this.elForm && this.elForm.$emit('validate', this.prop, !errors, this.validateMessage || null);
                });
            },
            clearValidate() {
                this.validateState = '';
                this.validateMessage = '';
                this.validateDisabled = false;
            },
            resetField() {
                this.validateState = '';
                this.validateMessage = '';

                let model = this.form.model;
                let value = this.fieldValue;
                let path = this.prop;
                if (path.indexOf(':') !== -1) {
                    path = path.replace(/:/, '.');
                }

                let prop = getPropByPath(model, path, true);

                this.validateDisabled = true;
                if (Array.isArray(value)) {
                    prop.o[prop.k] = [].concat(this.initialValue);
                } else {
                    prop.o[prop.k] = this.initialValue;
                }

                // reset validateDisabled after onFieldChange triggered
                this.$nextTick(() => {
                    this.validateDisabled = false;
                });

                this.broadcast('ElTimeSelect', 'fieldReset', this.initialValue);
            },
            getRules() {
                let formRules = this.form.rules;
                const selfRules = this.rules;
                const requiredRule = this.required !== undefined ? {required: !!this.required} : [];
                // 获得对应属性校验规则
                const prop = getPropByPath(formRules, this.prop || '');
                formRules = formRules ? (prop.o[this.prop || ''] || prop.v) : [];
                // 当前表单项校验规则 由当前传入的rule+required组成
                return [].concat(selfRules || formRules || []).concat(requiredRule);
            },
            getFilteredRule(trigger) {
                const rules = this.getRules();

                return rules.filter(rule => {
                    if (!rule.trigger || trigger === '') return true;
                    if (Array.isArray(rule.trigger)) {
                        return rule.trigger.indexOf(trigger) > -1;
                    } else {
                        return rule.trigger === trigger;
                    }
                }).map(rule => objectAssign({}, rule));
            },
            onFieldBlur() {
                this.validate('blur');
            },
            onFieldChange() {
                if (this.validateDisabled) {
                    this.validateDisabled = false;
                    return;
                }

                this.validate('change');
            },
            updateComputedLabelWidth(width) {
                // 按照label宽度值进行更新
                this.computedLabelWidth = width ? `${width}px` : '';
            },
            addValidateEvents() {
                const rules = this.getRules();

                if (rules.length || this.required !== undefined) {
                    this.$on('el.form.blur', this.onFieldBlur);
                    this.$on('el.form.change', this.onFieldChange);
                }
            },
            removeValidateEvents() {
                this.$off();
            }
        },
        mounted() {
            if (this.prop) {
                this.dispatch('ElForm', 'el.form.addField', [this]);
                // 设置初始值
                let initialValue = this.fieldValue;
                if (Array.isArray(initialValue)) {
                    initialValue = [].concat(initialValue);
                }
                Object.defineProperty(this, 'initialValue', {
                    value: initialValue
                });

                this.addValidateEvents();
            }
        },
        beforeDestroy() {
            this.dispatch('ElForm', 'el.form.removeField', [this]);
        }
    };
</script>
<style scoped>
    .error-margin {
        margin-bottom: 20px !important;
    }

    .tips-text {
        border: 2px solid #b7bac3;
        color: #b7bac3;
        width: 18px;
        height: 18px;
        display: inline-block;
        vertical-align: middle;
        border-radius: 50%;
        top: 50%;
        right: 1px;
        transform: translateY(-50%);
        line-height: 15px;
        text-align: center;
        font-weight: bold;
        position: absolute;
    }

    .tips-text:hover {
        cursor: help;
    }

    .tips-text:hover .tips {
        display: block;
    }

    .tips {
        position: absolute;
        top: 25px;
        border: 1px solid #333;
        left: 50%;
        padding: 5px 6px;
        transform: translate(-50%, 0);
        z-index: 99;
        background-color: #333;
        color: #fff;
        font-weight: normal;
        line-height: 12px;
        font-size: 12px;
        border-radius: 5px;
        white-space: nowrap;
        display: none;
    }

    .tips .tips-arrow {
        border: none;
        border-top: 8px solid #333;
        border-right: 8px solid #333;
        display: inline-block;
        width: 0;
        height: 0;
        position: absolute;
        left: 50%;
        transform: translate(-50%, 0) rotate(45deg);
        top: -5px;
    }
</style>
