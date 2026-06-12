
/**
 * 日期格式 xxxx年xx月xx日 00:01:01
 * */
export default{
  //时间戳转换为正常时间格式
  timeNow:function(){
   let year = new Date().getFullYear();
      let month =
        new Date().getMonth() + 1 < 10
          ? "0" + (new Date().getMonth() + 1)
          : new Date().getMonth() + 1;
      let date =
        new Date().getDate() < 10
          ? "0" + new Date().getDate()
          : new Date().getDate();
      let hh =
        new Date().getHours() < 10
          ? "0" + new Date().getHours()
          : new Date().getHours();
      let mm =
        new Date().getMinutes() < 10
          ? "0" + new Date().getMinutes()
          : new Date().getMinutes();
      let ss =
        new Date().getSeconds() < 10
          ? "0" + new Date().getSeconds()
          : new Date().getSeconds();
       var nowdate =
        year + "年" + month + "月" + date + "日 " + hh + ":" + mm + ":" + ss;
    return nowdate;
  }
}