<template>
  <view>
    <view class="search-box">
      <uni-search-bar 
      @confirm="search" 
      @input="input" 
      :focus="true" 
      :radius="18" 
      :bgColor="'#FFF'" 
      cancelButton="none">
      </uni-search-bar>
    </view>
    
    <!-- 搜索建议列表 -->
    <view class="sugg-list" v-if="searchResults.length !== 0">
      <view class="sugg-item" v-for="(item,index) in searchResults" :key="index" @click="gotoDetail(item.goods_id)">
        <view class="goods-name">{{ item.goods_name}}</view>
        <uni-icons type="arrowright" size="16"></uni-icons>
      </view>
    </view>
    
    <!-- 搜索历史 -->
    <view class="history-box" v-else>
      <!-- 标题区域 -->
      <view class="history-title">
        <text>搜索历史</text>
        <uni-icons type="trash" size="17" @click="cleanHistory"></uni-icons>
      </view>
      <!-- 列表区域 -->
      <view class="history-list">
        <uni-tag :text="item" v-for="(item, i) in histories" :key="i" @click="gotoGoodsList(item)"></uni-tag>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        searchResults: [], // 搜索结果列表
        historyList: [], // 搜索历史的数组
        timer: null, // 延时器的 timerId
        kw: '', // 搜索关键词
      };
    },
    
    computed: {
      histories() {
        return [...this.historyList].reverse()
      }
    },
    
    methods: {
      async getSearchList() {
        // 判断搜索关键词是否为空
        if(this.kw.length === 0){
          this.searchResults = []
          return
        }
        
        const { data:res } = await uni.$http.get('/api/public/v1/goods/qsearch', { query: this.kw })
        if(res.meta.status !== 200)  return uni.$showMsg()
        
        this.searchResults = res.message
        this.saveSearchHistory()
      },
      
      // 输入事件处理函数
      input(e) {
        clearTimeout(this.timer)
        
        this.timer = setTimeout(() => {
          this.kw = e
          this.getSearchList()
        }, 500)
      },
      
      gotoDetail(goods_id) {
        uni.navigateTo({
          url: '/subpkg/goods_detail/goods_detail?goods_id=' + goods_id
        })
      },
      
      saveSearchHistory() {
        // this.historyList.push(this.kw)
        const set = new Set(this.historyList)
        set.delete(this.kw)
        set.add(this.kw)
        this.historyList = Array.from(set)
        
        // 持久化搜索历史数据
        uni.setStorageSync('kw', JSON.stringify(this.historyList))
      },
      
      cleanHistory() {
        this.historyList = []
        uni.setStorageSync('kw', '[]')
      },
      
      gotoGoodsList(kw) {
        uni.navigateTo({
          url: '/subpkg/goods_list/goods_list?query=' + kw
        })
      }
    },
    
    onLoad() {
      this.historyList = JSON.parse(uni.getStorageSync('kw') || '[]')
    }
  }
</script>

<style lang="scss">
.search-box {
  background-color: #C00000;
  position: sticky;
  top: 0;
  z-index: 999;
}

.sugg-list {
  padding: 0 5px;
  
  .sugg-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    padding: 13px 0;
    border-bottom: 1px solid #EFEFEF;
  }
  
  .goods-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-right: 3px;
  }
}

.history-box {
  padding:  0 5px;
  
  .history-title {
    display: flex;
    justify-content: space-between;
    height: 40px;
    align-items: center;
    font-size: 13px;
    border-bottom: 1px solid #EFEFEF;
  }
  
  .history-list {
    display: flex;
    flex-wrap: wrap;
    
    .uni-tag {
      margin-top: 5px;
      margin-right: 5px;
    }
  }
}
</style>