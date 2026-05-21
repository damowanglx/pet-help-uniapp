<template>
  <view class="publish-post-page">
    <view class="form-section">
      <view class="form-item">
        <text class="form-label">标题</text>
        <input 
          v-model="title" 
          class="title-input" 
          placeholder="请输入标题"
          :maxlength="50"
        />
      </view>

      <view class="form-item">
        <text class="form-label">内容</text>
        <textarea 
          v-model="content" 
          class="content-textarea" 
          placeholder="分享你的养宠故事..."
          :maxlength="1000"
          @input="onContentInput"
        />
        <text class="word-count">{{ content.length }}/1000</text>
      </view>

      <view class="form-item">
        <text class="form-label">图片（最多9张）</text>
        <view class="image-upload">
          <view 
            class="image-item" 
            v-for="(img, idx) in images" 
            :key="idx"
          >
            <image :src="img" mode="aspectFill" class="uploaded-image" />
            <view class="image-delete" @click="deleteImage(idx)">
              <text class="delete-icon">✕</text>
            </view>
          </view>
          <view 
            class="image-add" 
            v-if="images.length < 9"
            @click="handleUpload"
          >
            <text class="add-icon">+</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">话题标签</text>
        <view class="topic-tags">
          <view 
            class="topic-tag" 
            :class="{ active: selectedTopics.includes(tag) }"
            v-for="tag in topics"
            :key="tag"
            @click="toggleTopic(tag)"
          >
            <text class="tag-text">{{ tag }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="submit-btn" @click="handleSubmit">
      <text class="submit-text">发布动态</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { post } from '@/utils/request'
import { uploadImage } from '@/utils/upload'

const title = ref('')
const content = ref('')
const images = ref([])
const selectedTopics = ref([])

const topics = [
  '#萌宠日常',
  '#宠物求助',
  '#遛狗日记',
  '#猫咪趣事',
  '#宠物健康',
  '#宠物训练'
]

async function handleUpload() {
  try {
    const url = await uploadImage()
    images.value.push(url)
  } catch (err) {
    uni.showToast({
      title: '上传失败',
      icon: 'none'
    })
  }
}

function deleteImage(index) {
  images.value.splice(index, 1)
}

function toggleTopic(tag) {
  const idx = selectedTopics.value.indexOf(tag)
  if (idx > -1) {
    selectedTopics.value.splice(idx, 1)
  } else {
    selectedTopics.value.push(tag)
  }
}

function onContentInput() {
  if (content.value.length > 1000) {
    content.value = content.value.slice(0, 1000)
  }
}

async function handleSubmit() {
  if (!content.value.trim()) {
    uni.showToast({ title: '请输入内容', icon: 'none' })
    return
  }

  uni.showLoading({ title: '发布中...' })
  
  try {
    await post('/post/publish', {
      title: title.value,
      content: content.value,
      images: images.value,
      topics: selectedTopics.value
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
.publish-post-page {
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

.title-input {
  width: 100%;
  font-size: 32rpx;
  padding: 20rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  box-sizing: border-box;
}

.content-textarea {
  width: 100%;
  height: 300rpx;
  font-size: 32rpx;
  padding: 20rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  box-sizing: border-box;
  line-height: 1.6;
}

.word-count {
  display: block;
  text-align: right;
  font-size: 24rpx;
  color: #999;
  margin-top: 12rpx;
}

.image-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.image-item {
  width: 180rpx;
  height: 180rpx;
  position: relative;
}

.uploaded-image {
  width: 100%;
  height: 100%;
  border-radius: 16rpx;
}

.image-delete {
  position: absolute;
  top: -12rpx;
  right: -12rpx;
  width: 44rpx;
  height: 44rpx;
  background: #FF6B6B;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-icon {
  font-size: 24rpx;
  color: #fff;
}

.image-add {
  width: 180rpx;
  height: 180rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  border: 2rpx dashed #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-icon {
  font-size: 48rpx;
  color: #999;
}

.topic-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.topic-tag {
  padding: 12rpx 24rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  border: 2rpx solid transparent;
  
  &.active {
    background: rgba(76, 175, 80, 0.1);
    border-color: #4CAF50;
    
    .tag-text {
      color: #4CAF50;
    }
  }
}

.tag-text {
  font-size: 26rpx;
  color: #666;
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
