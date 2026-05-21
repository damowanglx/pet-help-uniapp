<template>
  <view class="orders-page">
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: activeTab === tab.key }"
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
      >
        <text class="tab-text">{{ tab.label }}</text>
        <view v-if="tab.count > 0" class="tab-badge">
          <text class="badge-text">{{ tab.count }}</text>
        </view>
      </view>
    </view>

    <scroll-view scroll-y class="orders-list" :style="{ height: scrollHeight + 'px' }">
      <view class="order-card" v-for="order in orders" :key="order.id">
        <view class="order-header">
          <text class="order-no">订单号: {{ order.orderNo }}</text>
          <text class="order-status" :class="order.status">{{ getStatusText(order.status) }}</text>
        </view>

        <view class="order-content">
          <image :src="order.petImage" mode="aspectFill" class="pet-image" />
          <view class="order-detail">
            <text class="order-title">{{ order.title }}</text>
            <text class="order-desc">宠物: {{ order.petName }} · {{ order.petType }}</text>
            <view class="order-info">
              <text class="info-item">⏰ {{ order.time }}</text>
              <text class="info-item">📍 {{ order.address }}</text>
            </view>
          </view>
        </view>

        <view class="order-footer">
          <text class="order-price">¥{{ order.price }}</text>
          <view class="order-actions">
            <view 
              class="action-btn" 
              :class="{ primary: isPrimaryAction(order.status) }"
              v-for="action in getActions(order.status)"
              :key="action.key"
              @click="handleAction(order, action.key)"
            >
              <text class="action-text">{{ action.label }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="empty-state" v-if="orders.length === 0">
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无订单</text>
        <view class="empty-btn" @click="goToHome">
          <text class="empty-btn-text">去发布需求</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const activeTab = ref('all')
const scrollHeight = ref(0)

const tabs = [
  { key: 'all', label: '全部', count: 0 },
  { key: 'doing', label: '进行中', count: 2 },
  { key: 'done', label: '已完成', count: 0 },
  { key: 'review', label: '待评价', count: 1 }
]

const allOrders = ref([
  {
    id: 1,
    orderNo: 'PH20260521001',
    title: '帮遛服务',
    petName: '小黄',
    petType: '金毛犬',
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=golden%20retriever%20dog&image_size=square',
    time: '2026-05-22 14:00-16:00',
    address: '北京市朝阳区望京SOHO',
    price: '50.00',
    status: 'doing'
  },
  {
    id: 2,
    orderNo: 'PH20260520002',
    title: '寄养服务',
    petName: '咪咪',
    petType: '英短猫',
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=british%20shorthair%20cat&image_size=square',
    time: '2026-05-21 09:00-18:00',
    address: '北京市海淀区中关村',
    price: '150.00',
    status: 'doing'
  },
  {
    id: 3,
    orderNo: 'PH20260519003',
    title: '喂养服务',
    petName: '旺财',
    petType: '泰迪犬',
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=teddy%20dog%20cute&image_size=square',
    time: '2026-05-18 12:00-14:00',
    address: '北京市西城区金融街',
    price: '30.00',
    status: 'review'
  },
  {
    id: 4,
    orderNo: 'PH20260515004',
    title: '帮遛服务',
    petName: '大黑',
    petType: '拉布拉多',
    petImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=black%20labrador%20dog&image_size=square',
    time: '2026-05-16 10:00-12:00',
    address: '北京市东城区王府井',
    price: '60.00',
    status: 'done'
  }
])

const orders = computed(() => {
  if (activeTab.value === 'all') return allOrders.value
  return allOrders.value.filter(order => order.status === activeTab.value)
})

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 140
})

function getStatusText(status) {
  const map = {
    doing: '进行中',
    done: '已完成',
    review: '待评价',
    cancel: '已取消'
  }
  return map[status] || status
}

function getActions(status) {
  const map = {
    doing: [
      { key: 'contact', label: '联系服务者' },
      { key: 'cancel', label: '取消订单' }
    ],
    done: [
      { key: 'review', label: '去评价' }
    ],
    review: [
      { key: 'review', label: '去评价' }
    ],
    cancel: [
      { key: 'reorder', label: '重新下单' }
    ]
  }
  return map[status] || []
}

function isPrimaryAction(status) {
  return status === 'doing'
}

function handleAction(order, action) {
  if (action === 'contact') {
    uni.showToast({ title: '联系服务者', icon: 'none' })
  } else if (action === 'cancel') {
    uni.showModal({
      title: '取消订单',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          order.status = 'cancel'
          uni.showToast({ title: '订单已取消', icon: 'success' })
        }
      }
    })
  } else if (action === 'review') {
    uni.showToast({ title: '去评价', icon: 'none' })
  } else if (action === 'reorder') {
    uni.showToast({ title: '重新下单', icon: 'none' })
  }
}

function goToHome() {
  uni.switchTab({ url: '/pages/help/help' })
}
</script>

<style lang="scss" scoped>
.orders-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.tabs-header {
  display: flex;
  background: #fff;
  padding: 20rpx;
  position: sticky;
  top: 0;
  z-index: 100;
}

.tab-item {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
  position: relative;
}

.tab-text {
  font-size: 30rpx;
  color: #666;
}

.tab-item.active .tab-text {
  color: #4CAF50;
  font-weight: bold;
}

.tab-badge {
  position: absolute;
  top: 8rpx;
  right: 20rpx;
  background: #FF6B6B;
  border-radius: 50%;
  min-width: 36rpx;
  height: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.badge-text {
  font-size: 22rpx;
  color: #fff;
}

.orders-list {
  padding: 20rpx;
}

.order-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-no {
  font-size: 26rpx;
  color: #999;
}

.order-status {
  font-size: 28rpx;
  font-weight: bold;
  
  &.doing {
    color: #4CAF50;
  }
  
  &.done {
    color: #666;
  }
  
  &.review {
    color: #FF8E53;
  }
  
  &.cancel {
    color: #999;
  }
}

.order-content {
  display: flex;
  margin-bottom: 20rpx;
}

.pet-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 16rpx;
  margin-right: 20rpx;
}

.order-detail {
  flex: 1;
}

.order-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.order-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 12rpx;
}

.order-info {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.info-item {
  font-size: 24rpx;
  color: #999;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.order-price {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.order-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 14rpx 32rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  
  &.primary {
    background: #4CAF50;
    
    .action-text {
      color: #fff;
    }
  }
}

.action-text {
  font-size: 26rpx;
  color: #666;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #999;
  margin-bottom: 30rpx;
}

.empty-btn {
  padding: 20rpx 60rpx;
  background: #4CAF50;
  border-radius: 32rpx;
}

.empty-btn-text {
  font-size: 28rpx;
  color: #fff;
}
</style>
