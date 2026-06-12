<template>
    <div style="padding: 16px;">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="不合格审理" name="0" style="min-height: 600px">
                <UnqualifiedManage1 ref="UnqualifiedManage1"></UnqualifiedManage1>
            </el-tab-pane>
            <el-tab-pane label="审理记录" name="1" style="min-height: 600px">
                <UnqualifiedManage2 ref="UnqualifiedManage2"></UnqualifiedManage2>
            </el-tab-pane>
        </el-tabs>
<!--    <el-col :span="12" style="margin-left: 16px">-->
<!--        <vxe-radio-group v-model="buttonFlag" @change="scopeChange" defaultValue="0">-->
<!--            <vxe-radio-button label="0" content="不合格审理"  ></vxe-radio-button>-->
<!--            <vxe-radio-button label="1" content="审理记录" ></vxe-radio-button>-->
<!--        </vxe-radio-group>-->
<!--        &lt;!&ndash;                        <el-select&ndash;&gt;-->
<!--        &lt;!&ndash;                                style="width: 400px"&ndash;&gt;-->
<!--        &lt;!&ndash;                                v-model="stateFlag"&ndash;&gt;-->
<!--        &lt;!&ndash;                                size="small"&ndash;&gt;-->
<!--        &lt;!&ndash;                                @change="scopeChange"&ndash;&gt;-->
<!--        &lt;!&ndash;                        >&ndash;&gt;-->
<!--        &lt;!&ndash;                            <el-option value="0" title="不合格审理"></el-option>&ndash;&gt;-->
<!--        &lt;!&ndash;                            <el-option value="1" title="审理记录"></el-option>&ndash;&gt;-->
<!--        &lt;!&ndash;                        </el-select>&ndash;&gt;-->
<!--    </el-col>-->
    </div>
</template>
​
<script>
    import UnqualifiedManage1 from '../components/UnqualifiedManage1'
    import UnqualifiedManage2 from '../components/UnqualifiedManage2'

    export default {
        name: 'Unqualified',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            UnqualifiedManage1,
            UnqualifiedManage2
        },
        created() {

        },
        methods:{
            scopeChange(){
                this.$refs.UnqualifiedManage1.setButtonFlag(this.buttonFlag);
                this.$refs.UnqualifiedManage2.setButtonFlag(this.buttonFlag);
            }
        }
    }
</script>