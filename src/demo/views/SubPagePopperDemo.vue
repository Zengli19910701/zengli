<template>
    <div>
        <el-button slot="append" icon="el-icon-search" @click="clickHandler"></el-button>
        <sub-page-popper :visible.sync="visible" :footer="false">
        </sub-page-popper>
    </div>


</template>

<script>
    import subPagePopper from '@/platform/common/components/SubPagePopper'

    export default {
        name: "SelectBoxDemo",
        data() {
            return {
                visible: false
            }
        },
        components: {
            subPagePopper
        },
        created() {

        },
        methods: {
            clickHandler() {
                this.visible = true
            }
        }
    }
</script>

<style lang="scss">
    .single-selection-tree {

        .el-popover {
            .el-popover__title {
                font-size: 14px;
            }
        }

        .popTree {
            border: 1px solid #d9dae0;
            padding: 5px;

            .el-tree-node__content {
                height: 36px;
            }

            .is-current {
                /*.el-tree-node__content{*/
                /*    background-color: #005996;*/
                /*    color: #FFF;*/
                /*}*/
            }
        }
    }

</style>
