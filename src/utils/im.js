let imInstance = null
let messageListeners = []

export function initIM(userId) {
  imInstance = {
    userId: userId,
    messageList: [],
    sessions: []
  }
  
  simulateMockMessages()
}

function simulateMockMessages() {
  if (!imInstance) return
  
  imInstance.sessions = [
    {
      id: 'user1',
      name: '张小明',
      avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20of%20a%20friendly%20young%20man&image_size=square',
      lastMessage: '你的宠物需要帮遛吗？',
      time: '10:30',
      unread: 2
    },
    {
      id: 'user2',
      name: '李芳芳',
      avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20of%20a%20friendly%20young%20woman&image_size=square',
      lastMessage: '好的，明天下午见',
      time: '昨天',
      unread: 0
    },
    {
      id: 'user3',
      name: '王大伟',
      avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cute%20cartoon%20avatar%20of%20a%20middle%20aged%20man&image_size=square',
      lastMessage: '收到，谢谢！',
      time: '09:15',
      unread: 0
    }
  ]

  imInstance.messageList['user1'] = [
    { id: 1, from: 'user1', content: '您好，请问需要帮遛狗吗？', time: '10:25', isMe: false },
    { id: 2, from: 'me', content: '是的，我家狗狗需要遛', time: '10:26', isMe: true },
    { id: 3, from: 'user1', content: '好的，什么时候方便？', time: '10:28', isMe: false },
    { id: 4, from: 'me', content: '明天下午3点可以吗？', time: '10:29', isMe: true },
    { id: 5, from: 'user1', content: '你的宠物需要帮遛吗？', time: '10:30', isMe: false }
  ]

  imInstance.messageList['user2'] = [
    { id: 1, from: 'user2', content: '上次遛狗服务很满意！', time: '昨天 15:30', isMe: false },
    { id: 2, from: 'me', content: '谢谢夸奖！', time: '昨天 15:32', isMe: true },
    { id: 3, from: 'user2', content: '好的，明天下午见', time: '昨天 15:35', isMe: false }
  ]
}

export function sendMessage(toUserId, text) {
  if (!imInstance) return
  
  const message = {
    id: Date.now(),
    from: 'me',
    content: text,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    isMe: true
  }
  
  if (!imInstance.messageList[toUserId]) {
    imInstance.messageList[toUserId] = []
  }
  imInstance.messageList[toUserId].push(message)
  
  setTimeout(() => {
    const reply = {
      id: Date.now() + 1,
      from: toUserId,
      content: '收到！',
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      isMe: false
    }
    imInstance.messageList[toUserId].push(reply)
    
    messageListeners.forEach(listener => {
      listener(toUserId, reply)
    })
  }, 1000)
  
  return message
}

export function getMessageList(toUserId) {
  if (!imInstance) return []
  return imInstance.messageList[toUserId] || []
}

export function getSessions() {
  if (!imInstance) return []
  return imInstance.sessions
}

export function addMessageListener(listener) {
  messageListeners.push(listener)
}

export function removeMessageListener(listener) {
  messageListeners = messageListeners.filter(l => l !== listener)
}
