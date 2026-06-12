import {Checkbox} from 'element-ui'

export default {
    name: 'AceWorkflowCheckbox',
    extends: Checkbox,
    props: {
        operationName: String,
        authority: String
    },
    inject: [
        'processShell'
    ],
    methods: {
        isOperationDisabled() {
            if (this.operationName) {
                if (this.processShell) {
                    if (this.processShell.getDisabled(this.operationName)) {
                        return true
                    }
                }
            }
            return false
        }
    },
    computed: {
        isDisabled() {
            return this.isGroup
                ? this._checkboxGroup.groupDisabled || this._checkboxGroup.disabled  || this.disabled || (this.elForm || {}).disabled || this.isLimitDisabled
                : this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}
