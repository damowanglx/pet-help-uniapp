<template>
  <view class="pay-page">
    <view class="order-section">
      <text class="section-title">订单信息</text>
      <view class="order-card">
        <view class="order-item">
          <text class="item-label">订单编号</text>
          <text class="item-value">{{ orderNo }}</text>
        </view>
        <view class="order-item">
          <text class="item-label">服务类型</text>
          <text class="item-value">{{ serviceType }}</text>
        </view>
        <view class="order-item">
          <text class="item-label">服务时间</text>
          <text class="item-value">{{ serviceTime }}</text>
        </view>
        <view class="order-item">
          <text class="item-label">服务地址</text>
          <text class="item-value">{{ serviceAddress }}</text>
        </view>
      </view>
    </view>

    <view class="amount-section">
      <text class="section-title">支付金额</text>
      <view class="amount-card">
        <view class="amount-row">
          <text class="amount-label">服务费用</text>
          <text class="amount-value">¥{{ amount }}</text>
        </view>
        <view class="amount-row">
          <text class="amount-label">优惠减免</text>
          <text class="amount-value discount">-¥{{ discount }}</text>
        </view>
        <view class="amount-row total">
          <text class="amount-label">实付金额</text>
          <view class="total-amount">
            <text class="total-symbol">¥</text>
            <text class="total-value">{{ realAmount }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="payment-section">
      <text class="section-title">支付方式</text>
      <view class="payment-list">
        <view 
          class="payment-item" 
          :class="{ active: paymentMethod === 'wechat' }"
          @click="paymentMethod = 'wechat'"
        >
          <view class="payment-icon">💳</view>
          <text class="payment-name">微信支付</text>
          <view class="payment-check" :class="{ checked: paymentMethod === 'wechat' }">
            <text class="check-icon">✓</text>
          </view>
        </view>
        <view 
          class="payment-item" 
          :class="{ active: paymentMethod === 'alipay' }"
          @click="paymentMethod = 'alipay'"
        >
          <view class="payment-icon">🔷</view>
          <text class="payment-name">支付宝</text>
          <view class="payment-check" :class="{ checked: paymentMethod === 'alipay' }">
            <text class="check-icon">✓</text>
          </view>
        </view>
        <view 
          class="payment-item" 
          :class="{ active: paymentMethod === 'balance' }"
          @click="paymentMethod = 'balance'"
        >
          <view class="payment-icon">💰</view>
          <text class="payment-name">余额支付</text>
          <text class="payment-balance">(余额: ¥{{ balance }})</text>
          <view class="payment-check" :class="{ checked: paymentMethod === 'balance' }">
            <text class="check-icon">✓</text>
          </view>
        </view>
      </view>
    </view>

    <view class="submit-btn" @click="handlePay">
      <text class="submit-text">立即支付 ¥{{ realAmount }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const orderNo = ref('PH20260521001')
const serviceType = ref('帮遛服务')
const serviceTime = ref('2026-05-22 14:00-16:00')
const serviceAddress = ref('北京市朝阳区望京SOHO')
const amount = ref('50.00')
const discount = ref('5.00')
const balance = ref('1,280.00')
const paymentMethod = ref('wechat')

const realAmount = computed(() => {
  return (parseFloat(amount.value) - parseFloat(discount.value)).toFixed(2)
})

async function handlePay() {
  uni.showLoading({ title: '支付中...' })
  
  setTimeout(() => {
    uni.hideLoading()
    uni.showModal({
      title: '支付成功',
      content: `已成功支付 ¥${realAmount.value}`,
      showCancel: false,
      confirmText: '确定',
      success: () => {
        uni.navigateBack()
      }
    })
  }, 1500)
}
</script>

<style lang="scss" scoped>
.pay-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 160rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.order-section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.order-card {
  background: #f9f9f9;
  border-radius: 16rpx;
  padding: 20rpx;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
}

.item-label {
  font-size: 28rpx;
  color: #999;
}

.item-value {
  font-size: 28rpx;
  color: #333;
}

.amount-section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.amount-card {
  background: #f9f9f9;
  border-radius: 16rpx;
  padding: 20rpx;
}

.amount-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
  
  &.total {
    padding-top: 24rpx;
    border-top: 1rpx dashed #ddd;
    margin-top: 16rpx;
  }
}

.amount-label {
  font-size: 28rpx;
  color: #666;
}

.amount-value {
  font-size: 28rpx;
  color: #333;
  
  &.discount {
    color: #4CAF50;
  }
}

.total-amount {
  display: flex;
  align-items: baseline;
}

.total-symbol {
  font-size: 28rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.total-value {
  font-size: 48rpx;
  color: #FF6B6B;
  font-weight: bold;
  margin-left: 4rpx;
}

.payment-section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.payment-list {
  display: flex;
  flex-direction: column;
}

.payment-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #f9f9f9;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.05);
    border-color: #4CAF50;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
}

.payment-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.payment-name {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.payment-balance {
  font-size: 24rpx;
  color: #999;
  margin-right: 20rpx;
}

.payment-check {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 2rpx solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &.checked {
    background: #4CAF50;
    border-color: #4CAF50;
  }
}

.check-icon {
  font-size: 24rpx;
  color: #fff;
}

.submit-btn {
  position: fixed;
  left: 20rpx;
  right: 20rpx;
  bottom: 40rpx;
  background: linear-gradient(90deg, #FF6B6B, #FF8E53);
  border-radius: 40rpx;
  padding: 28rpx;
  text-align: center;
}

.submit-text {
  font-size: 34rpx;
  font-weight: bold;
  color: #fff;
}
</style>
