<template>
  <view class="publish-demand-page">
    <view class="form-section">
      <view class="section-title">
        <text class="title-icon">🐾</text>
        <text class="title-text">发布互助需求</text>
      </view>

      <view class="form-item">
        <text class="form-label">选择宠物</text>
        <view class="pet-select" @click="showPetPicker = true">
          <view v-if="selectedPet" class="selected-pet">
            <image :src="selectedPet.image" mode="aspectFill" class="pet-avatar" />
            <text class="pet-name">{{ selectedPet.name }}</text>
          </view>
          <view v-else class="placeholder">
            <text class="placeholder-text">请选择宠物</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">服务类型</text>
        <view class="service-type">
          <view 
            class="type-item" 
            :class="{ active: serviceType === 'walk' }"
            @click="serviceType = 'walk'"
          >
            <text class="type-icon">🐕</text>
            <text class="type-name">帮遛</text>
          </view>
          <view 
            class="type-item" 
            :class="{ active: serviceType === 'feed' }"
            @click="serviceType = 'feed'"
          >
            <text class="type-icon">🍚</text>
            <text class="type-name">上门喂养</text>
          </view>
          <view 
            class="type-item" 
            :class="{ active: serviceType === 'foster' }"
            @click="serviceType = 'foster'"
          >
            <text class="type-icon">🏠</text>
            <text class="type-name">临时寄养</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">服务时间</text>
        <picker mode="date" :value="serviceDate" @change="onDateChange">
          <view class="picker-item">
            <text class="picker-text">{{ serviceDate || '请选择日期' }}</text>
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="form-label">具体时段</text>
        <view class="time-slots">
          <view 
            class="time-slot" 
            :class="{ active: selectedTime === slot }"
            v-for="slot in timeSlots"
            :key="slot"
            @click="selectedTime = slot"
          >
            <text class="slot-text">{{ slot }}</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">服务地址</text>
        <view class="address-item" @click="handleLocation">
          <text class="address-icon">📍</text>
          <text class="address-text">{{ address || '点击获取位置' }}</text>
          <text class="address-arrow">›</text>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">付费方式</text>
        <view class="payment-type">
          <view 
            class="payment-item" 
            :class="{ active: paymentType === 'once' }"
            @click="paymentType = 'once'"
          >
            <text class="payment-text">单次</text>
          </view>
          <view 
            class="payment-item" 
            :class="{ active: paymentType === 'hour' }"
            @click="paymentType = 'hour'"
          >
            <text class="payment-text">按时长</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">服务金额</text>
        <view class="price-input">
          <text class="price-symbol">¥</text>
          <input 
            v-model="price" 
            type="digit" 
            class="price-text" 
            placeholder="请输入金额"
          />
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">备注说明</text>
        <textarea 
          v-model="remark" 
          class="remark-textarea" 
          placeholder="请输入备注信息（如宠物性格、特殊要求等）"
          :maxlength="500"
        />
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text class="submit-text">发布需求</text>
    </view>

    <view class="pet-picker" v-if="showPetPicker" @click="showPetPicker = false">
      <view class="picker-content" @click.stop>
        <view class="picker-header">
          <text class="picker-title">选择宠物</text>
          <text class="picker-close" @click="showPetPicker = false">✕</text>
        </view>
        <scroll-view scroll-y class="picker-list">
          <view 
            class="pet-option" 
            :class="{ selected: selectedPet?.id === pet.id }"
            v-for="pet in pets"
            :key="pet.id"
            @click="selectPet(pet)"
          >
            <image :src="pet.image" mode="aspectFill" class="option-avatar" />
            <text class="option-name">{{ pet.name }}</text>
            <text class="option-type">{{ pet.type }}</text>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { post } from '@/utils/request'
import { getAddress } from '@/utils/location'

const selectedPet = ref(null)
const serviceType = ref('walk')
const serviceDate = ref('')
const selectedTime = ref('')
const address = ref('')
const paymentType = ref('once')
const price = ref('')
const remark = ref('')
const showPetPicker = ref(false)

const timeSlots = [
  '09:00-11:00',
  '11:00-13:00',
  '14:00-16:00',
  '16:00-18:00',
  '18:00-20:00',
  '全天'
]

const pets = ref([
  {
    id: 1,
    name: '旺财',
    type: '金毛',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20golden%20retriever%20dog&image_size=square'
  },
  {
    id: 2,
    name: '橘子',
    type: '橘猫',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20orange%20cat&image_size=square'
  },
  {
    id: 3,
    name: '球球',
    type: '泰迪',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20poodle%20dog&image_size=square'
  }
])

