<template>
  <view class="my-userinfo-container">
    <!-- 头像昵称区域 -->
    <view class="top-box">
      <image :src="userinfo.avatarUrl" class="avatar"></image>
      <view class="nickname">{{userinfo.nickName}}</view>
    </view>

    <!-- 面板的列表区域 -->
    <view class="panel-list">
      <!-- 第一个面板 -->
      <view class="panel">
        <view class="panel-body">
          <view class="panel-item" v-for="item in panelData" :key="item.label">
            <text>{{item.count}}</text>
            <text>{{item.label}}</text>
          </view>
        </view>
      </view>

      <!-- 第二个面板 -->
      <view class="panel">
        <view class="panel-title">我的订单</view>
        <view class="panel-body">
          <view class="panel-item" v-for="item in orderItems" :key="item.text">
            <image :src="item.icon" class="icon"></image>
            <text>{{item.text}}</text>
          </view>
        </view>
      </view>

      <!-- 第三个面板 -->
      <view class="panel">
        <view class="panel-list-item" v-for="item in menuItems" :key="item.text" @click="handleItemClick(item)">
          <text>{{ item.text }}</text>
          <uni-icons type="arrowright" size="15" />
        </view>
      </view>

    </view>
  </view>
</template>

<script>
  import {
    mapState,
    mapMutations
  } from 'vuex'
  export default {
    name: "my-userinfo",
    computed: {
      ...mapState('m_user', ['userinfo'])
    },
    data() {
      return {
        panelData: [{
            count: 8,
            label: '收藏的店铺'
          },
          {
            count: 14,
            label: '收藏的商品'
          },
          {
            count: 18,
            label: '关注的商品'
          },
          {
            count: 84,
            label: '足迹'
          }
        ],
        orderItems: [{
            icon: '/static/my-icons/icon1.png',
            text: '待付款'
          },
          {
            icon: '/static/my-icons/icon2.png',
            text: '待收货'
          },
          {
            icon: '/static/my-icons/icon3.png',
            text: '退款/退货'
          },
          {
            icon: '/static/my-icons/icon4.png',
            text: '全部订单'
          }
        ],
        menuItems: [{
            text: '收货地址',
            action: 'address'
          },
          {
            text: '联系客服',
            action: 'service'
          },
          {
            text: '退出登录',
            action: 'logout'
          }
        ]
      };
    },

    methods: {
      ...mapMutations('m_user', ['updateUserInfo', 'updateToken', 'updateAddress']),
      handleItemClick(item) {
        // 根据 item.action 执行不同操作
        switch (item.action) {
          case 'address':
            // 跳转收货地址页面
            break
          case 'service':
            // 打开客服
            break
          case 'logout':
            this.logout()
            break
        }
      },
      
      // 退出登录
      async logout() {
        // 询问用户是否退出登录
        const [err, succ] = await uni.showModal({
          title: '提示',
          content: '确认退出登录吗？'
        }).catch(err => err)
      
        if (succ && succ.confirm) {
           // 用户确认了退出登录的操作
           // 需要清空 vuex 中的 userinfo、token 和 address
           this.updateUserInfo({})
           this.updateToken('')
           this.updateAddress({})
        }
      }
    }
  }
</script>

<style lang="scss">
  .my-userinfo-container {
    height: 100%;
    // 为整个组件的结构添加浅灰色的背景
    background-color: #f4f4f4;

    .top-box {
      height: 400rpx;
      background-color: #c00000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .avatar {
        display: block;
        width: 90px;
        height: 90px;
        border-radius: 45px;
        border: 2px solid white;
        box-shadow: 0 1px 5px black;
      }

      .nickname {
        color: white;
        font-weight: bold;
        font-size: 16px;
        margin-top: 10px;
      }
    }

    .panel-list {
      padding: 0 10px;
      position: relative;
      top: -10px;

      .panel {
        background-color: white;
        border-radius: 3px;
        margin-bottom: 8px;

        .panel-title {
          line-height: 45px;
          padding-left: 10px;
          font-size: 15px;
          border-bottom: 1px solid #f4f4f4;
        }

        .panel-body {
          display: flex;
          justify-content: space-around;

          .panel-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-around;
            font-size: 13px;
            padding: 10px 0;
          }

          .icon {
            width: 35px;
            height: 35px;
          }
        }

        .panel-list-item {
          height: 45px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 15px;
          padding: 0 10px;
        }
      }
    }
  }
</style>