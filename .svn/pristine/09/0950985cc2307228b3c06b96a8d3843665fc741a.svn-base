<template>
    <div>
        <el-dialog
                :title="'请扫码'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">

            <div class="modal-header">
                <h1 class="modal-title" style="text-align: center"><i style="font-size: 100px; text-align: center"
                                                                      class="fa fa-barcode"></i></h1>
                <h1 class="modal-title" style="text-align: center">请使用扫码枪扫描物料上的条形码</h1>
            </div>
            <div class="modal-body">
                <div class="spinner">
                    <div class="double-bounce1"></div>
                    <div class="double-bounce2"></div>
                </div>
                <input name="inputBarCode" type="password" id="inputBarCode"
                       style="border: none; outline: none; text-decoration: none; color: rgba(255,255,255,0); width: 0px"
                       autocomplete="off">
                <p style="text-align: center; visibility: hidden;">
                    <input type="submit" name="btnFilter" value="" id="btnFilter">
                </p>
            </div>
        </el-dialog>
    </div>
</template>

<script>
    export default {
        name: "Scan",
        data() {
            return {
                activeName: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                visible: false,
            }
        },
        methods: {
            showDialog() {
                this.visible = true
            },
        }
    }
</script>

<!--<style scoped>-->
<style>
    #normalModal {
        top: 200px;
    }

    /*动画*/
    .spinner {
        width: 160px;
        height: 160px;
        position: relative;
        margin: 50px auto 0px;
    }

    .double-bounce1, .double-bounce2 {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background-color: #3278b3;
        opacity: 0.6;
        position: absolute;
        top: 0;
        left: 0;
        -webkit-animation: bounce 2.0s infinite ease-in-out;
        animation: bounce 2.0s infinite ease-in-out;
    }

    .double-bounce2 {
        -webkit-animation-delay: -1.0s;
        animation-delay: -1.0s;
    }

    @-webkit-keyframes bounce {
        0%, 100% {
            -webkit-transform: scale(0.0);
        }

        50% {
            -webkit-transform: scale(1.0);
        }
    }

    @keyframes bounce {
        0%, 100% {
            transform: scale(0.0);
            -webkit-transform: scale(0.0);
        }

        50% {
            transform: scale(1.0);
            -webkit-transform: scale(1.0);
        }
    }
</style>

<!--</style>-->