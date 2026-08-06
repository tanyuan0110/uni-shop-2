export default {
  namespaced: true,

  state: () => ({
    address: JSON.parse(uni.getStorageSync('address') || '{}'), // 收货地址
    token: uni.getStorageSync('token') || '', // 登录成功之后的 token 字符串
    userinfo: JSON.parse(uni.getStorageSync('userinfo') || '{}'), // 用户的基本信息
    redirectInfo: null, // 重定向的 object 对象 { openType, from }
  }),

  mutations: {
    updateAddress(state, address) {
      state.address = address
      this.commit('m_user/saveAddressToStorage')
    },

    saveAddressToStorage(state) {
      uni.setStorageSync('address', JSON.stringify(state.address))
    },

    updateUserInfo(state, userinfo) {
      state.userinfo = userinfo
      this.commit('m_user/saveUserInfoToStorage')
    },

    saveUserInfoToStorage(state) {
      uni.setStorageSync('userinfo', JSON.stringify(state.userinfo))
    },

    updateToken(state, token) {
      state.token = token
      this.commit('m_user/saveTokenToStorage')
    },

    saveTokenToStorage(state) {
      uni.setStorageSync('token', state.token)
    },
    
    updateRedirectInfo(state, info) {
      state.redirectInfo = info
    }
  },

  getters: {
    addstr(state) {
      if (!state.address.provinceName) return ''
      // 拼接 省，市，区，详细地址 的字符串并返回给用户
      return state.address.provinceName + state.address.cityName + state.address.countyName + state.address.detailInfo
    }
  },
}