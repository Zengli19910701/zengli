<template>
  <div id="Panel">
    <button id="yyzc" @click="goToYyzc">
      <div class="btn1">
        <h3>智能运营支持</h3>
        <h5>(点击进入)</h5>
      </div>
    </button>
    <button id="zyzc">
      <div class="btn1" id="xc">
        <h3>智能作业支持</h3><br>
        <h5><a href="zyzc://">自动装卸货(点击进入)</a></h5><br>
        <h5><a href='http://localhost:3000/sw' target="_blank">智能洗舱(点击进入)</a></h5>
      </div>
    </button>
    <button id="fzsx">
      <div class="btn1" id="sx">
        <h3>操作仿真实训</h3><br>
        <h5><a href="teacher://">教师端(点击进入)</a></h5><br>
        <h5><a href="student://">学生端(点击进入)</a></h5>
      </div>
    </button>
  </div>
</template>

<script>
export default {
  methods: {
    goToYyzc() {
      window.open('http://desktop.shipformula.com/', '_blank')
    }
  }
}
</script>

<style lang="scss" scoped>
#Panel {
  background: url('~@/img/bg.png');
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

#yyzc {
  position: absolute;
  top: 20%;
  left: 10%;
  width: 400px;
  height: 600px;
  background: url('~@/img/yyzc.png');
  background-size: 100% 100%;
  border-radius: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  color: white;
}
#zyzc {
  position: absolute;
  top: 20%;
  left: 35%;
  width: 400px;
  height: 600px;
  font-size: 30px;
  color: white;

  background: url('~@/img/xc.jpg');
  background-size: 100% 100%;
  border-radius: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
#fzsx {
  position: absolute;
  top: 20%;
  left: 60%;
  width: 400px;
  height: 600px;
  font-size: 30px;
  color: white;

  background: url('~@/img/fzsx.png');
  background-size: 100% 100%;
  border-radius: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.btn1 {
  font-size: 25px;
  width: 250px;
  background-color: rgb(68, 140, 187);
  border-radius: 20px;
}

#xc {
  background-color: rgb(59, 67, 73);
}

#sx {
  background-color: rgb(44, 214, 244);
}

a {
  color: white;
}
h5:hover {
  text-decoration: underline;
  cursor: pointer;
}
</style>