function selectPet(pet) {
  selectedPet.value = pet
  showPetPicker.value = false
}

function onDateChange(e) {
  serviceDate.value = e.detail.value
}

async function handleLocation() {
  try {
    const location = await getAddress()
    address.value = location.address || location.name || '获取位置成功'
  } catch (err) {
    uni.showToast({
      title: '获取位置失败',
      icon: 'none'
    })
  }
}

async function handleSubmit() {
  if (!selectedPet.value) {
    uni.showToast({ title: '请选择宠物', icon: 'none' })
    return
  }
  if (!serviceDate.value) {
    uni.showToast({ title: '请选择服务日期', icon: 'none' })
    return
  }
  if (!selectedTime.value) {
    uni.showToast({ title: '请选择服务时段', icon: 'none' })
    return
  }
  if (!address.value) {
    uni.showToast({ title: '请填写服务地址', icon: 'none' })
    return
  }
  if (!price.value) {
    uni.showToast({ title: '请填写服务金额', icon: 'none' })
    return
  }

  uni.showLoading({ title: '发布中...' })
  
  try {
    await post('/demand/publish', {
      petId: selectedPet.value.id,
      serviceType: serviceType.value,
      serviceDate: serviceDate.value,
      serviceTime: selectedTime.value,
      address: address.value,
      paymentType: paymentType.value,
      price: Number(price.value),
      remark: remark.value
    })
    
    uni.hideLoading()
    uni.showToast({
      title: '发布成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (err) {
    uni.hideLoading()
    uni.showToast({
      title: '发布失败',
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
.publish-demand-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 160rpx;
}

.form-section {
  background: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
}

.title-icon {
  font-size: 40rpx;
  margin-right: 12rpx;
}

.title-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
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

.pet-select {
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
}

.selected-pet {
  display: flex;
  align-items: center;
}

.pet-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  margin-right: 20rpx;
}

.pet-name {
  font-size: 30rpx;
  color: #333;
}

.placeholder {
  flex: 1;
}

.placeholder-text {
  font-size: 28rpx;
  color: #999;
}

.service-type {
  display: flex;
  gap: 20rpx;
}

.type-item {
  flex: 1;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.1);
    border-color: #4CAF50;
  }
}

.type-icon {
  font-size: 40rpx;
  margin-bottom: 12rpx;
}

.type-name {
  font-size: 26rpx;
  color: #333;
}

.picker-item {
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.picker-text {
  font-size: 30rpx;
  color: #333;
}

.picker-arrow {
  font-size: 36rpx;
  color: #999;
}

.time-slots {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.time-slot {
  padding: 16rpx 28rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.1);
    border-color: #4CAF50;
  }
}

.slot-text {
  font-size: 26rpx;
  color: #333;
}

.address-item {
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
}

.address-icon {
  font-size: 32rpx;
  margin-right: 16rpx;
}

.address-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.address-arrow {
  font-size: 36rpx;
  color: #999;
}

.payment-type {
  display: flex;
  gap: 20rpx;
}

.payment-item {
  flex: 1;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.1);
    border-color: #4CAF50;
  }
}

.payment-text {
  font-size: 30rpx;
  color: #333;
}

.price-input {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 24rpx;
}

.price-symbol {
  font-size: 36rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.price-text {
  flex: 1;
  font-size: 36rpx;
  color: #333;
  font-weight: bold;
  margin-left: 8rpx;
}

.remark-textarea {
  width: 100%;
  height: 200rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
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

.pet-picker {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  z-index: 1000;
}

.picker-content {
  width: 100%;
  background: #fff;
  border-radius: 30rpx 30rpx 0 0;
  padding-bottom: env(safe-area-inset-bottom);
}

.picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.picker-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.picker-close {
  font-size: 40rpx;
  color: #999;
}

.picker-list {
  max-height: 60vh;
  padding: 20rpx;
}

.pet-option {
  display: flex;
  align-items: center;
  padding: 24rpx;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  border: 2rpx solid transparent;
  
  &.selected {
    background: rgba(76, 175, 80, 0.1);
    border-color: #4CAF50;
  }
}

.option-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 16rpx;
  margin-right: 20rpx;
}

.option-name {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.option-type {
  font-size: 26rpx;
  color: #999;
}
</style>
