// 全局变量
let apiKey = '';
let selectedImage = null;

// DOM 元素获取
const apiKeyContainer = document.getElementById('api-key-container');
const chatContainer = document.getElementById('chat-container');
const apiKeyInput = document.getElementById('api-key');
const submitApiKeyBtn = document.getElementById('submit-api-key');
const chatMessages = document.getElementById('chat-messages');
const textInput = document.getElementById('text-input');
const fileInput = document.getElementById('file-input');
const uploadBtn = document.getElementById('upload-btn');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const apiKeyDisplay = document.getElementById('api-key-display');

// 初始化事件监听器
document.addEventListener('DOMContentLoaded', function() {
    // API Key 提交
    submitApiKeyBtn.addEventListener('click', function() {
        const key = apiKeyInput.value.trim();
        if (key) {
            apiKey = key;
            apiKeyContainer.style.display = 'none';
            chatContainer.style.display = 'flex';
            apiKeyDisplay.textContent = 'API 密钥已设置';
            
            // 发送欢迎消息
            addBotMessage("你好！我是你的AI探索助手，可以带你\"云\"游大美中国并且了解当地历史！你可以向我提问任何你感兴趣的地理和历史问题，比如：\"四川有什么好吃的？\"、\"为什么新疆白天那么长？\"。你也可以上传图片和问题，比如：上传自己家乡的照片，并提问：\"为我讲解图中的地理特征和历史发展\"。");
        } else {
            alert('请输入有效的 API 密钥');
        }
    });
    
    // 上传图片按钮点击
    uploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    // 文件选择改变
    fileInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            selectedImage = e.target.files[0];
            showImagePreview(selectedImage);
        }
    });
    
    // 发送按钮点击
    sendBtn.addEventListener('click', sendMessage);
    
    // 输入框回车发送
    textInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // 自动调整文本框高度
    textInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
    
    // 建议卡片点击
    document.querySelectorAll('.suggestion-card').forEach(card => {
        card.addEventListener('click', function() {
            textInput.value = this.getAttribute('data-suggestion');
            textInput.focus();
            textInput.style.height = 'auto';
            textInput.style.height = (textInput.scrollHeight) + 'px';
        });
    });
});

// 显示图片预览
function showImagePreview(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const imagePreview = document.createElement('div');
        imagePreview.className = 'image-preview-container';
        
        const img = document.createElement('img');
        img.src = e.target.result;
        img.className = 'image-preview';
        img.title = '点击查看大图';
        
        const removeBtn = document.createElement('span');
        removeBtn.className = 'remove-image';
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', function() {
            selectedImage = null;
            imagePreview.remove();
        });
        
        imagePreview.appendChild(img);
        imagePreview.appendChild(removeBtn);
        
        // 移除之前的预览（如果有）
        const existingPreview = document.querySelector('.image-preview-container');
        if (existingPreview) {
            existingPreview.remove();
        }
        
        // 添加到输入框下方
        const inputArea = document.querySelector('.input-area');
        inputArea.parentNode.insertBefore(imagePreview, inputArea.nextSibling);
        
        // 点击图片放大查看
        img.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
            modal.style.zIndex = '1000';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.padding = '20px';
            modal.style.cursor = 'pointer';
            
            const modalImg = document.createElement('img');
            modalImg.src = e.target.result;
            modalImg.style.maxWidth = '90%';
            modalImg.style.maxHeight = '90%';
            modalImg.style.objectFit = 'contain';
            modalImg.style.borderRadius = '8px';
            modalImg.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
            
            modal.appendChild(modalImg);
            document.body.appendChild(modal);
            
            modal.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    };
    reader.readAsDataURL(file);
}

// 发送消息
function sendMessage() {
    const message = textInput.value.trim();
    if (!message && !selectedImage) {
        alert('请输入问题或上传图片');
        return;
    }
    
    // 显示用户消息
    addUserMessage(message);
    
    // 清空输入框
    textInput.value = '';
    textInput.style.height = 'auto';
    
    // 显示加载状态
    showTypingIndicator();
    
    // 调用AI模型
    callAIModel(message, selectedImage)
        .then(response => {
            hideTypingIndicator();
            addBotMessage(response);
            selectedImage = null;
            
            // 移除图片预览
            const preview = document.querySelector('.image-preview-container');
            if (preview) {
                preview.remove();
            }
        })
        .catch(error => {
            hideTypingIndicator();
            addErrorMessage(error.message || '发生错误，请重试');
        });
}

// 调用AI模型
async function callAIModel(text, imageFile) {
    try {
        let imageUrl = null;
        
        // 如果有图片，先上传图片
        if (imageFile) {
            const formData = new FormData();
            formData.append('file', imageFile);
            
            // 这里需要实际的图片上传服务，由于限制，我们模拟一个URL
            // 在实际应用中，你需要上传图片到服务器并获取URL
            imageUrl = URL.createObjectURL(imageFile);
        }
        
        // 准备请求数据
        const requestData = {
            model: "Qwen/Qwen3-VL-30B-A3B-Instruct",
            messages: [{
                role: "user",
                content: []
            }],
            max_tokens: 2048,
            temperature: 0.7,
            enable_thinking: false
        };
        
        // 添加文本内容
        if (text) {
            requestData.messages[0].content.push({
                type: "text",
                text: text
            });
        }
        
        // 添加图片内容
        if (imageUrl) {
            requestData.messages[0].content.push({
                type: "image_url",
                image_url: {
                    url: imageUrl
                }
            });
        }
        
        // 发送请求
        const response = await fetch("https://api-inference.modelscope.cn/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + apiKey
            },
            body: JSON.stringify(requestData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        // 返回AI回复
        if (result.choices && result.choices.length > 0) {
            return result.choices[0].message.content || "我没有找到相关信息";
        } else {
            return "我没有找到相关信息";
        }
        
    } catch (error) {
        throw new Error(`AI调用失败: ${error.message}`);
    }
}

// 添加用户消息
function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.textContent = message;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// 添加机器人消息
function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = formatMessage(message);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// 格式化消息（支持基本的HTML格式）
function formatMessage(text) {
    // 将换行符转换为<br>
    text = text.replace(/\n/g, '<br>');
    
    // 将**加粗**转换为<strong>
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // 将*斜体*转换为<em>
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    return text;
}

// 添加错误消息
function addErrorMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'error-message';
    messageDiv.innerHTML = `${message} <button class="retry-btn">重试</button>`;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    // 重试按钮点击事件
    messageDiv.querySelector('.retry-btn').addEventListener('click', function() {
        messageDiv.remove();
        // 重新发送上一条消息（简化版，实际应用中需要保存上一条消息）
        alert('请重新输入您的问题');
    });
}

// 显示打字指示器
function showTypingIndicator() {
    typingIndicator.style.display = 'flex';
}

// 隐藏打字指示器
function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

// 滚动到最底部
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}