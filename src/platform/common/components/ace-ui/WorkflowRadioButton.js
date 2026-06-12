import {RadioButton} from 'element-ui'

export default {
    name: 'AceWorkflowRadioButton',
    extends: RadioButton,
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
            return this.disabled || this._radioGroup.disabled || this._radioGroup.groupDisabled  || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}
