export function getLocation() {
  return new Promise((resolve, reject) => {
    uni.getLocation({
      type: 'gcj02',
      success: (res) => {
        resolve({
          lng: res.longitude,
          lat: res.latitude
        })
      },
      fail: (err) => {
        uni.showToast({
          title: '获取位置失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

export function getAddress() {
  return new Promise((resolve, reject) => {
    uni.getLocation({
      type: 'gcj02',
      success: (res) => {
        uni.chooseLocation({
          success: (locationRes) => {
            resolve({
              lng: locationRes.longitude,
              lat: locationRes.latitude,
              address: locationRes.address,
              name: locationRes.name
            })
          },
          fail: (err) => {
            resolve({
              lng: res.longitude,
              lat: res.latitude,
              address: '未知位置',
              name: ''
            })
          }
        })
      },
      fail: (err) => {
        uni.showToast({
          title: '获取位置失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}
