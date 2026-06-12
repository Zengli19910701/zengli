import {Radio} from 'element-ui'

export default {
    name: 'AceWorkflowRadio',
    extends: Radio,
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
                ? this._radioGroup.disabled || this._radioGroup.groupDisabled  || this.disabled || (this.elForm || {}).disabled
                : this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}
