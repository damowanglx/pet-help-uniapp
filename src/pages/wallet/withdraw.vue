<template>
  <view class="withdraw-page">
    <view class="balance-info">
      <text class="balance-label">可提现余额</text>
      <view class="balance-amount">
        <text class="amount-symbol">¥</text>
        <text class="amount-value">{{ balance }}</text>
      </view>
    </view>

    <view class="form-section">
      <view class="form-item">
        <text class="form-label">提现金额</text>
        <view class="amount-input-wrap">
          <text class="input-symbol">¥</text>
          <input 
            v-model="amount" 
            type="digit" 
            class="amount-input" 
            placeholder="请输入提现金额"
          />
        </view>
        <view class="quick-amounts">
          <view 
            class="quick-btn" 
            v-for="val in quickAmounts" 
            :key="val"
            @click="amount = val"
          >
            <text class="quick-text">¥{{ val }}</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">提现方式</text>
        <view class="method-list">
          <view 
            class="method-item" 
            :class="{ active: withdrawMethod === 'wechat' }"
            @click="withdrawMethod = 'wechat'"
          >
            <view class="method-icon">💳</view>
            <text class="method-name">微信提现</text>
            <view class="method-check" :class="{ checked: withdrawMethod === 'wechat' }">
              <text class="check-icon">✓</text>
            </view>
          </view>
          <view 
            class="method-item" 
            :class="{ active: withdrawMethod === 'alipay' }"
            @click="withdrawMethod = 'alipay'"
          >
            <view class="method-icon">🔷</view>
            <text class="method-name">支付宝提现</text>
            <view class="method-check" :class="{ checked: withdrawMethod === 'alipay' }">
              <text class="check-icon">✓</text>
            </view>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">收款账号</text>
        <input 
          v-model="account" 
          class="account-input" 
          :placeholder="withdrawMethod === 'wechat' ? '请输入微信账号' : '请输入支付宝账号'"
        />
      </view>

      <view class="fee-info">
        <text class="fee-text">手续费：每笔提现金额的0.1%，最低1元</text>
        <text class="fee-calculated">本次预计手续费：¥{{ fee }}</text>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text class="submit-text">提交提现申请</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { post } from '@/utils/request'

const balance = ref('1,280.00')
const amount = ref('')
const withdrawMethod = ref('wechat')
const account = ref('')

const quickAmounts = ['100', '200', '500', '1000']

const fee = computed(() => {
  if (!amount.value) return '0.00'
  const val = parseFloat(amount.value) * 0.001
  return Math.max(val, 1).toFixed(2)
})

async function handleSubmit() {
  if (!amount.value || parseFloat(amount.value) <= 0) {
    uni.showToast({ title: '请输入有效金额', icon: 'none' })
    return
  }
  if (parseFloat(amount.value) > parseFloat(balance.value.replace(',', ''))) {
    uni.showToast({ title: '提现金额不能超过余额', icon: 'none' })
    return
  }
  if (!account.value) {
    uni.showToast({ title: '请输入收款账号', icon: 'none' })
    return
  }

  uni.showLoading({ title: '提交中...' })
  
  try {
    await post('/withdraw/apply', {
      amount: parseFloat(amount.value),
      method: withdrawMethod.value,
      account: account.value
    })
    
    uni.hideLoading()
    uni.showModal({
      title: '申请成功',
      content: '提现申请已提交，预计1-3个工作日到账',
      showCancel: false,
      confirmText: '确定',
      success: () => {
        uni.navigateBack()
      }
    })
  } catch (err) {
    uni.hideLoading()
    uni.showToast({
      title: '提交失败',
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
.withdraw-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 160rpx;
}

.balance-info {
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  padding: 60rpx 30rpx;
  text-align: center;
}

.balance-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.balance-amount {
  display: flex;
  justify-content: center;
  align-items: baseline;
  margin-top: 20rpx;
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

.form-section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.form-item {
  margin-bottom: 30rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.form-label {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
  display: block;
}

.amount-input-wrap {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
}

.input-symbol {
  font-size: 36rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.amount-input {
  flex: 1;
  font-size: 36rpx;
  color: #333;
  font-weight: bold;
  margin-left: 8rpx;
}

.quick-amounts {
  display: flex;
  gap: 20rpx;
  margin-top: 20rpx;
}

.quick-btn {
  padding: 16rpx 28rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
}

.quick-text {
  font-size: 26rpx;
  color: #666;
}

.method-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.method-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #f9f9f9;
  border-radius: 16rpx;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.05);
    border-color: #4CAF50;
  }
}

.method-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.method-name {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.method-check {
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

.account-input {
  width: 100%;
  padding: 24rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  font-size: 30rpx;
  box-sizing: border-box;
}

.fee-info {
  background: #f9f9f9;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-top: 20rpx;
}

.fee-text {
  font-size: 26rpx;
  color: #666;
  display: block;
  margin-bottom: 8rpx;
}

.fee-calculated {
  font-size: 28rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.submit-btn {
  position: fixed;
  left: 20rpx;
  right: 20rpx;
  bottom: 40rpx;
  background: linear-gradient(90deg, #4CAF50, #66BB6A);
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
