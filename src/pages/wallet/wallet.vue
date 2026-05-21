<template>
  <view class="wallet-page">
    <view class="balance-section">
      <view class="balance-card">
        <text class="balance-label">可用余额</text>
        <view class="balance-amount">
          <text class="amount-symbol">¥</text>
          <text class="amount-value">{{ balance }}</text>
        </view>
        <view class="balance-action">
          <view class="action-item" @click="goToRecharge">
            <text class="action-icon">💳</text>
            <text class="action-text">充值</text>
          </view>
          <view class="action-item" @click="goToWithdraw">
            <text class="action-icon">💰</text>
            <text class="action-text">提现</text>
          </view>
        </view>
      </view>

      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-value">{{ totalIncome }}</text>
          <text class="stat-label">累计收入</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ totalExpense }}</text>
          <text class="stat-label">累计支出</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ orders }}</text>
          <text class="stat-label">服务订单</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">收支明细</text>
        <text class="section-more">查看全部 ›</text>
      </view>
      <view class="transaction-list">
        <view class="transaction-item" v-for="item in transactions" :key="item.id">
          <view class="transaction-icon" :class="item.type === 'income' ? 'income' : 'expense'">
            <text class="icon-text">{{ item.icon }}</text>
          </view>
          <view class="transaction-info">
            <text class="transaction-title">{{ item.title }}</text>
            <text class="transaction-time">{{ item.time }}</text>
          </view>
          <text class="transaction-amount" :class="item.type === 'income' ? 'income' : 'expense'">
            {{ item.type === 'income' ? '+' : '-' }}¥{{ item.amount }}
          </text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">我的服务</text>
      </view>
      <view class="service-list">
        <view class="service-item" @click="handleService(item)" v-for="item in services" :key="item.id">
          <view class="service-icon">{{ item.icon }}</view>
          <text class="service-name">{{ item.name }}</text>
          <text class="service-arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const balance = ref('1,280.00')
const totalIncome = ref('¥3,560.00')
const totalExpense = ref('¥2,280.00')
const orders = ref('28')

const transactions = ref([
  { id: 1, type: 'income', icon: '💸', title: '帮遛服务收入', amount: '50.00', time: '今天 14:30' },
  { id: 2, type: 'expense', icon: '🛒', title: '购买宠物用品', amount: '128.00', time: '昨天 16:20' },
  { id: 3, type: 'income', icon: '💸', title: '寄养服务收入', amount: '150.00', time: '前天 10:00' },
  { id: 4, type: 'expense', icon: '🏥', title: '宠物医疗', amount: '380.00', time: '3天前' },
  { id: 5, type: 'income', icon: '💸', title: '喂养服务收入', amount: '30.00', time: '1周前' }
])

const services = ref([
  { id: 1, icon: '💳', name: '充值中心' },
  { id: 2, icon: '📋', name: '账单明细' },
  { id: 3, icon: '🎫', name: '优惠券' },
  { id: 4, icon: '🏆', name: '积分商城' },
  { id: 5, icon: '👤', name: '实名认证' },
  { id: 6, icon: '🔒', name: '支付设置' }
])

function goToRecharge() {
  uni.showToast({ title: '充值功能', icon: 'none' })
}

function goToWithdraw() {
  uni.navigateTo({ url: '/pages/wallet/withdraw' })
}

function handleService(item) {
  uni.showToast({ title: item.name, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.wallet-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.balance-section {
  padding: 30rpx;
}

.balance-card {
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  border-radius: 24rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
}

.balance-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.balance-amount {
  display: flex;
  align-items: baseline;
  margin: 20rpx 0 40rpx;
}

.amount-symbol {
  font-size: 40rpx;
  color: #fff;
  font-weight: bold;
}

.amount-value {
  font-size: 72rpx;
  color: #fff;
  font-weight: bold;
  margin-left: 8rpx;
}

.balance-action {
  display: flex;
  justify-content: center;
  gap: 60rpx;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.action-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.action-text {
  font-size: 26rpx;
  color: #fff;
}

.stats-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.stat-divider {
  width: 1rpx;
  background: #f0f0f0;
}

.section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin: 0 30rpx 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  font-size: 26rpx;
  color: #999;
}

.transaction-list {
  display: flex;
  flex-direction: column;
}

.transaction-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.transaction-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  
  &.income {
    background: rgba(76, 175, 80, 0.1);
    
    .icon-text {
      color: #4CAF50;
    }
  }
  
  &.expense {
    background: rgba(255, 107, 107, 0.1);
    
    .icon-text {
      color: #FF6B6B;
    }
  }
}

.icon-text {
  font-size: 36rpx;
}

.transaction-info {
  flex: 1;
}

.transaction-title {
  font-size: 30rpx;
  color: #333;
  margin-bottom: 8rpx;
}

.transaction-time {
  font-size: 24rpx;
  color: #999;
}

.transaction-amount {
  font-size: 30rpx;
  font-weight: bold;
  
  &.income {
    color: #4CAF50;
  }
  
  &.expense {
    color: #FF6B6B;
  }
}

.service-list {
  display: flex;
  flex-wrap: wrap;
}

.service-item {
  width: calc(50% - 20rpx);
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  margin-right: 20rpx;
  
  &:nth-child(2n) {
    margin-right: 0;
  }
}

.service-icon {
  font-size: 40rpx;
  margin-right: 16rpx;
}

.service-name {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.service-arrow {
  font-size: 32rpx;
  color: #999;
}
</style>
