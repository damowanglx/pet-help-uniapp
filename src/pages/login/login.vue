<template>
  <view class="login-page">
    <view class="logo-section">
      <text class="logo">🐾</text>
      <text class="app-name">宠物互助遛狗</text>
      <text class="app-desc">让爱宠不再孤单</text>
    </view>

    <view class="form-section">
      <view class="input-item">
        <text class="input-icon">📱</text>
        <input 
          v-model="phone" 
          type="number" 
          class="input" 
          placeholder="请输入手机号"
          maxlength="11"
        />
      </view>

      <view class="btn-area">
        <view 
          class="login-btn" 
          :class="{ disabled: !phone || phone.length < 11 }"
          @click="handleLogin"
        >
          <text class="btn-text">登录</text>
        </view>
      </view>

      <view class="agreement">
        <text class="agreement-text">登录即表示同意</text>
        <text class="agreement-link">《用户服务协议》</text>
        <text class="agreement-text">和</text>
        <text class="agreement-link">《隐私政策》</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { post } from '@/utils/request'

const phone = ref('')

async function handleLogin() {
  if (!phone.value || phone.value.length < 11) {
    uni.showToast({
      title: '请输入正确的手机号',
      icon: 'none'
    })
    return
  }

  uni.showLoading({ title: '登录中...' })
  
  try {
    const res = await post('/user/login', { phone: phone.value })
    
    uni.setStorageSync('userInfo', {
      id: res.id || 1,
      phone: phone.value,
      name: res.name || '用户',
      avatar: res.avatar || '',
      creditScore: res.creditScore || 100
    })
    
    uni.hideLoading()
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }, 1500)
  } catch (err) {
    uni.hideLoading()
    uni.showToast({
      title: '登录失败，请重试',
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4CAF50 0%, #81C784 100%);
  padding: 60rpx 40rpx;
  box-sizing: border-box;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 120rpx;
  margin-bottom: 80rpx;
}

.logo {
  font-size: 160rpx;
  margin-bottom: 30rpx;
}

.app-name {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 16rpx;
}

.app-desc {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.form-section {
  background: #fff;
  border-radius: 30rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.1);
}

.input-item {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx 30rpx;
  margin-bottom: 30rpx;
}

.input-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.input {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.btn-area {
  margin-top: 40rpx;
}

.login-btn {
  background: linear-gradient(90deg, #4CAF50, #66BB6A);
  border-radius: 40rpx;
  padding: 28rpx;
  text-align: center;
  transition: all 0.3s;
  
  &.disabled {
    background: #ccc;
  }
}

.btn-text {
  font-size: 34rpx;
  font-weight: bold;
  color: #fff;
}

.agreement {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 40rpx;
  font-size: 24rpx;
}

.agreement-text {
  color: #999;
}

.agreement-link {
  color: #4CAF50;
}
</style>
