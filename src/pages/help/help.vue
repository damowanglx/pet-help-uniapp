<template>
  <view class="help-page">
    <view class="filter-bar">
      <scroll-view scroll-x class="filter-scroll">
        <view 
          class="filter-item" 
          :class="{ active: currentFilter === item.value }"
          v-for="item in filters"
          :key="item.value"
          @click="currentFilter = item.value"
        >
          <text class="filter-text">{{ item.label }}</text>
        </view>
      </scroll-view>
    </view>

    <scroll-view scroll-y class="demand-list" :style="{ height: scrollHeight + 'px' }">
      <view class="demand-card" v-for="demand in demands" :key="demand.id">
        <view class="demand-header">
          <view class="demand-type" :class="demand.typeClass">
            <text class="type-icon">{{ demand.typeIcon }}</text>
            <text class="type-text">{{ demand.type }}</text>
          </view>
          <text class="demand-price">¥{{ demand.price }}</text>
        </view>
        
        <view class="demand-body">
          <view class="pet-info">
            <image :src="demand.petImage" mode="aspectFill" class="pet-image" />
            <view class="pet-detail">
              <text class="pet-name">{{ demand.petName }}</text>
              <text class="pet-type">{{ demand.petType }} · {{ demand.petAge }}</text>
            </view>
          </view>
          
          <view class="demand-info">
            <view class="info-row">
              <text class="info-icon">🕐</text>
              <text class="info-text">{{ demand.time }}</text>
            </view>
            <view class="info-row">
              <text class="info-icon">📍</text>
              <text class="info-text">{{ demand.address }}</text>
            </view>
            <view class="info-row">
              <text class="info-icon">📏</text>
              <text class="info-text">{{ demand.distance }}</text>
            </view>
          </view>
        </view>
        
        <view class="demand-footer">
          <view class="demand-user">
            <image :src="demand.userAvatar" mode="aspectFill" class="user-avatar" />
            <text class="user-name">{{ demand.userName }}</text>
          </view>
          <view class="demand-action">
            <view 
              class="action-btn" 
              :class="{ taken: demand.status === '已接单' }"
              @click="handleTake(demand)"
            >
              <text class="action-text">{{ demand.status === '已接单' ? '已接单' : '立即接单' }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="empty-state" v-if="demands.length === 0">
        <text class="empty-icon">🐾</text>
        <text class="empty-text">暂无相关需求</text>
      </view>
    </scroll-view>

    <view class="fab-btn" @click="goToPublish">
      <text class="fab-icon">+</text>
      <text class="fab-text">发布需求</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { post } from '@/utils/request'

const scrollHeight = ref(0)
const currentFilter = ref('all')

const filters = [
  { label: '全部', value: 'all' },
  { label: '帮遛', value: 'walk' },
  { label: '上门喂养', value: 'feed' },
  { label: '临时寄养', value: 'foster' }
]

const demands = ref([
  {
    id: 1,
    type: '帮遛',
    typeIcon: '🐕',
    typeClass: 'walk',
    price: 30,
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20golden%20retriever%20dog&image_size=square',
    petName: '旺财',
    petType: '金毛',
    petAge: '2岁',
    time: '今天 14:00-16:00',
    address: '朝阳区望京SOHO附近',
    distance: '距您1.2km',
    userAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20woman&image_size=square',
    userName: '小美',
    status: '待接单'
  },
  {
    id: 2,
    type: '上门喂养',
    typeIcon: '🐱',
    typeClass: 'feed',
    price: 25,
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20orange%20cat&image_size=square',
    petName: '橘子',
    petType: '橘猫',
    petAge: '1岁',
    time: '明天 09:00-10:00',
    address: '海淀区中关村',
    distance: '距您2.5km',
    userAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20man&image_size=square',
    userName: '小李',
    status: '待接单'
  },
  {
    id: 3,
    type: '临时寄养',
    typeIcon: '🏠',
    typeClass: 'foster',
    price: 80,
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20poodle%20dog&image_size=square',
    petName: '球球',
    petType: '泰迪',
    petAge: '3岁',
    time: '周末两天',
    address: '西城区西单',
    distance: '距您3.8km',
    userAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20young%20girl&image_size=square',
    userName: '萌萌',
    status: '已接单'
  }
])

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 88 - 120
})

async function handleTake(demand) {
  if (demand.status === '已接单') {
    uni.showToast({
      title: '该需求已被接单',
      icon: 'none'
    })
    return
  }

  uni.showLoading({ title: '接单中...' })
  
  try {
    await post('/demand/take', { demandId: demand.id })
    
    uni.hideLoading()
    demand.status = '已接单'
    
    uni.showToast({
      title: '接单成功',
      icon: 'success'
    })
  } catch (err) {
    uni.hideLoading()
    uni.showToast({
      title: '接单失败',
      icon: 'none'
    })
  }
}

function goToPublish() {
  uni.navigateTo({ url: '/pages/help/publish-demand' })
}
</script>

<style lang="scss" scoped>
.help-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.filter-bar {
  background: #fff;
  padding: 20rpx 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.filter-scroll {
  white-space: nowrap;
  padding: 0 20rpx;
}

.filter-item {
  display: inline-block;
  padding: 16rpx 36rpx;
  background: #f5f5f5;
  border-radius: 32rpx;
  margin-right: 20rpx;
  
  &.active {
    background: #4CAF50;
    
    .filter-text {
      color: #fff;
    }
  }
}

.filter-text {
  font-size: 28rpx;
  color: #666;
}

.demand-list {
  padding: 20rpx;
  padding-bottom: 160rpx;
}

.demand-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.demand-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.demand-type {
  display: flex;
  align-items: center;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
  
  &.walk {
    background: rgba(76, 175, 80, 0.1);
    
    .type-text {
      color: #4CAF50;
    }
  }
  
  &.feed {
    background: rgba(255, 152, 0, 0.1);
    
    .type-text {
      color: #FF9800;
    }
  }
  
  &.foster {
    background: rgba(33, 150, 243, 0.1);
    
    .type-text {
      color: #2196F3;
    }
  }
}

.type-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.type-text {
  font-size: 26rpx;
  font-weight: bold;
}

.demand-price {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.demand-body {
  margin-bottom: 20rpx;
}

.pet-info {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.pet-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 16rpx;
  margin-right: 20rpx;
}

.pet-detail {
  display: flex;
  flex-direction: column;
}

.pet-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.pet-type {
  font-size: 26rpx;
  color: #999;
  margin-top: 8rpx;
}

.demand-info {
  background: #f9f9f9;
  border-radius: 12rpx;
  padding: 20rpx;
}

.info-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.info-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.info-text {
  font-size: 26rpx;
  color: #666;
}

.demand-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.demand-user {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  margin-right: 12rpx;
}

.user-name {
  font-size: 26rpx;
  color: #666;
}

.action-btn {
  background: #4CAF50;
  padding: 16rpx 40rpx;
  border-radius: 32rpx;
  
  &.taken {
    background: #ccc;
  }
}

.action-text {
  font-size: 28rpx;
  color: #fff;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 30rpx;
  color: #999;
}

.fab-btn {
  position: fixed;
  right: 40rpx;
  bottom: 180rpx;
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10rpx 30rpx rgba(76, 175, 80, 0.4);
}

.fab-icon {
  font-size: 48rpx;
  color: #fff;
  line-height: 1;
}

.fab-text {
  font-size: 20rpx;
  color: #fff;
  margin-top: 4rpx;
}
</style>
