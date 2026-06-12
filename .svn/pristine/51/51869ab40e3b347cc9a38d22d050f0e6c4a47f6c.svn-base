import Vue from "vue";
import router from '@/router'
import store from '@/store'

/**
 * 获取唯一ID
 *
 */
export function getUid () {
  let s = [];
  let hexDigits = "0123456789abcdef";
  for (var i = 0; i < 36; i++) {
    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
  }
  s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
  s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
  s[8] = s[13] = s[18] = s[23] = "-";
  let uuid = s.join("");
  return uuid;
}

/**
 * 是否有权限
 * @param {*} key
 */
export function isAuth (key) {
  if (key){
    return JSON.parse(sessionStorage.getItem('permissions') || '[]').indexOf(key) !== -1 || false
  }
  return true
}


/**
 * 清除登录信息
 */
export function clearLoginInfo () {
  Vue.cookie.delete('token');
  Vue.cookie.delete('isAdmin');
  Vue.cookie.delete('appName');
  Vue.cookie.delete('userName');
  Vue.cookie.delete('platformName');
  sessionStorage.clear();
  store.commit('platform/resetStore');
  router.options.isAddDynamicMenuRoutes = false
}
