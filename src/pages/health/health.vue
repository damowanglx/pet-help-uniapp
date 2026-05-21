<template>
  <view class="health-page">
    <view class="banner-section">
      <view class="banner">
        <image src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20health%20care%20veterinary%20clinic%20professional&image_size=landscape_16_9" mode="aspectFill" class="banner-image" />
        <view class="banner-overlay">
          <text class="banner-title">宠物健康守护</text>
          <text class="banner-desc">专业宠物健康资讯平台</text>
        </view>
      </view>
    </view>

    <view class="quick-entry">
      <view class="entry-item" @click="goToSymptom">
        <view class="entry-icon symptom">🤒</view>
        <text class="entry-text">症状自查</text>
        <text class="entry-desc">快速诊断宠物不适</text>
      </view>
      <view class="entry-item" @click="goToMedicine">
        <view class="entry-icon medicine">💊</view>
        <text class="entry-text">药品库</text>
        <text class="entry-desc">常用药品查询</text>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">热门症状</text>
      </view>
      <view class="symptom-grid">
        <view class="symptom-item" v-for="symptom in symptoms" :key="symptom.id" @click="goToSymptomDetail(symptom)">
          <view class="symptom-icon">{{ symptom.icon }}</view>
          <text class="symptom-name">{{ symptom.name }}</text>
          <text class="symptom-count">{{ symptom.count }}人关注</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">常见问题</text>
        <text class="section-more">更多 ›</text>
      </view>
      <view class="faq-list">
        <view class="faq-item" v-for="faq in faqs" :key="faq.id" @click="toggleFaq(faq)">
          <view class="faq-header">
            <text class="faq-icon">❓</text>
            <text class="faq-title">{{ faq.title }}</text>
            <text class="faq-arrow" :class="{ expanded: faq.expanded }">›</text>
          </view>
          <view class="faq-content" v-if="faq.expanded">
            <text class="faq-text">{{ faq.content }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">药品分类</text>
      </view>
      <view class="medicine-categories">
        <view class="category-item" v-for="category in medicineCategories" :key="category.id">
          <image :src="category.image" mode="aspectFill" class="category-image" />
          <view class="category-info">
            <text class="category-name">{{ category.name }}</text>
            <text class="category-count">{{ category.count }}种药品</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const symptoms = ref([
  { id: 1, icon: '🤢', name: '呕吐', count: 2345 },
  { id: 2, icon: '💩', name: '腹泻', count: 1890 },
  { id: 3, icon: '😿', name: '食欲不振', count: 1567 },
  { id: 4, icon: '😾', name: '精神萎靡', count: 1234 },
  { id: 5, icon: '🤧', name: '打喷嚏', count: 987 },
  { id: 6, icon: '👀', name: '眼睛红肿', count: 756 }
])

const faqs = ref([
  {
    id: 1,
    title: '宠物疫苗多久打一次？',
    content: '幼犬首次免疫需要打三针，每针间隔21天，之后每年加强一针。狂犬疫苗每年一次。具体请遵医嘱。',
    expanded: false
  },
  {
    id: 2,
    title: '宠物挑食怎么办？',
    content: '可以尝试定时定量喂食，不吃就收走。也可以尝试更换不同口味的食物，但要注意循序渐进，避免肠胃不适。',
    expanded: false
  },
  {
    id: 3,
    title: '如何判断宠物是否发烧？',
    content: '狗狗正常体温38-39℃，猫咪38-39.5℃。超过即为发烧，需及时就医。可用体温计测量肛温。',
    expanded: false
  },
  {
    id: 4,
    title: '宠物掉毛严重怎么办？',
    content: '定期梳毛、均衡饮食、补充Omega-3、保持环境清洁。季节性掉毛是正常现象，但若伴随皮肤问题需就医。',
    expanded: false
  }
])

const medicineCategories = ref([
  {
    id: 1,
    name: '驱虫药',
    count: 24,
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20deworming%20medicine%20pills&image_size=square'
  },
  {
    id: 2,
    name: '感冒药',
    count: 18,
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20cold%20medicine%20syrup&image_size=square'
  },
  {
    id: 3,
    name: '消炎药',
    count: 32,
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20antibiotic%20medicine&image_size=square'
  },
  {
    id: 4,
    name: '皮肤药',
    count: 28,
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20skin%20cream%20medicine&image_size=square'
  }
])

function goToSymptom() {
  uni.showToast({ title: '症状自查', icon: 'none' })
}

function goToMedicine() {
  uni.showToast({ title: '药品库', icon: 'none' })
}

function goToSymptomDetail(symptom) {
  uni.showToast({ title: `查看${symptom.name}`, icon: 'none' })
}

function toggleFaq(faq) {
  faq.expanded = !faq.expanded
}
</script>

<style lang="scss" scoped>
.health-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.banner-section {
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.banner {
  position: relative;
  height: 300rpx;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30rpx;
}

.banner-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 12rpx;
}

.banner-desc {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.quick-entry {
  display: flex;
  gap: 20rpx;
  padding: 0 20rpx;
  margin-bottom: 30rpx;
}

.entry-item {
  flex: 1;
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.entry-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 50rpx;
  margin-bottom: 20rpx;
  
  &.symptom {
    background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  }
  
  &.medicine {
    background: linear-gradient(135deg, #4ECDC4, #44A08D);
  }
}

.entry-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.entry-desc {
  font-size: 24rpx;
  color: #999;
}

.section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin: 0 20rpx 20rpx;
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

.symptom-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.symptom-item {
  width: calc((100% - 40rpx) / 3);
  background: #f9f9f9;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.symptom-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.symptom-name {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 8rpx;
}

.symptom-count {
  font-size: 22rpx;
  color: #999;
}

.faq-list {
  display: flex;
  flex-direction: column;
}

.faq-item {
  border-bottom: 1rpx solid #f0f0f0;
  padding: 20rpx 0;
  
  &:last-child {
    border-bottom: none;
  }
}

.faq-header {
  display: flex;
  align-items: center;
}

.faq-icon {
  font-size: 32rpx;
  margin-right: 16rpx;
}

.faq-title {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.faq-arrow {
  font-size: 36rpx;
  color: #999;
  transition: transform 0.3s;
  
  &.expanded {
    transform: rotate(90deg);
  }
}

.faq-content {
  margin-top: 20rpx;
  padding-left: 48rpx;
}

.faq-text {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}

.medicine-categories {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.category-item {
  display: flex;
  align-items: center;
  background: #f9f9f9;
  border-radius: 16rpx;
  padding: 20rpx;
}

.category-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
}

.category-info {
  flex: 1;
}

.category-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.category-count {
  font-size: 24rpx;
  color: #999;
}
</style>
