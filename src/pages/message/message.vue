<template>
  <view class="message-page">
    <view class="search-bar">
      <view class="search-input-wrap">
        <text class="search-icon">🔍</text>
        <input 
          v-model="searchText" 
          class="search-input" 
          placeholder="搜索聊天"
          @confirm="handleSearch"
        />
      </view>
    </view>

    <scroll-view scroll-y class="chat-list" :style="{ height: scrollHeight + 'px' }">
      <view 
        class="chat-item" 
        v-for="session in sessions" 
        :key="session.id"
        @click="goToChat(session)"
      >
        <image :src="session.avatar" mode="aspectFill" class="chat-avatar" />
        <view class="chat-info">
          <view class="chat-header">
            <text class="chat-name">{{ session.name }}</text>
            <text class="chat-time">{{ session.time }}</text>
          </view>
          <text class="chat-last">{{ session.lastMessage }}</text>
        </view>
        <view v-if="session.unread > 0" class="unread-badge">
          <text class="unread-count">{{ session.unread }}</text>
        </view>
      </view>

      <view class="empty-state" v-if="sessions.length === 0">
        <text class="empty-icon">💬</text>
        <text class="empty-text">暂无消息</text>
        <text class="empty-desc">快去和好友聊天吧</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getSessions, initIM } from '@/utils/im'

const searchText = ref('')
const scrollHeight = ref(0)
const sessions = ref([])

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 140

  const userInfo = uni.getStorageSync('userInfo')
  if (userInfo && userInfo.id) {
    initIM(userInfo.id.toString())
  }
  
  sessions.value = getSessions()
})

function handleSearch() {
  uni.showToast({
    title: `搜索: ${searchText.value}`,
    icon: 'none'
  })
}

function goToChat(session) {
  uni.navigateTo({
    url: `/pages/message/chat?id=${session.id}&name=${session.name}&avatar=${session.avatar}`
  })
}
</script>

<style lang="scss" scoped>
.message-page {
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

.chat-list {
  padding: 20rpx;
}

.chat-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.chat-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.chat-info {
  flex: 1;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.chat-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.chat-time {
  font-size: 24rpx;
  color: #999;
}

.chat-last {
  font-size: 28rpx;
  color: #666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.unread-badge {
  background: #FF6B6B;
  border-radius: 50%;
  min-width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10rpx;
}

.unread-count {
  font-size: 24rpx;
  color: #fff;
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
  color: #333;
  margin-bottom: 12rpx;
}

.empty-desc {
  font-size: 26rpx;
  color: #999;
}
</style>
