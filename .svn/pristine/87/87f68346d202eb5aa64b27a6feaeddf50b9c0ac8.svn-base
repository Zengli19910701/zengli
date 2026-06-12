import {ColorPicker} from 'element-ui'

export default {
    name: 'AceWorkflowColorPicker',
    extends: ColorPicker,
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
        colorDisabled() {
            return this.disabled || (this.elForm || {}).disabled || this.isOperationDisabled() || !this.isAuth(this.authority)
        }
    }
}