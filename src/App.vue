<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { initIM } from '@/utils/im'

onLaunch(() => {
  const userInfo = uni.getStorageSync('userInfo')
  if (userInfo && userInfo.id) {
    initIM(userInfo.id.toString())
  }
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
@import 'uview-plus/index.scss';

page {
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.container {
  padding: 20rpx;
}

.card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.btn-primary {
  background-color: #4CAF50;
  color: #fff;
  border-radius: 40rpx;
  padding: 24rpx;
  text-align: center;
  font-size: 30rpx;
  font-weight: bold;
}

.btn-secondary {
  background-color: #f5f5f5;
  color: #333;
  border-radius: 40rpx;
  padding: 24rpx;
  text-align: center;
  font-size: 30rpx;
}

.text-primary {
  color: #4CAF50;
}

.text-gray {
  color: #999;
}

.text-sm {
  font-size: 24rpx;
}

.text-md {
  font-size: 28rpx;
}

.text-lg {
  font-size: 32rpx;
}

.text-xl {
  font-size: 36rpx;
}
</style>
