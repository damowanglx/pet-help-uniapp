<template>
  <view class="community-page">
    <view class="search-bar">
      <view class="search-input-wrap">
        <text class="search-icon">🔍</text>
        <input 
          v-model="searchText" 
          class="search-input" 
          placeholder="搜索话题或用户"
          @confirm="handleSearch"
        />
      </view>
    </view>

    <scroll-view scroll-y class="post-list" :style="{ height: scrollHeight + 'px' }">
      <view class="post-card" v-for="post in posts" :key="post.id">
        <view class="post-header">
          <image :src="post.avatar" mode="aspectFill" class="post-avatar" />
          <view class="post-info">
            <text class="post-name">{{ post.name }}</text>
            <text class="post-time">{{ post.time }}</text>
          </view>
          <view class="post-menu">
            <text class="menu-icon">⋮</text>
          </view>
        </view>

        <text class="post-content">{{ post.content }}</text>

        <view v-if="post.images && post.images.length" class="post-images">
          <image 
            v-for="(img, idx) in post.images" 
            :key="idx" 
            :src="img" 
            mode="aspectFill" 
            class="post-image"
            :class="{ single: post.images.length === 1 }"
            @click="previewImage(post.images, idx)"
          />
        </view>

        <view class="post-stats">
          <view class="stat-item">
            <text class="stat-icon">👁️</text>
            <text class="stat-text">{{ post.views }}</text>
          </view>
          <view class="stat-item" @click="handleLike(post)">
            <text class="stat-icon" :class="{ liked: post.isLiked }">❤️</text>
            <text class="stat-text">{{ post.likes }}</text>
          </view>
          <view class="stat-item" @click="goToComment(post)">
            <text class="stat-icon">💬</text>
            <text class="stat-text">{{ post.comments }}</text>
          </view>
          <view class="stat-item">
            <text class="stat-icon">🔗</text>
            <text class="stat-text">{{ post.shares }}</text>
          </view>
        </view>

        <view v-if="post.comments > 0" class="post-comments">
          <view class="comment-item" v-for="comment in post.topComments" :key="comment.id">
            <text class="comment-name">{{ comment.name }}:</text>
            <text class="comment-content">{{ comment.content }}</text>
          </view>
          <view class="view-more-comments" @click="goToComment(post)">
            <text class="more-text">查看全部 {{ post.comments }} 条评论</text>
          </view>
        </view>
      </view>

      <view class="loading-more">
        <text class="loading-text">加载更多...</text>
      </view>
    </scroll-view>

    <view class="fab-btn" @click="goToPublish">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const searchText = ref('')
const scrollHeight = ref(0)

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
    views: 328,
    likes: 128,
    comments: 32,
    shares: 15,
    isLiked: false,
    topComments: [
      { id: 1, name: '铲屎官小李', content: '好可爱的金毛！' },
      { id: 2, name: '爱宠人士', content: '我家也有一只，改天一起遛！' }
    ]
  },
  {
    id: 2,
    avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20man&image_size=square',
    name: '铲屎官小王',
    time: '5小时前',
    content: '求助！我家猫咪最近不爱吃饭，有没有懂的朋友给点建议？',
    images: [],
    views: 156,
    likes: 45,
    comments: 18,
    shares: 8,
    isLiked: true,
    topComments: [
      { id: 1, name: '兽医小张', content: '可能是天气太热了，试试给它换点清淡的食物' }
    ]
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
    views: 568,
    likes: 256,
    comments: 56,
    shares: 32,
    isLiked: false,
    topComments: [
      { id: 1, name: '猫奴一枚', content: '三只都好可爱！' },
      { id: 2, name: '宠物达人', content: '第三只的眼神太萌了！' }
    ]
  },
  {
    id: 4,
    avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20old%20woman&image_size=square',
    name: '宠物奶奶',
    time: '2天前',
    content: '我家狗狗今年10岁了，依然活力满满！分享一下它的日常照片 🐾',
    images: [
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=senior%20dog%20walking%20in%20park&image_size=square',
      'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=old%20dog%20sleeping%20peacefully&image_size=square'
    ],
    views: 423,
    likes: 189,
    comments: 28,
    shares: 22,
    isLiked: false,
    topComments: [
      { id: 1, name: '爱狗人士', content: '好暖心！祝狗狗健康长寿！' }
    ]
  }
])

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 160
})

function handleSearch() {
  uni.showToast({
    title: `搜索: ${searchText.value}`,
    icon: 'none'
  })
}

function handleLike(post) {
  if (post.isLiked) {
    post.likes--
    post.isLiked = false
  } else {
    post.likes++
    post.isLiked = true
  }
}

function goToComment(post) {
  uni.showToast({
    title: `查看评论: ${post.comments}条`,
    icon: 'none'
  })
}

function previewImage(images, index) {
  uni.previewImage({
    urls: images,
    current: images[index]
  })
}

function goToPublish() {
  uni.navigateTo({ url: '/pages/community/publish-post' })
}
</script>

<style lang="scss" scoped>
.community-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.search-bar {
  background: #fff;
  padding: 20rpx;
  position: sticky;
  top: 0;
  z-index: 100;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 16rpx 24rpx;
}

.search-icon {
  font-size: 32rpx;
  margin-right: 12rpx;
}

.search-input {
  flex: 1;
  font-size: 30rpx;
}

.post-list {
  padding: 20rpx;
  padding-bottom: 160rpx;
}

.post-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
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
  flex: 1;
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

.post-menu {
  padding: 8rpx;
}

.menu-icon {
  font-size: 40rpx;
  color: #999;
}

.post-content {
  font-size: 32rpx;
  color: #333;
  line-height: 1.6;
  margin-bottom: 20rpx;
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 20rpx;
}

.post-image {
  width: calc((100% - 24rpx) / 3);
  height: 200rpx;
  border-radius: 16rpx;
  
  &.single {
    width: 100%;
    height: 400rpx;
  }
}

.post-stats {
  display: flex;
  justify-content: space-around;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  margin-bottom: 20rpx;
}

.stat-item {
  display: flex;
  align-items: center;
}

.stat-icon {
  font-size: 32rpx;
  margin-right: 8rpx;
  
  &.liked {
    color: #FF6B6B;
  }
}

.stat-text {
  font-size: 26rpx;
  color: #666;
}

.post-comments {
  background: #f9f9f9;
  border-radius: 12rpx;
  padding: 20rpx;
}

.comment-item {
  display: flex;
  margin-bottom: 16rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.comment-name {
  font-size: 26rpx;
  color: #4CAF50;
  font-weight: bold;
  margin-right: 8rpx;
}

.comment-content {
  font-size: 26rpx;
  color: #666;
}

.view-more-comments {
  margin-top: 16rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid #eee;
}

.more-text {
  font-size: 24rpx;
  color: #999;
}

.loading-more {
  text-align: center;
  padding: 30rpx;
}

.loading-text {
  font-size: 26rpx;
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
  align-items: center;
  justify-content: center;
  box-shadow: 0 10rpx 30rpx rgba(76, 175, 80, 0.4);
}

.fab-icon {
  font-size: 56rpx;
  color: #fff;
}
</style>
