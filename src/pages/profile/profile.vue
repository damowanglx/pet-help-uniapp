<template>
  <view class="profile-page">
    <view class="header-bg"></view>
    
    <view class="profile-header">
      <view class="user-info">
        <image :src="userInfo.avatar" mode="aspectFill" class="user-avatar" />
        <view class="user-detail">
          <text class="user-name">{{ userInfo.nickname }}</text>
          <view class="user-tags">
            <view class="tag-item" v-for="tag in userTags" :key="tag">
              <text class="tag-text">{{ tag }}</text>
            </view>
          </view>
        </view>
      </view>
      <view class="edit-btn" @click="goToEdit">
        <text class="edit-text">编辑资料</text>
      </view>
    </view>

    <view class="stats-row">
      <view class="stat-item" @click="goToOrders('all')">
        <text class="stat-value">{{ stats.orders }}</text>
        <text class="stat-label">全部订单</text>
      </view>
      <view class="stat-item" @click="goToOrders('doing')">
        <text class="stat-value">{{ stats.doing }}</text>
        <text class="stat-label">进行中</text>
      </view>
      <view class="stat-item" @click="goToOrders('done')">
        <text class="stat-value">{{ stats.done }}</text>
        <text class="stat-label">已完成</text>
      </view>
      <view class="stat-item" @click="goToOrders('review')">
        <text class="stat-value">{{ stats.review }}</text>
        <text class="stat-label">待评价</text>
      </view>
    </view>

    <view class="section">
      <view class="menu-list">
        <view class="menu-item" v-for="item in menuItems" :key="item.id" @click="handleMenu(item)">
          <view class="menu-icon">{{ item.icon }}</view>
          <text class="menu-text">{{ item.name }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="menu-list">
        <view class="menu-item" v-for="item in serviceItems" :key="item.id" @click="handleService(item)">
          <view class="menu-icon">{{ item.icon }}</view>
          <text class="menu-text">{{ item.name }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="menu-list">
        <view class="menu-item" v-for="item in settingItems" :key="item.id" @click="handleSetting(item)">
          <view class="menu-icon">{{ item.icon }}</view>
          <text class="menu-text">{{ item.name }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <view class="logout-btn" @click="handleLogout">
      <text class="logout-text">退出登录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const userInfo = ref({
  nickname: '宠物爱好者',
  avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20pet%20lover&image_size=square'
})

const userTags = ['已实名认证', '服务达人']

const stats = ref({
  orders: 28,
  doing: 3,
  done: 22,
  review: 3
})

const menuItems = [
  { id: 1, icon: '❤️', name: '我的收藏' },
  { id: 2, icon: '🌟', name: '我的点赞' },
  { id: 3, icon: '📝', name: '我的评价' },
  { id: 4, icon: '🎫', name: '优惠券' }
]

const serviceItems = [
  { id: 1, icon: '🐾', name: '成为服务者' },
  { id: 2, icon: '📊', name: '服务统计' },
  { id: 3, icon: '🏆', name: '服务等级' },
  { id: 4, icon: '💬', name: '服务评价' }
]

const settingItems = [
  { id: 1, icon: '🔔', name: '消息通知' },
  { id: 2, icon: '🌙', name: '深色模式' },
  { id: 3, icon: '📱', name: '关于我们' },
  { id: 4, icon: '❓', name: '帮助与反馈' }
]

function goToEdit() {
  uni.showToast({ title: '编辑资料', icon: 'none' })
}

function goToOrders(type) {
  uni.showToast({ title: `订单列表: ${type}`, icon: 'none' })
}

function handleMenu(item) {
  uni.showToast({ title: item.name, icon: 'none' })
}

function handleService(item) {
  uni.showToast({ title: item.name, icon: 'none' })
}

function handleSetting(item) {
  uni.showToast({ title: item.name, icon: 'none' })
}

function handleLogout() {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        uni.removeStorageSync('userInfo')
        uni.removeStorageSync('token')
        uni.reLaunch({
          url: '/pages/login/login'
        })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header-bg {
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  height: 300rpx;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.profile-header {
  position: relative;
  padding: 60rpx 30rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 4rpx solid #fff;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.user-detail {
  margin-left: 24rpx;
}

.user-name {
  font-size: 38rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 12rpx;
}

.user-tags {
  display: flex;
  gap: 12rpx;
}

.tag-item {
  padding: 6rpx 16rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
}

.tag-text {
  font-size: 22rpx;
  color: #fff;
}

.edit-btn {
  padding: 12rpx 28rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 24rpx;
}

.edit-text {
  font-size: 26rpx;
  color: #fff;
}

.stats-row {
  display: flex;
  background: #fff;
  margin: 0 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 10rpx 0;
}

.menu-list {
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.menu-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.menu-arrow {
  font-size: 32rpx;
  color: #999;
}

.logout-btn {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
  text-align: center;
}

.logout-text {
  font-size: 32rpx;
  color: #999;
}
</style>
