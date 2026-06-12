<template>
    <sub-page-card-box footer>
    </sub-page-card-box>
</template>

<script>
    import subPageCardBox from '@/platform/common/components/SubPageCardBox'

    export default {
        name: "SelectBoxDemo",
        data() {
            return {
            }
        },
        components: {
            subPageCardBox
        },
        created() {

        },
        methods: {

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
