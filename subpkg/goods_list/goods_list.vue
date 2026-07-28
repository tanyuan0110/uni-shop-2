<template>
  <view>
    <view class="goods-list">
      <view v-for="(goods, i) in goodsList" :key="i" @click="gotoDetail(goods)">
        <my-goods :goods="goods"></my-goods>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        queryObj: { // 请求参数对象
          query: '', // 查询关键词
          cid: '', // 商品分类ID
          pagenum: 1, // 页码值
          pagesize: 10, // 每页显示多少条数据
        },
        goodsList: [], // 商品列表的数据
        total: 0, // 总数量，用来实现分页
         isloading: false, // 是否正在请求数据
      };
    },

    onLoad(options) {
      this.queryObj.query = options.query || ''
      this.queryObj.cid = options.cid || ''
      this.getGoodsList()
    },

    onReachBottom() {
      if(this.queryObj.pagenum * this.queryObj.pagesize >= this.total) return uni.$showMsg("数据加载完毕！")
      if(this.isloading) return
      
      this.queryObj.pagenum++
      this.getGoodsList()
    },
    
    onPullDownRefresh() {
      // 重置数据
      this.queryObj.pagenum = 1
      this.total = 0
      this.isloading = false
      this.goodsList = []
      
      // 重新发起请求
      this.getGoodsList(() => uni.stopPullDownRefresh())
    },

    methods: {
      async getGoodsList(cb) {
        this.isloading = true
        const {
          data: res
        } = await uni.$http.get('/api/public/v1/goods/search', this.queryObj)
        
        this.isloading = false // 关闭节流阀
        
        cb && cb() // 数据请求完毕调用回调函数
        
        if (res.meta.status !== 200) return uni.$showMsg()
        // console.log(res.message);
        this.goodsList = [...this.goodsList, ...res.message.goods]
        this.total = res.message.total
      },
      
      gotoDetail(goods) {
        uni.navigateTo({
          url: '/subpkg/goods_detail/goods_detail?goods_id=' + goods.goods_id
        })
      }
    }
  }
</script>

<style lang="scss">

</style>