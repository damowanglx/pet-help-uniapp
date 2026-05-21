<template>
  <view class="chat-page">
    <view class="chat-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">‹</text>
      </view>
      <image :src="avatar" mode="aspectFill" class="chat-avatar" />
      <text class="chat-name">{{ name }}</text>
    </view>

    <scroll-view 
      scroll-y 
      class="chat-content" 
      :style="{ height: scrollHeight + 'px' }"
      :scroll-top="scrollTop"
      scroll-with-animation
    >
      <view 
        class="message-item" 
        v-for="msg in messages" 
        :key="msg.id"
        :class="{ 'is-me': msg.isMe }"
      >
        <image v-if="!msg.isMe" :src="avatar" mode="aspectFill" class="msg-avatar" />
        <view class="msg-content">
          <text class="msg-text">{{ msg.content }}</text>
          <text class="msg-time">{{ msg.time }}</text>
        </view>
        <image v-if="msg.isMe" :src="myAvatar" mode="aspectFill" class="msg-avatar" />
      </view>
    </scroll-view>

    <view class="chat-input">
      <input 
        v-model="inputText" 
        class="input-field" 
        placeholder="输入消息"
        @confirm="handleSend"
      />
      <view class="send-btn" @click="handleSend">
        <text class="send-text">发送</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, watch } from 'vue'
import { sendMessage, getMessageList, addMessageListener } from '@/utils/im'

const name = ref('')
const avatar = ref('')
const toUserId = ref('')
const messages = ref([])
const inputText = ref('')
const scrollHeight = ref(0)
const scrollTop = ref(0)

const myAvatar = 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20me&image_size=square'

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 200

  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = (currentPage as any).$page?.options || {}
  
  name.value = decodeURIComponent(options.name || '好友')
  avatar.value = decodeURIComponent(options.avatar || '')
  toUserId.value = options.id || 'user1'

  messages.value = getMessageList(toUserId.value)
  scrollToBottom()

  addMessageListener((userId, msg) => {
    if (userId === toUserId.value) {
      messages.value.push(msg)
      scrollToBottom()
    }
  })
})

watch(messages, () => {
  scrollToBottom()
}, { deep: true })

function scrollToBottom() {
  nextTick(() => {
    scrollTop.value = 99999
  })
}

function goBack() {
  uni.navigateBack()
}

function handleSend() {
  if (!inputText.value.trim()) return
  
  const text = inputText.value.trim()
  inputText.value = ''
  
  const msg = sendMessage(toUserId.value, text)
  if (msg) {
    messages.value.push(msg)
  }
}
</script>

<style lang="scss" scoped>
.chat-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.chat-header {
  background: #fff;
  padding: 40rpx 20rpx 20rpx;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.back-icon {
  font-size: 48rpx;
  color: #333;
}

.chat-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.chat-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
}

.chat-content {
  flex: 1;
  padding: 20rpx;
}

.message-item {
  display: flex;
  margin-bottom: 30rpx;
  
  &.is-me {
    flex-direction: row-reverse;
    
    .msg-content {
      background: #4CAF50;
      border-radius: 20rpx 4rpx 20rpx 20rpx;
      
      .msg-text {
        color: #fff;
      }
      
      .msg-time {
        color: rgba(255, 255, 255, 0.7);
      }
    }
  }
}

.msg-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  margin: 0 16rpx;
}

.msg-content {
  max-width: 70%;
  background: #fff;
  border-radius: 4rpx 20rpx 20rpx 20rpx;
  padding: 20rpx 24rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.msg-text {
  font-size: 30rpx;
  color: #333;
  line-height: 1.5;
}

.msg-time {
  display: block;
  font-size: 20rpx;
  color: #999;
  text-align: right;
  margin-top: 8rpx;
}

.chat-input {
  background: #fff;
  padding: 20rpx;
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.input-field {
  flex: 1;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 20rpx 28rpx;
  font-size: 30rpx;
}

.send-btn {
  background: #4CAF50;
  padding: 20rpx 40rpx;
  border-radius: 40rpx;
}

.send-text {
  font-size: 30rpx;
  color: #fff;
}
</style>
