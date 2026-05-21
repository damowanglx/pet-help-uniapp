export function uploadImage() {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        uni.uploadFile({
          url: 'http://localhost:8080/api/upload/image',
          filePath: tempFilePath,
          name: 'file',
          success: (uploadRes) => {
            try {
              const data = JSON.parse(uploadRes.data)
              if (data.code === 200) {
                resolve(data.data.url)
              } else {
                uni.showToast({
                  title: '上传失败',
                  icon: 'none'
                })
                reject(data)
              }
            } catch (e) {
              uni.showToast({
                title: '上传失败',
                icon: 'none'
              })
              reject(e)
            }
          },
          fail: (err) => {
            uni.showToast({
              title: '上传失败',
              icon: 'none'
            })
            reject(err)
          }
        })
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}
