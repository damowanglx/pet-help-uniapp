<template>
  <view class="index-page">
    <view class="header">
      <view class="header-content">
        <view class="location" @click="handleLocation">
          <text class="location-icon">📍</text>
          <text class="location-text">{{ currentLocation }}</text>
          <text class="location-arrow">▼</text>
        </view>
        <view class="search-btn" @click="handleSearch">
          <text class="search-icon">🔍</text>
        </view>
      </view>
    </view>

    <scroll-view scroll-y class="content" :style="{ height: scrollHeight + 'px' }">
      <view class="banner-section">
        <swiper 
          class="banner" 
          :indicator-dots="true" 
          :autoplay="true" 
          :interval="4000"
          :circular="true"
        >
          <swiper-item v-for="(item, index) in banners" :key="index">
            <image :src="item" mode="aspectFill" class="banner-image" />
          </swiper-item>
        </swiper>
      </view>

      <view class="quick-entry">
        <view class="entry-grid">
          <view class="entry-item" @click="goTo('/pages/help/publish-demand')">
            <view class="entry-icon publish">📝</view>
            <text class="entry-text">发布帮遛</text>
          </view>
          <view class="entry-item" @click="goTo('/pages/help/help')">
            <view class="entry-icon nearby">📍</view>
            <text class="entry-text">附近需求</text>
          </view>
          <view class="entry-item" @click="goTo('/pages/community/publish-post')">
            <view class="entry-icon dynamic">📸</view>
            <text class="entry-text">发布动态</text>
          </view>
          <view class="entry-item" @click="goTo('/pages/health/health')">
            <view class="entry-icon health">🏥</view>
            <text class="entry-text">健康用药</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">最新动态</text>
          <view class="section-more" @click="goTo('/pages/community/community')">
            <text class="more-text">查看更多</text>
            <text class="more-arrow">›</text>
          </view>
        </view>

        <view class="post-list">
          <view 
            class="post-card" 
            v-for="post in posts" 
            :key="post.id"
            @click="goTo('/pages/community/community')"
          >
            <view class="post-header">
              <image :src="post.avatar" mode="aspectFill" class="post-avatar" />
              <view class="post-info">
                <text class="post-name">{{ post.name }}</text>
                <text class="post-time">{{ post.time }}</text>
              </view>
            </view>
            <text class="post-content">{{ post.content }}</text>
            <view v-if="post.images && post.images.length" class="post-images">
              <image 
                v-for="(img, idx) in post.images.slice(0, 3)" 
                :key="idx" 
                :src="img" 
                mode="aspectFill" 
                class="post-image"
              />
            </view>
            <view class="post-footer">
              <view class="post-action" @click.stop="handleLike(post)">
                <text class="action-icon">❤️</text>
                <text class="action-text">{{ post.likes }}</text>
              </view>
              <view class="post-action">
                <text class="action-icon">💬</text>
                <text class="action-text">{{ post.comments }}</text>
              </view>
              <view class="post-action">
                <text class="action-icon">🔗</text>
                <text class="action-text">分享</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const currentLocation = ref('北京市朝阳区')
const scrollHeight = ref(0)

const banners = [
  'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20pets%20playing%20in%20park%20happy%20dogs%20and%20cats%20sunny%20day&image_size=landscape_16_9',
  'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=professional%20dog%20walking%20service%20outdoor%20park%20green%20grass&image_size=landscape_16_9',
  'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pet%20health%20care%20veterinary%20clinic%20happy%20pets&image_size=landscape_16_9'
]

const posts = ref([
  {
    id: 1,
    avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20woman&image_size=square',
    name: '萌萌宠物',
    time: '2小时前',
    content: '今天带我家金毛去公园遛弯，它玩得好开心！🐕 有没有小伙伴一起遛狗的？',
    images: [
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=golden%20retriever%20playing%20in%20park%20happy&image_size=square'
    ],
    likes: 128,
    comments: 32
  },
  {
    id: 2,
    avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20man&image_size=square',
    name: '铲屎官小王',
    time: '5小时前',
    content: '求助！我家猫咪最近不爱吃饭，有没有懂的朋友给点建议？',
    images: [],
    likes: 45,
    comments: 18
  },
  {
    id: 3,
    avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20young%20girl&image_size=square',
    name: '猫咪爱好者',
    time: '昨天',
    content: '分享我家三只猫咪的日常，太可爱啦！😍',
    images: [
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=three%20cute%20cats%20sitting%20together&image_size=square',
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=fluffy%20cat%20sleeping%20on%20sofa&image_size=square',
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cat%20playing%20with%20toy&image_size=square'
    ],
    likes: 256,
    comments: 56
  }
])

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 88
})

function handleLocation() {
  uni.showToast({
    title: '选择位置',
    icon: 'none'
  })
}

function handleSearch() {
  uni.showToast({
    title: '搜索功能',
    icon: 'none'
  })
}

function goTo(url) {
  uni.navigateTo({ url })
}

function handleLike(post) {
  post.likes++
  uni.showToast({
    title: '点赞成功',
    icon: 'success'
  })
}
</script>

<style lang="scss" scoped>
.index-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: #fff;
  padding: 60rpx 30rpx 20rpx;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.location {
  display: flex;
  align-items: center;
  flex: 1;
}

.location-icon {
  font-size: 32rpx;
  margin-right: 8rpx;
}

.location-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.location-arrow {
  font-size: 20rpx;
  color: #999;
  margin-left: 8rpx;
}

.search-btn {
  width: 72rpx;
  height: 72rpx;
  background: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-icon {
  font-size: 36rpx;
}

.content {
  padding: 20rpx;
}

.banner-section {
  margin-bottom: 30rpx;
}

.banner {
  height: 320rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.quick-entry {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.entry-grid {
  display: flex;
  justify-content: space-around;
}

.entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 140rpx;
}

.entry-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  margin-bottom: 16rpx;
  
  &.publish {
    background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  }
  
  &.nearby {
    background: linear-gradient(135deg, #4ECDC4, #44A08D);
  }
  
  &.dynamic {
    background: linear-gradient(135deg, #A8E6CF, #88D8B0);
  }
  
  &.health {
    background: linear-gradient(135deg, #FFD93D, #FF9500);
  }
}

.entry-text {
  font-size: 26rpx;
  color: #333;
}

.section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  display: flex;
  align-items: center;
}

.more-text {
  font-size: 26rpx;
  color: #999;
}

.more-arrow {
  font-size: 32rpx;
  color: #999;
  margin-left: 8rpx;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.post-card {
  padding-bottom: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.post-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.post-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.post-info {
  display: flex;
  flex-direction: column;
}

.post-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.post-time {
  font-size: 24rpx;
  color: #999;
  margin-top: 6rpx;
}

.post-content {
  font-size: 30rpx;
  color: #333;
  line-height: 1.6;
  margin-bottom: 20rpx;
}

.post-images {
  display: flex;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.post-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 16rpx;
}

.post-footer {
  display: flex;
  justify-content: space-around;
}

.post-action {
  display: flex;
  align-items: center;
}

.action-icon {
  font-size: 32rpx;
  margin-right: 8rpx;
}

.action-text {
  font-size: 26rpx;
  color: #999;
}
</style>
